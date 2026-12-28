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
  Palette,
  SAFE_BOTTOM,
  drawCard,
  drawSectionHeader,
  formatSpellComponents,
  getCharacterMeta,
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
  paintPageBackground(doc, p);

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
  doc.setFontSize(17);
  doc.setTextColor(...p.ink);
  doc.text(pdfSafe(character.name || 'Personagem'), PAGE_W / 2, labelY, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...p.muted);
  const classSummary = getCharacterMeta(character, computed).classSummary || 'Conjurador';
  doc.text(
    pdfSafe(`${classSummary} · Nível ${character.level}`),
    PAGE_W / 2,
    labelY + 6,
    { align: 'center' }
  );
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

  const newGrimoirePage = (badge: string) => {
    doc.addPage();
    paintPageBackground(doc, p);
    return drawTopBanner(doc, p, character, computed, badge);
  };

  let y = 0;
  if (includeHeaderCover) {
    if (coverDataUrl) {
      renderGrimoireCoverPage(doc, p, character, computed, coverDataUrl);
      y = newGrimoirePage('Grimório de Magias');
    } else {
      paintPageBackground(doc, p);
      y = drawTopBanner(doc, p, character, computed, 'Grimório');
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
 * Renderiza cartas de magia recortáveis no tamanho exato de Magic: The Gathering
 * (63 × 88 mm, grade 3×3 = 9 cartas por folha A4 retrato).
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
  schoolArtDataUrls?: Record<string, string>
): void {
  const groups = buildGrimoireGroups(character, computed, includeLineage);
  const allSpells: (Spell & { originTag?: string })[] = groups.flatMap((g) => g.spells);
  if (allSpells.length === 0) return;

  // Dimensão padrão Magic: The Gathering / Poker (mm) — cabe em sleeves padrão
  const cardW = 63;
  const cardH = 88;
  const cols = 3;
  const rows = 3;
  const perPage = cols * rows;
  const gapX = 2;
  const gapY = 2;
  const gridW = cols * cardW + (cols - 1) * gapX; // 193 mm
  const startX = (PAGE_W - gridW) / 2; // 8.5 mm
  const topOffset = 14; // 14 + 3*88 + 2*2 = 282 mm (seguro acima do rodapé em 290.5 mm)

  const ptToMm = 0.3528;
  const fontScaleSteps = [6.2, 5.8, 5.4, 5.0, 4.6, 4.2];
  const summaryScaleSteps = [5.8, 5.4, 5.0, 4.6, 4.3];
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
      clipped[clipped.length - 1] = `${last || clipped[clipped.length - 1].slice(0, -3)}…`;
    }
    return { fontSize: minSize, lines: clipped, lineH, truncated: lines.length > maxLines };
  };

  for (let i = 0; i < allSpells.length; i += perPage) {
    doc.addPage();
    paintPageBackground(doc, palette);

    // Cabeçalho da folha de impressão (escala 100%)
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...palette.accent);
    doc.text(
      pdfSafe(
        `CARTAS DE MAGIA (MTG 63×88 mm) — ${character.name || 'Personagem'} · Imprima em 100% e recorte nas linhas tracejadas`
      ),
      startX,
      9.2
    );
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.2);
    doc.setTextColor(...palette.muted);
    const pageIdx = Math.floor(i / perPage) + 1;
    const totalCardPages = Math.ceil(allSpells.length / perPage);
    doc.text(
      pdfSafe(`Folha ${pageIdx}/${totalCardPages}`),
      startX + gridW,
      9.2,
      { align: 'right' }
    );

    const slice = allSpells.slice(i, i + perPage);
    slice.forEach((spell, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const x = startX + col * (cardW + gapX);
      const y = topOffset + row * (cardH + gapY);
      const padX = 2.4;
      const innerW = cardW - padX * 2;

      // Fundo e borda tracejada de recorte (63 × 88 mm)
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
      const headerH = 10.6;
      doc.setFillColor(...palette.accent);
      doc.roundedRect(x + 0.5, y + 0.5, cardW - 1, headerH, 2, 2, 'F');
      doc.rect(x + 0.5, y + headerH - 2, cardW - 1, 2.5, 'F');

      // Selo do círculo no canto superior direito
      const badgeW = 9.4;
      const badgeX = x + cardW - badgeW - 2.0;
      const badgeLabel = spell.level === 0 ? 'TRUQUE' : `${spell.level}º CÍRC.`;
      doc.setFillColor(255, 255, 255);
      doc.roundedRect(badgeX, y + 1.8, badgeW, 4.4, 1, 1, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(4.7);
      doc.setTextColor(...palette.accent);
      doc.text(pdfSafe(badgeLabel), badgeX + badgeW / 2, y + 4.7, { align: 'center' });

      // Nome da magia (ajusta tamanho se muito longo)
      const titleMaxW = cardW - badgeW - 6.0;
      const titleText = pdfSafe(spell.name);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(255, 255, 255);
      let titleSize = 7.4;
      doc.setFontSize(titleSize);
      while (titleSize > 5.6 && doc.getTextWidth(titleText) > titleMaxW) {
        titleSize -= 0.4;
        doc.setFontSize(titleSize);
      }
      doc.text(titleText, x + padX, y + 5.0, { maxWidth: titleMaxW });

      // Escola + Conc. + Ritual
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(5.2);
      const flags = [
        spell.school,
        spell.concentration ? 'Conc.' : '',
        spell.ritual ? 'Ritual' : '',
      ]
        .filter(Boolean)
        .join(' · ');
      doc.text(pdfSafe(flags), x + padX, y + 8.8, { maxWidth: innerW });

      // Grade 2×2 de atributos/estatísticas da magia
      const statsY = y + headerH + 1.6;
      const cellW = (innerW - 1.2) / 2;
      const cellH = 6.2;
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
        const sx = x + padX + sc * (cellW + 1.2);
        const sy = statsY + sr * (cellH + 1.0);
        doc.setFillColor(...palette.softBg);
        doc.setDrawColor(...palette.border);
        doc.setLineWidth(0.18);
        doc.roundedRect(sx, sy, cellW, cellH, 0.9, 0.9, 'FD');

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(4.2);
        doc.setTextColor(...palette.muted);
        doc.text(pdfSafe(st.label), sx + 1.2, sy + 2.1);

        doc.setFont('helvetica', 'bold');
        let valSize = 5.4;
        const valSafe = pdfSafe(st.value);
        doc.setFontSize(valSize);
        while (valSize > 4.2 && doc.getTextWidth(valSafe) > cellW - 2.2) {
          valSize -= 0.3;
          doc.setFontSize(valSize);
        }
        doc.setTextColor(...palette.ink);
        doc.text(valSafe, sx + 1.2, sy + 4.9, { maxWidth: cellW - 2.0 });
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

      doc.setFont('helvetica', 'normal');
      const fullFit = fitLines(fullText, innerW, availTextH, fontScaleSteps);

      let chosen = fullFit;
      let usedSummary = false;
      if (fullFit.truncated && spell.summary && spell.summary.trim().length > 0) {
        const noteReserve = 3.0;
        const sumFit = fitLines(
          spell.summary,
          innerW,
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
      paintPageBackground(doc, palette);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.2);
      doc.setTextColor(...palette.accent);
      doc.text(
        pdfSafe(
          `VERSO — CARTAS DE MAGIA (espelhado p/ impressão frente e verso, borda longa) · ${character.name || 'Personagem'}`
        ),
        startX,
        9.2
      );
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.2);
      doc.setTextColor(...palette.muted);
      doc.text(
        pdfSafe(`Verso ${pageIdx}/${totalCardPages}`),
        startX + gridW,
        9.2,
        { align: 'right' }
      );

      slice.forEach((spell, idx) => {
        const col = idx % cols;
        const row = Math.floor(idx / cols);
        const backCol = cols - 1 - col;
        const bx = startX + backCol * (cardW + gapX);
        const by = topOffset + row * (cardH + gapY);
        const cx = bx + cardW / 2;
        const cy = by + cardH / 2;

        // Fundo e borda tracejada de recorte (63 × 88 mm)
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
          const badgeW = 18;
          const badgeH = 5.4;
          doc.setFillColor(...palette.accent);
          doc.roundedRect(cx - badgeW / 2, by + 6.6, badgeW, badgeH, 1.2, 1.2, 'F');
          doc.setFont('helvetica', 'bold');
          doc.setFontSize(5.4);
          doc.setTextColor(255, 255, 255);
          doc.text(pdfSafe(badgeLabel), cx, by + 10.2, { align: 'center' });

          // Emblema ilustrado centralizado da Escola de Magia (44 × 44 mm)
          const artSize = 44;
          const artX = cx - artSize / 2;
          const artY = by + 14.5;
          doc.setDrawColor(...palette.accent);
          doc.setLineWidth(0.5);
          doc.roundedRect(artX - 0.6, artY - 0.6, artSize + 1.2, artSize + 1.2, 2.0, 2.0, 'S');
          doc.addImage(emblemData, 'JPEG', artX, artY, artSize, artSize, undefined, 'FAST');

          // Escola de magia abaixo do emblema
          doc.setFont('helvetica', 'bold');
          doc.setTextColor(...palette.accent);
          const schoolText = pdfSafe(spell.school.toUpperCase());
          let schoolSize = 8.4;
          doc.setFontSize(schoolSize);
          while (schoolSize > 5.8 && doc.getTextWidth(schoolText) > cardW - 14) {
            schoolSize -= 0.4;
            doc.setFontSize(schoolSize);
          }
          doc.text(schoolText, cx, artY + artSize + 6.4, { align: 'center' });

          doc.setDrawColor(...palette.border);
          doc.setLineWidth(0.2);
          doc.line(cx - 12, artY + artSize + 8.6, cx + 12, artY + artSize + 8.6);

          doc.setFont('helvetica', 'italic');
          doc.setFontSize(4.9);
          doc.setTextColor(...palette.muted);
          doc.text('D&D 2024 · Grimório', cx, artY + artSize + 12.2, { align: 'center' });

          doc.setFont('helvetica', 'bold');
          doc.setFontSize(5.4);
          doc.setTextColor(...palette.muted);
          doc.text('Forja 2024', cx, by + cardH - 6.0, { align: 'center' });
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
