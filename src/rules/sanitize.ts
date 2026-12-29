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
    classId: primary?.classId ?? raw.classId,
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
