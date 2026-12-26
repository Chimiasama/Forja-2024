import type { jsPDF } from 'jspdf';
import { AbilityKey, Character, ComputedCharacter, SkillKey } from '../../../types/dnd2024';
import { COMPENDIUM } from '../../../data';
import { ABILITY_LABELS, ABILITY_ORDER, formatModifier } from '../../../rules/calculator';
import {
  CONTENT_W,
  MARGIN,
  PAGE_W,
  Palette,
  drawCard,
  drawCheckbox,
  drawProfCircle,
  drawSectionHeader,
  getCharacterMeta,
  pdfSafe,
} from '../palette';

export function drawTopBanner(
  doc: jsPDF,
  p: Palette,
  character: Character,
  computed: ComputedCharacter,
  badge?: string
): number {
  const meta = getCharacterMeta(character, computed);
  const h = 23;
  drawCard(doc, p, MARGIN, MARGIN, CONTENT_W, h, p.softBg);

  // Faixa lateral de destaque
  doc.setFillColor(...p.accent);
  doc.rect(MARGIN, MARGIN, 2.2, h, 'F');

  // Retrato do personagem (opcional)
  let textLeft = MARGIN + 5;
  if (character.portraitDataUrl && character.portraitDataUrl.startsWith('data:image/')) {
    try {
      const fmt = character.portraitDataUrl.startsWith('data:image/png')
        ? 'PNG'
        : character.portraitDataUrl.startsWith('data:image/webp')
          ? 'WEBP'
          : 'JPEG';
      const imgH = h - 3;
      const imgW = imgH * 0.75; // 3:4
      doc.addImage(character.portraitDataUrl, fmt, MARGIN + 3.6, MARGIN + 1.5, imgW, imgH);
      doc.setDrawColor(...p.border);
      doc.setLineWidth(0.25);
      doc.rect(MARGIN + 3.6, MARGIN + 1.5, imgW, imgH, 'S');
      textLeft = MARGIN + 3.6 + imgW + 3;
    } catch {
      // ignora silenciosamente se o formato não for suportado pelo jsPDF
    }
  }

  // Nome
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(...p.ink);
  doc.text(pdfSafe(character.name || 'Sem Nome'), textLeft, MARGIN + 8.5);

  // Subtítulo (Classe / Nível)
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...p.muted);
  doc.text(
    pdfSafe(`${meta.classSummary} · Nível ${character.level} · ${character.xp.toLocaleString('pt-BR')} XP`),
    textLeft,
    MARGIN + 13.5
  );

  // Linha de metadados
  doc.setFontSize(7.2);
  const infoParts = [
    `Espécie: ${meta.species?.name ?? '—'}${meta.lineage ? ` (${meta.lineage.name})` : ''}`,
    `Antecedente: ${meta.background?.name ?? '—'}`,
    `Alinhamento: ${character.alignment || '—'}`,
    `Jogador: ${character.playerName || '—'}`,
  ];
  doc.text(pdfSafe(infoParts.join('   |   ')), textLeft, MARGIN + 19.2);

  // Tag do canto direito
  if (badge) {
    doc.setFillColor(...p.accent);
    doc.roundedRect(PAGE_W - MARGIN - 34, MARGIN + 3.5, 31, 6.2, 1, 1, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.2);
    doc.setTextColor(255, 255, 255);
    doc.text(pdfSafe(badge.toUpperCase()), PAGE_W - MARGIN - 18.5, MARGIN + 7.7, {
      align: 'center',
    });
  }

  doc.setTextColor(...p.ink);
  return MARGIN + h + 3;
}

export function drawCombatStrip(
  doc: jsPDF,
  p: Palette,
  character: Character,
  computed: ComputedCharacter,
  y: number
): number {
  const meta = getCharacterMeta(character, computed);
  const h = 16.5;
  const boxes = [
    { label: 'CA', value: String(computed.armorClass), sub: 'Classe Arm.' },
    { label: 'INICIATIVA', value: formatModifier(computed.initiative), sub: 'Bônus' },
    { label: 'DESLOC.', value: `${Math.round(computed.effectiveSpeedFeet * 0.3 * 10) / 10} m`, sub: character.chosenSize },
    { label: 'PV MÁX', value: String(computed.maxHp), sub: `Atual: ${character.currentHp}${character.tempHp > 0 ? ` (+${character.tempHp})` : ''}` },
    { label: 'DADOS VIDA', value: meta.hitDiceText, sub: `Gastos: ${character.spentHitDice}` },
    { label: 'PROF.', value: formatModifier(computed.proficiencyBonus), sub: `Passiva ${computed.passivePerception}` },
    { label: 'INSPIRAÇÃO', value: character.heroicInspiration ? 'SIM' : '—', sub: 'Heroica' },
  ];
  const gap = 1.8;
  const bw = (CONTENT_W - gap * (boxes.length - 1)) / boxes.length;

  boxes.forEach((b, i) => {
    const bx = MARGIN + i * (bw + gap);
    drawCard(doc, p, bx, y, bw, h, i === 0 || i === 3 ? p.accentSoft : p.cardBg);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.5);
    doc.setTextColor(...p.muted);
    doc.text(pdfSafe(b.label), bx + bw / 2, y + 3.6, { align: 'center' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(b.value.length > 6 ? 8.5 : 11);
    doc.setTextColor(...(i === 0 || i === 3 ? p.accentText : p.ink));
    doc.text(pdfSafe(b.value), bx + bw / 2, y + 10.2, { align: 'center' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(5.5);
    doc.setTextColor(...p.muted);
    doc.text(pdfSafe(b.sub), bx + bw / 2, y + 14.2, { align: 'center' });
  });

  doc.setTextColor(...p.ink);
  return y + h + 3;
}

/** Coluna esquerda estilo D&D 2024: cada atributo com sua salvaguarda e perícias agrupadas logo abaixo! */
export function drawAbilityWithGroupedSkillsColumn(
  doc: jsPDF,
  p: Palette,
  computed: ComputedCharacter,
  x: number,
  y: number,
  w: number,
  maxH: number
): number {
  const skillsByAbility: Record<AbilityKey, { key: SkillKey; label: string }[]> = {
    str: [],
    dex: [],
    con: [],
    int: [],
    wis: [],
    cha: [],
  };
  for (const sk of COMPENDIUM.skills) {
    skillsByAbility[sk.ability].push({ key: sk.key, label: sk.label });
  }

  let cursorY = y;
  const gap = 2.1;
  // Alturas proporcionais à quantidade de perícias em cada atributo
  const cardHeights: Record<AbilityKey, number> = {
    str: 19,
    dex: 27,
    con: 15,
    int: 34,
    wis: 34,
    cha: 30,
  };
  const totalBase =
    ABILITY_ORDER.reduce((s, k) => s + cardHeights[k], 0) + gap * 5;
  const scale = totalBase > maxH ? maxH / totalBase : 1;

  for (const ab of ABILITY_ORDER) {
    const ch = cardHeights[ab] * scale;
    drawCard(doc, p, x, cursorY, w, ch);

    // Cabeçalho do Atributo
    doc.setFillColor(...p.softBg);
    doc.rect(x + 0.25, cursorY + 0.25, w - 0.5, 8.2 * scale, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.5);
    doc.setTextColor(...p.accentText);
    doc.text(pdfSafe(ABILITY_LABELS[ab].full.toUpperCase()), x + 2, cursorY + 3.8 * scale);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(...p.ink);
    doc.text(pdfSafe(formatModifier(computed.abilityModifiers[ab])), x + w - 2.2, cursorY + 5.7 * scale, {
      align: 'right',
    });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.setTextColor(...p.muted);
    doc.text(pdfSafe(`Valor ${computed.abilities[ab]}`), x + 2, cursorY + 7.2 * scale);

    // Salvaguarda
    let rowY = cursorY + 11.4 * scale;
    const save = computed.savingThrows[ab];
    drawProfCircle(doc, p, x + 3.2, rowY - 0.9, 1.1, save.proficient ? 1 : 0);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.4);
    doc.setTextColor(...p.ink);
    doc.text(pdfSafe(formatModifier(save.modifier)), x + 6, rowY);
    doc.setFont('helvetica', 'bold');
    doc.text('Salvaguarda', x + 12, rowY);

    // Perícias agrupadas
    const lineStep = 3.9 * scale;
    for (const skDef of skillsByAbility[ab]) {
      rowY += lineStep;
      const sk = computed.skills[skDef.key];
      const level: 0 | 1 | 2 = sk.expertise ? 2 : sk.proficient ? 1 : 0;
      drawProfCircle(doc, p, x + 3.2, rowY - 0.9, 1.05, level);
      doc.setFont('helvetica', level > 0 ? 'bold' : 'normal');
      doc.setFontSize(6.3);
      doc.setTextColor(...p.ink);
      doc.text(pdfSafe(formatModifier(sk.modifier)), x + 6, rowY);
      doc.text(pdfSafe(skDef.label), x + 12, rowY);
    }

    cursorY += ch + gap * scale;
  }

  // Sentidos passivos no final se couber
  if (cursorY + 9 <= y + maxH + 14) {
    drawCard(doc, p, x, cursorY, w, 9, p.softBg);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.6);
    doc.setTextColor(...p.muted);
    doc.text('PERCEP. PASSIVA  |  INVEST. PASSIVA  |  INTU. PASSIVA', x + w / 2, cursorY + 3.2, {
      align: 'center',
    });
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...p.ink);
    doc.text(
      pdfSafe(`${computed.passivePerception}       |       ${computed.passiveInvestigation}       |       ${computed.passiveInsight}`),
      x + w / 2,
      cursorY + 7.4,
      { align: 'center' }
    );
    cursorY += 11;
  }

  return cursorY;
}

export function drawDeathSavesBox(
  doc: jsPDF,
  p: Palette,
  character: Character,
  x: number,
  y: number,
  w: number
): number {
  const h = 11.5;
  drawCard(doc, p, x, y, w, h);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(5.8);
  doc.setTextColor(...p.muted);
  doc.text('SALVAGUARDAS CONTRA MORTE', x + 2.5, y + 3.5);

  const drawRow = (label: string, ry: number, count: number) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.2);
    doc.setTextColor(...p.ink);
    doc.text(label, x + 2.5, ry);
    for (let i = 0; i < 3; i += 1) {
      drawProfCircle(doc, p, x + 18 + i * 5, ry - 0.8, 1.3, i < count ? 1 : 0);
    }
  };
  drawRow('Sucessos', y + 6.9, character.deathSaves.successes);
  drawRow('Falhas', y + 10.1, character.deathSaves.failures);

  // Exaustão / Condições resumidas no lado direito
  const midX = x + w * 0.56;
  doc.setDrawColor(...p.border);
  doc.line(midX - 2, y + 1.5, midX - 2, y + h - 1.5);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(5.8);
  doc.setTextColor(...p.muted);
  doc.text(`EXAUSTÃO: ${character.exhaustionLevel}/6`, midX, y + 3.8);
  const condNames = character.conditions
    .filter((c) => c !== 'exaustao')
    .map((id) => COMPENDIUM.conditions.find((c) => c.id === id)?.name ?? id);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6);
  doc.setTextColor(...p.ink);
  const condLines = doc.splitTextToSize(
    pdfSafe(condNames.length > 0 ? `Cond.: ${condNames.join(', ')}` : 'Condições: nenhuma'),
    w - (midX - x) - 2
  );
  doc.text(condLines.slice(0, 2), midX, y + 7.2);

  return y + h + 2.5;
}

export function drawWeaponsTable(
  doc: jsPDF,
  p: Palette,
  computed: ComputedCharacter,
  x: number,
  y: number,
  w: number,
  maxRows = 6
): number {
  let cy = drawSectionHeader(doc, p, x, y, w, 'Ataques, Armas & Maestrias');
  const colW = [w * 0.34, w * 0.14, w * 0.25, w * 0.27];
  doc.setFillColor(...p.softBg);
  doc.rect(x, cy, w, 4.8, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(5.9);
  doc.setTextColor(...p.muted);
  doc.text('ARMA', x + 2, cy + 3.4);
  doc.text('ATQ.', x + colW[0] + 2, cy + 3.4);
  doc.text('DANO / TIPO', x + colW[0] + colW[1] + 2, cy + 3.4);
  doc.text('MAESTRIA', x + colW[0] + colW[1] + colW[2] + 2, cy + 3.4);
  cy += 4.8;

  const attacks = computed.weaponAttacks.slice(0, maxRows);
  const rowCount = Math.max(attacks.length, 3);
  for (let i = 0; i < rowCount; i += 1) {
    const atk = attacks[i];
    const rh = 6.2;
    doc.setDrawColor(...p.border);
    doc.setLineWidth(0.2);
    doc.setFillColor(...(i % 2 === 0 ? p.cardBg : p.softBg));
    doc.rect(x, cy, w, rh, 'FD');

    if (atk) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6.6);
      doc.setTextColor(...p.ink);
      doc.text(pdfSafe(atk.weapon.name), x + 2, cy + 4.1);
      doc.setFont('helvetica', 'bold');
      doc.text(pdfSafe(formatModifier(atk.attackBonus)), x + colW[0] + 2, cy + 4.1);
      doc.setFont('helvetica', 'normal');
      const dmgTxt = `${atk.damageDice}${atk.damageBonus >= 0 ? `+${atk.damageBonus}` : atk.damageBonus} ${atk.damageType}`;
      doc.text(pdfSafe(dmgTxt), x + colW[0] + colW[1] + 2, cy + 4.1);
      doc.setFontSize(6.1);
      doc.setTextColor(...(atk.isMastered ? p.accentText : p.muted));
      doc.text(
        pdfSafe(atk.isMastered ? `${atk.weapon.mastery} (Ativa)` : atk.weapon.mastery),
        x + colW[0] + colW[1] + colW[2] + 2,
        cy + 4.1
      );
    }
    cy += rh;
  }
  doc.setTextColor(...p.ink);
  return cy + 2.5;
}

export function drawTrainingBox(
  doc: jsPDF,
  p: Palette,
  character: Character,
  computed: ComputedCharacter,
  x: number,
  y: number,
  w: number
): number {
  const meta = getCharacterMeta(character, computed);
  let cy = drawSectionHeader(doc, p, x, y, w, 'Treinamento, Proficiências & Idiomas');
  const h = 23;
  drawCard(doc, p, x, cy, w, h);

  const armorTrain = new Set<string>(meta.cls?.armorTraining ?? []);
  const hasLight = armorTrain.has('Leves');
  const hasMed = armorTrain.has('Médias');
  const hasHeavy = armorTrain.has('Pesadas');
  const hasShield = armorTrain.has('Escudos');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(5.9);
  doc.setTextColor(...p.muted);
  doc.text('ARMADURAS:', x + 2.2, cy + 4.2);
  const armors: [string, boolean][] = [
    ['Leve', hasLight],
    ['Média', hasMed],
    ['Pesada', hasHeavy],
    ['Escudo', hasShield],
  ];
  let ax = x + 19;
  for (const [lbl, chk] of armors) {
    drawCheckbox(doc, p, ax, cy + 1.8, 2.8, chk);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.2);
    doc.setTextColor(...p.ink);
    doc.text(lbl, ax + 3.6, cy + 4.2);
    ax += 16.5;
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6);
  doc.setTextColor(...p.muted);
  doc.text('Armas:', x + 2.2, cy + 9);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...p.ink);
  const wpTxt = (meta.cls?.weaponProficiencies ?? ['—']).join(', ');
  doc.text(doc.splitTextToSize(pdfSafe(wpTxt), w - 15).slice(0, 1), x + 13, cy + 9);

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...p.muted);
  doc.text('Ferramentas:', x + 2.2, cy + 13.8);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...p.ink);
  const toolTxt =
    computed.toolProficiencies.length > 0
      ? computed.toolProficiencies.map((t) => t.name).join(', ')
      : '—';
  doc.text(doc.splitTextToSize(pdfSafe(toolTxt), w - 21).slice(0, 1), x + 19, cy + 13.8);

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...p.muted);
  doc.text('Idiomas:', x + 2.2, cy + 18.6);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...p.ink);
  const langTxt = character.languages.length > 0 ? character.languages.join(', ') : 'Comum';
  doc.text(doc.splitTextToSize(pdfSafe(langTxt), w - 16).slice(0, 1), x + 14.5, cy + 18.6);

  return cy + h + 2.5;
}

export function drawCompactFeaturesBox(
  doc: jsPDF,
  p: Palette,
  character: Character,
  computed: ComputedCharacter,
  x: number,
  y: number,
  w: number,
  h: number
): number {
  let cy = drawSectionHeader(
    doc,
    p,
    x,
    y,
    w,
    'Características de Classe, Espécie & Talentos'
  );
  const boxH = Math.max(20, h - 5.2);
  drawCard(doc, p, x, cy, w, boxH);

  let ry = cy + 4;
  const maxY = cy + boxH - 2.5;

  const writeGroup = (title: string, items: { name: string; sub?: string }[]) => {
    if (items.length === 0 || ry > maxY - 4) return;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.2);
    doc.setTextColor(...p.accentText);
    doc.text(pdfSafe(title.toUpperCase()), x + 2.2, ry);
    ry += 3.5;

    for (const item of items) {
      if (ry > maxY) {
        doc.setFont('helvetica', 'italic');
        doc.setFontSize(5.7);
        doc.setTextColor(...p.muted);
        doc.text('(... consulte o modelo Completa + Grimório para descrições integrais)', x + 2.2, maxY);
        ry = maxY + 5;
        return;
      }
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6.2);
      doc.setTextColor(...p.ink);
      const line = item.sub ? `${item.name} — ${item.sub}` : item.name;
      const wrapped = doc.splitTextToSize(pdfSafe(line), w - 4.4);
      doc.text(wrapped[0], x + 2.2, ry);
      ry += 3.4;
    }
    ry += 1.4;
  };

  const species = COMPENDIUM.species.find((s) => s.id === character.speciesId);
  writeGroup(
    'Talentos',
    computed.activeFeats.map((f) => ({ name: f.name, sub: f.summary }))
  );
  writeGroup(
    `Traços (${species?.name ?? 'Espécie'})`,
    (species?.traits ?? []).map((t) => ({ name: t.name, sub: t.description }))
  );
  writeGroup(
    'Recursos de Classe & Subclasse',
    computed.activeFeatures
      .filter((f) => !species?.traits.some((st) => st.id === f.id))
      .map((f) => ({
        name: f.level ? `${f.name} (Nv. ${f.level})` : f.name,
        sub: f.description,
      }))
  );

  return cy + boxH + 2.5;
}

export function drawSpellSlotsPanel(
  doc: jsPDF,
  p: Palette,
  character: Character,
  computed: ComputedCharacter,
  x: number,
  y: number,
  w: number
): number {
  const title = computed.spellcasting.combinedCasterLevel
    ? `Espaços de Magia (Multiclasse NC ${computed.spellcasting.combinedCasterLevel})`
    : 'Espaços de Magia';
  let cy = drawSectionHeader(doc, p, x, y, w, title);

  const circles = Object.entries(computed.spellcasting.slots);
  const pactCircles = Object.entries(computed.spellcasting.pactSlots ?? {});
  const totalItems = circles.length + pactCircles.length;

  if (totalItems === 0) {
    drawCard(doc, p, x, cy, w, 12);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(...p.muted);
    doc.text('Sem espaços de magia ativos neste nível.', x + 3, cy + 7.2);
    return cy + 14.5;
  }

  const cols = 3;
  const gap = 2;
  const cw = (w - gap * (cols - 1)) / cols;
  const ch = 10;
  let row = 0;
  let col = 0;

  const drawSlotCard = (circle: string, total: number, used: number, isPact: boolean) => {
    const bx = x + col * (cw + gap);
    const by = cy + row * (ch + gap);
    drawCard(doc, p, bx, by, cw, ch, isPact ? p.accentSoft : p.cardBg);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.2);
    doc.setTextColor(...(isPact ? p.accentText : p.ink));
    doc.text(
      pdfSafe(isPact ? `${circle}º Pacto` : `${circle}º Círculo`),
      bx + 2.2,
      by + 3.8
    );
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(5.5);
    doc.setTextColor(...p.muted);
    doc.text(`${total} total`, bx + cw - 2.2, by + 3.8, { align: 'right' });

    for (let i = 0; i < total; i += 1) {
      drawCheckbox(doc, p, bx + 2.2 + i * 4.2, by + 5.2, 3.1, i < used);
    }
    col += 1;
    if (col >= cols) {
      col = 0;
      row += 1;
    }
  };

  for (const [cStr, total] of circles) {
    drawSlotCard(cStr, total, character.usedSpellSlots[Number(cStr)] ?? 0, false);
  }
  for (const [cStr, total] of pactCircles) {
    drawSlotCard(cStr, total, character.usedPactSpellSlots?.[Number(cStr)] ?? 0, true);
  }

  const rowsUsed = col === 0 ? row : row + 1;
  return cy + rowsUsed * (ch + gap) + 1.5;
}

export function drawSpellcastingHeaderBar(
  doc: jsPDF,
  p: Palette,
  computed: ComputedCharacter,
  x: number,
  y: number,
  w: number
): number {
  const h = 13.5;
  drawCard(doc, p, x, y, w, h, p.accentSoft);
  const cols = [
    { label: 'ATRIBUTO DE CONJURAÇÃO', val: ABILITY_LABELS[computed.spellcasting.ability].full },
    { label: 'CD DE SALVAGUARDA', val: String(computed.spellcasting.saveDc) },
    { label: 'ATAQUE MÁGICO', val: formatModifier(computed.spellcasting.attackBonus) },
    {
      label: 'LIMITE PREPARADAS / TRUQUES',
      val: `${computed.spellcasting.maxPreparedSpells} prep. · ${computed.spellcasting.maxCantrips} trq.`,
    },
  ];
  const cw = w / cols.length;
  cols.forEach((c, idx) => {
    const cx = x + idx * cw;
    if (idx > 0) {
      doc.setDrawColor(...p.border);
      doc.line(cx, y + 2, cx, y + h - 2);
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.3);
    doc.setTextColor(...p.muted);
    doc.text(pdfSafe(c.label), cx + cw / 2, y + 4.3, { align: 'center' });
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(idx === 3 ? 7.6 : 10.5);
    doc.setTextColor(...p.accentText);
    doc.text(pdfSafe(c.val), cx + cw / 2, y + 10.6, { align: 'center' });
  });
  return y + h + 2.5;
}

export function drawCoinsAndAttunement(
  doc: jsPDF,
  p: Palette,
  character: Character,
  x: number,
  y: number,
  w: number
): number {
  const coinsW = w * 0.52;
  const attW = w - coinsW - 2.5;

  drawCard(doc, p, x, y, coinsW, 13);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(5.6);
  doc.setTextColor(...p.muted);
  doc.text('MOEDAS (TESOURO)', x + 2.2, y + 3.5);
  const coinList: [string, number][] = [
    ['PL', character.coins.pp],
    ['PO', character.coins.gp],
    ['PE', character.coins.ep],
    ['PP', character.coins.sp],
    ['PC', character.coins.cp],
  ];
  const cw = (coinsW - 4) / coinList.length;
  coinList.forEach(([lbl, val], i) => {
    const cx = x + 2 + i * cw;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.5);
    doc.setTextColor(...p.muted);
    doc.text(lbl, cx + cw / 2, y + 6.8, { align: 'center' });
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...p.ink);
    doc.text(String(val), cx + cw / 2, y + 11.1, { align: 'center' });
  });

  const ax = x + coinsW + 2.5;
  drawCard(doc, p, ax, y, attW, 13);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(5.6);
  doc.setTextColor(...p.muted);
  doc.text('SINTONIZAÇÃO MÁGICA (MÁX. 3)', ax + 2.2, y + 3.5);
  const attuned = character.inventoryItems.filter((it) => it.attuned).slice(0, 3);
  for (let i = 0; i < 3; i += 1) {
    const item = attuned[i];
    drawCheckbox(doc, p, ax + 2.2, y + 4.9 + i * 2.7, 2.1, Boolean(item));
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(5.8);
    doc.setTextColor(...p.ink);
    doc.text(pdfSafe(item ? item.name : '___________________________'), ax + 5.3, y + 6.6 + i * 2.7);
  }
  return y + 15.5;
}
