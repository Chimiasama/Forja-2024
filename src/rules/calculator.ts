import {
  AbilityKey,
  Background,
  Character,
  CharacterClass,
  CharacterFeatSelection,
  CoinKey,
  Coins,
  ComputedCharacter,
  ComputedEncumbrance,
  ComputedWeaponAttack,
  EncumbranceStatus,
  Feat,
  InventoryItem,
  ManualAdjustment,
  ManualAdjustmentStat,
  RolledAbilityEntry,
  RollLogEntry,
  SizeOption,
  SkillKey,
  Species,
  ValidationIssue,
  WeaponMasteryProperty,
} from '../types/dnd2024';
import { COMPENDIUM } from '../data';
import { getFeatGrantProgress, getFeatGrantSpec } from './proficiencies';
import { getLanguageRequirements } from './languages';
import { getExpertiseRequirements } from './expertise';
import {
  getClassChoiceIssues,
  getClassChoiceMechanicalEffects,
} from './classChoices';
import { getSpeciesMechanicalEffects } from './speciesEffects';
import { getActiveArtificerItemEffects, getFeatMechanicalEffects } from './featEffects';
import { getBackgroundDuplicateSkills, getResolvedBackgroundTools } from './backgroundChoices';
import {
  MULTICLASS_PROFICIENCIES,
  checkMulticlassPrereq,
  getEffectiveClassEntries,
  getEffectiveLevelClassOrder,
  getHitDicePool,
  getMulticlassSpellcastingLevel,
  getThirdCasterInfo,
} from './multiclass';

import {
  calculateCoinCount,
  calculateCoinWeightKg,
  coinsToCp,
  coinsToGp,
  roundGp,
  roundKg,
} from './currency';

export {
  COIN_ORDER,
  COIN_META,
  roundKg,
  roundGp,
  formatKg,
  formatGp,
  coinsToCp,
  coinsToGp,
  calculateCoinCount,
  calculateCoinWeightKg,
  consolidateCoins,
  applyCoinTransaction,
} from './currency';

export {
  rollAbilityPool4d6,
  resolveEffectiveRollMode,
  getConcentrationDc,
  getConditionRollModifiers,
  rollDice,
  rollDamageExpression,
  rollWeaponDamageWithExtras,
  formatDamageFormula,
  type DamageExtraDieInput,
  type RollKind,
} from './dice';

export {
  createBlankCharacter,
  createEmptyDraftCharacter,
  createSeedCharacters,
} from './characterFactories';

import {
  ABILITY_LABELS,
  ABILITY_ORDER,
  FULL_CASTER_SLOTS,
  POINT_BUY_BUDGET,
  POINT_BUY_COSTS,
  STANDARD_ARRAY,
  WEAPON_MASTERY_DESCRIPTIONS,
  calculatePointBuySpent,
  isValidStandardArray,
} from './constants';
import {
  buildFeatSelectionForSlot,
  getRequiredFeatSlots,
  isFeatEligible,
} from './featRules';
import { normalizeCharacter, sanitizeCharacterAfterChange } from './sanitize';

export {
  ABILITY_LABELS,
  ABILITY_ORDER,
  FULL_CASTER_SLOTS,
  POINT_BUY_BUDGET,
  POINT_BUY_COSTS,
  STANDARD_ARRAY,
  WEAPON_MASTERY_DESCRIPTIONS,
  calculatePointBuySpent,
  isValidStandardArray,
  buildFeatSelectionForSlot,
  getRequiredFeatSlots,
  isFeatEligible,
  normalizeCharacter,
  sanitizeCharacterAfterChange,
};

const SIZE_CAPACITY_MULTIPLIER: Record<SizeOption, number> = {
  Pequeno: 1,
  Médio: 1,
  Grande: 2,
};

export function sumManualAdjustments(
  character: Character,
  stat: ManualAdjustmentStat
): { total: number; items: ManualAdjustment[] } {
  const items = (character.manualAdjustments ?? []).filter((a) => a.stat === stat);
  const total = items.reduce((sum, a) => sum + (Number.isFinite(a.value) ? a.value : 0), 0);
  return { total, items };
}

export function getProficiencyBonus(level: number): number {
  const safe = Math.max(1, Math.min(20, level));
  return Math.floor((safe - 1) / 4) + 2;
}

export function getAbilityModifier(score: number): number {
  return Math.floor((score - 10) / 2);
}

export function formatModifier(mod: number): string {
  return mod >= 0 ? `+${mod}` : `${mod}`;
}

export function feetToMeters(feet: number): number {
  return Math.round((feet * 0.3) * 10) / 10;
}

export function getSpellSlotsForClass(cls: CharacterClass, level: number): Record<number, number> {
  if (!cls.spellcasting) return {};
  const { casterType } = cls.spellcasting;
  if (casterType === 'full') return { ...(FULL_CASTER_SLOTS[level] ?? {}) };
  if (casterType === 'half') {
    const effective = Math.ceil(level / 2);
    return { ...(FULL_CASTER_SLOTS[effective] ?? {}) };
  }
  if (casterType === 'third') {
    const effective = Math.ceil(level / 3);
    return effective > 0 ? { ...(FULL_CASTER_SLOTS[effective] ?? {}) } : {};
  }
  if (casterType === 'pact') {
    if (level <= 1) return { 1: 1 };
    if (level === 2) return { 1: 2 };
    if (level <= 4) return { 2: 2 };
    if (level <= 6) return { 3: 2 };
    if (level <= 8) return { 4: 2 };
    if (level <= 10) return { 5: 2 };
    if (level <= 16) return { 5: 3 };
    return { 5: 4 };
  }
  return {};
}

export function computeCharacter(character: Character): ComputedCharacter {
  const species = COMPENDIUM.species.find((s) => s.id === character.speciesId);
  const background = COMPENDIUM.backgrounds.find((b) => b.id === character.backgroundId);

  const rawEntries = getEffectiveClassEntries(character);
  const resolvedEntries = rawEntries
    .map((e) => {
      const foundCls = COMPENDIUM.classes.find((c) => c.id === e.classId);
      if (!foundCls) return null;
      const foundSub = foundCls.subclasses.find((sc) => sc.id === e.subclassId);
      return { ...e, cls: foundCls, subclass: foundSub };
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const primaryEntry = resolvedEntries[0];
  const secondaryEntries = resolvedEntries.slice(1);
  const isMulticlass = resolvedEntries.length > 1;
  const cls = primaryEntry?.cls ?? COMPENDIUM.classes.find((c) => c.id === character.classId);
  const subclass = primaryEntry?.subclass ?? cls?.subclasses.find((sc) => sc.id === character.subclassId);
  const classLevelOf = (id: string) => resolvedEntries.find((e) => e.cls.id === id)?.level ?? 0;
  const hasSubclass = (cId: string, scId: string) =>
    resolvedEntries.some((e) => e.cls.id === cId && e.subclass?.id === scId && e.level >= e.cls.subclassUnlockLevel);

  const classLevels: ComputedCharacter['classLevels'] = resolvedEntries.map((e) => ({
    classId: e.cls.id,
    className: e.cls.name,
    level: e.level,
    hitDie: e.cls.hitDie,
    subclassId: e.subclass?.id,
    subclassName: e.subclass?.name,
  }));
  const hitDicePool = getHitDicePool(resolvedEntries.map((e) => ({ cls: e.cls, level: e.level })));
  const levelClassOrder = getEffectiveLevelClassOrder(character);

  const pb = getProficiencyBonus(character.level);
  const classEffects = getClassChoiceMechanicalEffects(character);
  const speciesEffects = getSpeciesMechanicalEffects(character);
  const requiredFeatSlots = getRequiredFeatSlots(
    species,
    background,
    cls,
    primaryEntry?.level ?? character.level,
    secondaryEntries.map((e) => ({ cls: e.cls, level: e.level, subclassId: e.subclass?.id })),
    primaryEntry?.subclass?.id
  );
  const validSlotIds = new Set(requiredFeatSlots.map((s) => s.slotId));

  // Calcula bônus do Antecedente (2024: +2/+1 ou +1/+1/+1 nos 3 atributos do antecedente)
  const bgBonus: Record<AbilityKey, number> = { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 };
  if (background) {
    const allowed = new Set(background.allowedAbilities);
    if (character.backgroundAbilities.mode === '1-1-1') {
      background.allowedAbilities.forEach((key) => {
        bgBonus[key] += 1;
      });
    } else {
      const { plusTwo, plusOne } = character.backgroundAbilities;
      if (plusTwo && allowed.has(plusTwo)) bgBonus[plusTwo] += 2;
      if (plusOne && allowed.has(plusOne) && plusOne !== plusTwo) bgBonus[plusOne] += 1;
    }
  }

  // Talentos ativos
  const featBonus: Record<AbilityKey, number> = { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 };
  const abilityCaps: Record<AbilityKey, number> = { str: 20, dex: 20, con: 20, int: 20, wis: 20, cha: 20 };
  const activeFeats: Feat[] = [];

  for (const sel of character.featSelections) {
    if (!validSlotIds.has(sel.slotId)) continue;
    if (sel.isAsi && sel.asiIncreases) {
      sel.asiIncreases.forEach((k) => {
        featBonus[k] += 1;
      });
      continue;
    }
    const feat = COMPENDIUM.feats.find((f) => f.id === sel.featId);
    if (!feat) continue;
    activeFeats.push(feat);
    if (feat.abilityCap && feat.abilityCap > 20) {
      if (sel.chosenAbility) {
        abilityCaps[sel.chosenAbility] = Math.max(abilityCaps[sel.chosenAbility], feat.abilityCap);
      }
    }
    if (feat.abilityBonusAmount && sel.chosenAbility) {
      featBonus[sel.chosenAbility] += feat.abilityBonusAmount;
    }
  }
  const featEffects = getFeatMechanicalEffects(character, activeFeats);
  const artEffects = getActiveArtificerItemEffects(character);

  // Atributos finais e modificadores
  const abilities: Record<AbilityKey, number> = { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 };
  const abilityModifiers: Record<AbilityKey, number> = { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 };
  const abilityBreakdown: ComputedCharacter['abilityBreakdown'] = {
    str: { base: 10, background: 0, feats: 0, cap: 20 },
    dex: { base: 10, background: 0, feats: 0, cap: 20 },
    con: { base: 10, background: 0, feats: 0, cap: 20 },
    int: { base: 10, background: 0, feats: 0, cap: 20 },
    wis: { base: 10, background: 0, feats: 0, cap: 20 },
    cha: { base: 10, background: 0, feats: 0, cap: 20 },
  };

  ABILITY_ORDER.forEach((key) => {
    const base = character.baseAbilities[key] ?? 10;
    const cap = abilityCaps[key];
    const total = Math.min(cap, Math.max(1, base + bgBonus[key] + featBonus[key]));
    abilities[key] = total;
    abilityModifiers[key] = getAbilityModifier(total);
    abilityBreakdown[key] = { base, background: bgBonus[key], feats: featBonus[key], cap };
  });

  // Exaustão 2024: -2 em todos os Testes de D20 por nível, -5 pés (1,5 m) de deslocamento por nível
  const rawExhaustion = Math.max(0, Math.min(6, character.exhaustionLevel ?? 0));
  const hasExhaustionFlag = (character.conditions ?? []).includes('exaustao');
  const exhaustionLevel = rawExhaustion > 0 ? rawExhaustion : hasExhaustionFlag ? 1 : 0;
  const exhaustionPenalty = exhaustionLevel * 2;
  const exhaustionSpeedPenaltyFeet = exhaustionLevel * 5;

  // Salvaguardas (inclui Resiliente no atributo escolhido e bônus de subclasse)
  const saveProfs = new Set<AbilityKey>(cls?.savingThrowProficiencies ?? []);
  classEffects.extraSavingThrows.forEach((k) => saveProfs.add(k));
  for (const sel of character.featSelections) {
    if (!validSlotIds.has(sel.slotId) || sel.isAsi) continue;
    if (sel.featId === 'resiliente' && sel.chosenAbility) {
      saveProfs.add(sel.chosenAbility);
    }
  }
  const savingThrows = {} as ComputedCharacter['savingThrows'];
  ABILITY_ORDER.forEach((key) => {
    const proficient = saveProfs.has(key);
    savingThrows[key] = {
      proficient,
      modifier: abilityModifiers[key] + (proficient ? pb : 0) + artEffects.saveBonus - exhaustionPenalty,
    };
  });

  // Proficiências em Perícias, Ferramentas e Especialização (derivadas 100% de fontes ativas com rastreamento)
  const skillProficiencies = new Set<SkillKey>();
  const skillSources: Partial<Record<SkillKey, string[]>> = {};
  const addSkillSource = (sk: SkillKey, source: string) => {
    skillProficiencies.add(sk);
    const list = skillSources[sk] ?? [];
    if (!list.includes(source)) {
      skillSources[sk] = [...list, source];
    }
  };

  if (background) {
    background.skillProficiencies.forEach((sk) => addSkillSource(sk, `Antecedente (${background.name})`));
  }
  if (cls) {
    character.classSkillChoices.forEach((sk) => addSkillSource(sk, `Classe (${cls.name})`));
  }
  if (species && species.extraSkillChoiceCount) {
    character.speciesSkillChoices.forEach((sk) => addSkillSource(sk, `Espécie (${species.name})`));
  }
  classEffects.extraSkills.forEach(({ skill, source }) => addSkillSource(skill, source));
  speciesEffects.extraSkills.forEach(({ skill, source }) => addSkillSource(skill, source));

  const toolMap = new Map<string, string[]>();
  const addToolSource = (toolName: string, source: string) => {
    const clean = toolName.trim();
    if (!clean) return;
    const list = toolMap.get(clean) ?? [];
    if (!list.includes(source)) {
      toolMap.set(clean, [...list, source]);
    }
  };
  if (cls) {
    cls.toolProficiencies.forEach((t) => addToolSource(t, `Classe (${cls.name})`));
  }
  for (const sec of secondaryEntries) {
    const mcProf = MULTICLASS_PROFICIENCIES[sec.cls.id];
    mcProf?.tools.forEach((t) => addToolSource(t, `Multiclasse (${sec.cls.name})`));
  }
  if (background) {
    getResolvedBackgroundTools(character).forEach((t) =>
      addToolSource(t, `Antecedente (${background.name})`)
    );
  }
  classEffects.extraTools.forEach(({ tool, source }) => addToolSource(tool, source));
  speciesEffects.extraTools.forEach(({ tool, source }) => addToolSource(tool, source));
  featEffects.extraTools.forEach((tool) => addToolSource(tool, 'Talento'));

  const expertiseSet = new Set<SkillKey>();
  const expertiseSources: Partial<Record<SkillKey, string[]>> = {};
  const addExpertiseSource = (sk: SkillKey, source: string) => {
    expertiseSet.add(sk);
    const list = expertiseSources[sk] ?? [];
    if (!list.includes(source)) {
      expertiseSources[sk] = [...list, source];
    }
  };

  // Primeiro: soma todas as perícias e ferramentas de talentos ativos válidos
  const nonUpgradeSkillCounts = new Map<SkillKey, number>();
  const bumpNonUpgrade = (sk: SkillKey) => {
    nonUpgradeSkillCounts.set(sk, (nonUpgradeSkillCounts.get(sk) ?? 0) + 1);
  };
  background?.skillProficiencies.forEach(bumpNonUpgrade);
  character.classSkillChoices.forEach(bumpNonUpgrade);
  if (species?.extraSkillChoiceCount) {
    character.speciesSkillChoices.forEach(bumpNonUpgrade);
  }

  for (const sel of character.featSelections) {
    if (!validSlotIds.has(sel.slotId) || sel.isAsi) continue;
    const feat = COMPENDIUM.feats.find((f) => f.id === sel.featId);
    if (!feat) continue;
    const spec = getFeatGrantSpec(feat.id);
    const srcLabel = `Talento (${feat.name})`;

    if (spec?.fixedTools) {
      spec.fixedTools.forEach((t) => addToolSource(t, srcLabel));
    }
    if (spec?.grantsAllSkills) {
      COMPENDIUM.skills.forEach((skDef) => {
        addSkillSource(skDef.key, srcLabel);
        bumpNonUpgrade(skDef.key);
      });
    }
    if (sel.chosenSkills) {
      sel.chosenSkills.forEach((sk) => {
        addSkillSource(sk, srcLabel);
        if (spec?.mode !== 'skill_or_upgrade_expertise') {
          bumpNonUpgrade(sk);
        }
      });
    }
    if (sel.chosenTools) {
      sel.chosenTools.forEach((t) => addToolSource(t, srcLabel));
    }
  }

  // Segundo: Especialização (da classe, de talentos diretos, e upgrades automáticos de Analítico / Mente Aguçada)
  character.expertiseSkills.forEach((sk) => {
    if (skillProficiencies.has(sk)) {
      addExpertiseSource(sk, `Classe (${cls?.name ?? 'Especialização'})`);
    }
  });
  classEffects.extraExpertise.forEach(({ skill, source }) => {
    if (skillProficiencies.has(skill)) {
      addExpertiseSource(skill, source);
    }
  });
  for (const sel of character.featSelections) {
    if (!validSlotIds.has(sel.slotId) || sel.isAsi) continue;
    const feat = COMPENDIUM.feats.find((f) => f.id === sel.featId);
    if (!feat) continue;
    const spec = getFeatGrantSpec(feat.id);
    const srcLabel = `Talento (${feat.name})`;
    if (sel.chosenExpertiseSkills) {
      sel.chosenExpertiseSkills.forEach((sk) => {
        if (skillProficiencies.has(sk)) {
          addExpertiseSource(sk, srcLabel);
        }
      });
    }
    // Analítico e Mente Aguçada: se já tinha proficiência por outra fonte, sobe automaticamente para Especialização
    if (spec?.mode === 'skill_or_upgrade_expertise' && sel.chosenSkills) {
      sel.chosenSkills.forEach((sk) => {
        if ((nonUpgradeSkillCounts.get(sk) ?? 0) > 0) {
          addExpertiseSource(sk, srcLabel);
        }
      });
    }
  }

  const toolProficiencies = Array.from(toolMap.entries()).map(([name, sources]) => ({
    name,
    sources,
  }));

  const skills = {} as ComputedCharacter['skills'];
  for (const skDef of COMPENDIUM.skills) {
    const proficient = skillProficiencies.has(skDef.key);
    const expertise = proficient && expertiseSet.has(skDef.key);
    const extraSkillBonus = (classEffects.skillAbilityBonuses[skDef.key] ?? []).reduce(
      (sum, entry) => sum + (entry.minOne ? Math.max(1, abilityModifiers[entry.ability]) : abilityModifiers[entry.ability]),
      0
    );
    const baseMod = abilityModifiers[skDef.ability] + (expertise ? pb * 2 : proficient ? pb : 0) + extraSkillBonus;
    const modifier = baseMod - exhaustionPenalty;
    skills[skDef.key] = {
      proficient,
      expertise,
      modifier,
      passive: 10 + baseMod - exhaustionPenalty,
    };
  }

  // Pontos de Vida (PV) — soma o Dado de Vida específico de cada classe em cada nível
  const hitDie = cls?.hitDie ?? 8;
  const conMod = abilityModifiers.con;
  const speciesHpBonus = (species?.bonusHpPerLevel ?? 0) * character.level;
  const featHpBonus = activeFeats.reduce((sum, f) => sum + (f.grantsBonusHpPerLevel ?? 0) * character.level, 0);
  let baseHp = hitDie + conMod;
  for (let lvl = 2; lvl <= character.level; lvl += 1) {
    const lvlClsId = levelClassOrder[lvl - 1] ?? cls?.id;
    const lvlCls = COMPENDIUM.classes.find((c) => c.id === lvlClsId) ?? cls;
    const lvlHitDie = lvlCls?.hitDie ?? hitDie;
    const lvlAvgGain = Math.floor(lvlHitDie / 2) + 1;
    const dieGain =
      character.hpMode === 'manual' && character.manualHpRolls[lvl]
        ? character.manualHpRolls[lvl]
        : lvlAvgGain;
    baseHp += Math.max(1, dieGain + conMod);
  }
  // Bônus de PV de Subclasse: Feitiçaria Dracônica (nível 3+ de Feiticeiro: +1 por nível de Feiticeiro)
  const sorcLevel = classLevelOf('feiticeiro');
  const draconicHpBonus =
    hasSubclass('feiticeiro', 'feiticaria-draconica') && sorcLevel >= 3 ? sorcLevel : 0;
  // Dádiva da Fortitude (Cap. 5 p. 210): +40 PV máximos
  const epicFortitudeHpBonus = activeFeats.some((f) => f.id === 'dadiva-da-fortitude') ? 40 : 0;
  const manualHpAdj = sumManualAdjustments(character, 'hpMax').total;
  const maxHp = Math.max(
    1,
    baseHp + speciesHpBonus + featHpBonus + draconicHpBonus + epicFortitudeHpBonus + manualHpAdj
  );

  // Treinamento com Armaduras e Escudo (Cap. 6 p. 219 / Apêndice C p. 376 + Multiclasse p. 45 + Escolhas de Classe/Subclasse)
  const armorTrainingSet = new Set<string>(cls?.armorTraining ?? []);
  for (const sec of secondaryEntries) {
    MULTICLASS_PROFICIENCIES[sec.cls.id]?.armor.forEach((a) => armorTrainingSet.add(a));
  }
  classEffects.extraArmorTraining.forEach((a) => armorTrainingSet.add(a));
  speciesEffects.extraArmorTraining.forEach((a) => armorTrainingSet.add(a));
  const armor = COMPENDIUM.armors.find((a) => a.id === character.equippedArmorId && a.category !== 'Escudo');
  const hasArmorTraining = (cat: 'Leve' | 'Média' | 'Pesada' | 'Escudo'): boolean => {
    if (cat === 'Leve') {
      return armorTrainingSet.has('Leves') || activeFeats.some((f) => f.id === 'especialista-em-armaduras-leves');
    }
    if (cat === 'Média') {
      return armorTrainingSet.has('Médias') || activeFeats.some((f) => f.id === 'especialista-em-armaduras-medias');
    }
    if (cat === 'Pesada') {
      return armorTrainingSet.has('Pesadas') || activeFeats.some((f) => f.id === 'especialista-em-armaduras-pesadas');
    }
    return armorTrainingSet.has('Escudos') || activeFeats.some((f) => f.id === 'especialista-em-armaduras-leves');
  };
  const armorProficiencyMissing = Boolean(armor && !hasArmorTraining(armor.category));
  const shieldProficiencyMissing = Boolean(character.hasShield && !hasArmorTraining('Escudo'));
  const hasMediumArmorMaster = activeFeats.some((f) => f.id === 'mestre-em-armaduras-medias');

  // Classe de Armadura (CA) — inclui Defesas sem Armadura oficiais D&D 2024
  let armorClass = 10 + abilityModifiers.dex;
  let armorClassFormula = `10 + DES (${formatModifier(abilityModifiers.dex)})`;
  let armorClassAlternatives: { ac: number; formula: string }[] | undefined;
  let unarmoredAcWinner: string | undefined;

  if (armor) {
    const effectiveDexCap =
      armor.category === 'Média' && hasMediumArmorMaster && abilities.dex >= 16
        ? 3
        : armor.dexCap;
    const dexPart = armor.addDex
      ? effectiveDexCap !== undefined
        ? Math.min(effectiveDexCap, abilityModifiers.dex)
        : abilityModifiers.dex
      : 0;
    armorClass = armor.baseAc + dexPart;
    armorClassFormula = `${armor.name} (${armor.baseAc})${
      armor.addDex ? ` + DES (${formatModifier(dexPart)})` : ''
    }`;
  } else {
    // Escolhe o maior cálculo base sem armadura (regra Apêndice C: não se acumula fórmulas base)
    const candidates: { ac: number; formula: string }[] = [
      { ac: 10 + abilityModifiers.dex, formula: `10 + DES (${formatModifier(abilityModifiers.dex)})` },
    ];
    if (classLevelOf('barbaro') >= 1) {
      candidates.push({
        ac: 10 + abilityModifiers.dex + abilityModifiers.con,
        formula: `Defesa sem Armadura (Bárbaro): 10 + DES (${formatModifier(abilityModifiers.dex)}) + CON (${formatModifier(abilityModifiers.con)})`,
      });
    }
    if (classLevelOf('monge') >= 1 && !character.hasShield) {
      candidates.push({
        ac: 10 + abilityModifiers.dex + abilityModifiers.wis,
        formula: `Defesa sem Armadura (Monge): 10 + DES (${formatModifier(abilityModifiers.dex)}) + SAB (${formatModifier(abilityModifiers.wis)})`,
      });
    }
    if (hasSubclass('feiticeiro', 'feiticaria-draconica')) {
      candidates.push({
        ac: 10 + abilityModifiers.dex + abilityModifiers.cha,
        formula: `Resiliência Dracônica: 10 + DES (${formatModifier(abilityModifiers.dex)}) + CAR (${formatModifier(abilityModifiers.cha)})`,
      });
    }
    if (hasSubclass('bardo', 'colegio-danca') && !character.hasShield) {
      candidates.push({
        ac: 10 + abilityModifiers.dex + abilityModifiers.cha,
        formula: `Defesa sem Armadura (Dança): 10 + DES (${formatModifier(abilityModifiers.dex)}) + CAR (${formatModifier(abilityModifiers.cha)})`,
      });
    }
    if (classEffects.extraUnarmoredAcFormula) {
      const ab = classEffects.extraUnarmoredAcFormula.ability;
      candidates.push({
        ac: 10 + abilityModifiers.dex + abilityModifiers[ab],
        formula: `${classEffects.extraUnarmoredAcFormula.label}: 10 + DES (${formatModifier(abilityModifiers.dex)}) + ${ABILITY_LABELS[ab].short} (${formatModifier(abilityModifiers[ab])})`,
      });
    }
    for (const nat of [
      ...classEffects.extraNaturalAcFormulas,
      ...speciesEffects.extraNaturalAcFormulas,
      ...featEffects.extraNaturalAcFormulas,
    ]) {
      candidates.push({
        ac: nat.base + abilityModifiers.dex,
        formula: `${nat.label}: ${nat.base} + DES (${formatModifier(abilityModifiers.dex)})`,
      });
    }
    if (character.activeToggles?.['ca-armadura-arcana']) {
      candidates.push({
        ac: 13 + abilityModifiers.dex,
        formula: `Armadura Arcana: 13 + DES (${formatModifier(abilityModifiers.dex)})`,
      });
    }
    const best = candidates.reduce((a, b) => (b.ac > a.ac ? b : a));
    armorClass = best.ac;
    armorClassFormula = best.formula;
    if (candidates.length > 1) {
      armorClassAlternatives = candidates.filter((c) => c !== best);
      unarmoredAcWinner = best.formula;
    }
  }
  if (character.hasShield && !shieldProficiencyMissing) {
    armorClass += 2;
    armorClassFormula += ' + Escudo (+2)';
  }
  const defenseBonus = activeFeats.reduce((sum, f) => sum + (f.grantsDefenseAcBonus ?? 0), 0);
  if (defenseBonus > 0 && armor) {
    armorClass += defenseBonus;
    armorClassFormula += ` + Defesa (+${defenseBonus})`;
  }
  for (const b of [
    ...classEffects.extraAcBonuses,
    ...speciesEffects.extraAcBonuses,
    ...featEffects.extraAcBonuses,
    ...artEffects.acBonuses,
  ]) {
    if (b.value !== 0) {
      armorClass += b.value;
      armorClassFormula += ` + ${b.label} (${formatModifier(b.value)})`;
    }
  }
  // Itens mágicos com bônus de CA (sintonizados ou armadura/escudo equipado)
  for (const it of character.inventoryItems ?? []) {
    if (!it.magicAcBonus || it.magicAcBonus === 0) continue;
    const isEquippedArmorOrShield =
      (it.category === 'Armadura' && it.catalogRefId === character.equippedArmorId) ||
      (it.category === 'Escudo' && character.hasShield);
    if (it.attuned || isEquippedArmorOrShield) {
      armorClass += it.magicAcBonus;
      armorClassFormula += ` + ${it.name} (${formatModifier(it.magicAcBonus)})`;
    }
  }
  // Efeitos mágicos de CA ativáveis pelo jogador (D&D 2024)
  if (character.activeToggles?.['ca-escudo-da-fe']) {
    armorClass += 2;
    armorClassFormula += ' + Escudo da Fé (+2)';
  }
  if (character.activeToggles?.['ca-escudo-arcano']) {
    armorClass += 5;
    armorClassFormula += ' + Égide (+5)';
  }
  if (character.activeToggles?.['ca-velocidade']) {
    armorClass += 2;
    armorClassFormula += ' + Velocidade (+2)';
  }
  if (character.activeToggles?.['ca-cobertura-34']) {
    armorClass += 5;
    armorClassFormula += ' + Cobertura 3/4 (+5)';
  } else if (character.activeToggles?.['ca-cobertura-parcial']) {
    armorClass += 2;
    armorClassFormula += ' + Cobertura Parcial (+2)';
  }
  const manualCaAdj = sumManualAdjustments(character, 'ca');
  if (manualCaAdj.total !== 0) {
    armorClass += manualCaAdj.total;
    armorClassFormula += ` + Ajustes (${formatModifier(manualCaAdj.total)})`;
  }
  if (character.activeToggles?.['ca-pele-de-arvore'] && armorClass < 17) {
    armorClass = 17;
    armorClassFormula += ' → Pele de Árvore (mín. 17)';
  }
  const armorStrengthPenaltyFeet =
    armor?.minStrength && abilities.str < armor.minStrength && species?.id !== 'anao' ? 10 : 0;
  const armorStealthDisadvantage = Boolean(armor?.stealthDisadvantage);

  // Cálculo automático de Inventário, Peso de Carga e Moedas (D&D 2024)
  const droppedContainerIds = new Set(
    (character.containers ?? []).filter((c) => c.dropped).map((c) => c.id)
  );
  // Evita dupla contagem caso armadura, escudo ou arma equipada também exista no inventário
  const equippedWeaponIdSet = new Set(character.equippedWeaponIds);
  const ownedWeaponNames = new Set(
    (character.inventoryItems ?? [])
      .filter((it) => it.category === 'Arma' || (it.catalogRefId && equippedWeaponIdSet.has(it.catalogRefId)))
      .map((it) => (it.catalogRefId && equippedWeaponIdSet.has(it.catalogRefId) ? it.catalogRefId : it.name.toLowerCase().trim()))
  );
  const hasArmorInInventory = Boolean(
    armor &&
      (character.inventoryItems ?? []).some(
        (it) =>
          it.catalogRefId === armor.id ||
          (it.category === 'Armadura' && it.name.toLowerCase().trim() === armor.name.toLowerCase().trim())
      )
  );
  const hasShieldInInventory = Boolean(
    character.hasShield &&
      (character.inventoryItems ?? []).some(
        (it) =>
          it.catalogRefId === 'escudo' ||
          it.category === 'Escudo' ||
          it.name.toLowerCase().trim() === 'escudo'
      )
  );
  const equippedArmorWeight = armor && !hasArmorInInventory ? armor.weightKg : 0;
  const equippedShieldWeight = character.hasShield && !hasShieldInInventory ? COMPENDIUM.shieldStats.weightKg : 0;
  const equippedWeaponsWeight = character.equippedWeaponIds.reduce((sum, id) => {
    const w = COMPENDIUM.weapons.find((wp) => wp.id === id);
    if (!w) return sum;
    if (ownedWeaponNames.has(id) || ownedWeaponNames.has(w.name.toLowerCase().trim())) return sum;
    return sum + w.weightKg;
  }, 0);
  const equippedGearWeightKg = roundKg(
    equippedArmorWeight + equippedShieldWeight + equippedWeaponsWeight
  );

  const equippedWeaponValue = character.equippedWeaponIds.reduce((sum, id) => {
    const w = COMPENDIUM.weapons.find((wp) => wp.id === id);
    if (!w) return sum;
    if (ownedWeaponNames.has(id) || ownedWeaponNames.has(w.name.toLowerCase().trim())) return sum;
    return sum + w.costGp;
  }, 0);
  const equippedArmorValue =
    (armor && !hasArmorInInventory ? armor.costGp : 0) +
    (character.hasShield && !hasShieldInInventory ? COMPENDIUM.shieldStats.costGp : 0);

  let inventoryWeightKg = 0;
  let totalStoredKg = 0;
  let totalItemsGp = equippedWeaponValue + equippedArmorValue;
  let attunedCount = 0;

  for (const item of character.inventoryItems ?? []) {
    const lineWeight = item.weightKg * item.quantity;
    const lineValue = item.valueGp * item.quantity;
    if (item.attuned) attunedCount += 1;
    totalItemsGp += lineValue;
    if (droppedContainerIds.has(item.containerId)) {
      totalStoredKg += lineWeight;
    } else {
      inventoryWeightKg += lineWeight;
    }
  }

  const coins = character.coins ?? { pp: 0, gp: 0, ep: 0, sp: 0, cp: 0 };
  const totalCoinCount = calculateCoinCount(coins);
  const rawCoinWeightKg = calculateCoinWeightKg(coins);
  const coinWeightKg = character.encumbranceSettings?.countCoinWeight === false ? 0 : rawCoinWeightKg;
  const totalCoinsGp = coinsToGp(coins);
  const totalWealthGp = roundGp(totalCoinsGp + totalItemsGp);

  const totalCarriedKg = roundKg(equippedGearWeightKg + inventoryWeightKg + coinWeightKg);
  const baseSizeMultiplier = SIZE_CAPACITY_MULTIPLIER[character.chosenSize] ?? 1;
  // Golias — Porte Poderoso: conta como um tamanho maior ao determinar capacidade de carga
  const sizeMultiplier = species?.id === 'golias' ? Math.max(baseSizeMultiplier, 2) : baseSizeMultiplier;
  // Sistema métrico oficial PT-BR (Apêndice C, p. 364): Pequeno/Médio = FOR × 7 kg (carregar) / FOR × 13,5 kg (arrastar); Grande = 13,5 / 27 kg
  const carryPerStr = sizeMultiplier >= 2 ? 13.5 : 7;
  const dragPerStr = sizeMultiplier >= 2 ? 27 : 13.5;
  const carryingCapacityKg = roundKg(abilities.str * carryPerStr);
  const dragLiftPushKg = roundKg(abilities.str * dragPerStr);
  const encumberedThresholdKg = roundKg(abilities.str * 2.5 * sizeMultiplier);
  const heavilyEncumberedThresholdKg = roundKg(abilities.str * 5 * sizeMultiplier);

  const useVariant = Boolean(character.encumbranceSettings?.useVariantEncumbrance);
  let encStatus: EncumbranceStatus = 'normal';
  let encSpeedPenaltyFeet = 0;
  let disadvantageOnPhysical = false;

  if (totalCarriedKg > carryingCapacityKg) {
    encStatus = 'excesso';
    disadvantageOnPhysical = useVariant;
  } else if (useVariant && totalCarriedKg > heavilyEncumberedThresholdKg) {
    encStatus = 'muito_sobrecarregado';
    encSpeedPenaltyFeet = 20;
    disadvantageOnPhysical = true;
  } else if (useVariant && totalCarriedKg > encumberedThresholdKg) {
    encStatus = 'sobrecarregado';
    encSpeedPenaltyFeet = 10;
  }

  const encumbrance: ComputedEncumbrance = {
    equippedGearWeightKg,
    inventoryWeightKg: roundKg(inventoryWeightKg),
    coinWeightKg,
    totalCoinCount,
    totalCarriedKg,
    totalStoredKg: roundKg(totalStoredKg),
    sizeMultiplier,
    carryingCapacityKg,
    dragLiftPushKg,
    encumberedThresholdKg,
    heavilyEncumberedThresholdKg,
    status: encStatus,
    speedPenaltyFeet: encSpeedPenaltyFeet,
    disadvantageOnPhysical,
    totalCoinsGp,
    totalItemsGp: roundGp(totalItemsGp),
    totalWealthGp,
    attunedCount,
    attunedMax: 3,
  };

  // Iniciativa (D&D 2024: Alerta soma BP; subclasses legadas: Espadachim +CAR, Magia de Guerra +INT, Sentinelas +BP)
  const hasAlert = activeFeats.some((f) => f.grantsInitiativeProficiency);
  const manualInitAdj = sumManualAdjustments(character, 'initiative').total;
  let extraInitTotal = 0;
  let extraInitText = '';
  for (const b of classEffects.initiativeBonuses) {
    const val = b.usePb
      ? pb
      : b.ability
        ? b.minOne
          ? Math.max(1, abilityModifiers[b.ability])
          : abilityModifiers[b.ability]
        : 0;
    if (val !== 0) {
      extraInitTotal += val;
      extraInitText += ` + ${b.label} (${formatModifier(val)})`;
    }
  }
  const initiative = abilityModifiers.dex + (hasAlert ? pb : 0) + extraInitTotal - exhaustionPenalty + manualInitAdj;
  const initiativeFormula = `DES (${formatModifier(abilityModifiers.dex)})${
    hasAlert ? ` + Alerta (+${pb})` : ''
  }${extraInitText}${exhaustionPenalty > 0 ? ` − Exaustão (${exhaustionPenalty})` : ''}${
    manualInitAdj !== 0 ? ` + Ajustes (${formatModifier(manualInitAdj)})` : ''
  }`;

  // Condições ativas (Apêndice C)
  const activeConditionIds = Array.from(
    new Set([
      ...(character.conditions ?? []),
      ...(exhaustionLevel > 0 ? ['exaustao'] : []),
    ])
  );
  const activeConditionDefs = activeConditionIds
    .map((id) => COMPENDIUM.conditions.find((c) => c.id === id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const speedZeroBy = activeConditionDefs.filter((c) => c.setsSpeedZero).map((c) => c.name);
  const incapacitated = activeConditionDefs.some((c) => c.incapacitated);
  const disadvantageAttacks = activeConditionDefs.some((c) => c.disadvantageAttacks);
  const advantageAttacksAgainst = activeConditionDefs.some((c) => c.advantageAttacksAgainst);
  const disadvantageAbilityChecks = activeConditionDefs.some((c) => c.disadvantageAbilityChecks);
  const autoFailStrDexSaves = activeConditionDefs.some((c) => c.autoFailStrDexSaves);
  const autoCritWithin1_5m = activeConditionDefs.some((c) => c.autoCritWithin1_5m);
  const disadvantageDexSaves = activeConditionDefs.some((c) => c.disadvantageDexSaves);
  const isInvisible = activeConditionIds.includes('invisivel');

  const conditionAlerts: string[] = [];
  if (speedZeroBy.length > 0) conditionAlerts.push(`Deslocamento 0 (${speedZeroBy.join(', ')})`);
  if (exhaustionLevel >= 6) conditionAlerts.push('Exaustão 6: MORTO');
  else if (exhaustionLevel > 0) conditionAlerts.push(`Exaustão ${exhaustionLevel}: −${exhaustionPenalty} em D20, −${feetToMeters(exhaustionSpeedPenaltyFeet)} m`);
  if (incapacitated) conditionAlerts.push('Incapacitado: sem ações/reações; perde Concentração; Desv. em Iniciativa');
  if (autoFailStrDexSaves) conditionAlerts.push('Falha automática em SG de FOR e DES');
  else if (disadvantageDexSaves) conditionAlerts.push('Desvantagem em SG de DES');
  if (disadvantageAttacks) conditionAlerts.push('Desvantagem nas suas jogadas de ataque');
  if (disadvantageAbilityChecks) conditionAlerts.push('Desvantagem em testes de atributo');
  if (advantageAttacksAgainst) conditionAlerts.push('Ataques contra você têm Vantagem');
  if (isInvisible) conditionAlerts.push('Invisível: Vantagem em ataques e Iniciativa');
  if (autoCritWithin1_5m) conditionAlerts.push('Acertos a até 1,5 m são Críticos automáticos');
  if (armorProficiencyMissing) conditionAlerts.push('Armadura sem treinamento: Desv. em Testes D20 de FOR/DES e sem conjuração');
  if (shieldProficiencyMissing) conditionAlerts.push('Escudo sem treinamento: bônus +2 CA não aplicado');

  const conditionEffects: ComputedCharacter['conditionEffects'] = {
    activeIds: activeConditionIds,
    speedZero: speedZeroBy.length > 0 || exhaustionLevel >= 6,
    speedZeroBy,
    incapacitated,
    disadvantageAttacks,
    advantageAttacksAgainst,
    disadvantageAbilityChecks,
    autoFailStrDexSaves,
    autoCritWithin1_5m,
    disadvantageDexSaves,
    isInvisible,
    alerts: conditionAlerts,
  };

  // Deslocamento e Visão no Escuro (considera Linhagem + Bárbaro + Monge + Guardião + Condições)
  const lineage = species?.lineages?.find((l) => l.id === character.lineageId);
  const darkvisionFeet = Math.max(
    lineage?.overrideDarkvisionFeet ?? species?.darkvision ?? 0,
    classEffects.bonusDarkvisionFeet,
    speciesEffects.bonusDarkvisionFeet,
    featEffects.bonusDarkvisionFeet
  );
  let classSpeedBonusFeet =
    classEffects.bonusSpeedFeet + speciesEffects.bonusSpeedFeet + featEffects.bonusSpeedFeet;
  const isHeavyArmor = armor?.category === 'Pesada';
  const barbLvl = classLevelOf('barbaro');
  const monkLvl = classLevelOf('monge');
  const rangerLvl = classLevelOf('guardiao');
  if (barbLvl >= 5 && !isHeavyArmor) {
    classSpeedBonusFeet += 10;
  }
  if (monkLvl >= 2 && !armor && !character.hasShield) {
    if (monkLvl >= 18) classSpeedBonusFeet += 30;
    else if (monkLvl >= 14) classSpeedBonusFeet += 25;
    else if (monkLvl >= 10) classSpeedBonusFeet += 20;
    else if (monkLvl >= 6) classSpeedBonusFeet += 15;
    else classSpeedBonusFeet += 10;
  }
  if (rangerLvl >= 6 && !isHeavyArmor) {
    classSpeedBonusFeet += 10;
  }
  // Talentos e traços que aumentam deslocamento (velocista e dadiva-da-velocidade já somados em featEffects)
  if (species?.id === 'golias' && character.activeToggles?.['forma-grande']) classSpeedBonusFeet += 10;
  const manualSpeedAdj = sumManualAdjustments(character, 'speedFeet').total;
  const speedFeet = Math.max(
    0,
    (lineage?.overrideSpeedFeet ?? species?.baseSpeed ?? 30) + classSpeedBonusFeet + manualSpeedAdj
  );
  const rawEffectiveSpeed =
    encStatus === 'excesso'
      ? 5
      : Math.max(0, speedFeet - exhaustionSpeedPenaltyFeet - armorStrengthPenaltyFeet - encSpeedPenaltyFeet);
  const effectiveSpeedFeet = conditionEffects.speedZero ? 0 : rawEffectiveSpeed;

  // Magias de Espécie / Linhagem (ex.: Linhagem Élfica, Khoravar, Genasi)
  const lineageAbility: AbilityKey = character.lineageSpellcastingAbility ?? 'int';
  const lineageAbilityMod = abilityModifiers[lineageAbility];
  const lineageSpells = [...(species?.spellsByLevel ?? []), ...(lineage?.spellsByLevel ?? [])].map((entry) => ({
    ...entry,
    unlocked: character.level >= entry.level,
    ability: lineageAbility,
    saveDc: 8 + pb + lineageAbilityMod,
    attackBonus: pb + lineageAbilityMod - exhaustionPenalty,
  }));

  // Maestria de Armas (D&D 2024) — soma a maior maestria disponível entre as classes
  const maxWeaponMasteries =
    resolvedEntries.reduce((maxM, e) => {
      const row = e.cls.progression
        .filter((r) => r.level <= e.level)
        .sort((a, b) => b.level - a.level)[0];
      return Math.max(maxM, row?.weaponMasteries ?? 0);
    }, 0) + featEffects.extraWeaponMasteries;

  // Conjuração (suporta Multiclasse com espaços combinados + Magia de Pacto separada + subclasses 1/3)
  const thirdCasterEntries = resolvedEntries
    .map((e) => {
      const info = getThirdCasterInfo(e.subclass?.id, e.level);
      return info ? { ...e, third: info } : null;
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const spellEntries = resolvedEntries.filter((e) => Boolean(e.cls.spellcasting));
  const nonPactSpellEntries = spellEntries.filter((e) => e.cls.spellcasting?.casterType !== 'pact');
  const warlockEntry = spellEntries.find((e) => e.cls.spellcasting?.casterType === 'pact');
  const hasSpellcasting = spellEntries.length > 0 || thirdCasterEntries.length > 0;
  const primarySpellEntry = spellEntries[0];
  const spellAbility: AbilityKey =
    primarySpellEntry?.cls.spellcasting?.ability ??
    thirdCasterEntries[0]?.third.ability ??
    'int';
  const spellAbilityMod = abilityModifiers[spellAbility];

  let baseSlots: Record<number, number> = {};
  let pactSlots: Record<number, number> | undefined;
  let combinedCasterLevel: number | undefined;

  if (!isMulticlass) {
    if (cls?.spellcasting) {
      baseSlots = getSpellSlotsForClass(cls, character.level);
    } else if (thirdCasterEntries.length > 0) {
      baseSlots = { ...(FULL_CASTER_SLOTS[thirdCasterEntries[0].third.effectiveLevel] ?? {}) };
    }
  } else {
    const hasAnyStandardCaster = nonPactSpellEntries.length > 0 || thirdCasterEntries.length > 0;
    if (hasAnyStandardCaster) {
      const baseCombined = getMulticlassSpellcastingLevel(
        nonPactSpellEntries.map((e) => ({ cls: e.cls, level: e.level }))
      );
      const thirdCombined = thirdCasterEntries.reduce(
        (sum, e) => sum + Math.floor(e.level / 3),
        0
      );
      combinedCasterLevel = Math.min(20, baseCombined + thirdCombined);
      if (combinedCasterLevel > 0) {
        baseSlots = { ...(FULL_CASTER_SLOTS[combinedCasterLevel] ?? {}) };
      } else if (nonPactSpellEntries.length === 0 && thirdCasterEntries.length > 0) {
        // Apenas uma subclasse 1/3 no nível 3–5 combinada com marcial não-conjurador
        baseSlots = { ...(FULL_CASTER_SLOTS[thirdCasterEntries[0].third.effectiveLevel] ?? {}) };
      }
    }
    if (warlockEntry) {
      const wSlots = getSpellSlotsForClass(warlockEntry.cls, warlockEntry.level);
      if (!hasAnyStandardCaster) {
        baseSlots = wSlots;
      } else {
        pactSlots = wSlots;
      }
    }
  }

  const extraSlots = character.extraSpellSlots ?? {};
  const slots: Record<number, number> = { ...baseSlots };
  for (const [cStr, amt] of Object.entries(extraSlots)) {
    const c = Number(cStr);
    if (amt > 0) slots[c] = (slots[c] ?? 0) + amt;
  }
  const innateSorceryActive = classLevelOf('feiticeiro') >= 1 && Boolean(character.innateSorceryActive);
  const MAGIC_INITIATE_FEAT_IDS = new Set([
    'iniciado-em-magia-clerigo',
    'iniciado-em-magia-druida',
    'iniciado-em-magia-mago',
  ]);
  const magicInitiateCount = activeFeats.filter((f) => MAGIC_INITIATE_FEAT_IDS.has(f.id)).length;
  const maxCantrips =
    spellEntries.reduce((sum, e) => {
      const row = e.cls.progression
        .filter((r) => r.level <= e.level)
        .sort((a, b) => b.level - a.level)[0];
      return sum + (row?.cantripsKnown ?? 0);
    }, 0) +
    thirdCasterEntries.reduce((sum, e) => sum + e.third.cantrips, 0) +
    classEffects.extraCantrips +
    magicInitiateCount * 2;
  const maxPreparedSpells =
    spellEntries.reduce((sum, e) => {
      const row = e.cls.progression
        .filter((r) => r.level <= e.level)
        .sort((a, b) => b.level - a.level)[0];
      return sum + (row?.preparedSpells ?? 0);
    }, 0) +
    thirdCasterEntries.reduce((sum, e) => sum + e.third.prepared, 0) +
    magicInitiateCount;

  // Ataques com armas
  const duelingBonus = activeFeats.reduce((sum, f) => sum + (f.grantsDuelingDamageBonus ?? 0), 0);
  const hasArchery = activeFeats.some((f) => f.id === 'arquearia');
  const hasThrownFighting = activeFeats.some((f) => f.id === 'combate-com-armas-de-arremesso');
  const hasTwoWeaponFighting = activeFeats.some(
    (f) => f.id === 'combate-com-duas-armas' || f.id === 'duas-armas'
  );
  const activeLoadout = character.activeLoadoutId
    ? (character.loadouts ?? []).find((l) => l.id === character.activeLoadoutId)
    : undefined;
  const isDualWielding = Boolean(
    activeLoadout?.primaryWeaponId && activeLoadout?.secondaryWeaponId
  );
  const isRaging = barbLvl >= 1 && Boolean(character.activeToggles?.['furia']) && !isHeavyArmor;
  const rageDamageBonus = isRaging
    ? barbLvl >= 16
      ? 4
      : barbLvl >= 9
        ? 3
        : 2
    : 0;
  const subclassOf = (id: string) => resolvedEntries.find((e) => e.cls.id === id)?.subclass?.id;
  const toggles = character.activeToggles ?? {};

  const rogueLvl = classLevelOf('ladino');
  const paladinLvl = classLevelOf('paladino');
  const clericLvl = classLevelOf('clerigo');
  const druidLvl = classLevelOf('druida');
  const isHuntersMarkActive = Boolean(toggles['marca-cacador']);
  const preyChoice = character.featureChoices?.['guardiao_presa_cacador']?.[0];
  const isColossusActive =
    rangerLvl >= 3 &&
    subclassOf('guardiao') === 'cacador' &&
    (!preyChoice || preyChoice === 'Assassino de Colossos') &&
    Boolean(toggles['assassino-colossos']);
  const isDreadfulStrikesActive =
    rangerLvl >= 3 &&
    subclassOf('guardiao') === 'andarilho-feerico' &&
    Boolean(toggles['golpes-terriveis']);
  const isSneakAttackActive = rogueLvl >= 1 && Boolean(toggles['ataque-furtivo']);
  const isFrenzyActive =
    isRaging && barbLvl >= 3 && subclassOf('barbaro') === 'trilha-berserker' && Boolean(toggles['frenesi']);
  const isDivineFuryActive =
    isRaging &&
    barbLvl >= 3 &&
    subclassOf('barbaro') === 'trilha-fanatico' &&
    Boolean(toggles['furia-divina']);
  const isBrutalStrikeActive = barbLvl >= 9 && Boolean(toggles['golpe-brutal']);
  const clericStrikeChoice = character.featureChoices?.['clerigo_golpes_abencoados']?.[0];
  const isDivineStrikeActive =
    clericLvl >= 7 &&
    (!clericStrikeChoice || clericStrikeChoice === 'Golpe Divino') &&
    Boolean(toggles['golpe-divino']);
  const druidFuryChoice = character.featureChoices?.['druida_furia_elemental']?.[0];
  const isPrimalStrikeActive =
    druidLvl >= 7 &&
    (!druidFuryChoice || druidFuryChoice === 'Ataque Primal') &&
    Boolean(toggles['ataque-primal']);
  const hasRadiantStrikes = paladinLvl >= 11;
  const isAasimarRevealActive =
    character.speciesId === 'aasimar' &&
    character.level >= 3 &&
    Boolean(toggles['revelacao-celestial']);

  const masterySet = new Set(character.masteryWeaponIds);
  const allWeaponProfLabels = [
    ...(cls?.weaponProficiencies ?? []),
    ...secondaryEntries.flatMap((sec) => MULTICLASS_PROFICIENCIES[sec.cls.id]?.weapons ?? []),
    ...classEffects.extraWeaponProficiencies,
  ];
  const weaponAttacks: ComputedWeaponAttack[] = character.equippedWeaponIds
    .map((id) => COMPENDIUM.weapons.find((w) => w.id === id))
    .filter((w): w is NonNullable<typeof w> => Boolean(w))
    .map((weapon) => {
      const abilityUsed: AbilityKey = weapon.finesse
        ? abilityModifiers.dex >= abilityModifiers.str
          ? 'dex'
          : 'str'
        : weapon.ranged
          ? 'dex'
          : 'str';
      const isMartial = weapon.category.startsWith('Marcial');
      const isProficient = Boolean(
        allWeaponProfLabels.some((p) => {
          const lower = p.toLowerCase();
          if (lower.includes('marciais') && isMartial) return true;
          if (lower.includes('simples') && !isMartial) return true;
          return lower.includes(weapon.name.toLowerCase());
        }) ||
          (isMartial && activeFeats.some((f) => f.id === 'treinamento-com-armas-marciais'))
      );
      const loadoutRole: 'primary' | 'secondary' | undefined = activeLoadout
        ? activeLoadout.secondaryWeaponId === weapon.id
          ? 'secondary'
          : activeLoadout.primaryWeaponId === weapon.id
            ? 'primary'
            : undefined
        : undefined;
      const fightingStyleTags: string[] = [];
      const archeryBonus = hasArchery && weapon.ranged ? 2 : 0;
      if (archeryBonus > 0) fightingStyleTags.push('Arquearia (+2 ataque)');
      const artWeaponBonus =
        !character.artificerWeaponTargetId || character.artificerWeaponTargetId === weapon.id
          ? artEffects.weaponBonus
          : 0;
      if (artWeaponBonus > 0) fightingStyleTags.push(`Replicar (+${artWeaponBonus})`);
      const matchingInvItem = (character.inventoryItems ?? []).find(
        (it) => it.category === 'Arma' && it.catalogRefId === weapon.id && (it.magicAttackBonus ?? 0) !== 0
      );
      const itemMagicAtkBonus = matchingInvItem?.magicAttackBonus ?? 0;
      if (itemMagicAtkBonus !== 0) {
        fightingStyleTags.push(`Mágica (${formatModifier(itemMagicAtkBonus)})`);
      }
      const attackBonus =
        abilityModifiers[abilityUsed] +
        (isProficient ? pb : 0) +
        archeryBonus +
        artWeaponBonus +
        itemMagicAtkBonus -
        exhaustionPenalty;
      const isTwoHanded = weapon.properties.includes('Duas Mãos');
      const appliesDueling =
        duelingBonus > 0 && !weapon.ranged && !isTwoHanded && !isDualWielding;
      if (appliesDueling) fightingStyleTags.push(`Duelismo (+${duelingBonus} dano)`);
      const appliesThrown =
        hasThrownFighting && weapon.properties.some((p) => p.toLowerCase().includes('arremesso'));
      if (appliesThrown) fightingStyleTags.push('Arremesso (+2 dano)');
      const rawAbilityDmg = abilityModifiers[abilityUsed];
      const baseAbilityDmg =
        loadoutRole === 'secondary' && !hasTwoWeaponFighting
          ? Math.min(0, rawAbilityDmg)
          : rawAbilityDmg;
      if (loadoutRole === 'secondary' && hasTwoWeaponFighting && rawAbilityDmg > 0) {
        fightingStyleTags.push(`Duas Armas (+${rawAbilityDmg} dano)`);
      }
      const rageBonusApplied = !weapon.ranged && abilityUsed === 'str' ? rageDamageBonus : 0;
      const damageBonus =
        baseAbilityDmg +
        (appliesDueling ? duelingBonus : 0) +
        (appliesThrown ? 2 : 0) +
        rageBonusApplied +
        artWeaponBonus +
        itemMagicAtkBonus;
      const isMastered = masterySet.has(weapon.id);
      // Cap. 6 p. 214: Arma Pesada corpo a corpo requer FOR 13; à distância requer DES 13
      const isHeavy = weapon.properties.some((p) => p.toLowerCase().includes('pesada'));
      const heavyWeaponDisadvantage = isHeavy && (weapon.ranged ? abilities.dex < 13 : abilities.str < 13);

      const extraDamageDice = [
        ...(isHuntersMarkActive
          ? [
              {
                id: 'marca-cacador',
                label: 'Marca do Predador',
                diceExpr: rangerLvl >= 20 ? '1d10' : '1d6',
                damageType: 'Energético',
              },
            ]
          : []),
        ...(isColossusActive
          ? [
              {
                id: 'assassino-colossos',
                label: 'Assassino de Colossos',
                diceExpr: '1d8',
                damageType: weapon.damageType,
              },
            ]
          : []),
        ...(isDreadfulStrikesActive
          ? [
              {
                id: 'golpes-terriveis',
                label: 'Golpes Terríveis',
                diceExpr: rangerLvl >= 11 ? '1d6' : '1d4',
                damageType: 'Psíquico',
              },
            ]
          : []),
        ...(isSneakAttackActive && (weapon.finesse || weapon.ranged)
          ? [
              {
                id: 'ataque-furtivo',
                label: 'Ataque Furtivo',
                diceExpr: `${Math.ceil(rogueLvl / 2)}d6`,
                damageType: weapon.damageType,
              },
            ]
          : []),
        ...(isFrenzyActive && abilityUsed === 'str'
          ? [
              {
                id: 'frenesi',
                label: 'Frenesi',
                diceExpr: `${rageDamageBonus}d6`,
                damageType: weapon.damageType,
              },
            ]
          : []),
        ...(isDivineFuryActive
          ? [
              {
                id: 'furia-divina',
                label: 'Fúria Divina',
                diceExpr: '1d6',
                flatBonus: Math.floor(barbLvl / 2),
                damageType: 'Necrótico/Radiante',
              },
            ]
          : []),
        ...(isBrutalStrikeActive && abilityUsed === 'str'
          ? [
              {
                id: 'golpe-brutal',
                label: 'Golpe Brutal',
                diceExpr: '1d10',
                damageType: weapon.damageType,
              },
            ]
          : []),
        ...(isDivineStrikeActive
          ? [
              {
                id: 'golpe-divino',
                label: 'Golpe Divino',
                diceExpr: clericLvl >= 14 ? '2d8' : '1d8',
                damageType: 'Radiante/Necrótico',
              },
            ]
          : []),
        ...(isPrimalStrikeActive
          ? [
              {
                id: 'ataque-primal',
                label: 'Ataque Primal',
                diceExpr: druidLvl >= 15 ? '2d8' : '1d8',
                damageType: 'Elemental',
              },
            ]
          : []),
        ...(hasRadiantStrikes && !weapon.ranged
          ? [
              {
                id: 'golpes-radiantes',
                label: 'Golpes Radiantes',
                diceExpr: '1d8',
                damageType: 'Radiante',
              },
            ]
          : []),
        ...(isAasimarRevealActive
          ? [
              {
                id: 'revelacao-celestial',
                label: 'Revelação Celestial',
                diceExpr: '',
                flatBonus: pb,
                damageType: 'Radiante/Necrótico',
              },
            ]
          : []),
      ];

      const versatileProp = weapon.properties.find((p) => p.toLowerCase().startsWith('versátil'));
      const versatileMatch = versatileProp?.match(/\((\d+d\d+)\)/i);
      const isVersatileTwoHanded = Boolean(versatileMatch && character.versatileTwoHanded?.[weapon.id]);
      const effectiveDamageDice = isVersatileTwoHanded && versatileMatch ? versatileMatch[1] : weapon.damageDice;

      return {
        weapon,
        abilityUsed,
        attackBonus,
        damageDice: effectiveDamageDice,
        damageBonus,
        damageType: weapon.damageType,
        isProficient,
        isMastered,
        masteryDescription: WEAPON_MASTERY_DESCRIPTIONS[weapon.mastery],
        heavyWeaponDisadvantage,
        rageBonusApplied: rageBonusApplied > 0 ? rageBonusApplied : undefined,
        loadoutRole,
        fightingStyleTags: fightingStyleTags.length > 0 ? fightingStyleTags : undefined,
        extraDamageDice: extraDamageDice.length > 0 ? extraDamageDice : undefined,
      };
    });

  // Características ativas (espécie + todas as classes/subclasses até o nível atual de cada uma)
  const activeFeatures = [
    ...(species?.traits ?? []),
    ...resolvedEntries.flatMap((e) => [
      ...e.cls.features.filter((f) => (f.level ?? 1) <= e.level),
      ...(e.subclass && e.level >= e.cls.subclassUnlockLevel
        ? e.subclass.features.filter((f) => (f.level ?? 3) <= e.level)
        : []),
    ]),
  ];

  // Validação automática da ficha
  const issues: ValidationIssue[] = [];
  const pointBuySpent = calculatePointBuySpent(character.baseAbilities);
  const pointBuyRemaining = POINT_BUY_BUDGET - pointBuySpent;

  if (!character.name.trim()) {
    issues.push({ id: 'name', step: 1, severity: 'pendente', message: 'Defina o nome do personagem.' });
  }
  if (!species) {
    issues.push({ id: 'species', step: 2, severity: 'pendente', message: 'Escolha uma espécie.' });
  }
  if (!background) {
    issues.push({ id: 'bg', step: 3, severity: 'pendente', message: 'Escolha um antecedente.' });
  } else if (character.backgroundAbilities.mode === '2-1') {
    if (!character.backgroundAbilities.plusTwo || !character.backgroundAbilities.plusOne) {
      issues.push({
        id: 'bg-abilities',
        step: 3,
        severity: 'pendente',
        message: 'Distribua o bônus +2/+1 nos atributos do antecedente.',
      });
    }
  }
  if (!cls) {
    issues.push({ id: 'class', step: 4, severity: 'pendente', message: 'Escolha uma classe.' });
  } else {
    for (const entry of resolvedEntries) {
      if (entry.level >= entry.cls.subclassUnlockLevel && !entry.subclass) {
        issues.push({
          id: `subclass-${entry.cls.id}`,
          step: 4,
          severity: 'pendente',
          message: `Em ${entry.cls.name} (Nv. ${entry.level}), escolha uma subclasse.`,
        });
      }
      if (isMulticlass) {
        const mcCheck = checkMulticlassPrereq(entry.cls.id, abilities);
        if (!mcCheck.eligible) {
          issues.push({
            id: `mc-prereq-${entry.cls.id}`,
            step: 5,
            severity: 'aviso',
            message: `Pré-requisito de multiclasse de ${entry.cls.name} não atendido (${mcCheck.reason}).`,
          });
        }
      }
    }
  }
  if (character.abilityMethod === 'point_buy' && pointBuyRemaining > 0) {
    issues.push({
      id: 'pb-left',
      step: 5,
      severity: 'aviso',
      message: `Você ainda tem ${pointBuyRemaining} pontos não gastos na Compra de Pontos.`,
    });
  }
  if (character.abilityMethod === 'point_buy' && pointBuyRemaining < 0) {
    issues.push({
      id: 'pb-over',
      step: 5,
      severity: 'pendente',
      message: (() => {
        const diff = Math.abs(pointBuyRemaining);
        return `Compra de Pontos excedeu o limite em ${diff} ${diff === 1 ? 'ponto' : 'pontos'}.`;
      })(),
    });
  }
  if (character.abilityMethod === 'standard_array' && !isValidStandardArray(character.baseAbilities)) {
    issues.push({
      id: 'std-invalid',
      step: 5,
      severity: 'pendente',
      message: 'Na Matriz Padrão, distribua exatamente os valores 15, 14, 13, 12, 10 e 8 sem repetir.',
    });
  }
  if (armorProficiencyMissing) {
    issues.push({
      id: 'ca-armor-prof',
      step: 7,
      severity: 'aviso',
      message: `Armadura (${armor?.name}) sem treinamento: impõe Desvantagem em FOR/DES e impede conjurar magias.`,
    });
  }
  if (shieldProficiencyMissing) {
    issues.push({
      id: 'ca-shield-prof',
      step: 7,
      severity: 'aviso',
      message: 'Escudo equipado sem treinamento: o bônus de +2 na CA não está sendo aplicado.',
    });
  }
  if (classLevelOf('monge') >= 1 && (Boolean(armor) || character.hasShield)) {
    issues.push({
      id: 'ca-monk-unarmored',
      step: 7,
      severity: 'aviso',
      message: 'Monge usando armadura ou escudo: Defesa sem Armadura (10 + DES + SAB) desativada.',
    });
  }
  if (classLevelOf('barbaro') >= 1 && Boolean(armor)) {
    issues.push({
      id: 'ca-barb-unarmored',
      step: 7,
      severity: 'aviso',
      message: 'Bárbaro vestindo armadura: Defesa sem Armadura (10 + DES + CON) não é aplicada.',
    });
  }
  if (armorStrengthPenaltyFeet > 0 && armor) {
    issues.push({
      id: 'ca-armor-str',
      step: 8,
      severity: 'aviso',
      message: `${armor.name} exige FOR ${armor.minStrength}: deslocamento reduzido em −3 m.`,
    });
  }
  const seenFightingStyles = new Set<string>();
  for (const f of activeFeats) {
    if (f.category === 'Estilo de Luta') {
      if (seenFightingStyles.has(f.id)) {
        issues.push({
          id: `fs-dup-${f.id}`,
          step: 6,
          severity: 'aviso',
          message: `Estilo de Luta duplicado: ${f.name} foi escolhido mais de uma vez (não acumula).`,
        });
      }
      seenFightingStyles.add(f.id);
    }
  }
  const bgDupSkills = getBackgroundDuplicateSkills(character);
  if (bgDupSkills.length > 0 && background) {
    issues.push({
      id: 'bg-dup-skill',
      step: 7,
      severity: 'aviso',
      message: `Perícia duplicada entre ${background.name} e classe/espécie (${bgDupSkills.join(', ')}): pela regra 2024, escolha outra perícia.`,
    });
  }
  const resolvedClassList = resolvedEntries.map((e) => ({
    cls: e.cls,
    level: e.level,
    subclassId: e.subclass?.id,
  }));
  for (const slot of requiredFeatSlots) {
    const sel = character.featSelections.find((f) => f.slotId === slot.slotId);
    if (!sel || (!sel.featId && !sel.isAsi)) {
      issues.push({
        id: `feat-${slot.slotId}`,
        step: 6,
        severity: 'pendente',
        message: `Selecione a escolha de talento em: ${slot.sourceLabel}.`,
      });
    } else if (!sel.isAsi && sel.featId) {
      const feat = COMPENDIUM.feats.find((f) => f.id === sel.featId);
      if (feat) {
        const elig = isFeatEligible(feat, character, abilities, cls, resolvedClassList);
        if (!elig.eligible) {
          issues.push({
            id: `feat-prereq-${slot.slotId}`,
            step: 6,
            severity: 'aviso',
            message: `${feat.name} (${slot.sourceLabel}): pré-requisito não atendido (${elig.reason}).`,
          });
        }
      }
      const progress = getFeatGrantProgress(feat, sel);
      if (progress && !progress.complete) {
        issues.push({
          id: `feat-grant-${slot.slotId}`,
          step: 7,
          severity: 'pendente',
          message: `Complete as escolhas de ${feat?.name} (${progress.done}/${progress.total}) — ${slot.sourceLabel}.`,
        });
      }
    }
  }
  const extraMcSkills = secondaryEntries.reduce(
    (sum, sec) => sum + (MULTICLASS_PROFICIENCIES[sec.cls.id]?.skillChoiceCount ?? 0),
    0
  );
  const expectedClassSkills = (cls?.skillChoiceCount ?? 0) + extraMcSkills;
  if (cls && character.classSkillChoices.length < expectedClassSkills) {
    const missing = expectedClassSkills - character.classSkillChoices.length;
    issues.push({
      id: 'class-skills',
      step: 7,
      severity: 'pendente',
      message: `Escolha mais ${missing} ${missing === 1 ? 'perícia' : 'perícias'} de classe/multiclasse.`,
    });
  }
  if (species?.extraSkillChoiceCount && character.speciesSkillChoices.length < species.extraSkillChoiceCount) {
    const missing = species.extraSkillChoiceCount - character.speciesSkillChoices.length;
    issues.push({
      id: 'species-skills',
      step: 2,
      severity: 'pendente',
      message: `Escolha ${missing} ${missing === 1 ? 'perícia' : 'perícias'} de ${species.extraSkillChoiceLabel ?? species.name}.`,
    });
  }
  const langReq = getLanguageRequirements(character);
  if (langReq.missingChoices > 0) {
    issues.push({
      id: 'languages',
      step: 7,
      severity: 'pendente',
      message: `Escolha mais ${langReq.missingChoices} ${langReq.missingChoices === 1 ? 'idioma conhecido' : 'idiomas conhecidos'} (${langReq.chosenExtra.length}/${langReq.extraChoices}).`,
    });
  }
  const expReq = getExpertiseRequirements(character);
  if (expReq.missingChoices > 0) {
    issues.push({
      id: 'expertise',
      step: 7,
      severity: 'pendente',
      message: `Escolha mais ${expReq.missingChoices} ${expReq.missingChoices === 1 ? 'perícia com Especialização (2× prof.)' : 'perícias com Especialização (2× prof.)'} (${expReq.chosenCount}/${expReq.maxExpertise}).`,
    });
  }
  if (maxWeaponMasteries > 0 && character.masteryWeaponIds.length < maxWeaponMasteries) {
    const missing = maxWeaponMasteries - character.masteryWeaponIds.length;
    issues.push({
      id: 'mastery',
      step: 8,
      severity: 'aviso',
      message: `Você pode escolher mais ${missing} ${missing === 1 ? 'Maestria' : 'Maestrias'} de Arma.`,
    });
  }
  if (hasSpellcasting) {
    if (character.selectedCantripIds.length < maxCantrips) {
      const missing = maxCantrips - character.selectedCantripIds.length;
      issues.push({
        id: 'cantrips',
        step: 9,
        severity: 'pendente',
        message: `Escolha mais ${missing} ${missing === 1 ? 'truque' : 'truques'} (${character.selectedCantripIds.length}/${maxCantrips}).`,
      });
    }
    if (character.preparedSpellIds.length < maxPreparedSpells) {
      const missing = maxPreparedSpells - character.preparedSpellIds.length;
      issues.push({
        id: 'spells-missing',
        step: 9,
        severity: 'pendente',
        message: `Escolha mais ${missing} ${missing === 1 ? 'magia preparada' : 'magias preparadas'} (${character.preparedSpellIds.length}/${maxPreparedSpells}).`,
      });
    }
    if (character.preparedSpellIds.length > maxPreparedSpells) {
      issues.push({
        id: 'spells-over',
        step: 9,
        severity: 'pendente',
        message: `Magias preparadas (${character.preparedSpellIds.length}) acima do limite (${maxPreparedSpells}).`,
      });
    }
  }

  // Escolhas declarativas de classe e subclasse (Metamagia, Invocações, Manobras, Projetos, etc.)
  issues.push(...getClassChoiceIssues(character));

  return {
    proficiencyBonus: pb,
    abilities,
    abilityModifiers,
    abilityBreakdown,
    maxHp,
    hitDie,
    hitDicePool,
    isMulticlass,
    classLevels,
    armorClass,
    armorClassFormula,
    armorClassAlternatives,
    unarmoredAcWinner,
    artificerUnarmedBonus: artEffects.unarmedBonus > 0 ? artEffects.unarmedBonus : undefined,
    attunedCount,
    armorStrengthPenaltyFeet,
    armorStealthDisadvantage,
    armorProficiencyMissing,
    shieldProficiencyMissing,
    rageDamageBonus,
    initiative,
    initiativeFormula,
    speedFeet,
    speedMeters: feetToMeters(speedFeet),
    darkvisionFeet,
    resistances: (() => {
      const merged = Array.from(
        new Set([
          ...speciesEffects.resistances,
          ...classEffects.resistances,
          ...featEffects.resistances,
          ...artEffects.resistances,
        ])
      );
      return merged.length > 0 ? merged : undefined;
    })(),
    exhaustionPenalty,
    exhaustionSpeedPenaltyFeet,
    effectiveSpeedFeet,
    conditionEffects,
    encumbrance,
    lineageSpells,
    savingThrows,
    skills,
    passivePerception: skills.perception.passive,
    passiveInvestigation: skills.investigation.passive,
    passiveInsight: skills.insight.passive,
    spellcasting: {
      ability: spellAbility,
      abilityMod: spellAbilityMod,
      saveDc:
        8 +
        pb +
        spellAbilityMod +
        (innateSorceryActive ? 1 : 0) +
        sumManualAdjustments(character, 'saveDc').total,
      attackBonus:
        pb +
        spellAbilityMod -
        exhaustionPenalty +
        sumManualAdjustments(character, 'attackBonus').total,
      maxCantrips,
      maxPreparedSpells,
      slots,
      baseSlots,
      extraSlots,
      pactSlots,
      combinedCasterLevel,
      hasSpellcasting,
      innateSorceryActive,
    },
    weaponAttacks,
    maxWeaponMasteries,
    pointBuySpent,
    pointBuyRemaining,
    requiredFeatSlots,
    activeFeats,
    activeFeatures,
    skillProficiencies,
    skillSources,
    expertiseSources,
    toolProficiencies,
    issues,
    isComplete: issues.every((i) => i.severity !== 'pendente'),
  };
}
