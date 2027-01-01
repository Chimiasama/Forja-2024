import type { SourceBookId } from '../data/sources';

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

export type AbilityGenerationMethod = 'point_buy' | 'standard_array' | 'rolled' | 'manual';

export interface RolledAbilityEntry {
  id: number;
  dice: number[];
  dropped: number;
  total: number;
}

export type FeatCategory = 'Origem' | 'Geral' | 'Estilo de Luta' | 'Dádiva Épica';

export type SpellSchool =
  | 'Abjuração'
  | 'Adivinhação'
  | 'Conjuração'
  | 'Encantamento'
  | 'Evocação'
  | 'Ilusão'
  | 'Invocação'
  | 'Necromancia'
  | 'Transmutação';

export type WeaponMasteryProperty =
  | 'Afligir'
  | 'Derrubar'
  | 'Desacelerar'
  | 'Empurrar'
  | 'Entalhar'
  | 'Esfolar'
  | 'Fender'
  | 'Minar';

export type CasterType = 'none' | 'full' | 'half' | 'third' | 'pact';

export type SourceStatus = 'exemplo' | 'doc';

export interface CompendiumMeta {
  id: string;
  name: string;
  aliases?: string[];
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

export interface LineageSpellEntry {
  level: number;
  name: string;
  note?: string;
}

export interface SpeciesLineage {
  id: string;
  name: string;
  description: string;
  lore?: string;
  extraTraits?: string[];
  spellcastingNote?: string;
  overrideSpeedFeet?: number;
  overrideDarkvisionFeet?: number;
  allowsSpellcastingAbilityChoice?: boolean;
  spellsByLevel?: LineageSpellEntry[];
  source?: string;
}

export interface Species extends CompendiumMeta {
  summary: string;
  lore?: string[];
  heightNote?: string;
  lifespanNote?: string;
  creatureType: string;
  baseSpeed: number; // em pés (ex.: 30) — exibição também em metros (9 m)
  sizes: SizeOption[];
  darkvision?: number; // pés
  bonusHpPerLevel?: number;
  extraOriginFeatCount?: number;
  extraSkillChoiceCount?: number;
  extraSkillChoiceLabel?: string;
  extraSkillOptions?: SkillKey[];
  spellsByLevel?: LineageSpellEntry[];
  traits: FeatureEntry[];
  lineages?: SpeciesLineage[];
  /** Se verdadeiro, a seleção de linhagem não bloqueia validação (ex.: Aasimar Revelação Celestial, escolhida por uso). */
  lineageOptional?: boolean;
  /** Rótulo customizado para o seletor de linhagem da espécie. */
  lineageSectionLabel?: string;
}

export interface Background extends CompendiumMeta {
  summary: string;
  allowedAbilities: [AbilityKey, AbilityKey, AbilityKey];
  originFeatId: string;
  skillProficiencies: [SkillKey, SkillKey];
  toolProficiency: string;
  toolChoiceType?:
    | 'artisan'
    | 'instrument'
    | 'game'
    | 'game_or_instrument'
    | 'instrument_or_artisan'
    | 'navigator_or_herbalism';
  extraFixedTools?: string[];
  extraLanguageChoiceCount?: number;
  extraLanguageOptions?: string[];
  startingEquipment: string[];
  startingGold: number;
}

export interface Subclass {
  id: string;
  name: string;
  summary: string;
  features: FeatureEntry[];
  source?: string;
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
  bullets?: string[];
  setsSpeedZero?: boolean;
  incapacitated?: boolean;
  disadvantageAttacks?: boolean;
  advantageAttacksAgainst?: boolean;
  disadvantageAbilityChecks?: boolean;
  autoFailStrDexSaves?: boolean;
  autoCritWithin1_5m?: boolean;
  disadvantageDexSaves?: boolean;
  isExhaustion?: boolean;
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
  chosenTools?: string[];
  chosenExpertiseSkills?: SkillKey[]; // para Especialista em Perícia e Dádiva da Proficiência em Perícia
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
  action?: {
    label: string;
    toggleKey: string;
    value: boolean;
  };
}

export type CoinKey = 'pp' | 'gp' | 'ep' | 'sp' | 'cp';

export interface Coins {
  pp: number; // Platina (10 PO)
  gp: number; // Ouro (1 PO)
  ep: number; // Electrum (0,5 PO)
  sp: number; // Prata (0,1 PO)
  cp: number; // Cobre (0,01 PO)
}

export type InventoryItemCategory =
  | 'Arma'
  | 'Armadura'
  | 'Escudo'
  | 'Equipamento'
  | 'Consumível'
  | 'Ferramenta'
  | 'Tesouro'
  | 'Mágico';

export interface InventoryContainer {
  id: string;
  name: string;
  dropped?: boolean; // Se true (ex.: mochila largada / baú no acampamento), não soma na carga atual
  maxWeightKg?: number;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: InventoryItemCategory;
  quantity: number;
  weightKg: number; // peso unitário em kg
  valueGp: number; // valor unitário em PO
  containerId: string;
  equipped?: boolean;
  attuned?: boolean; // sintonização mágica (máx. 3)
  catalogRefId?: string;
  notes?: string;
  /** Bônus mágico de CA aplicado quando o item está equipado/sintonizado. */
  magicAcBonus?: number;
  /** Bônus mágico de ataque e dano para armas. */
  magicAttackBonus?: number;
}

export interface GearCatalogItem extends CompendiumMeta {
  category: InventoryItemCategory;
  weightKg: number;
  costGp: number;
  description: string;
  defaultQuantity?: number;
}

export interface CreatureAbilityStat {
  score: number;
  mod: number;
  save: number;
}

export interface CreatureEntryItem {
  name: string;
  description: string;
}

export type CreatureTag = 'wildshape' | 'familiar' | 'pact_familiar' | 'mount' | 'undead';

export interface CreatureStatBlock extends CompendiumMeta {
  size: 'Minúsculo' | 'Pequeno' | 'Médio' | 'Grande' | 'Enorme' | 'Colossal';
  creatureType: string;
  alignment: string;
  ac: number;
  initiativeMod: number;
  initiativeScore: number;
  hp: number;
  hpFormula: string;
  speed: string;
  hasFly?: boolean;
  hasSwim?: boolean;
  hasClimb?: boolean;
  hasBurrow?: boolean;
  abilities: Record<AbilityKey, CreatureAbilityStat>;
  skills?: string;
  vulnerabilities?: string;
  resistances?: string;
  immunities?: string;
  equipment?: string;
  senses: string;
  languages: string;
  cr: '0' | '1/8' | '1/4' | '1/2' | '1' | '2' | '3' | '4' | '5' | '6';
  crNumeric: number;
  xp: number;
  pb: number;
  page?: number;
  tags: CreatureTag[];
  traits?: CreatureEntryItem[];
  actions: CreatureEntryItem[];
  bonusActions?: CreatureEntryItem[];
  reactions?: CreatureEntryItem[];
}

export interface EncumbranceSettings {
  useVariantEncumbrance: boolean;
  countCoinWeight: boolean;
}

export type EncumbranceStatus =
  | 'normal'
  | 'sobrecarregado'
  | 'muito_sobrecarregado'
  | 'excesso';

export interface ComputedEncumbrance {
  equippedGearWeightKg: number;
  inventoryWeightKg: number;
  coinWeightKg: number;
  totalCoinCount: number;
  totalCarriedKg: number;
  totalStoredKg: number;
  sizeMultiplier: number;
  carryingCapacityKg: number;
  dragLiftPushKg: number;
  encumberedThresholdKg: number;
  heavilyEncumberedThresholdKg: number;
  status: EncumbranceStatus;
  speedPenaltyFeet: number;
  disadvantageOnPhysical: boolean;
  totalCoinsGp: number;
  totalItemsGp: number;
  totalWealthGp: number;
  attunedCount: number;
  attunedMax: number;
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
  portraitDataUrl?: string;
  /** Tema visual exclusivo desta ficha (undefined = segue o tema do app; 'limpo' = sem ornamentos). */
  sheetTheme?: string;

  speciesId: string;
  lineageId?: string;
  lineageSpellcastingAbility?: 'int' | 'wis' | 'cha';
  chosenSize: SizeOption;

  backgroundId: string;
  backgroundAbilities: BackgroundAbilityAllocation;

  classId: string;
  subclassId?: string;
  multiclass?: MulticlassEntry[];
  levelClassOrder?: string[]; // classe escolhida em cada nível (1..level)
  startingEquipmentOptionId?: string;
  backgroundEquipmentOption?: 'A' | 'B';
  featureChoices: Record<string, string[]>;
  enabledSources?: SourceBookId[];

  abilityMethod: AbilityGenerationMethod;
  baseAbilities: Record<AbilityKey, number>;
  rolledAbilityPool?: RolledAbilityEntry[];
  rolledAbilityAssignments?: Partial<Record<AbilityKey, number>>; // ability -> RolledAbilityEntry.id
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
  loadouts?: EquipmentLoadout[];
  activeLoadoutId?: string;
  containers: InventoryContainer[];
  inventoryItems: InventoryItem[];
  coins: Coins;
  encumbranceSettings: EncumbranceSettings;

  selectedCantripIds: string[];
  preparedSpellIds: string[];
  /** Seleções rastreadas por fonte (classe, subclasse 1/3 ou talento Iniciado em Magia) — D&D 2024. */
  spellSourceSelections?: Record<string, { cantripIds: string[]; spellIds: string[] }>;
  favoriteSpellIds?: string[];
  /** Acervo do Grimório do Mago (separado de preparedSpellIds). */
  grimoireSpellIds?: string[];
  /** Modo/elemento selecionado por magia modal/elemental (ex.: arma-elemental -> Ígneo). */
  activeSpellModes?: Record<string, string>;
  /** Ferramenta/instrumento/kit de jogo escolhido para o antecedente (28 antecedentes com escolha). */
  backgroundToolChoice?: string;
  /** Idiomas extras escolhidos em antecedentes legado/homebrew (SCAG/D&DU). */
  backgroundExtraLanguages?: string[];
  /** Toggle de empunhadura em 2 mãos para armas Versáteis (weaponId -> true). */
  versatileTwoHanded?: Record<string, boolean>;
  /** IDs de formas conhecidas de Forma Selvagem (Druida 2024). */
  knownWildShapeIds?: string[];
  /** Companheiro ativo selecionado na ficha (ex.: defensor-de-aco, fera-primal-terra). */
  activeCompanionId?: string;
  /** Sub-escolhas de projetos de Replicar Item Mágico (nome curinga / resistência). */
  artificeItemDetails?: Record<string, { customName?: string; damageType?: string }>;
  /** Arma específica que recebe o bônus de Replicar Item Mágico (opcional; se ausente aplica global). */
  artificerWeaponTargetId?: string;

  // Estado vivo da ficha
  currentHp: number;
  tempHp: number;
  spentHitDice: number;
  usedSpellSlots: Record<number, number>; // círculo -> gastos
  usedPactSpellSlots?: Record<number, number>; // Magia de Pacto (Bruxo) separada em multiclasse
  extraSpellSlots?: Record<number, number>; // espaços temporários (ex.: Criando Espaços de Feiticeiro)
  innateSorceryActive?: boolean;
  innateSorceryUsesUsed?: number;
  spentSorceryPoints?: number;
  sorcerousRestorationUsed?: boolean;
  arcaneRecoveryUsed?: boolean;
  naturalRecoveryUsed?: boolean;
  landTerrain?: 'arido' | 'polar' | 'temperado' | 'tropical' | 'selva' | 'ceu' | 'subaquatico' | 'vulcanico'; // Círculo da Terra (padrão: 'arido')
  activeStarForm?: 'arqueiro' | 'calice' | 'dragao'; // Círculo das Estrelas (padrão: 'arqueiro')
  resourceUses?: Record<string, number>; // id do recurso -> quantidade gasta
  activeToggles?: Record<string, boolean>; // ex.: furia, marca-cacador, revelacao-celestial, forma-grande
  heroicInspiration: boolean;
  concentratingSpell?: string; // ''/undefined = sem concentração; string = nome ou 'Concentrando'
  exhaustionLevel: number; // 0-6 (regra 2024: -2 por nível em Testes de D20)
  conditions: string[];
  deathSaves: DeathSaves;

  // Etapa 6: ajustes manuais com justificativa, diário de XP/ouro e histórico de subida de nível
  manualAdjustments?: ManualAdjustment[];
  journal?: JournalEntry[];
  levelUpHistory?: LevelUpSnapshot[];

  // Estado de criação (rascunho no wizard até finalizar explicitamente)
  isDraft?: boolean;
  wizardStep?: number;
  wizardSizeChosen?: boolean;
  wizardAbilitiesConfirmed?: boolean;
  /** Meta de nível opcional definida no assistente (ex.: 10) para subida guiada com pausa/retomada. */
  targetLevel?: number;
  /**
   * Nível em uso na ficha ativa (estilo Pathbuilder 2e).
   * Quando definido e menor que `level` (nível construído/planejado),
   * a ficha ativa exibe apenas os recursos e escolhas até `playLevel`
   * sem apagar o que já foi planejado para níveis superiores.
   */
  playLevel?: number;
  /** Marca se o ouro extra oficial do patamar inicial (PHB 2024) já foi aplicado. */
  startingTierGoldApplied?: boolean;
}

export type ManualAdjustmentStat =
  | 'ca'
  | 'hpMax'
  | 'initiative'
  | 'attackBonus'
  | 'saveDc'
  | 'speedFeet';

export interface ManualAdjustment {
  id: string;
  stat: ManualAdjustmentStat;
  value: number;
  source: string;
  reason: string;
  createdAt: string;
}

export interface JournalEntry {
  id: string;
  date: string;
  type: 'xp' | 'gp' | 'nota';
  delta?: number;
  description: string;
}

export interface LevelUpSnapshot {
  savedAt: string;
  fromLevel: number;
  toLevel: number;
  summary: string;
  snapshot: Omit<Character, 'levelUpHistory'>;
}

export interface ValidationIssue {
  id: string;
  step: number;
  severity: 'pendente' | 'aviso';
  message: string;
}

export interface ExtraDamageDice {
  id: string;
  label: string;
  diceExpr: string; // '' para bônus fixo puro (ex.: Revelação Celestial +BP)
  flatBonus?: number; // ex.: floor(barbLvl / 2) em Fúria Divina ou BP em Aasimar
  damageType?: string;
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
  heavyWeaponDisadvantage?: boolean;
  rageBonusApplied?: number;
  loadoutRole?: 'primary' | 'secondary';
  fightingStyleTags?: string[];
  extraDamageDice?: ExtraDamageDice[];
}

export interface EquipmentLoadout {
  id: string;
  name: string;
  primaryWeaponId?: string;
  secondaryWeaponId?: string;
  hasShield?: boolean;
}

export interface MulticlassEntry {
  classId: string;
  level: number;
  subclassId?: string;
}

export interface ComputedCharacter {
  proficiencyBonus: number;
  abilities: Record<AbilityKey, number>;
  abilityModifiers: Record<AbilityKey, number>;
  abilityBreakdown: Record<AbilityKey, { base: number; background: number; feats: number; cap: number }>;
  maxHp: number;
  hitDie: number;
  hitDicePool: { sides: number; count: number }[];
  isMulticlass: boolean;
  classLevels: {
    classId: string;
    className: string;
    level: number;
    hitDie: number;
    subclassId?: string;
    subclassName?: string;
  }[];
  armorClass: number;
  armorClassFormula: string;
  armorClassAlternatives?: { ac: number; formula: string }[];
  unarmoredAcWinner?: string;
  /** Bônus de ataque/dano desarmado vindo de Faixas de Poder Desarmado +1/+2 (Artífice). */
  artificerUnarmedBonus?: number;
  /** Quantidade de itens mágicos sintonizados no inventário (máximo 3 em D&D 2024). */
  attunedCount?: number;
  armorStrengthPenaltyFeet: number;
  armorStealthDisadvantage: boolean;
  armorProficiencyMissing: boolean;
  shieldProficiencyMissing: boolean;
  rageDamageBonus: number;
  initiative: number;
  initiativeFormula: string;
  speedFeet: number;
  speedMeters: number;
  darkvisionFeet: number;
  resistances?: string[];
  exhaustionPenalty: number;
  exhaustionSpeedPenaltyFeet: number;
  effectiveSpeedFeet: number;
  conditionEffects: {
    activeIds: string[];
    speedZero: boolean;
    speedZeroBy: string[];
    incapacitated: boolean;
    disadvantageAttacks: boolean;
    advantageAttacksAgainst: boolean;
    disadvantageAbilityChecks: boolean;
    autoFailStrDexSaves: boolean;
    autoCritWithin1_5m: boolean;
    disadvantageDexSaves: boolean;
    isInvisible: boolean;
    alerts: string[];
  };
  encumbrance: ComputedEncumbrance;
  lineageSpells: {
    level: number;
    name: string;
    note?: string;
    unlocked: boolean;
    ability: AbilityKey;
    saveDc: number;
    attackBonus: number;
  }[];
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
    baseSlots: Record<number, number>;
    extraSlots: Record<number, number>;
    pactSlots?: Record<number, number>;
    combinedCasterLevel?: number;
    hasSpellcasting: boolean;
    innateSorceryActive: boolean;
  };
  weaponAttacks: ComputedWeaponAttack[];
  maxWeaponMasteries: number;
  pointBuySpent: number;
  pointBuyRemaining: number;
  requiredFeatSlots: Omit<CharacterFeatSelection, 'featId' | 'isAsi' | 'asiIncreases' | 'chosenAbility' | 'chosenSkills' | 'chosenTools' | 'chosenExpertiseSkills'>[];
  activeFeats: Feat[];
  activeFeatures: FeatureEntry[];
  skillProficiencies: Set<SkillKey>;
  skillSources: Partial<Record<SkillKey, string[]>>;
  expertiseSources: Partial<Record<SkillKey, string[]>>;
  toolProficiencies: { name: string; sources: string[] }[];
  issues: ValidationIssue[];
  isComplete: boolean;
}
