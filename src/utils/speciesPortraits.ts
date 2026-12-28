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
import efaMetamorfo from '../assets/species/efa-metamorfo.webp';
import efaKalashtar from '../assets/species/efa-kalashtar.webp';
import efaKhoravar from '../assets/species/efa-khoravar.webp';
import efaTransmorfo from '../assets/species/efa-transmorfo.webp';
import efaForjadoBelico from '../assets/species/efa-forjado-belico.webp';

/**
 * Ilustrações dinâmicas das espécies oficiais (WebP otimizado, 600×800).
 * PHB 2024: 10/10 | Eberron EFA: 5/5 (100% oficiais completas!).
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
  'efa-metamorfo': efaMetamorfo,
  'efa-kalashtar': efaKalashtar,
  'efa-khoravar': efaKhoravar,
  'efa-transmorfo': efaTransmorfo,
  'efa-forjado-belico': efaForjadoBelico,
};

export function getSpeciesPortrait(speciesId: string | undefined): string | undefined {
  if (!speciesId) return undefined;
  return SPECIES_PORTRAITS[speciesId];
}
