import type { jsPDF } from 'jspdf';
import { Character, ComputedCharacter, Spell } from '../../types/dnd2024';
import { getCachedSpells } from '../../data/spellsLoader';
import {
  CONTENT_W,
  MARGIN,
  PAGE_W,
  Palette,
  SAFE_BOTTOM,
  drawCard,
  drawSectionHeader,
  formatSpellComponents,
  paintPageBackground,
  pdfSafe,
} from './palette';
import {
  drawSpellSlotsPanel,
  drawSpellcastingHeaderBar,
  drawTopBanner,
} from './templates/shared';

/** Agrupa todas as magias do personagem (truques, preparadas e opcionalmente linhagem) por círculo em ordem alfabética pt-BR. */
export interface GrimoireGroup {
  circle: number;
  label: string;
  spells: (Spell & { originTag?: string })[];
}

export function buildGrimoireGroups(
  character: Character,
  computed: ComputedCharacter,
  includeLineageSpells: boolean,
  spellsCatalog?: Spell[]
): GrimoireGroup[] {
  const catalog = spellsCatalog ?? getCachedSpells();
  const byId = new Map<string, Spell & { originTag?: string }>();

  for (const id of character.selectedCantripIds) {
    const sp = catalog.find((s) => s.id === id);
    if (sp) byId.set(sp.id, { ...sp, originTag: 'Truque' });
  }
  for (const id of character.preparedSpellIds) {
    const sp = catalog.find((s) => s.id === id);
    if (sp) byId.set(sp.id, { ...sp, originTag: 'Preparada' });
  }

  if (includeLineageSpells) {
    for (const ls of computed.lineageSpells) {
      if (!ls.unlocked) continue;
      const found = catalog.find(
        (s) => s.name.toLowerCase() === ls.name.toLowerCase()
      );
      if (found && !byId.has(found.id)) {
        byId.set(found.id, { ...found, originTag: 'Linhagem' });
      }
    }
  }

  const circleMap = new Map<number, (Spell & { originTag?: string })[]>();
  for (const sp of byId.values()) {
    const arr = circleMap.get(sp.level) ?? [];
    arr.push(sp);
    circleMap.set(sp.level, arr);
  }

  const circles = Array.from(circleMap.keys()).sort((a, b) => a - b);
  return circles.map((circle) => {
    const list = (circleMap.get(circle) ?? []).sort((a, b) =>
      a.name.localeCompare(b.name, 'pt-BR')
    );
    return {
      circle,
      label: circle === 0 ? 'Truques (Círculo 0)' : `${circle}º Círculo`,
      spells: list,
    };
  });
}

/* ===========================
 * SEÇÃO REUTILIZÁVEL: GRIMÓRIO (TRUQUES -> 1º..9º CÍRCULO, ALFABÉTICA)
 * =========================== */
export function renderGrimoirePages(
  doc: jsPDF,
  p: Palette,
  character: Character,
  computed: ComputedCharacter,
  includeLineageSpells: boolean,
  includeHeaderCover: boolean
) {
  const groups = buildGrimoireGroups(character, computed, includeLineageSpells);
  if (groups.length === 0 && !includeHeaderCover) return;

  const newGrimoirePage = (badge: string) => {
    doc.addPage();
    paintPageBackground(doc, p);
    return drawTopBanner(doc, p, character, computed, badge);
  };

  let y = 0;
  if (includeHeaderCover) {
    paintPageBackground(doc, p);
    y = drawTopBanner(doc, p, character, computed, 'Grimório');
  } else {
    y = newGrimoirePage('Grimório de Magias');
  }

  if (computed.spellcasting.hasSpellcasting) {
    y = drawSpellcastingHeaderBar(doc, p, computed, MARGIN, y, CONTENT_W);
    y = drawSpellSlotsPanel(doc, p, character, computed, MARGIN, y, CONTENT_W);
  }

  if (groups.length === 0) {
    drawCard(doc, p, MARGIN, y, CONTENT_W, 18);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...p.muted);
    doc.text(
      'Nenhuma magia selecionada neste personagem ainda. Escolha truques e magias preparadas na aba Magias.',
      MARGIN + 4,
      y + 10.5
    );
    return;
  }

  // Índice rápido do grimório
  const indexSummary = groups.map((g) => `${g.circle === 0 ? 'Truques' : `${g.circle}º`}: ${g.spells.length}`).join('  ·  ');
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(6.5);
  doc.setTextColor(...p.muted);
  doc.text(pdfSafe(`Índice alfabético por círculo — ${indexSummary}`), MARGIN + 1, y + 2.5);
  y += 5;

  for (const group of groups) {
    if (y > SAFE_BOTTOM - 26) {
      y = newGrimoirePage(`Grimório · ${group.label}`);
    }
    y = drawSectionHeader(
      doc,
      p,
      MARGIN,
      y,
      CONTENT_W,
      group.label,
      `${group.spells.length} ${group.spells.length === 1 ? 'magia' : 'magias'} · ordem alfabética`
    );
    y += 1.8;

    for (const sp of group.spells) {
      const flags = [
        sp.concentration ? 'Concentração' : '',
        sp.ritual ? 'Ritual' : '',
        sp.originTag === 'Linhagem' ? 'Linhagem' : '',
      ]
        .filter(Boolean)
        .join(' · ');
      const metaLine = `Tempo: ${sp.castingTime}  |  Alcance: ${sp.range}  |  Comp.: ${formatSpellComponents(sp.components, true)}  |  Duração: ${sp.duration}`;
      const descLines = doc.splitTextToSize(pdfSafe(sp.description), CONTENT_W - 6);
      const higherLines = sp.higherLevels
        ? doc.splitTextToSize(pdfSafe(`Em círculos superiores: ${sp.higherLevels}`), CONTENT_W - 6)
        : [];
      const cardH = 11.2 + descLines.length * 3.1 + higherLines.length * 3.0 + 2;

      if (y + cardH > SAFE_BOTTOM) {
        y = newGrimoirePage(`Grimório · ${group.label}`);
        y = drawSectionHeader(doc, p, MARGIN, y, CONTENT_W, `${group.label} (cont.)`);
        y += 1.8;
      }

      drawCard(doc, p, MARGIN, y, CONTENT_W, Math.min(cardH, SAFE_BOTTOM - y));

      // Cabeçalho da magia
      doc.setFillColor(...p.softBg);
      doc.rect(MARGIN + 0.25, y + 0.25, CONTENT_W - 0.5, 5.4, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(...p.accentText);
      doc.text(pdfSafe(sp.name), MARGIN + 2.8, y + 4);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.2);
      doc.setTextColor(...p.muted);
      const rightTag = flags ? `${sp.school} · ${flags}` : sp.school;
      doc.text(pdfSafe(rightTag), PAGE_W - MARGIN - 2.8, y + 4, { align: 'right' });

      // Linha de metadados técnicos
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(5.9);
      doc.setTextColor(...p.ink);
      doc.text(pdfSafe(metaLine), MARGIN + 2.8, y + 8.6);

      // Descrição completa
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.5);
      doc.setTextColor(...p.ink);
      let dy = y + 12.1;
      for (const dl of descLines) {
        if (dy > SAFE_BOTTOM - 3) break;
        doc.text(dl, MARGIN + 2.8, dy);
        dy += 3.1;
      }
      if (higherLines.length > 0 && dy < SAFE_BOTTOM - 3) {
        doc.setFont('helvetica', 'italic');
        doc.setFontSize(6.2);
        doc.setTextColor(...p.muted);
        for (const hl of higherLines) {
          if (dy > SAFE_BOTTOM - 3) break;
          doc.text(hl, MARGIN + 2.8, dy);
          dy += 3.0;
        }
      }

      y += cardH + 2.2;
    }
    y += 1.5;
  }
}

/**
 * Renderiza cartões recortáveis de magia (grade 2×4 = 8 cartões por folha A4)
 * para uso rápido na mesa.
 */
export function renderSpellCardsPages(
  doc: jsPDF,
  palette: Palette,
  character: Character,
  computed: ComputedCharacter,
  includeLineage: boolean
): void {
  const groups = buildGrimoireGroups(character, computed, includeLineage);
  const allSpells: Spell[] = groups.flatMap((g) => g.spells);
  if (allSpells.length === 0) return;

  const cols = 2;
  const rows = 4;
  const perPage = cols * rows;
  const gapX = 4;
  const gapY = 4;
  const topOffset = MARGIN + 7;
  const availH = SAFE_BOTTOM - topOffset - 4;
  const cardW = (CONTENT_W - gapX) / cols;
  const cardH = (availH - gapY * (rows - 1)) / rows;

  for (let i = 0; i < allSpells.length; i += perPage) {
    doc.addPage();
    paintPageBackground(doc, palette);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...palette.accent);
    doc.text(
      pdfSafe(`CARTÕES DE MAGIA — ${character.name || 'Personagem'} (recorte pelas bordas)`),
      MARGIN,
      MARGIN + 3
    );

    const slice = allSpells.slice(i, i + perPage);
    slice.forEach((spell, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const x = MARGIN + col * (cardW + gapX);
      const y = topOffset + row * (cardH + gapY);

      // Fundo e borda tracejada de recorte
      doc.setFillColor(...palette.cardBg);
      doc.setDrawColor(...palette.accent);
      doc.setLineWidth(0.35);
      doc.setLineDashPattern([1.2, 1.2], 0);
      doc.roundedRect(x, y, cardW, cardH, 2, 2, 'FD');
      doc.setLineDashPattern([], 0);

      // Faixa superior
      doc.setFillColor(...palette.accent);
      doc.rect(x + 0.3, y + 0.3, cardW - 0.6, 8.2, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.2);
      doc.setTextColor(255, 255, 255);
      doc.text(pdfSafe(spell.name), x + 2.5, y + 4.3, { maxWidth: cardW - 5 });
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6);
      const metaTop = `${spell.level === 0 ? 'Truque' : `${spell.level}º círculo`} · ${spell.school}${spell.concentration ? ' · Conc.' : ''}${spell.ritual ? ' · Ritual' : ''}`;
      doc.text(pdfSafe(metaTop), x + 2.5, y + 7.2, { maxWidth: cardW - 5 });

      // Metadados compactos
      const comps = [
        spell.components.v ? 'V' : '',
        spell.components.s ? 'S' : '',
        spell.components.m ? 'M' : '',
      ]
        .filter(Boolean)
        .join(', ');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6);
      doc.setTextColor(...palette.ink);
      doc.text(
        pdfSafe(`Tempo: ${spell.castingTime} | Alcance: ${spell.range}`),
        x + 2.5,
        y + 12,
        { maxWidth: cardW - 5 }
      );
      doc.text(
        pdfSafe(`Duração: ${spell.duration} | Comp.: ${comps || '—'}`),
        x + 2.5,
        y + 15.2,
        { maxWidth: cardW - 5 }
      );

      doc.setDrawColor(...palette.border);
      doc.setLineWidth(0.2);
      doc.line(x + 2.2, y + 16.8, x + cardW - 2.2, y + 16.8);

      // Descrição resumida/completa até caber no cartão
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.2);
      doc.setTextColor(...palette.ink);
      const maxLines = Math.floor((cardH - 21) / 2.8);
      const fullText = spell.higherLevels
        ? `${spell.description} Em círculos superiores: ${spell.higherLevels}`
        : spell.description;
      const wrapped = doc.splitTextToSize(pdfSafe(fullText), cardW - 5) as string[];
      const clipped = wrapped.slice(0, maxLines);
      if (wrapped.length > maxLines && clipped.length > 0) {
        clipped[clipped.length - 1] = `${clipped[clipped.length - 1].slice(0, -3)}...`;
      }
      doc.text(clipped, x + 2.5, y + 20, { lineHeightFactor: 1.25 });
    });
  }
}
