import type { jsPDF } from 'jspdf';
import { Character, ComputedCharacter, Spell } from '../../types/dnd2024';
import { COMPENDIUM } from '../../data';
import {
  formatClassSummary,
  formatHitDicePool,
  getEffectiveClassEntries,
} from '../../rules/multiclass';

export type PdfTemplateId =
  | 'oficial-2024'
  | 'completa-grimorio'
  | 'tatica-pf2e'
  | 'grimorio-bolso';

export type PdfPaperTheme = 'classic' | 'parchment';

export interface PdfExportOptions {
  template: PdfTemplateId;
  paperTheme: PdfPaperTheme;
  includeGrimoire: boolean;
  includeSpellCards?: boolean;
  includeSpellCardBacks?: boolean;
  includeBlankNotesPage: boolean;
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
}

export function getPalette(theme: PdfPaperTheme): Palette {
  if (theme === 'parchment') {
    return {
      bg: [248, 243, 232],
      cardBg: [255, 252, 245],
      softBg: [238, 230, 213],
      ink: [36, 28, 22],
      muted: [104, 88, 72],
      border: [196, 178, 150],
      accent: [127, 29, 29],
      accentSoft: [242, 226, 222],
      accentText: [127, 29, 29],
    };
  }
  return {
    bg: [255, 255, 255],
    cardBg: [255, 255, 255],
    softBg: [244, 244, 246],
    ink: [24, 24, 27],
    muted: [88, 88, 96],
    border: [204, 206, 212],
    accent: [127, 29, 29],
    accentSoft: [248, 238, 238],
    accentText: [127, 29, 29],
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
  doc.setFillColor(...p.accent);
  doc.rect(x, y, w, 5.2, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.2);
  doc.setTextColor(255, 255, 255);
  doc.text(pdfSafe(title.toUpperCase()), x + 2.2, y + 3.6);
  if (rightText) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.text(pdfSafe(rightText), x + w - 2.2, y + 3.6, { align: 'right' });
  }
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
  doc.setLineWidth(0.25);
  doc.roundedRect(x, y, w, h, 1.2, 1.2, 'FD');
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
