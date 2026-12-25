export type AbilityKey = 'str' | 'dex' | 'con' | 'int' | 'wis' | 'cha';

export type SkillKey =
  | 'acrobatics'
  | 'animal_handling'
  | 'arcana'
  | 'athletics'
  | 'deception'
  | 'history'
  | 'insight'
  | 'intimidation'
  | 'investigation'
  | 'medicine'
  | 'nature'
  | 'perception'
  | 'performance'
  | 'persuasion'
  | 'religion'
  | 'sleight_of_hand'
  | 'stealth'
  | 'survival';

export type SizeOption = 'Pequeno' | 'Médio' | 'Grande';

export type AbilityGenerationMethod = 'point_buy' | 'standard_array' | 'manual';

export type FeatCategory = 'Origem' | 'Geral' | 'Estilo de Luta' | 'Dádiva Épica';

export type SpellSchool =
  | 'Abjuração'
  | 'Adivinhação'
  | 'Conjuração'
  | 'Encantamento'
  | 'Evocação'
  | 'Ilusão'
  | 'Necromancia'
  | 'Transmutação';

export type WeaponMasteryProperty =
  | 'Afastar'
  | 'Ágil'
  | 'Atrapalhar'
  | 'Derrubar'
  | 'Lentificar'
  | 'Mínimo'
  | 'Trespassar'
  | 'Vexar';

export type CasterType = 'none' | 'full' | 'half' | 'third' | 'pact';

export type SourceStatus = 'exemplo' | 'doc';

export interface CompendiumMeta {
  id: string;
  name: string;
  source?: string;
  sourceStatus?: SourceStatus;
}

export interface FeatureEntry {
  id: string;
  name: string;
  level?: number;
  description: string;
  choiceKey?: string;
  choiceLabel?: string;
  choiceOptions?: string[];
  choiceCount?: number;
}

export interface SpeciesLineage {
  id: string;
  name: string;
  description: string;
  extraTraits?: string[];
  spellcastingNote?: string;
}

export interface Species extends CompendiumMeta {
  summary: string;
  creatureType: string;
  baseSpeed: number; // em pés (ex.: 30) — exibição também em metros (9 m)
  sizes: SizeOption[];
  darkvision?: number; // pés
  bonusHpPerLevel?: number;
  extraOriginFeatCount?: number;
  extraSkillChoiceCount?: number;
  traits: FeatureEntry[];
  lineages?: SpeciesLineage[];
}

export interface Background extends CompendiumMeta {
  summary: string;
  allowedAbilities: [AbilityKey, AbilityKey, AbilityKey];
  originFeatId: string;
  skillProficiencies: [SkillKey, SkillKey];
  toolProficiency: string;
  startingEquipment: string[];
  startingGold: number;
}

export interface Subclass {
  id: string;
  name: string;
  summary: string;
  features: FeatureEntry[];
}

export interface ClassProgressionRow {
  level: number;
  features: string[];
  weaponMasteries?: number;
  cantripsKnown?: number;
  preparedSpells?: number;
  asiOrFeat?: boolean;
  fightingStyleChoice?: boolean;
  subclassChoice?: boolean;
  epicBoonChoice?: boolean;
  extraNotes?: string;
}

export interface CharacterClass extends CompendiumMeta {
  summary: string;
  hitDie: 6 | 8 | 10 | 12;
  primaryAbilities: AbilityKey[];
  savingThrowProficiencies: [AbilityKey, AbilityKey];
  armorTraining: string[];
  weaponProficiencies: string[];
  toolProficiencies: string[];
  skillChoiceCount: number;
  skillOptions: SkillKey[];
  startingEquipmentOptions: {
    id: string;
    label: string;
    items: string[];
    gold: number;
  }[];
  spellcasting?: {
    ability: AbilityKey;
    casterType: CasterType;
    spellListId: string;
    preparesSpells: boolean;
    focus: string;
  };
  subclassUnlockLevel: number;
  subclasses: Subclass[];
  features: FeatureEntry[];
  progression: ClassProgressionRow[];
}

export interface Feat extends CompendiumMeta {
  category: FeatCategory;
  summary: string;
  prerequisiteText?: string;
  minLevel?: number;
  minAbility?: Partial<Record<AbilityKey, number>>;
  requiresSpellcasting?: boolean;
  requiresFightingStyleFeature?: boolean;
  repeatable?: boolean;
  abilityBonusOptions?: AbilityKey[];
  abilityBonusAmount?: number;
  abilityCap?: number; // 20 para Gerais, 30 para Dádivas Épicas
  grantsBonusHpPerLevel?: number;
  grantsInitiativeProficiency?: boolean;
  grantsDefenseAcBonus?: number;
  grantsDuelingDamageBonus?: number;
  grantsSkillChoiceCount?: number;
  grantsSpellcastingNote?: string;
  benefits: string[];
}

export interface Spell extends CompendiumMeta {
  level: number; // 0 = Truque
  school: SpellSchool;
  castingTime: string;
  range: string;
  components: {
    v: boolean;
    s: boolean;
    m?: string;
  };
  duration: string;
  concentration: boolean;
  ritual: boolean;
  classIds: string[];
  summary: string;
  description: string;
  higherLevels?: string;
}

export interface Weapon extends CompendiumMeta {
  category: 'Simples Corpo a Corpo' | 'Simples à Distância' | 'Marcial Corpo a Corpo' | 'Marcial à Distância';
  damageDice: string;
  damageType: 'Cortante' | 'Perfurante' | 'Contundente';
  properties: string[];
  mastery: WeaponMasteryProperty;
  range?: string;
  weightKg: number;
  costGp: number;
  finesse?: boolean;
  ranged?: boolean;
}

export interface Armor extends CompendiumMeta {
  category: 'Leve' | 'Média' | 'Pesada' | 'Escudo';
  baseAc: number;
  addDex: boolean;
  dexCap?: number;
  minStrength?: number;
  stealthDisadvantage: boolean;
  weightKg: number;
  costGp: number;
}

export interface SkillDefinition {
  key: SkillKey;
  label: string;
  ability: AbilityKey;
}

export interface ConditionDefinition {
  id: string;
  name: string;
  summary: string;
}

export interface BackgroundAbilityAllocation {
  mode: '2-1' | '1-1-1';
  plusTwo?: AbilityKey;
  plusOne?: AbilityKey;
}

export interface CharacterFeatSelection {
  slotId: string;
  sourceLabel: string;
  levelAcquired: number;
  allowedCategories: FeatCategory[];
  featId: string;
  isAsi?: boolean;
  asiIncreases?: AbilityKey[]; // 2 entradas (+1/+1 ou +2 se repetida)
  chosenAbility?: AbilityKey; // para talentos gerais que dão +1 em atributo
  chosenSkills?: SkillKey[];
}

export interface DeathSaves {
  successes: number; // 0-3
  failures: number; // 0-3
}

export interface RollLogEntry {
  id: string;
  timestamp: string;
  label: string;
  formula: string;
  rolls: number[];
  modifier: number;
  total: number;
  detail?: string;
}

export interface Character {
  id: string;
  updatedAt: string;
  name: string;
  playerName: string;
  alignment: string;
  level: number;
  xp: number;
  notes: string;
  backstory: string;

  speciesId: string;
  lineageId?: string;
  chosenSize: SizeOption;

  backgroundId: string;
  backgroundAbilities: BackgroundAbilityAllocation;

  classId: string;
  subclassId?: string;
  startingEquipmentOptionId?: string;
  featureChoices: Record<string, string[]>;

  abilityMethod: AbilityGenerationMethod;
  baseAbilities: Record<AbilityKey, number>;
  hpMode: 'average' | 'manual';
  manualHpRolls: Record<number, number>; // nível -> valor do dado

  classSkillChoices: SkillKey[];
  speciesSkillChoices: SkillKey[];
  expertiseSkills: SkillKey[];
  languages: string[];

  featSelections: CharacterFeatSelection[];

  equippedWeaponIds: string[];
  masteryWeaponIds: string[];
  equippedArmorId?: string;
  hasShield: boolean;
  inventoryItems: string[];
  coins: {
    pp: number;
    gp: number;
    sp: number;
    cp: number;
  };

  selectedCantripIds: string[];
  preparedSpellIds: string[];

  // Estado vivo da ficha
  currentHp: number;
  tempHp: number;
  spentHitDice: number;
  usedSpellSlots: Record<number, number>; // círculo -> gastos
  heroicInspiration: boolean;
  exhaustionLevel: number; // 0-6 (regra 2024: -2 por nível em Testes de D20)
  conditions: string[];
  deathSaves: DeathSaves;
}

export interface ValidationIssue {
  id: string;
  step: number;
  severity: 'pendente' | 'aviso';
  message: string;
}

export interface ComputedWeaponAttack {
  weapon: Weapon;
  abilityUsed: AbilityKey;
  attackBonus: number;
  damageDice: string;
  damageBonus: number;
  damageType: string;
  isProficient: boolean;
  isMastered: boolean;
  masteryDescription: string;
}

export interface ComputedCharacter {
  proficiencyBonus: number;
  abilities: Record<AbilityKey, number>;
  abilityModifiers: Record<AbilityKey, number>;
  abilityBreakdown: Record<AbilityKey, { base: number; background: number; feats: number; cap: number }>;
  maxHp: number;
  hitDie: number;
  armorClass: number;
  armorClassFormula: string;
  initiative: number;
  initiativeFormula: string;
  speedFeet: number;
  speedMeters: number;
  exhaustionPenalty: number;
  exhaustionSpeedPenaltyFeet: number;
  effectiveSpeedFeet: number;
  savingThrows: Record<AbilityKey, { modifier: number; proficient: boolean }>;
  skills: Record<SkillKey, { modifier: number; proficient: boolean; expertise: boolean; passive: number }>;
  passivePerception: number;
  passiveInvestigation: number;
  passiveInsight: number;
  spellcasting: {
    ability: AbilityKey;
    abilityMod: number;
    saveDc: number;
    attackBonus: number;
    maxCantrips: number;
    maxPreparedSpells: number;
    slots: Record<number, number>;
    hasSpellcasting: boolean;
  };
  weaponAttacks: ComputedWeaponAttack[];
  maxWeaponMasteries: number;
  pointBuySpent: number;
  pointBuyRemaining: number;
  requiredFeatSlots: Omit<CharacterFeatSelection, 'featId' | 'isAsi' | 'asiIncreases' | 'chosenAbility' | 'chosenSkills'>[];
  activeFeats: Feat[];
  activeFeatures: FeatureEntry[];
  skillProficiencies: Set<SkillKey>;
  issues: ValidationIssue[];
  isComplete: boolean;
}
