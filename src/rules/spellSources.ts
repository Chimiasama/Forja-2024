import { COMPENDIUM } from '../data';
import { Character, ComputedCharacter, Spell } from '../types/dnd2024';
import { FULL_CASTER_SLOTS, getSpellSlotsForClass } from './calculator';
import { getEffectiveClassEntries, getThirdCasterInfo } from './multiclass';
import { hasClassChoice } from './classChoices';

export type SpellSourceKind = 'class' | 'subclass' | 'feat';

export interface SpellSourceQuota {
  id: string;
  kind: SpellSourceKind;
  label: string;
  shortLabel: string;
  /** Listas de classe permitidas para ESTA fonte (ex.: ['feiticeiro'] ou ['druida']). */
  classIds: string[];
  maxCantrips: number;
  maxSpells: number;
  /** Maior círculo de magia permitido para ESTA fonte (ex.: 1 para Iniciado em Magia). */
  maxSpellCircle: number;
  /** Nota de uso gratuito/regra especial exibida ao usuário (ex.: Iniciado em Magia). */
  ruleNote?: string;
}

export interface SpellSourceBucket {
  cantripIds: string[];
  spellIds: string[];
}

export type SpellSourceSelectionsMap = Record<string, SpellSourceBucket>;

export const MAGIC_INITIATE_MAP: Record<string, { classId: string; label: string }> = {
  'iniciado-em-magia-clerigo': { classId: 'clerigo', label: 'Clérigo' },
  'iniciado-em-magia-druida': { classId: 'druida', label: 'Druida' },
  'iniciado-em-magia-mago': { classId: 'mago', label: 'Mago' },
};

function getMaxSlotLevel(slots: Record<number, number> | undefined): number {
  if (!slots) return 0;
  let maxLvl = 0;
  for (const [k, count] of Object.entries(slots)) {
    const num = Number(k);
    if (count > 0 && num > maxLvl) maxLvl = num;
  }
  return maxLvl;
}

/**
 * Calcula as cotas de truques e magias preparadas SEPARADAS POR FONTE (D&D 2024).
 * Ex.: Feiticeiro Nv. 1 + Elfo Drow + Guia (Iniciado em Magia: Druida):
 *  - class:feiticeiro -> 4 truques (lista Feiticeiro), 2 magias 1º círculo (lista Feiticeiro)
 *  - feat:iniciado-em-magia-druida -> 2 truques (lista Druida), 1 magia 1º círculo (lista Druida, 1x grátis/DL)
 */
export function getSpellSourceQuotas(
  character: Character,
  computed: ComputedCharacter
): SpellSourceQuota[] {
  const quotas: SpellSourceQuota[] = [];
  const entries = getEffectiveClassEntries(character);

  for (const entry of entries) {
    const cls = COMPENDIUM.classes.find((c) => c.id === entry.classId);
    if (!cls) continue;

    if (cls.spellcasting) {
      const row = cls.progression
        .filter((r) => r.level <= entry.level)
        .sort((a, b) => b.level - a.level)[0];
      const extraOrderCantrip =
        (cls.id === 'clerigo' && hasClassChoice(character, 'clerigo_ordem_divina', 'Taumaturgo')) ||
        (cls.id === 'druida' && hasClassChoice(character, 'druida_ordem_primal', 'Xamã'))
          ? 1
          : 0;
      const maxCantrips = (row?.cantripsKnown ?? 0) + extraOrderCantrip;
      const maxSpells = row?.preparedSpells ?? 0;
      const classSlots = getSpellSlotsForClass(cls, entry.level);
      const maxSpellCircle = getMaxSlotLevel(classSlots);
      const isBardSecrets = cls.id === 'bardo' && entry.level >= 10;

      if (maxCantrips > 0 || maxSpells > 0) {
        quotas.push({
          id: `class:${cls.id}`,
          kind: 'class',
          label: cls.name,
          shortLabel: cls.name,
          classIds: isBardSecrets ? ['bardo', 'clerigo', 'druida', 'mago'] : [cls.id],
          maxCantrips,
          maxSpells,
          maxSpellCircle,
          ruleNote: isBardSecrets
            ? 'Segredos Mágicos (Nv. 10+): listas de Bardo, Clérigo, Druida e Mago'
            : entry.level >= 1
              ? `Apenas da lista de ${cls.name}`
              : undefined,
        });
      }
    }

    if (
      entry.classId === 'guardiao' &&
      entry.level >= 2 &&
      hasClassChoice(character, 'guardiao_estilo_alternativo', 'combatente_druidico')
    ) {
      quotas.push({
        id: 'class:guardiao:combatente-druidico',
        kind: 'class',
        label: 'Combatente Druídico (Guardião)',
        shortLabel: 'Comb. Druídico',
        classIds: ['druida'],
        maxCantrips: 2,
        maxSpells: 0,
        maxSpellCircle: 0,
        ruleNote: '2 truques de Druida (conjurados com SAB; troca 1 por nível de Guardião)',
      });
    }

    if (
      entry.classId === 'paladino' &&
      entry.level >= 2 &&
      hasClassChoice(character, 'paladino_estilo_alternativo', 'combatente_abencoado')
    ) {
      quotas.push({
        id: 'class:paladino:combatente-abencoado',
        kind: 'class',
        label: 'Combatente Abençoado (Paladino)',
        shortLabel: 'Comb. Abençoado',
        classIds: ['clerigo'],
        maxCantrips: 2,
        maxSpells: 0,
        maxSpellCircle: 0,
        ruleNote: '2 truques de Clérigo (conjurados com CAR; troca 1 por nível de Paladino)',
      });
    }

    const third = getThirdCasterInfo(entry.subclassId, entry.level);
    if (third) {
      const subclass = cls.subclasses.find((sc) => sc.id === entry.subclassId);
      const subLabel = subclass?.name ?? entry.subclassId ?? 'Subclasse Conjuradora';
      const listLabel = third.classId === 'feiticeiro' ? 'Feiticeiro' : 'Mago';
      const maxSpellCircle = getMaxSlotLevel(FULL_CASTER_SLOTS[third.effectiveLevel]);
      quotas.push({
        id: `subclass:${entry.subclassId}`,
        kind: 'subclass',
        label: `${subLabel} (lista de ${listLabel})`,
        shortLabel: subLabel,
        classIds: [third.classId],
        maxCantrips: third.cantrips,
        maxSpells: third.prepared,
        maxSpellCircle: Math.max(1, maxSpellCircle),
        ruleNote: `Apenas da lista de ${listLabel}`,
      });
    }
  }

  const seenFeatCounts = new Map<string, number>();
  for (const feat of computed.activeFeats) {
    const mi = MAGIC_INITIATE_MAP[feat.id];
    if (!mi) continue;
    const count = (seenFeatCounts.get(feat.id) ?? 0) + 1;
    seenFeatCounts.set(feat.id, count);
    const id = count === 1 ? `feat:${feat.id}` : `feat:${feat.id}:${count}`;
    quotas.push({
      id,
      kind: 'feat',
      label: `Iniciado em Magia (${mi.label})`,
      shortLabel: `Iniciado: ${mi.label}`,
      classIds: [mi.classId],
      maxCantrips: 2,
      maxSpells: 1,
      maxSpellCircle: 1,
      ruleNote: `Apenas da lista de ${mi.label} · magia de 1º círculo 1× grátis por Descanso Longo (também conjurável com seus espaços de magia)`,
    });
  }

  return quotas;
}

export function spellMatchesQuota(
  spell: Spell,
  quota: SpellSourceQuota,
  kind: 'cantrip' | 'spell'
): boolean {
  if (!spell.classIds.some((cid) => quota.classIds.includes(cid))) return false;
  if (kind === 'cantrip') return spell.level === 0;
  return spell.level >= 1 && spell.level <= quota.maxSpellCircle;
}

/**
 * Resolve o mapa de seleções por fonte garantindo compatibilidade com fichas antigas
 * que só tinham `selectedCantripIds` e `preparedSpellIds` unificados.
 */
export function resolveSpellSourceSelections(
  character: Character,
  quotas: SpellSourceQuota[],
  spellsCatalog: Spell[]
): SpellSourceSelectionsMap {
  const spellById = new Map<string, Spell>();
  for (const sp of spellsCatalog) spellById.set(sp.id, sp);

  const result: SpellSourceSelectionsMap = {};
  for (const q of quotas) {
    result[q.id] = { cantripIds: [], spellIds: [] };
  }

  const stored = character.spellSourceSelections;
  const usedCantrips = new Set<string>();
  const usedSpells = new Set<string>();

  if (stored) {
    for (const q of quotas) {
      const bucket = stored[q.id];
      if (!bucket) continue;
      for (const id of bucket.cantripIds) {
        if (result[q.id].cantripIds.length >= q.maxCantrips) break;
        if (result[q.id].cantripIds.includes(id)) continue;
        const sp = spellById.get(id);
        if (sp && !spellMatchesQuota(sp, q, 'cantrip')) continue;
        result[q.id].cantripIds.push(id);
        usedCantrips.add(id);
      }
      for (const id of bucket.spellIds) {
        if (result[q.id].spellIds.length >= q.maxSpells) break;
        if (result[q.id].spellIds.includes(id)) continue;
        const sp = spellById.get(id);
        if (sp && !spellMatchesQuota(sp, q, 'spell')) continue;
        result[q.id].spellIds.push(id);
        usedSpells.add(id);
      }
    }
  }

  // Distribui quaisquer IDs legados (não rastreados ainda) respeitando a lista e cota de cada fonte.
  // Primeiro tenta fontes exclusivas (que combinam com a magia e não com outra fonte), depois as demais.
  const assignUnmapped = (ids: string[], kind: 'cantrip' | 'spell', used: Set<string>) => {
    const remaining = ids.filter((id) => !used.has(id));
    for (const id of remaining) {
      const sp = spellById.get(id);
      if (!sp) continue;
      const eligible = quotas.filter((q) => {
        const list = kind === 'cantrip' ? result[q.id].cantripIds : result[q.id].spellIds;
        const max = kind === 'cantrip' ? q.maxCantrips : q.maxSpells;
        return list.length < max && spellMatchesQuota(sp, q, kind);
      });
      if (eligible.length === 0) continue;
      // Prefere fonte de classe se houver empate, senão a única elegível (ex.: Druida -> Iniciado)
      const target =
        eligible.find((q) => q.kind === 'class') ?? eligible[0];
      if (kind === 'cantrip') {
        result[target.id].cantripIds.push(id);
      } else {
        result[target.id].spellIds.push(id);
      }
      used.add(id);
    }
  };

  assignUnmapped(character.selectedCantripIds, 'cantrip', usedCantrips);
  assignUnmapped(character.preparedSpellIds, 'spell', usedSpells);

  return result;
}

/**
 * Reconstrói `selectedCantripIds` e `preparedSpellIds` a partir de `spellSourceSelections`
 * para manter 100% de compatibilidade com a ficha, PDF, Grimório e filtros globais.
 */
export function applySpellSourceSelections(
  character: Character,
  quotas: SpellSourceQuota[],
  selections: SpellSourceSelectionsMap
): Character {
  const cantripSet = new Set<string>();
  const spellSet = new Set<string>();
  const normalized: SpellSourceSelectionsMap = {};

  for (const q of quotas) {
    const bucket = selections[q.id] ?? { cantripIds: [], spellIds: [] };
    const cIds = Array.from(new Set(bucket.cantripIds)).slice(0, q.maxCantrips);
    const sIds = Array.from(new Set(bucket.spellIds)).slice(0, q.maxSpells);
    normalized[q.id] = { cantripIds: cIds, spellIds: sIds };
    for (const id of cIds) cantripSet.add(id);
    for (const id of sIds) spellSet.add(id);
  }

  return {
    ...character,
    spellSourceSelections: normalized,
    selectedCantripIds: Array.from(cantripSet),
    preparedSpellIds: Array.from(spellSet),
  };
}

/**
 * Define/substitui uma magia dentro de UMA fonte específica, respeitando lista de classe e cota.
 */
export function setSpellInSource(
  character: Character,
  quotas: SpellSourceQuota[],
  spellsCatalog: Spell[],
  sourceId: string,
  kind: 'cantrip' | 'spell',
  newSpellId: string,
  currentSpellId?: string
): Character {
  const quota = quotas.find((q) => q.id === sourceId);
  const spell = spellsCatalog.find((s) => s.id === newSpellId);
  if (!quota || !spell) return character;
  if (!spellMatchesQuota(spell, quota, kind)) return character;

  const currentMap = resolveSpellSourceSelections(character, quotas, spellsCatalog);
  const bucket = currentMap[sourceId] ?? { cantripIds: [], spellIds: [] };
  const listKey = kind === 'cantrip' ? 'cantripIds' : 'spellIds';
  const max = kind === 'cantrip' ? quota.maxCantrips : quota.maxSpells;

  let nextList = [...bucket[listKey]];
  if (currentSpellId && currentSpellId !== newSpellId) {
    const idx = nextList.indexOf(currentSpellId);
    if (idx !== -1) {
      if (nextList.includes(newSpellId)) {
        nextList.splice(idx, 1);
      } else {
        nextList[idx] = newSpellId;
      }
    } else if (!nextList.includes(newSpellId) && nextList.length < max) {
      nextList.push(newSpellId);
    }
  } else if (!nextList.includes(newSpellId) && nextList.length < max) {
    nextList.push(newSpellId);
  }

  const nextMap: SpellSourceSelectionsMap = {
    ...currentMap,
    [sourceId]: {
      ...bucket,
      [listKey]: nextList,
    },
  };

  return applySpellSourceSelections(character, quotas, nextMap);
}

/**
 * Remove uma magia de UMA fonte específica.
 */
export function removeSpellFromSource(
  character: Character,
  quotas: SpellSourceQuota[],
  spellsCatalog: Spell[],
  sourceId: string,
  kind: 'cantrip' | 'spell',
  spellId: string
): Character {
  const currentMap = resolveSpellSourceSelections(character, quotas, spellsCatalog);
  const bucket = currentMap[sourceId] ?? { cantripIds: [], spellIds: [] };
  const listKey = kind === 'cantrip' ? 'cantripIds' : 'spellIds';
  const nextList = bucket[listKey].filter((id) => id !== spellId);
  const nextMap: SpellSourceSelectionsMap = {
    ...currentMap,
    [sourceId]: {
      ...bucket,
      [listKey]: nextList,
    },
  };
  return applySpellSourceSelections(character, quotas, nextMap);
}

/**
 * Substitui toda a lista (truques ou magias) de UMA fonte específica (usado pelo modal multi-seleção da ficha).
 */
export function replaceSourceSpellList(
  character: Character,
  quotas: SpellSourceQuota[],
  spellsCatalog: Spell[],
  sourceId: string,
  kind: 'cantrip' | 'spell',
  nextIds: string[]
): Character {
  const quota = quotas.find((q) => q.id === sourceId);
  if (!quota) return character;

  const spellById = new Map<string, Spell>();
  for (const sp of spellsCatalog) spellById.set(sp.id, sp);

  const max = kind === 'cantrip' ? quota.maxCantrips : quota.maxSpells;
  const filtered = Array.from(new Set(nextIds))
    .filter((id) => {
      const sp = spellById.get(id);
      return sp ? spellMatchesQuota(sp, quota, kind) : false;
    })
    .slice(0, max);

  const currentMap = resolveSpellSourceSelections(character, quotas, spellsCatalog);
  const bucket = currentMap[sourceId] ?? { cantripIds: [], spellIds: [] };
  const listKey = kind === 'cantrip' ? 'cantripIds' : 'spellIds';

  const nextMap: SpellSourceSelectionsMap = {
    ...currentMap,
    [sourceId]: {
      ...bucket,
      [listKey]: filtered,
    },
  };

  return applySpellSourceSelections(character, quotas, nextMap);
}
