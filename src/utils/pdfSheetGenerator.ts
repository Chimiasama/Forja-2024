import type { jsPDF } from 'jspdf';
import { AbilityKey, Character, ComputedCharacter, SkillKey, Spell } from '../types/dnd2024';
import { COMPENDIUM } from '../data';
import { ABILITY_LABELS, ABILITY_ORDER, formatModifier } from '../rules/calculator';
import {
  formatClassSummary,
  formatHitDicePool,
  getEffectiveClassEntries,
} from '../rules/multiclass';
import { computeCharacterResources } from '../rules/resources';
import { getCachedSpells, loadSpells } from '../data/spellsLoader';
import { saveFileOffline } from './storage';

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

interface Palette {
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

function getPalette(theme: PdfPaperTheme): Palette {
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

const PAGE_W = 210;
const PAGE_H = 297;
const MARGIN = 10;
const CONTENT_W = PAGE_W - MARGIN * 2;
const FOOTER_Y = PAGE_H - 6.5;
const SAFE_BOTTOM = PAGE_H - 13;

function paintPageBackground(doc: jsPDF, p: Palette) {
  doc.setFillColor(...p.bg);
  doc.rect(0, 0, PAGE_W, PAGE_H, 'F');
}

function drawSectionHeader(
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

function drawCard(doc: jsPDF, p: Palette, x: number, y: number, w: number, h: number, fill?: [number, number, number]) {
  doc.setFillColor(...(fill ?? p.cardBg));
  doc.setDrawColor(...p.border);
  doc.setLineWidth(0.25);
  doc.roundedRect(x, y, w, h, 1.2, 1.2, 'FD');
}

function drawProfCircle(doc: jsPDF, p: Palette, cx: number, cy: number, r: number, level: 0 | 1 | 2) {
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

function drawCheckbox(doc: jsPDF, p: Palette, x: number, y: number, size: number, checked: boolean) {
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

function formatSpellComponents(comp: Spell['components'], detailed = false): string {
  const parts: string[] = [];
  if (comp.v) parts.push('V');
  if (comp.s) parts.push('S');
  if (comp.m) parts.push(detailed ? `M (${comp.m})` : 'M');
  return parts.length > 0 ? parts.join(', ') : '—';
}

function getCharacterMeta(character: Character, computed: ComputedCharacter) {
  const species = COMPENDIUM.species.find((s) => s.id === character.speciesId);
  const lineage = species?.lineages?.find((l) => l.id === character.lineageId);
  const background = COMPENDIUM.backgrounds.find((b) => b.id === character.backgroundId);
  const cls = COMPENDIUM.classes.find((c) => c.id === character.classId);
  const entries = getEffectiveClassEntries(character);
  const classSummary = formatClassSummary(entries);
  const hitDiceText = formatHitDicePool(computed.hitDicePool);
  return { species, lineage, background, cls, entries, classSummary, hitDiceText };
}

function drawTopBanner(
  doc: jsPDF,
  p: Palette,
  character: Character,
  computed: ComputedCharacter,
  badge?: string
): number {
  const meta = getCharacterMeta(character, computed);
  const h = 23;
  drawCard(doc, p, MARGIN, MARGIN, CONTENT_W, h, p.softBg);

  // Faixa lateral de destaque
  doc.setFillColor(...p.accent);
  doc.rect(MARGIN, MARGIN, 2.2, h, 'F');

  // Nome
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(...p.ink);
  doc.text(pdfSafe(character.name || 'Sem Nome'), MARGIN + 5, MARGIN + 8.5);

  // Subtítulo (Classe / Nível)
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...p.muted);
  doc.text(
    pdfSafe(`${meta.classSummary} · Nível ${character.level} · ${character.xp.toLocaleString('pt-BR')} XP`),
    MARGIN + 5,
    MARGIN + 13.5
  );

  // Linha de metadados
  doc.setFontSize(7.2);
  const infoParts = [
    `Espécie: ${meta.species?.name ?? '—'}${meta.lineage ? ` (${meta.lineage.name})` : ''}`,
    `Antecedente: ${meta.background?.name ?? '—'}`,
    `Alinhamento: ${character.alignment || '—'}`,
    `Jogador: ${character.playerName || '—'}`,
  ];
  doc.text(pdfSafe(infoParts.join('   |   ')), MARGIN + 5, MARGIN + 19.2);

  // Tag do canto direito
  if (badge) {
    doc.setFillColor(...p.accent);
    doc.roundedRect(PAGE_W - MARGIN - 34, MARGIN + 3.5, 31, 6.2, 1, 1, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.2);
    doc.setTextColor(255, 255, 255);
    doc.text(pdfSafe(badge.toUpperCase()), PAGE_W - MARGIN - 18.5, MARGIN + 7.7, {
      align: 'center',
    });
  }

  doc.setTextColor(...p.ink);
  return MARGIN + h + 3;
}

function drawCombatStrip(
  doc: jsPDF,
  p: Palette,
  character: Character,
  computed: ComputedCharacter,
  y: number
): number {
  const meta = getCharacterMeta(character, computed);
  const h = 16.5;
  const boxes = [
    { label: 'CA', value: String(computed.armorClass), sub: 'Classe Arm.' },
    { label: 'INICIATIVA', value: formatModifier(computed.initiative), sub: 'Bônus' },
    { label: 'DESLOC.', value: `${Math.round(computed.effectiveSpeedFeet * 0.3 * 10) / 10} m`, sub: character.chosenSize },
    { label: 'PV MÁX', value: String(computed.maxHp), sub: `Atual: ${character.currentHp}${character.tempHp > 0 ? ` (+${character.tempHp})` : ''}` },
    { label: 'DADOS VIDA', value: meta.hitDiceText, sub: `Gastos: ${character.spentHitDice}` },
    { label: 'PROF.', value: formatModifier(computed.proficiencyBonus), sub: `Passiva ${computed.passivePerception}` },
    { label: 'INSPIRAÇÃO', value: character.heroicInspiration ? 'SIM' : '—', sub: 'Heroica' },
  ];
  const gap = 1.8;
  const bw = (CONTENT_W - gap * (boxes.length - 1)) / boxes.length;

  boxes.forEach((b, i) => {
    const bx = MARGIN + i * (bw + gap);
    drawCard(doc, p, bx, y, bw, h, i === 0 || i === 3 ? p.accentSoft : p.cardBg);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.5);
    doc.setTextColor(...p.muted);
    doc.text(pdfSafe(b.label), bx + bw / 2, y + 3.6, { align: 'center' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(b.value.length > 6 ? 8.5 : 11);
    doc.setTextColor(...(i === 0 || i === 3 ? p.accentText : p.ink));
    doc.text(pdfSafe(b.value), bx + bw / 2, y + 10.2, { align: 'center' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(5.5);
    doc.setTextColor(...p.muted);
    doc.text(pdfSafe(b.sub), bx + bw / 2, y + 14.2, { align: 'center' });
  });

  doc.setTextColor(...p.ink);
  return y + h + 3;
}

/** Coluna esquerda estilo D&D 2024: cada atributo com sua salvaguarda e perícias agrupadas logo abaixo! */
function drawAbilityWithGroupedSkillsColumn(
  doc: jsPDF,
  p: Palette,
  computed: ComputedCharacter,
  x: number,
  y: number,
  w: number,
  maxH: number
): number {
  const skillsByAbility: Record<AbilityKey, { key: SkillKey; label: string }[]> = {
    str: [],
    dex: [],
    con: [],
    int: [],
    wis: [],
    cha: [],
  };
  for (const sk of COMPENDIUM.skills) {
    skillsByAbility[sk.ability].push({ key: sk.key, label: sk.label });
  }

  let cursorY = y;
  const gap = 2.1;
  // Alturas proporcionais à quantidade de perícias em cada atributo
  const cardHeights: Record<AbilityKey, number> = {
    str: 19,
    dex: 27,
    con: 15,
    int: 34,
    wis: 34,
    cha: 30,
  };
  const totalBase =
    ABILITY_ORDER.reduce((s, k) => s + cardHeights[k], 0) + gap * 5;
  const scale = totalBase > maxH ? maxH / totalBase : 1;

  for (const ab of ABILITY_ORDER) {
    const ch = cardHeights[ab] * scale;
    drawCard(doc, p, x, cursorY, w, ch);

    // Cabeçalho do Atributo
    doc.setFillColor(...p.softBg);
    doc.rect(x + 0.25, cursorY + 0.25, w - 0.5, 8.2 * scale, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.5);
    doc.setTextColor(...p.accentText);
    doc.text(pdfSafe(ABILITY_LABELS[ab].full.toUpperCase()), x + 2, cursorY + 3.8 * scale);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(...p.ink);
    doc.text(pdfSafe(formatModifier(computed.abilityModifiers[ab])), x + w - 2.2, cursorY + 5.7 * scale, {
      align: 'right',
    });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.5);
    doc.setTextColor(...p.muted);
    doc.text(pdfSafe(`Valor ${computed.abilities[ab]}`), x + 2, cursorY + 7.2 * scale);

    // Salvaguarda
    let rowY = cursorY + 11.4 * scale;
    const save = computed.savingThrows[ab];
    drawProfCircle(doc, p, x + 3.2, rowY - 0.9, 1.1, save.proficient ? 1 : 0);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.4);
    doc.setTextColor(...p.ink);
    doc.text(pdfSafe(formatModifier(save.modifier)), x + 6, rowY);
    doc.setFont('helvetica', 'bold');
    doc.text('Salvaguarda', x + 12, rowY);

    // Perícias agrupadas
    const lineStep = 3.9 * scale;
    for (const skDef of skillsByAbility[ab]) {
      rowY += lineStep;
      const sk = computed.skills[skDef.key];
      const level: 0 | 1 | 2 = sk.expertise ? 2 : sk.proficient ? 1 : 0;
      drawProfCircle(doc, p, x + 3.2, rowY - 0.9, 1.05, level);
      doc.setFont('helvetica', level > 0 ? 'bold' : 'normal');
      doc.setFontSize(6.3);
      doc.setTextColor(...p.ink);
      doc.text(pdfSafe(formatModifier(sk.modifier)), x + 6, rowY);
      doc.text(pdfSafe(skDef.label), x + 12, rowY);
    }

    cursorY += ch + gap * scale;
  }

  // Sentidos passivos no final se couber
  if (cursorY + 9 <= y + maxH + 14) {
    drawCard(doc, p, x, cursorY, w, 9, p.softBg);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.6);
    doc.setTextColor(...p.muted);
    doc.text('PERCEP. PASSIVA  |  INVEST. PASSIVA  |  INTU. PASSIVA', x + w / 2, cursorY + 3.2, {
      align: 'center',
    });
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...p.ink);
    doc.text(
      pdfSafe(`${computed.passivePerception}       |       ${computed.passiveInvestigation}       |       ${computed.passiveInsight}`),
      x + w / 2,
      cursorY + 7.4,
      { align: 'center' }
    );
    cursorY += 11;
  }

  return cursorY;
}

function drawDeathSavesBox(doc: jsPDF, p: Palette, character: Character, x: number, y: number, w: number): number {
  const h = 11.5;
  drawCard(doc, p, x, y, w, h);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(5.8);
  doc.setTextColor(...p.muted);
  doc.text('SALVAGUARDAS CONTRA MORTE', x + 2.5, y + 3.5);

  const drawRow = (label: string, ry: number, count: number) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.2);
    doc.setTextColor(...p.ink);
    doc.text(label, x + 2.5, ry);
    for (let i = 0; i < 3; i += 1) {
      drawProfCircle(doc, p, x + 18 + i * 5, ry - 0.8, 1.3, i < count ? 1 : 0);
    }
  };
  drawRow('Sucessos', y + 6.9, character.deathSaves.successes);
  drawRow('Falhas', y + 10.1, character.deathSaves.failures);

  // Exaustão / Condições resumidas no lado direito
  const midX = x + w * 0.56;
  doc.setDrawColor(...p.border);
  doc.line(midX - 2, y + 1.5, midX - 2, y + h - 1.5);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(5.8);
  doc.setTextColor(...p.muted);
  doc.text(`EXAUSTÃO: ${character.exhaustionLevel}/6`, midX, y + 3.8);
  const condNames = character.conditions
    .filter((c) => c !== 'exaustao')
    .map((id) => COMPENDIUM.conditions.find((c) => c.id === id)?.name ?? id);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6);
  doc.setTextColor(...p.ink);
  const condLines = doc.splitTextToSize(
    pdfSafe(condNames.length > 0 ? `Cond.: ${condNames.join(', ')}` : 'Condições: nenhuma'),
    w - (midX - x) - 2
  );
  doc.text(condLines.slice(0, 2), midX, y + 7.2);

  return y + h + 2.5;
}

function drawWeaponsTable(
  doc: jsPDF,
  p: Palette,
  computed: ComputedCharacter,
  x: number,
  y: number,
  w: number,
  maxRows = 6
): number {
  let cy = drawSectionHeader(doc, p, x, y, w, 'Ataques, Armas & Maestrias');
  const colW = [w * 0.34, w * 0.14, w * 0.25, w * 0.27];
  doc.setFillColor(...p.softBg);
  doc.rect(x, cy, w, 4.8, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(5.9);
  doc.setTextColor(...p.muted);
  doc.text('ARMA', x + 2, cy + 3.4);
  doc.text('ATQ.', x + colW[0] + 2, cy + 3.4);
  doc.text('DANO / TIPO', x + colW[0] + colW[1] + 2, cy + 3.4);
  doc.text('MAESTRIA', x + colW[0] + colW[1] + colW[2] + 2, cy + 3.4);
  cy += 4.8;

  const attacks = computed.weaponAttacks.slice(0, maxRows);
  const rowCount = Math.max(attacks.length, 3);
  for (let i = 0; i < rowCount; i += 1) {
    const atk = attacks[i];
    const rh = 6.2;
    doc.setDrawColor(...p.border);
    doc.setLineWidth(0.2);
    doc.setFillColor(...(i % 2 === 0 ? p.cardBg : p.softBg));
    doc.rect(x, cy, w, rh, 'FD');

    if (atk) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6.6);
      doc.setTextColor(...p.ink);
      doc.text(pdfSafe(atk.weapon.name), x + 2, cy + 4.1);
      doc.setFont('helvetica', 'bold');
      doc.text(pdfSafe(formatModifier(atk.attackBonus)), x + colW[0] + 2, cy + 4.1);
      doc.setFont('helvetica', 'normal');
      const dmgTxt = `${atk.damageDice}${atk.damageBonus >= 0 ? `+${atk.damageBonus}` : atk.damageBonus} ${atk.damageType}`;
      doc.text(pdfSafe(dmgTxt), x + colW[0] + colW[1] + 2, cy + 4.1);
      doc.setFontSize(6.1);
      doc.setTextColor(...(atk.isMastered ? p.accentText : p.muted));
      doc.text(
        pdfSafe(atk.isMastered ? `${atk.weapon.mastery} (Ativa)` : atk.weapon.mastery),
        x + colW[0] + colW[1] + colW[2] + 2,
        cy + 4.1
      );
    }
    cy += rh;
  }
  doc.setTextColor(...p.ink);
  return cy + 2.5;
}

function drawTrainingBox(
  doc: jsPDF,
  p: Palette,
  character: Character,
  computed: ComputedCharacter,
  x: number,
  y: number,
  w: number
): number {
  const meta = getCharacterMeta(character, computed);
  let cy = drawSectionHeader(doc, p, x, y, w, 'Treinamento, Proficiências & Idiomas');
  const h = 23;
  drawCard(doc, p, x, cy, w, h);

  const armorTrain = new Set<string>(meta.cls?.armorTraining ?? []);
  const hasLight = armorTrain.has('Leves');
  const hasMed = armorTrain.has('Médias');
  const hasHeavy = armorTrain.has('Pesadas');
  const hasShield = armorTrain.has('Escudos');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(5.9);
  doc.setTextColor(...p.muted);
  doc.text('ARMADURAS:', x + 2.2, cy + 4.2);
  const armors: [string, boolean][] = [
    ['Leve', hasLight],
    ['Média', hasMed],
    ['Pesada', hasHeavy],
    ['Escudo', hasShield],
  ];
  let ax = x + 19;
  for (const [lbl, chk] of armors) {
    drawCheckbox(doc, p, ax, cy + 1.8, 2.8, chk);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.2);
    doc.setTextColor(...p.ink);
    doc.text(lbl, ax + 3.6, cy + 4.2);
    ax += 16.5;
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6);
  doc.setTextColor(...p.muted);
  doc.text('Armas:', x + 2.2, cy + 9);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...p.ink);
  const wpTxt = (meta.cls?.weaponProficiencies ?? ['—']).join(', ');
  doc.text(doc.splitTextToSize(pdfSafe(wpTxt), w - 15).slice(0, 1), x + 13, cy + 9);

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...p.muted);
  doc.text('Ferramentas:', x + 2.2, cy + 13.8);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...p.ink);
  const toolTxt =
    computed.toolProficiencies.length > 0
      ? computed.toolProficiencies.map((t) => t.name).join(', ')
      : '—';
  doc.text(doc.splitTextToSize(pdfSafe(toolTxt), w - 21).slice(0, 1), x + 19, cy + 13.8);

  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...p.muted);
  doc.text('Idiomas:', x + 2.2, cy + 18.6);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...p.ink);
  const langTxt = character.languages.length > 0 ? character.languages.join(', ') : 'Comum';
  doc.text(doc.splitTextToSize(pdfSafe(langTxt), w - 16).slice(0, 1), x + 14.5, cy + 18.6);

  return cy + h + 2.5;
}

function drawCompactFeaturesBox(
  doc: jsPDF,
  p: Palette,
  character: Character,
  computed: ComputedCharacter,
  x: number,
  y: number,
  w: number,
  h: number
): number {
  let cy = drawSectionHeader(
    doc,
    p,
    x,
    y,
    w,
    'Características de Classe, Espécie & Talentos'
  );
  const boxH = Math.max(20, h - 5.2);
  drawCard(doc, p, x, cy, w, boxH);

  let ry = cy + 4;
  const maxY = cy + boxH - 2.5;

  const writeGroup = (title: string, items: { name: string; sub?: string }[]) => {
    if (items.length === 0 || ry > maxY - 4) return;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.2);
    doc.setTextColor(...p.accentText);
    doc.text(pdfSafe(title.toUpperCase()), x + 2.2, ry);
    ry += 3.5;

    for (const item of items) {
      if (ry > maxY) {
        doc.setFont('helvetica', 'italic');
        doc.setFontSize(5.7);
        doc.setTextColor(...p.muted);
        doc.text('(... consulte o modelo Completa + Grimório para descrições integrais)', x + 2.2, maxY);
        ry = maxY + 5;
        return;
      }
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6.2);
      doc.setTextColor(...p.ink);
      const line = item.sub ? `${item.name} — ${item.sub}` : item.name;
      const wrapped = doc.splitTextToSize(pdfSafe(line), w - 4.4);
      doc.text(wrapped[0], x + 2.2, ry);
      ry += 3.4;
    }
    ry += 1.4;
  };

  const species = COMPENDIUM.species.find((s) => s.id === character.speciesId);
  writeGroup(
    'Talentos',
    computed.activeFeats.map((f) => ({ name: f.name, sub: f.summary }))
  );
  writeGroup(
    `Traços (${species?.name ?? 'Espécie'})`,
    (species?.traits ?? []).map((t) => ({ name: t.name, sub: t.description }))
  );
  writeGroup(
    'Recursos de Classe & Subclasse',
    computed.activeFeatures
      .filter((f) => !species?.traits.some((st) => st.id === f.id))
      .map((f) => ({
        name: f.level ? `${f.name} (Nv. ${f.level})` : f.name,
        sub: f.description,
      }))
  );

  return cy + boxH + 2.5;
}

function drawSpellSlotsPanel(
  doc: jsPDF,
  p: Palette,
  character: Character,
  computed: ComputedCharacter,
  x: number,
  y: number,
  w: number
): number {
  const title = computed.spellcasting.combinedCasterLevel
    ? `Espaços de Magia (Multiclasse NC ${computed.spellcasting.combinedCasterLevel})`
    : 'Espaços de Magia';
  let cy = drawSectionHeader(doc, p, x, y, w, title);

  const circles = Object.entries(computed.spellcasting.slots);
  const pactCircles = Object.entries(computed.spellcasting.pactSlots ?? {});
  const totalItems = circles.length + pactCircles.length;

  if (totalItems === 0) {
    drawCard(doc, p, x, cy, w, 12);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(...p.muted);
    doc.text('Sem espaços de magia ativos neste nível.', x + 3, cy + 7.2);
    return cy + 14.5;
  }

  const cols = 3;
  const gap = 2;
  const cw = (w - gap * (cols - 1)) / cols;
  const ch = 10;
  let row = 0;
  let col = 0;

  const drawSlotCard = (circle: string, total: number, used: number, isPact: boolean) => {
    const bx = x + col * (cw + gap);
    const by = cy + row * (ch + gap);
    drawCard(doc, p, bx, by, cw, ch, isPact ? p.accentSoft : p.cardBg);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.2);
    doc.setTextColor(...(isPact ? p.accentText : p.ink));
    doc.text(
      pdfSafe(isPact ? `${circle}º Pacto` : `${circle}º Círculo`),
      bx + 2.2,
      by + 3.8
    );
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(5.5);
    doc.setTextColor(...p.muted);
    doc.text(`${total} total`, bx + cw - 2.2, by + 3.8, { align: 'right' });

    for (let i = 0; i < total; i += 1) {
      drawCheckbox(doc, p, bx + 2.2 + i * 4.2, by + 5.2, 3.1, i < used);
    }
    col += 1;
    if (col >= cols) {
      col = 0;
      row += 1;
    }
  };

  for (const [cStr, total] of circles) {
    drawSlotCard(cStr, total, character.usedSpellSlots[Number(cStr)] ?? 0, false);
  }
  for (const [cStr, total] of pactCircles) {
    drawSlotCard(cStr, total, character.usedPactSpellSlots?.[Number(cStr)] ?? 0, true);
  }

  const rowsUsed = col === 0 ? row : row + 1;
  return cy + rowsUsed * (ch + gap) + 1.5;
}

function drawSpellcastingHeaderBar(
  doc: jsPDF,
  p: Palette,
  computed: ComputedCharacter,
  x: number,
  y: number,
  w: number
): number {
  const h = 13.5;
  drawCard(doc, p, x, y, w, h, p.accentSoft);
  const cols = [
    { label: 'ATRIBUTO DE CONJURAÇÃO', val: ABILITY_LABELS[computed.spellcasting.ability].full },
    { label: 'CD DE SALVAGUARDA', val: String(computed.spellcasting.saveDc) },
    { label: 'ATAQUE MÁGICO', val: formatModifier(computed.spellcasting.attackBonus) },
    {
      label: 'LIMITE PREPARADAS / TRUQUES',
      val: `${computed.spellcasting.maxPreparedSpells} prep. · ${computed.spellcasting.maxCantrips} trq.`,
    },
  ];
  const cw = w / cols.length;
  cols.forEach((c, idx) => {
    const cx = x + idx * cw;
    if (idx > 0) {
      doc.setDrawColor(...p.border);
      doc.line(cx, y + 2, cx, y + h - 2);
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.3);
    doc.setTextColor(...p.muted);
    doc.text(pdfSafe(c.label), cx + cw / 2, y + 4.3, { align: 'center' });
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(idx === 3 ? 7.6 : 10.5);
    doc.setTextColor(...p.accentText);
    doc.text(pdfSafe(c.val), cx + cw / 2, y + 10.6, { align: 'center' });
  });
  return y + h + 2.5;
}

function drawCoinsAndAttunement(
  doc: jsPDF,
  p: Palette,
  character: Character,
  x: number,
  y: number,
  w: number
): number {
  const coinsW = w * 0.52;
  const attW = w - coinsW - 2.5;

  drawCard(doc, p, x, y, coinsW, 13);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(5.6);
  doc.setTextColor(...p.muted);
  doc.text('MOEDAS (TESOURO)', x + 2.2, y + 3.5);
  const coinList: [string, number][] = [
    ['PL', character.coins.pp],
    ['PO', character.coins.gp],
    ['PE', character.coins.ep],
    ['PP', character.coins.sp],
    ['PC', character.coins.cp],
  ];
  const cw = (coinsW - 4) / coinList.length;
  coinList.forEach(([lbl, val], i) => {
    const cx = x + 2 + i * cw;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(5.5);
    doc.setTextColor(...p.muted);
    doc.text(lbl, cx + cw / 2, y + 6.8, { align: 'center' });
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...p.ink);
    doc.text(String(val), cx + cw / 2, y + 11.1, { align: 'center' });
  });

  const ax = x + coinsW + 2.5;
  drawCard(doc, p, ax, y, attW, 13);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(5.6);
  doc.setTextColor(...p.muted);
  doc.text('SINTONIZAÇÃO MÁGICA (MÁX. 3)', ax + 2.2, y + 3.5);
  const attuned = character.inventoryItems.filter((it) => it.attuned).slice(0, 3);
  for (let i = 0; i < 3; i += 1) {
    const item = attuned[i];
    drawCheckbox(doc, p, ax + 2.2, y + 4.9 + i * 2.7, 2.1, Boolean(item));
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(5.8);
    doc.setTextColor(...p.ink);
    doc.text(pdfSafe(item ? item.name : '___________________________'), ax + 5.3, y + 6.6 + i * 2.7);
  }
  return y + 15.5;
}

/* ===========================
 * MODELO 1: OFICIAL D&D 2024 (2 páginas)
 * =========================== */
function renderOfficial2024Sheet(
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

/* ===========================
 * SEÇÃO REUTILIZÁVEL: PÁGINA(S) DE VANTAGENS, CARACTERÍSTICAS & TALENTOS
 * =========================== */
function renderFeaturesAndFeatsPages(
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
function renderInventoryAndLorePage(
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

/* ===========================
 * SEÇÃO REUTILIZÁVEL: GRIMÓRIO (TRUQUES -> 1º..9º CÍRCULO, ALFABÉTICA)
 * =========================== */
function renderGrimoirePages(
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

/* ===========================
 * MODELO 3: TÁTICA (ESTILO PATHFINDER 2E REMASTER / MPMB)
 * =========================== */
function renderTacticalPf2eSheet(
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
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.2);
  doc.setTextColor(...p.ink);
  doc.text(
    pdfSafe('[A] 1 Ação (Atacar, Magia, Disparar, Esquivar, Ajudar)   |   [B] 1 Ação Bônus   |   [R] 1 Reação / rodada   |   [M] Movimento livre'),
    MARGIN + 46,
    y + 5.9
  );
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
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(5.5);
    doc.setTextColor(...(save.proficient ? p.accentText : p.muted));
    doc.text(pdfSafe(`Vlr ${computed.abilities[ab]} · Salv ${formatModifier(save.modifier)}`), bx + 2, by + 8.8);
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
    doc.setFont('helvetica', sk.proficient ? 'bold' : 'normal');
    doc.text(pdfSafe(skDef.label), MARGIN + 7.5, ly + 3.6);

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
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6.3);
      doc.setTextColor(...p.ink);
      doc.text(pdfSafe(`${r.label} (${r.recoverLabel})`), rightX + 2.5, rry);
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

  if (computed.spellcasting.hasSpellcasting && ry < SAFE_BOTTOM - 32) {
    ry = drawSpellcastingHeaderBar(doc, p, computed, rightX, ry, rightW);
    ry = drawSpellSlotsPanel(doc, p, character, computed, rightX, ry, rightW);
  }

  // Referência rápida de Death Saves & Condições
  if (ry < SAFE_BOTTOM - 14) {
    ry = drawDeathSavesBox(doc, p, character, rightX, ry, rightW);
  }
  if (ry < SAFE_BOTTOM - 16) {
    ry = drawTrainingBox(doc, p, character, computed, rightX, ry, rightW);
  }

  renderFeaturesAndFeatsPages(doc, p, character, computed);
}

function renderBlankNotesPage(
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

export function preloadPdfEngine(): void {
  void import('jspdf');
  void loadSpells();
}

export async function generateCharacterPdf(
  character: Character,
  computed: ComputedCharacter,
  options: PdfExportOptions
): Promise<{ filename: string; pageCount: number; blob: Blob }> {
  const [{ jsPDF: JsPdfCtor }] = await Promise.all([import('jspdf'), loadSpells()]);
  const doc = new JsPdfCtor({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });
  const palette = getPalette(options.paperTheme);

  switch (options.template) {
    case 'oficial-2024':
      renderOfficial2024Sheet(doc, palette, character, computed);
      if (options.includeGrimoire && computed.spellcasting.hasSpellcasting) {
        renderGrimoirePages(doc, palette, character, computed, options.includeLineageSpellsInGrimoire, false);
      }
      break;

    case 'completa-grimorio':
      // Página 1: Atributos, Perícias, Salvaguardas & Combate
      paintPageBackground(doc, palette);
      {
        let y = drawTopBanner(doc, palette, character, computed, 'Completa · Ficha');
        y = drawCombatStrip(doc, palette, character, computed, y);
        const leftW = 64;
        const rightX = MARGIN + leftW + 3;
        const rightW = CONTENT_W - leftW - 3;
        drawAbilityWithGroupedSkillsColumn(doc, palette, computed, MARGIN, y, leftW, SAFE_BOTTOM - y - 12);
        let ry = y;
        ry = drawDeathSavesBox(doc, palette, character, rightX, ry, rightW);
        ry = drawWeaponsTable(doc, palette, computed, rightX, ry, rightW, 8);
        ry = drawTrainingBox(doc, palette, character, computed, rightX, ry, rightW);
        if (computed.spellcasting.hasSpellcasting) {
          ry = drawSpellcastingHeaderBar(doc, palette, computed, rightX, ry, rightW);
          ry = drawSpellSlotsPanel(doc, palette, character, computed, rightX, ry, rightW);
        }
        drawCompactFeaturesBox(doc, palette, character, computed, rightX, ry, rightW, SAFE_BOTTOM - ry);
      }
      // Página 2+: Vantagens, Características & Talentos
      renderFeaturesAndFeatsPages(doc, palette, character, computed);
      // Página 3+: Equipamento & História
      renderInventoryAndLorePage(doc, palette, character, computed);
      // Páginas finais: Grimório completo
      if (options.includeGrimoire && computed.spellcasting.hasSpellcasting) {
        renderGrimoirePages(doc, palette, character, computed, options.includeLineageSpellsInGrimoire, false);
      }
      break;

    case 'tatica-pf2e':
      renderTacticalPf2eSheet(doc, palette, character, computed);
      if (options.includeGrimoire && computed.spellcasting.hasSpellcasting) {
        renderGrimoirePages(doc, palette, character, computed, options.includeLineageSpellsInGrimoire, false);
      }
      break;

    case 'grimorio-bolso':
      renderGrimoirePages(doc, palette, character, computed, options.includeLineageSpellsInGrimoire, true);
      break;
  }

  if (options.includeSpellCards && computed.spellcasting.hasSpellcasting) {
    renderSpellCardsPages(doc, palette, character, computed, options.includeLineageSpellsInGrimoire);
  }

  if (options.includeBlankNotesPage) {
    renderBlankNotesPage(doc, palette, character, computed);
  }

  // Rodapé consistente com numeração Página X de Y
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i += 1) {
    doc.setPage(i);
    doc.setDrawColor(...palette.border);
    doc.setLineWidth(0.2);
    doc.line(MARGIN, FOOTER_Y - 2.5, PAGE_W - MARGIN, FOOTER_Y - 2.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6);
    doc.setTextColor(...palette.muted);
    doc.text(
      pdfSafe(`Forja 2024 · ${character.name || 'Personagem'} (Nível ${character.level})`),
      MARGIN,
      FOOTER_Y
    );
    doc.text(pdfSafe(`Página ${i} de ${pageCount}`), PAGE_W - MARGIN, FOOTER_Y, {
      align: 'right',
    });
  }

  const slug = (character.name || 'personagem')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'personagem';
  const filename = `${slug}-nv${character.level}-${options.template}.pdf`;
  const blob = doc.output('blob');
  try {
    await saveFileOffline(blob, filename);
  } catch {
    // O modal mantém o blob disponível para download manual, abertura ou compartilhamento
  }
  return { filename, pageCount, blob };
}

/**
 * Renderiza cartões recortáveis de magia (grade 2×4 = 8 cartões por folha A4)
 * para uso rápido na mesa.
 */
function renderSpellCardsPages(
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
