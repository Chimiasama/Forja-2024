import type { jsPDF } from 'jspdf';
import { AbilityKey, Character, ComputedCharacter, SkillKey } from '../../../types/dnd2024';
import { COMPENDIUM } from '../../../data';
import { ABILITY_LABELS, ABILITY_ORDER, formatModifier } from '../../../rules/calculator';
import { WEAPON_MASTERY_SHORT_LABELS } from '../../../rules/constants';
import {
  CONTENT_W,
  MARGIN,
  PT_TO_MM,
  Palette,
  PdfPageBgMode,
  drawCard,
  drawCheckbox,
  drawProfCircle,
  drawSectionHeader,
  drawThemeShieldVector,
  fitSingleLine,
  getBannerSideInset,
  getCharacterMeta,
  pdfSafe,
} from '../palette';

export function drawTopBanner(
  doc: jsPDF,
  p: Palette,
  character: Character,
  computed: ComputedCharacter,
  badge?: string,
  mode: PdfPageBgMode = 'sheet'
): number {
  const meta = getCharacterMeta(character, computed);
  const h = 23;
  const sideInset = getBannerSideInset(p, mode);
  const bx = MARGIN + sideInset;
  const bw = CONTENT_W - sideInset * 2;
  const rightEdge = bx + bw;

  drawCard(doc, p, bx, MARGIN, bw, h, p.softBg);

  // Faixa lateral de destaque
  doc.setFillColor(...p.accent);
  doc.rect(bx, MARGIN, 2.2, h, 'F');

  // Retrato do personagem (opcional)
  let textLeft = bx + 5;
  if (character.portraitDataUrl && character.portraitDataUrl.startsWith('data:image/')) {
    try {
      const fmt = character.portraitDataUrl.startsWith('data:image/png')
        ? 'PNG'
        : character.portraitDataUrl.startsWith('data:image/webp')
          ? 'WEBP'
          : 'JPEG';
      const imgH = h - 3;
      const imgW = imgH * 0.75; // 3:4
      doc.addImage(character.portraitDataUrl, fmt, bx + 3.6, MARGIN + 1.5, imgW, imgH);
      doc.setDrawColor(...p.border);
      doc.setLineWidth(0.25);
      doc.rect(bx + 3.6, MARGIN + 1.5, imgW, imgH, 'S');
      textLeft = bx + 3.6 + imgW + 3;
    } catch {
      // ignora silenciosamente se o formato não for suportado pelo jsPDF
    }
  }

  // Tag do canto direito (calcula largura primeiro para reservar espaço do nome)
  const bannerRightEdge = rightEdge - 3;
  const badgeW = sideInset >= 24 ? 26 : 31;
  const maxNameW = badge ? rightEdge - (badgeW + 5) - textLeft : bannerRightEdge - textLeft;
  const maxInfoW = bannerRightEdge - textLeft;

  if (badge) {
    doc.setFillColor(...p.accent);
    doc.roundedRect(rightEdge - badgeW - 3, MARGIN + 3.5, badgeW, 6.2, 1, 1, 'F');
    const badgeFit = fitSingleLine(doc, badge.toUpperCase(), badgeW - 2.5, 6.0, 4.4, 'bold');
    doc.setTextColor(255, 255, 255);
    doc.text(badgeFit.text, rightEdge - 3 - badgeW / 2, MARGIN + 7.7, {
      align: 'center',
    });
  }

  // Nome
  const nameFit = fitSingleLine(doc, character.name || 'Sem Nome', maxNameW, 15.5, 9.0, 'bold');
  doc.setTextColor(...p.ink);
  doc.text(nameFit.text, textLeft, MARGIN + 8.5);

  // Subtítulo (Classe / Nível)
  const subFit = fitSingleLine(
    doc,
    `${meta.classSummary} · Nível ${character.level} · ${character.xp.toLocaleString('pt-BR')} XP`,
    maxInfoW,
    7.8,
    5.4,
    'normal'
  );
  doc.setTextColor(...p.muted);
  doc.text(subFit.text, textLeft, MARGIN + 13.5);

  // Linha de metadados
  const infoParts = [
    `Espécie: ${meta.species?.name ?? '—'}${meta.lineage ? ` (${meta.lineage.name})` : ''}`,
    `Antecedente: ${meta.background?.name ?? '—'}`,
    `Alinhamento: ${character.alignment || '—'}`,
    `Jogador: ${character.playerName || '—'}`,
  ];
  const infoFit = fitSingleLine(doc, infoParts.join('   |   '), maxInfoW, 7.0, 4.8, 'normal');
  doc.setTextColor(...p.muted);
  doc.text(infoFit.text, textLeft, MARGIN + 19.2);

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
  const gap = 1.8;
  const count = 7;
  const bw = (CONTENT_W - gap * (count - 1)) / count;

  const drawSimpleCard = (idx: number, label: string, value: string, sub: string, highlight = false) => {
    const bx = MARGIN + idx * (bw + gap);
    drawCard(doc, p, bx, y, bw, h, highlight ? p.accentSoft : p.cardBg);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.5);
    doc.setTextColor(...p.muted);
    doc.text(pdfSafe(label), bx + bw / 2, y + 3.6, { align: 'center' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(value.length > 6 ? 8.5 : 11);
    doc.setTextColor(...(highlight ? p.accentText : p.ink));
    doc.text(pdfSafe(value), bx + bw / 2, y + 10.2, { align: 'center' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(5.5);
    doc.setTextColor(...p.muted);
    doc.text(pdfSafe(sub), bx + bw / 2, y + 14.2, { align: 'center' });
  };

  const drawValueWithSlashBlank = (
    bx: number,
    yBase: number,
    textValue: string,
    fontSize: number,
    blankW: number,
    color: [number, number, number]
  ) => {
    const valText = pdfSafe(textValue);
    const sepText = ' / ';
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(fontSize);
    const valW = doc.getTextWidth(valText);
    doc.setFont('helvetica', 'normal');
    const sepW = doc.getTextWidth(sepText);
    const totalW = valW + sepW + blankW;
    const startX = bx + (bw - totalW) / 2;

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...color);
    doc.text(valText, startX, yBase);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...p.muted);
    doc.text(sepText, startX + valW, yBase);

    const lineX = startX + valW + sepW;
    doc.setDrawColor(...p.muted);
    doc.setLineWidth(0.28);
    doc.line(lineX, yBase + 0.5, lineX + blankW, yBase + 0.5);
  };

  const drawLabelWithBlank = (bx: number, yBase: number, labelText: string, blankW: number) => {
    const safeLabel = pdfSafe(labelText);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(5.5);
    const lblW = doc.getTextWidth(safeLabel);
    const totalW = lblW + 1 + blankW;
    const startX = bx + (bw - totalW) / 2;
    doc.setTextColor(...p.muted);
    doc.text(safeLabel, startX, yBase);
    doc.setDrawColor(...p.muted);
    doc.setLineWidth(0.22);
    doc.line(startX + lblW + 1, yBase + 0.4, startX + lblW + 1 + blankW, yBase + 0.4);
  };

  // 0: CA (escudo ilustrado temático ou vetorial nos 13 temas; card limpo no Padrão Limpo)
  if (p.decorStyle) {
    const bx = MARGIN;
    const cx = bx + bw / 2;
    const shieldH = h + 2.4;
    const shieldW = shieldH * 0.84;
    const shieldTop = y - 1.2;
    let drewImg = false;
    if (p.acShieldDataUrl) {
      try {
        doc.addImage(
          p.acShieldDataUrl,
          'PNG',
          cx - shieldW / 2,
          shieldTop,
          shieldW,
          shieldH,
          `forja-shield-${p.decorStyle}`,
          'FAST'
        );
        drewImg = true;
      } catch {
        drewImg = false;
      }
    }
    if (!drewImg) {
      drawThemeShieldVector(doc, p, cx, shieldTop + 0.4, shieldW * 0.9, shieldH * 0.92);
    }
    // Micro-rótulo CA no topo da face interna
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.2);
    doc.setTextColor(...p.accentText);
    doc.text('CA', cx, y + 4.3, { align: 'center' });

    // Placa central estilo mockup para contraste máximo do valor
    const plaqueW = Math.min(bw * 0.48, 11.4);
    const plaqueH = 6.2;
    doc.setFillColor(...p.cardBg);
    doc.setDrawColor(...p.border);
    doc.setLineWidth(0.28);
    doc.roundedRect(cx - plaqueW / 2, y + 5.2, plaqueW, plaqueH, 0.9, 0.9, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.8);
    doc.setTextColor(...p.ink);
    doc.text(pdfSafe(String(computed.armorClass)), cx, y + 9.8, { align: 'center' });
  } else {
    drawSimpleCard(0, 'CA', String(computed.armorClass), 'Classe Arm.', true);
  }
  // 1: INICIATIVA
  drawSimpleCard(1, 'INICIATIVA', formatModifier(computed.initiative), 'Bônus');
  // 2: DESLOCAMENTO
  drawSimpleCard(
    2,
    'DESLOC.',
    `${Math.round(computed.effectiveSpeedFeet * 0.3 * 10) / 10} m`,
    character.chosenSize
  );

  // 3: PV (MÁX / ATUAL) com espaço em branco para preencher a lápis
  {
    const bx = MARGIN + 3 * (bw + gap);
    drawCard(doc, p, bx, y, bw, h, p.accentSoft);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.3);
    doc.setTextColor(...p.muted);
    doc.text(pdfSafe('PV (MÁX / ATUAL)'), bx + bw / 2, y + 3.6, { align: 'center' });

    const maxHpStr = String(computed.maxHp);
    const hpFont = maxHpStr.length >= 3 ? 9 : 10.5;
    drawValueWithSlashBlank(bx, y + 10.2, maxHpStr, hpFont, 8.5, p.accentText);

    if (character.tempHp > 0) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(5.5);
      doc.setTextColor(...p.muted);
      doc.text(pdfSafe(`Temp.: +${character.tempHp}`), bx + bw / 2, y + 14.2, { align: 'center' });
    } else {
      drawLabelWithBlank(bx, y + 14.2, 'Temp.:', 7.5);
    }
  }

  // 4: DADOS DE VIDA (Total / Atual) com espaço em branco para preencher a lápis
  {
    const bx = MARGIN + 4 * (bw + gap);
    drawCard(doc, p, bx, y, bw, h, p.cardBg);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.5);
    doc.setTextColor(...p.muted);
    doc.text(pdfSafe('DADOS VIDA'), bx + bw / 2, y + 3.4, { align: 'center' });

    const dicePool = [...(computed.hitDicePool ?? [])]
      .filter((d) => d.count > 0)
      .sort((a, b) => a.sides - b.sides);

    const drawDieCell = (
      cx: number,
      cy: number,
      cellW: number,
      label: string,
      fontSize: number
    ) => {
      const valText = pdfSafe(label);
      const sepText = '/';
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(fontSize);
      const valW = doc.getTextWidth(valText);
      doc.setFont('helvetica', 'normal');
      const sepW = doc.getTextWidth(sepText);
      const spaceGap = 0.7;
      const blankW = Math.max(2.2, Math.min(5.2, cellW - valW - sepW - spaceGap * 2));
      const totalW = valW + spaceGap + sepW + spaceGap + blankW;
      const sx = cx + (cellW - totalW) / 2;

      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...p.ink);
      doc.text(valText, sx, cy);

      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...p.muted);
      doc.text(sepText, sx + valW + spaceGap, cy);

      const lx = sx + valW + spaceGap + sepW + spaceGap;
      doc.setDrawColor(...p.muted);
      doc.setLineWidth(0.22);
      doc.line(lx, cy + 0.45, lx + blankW, cy + 0.45);
    };

    if (dicePool.length <= 1) {
      if (meta.hitDiceText.length <= 6) {
        const hdFont = meta.hitDiceText.length >= 5 ? 8 : 8.8;
        drawValueWithSlashBlank(bx, y + 10.1, meta.hitDiceText, hdFont, 7.2, p.ink);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(5.5);
        doc.setTextColor(...p.muted);
        doc.text(pdfSafe('Total / Atual'), bx + bw / 2, y + 14.2, { align: 'center' });
      } else {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(meta.hitDiceText.length > 9 ? 6.8 : 7.6);
        doc.setTextColor(...p.ink);
        doc.text(pdfSafe(meta.hitDiceText), bx + bw / 2, y + 9.9, { align: 'center' });
        drawLabelWithBlank(bx, y + 14.2, 'Atual:', 7.5);
      }
    } else if (dicePool.length === 2) {
      drawDieCell(bx + 1.2, y + 7.4, bw - 2.4, `${dicePool[0].count}d${dicePool[0].sides}`, 6.8);
      drawDieCell(bx + 1.2, y + 11.4, bw - 2.4, `${dicePool[1].count}d${dicePool[1].sides}`, 6.8);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(4.9);
      doc.setTextColor(...p.muted);
      doc.text(pdfSafe('Total / Atual'), bx + bw / 2, y + 14.8, { align: 'center' });
    } else {
      const colW = (bw - 2.4) / 2;
      dicePool.slice(0, 4).forEach((d, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const cx = bx + 1.2 + col * colW;
        const cy = row === 0 ? y + 7.6 : y + 11.5;
        drawDieCell(cx, cy, colW, `${d.count}d${d.sides}`, 5.5);
      });
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(4.6);
      doc.setTextColor(...p.muted);
      doc.text(pdfSafe('Total / Atual'), bx + bw / 2, y + 14.9, { align: 'center' });
    }
  }

  // 5: PROFICIÊNCIA
  drawSimpleCard(
    5,
    'PROF.',
    formatModifier(computed.proficiencyBonus),
    `Passiva ${computed.passivePerception}`
  );

  // 6: INSPIRAÇÃO (caixa vazia para marcar a lápis; preenchida apenas se marcada na ficha)
  {
    const bx = MARGIN + 6 * (bw + gap);
    drawCard(doc, p, bx, y, bw, h, p.cardBg);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.5);
    doc.setTextColor(...p.muted);
    doc.text(pdfSafe('INSPIRAÇÃO'), bx + bw / 2, y + 3.6, { align: 'center' });

    const cbSize = 5.4;
    const cbX = bx + (bw - cbSize) / 2;
    const cbY = y + 5.7;
    if (character.heroicInspiration) {
      drawCheckbox(doc, p, cbX, cbY, cbSize, true);
    } else {
      doc.setDrawColor(...p.muted);
      doc.setLineWidth(0.32);
      doc.setFillColor(...p.cardBg);
      doc.rect(cbX, cbY, cbSize, cbSize, 'FD');
    }

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(5.5);
    doc.setTextColor(...p.muted);
    doc.text(pdfSafe('Heroica'), bx + bw / 2, y + 14.2, { align: 'center' });
  }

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
      const nameFit = fitSingleLine(doc, atk.weapon.name, colW[0] - 3, 6.6, 4.6, 'bold');
      doc.setTextColor(...p.ink);
      doc.text(nameFit.text, x + 2, cy + 4.1);

      const bonusFit = fitSingleLine(doc, formatModifier(atk.attackBonus), colW[1] - 2.5, 6.6, 4.8, 'bold');
      doc.text(bonusFit.text, x + colW[0] + 2, cy + 4.1);

      const dmgTxt = `${atk.damageDice}${atk.damageBonus >= 0 ? `+${atk.damageBonus}` : atk.damageBonus} ${atk.damageType}`;
      const dmgFit = fitSingleLine(doc, dmgTxt, colW[2] - 3, 6.5, 4.5, 'normal');
      doc.text(dmgFit.text, x + colW[0] + colW[1] + 2, cy + 4.1);

      const masteryTxt = atk.isMastered ? `${atk.weapon.mastery} (Ativa)` : atk.weapon.mastery;
      const mastFit = fitSingleLine(doc, masteryTxt, colW[3] - 3, 6.1, 4.4, 'normal');
      doc.setTextColor(...(atk.isMastered ? p.accentText : p.muted));
      doc.text(mastFit.text, x + colW[0] + colW[1] + colW[2] + 2, cy + 4.1);
    }
    cy += rh;
  }

  // Resumo rápido das Maestrias Ativas (1 linha por propriedade única)
  const activeMasteries = Array.from(
    new Set(attacks.filter((a) => a.isMastered).map((a) => a.weapon.mastery))
  );
  if (activeMasteries.length > 0) {
    const padX = 2.2;
    const innerW = w - padX * 2;
    const fontSize = 5.4;
    const lineH = fontSize * PT_TO_MM * 1.28;
    const measured: { label: string; labelW: number; first: string; rest: string[] }[] = [];
    let bodyH = 0;

    for (const m of activeMasteries) {
      const label = `${m}: `;
      const desc = pdfSafe(WEAPON_MASTERY_SHORT_LABELS[m] ?? '');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(fontSize);
      const labelW = doc.getTextWidth(label);
      doc.setFont('helvetica', 'normal');
      const firstCand = doc.splitTextToSize(desc, Math.max(20, innerW - labelW)) as string[];
      const first = firstCand[0] ?? '';
      const remainder = desc.slice(first.length).trimStart();
      const rest = remainder ? (doc.splitTextToSize(remainder, innerW) as string[]) : [];
      measured.push({ label, labelW, first, rest });
      bodyH += (1 + rest.length) * lineH + 0.35;
    }

    const noteH = 3.2 + bodyH + 1.3;
    doc.setFillColor(...p.accentSoft);
    doc.setDrawColor(...p.border);
    doc.setLineWidth(0.2);
    doc.rect(x, cy, w, noteH, 'FD');

    let my = cy + 2.8;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.2);
    doc.setTextColor(...p.accentText);
    doc.text(pdfSafe('MAESTRIAS ATIVAS (RESUMO)'), x + padX, my);
    my += 2.6;

    doc.setFontSize(fontSize);
    for (const item of measured) {
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...p.accentText);
      doc.text(pdfSafe(item.label), x + padX, my);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...p.ink);
      if (item.first) doc.text(item.first, x + padX + item.labelW, my);
      my += lineH;
      for (const ln of item.rest) {
        doc.text(ln, x + padX, my);
        my += lineH;
      }
      my += 0.35;
    }
    cy += noteH;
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

  const drawProfLine = (label: string, labelW: number, valueText: string, rowY: number) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6);
    doc.setTextColor(...p.muted);
    doc.text(label, x + 2.2, rowY);

    const maxValW = Math.max(20, w - labelW - 2.4);
    const safeVal = pdfSafe(valueText);
    const sizes = [6.0, 5.5, 5.0, 4.5];
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...p.ink);

    for (const sz of sizes) {
      doc.setFontSize(sz);
      const lines = doc.splitTextToSize(safeVal, maxValW) as string[];
      if (lines.length === 1) {
        doc.text(lines[0], x + labelW, rowY);
        return;
      }
      if (lines.length === 2 && sz <= 5.5) {
        const step = sz * PT_TO_MM * 1.15;
        doc.text(lines[0], x + labelW, rowY - step * 0.35);
        doc.text(lines[1], x + labelW, rowY + step * 0.65);
        return;
      }
    }
    const fallback = fitSingleLine(doc, safeVal, maxValW, 4.5, 4.0, 'normal');
    doc.text(fallback.text, x + labelW, rowY);
  };

  const wpTxt = (meta.cls?.weaponProficiencies ?? ['—']).join(', ');
  drawProfLine('Armas:', 13, wpTxt, cy + 9);

  const toolTxt =
    computed.toolProficiencies.length > 0
      ? computed.toolProficiencies.map((t) => t.name).join(', ')
      : '—';
  drawProfLine('Ferramentas:', 19, toolTxt, cy + 13.8);

  const langTxt = character.languages.length > 0 ? character.languages.join(', ') : 'Comum';
  drawProfLine('Idiomas:', 14.5, langTxt, cy + 18.6);

  return cy + h + 2.5;
}

/**
 * Gera um resumo curto e legível (1ª frase completa ou recorte limpo em limite de palavra)
 * para o quadrante compacto da página 1, evitando fontes microscópicas.
 * O texto integral continua disponível nas páginas seguintes (Completa + Grimório).
 */
function summarizeCompactText(input: string | undefined, maxChars = 118): string {
  if (!input) return '';
  const cleaned = pdfSafe(input).replace(/\s+/g, ' ').trim();
  if (!cleaned || cleaned.length <= maxChars) return cleaned;

  // Tenta encerrar no fim da primeira frase completa (ignora abreviações comuns como Nv., p., ex.)
  const sentenceRegex = /[^.!?]+[.!?]+/g;
  let candidate = '';
  let match: RegExpExecArray | null;
  while ((match = sentenceRegex.exec(cleaned)) !== null) {
    const chunk = match[0].trim();
    const next = candidate ? `${candidate} ${chunk}` : chunk;
    if (next.length >= 28 && next.length <= maxChars) {
      // Não para em abreviação curta como "Nv." ou "p."
      if (/\b(?:Nv|p|ex|máx|mín|aprox|cat|alt)\.\s*$/i.test(chunk)) {
        candidate = next;
        continue;
      }
      return next;
    }
    if (!candidate && chunk.length > maxChars) {
      break;
    }
    if (next.length > maxChars && candidate.length >= 28) {
      return candidate;
    }
    candidate = next;
  }

  // Fallback limpo: corta na última vírgula/ponto-e-vírgula/espaço antes do limite
  const slice = cleaned.slice(0, maxChars);
  const punctCut = Math.max(slice.lastIndexOf('; '), slice.lastIndexOf(': '));
  if (punctCut >= Math.floor(maxChars * 0.55)) {
    return `${slice.slice(0, punctCut).trimEnd()}...`;
  }
  const spaceCut = slice.lastIndexOf(' ');
  const trimmed = (spaceCut > 24 ? slice.slice(0, spaceCut) : slice)
    .replace(/[,;:\s-]+$/, '')
    .replace(/\s+(?:a|o|e|as|os|de|do|da|dos|das|em|no|na|nos|nas|com|por|para|que|se|um|uma|ao|à)$/i, '')
    .replace(/[,;:\s-]+$/, '');
  return `${trimmed}...`;
}

export function drawCompactFeaturesBox(
  doc: jsPDF,
  p: Palette,
  character: Character,
  computed: ComputedCharacter,
  x: number,
  y: number,
  w: number,
  h: number,
  options?: { hasFullDetailsPage?: boolean }
): number {
  let cy = drawSectionHeader(
    doc,
    p,
    x,
    y,
    w,
    'Características de Classe, Espécie & Talentos',
    options?.hasFullDetailsPage ? 'resumo · integral na pág. 2+' : 'resumo'
  );
  const boxH = Math.max(20, h - 5.2);
  drawCard(doc, p, x, cy, w, boxH);

  const innerX = x + 2.4;
  const maxLineW = w - 4.8;
  const hardMaxY = cy + boxH - 2.2;
  const species = COMPENDIUM.species.find((s) => s.id === character.speciesId);

  const rawGroups: { title: string; items: { name: string; sub?: string }[] }[] = [
    {
      title: 'Talentos',
      items: computed.activeFeats.map((f) => ({ name: f.name, sub: f.summary })),
    },
    {
      title: `Traços (${species?.name ?? 'Espécie'})`,
      items: (species?.traits ?? []).map((t) => ({ name: t.name, sub: t.description })),
    },
    {
      title: 'Recursos de Classe & Subclasse',
      items: computed.activeFeatures
        .filter((f) => !species?.traits.some((st) => st.id === f.id))
        .map((f) => ({
          name: f.level ? `${f.name} (Nv. ${f.level})` : f.name,
          sub: f.description,
        })),
    },
  ].filter((g) => g.items.length > 0);

  const totalItems = rawGroups.reduce((sum, g) => sum + g.items.length, 0);

  type LaidOutItem = {
    inline: boolean;
    prefix: string;
    prefixW: number;
    firstSub: string;
    nameLines: string[];
    restLines: string[];
  };

  type LayoutPlan = {
    fontSize: number;
    headerSize: number;
    lineH: number;
    itemGap: number;
    groupHeaderStep: number;
    groupGap: number;
    totalHeight: number;
    groups: { title: string; items: LaidOutItem[] }[];
  };

  const buildPlan = (fontSize: number, maxSummaryChars: number): LayoutPlan => {
    const headerSize = Math.max(6.2, fontSize);
    const lineH = fontSize * PT_TO_MM * 1.32;
    const itemGap = Math.max(0.7, fontSize * 0.14);
    const groupHeaderStep = headerSize * PT_TO_MM * 1.38 + 0.55;
    const groupGap = Math.max(0.95, fontSize * 0.19);
    let totalHeight = 0;

    const laidOutGroups = rawGroups.map((g) => {
      totalHeight += groupHeaderStep;
      const items: LaidOutItem[] = g.items.map((item) => {
        const safeName = pdfSafe(item.name).replace(/\s+/g, ' ').trim();
        const safeSub =
          maxSummaryChars > 0 ? summarizeCompactText(item.sub, maxSummaryChars) : '';
        const prefix = safeSub ? `• ${safeName}: ` : `• ${safeName}`;

        doc.setFontSize(fontSize);
        doc.setFont('helvetica', 'bold');
        const prefixW = doc.getTextWidth(prefix);

        if (!safeSub || prefixW >= maxLineW - 22) {
          const nameLines = doc.splitTextToSize(prefix, maxLineW) as string[];
          doc.setFont('helvetica', 'normal');
          const restLines = safeSub ? (doc.splitTextToSize(safeSub, maxLineW - 2) as string[]) : [];
          totalHeight += (nameLines.length + restLines.length) * lineH + itemGap;
          return {
            inline: false,
            prefix,
            prefixW,
            firstSub: '',
            nameLines,
            restLines,
          };
        }

        doc.setFont('helvetica', 'normal');
        const firstCandidates = doc.splitTextToSize(safeSub, maxLineW - prefixW) as string[];
        const firstSub = firstCandidates[0] ?? '';
        const remainder = safeSub.slice(firstSub.length).trimStart();
        const restLines = remainder ? (doc.splitTextToSize(remainder, maxLineW - 2) as string[]) : [];
        totalHeight += (1 + restLines.length) * lineH + itemGap;
        return {
          inline: true,
          prefix,
          prefixW,
          firstSub,
          nameLines: [],
          restLines,
        };
      });
      totalHeight += groupGap;
      return { title: g.title, items };
    });

    return {
      fontSize,
      headerSize,
      lineH,
      itemGap,
      groupHeaderStep,
      groupGap,
      totalHeight,
      groups: laidOutGroups,
    };
  };

  // Prioriza legibilidade: nunca cai abaixo de 6.6pt! Primeiro encurta os resumos, mantendo texto nítido.
  const startY = cy + 4.1;
  const availH = Math.max(10, hardMaxY - startY + 0.4);
  const attempts: [number, number][] = [
    [7.2, 145],
    [7.0, 120],
    [6.8, 100],
    [6.6, 85],
    [6.6, 60],
  ];
  let plan = buildPlan(attempts[0][0], attempts[0][1]);
  if (plan.totalHeight > availH) {
    for (let i = 1; i < attempts.length; i += 1) {
      const candidate = buildPlan(attempts[i][0], attempts[i][1]);
      plan = candidate;
      if (candidate.totalHeight <= availH) break;
    }
  }

  const fitsAll = plan.totalHeight <= availH;
  const noteSafeY = fitsAll ? hardMaxY + 0.3 : hardMaxY - 3.6;
  let ry = startY;
  let renderedItems = 0;
  let truncated = false;

  const markTruncated = () => {
    if (truncated) return;
    truncated = true;
    const remaining = Math.max(1, totalItems - renderedItems);
    const tailMsg = options?.hasFullDetailsPage
      ? `(+${remaining} ${remaining === 1 ? 'item continua' : 'itens continuam'} nas págs. seguintes com texto integral)`
      : `(+${remaining} ${remaining === 1 ? 'item' : 'itens'} · use "Completa + Grimório" para o texto integral)`;
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(6.0);
    doc.setTextColor(...p.muted);
    const tailFit = fitSingleLine(doc, tailMsg, maxLineW, 6.0, 5.2, 'italic');
    doc.text(tailFit.text, innerX, hardMaxY);
    ry = hardMaxY + 10;
  };

  for (const g of plan.groups) {
    if (truncated) break;
    if (ry > noteSafeY - plan.lineH) {
      markTruncated();
      break;
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(plan.headerSize);
    doc.setTextColor(...p.accentText);
    doc.text(pdfSafe(g.title.toUpperCase()), innerX, ry);
    ry += plan.groupHeaderStep;

    for (const item of g.items) {
      const itemLines = item.inline
        ? 1 + item.restLines.length
        : item.nameLines.length + item.restLines.length;
      const itemH = itemLines * plan.lineH;
      if (ry + Math.min(itemH, plan.lineH) > noteSafeY) {
        markTruncated();
        break;
      }
      doc.setFontSize(plan.fontSize);
      if (item.inline) {
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(...p.ink);
        doc.text(item.prefix, innerX, ry);
        if (item.firstSub) {
          doc.setFont('helvetica', 'normal');
          doc.text(item.firstSub, innerX + item.prefixW, ry);
        }
        ry += plan.lineH;
      } else {
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(...p.ink);
        for (const ln of item.nameLines) {
          if (ry > noteSafeY) {
            markTruncated();
            break;
          }
          doc.text(ln, innerX, ry);
          ry += plan.lineH;
        }
        if (truncated) break;
      }

      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...p.ink);
      for (const ln of item.restLines) {
        if (ry > noteSafeY) {
          markTruncated();
          break;
        }
        doc.text(ln, innerX + 2, ry);
        ry += plan.lineH;
      }
      if (truncated) break;
      renderedItems += 1;
      ry += plan.itemGap;
    }
    ry += plan.groupGap;
  }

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
    const lblFit = fitSingleLine(doc, c.label, cw - 3, 5.3, 4.0, 'bold');
    doc.setTextColor(...p.muted);
    doc.text(lblFit.text, cx + cw / 2, y + 4.3, { align: 'center' });

    const valFit = fitSingleLine(doc, c.val, cw - 3, idx === 3 ? 7.6 : 10.5, 5.4, 'bold');
    doc.setTextColor(...p.accentText);
    doc.text(valFit.text, cx + cw / 2, y + 10.6, { align: 'center' });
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
    const lineY = y + 6.6 + i * 2.7;
    drawCheckbox(doc, p, ax + 2.2, y + 4.9 + i * 2.7, 2.1, Boolean(item));
    if (item) {
      const itemFit = fitSingleLine(doc, item.name, attW - 7.5, 5.8, 4.4, 'normal');
      doc.setTextColor(...p.ink);
      doc.text(itemFit.text, ax + 5.3, lineY);
    } else {
      doc.setDrawColor(...p.border);
      doc.setLineWidth(0.22);
      doc.line(ax + 5.3, lineY + 0.35, ax + attW - 2.4, lineY + 0.35);
    }
  }
  return y + 15.5;
}
