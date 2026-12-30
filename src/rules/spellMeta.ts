import { Spell } from '../types/dnd2024';

export interface SpellMaterialInfo {
  hasCost: boolean;
  costGp?: number;
  rawCost?: string;
  consumed: boolean;
}

/**
 * Extrai custo em PO e flag de consumo do componente material da magia.
 */
export function getSpellMaterialInfo(spell: Spell): SpellMaterialInfo {
  const m = spell.components?.m ?? '';
  if (!m) return { hasCost: false, consumed: false };
  const consumed = /consum/i.test(m);
  const costMatch = m.match(/(\d+(?:[.,]\d+)?)\s*(?:PO|GP|peças de ouro)/i);
  if (costMatch) {
    const parsed = Number(costMatch[1].replace(/\./g, '').replace(',', '.'));
    return {
      hasCost: true,
      costGp: Number.isFinite(parsed) && parsed > 0 ? parsed : undefined,
      rawCost: costMatch[0],
      consumed,
    };
  }
  return { hasCost: false, consumed };
}

export interface SpellModalOption {
  id: string;
  label: string;
  description?: string;
}

/**
 * Opções modais/elementais selecionáveis na conjuração para magias variáveis.
 */
export const SPELL_MODAL_OPTIONS: Record<string, SpellModalOption[]> = {
  'arma-elemental': [
    { id: 'acido', label: 'Ácido' },
    { id: 'gelido', label: 'Gélido' },
    { id: 'igneo', label: 'Ígneo' },
    { id: 'eletrico', label: 'Elétrico' },
    { id: 'trovejante', label: 'Trovejante' },
  ],
  'protecao-contra-energia': [
    { id: 'acido', label: 'Ácido' },
    { id: 'gelido', label: 'Gélido' },
    { id: 'igneo', label: 'Ígneo' },
    { id: 'eletrico', label: 'Elétrico' },
    { id: 'trovejante', label: 'Trovejante' },
  ],
  'controlar-agua': [
    { id: 'inundacao', label: 'Inundação' },
    { id: 'abrir-aguas', label: 'Abrir as Águas' },
    { id: 'redirecionar', label: 'Redirecionar Fluxo' },
    { id: 'redemoinho', label: 'Redemoinho' },
  ],
  'orbe-cromatico': [
    { id: 'acido', label: 'Ácido' },
    { id: 'gelido', label: 'Gélido' },
    { id: 'igneo', label: 'Ígneo' },
    { id: 'eletrico', label: 'Elétrico' },
    { id: 'venenoso', label: 'Venenoso' },
    { id: 'trovejante', label: 'Trovejante' },
  ],
  'dragao-ilusorio': [
    { id: 'acido', label: 'Ácido' },
    { id: 'gelido', label: 'Gélido' },
    { id: 'igneo', label: 'Ígneo' },
    { id: 'eletrico', label: 'Elétrico' },
    { id: 'necrotico', label: 'Necrótico' },
    { id: 'venenoso', label: 'Venenoso' },
  ],
  'flagelo-elemental': [
    { id: 'acido', label: 'Ácido' },
    { id: 'gelido', label: 'Gélido' },
    { id: 'igneo', label: 'Ígneo' },
    { id: 'eletrico', label: 'Elétrico' },
    { id: 'trovejante', label: 'Trovejante' },
  ],
};

export interface ScalableSummonStats {
  spellName: string;
  baseSlot: number;
  ac: number;
  hp: number;
  attacks: number;
  damageDice: string;
  damageBonus: number;
  summary: string;
}

const SUMMON_FORMULAS: Record<
  string,
  {
    baseSlot: number;
    baseAc: number;
    baseHp: number;
    hpPerAbove: number;
    damageDice: string;
    damageBonusBase: number;
    summary: string;
  }
> = {
  'invocar-fera': { baseSlot: 2, baseAc: 11, baseHp: 30, hpPerAbove: 5, damageDice: '1d8', damageBonusBase: 4, summary: 'Ar, Terra ou Água (Fera).' },
  'invocar-feerico': { baseSlot: 3, baseAc: 12, baseHp: 30, hpPerAbove: 10, damageDice: '2d6', damageBonusBase: 3, summary: 'Furiosa, Alegria ou Astúcia (Feérico).' },
  'invocar-morto-vivo': { baseSlot: 3, baseAc: 11, baseHp: 30, hpPerAbove: 10, damageDice: '1d6', damageBonusBase: 3, summary: 'Fantasma, Pútrido ou Esqueleto.' },
  'invocar-aberracao': { baseSlot: 4, baseAc: 11, baseHp: 40, hpPerAbove: 10, damageDice: '1d8', damageBonusBase: 3, summary: 'Observador, Esfolador ou Slaad.' },
  'invocar-constructo': { baseSlot: 4, baseAc: 13, baseHp: 40, hpPerAbove: 15, damageDice: '1d8', damageBonusBase: 4, summary: 'Argila, Metal ou Pedra.' },
  'invocar-elemental': { baseSlot: 4, baseAc: 11, baseHp: 50, hpPerAbove: 10, damageDice: '1d10', damageBonusBase: 4, summary: 'Ar, Terra, Fogo ou Água.' },
  'convocar-celestial': { baseSlot: 5, baseAc: 11, baseHp: 40, hpPerAbove: 10, damageDice: '2d6', damageBonusBase: 2, summary: 'Vingador ou Defensor.' },
  'invocar-dragao': { baseSlot: 5, baseAc: 14, baseHp: 50, hpPerAbove: 10, damageDice: '1d6', damageBonusBase: 4, summary: 'Cromático, Gema ou Metálico.' },
  'invocar-infero': { baseSlot: 6, baseAc: 12, baseHp: 50, hpPerAbove: 15, damageDice: '1d12', damageBonusBase: 3, summary: 'Demônio, Diabo ou Yugoloth.' },
};

export function getScalableSummonStats(
  spellId: string,
  spellName: string,
  castSlotLevel: number
): ScalableSummonStats | null {
  const f = SUMMON_FORMULAS[spellId];
  if (!f) return null;
  const effSlot = Math.max(f.baseSlot, castSlotLevel);
  return {
    spellName,
    baseSlot: f.baseSlot,
    ac: f.baseAc + effSlot,
    hp: f.baseHp + (effSlot - f.baseSlot) * f.hpPerAbove,
    attacks: Math.max(1, Math.floor(effSlot / 2)),
    damageDice: f.damageDice,
    damageBonus: f.damageBonusBase + effSlot,
    summary: f.summary,
  };
}

/**
 * Custo oficial de cópia de magia no Grimório do Mago (D&D 2024):
 * 50 PO e 2 horas por círculo da magia (metade se for da escola de especialização da subclasse).
 */
export function getWizardGrimoireCopyCost(spellLevel: number, isSpecialtySchool = false): { goldGp: number; hours: number } {
  const lvl = Math.max(1, spellLevel);
  const mult = isSpecialtySchool ? 0.5 : 1;
  return {
    goldGp: Math.round(lvl * 50 * mult),
    hours: Math.max(1, Math.round(lvl * 2 * mult)),
  };
}

const WIZARD_SUBCLASS_SCHOOLS: Record<string, string> = {
  abjurador: 'Abjuração',
  adivinho: 'Adivinhação',
  evocador: 'Evocação',
  ilusionista: 'Ilusão',
  'au-conjurador': 'Invocação',
  'au-encantador': 'Encantamento',
  'au-necromante': 'Necromancia',
  'au-transmutador': 'Transmutação',
};

/**
 * Retorna a escola de magia associada à subclasse de Mago (para desconto de 50% na cópia do Grimório).
 */
export function getWizardSpecialtySchool(wizardSubclassId?: string): string | undefined {
  if (!wizardSubclassId) return undefined;
  return WIZARD_SUBCLASS_SCHOOLS[wizardSubclassId];
}

export interface UpcastEffect {
  baseCircle: number;
  castCircle: number;
  delta: number;
  extraDice?: string;
  extraTargets?: number;
  summonStats: ScalableSummonStats | null;
  summary: string;
}

/**
 * Calcula um resumo objetivo de escalonamento (dados extras, alvos extras ou invocação)
 * ao conjurar uma magia em um círculo superior ao base.
 */
export function getUpcastEffect(spell: Spell, castCircle: number): UpcastEffect | null {
  if (spell.level < 1) return null;
  const effCircle = Math.min(9, Math.max(spell.level, Math.floor(castCircle)));
  const delta = effCircle - spell.level;
  const summonStats = getScalableSummonStats(spell.id, spell.name, effCircle);
  if (delta <= 0) {
    if (!summonStats) return null;
    return {
      baseCircle: spell.level,
      castCircle: effCircle,
      delta: 0,
      summonStats,
      summary: `CA ${summonStats.ac} · PV ${summonStats.hp} · ${summonStats.attacks} atq. · ${summonStats.damageDice}+${summonStats.damageBonus}`,
    };
  }

  const hl = spell.higherLevels ?? '';
  let extraDice: string | undefined;
  let extraTargets: number | undefined;
  const parts: string[] = [];

  if (summonStats) {
    parts.push(
      `Invocação: CA ${summonStats.ac} · PV ${summonStats.hp} · ${summonStats.attacks} atq. · ${summonStats.damageDice}+${summonStats.damageBonus}`
    );
  }

  const diceMatch = hl.match(/(\d+)\s*d\s*(\d+)/i);
  if (diceMatch) {
    const countPerLevel = Number(diceMatch[1]);
    const sides = Number(diceMatch[2]);
    if (Number.isFinite(countPerLevel) && Number.isFinite(sides) && countPerLevel > 0) {
      extraDice = `${countPerLevel * delta}d${sides}`;
      parts.push(`+${extraDice}`);
    }
  }

  const targetMatch = hl.match(/(?:uma|um|1)\s+(?:criatura|alvo|humanoide|monstro)\s+adicional/i);
  if (targetMatch) {
    extraTargets = delta;
    parts.push(`+${delta} ${delta === 1 ? 'alvo' : 'alvos'}`);
  }

  if (parts.length === 0 && hl) {
    parts.push(`+${delta} ${delta === 1 ? 'círculo' : 'círculos'} (ver descrição)`);
  }

  return {
    baseCircle: spell.level,
    castCircle: effCircle,
    delta,
    extraDice,
    extraTargets,
    summonStats,
    summary: parts.join(' · '),
  };
}
