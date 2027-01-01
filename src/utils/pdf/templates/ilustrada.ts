import type { jsPDF } from 'jspdf';
import { Character, ComputedCharacter } from '../../../types/dnd2024';
import { COMPENDIUM } from '../../../data';
import { ABILITY_LABELS, ABILITY_ORDER, formatModifier } from '../../../rules/calculator';
import { computeCharacterResources } from '../../../rules/resources';
import type { ThemePalette } from '../../../data/themes';
import {
  PAGE_H,
  PAGE_W,
  Palette,
  fitSingleLine,
  fitWrappedText,
  getCharacterMeta,
  pdfSafe,
} from '../palette';

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface IntegratedLayout {
  titleText: string;
  subtitleText: string;
  titleColor: [number, number, number];
  headingColor: [number, number, number];
  inkColor: [number, number, number];
  mutedColor: [number, number, number];
  ruleColor: [number, number, number];
  accentFill: [number, number, number];
  accentSoft: [number, number, number];
  titleCenterY: number;
  subtitleY: number;
  banner: Box;
  hpBox: Box;
  shieldCx: number;
  shieldTopY: number;
  shieldLabelY: number;
  shieldValY: number;
  shieldSubY: number;
  combatRightBox: Box;
  attrX: number;
  attrW: number;
  attrH: number;
  attrYs: number[];
  skillsBox: Box;
  weaponsBox: Box;
  equipBox: Box;
  featuresBox: Box;
  spellsBox: Box;
  markerStyle: 'acorn' | 'snowflake';
  footerY: number;
}

const LAYOUTS: Partial<Record<ThemePalette, IntegratedLayout>> = {
  elfico: {
    titleText: 'FICHA DE PERSONAGEM',
    subtitleText: 'D&D 2024 - FLORESTA ÉLFICA',
    titleColor: [56, 40, 22],
    headingColor: [62, 78, 42],
    inkColor: [42, 32, 20],
    mutedColor: [104, 86, 62],
    ruleColor: [158, 134, 96],
    accentFill: [76, 118, 60],
    accentSoft: [236, 231, 208],
    titleCenterY: 45,
    subtitleY: 51.5,
    banner: { x: 53.5, y: 61.5, w: 103, h: 18 },
    hpBox: { x: 42, y: 99, w: 36.5, h: 19.5 },
    shieldCx: 105,
    shieldTopY: 94,
    shieldLabelY: 102.5,
    shieldValY: 115.5,
    shieldSubY: 123.5,
    combatRightBox: { x: 132, y: 99, w: 48, h: 19.5 },
    attrX: 28,
    attrW: 38,
    attrH: 10.1,
    attrYs: [129.4, 140.8, 152.2, 163.6, 175.0, 186.4],
    skillsBox: { x: 31, y: 204.5, w: 33.5, h: 49.5 },
    weaponsBox: { x: 78, y: 151.5, w: 53.5, h: 40 },
    equipBox: { x: 78, y: 205, w: 53.5, h: 58 },
    featuresBox: { x: 147.5, y: 144.5, w: 31.5, h: 35.5 },
    spellsBox: { x: 147.5, y: 202, w: 31.5, h: 34.5 },
    markerStyle: 'acorn',
    footerY: 291.5,
  },
  gelo: {
    titleText: 'FICHA DE PERSONAGEM',
    subtitleText: 'D&D 2024 - GELEIRA ANCESTRAL',
    titleColor: [24, 62, 96],
    headingColor: [22, 78, 118],
    inkColor: [20, 44, 68],
    mutedColor: [82, 112, 138],
    ruleColor: [130, 170, 200],
    accentFill: [2, 132, 199],
    accentSoft: [224, 242, 254],
    titleCenterY: 29,
    subtitleY: 35,
    banner: { x: 45.5, y: 47.5, w: 119.5, h: 18 },
    hpBox: { x: 35, y: 89.5, w: 42, h: 19 },
    shieldCx: 105,
    shieldTopY: 84,
    shieldLabelY: 91,
    shieldValY: 102,
    shieldSubY: 110,
    combatRightBox: { x: 133, y: 89.5, w: 42, h: 19 },
    attrX: 28.5,
    attrW: 37.5,
    attrH: 10.3,
    attrYs: [124.5, 136.6, 148.7, 160.9, 173.0, 185.1],
    skillsBox: { x: 30.5, y: 211.5, w: 33.5, h: 48 },
    weaponsBox: { x: 76.5, y: 134, w: 55, h: 54 },
    equipBox: { x: 76.5, y: 207.5, w: 55, h: 53.5 },
    featuresBox: { x: 145, y: 130.5, w: 35, h: 56 },
    spellsBox: { x: 145, y: 204, w: 35, h: 50 },
    markerStyle: 'snowflake',
    footerY: 291.5,
  },
};

export function hasIntegratedSheetLayout(themeId?: ThemePalette): boolean {
  return Boolean(themeId && LAYOUTS[themeId]);
}

function drawTinyAcorn(
  doc: jsPDF,
  cx: number,
  cy: number,
  level: 0 | 1 | 2,
  fill: [number, number, number]
) {
  doc.setDrawColor(84, 58, 32);
  doc.setLineWidth(0.18);
  if (level === 0) {
    doc.setFillColor(255, 252, 244);
    doc.circle(cx, cy + 0.15, 0.85, 'FD');
  } else {
    doc.setFillColor(...fill);
    doc.circle(cx, cy + 0.25, 0.85, 'FD');
    doc.setFillColor(102, 72, 42);
    doc.rect(cx - 0.9, cy - 0.85, 1.8, 0.65, 'FD');
    if (level === 2) {
      doc.setFillColor(252, 236, 178);
      doc.circle(cx, cy + 0.3, 0.3, 'F');
    }
  }
}

function drawTinySnowflake(
  doc: jsPDF,
  cx: number,
  cy: number,
  level: 0 | 1 | 2,
  fill: [number, number, number]
) {
  doc.setDrawColor(...(level === 0 ? ([130, 168, 198] as [number, number, number]) : fill));
  doc.setLineWidth(level === 0 ? 0.16 : 0.26);
  const r = 0.95;
  doc.line(cx, cy - r, cx, cy + r);
  doc.line(cx - r * 0.86, cy - r * 0.5, cx + r * 0.86, cy + r * 0.5);
  doc.line(cx + r * 0.86, cy - r * 0.5, cx - r * 0.86, cy + r * 0.5);
  if (level >= 1) {
    doc.setFillColor(...fill);
    doc.circle(cx, cy, level === 2 ? 0.52 : 0.36, 'F');
  }
}

function drawBoxTitle(doc: jsPDF, l: IntegratedLayout, b: Box, title: string): number {
  const fit = fitSingleLine(doc, title.toUpperCase(), b.w - 4.8, 5.8, 4.4, 'bold');
  doc.setTextColor(...l.headingColor);
  doc.text(fit.text, b.x + b.w / 2, b.y + 3.1, { align: 'center' });
  doc.setDrawColor(...l.ruleColor);
  doc.setLineWidth(0.2);
  doc.line(b.x + 2, b.y + 4.0, b.x + b.w - 2, b.y + 4.0);
  doc.setTextColor(...l.inkColor);
  return b.y + 5.5;
}

/**
 * Renderiza a folha principal do modelo 'ilustrada' em tela cheia (100% da área A4),
 * escrevendo todos os dados reais diretamente dentro das molduras pintadas do tema.
 */
export function renderIntegratedIllustratedSheet(
  doc: jsPDF,
  p: Palette,
  character: Character,
  computed: ComputedCharacter,
  themeId: ThemePalette,
  integratedBgDataUrl: string
): boolean {
  const l = LAYOUTS[themeId];
  if (!l) return false;

  // Fundo ilustrado em escala cheia (sem redução de 0.80)
  doc.setFillColor(...p.bg);
  doc.rect(0, 0, PAGE_W, PAGE_H, 'F');
  try {
    doc.addImage(
      integratedBgDataUrl,
      'JPEG',
      0,
      0,
      PAGE_W,
      PAGE_H,
      `forja-integrated-${themeId}`,
      'FAST'
    );
  } catch {
    return false;
  }

  const { species, background, classSummary, hitDiceText } = getCharacterMeta(character, computed);

  // 1. Título principal no espaço limpo superior entre os personagens
  const titleFit = fitSingleLine(doc, l.titleText, 102, 20, 14, 'bold');
  doc.setTextColor(...l.titleColor);
  doc.text(titleFit.text, PAGE_W / 2, l.titleCenterY, { align: 'center' });
  const subFit = fitSingleLine(doc, l.subtitleText, 92, 8.2, 6, 'bold');
  doc.setTextColor(...l.mutedColor);
  doc.text(subFit.text, PAGE_W / 2, l.subtitleY, { align: 'center' });

  // 2. Faixa superior (Nome, Espécie, Classe & Nível, Antecedente + KPIs rápidos)
  {
    const b = l.banner;
    const row1Y = b.y + 4.8;
    const colW = (b.w - 5) / 4;
    const fields: [string, string, number][] = [
      ['NOME DO PERSONAGEM', character.name || 'Sem nome', colW * 1.28],
      ['ESPÉCIE', species?.name ?? '-', colW * 0.68],
      ['CLASSE & NÍVEL', classSummary, colW * 1.26],
      ['ANTECEDENTE', background?.name ?? '-', colW * 0.78],
    ];
    let fx = b.x + 2.5;
    for (const [label, val, fw] of fields) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(4.2);
      doc.setTextColor(...l.mutedColor);
      doc.text(pdfSafe(label), fx, row1Y - 1.5);
      const valFit = fitSingleLine(doc, val, fw - 3.6, 7.2, 4.8, 'bold');
      doc.setTextColor(...l.inkColor);
      doc.text(valFit.text, fx, row1Y + 2.4);
      doc.setDrawColor(...l.ruleColor);
      doc.setLineWidth(0.18);
      doc.line(fx, row1Y + 3.2, fx + fw - 2.4, row1Y + 3.2);
      fx += fw;
    }

    // Linha 2 da faixa: Inspiração Heroica, Proficiência, Iniciativa, Deslocamento
    const row2Y = b.y + 13.6;
    const miniW = (b.w - 6) / 4;
    let mx = b.x + 2.5;
    // Checkbox Inspiração
    doc.setDrawColor(...l.headingColor);
    doc.setLineWidth(0.28);
    doc.setFillColor(...(character.heroicInspiration ? l.accentFill : ([255, 255, 255] as [number, number, number])));
    doc.rect(mx, row2Y - 2.6, 3.2, 3.2, 'FD');
    if (character.heroicInspiration) {
      doc.setDrawColor(255, 255, 255);
      doc.setLineWidth(0.4);
      doc.line(mx + 0.6, row2Y - 1.0, mx + 1.3, row2Y - 0.2);
      doc.line(mx + 1.3, row2Y - 0.2, mx + 2.6, row2Y - 2.0);
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(4.8);
    doc.setTextColor(...l.headingColor);
    doc.text(pdfSafe('INSPIRAÇÃO'), mx + 4.4, row2Y - 0.2);
    mx += miniW;

    const kpis: [string, string][] = [
      ['BÔNUS PROF.', formatModifier(computed.proficiencyBonus)],
      ['INICIATIVA', formatModifier(computed.initiative)],
      ['DESLOCAMENTO', `${Math.round(computed.effectiveSpeedFeet * 0.3 * 10) / 10} m`],
    ];
    for (const [label, val] of kpis) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(4.3);
      doc.setTextColor(...l.mutedColor);
      doc.text(pdfSafe(label), mx + miniW / 2 - 1, row2Y - 1.7, { align: 'center' });
      const vf = fitSingleLine(doc, val, miniW - 3, 7.6, 5.6, 'bold');
      doc.setTextColor(...l.inkColor);
      doc.text(vf.text, mx + miniW / 2 - 1, row2Y + 2.2, { align: 'center' });
      mx += miniW;
    }
  }

  // 3. Pontos de Vida (esquerda)
  {
    const b = l.hpBox;
    let y = drawBoxTitle(doc, l, b, 'Pontos de Vida');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.2);
    doc.setTextColor(...l.mutedColor);
    doc.text(pdfSafe('ATUAL / MÁXIMO'), b.x + 2.5, y + 1.8);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...l.inkColor);
    doc.text(pdfSafe(`${computed.maxHp}`), b.x + b.w - 3, y + 2.4, { align: 'right' });
    doc.setDrawColor(...l.ruleColor);
    doc.setLineWidth(0.24);
    doc.line(b.x + 2.5, y + 4.4, b.x + b.w - 11, y + 4.4);
    doc.setFontSize(6.5);
    doc.setTextColor(...l.mutedColor);
    doc.text('/', b.x + b.w - 9.8, y + 3.2);

    y += 7.8;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.0);
    doc.setTextColor(...l.mutedColor);
    doc.text(pdfSafe('PV TEMP.:'), b.x + 2.5, y + 1.8);
    doc.line(b.x + 12.5, y + 2.2, b.x + b.w - 2.5, y + 2.2);
    if (character.tempHp > 0) {
      doc.setFontSize(7.2);
      doc.setTextColor(...l.inkColor);
      doc.text(pdfSafe(`+${character.tempHp}`), b.x + 13.5, y + 1.6);
    }
  }

  // 4. Escudo Central de CA (sobre o escudo pintado!)
  {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(...l.headingColor);
    doc.text('CA', l.shieldCx, l.shieldLabelY, { align: 'center' });
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    doc.setTextColor(...l.titleColor);
    doc.text(String(computed.armorClass), l.shieldCx, l.shieldValY, { align: 'center' });
  }

  // 5. Bloco Combate Direita (Dados de Vida & Testes contra a Morte)
  {
    const b = l.combatRightBox;
    const midX = b.x + b.w * 0.42;
    const y0 = drawBoxTitle(doc, l, b, 'Dados de Vida  |  Morte');
    // Esquerda: Dados de Vida
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(4.6);
    doc.setTextColor(...l.mutedColor);
    doc.text(pdfSafe('TOTAL / ATUAL'), b.x + 1.8, y0 + 1.5);

    const dicePool = [...(computed.hitDicePool ?? [])]
      .filter((d) => d.count > 0)
      .sort((a, b2) => a.sides - b2.sides);
    const leftAreaW = midX - b.x - 3.4;

    const drawIlusDieCell = (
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
      const gap = 0.55;
      const blankW = Math.max(1.8, cellW - valW - sepW - gap * 2);

      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...l.inkColor);
      doc.text(valText, cx, cy);

      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...l.mutedColor);
      doc.text(sepText, cx + valW + gap, cy);

      const lx = cx + valW + gap + sepW + gap;
      doc.setDrawColor(...l.ruleColor);
      doc.setLineWidth(0.2);
      doc.line(lx, cy + 0.4, lx + blankW, cy + 0.4);
    };

    if (dicePool.length <= 1) {
      const dvFit = fitSingleLine(doc, hitDiceText, leftAreaW - 0.6, 7.6, 5.2, 'bold');
      doc.setTextColor(...l.inkColor);
      doc.text(dvFit.text, b.x + 2, y0 + 5.8);
      doc.setDrawColor(...l.ruleColor);
      doc.setLineWidth(0.2);
      doc.line(b.x + 2, y0 + 9.2, midX - 2, y0 + 9.2);
    } else if (dicePool.length === 2) {
      drawIlusDieCell(b.x + 1.8, y0 + 5.1, leftAreaW, `${dicePool[0].count}d${dicePool[0].sides}`, 5.8);
      drawIlusDieCell(b.x + 1.8, y0 + 8.8, leftAreaW, `${dicePool[1].count}d${dicePool[1].sides}`, 5.8);
    } else {
      const colW = leftAreaW / 2 - 0.4;
      dicePool.slice(0, 4).forEach((d, idx) => {
        const col = idx % 2;
        const row = Math.floor(idx / 2);
        const cx = b.x + 1.6 + col * (colW + 0.8);
        const cy = row === 0 ? y0 + 5.0 : y0 + 8.6;
        drawIlusDieCell(cx, cy, colW, `${d.count}d${d.sides}`, 4.7);
      });
    }

    // Divisória vertical sutil
    doc.line(midX, y0 - 0.5, midX, b.y + b.h - 2);

    // Direita: Testes contra a Morte (3 Sucessos / 3 Falhas)
    const rx = midX + 2.2;
    const drawDeathRow = (label: string, yy: number, filled: number) => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(4.6);
      doc.setTextColor(...l.mutedColor);
      doc.text(pdfSafe(label), rx, yy + 0.8);
      for (let i = 0; i < 3; i++) {
        const cx = rx + 11.5 + i * 3.8;
        doc.setDrawColor(...l.headingColor);
        doc.setLineWidth(0.24);
        doc.setFillColor(...(i < filled ? l.accentFill : ([255, 255, 255] as [number, number, number])));
        doc.rect(cx, yy - 1.4, 2.6, 2.6, 'FD');
      }
    };
    drawDeathRow('Sucessos', y0 + 2.2, character.deathSaves.successes);
    drawDeathRow('Falhas', y0 + 7.2, character.deathSaves.failures);
  }

  // 6. Seis Placas de Atributos (FOR, DES, CON, INT, SAB, CAR)
  ABILITY_ORDER.forEach((k, idx) => {
    const py = l.attrYs[idx];
    const mod = computed.abilityModifiers[k] - computed.exhaustionPenalty;
    const score = computed.abilities[k];
    const save = computed.savingThrows[k];

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(...l.titleColor);
    doc.text(ABILITY_LABELS[k].short, l.attrX + 1.8, py + 4.4);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(4.0);
    doc.setTextColor(...l.mutedColor);
    doc.text(pdfSafe(ABILITY_LABELS[k].full.toUpperCase()), l.attrX + 1.8, py + 7.7);

    // Salvaguarda alinhada à direita logo à esquerda da caixa de valor (zero sobreposição)
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(4.5);
    doc.setTextColor(...(save.proficient ? l.headingColor : l.mutedColor));
    doc.text(
      pdfSafe(`SV ${formatModifier(save.modifier)}${save.proficient ? '*' : ''}`),
      l.attrX + l.attrW - 17.6,
      py + 4.2,
      { align: 'right' }
    );

    // Valor do atributo (caixinha limpa à direita da placa)
    doc.setFillColor(255, 253, 248);
    doc.setDrawColor(...l.ruleColor);
    doc.setLineWidth(0.22);
    doc.roundedRect(l.attrX + l.attrW - 16.5, py + 1.4, 8.2, l.attrH - 2.8, 0.8, 0.8, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...l.inkColor);
    doc.text(String(score), l.attrX + l.attrW - 12.4, py + 6.4, { align: 'center' });

    // Modificador em destaque à extrema direita
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.2);
    doc.setTextColor(...l.headingColor);
    doc.text(formatModifier(mod), l.attrX + l.attrW - 4.0, py + 6.6, { align: 'center' });
  });

  // 7. Caixa de 18 Perícias + Percepção Passiva
  {
    const b = l.skillsBox;
    let sy = drawBoxTitle(doc, l, b, 'Perícias');
    const footerH = 6.2;
    const listH = b.y + b.h - footerH - sy;
    const rowH = Math.min(2.65, listH / COMPENDIUM.skills.length);
    sy += 0.9;

    for (const def of COMPENDIUM.skills) {
      const sk = computed.skills[def.key];
      const lvl: 0 | 1 | 2 = sk.expertise ? 2 : sk.proficient ? 1 : 0;
      if (l.markerStyle === 'acorn') {
        drawTinyAcorn(doc, b.x + 2.2, sy - 0.55, lvl, l.accentFill);
      } else {
        drawTinySnowflake(doc, b.x + 2.2, sy - 0.55, lvl, l.accentFill);
      }
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(5.0);
      doc.setTextColor(...l.headingColor);
      doc.text(formatModifier(sk.modifier), b.x + 7.4, sy, { align: 'right' });

      const nameFit = fitSingleLine(doc, def.label, b.w - 9.5, 5.1, 4.0, lvl > 0 ? 'bold' : 'normal');
      doc.setTextColor(...l.inkColor);
      doc.text(nameFit.text, b.x + 8.6, sy);
      sy += rowH;
    }

    // Percepção Passiva no rodapé da caixa (alinhada à direita em elfico p/ não tocar a coruja)
    const ppY = b.y + b.h - 2.4;
    doc.setDrawColor(...l.ruleColor);
    doc.setLineWidth(0.2);
    doc.line(b.x + (l.markerStyle === 'acorn' ? 9 : 2), ppY - 2.6, b.x + b.w - 2, ppY - 2.6);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(4.7);
    doc.setTextColor(...l.mutedColor);
    if (l.markerStyle === 'acorn') {
      doc.text(pdfSafe('PASSIVA'), b.x + b.w - 7.8, ppY, { align: 'right' });
    } else {
      doc.text(pdfSafe('PERCEP. PASSIVA'), b.x + 2.0, ppY);
    }
    doc.setFontSize(7.0);
    doc.setTextColor(...l.headingColor);
    doc.text(String(computed.passivePerception), b.x + b.w - 2.0, ppY + 0.2, { align: 'right' });
  }

  // 8. Caixa Central Superior: Maestrias de Arma & Ataques
  {
    const b = l.weaponsBox;
    let wy = drawBoxTitle(doc, l, b, 'Maestrias de Arma & Ataques');
    const weapons = computed.weaponAttacks;
    // Cabeçalhos das colunas
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(4.4);
    doc.setTextColor(...l.mutedColor);
    doc.text('ARMA', b.x + 2, wy + 1.1);
    doc.text('ATQ', b.x + 22.5, wy + 1.1, { align: 'center' });
    doc.text('DANO / TIPO', b.x + 26, wy + 1.1);
    doc.text('MAESTRIA', b.x + b.w - 2, wy + 1.1, { align: 'right' });
    wy += 2.6;

    const maxRows = Math.max(4, Math.min(7, Math.floor((b.y + b.h - wy - 4) / 4.8)));
    const rowH = Math.min(5.2, (b.y + b.h - wy - 2) / Math.max(1, maxRows));
    for (let i = 0; i < maxRows; i++) {
      const atk = weapons[i];
      if (i % 2 === 1) {
        doc.setFillColor(...l.accentSoft);
        doc.rect(b.x + 1.4, wy - 0.8, b.w - 2.8, rowH - 0.3, 'F');
      }
      if (atk) {
        const nm = fitSingleLine(doc, atk.weapon.name, 19, 5.6, 4.3, 'bold');
        doc.setTextColor(...l.inkColor);
        doc.text(nm.text, b.x + 2, wy + rowH * 0.52);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(5.8);
        doc.setTextColor(...l.headingColor);
        doc.text(formatModifier(atk.attackBonus), b.x + 22.5, wy + rowH * 0.52, { align: 'center' });
        const dmgMod = atk.damageBonus === 0 ? '' : atk.damageBonus > 0 ? `+${atk.damageBonus}` : `${atk.damageBonus}`;
        const dmg = fitSingleLine(doc, `${atk.damageDice}${dmgMod} ${atk.damageType}`, 18, 5.1, 4.1, 'normal');
        doc.setTextColor(...l.inkColor);
        doc.text(dmg.text, b.x + 26, wy + rowH * 0.52);
        const masteryLabel = atk.isMastered ? atk.weapon.mastery : '-';
        const mst = fitSingleLine(doc, masteryLabel, 12, 4.9, 4.0, 'italic');
        doc.setTextColor(...l.mutedColor);
        doc.text(mst.text, b.x + b.w - 2, wy + rowH * 0.52, { align: 'right' });
      }
      doc.setDrawColor(...l.ruleColor);
      doc.setLineWidth(0.14);
      doc.line(b.x + 1.6, wy + rowH - 0.8, b.x + b.w - 1.6, wy + rowH - 0.8);
      wy += rowH;
    }
    if (weapons.length === 0) {
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(5.4);
      doc.setTextColor(...l.mutedColor);
      doc.text(pdfSafe('Nenhuma arma equipada.'), b.x + b.w / 2, b.y + b.h / 2 + 2, { align: 'center' });
    }
  }

  // 9. Caixa Central Inferior: Equipamento & Moedas
  {
    const b = l.equipBox;
    let ey = drawBoxTitle(doc, l, b, 'Equipamento & Moedas');
    // 5 caixinhas de moedas (PC / PP / PE / PO / PL)
    const coins: [string, number][] = [
      ['PC', character.coins.cp],
      ['PP', character.coins.sp],
      ['PE', character.coins.ep],
      ['PO', character.coins.gp],
      ['PL', character.coins.pp],
    ];
    const cw = (b.w - 4 - 4 * 1.4) / 5;
    coins.forEach(([lbl, val], i) => {
      const cx = b.x + 2 + i * (cw + 1.4);
      doc.setFillColor(...l.accentSoft);
      doc.setDrawColor(...l.ruleColor);
      doc.setLineWidth(0.18);
      doc.roundedRect(cx, ey, cw, 6.2, 0.8, 0.8, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(4.4);
      doc.setTextColor(...l.mutedColor);
      doc.text(lbl, cx + cw / 2, ey + 2.0, { align: 'center' });
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6.4);
      doc.setTextColor(...l.inkColor);
      doc.text(String(val), cx + cw / 2, ey + 4.9, { align: 'center' });
    });
    ey += 8.4;

    const itemLines = character.inventoryItems.map((it) => {
      const qty = it.quantity > 1 ? ` (x${it.quantity})` : '';
      return `• ${it.name}${qty}`;
    });
    const textBody = itemLines.length > 0 ? itemLines.join('\n') : 'Inventário vazio.';
    const wrapped = fitWrappedText(doc, textBody, b.w - 4.4, b.y + b.h - ey - 4.5, [5.6, 5.1, 4.7, 4.3], 1.28);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(wrapped.fontSize);
    doc.setTextColor(...l.inkColor);
    wrapped.lines.forEach((line, idx) => {
      doc.text(line, b.x + 2.2, ey + idx * wrapped.lineH);
    });

    // Peso carregado no rodapé da caixa
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(4.6);
    doc.setTextColor(...l.mutedColor);
    doc.text(
      pdfSafe(`CARGA: ${computed.encumbrance.totalCarriedKg.toFixed(1)} kg / ${computed.encumbrance.carryingCapacityKg.toFixed(1)} kg`),
      b.x + b.w / 2,
      b.y + b.h - 1.8,
      { align: 'center' }
    );
  }

  // 10. Caixa Direita Superior: Características & Traços
  {
    const b = l.featuresBox;
    const fy = drawBoxTitle(doc, l, b, 'Características & Traços');
    const entries: string[] = [];
    for (const f of computed.activeFeatures) {
      entries.push(`${f.name}`);
    }
    for (const ft of computed.activeFeats) {
      entries.push(`Talento: ${ft.name}`);
    }
    const text = entries.length > 0 ? entries.map((e) => `• ${e}`).join('\n') : 'Sem características registradas.';
    const fit = fitWrappedText(doc, text, b.w - 4, b.y + b.h - fy - 2, [5.3, 4.9, 4.5, 4.1], 1.26);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(fit.fontSize);
    doc.setTextColor(...l.inkColor);
    fit.lines.forEach((line, idx) => {
      doc.text(line, b.x + 2, fy + idx * fit.lineH);
    });
  }

  // 11. Caixa Direita Inferior: Recursos & Magias
  {
    const b = l.spellsBox;
    const ry = drawBoxTitle(doc, l, b, 'Recursos & Magias');
    const blocks: string[] = [];
    if (computed.spellcasting.hasSpellcasting) {
      blocks.push(
        `CD ${computed.spellcasting.saveDc}  |  Atq ${formatModifier(computed.spellcasting.attackBonus)}`
      );
      const slotParts = Object.entries(computed.spellcasting.slots)
        .filter(([, max]) => max > 0)
        .map(([lvl, max]) => `${lvl}º: ${max}`);
      if (slotParts.length > 0) {
        blocks.push(`Espaços: ${slotParts.join(' · ')}`);
      }
      if (character.selectedCantripIds.length > 0) {
        blocks.push(`Truques preparados: ${character.selectedCantripIds.length}`);
      }
      if (character.preparedSpellIds.length > 0) {
        blocks.push(`Magias preparadas: ${character.preparedSpellIds.length}`);
      }
    }
    const resources = computeCharacterResources(character, computed);
    if (resources.length > 0) {
      blocks.push('--- Recursos ---');
      for (const r of resources) {
        const used = character.resourceUses?.[r.id] ?? 0;
        const left = r.max > 0 ? Math.max(0, r.max - used) : 0;
        blocks.push(r.max > 0 ? `• ${r.label}: ${left}/${r.max}` : `• ${r.label}`);
      }
    }
    if (blocks.length === 0) {
      blocks.push('Personagem marcial sem conjuração ou recursos extras.');
    }
    const fit = fitWrappedText(doc, blocks.join('\n'), b.w - 4, b.y + b.h - ry - 2, [5.3, 4.9, 4.5, 4.1], 1.3);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(fit.fontSize);
    doc.setTextColor(...l.inkColor);
    fit.lines.forEach((line, idx) => {
      doc.text(line, b.x + 2, ry + idx * fit.lineH);
    });
  }

  return true;
}
