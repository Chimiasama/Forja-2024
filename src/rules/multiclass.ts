import { AbilityKey, Character, CharacterClass, MulticlassEntry } from '../types/dnd2024';
import { COMPENDIUM } from '../data';

export interface MulticlassPrereq {
  /** Todas as habilidades listadas em `all` precisam ser >= 13. */
  all?: AbilityKey[];
  /** Pelo menos uma das habilidades em `any` precisa ser >= 13. */
  any?: AbilityKey[];
  label: string;
}

export interface MulticlassGainedProficiencies {
  armor: string[];
  weapons: string[];
  tools: string[];
  skillChoiceCount: number;
  note?: string;
}

/**
 * Pré-requisitos oficiais de Multiclasse — D&D 2024 Livro do Jogador (Cap. 2, p. 44).
 * Para multiclassear, é preciso ter 13+ tanto na classe atual quanto na nova classe.
 */
export const MULTICLASS_PREREQS: Record<string, MulticlassPrereq> = {
  artifice: { all: ['int'], label: 'INT 13+' },
  barbaro: { all: ['str'], label: 'FOR 13+' },
  bardo: { all: ['cha'], label: 'CAR 13+' },
  bruxo: { all: ['cha'], label: 'CAR 13+' },
  clerigo: { all: ['wis'], label: 'SAB 13+' },
  druida: { all: ['wis'], label: 'SAB 13+' },
  feiticeiro: { all: ['cha'], label: 'CAR 13+' },
  guardiao: { all: ['dex', 'wis'], label: 'DES 13+ e SAB 13+' },
  guerreiro: { any: ['str', 'dex'], label: 'FOR 13+ ou DES 13+' },
  ladino: { all: ['dex'], label: 'DES 13+' },
  mago: { all: ['int'], label: 'INT 13+' },
  monge: { all: ['dex', 'wis'], label: 'DES 13+ e SAB 13+' },
  paladino: { all: ['str', 'cha'], label: 'FOR 13+ e CAR 13+' },
};

/**
 * Proficiências adquiridas ao entrar em uma classe por Multiclasse — D&D 2024 (Cap. 2, p. 45).
 */
export const MULTICLASS_PROFICIENCIES: Record<string, MulticlassGainedProficiencies> = {
  artifice: { armor: ['Leves', 'Médias', 'Escudos'], weapons: [], tools: ['Ferramentas de Funileiro'], skillChoiceCount: 1 },
  barbaro: { armor: ['Escudos'], weapons: ['Armas Marciais'], tools: [], skillChoiceCount: 0 },
  bardo: { armor: ['Leves'], weapons: [], tools: ['1 Instrumento Musical'], skillChoiceCount: 1 },
  bruxo: { armor: ['Leves'], weapons: [], tools: [], skillChoiceCount: 0 },
  clerigo: { armor: ['Leves', 'Médias', 'Escudos'], weapons: [], tools: [], skillChoiceCount: 0 },
  druida: { armor: ['Leves', 'Escudos'], weapons: [], tools: [], skillChoiceCount: 0 },
  feiticeiro: { armor: [], weapons: [], tools: [], skillChoiceCount: 0 },
  guardiao: { armor: ['Leves', 'Médias', 'Escudos'], weapons: ['Armas Marciais'], tools: [], skillChoiceCount: 1 },
  guerreiro: { armor: ['Leves', 'Médias', 'Escudos'], weapons: ['Armas Marciais'], tools: [], skillChoiceCount: 0 },
  ladino: { armor: ['Leves'], weapons: [], tools: ['Ferramentas de Ladrão'], skillChoiceCount: 1 },
  mago: { armor: [], weapons: [], tools: [], skillChoiceCount: 0 },
  monge: { armor: [], weapons: [], tools: [], skillChoiceCount: 0 },
  paladino: { armor: ['Leves', 'Médias', 'Escudos'], weapons: ['Armas Marciais'], tools: [], skillChoiceCount: 0 },
};

const ABILITY_SHORT: Record<AbilityKey, string> = {
  str: 'FOR',
  dex: 'DES',
  con: 'CON',
  int: 'INT',
  wis: 'SAB',
  cha: 'CAR',
};

export function checkMulticlassPrereq(
  classId: string,
  abilities: Record<AbilityKey, number>
): { eligible: boolean; label: string; reason?: string } {
  const prereq = MULTICLASS_PREREQS[classId];
  if (!prereq) return { eligible: true, label: '—' };

  if (prereq.all) {
    const missing = prereq.all.filter((k) => (abilities[k] ?? 10) < 13);
    if (missing.length > 0) {
      return {
        eligible: false,
        label: prereq.label,
        reason: `Requer ${missing.map((k) => `${ABILITY_SHORT[k]} 13+`).join(' e ')}`,
      };
    }
  }
  if (prereq.any && prereq.any.length > 0) {
    const ok = prereq.any.some((k) => (abilities[k] ?? 10) >= 13);
    if (!ok) {
      return {
        eligible: false,
        label: prereq.label,
        reason: `Requer ${prereq.label}`,
      };
    }
  }
  return { eligible: true, label: prereq.label };
}

/**
 * Normaliza a lista de classes/níveis do personagem mantendo retrocompatibilidade total
 * com fichas antigas de classe única (que possuem apenas classId / level / subclassId).
 */
export function getEffectiveClassEntries(character: Character): MulticlassEntry[] {
  const totalLvl = Math.max(1, Math.min(20, character.level || 1));

  if (Array.isArray(character.multiclass) && character.multiclass.length > 0) {
    const cleaned = character.multiclass
      .filter((e) => e && e.classId && e.level > 0)
      .map((e, idx) => ({
        classId: e.classId,
        level: Math.max(1, Math.floor(e.level)),
        subclassId: idx === 0 ? e.subclassId ?? character.subclassId : e.subclassId,
      }));
    const sum = cleaned.reduce((s, e) => s + e.level, 0);
    if (cleaned.length > 0 && sum === totalLvl) {
      return cleaned;
    }
    if (cleaned.length > 0) {
      // Ajusta diferença de nível na classe primária para manter consistência
      const diff = totalLvl - sum;
      if (cleaned[0].level + diff >= 1) {
        return [{ ...cleaned[0], level: cleaned[0].level + diff }, ...cleaned.slice(1)];
      }
    }
  }

  return [
    {
      classId: character.classId,
      level: totalLvl,
      subclassId: character.subclassId,
    },
  ];
}

/**
 * Retorna a sequência de classes tomadas do nível 1 até o nível atual do personagem.
 */
export function getEffectiveLevelClassOrder(character: Character): string[] {
  const entries = getEffectiveClassEntries(character);
  const totalLvl = Math.max(1, Math.min(20, character.level || 1));

  if (Array.isArray(character.levelClassOrder) && character.levelClassOrder.length === totalLvl) {
    return character.levelClassOrder;
  }

  const order: string[] = [];
  for (const e of entries) {
    for (let i = 0; i < e.level; i += 1) {
      order.push(e.classId);
    }
  }
  while (order.length < totalLvl) order.push(entries[0]?.classId ?? character.classId);
  return order.slice(0, totalLvl);
}

/**
 * Calcula o nível efetivo de conjurador combinado (D&D 2024 Cap. 2, p. 45):
 * - Conjurador Completo (Bardo, Clérigo, Druida, Feiticeiro, Mago): nível inteiro
 * - Meio-Conjurador (Paladino, Guardião em 2024): metade arredondado para CIMA
 * - Um terço (Cavaleiro Arcano / Trapaceiro Arcano): um terço arredondado para baixo
 * - Magia de Pacto (Bruxo): espaços SEPARADOS (não somados nesta tabela)
 */
export function getMulticlassSpellcastingLevel(
  entries: { cls: CharacterClass; level: number }[]
): number {
  let effective = 0;
  for (const { cls, level } of entries) {
    const type = cls.spellcasting?.casterType;
    if (type === 'full') effective += level;
    else if (type === 'half') effective += Math.ceil(level / 2);
    else if (type === 'third') effective += Math.floor(level / 3);
  }
  return Math.min(20, effective);
}

const THIRD_CASTER_PREPARED: Record<number, number> = {
  3: 3, 4: 4, 5: 4, 6: 4, 7: 5, 8: 6, 9: 6, 10: 7, 11: 8, 12: 8,
  13: 9, 14: 10, 15: 10, 16: 11, 17: 11, 18: 11, 19: 12, 20: 13,
};

/**
 * Progressão oficial de subclasse conjuradora de 1/3 (Cavaleiro Místico / Trapaceiro Arcano).
 */
export function getThirdCasterInfo(
  subclassId: string | undefined,
  classLevel: number
): { classId: 'mago' | 'feiticeiro'; ability: 'int' | 'wis'; cantrips: number; prepared: number; effectiveLevel: number } | null {
  if (classLevel < 3) return null;
  if (
    subclassId !== 'cavaleiro-mistico' &&
    subclassId !== 'trapaceiro-arcano' &&
    subclassId !== 'au-guerreiro-artes-misticas'
  ) {
    return null;
  }
  const safeLevel = Math.min(20, Math.floor(classLevel));
  const baseCantrips = safeLevel >= 10 ? 3 : 2;
  if (subclassId === 'au-guerreiro-artes-misticas') {
    return {
      classId: 'feiticeiro',
      ability: 'wis',
      cantrips: baseCantrips,
      prepared: THIRD_CASTER_PREPARED[safeLevel] ?? 3,
      effectiveLevel: Math.ceil(safeLevel / 3),
    };
  }
  return {
    classId: 'mago',
    ability: 'int',
    cantrips: subclassId === 'trapaceiro-arcano' ? baseCantrips + 1 : baseCantrips,
    prepared: THIRD_CASTER_PREPARED[safeLevel] ?? 3,
    effectiveLevel: Math.ceil(safeLevel / 3),
  };
}

export function getHitDicePool(
  entries: { cls: CharacterClass; level: number }[]
): { sides: number; count: number }[] {
  const map = new Map<number, number>();
  for (const { cls, level } of entries) {
    map.set(cls.hitDie, (map.get(cls.hitDie) ?? 0) + level);
  }
  return Array.from(map.entries())
    .sort((a, b) => b[0] - a[0])
    .map(([sides, count]) => ({ sides, count }));
}

export function formatClassSummary(entries: MulticlassEntry[]): string {
  return entries
    .map((e) => {
      const cls = COMPENDIUM.classes.find((c) => c.id === e.classId);
      const sub = cls?.subclasses.find((sc) => sc.id === e.subclassId);
      const name = cls?.name ?? e.classId;
      return entries.length > 1
        ? `${name} ${e.level}${sub ? ` (${sub.name})` : ''}`
        : `${name}${sub ? ` (${sub.name})` : ''}`;
    })
    .join(' / ');
}

export function formatHitDicePool(pool: { sides: number; count: number }[]): string {
  return pool.map((p) => `${p.count}d${p.sides}`).join(' + ');
}

export function formatMulticlassGainedProficiencies(classId: string): string {
  const prof = MULTICLASS_PROFICIENCIES[classId];
  if (!prof) return 'Nenhuma proficiência adicional';
  const parts: string[] = [];
  if (prof.armor.length > 0) parts.push(`Armaduras: ${prof.armor.join(', ')}`);
  if (prof.weapons.length > 0) parts.push(`Armas: ${prof.weapons.join(', ')}`);
  if (prof.tools.length > 0) parts.push(`Ferramentas: ${prof.tools.join(', ')}`);
  if (prof.skillChoiceCount > 0) parts.push(`+${prof.skillChoiceCount} perícia`);
  return parts.length > 0 ? parts.join(' · ') : 'Nenhuma proficiência adicional';
}
