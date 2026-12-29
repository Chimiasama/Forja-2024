import {
  AbilityKey,
  Character,
  SkillKey,
  ValidationIssue,
} from '../types/dnd2024';
import { COMPENDIUM } from '../data';
import { isSourceEnabled } from '../data/sources';
import { METAMAGIA_OPCOES } from '../data/sorcerer';
import { MANOBRAS_MESTRE_BATALHA } from '../data/classes/martials';
import {
  ARMORER_MODEL_OPTIONS,
  ARQUEIRO_ARCANO_DISPAROS,
  ARTIFICE_PROJETOS_ITEM_MAGICO,
  BESTIAL_SOUL_OPTIONS,
  COSMIC_PHASE_OPTIONS,
  DIVINE_SOUL_AFFINITIES,
  DRACONIC_ELEMENT_OPTIONS,
  DRAGON_PATRON_LINEAGES,
  ELEMENTAL_MASTERY_CANTRIPS,
  ELEMENTAL_SPECIALTY_OPTIONS,
  ELEMENTAL_TALENT_SCHOOLS,
  FIEND_RESISTANCE_OPTIONS,
  FIRE_GUARDIAN_SPELLS_17,
  FIRE_GUARDIAN_SPELLS_3,
  FIRE_GUARDIAN_SPELLS_9,
  GENIE_PATRON_OPTIONS,
  GREEN_WARDEN_AVATAR_OPTIONS,
  INVOCACAO_META,
  MARINER_SPELLS_17,
  MARINER_SPELLS_3,
  MARINER_SPELLS_9,
  PRIMAL_COMPANION_OPTIONS,
  RUNE_KNIGHT_RUNES,
  SCION_ALLEGIANCE_OPTIONS,
  SEA_DOMAIN_WATER_OPTIONS,
  SEEDS_SPIRIT_OPTIONS,
  STORM_HERALD_AURAS,
  TRANSMUTER_STONE_OPTIONS,
  VESTIGE_COMPANION_OPTIONS,
  VESTIGE_DOMAIN_OPTIONS,
  WILD_HEART_ASPECT_OPTIONS,
} from '../data/classChoices';
import { getEffectiveClassEntries } from './multiclass';

export type ClassChoiceCategory =
  | 'repertoire'
  | 'structural'
  | 'rest'
  | 'proficiency';

export type ClassChoiceSwapRule =
  | 'fixed'
  | 'level'
  | 'new_option'
  | 'rest_long'
  | 'rest_short_long';

export interface ClassChoiceOption {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  group?: string;
  metaRight?: string;
  minLevel?: number;
  requiresIds?: string[];
  repeatable?: boolean;
  tag?: string;
}

export interface ClassChoiceDef {
  key: string;
  classId: string;
  subclassId?: string;
  unlockLevel: number;
  label: string;
  shortLabel: string;
  category: ClassChoiceCategory;
  swapRule: ClassChoiceSwapRule;
  swapNote: string;
  maxCount: (classLevel: number, character: Character) => number;
  options: (classLevel: number, character: Character) => ClassChoiceOption[];
  /** Níveis em que o número máximo de escolhas aumenta (além de unlockLevel). */
  expansionLevels?: number[];
  /** Nível de subclasse/classe associado para exibir na linha de evolução do PlannerWorkspace. */
  plannerStep?: number;
  /** Quando verdadeiro, não gera pendência obrigatória se vazio. */
  optional?: boolean;
}

export function getRuneKnightRunesMaxCount(fighterLevel: number): number {
  if (fighterLevel >= 15) return 5;
  if (fighterLevel >= 10) return 4;
  if (fighterLevel >= 7) return 3;
  if (fighterLevel >= 3) return 2;
  return 0;
}

export function getMetamagicMaxCount(sorcererLevel: number): number {
  if (sorcererLevel >= 17) return 6;
  if (sorcererLevel >= 10) return 4;
  if (sorcererLevel >= 2) return 2;
  return 0;
}

export function getInvocationsMaxCount(warlockLevel: number): number {
  if (warlockLevel >= 18) return 10;
  if (warlockLevel >= 15) return 9;
  if (warlockLevel >= 12) return 8;
  if (warlockLevel >= 9) return 7;
  if (warlockLevel >= 7) return 6;
  if (warlockLevel >= 5) return 5;
  if (warlockLevel >= 2) return 3;
  if (warlockLevel >= 1) return 1;
  return 0;
}

export function getArtificerBlueprintsMaxCount(artificerLevel: number): number {
  if (artificerLevel >= 18) return 8;
  if (artificerLevel >= 14) return 7;
  if (artificerLevel >= 10) return 6;
  if (artificerLevel >= 6) return 5;
  if (artificerLevel >= 2) return 4;
  return 0;
}

export function getArtificerActiveItemsMaxCount(artificerLevel: number): number {
  if (artificerLevel >= 18) return 6;
  if (artificerLevel >= 14) return 5;
  if (artificerLevel >= 10) return 4;
  if (artificerLevel >= 6) return 3;
  if (artificerLevel >= 2) return 2;
  return 0;
}

export function getBattleMasterManeuversMaxCount(fighterLevel: number): number {
  if (fighterLevel >= 15) return 9;
  if (fighterLevel >= 10) return 7;
  if (fighterLevel >= 7) return 5;
  if (fighterLevel >= 3) return 3;
  return 0;
}

export function getArcaneArcherShotsMaxCount(fighterLevel: number): number {
  if (fighterLevel >= 18) return 6;
  if (fighterLevel >= 15) return 5;
  if (fighterLevel >= 10) return 4;
  if (fighterLevel >= 7) return 3;
  if (fighterLevel >= 3) return 2;
  return 0;
}

function skillOptionsFromKeys(keys: SkillKey[], label: string): ClassChoiceOption[] {
  return keys.map((sk) => {
    const def = COMPENDIUM.skills.find((s) => s.key === sk);
    return {
      id: sk,
      title: def?.label ?? sk,
      subtitle: label,
      description: `Concede proficiência em ${def?.label ?? sk}.`,
    };
  });
}

const ALL_SKILL_KEYS: SkillKey[] = COMPENDIUM.skills.map((s) => s.key);
const ALL_ABILITY_KEYS: { key: AbilityKey; label: string }[] = [
  { key: 'str', label: 'Força' },
  { key: 'dex', label: 'Destreza' },
  { key: 'con', label: 'Constituição' },
  { key: 'int', label: 'Inteligência' },
  { key: 'wis', label: 'Sabedoria' },
  { key: 'cha', label: 'Carisma' },
];

const BARBARIAN_SKILLS: SkillKey[] = [
  'animal_handling',
  'athletics',
  'intimidation',
  'nature',
  'perception',
  'survival',
];
const FIGHTER_SKILLS: SkillKey[] = [
  'acrobatics',
  'animal_handling',
  'athletics',
  'history',
  'insight',
  'intimidation',
  'perception',
  'persuasion',
  'survival',
];
const CLERIC_SKILLS: SkillKey[] = [
  'history',
  'insight',
  'medicine',
  'persuasion',
  'religion',
];

function languageOptions(): ClassChoiceOption[] {
  return [...COMPENDIUM.commonLanguages, ...COMPENDIUM.rareLanguages].map((lang) => ({
    id: lang.name,
    title: lang.name,
    subtitle: lang.origin,
    group: COMPENDIUM.rareLanguages.some((r) => r.name === lang.name) ? 'Raros' : 'Padrão',
    description: lang.origin,
  }));
}

export const CLASS_CHOICE_DEFS: ClassChoiceDef[] = [
  // ── FEITICEIRO ──────────────────────────────────────────────────────────────
  {
    key: 'feiticeiro_metamagia',
    classId: 'feiticeiro',
    unlockLevel: 2,
    expansionLevels: [10, 17],
    label: 'Metamagia (Feiticeiro)',
    shortLabel: 'Metamagia',
    category: 'repertoire',
    swapRule: 'level',
    swapNote: '2 (Nv. 2) → 4 (Nv. 10) → 6 (Nv. 17). Pode trocar 1 opção a cada nível de Feiticeiro.',
    maxCount: (lvl) => getMetamagicMaxCount(lvl),
    options: () =>
      METAMAGIA_OPCOES.map((m) => ({
        id: m.id,
        title: m.name,
        subtitle: `${m.cost} PF · ${m.summary}`,
        metaRight: `${m.cost} PF`,
        description: m.description,
      })),
  },
  {
    key: 'feiticeiro_afinidade_draconica',
    classId: 'feiticeiro',
    subclassId: 'feiticaria-draconica',
    unlockLevel: 6,
    label: 'Afinidade Elemental Dracônica',
    shortLabel: 'Afinidade Elemental',
    category: 'structural',
    swapRule: 'fixed',
    swapNote: 'Escolha permanente: concede Resistência e +CAR em magias do tipo escolhido.',
    maxCount: () => 1,
    options: () =>
      DRACONIC_ELEMENT_OPTIONS.map((o) => ({
        id: o.id,
        title: o.name,
        subtitle: 'Resistência + bônus de dano',
        description: o.summary,
      })),
  },

  // ── BRUXO ───────────────────────────────────────────────────────────────────
  {
    key: 'bruxo_invocacoes',
    classId: 'bruxo',
    unlockLevel: 1,
    expansionLevels: [2, 5, 7, 9, 12, 15, 18],
    label: 'Invocações Místicas (Bruxo)',
    shortLabel: 'Invocações Místicas',
    category: 'repertoire',
    swapRule: 'level',
    swapNote: '1 (Nv. 1) → 3 (Nv. 2) → 5 (Nv. 5) → 6 (7) → 7 (9) → 8 (12) → 9 (15) → 10 (18). Troca 1 por nível.',
    maxCount: (lvl) => getInvocationsMaxCount(lvl),
    options: (_lvl, character) => {
      const dnduEnabled = isSourceEnabled('dndu-eab', character.enabledSources);
      const selected = new Set(character.featureChoices?.['bruxo_invocacoes'] ?? []);
      return COMPENDIUM.invocacoes
        .filter((inv) => {
          const isDndu = inv.id.startsWith('dndu-');
          return !isDndu || dnduEnabled || selected.has(inv.id);
        })
        .map((inv) => {
          const meta = INVOCACAO_META[inv.id] ?? {};
          const isDndu = inv.id.startsWith('dndu-');
          return {
            id: inv.id,
            title: inv.name,
            subtitle: inv.req ?? (isDndu ? 'D&DU · Sem pré-requisito' : 'Sem pré-requisito'),
            metaRight: meta.minLevel ? `Nv. ${meta.minLevel}+` : 'Nv. 1+',
            group: isDndu
              ? 'D&D Unleashed (Homebrew)'
              : meta.minLevel
                ? meta.minLevel >= 12
                  ? 'Nível 12+'
                  : meta.minLevel >= 7
                    ? 'Nível 7–9'
                    : meta.minLevel >= 5
                      ? 'Nível 5'
                      : 'Nível 2'
                : 'Nível 1+',
            description: meta.subchoiceLabel
              ? `${inv.summary}\n\nSub-escolha: ${meta.subchoiceLabel}.`
              : inv.summary,
            minLevel: meta.minLevel,
            requiresIds: meta.requiresIds,
            repeatable: meta.repeatable,
          };
        });
    },
  },
  {
    key: 'bruxo_pacto_lamina_dano',
    classId: 'bruxo',
    unlockLevel: 1,
    label: 'Pacto da Lâmina — Tipo de Dano',
    shortLabel: 'Dano da Arma de Pacto',
    category: 'rest',
    swapRule: 'rest_short_long',
    swapNote: 'Ao acertar com a arma de pacto, pode escolher Necrótico, Psíquico ou Radiante.',
    maxCount: () => 1,
    options: () => [
      { id: 'Necrótico', title: 'Necrótico', subtitle: 'Arma de Pacto', description: 'Causa dano Necrótico no lugar do tipo normal da arma.' },
      { id: 'Psíquico', title: 'Psíquico', subtitle: 'Arma de Pacto', description: 'Causa dano Psíquico no lugar do tipo normal da arma.' },
      { id: 'Radiante', title: 'Radiante', subtitle: 'Arma de Pacto', description: 'Causa dano Radiante no lugar do tipo normal da arma.' },
    ],
  },
  {
    key: 'bruxo_resistencia_infera',
    classId: 'bruxo',
    subclassId: 'patrono-infero',
    unlockLevel: 10,
    label: 'Resistência Ínfera',
    shortLabel: 'Resistência Ínfera',
    category: 'rest',
    swapRule: 'rest_short_long',
    swapNote: 'Trocável a cada Descanso Curto ou Longo (exceto Energético).',
    maxCount: () => 1,
    options: () =>
      FIEND_RESISTANCE_OPTIONS.map((o) => ({
        id: o.id,
        title: o.name,
        subtitle: 'Resistência ativa',
        description: o.summary,
      })),
  },
  {
    key: 'bruxo_companheiro_vestigio',
    classId: 'bruxo',
    subclassId: 'au-patrono-vestigio',
    unlockLevel: 3,
    label: 'Companheiro Vestígio (Forma)',
    shortLabel: 'Companheiro Vestígio',
    category: 'rest',
    swapRule: 'rest_long',
    swapNote: 'Escolha a natureza do companheiro ao concluir um Descanso Longo.',
    maxCount: () => 1,
    options: () =>
      VESTIGE_COMPANION_OPTIONS.map((o) => ({
        id: o.id,
        title: o.name,
        subtitle: 'Patrono Vestígio',
        description: o.summary,
      })),
  },
  {
    key: 'bruxo_dominio_vestigio',
    classId: 'bruxo',
    subclassId: 'au-patrono-vestigio',
    unlockLevel: 3,
    label: 'Magias do Vestígio (Domínio)',
    shortLabel: 'Domínio do Vestígio',
    category: 'structural',
    swapRule: 'fixed',
    swapNote: 'Escolha 1 domínio de Clérigo para adicionar às suas magias sempre preparadas.',
    maxCount: () => 1,
    options: () =>
      VESTIGE_DOMAIN_OPTIONS.map((o) => ({
        id: o.id,
        title: o.name,
        subtitle: 'Patrono Vestígio',
        description: o.summary,
      })),
  },

  // ── ARTÍFICE ────────────────────────────────────────────────────────────────
  {
    key: 'artifice_projetos',
    classId: 'artifice',
    unlockLevel: 2,
    expansionLevels: [6, 10, 14, 18],
    label: 'Projetos de Replicar Item Mágico',
    shortLabel: 'Projetos (Replicar Item)',
    category: 'repertoire',
    swapRule: 'level',
    swapNote: '4 (Nv. 2) → 5 (6) → 6 (10) → 7 (14) → 8 (18). Troca 1 projeto a cada nível de Artífice.',
    maxCount: (lvl) => getArtificerBlueprintsMaxCount(lvl),
    options: () =>
      ARTIFICE_PROJETOS_ITEM_MAGICO.map((p) => ({
        id: p.id,
        title: p.name,
        subtitle: p.metaRight ?? 'Projeto mágico',
        metaRight: p.minLevel ? `Nv. ${p.minLevel}+` : 'Nv. 2+',
        group: p.group,
        description: p.summary,
        minLevel: p.minLevel,
        repeatable: p.repeatable,
        tag: p.tag,
      })),
  },
  {
    key: 'artifice_armeiro_armadura',
    classId: 'artifice',
    subclassId: 'efa-armeiro',
    unlockLevel: 9,
    label: 'Armeiro Aprimorado — Projeto de Armadura',
    shortLabel: 'Projeto Extra (Armadura)',
    category: 'repertoire',
    swapRule: 'level',
    swapNote: '+1 projeto restrito à categoria Armadura/Escudo (Armeiro Nv. 9).',
    maxCount: () => 1,
    options: () =>
      ARTIFICE_PROJETOS_ITEM_MAGICO.filter((p) => p.tag === 'armor').map((p) => ({
        id: p.id,
        title: p.name,
        subtitle: `Armadura/Escudo · ${p.metaRight ?? ''}`,
        metaRight: p.minLevel ? `Nv. ${p.minLevel}+` : 'Nv. 2+',
        group: p.group,
        description: p.summary,
        minLevel: p.minLevel,
      })),
  },
  {
    key: 'artifice_itens_ativos',
    classId: 'artifice',
    unlockLevel: 2,
    expansionLevels: [6, 10, 14, 18],
    label: 'Itens Mágicos Replicados Ativos',
    shortLabel: 'Itens Ativos',
    category: 'rest',
    swapRule: 'rest_long',
    swapNote: 'Cria 1–2 itens em Descanso Longo a partir dos Projetos conhecidos (limite: 2 → 6).',
    maxCount: (lvl) => getArtificerActiveItemsMaxCount(lvl),
    options: (_lvl, character) => {
      const known = new Set([
        ...(character.featureChoices?.['artifice_projetos'] ?? []),
        ...(character.featureChoices?.['artifice_armeiro_armadura'] ?? []),
      ]);
      const source =
        known.size > 0
          ? ARTIFICE_PROJETOS_ITEM_MAGICO.filter((p) => known.has(p.id))
          : ARTIFICE_PROJETOS_ITEM_MAGICO;
      return source.map((p) => ({
        id: p.id,
        title: p.name,
        subtitle: known.size > 0 ? `Projeto conhecido · ${p.metaRight ?? ''}` : `Escolha seus projetos primeiro · ${p.metaRight ?? ''}`,
        group: p.group,
        description: p.summary,
        minLevel: p.minLevel,
      }));
    },
  },
  {
    key: 'artifice_modelo_armadura',
    classId: 'artifice',
    subclassId: 'efa-armeiro',
    unlockLevel: 3,
    label: 'Modelo de Armadura (Armeiro)',
    shortLabel: 'Modelo de Armadura',
    category: 'rest',
    swapRule: 'rest_short_long',
    swapNote: 'Trocável em Descanso Curto ou Longo com Ferramentas de Ferreiro.',
    maxCount: () => 1,
    options: () =>
      ARMORER_MODEL_OPTIONS.map((o) => ({
        id: o.id,
        title: o.name,
        subtitle: 'Armadura Arcana',
        description: o.summary,
      })),
  },

  // ── BÁRBARO ─────────────────────────────────────────────────────────────────
  {
    key: 'barbaro_conhecimento_primordial',
    classId: 'barbaro',
    unlockLevel: 3,
    label: 'Conhecimento Primordial (+1 perícia)',
    shortLabel: 'Conhecimento Primordial',
    category: 'proficiency',
    swapRule: 'fixed',
    swapNote: 'Concede proficiência em +1 perícia da lista de Bárbaro.',
    maxCount: () => 1,
    options: () => skillOptionsFromKeys(BARBARIAN_SKILLS, 'Lista de Bárbaro'),
  },
  {
    key: 'barbaro_aspecto_selvagens',
    classId: 'barbaro',
    subclassId: 'trilha-coracao-selvagem',
    unlockLevel: 6,
    label: 'Aspecto dos Selvagens',
    shortLabel: 'Aspecto dos Selvagens',
    category: 'rest',
    swapRule: 'rest_long',
    swapNote: 'Trocável ao concluir um Descanso Longo.',
    maxCount: () => 1,
    options: () =>
      WILD_HEART_ASPECT_OPTIONS.map((o) => ({
        id: o.id,
        title: o.name,
        subtitle: 'Coração Selvagem',
        description: o.summary,
      })),
  },

  // ── BARDO ───────────────────────────────────────────────────────────────────
  {
    key: 'bardo_conhecimento_pericias',
    classId: 'bardo',
    subclassId: 'colegio-conhecimento',
    unlockLevel: 3,
    label: 'Proficiências Bônus (Conhecimento)',
    shortLabel: 'Proficiências Bônus (+3)',
    category: 'proficiency',
    swapRule: 'fixed',
    swapNote: 'Escolha 3 perícias quaisquer para ganhar proficiência.',
    maxCount: () => 3,
    options: () => skillOptionsFromKeys(ALL_SKILL_KEYS, 'Colégio do Conhecimento'),
  },
  {
    key: 'bardo_lua_pericia',
    classId: 'bardo',
    subclassId: 'fr25-colegio-lua',
    unlockLevel: 3,
    label: 'Conhecimento Primordial (Lua — Perícia)',
    shortLabel: 'Perícia Lunar',
    category: 'proficiency',
    swapRule: 'fixed',
    swapNote: 'Escolha 1 perícia entre Adestrar Animais, Intuição, Medicina, Natureza, Percepção ou Sobrevivência.',
    maxCount: () => 1,
    options: () =>
      skillOptionsFromKeys(
        ['animal_handling', 'insight', 'medicine', 'nature', 'perception', 'survival'],
        'Colégio da Lua'
      ),
  },

  // ── CLÉRIGO ─────────────────────────────────────────────────────────────────
  {
    key: 'clerigo_ordem_divina',
    classId: 'clerigo',
    unlockLevel: 1,
    label: 'Ordem Divina',
    shortLabel: 'Ordem Divina',
    category: 'structural',
    swapRule: 'fixed',
    swapNote: 'Protetor (Armas Marciais + Pesadas) ou Taumaturgo (+1 truque + SAB em Arcanismo e Religião).',
    maxCount: () => 1,
    options: () => [
      {
        id: 'Protetor',
        title: 'Protetor',
        subtitle: 'Armas Marciais e Armaduras Pesadas',
        description: 'Treinamento com Armas Marciais e Armaduras Pesadas.',
      },
      {
        id: 'Taumaturgo',
        title: 'Taumaturgo',
        subtitle: '+1 Truque e +SAB em Arcanismo/Religião',
        description: 'Aprende 1 truque extra de Clérigo e soma modificador de Sabedoria (mín. +1) em testes de Arcanismo e Religião.',
      },
    ],
  },
  {
    key: 'clerigo_golpes_abencoados',
    classId: 'clerigo',
    unlockLevel: 7,
    label: 'Golpes Abençoados',
    shortLabel: 'Golpes Abençoados',
    category: 'structural',
    swapRule: 'fixed',
    swapNote: 'Escolha entre Conjuração Poderosa (+SAB em truques) ou Golpe Divino (+1d8 Radiante/Necrótico; 2d8 no Nv. 14).',
    maxCount: () => 1,
    options: () => [
      {
        id: 'Conjuração Poderosa',
        title: 'Conjuração Poderosa',
        subtitle: '+SAB no dano de truques de Clérigo',
        description: 'Adiciona seu modificador de Sabedoria ao dano causado por qualquer truque de Clérigo (Nv. 14: concede PV Temp. = 2×SAB).',
      },
      {
        id: 'Golpe Divino',
        title: 'Golpe Divino',
        subtitle: '+1d8 Radiante/Necrótico (1×/turno)',
        description: '1×/turno ao acertar com arma, causa +1d8 de dano Radiante ou Necrótico (+2d8 no Nv. 14).',
      },
    ],
  },
  {
    key: 'clerigo_conhecimento_pericias',
    classId: 'clerigo',
    subclassId: 'fr25-dominio-conhecimento',
    unlockLevel: 3,
    label: 'Bênçãos do Conhecimento (2 Especializações)',
    shortLabel: 'Bênçãos do Conhecimento',
    category: 'proficiency',
    swapRule: 'fixed',
    swapNote: 'Escolha 2 perícias para ganhar proficiência e Especialização (2× BP).',
    maxCount: () => 2,
    options: () =>
      skillOptionsFromKeys(
        ['arcana', 'history', 'nature', 'religion'],
        'Domínio do Conhecimento (2× BP)'
      ),
  },
  {
    key: 'clerigo_conhecimento_sg',
    classId: 'clerigo',
    subclassId: 'fr25-dominio-conhecimento',
    unlockLevel: 6,
    label: 'Mente Desimpedida (Salvaguarda)',
    shortLabel: 'SG Mente Desimpedida',
    category: 'proficiency',
    swapRule: 'fixed',
    swapNote: 'Proficiência em SG de Inteligência (ou outra se já possuir).',
    maxCount: () => 1,
    options: () =>
      ALL_ABILITY_KEYS.map((a) => ({
        id: a.key,
        title: `Salvaguarda de ${a.label}`,
        subtitle: a.key === 'int' ? 'Opção padrão' : 'Fallback se já possuir INT',
        description: `Concede proficiência em salvaguardas de ${a.label}.`,
      })),
  },
  {
    key: 'clerigo_arcano_pericia',
    classId: 'clerigo',
    subclassId: 'au-dominio-arcano',
    unlockLevel: 3,
    label: 'Estudante do Arcano (Perícia)',
    shortLabel: 'Perícia Arcana',
    category: 'proficiency',
    swapRule: 'fixed',
    swapNote: 'Arcanismo (ou outra perícia de Clérigo se já possuir).',
    maxCount: () => 1,
    options: () =>
      skillOptionsFromKeys(Array.from(new Set<SkillKey>(['arcana', ...CLERIC_SKILLS])), 'Domínio Arcano'),
  },

  // ── DRUIDA ──────────────────────────────────────────────────────────────────
  {
    key: 'druida_ordem_primal',
    classId: 'druida',
    unlockLevel: 1,
    label: 'Ordem Primal',
    shortLabel: 'Ordem Primal',
    category: 'structural',
    swapRule: 'fixed',
    swapNote: 'Protetor (Armas Marciais + Médias) ou Xamã (+1 truque + SAB em Arcanismo e Natureza).',
    maxCount: () => 1,
    options: () => [
      {
        id: 'Protetor',
        title: 'Protetor',
        subtitle: 'Armas Marciais e Armaduras Médias',
        description: 'Treinamento com Armas Marciais e Armaduras Médias.',
      },
      {
        id: 'Xamã',
        title: 'Xamã',
        subtitle: '+1 Truque e +SAB em Arcanismo/Natureza',
        description: 'Aprende 1 truque extra de Druida e soma modificador de Sabedoria (mín. +1) em testes de Arcanismo e Natureza.',
      },
    ],
  },
  {
    key: 'druida_furia_elemental',
    classId: 'druida',
    unlockLevel: 7,
    label: 'Fúria Elemental',
    shortLabel: 'Fúria Elemental',
    category: 'structural',
    swapRule: 'fixed',
    swapNote: 'Conjuração Poderosa (+SAB em truques) ou Ataque Primal (+1d8 Elemental; 2d8 no Nv. 15).',
    maxCount: () => 1,
    options: () => [
      {
        id: 'Conjuração Poderosa',
        title: 'Conjuração Poderosa',
        subtitle: '+SAB no dano de truques de Druida',
        description: 'Soma seu modificador de Sabedoria ao dano causado por truques de Druida (Nv. 15: +90 m alcance em truques).',
      },
      {
        id: 'Ataque Primal',
        title: 'Ataque Primal',
        subtitle: '+1d8 Elemental (1×/turno)',
        description: '1×/turno ao acertar com arma ou Forma Selvagem, causa +1d8 Elétrico/Gélido/Ígneo/Trovejante (2d8 no Nv. 15).',
      },
    ],
  },

  // ── GUARDIÃO ────────────────────────────────────────────────────────────────
  {
    key: 'guardiao_presa_cacador',
    classId: 'guardiao',
    subclassId: 'cacador',
    unlockLevel: 3,
    label: 'Presa do Caçador',
    shortLabel: 'Presa do Caçador',
    category: 'rest',
    swapRule: 'rest_short_long',
    swapNote: 'Trocável a cada Descanso Curto ou Longo.',
    maxCount: () => 1,
    options: () => [
      {
        id: 'Assassino de Colossos',
        title: 'Assassino de Colossos',
        subtitle: '+1d8 em alvo ferido (1×/turno)',
        description: '1×/turno ao acertar criatura abaixo do PV máximo, causa +1d8 de dano extra.',
      },
      {
        id: 'Destruidor de Hordas',
        title: 'Destruidor de Hordas',
        subtitle: 'Ataque extra em alvo adjacente',
        description: '1×/turno após atacar com arma, faz ataque extra contra outra criatura a até 1,5 m do alvo.',
      },
    ],
  },
  {
    key: 'guardiao_taticas_defensivas',
    classId: 'guardiao',
    subclassId: 'cacador',
    unlockLevel: 7,
    label: 'Táticas Defensivas (Caçador)',
    shortLabel: 'Táticas Defensivas',
    category: 'rest',
    swapRule: 'rest_short_long',
    swapNote: 'Trocável a cada Descanso Curto ou Longo.',
    maxCount: () => 1,
    options: () => [
      {
        id: 'Defesa Contra Ataques Múltiplos',
        title: 'Defesa Contra Ataques Múltiplos',
        subtitle: '+4 CA após ser atingido',
        description: 'Quando uma criatura acerta você, ganha +4 na CA contra todos os ataques subsequentes dela neste turno.',
      },
      {
        id: 'Escapar de Hordas',
        title: 'Escapar de Hordas',
        subtitle: 'Desv. em AdO contra você',
        description: 'Ataques de Oportunidade contra você são feitos com Desvantagem.',
      },
    ],
  },
  {
    key: 'guardiao_companheiro_primal',
    classId: 'guardiao',
    subclassId: 'senhor-das-feras',
    unlockLevel: 3,
    label: 'Companheiro Primal (Forma)',
    shortLabel: 'Companheiro Primal',
    category: 'rest',
    swapRule: 'rest_long',
    swapNote: 'Pode mudar o bloco de estatísticas da fera ao concluir um Descanso Longo.',
    maxCount: () => 1,
    options: () =>
      PRIMAL_COMPANION_OPTIONS.map((o) => ({
        id: o.id,
        title: o.name,
        subtitle: 'Senhor das Feras',
        description: o.summary,
      })),
  },
  {
    key: 'guardiao_mente_ferro',
    classId: 'guardiao',
    subclassId: 'vigilante-das-sombras',
    unlockLevel: 7,
    label: 'Mente de Ferro (Salvaguarda)',
    shortLabel: 'SG Mente de Ferro',
    category: 'proficiency',
    swapRule: 'fixed',
    swapNote: 'SG de Sabedoria (ou Carisma/Inteligência se já possuir).',
    maxCount: () => 1,
    options: () => [
      { id: 'wis', title: 'Salvaguarda de Sabedoria', subtitle: 'Opção padrão', description: 'Concede proficiência em salvaguardas de Sabedoria.' },
      { id: 'cha', title: 'Salvaguarda de Carisma', subtitle: 'Fallback', description: 'Concede proficiência em salvaguardas de Carisma (se já possuir SAB).' },
      { id: 'int', title: 'Salvaguarda de Inteligência', subtitle: 'Fallback', description: 'Concede proficiência em salvaguardas de Inteligência (se já possuir SAB).' },
    ],
  },

  // ── GUERREIRO ───────────────────────────────────────────────────────────────
  {
    key: 'guerreiro_manobras',
    classId: 'guerreiro',
    subclassId: 'mestre-de-batalha',
    unlockLevel: 3,
    expansionLevels: [7, 10, 15],
    label: 'Manobras (Mestre da Batalha)',
    shortLabel: 'Manobras',
    category: 'repertoire',
    swapRule: 'new_option',
    swapNote: '3 (Nv. 3) → 5 (7) → 7 (10) → 9 (15). Troca 1 manobra sempre que aprende novas.',
    maxCount: (lvl) => getBattleMasterManeuversMaxCount(lvl),
    options: () =>
      MANOBRAS_MESTRE_BATALHA.map((m) => ({
        id: m.id,
        title: m.name,
        subtitle: 'Manobra · 1 Dado de Superioridade',
        description: m.summary,
      })),
  },
  {
    key: 'guerreiro_estudioso_guerra',
    classId: 'guerreiro',
    subclassId: 'mestre-de-batalha',
    unlockLevel: 3,
    label: 'Estudioso da Guerra (+1 perícia)',
    shortLabel: 'Estudioso da Guerra',
    category: 'proficiency',
    swapRule: 'fixed',
    swapNote: 'Concede proficiência em +1 perícia da lista de Guerreiro (e 1 ferramenta de artesão).',
    maxCount: () => 1,
    options: () => skillOptionsFromKeys(FIGHTER_SKILLS, 'Mestre da Batalha'),
  },
  {
    key: 'guerreiro_estandarte_pericia',
    classId: 'guerreiro',
    subclassId: 'fr25-banneret',
    unlockLevel: 3,
    label: 'Enviado Cavalheiresco (+1 perícia)',
    shortLabel: 'Perícia Cavalheiresca',
    category: 'proficiency',
    swapRule: 'fixed',
    swapNote: 'Escolha 1 perícia entre Intuição, Intimidação, Atuação ou Persuasão.',
    maxCount: () => 1,
    options: () =>
      skillOptionsFromKeys(
        ['insight', 'intimidation', 'performance', 'persuasion'],
        'Estandarte (Banneret)'
      ),
  },
  {
    key: 'guerreiro_estandarte_idioma',
    classId: 'guerreiro',
    subclassId: 'fr25-banneret',
    unlockLevel: 3,
    label: 'Enviado Cavalheiresco (Idioma)',
    shortLabel: 'Idioma Cavalheiresco',
    category: 'rest',
    swapRule: 'rest_long',
    swapNote: 'Pode trocar em Descanso Longo por outro idioma ouvido/lido nas últimas 24 h.',
    maxCount: () => 1,
    options: () => languageOptions(),
  },
  {
    key: 'guerreiro_arqueiro_pericias',
    classId: 'guerreiro',
    subclassId: 'au-arqueiro-arcano',
    unlockLevel: 3,
    label: 'Erudição do Arqueiro Arcano (2 perícias)',
    shortLabel: 'Perícias do Arqueiro',
    category: 'proficiency',
    swapRule: 'fixed',
    swapNote: 'Arcanismo e Natureza (ou fallback da lista de Guerreiro se já possuir).',
    maxCount: () => 2,
    options: () =>
      skillOptionsFromKeys(
        Array.from(new Set<SkillKey>(['arcana', 'nature', ...FIGHTER_SKILLS])),
        'Arqueiro Arcano'
      ),
  },
  {
    key: 'guerreiro_disparo_arcano',
    classId: 'guerreiro',
    subclassId: 'au-arqueiro-arcano',
    unlockLevel: 3,
    expansionLevels: [7, 10, 15, 18],
    label: 'Opções de Disparo Arcano',
    shortLabel: 'Disparo Arcano',
    category: 'repertoire',
    swapRule: 'new_option',
    swapNote: '2 (Nv. 3) → 3 (7) → 4 (10) → 5 (15) → 6 (18). Troca 1 opção sempre que aprende nova.',
    maxCount: (lvl) => getArcaneArcherShotsMaxCount(lvl),
    options: () =>
      ARQUEIRO_ARCANO_DISPAROS.map((s) => ({
        id: s.id,
        title: s.name,
        subtitle: 'Disparo Arcano · Arma com Munição',
        description: s.summary,
      })),
  },

  // ── LADINO ──────────────────────────────────────────────────────────────────
  {
    key: 'ladino_lealdade_terrivel',
    classId: 'ladino',
    subclassId: 'fr25-herdeiro-tres',
    unlockLevel: 3,
    label: 'Lealdade Terrível (Herdeiro dos Três)',
    shortLabel: 'Lealdade Terrível',
    category: 'rest',
    swapRule: 'rest_long',
    swapNote: 'Trocável ao concluir um Descanso Longo (define resistência e truque).',
    maxCount: () => 1,
    options: () =>
      SCION_ALLEGIANCE_OPTIONS.map((o) => ({
        id: o.id,
        title: o.name,
        subtitle: 'Herdeiro dos Três',
        description: o.summary,
      })),
  },

  // ── MAGO ────────────────────────────────────────────────────────────────────
  {
    key: 'mago_lamina_cantante_pericia',
    classId: 'mago',
    subclassId: 'fr25-lamina-cantante',
    unlockLevel: 3,
    label: 'Treino em Guerra e Canção (+1 perícia)',
    shortLabel: 'Perícia Lâmina Cantante',
    category: 'proficiency',
    swapRule: 'fixed',
    swapNote: 'Escolha 1 perícia entre Acrobacia, Atletismo, Atuação ou Persuasão.',
    maxCount: () => 1,
    options: () =>
      skillOptionsFromKeys(
        ['acrobatics', 'athletics', 'performance', 'persuasion'],
        'Lâmina Cantante'
      ),
  },
  {
    key: 'mago_encantador_pericia',
    classId: 'mago',
    subclassId: 'au-encantador',
    unlockLevel: 3,
    label: 'Conversador Encantador (+1 perícia)',
    shortLabel: 'Perícia do Encantador',
    category: 'proficiency',
    swapRule: 'fixed',
    swapNote: 'Escolha 1 perícia social (recebe bônus +INT nos testes).',
    maxCount: () => 1,
    options: () =>
      skillOptionsFromKeys(['deception', 'intimidation', 'persuasion'], 'Encantador (+INT)'),
  },
  {
    key: 'mago_pedra_transmutador',
    classId: 'mago',
    subclassId: 'au-transmutador',
    unlockLevel: 3,
    expansionLevels: [10],
    label: 'Pedra do Transmutador',
    shortLabel: 'Pedra do Transmutador',
    category: 'rest',
    swapRule: 'rest_long',
    swapNote: '1 benefício (Nv. 3) → 2 benefícios (Nv. 10). Trocável em Descanso Longo ou ao conjurar Transmutação.',
    maxCount: (lvl) => (lvl >= 10 ? 2 : 1),
    options: () =>
      TRANSMUTER_STONE_OPTIONS.map((o) => ({
        id: o.id,
        title: o.name,
        subtitle: o.group ?? 'Pedra do Transmutador',
        group: o.group ?? 'Geral',
        minLevel: o.minLevel,
        description: o.summary,
      })),
  },

  // ── PALADINO ────────────────────────────────────────────────────────────────
  {
    key: 'paladino_genios_pericia',
    classId: 'paladino',
    subclassId: 'fr25-juramento-genios-nobres',
    unlockLevel: 3,
    label: 'Esplendor do Gênio (+1 perícia)',
    shortLabel: 'Perícia do Gênio',
    category: 'proficiency',
    swapRule: 'fixed',
    swapNote: 'Escolha 1 perícia entre Acrobacia, Intimidação, Atuação ou Persuasão.',
    maxCount: () => 1,
    options: () =>
      skillOptionsFromKeys(
        ['acrobatics', 'intimidation', 'performance', 'persuasion'],
        'Juramento dos Gênios Nobres'
      ),
  },

  // ── GUARDIÃO / PALADINO — ESTILO ALTERNATIVO ────────────────────────────────
  {
    key: 'guardiao_estilo_alternativo',
    classId: 'guardiao',
    unlockLevel: 2,
    label: 'Combatente Druídico (2 truques de Druida)',
    shortLabel: 'Combatente Druídico',
    category: 'structural',
    swapRule: 'level',
    swapNote: 'Opcional: escolha "Ativo" se usar Combatente Druídico (2 truques Druida com SAB) em vez de Estilo de Luta.',
    maxCount: () => 1,
    options: () => [
      { id: 'estilo_padrao', title: 'Estilo de Luta padrão', subtitle: 'Talento de Estilo de Luta', description: 'Usa o slot normal de Estilo de Luta.' },
      { id: 'combatente_druidico', title: 'Combatente Druídico', subtitle: '+2 truques de Druida (SAB)', description: 'Substitui o talento de Estilo de Luta por 2 truques da lista de Druida (conjura com SAB; troca 1 por nível).' },
    ],
  },
  {
    key: 'paladino_estilo_alternativo',
    classId: 'paladino',
    unlockLevel: 2,
    label: 'Combatente Abençoado (2 truques de Clérigo)',
    shortLabel: 'Combatente Abençoado',
    category: 'structural',
    swapRule: 'level',
    swapNote: 'Opcional: escolha "Ativo" se usar Combatente Abençoado (2 truques Clérigo com CAR) em vez de Estilo de Luta.',
    maxCount: () => 1,
    options: () => [
      { id: 'estilo_padrao', title: 'Estilo de Luta padrão', subtitle: 'Talento de Estilo de Luta', description: 'Usa o slot normal de Estilo de Luta.' },
      { id: 'combatente_abencoado', title: 'Combatente Abençoado', subtitle: '+2 truques de Clérigo (CAR)', description: 'Substitui o talento de Estilo de Luta por 2 truques da lista de Clérigo (conjura com CAR; troca 1 por nível).' },
    ],
  },

  // ── LEGADO (SCAG / XGE / TCE) ───────────────────────────────────────────────
  {
    key: 'barbaro_arauto_tempestade_aura',
    classId: 'barbaro',
    subclassId: 'xge-arauto-tempestade',
    unlockLevel: 3,
    label: 'Aura da Tempestade (Ambiente)',
    shortLabel: 'Aura da Tempestade',
    category: 'structural',
    swapRule: 'level',
    swapNote: 'Pode trocar o ambiente da aura ao subir de nível de Bárbaro.',
    maxCount: () => 1,
    options: () => STORM_HERALD_AURAS.map((o) => ({ id: o.id, title: o.name, subtitle: 'Aura da Tempestade (XGE)', description: o.summary })),
  },
  {
    key: 'barbaro_alma_bestial',
    classId: 'barbaro',
    subclassId: 'tce-caminho-fera',
    unlockLevel: 6,
    label: 'Alma Bestial (Descanso Curto/Longo)',
    shortLabel: 'Alma Bestial',
    category: 'rest',
    swapRule: 'rest_short_long',
    swapNote: 'Trocável ao completar Descanso Curto ou Longo.',
    maxCount: () => 1,
    options: () => BESTIAL_SOUL_OPTIONS.map((o) => ({ id: o.id, title: o.name, subtitle: 'Caminho da Fera (TCE)', description: o.summary })),
  },
  {
    key: 'clerigo_ordem_pericia',
    classId: 'clerigo',
    subclassId: 'tce-dominio-ordem',
    unlockLevel: 3,
    label: 'Voz da Autoridade — Perícia Bônus (Ordem)',
    shortLabel: 'Perícia (Ordem)',
    category: 'proficiency',
    swapRule: 'fixed',
    swapNote: 'Intimidação ou Persuasão.',
    maxCount: () => 1,
    options: () => skillOptionsFromKeys(['intimidation', 'persuasion'], 'Domínio da Ordem'),
  },
  {
    key: 'clerigo_paz_pericia',
    classId: 'clerigo',
    subclassId: 'tce-dominio-paz',
    unlockLevel: 3,
    label: 'Implemento da Paz — Perícia Bônus',
    shortLabel: 'Perícia (Paz)',
    category: 'proficiency',
    swapRule: 'fixed',
    swapNote: 'Atuação, Intuição ou Persuasão.',
    maxCount: () => 1,
    options: () => skillOptionsFromKeys(['performance', 'insight', 'persuasion'], 'Domínio da Paz'),
  },
  {
    key: 'guerreiro_cavaleiro_pericia',
    classId: 'guerreiro',
    subclassId: 'xge-cavaleiro',
    unlockLevel: 3,
    label: 'Proficiência Bônus (Cavaleiro)',
    shortLabel: 'Perícia/Idioma (Cavaleiro)',
    category: 'proficiency',
    swapRule: 'fixed',
    swapNote: 'Escolha 1 perícia da lista de Cavaleiro.',
    maxCount: () => 1,
    options: () => skillOptionsFromKeys(['animal_handling', 'history', 'insight', 'performance', 'persuasion'], 'Cavaleiro (XGE)'),
  },
  {
    key: 'guerreiro_samurai_pericia',
    classId: 'guerreiro',
    subclassId: 'xge-samurai',
    unlockLevel: 3,
    label: 'Cortesão Elegante — Perícia Bônus (Samurai)',
    shortLabel: 'Perícia (Samurai)',
    category: 'proficiency',
    swapRule: 'fixed',
    swapNote: 'História, Intuição, Atuação ou Persuasão.',
    maxCount: () => 1,
    options: () => skillOptionsFromKeys(['history', 'insight', 'performance', 'persuasion'], 'Samurai (XGE)'),
  },
  {
    key: 'guerreiro_runico_runas',
    classId: 'guerreiro',
    subclassId: 'tce-cavaleiro-runico',
    unlockLevel: 3,
    expansionLevels: [7, 10, 15],
    label: 'Runas Conhecidas (Cavaleiro Rúnico)',
    shortLabel: 'Runas Conhecidas',
    category: 'repertoire',
    swapRule: 'level',
    swapNote: '2 (Nv. 3) → 3 (Nv. 7) → 4 (Nv. 10) → 5 (Nv. 15). Pode trocar 1 runa por nível.',
    maxCount: (lvl) => getRuneKnightRunesMaxCount(lvl),
    options: () =>
      RUNE_KNIGHT_RUNES.map((r) => ({
        id: r.id,
        title: r.name,
        subtitle: r.group ?? 'Runa',
        metaRight: r.minLevel ? `Nv. ${r.minLevel}+` : 'Nv. 3+',
        group: r.group,
        minLevel: r.minLevel,
        description: r.summary,
      })),
  },
  {
    key: 'monge_kensei_ferramenta',
    classId: 'monge',
    subclassId: 'xge-kensei',
    unlockLevel: 3,
    label: 'Caminho do Pincel e da Espada (Ferramenta)',
    shortLabel: 'Ferramenta (Kensei)',
    category: 'proficiency',
    swapRule: 'fixed',
    swapNote: 'Suprimentos de Calígrafo ou Ferramentas de Pintor.',
    maxCount: () => 1,
    options: () => [
      { id: 'Suprimentos de Calígrafo', title: 'Suprimentos de Calígrafo', subtitle: 'Kensei (XGE)', description: 'Proficiência com Suprimentos de Calígrafo.' },
      { id: 'Ferramentas de Pintor', title: 'Ferramentas de Pintor', subtitle: 'Kensei (XGE)', description: 'Proficiência com Ferramentas de Pintor.' },
    ],
  },
  {
    key: 'monge_kensei_armas',
    classId: 'monge',
    subclassId: 'xge-kensei',
    unlockLevel: 3,
    expansionLevels: [6, 11, 17],
    label: 'Armas Kensei',
    shortLabel: 'Armas Kensei',
    category: 'repertoire',
    swapRule: 'new_option',
    swapNote: '2 (Nv. 3) → 3 (Nv. 6) → 4 (Nv. 11) → 5 (Nv. 17). Escolha armas corpo a corpo ou à distância sem Pesada/Especial.',
    maxCount: (lvl) => (lvl >= 17 ? 5 : lvl >= 11 ? 4 : lvl >= 6 ? 3 : lvl >= 3 ? 2 : 0),
    options: () =>
      COMPENDIUM.weapons
        .filter((w) => !w.properties.some((p) => p.toLowerCase().includes('pesada') && !w.name.toLowerCase().includes('arco longo')))
        .map((w) => ({
          id: w.id,
          title: w.name,
          subtitle: `${w.category} · ${w.damageDice} ${w.damageType}`,
          group: w.category,
          description: `Marca ${w.name} como arma Kensei (conta como arma de Monge).`,
        })),
  },
  {
    key: 'ladino_mentor_idiomas',
    classId: 'ladino',
    subclassId: 'xge-mentor',
    unlockLevel: 3,
    label: 'Mestre da Intriga — 2 Idiomas (Mentor)',
    shortLabel: 'Idiomas (Mentor)',
    category: 'proficiency',
    swapRule: 'fixed',
    swapNote: 'Escolha 2 idiomas adicionais.',
    maxCount: () => 2,
    options: () => languageOptions(),
  },
  {
    key: 'ladino_fantasma_sussurro',
    classId: 'ladino',
    subclassId: 'tce-fantasma',
    unlockLevel: 3,
    label: 'Sussurros dos Mortos (Perícia ou Ferramenta)',
    shortLabel: 'Sussurros dos Mortos',
    category: 'rest',
    swapRule: 'rest_short_long',
    swapNote: 'Trocável ao completar Descanso Curto ou Longo.',
    maxCount: () => 1,
    options: () => skillOptionsFromKeys(ALL_SKILL_KEYS, 'Sussurros dos Mortos (TCE)'),
  },
  {
    key: 'feiticeiro_alma_divina_afinidade',
    classId: 'feiticeiro',
    subclassId: 'xge-alma-divina',
    unlockLevel: 3,
    label: 'Magia Divina — Afinidade',
    shortLabel: 'Afinidade Divina',
    category: 'structural',
    swapRule: 'fixed',
    swapNote: 'Concede 1 magia de Clérigo conforme a afinidade e libera a lista completa de Clérigo.',
    maxCount: () => 1,
    options: () => DIVINE_SOUL_AFFINITIES.map((o) => ({ id: o.id, title: o.name, subtitle: 'Alma Divina (XGE)', description: o.summary })),
  },
  {
    key: 'bruxo_genio_patrono',
    classId: 'bruxo',
    subclassId: 'tce-genio',
    unlockLevel: 3,
    label: 'Tipo de Gênio Patrono',
    shortLabel: 'Patrono Gênio',
    category: 'structural',
    swapRule: 'fixed',
    swapNote: 'Define dano da Ira do Gênio, Resistência (Nv. 6) e lista expandida de magias.',
    maxCount: () => 1,
    options: () => GENIE_PATRON_OPTIONS.map((o) => ({ id: o.id, title: o.name, subtitle: 'O Gênio (TCE)', description: o.summary })),
  },
  {
    key: 'bruxo_sintonia_elemental',
    classId: 'bruxo',
    unlockLevel: 1,
    label: 'Sintonia Elemental (Invocação D&DU)',
    shortLabel: 'Sintonia Elemental',
    category: 'rest',
    swapRule: 'rest_long',
    swapNote: 'Trocável ao completar Descanso Longo (concede o truque associado).',
    maxCount: () => 1,
    options: () => ELEMENTAL_SPECIALTY_OPTIONS.map((o) => ({ id: o.id, title: o.name, subtitle: 'Invocação Sintonia Elemental', description: o.summary })),
  },
  {
    key: 'bruxo_barganha_tiamat',
    classId: 'bruxo',
    unlockLevel: 9,
    label: 'Barganha de Tiamat — Resistência Diária',
    shortLabel: 'Barganha de Tiamat',
    category: 'rest',
    swapRule: 'rest_long',
    swapNote: 'Ao completar Descanso Longo, altera a Resistência de Essência Dracônica.',
    maxCount: () => 1,
    options: () => DRACONIC_ELEMENT_OPTIONS.map((o) => ({ id: o.id, title: o.name, subtitle: 'Invocação Barganha de Tiamat', description: o.summary })),
  },

  // ── HOMEBREW (D&DU — Elementos e Além) ──────────────────────────────────────
  {
    key: 'barbaro_avatar_silvestre',
    classId: 'barbaro',
    subclassId: 'dndu-guardiao-verde',
    unlockLevel: 3,
    label: 'Avatar Silvestre (Forma da Fúria)',
    shortLabel: 'Avatar Silvestre',
    category: 'rest',
    swapRule: 'rest_short_long',
    swapNote: 'Escolha ao entrar em Fúria (Galhos, Raízes ou Vinhas).',
    maxCount: () => 1,
    optional: true,
    options: () => GREEN_WARDEN_AVATAR_OPTIONS.map((o) => ({ id: o.id, title: o.name, subtitle: 'Guardião Verdejante (D&DU)', description: o.summary })),
  },
  {
    key: 'bardo_jornadas_ferramenta',
    classId: 'bardo',
    subclassId: 'dndu-colegio-jornadas',
    unlockLevel: 3,
    label: 'Proficiência Bônus (Colégio das Jornadas)',
    shortLabel: 'Ferramenta (Jornadas)',
    category: 'proficiency',
    swapRule: 'fixed',
    swapNote: 'Ferramentas de Navegador, Veículos Terrestres ou Veículos Aquáticos.',
    maxCount: () => 1,
    options: () => [
      { id: 'Ferramentas de Navegador', title: 'Ferramentas de Navegador', subtitle: 'Colégio das Jornadas', description: 'Proficiência com Ferramentas de Navegador.' },
      { id: 'Veículos Terrestres', title: 'Veículos Terrestres', subtitle: 'Colégio das Jornadas', description: 'Proficiência com Veículos Terrestres.' },
      { id: 'Veículos Aquáticos', title: 'Veículos Aquáticos', subtitle: 'Colégio das Jornadas', description: 'Proficiência com Veículos Aquáticos.' },
    ],
  },
  {
    key: 'clerigo_montanha_sg',
    classId: 'clerigo',
    subclassId: 'dndu-dominio-montanha',
    unlockLevel: 6,
    label: 'Poder da Pedra Antiga (Salvaguarda)',
    shortLabel: 'SG (Montanha)',
    category: 'proficiency',
    swapRule: 'fixed',
    swapNote: 'Constituição (ou Força/Carisma se já for proficiente em CON).',
    maxCount: () => 1,
    options: () => [
      { id: 'con', title: 'Constituição', subtitle: 'Domínio da Montanha Nv. 6', description: 'Proficiência em salvaguardas de Constituição.' },
      { id: 'str', title: 'Força (alternativa)', subtitle: 'Se já tiver CON', description: 'Proficiência em salvaguardas de Força.' },
      { id: 'cha', title: 'Carisma (alternativa)', subtitle: 'Se já tiver CON', description: 'Proficiência em salvaguardas de Carisma.' },
    ],
  },
  {
    key: 'clerigo_mar_agua_abencoada',
    classId: 'clerigo',
    subclassId: 'dndu-dominio-mar',
    unlockLevel: 3,
    label: 'Água Abençoada (Opção ativa)',
    shortLabel: 'Água Abençoada',
    category: 'rest',
    swapRule: 'rest_long',
    swapNote: 'Escolha a opção ao orar sobre a água (Elixir, Água Benta ou Água da Vida).',
    maxCount: () => 1,
    optional: true,
    options: () => SEA_DOMAIN_WATER_OPTIONS.map((o) => ({ id: o.id, title: o.name, subtitle: 'Domínio do Mar (D&DU)', description: o.summary })),
  },
  {
    key: 'clerigo_viagem_ferramenta',
    classId: 'clerigo',
    subclassId: 'dndu-dominio-viagem',
    unlockLevel: 3,
    label: 'Proficiência Bônus (Domínio da Viagem)',
    shortLabel: 'Ferramenta (Viagem)',
    category: 'proficiency',
    swapRule: 'fixed',
    swapNote: 'Ferramentas de Navegador, Veículos Terrestres ou Veículos Aquáticos.',
    maxCount: () => 1,
    options: () => [
      { id: 'Ferramentas de Navegador', title: 'Ferramentas de Navegador', subtitle: 'Domínio da Viagem', description: 'Proficiência com Ferramentas de Navegador.' },
      { id: 'Veículos Terrestres', title: 'Veículos Terrestres', subtitle: 'Domínio da Viagem', description: 'Proficiência com Veículos Terrestres.' },
      { id: 'Veículos Aquáticos', title: 'Veículos Aquáticos', subtitle: 'Domínio da Viagem', description: 'Proficiência com Veículos Aquáticos.' },
    ],
  },
  {
    key: 'clerigo_inverno_truque',
    classId: 'clerigo',
    subclassId: 'dndu-dominio-inverno',
    unlockLevel: 3,
    label: 'Arauto do Inverno (Truque Gélido)',
    shortLabel: 'Truque (Inverno)',
    category: 'structural',
    swapRule: 'fixed',
    swapNote: 'Escolha Queimadura de Frio ou Raio de Gelo (não conta no limite).',
    maxCount: () => 1,
    options: () => [
      { id: 'Queimadura de Frio', title: 'Queimadura de Frio', subtitle: 'Truque de Clérigo', description: 'Truque extra (Queimadura de Frio / Frostbite).' },
      { id: 'Raio de Gelo', title: 'Raio de Gelo', subtitle: 'Truque de Clérigo', description: 'Truque extra (Raio de Gelo / Ray of Frost).' },
    ],
  },
  {
    key: 'druida_sementes_espirito',
    classId: 'druida',
    subclassId: 'dndu-circulo-sementes',
    unlockLevel: 3,
    label: 'Crescimento Desenfreado (Espírito)',
    shortLabel: 'Espírito (Sementes)',
    category: 'rest',
    swapRule: 'rest_short_long',
    swapNote: 'Escolha ao invocar o espírito (Flores, Folhas ou Raízes).',
    maxCount: () => 1,
    optional: true,
    options: () => SEEDS_SPIRIT_OPTIONS.map((o) => ({ id: o.id, title: o.name, subtitle: 'Círculo das Sementes (D&DU)', description: o.summary })),
  },
  {
    key: 'guerreiro_vento_idioma',
    classId: 'guerreiro',
    subclassId: 'dndu-cavaleiro-vento',
    unlockLevel: 3,
    label: 'Proficiência Bônus (Cavaleiro do Vento)',
    shortLabel: 'Idioma/Instr. (Vento)',
    category: 'proficiency',
    swapRule: 'fixed',
    swapNote: 'Escolha 1 idioma adicional (ou use ferramenta musical equivalente).',
    maxCount: () => 1,
    options: () => languageOptions(),
  },
  {
    key: 'guardiao_fogo_magia_3',
    classId: 'guardiao',
    subclassId: 'dndu-guardiao-fogo',
    unlockLevel: 3,
    label: 'Magia do Guardião do Fogo (Nv. 3)',
    shortLabel: 'Magia Fogo (Nv. 3)',
    category: 'structural',
    swapRule: 'level',
    swapNote: 'Pode trocar ao subir de nível de Guardião.',
    maxCount: () => 1,
    options: () => FIRE_GUARDIAN_SPELLS_3.map((o) => ({ id: o.id, title: o.name, subtitle: 'Guardião do Fogo', description: o.summary })),
  },
  {
    key: 'guardiao_fogo_magia_9',
    classId: 'guardiao',
    subclassId: 'dndu-guardiao-fogo',
    unlockLevel: 9,
    label: 'Magia do Guardião do Fogo (Nv. 9)',
    shortLabel: 'Magia Fogo (Nv. 9)',
    category: 'structural',
    swapRule: 'level',
    swapNote: 'Pode trocar ao subir de nível de Guardião.',
    maxCount: () => 1,
    options: () => FIRE_GUARDIAN_SPELLS_9.map((o) => ({ id: o.id, title: o.name, subtitle: 'Guardião do Fogo', description: o.summary })),
  },
  {
    key: 'guardiao_fogo_magia_17',
    classId: 'guardiao',
    subclassId: 'dndu-guardiao-fogo',
    unlockLevel: 17,
    label: 'Magia do Guardião do Fogo (Nv. 17)',
    shortLabel: 'Magia Fogo (Nv. 17)',
    category: 'structural',
    swapRule: 'level',
    swapNote: 'Pode trocar ao subir de nível de Guardião.',
    maxCount: () => 1,
    options: () => FIRE_GUARDIAN_SPELLS_17.map((o) => ({ id: o.id, title: o.name, subtitle: 'Guardião do Fogo', description: o.summary })),
  },
  {
    key: 'guardiao_marinheiro_magia_3',
    classId: 'guardiao',
    subclassId: 'dndu-marinheiro',
    unlockLevel: 3,
    label: 'Magia do Marinheiro (Nv. 3)',
    shortLabel: 'Magia Mar (Nv. 3)',
    category: 'structural',
    swapRule: 'level',
    swapNote: 'Pode trocar ao subir de nível de Guardião.',
    maxCount: () => 1,
    options: () => MARINER_SPELLS_3.map((o) => ({ id: o.id, title: o.name, subtitle: 'Marinheiro', description: o.summary })),
  },
  {
    key: 'guardiao_marinheiro_magia_9',
    classId: 'guardiao',
    subclassId: 'dndu-marinheiro',
    unlockLevel: 9,
    label: 'Magia do Marinheiro (Nv. 9)',
    shortLabel: 'Magia Mar (Nv. 9)',
    category: 'structural',
    swapRule: 'level',
    swapNote: 'Pode trocar ao subir de nível de Guardião.',
    maxCount: () => 1,
    options: () => MARINER_SPELLS_9.map((o) => ({ id: o.id, title: o.name, subtitle: 'Marinheiro', description: o.summary })),
  },
  {
    key: 'guardiao_marinheiro_magia_17',
    classId: 'guardiao',
    subclassId: 'dndu-marinheiro',
    unlockLevel: 17,
    label: 'Magia do Marinheiro (Nv. 17)',
    shortLabel: 'Magia Mar (Nv. 17)',
    category: 'structural',
    swapRule: 'level',
    swapNote: 'Pode trocar ao subir de nível de Guardião.',
    maxCount: () => 1,
    options: () => MARINER_SPELLS_17.map((o) => ({ id: o.id, title: o.name, subtitle: 'Marinheiro', description: o.summary })),
  },
  {
    key: 'feiticeiro_cosmica_fase',
    classId: 'feiticeiro',
    subclassId: 'dndu-afinidade-cosmica',
    unlockLevel: 3,
    label: 'Fase Astral Ativa (Afinidade Cósmica)',
    shortLabel: 'Fase Astral',
    category: 'rest',
    swapRule: 'rest_short_long',
    swapNote: 'Alterna entre Lunar e Solar ao conjurar magias Radiantes, no Descanso Curto/Longo ou com 1 PF.',
    maxCount: () => 1,
    options: () => COSMIC_PHASE_OPTIONS.map((o) => ({ id: o.id, title: o.name, subtitle: 'Afinidade Cósmica (D&DU)', description: o.summary })),
  },
  {
    key: 'feiticeiro_elemental_especialidade',
    classId: 'feiticeiro',
    subclassId: 'dndu-magia-elemental',
    unlockLevel: 3,
    label: 'Especialidade Elemental',
    shortLabel: 'Especialidade Elemental',
    category: 'structural',
    swapRule: 'fixed',
    swapNote: 'Define magias sempre preparadas, CA natural (Terra/Água) e proteção Elemental.',
    maxCount: () => 1,
    options: () => ELEMENTAL_SPECIALTY_OPTIONS.map((o) => ({ id: o.id, title: o.name, subtitle: 'Magia Elemental (D&DU)', description: o.summary })),
  },
  {
    key: 'feiticeiro_elemental_maestria',
    classId: 'feiticeiro',
    subclassId: 'dndu-magia-elemental',
    unlockLevel: 6,
    expansionLevels: [10, 14],
    label: 'Maestria Elemental (Truques)',
    shortLabel: 'Maestria Elemental',
    category: 'repertoire',
    swapRule: 'level',
    swapNote: '1 (Nv. 6) → 2 (Nv. 10) → 3 (Nv. 14). Pode trocar 1 escolha ao subir de nível.',
    maxCount: (lvl) => (lvl >= 14 ? 3 : lvl >= 10 ? 2 : lvl >= 6 ? 1 : 0),
    options: () => ELEMENTAL_MASTERY_CANTRIPS.map((o) => ({ id: o.id, title: o.name, subtitle: 'Truque Elemental', description: o.summary, repeatable: true })),
  },
  {
    key: 'feiticeiro_elemental_talento',
    classId: 'feiticeiro',
    subclassId: 'dndu-magia-elemental',
    unlockLevel: 6,
    label: 'Talento Elemental (Escola dos PF Bônus)',
    shortLabel: 'Talento Elemental',
    category: 'structural',
    swapRule: 'fixed',
    swapNote: 'Define em qual escola elemental os pontos de Feitiçaria bônus (3→6) podem aplicar Metamagia.',
    maxCount: () => 1,
    options: () => ELEMENTAL_TALENT_SCHOOLS.map((o) => ({ id: o.id, title: o.name, subtitle: 'Talento Elemental (D&DU)', description: o.summary })),
  },
  {
    key: 'feiticeiro_elemental_transmutar',
    classId: 'feiticeiro',
    subclassId: 'dndu-magia-elemental',
    unlockLevel: 18,
    label: 'Transmutar Corpo (Forma Elemental)',
    shortLabel: 'Forma Elemental',
    category: 'structural',
    swapRule: 'fixed',
    swapNote: 'Escolha o elemental em que pode se transformar (1×/Curto por 4 PF).',
    maxCount: () => 1,
    options: () => ELEMENTAL_SPECIALTY_OPTIONS.map((o) => ({ id: o.id, title: `Elemental da/do ${o.name}`, subtitle: 'Transmutar Corpo Nv. 18', description: 'Transforma-se neste elemental por 1 minuto (4 PF).' })),
  },
  {
    key: 'bruxo_dragao_linhagem',
    classId: 'bruxo',
    subclassId: 'dndu-o-dragao',
    unlockLevel: 3,
    label: 'Linhagem do Patrono Dragão',
    shortLabel: 'Patrono Dragão',
    category: 'structural',
    swapRule: 'fixed',
    swapNote: 'Define dano e área do Sopro do Verme e Resistência no Nv. 6.',
    maxCount: () => 1,
    options: () => DRAGON_PATRON_LINEAGES.map((o) => ({ id: o.id, title: o.name, subtitle: o.group ?? 'Dragão', group: o.group, description: o.summary })),
  },
];

export interface ActiveClassChoice {
  def: ClassChoiceDef;
  classLevel: number;
  maxCount: number;
  selectedIds: string[];
  isOptional?: boolean;
}

/**
 * Retorna todas as definições de escolha ativas para o personagem (considerando multiclasse e subclasse).
 */
export function getActiveClassChoices(character: Character): ActiveClassChoice[] {
  const entries = getEffectiveClassEntries(character);
  const result: ActiveClassChoice[] = [];

  for (const def of CLASS_CHOICE_DEFS) {
    const entry = entries.find((e) => e.classId === def.classId);
    if (!entry) continue;
    if (entry.level < def.unlockLevel) continue;
    if (def.subclassId && entry.subclassId !== def.subclassId) continue;

    // Sub-escolhas condicionais de invocações D&DU / PHB
    if (def.key === 'bruxo_pacto_lamina_dano') {
      const invs = character.featureChoices?.['bruxo_invocacoes'] ?? [];
      if (!invs.includes('pacto-lamina')) continue;
    }
    if (def.key === 'bruxo_sintonia_elemental') {
      const invs = character.featureChoices?.['bruxo_invocacoes'] ?? [];
      if (!invs.includes('dndu-sintonia-elemental')) continue;
    }
    if (def.key === 'bruxo_barganha_tiamat') {
      const invs = character.featureChoices?.['bruxo_invocacoes'] ?? [];
      if (!invs.includes('dndu-barganha-tiamat')) continue;
    }

    const maxCount = def.maxCount(entry.level, character);
    if (maxCount <= 0) continue;

    const selectedIds = character.featureChoices?.[def.key] ?? [];
    const isOptional =
      Boolean(def.optional) ||
      def.key === 'artifice_itens_ativos' ||
      def.key === 'guardiao_estilo_alternativo' ||
      def.key === 'paladino_estilo_alternativo' ||
      def.key === 'bruxo_pacto_lamina_dano';

    result.push({
      def,
      classLevel: entry.level,
      maxCount,
      selectedIds,
      isOptional,
    });
  }

  return result;
}

/**
 * Retorna todas as opções de uma definição com elegibilidade calculada (nível mínimo + pré-requisitos).
 */
export function getClassChoiceOptionsWithEligibility(
  def: ClassChoiceDef,
  classLevel: number,
  character: Character,
  draftSelectedIds?: string[]
): (ClassChoiceOption & { eligible: boolean; ineligibleReason?: string })[] {
  const activeSet = new Set(draftSelectedIds ?? character.featureChoices?.[def.key] ?? []);
  return def.options(classLevel, character).map((opt) => {
    if (opt.minLevel && classLevel < opt.minLevel) {
      return {
        ...opt,
        eligible: false,
        ineligibleReason: `Requer Nv. ${opt.minLevel}+`,
      };
    }
    if (opt.requiresIds && opt.requiresIds.length > 0) {
      const missingReq = opt.requiresIds.filter((reqId) => !activeSet.has(reqId));
      if (missingReq.length > 0) {
        const names = missingReq
          .map((id) => def.options(classLevel, character).find((x) => x.id === id)?.title ?? id)
          .join(', ');
        return {
          ...opt,
          eligible: false,
          ineligibleReason: `Requer: ${names}`,
        };
      }
    }
    return { ...opt, eligible: true };
  });
}

/**
 * Valida se uma seleção pode ser confirmada (respeita cadeias de dependência de Invocações, etc.).
 */
export function validateClassChoiceSelection(
  def: ClassChoiceDef,
  classLevel: number,
  character: Character,
  selectedIds: string[]
): string[] {
  const errors: string[] = [];
  const allOpts = def.options(classLevel, character);
  const optMap = new Map(allOpts.map((o) => [o.id, o]));
  const selectedSet = new Set(selectedIds);

  for (const id of selectedIds) {
    const opt = optMap.get(id);
    if (!opt) continue;
    if (opt.minLevel && classLevel < opt.minLevel) {
      errors.push(`${opt.title} requer nível ${opt.minLevel}+.`);
    }
    if (opt.requiresIds) {
      for (const reqId of opt.requiresIds) {
        if (!selectedSet.has(reqId)) {
          const reqTitle = optMap.get(reqId)?.title ?? reqId;
          errors.push(`${opt.title} requer "${reqTitle}" selecionado.`);
        }
      }
    }
  }
  return Array.from(new Set(errors));
}

/**
 * Gera `ValidationIssue[]` para escolhas de classe/subclasse pendentes ou inválidas.
 */
export function getClassChoiceIssues(character: Character): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const active = getActiveClassChoices(character);

  for (const item of active) {
    if (item.isOptional) continue;
    const { def, classLevel, maxCount, selectedIds } = item;
    if (selectedIds.length < maxCount) {
      const rem = maxCount - selectedIds.length;
      issues.push({
        id: `feature-choice-${def.key}`,
        step: def.plannerStep ?? 4,
        severity: 'pendente',
        message: `${def.shortLabel}: escolha mais ${rem} ${rem === 1 ? 'opção' : 'opções'} (${selectedIds.length}/${maxCount}).`,
      });
    } else if (selectedIds.length > maxCount) {
      issues.push({
        id: `feature-choice-${def.key}`,
        step: def.plannerStep ?? 4,
        severity: 'aviso',
        message: `${def.shortLabel}: ${selectedIds.length} opções selecionadas para o limite atual (${maxCount}).`,
      });
    }
    const prereqErrors = validateClassChoiceSelection(def, classLevel, character, selectedIds);
    if (prereqErrors.length > 0) {
      issues.push({
        id: `feature-choice-${def.key}`,
        step: def.plannerStep ?? 4,
        severity: 'pendente',
        message: `${def.shortLabel}: ${prereqErrors[0]}`,
      });
    }
  }

  return issues;
}

/**
 * Resume novidades de escolha e lembretes de troca ao subir para `nextClassLevel` em uma classe.
 * Usado pelo `LevelUpModal`.
 */
export function getClassChoiceLevelUpHints(
  classId: string,
  subclassId: string | undefined,
  nextClassLevel: number,
  character: Character
): string[] {
  const hints: string[] = [];
  const prevLvl = Math.max(0, nextClassLevel - 1);

  for (const def of CLASS_CHOICE_DEFS) {
    if (def.classId !== classId) continue;
    if (def.subclassId && def.subclassId !== subclassId) continue;
    if (def.key === 'artifice_itens_ativos' || def.key === 'bruxo_pacto_lamina_dano') continue;

    const prevMax = prevLvl >= def.unlockLevel ? def.maxCount(prevLvl, character) : 0;
    const nextMax = nextClassLevel >= def.unlockLevel ? def.maxCount(nextClassLevel, character) : 0;
    const diff = nextMax - prevMax;

    if (nextClassLevel === def.unlockLevel && nextMax > 0) {
      hints.push(`Libera ${def.shortLabel} (${nextMax} ${nextMax === 1 ? 'escolha' : 'escolhas'})`);
    } else if (diff > 0) {
      const canSwap = def.swapRule === 'level' || def.swapRule === 'new_option';
      hints.push(
        `+${diff} ${def.shortLabel} (total: ${nextMax}${canSwap ? '; pode trocar 1 anterior' : ''})`
      );
    } else if (prevLvl >= def.unlockLevel && def.swapRule === 'level' && !def.key.endsWith('_alternativo')) {
      hints.push(`Pode trocar 1 opção de ${def.shortLabel}`);
    }
  }

  return hints;
}

/**
 * Traduz um ID de opção em seu título legível para exibição em chips/resumos.
 */
export function getClassChoiceOptionTitle(
  def: ClassChoiceDef,
  classLevel: number,
  character: Character,
  optionId: string
): string {
  return def.options(classLevel, character).find((o) => o.id === optionId)?.title ?? optionId;
}

/**
 * Verifica se uma escolha de classe específica contém um ID.
 */
export function hasClassChoice(character: Character, key: string, optionId: string): boolean {
  return (character.featureChoices?.[key] ?? []).includes(optionId);
}

/**
 * Calcula todos os bônus e efeitos mecânicos derivados das escolhas de classe e subclasse 2024.
 */
export interface ClassChoiceMechanicalEffects {
  extraArmorTraining: string[];
  extraWeaponProficiencies: string[];
  extraTools: { tool: string; source: string }[];
  extraSkills: { skill: SkillKey; source: string }[];
  extraExpertise: { skill: SkillKey; source: string }[];
  extraSavingThrows: AbilityKey[];
  extraLanguages: string[];
  extraCantrips: number;
  skillAbilityBonuses: Partial<Record<SkillKey, { ability: AbilityKey; minOne?: boolean; source: string }[]>>;
  resistances: string[];
  bonusDarkvisionFeet: number;
  bonusSpeedFeet: number;
  extraUnarmoredAcFormula?: { ability: AbilityKey; label: string };
  extraNaturalAcFormulas: { base: number; label: string }[];
  extraAcBonuses: { value: number; label: string }[];
  initiativeBonuses: { ability?: AbilityKey; minOne?: boolean; usePb?: boolean; label: string }[];
  usesDruidicWarrior: boolean;
  usesBlessedWarrior: boolean;
}

export function getClassChoiceMechanicalEffects(character: Character): ClassChoiceMechanicalEffects {
  const entries = getEffectiveClassEntries(character);
  const effects: ClassChoiceMechanicalEffects = {
    extraArmorTraining: [],
    extraWeaponProficiencies: [],
    extraTools: [],
    extraSkills: [],
    extraExpertise: [],
    extraSavingThrows: [],
    extraLanguages: [],
    extraCantrips: 0,
    skillAbilityBonuses: {},
    resistances: [],
    bonusDarkvisionFeet: 0,
    bonusSpeedFeet: 0,
    extraNaturalAcFormulas: [],
    extraAcBonuses: [],
    initiativeBonuses: [],
    usesDruidicWarrior: hasClassChoice(character, 'guardiao_estilo_alternativo', 'combatente_druidico'),
    usesBlessedWarrior: hasClassChoice(character, 'paladino_estilo_alternativo', 'combatente_abencoado'),
  };

  const addSkillBonus = (sk: SkillKey, ability: AbilityKey, source: string, minOne = true) => {
    const list = effects.skillAbilityBonuses[sk] ?? [];
    list.push({ ability, minOne, source });
    effects.skillAbilityBonuses[sk] = list;
  };
  const addResistance = (dmg: string) => {
    if (dmg && !effects.resistances.includes(dmg)) effects.resistances.push(dmg);
  };
  const addProfSkills = (key: string, source: string, asExpertise = false) => {
    for (const sk of character.featureChoices?.[key] ?? []) {
      effects.extraSkills.push({ skill: sk as SkillKey, source });
      if (asExpertise) {
        effects.extraExpertise.push({ skill: sk as SkillKey, source });
      }
    }
  };

  for (const e of entries) {
    const lvl = e.level;
    const sub = e.subclassId;

    // Clérigo — Ordem Divina
    if (e.classId === 'clerigo') {
      if (hasClassChoice(character, 'clerigo_ordem_divina', 'Protetor')) {
        effects.extraArmorTraining.push('Pesadas');
        effects.extraWeaponProficiencies.push('Armas Marciais');
      } else if (hasClassChoice(character, 'clerigo_ordem_divina', 'Taumaturgo')) {
        effects.extraCantrips += 1;
        addSkillBonus('arcana', 'wis', 'Taumaturgo (SAB)');
        addSkillBonus('religion', 'wis', 'Taumaturgo (SAB)');
      }
      if (sub === 'fr25-dominio-conhecimento' && lvl >= 3) {
        addProfSkills('clerigo_conhecimento_pericias', 'Domínio do Conhecimento', true);
        if (lvl >= 6) {
          for (const sg of character.featureChoices?.['clerigo_conhecimento_sg'] ?? []) {
            effects.extraSavingThrows.push(sg as AbilityKey);
          }
        }
      }
      if (sub === 'au-dominio-arcano' && lvl >= 3) {
        addProfSkills('clerigo_arcano_pericia', 'Domínio Arcano');
      }
    }

    // Druida — Ordem Primal + Círculo da Terra Nv 10
    if (e.classId === 'druida') {
      if (hasClassChoice(character, 'druida_ordem_primal', 'Protetor')) {
        effects.extraArmorTraining.push('Médias');
        effects.extraWeaponProficiencies.push('Armas Marciais');
      } else if (hasClassChoice(character, 'druida_ordem_primal', 'Xamã')) {
        effects.extraCantrips += 1;
        addSkillBonus('arcana', 'wis', 'Xamã (SAB)');
        addSkillBonus('nature', 'wis', 'Xamã (SAB)');
      }
      if (sub === 'circulo-da-terra' && lvl >= 10) {
        const terrain = character.landTerrain ?? 'arido';
        if (terrain === 'arido') addResistance('Ígneo');
        else if (terrain === 'polar') addResistance('Gélido');
        else if (terrain === 'temperado') addResistance('Elétrico');
        else if (terrain === 'tropical') addResistance('Venenoso');
      }
    }

    // Bardo — Bravura / Conhecimento / Lua
    if (e.classId === 'bardo' && lvl >= 3) {
      if (sub === 'colegio-bravura') {
        effects.extraArmorTraining.push('Médias', 'Escudos');
        effects.extraWeaponProficiencies.push('Armas Marciais');
      }
      if (sub === 'colegio-conhecimento') {
        addProfSkills('bardo_conhecimento_pericias', 'Colégio do Conhecimento');
      }
      if (sub === 'fr25-colegio-lua') {
        addProfSkills('bardo_lua_pericia', 'Colégio da Lua');
      }
    }

    // Bárbaro — Conhecimento Primordial / Aspecto dos Selvagens
    if (e.classId === 'barbaro') {
      if (lvl >= 3) {
        addProfSkills('barbaro_conhecimento_primordial', 'Conhecimento Primordial');
      }
      if (sub === 'trilha-coracao-selvagem' && lvl >= 6) {
        if (hasClassChoice(character, 'barbaro_aspecto_selvagens', 'Coruja')) {
          effects.bonusDarkvisionFeet = Math.max(effects.bonusDarkvisionFeet, 60);
        }
      }
    }

    // Bruxo — Resistência Ínfera / Companheiro Vestígio
    if (e.classId === 'bruxo') {
      if (sub === 'patrono-infero' && lvl >= 10) {
        const dmg = character.featureChoices?.['bruxo_resistencia_infera']?.[0];
        if (dmg) addResistance(dmg);
      }
      if (sub === 'au-patrono-vestigio' && lvl >= 3) {
        const form = character.featureChoices?.['bruxo_companheiro_vestigio']?.[0];
        if (form === 'Celestial') addResistance('Radiante');
        else if (form === 'Ínfero') addResistance('Ígneo');
        else if (form === 'Morto-Vivo') addResistance('Necrótico');
      }
    }

    // Feiticeiro — Afinidade Elemental Dracônica
    if (e.classId === 'feiticeiro' && sub === 'feiticaria-draconica' && lvl >= 6) {
      const el = character.featureChoices?.['feiticeiro_afinidade_draconica']?.[0];
      if (el) addResistance(el);
    }

    // Guardião — Mente de Ferro (Vigilante das Sombras Nv 7)
    if (e.classId === 'guardiao' && sub === 'vigilante-das-sombras' && lvl >= 7) {
      for (const sg of character.featureChoices?.['guardiao_mente_ferro'] ?? []) {
        effects.extraSavingThrows.push(sg as AbilityKey);
      }
    }

    // Guerreiro — Mestre da Batalha / Estandarte / Arqueiro Arcano
    if (e.classId === 'guerreiro' && lvl >= 3) {
      if (sub === 'mestre-de-batalha') {
        addProfSkills('guerreiro_estudioso_guerra', 'Mestre da Batalha');
      }
      if (sub === 'fr25-banneret') {
        addProfSkills('guerreiro_estandarte_pericia', 'Estandarte');
        const lang = character.featureChoices?.['guerreiro_estandarte_idioma']?.[0];
        if (lang) effects.extraLanguages.push(lang);
      }
      if (sub === 'au-arqueiro-arcano') {
        addProfSkills('guerreiro_arqueiro_pericias', 'Arqueiro Arcano');
      }
    }

    // Ladino — Herdeiro dos Três (Lealdade Terrível)
    if (e.classId === 'ladino' && sub === 'fr25-herdeiro-tres' && lvl >= 3) {
      const alg = character.featureChoices?.['ladino_lealdade_terrivel']?.[0];
      if (alg === 'Bane') addResistance('Psíquico');
      else if (alg === 'Bhaal') addResistance('Venenoso');
      else if (alg === 'Myrkul') addResistance('Necrótico');
    }

    // Mago — Lâmina Cantante / Encantador / Transmutador
    if (e.classId === 'mago' && lvl >= 3) {
      if (sub === 'fr25-lamina-cantante') {
        addProfSkills('mago_lamina_cantante_pericia', 'Lâmina Cantante');
      }
      if (sub === 'au-encantador') {
        addProfSkills('mago_encantador_pericia', 'Encantador');
        for (const sk of character.featureChoices?.['mago_encantador_pericia'] ?? []) {
          addSkillBonus(sk as SkillKey, 'int', 'Encantador (INT)', false);
        }
      }
      if (sub === 'au-transmutador') {
        const stone = character.featureChoices?.['mago_pedra_transmutador'] ?? [];
        if (stone.includes('visao-escuro')) {
          effects.bonusDarkvisionFeet = Math.max(effects.bonusDarkvisionFeet, 60);
        }
        if (stone.includes('deslocamento')) {
          effects.bonusSpeedFeet += 10;
        }
        const mapResist: Record<string, string> = {
          'resist-acido': 'Ácido',
          'resist-gelido': 'Gélido',
          'resist-igneo': 'Ígneo',
          'resist-eletrico': 'Elétrico',
          'resist-venenoso': 'Venenoso',
          'resist-trovejante': 'Trovejante',
        };
        for (const id of stone) {
          if (mapResist[id]) addResistance(mapResist[id]);
        }
      }
    }

    // Paladino — Juramento dos Gênios Nobres
    if (e.classId === 'paladino' && sub === 'fr25-juramento-genios-nobres' && lvl >= 3) {
      addProfSkills('paladino_genios_pericia', 'Gênios Nobres');
      effects.extraUnarmoredAcFormula = {
        ability: 'cha',
        label: 'Esplendor do Gênio',
      };
    }

    // Artífice — Armeiro Infiltrador (+1,5 m deslocamento)
    if (e.classId === 'artifice' && sub === 'efa-armeiro' && lvl >= 3) {
      if (hasClassChoice(character, 'artifice_modelo_armadura', 'Infiltrador')) {
        effects.bonusSpeedFeet += 5;
      }
    }

    // ── EFEITOS LEGADO & HOMEBREW (SCAG / XGE / TCE / D&DU) ──
    if (e.classId === 'barbaro' && lvl >= 3) {
      if (sub === 'xge-arauto-tempestade' && lvl >= 6) {
        const aura = character.featureChoices?.['barbaro_arauto_tempestade_aura']?.[0];
        if (aura === 'deserto') addResistance('Ígneo');
        else if (aura === 'mar') addResistance('Elétrico');
        else if (aura === 'tundra') addResistance('Gélido');
      }
      if (sub === 'dndu-chamador-ceus') {
        effects.extraLanguages.push('Aurano');
        if (lvl >= 6) addResistance('Trovejante');
      }
      if (sub === 'dndu-guardiao-verde' && lvl >= 6) {
        addResistance('Ígneo');
      }
    }

    if (e.classId === 'bardo' && lvl >= 3) {
      if (sub === 'xge-colegio-espadas') {
        effects.extraArmorTraining.push('Médias');
        effects.extraWeaponProficiencies.push('Cimitarra');
      }
      if (sub === 'dndu-colegio-jornadas') {
        effects.bonusSpeedFeet += lvl >= 14 ? 10 : 5;
        const tool = character.featureChoices?.['bardo_jornadas_ferramenta']?.[0];
        if (tool) effects.extraTools.push({ tool, source: 'Colégio das Jornadas' });
      }
    }

    if (e.classId === 'clerigo' && lvl >= 3) {
      if (sub === 'xge-dominio-forja') {
        effects.extraArmorTraining.push('Pesadas');
        effects.extraTools.push({ tool: 'Ferramentas de Ferreiro', source: 'Domínio da Forja' });
        if (lvl >= 6) addResistance('Ígneo');
      }
      if (sub === 'tce-dominio-ordem') {
        effects.extraArmorTraining.push('Pesadas');
        addProfSkills('clerigo_ordem_pericia', 'Domínio da Ordem');
      }
      if (sub === 'tce-dominio-paz') {
        addProfSkills('clerigo_paz_pericia', 'Domínio da Paz');
      }
      if (sub === 'tce-dominio-crepusculo') {
        effects.extraArmorTraining.push('Pesadas');
        effects.extraWeaponProficiencies.push('Armas Marciais');
        effects.bonusDarkvisionFeet = Math.max(effects.bonusDarkvisionFeet, 300);
      }
      if (sub === 'dndu-dominio-montanha') {
        effects.extraArmorTraining.push('Pesadas');
        if (lvl >= 6) {
          const sg = character.featureChoices?.['clerigo_montanha_sg']?.[0] ?? 'con';
          effects.extraSavingThrows.push(sg as AbilityKey);
        }
      }
      if (sub === 'dndu-dominio-mar') {
        effects.extraWeaponProficiencies.push('Tridente');
      }
      if (sub === 'dndu-dominio-viagem') {
        const tool = character.featureChoices?.['clerigo_viagem_ferramenta']?.[0];
        if (tool) effects.extraTools.push({ tool, source: 'Domínio da Viagem' });
        if (lvl >= 17) effects.bonusSpeedFeet += 10;
      }
      if (sub === 'dndu-dominio-inverno') {
        effects.extraArmorTraining.push('Pesadas');
        if (lvl >= 6) addResistance('Gélido');
      }
    }

    if (e.classId === 'druida' && lvl >= 3) {
      if (sub === 'xge-circulo-pastor') {
        effects.extraLanguages.push('Silvestre');
      }
      if (sub === 'circulo-da-terra' && lvl >= 10) {
        const terrain = character.landTerrain ?? 'arido';
        if (terrain === 'selva') addResistance('Venenoso');
        else if (terrain === 'ceu') addResistance('Elétrico');
        else if (terrain === 'subaquatico') addResistance('Gélido');
        else if (terrain === 'vulcanico') addResistance('Ígneo');
      }
    }

    if (e.classId === 'guerreiro' && lvl >= 3) {
      if (sub === 'xge-cavaleiro') {
        addProfSkills('guerreiro_cavaleiro_pericia', 'Cavaleiro (XGE)');
      }
      if (sub === 'xge-samurai') {
        addProfSkills('guerreiro_samurai_pericia', 'Samurai (XGE)');
      }
      if (sub === 'tce-cavaleiro-runico') {
        effects.extraLanguages.push('Gigante');
        effects.extraTools.push({ tool: 'Ferramentas de Ferreiro', source: 'Cavaleiro Rúnico' });
        const runes = character.featureChoices?.['guerreiro_runico_runas'] ?? [];
        if (runes.includes('pedra')) {
          effects.bonusDarkvisionFeet = Math.max(effects.bonusDarkvisionFeet, 120);
        }
        if (runes.includes('colina')) {
          addResistance('Venenoso');
        }
      }
      if (sub === 'dndu-cavaleiro-vento') {
        const lang = character.featureChoices?.['guerreiro_vento_idioma']?.[0];
        if (lang) effects.extraLanguages.push(lang);
      }
    }

    if (e.classId === 'monge' && lvl >= 3) {
      if (sub === 'xge-mestre-bebado') {
        effects.extraSkills.push({ skill: 'performance', source: 'Mestre Bêbado (XGE)' });
        effects.extraTools.push({ tool: 'Suprimentos de Cervejeiro', source: 'Mestre Bêbado (XGE)' });
      }
      if (sub === 'xge-kensei') {
        const tool = character.featureChoices?.['monge_kensei_ferramenta']?.[0];
        if (tool) effects.extraTools.push({ tool, source: 'Kensei (XGE)' });
      }
    }

    if (e.classId === 'paladino' && lvl >= 3) {
      if (sub === 'tce-juramento-sentinelas' && lvl >= 7) {
        effects.initiativeBonuses.push({ usePb: true, label: 'Aura da Sentinela (+BP)' });
      }
      if (sub === 'dndu-juramento-dinamismo' && lvl >= 7) {
        addResistance('Elétrico');
      }
      if (sub === 'dndu-juramento-purificacao' && lvl >= 7) {
        addResistance('Gélido');
        addResistance('Ígneo');
        addResistance('Venenoso');
      }
    }

    if (e.classId === 'guardiao' && lvl >= 3) {
      if (sub === 'dndu-guardiao-fogo' && lvl >= 7) {
        addResistance('Ígneo');
      }
      if (sub === 'dndu-marinheiro' && lvl >= 7) {
        addResistance('Gélido');
      }
    }

    if (e.classId === 'ladino' && lvl >= 3) {
      if (sub === 'xge-batedor') {
        effects.extraSkills.push(
          { skill: 'nature', source: 'Batedor (XGE)' },
          { skill: 'survival', source: 'Batedor (XGE)' }
        );
        effects.extraExpertise.push(
          { skill: 'nature', source: 'Batedor (XGE)' },
          { skill: 'survival', source: 'Batedor (XGE)' }
        );
        if (lvl >= 9) effects.bonusSpeedFeet += 10;
      }
      if (sub === 'xge-espadachim') {
        effects.initiativeBonuses.push({ ability: 'cha', label: 'Audácia (CAR)' });
      }
      if (sub === 'xge-mentor') {
        effects.extraTools.push(
          { tool: 'Kit de Disfarce', source: 'Mentor (XGE)' },
          { tool: 'Kit de Falsificação', source: 'Mentor (XGE)' }
        );
        for (const lang of character.featureChoices?.['ladino_mentor_idiomas'] ?? []) {
          effects.extraLanguages.push(lang);
        }
      }
      if (sub === 'tce-fantasma') {
        addProfSkills('ladino_fantasma_sussurro', 'Sussurros dos Mortos (TCE)');
      }
      if (sub === 'dndu-acrobata-aereo') {
        effects.extraSkills.push({ skill: 'acrobatics', source: 'Acrobata Aéreo (D&DU)' });
        effects.extraExpertise.push({ skill: 'acrobatics', source: 'Acrobata Aéreo (D&DU)' });
      }
    }

    if (e.classId === 'feiticeiro' && lvl >= 3) {
      if (sub === 'xge-magia-sombras') {
        effects.bonusDarkvisionFeet = Math.max(effects.bonusDarkvisionFeet, 120);
      }
      if (sub === 'xge-feiticaria-tempestade') {
        effects.extraLanguages.push('Primordial');
        if (lvl >= 6) {
          addResistance('Elétrico');
          addResistance('Trovejante');
        }
      }
      if (sub === 'dndu-afinidade-cosmica' && lvl >= 6) {
        const phase = character.featureChoices?.['feiticeiro_cosmica_fase']?.[0] ?? 'lunar';
        if (phase === 'lunar') addResistance('Gélido');
        else if (phase === 'solar') addResistance('Ígneo');
      }
      if (sub === 'dndu-magia-elemental') {
        const spec = character.featureChoices?.['feiticeiro_elemental_especialidade']?.[0];
        if (spec === 'terra' || spec === 'agua') {
          effects.extraNaturalAcFormulas.push({
            base: 13,
            label: `Protegido pelos Elementos (${spec === 'terra' ? 'Terra' : 'Água'})`,
          });
        }
        if (lvl >= 14) effects.extraLanguages.push('Primordial');
      }
    }

    if (e.classId === 'bruxo' && lvl >= 3) {
      if (sub === 'xge-lamina-amaldicoada') {
        effects.extraArmorTraining.push('Médias', 'Escudos');
        effects.extraWeaponProficiencies.push('Armas Marciais');
      }
      if (sub === 'tce-genio' && lvl >= 6) {
        const g = character.featureChoices?.['bruxo_genio_patrono']?.[0];
        if (g === 'dao') addResistance('Contundente');
        else if (g === 'djinni') addResistance('Trovejante');
        else if (g === 'efreeti') addResistance('Ígneo');
        else if (g === 'marid') addResistance('Gélido');
      }
      if (sub === 'dndu-o-dragao') {
        effects.extraNaturalAcFormulas.push({ base: 13, label: 'Armadura do Verme' });
        if (lvl >= 6) {
          const tiamat = (character.featureChoices?.['bruxo_invocacoes'] ?? []).includes('dndu-barganha-tiamat')
            ? character.featureChoices?.['bruxo_barganha_tiamat']?.[0]
            : undefined;
          if (tiamat) {
            addResistance(tiamat);
          } else {
            const dr = character.featureChoices?.['bruxo_dragao_linhagem']?.[0];
            if (dr === 'negro' || dr === 'cobre') addResistance('Ácido');
            else if (dr === 'azul' || dr === 'bronze') addResistance('Elétrico');
            else if (dr === 'verde') addResistance('Venenoso');
            else if (dr === 'branco' || dr === 'prata') addResistance('Gélido');
            else if (dr === 'vermelho' || dr === 'latao' || dr === 'ouro') addResistance('Ígneo');
          }
        }
      }
    }

    if (e.classId === 'mago' && lvl >= 3) {
      if (sub === 'xge-magia-guerra') {
        effects.initiativeBonuses.push({ ability: 'int', minOne: true, label: 'Espírito Tático (INT)' });
      }
      if (sub === 'tce-cantar-laminas') {
        effects.extraArmorTraining.push('Leves');
        effects.extraSkills.push({ skill: 'performance', source: 'Cantar das Lâminas (TCE)' });
      }
    }
  }

  // Truques extras de Combatente Druídico / Abençoado
  if (effects.usesDruidicWarrior && entries.some((e) => e.classId === 'guardiao' && e.level >= 2)) {
    effects.extraCantrips += 2;
  }
  if (effects.usesBlessedWarrior && entries.some((e) => e.classId === 'paladino' && e.level >= 2)) {
    effects.extraCantrips += 2;
  }

  return effects;
}
