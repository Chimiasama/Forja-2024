import { CharacterClass } from '../types/dnd2024';
import { MARTIAL_CLASSES, MANOBRAS_MESTRE_BATALHA } from './classes/martials';
import { DIVINE_CLASSES } from './classes/divine';
import { ARCANE_CLASSES, INVOCACOES_MISTICAS } from './classes/arcane';

/**
 * Catálogo completo das 12 Classes e 48 Subclasses oficiais de D&D 2024 (Capítulo 3).
 * Combinadas e ordenadas alfabeticamente em português.
 */
export const CLASSES: CharacterClass[] = [
  ...MARTIAL_CLASSES,
  ...DIVINE_CLASSES,
  ...ARCANE_CLASSES,
].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));

export { MANOBRAS_MESTRE_BATALHA, INVOCACOES_MISTICAS };
