import { SPECIES } from './species';
import { BACKGROUNDS } from './backgrounds';
import { CLASSES, INVOCACOES_MISTICAS, MANOBRAS_MESTRE_BATALHA } from './classes';
import { FEATS } from './feats';
import { SPELLS } from './spells';
import {
  ESCOLAS_DE_MAGIA,
  MAGIAS_PREPARADAS_POR_CLASSE,
  REGRAS_CONJURACAO_CAP7,
  SPELL_CLASS_LABELS,
} from './spells/rules';
import {
  ARMORS,
  DEFAULT_CONTAINERS,
  GEAR_CATALOG,
  MOUNTS_TABLE,
  SCROLL_CRAFTING_COSTS,
  SHIELD_STATS,
  WEAPONS,
} from './equipment';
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
 */
export const COMPENDIUM = {
  species: SPECIES,
  backgrounds: BACKGROUNDS,
  classes: CLASSES,
  feats: FEATS,
  spells: SPELLS,
  weapons: WEAPONS,
  armors: ARMORS,
  gearCatalog: GEAR_CATALOG,
  shieldStats: SHIELD_STATS,
  defaultContainers: DEFAULT_CONTAINERS,
  scrollCraftingCosts: SCROLL_CRAFTING_COSTS,
  mountsTable: MOUNTS_TABLE,
  skills: SKILLS,
  languages: STANDARD_LANGUAGES,
  commonLanguages: COMMON_LANGUAGES,
  rareLanguages: RARE_LANGUAGES,
  alignments: ALIGNMENTS,
  conditions: CONDITIONS,
  manobras: MANOBRAS_MESTRE_BATALHA,
  invocacoes: INVOCACOES_MISTICAS,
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
    entries: RULES_GLOSSARY,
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

export interface CompendiumDocSection {
  file: string;
  title: string;
  targetModule: string;
  loadedCount: number;
  unitLabel: string;
  description: string;
  templateSnippet: string;
}

export const DOC_GUIDE_SECTIONS: CompendiumDocSection[] = [
  {
    file: 'doc/01_especies.md',
    title: 'Espécies & Linhagens',
    targetModule: 'src/data/species.ts',
    loadedCount: SPECIES.length,
    unitLabel: 'espécies oficiais',
    description: 'Deslocamento, tamanho, visão no escuro, traços raciais, bônus de PV por nível e linhagens.',
    templateSnippet: `## Nome da Espécie\n- Tipo: Humanoide\n- Tamanho: Médio ou Pequeno\n- Deslocamento: 9 m (30 pés)`,
  },
  {
    file: 'doc/02_antecedentes.md',
    title: 'Antecedentes',
    targetModule: 'src/data/backgrounds.ts',
    loadedCount: BACKGROUNDS.length,
    unitLabel: 'antecedentes oficiais',
    description: 'Os 3 atributos elegíveis (+2/+1 ou +1/+1/+1), 2 perícias, proficiência em ferramenta, Talento de Origem e equipamento inicial.',
    templateSnippet: `## Nome do Antecedente\n- Atributos: FOR, DES, CON\n- Talento de Origem: Nome do Talento`,
  },
  {
    file: 'doc/03_classes_subclasses.md',
    title: 'Classes & Subclasses',
    targetModule: 'src/data/classes.ts',
    loadedCount: CLASSES.length,
    unitLabel: 'classes oficiais (48 subclasses)',
    description: 'Dado de Vida, salvaguardas, treinamentos, tabela de progressão 1–20, maestrias de arma, conjuração, manobras e invocações.',
    templateSnippet: `## Nome da Classe\n- Dado de Vida: d10\n- Subclasses (nível 3)`,
  },
  {
    file: 'doc/04_talentos.md',
    title: 'Talentos',
    targetModule: 'src/data/feats.ts',
    loadedCount: FEATS.length,
    unitLabel: 'talentos oficiais',
    description: 'Talentos de Origem, Estilo de Luta, Gerais (nível 4+) e Dádivas Épicas (nível 19+).',
    templateSnippet: `## Nome do Talento\n- Categoria: Origem | Geral | Estilo de Luta | Dádiva Épica`,
  },
  {
    file: 'doc/05_magias.md',
    title: 'Magias',
    targetModule: 'src/data/spells.ts',
    loadedCount: SPELLS.length,
    unitLabel: 'magias oficiais',
    description: 'Truques e círculos 1º a 9º, escola, tempo de conjuração, alcance, componentes, concentração, ritual e listas de classe.',
    templateSnippet: `## Nome da Magia\n- Círculo: 0 a 9 | Escola: Evocação`,
  },
  {
    file: 'doc/06_equipamentos_maestrias.md',
    title: 'Equipamentos & Maestrias',
    targetModule: 'src/data/equipment.ts',
    loadedCount: WEAPONS.length + ARMORS.length,
    unitLabel: 'armas e armaduras',
    description: 'Armas com propriedades de Maestria 2024 oficiais (Afligir, Ágil, Derrubar, Drenar, Empurrar, Garantido, Lentidão, Trespassar), armaduras e itens.',
    templateSnippet: `## Nome da Arma\n- Maestria: Drenar\n- Peso: 1,5 kg | Custo: 15 PO`,
  },
];
