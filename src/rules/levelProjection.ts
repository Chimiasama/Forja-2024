import { Character, MulticlassEntry, Spell } from '../types/dnd2024';
import { COMPENDIUM } from '../data';
import { getCachedSpells } from '../data/spellsLoader';
import { computeCharacter, getSpellSlotsForClass } from './calculator';
import { getRequiredFeatSlots } from './featRules';
import { getExpertiseRequirements } from './expertise';
import { getClassChoiceMechanicalEffects } from './classChoices';
import { getFeatMechanicalEffects } from './featEffects';
import {
  getEffectiveClassEntries,
  getEffectiveLevelClassOrder,
  getMulticlassSpellcastingLevel,
  getThirdCasterInfo,
} from './multiclass';
import { FULL_CASTER_SLOTS } from './constants';

/**
 * Retorna o nível efetivo atualmente exibido/jogado na ficha.
 * Se `playLevel` não estiver definido (ou for >= `level`), retorna `level`.
 */
export function getEffectivePlayLevel(
  character: Pick<Character, 'level' | 'playLevel'>
): number {
  const built = Math.max(1, Math.min(20, Math.floor(character.level || 1)));
  if (typeof character.playLevel === 'number' && Number.isFinite(character.playLevel)) {
    return Math.max(1, Math.min(built, Math.floor(character.playLevel)));
  }
  return built;
}

/**
 * Verdadeiro quando o personagem foi planejado/construído acima do nível em uso na ficha.
 */
export function isPlayingBelowPlannedLevel(
  character: Pick<Character, 'level' | 'playLevel'>
): boolean {
  const built = Math.max(1, Math.min(20, Math.floor(character.level || 1)));
  return getEffectivePlayLevel(character) < built;
}

function getMaxSpellCircleForEntries(
  entries: { classId: string; level: number; subclassId?: string }[]
): number {
  const resolved = entries
    .map((e) => {
      const cls = COMPENDIUM.classes.find((c) => c.id === e.classId);
      if (!cls) return null;
      return { ...e, cls };
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const spellEntries = resolved.filter((e) => Boolean(e.cls.spellcasting));
  const nonPact = spellEntries.filter((e) => e.cls.spellcasting?.casterType !== 'pact');
  const warlock = spellEntries.find((e) => e.cls.spellcasting?.casterType === 'pact');
  const thirdEntries = resolved
    .map((e) => {
      const info = getThirdCasterInfo(e.subclassId, e.level);
      return info ? { ...e, third: info } : null;
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  let maxCircle = 0;
  const applySlots = (slots: Record<number, number>) => {
    for (const [cStr, count] of Object.entries(slots)) {
      const c = Number(cStr);
      if (count > 0 && c > maxCircle) maxCircle = c;
    }
  };

  if (nonPact.length === 1 && thirdEntries.length === 0) {
    applySlots(getSpellSlotsForClass(nonPact[0].cls, nonPact[0].level));
  } else if (nonPact.length > 0 || thirdEntries.length > 0) {
    const combined = getMulticlassSpellcastingLevel([
      ...nonPact.map((e) => ({ cls: e.cls, level: e.level })),
      ...thirdEntries.map((e) => ({
        cls: {
          ...e.cls,
          spellcasting: {
            ability: e.third.ability,
            casterType: 'third' as const,
            spellListId: e.third.classId,
            preparesSpells: true,
            focus: 'Foco arcano',
          },
        },
        level: e.level,
      })),
    ]);
    if (combined > 0) {
      applySlots(FULL_CASTER_SLOTS[combined] ?? {});
    }
  }

  if (warlock) {
    applySlots(getSpellSlotsForClass(warlock.cls, warlock.level));
  }

  return maxCircle;
}

/**
 * Projeta um personagem construído até `character.level` para qualquer nível menor (1..level)
 * de forma pura e NÃO destrutiva — nenhuma escolha de nível superior é apagada do objeto original.
 *
 * Ideal para o fluxo estilo Pathbuilder 2e: construir até o nível 10 e jogar no nível 1,
 * subindo de nível instantaneamente quando a campanha avançar.
 */
export function projectCharacterAtLevel(
  character: Character,
  targetLevel: number,
  spellsCatalog?: Spell[]
): Character {
  const builtLevel = Math.max(1, Math.min(20, Math.floor(character.level || 1)));
  const safeLevel = Math.max(1, Math.min(builtLevel, Math.floor(targetLevel || builtLevel)));
  if (safeLevel >= builtLevel) return character;

  const fullOrder = getEffectiveLevelClassOrder(character);
  const projectedOrder = fullOrder.slice(0, safeLevel);
  const originalEntries = getEffectiveClassEntries(character);
  const originalSubclassByClass = new Map<string, string | undefined>();
  for (const e of originalEntries) {
    originalSubclassByClass.set(e.classId, e.subclassId);
  }

  // Reconstrói as classes respeitando a ordem exata tomada do nível 1 até safeLevel
  const seenOrder: string[] = [];
  const counts = new Map<string, number>();
  for (const cId of projectedOrder) {
    if (!counts.has(cId)) seenOrder.push(cId);
    counts.set(cId, (counts.get(cId) ?? 0) + 1);
  }

  const projectedEntries: MulticlassEntry[] = seenOrder
    .map((cId): MulticlassEntry | null => {
      const lvl = counts.get(cId) ?? 0;
      if (lvl <= 0) return null;
      const cls = COMPENDIUM.classes.find((c) => c.id === cId);
      const rawSub = originalSubclassByClass.get(cId);
      const subclassId =
        cls && rawSub && lvl >= cls.subclassUnlockLevel ? rawSub : undefined;
      return { classId: cId, level: lvl, subclassId };
    })
    .filter((x): x is MulticlassEntry => x !== null);

  const primaryEntry = projectedEntries[0] ?? {
    classId: character.classId,
    level: safeLevel,
    subclassId: undefined,
  };
  const primaryCls = COMPENDIUM.classes.find((c) => c.id === primaryEntry.classId);
  const species = COMPENDIUM.species.find((s) => s.id === character.speciesId);
  const background = COMPENDIUM.backgrounds.find((b) => b.id === character.backgroundId);

  const secondaryForSlots = projectedEntries
    .slice(1)
    .map((e) => {
      const c = COMPENDIUM.classes.find((x) => x.id === e.classId);
      return c ? { cls: c, level: e.level, subclassId: e.subclassId } : null;
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const requiredSlots = getRequiredFeatSlots(
    species,
    background,
    primaryCls,
    primaryEntry.level,
    secondaryForSlots,
    primaryEntry.subclassId
  );
  const validSlotIds = new Set(requiredSlots.map((s) => s.slotId));

  // Mantém apenas talentos/ASI cujos slots existem até `safeLevel`
  const projectedFeatSelections = character.featSelections.filter((sel) =>
    validSlotIds.has(sel.slotId)
  );

  // Mantém apenas rolagens manuais de PV de níveis <= safeLevel
  const projectedManualHpRolls: Record<number, number> = {};
  for (const [k, v] of Object.entries(character.manualHpRolls ?? {})) {
    const lvl = Number(k);
    if (Number.isFinite(lvl) && lvl >= 1 && lvl <= safeLevel) {
      projectedManualHpRolls[lvl] = v;
    }
  }

  // Base intermediária para consultar limites de escolhas (especialização, maestria, magias)
  const baseProjected: Character = {
    ...character,
    level: safeLevel,
    playLevel: undefined,
    classId: primaryEntry.classId,
    subclassId: primaryEntry.subclassId,
    multiclass: projectedEntries,
    levelClassOrder: projectedOrder,
    featSelections: projectedFeatSelections,
    manualHpRolls: projectedManualHpRolls,
    spentHitDice: Math.min(character.spentHitDice ?? 0, safeLevel),
  };

  // Filtra Especializações além da quantidade liberada até `safeLevel`
  const expReq = getExpertiseRequirements(baseProjected);
  const projectedExpertiseSkills =
    expReq.maxExpertise <= 0
      ? []
      : character.expertiseSkills.slice(0, expReq.maxExpertise);

  // Calcula limite de Maestrias em Arma até `safeLevel`
  const activeFeats = projectedFeatSelections
    .filter((s) => !s.isAsi)
    .map((s) => COMPENDIUM.feats.find((f) => f.id === s.featId))
    .filter((f): f is NonNullable<typeof f> => Boolean(f));
  const featEffects = getFeatMechanicalEffects(baseProjected, activeFeats);
  const maxWeaponMasteries =
    projectedEntries.reduce((maxM, e) => {
      const c = COMPENDIUM.classes.find((x) => x.id === e.classId);
      const row = c?.progression
        .filter((r) => r.level <= e.level)
        .sort((a, b) => b.level - a.level)[0];
      return Math.max(maxM, row?.weaponMasteries ?? 0);
    }, 0) + featEffects.extraWeaponMasteries;
  const projectedMasteryWeaponIds =
    maxWeaponMasteries <= 0
      ? []
      : character.masteryWeaponIds.slice(0, maxWeaponMasteries);

  // Calcula limites de conjuração (truques, preparadas e círculo máximo) até `safeLevel`
  const maxSlotCircle = getMaxSpellCircleForEntries(projectedEntries);
  const classEffects = getClassChoiceMechanicalEffects(baseProjected);
  const MAGIC_INITIATE_FEAT_IDS = new Set([
    'iniciado-em-magia-clerigo',
    'iniciado-em-magia-druida',
    'iniciado-em-magia-mago',
  ]);
  const magicInitiateCount = activeFeats.filter((f) =>
    MAGIC_INITIATE_FEAT_IDS.has(f.id)
  ).length;

  const spellEntries = projectedEntries
    .map((e) => {
      const c = COMPENDIUM.classes.find((x) => x.id === e.classId);
      return c && c.spellcasting ? { cls: c, level: e.level } : null;
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
  const thirdEntries = projectedEntries
    .map((e) => {
      const info = getThirdCasterInfo(e.subclassId, e.level);
      return info ? { third: info } : null;
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const maxCantrips =
    spellEntries.reduce((sum, e) => {
      const row = e.cls.progression
        .filter((r) => r.level <= e.level)
        .sort((a, b) => b.level - a.level)[0];
      return sum + (row?.cantripsKnown ?? 0);
    }, 0) +
    thirdEntries.reduce((sum, e) => sum + e.third.cantrips, 0) +
    classEffects.extraCantrips +
    magicInitiateCount * 2;

  const maxPreparedSpells =
    spellEntries.reduce((sum, e) => {
      const row = e.cls.progression
        .filter((r) => r.level <= e.level)
        .sort((a, b) => b.level - a.level)[0];
      return sum + (row?.preparedSpells ?? 0);
    }, 0) +
    thirdEntries.reduce((sum, e) => sum + e.third.prepared, 0) +
    magicInitiateCount;

  const catalog = spellsCatalog && spellsCatalog.length > 0 ? spellsCatalog : getCachedSpells();
  const spellById =
    catalog.length > 0 ? new Map(catalog.map((s) => [s.id, s])) : null;

  const allowPreparedSpell = (id: string): boolean => {
    if (maxPreparedSpells <= 0 || maxSlotCircle <= 0) return false;
    if (!spellById) return true;
    const sp = spellById.get(id);
    if (!sp) return true;
    return sp.level === 0 || sp.level <= maxSlotCircle;
  };

  const projectedCantrips =
    maxCantrips <= 0 ? [] : character.selectedCantripIds.slice(0, maxCantrips);
  const projectedPrepared =
    maxPreparedSpells <= 0
      ? []
      : character.preparedSpellIds
          .filter(allowPreparedSpell)
          .slice(0, maxPreparedSpells);

  // Filtra também o rastreamento por fonte de conjuração (mantém apenas fontes válidas até `safeLevel`)
  let projectedSpellSources: Character['spellSourceSelections'] = undefined;
  if (character.spellSourceSelections) {
    const validClassIds = new Set(projectedEntries.map((e) => e.classId));
    const nextSources: NonNullable<Character['spellSourceSelections']> = {};
    for (const [key, sel] of Object.entries(character.spellSourceSelections)) {
      const isFeatKey = key.startsWith('feat:');
      const isThirdKey = key.startsWith('third:');
      if (isFeatKey) {
        const slotId = key.slice(5);
        if (!validSlotIds.has(slotId)) continue;
      } else if (isThirdKey) {
        const cId = key.slice(6);
        const entry = projectedEntries.find((e) => e.classId === cId);
        if (!entry || !getThirdCasterInfo(entry.subclassId, entry.level)) continue;
      } else if (key.startsWith('class:')) {
        const cId = key.slice(6);
        if (!validClassIds.has(cId)) continue;
      }
      nextSources[key] = {
        cantripIds: maxCantrips <= 0 ? [] : sel.cantripIds.slice(0, maxCantrips),
        spellIds: sel.spellIds.filter((id) => {
          if (isFeatKey) {
            if (!spellById) return true;
            const sp = spellById.get(id);
            return !sp || sp.level <= 1;
          }
          return allowPreparedSpell(id);
        }),
      };
    }
    projectedSpellSources = nextSources;
  }

  const filterSlotRecord = (rec?: Record<number, number>): Record<number, number> => {
    const out: Record<number, number> = {};
    if (!rec) return out;
    for (const [cStr, val] of Object.entries(rec)) {
      const c = Number(cStr);
      if (Number.isFinite(c) && c >= 1 && c <= maxSlotCircle && val > 0) {
        out[c] = val;
      }
    }
    return out;
  };

  const interim: Character = {
    ...baseProjected,
    expertiseSkills: projectedExpertiseSkills,
    masteryWeaponIds: projectedMasteryWeaponIds,
    selectedCantripIds: projectedCantrips,
    preparedSpellIds: projectedPrepared,
    spellSourceSelections: projectedSpellSources,
    usedSpellSlots: filterSlotRecord(character.usedSpellSlots),
    usedPactSpellSlots: filterSlotRecord(character.usedPactSpellSlots),
    extraSpellSlots: filterSlotRecord(character.extraSpellSlots),
  };

  // Ajusta PV exibido para não exceder o máximo do nível projetado (sem alterar o PV salvo no personagem real)
  const projectedMaxHp = computeCharacter(interim).maxHp;
  if (interim.currentHp > projectedMaxHp) {
    interim.currentHp = projectedMaxHp;
  }

  return interim;
}

/**
 * Retorna o personagem pronto para exibição na ficha / combate / cartão / PDF,
 * respeitando `playLevel` quando menor que `level`.
 */
export function getDisplayCharacter(
  character: Character,
  spellsCatalog?: Spell[]
): Character {
  const playLvl = getEffectivePlayLevel(character);
  if (playLvl >= character.level) return character;
  return projectCharacterAtLevel(character, playLvl, spellsCatalog);
}

/**
 * Atualiza o nível em uso (`playLevel`) com segurança:
 * - Nunca apaga escolhas já planejadas nos níveis superiores.
 * - Se o jogador estava ferido no nível anterior e avançou (ex.: 1 -> 2), soma apenas a diferença de PV máximo.
 * - Se o jogador estava com PV cheio do nível planejado (apenas espiando nível menor), preserva o PV salvo intacto.
 * - Quando `nextLevel >= character.level`, limpa `playLevel` (undefined).
 */
export function applyPlayLevelChange(character: Character, nextLevel: number): Character {
  const built = Math.max(1, Math.min(20, Math.floor(character.level || 1)));
  const prevPlay = getEffectivePlayLevel(character);
  const clampedNext = Math.max(1, Math.min(built, Math.floor(nextLevel || built)));

  if (clampedNext === prevPlay) return character;

  const prevMax = computeCharacter(projectCharacterAtLevel(character, prevPlay)).maxHp;
  const nextMax = computeCharacter(projectCharacterAtLevel(character, clampedNext)).maxHp;

  let nextCurrentHp = character.currentHp;
  if (clampedNext > prevPlay && character.currentHp <= prevMax) {
    const delta = Math.max(0, nextMax - prevMax);
    nextCurrentHp = Math.min(nextMax, Math.max(0, character.currentHp + delta));
  }

  return {
    ...character,
    playLevel: clampedNext < built ? clampedNext : undefined,
    currentHp: nextCurrentHp,
  };
}
