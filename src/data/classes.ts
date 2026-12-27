import { CharacterClass } from '../types/dnd2024';
import { MARTIAL_CLASSES, MANOBRAS_MESTRE_BATALHA } from './classes/martials';
import { DIVINE_CLASSES } from './classes/divine';
import { ARCANE_CLASSES, INVOCACOES_MISTICAS } from './classes/arcane';
import { AU_2026_SUBCLASSES_BY_CLASS } from './supplements/arcanaUnleashedSubclasses';
import { COMPENDIUM_SUBCLASSES_BY_CLASS } from './supplements/compendiumSubclasses';
import { DNDU_SUBCLASSES_BY_CLASS } from './supplements/dnduSubclasses';
import { FR_2025_SUBCLASSES_BY_CLASS } from './supplements/fr2025Subclasses';
import { ARTIFICER_CLASS } from './supplements/artificerEfa';

/**
 * Catálogo das 12 Classes oficiais de D&D 2024 + Artífice (EFA) + subclasses de suplementos (com selo de origem).
 * Combinadas e ordenadas alfabeticamente em português.
 */
export const CLASSES: CharacterClass[] = [
  ...MARTIAL_CLASSES,
  ...DIVINE_CLASSES,
  ...ARCANE_CLASSES,
  ARTIFICER_CLASS,
]
  .map((cls) => ({
    ...cls,
    subclasses: [
      ...cls.subclasses,
      ...(AU_2026_SUBCLASSES_BY_CLASS[cls.id] ?? []),
      ...(COMPENDIUM_SUBCLASSES_BY_CLASS[cls.id] ?? []),
      ...(DNDU_SUBCLASSES_BY_CLASS[cls.id] ?? []),
      ...(FR_2025_SUBCLASSES_BY_CLASS[cls.id] ?? []),
    ],
  }))
  .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));

export { MANOBRAS_MESTRE_BATALHA, INVOCACOES_MISTICAS };
