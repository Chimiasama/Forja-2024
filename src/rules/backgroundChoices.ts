import { Background, Character, SkillKey } from '../types/dnd2024';
import { COMPENDIUM } from '../data';
import { ARTISAN_TOOLS, MUSICAL_INSTRUMENTS } from './proficiencies';

export interface BackgroundToolChoiceSpec {
  type:
    | 'artisan'
    | 'instrument'
    | 'game'
    | 'game_or_instrument'
    | 'instrument_or_artisan'
    | 'navigator_or_herbalism';
  label: string;
  options: string[];
  fixedTools: string[];
}

const GAME_OPTIONS = [
  'Kit de Jogos (Baralho)',
  'Kit de Jogos (Dados)',
  'Kit de Jogos (Xadrez Dracônico)',
  'Kit de Jogos (Três Dragões)',
];

const INFERRED_TOOL_CHOICE: Record<string, BackgroundToolChoiceSpec['type']> = {
  artesao: 'artisan',
  artista: 'instrument',
  guarda: 'game',
  nobre: 'game',
  soldado: 'game',
  'experimento-da-aurora-cosmica': 'artisan',
  'treinador-de-familiares': 'game',
  'efa-herdeiro-cannith': 'artisan',
  'efa-herdeiro-deneith': 'game',
  'efa-herdeiro-tharashk': 'game',
  'efa-herdeiro-thuranni': 'instrument',
  'efa-agente-da-casa': 'artisan',
  'fr25-iniciado-fogo-magico': 'game',
  'scag-artesao-cla': 'artisan',
  'scag-viajante-distante': 'game_or_instrument',
  'scag-herdeiro': 'game_or_instrument',
  'scag-cavaleiro-ordem': 'game_or_instrument',
  'scag-veterano-mercenario': 'game',
  'scag-cacador-recompensas-urbano': 'game_or_instrument',
  'scag-membro-tribo-uthgardt': 'instrument_or_artisan',
  'scag-nobre-waterdeep': 'game_or_instrument',
  'dndu-aldeao-oculto': 'navigator_or_herbalism',
};

const INFERRED_FIXED_TOOLS: Record<string, string[]> = {
  'scag-veterano-mercenario': ['Veículos (terrestres)'],
  'scag-cacador-recompensas-urbano': ['Ferramentas de Ladrão'],
  'dndu-aldeao-oculto': ['Kit de Jogos'],
};

/**
 * Retorna a definição estruturada de escolha de ferramenta/instrumento/jogo
 * para os 28 antecedentes que possuem escolha interna.
 */
export function getBackgroundToolChoiceSpec(
  bg: Background | undefined
): BackgroundToolChoiceSpec | null {
  if (!bg) return null;
  const type = bg.toolChoiceType ?? INFERRED_TOOL_CHOICE[bg.id];
  if (!type) return null;
  const fixedTools = bg.extraFixedTools ?? INFERRED_FIXED_TOOLS[bg.id] ?? [];

  switch (type) {
    case 'artisan':
      return {
        type,
        label: '1 Ferramenta de Artesão',
        options: ARTISAN_TOOLS.map((t) => t.name),
        fixedTools,
      };
    case 'instrument':
      return {
        type,
        label: '1 Instrumento Musical',
        options: MUSICAL_INSTRUMENTS.map((t) => t.name),
        fixedTools,
      };
    case 'game':
      return {
        type,
        label: '1 Kit de Jogos',
        options: GAME_OPTIONS,
        fixedTools,
      };
    case 'game_or_instrument':
      return {
        type,
        label: '1 Kit de Jogos ou Instrumento Musical',
        options: [...GAME_OPTIONS, ...MUSICAL_INSTRUMENTS.map((t) => t.name)],
        fixedTools,
      };
    case 'instrument_or_artisan':
      return {
        type,
        label: '1 Instrumento Musical ou Ferramenta de Artesão',
        options: [...MUSICAL_INSTRUMENTS.map((t) => t.name), ...ARTISAN_TOOLS.map((t) => t.name)],
        fixedTools,
      };
    case 'navigator_or_herbalism':
      return {
        type,
        label: 'Ferramentas de Navegador ou Kit de Herbalismo',
        options: ['Ferramentas de Navegador', 'Kit de Herbalismo'],
        fixedTools,
      };
  }
}

/**
 * Detecta perícias duplicadas entre Antecedente e escolhas de Classe/Espécie
 * (para avisar sobre a regra de substituição/fallback do D&D 2024).
 */
export function getBackgroundDuplicateSkills(character: Character): SkillKey[] {
  const bg = COMPENDIUM.backgrounds.find((b) => b.id === character.backgroundId);
  if (!bg) return [];
  const other = new Set<SkillKey>([
    ...(character.classSkillChoices ?? []),
    ...(character.speciesSkillChoices ?? []),
  ]);
  return bg.skillProficiencies.filter((sk) => other.has(sk));
}

/**
 * Retorna a ferramenta concreta do antecedente (considerando `backgroundToolChoice`
 * ou o valor fixo) e ignora placeholders textuais de idioma.
 */
export function getResolvedBackgroundTools(character: Character): string[] {
  const bg = COMPENDIUM.backgrounds.find((b) => b.id === character.backgroundId);
  if (!bg) return [];
  const spec = getBackgroundToolChoiceSpec(bg);
  if (spec) {
    const out = [...spec.fixedTools];
    if (character.backgroundToolChoice) {
      out.push(character.backgroundToolChoice);
    } else {
      out.push(spec.label);
    }
    return out;
  }
  const lower = (bg.toolProficiency ?? '').toLowerCase();
  if (!lower || lower.startsWith('nenhuma') || lower.includes('idioma')) {
    return [];
  }
  return [bg.toolProficiency];
}
