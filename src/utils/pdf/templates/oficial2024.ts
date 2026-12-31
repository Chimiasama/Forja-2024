import type { jsPDF } from 'jspdf';
import { Character, ComputedCharacter } from '../../../types/dnd2024';
import {
  CONTENT_W,
  MARGIN,
  Palette,
  drawCard,
  drawSectionHeader,
  fitSingleLine,
  fitWrappedText,
  getSafeBottom,
  paintPageBackground,
  pdfSafe,
} from '../palette';
import { buildGrimoireGroups } from '../grimoirePages';
import {
  drawAbilityWithGroupedSkillsColumn,
  drawCoinsAndAttunement,
  drawCombatStrip,
  drawCompactFeaturesBox,
  drawDeathSavesBox,
  drawSpellSlotsPanel,
  drawSpellcastingHeaderBar,
  drawTopBanner,
  drawTrainingBox,
  drawWeaponsTable,
} from './shared';

/* ===========================
 * MODELO 1: OFICIAL D&D 2024 (2 páginas)
 * =========================== */
export function renderOfficial2024Sheet(
  doc: jsPDF,
  p: Palette,
  character: Character,
  computed: ComputedCharacter
) {
  // PÁGINA 1 (FRENTE)
  paintPageBackground(doc, p);
  let y = drawTopBanner(doc, p, character, computed, 'D&D 2024');
  y = drawCombatStrip(doc, p, character, computed, y);

  const leftW = 62;
  const rightX = MARGIN + leftW + 3;
  const rightW = CONTENT_W - leftW - 3;
  const safeBottom = getSafeBottom(p, 'sheet');
  const bodyMaxH = safeBottom - y;

  drawAbilityWithGroupedSkillsColumn(doc, p, computed, MARGIN, y, leftW, bodyMaxH - 12);

  let ry = y;
  ry = drawDeathSavesBox(doc, p, character, rightX, ry, rightW);
  ry = drawWeaponsTable(doc, p, computed, rightX, ry, rightW, 6);
  ry = drawTrainingBox(doc, p, character, computed, rightX, ry, rightW);
  drawCompactFeaturesBox(doc, p, character, computed, rightX, ry, rightW, safeBottom - ry);

  // PÁGINA 2 (VERSO)
  doc.addPage();
  paintPageBackground(doc, p);
  let y2 = drawTopBanner(doc, p, character, computed, 'D&D 2024');

  if (computed.spellcasting.hasSpellcasting) {
    y2 = drawSpellcastingHeaderBar(doc, p, computed, MARGIN, y2, CONTENT_W);
    y2 = drawSpellSlotsPanel(doc, p, character, computed, MARGIN, y2, CONTENT_W);

    // Tabela compacta de truques & magias preparadas
    y2 = drawSectionHeader(doc, p, MARGIN, y2, CONTENT_W, 'Truques & Magias Preparadas (Ordem por Círculo / Alfabética)');
    const groups = buildGrimoireGroups(character, computed, true);
    const allSpells = groups.flatMap((g) => g.spells);
    const maxRows = Math.min(20, Math.max(8, allSpells.length));
    const tableH = Math.min(108, 4.8 + maxRows * 4.7);
    const colW = [14, 52, 26, 26, 20, CONTENT_W - 138];

    doc.setFillColor(...p.softBg);
    doc.rect(MARGIN, y2, CONTENT_W, 4.8, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.7);
    doc.setTextColor(...p.muted);
    doc.text('CÍRC.', MARGIN + 2, y2 + 3.4);
    doc.text('MAGIA', MARGIN + colW[0] + 1, y2 + 3.4);
    doc.text('TEMPO', MARGIN + colW[0] + colW[1] + 1, y2 + 3.4);
    doc.text('ALCANCE', MARGIN + colW[0] + colW[1] + colW[2] + 1, y2 + 3.4);
    doc.text('C/R/M', MARGIN + colW[0] + colW[1] + colW[2] + colW[3] + 1, y2 + 3.4);
    doc.text('RESUMO', MARGIN + colW[0] + colW[1] + colW[2] + colW[3] + colW[4] + 1, y2 + 3.4);
    y2 += 4.8;

    const shownSpells = allSpells.slice(0, maxRows);
    for (let i = 0; i < maxRows; i += 1) {
      const sp = shownSpells[i];
      doc.setFillColor(...(i % 2 === 0 ? p.cardBg : p.softBg));
      doc.setDrawColor(...p.border);
      doc.setLineWidth(0.18);
      doc.rect(MARGIN, y2, CONTENT_W, 4.7, 'FD');
      if (sp) {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(5.9);
        doc.setTextColor(...p.accentText);
        doc.text(sp.level === 0 ? 'Trq.' : `${sp.level}º`, MARGIN + 2, y2 + 3.2);

        const nmFit = fitSingleLine(doc, sp.name, colW[1] - 2.2, 5.9, 4.4, 'bold');
        doc.setTextColor(...p.ink);
        doc.text(nmFit.text, MARGIN + colW[0] + 1, y2 + 3.2);

        const ctFit = fitSingleLine(doc, sp.castingTime, colW[2] - 2.2, 5.6, 4.2, 'normal');
        doc.text(ctFit.text, MARGIN + colW[0] + colW[1] + 1, y2 + 3.2);

        const rgFit = fitSingleLine(doc, sp.range, colW[3] - 2.2, 5.6, 4.2, 'normal');
        doc.text(rgFit.text, MARGIN + colW[0] + colW[1] + colW[2] + 1, y2 + 3.2);

        const flags = [
          sp.concentration ? 'C' : '',
          sp.ritual ? 'R' : '',
          sp.components.m ? 'M' : '',
        ]
          .filter(Boolean)
          .join('/');
        const flFit = fitSingleLine(doc, flags || '—', colW[4] - 2.2, 5.6, 4.2, 'normal');
        doc.text(flFit.text, MARGIN + colW[0] + colW[1] + colW[2] + colW[3] + 1, y2 + 3.2);

        const sumFit = fitSingleLine(doc, sp.summary, colW[5] - 2.4, 5.6, 4.4, 'normal');
        doc.text(sumFit.text, MARGIN + colW[0] + colW[1] + colW[2] + colW[3] + colW[4] + 1, y2 + 3.2);
      }
      y2 += 4.7;
    }
    if (allSpells.length > maxRows) {
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(5.8);
      doc.setTextColor(...p.muted);
      doc.text(
        `+${allSpells.length - maxRows} ${allSpells.length - maxRows === 1 ? 'magia' : 'magias'}. Use o modelo "Completa + Grimório" para todas as descrições.`,
        MARGIN + 2,
        y2 + 3.2
      );
      y2 += 4.5;
    } else {
      y2 += 2.5;
    }
    void tableH;
  }

  // Moedas & Sintonização
  y2 = drawCoinsAndAttunement(doc, p, character, MARGIN, y2, CONTENT_W);

  // Equipamento + História lado a lado no espaço restante
  const remainH = Math.max(36, safeBottom - y2);
  const halfW = (CONTENT_W - 3) / 2;

  let ey = drawSectionHeader(doc, p, MARGIN, y2, halfW, `Equipamento (${computed.encumbrance.totalCarriedKg.toFixed(1)} / ${computed.encumbrance.carryingCapacityKg.toFixed(1)} kg)`);
  drawCard(doc, p, MARGIN, ey, halfW, remainH - 5.2);
  let itemY = ey + 4;
  for (const item of character.inventoryItems) {
    if (itemY > y2 + remainH - 3) break;
    const wtTxt = pdfSafe(`${(item.weightKg * item.quantity).toFixed(1)} kg`);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.2);
    const wtW = doc.getTextWidth(wtTxt);
    doc.setTextColor(...p.muted);
    doc.text(wtTxt, MARGIN + halfW - 2.2, itemY, { align: 'right' });

    const itemFit = fitSingleLine(
      doc,
      `${item.quantity > 1 ? `${item.quantity}x ` : ''}${item.name}`,
      halfW - wtW - 6.5,
      6.2,
      4.6,
      item.equipped ? 'bold' : 'normal'
    );
    doc.setTextColor(...p.ink);
    doc.text(itemFit.text, MARGIN + 2.2, itemY);
    itemY += 3.5;
  }

  const hx = MARGIN + halfW + 3;
  let hy = drawSectionHeader(doc, p, hx, y2, halfW, 'História, Aparência & Notas');
  const notesCardH = remainH - 5.2;
  drawCard(doc, p, hx, hy, halfW, notesCardH);
  const notesText = [
    character.backstory ? `História: ${character.backstory}` : '',
    character.notes ? `Notas: ${character.notes}` : '',
  ]
    .filter(Boolean)
    .join('\n\n');
  const notesFit = fitWrappedText(
    doc,
    notesText || 'Espaço reservado para aparência, aliados, histórico e anotações de campanha.',
    halfW - 4.5,
    Math.max(10, notesCardH - 5.5),
    [6.4, 5.9, 5.4, 4.9, 4.4],
    1.28,
    'normal'
  );
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(notesFit.fontSize);
  doc.setTextColor(...p.ink);
  let ny = hy + 4.2;
  for (const ln of notesFit.lines) {
    doc.text(ln, hx + 2.2, ny);
    ny += notesFit.lineH;
  }
}
