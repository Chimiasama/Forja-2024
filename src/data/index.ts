import { SPECIES } from './species';
import { BACKGROUNDS } from './backgrounds';
import { CLASSES, INVOCACOES_MISTICAS, MANOBRAS_MESTRE_BATALHA } from './classes';
import { FEATS } from './feats';
import { AU_2026_BACKGROUNDS, AU_2026_ORIGIN_FEATS } from './supplements/arcanaUnleashed2026';
import { AU_2026_EXTRA_FEATS } from './supplements/arcanaUnleashedFeats';
import {
  EFA_BACKGROUNDS,
  EFA_DRAGONMARK_FEATS,
  EFA_GREATER_DRAGONMARK_FEATS,
} from './supplements/eberronEfa';
import { COMPENDIUM_EXTRA_FEATS } from './supplements/compendiumFeats';
import { SCAG_BACKGROUNDS } from './supplements/compendiumBackgrounds';
import { EFA_SPECIES } from './supplements/eberronSpecies';
import { FR_2025_GLOSSARY_ENTRIES } from './supplements/forgottenRealms2025';
import { FR_2025_BACKGROUNDS } from './supplements/fr2025Backgrounds';
import { FR_2025_FEATS } from './supplements/fr2025Feats';
import { COMPENDIUM_LEGACY_SPECIES } from './supplements/compendiumSpecies';
import { DNDU_SPECIES } from './supplements/dnduSpecies';
import { DNDU_EXTRA_LINEAGES, DNDU_GENASI_SPECIES } from './supplements/dnduSubraces';
import { DNDU_INVOCACOES_MISTICAS } from './supplements/dnduInvocations';
import { DNDU_BACKGROUNDS, DNDU_FEATS } from './supplements/dnduBackgroundsAndFeats';
import {
  ESCOLAS_DE_MAGIA,
  MAGIAS_PREPARADAS_POR_CLASSE,
  REGRAS_CONJURACAO_CAP7,
  SPELL_CLASS_LABELS,
} from './spells/rules';
import {
  AIR_AND_WATER_VEHICLES,
  ARMORS,
  DEFAULT_CONTAINERS,
  GEAR_CATALOG,
  LIFESTYLE_EXPENSES,
  MOUNTS_TABLE,
  SCROLL_CRAFTING_COSTS,
  SHIELD_STATS,
  SPELLCASTING_SERVICES,
  TACK_AND_DRAWN_VEHICLES,
  TRAVEL_AND_HIRELING_SERVICES,
  WEAPONS,
} from './equipment';
import { CREATURES } from './creatures';
import {
  ALIGNMENTS,
  COMMON_LANGUAGES,
  CONDITIONS,
  RARE_LANGUAGES,
  SKILLS,
  STANDARD_LANGUAGES,
} from './skills';
import {
  CORE_ACTIONS,
  STANDARD_ARRAY_BY_CLASS,
  TRAVEL_PACE,
  TRINKETS_100,
  XP_BY_LEVEL,
} from './rules';
import {
  CRIANDO_ESPACOS_FEITICEIRO,
  FEITICEIRO_SUBCLASS_SPELLS,
  MANIFESTACOES_DA_ORDEM,
  METAMAGIA_OPCOES,
  SURTO_MAGIA_SELVAGEM,
} from './sorcerer';
import {
  CARRY_CAPACITY_TABLE,
  DAMAGE_TYPES_TABLE,
  DAILY_NEEDS_TABLE,
  GLOSSARY_ABBREVIATIONS,
  INFLUENCE_TESTS_TABLE,
  KNOWLEDGE_AREAS_TABLE,
  OBJECT_AC_TABLE,
  OBJECT_HP_TABLE,
  RULES_GLOSSARY,
  SEARCH_SKILLS_TABLE,
} from './glossary';

/**
 * Ponto único de entrada do compêndio oficial D&D 2024 (PT-BR).
 * Nota: o catálogo completo de magias é carregado sob demanda via `src/data/spellsLoader.ts`.
 */
export const COMPENDIUM = {
  species: [...SPECIES, ...EFA_SPECIES, ...DNDU_SPECIES, DNDU_GENASI_SPECIES, ...COMPENDIUM_LEGACY_SPECIES].map((sp) => {
    const extra = DNDU_EXTRA_LINEAGES[sp.id];
    if (!extra) return sp;
    const wasOptional = sp.lineageOptional ?? (sp.lineages === undefined || sp.lineages.length === 0);
    return { ...sp, lineageOptional: wasOptional, lineages: [...(sp.lineages ?? []), ...extra] };
  }),
  backgrounds: [
    ...BACKGROUNDS,
    ...AU_2026_BACKGROUNDS,
    ...EFA_BACKGROUNDS,
    ...SCAG_BACKGROUNDS,
    ...DNDU_BACKGROUNDS,
    ...FR_2025_BACKGROUNDS,
  ],
  classes: CLASSES,
  feats: [
    ...FEATS,
    ...AU_2026_ORIGIN_FEATS,
    ...AU_2026_EXTRA_FEATS,
    ...EFA_DRAGONMARK_FEATS,
    ...EFA_GREATER_DRAGONMARK_FEATS,
    ...COMPENDIUM_EXTRA_FEATS,
    ...DNDU_FEATS,
    ...FR_2025_FEATS,
  ],
  creatures: CREATURES,
  weapons: WEAPONS,
  armors: ARMORS,
  gearCatalog: GEAR_CATALOG,
  shieldStats: SHIELD_STATS,
  defaultContainers: DEFAULT_CONTAINERS,
  scrollCraftingCosts: SCROLL_CRAFTING_COSTS,
  mountsTable: MOUNTS_TABLE,
  tackAndDrawnVehicles: TACK_AND_DRAWN_VEHICLES,
  airAndWaterVehicles: AIR_AND_WATER_VEHICLES,
  lifestyleExpenses: LIFESTYLE_EXPENSES,
  travelAndHirelingServices: TRAVEL_AND_HIRELING_SERVICES,
  spellcastingServices: SPELLCASTING_SERVICES,
  skills: SKILLS,
  languages: STANDARD_LANGUAGES,
  commonLanguages: COMMON_LANGUAGES,
  rareLanguages: RARE_LANGUAGES,
  alignments: ALIGNMENTS,
  conditions: CONDITIONS,
  manobras: MANOBRAS_MESTRE_BATALHA,
  invocacoes: [...INVOCACOES_MISTICAS, ...DNDU_INVOCACOES_MISTICAS],
  xpByLevel: XP_BY_LEVEL,
  standardArrayByClass: STANDARD_ARRAY_BY_CLASS,
  coreActions: CORE_ACTIONS,
  travelPace: TRAVEL_PACE,
  trinkets100: TRINKETS_100,
  sorcerer: {
    metamagia: METAMAGIA_OPCOES,
    criandoEspacos: CRIANDO_ESPACOS_FEITICEIRO,
    manifestacoesOrdem: MANIFESTACOES_DA_ORDEM,
    surtoMagiaSelvagem: SURTO_MAGIA_SELVAGEM,
    subclassSpells: FEITICEIRO_SUBCLASS_SPELLS,
  },
  spellRules: {
    classLabels: SPELL_CLASS_LABELS,
    preparedByClass: MAGIAS_PREPARADAS_POR_CLASSE,
    schools: ESCOLAS_DE_MAGIA,
    rules: REGRAS_CONJURACAO_CAP7,
  },
  glossary: {
    entries: [...RULES_GLOSSARY, ...FR_2025_GLOSSARY_ENTRIES],
    abbreviations: GLOSSARY_ABBREVIATIONS,
    knowledgeAreas: KNOWLEDGE_AREAS_TABLE,
    influenceTests: INFLUENCE_TESTS_TABLE,
    searchSkills: SEARCH_SKILLS_TABLE,
    carryCapacity: CARRY_CAPACITY_TABLE,
    objectAc: OBJECT_AC_TABLE,
    objectHp: OBJECT_HP_TABLE,
    dailyNeeds: DAILY_NEEDS_TABLE,
    damageTypes: DAMAGE_TYPES_TABLE,
  },
};
