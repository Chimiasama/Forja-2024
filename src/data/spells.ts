import { Spell } from '../types/dnd2024';
import { SPELLS_PART_1 } from './spells/part1';
import { SPELLS_PART_2 } from './spells/part2';
import { SPELLS_PART_3 } from './spells/part3';

export {
  SPELL_CLASS_LABELS,
  MAGIAS_PREPARADAS_POR_CLASSE,
  ESCOLAS_DE_MAGIA,
  REGRAS_CONJURACAO_CAP7,
} from './spells/rules';
export type { SpellPreparedRule, SpellSchoolRule } from './spells/rules';

/**
 * Compêndio completo do Capítulo 7: Magias (Livro do Jogador 2024, págs. 235–343).
 * Combinado a partir de part1.ts (A–D), part2.ts (E–M) e part3.ts (N–Z), ordenado em pt-BR.
 */
export const SPELLS: Spell[] = [...SPELLS_PART_1, ...SPELLS_PART_2, ...SPELLS_PART_3].sort(
  (a, b) => a.name.localeCompare(b.name, 'pt-BR')
);
