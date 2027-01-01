import { Character, InventoryItem, SkillKey } from '../types/dnd2024';
import { COMPENDIUM } from '../data';
import { getFeatGrantSpec } from './proficiencies';
import { getEffectiveClassEntries, getEffectiveLevelClassOrder } from './multiclass';
import { getRequiredFeatSlots } from './featRules';

/** Garante compatibilidade com fichas antigas salvas no localStorage ou importadas via JSON. */
export function normalizeCharacter(raw: Character): Character {
  const defaultContainers = COMPENDIUM.defaultContainers.map((c) => ({ ...c }));
  const containers =
    Array.isArray(raw.containers) && raw.containers.length > 0 ? raw.containers : defaultContainers;
  const fallbackContainerId = containers[0]?.id ?? 'mochila';

  const normalizedItems: InventoryItem[] = Array.isArray(raw.inventoryItems)
    ? (raw.inventoryItems as Array<string | InventoryItem>).map((entry, idx) => {
        if (typeof entry === 'string') {
          const match = COMPENDIUM.gearCatalog.find(
            (g) => g.name.toLowerCase() === entry.toLowerCase()
          );
          return {
            id: `item-mig-${idx}-${entry.slice(0, 6).replace(/\s+/g, '')}`,
            name: entry,
            category: match?.category ?? 'Equipamento',
            quantity: 1,
            weightKg: match?.weightKg ?? 0.5,
            valueGp: match?.costGp ?? 0,
            containerId: fallbackContainerId === 'corpo' ? (containers[1]?.id ?? 'corpo') : fallbackContainerId,
          };
        }
        return {
          ...entry,
          quantity: Math.max(0, Number(entry.quantity) || 0),
          weightKg: Math.max(0, Number(entry.weightKg) || 0),
          valueGp: Math.max(0, Number(entry.valueGp) || 0),
          containerId: containers.some((c) => c.id === entry.containerId)
            ? entry.containerId
            : fallbackContainerId,
        };
      })
    : [];

  const effectiveEntries = getEffectiveClassEntries(raw);
  const primary = effectiveEntries[0];
  const levelClassOrder = getEffectiveLevelClassOrder({
    ...raw,
    classId: primary?.classId ?? raw.classId,
    subclassId: primary?.subclassId ?? raw.subclassId,
    multiclass: effectiveEntries,
  });

  return {
    ...raw,
    id: typeof raw.id === 'string' && raw.id.trim() ? raw.id : `char-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    updatedAt: typeof raw.updatedAt === 'string' && raw.updatedAt ? raw.updatedAt : new Date().toISOString(),
    name: typeof raw.name === 'string' ? raw.name : 'Sem nome',
    playerName: typeof raw.playerName === 'string' ? raw.playerName : '',
    alignment: typeof raw.alignment === 'string' ? raw.alignment : 'Neutro',
    level: typeof raw.level === 'number' && Number.isFinite(raw.level) ? Math.max(1, Math.min(20, Math.floor(raw.level))) : 1,
    playLevel: (() => {
      const builtLvl =
        typeof raw.level === 'number' && Number.isFinite(raw.level)
          ? Math.max(1, Math.min(20, Math.floor(raw.level)))
          : 1;
      if (typeof raw.playLevel === 'number' && Number.isFinite(raw.playLevel)) {
        const clamped = Math.max(1, Math.min(builtLvl, Math.floor(raw.playLevel)));
        return clamped < builtLvl ? clamped : undefined;
      }
      return undefined;
    })(),
    xp: typeof raw.xp === 'number' && Number.isFinite(raw.xp) ? Math.max(0, Math.floor(raw.xp)) : 0,
    notes: typeof raw.notes === 'string' ? raw.notes : '',
    backstory: typeof raw.backstory === 'string' ? raw.backstory : '',
    speciesId: typeof raw.speciesId === 'string' && raw.speciesId ? raw.speciesId : 'humano',
    backgroundId: typeof raw.backgroundId === 'string' && raw.backgroundId ? raw.backgroundId : 'soldado',
    backgroundAbilities: {
      mode: raw.backgroundAbilities?.mode === '1-1-1' ? '1-1-1' : '2-1',
      plusTwo: raw.backgroundAbilities?.plusTwo,
      plusOne: raw.backgroundAbilities?.plusOne,
    },
    classId: primary?.classId ?? (typeof raw.classId === 'string' && raw.classId ? raw.classId : 'guerreiro'),
    subclassId: primary?.subclassId ?? raw.subclassId,
    multiclass: effectiveEntries,
    levelClassOrder,
    containers,
    inventoryItems: normalizedItems,
    coins: {
      pp: Math.max(0, Math.floor(raw.coins?.pp ?? 0)),
      gp: Math.max(0, Math.floor(raw.coins?.gp ?? 0)),
      ep: Math.max(0, Math.floor(raw.coins?.ep ?? 0)),
      sp: Math.max(0, Math.floor(raw.coins?.sp ?? 0)),
      cp: Math.max(0, Math.floor(raw.coins?.cp ?? 0)),
    },
    encumbranceSettings: {
      useVariantEncumbrance: Boolean(raw.encumbranceSettings?.useVariantEncumbrance),
      countCoinWeight: raw.encumbranceSettings?.countCoinWeight !== false,
    },
    baseAbilities: {
      str: Number(raw.baseAbilities?.str) || 10,
      dex: Number(raw.baseAbilities?.dex) || 10,
      con: Number(raw.baseAbilities?.con) || 10,
      int: Number(raw.baseAbilities?.int) || 10,
      wis: Number(raw.baseAbilities?.wis) || 10,
      cha: Number(raw.baseAbilities?.cha) || 10,
    },
    hpMode: raw.hpMode === 'manual' ? 'manual' : 'average',
    manualHpRolls: raw.manualHpRolls && typeof raw.manualHpRolls === 'object' ? raw.manualHpRolls : {},
    classSkillChoices: Array.isArray(raw.classSkillChoices) ? raw.classSkillChoices : [],
    speciesSkillChoices: Array.isArray(raw.speciesSkillChoices) ? raw.speciesSkillChoices : [],
    expertiseSkills: Array.isArray(raw.expertiseSkills) ? raw.expertiseSkills : [],
    languages: Array.isArray(raw.languages) ? raw.languages : [],
    featSelections: Array.isArray(raw.featSelections) ? raw.featSelections : [],
    equippedWeaponIds: Array.isArray(raw.equippedWeaponIds) ? raw.equippedWeaponIds : [],
    masteryWeaponIds: Array.isArray(raw.masteryWeaponIds) ? raw.masteryWeaponIds : [],
    hasShield: Boolean(raw.hasShield),
    selectedCantripIds: Array.isArray(raw.selectedCantripIds) ? raw.selectedCantripIds : [],
    preparedSpellIds: Array.isArray(raw.preparedSpellIds) ? raw.preparedSpellIds : [],
    favoriteSpellIds: Array.isArray(raw.favoriteSpellIds) ? raw.favoriteSpellIds : [],
    grimoireSpellIds: Array.isArray(raw.grimoireSpellIds) ? raw.grimoireSpellIds : [],
    activeSpellModes: raw.activeSpellModes && typeof raw.activeSpellModes === 'object' ? raw.activeSpellModes : {},
    versatileTwoHanded: raw.versatileTwoHanded && typeof raw.versatileTwoHanded === 'object' ? raw.versatileTwoHanded : {},
    knownWildShapeIds: Array.isArray(raw.knownWildShapeIds) ? raw.knownWildShapeIds : [],
    artificeItemDetails: raw.artificeItemDetails && typeof raw.artificeItemDetails === 'object' ? raw.artificeItemDetails : {},
    currentHp: typeof raw.currentHp === 'number' && Number.isFinite(raw.currentHp) ? raw.currentHp : 10,
    tempHp: typeof raw.tempHp === 'number' && Number.isFinite(raw.tempHp) ? Math.max(0, raw.tempHp) : 0,
    spentHitDice: typeof raw.spentHitDice === 'number' && Number.isFinite(raw.spentHitDice) ? Math.max(0, raw.spentHitDice) : 0,
    usedSpellSlots: raw.usedSpellSlots && typeof raw.usedSpellSlots === 'object' ? raw.usedSpellSlots : {},
    usedPactSpellSlots: raw.usedPactSpellSlots && typeof raw.usedPactSpellSlots === 'object' ? raw.usedPactSpellSlots : {},
    extraSpellSlots: raw.extraSpellSlots && typeof raw.extraSpellSlots === 'object' ? raw.extraSpellSlots : {},
    resourceUses: raw.resourceUses && typeof raw.resourceUses === 'object' ? raw.resourceUses : {},
    activeToggles: raw.activeToggles && typeof raw.activeToggles === 'object' ? raw.activeToggles : {},
    heroicInspiration: Boolean(raw.heroicInspiration),
    exhaustionLevel: typeof raw.exhaustionLevel === 'number' && Number.isFinite(raw.exhaustionLevel) ? Math.max(0, Math.min(6, Math.floor(raw.exhaustionLevel))) : 0,
    conditions: Array.isArray(raw.conditions) ? raw.conditions.filter((x): x is string => typeof x === 'string') : [],
    deathSaves: {
      successes: Math.max(0, Math.min(3, Math.floor(raw.deathSaves?.successes ?? 0))),
      failures: Math.max(0, Math.min(3, Math.floor(raw.deathSaves?.failures ?? 0))),
    },
    manualAdjustments: Array.isArray(raw.manualAdjustments) ? raw.manualAdjustments : [],
    journal: Array.isArray(raw.journal) ? raw.journal : [],
    levelUpHistory: Array.isArray(raw.levelUpHistory) ? raw.levelUpHistory : [],
    featureChoices: raw.featureChoices && typeof raw.featureChoices === 'object' ? raw.featureChoices : {},
    isDraft: Boolean(raw.isDraft),
  };
}

/**
 * Limpeza automática em cascata (proveniência estrita):
 * - Remove slots de talento que deixaram de existir (ex.: saiu de Humano, baixou nível, trocou classe).
 * - Remove Especializações órfãs quando o personagem perdeu a proficiência na perícia.
 * - Retorna resumo legível do que foi revogado para feedback imediato na interface.
 */
export function sanitizeCharacterAfterChange(
  prev: Character,
  next: Character
): { character: Character; removedSummary: string[] } {
  const removedSummary: string[] = [];

  const nextSpecies = COMPENDIUM.species.find((s) => s.id === next.speciesId);
  const nextBg = COMPENDIUM.backgrounds.find((b) => b.id === next.backgroundId);
  const nextEntries = getEffectiveClassEntries(next)
    .map((e) => {
      const c = COMPENDIUM.classes.find((x) => x.id === e.classId);
      return c ? { cls: c, level: e.level, subclassId: e.subclassId } : null;
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
  const nextPrimary = nextEntries[0];
  const nextCls = nextPrimary?.cls ?? COMPENDIUM.classes.find((c) => c.id === next.classId);

  const validSlots = getRequiredFeatSlots(
    nextSpecies,
    nextBg,
    nextCls,
    nextPrimary?.level ?? next.level,
    nextEntries.slice(1),
    nextPrimary?.subclassId
  );
  const validSlotIds = new Set(validSlots.map((s) => s.slotId));

  const skillLabel = (sk: SkillKey) => COMPENDIUM.skills.find((d) => d.key === sk)?.label ?? sk;

  // Detecta escolhas de talentos que foram removidas ou substituídas
  const nextFeatBySlot = new Map(
    next.featSelections.filter((f) => validSlotIds.has(f.slotId)).map((f) => [f.slotId, f])
  );
  for (const oldSel of prev.featSelections) {
    if (oldSel.isAsi || !oldSel.featId) continue;
    const newSel = nextFeatBySlot.get(oldSel.slotId);
    const featName = COMPENDIUM.feats.find((f) => f.id === oldSel.featId)?.name ?? oldSel.featId;
    const wasRemovedOrReplaced = !newSel || newSel.isAsi || newSel.featId !== oldSel.featId;

    if (wasRemovedOrReplaced) {
      const lostParts: string[] = [];
      if (oldSel.chosenSkills && oldSel.chosenSkills.length > 0) {
        lostParts.push(`perícias: ${oldSel.chosenSkills.map(skillLabel).join(', ')}`);
      }
      if (oldSel.chosenTools && oldSel.chosenTools.length > 0) {
        lostParts.push(`ferramentas: ${oldSel.chosenTools.join(', ')}`);
      }
      if (oldSel.chosenExpertiseSkills && oldSel.chosenExpertiseSkills.length > 0) {
        lostParts.push(`especialização: ${oldSel.chosenExpertiseSkills.map(skillLabel).join(', ')}`);
      }
      if (lostParts.length > 0) {
        removedSummary.push(`Removido de ${featName}: ${lostParts.join(' · ')}`);
      }
    }
  }

  const prunedFeatSelections = next.featSelections.filter((f) => validSlotIds.has(f.slotId));

  // Deduplicação em cascata por precedência (estilo Pathbuilder 2e):
  // Antecedente (fixo) -> Classe -> Espécie -> Talentos (por nível crescente).
  // Se uma escolha anterior passa a conceder uma perícia já pega depois, a posterior é
  // removida e o slot fica aberto para nova escolha.
  const claimedSkills = new Set<SkillKey>();
  nextBg?.skillProficiencies.forEach((sk) => claimedSkills.add(sk));

  const keptClassSkills: SkillKey[] = [];
  const droppedClassSkills: SkillKey[] = [];
  for (const sk of next.classSkillChoices) {
    if (claimedSkills.has(sk)) {
      droppedClassSkills.push(sk);
    } else {
      claimedSkills.add(sk);
      keptClassSkills.push(sk);
    }
  }
  if (droppedClassSkills.length > 0) {
    const uniqueDropped = Array.from(new Set(droppedClassSkills));
    removedSummary.push(
      `Perícia de classe removida (já concedida pelo Antecedente): ${uniqueDropped.map(skillLabel).join(', ')} — escolha outra opção.`
    );
  }

  const keptSpeciesSkills: SkillKey[] = [];
  const droppedSpeciesSkills: SkillKey[] = [];
  if (nextSpecies?.extraSkillChoiceCount) {
    for (const sk of next.speciesSkillChoices) {
      if (claimedSkills.has(sk)) {
        droppedSpeciesSkills.push(sk);
      } else {
        claimedSkills.add(sk);
        keptSpeciesSkills.push(sk);
      }
    }
  } else {
    keptSpeciesSkills.push(...next.speciesSkillChoices);
  }
  if (droppedSpeciesSkills.length > 0) {
    const uniqueDropped = Array.from(new Set(droppedSpeciesSkills));
    removedSummary.push(
      `Perícia de espécie removida (conflito com escolha anterior): ${uniqueDropped.map(skillLabel).join(', ')} — escolha outra opção.`
    );
  }

  // Deduplica perícias escolhidas em talentos posteriores (exceto modos que promovem para Especialização)
  const featOrder = prunedFeatSelections
    .map((sel, index) => ({ sel, index }))
    .sort((a, b) => a.sel.levelAcquired - b.sel.levelAcquired || a.index - b.index);
  const dedupedFeatSelections = [...prunedFeatSelections];
  for (const { sel, index } of featOrder) {
    if (sel.isAsi || !sel.featId || !sel.chosenSkills?.length) continue;
    const spec = getFeatGrantSpec(sel.featId);
    if (spec?.mode === 'skill_or_upgrade_expertise') {
      sel.chosenSkills.forEach((sk) => claimedSkills.add(sk));
      continue;
    }
    const kept: SkillKey[] = [];
    const dropped: SkillKey[] = [];
    for (const sk of sel.chosenSkills) {
      if (claimedSkills.has(sk)) {
        dropped.push(sk);
      } else {
        claimedSkills.add(sk);
        kept.push(sk);
      }
    }
    if (dropped.length > 0) {
      const featName = COMPENDIUM.feats.find((f) => f.id === sel.featId)?.name ?? sel.featId;
      const uniqueDropped = Array.from(new Set(dropped));
      removedSummary.push(
        `Perícia removida de ${featName} (Nv. ${sel.levelAcquired}) por conflito: ${uniqueDropped.map(skillLabel).join(', ')} — escolha outra opção.`
      );
      dedupedFeatSelections[index] = { ...sel, chosenSkills: kept };
    }
  }

  // Calcula proficiências efetivas após a mudança e deduplicação
  const provisional: Character = {
    ...next,
    classSkillChoices: keptClassSkills,
    speciesSkillChoices: keptSpeciesSkills,
    featSelections: dedupedFeatSelections,
  };
  const effectiveProfs = new Set<SkillKey>();
  nextBg?.skillProficiencies.forEach((sk) => effectiveProfs.add(sk));
  provisional.classSkillChoices.forEach((sk) => effectiveProfs.add(sk));
  if (nextSpecies?.extraSkillChoiceCount) {
    provisional.speciesSkillChoices.forEach((sk) => effectiveProfs.add(sk));
  }
  for (const sel of dedupedFeatSelections) {
    if (sel.isAsi || !sel.featId) continue;
    const spec = getFeatGrantSpec(sel.featId);
    if (spec?.grantsAllSkills) {
      COMPENDIUM.skills.forEach((d) => effectiveProfs.add(d.key));
    }
    sel.chosenSkills?.forEach((sk) => effectiveProfs.add(sk));
  }

  // Remove Especialização órfã (se perdeu a proficiência que a sustentava)
  const keptExpertise = provisional.expertiseSkills.filter((sk) => effectiveProfs.has(sk));
  const droppedExpertise = provisional.expertiseSkills.filter((sk) => !effectiveProfs.has(sk));
  if (droppedExpertise.length > 0) {
    removedSummary.push(`Especialização removida por falta de proficiência: ${droppedExpertise.map(skillLabel).join(', ')}`);
  }

  const cleanedFeatSelections = dedupedFeatSelections.map((sel) => {
    if (sel.isAsi || !sel.chosenExpertiseSkills?.length) return sel;
    const kept = sel.chosenExpertiseSkills.filter((sk) => effectiveProfs.has(sk));
    const dropped = sel.chosenExpertiseSkills.filter((sk) => !effectiveProfs.has(sk));
    if (dropped.length === 0) return sel;
    const featName = COMPENDIUM.feats.find((f) => f.id === sel.featId)?.name ?? sel.featId;
    removedSummary.push(
      `Especialização removida de ${featName} (Nv. ${sel.levelAcquired}) por falta de proficiência: ${dropped.map(skillLabel).join(', ')}`
    );
    return { ...sel, chosenExpertiseSkills: kept };
  });

  return {
    character: {
      ...provisional,
      expertiseSkills: keptExpertise,
      featSelections: cleanedFeatSelections,
    },
    removedSummary,
  };
}
