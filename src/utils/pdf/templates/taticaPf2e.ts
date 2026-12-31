import type { jsPDF } from 'jspdf';
import { Character, ComputedCharacter } from '../../../types/dnd2024';
import { COMPENDIUM } from '../../../data';
import { ABILITY_LABELS, ABILITY_ORDER, formatModifier } from '../../../rules/calculator';
import { computeCharacterResources } from '../../../rules/resources';
import {
  CONTENT_W,
  MARGIN,
  Palette,
  drawCard,
  drawCheckbox,
  drawSectionHeader,
  fitSingleLine,
  getSafeBottom,
  paintPageBackground,
  pdfSafe,
} from '../palette';
import {
  drawCombatStrip,
  drawDeathSavesBox,
  drawSpellSlotsPanel,
  drawSpellcastingHeaderBar,
  drawTopBanner,
  drawTrainingBox,
  drawWeaponsTable,
} from './shared';
import { renderFeaturesAndFeatsPages } from './completa';

/* ===========================
 * MODELO 3: TÁTICA (ESTILO PATHFINDER 2E REMASTER / MPMB)
 * =========================== */
export function renderTacticalPf2eSheet(
  doc: jsPDF,
  p: Palette,
  character: Character,
  computed: ComputedCharacter
) {
  paintPageBackground(doc, p);
  let y = drawTopBanner(doc, p, character, computed, 'Tática · PF2e Style');
  y = drawCombatStrip(doc, p, character, computed, y);

  // Economia de Ações rápida
  drawCard(doc, p, MARGIN, y, CONTENT_W, 9.5, p.softBg);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6.2);
  doc.setTextColor(...p.accentText);
  doc.text('ECONOMIA DE TURNO (D&D 2024):', MARGIN + 3, y + 5.9);
  const econFit = fitSingleLine(
    doc,
    '[A] 1 Ação (Atacar, Magia, Disparar, Esquivar, Ajudar)   |   [B] 1 Ação Bônus   |   [R] 1 Reação / rodada   |   [M] Movimento livre',
    CONTENT_W - 49,
    6.2,
    4.6,
    'normal'
  );
  doc.setTextColor(...p.ink);
  doc.text(econFit.text, MARGIN + 46, y + 5.9);
  y += 12;

  const leftW = 72;
  const rightX = MARGIN + leftW + 3;
  const rightW = CONTENT_W - leftW - 3;

  // Tabela de Atributos & Perícias com graus T / E (estilo Pathfinder 2e)
  let ly = drawSectionHeader(doc, p, MARGIN, y, leftW, 'Atributos & Salvaguardas');
  const abW = (leftW - 4) / 3;
  ABILITY_ORDER.forEach((ab, idx) => {
    const row = Math.floor(idx / 3);
    const col = idx % 3;
    const bx = MARGIN + col * (abW + 2);
    const by = ly + 1.2 + row * 12;
    const save = computed.savingThrows[ab];
    drawCard(doc, p, bx, by, abW, 10.6);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.7);
    doc.setTextColor(...p.muted);
    doc.text(ABILITY_LABELS[ab].short, bx + 2, by + 3.4);
    doc.setFontSize(9.5);
    doc.setTextColor(...p.ink);
    doc.text(pdfSafe(formatModifier(computed.abilityModifiers[ab])), bx + abW - 2, by + 5.2, { align: 'right' });
    const saveFit = fitSingleLine(
      doc,
      `Vlr ${computed.abilities[ab]} · Salv ${formatModifier(save.modifier)}`,
      abW - 3.6,
      5.5,
      4.2,
      'normal'
    );
    doc.setTextColor(...(save.proficient ? p.accentText : p.muted));
    doc.text(saveFit.text, bx + 2, by + 8.8);
  });
  ly += 26;

  ly = drawSectionHeader(doc, p, MARGIN, ly, leftW, 'Perícias (T = Trein. · E = Espec.)');
  for (let i = 0; i < COMPENDIUM.skills.length; i += 1) {
    const skDef = COMPENDIUM.skills[i];
    const sk = computed.skills[skDef.key];
    doc.setFillColor(...(i % 2 === 0 ? p.cardBg : p.softBg));
    doc.setDrawColor(...p.border);
    doc.setLineWidth(0.15);
    doc.rect(MARGIN, ly, leftW, 5.1, 'FD');

    const grade = sk.expertise ? 'E' : sk.proficient ? 'T' : '—';
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.2);
    doc.setTextColor(...(grade !== '—' ? p.accentText : p.muted));
    doc.text(grade, MARGIN + 3.5, ly + 3.6, { align: 'center' });

    doc.setTextColor(...p.ink);
    const skFit = fitSingleLine(
      doc,
      skDef.label,
      leftW - 24,
      6.2,
      4.8,
      sk.proficient ? 'bold' : 'normal'
    );
    doc.text(skFit.text, MARGIN + 7.5, ly + 3.6);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(5.5);
    doc.setTextColor(...p.muted);
    doc.text(ABILITY_LABELS[skDef.ability].short, MARGIN + leftW - 14, ly + 3.6);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.4);
    doc.setTextColor(...p.ink);
    doc.text(pdfSafe(formatModifier(sk.modifier)), MARGIN + leftW - 2.5, ly + 3.6, { align: 'right' });

    ly += 5.1;
  }

  // Coluna direita: Ataques + Recursos de Classe com caixas de uso + Condições
  let ry = drawWeaponsTable(doc, p, computed, rightX, y, rightW, 6);

  const resources = computeCharacterResources(character, computed);
  ry = drawSectionHeader(doc, p, rightX, ry, rightW, 'Recursos & Usos (marcar a lápis)');
  const resH = Math.max(26, Math.min(72, 4 + resources.length * 6.5));
  drawCard(doc, p, rightX, ry, rightW, resH);
  if (resources.length === 0) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.setTextColor(...p.muted);
    doc.text('Nenhum recurso limitado registrado neste nível.', rightX + 3, ry + 7);
  } else {
    let rry = ry + 4.5;
    for (const r of resources) {
      if (rry > ry + resH - 3) break;
      const rightReserve =
        r.max > 0 && r.max <= 12
          ? r.max * 3.8 + 5
          : r.max > 12
            ? 18
            : 4;
      const resFit = fitSingleLine(
        doc,
        `${r.label} (${r.recoverLabel})`,
        rightW - rightReserve - 3,
        6.3,
        4.6,
        'bold'
      );
      doc.setTextColor(...p.ink);
      doc.text(resFit.text, rightX + 2.5, rry);
      if (r.max > 0 && r.max <= 12) {
        for (let i = 0; i < r.max; i += 1) {
          drawCheckbox(doc, p, rightX + rightW - 3.5 - (r.max - 1 - i) * 3.8 - 2.6, rry - 2.4, 2.7, (character.resourceUses?.[r.id] ?? 0) > i);
        }
      } else if (r.max > 12) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(6);
        doc.setTextColor(...p.muted);
        doc.text(`___ / ${r.max}`, rightX + rightW - 2.5, rry, { align: 'right' });
      }
      rry += 6;
    }
  }
  ry += resH + 2.5;

  const safeBottom = getSafeBottom(p, 'sheet');
  if (computed.spellcasting.hasSpellcasting && ry < safeBottom - 32) {
    ry = drawSpellcastingHeaderBar(doc, p, computed, rightX, ry, rightW);
    ry = drawSpellSlotsPanel(doc, p, character, computed, rightX, ry, rightW);
  }

  // Referência rápida de Death Saves & Condições
  if (ry < safeBottom - 14) {
    ry = drawDeathSavesBox(doc, p, character, rightX, ry, rightW);
  }
  if (ry < safeBottom - 16) {
    ry = drawTrainingBox(doc, p, character, computed, rightX, ry, rightW);
  }

  renderFeaturesAndFeatsPages(doc, p, character, computed);
}
