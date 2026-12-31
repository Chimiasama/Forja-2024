import type { jsPDF } from 'jspdf';
import grimoireCoverWebp from '../../assets/grimoire_cover.webp';
import { Character, ComputedCharacter, Spell } from '../../types/dnd2024';
import { getCachedSpells } from '../../data/spellsLoader';
import { getAutoGrantedClassAndSubclassSpells } from '../../rules/autoSpells';
import { getSchoolDataUrlFromMap } from '../schoolArt';
import {
  CONTENT_W,
  MARGIN,
  PAGE_H,
  PAGE_W,
  PT_TO_MM,
  Palette,
  SpellCardSize,
  drawCard,
  drawSectionHeader,
  fitSingleLine,
  formatSpellComponents,
  getCharacterMeta,
  getSafeBottom,
  paintPageBackground,
  pdfSafe,
} from './palette';
import {
  drawSpellSlotsPanel,
  drawSpellcastingHeaderBar,
  drawTopBanner,
} from './templates/shared';

let cachedCoverDataUrl: string | undefined;

/**
 * Converte a capa WebP do Grimório em JPEG Data URL (via canvas) para uso seguro no jsPDF.
 * Em ambientes sem DOM/canvas (ex.: testes Node), retorna undefined graciosamente.
 */
export async function loadGrimoireCoverDataUrl(): Promise<string | undefined> {
  if (cachedCoverDataUrl) return cachedCoverDataUrl;
  if (typeof document === 'undefined' || typeof Image === 'undefined') {
    return undefined;
  }
  try {
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const img = new Image();
      let settled = false;
      const timer = window.setTimeout(() => {
        if (!settled) {
          settled = true;
          reject(new Error('Grimoire cover load timeout'));
        }
      }, 3000);
      if (/^https?:\/\//i.test(grimoireCoverWebp) && !grimoireCoverWebp.startsWith(window.location.origin)) {
        img.crossOrigin = 'anonymous';
      }
      img.onload = () => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        try {
          const canvas = document.createElement('canvas');
          canvas.width = 600;
          canvas.height = 800;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            reject(new Error('Canvas context unavailable'));
            return;
          }
          ctx.drawImage(img, 0, 0, 600, 800);
          resolve(canvas.toDataURL('image/jpeg', 0.88));
        } catch (err) {
          reject(err);
        }
      };
      img.onerror = () => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        reject(new Error('Failed to load grimoire cover'));
      };
      img.src = grimoireCoverWebp;
    });
    cachedCoverDataUrl = dataUrl;
    return dataUrl;
  } catch {
    return undefined;
  }
}

function renderGrimoireCoverPage(
  doc: jsPDF,
  p: Palette,
  character: Character,
  computed: ComputedCharacter,
  coverDataUrl: string
) {
  paintPageBackground(doc, p, 'grimoire');

  // Moldura externa sutil para harmonizar com o tema do papel
  doc.setDrawColor(...p.accent);
  doc.setLineWidth(0.6);
  doc.rect(MARGIN, MARGIN, PAGE_W - MARGIN * 2, PAGE_H - MARGIN * 2 - 4);
  doc.setLineWidth(0.2);
  doc.rect(MARGIN + 2, MARGIN + 2, PAGE_W - (MARGIN + 2) * 2, PAGE_H - (MARGIN + 2) * 2 - 4);

  // Imagem 3:4 centralizada, preservando o emblema central desobstruído
  const innerW = PAGE_W - MARGIN * 2 - 12;
  const imgW = innerW;
  const imgH = (imgW * 4) / 3; // proporção 3:4 exata
  const imgX = (PAGE_W - imgW) / 2;
  const imgY = 34;

  doc.addImage(coverDataUrl, 'JPEG', imgX, imgY, imgW, imgH, undefined, 'FAST');

  // Borda dourada/acento ao redor da ilustração
  doc.setDrawColor(...p.accent);
  doc.setLineWidth(0.45);
  doc.rect(imgX, imgY, imgW, imgH);

  // Título superior acima da capa
  doc.setFont('times', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(...p.accent);
  doc.text(pdfSafe('GRIMÓRIO DE MAGIAS'), PAGE_W / 2, 22, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...p.muted);
  doc.text(pdfSafe('FORJA 2024 · D&D 2024'), PAGE_W / 2, 28, { align: 'center' });

  // Faixa inferior com identificação do personagem
  const labelY = imgY + imgH + 10;
  doc.setFont('times', 'bold');
  let coverNameSize = 17;
  const coverName = pdfSafe(character.name || 'Personagem');
  doc.setFontSize(coverNameSize);
  while (coverNameSize > 10 && doc.getTextWidth(coverName) > innerW - 4) {
    coverNameSize -= 0.5;
    doc.setFontSize(coverNameSize);
  }
  doc.setTextColor(...p.ink);
  doc.text(coverName, PAGE_W / 2, labelY, { align: 'center' });

  const classSummary = getCharacterMeta(character, computed).classSummary || 'Conjurador';
  const coverSubFit = fitSingleLine(
    doc,
    `${classSummary} · Nível ${character.level}`,
    innerW - 4,
    9,
    6.0,
    'normal'
  );
  doc.setTextColor(...p.muted);
  doc.text(coverSubFit.text, PAGE_W / 2, labelY + 6, { align: 'center' });
}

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

  // Magias sempre preparadas automaticamente pela classe (Inimigo Favorito) e subclasse
  for (const grant of getAutoGrantedClassAndSubclassSpells(character, catalog)) {
    if (!byId.has(grant.spell.id)) {
      byId.set(grant.spell.id, { ...grant.spell, originTag: grant.sourceLabel });
    }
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
  includeHeaderCover: boolean,
  coverDataUrl?: string
) {
  const groups = buildGrimoireGroups(character, computed, includeLineageSpells);
  if (groups.length === 0 && !includeHeaderCover) return;

  const safeBottom = getSafeBottom(p, 'grimoire');
  const newGrimoirePage = (badge: string) => {
    doc.addPage();
    paintPageBackground(doc, p, 'grimoire');
    return drawTopBanner(doc, p, character, computed, badge, 'grimoire');
  };

  let y = 0;
  if (includeHeaderCover) {
    if (coverDataUrl) {
      renderGrimoireCoverPage(doc, p, character, computed, coverDataUrl);
      y = newGrimoirePage('Grimório de Magias');
    } else {
      paintPageBackground(doc, p, 'grimoire');
      y = drawTopBanner(doc, p, character, computed, 'Grimório', 'grimoire');
    }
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
    const emptyLines = doc.splitTextToSize(
      pdfSafe('Nenhuma magia selecionada neste personagem ainda. Escolha truques e magias preparadas na aba Magias.'),
      CONTENT_W - 8
    ) as string[];
    doc.text(emptyLines.slice(0, 3), MARGIN + 4, y + 8.5);
    return;
  }

  // Índice rápido do grimório
  const indexSummary = groups.map((g) => `${g.circle === 0 ? 'Truques' : `${g.circle}º`}: ${g.spells.length}`).join('  ·  ');
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(6.5);
  doc.setTextColor(...p.muted);
  const indexLines = doc.splitTextToSize(
    pdfSafe(`Índice alfabético por círculo - ${indexSummary}`),
    CONTENT_W - 2
  ) as string[];
  doc.text(indexLines, MARGIN + 1, y + 2.5);
  y += indexLines.length * 3.0 + 2;

  const spellTextInnerW = CONTENT_W - 5.6;
  const freshPageContentTop = MARGIN + 23 + 3 + 5.2 + 1.8; // banner + header + gap
  const maxFreshCardH = safeBottom - freshPageContentTop;
  const spellBodySizes = [6.5, 6.1, 5.7, 5.3, 4.9, 4.5];

  const measureSpellCard = (
    sp: Spell & { originTag?: string },
    bodySize: number
  ) => {
    const metaSize = Math.max(4.6, bodySize - 0.6);
    const higherSize = Math.max(4.4, bodySize - 0.3);
    const metaLineH = metaSize * PT_TO_MM * 1.28;
    const descLineH = bodySize * PT_TO_MM * 1.32;
    const higherLineH = higherSize * PT_TO_MM * 1.3;

    const metaRaw = `Tempo: ${sp.castingTime}  |  Alcance: ${sp.range}  |  Comp.: ${formatSpellComponents(sp.components, true)}  |  Duração: ${sp.duration}`;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(metaSize);
    const metaLines = doc.splitTextToSize(pdfSafe(metaRaw), spellTextInnerW) as string[];

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(bodySize);
    const descLines = doc.splitTextToSize(pdfSafe(sp.description), spellTextInnerW) as string[];

    let higherLines: string[] = [];
    if (sp.higherLevels) {
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(higherSize);
      higherLines = doc.splitTextToSize(
        pdfSafe(`Em círculos superiores: ${sp.higherLevels}`),
        spellTextInnerW
      ) as string[];
    }

    const headerH = 5.4;
    const topPad = 2.6;
    const metaToDescGap = 1.4;
    const descToHigherGap = higherLines.length > 0 ? 1.0 : 0;
    const bottomPad = 2.0;
    const cardH =
      headerH +
      topPad +
      metaLines.length * metaLineH +
      metaToDescGap +
      descLines.length * descLineH +
      descToHigherGap +
      higherLines.length * higherLineH +
      bottomPad;

    return {
      bodySize,
      metaSize,
      higherSize,
      metaLineH,
      descLineH,
      higherLineH,
      metaLines,
      descLines,
      higherLines,
      headerH,
      cardH,
    };
  };

  for (const group of groups) {
    if (y > safeBottom - 26) {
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

      // Primeiro tenta no tamanho padrão (6.5pt); se exceder uma página inteira, reduz suavemente
      let layout = measureSpellCard(sp, spellBodySizes[0]);
      if (layout.cardH > maxFreshCardH) {
        for (let sIdx = 1; sIdx < spellBodySizes.length; sIdx += 1) {
          const candidate = measureSpellCard(sp, spellBodySizes[sIdx]);
          layout = candidate;
          if (candidate.cardH <= maxFreshCardH) break;
        }
      }

      if (y + layout.cardH > safeBottom && y > freshPageContentTop + 2) {
        y = newGrimoirePage(`Grimório · ${group.label}`);
        y = drawSectionHeader(doc, p, MARGIN, y, CONTENT_W, `${group.label} (cont.)`);
        y += 1.8;
      }

      // Se mesmo na menor fonte não couber numa única página, pagina o texto sem cortar conteúdo
      const drawHeaderBar = (cardTop: number, titleSuffix = '') => {
        doc.setFillColor(...p.softBg);
        doc.rect(MARGIN + 0.25, cardTop + 0.25, CONTENT_W - 0.5, layout.headerH, 'F');
        const rightTag = flags ? `${sp.school} · ${flags}` : sp.school;
        const headerInnerW = CONTENT_W - 5.6;
        const rightFit = fitSingleLine(doc, rightTag, headerInnerW * 0.44, 6.2, 4.8, 'normal');
        const rightW = doc.getTextWidth(rightFit.text);
        doc.setTextColor(...p.muted);
        doc.text(rightFit.text, PAGE_W - MARGIN - 2.8, cardTop + 4, { align: 'right' });

        const titleMaxW = Math.max(24, headerInnerW - rightW - 3);
        const titleFit = fitSingleLine(doc, `${sp.name}${titleSuffix}`, titleMaxW, 8, 5.4, 'bold');
        doc.setTextColor(...p.accentText);
        doc.text(titleFit.text, MARGIN + 2.8, cardTop + 4);
      };

      const startCard = (cardTop: number, height: number, titleSuffix = '') => {
        drawCard(doc, p, MARGIN, cardTop, CONTENT_W, height);
        drawHeaderBar(cardTop, titleSuffix);
      };

      if (y + layout.cardH <= safeBottom) {
        // Caso comum: magia cabe inteira na página atual
        startCard(y, layout.cardH);

        let dy = y + layout.headerH + 2.6;
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(layout.metaSize);
        doc.setTextColor(...p.ink);
        for (const ml of layout.metaLines) {
          doc.text(ml, MARGIN + 2.8, dy);
          dy += layout.metaLineH;
        }
        dy += 1.4;

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(layout.bodySize);
        doc.setTextColor(...p.ink);
        for (const dl of layout.descLines) {
          doc.text(dl, MARGIN + 2.8, dy);
          dy += layout.descLineH;
        }

        if (layout.higherLines.length > 0) {
          dy += 1.0;
          doc.setFont('helvetica', 'italic');
          doc.setFontSize(layout.higherSize);
          doc.setTextColor(...p.muted);
          for (const hl of layout.higherLines) {
            doc.text(hl, MARGIN + 2.8, dy);
            dy += layout.higherLineH;
          }
        }

        y += layout.cardH + 2.2;
      } else {
        // Fallback raro (magia gigante > 1 página mesmo em 4.5pt): continuação paginada sem perder texto
        type LineChunk = { text: string; style: 'bold' | 'normal' | 'italic'; size: number; lh: number; gapAfter?: number };
        const queue: LineChunk[] = [
          ...layout.metaLines.map((text, idx) => ({
            text,
            style: 'bold' as const,
            size: layout.metaSize,
            lh: layout.metaLineH,
            gapAfter: idx === layout.metaLines.length - 1 ? 1.4 : 0,
          })),
          ...layout.descLines.map((text, idx) => ({
            text,
            style: 'normal' as const,
            size: layout.bodySize,
            lh: layout.descLineH,
            gapAfter: idx === layout.descLines.length - 1 && layout.higherLines.length > 0 ? 1.0 : 0,
          })),
          ...layout.higherLines.map((text) => ({
            text,
            style: 'italic' as const,
            size: layout.higherSize,
            lh: layout.higherLineH,
          })),
        ];

        let cursor = 0;
        let part = 0;
        while (cursor < queue.length) {
          if (part > 0) {
            y = newGrimoirePage(`Grimório · ${group.label}`);
            y = drawSectionHeader(doc, p, MARGIN, y, CONTENT_W, `${group.label} (cont.)`);
            y += 1.8;
          }
          const availH = safeBottom - y;
          let usedH = layout.headerH + 2.6 + 2.0;
          let end = cursor;
          while (end < queue.length) {
            const extra = queue[end].lh + (queue[end].gapAfter ?? 0);
            if (usedH + extra > availH && end > cursor) break;
            usedH += extra;
            end += 1;
          }
          startCard(y, Math.min(usedH, availH), part > 0 ? ' (cont.)' : '');
          let dy = y + layout.headerH + 2.6;
          for (let k = cursor; k < end; k += 1) {
            const ch = queue[k];
            doc.setFont('helvetica', ch.style);
            doc.setFontSize(ch.size);
            doc.setTextColor(...(ch.style === 'italic' ? p.muted : p.ink));
            doc.text(ch.text, MARGIN + 2.8, dy);
            dy += ch.lh + (ch.gapAfter ?? 0);
          }
          y += Math.min(usedH, availH) + 2.2;
          cursor = end;
          part += 1;
        }
      }
    }
    y += 1.5;
  }
}

/**
 * Renderiza cartas de magia recortáveis nos formatos padrão:
 * - Magic: The Gathering / Poker (`63 × 88 mm`, grade 3×3 = 9 cartas por folha A4)
 * - Tarô (`70 × 120 mm`, grade 2×2 = 4 cartas por folha A4)
 * Quando o texto completo é longo demais, reduz a fonte suavemente; se ainda
 * não couber, usa a versão resumida (`spell.summary`) com nota discreta.
 */
export function renderSpellCardsPages(
  doc: jsPDF,
  palette: Palette,
  character: Character,
  computed: ComputedCharacter,
  includeLineage: boolean,
  includeBacks = false,
  schoolArtDataUrls?: Record<string, string>,
  cardSize: SpellCardSize = 'mtg'
): void {
  const groups = buildGrimoireGroups(character, computed, includeLineage);
  const allSpells: (Spell & { originTag?: string })[] = groups.flatMap((g) => g.spells);
  if (allSpells.length === 0) return;

  const isTarot = cardSize === 'tarot';
  const cardW = isTarot ? 70 : 63;
  const cardH = isTarot ? 120 : 88;
  const cols = isTarot ? 2 : 3;
  const rows = isTarot ? 2 : 3;
  const perPage = cols * rows;
  const gapX = isTarot ? 6 : 2;
  const gapY = isTarot ? 8 : 2;
  const gridW = cols * cardW + (cols - 1) * gapX; // MTG: 193mm | Tarot: 146mm
  const startX = (PAGE_W - gridW) / 2; // MTG: 8.5mm | Tarot: 32mm
  const topOffset = isTarot ? 20 : 14; // Tarot ends at 268mm | MTG ends at 282mm
  const sizeBadge = isTarot ? 'TARÔ 70×120 mm' : 'MTG 63×88 mm';

  const ptToMm = 0.3528;
  const fontScaleSteps = isTarot
    ? [7.8, 7.3, 6.8, 6.3, 5.8, 5.4, 5.0]
    : [6.2, 5.8, 5.4, 5.0, 4.6, 4.2];
  const summaryScaleSteps = isTarot
    ? [7.2, 6.6, 6.0, 5.5, 5.0]
    : [5.8, 5.4, 5.0, 4.6, 4.3];
  const lineHeightFactor = 1.18;

  const fitLines = (text: string, width: number, maxH: number, steps: number[]) => {
    const safe = pdfSafe(text.trim());
    for (const fontSize of steps) {
      doc.setFontSize(fontSize);
      const lines = doc.splitTextToSize(safe, width) as string[];
      const lineH = fontSize * ptToMm * lineHeightFactor;
      const neededH = lines.length * lineH;
      if (neededH <= maxH) {
        return { fontSize, lines, lineH, truncated: false };
      }
    }
    const minSize = steps[steps.length - 1];
    doc.setFontSize(minSize);
    const lines = doc.splitTextToSize(safe, width) as string[];
    const lineH = minSize * ptToMm * lineHeightFactor;
    const maxLines = Math.max(1, Math.floor(maxH / lineH));
    const clipped = lines.slice(0, maxLines);
    if (lines.length > maxLines && clipped.length > 0) {
      const last = clipped[clipped.length - 1].replace(/\s+\S*$/, '');
      clipped[clipped.length - 1] = `${last || clipped[clipped.length - 1].slice(0, -3)}...`;
    }
    return { fontSize: minSize, lines: clipped, lineH, truncated: lines.length > maxLines };
  };

  for (let i = 0; i < allSpells.length; i += perPage) {
    doc.addPage();
    paintPageBackground(doc, palette, 'plain');

    // Cabeçalho da folha de impressão (escala 100%)
    const pageIdx = Math.floor(i / perPage) + 1;
    const totalCardPages = Math.ceil(allSpells.length / perPage);
    const headerY = isTarot ? 11.5 : 9.2;
    const hdrStartX = isTarot ? MARGIN : startX;
    const hdrWidth = isTarot ? CONTENT_W : gridW;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.2);
    doc.setTextColor(...palette.muted);
    const rightHdr = pdfSafe(`Folha ${pageIdx}/${totalCardPages}`);
    const rightHdrW = doc.getTextWidth(rightHdr);
    doc.text(rightHdr, hdrStartX + hdrWidth, headerY, { align: 'right' });

    const hdrFit = fitSingleLine(
      doc,
      `CARTAS DE MAGIA (${sizeBadge}) — ${character.name || 'Personagem'} · Imprima em 100% e recorte nas linhas tracejadas`,
      hdrWidth - rightHdrW - 4,
      8.2,
      5.8,
      'bold'
    );
    doc.setTextColor(...palette.accent);
    doc.text(hdrFit.text, hdrStartX, headerY);

    const slice = allSpells.slice(i, i + perPage);
    slice.forEach((spell, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const x = startX + col * (cardW + gapX);
      const y = topOffset + row * (cardH + gapY);
      const padX = isTarot ? 3.5 : 2.6;
      const innerW = cardW - padX * 2;

      // Fundo e borda tracejada de recorte
      doc.setFillColor(...palette.cardBg);
      doc.setDrawColor(...palette.accent);
      doc.setLineWidth(0.32);
      doc.setLineDashPattern([1.2, 1.1], 0);
      doc.roundedRect(x, y, cardW, cardH, 2.5, 2.5, 'FD');
      doc.setLineDashPattern([], 0);

      // Pequenas marcas de corte nos cantos para guiar tesoura/guilhotina
      doc.setDrawColor(...palette.muted);
      doc.setLineWidth(0.18);
      const tick = 1.4;
      doc.line(x - tick, y, x - 0.3, y);
      doc.line(x, y - tick, x, y - 0.3);
      doc.line(x + cardW + 0.3, y, x + cardW + tick, y);
      doc.line(x + cardW, y - tick, x + cardW, y - 0.3);
      doc.line(x - tick, y + cardH, x - 0.3, y + cardH);
      doc.line(x, y + cardH + 0.3, x, y + cardH + tick);
      doc.line(x + cardW + 0.3, y + cardH, x + cardW + tick, y + cardH);
      doc.line(x + cardW, y + cardH + 0.3, x + cardW, y + cardH + tick);

      // Faixa superior (Nome + Círculo + Escola/Tags)
      const headerH = isTarot ? 13.0 : 10.6;
      doc.setFillColor(...palette.accent);
      doc.roundedRect(x + 0.5, y + 0.5, cardW - 1, headerH, 2, 2, 'F');
      doc.rect(x + 0.5, y + headerH - 2, cardW - 1, 2.5, 'F');

      // Selo do círculo no canto superior direito
      const badgeW = isTarot ? 11.4 : 9.4;
      const badgeH = isTarot ? 5.0 : 4.4;
      const badgeX = x + cardW - badgeW - padX;
      const badgeLabel = spell.level === 0 ? 'TRUQUE' : `${spell.level}º CÍRC.`;
      doc.setFillColor(255, 255, 255);
      doc.roundedRect(badgeX, y + 1.9, badgeW, badgeH, 1, 1, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(isTarot ? 5.4 : 4.7);
      doc.setTextColor(...palette.accent);
      doc.text(pdfSafe(badgeLabel), badgeX + badgeW / 2, y + (isTarot ? 5.2 : 4.7), { align: 'center' });

      // Nome da magia (ajusta tamanho se muito longo)
      const titleMaxW = cardW - badgeW - padX * 2 - 2.0;
      const titleFit = fitSingleLine(
        doc,
        spell.name,
        titleMaxW,
        isTarot ? 8.8 : 7.4,
        isTarot ? 6.0 : 5.4,
        'bold'
      );
      doc.setTextColor(255, 255, 255);
      doc.text(titleFit.text, x + padX, y + (isTarot ? 6.0 : 5.0));

      // Escola + Conc. + Ritual
      const flags = [
        spell.school,
        spell.concentration ? 'Conc.' : '',
        spell.ritual ? 'Ritual' : '',
      ]
        .filter(Boolean)
        .join(' · ');
      const flagsFit = fitSingleLine(doc, flags, innerW, isTarot ? 6.0 : 5.2, 4.2, 'normal');
      doc.setTextColor(255, 255, 255);
      doc.text(flagsFit.text, x + padX, y + (isTarot ? 10.6 : 8.8));

      // Grade 2×2 de atributos/estatísticas da magia
      const statsY = y + headerH + 1.8;
      const cellW = (innerW - 1.4) / 2;
      const cellH = isTarot ? 7.4 : 6.2;
      const compsShort = formatSpellComponents(spell.components) || '—';
      const stats = [
        { label: 'TEMPO', value: spell.castingTime },
        { label: 'ALCANCE', value: spell.range },
        { label: 'DURAÇÃO', value: spell.duration },
        { label: 'COMPONENTES', value: compsShort },
      ];

      stats.forEach((st, sIdx) => {
        const sc = sIdx % 2;
        const sr = Math.floor(sIdx / 2);
        const sx = x + padX + sc * (cellW + 1.4);
        const sy = statsY + sr * (cellH + 1.1);
        doc.setFillColor(...palette.softBg);
        doc.setDrawColor(...palette.border);
        doc.setLineWidth(0.18);
        doc.roundedRect(sx, sy, cellW, cellH, 0.9, 0.9, 'FD');

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(isTarot ? 4.8 : 4.2);
        doc.setTextColor(...palette.muted);
        doc.text(pdfSafe(st.label), sx + 1.3, sy + (isTarot ? 2.5 : 2.1));

        const valFit = fitSingleLine(doc, st.value, cellW - 2.4, isTarot ? 6.2 : 5.4, 3.6, 'bold');
        doc.setTextColor(...palette.ink);
        doc.text(valFit.text, sx + 1.3, sy + (isTarot ? 5.8 : 4.9));
      });

      // Linha de material (se existir) logo abaixo da grade 2×2
      let bodyTop = statsY + cellH * 2 + 2.6;
      if (spell.components.m) {
        doc.setFont('helvetica', 'italic');
        doc.setFontSize(4.6);
        doc.setTextColor(...palette.muted);
        const matLines = doc.splitTextToSize(
          pdfSafe(`Mat.: ${spell.components.m}`),
          innerW
        ) as string[];
        const shownMat = matLines.slice(0, 2);
        doc.text(shownMat, x + padX, bodyTop + 0.8, { lineHeightFactor: 1.15 });
        bodyTop += shownMat.length * 1.9 + 1.0;
      }

      // Divisória antes da descrição
      doc.setDrawColor(...palette.border);
      doc.setLineWidth(0.2);
      doc.line(x + padX, bodyTop - 0.6, x + cardW - padX, bodyTop - 0.6);

      // Texto da magia com auto-escala e fallback para resumo
      const footerH = 4.6;
      const bodyBottom = y + cardH - footerH;
      const availTextH = Math.max(12, bodyBottom - bodyTop - 1.2);
      const fullText = spell.higherLevels
        ? `${spell.description} Em círculos superiores: ${spell.higherLevels}`
        : spell.description;

      const textWrapW = Math.max(20, innerW - 0.8);
      doc.setFont('helvetica', 'normal');
      const fullFit = fitLines(fullText, textWrapW, availTextH, fontScaleSteps);

      let chosen = fullFit;
      let usedSummary = false;
      if (fullFit.truncated && spell.summary && spell.summary.trim().length > 0) {
        const noteReserve = 3.0;
        const sumFit = fitLines(
          spell.summary,
          textWrapW,
          Math.max(10, availTextH - noteReserve),
          summaryScaleSteps
        );
        chosen = sumFit;
        usedSummary = true;
      }

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(chosen.fontSize);
      doc.setTextColor(...palette.ink);
      doc.text(chosen.lines, x + padX, bodyTop + chosen.fontSize * ptToMm + 0.6, {
        lineHeightFactor,
      });

      if (usedSummary) {
        doc.setFont('helvetica', 'italic');
        doc.setFontSize(4.4);
        doc.setTextColor(...palette.muted);
        doc.text(
          pdfSafe('(Versão resumida — texto completo no Grimório)'),
          x + padX,
          bodyBottom - 1.0,
          { maxWidth: innerW }
        );
      }

      // Rodapé discreto da carta
      doc.setDrawColor(...palette.border);
      doc.setLineWidth(0.18);
      doc.line(x + padX, bodyBottom + 0.4, x + cardW - padX, bodyBottom + 0.4);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(4.4);
      doc.setTextColor(...palette.muted);
      const originLabel = spell.originTag ? spell.originTag : spell.level === 0 ? 'Truque' : `${spell.level}º círculo`;
      doc.text(pdfSafe(originLabel), x + padX, y + cardH - 1.7, { maxWidth: innerW - 14 });
      doc.setFont('helvetica', 'bold');
      doc.text('Forja 2024', x + cardW - padX, y + cardH - 1.7, { align: 'right' });
    });

    // Folha de verso espelhada horizontalmente (impressão frente e verso pela borda longa)
    if (includeBacks) {
      doc.addPage();
      paintPageBackground(doc, palette, 'plain');

      const backHeaderY = isTarot ? 11.5 : 9.2;
      const backHdrStartX = isTarot ? MARGIN : startX;
      const backHdrWidth = isTarot ? CONTENT_W : gridW;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.2);
      doc.setTextColor(...palette.muted);
      const backRightHdr = pdfSafe(`Verso ${pageIdx}/${totalCardPages}`);
      const backRightHdrW = doc.getTextWidth(backRightHdr);
      doc.text(backRightHdr, backHdrStartX + backHdrWidth, backHeaderY, { align: 'right' });

      const backHdrFit = fitSingleLine(
        doc,
        `VERSO — CARTAS DE MAGIA (${sizeBadge} · espelhado p/ frente e verso) · ${character.name || 'Personagem'}`,
        backHdrWidth - backRightHdrW - 4,
        8.2,
        5.8,
        'bold'
      );
      doc.setTextColor(...palette.accent);
      doc.text(backHdrFit.text, backHdrStartX, backHeaderY);

      slice.forEach((spell, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const backCol = cols - 1 - col;
        const bx = startX + backCol * (cardW + gapX);
        const by = topOffset + row * (cardH + gapY);
        const cx = bx + cardW / 2;
        const cy = by + cardH / 2;

        // Fundo e borda tracejada de recorte
        doc.setFillColor(...palette.softBg);
        doc.setDrawColor(...palette.accent);
        doc.setLineWidth(0.32);
        doc.setLineDashPattern([1.2, 1.1], 0);
        doc.roundedRect(bx, by, cardW, cardH, 2.5, 2.5, 'FD');
        doc.setLineDashPattern([], 0);

        // Marcas de corte nos cantos
        doc.setDrawColor(...palette.muted);
        doc.setLineWidth(0.18);
        const tick = 1.4;
        doc.line(bx - tick, by, bx - 0.3, by);
        doc.line(bx, by - tick, bx, by - 0.3);
        doc.line(bx + cardW + 0.3, by, bx + cardW + tick, by);
        doc.line(bx + cardW, by - tick, bx + cardW, by - 0.3);
        doc.line(bx - tick, by + cardH, bx - 0.3, by + cardH);
        doc.line(bx, by + cardH + 0.3, bx, by + cardH + tick);
        doc.line(bx + cardW + 0.3, by + cardH, bx + cardW + tick, by + cardH);
        doc.line(bx + cardW, by + cardH + 0.3, bx + cardW, by + cardH + tick);

        // Moldura dupla ornamental interna
        doc.setFillColor(...palette.cardBg);
        doc.setDrawColor(...palette.accent);
        doc.setLineWidth(0.55);
        doc.roundedRect(bx + 3.0, by + 3.0, cardW - 6.0, cardH - 6.0, 2.0, 2.0, 'FD');

        doc.setDrawColor(...palette.border);
        doc.setLineWidth(0.25);
        doc.roundedRect(bx + 4.5, by + 4.5, cardW - 9.0, cardH - 9.0, 1.4, 1.4, 'S');

        const emblemData = getSchoolDataUrlFromMap(schoolArtDataUrls, spell.school);
        const badgeLabel = spell.level === 0 ? 'TRUQUE' : `${spell.level}º CÍRC.`;

        if (emblemData) {
          // Selo do círculo no topo
          const badgeW = isTarot ? 22 : 18;
          const badgeH = isTarot ? 6.2 : 5.4;
          const badgeTop = isTarot ? by + 9.5 : by + 6.6;
          doc.setFillColor(...palette.accent);
          doc.roundedRect(cx - badgeW / 2, badgeTop, badgeW, badgeH, 1.2, 1.2, 'F');
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(isTarot ? 6.2 : 5.4);
          doc.setTextColor(255, 255, 255);
          doc.text(pdfSafe(badgeLabel), cx, badgeTop + badgeH * 0.67, { align: 'center' });

          // Emblema ilustrado centralizado da Escola de Magia
          const artSize = isTarot ? 52 : 44;
          const artX = cx - artSize / 2;
          const artY = isTarot ? by + 22 : by + 14.5;
          doc.setDrawColor(...palette.accent);
          doc.setLineWidth(0.5);
          doc.roundedRect(artX - 0.6, artY - 0.6, artSize + 1.2, artSize + 1.2, 2.0, 2.0, 'S');
          doc.addImage(emblemData, 'JPEG', artX, artY, artSize, artSize, undefined, 'FAST');

          // Escola de magia abaixo do emblema
          doc.setFont('helvetica', 'bold');
          doc.setTextColor(...palette.accent);
          const schoolText = pdfSafe(spell.school.toUpperCase());
          let schoolSize = isTarot ? 9.8 : 8.4;
          doc.setFontSize(schoolSize);
          while (schoolSize > 5.8 && doc.getTextWidth(schoolText) > cardW - 14) {
            schoolSize -= 0.4;
            doc.setFontSize(schoolSize);
          }
          doc.text(schoolText, cx, artY + artSize + (isTarot ? 9.5 : 6.4), { align: 'center' });

          doc.setDrawColor(...palette.border);
          doc.setLineWidth(0.2);
          doc.line(
            cx - 12,
            artY + artSize + (isTarot ? 12.2 : 8.6),
            cx + 12,
            artY + artSize + (isTarot ? 12.2 : 8.6)
          );

          doc.setFont('helvetica', 'italic');
          doc.setFontSize(isTarot ? 5.6 : 4.9);
          doc.setTextColor(...palette.muted);
          doc.text('D&D 2024 · Grimório', cx, artY + artSize + (isTarot ? 16.5 : 12.2), { align: 'center' });

          doc.setFont('helvetica', 'bold');
          doc.setFontSize(isTarot ? 6.0 : 5.4);
          doc.setTextColor(...palette.muted);
          doc.text('Forja 2024', cx, by + cardH - 7.0, { align: 'center' });
        } else {
          // Fallback vetorial (ex.: ambiente sem canvas)
          const dHalf = 19;
          doc.setFillColor(...palette.softBg);
          doc.setDrawColor(...palette.accent);
          doc.setLineWidth(0.45);
          doc.lines(
            [
              [dHalf, dHalf],
              [-dHalf, dHalf],
              [-dHalf, -dHalf],
              [dHalf, -dHalf],
            ],
            cx,
            cy - dHalf,
            [1, 1],
            'FD',
            true
          );

          const dInner = 15.5;
          doc.setDrawColor(...palette.border);
          doc.setLineWidth(0.25);
          doc.lines(
            [
              [dInner, dInner],
              [-dInner, dInner],
              [-dInner, -dInner],
              [dInner, -dInner],
            ],
            cx,
            cy - dInner,
            [1, 1],
            'S',
            true
          );

          const badgeW = 16;
          const badgeH = 5.4;
          doc.setFillColor(...palette.accent);
          doc.roundedRect(cx - badgeW / 2, cy - 11.5, badgeW, badgeH, 1.2, 1.2, 'F');
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(5.4);
          doc.setTextColor(255, 255, 255);
          doc.text(pdfSafe(badgeLabel), cx, cy - 7.9, { align: 'center' });

          doc.setFont('helvetica', 'bold');
          doc.setTextColor(...palette.accent);
          const schoolText = pdfSafe(spell.school.toUpperCase());
          let schoolSize = 8.4;
          doc.setFontSize(schoolSize);
          while (schoolSize > 5.8 && doc.getTextWidth(schoolText) > cardW - 18) {
            schoolSize -= 0.4;
            doc.setFontSize(schoolSize);
          }
          doc.text(schoolText, cx, cy + 2.2, { align: 'center' });

          doc.setDrawColor(...palette.border);
          doc.setLineWidth(0.2);
          doc.line(cx - 10, cy + 5.5, cx + 10, cy + 5.5);

          doc.setFont('helvetica', 'italic');
          doc.setFontSize(5.0);
          doc.setTextColor(...palette.muted);
          doc.text('D&D 2024 · Grimório', cx, cy + 9.2, { align: 'center' });

          doc.setFont('helvetica', 'bold');
          doc.setFontSize(5.6);
          doc.setTextColor(...palette.muted);
          doc.text('Forja 2024', cx, by + cardH - 6.8, { align: 'center' });
        }
      });
    }
  }
}
