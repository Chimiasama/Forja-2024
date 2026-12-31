import type { jsPDF } from 'jspdf';
import { Character, ComputedCharacter, WeaponMasteryProperty } from '../../../types/dnd2024';
import { COMPENDIUM } from '../../../data';
import { ABILITY_LABELS } from '../../../rules/calculator';
import { WEAPON_MASTERY_DESCRIPTIONS } from '../../../rules/constants';
import {
  CONTENT_W,
  MARGIN,
  PAGE_W,
  PT_TO_MM,
  Palette,
  drawCard,
  drawSectionHeader,
  fitSingleLine,
  fitWrappedText,
  getSafeBottom,
  paintPageBackground,
  pdfSafe,
} from '../palette';
import { drawCoinsAndAttunement, drawTopBanner } from './shared';

/* ===========================
 * SEÇÃO REUTILIZÁVEL: PÁGINA(S) DE VANTAGENS, CARACTERÍSTICAS & TALENTOS
 * =========================== */
export function renderFeaturesAndFeatsPages(
  doc: jsPDF,
  p: Palette,
  character: Character,
  computed: ComputedCharacter
) {
  const startNewPage = (subtitle: string) => {
    doc.addPage();
    paintPageBackground(doc, p);
    return drawTopBanner(doc, p, character, computed, subtitle);
  };

  let y = startNewPage('Características & Talentos');
  const species = COMPENDIUM.species.find((s) => s.id === character.speciesId);

  const safeBottom = getSafeBottom(p, 'sheet');
  const ensureSpace = (needed: number) => {
    if (y + needed > safeBottom) {
      y = startNewPage('Características (cont.)');
    }
  };

  const pageBodyTop = MARGIN + 23 + 3;
  const maxPageCardH = safeBottom - pageBodyTop;

  const drawFeatureBlock = (title: string, subtitle: string | undefined, body: string, bullets?: string[]) => {
    const measure = (bodySize: number) => {
      const bulletSize = Math.max(4.4, bodySize - 0.2);
      const bodyLineH = bodySize * PT_TO_MM * 1.3;
      const bulletLineH = bulletSize * PT_TO_MM * 1.28;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(bodySize);
      const bodyLines = doc.splitTextToSize(pdfSafe(body), CONTENT_W - 6) as string[];
      const bulletLines: string[] = [];
      if (bullets) {
        doc.setFontSize(bulletSize);
        for (const b of bullets) {
          const lines = doc.splitTextToSize(pdfSafe(`• ${b}`), CONTENT_W - 9) as string[];
          bulletLines.push(...lines);
        }
      }
      const cardH = 8.2 + bodyLines.length * bodyLineH + bulletLines.length * bulletLineH + 1.8;
      return { bodySize, bulletSize, bodyLineH, bulletLineH, bodyLines, bulletLines, cardH };
    };

    const scales = [6.6, 6.1, 5.7, 5.3, 4.9, 4.5];
    let layout = measure(scales[0]);
    if (layout.cardH > maxPageCardH) {
      for (let i = 1; i < scales.length; i += 1) {
        const candidate = measure(scales[i]);
        layout = candidate;
        if (candidate.cardH <= maxPageCardH) break;
      }
    }

    if (y + layout.cardH > safeBottom && y > pageBodyTop + 2) {
      y = startNewPage('Características (cont.)');
    }

    const drawHeader = (cardTop: number, titleSuffix = '') => {
      const innerW = CONTENT_W - 6;
      let titleMaxW = innerW;
      if (subtitle) {
        const subFit = fitSingleLine(doc, subtitle, innerW * 0.44, 6.1, 4.6, 'normal');
        const subW = doc.getTextWidth(subFit.text);
        titleMaxW = Math.max(24, innerW - subW - 3);
        doc.setTextColor(...p.muted);
        doc.text(subFit.text, PAGE_W - MARGIN - 3, cardTop + 4.2, { align: 'right' });
      }
      const titleFit = fitSingleLine(doc, `${title}${titleSuffix}`, titleMaxW, 7.5, 5.2, 'bold');
      doc.setTextColor(...p.accentText);
      doc.text(titleFit.text, MARGIN + 3, cardTop + 4.2);
    };

    if (y + layout.cardH <= safeBottom) {
      drawCard(doc, p, MARGIN, y, CONTENT_W, layout.cardH);
      drawHeader(y);

      let ty = y + 7.8;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(layout.bodySize);
      doc.setTextColor(...p.ink);
      for (const ln of layout.bodyLines) {
        doc.text(ln, MARGIN + 3, ty);
        ty += layout.bodyLineH;
      }
      doc.setFontSize(layout.bulletSize);
      for (const bl of layout.bulletLines) {
        doc.text(bl, MARGIN + 4.5, ty);
        ty += layout.bulletLineH;
      }
      y += layout.cardH + 2.2;
      return;
    }

    // Fallback raro (> 1 página mesmo em 4.5pt): continua em nova página sem cortar conteúdo
    const queue: { text: string; xOffset: number; size: number; lh: number }[] = [
      ...layout.bodyLines.map((text) => ({
        text,
        xOffset: 3,
        size: layout.bodySize,
        lh: layout.bodyLineH,
      })),
      ...layout.bulletLines.map((text) => ({
        text,
        xOffset: 4.5,
        size: layout.bulletSize,
        lh: layout.bulletLineH,
      })),
    ];
    let cursor = 0;
    let part = 0;
    while (cursor < queue.length) {
      if (part > 0) {
        y = startNewPage('Características (cont.)');
      }
      const availH = safeBottom - y;
      let usedH = 8.2 + 1.8;
      let end = cursor;
      while (end < queue.length) {
        if (usedH + queue[end].lh > availH && end > cursor) break;
        usedH += queue[end].lh;
        end += 1;
      }
      drawCard(doc, p, MARGIN, y, CONTENT_W, Math.min(usedH, availH));
      drawHeader(y, part > 0 ? ' (cont.)' : '');
      let ty = y + 7.8;
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...p.ink);
      for (let k = cursor; k < end; k += 1) {
        const ch = queue[k];
        doc.setFontSize(ch.size);
        doc.text(ch.text, MARGIN + ch.xOffset, ty);
        ty += ch.lh;
      }
      y += Math.min(usedH, availH) + 2.2;
      cursor = end;
      part += 1;
    }
  };

  // Talentos
  if (computed.activeFeats.length > 0) {
    ensureSpace(16);
    y = drawSectionHeader(doc, p, MARGIN, y, CONTENT_W, `Talentos & Dádivas (${computed.activeFeats.length})`);
    y += 1.5;
    for (const sel of character.featSelections) {
      if (sel.isAsi) {
        const inc = sel.asiIncreases ?? [];
        drawFeatureBlock(
          `Aumento no Valor de Atributo (${sel.sourceLabel})`,
          `Nível ${sel.levelAcquired}`,
          `+1 em ${ABILITY_LABELS[inc[0] ?? 'str'].full} e +1 em ${ABILITY_LABELS[inc[1] ?? 'str'].full}.`
        );
        continue;
      }
      const feat = COMPENDIUM.feats.find((f) => f.id === sel.featId);
      if (!feat) continue;
      const chosenParts: string[] = [];
      if (sel.chosenAbility) chosenParts.push(`Atributo: +1 ${ABILITY_LABELS[sel.chosenAbility].short}`);
      if (sel.chosenSkills?.length) {
        chosenParts.push(
          `Perícias: ${sel.chosenSkills.map((sk) => COMPENDIUM.skills.find((d) => d.key === sk)?.label ?? sk).join(', ')}`
        );
      }
      if (sel.chosenTools?.length) chosenParts.push(`Ferramentas: ${sel.chosenTools.join(', ')}`);
      if (sel.chosenExpertiseSkills?.length) {
        chosenParts.push(
          `Especialização: ${sel.chosenExpertiseSkills.map((sk) => COMPENDIUM.skills.find((d) => d.key === sk)?.label ?? sk).join(', ')}`
        );
      }
      const bullets = [...feat.benefits];
      if (chosenParts.length > 0) bullets.push(`Escolhas vinculadas — ${chosenParts.join(' · ')}`);
      drawFeatureBlock(feat.name, `${feat.category} · ${sel.sourceLabel}`, feat.summary, bullets);
    }
  }

  // Traços de Espécie
  if (species && species.traits.length > 0) {
    ensureSpace(16);
    y = drawSectionHeader(doc, p, MARGIN, y, CONTENT_W, `Traços de Espécie (${species.name})`);
    y += 1.5;
    for (const tr of species.traits) {
      drawFeatureBlock(tr.name, species.name, tr.description);
    }
  }

  // Recursos de Classe & Subclasse
  const classFeatures = computed.activeFeatures.filter(
    (f) => !species?.traits.some((st) => st.id === f.id)
  );
  if (classFeatures.length > 0) {
    ensureSpace(16);
    y = drawSectionHeader(
      doc,
      p,
      MARGIN,
      y,
      CONTENT_W,
      `Características de Classe & Subclasse (${classFeatures.length})`
    );
    y += 1.5;
    for (const cf of classFeatures) {
      drawFeatureBlock(cf.name, cf.level ? `Nível ${cf.level}` : undefined, cf.description);
    }
  }

  // Maestrias em Arma Ativas (descrição completa)
  const masteredByProp = new Map<WeaponMasteryProperty, string[]>();
  for (const atk of computed.weaponAttacks) {
    if (!atk.isMastered) continue;
    const list = masteredByProp.get(atk.weapon.mastery) ?? [];
    if (!list.includes(atk.weapon.name)) list.push(atk.weapon.name);
    masteredByProp.set(atk.weapon.mastery, list);
  }
  if (masteredByProp.size > 0) {
    ensureSpace(16);
    y = drawSectionHeader(
      doc,
      p,
      MARGIN,
      y,
      CONTENT_W,
      `Maestrias em Arma Ativas (${masteredByProp.size})`
    );
    y += 1.5;
    for (const [mastery, weapons] of masteredByProp.entries()) {
      drawFeatureBlock(
        mastery,
        `Armas: ${weapons.join(', ')}`,
        WEAPON_MASTERY_DESCRIPTIONS[mastery]
      );
    }
  }
}

/* ===========================
 * SEÇÃO REUTILIZÁVEL: PÁGINA DE EQUIPAMENTO & HISTÓRIA
 * =========================== */
export function renderInventoryAndLorePage(
  doc: jsPDF,
  p: Palette,
  character: Character,
  computed: ComputedCharacter
) {
  const safeBottom = getSafeBottom(p, 'sheet');
  doc.addPage();
  paintPageBackground(doc, p);
  let y = drawTopBanner(doc, p, character, computed, 'Equipamento & História');
  y = drawCoinsAndAttunement(doc, p, character, MARGIN, y, CONTENT_W);

  // Resumo de Carga
  drawCard(doc, p, MARGIN, y, CONTENT_W, 9, p.softBg);
  const loadFit = fitSingleLine(
    doc,
    `Carga carregada: ${computed.encumbrance.totalCarriedKg.toFixed(1)} kg / ${computed.encumbrance.carryingCapacityKg.toFixed(1)} kg   |   Guardada: ${computed.encumbrance.totalStoredKg.toFixed(1)} kg   |   Status: ${computed.encumbrance.status.toUpperCase()}   |   Riqueza total: ${computed.encumbrance.totalWealthGp.toFixed(1)} PO`,
    CONTENT_W - 6,
    6.6,
    4.8,
    'bold'
  );
  doc.setTextColor(...p.ink);
  doc.text(loadFit.text, MARGIN + 3, y + 5.7);
  y += 11.5;

  // Itens por recipiente
  y = drawSectionHeader(doc, p, MARGIN, y, CONTENT_W, 'Inventário Detalhado por Recipiente');
  const colW = [CONTENT_W * 0.44, 14, 16, 18, CONTENT_W - CONTENT_W * 0.44 - 48];
  for (const container of character.containers) {
    const items = character.inventoryItems.filter((it) => it.containerId === container.id);
    if (items.length === 0) continue;
    if (y > safeBottom - 22) {
      doc.addPage();
      paintPageBackground(doc, p);
      y = drawTopBanner(doc, p, character, computed, 'Equipamento (cont.)');
    }
    doc.setFillColor(...p.softBg);
    doc.rect(MARGIN, y, CONTENT_W, 5.2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.6);
    doc.setTextColor(...p.accentText);
    doc.text(
      pdfSafe(`${container.name}${container.dropped ? ' (largado / não soma na carga)' : ''}`),
      MARGIN + 2.5,
      y + 3.6
    );
    y += 5.2;

    for (let i = 0; i < items.length; i += 1) {
      if (y > safeBottom - 8) {
        doc.addPage();
        paintPageBackground(doc, p);
        y = drawTopBanner(doc, p, character, computed, 'Equipamento (cont.)');
      }
      const it = items[i];
      doc.setFillColor(...(i % 2 === 0 ? p.cardBg : p.softBg));
      doc.setDrawColor(...p.border);
      doc.setLineWidth(0.18);
      doc.rect(MARGIN, y, CONTENT_W, 5.1, 'FD');

      const nameFit = fitSingleLine(
        doc,
        `${it.name}${it.equipped ? ' [Eq.]' : ''}${it.attuned ? ' [Sint.]' : ''}`,
        colW[0] - 3.2,
        6.3,
        4.6,
        it.equipped ? 'bold' : 'normal'
      );
      doc.setTextColor(...p.ink);
      doc.text(nameFit.text, MARGIN + 2.2, y + 3.5);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.3);
      doc.text(`${it.quantity}x`, MARGIN + colW[0] + 1, y + 3.5);
      doc.text(`${(it.weightKg * it.quantity).toFixed(1)} kg`, MARGIN + colW[0] + colW[1] + 1, y + 3.5);
      doc.text(`${(it.valueGp * it.quantity).toFixed(1)} PO`, MARGIN + colW[0] + colW[1] + colW[2] + 1, y + 3.5);

      const noteFit = fitSingleLine(doc, it.notes || it.category, colW[4] - 2.6, 6.2, 4.4, 'normal');
      doc.setTextColor(...p.muted);
      doc.text(noteFit.text, MARGIN + colW[0] + colW[1] + colW[2] + colW[3] + 1, y + 3.5);
      y += 5.1;
    }
    y += 2;
  }

  // História & Notas
  if (y < safeBottom - 26) {
    y += 1.5;
    const rem = safeBottom - y;
    const half = (CONTENT_W - 3) / 2;
    const cardBodyH = rem - 5.2;

    let ly = drawSectionHeader(doc, p, MARGIN, y, half, 'História & Antecedente');
    drawCard(doc, p, MARGIN, ly, half, cardBodyH);
    const backFit = fitWrappedText(
      doc,
      character.backstory || '—',
      half - 4.5,
      Math.max(10, cardBodyH - 5.5),
      [6.5, 5.9, 5.4, 4.9, 4.4],
      1.28,
      'normal'
    );
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(backFit.fontSize);
    doc.setTextColor(...p.ink);
    let bty = ly + 4.2;
    for (const ln of backFit.lines) {
      doc.text(ln, MARGIN + 2.2, bty);
      bty += backFit.lineH;
    }

    const nx = MARGIN + half + 3;
    let ny = drawSectionHeader(doc, p, nx, y, half, 'Notas de Campanha');
    drawCard(doc, p, nx, ny, half, cardBodyH);
    const notesFit = fitWrappedText(
      doc,
      character.notes || '—',
      half - 4.5,
      Math.max(10, cardBodyH - 5.5),
      [6.5, 5.9, 5.4, 4.9, 4.4],
      1.28,
      'normal'
    );
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(notesFit.fontSize);
    doc.setTextColor(...p.ink);
    let nty = ny + 4.2;
    for (const ln of notesFit.lines) {
      doc.text(ln, nx + 2.2, nty);
      nty += notesFit.lineH;
    }
  }
}

export function renderBlankNotesPage(
  doc: jsPDF,
  p: Palette,
  character: Character,
  computed: ComputedCharacter
) {
  const safeBottom = getSafeBottom(p, 'grimoire');
  doc.addPage();
  paintPageBackground(doc, p, 'grimoire');
  let y = drawTopBanner(doc, p, character, computed, 'Notas & Diário', 'grimoire');
  y = drawSectionHeader(doc, p, MARGIN, y, CONTENT_W, 'Anotações de Sessão, NPCs, Missões & Tesouro');
  drawCard(doc, p, MARGIN, y, CONTENT_W, safeBottom - y);
  doc.setDrawColor(...p.border);
  doc.setLineWidth(0.18);
  let ly = y + 8;
  while (ly < safeBottom - 4) {
    doc.line(MARGIN + 4, ly, PAGE_W - MARGIN - 4, ly);
    ly += 7.2;
  }
}

/* ===========================
 * SEÇÃO OPCIONAL: FOLHA DE REFERÊNCIA DE COMBATE (MAESTRIAS & ESTILOS DE LUTA)
 * =========================== */
export function renderCombatReferencePage(
  doc: jsPDF,
  p: Palette,
  character: Character,
  computed: ComputedCharacter
) {
  const safeBottom = getSafeBottom(p, 'grimoire');
  const startNewPage = (badge: string) => {
    doc.addPage();
    paintPageBackground(doc, p, 'grimoire');
    return drawTopBanner(doc, p, character, computed, badge, 'grimoire');
  };

  let y = startNewPage('Referência · Combate');
  const pageBodyTop = MARGIN + 23 + 3;
  const ensureSpace = (needed: number) => {
    if (y + needed > safeBottom && y > pageBodyTop + 2) {
      y = startNewPage('Referência (cont.)');
    }
  };

  const drawRefCard = (
    title: string,
    rightLabel: string | undefined,
    body: string,
    bullets?: string[],
    highlight = false
  ) => {
    const bodySize = 6.3;
    const bulletSize = 6.0;
    const bodyLineH = bodySize * PT_TO_MM * 1.3;
    const bulletLineH = bulletSize * PT_TO_MM * 1.28;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(bodySize);
    const bodyLines = doc.splitTextToSize(pdfSafe(body), CONTENT_W - 6) as string[];
    const bulletLines: string[] = [];
    if (bullets) {
      doc.setFontSize(bulletSize);
      for (const b of bullets) {
        bulletLines.push(...(doc.splitTextToSize(pdfSafe(`• ${b}`), CONTENT_W - 9) as string[]));
      }
    }
    const cardH = 7.6 + bodyLines.length * bodyLineH + bulletLines.length * bulletLineH + 1.8;
    ensureSpace(cardH);

    drawCard(doc, p, MARGIN, y, CONTENT_W, cardH, highlight ? p.accentSoft : p.cardBg);
    const innerW = CONTENT_W - 6;
    let titleMaxW = innerW;
    if (rightLabel) {
      const rFit = fitSingleLine(doc, rightLabel, innerW * 0.5, 5.9, 4.5, 'normal');
      const rw = doc.getTextWidth(rFit.text);
      titleMaxW = Math.max(24, innerW - rw - 3);
      doc.setTextColor(...(highlight ? p.accentText : p.muted));
      doc.text(rFit.text, PAGE_W - MARGIN - 3, y + 4.1, { align: 'right' });
    }
    const tFit = fitSingleLine(doc, title, titleMaxW, 7.2, 5.0, 'bold');
    doc.setTextColor(...(highlight ? p.accentText : p.ink));
    doc.text(tFit.text, MARGIN + 3, y + 4.1);

    let ty = y + 7.5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(bodySize);
    doc.setTextColor(...p.ink);
    for (const ln of bodyLines) {
      if (ty > safeBottom - 2) break;
      doc.text(ln, MARGIN + 3, ty);
      ty += bodyLineH;
    }
    doc.setFontSize(bulletSize);
    for (const bl of bulletLines) {
      if (ty > safeBottom - 2) break;
      doc.text(bl, MARGIN + 4.5, ty);
      ty += bulletLineH;
    }
    y += cardH + 1.9;
  };

  // Agrupa armas deste personagem por maestria
  const activeWeaponsByMastery = new Map<WeaponMasteryProperty, string[]>();
  const unmasteredWeaponsByMastery = new Map<WeaponMasteryProperty, string[]>();
  for (const atk of computed.weaponAttacks) {
    const map = atk.isMastered ? activeWeaponsByMastery : unmasteredWeaponsByMastery;
    const list = map.get(atk.weapon.mastery) ?? [];
    if (!list.includes(atk.weapon.name)) list.push(atk.weapon.name);
    map.set(atk.weapon.mastery, list);
  }

  // 1) Estilos de Luta ativos do personagem
  const fightingStyles = computed.activeFeats.filter((f) => f.category === 'Estilo de Luta');
  if (fightingStyles.length > 0) {
    ensureSpace(16);
    y = drawSectionHeader(
      doc,
      p,
      MARGIN,
      y,
      CONTENT_W,
      `Estilos de Luta deste Personagem (${fightingStyles.length})`
    );
    y += 1.6;
    for (const fs of fightingStyles) {
      drawRefCard(fs.name, 'Estilo de Luta (Ativo)', fs.summary, fs.benefits, true);
    }
    y += 1.2;
  }

  // 2) Maestrias das armas que o personagem possui
  const charMasteries = Array.from(
    new Set([...activeWeaponsByMastery.keys(), ...unmasteredWeaponsByMastery.keys()])
  );
  if (charMasteries.length > 0) {
    ensureSpace(16);
    y = drawSectionHeader(
      doc,
      p,
      MARGIN,
      y,
      CONTENT_W,
      `Maestrias das Armas deste Personagem (${charMasteries.length})`
    );
    y += 1.6;
    for (const m of charMasteries) {
      const act = activeWeaponsByMastery.get(m) ?? [];
      const unm = unmasteredWeaponsByMastery.get(m) ?? [];
      const isMastered = act.length > 0;
      const rightParts: string[] = [];
      if (act.length > 0) rightParts.push(`ATIVA: ${act.join(', ')}`);
      if (unm.length > 0) rightParts.push(`Sem maestria: ${unm.join(', ')}`);
      drawRefCard(m, rightParts.join(' · '), WEAPON_MASTERY_DESCRIPTIONS[m], undefined, isMastered);
    }
    y += 1.2;
  }

  // 3) Guia completo — Todas as 8 Maestrias em Arma (D&D 2024)
  const allOrder: WeaponMasteryProperty[] = [
    'Afligir',
    'Derrubar',
    'Desacelerar',
    'Empurrar',
    'Entalhar',
    'Esfolar',
    'Fender',
    'Minar',
  ];
  ensureSpace(22);
  y = drawSectionHeader(
    doc,
    p,
    MARGIN,
    y,
    CONTENT_W,
    'Guia Rápido — Todas as 8 Maestrias em Arma (PHB 2024)'
  );
  y += 1.6;

  for (const m of allOrder) {
    const isOwnedActive = activeWeaponsByMastery.has(m);
    const weaponsWithMastery = COMPENDIUM.weapons
      .filter((w) => w.mastery === m)
      .slice(0, 5)
      .map((w) => w.name);
    const exText = weaponsWithMastery.length > 0 ? `Ex.: ${weaponsWithMastery.join(', ')}` : '';
    const rightTag = isOwnedActive ? `ATIVA · ${exText}` : exText;
    drawRefCard(m, rightTag, WEAPON_MASTERY_DESCRIPTIONS[m], undefined, isOwnedActive);
  }
}
