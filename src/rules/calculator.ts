import {
  AbilityKey,
  Background,
  Character,
  CharacterClass,
  CharacterFeatSelection,
  ComputedCharacter,
  ComputedWeaponAttack,
  Feat,
  RollLogEntry,
  SkillKey,
  Species,
  ValidationIssue,
  WeaponMasteryProperty,
} from '../types/dnd2024';
import { COMPENDIUM } from '../data';

export const ABILITY_LABELS: Record<AbilityKey, { full: string; short: string }> = {
  str: { full: 'Força', short: 'FOR' },
  dex: { full: 'Destreza', short: 'DES' },
  con: { full: 'Constituição', short: 'CON' },
  int: { full: 'Inteligência', short: 'INT' },
  wis: { full: 'Sabedoria', short: 'SAB' },
  cha: { full: 'Carisma', short: 'CAR' },
};

export const ABILITY_ORDER: AbilityKey[] = ['str', 'dex', 'con', 'int', 'wis', 'cha'];

export const POINT_BUY_BUDGET = 27;
export const POINT_BUY_COSTS: Record<number, number> = {
  8: 0,
  9: 1,
  10: 2,
  11: 3,
  12: 4,
  13: 5,
  14: 7,
  15: 9,
};

export const STANDARD_ARRAY = [15, 14, 13, 12, 10, 8];

export const WEAPON_MASTERY_DESCRIPTIONS: Record<WeaponMasteryProperty, string> = {
  Afastar: 'Ao acertar uma criatura Grande ou menor, pode empurrá-la até 3 m (10 pés) em linha reta.',
  Ágil: 'Ao realizar um ataque extra com uma arma Leve diferente, pode fazê-lo como parte da mesma ação Atacar (1x por turno).',
  Atrapalhar: 'Ao acertar uma criatura, ela tem Desvantagem na próxima jogada de ataque antes do início do seu próximo turno.',
  Derrubar: 'Ao acertar, pode forçar salvaguarda de Constituição (CD 8 + modif. + prof.) ou a criatura fica Caída.',
  Lentificar: 'Ao acertar e causar dano, reduz o deslocamento da criatura em 3 m (10 pés) até o início do seu próximo turno.',
  Mínimo: 'Mesmo se errar o ataque, causa dano igual ao modificador de atributo usado (mesmo tipo da arma).',
  Trespassar: 'Ao acertar, pode realizar 1 ataque corpo a corpo contra outra criatura a até 1,5 m (sem somar modif. no dano).',
  Vexar: 'Ao acertar e causar dano, ganha Vantagem na próxima jogada de ataque contra a mesma criatura até o fim do seu próximo turno.',
};

// Tabela padrão de Conjuração Completa (D&D 2024)
const FULL_CASTER_SLOTS: Record<number, Record<number, number>> = {
  1: { 1: 2 },
  2: { 1: 3 },
  3: { 1: 4, 2: 2 },
  4: { 1: 4, 2: 3 },
  5: { 1: 4, 2: 3, 3: 2 },
  6: { 1: 4, 2: 3, 3: 3 },
  7: { 1: 4, 2: 3, 3: 3, 4: 1 },
  8: { 1: 4, 2: 3, 3: 3, 4: 2 },
  9: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 1 },
  10: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 2 },
  11: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 2, 6: 1 },
  12: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 2, 6: 1 },
  13: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 2, 6: 1, 7: 1 },
  14: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 2, 6: 1, 7: 1 },
  15: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 2, 6: 1, 7: 1, 8: 1 },
  16: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 2, 6: 1, 7: 1, 8: 1 },
  17: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 2, 6: 1, 7: 1, 8: 1, 9: 1 },
  18: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 3, 6: 1, 7: 1, 8: 1, 9: 1 },
  19: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 3, 6: 2, 7: 1, 8: 1, 9: 1 },
  20: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 3, 6: 2, 7: 2, 8: 1, 9: 1 },
};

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

export function calculatePointBuySpent(abilities: Record<AbilityKey, number>): number {
  return ABILITY_ORDER.reduce((sum, key) => {
    const score = abilities[key];
    return sum + (POINT_BUY_COSTS[score] ?? 0);
  }, 0);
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

export function getRequiredFeatSlots(
  species: Species | undefined,
  background: Background | undefined,
  cls: CharacterClass | undefined,
  level: number
): Omit<CharacterFeatSelection, 'featId' | 'isAsi' | 'asiIncreases' | 'chosenAbility' | 'chosenSkills'>[] {
  const slots: Omit<
    CharacterFeatSelection,
    'featId' | 'isAsi' | 'asiIncreases' | 'chosenAbility' | 'chosenSkills'
  >[] = [];

  if (background) {
    slots.push({
      slotId: 'bg-origin',
      sourceLabel: `Antecedente (${background.name})`,
      levelAcquired: 1,
      allowedCategories: ['Origem'],
    });
  }

  if (species && species.extraOriginFeatCount) {
    for (let i = 0; i < species.extraOriginFeatCount; i += 1) {
      slots.push({
        slotId: `species-origin-${i + 1}`,
        sourceLabel: `Espécie (${species.name})`,
        levelAcquired: 1,
        allowedCategories: ['Origem'],
      });
    }
  }

  if (cls) {
    for (const row of cls.progression) {
      if (row.level > level) continue;
      if (row.fightingStyleChoice) {
        slots.push({
          slotId: `class-fs-${row.level}`,
          sourceLabel: `Estilo de Luta (Nível ${row.level})`,
          levelAcquired: row.level,
          allowedCategories: ['Estilo de Luta'],
        });
      }
      if (row.asiOrFeat) {
        slots.push({
          slotId: `class-asi-${row.level}`,
          sourceLabel: `Talento ou Atributo (Nível ${row.level})`,
          levelAcquired: row.level,
          allowedCategories: ['Geral', 'Origem', 'Estilo de Luta'],
        });
      }
      if (row.epicBoonChoice) {
        slots.push({
          slotId: `class-epic-${row.level}`,
          sourceLabel: `Dádiva Épica (Nível ${row.level})`,
          levelAcquired: row.level,
          allowedCategories: ['Dádiva Épica', 'Geral'],
        });
      }
    }
  }

  return slots;
}

export function isFeatEligible(
  feat: Feat,
  character: Character,
  abilities: Record<AbilityKey, number>,
  cls: CharacterClass | undefined
): { eligible: boolean; reason?: string } {
  if (feat.minLevel && character.level < feat.minLevel) {
    return { eligible: false, reason: `Requer nível ${feat.minLevel}+` };
  }
  if (feat.minAbility) {
    for (const [k, minVal] of Object.entries(feat.minAbility) as [AbilityKey, number][]) {
      if ((abilities[k] ?? 10) < minVal) {
        return { eligible: false, reason: `Requer ${ABILITY_LABELS[k].short} ${minVal}+` };
      }
    }
  }
  if (feat.requiresSpellcasting && !cls?.spellcasting) {
    return { eligible: false, reason: 'Requer característica de Conjuração' };
  }
  if (feat.requiresFightingStyleFeature) {
    const hasFs = cls?.progression.some((r) => r.level <= character.level && r.fightingStyleChoice);
    if (!hasFs) {
      return { eligible: false, reason: 'Requer característica Estilo de Luta' };
    }
  }
  return { eligible: true };
}

export function computeCharacter(character: Character): ComputedCharacter {
  const species = COMPENDIUM.species.find((s) => s.id === character.speciesId);
  const background = COMPENDIUM.backgrounds.find((b) => b.id === character.backgroundId);
  const cls = COMPENDIUM.classes.find((c) => c.id === character.classId);
  const subclass = cls?.subclasses.find((sc) => sc.id === character.subclassId);

  const pb = getProficiencyBonus(character.level);
  const requiredFeatSlots = getRequiredFeatSlots(species, background, cls, character.level);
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
  const featSkills = new Set<SkillKey>();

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
    if (sel.chosenSkills) {
      sel.chosenSkills.forEach((sk) => featSkills.add(sk));
    }
  }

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
  const exhaustionLevel = Math.max(0, Math.min(6, character.exhaustionLevel ?? 0));
  const exhaustionPenalty = exhaustionLevel * 2;
  const exhaustionSpeedPenaltyFeet = exhaustionLevel * 5;

  // Salvaguardas
  const saveProfs = new Set<AbilityKey>(cls?.savingThrowProficiencies ?? []);
  const savingThrows = {} as ComputedCharacter['savingThrows'];
  ABILITY_ORDER.forEach((key) => {
    const proficient = saveProfs.has(key);
    savingThrows[key] = {
      proficient,
      modifier: abilityModifiers[key] + (proficient ? pb : 0) - exhaustionPenalty,
    };
  });

  // Proficiências em Perícias
  const skillProficiencies = new Set<SkillKey>();
  background?.skillProficiencies.forEach((sk) => skillProficiencies.add(sk));
  character.classSkillChoices.forEach((sk) => skillProficiencies.add(sk));
  character.speciesSkillChoices.forEach((sk) => skillProficiencies.add(sk));
  featSkills.forEach((sk) => skillProficiencies.add(sk));
  const expertiseSet = new Set<SkillKey>(character.expertiseSkills);

  const skills = {} as ComputedCharacter['skills'];
  for (const skDef of COMPENDIUM.skills) {
    const proficient = skillProficiencies.has(skDef.key);
    const expertise = proficient && expertiseSet.has(skDef.key);
    const baseMod = abilityModifiers[skDef.ability] + (expertise ? pb * 2 : proficient ? pb : 0);
    const modifier = baseMod - exhaustionPenalty;
    skills[skDef.key] = {
      proficient,
      expertise,
      modifier,
      passive: 10 + baseMod - exhaustionPenalty,
    };
  }

  // Pontos de Vida (PV)
  const hitDie = cls?.hitDie ?? 8;
  const conMod = abilityModifiers.con;
  const speciesHpBonus = (species?.bonusHpPerLevel ?? 0) * character.level;
  const featHpBonus = activeFeats.reduce((sum, f) => sum + (f.grantsBonusHpPerLevel ?? 0) * character.level, 0);
  let baseHp = hitDie + conMod;
  const avgGain = Math.floor(hitDie / 2) + 1;
  for (let lvl = 2; lvl <= character.level; lvl += 1) {
    const dieGain =
      character.hpMode === 'manual' && character.manualHpRolls[lvl]
        ? character.manualHpRolls[lvl]
        : avgGain;
    baseHp += Math.max(1, dieGain + conMod);
  }
  const maxHp = Math.max(1, baseHp + speciesHpBonus + featHpBonus);

  // Classe de Armadura (CA)
  const armor = COMPENDIUM.armors.find((a) => a.id === character.equippedArmorId && a.category !== 'Escudo');
  let armorClass = 10 + abilityModifiers.dex;
  let armorClassFormula = `10 + DES (${formatModifier(abilityModifiers.dex)})`;
  if (armor) {
    const dexPart = armor.addDex
      ? armor.dexCap !== undefined
        ? Math.min(armor.dexCap, abilityModifiers.dex)
        : abilityModifiers.dex
      : 0;
    armorClass = armor.baseAc + dexPart;
    armorClassFormula = `${armor.name} (${armor.baseAc})${
      armor.addDex ? ` + DES (${formatModifier(dexPart)})` : ''
    }`;
  }
  if (character.hasShield) {
    armorClass += 2;
    armorClassFormula += ' + Escudo (+2)';
  }
  const defenseBonus = activeFeats.reduce((sum, f) => sum + (f.grantsDefenseAcBonus ?? 0), 0);
  if (defenseBonus > 0 && armor) {
    armorClass += defenseBonus;
    armorClassFormula += ` + Defesa (+${defenseBonus})`;
  }

  // Iniciativa (D&D 2024: Alerta soma Bônus de Proficiência!)
  const hasAlert = activeFeats.some((f) => f.grantsInitiativeProficiency);
  const initiative = abilityModifiers.dex + (hasAlert ? pb : 0) - exhaustionPenalty;
  const initiativeFormula = `DES (${formatModifier(abilityModifiers.dex)})${
    hasAlert ? ` + Alerta (+${pb})` : ''
  }${exhaustionPenalty > 0 ? ` − Exaustão (${exhaustionPenalty})` : ''}`;

  // Deslocamento
  const speedFeet = species?.baseSpeed ?? 30;
  const effectiveSpeedFeet = Math.max(0, speedFeet - exhaustionSpeedPenaltyFeet);

  // Maestria de Armas (D&D 2024)
  const latestProgRow = cls?.progression
    .filter((r) => r.level <= character.level)
    .sort((a, b) => b.level - a.level)[0];
  const maxWeaponMasteries = latestProgRow?.weaponMasteries ?? 0;

  // Conjuração
  const hasSpellcasting = Boolean(cls?.spellcasting);
  const spellAbility: AbilityKey = cls?.spellcasting?.ability ?? 'int';
  const spellAbilityMod = abilityModifiers[spellAbility];
  const slots = cls ? getSpellSlotsForClass(cls, character.level) : {};
  const maxCantrips = latestProgRow?.cantripsKnown ?? 0;
  const maxPreparedSpells = latestProgRow?.preparedSpells ?? 0;

  // Ataques com armas
  const duelingBonus = activeFeats.reduce((sum, f) => sum + (f.grantsDuelingDamageBonus ?? 0), 0);
  const masterySet = new Set(character.masteryWeaponIds);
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
        cls?.weaponProficiencies.some((p) => {
          const lower = p.toLowerCase();
          if (lower.includes('marciais') && isMartial) return true;
          if (lower.includes('simples') && !isMartial) return true;
          return lower.includes(weapon.name.toLowerCase());
        })
      );
      const attackBonus = abilityModifiers[abilityUsed] + (isProficient ? pb : 0) - exhaustionPenalty;
      const appliesDueling =
        duelingBonus > 0 && !weapon.ranged && !weapon.properties.includes('Duas Mãos');
      const damageBonus = abilityModifiers[abilityUsed] + (appliesDueling ? duelingBonus : 0);
      const isMastered = masterySet.has(weapon.id);

      return {
        weapon,
        abilityUsed,
        attackBonus,
        damageDice: weapon.damageDice,
        damageBonus,
        damageType: weapon.damageType,
        isProficient,
        isMastered,
        masteryDescription: WEAPON_MASTERY_DESCRIPTIONS[weapon.mastery],
      };
    });

  // Características ativas (espécie + classe + subclasse até o nível atual)
  const activeFeatures = [
    ...(species?.traits ?? []),
    ...(cls?.features.filter((f) => (f.level ?? 1) <= character.level) ?? []),
    ...(subclass && character.level >= (cls?.subclassUnlockLevel ?? 3)
      ? subclass.features.filter((f) => (f.level ?? 3) <= character.level)
      : []),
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
  } else if (character.level >= cls.subclassUnlockLevel && !character.subclassId) {
    issues.push({
      id: 'subclass',
      step: 4,
      severity: 'pendente',
      message: `No nível ${cls.subclassUnlockLevel}+, escolha uma subclasse de ${cls.name}.`,
    });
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
      message: `Compra de Pontos excedeu o limite em ${Math.abs(pointBuyRemaining)} ponto(s).`,
    });
  }
  for (const slot of requiredFeatSlots) {
    const sel = character.featSelections.find((f) => f.slotId === slot.slotId);
    if (!sel || (!sel.featId && !sel.isAsi)) {
      issues.push({
        id: `feat-${slot.slotId}`,
        step: 6,
        severity: 'pendente',
        message: `Selecione a escolha de talento em: ${slot.sourceLabel}.`,
      });
    }
  }
  if (cls && character.classSkillChoices.length < cls.skillChoiceCount) {
    issues.push({
      id: 'class-skills',
      step: 7,
      severity: 'pendente',
      message: `Escolha mais ${cls.skillChoiceCount - character.classSkillChoices.length} perícia(s) da classe.`,
    });
  }
  if (maxWeaponMasteries > 0 && character.masteryWeaponIds.length < maxWeaponMasteries) {
    issues.push({
      id: 'mastery',
      step: 8,
      severity: 'aviso',
      message: `Você pode escolher mais ${maxWeaponMasteries - character.masteryWeaponIds.length} Maestria(s) de Arma.`,
    });
  }
  if (hasSpellcasting) {
    if (character.selectedCantripIds.length < maxCantrips) {
      issues.push({
        id: 'cantrips',
        step: 9,
        severity: 'aviso',
        message: `Escolha mais ${maxCantrips - character.selectedCantripIds.length} truque(s).`,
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

  return {
    proficiencyBonus: pb,
    abilities,
    abilityModifiers,
    abilityBreakdown,
    maxHp,
    hitDie,
    armorClass,
    armorClassFormula,
    initiative,
    initiativeFormula,
    speedFeet,
    speedMeters: feetToMeters(speedFeet),
    exhaustionPenalty,
    exhaustionSpeedPenaltyFeet,
    effectiveSpeedFeet,
    savingThrows,
    skills,
    passivePerception: skills.perception.passive,
    passiveInvestigation: skills.investigation.passive,
    passiveInsight: skills.insight.passive,
    spellcasting: {
      ability: spellAbility,
      abilityMod: spellAbilityMod,
      saveDc: 8 + pb + spellAbilityMod,
      attackBonus: pb + spellAbilityMod - exhaustionPenalty,
      maxCantrips,
      maxPreparedSpells,
      slots,
      hasSpellcasting,
    },
    weaponAttacks,
    maxWeaponMasteries,
    pointBuySpent,
    pointBuyRemaining,
    requiredFeatSlots,
    activeFeats,
    activeFeatures,
    skillProficiencies,
    issues,
    isComplete: issues.every((i) => i.severity !== 'pendente'),
  };
}

export function rollDice(
  label: string,
  count: number,
  sides: number,
  modifier: number,
  mode: 'normal' | 'vantagem' | 'desvantagem' = 'normal'
): RollLogEntry {
  const rolls: number[] = [];
  let chosen = 0;
  let detail: string | undefined;

  if (count === 1 && sides === 20 && mode !== 'normal') {
    const r1 = Math.floor(Math.random() * 20) + 1;
    const r2 = Math.floor(Math.random() * 20) + 1;
    rolls.push(r1, r2);
    chosen = mode === 'vantagem' ? Math.max(r1, r2) : Math.min(r1, r2);
    detail = `${mode === 'vantagem' ? 'Vantagem' : 'Desvantagem'} (${r1}, ${r2} → ${chosen})`;
  } else {
    for (let i = 0; i < count; i += 1) {
      const r = Math.floor(Math.random() * sides) + 1;
      rolls.push(r);
      chosen += r;
    }
  }

  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    label,
    formula: `${count}d${sides}${modifier === 0 ? '' : modifier > 0 ? `+${modifier}` : `${modifier}`}`,
    rolls,
    modifier,
    total: chosen + modifier,
    detail,
  };
}

export function rollDamageExpression(label: string, diceExpr: string, modifier: number): RollLogEntry {
  const match = diceExpr.trim().match(/^(\d+)d(\d+)$/i);
  if (!match) {
    return rollDice(label, 1, 6, modifier, 'normal');
  }
  return rollDice(label, Number(match[1]), Number(match[2]), modifier, 'normal');
}

export function createBlankCharacter(): Character {
  return {
    id: `char-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    updatedAt: new Date().toISOString(),
    name: '',
    playerName: '',
    alignment: 'Neutro',
    level: 1,
    xp: 0,
    notes: '',
    backstory: '',
    speciesId: 'humano',
    chosenSize: 'Médio',
    backgroundId: 'soldado',
    backgroundAbilities: { mode: '2-1', plusTwo: 'str', plusOne: 'con' },
    classId: 'guerreiro',
    featureChoices: {},
    abilityMethod: 'point_buy',
    baseAbilities: { str: 15, dex: 13, con: 14, int: 8, wis: 12, cha: 10 },
    hpMode: 'average',
    manualHpRolls: {},
    classSkillChoices: ['athletics', 'perception'],
    speciesSkillChoices: ['insight'],
    expertiseSkills: [],
    languages: ['Comum', 'Élfico', 'Anão'],
    featSelections: [
      {
        slotId: 'bg-origin',
        sourceLabel: 'Antecedente (Soldado)',
        levelAcquired: 1,
        allowedCategories: ['Origem'],
        featId: 'atacante-selvagem',
      },
      {
        slotId: 'species-origin-1',
        sourceLabel: 'Espécie (Humano)',
        levelAcquired: 1,
        allowedCategories: ['Origem'],
        featId: 'alerta',
      },
      {
        slotId: 'class-fs-1',
        sourceLabel: 'Estilo de Luta (Nível 1)',
        levelAcquired: 1,
        allowedCategories: ['Estilo de Luta'],
        featId: 'defesa',
      },
    ],
    equippedWeaponIds: ['espada-longa', 'arco-longo'],
    masteryWeaponIds: ['espada-longa', 'arco-longo', 'machadinha'],
    equippedArmorId: 'cota-de-malha',
    hasShield: true,
    inventoryItems: ['Mochila', 'Rações (10 dias)', 'Corda de cânhamo (15 m)', 'Cantil', 'Kit de curandeiro'],
    coins: { pp: 0, gp: 15, sp: 0, cp: 0 },
    selectedCantripIds: [],
    preparedSpellIds: [],
    currentHp: 12,
    tempHp: 0,
    spentHitDice: 0,
    usedSpellSlots: {},
    heroicInspiration: true,
    exhaustionLevel: 0,
    conditions: [],
    deathSaves: { successes: 0, failures: 0 },
  };
}

export function createSeedCharacters(): Character[] {
  const warrior: Character = {
    ...createBlankCharacter(),
    id: 'seed-aldric',
    name: 'Aldric Vane',
    playerName: 'Exemplo Base',
    alignment: 'Leal e Bom',
    level: 3,
    xp: 900,
    speciesId: 'humano',
    chosenSize: 'Médio',
    backgroundId: 'soldado',
    backgroundAbilities: { mode: '2-1', plusTwo: 'str', plusOne: 'con' },
    classId: 'guerreiro',
    subclassId: 'campeao',
    abilityMethod: 'point_buy',
    baseAbilities: { str: 15, dex: 12, con: 14, int: 10, wis: 13, cha: 8 },
    classSkillChoices: ['athletics', 'intimidation'],
    speciesSkillChoices: ['perception'],
    equippedWeaponIds: ['espada-longa', 'machado-grande', 'azagaia'],
    masteryWeaponIds: ['espada-longa', 'machado-grande', 'azagaia'],
    equippedArmorId: 'cota-de-malha',
    hasShield: true,
    backstory: 'Veterano da guarda fronteiriça criado para testar a ficha automatizada da edição 2024.',
    notes: 'Personagem de demonstração do esqueleto. Edite livremente ou crie um novo herói.',
    currentHp: 28,
    heroicInspiration: true,
  };

  const mage: Character = {
    ...createBlankCharacter(),
    id: 'seed-lyra',
    name: 'Lyra Solís',
    playerName: 'Exemplo Base',
    alignment: 'Neutro e Bom',
    level: 3,
    xp: 900,
    speciesId: 'elfo',
    lineageId: 'alto-elfo',
    chosenSize: 'Médio',
    backgroundId: 'sabio',
    backgroundAbilities: { mode: '2-1', plusTwo: 'int', plusOne: 'con' },
    classId: 'mago',
    subclassId: 'evocador',
    abilityMethod: 'point_buy',
    baseAbilities: { str: 8, dex: 14, con: 14, int: 15, wis: 12, cha: 10 },
    classSkillChoices: ['investigation', 'insight'],
    speciesSkillChoices: [],
    featSelections: [
      {
        slotId: 'bg-origin',
        sourceLabel: 'Antecedente (Sábio)',
        levelAcquired: 1,
        allowedCategories: ['Origem'],
        featId: 'iniciado-em-magia-mago',
      },
    ],
    equippedWeaponIds: ['adaga', 'bordao'],
    masteryWeaponIds: [],
    equippedArmorId: undefined,
    hasShield: false,
    inventoryItems: ['Grimório de viagem', 'Bolsa de componentes', 'Mochila de estudioso', 'Frasco de tinta'],
    coins: { pp: 0, gp: 25, sp: 0, cp: 0 },
    selectedCantripIds: ['raio-de-fogo', 'mao-maga', 'luz'],
    preparedSpellIds: ['armadura-arcana', 'escudo-arcano', 'misseis-magicos', 'sono', 'passo-nebuloso', 'teia'],
    currentHp: 20,
    heroicInspiration: false,
    backstory: 'Estudiosa de tomos arcanos que valida o motor de conjuração, espaços de magia e preparações.',
    notes: 'Clique na aba Magias ou Ficha para testar os espaços de 1º e 2º círculo.',
  };

  return [warrior, mage];
}
