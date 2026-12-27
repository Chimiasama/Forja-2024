import { Spell } from '../types/dnd2024';
import { SPELLS_PART_1 } from './spells/part1';
import { SPELLS_PART_2 } from './spells/part2';
import { SPELLS_PART_3 } from './spells/part3';
import { AU_2026_SPELLS } from './supplements/arcanaUnleashedSpells';
import { DNDU_SPELLS } from './supplements/dnduSpells';
import { COMPENDIUM_EXTRA_SPELLS } from './supplements/compendiumSpells';
import { FR_2025_SPELLS } from './supplements/fr2025Spells';

export {
  SPELL_CLASS_LABELS,
  MAGIAS_PREPARADAS_POR_CLASSE,
  ESCOLAS_DE_MAGIA,
  REGRAS_CONJURACAO_CAP7,
} from './spells/rules';
export type { SpellPreparedRule, SpellSchoolRule } from './spells/rules';

/**
 * Compêndio completo do Capítulo 7: Magias (Livro do Jogador 2024) + magias de suplementos (com selo de origem).
 * Carregado sob demanda via `spellsLoader.ts` e ordenado alfabeticamente em pt-BR.
 */
export const SPELLS: Spell[] = [
  ...SPELLS_PART_1,
  ...SPELLS_PART_2,
  ...SPELLS_PART_3,
  ...AU_2026_SPELLS,
  ...DNDU_SPELLS,
  ...COMPENDIUM_EXTRA_SPELLS,
  ...FR_2025_SPELLS,
].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
