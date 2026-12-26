import type { jsPDF } from 'jspdf';
import { Character, ComputedCharacter } from '../../../types/dnd2024';
import {
  CONTENT_W,
  MARGIN,
  Palette,
  SAFE_BOTTOM,
  drawCard,
  drawSectionHeader,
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
  const bodyMaxH = SAFE_BOTTOM - y;

  drawAbilityWithGroupedSkillsColumn(doc, p, computed, MARGIN, y, leftW, bodyMaxH - 12);

  let ry = y;
  ry = drawDeathSavesBox(doc, p, character, rightX, ry, rightW);
  ry = drawWeaponsTable(doc, p, computed, rightX, ry, rightW, 6);
  ry = drawTrainingBox(doc, p, character, computed, rightX, ry, rightW);
  drawCompactFeaturesBox(doc, p, character, computed, rightX, ry, rightW, SAFE_BOTTOM - ry);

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
        doc.setTextColor(...p.ink);
        doc.text(pdfSafe(sp.name), MARGIN + colW[0] + 1, y2 + 3.2);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(5.6);
        doc.text(pdfSafe(sp.castingTime), MARGIN + colW[0] + colW[1] + 1, y2 + 3.2);
        doc.text(pdfSafe(sp.range), MARGIN + colW[0] + colW[1] + colW[2] + 1, y2 + 3.2);
        const flags = [
          sp.concentration ? 'C' : '',
          sp.ritual ? 'R' : '',
          sp.components.m ? 'M' : '',
        ]
          .filter(Boolean)
          .join('/');
        doc.text(flags || '—', MARGIN + colW[0] + colW[1] + colW[2] + colW[3] + 1, y2 + 3.2);
        const shortSum = doc.splitTextToSize(pdfSafe(sp.summary), colW[5] - 2)[0] ?? '';
        doc.text(shortSum, MARGIN + colW[0] + colW[1] + colW[2] + colW[3] + colW[4] + 1, y2 + 3.2);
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
  const remainH = Math.max(36, SAFE_BOTTOM - y2);
  const halfW = (CONTENT_W - 3) / 2;

  let ey = drawSectionHeader(doc, p, MARGIN, y2, halfW, `Equipamento (${computed.encumbrance.totalCarriedKg.toFixed(1)} / ${computed.encumbrance.carryingCapacityKg.toFixed(1)} kg)`);
  drawCard(doc, p, MARGIN, ey, halfW, remainH - 5.2);
  let itemY = ey + 4;
  for (const item of character.inventoryItems) {
    if (itemY > y2 + remainH - 3) break;
    doc.setFont('helvetica', item.equipped ? 'bold' : 'normal');
    doc.setFontSize(6.2);
    doc.setTextColor(...p.ink);
    doc.text(
      pdfSafe(`${item.quantity > 1 ? `${item.quantity}x ` : ''}${item.name}`),
      MARGIN + 2.2,
      itemY
    );
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...p.muted);
    doc.text(pdfSafe(`${(item.weightKg * item.quantity).toFixed(1)} kg`), MARGIN + halfW - 2.2, itemY, {
      align: 'right',
    });
    itemY += 3.5;
  }

  const hx = MARGIN + halfW + 3;
  let hy = drawSectionHeader(doc, p, hx, y2, halfW, 'História, Aparência & Notas');
  drawCard(doc, p, hx, hy, halfW, remainH - 5.2);
  const notesText = [
    character.backstory ? `História: ${character.backstory}` : '',
    character.notes ? `Notas: ${character.notes}` : '',
  ]
    .filter(Boolean)
    .join('\n\n');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.4);
  doc.setTextColor(...p.ink);
  const nLines = doc.splitTextToSize(
    pdfSafe(notesText || 'Espaço reservado para aparência, aliados, histórico e anotações de campanha.'),
    halfW - 4.5
  );
  doc.text(nLines.slice(0, Math.floor((remainH - 10) / 3.2)), hx + 2.2, hy + 4.2);
}
