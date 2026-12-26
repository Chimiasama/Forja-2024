import type { jsPDF } from 'jspdf';
import { Character, ComputedCharacter } from '../../../types/dnd2024';
import { COMPENDIUM } from '../../../data';
import { ABILITY_LABELS } from '../../../rules/calculator';
import {
  CONTENT_W,
  MARGIN,
  PAGE_W,
  Palette,
  SAFE_BOTTOM,
  drawCard,
  drawSectionHeader,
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

  const ensureSpace = (needed: number) => {
    if (y + needed > SAFE_BOTTOM) {
      y = startNewPage('Características (cont.)');
    }
  };

  const drawFeatureBlock = (title: string, subtitle: string | undefined, body: string, bullets?: string[]) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.6);
    const bodyLines = doc.splitTextToSize(pdfSafe(body), CONTENT_W - 6);
    const bulletLines: string[] = [];
    if (bullets) {
      for (const b of bullets) {
        const lines = doc.splitTextToSize(pdfSafe(`• ${b}`), CONTENT_W - 9);
        bulletLines.push(...lines);
      }
    }
    const cardH = 6.5 + bodyLines.length * 3.1 + bulletLines.length * 2.9 + 2;
    ensureSpace(Math.min(cardH, 60));

    drawCard(doc, p, MARGIN, y, CONTENT_W, cardH);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...p.accentText);
    doc.text(pdfSafe(title), MARGIN + 3, y + 4.2);
    if (subtitle) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.1);
      doc.setTextColor(...p.muted);
      doc.text(pdfSafe(subtitle), PAGE_W - MARGIN - 3, y + 4.2, { align: 'right' });
    }
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.6);
    doc.setTextColor(...p.ink);
    let ty = y + 7.8;
    for (const ln of bodyLines) {
      doc.text(ln, MARGIN + 3, ty);
      ty += 3.1;
    }
    for (const bl of bulletLines) {
      doc.text(bl, MARGIN + 4.5, ty);
      ty += 2.9;
    }
    y += cardH + 2.2;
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
  doc.addPage();
  paintPageBackground(doc, p);
  let y = drawTopBanner(doc, p, character, computed, 'Equipamento & História');
  y = drawCoinsAndAttunement(doc, p, character, MARGIN, y, CONTENT_W);

  // Resumo de Carga
  drawCard(doc, p, MARGIN, y, CONTENT_W, 9, p.softBg);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6.6);
  doc.setTextColor(...p.ink);
  doc.text(
    pdfSafe(
      `Carga carregada: ${computed.encumbrance.totalCarriedKg.toFixed(1)} kg / ${computed.encumbrance.carryingCapacityKg.toFixed(1)} kg   |   Guardada: ${computed.encumbrance.totalStoredKg.toFixed(1)} kg   |   Status: ${computed.encumbrance.status.toUpperCase()}   |   Riqueza total: ${computed.encumbrance.totalWealthGp.toFixed(1)} PO`
    ),
    MARGIN + 3,
    y + 5.7
  );
  y += 11.5;

  // Itens por recipiente
  y = drawSectionHeader(doc, p, MARGIN, y, CONTENT_W, 'Inventário Detalhado por Recipiente');
  const colW = [CONTENT_W * 0.44, 14, 16, 18, CONTENT_W - CONTENT_W * 0.44 - 48];
  for (const container of character.containers) {
    const items = character.inventoryItems.filter((it) => it.containerId === container.id);
    if (items.length === 0) continue;
    if (y > SAFE_BOTTOM - 22) {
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
      if (y > SAFE_BOTTOM - 8) {
        doc.addPage();
        paintPageBackground(doc, p);
        y = drawTopBanner(doc, p, character, computed, 'Equipamento (cont.)');
      }
      const it = items[i];
      doc.setFillColor(...(i % 2 === 0 ? p.cardBg : p.softBg));
      doc.setDrawColor(...p.border);
      doc.setLineWidth(0.18);
      doc.rect(MARGIN, y, CONTENT_W, 5.1, 'FD');

      doc.setFont('helvetica', it.equipped ? 'bold' : 'normal');
      doc.setFontSize(6.3);
      doc.setTextColor(...p.ink);
      doc.text(
        pdfSafe(`${it.name}${it.equipped ? ' [Eq.]' : ''}${it.attuned ? ' [Sint.]' : ''}`),
        MARGIN + 2.2,
        y + 3.5
      );
      doc.setFont('helvetica', 'normal');
      doc.text(`${it.quantity}x`, MARGIN + colW[0] + 1, y + 3.5);
      doc.text(`${(it.weightKg * it.quantity).toFixed(1)} kg`, MARGIN + colW[0] + colW[1] + 1, y + 3.5);
      doc.text(`${(it.valueGp * it.quantity).toFixed(1)} PO`, MARGIN + colW[0] + colW[1] + colW[2] + 1, y + 3.5);
      doc.setTextColor(...p.muted);
      doc.text(
        pdfSafe(it.notes || it.category),
        MARGIN + colW[0] + colW[1] + colW[2] + colW[3] + 1,
        y + 3.5
      );
      y += 5.1;
    }
    y += 2;
  }

  // História & Notas
  if (y < SAFE_BOTTOM - 26) {
    y += 1.5;
    const rem = SAFE_BOTTOM - y;
    const half = (CONTENT_W - 3) / 2;
    let ly = drawSectionHeader(doc, p, MARGIN, y, half, 'História & Antecedente');
    drawCard(doc, p, MARGIN, ly, half, rem - 5.2);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.setTextColor(...p.ink);
    doc.text(
      doc.splitTextToSize(pdfSafe(character.backstory || '—'), half - 4.5).slice(0, Math.floor((rem - 9) / 3.2)),
      MARGIN + 2.2,
      ly + 4.2
    );

    const nx = MARGIN + half + 3;
    let ny = drawSectionHeader(doc, p, nx, y, half, 'Notas de Campanha');
    drawCard(doc, p, nx, ny, half, rem - 5.2);
    doc.text(
      doc.splitTextToSize(pdfSafe(character.notes || '—'), half - 4.5).slice(0, Math.floor((rem - 9) / 3.2)),
      nx + 2.2,
      ny + 4.2
    );
  }
}

export function renderBlankNotesPage(
  doc: jsPDF,
  p: Palette,
  character: Character,
  computed: ComputedCharacter
) {
  doc.addPage();
  paintPageBackground(doc, p);
  let y = drawTopBanner(doc, p, character, computed, 'Notas & Diário');
  y = drawSectionHeader(doc, p, MARGIN, y, CONTENT_W, 'Anotações de Sessão, NPCs, Missões & Tesouro');
  drawCard(doc, p, MARGIN, y, CONTENT_W, SAFE_BOTTOM - y);
  doc.setDrawColor(...p.border);
  doc.setLineWidth(0.18);
  let ly = y + 8;
  while (ly < SAFE_BOTTOM - 4) {
    doc.line(MARGIN + 4, ly, PAGE_W - MARGIN - 4, ly);
    ly += 7.2;
  }
}
