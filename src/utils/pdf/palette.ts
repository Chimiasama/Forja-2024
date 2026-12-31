import type { jsPDF } from 'jspdf';
import { Character, ComputedCharacter, Spell } from '../../types/dnd2024';
import { COMPENDIUM } from '../../data';
import {
  formatClassSummary,
  formatHitDicePool,
  getEffectiveClassEntries,
} from '../../rules/multiclass';
import {
  THEME_PALETTE_MAP,
  type ThemePalette,
  isValidThemePalette,
} from '../../data/themes';
import { getThemeSkin } from '../themeSkins';

export type PdfTemplateId =
  | 'oficial-2024'
  | 'completa-grimorio'
  | 'tatica-pf2e'
  | 'grimorio-bolso';

export type PdfPaperTheme = 'classic' | 'parchment';

export type SpellCardSize = 'mtg' | 'tarot';

export interface PdfExportOptions {
  template: PdfTemplateId;
  paperTheme: PdfPaperTheme;
  accentTheme?: ThemePalette;
  includeGrimoire: boolean;
  includeSpellCards?: boolean;
  includeSpellCardBacks?: boolean;
  spellCardSize?: SpellCardSize;
  includeBlankNotesPage: boolean;
  includeCombatReferencePage?: boolean;
  includeLineageSpellsInGrimoire: boolean;
}

export interface PdfTemplateMeta {
  id: PdfTemplateId;
  name: string;
  subtitle: string;
  inspiredBy: string;
  description: string;
  pagesHint: string;
}

export const PDF_TEMPLATES: PdfTemplateMeta[] = [
  {
    id: 'oficial-2024',
    name: 'Oficial D&D 2024 (2 páginas)',
    subtitle: 'Modelo clássico enxuto',
    inspiredBy: 'Livro do Jogador D&D 2024',
    description:
      'Página 1 com atributos e perícias agrupadas abaixo de cada atributo, combate, armas/maestrias, treinamento e recursos. Página 2 com espaços de magia, lista compacta de magias, sintonização mágica (3 slots), moedas e equipamento.',
    pagesHint: '2 páginas fixas',
  },
  {
    id: 'completa-grimorio',
    name: 'Completa + Grimório (Multi-página)',
    subtitle: 'Ficha expandida com livro de magias',
    inspiredBy: 'MPMB · Dyslexic · Grimórios',
    description:
      'Página 1 dedicada a atributos, perícias, salvaguardas e combate; página 2 exclusiva para vantagens, características de classe/espécie e talentos completos; página 3 para inventário por recipiente, carga e história; páginas finais em formato de Grimório (Truques e depois 1º–9º círculo, em ordem alfabética).',
    pagesHint: '3+ páginas',
  },
  {
    id: 'tatica-pf2e',
    name: 'Tática (estilo Pathfinder 2e)',
    subtitle: 'Foco em combate e economia de ações',
    inspiredBy: 'Pathfinder 2e Remaster · MPMB',
    description:
      'Painel de combate de alto contraste, economia de ações (Ação / Bônus / Reação), perícias com indicadores visuais de grau (T/E), recursos de classe com caixas de uso para marcar a lápis e referência rápida de condições.',
    pagesHint: '2+ páginas',
  },
  {
    id: 'grimorio-bolso',
    name: 'Grimório Standalone',
    subtitle: 'Somente magias e espaços',
    inspiredBy: 'Booklet / Spellbook RPG',
    description:
      'PDF exclusivo com capa tática de conjuração (CD, ataque mágico, espaços de magia e Magia de Pacto do Bruxo) seguido por todas as magias selecionadas organizadas por Truques e círculos em ordem alfabética com descrições completas.',
    pagesHint: '1+ páginas',
  },
];

export interface Palette {
  bg: [number, number, number];
  cardBg: [number, number, number];
  softBg: [number, number, number];
  ink: [number, number, number];
  muted: [number, number, number];
  border: [number, number, number];
  accent: [number, number, number];
  accentSoft: [number, number, number];
  accentText: [number, number, number];
  /** Fundo A4 pintado (JPEG data URL) renderizado atrás de todos os cards e textos. */
  bgImageDataUrl?: string;
  /** Estilo ornamental vetorial nas bordas dos cards e cabeçalhos. */
  decorStyle?: 'elfico';
}

export function getPalette(
  theme: PdfPaperTheme,
  accentTheme?: ThemePalette,
  bgImageDataUrl?: string
): Palette {
  const accentMeta =
    accentTheme && isValidThemePalette(accentTheme) ? THEME_PALETTE_MAP[accentTheme] : undefined;
  const skin = accentTheme ? getThemeSkin(accentTheme) : undefined;
  const decorStyle = accentTheme === 'elfico' ? 'elfico' : undefined;
  const accent: [number, number, number] = accentMeta ? accentMeta.pdfAccent : [127, 29, 29];
  const accentSoftClassic: [number, number, number] = accentMeta
    ? accentMeta.pdfAccentSoft
    : [248, 238, 238];
  const accentSoftParchment: [number, number, number] = accentMeta
    ? accentMeta.pdfAccentSoft
    : [242, 226, 222];

  if (theme === 'parchment') {
    return {
      bg: [248, 243, 232],
      cardBg: skin ? skin.pdfCardBgRgb : [255, 252, 245],
      softBg: [238, 230, 213],
      ink: [36, 28, 22],
      muted: [104, 88, 72],
      border: skin ? skin.pdfCardBorderRgb : [196, 178, 150],
      accent,
      accentSoft: accentSoftParchment,
      accentText: accent,
      bgImageDataUrl,
      decorStyle,
    };
  }
  return {
    bg: [255, 255, 255],
    cardBg: skin && bgImageDataUrl ? skin.pdfCardBgRgb : [255, 255, 255],
    softBg: [244, 244, 246],
    ink: [24, 24, 27],
    muted: [88, 88, 96],
    border: skin && bgImageDataUrl ? skin.pdfCardBorderRgb : [204, 206, 212],
    accent,
    accentSoft: accentSoftClassic,
    accentText: accent,
    bgImageDataUrl,
    decorStyle,
  };
}

/** Normaliza e sanitiza símbolos Unicode não suportados pelo WinAnsi (helvetica) mantendo acentuação pt-BR intacta. */
export function pdfSafe(input: string | number | undefined | null): string {
  if (input === undefined || input === null) return '';
  return String(input)
    .replace(/[\u00a0\u202f]/g, ' ')
    .replace(/[\u200b-\u200f\u2028\u2029\ufeff]/g, '')
    .replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/g, '')
    .replace(/→|➔|➜/g, '->')
    .replace(/←/g, '<-')
    .replace(/−|–|‒/g, '-')
    .replace(/—/g, ' - ')
    .replace(/×/g, 'x')
    .replace(/≥/g, '>=')
    .replace(/≤/g, '<=')
    .replace(/≠/g, '!=')
    .replace(/◆|◇|▸|▪|■|□/g, '*')
    .replace(/●/g, '•')
    .replace(/○/g, 'o')
    .replace(/✓|✔/g, 'x')
    .replace(/✗|✘/g, 'X')
    .replace(/[“”„]/g, '"')
    .replace(/[‘’‚]/g, "'")
    .replace(/…/g, '...')
    .replace(/½/g, '1/2')
    .replace(/¼/g, '1/4')
    .replace(/¾/g, '3/4')
    // Remove quaisquer caracteres fora de ASCII / Latin-1 / bullet (evita mojibake no helvetica)
    .replace(/[^\x09\x0a\x0d\x20-\x7e\u00a0-\u00ff\u2022]/g, '');
}

export const PAGE_W = 210;
export const PAGE_H = 297;
export const MARGIN = 10;
export const CONTENT_W = PAGE_W - MARGIN * 2;
export const FOOTER_Y = PAGE_H - 6.5;
export const SAFE_BOTTOM = PAGE_H - 13;

export function paintPageBackground(doc: jsPDF, p: Palette) {
  doc.setFillColor(...p.bg);
  doc.rect(0, 0, PAGE_W, PAGE_H, 'F');
  if (p.bgImageDataUrl) {
    try {
      doc.addImage(p.bgImageDataUrl, 'JPEG', 0, 0, PAGE_W, PAGE_H, 'forja-theme-bg', 'FAST');
    } catch {
      // fallback seguro: mantém o fundo sólido caso o ambiente não suporte addImage
    }
  }
}

export const PT_TO_MM = 0.3528;

/**
 * Ajusta um texto em linha única para caber dentro de `maxW` (mm):
 * primeiro reduz a fonte até `minFontSize`; se ainda exceder, trunca com `...`.
 * Mantém a fonte/tamanho aplicados no `doc` ao retornar.
 */
export function fitSingleLine(
  doc: jsPDF,
  input: string | number | undefined | null,
  maxW: number,
  fontSize: number,
  minFontSize = 4.4,
  style: 'normal' | 'bold' | 'italic' | 'bolditalic' = 'normal'
): { text: string; fontSize: number } {
  const safe = pdfSafe(input).replace(/\s+/g, ' ').trim();
  if (!safe || maxW <= 0) {
    doc.setFont('helvetica', style);
    doc.setFontSize(fontSize);
    return { text: '', fontSize };
  }
  doc.setFont('helvetica', style);
  let size = fontSize;
  doc.setFontSize(size);
  while (size > minFontSize && doc.getTextWidth(safe) > maxW) {
    size = Math.max(minFontSize, +(size - 0.3).toFixed(2));
    doc.setFontSize(size);
  }
  if (doc.getTextWidth(safe) <= maxW) {
    return { text: safe, fontSize: size };
  }
  const ellipsis = '...';
  let trimmed = safe;
  while (trimmed.length > 1 && doc.getTextWidth(`${trimmed}${ellipsis}`) > maxW) {
    trimmed = trimmed.slice(0, -1).trimEnd();
  }
  return { text: `${trimmed}${ellipsis}`, fontSize: size };
}

/**
 * Quebra texto em múltiplas linhas tentando tamanhos de fonte em ordem decrescente
 * até caber em `maxH` (mm). Sempre define fonte e tamanho ANTES de medir.
 */
export function fitWrappedText(
  doc: jsPDF,
  input: string | number | undefined | null,
  maxW: number,
  maxH: number,
  fontSizes: number[],
  lineHeightFactor = 1.28,
  style: 'normal' | 'bold' | 'italic' = 'normal'
): { fontSize: number; lines: string[]; lineH: number; truncated: boolean } {
  const safe = pdfSafe(input).replace(/\r\n/g, '\n').trim();
  if (!safe) {
    const first = fontSizes[0] ?? 6.2;
    return { fontSize: first, lines: [], lineH: first * PT_TO_MM * lineHeightFactor, truncated: false };
  }
  doc.setFont('helvetica', style);
  for (const fontSize of fontSizes) {
    doc.setFontSize(fontSize);
    const lines = doc.splitTextToSize(safe, maxW) as string[];
    const lineH = fontSize * PT_TO_MM * lineHeightFactor;
    if (lines.length * lineH <= maxH) {
      return { fontSize, lines, lineH, truncated: false };
    }
  }
  const minSize = fontSizes[fontSizes.length - 1] ?? 4.4;
  doc.setFontSize(minSize);
  const lines = doc.splitTextToSize(safe, maxW) as string[];
  const lineH = minSize * PT_TO_MM * lineHeightFactor;
  const maxLines = Math.max(1, Math.floor(maxH / lineH));
  const clipped = lines.slice(0, maxLines);
  if (lines.length > maxLines && clipped.length > 0) {
    const last = clipped[clipped.length - 1].replace(/\s+\S*$/, '');
    clipped[clipped.length - 1] = `${last || clipped[clipped.length - 1].slice(0, -3)}...`;
  }
  return { fontSize: minSize, lines: clipped, lineH, truncated: lines.length > maxLines };
}

function drawBotanicalLeaf(
  doc: jsPDF,
  cx: number,
  cy: number,
  dx: number,
  dy: number,
  fill: [number, number, number]
) {
  doc.setFillColor(...fill);
  doc.setDrawColor(62, 92, 52);
  doc.setLineWidth(0.12);
  doc.ellipse(cx + dx * 0.55, cy + dy * 0.55, Math.abs(dx) * 0.65 + 0.35, Math.abs(dy) * 0.65 + 0.25, 'FD');
}

export function drawSectionHeader(
  doc: jsPDF,
  p: Palette,
  x: number,
  y: number,
  w: number,
  title: string,
  rightText?: string
): number {
  if (p.decorStyle === 'elfico') {
    doc.setFillColor(...p.accent);
    doc.roundedRect(x, y, w, 5.2, 1.0, 1.0, 'F');
    // Galho fino dourado/musgo na base do cabeçalho
    doc.setDrawColor(168, 192, 134);
    doc.setLineWidth(0.28);
    doc.line(x + 1.2, y + 5.2, x + w - 1.2, y + 5.2);
    // Pequenas folhas decorativas nas extremidades (fora do texto)
    drawBotanicalLeaf(doc, x + 0.2, y + 0.4, -0.7, -0.4, [110, 152, 86]);
    drawBotanicalLeaf(doc, x + w - 0.2, y + 0.4, 0.7, -0.4, [110, 152, 86]);
    doc.setFillColor(218, 184, 98);
    doc.circle(x + 0.8, y + 5.1, 0.42, 'F');
    doc.circle(x + w - 0.8, y + 5.1, 0.42, 'F');
  } else {
    doc.setFillColor(...p.accent);
    doc.rect(x, y, w, 5.2, 'F');
  }
  doc.setTextColor(255, 255, 255);
  const innerW = w - 4.4;
  let titleMaxW = innerW;
  if (rightText) {
    const rightFit = fitSingleLine(doc, rightText, innerW * 0.44, 6.5, 5.0, 'normal');
    const rightW = doc.getTextWidth(rightFit.text);
    titleMaxW = Math.max(20, innerW - rightW - 3);
    doc.text(rightFit.text, x + w - 2.2, y + 3.6, { align: 'right' });
  }
  const titleFit = fitSingleLine(doc, title.toUpperCase(), titleMaxW, 7.2, 5.0, 'bold');
  doc.text(titleFit.text, x + 2.2, y + 3.6);
  doc.setTextColor(...p.ink);
  return y + 5.2;
}

export function drawCard(
  doc: jsPDF,
  p: Palette,
  x: number,
  y: number,
  w: number,
  h: number,
  fill?: [number, number, number]
) {
  doc.setFillColor(...(fill ?? p.cardBg));
  doc.setDrawColor(...p.border);
  doc.setLineWidth(p.decorStyle === 'elfico' ? 0.42 : 0.25);
  doc.roundedRect(x, y, w, h, 1.2, 1.2, 'FD');

  if (p.decorStyle === 'elfico' && w >= 18 && h >= 10) {
    // Moldura dupla sutil em tom casca-de-árvore
    doc.setDrawColor(118, 92, 62);
    doc.setLineWidth(0.18);
    doc.roundedRect(x + 0.55, y + 0.55, w - 1.1, h - 1.1, 0.9, 0.9, 'S');

    // Vinhas e folhinhas nos cantos externos (nunca cobrem o miolo do texto)
    const leafDark: [number, number, number] = [88, 128, 68];
    const leafSoft: [number, number, number] = [132, 168, 102];
    const twig: [number, number, number] = [104, 80, 52];

    doc.setDrawColor(...twig);
    doc.setLineWidth(0.28);
    // Canto superior esquerdo
    doc.line(x - 0.3, y + 3.6, x + 0.2, y + 0.2);
    doc.line(x + 0.2, y + 0.2, x + 4.2, y - 0.25);
    drawBotanicalLeaf(doc, x + 0.4, y + 0.2, -0.5, -0.4, leafDark);
    drawBotanicalLeaf(doc, x + 2.6, y - 0.1, 0.4, -0.35, leafSoft);

    // Canto superior direito
    doc.setDrawColor(...twig);
    doc.line(x + w + 0.3, y + 3.6, x + w - 0.2, y + 0.2);
    doc.line(x + w - 0.2, y + 0.2, x + w - 4.2, y - 0.25);
    drawBotanicalLeaf(doc, x + w - 0.4, y + 0.2, 0.5, -0.4, leafDark);
    drawBotanicalLeaf(doc, x + w - 2.6, y - 0.1, -0.4, -0.35, leafSoft);

    // Canto inferior esquerdo
    doc.setDrawColor(...twig);
    doc.line(x - 0.3, y + h - 3.6, x + 0.2, y + h - 0.2);
    doc.line(x + 0.2, y + h - 0.2, x + 4.2, y + h + 0.25);
    drawBotanicalLeaf(doc, x + 0.4, y + h - 0.2, -0.5, 0.4, leafDark);
    drawBotanicalLeaf(doc, x + 2.6, y + h + 0.1, 0.4, 0.35, leafSoft);

    // Canto inferior direito
    doc.setDrawColor(...twig);
    doc.line(x + w + 0.3, y + h - 3.6, x + w - 0.2, y + h - 0.2);
    doc.line(x + w - 0.2, y + h - 0.2, x + w - 4.2, y + h + 0.25);
    drawBotanicalLeaf(doc, x + w - 0.4, y + h - 0.2, 0.5, 0.4, leafDark);
    drawBotanicalLeaf(doc, x + w - 2.6, y + h + 0.1, -0.4, 0.35, leafSoft);

    // Brotos/frutinhas douradas nos cantos
    doc.setFillColor(214, 178, 92);
    doc.circle(x + 0.1, y + 0.1, 0.38, 'F');
    doc.circle(x + w - 0.1, y + 0.1, 0.38, 'F');
    doc.circle(x + 0.1, y + h - 0.1, 0.38, 'F');
    doc.circle(x + w - 0.1, y + h - 0.1, 0.38, 'F');
  }
}

export function drawProfCircle(
  doc: jsPDF,
  p: Palette,
  cx: number,
  cy: number,
  r: number,
  level: 0 | 1 | 2
) {
  doc.setDrawColor(...p.ink);
  doc.setLineWidth(0.28);
  if (level === 0) {
    doc.setFillColor(...p.cardBg);
    doc.circle(cx, cy, r, 'FD');
  } else if (level === 1) {
    doc.setFillColor(...p.accent);
    doc.circle(cx, cy, r, 'FD');
  } else {
    // Especialização: círculo externo preenchido + anel branco interno
    doc.setFillColor(...p.accent);
    doc.circle(cx, cy, r + 0.35, 'FD');
    doc.setDrawColor(255, 255, 255);
    doc.setLineWidth(0.25);
    doc.circle(cx, cy, r - 0.15, 'S');
  }
}

export function drawCheckbox(
  doc: jsPDF,
  p: Palette,
  x: number,
  y: number,
  size: number,
  checked: boolean
) {
  doc.setDrawColor(...p.border);
  doc.setLineWidth(0.28);
  doc.setFillColor(...(checked ? p.accent : p.cardBg));
  doc.rect(x, y, size, size, 'FD');
  if (checked) {
    doc.setDrawColor(255, 255, 255);
    doc.setLineWidth(0.4);
    doc.line(x + size * 0.2, y + size * 0.55, x + size * 0.42, y + size * 0.78);
    doc.line(x + size * 0.42, y + size * 0.78, x + size * 0.82, y + size * 0.25);
  }
}

export function formatSpellComponents(comp: Spell['components'], detailed = false): string {
  const parts: string[] = [];
  if (comp.v) parts.push('V');
  if (comp.s) parts.push('S');
  if (comp.m) parts.push(detailed ? `M (${comp.m})` : 'M');
  return parts.length > 0 ? parts.join(', ') : '—';
}

export function getCharacterMeta(character: Character, computed: ComputedCharacter) {
  const species = COMPENDIUM.species.find((s) => s.id === character.speciesId);
  const lineage = species?.lineages?.find((l) => l.id === character.lineageId);
  const background = COMPENDIUM.backgrounds.find((b) => b.id === character.backgroundId);
  const cls = COMPENDIUM.classes.find((c) => c.id === character.classId);
  const entries = getEffectiveClassEntries(character);
  const classSummary = formatClassSummary(entries);
  const hitDiceText = formatHitDicePool(computed.hitDicePool);
  return { species, lineage, background, cls, entries, classSummary, hitDiceText };
}
