import aasimar from '../assets/species/aasimar.webp';
import anao from '../assets/species/anao.webp';
import draconato from '../assets/species/draconato.webp';
import elfo from '../assets/species/elfo.webp';
import gnomo from '../assets/species/gnomo.webp';
import golias from '../assets/species/golias.webp';
import halfling from '../assets/species/halfling.webp';
import humano from '../assets/species/humano.webp';
import orc from '../assets/species/orc.webp';
import tiferino from '../assets/species/tiferino.webp';

/**
 * Ilustrações dinâmicas das 10 espécies D&D 2024 (WebP otimizado, 600×800).
 */
export const SPECIES_PORTRAITS: Record<string, string | undefined> = {
  aasimar,
  anao,
  draconato,
  elfo,
  gnomo,
  golias,
  halfling,
  humano,
  orc,
  tiferino,
};

export function getSpeciesPortrait(speciesId: string | undefined): string | undefined {
  if (!speciesId) return undefined;
  return SPECIES_PORTRAITS[speciesId];
}
