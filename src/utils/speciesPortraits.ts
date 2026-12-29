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
import dnduCorvian from '../assets/species/dndu-corvian.webp';
import dnduCrystalkin from '../assets/species/dndu-crystalkin.webp';
import dnduDeepling from '../assets/species/dndu-deepling.webp';
import dnduFairy from '../assets/species/dndu-fairy.webp';
import dnduGenasi from '../assets/species/dndu-genasi.webp';
import vgtmFirbolg from '../assets/species/vgtm-firbolg.webp';
import vgtmKenku from '../assets/species/vgtm-kenku.webp';
import vgtmPovoLagarto from '../assets/species/vgtm-povo-lagarto.webp';
import vgtmTabaxi from '../assets/species/vgtm-tabaxi.webp';
import vgtmTritao from '../assets/species/vgtm-tritao.webp';
import vgtmBugbear from '../assets/species/vgtm-bugbear.webp';
import vgtmGoblin from '../assets/species/vgtm-goblin.webp';
import vgtmHobgoblin from '../assets/species/vgtm-hobgoblin.webp';
import vgtmKobold from '../assets/species/vgtm-kobold.webp';
import mtofGith from '../assets/species/mtof-gith.webp';

/**
 * Ilustrações dinâmicas das espécies (WebP otimizado, 600×800).
 * PHB 2024: 10/10 | Eberron EFA: 5/5 | D&DU: 5/5 | Legadas (VGTM/MTOF): 10/10 (30/30 completas!).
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
  'dndu-corvian': dnduCorvian,
  'dndu-crystalkin': dnduCrystalkin,
  'dndu-deepling': dnduDeepling,
  'dndu-fairy': dnduFairy,
  'dndu-genasi': dnduGenasi,
  'vgtm-firbolg': vgtmFirbolg,
  'vgtm-kenku': vgtmKenku,
  'vgtm-povo-lagarto': vgtmPovoLagarto,
  'vgtm-tabaxi': vgtmTabaxi,
  'vgtm-tritao': vgtmTritao,
  'vgtm-bugbear': vgtmBugbear,
  'vgtm-goblin': vgtmGoblin,
  'vgtm-hobgoblin': vgtmHobgoblin,
  'vgtm-kobold': vgtmKobold,
  'mtof-gith': mtofGith,
};

export function getSpeciesPortrait(speciesId: string | undefined): string | undefined {
  if (!speciesId) return undefined;
  return SPECIES_PORTRAITS[speciesId];
}
