import { Spell } from '../types/dnd2024';

let cachedSpells: Spell[] | null = null;
let loadingPromise: Promise<Spell[]> | null = null;

/**
 * Carrega o catálogo completo das 391 magias sob demanda (chunk separado)
 * e mantém em memória para consultas instantâneas offline.
 */
export async function loadSpells(): Promise<Spell[]> {
  if (cachedSpells) return cachedSpells;
  if (!loadingPromise) {
    loadingPromise = import('./spells').then((mod) => {
      cachedSpells = mod.SPELLS;
      return cachedSpells;
    });
  }
  return loadingPromise;
}

/** Retorna as magias já carregadas em memória sem forçar importação estática. */
export function getCachedSpells(): Spell[] {
  return cachedSpells ?? [];
}
