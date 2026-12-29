import aranha from '../assets/creatures/aranha.webp';
import escorpiao from '../assets/creatures/escorpiao.webp';

/**
 * Ilustrações do bestiário de criaturas (WebP otimizado, 640×480).
 * 2/50 concluídas (pausado por cota diária de geração de imagens).
 */
export const CREATURE_ART: Record<string, string | undefined> = {
  aranha,
  escorpiao,
};

export function getCreatureArt(creatureId: string | undefined): string | undefined {
  if (!creatureId) return undefined;
  return CREATURE_ART[creatureId];
}
