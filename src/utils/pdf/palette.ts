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
  | 'ilustrada'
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
    id: 'ilustrada',
    name: 'Ilustrada Integrada (Arte + Grimório)',
    subtitle: 'Dados dentro das molduras pintadas',
    inspiredBy: 'Fichas ilustradas Floresta & Geleira',
    description:
      'Desenha todos os dados do personagem diretamente dentro dos quadros pintados (escudo de CA, 6 placas de atributo, perícias com marcador temático, armas, equipamento e recursos). Exclusivo em Floresta Élfica e Geleira; demais temas usam a edição Oficial emoldurada.',
    pagesHint: '1+ páginas',
  },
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

export type PdfPageBgMode = 'sheet' | 'grimoire' | 'plain';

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
  /** Fundo A4 pintado (JPEG data URL) renderizado atrás de páginas de ficha. */
  bgImageDataUrl?: string;
  /** Versão A4 mais leve e ampla renderizada atrás do Grimório, notas e referência. */
  grimoireBgImageDataUrl?: string;
  /** Escudo ilustrado transparente (PNG data URL) exibido no slot de CA nas fichas temáticas. */
  acShieldDataUrl?: string;
  /** Estilo ornamental vetorial nas bordas dos cards e cabeçalhos (todos os 13 temas não-limpos). */
  decorStyle?: ThemePalette;
}

const PAINTED_PAGE_STATE = new WeakMap<jsPDF, Map<number, { mode: PdfPageBgMode; startIdx: number }>>();

function getPaintedPageMap(doc: jsPDF): Map<number, { mode: PdfPageBgMode; startIdx: number }> {
  let map = PAINTED_PAGE_STATE.get(doc);
  if (!map) {
    map = new Map();
    PAINTED_PAGE_STATE.set(doc, map);
  }
  return map;
}

export function getPagePaintMode(doc: jsPDF, pageNumber: number): PdfPageBgMode {
  return getPaintedPageMap(doc).get(pageNumber)?.mode ?? 'plain';
}

export function getPalette(
  theme: PdfPaperTheme,
  accentTheme?: ThemePalette,
  bgImageDataUrl?: string,
  grimoireBgImageDataUrl?: string,
  acShieldDataUrl?: string
): Palette {
  const accentMeta =
    accentTheme && isValidThemePalette(accentTheme) ? THEME_PALETTE_MAP[accentTheme] : undefined;
  const skin = accentTheme ? getThemeSkin(accentTheme) : undefined;
  const decorStyle =
    accentTheme && accentTheme !== 'limpo' && isValidThemePalette(accentTheme)
      ? accentTheme
      : undefined;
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
      grimoireBgImageDataUrl,
      acShieldDataUrl,
      decorStyle,
    };
  }
  return {
    bg: [255, 255, 255],
    cardBg: skin && (bgImageDataUrl || grimoireBgImageDataUrl) ? skin.pdfCardBgRgb : [255, 255, 255],
    softBg: [244, 244, 246],
    ink: [24, 24, 27],
    muted: [88, 88, 96],
    border: skin && (bgImageDataUrl || grimoireBgImageDataUrl) ? skin.pdfCardBorderRgb : [204, 206, 212],
    accent,
    accentSoft: accentSoftClassic,
    accentText: accent,
    bgImageDataUrl,
    grimoireBgImageDataUrl,
    acShieldDataUrl,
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

/**
 * Limite inferior útil em coordenadas locais (antes da escala uniforme de 0.94):
 * - Páginas de ficha pintadas (`sheet`): y=270 => 257.8mm reais (deixa os bichos/flores de canto 100% livres).
 * - Páginas de grimório/notas pintadas (`grimoire`): y=277 => 267.9mm reais.
 * - Páginas `plain` / `limpo`: 284mm.
 */
export function getSafeBottom(p: Palette, mode: PdfPageBgMode = 'sheet'): number {
  if (mode === 'sheet' && p.bgImageDataUrl) return PAGE_H - 27;
  if (mode === 'grimoire' && (p.grimoireBgImageDataUrl || p.bgImageDataUrl)) return PAGE_H - 20;
  return SAFE_BOTTOM;
}

/**
 * Recuo lateral (mm, coordenadas locais) do banner superior para encaixá-lo exatamente
 * entre as ilustrações de canto (fada/grilo, corvo/lua, fênix/salamandra, etc.) sem sobrepô-las.
 */
export function getBannerSideInset(p: Palette, mode: PdfPageBgMode = 'sheet'): number {
  if (mode === 'plain' || !p.decorStyle) return 0;
  if (mode === 'grimoire') {
    return p.grimoireBgImageDataUrl || p.bgImageDataUrl ? 14 : 0;
  }
  if (!p.bgImageDataUrl) return 0;
  if (p.decorStyle === 'horror') return 28;
  if (p.decorStyle === 'elfico' || p.decorStyle === 'pergaminho') return 24;
  return 18;
}

export function paintPageBackground(doc: jsPDF, p: Palette, mode: PdfPageBgMode = 'sheet') {
  doc.setFillColor(...p.bg);
  doc.rect(0, 0, PAGE_W, PAGE_H, 'F');

  const chosenImg =
    mode === 'plain'
      ? undefined
      : mode === 'grimoire'
        ? p.grimoireBgImageDataUrl ?? p.bgImageDataUrl
        : p.bgImageDataUrl;
  const alias = mode === 'grimoire' && p.grimoireBgImageDataUrl ? 'forja-theme-grimoire-bg' : 'forja-theme-bg';

  let painted = false;
  if (chosenImg) {
    try {
      doc.addImage(chosenImg, 'JPEG', 0, 0, PAGE_W, PAGE_H, alias, 'FAST');
      painted = true;
    } catch {
      // fallback seguro: mantém o fundo sólido caso o ambiente não suporte addImage
    }
  }

  const pageNum = doc.getCurrentPageInfo().pageNumber;
  const pages = (doc.internal as unknown as { pages?: Record<number, string[]> }).pages;
  if (painted && pages && Array.isArray(pages[pageNum])) {
    getPaintedPageMap(doc).set(pageNum, { mode, startIdx: pages[pageNum].length });
  } else {
    getPaintedPageMap(doc).set(pageNum, { mode: 'plain', startIdx: -1 });
  }
}

/**
 * Envolve o conteúdo vetorial desenhado após `paintPageBackground` em uma transformação PDF
 * uniforme (`scale = 0.94`, zero distorção em fontes/círculos) posicionada para aproveitar
 * quase toda a largura útil da folha (x: 15.7–194.3mm) preservando as ilustrações de canto.
 * Páginas de cartas de recorte (`plain`) ficam intactas em escala 1:1 física.
 */
export function applyPaintedPageFraming(doc: jsPDF): void {
  const internal = doc.internal as unknown as {
    pages?: Record<number, string[]>;
    pageSize: { getWidth: () => number; getHeight: () => number };
    scaleFactor: number;
  };
  const pages = internal.pages;
  if (!pages) return;
  const sf = internal.scaleFactor || 72 / 25.4;
  const pwPt = internal.pageSize.getWidth() * sf;
  const phMm = internal.pageSize.getHeight();
  const phPt = phMm * sf;

  for (const [pageNum, entry] of getPaintedPageMap(doc).entries()) {
    if (entry.mode === 'plain' || entry.startIdx < 0) continue;
    const stream = pages[pageNum];
    if (!Array.isArray(stream) || stream.length <= entry.startIdx) continue;
    const scale = 0.94;
    // Alinha o topo logo acima das ilustrações de canto: sheet (4mm do topo) · grimoire (7.5mm do topo)
    const topShiftMm = entry.mode === 'grimoire' ? 7.5 : 4.0;
    const tx = ((pwPt * (1 - scale)) / 2).toFixed(4);
    const ty = (phPt * (1 - scale) - topShiftMm * sf).toFixed(4);
    stream.splice(entry.startIdx, 0, `q ${scale.toFixed(4)} 0 0 ${scale.toFixed(4)} ${tx} ${ty} cm`);
    stream.push('Q');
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

function drawCornerDiamond(
  doc: jsPDF,
  cx: number,
  cy: number,
  r: number,
  fill: [number, number, number]
) {
  doc.setFillColor(...fill);
  doc.setDrawColor(...fill);
  doc.setLineWidth(0.1);
  doc.lines(
    [
      [r, r],
      [-r, r],
      [-r, -r],
      [r, -r],
    ],
    cx,
    cy - r,
    [1, 1],
    'F',
    true
  );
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
  const ds = p.decorStyle;
  if (ds === 'elfico') {
    doc.setFillColor(...p.accent);
    doc.roundedRect(x, y, w, 5.2, 1.0, 1.0, 'F');
    doc.setDrawColor(168, 192, 134);
    doc.setLineWidth(0.28);
    doc.line(x + 1.2, y + 5.2, x + w - 1.2, y + 5.2);
    drawBotanicalLeaf(doc, x + 0.2, y + 0.4, -0.7, -0.4, [110, 152, 86]);
    drawBotanicalLeaf(doc, x + w - 0.2, y + 0.4, 0.7, -0.4, [110, 152, 86]);
    doc.setFillColor(218, 184, 98);
    doc.circle(x + 0.8, y + 5.1, 0.42, 'F');
    doc.circle(x + w - 0.8, y + 5.1, 0.42, 'F');
  } else if (ds === 'gelo') {
    doc.setFillColor(...p.accent);
    doc.roundedRect(x, y, w, 5.2, 0.5, 0.5, 'F');
    doc.setDrawColor(186, 224, 248);
    doc.setLineWidth(0.26);
    doc.line(x + 1.0, y + 0.45, x + w - 1.0, y + 0.45);
    doc.line(x + 1.0, y + 4.95, x + w - 1.0, y + 4.95);
    drawCornerDiamond(doc, x + 0.7, y + 2.6, 0.55, [224, 244, 255]);
    drawCornerDiamond(doc, x + w - 0.7, y + 2.6, 0.55, [224, 244, 255]);
  } else if (ds === 'fogo' || ds === 'dragao') {
    doc.setFillColor(...p.accent);
    doc.roundedRect(x, y, w, 5.2, 0.7, 0.7, 'F');
    const trim: [number, number, number] = ds === 'dragao' ? [218, 174, 86] : [248, 178, 92];
    doc.setDrawColor(...trim);
    doc.setLineWidth(0.3);
    doc.line(x + 0.9, y + 5.15, x + w - 0.9, y + 5.15);
    drawCornerDiamond(doc, x + 0.8, y + 2.6, 0.5, trim);
    drawCornerDiamond(doc, x + w - 0.8, y + 2.6, 0.5, trim);
  } else if (ds === 'forja') {
    doc.setFillColor(...p.accent);
    doc.rect(x, y, w, 5.2, 'F');
    doc.setDrawColor(196, 152, 114);
    doc.setLineWidth(0.28);
    doc.rect(x + 0.3, y + 0.3, w - 0.6, 4.6, 'S');
    // Rebites nos cantos da barra
    doc.setFillColor(220, 184, 146);
    doc.circle(x + 1.0, y + 1.0, 0.28, 'F');
    doc.circle(x + 1.0, y + 4.2, 0.28, 'F');
    doc.circle(x + w - 1.0, y + 1.0, 0.28, 'F');
    doc.circle(x + w - 1.0, y + 4.2, 0.28, 'F');
  } else if (ds === 'celestial' || ds === 'pergaminho') {
    doc.setFillColor(...p.accent);
    doc.roundedRect(x, y, w, 5.2, 0.9, 0.9, 'F');
    const gold: [number, number, number] = ds === 'celestial' ? [238, 212, 142] : [214, 182, 112];
    doc.setDrawColor(...gold);
    doc.setLineWidth(0.24);
    doc.line(x + 1.2, y + 0.45, x + w - 1.2, y + 0.45);
    doc.line(x + 1.2, y + 4.95, x + w - 1.2, y + 4.95);
    doc.setFillColor(...gold);
    doc.circle(x + 0.9, y + 2.6, 0.36, 'F');
    doc.circle(x + w - 0.9, y + 2.6, 0.36, 'F');
  } else if (ds === 'arcano' || ds === 'multidimensional' || ds === 'aberracao') {
    doc.setFillColor(...p.accent);
    doc.roundedRect(x, y, w, 5.2, 0.7, 0.7, 'F');
    const glint: [number, number, number] =
      ds === 'aberracao' ? [162, 232, 224] : ds === 'multidimensional' ? [196, 224, 255] : [224, 206, 146];
    doc.setDrawColor(...glint);
    doc.setLineWidth(0.24);
    doc.line(x + 1.4, y + 5.1, x + w - 1.4, y + 5.1);
    drawCornerDiamond(doc, x + 0.95, y + 2.6, 0.48, glint);
    drawCornerDiamond(doc, x + w - 0.95, y + 2.6, 0.48, glint);
  } else if (ds === 'fadas') {
    doc.setFillColor(...p.accent);
    doc.roundedRect(x, y, w, 5.2, 1.4, 1.4, 'F');
    doc.setDrawColor(246, 208, 224);
    doc.setLineWidth(0.24);
    doc.line(x + 1.6, y + 5.1, x + w - 1.6, y + 5.1);
    doc.setFillColor(255, 236, 244);
    doc.circle(x + 1.0, y + 2.6, 0.38, 'F');
    doc.circle(x + w - 1.0, y + 2.6, 0.38, 'F');
  } else if (ds === 'horror' || ds === 'sombra') {
    doc.setFillColor(...p.accent);
    doc.roundedRect(x, y, w, 5.2, 0.5, 0.5, 'F');
    const rim: [number, number, number] = ds === 'horror' ? [220, 142, 162] : [188, 202, 220];
    doc.setDrawColor(...rim);
    doc.setLineWidth(0.24);
    doc.line(x + 1.0, y + 5.1, x + w - 1.0, y + 5.1);
    doc.setFillColor(...rim);
    drawCornerDiamond(doc, x + 0.85, y + 2.6, 0.42, rim);
    drawCornerDiamond(doc, x + w - 0.85, y + 2.6, 0.42, rim);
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
  doc.setLineWidth(p.decorStyle ? 0.4 : 0.25);
  doc.roundedRect(x, y, w, h, 1.2, 1.2, 'FD');

  if (!p.decorStyle || w < 18 || h < 10) return;

  if (p.decorStyle === 'elfico') {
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
    return;
  }

  // Moldura dupla sutil + assinatura ornamental própria para os outros 12 temas
  const ds = p.decorStyle;
  doc.setDrawColor(...p.accent);
  doc.setLineWidth(0.14);
  doc.roundedRect(x + 0.55, y + 0.55, w - 1.1, h - 1.1, ds === 'fadas' ? 1.3 : 0.85, ds === 'fadas' ? 1.3 : 0.85, 'S');

  const corners: [number, number, number, number][] = [
    [x, y, 1, 1],
    [x + w, y, -1, 1],
    [x, y + h, 1, -1],
    [x + w, y + h, -1, -1],
  ];

  doc.setDrawColor(...p.accent);
  doc.setLineWidth(0.26);

  if (ds === 'gelo') {
    for (const [cx, cy, dx, dy] of corners) {
      doc.setDrawColor(...p.accent);
      doc.line(cx, cy + dy * 3.1, cx + dx * 0.45, cy + dy * 0.45);
      doc.line(cx + dx * 0.45, cy + dy * 0.45, cx + dx * 3.1, cy);
      drawCornerDiamond(doc, cx + dx * 0.25, cy + dy * 0.25, 0.52, [132, 188, 224]);
    }
  } else if (ds === 'fogo' || ds === 'dragao') {
    const rim: [number, number, number] = ds === 'dragao' ? [184, 134, 46] : [218, 122, 46];
    for (const [cx, cy, dx, dy] of corners) {
      doc.setDrawColor(...p.accent);
      doc.line(cx, cy + dy * 3.2, cx, cy);
      doc.line(cx, cy, cx + dx * 3.2, cy);
      doc.setDrawColor(...rim);
      doc.line(cx + dx * 0.4, cy + dy * 1.9, cx + dx * 1.9, cy + dy * 0.4);
      drawCornerDiamond(doc, cx + dx * 0.2, cy + dy * 0.2, 0.48, rim);
    }
  } else if (ds === 'forja') {
    for (const [cx, cy, dx, dy] of corners) {
      doc.setDrawColor(112, 86, 68);
      doc.setLineWidth(0.32);
      doc.line(cx, cy + dy * 3.0, cx, cy);
      doc.line(cx, cy, cx + dx * 3.0, cy);
      doc.setFillColor(168, 128, 92);
      doc.circle(cx + dx * 1.15, cy + dy * 1.15, 0.34, 'F');
    }
  } else if (ds === 'celestial' || ds === 'pergaminho') {
    const gold: [number, number, number] = ds === 'celestial' ? [196, 162, 74] : [162, 124, 58];
    for (const [cx, cy, dx, dy] of corners) {
      doc.setDrawColor(...gold);
      doc.line(cx, cy + dy * 3.2, cx, cy);
      doc.line(cx, cy, cx + dx * 3.2, cy);
      doc.line(cx + dx * 0.7, cy + dy * 2.1, cx + dx * 2.1, cy + dy * 0.7);
      doc.setFillColor(...gold);
      doc.circle(cx + dx * 0.2, cy + dy * 0.2, 0.38, 'F');
    }
  } else if (ds === 'fadas') {
    for (const [cx, cy, dx, dy] of corners) {
      doc.setDrawColor(178, 108, 142);
      doc.line(cx, cy + dy * 2.8, cx + dx * 0.5, cy + dy * 0.5);
      doc.line(cx + dx * 0.5, cy + dy * 0.5, cx + dx * 2.8, cy);
      doc.setFillColor(216, 134, 168);
      doc.circle(cx + dx * 0.15, cy + dy * 0.15, 0.42, 'F');
      doc.setFillColor(148, 186, 122);
      doc.circle(cx + dx * 1.5, cy + dy * 0.1, 0.28, 'F');
      doc.circle(cx + dx * 0.1, cy + dy * 1.5, 0.28, 'F');
    }
  } else if (ds === 'horror') {
    for (const [cx, cy, dx, dy] of corners) {
      doc.setDrawColor(74, 52, 58);
      doc.setLineWidth(0.28);
      doc.line(cx, cy + dy * 3.2, cx, cy);
      doc.line(cx, cy, cx + dx * 3.2, cy);
      doc.line(cx + dx * 0.1, cy + dy * 2.2, cx + dx * 1.2, cy + dy * 1.6);
      doc.line(cx + dx * 2.2, cy + dy * 0.1, cx + dx * 1.6, cy + dy * 1.2);
      doc.setFillColor(138, 28, 56);
      doc.circle(cx + dx * 0.25, cy + dy * 0.25, 0.45, 'F');
    }
  } else if (ds === 'aberracao') {
    for (const [cx, cy, dx, dy] of corners) {
      doc.setDrawColor(56, 126, 118);
      doc.line(cx, cy + dy * 3.0, cx + dx * 0.4, cy + dy * 1.1);
      doc.line(cx + dx * 0.4, cy + dy * 1.1, cx + dx * 1.1, cy + dy * 0.4);
      doc.line(cx + dx * 1.1, cy + dy * 0.4, cx + dx * 3.0, cy);
      doc.setFillColor(146, 108, 182);
      doc.circle(cx + dx * 0.2, cy + dy * 0.2, 0.36, 'F');
    }
  } else {
    // arcano, multidimensional, sombra
    const arm = 2.6;
    for (const [cx, cy, dx, dy] of corners) {
      doc.line(cx, cy + dy * arm, cx, cy);
      doc.line(cx, cy, cx + dx * arm, cy);
      if (ds === 'sombra') {
        doc.setFillColor(...p.accent);
        doc.circle(cx + dx * 0.15, cy + dy * 0.15, 0.34, 'F');
      } else {
        drawCornerDiamond(doc, cx + dx * 0.15, cy + dy * 0.15, 0.44, p.accent);
      }
    }
  }
}

/** Desenha um escudo heráldico vetorial temático (usado como fallback quando a imagem PNG não estiver disponível). */
export function drawThemeShieldVector(
  doc: jsPDF,
  p: Palette,
  cx: number,
  topY: number,
  w: number,
  h: number
) {
  const hw = w / 2;
  const pts: [number, number][] = [
    [hw, h * 0.13],
    [-hw * 0.08, h * 0.56],
    [-hw * 0.92, h * 0.31],
    [-hw * 0.92, -h * 0.31],
    [-hw * 0.08, -h * 0.56],
    [hw, -h * 0.13],
  ];
  doc.setFillColor(...p.accent);
  doc.setDrawColor(...p.ink);
  doc.setLineWidth(0.35);
  doc.lines(pts, cx, topY, [1, 1], 'FD', true);

  // Face interna em pergaminho
  const iw = w * 0.78;
  const ih = h * 0.8;
  const ihw = iw / 2;
  const iTop = topY + h * 0.1;
  doc.setFillColor(...p.cardBg);
  doc.setDrawColor(...p.border);
  doc.setLineWidth(0.24);
  doc.lines(
    [
      [ihw, ih * 0.13],
      [-ihw * 0.08, ih * 0.56],
      [-ihw * 0.92, ih * 0.31],
      [-ihw * 0.92, -ih * 0.31],
      [-ihw * 0.08, -ih * 0.56],
      [ihw, -ih * 0.13],
    ],
    cx,
    iTop,
    [1, 1],
    'FD',
    true
  );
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
