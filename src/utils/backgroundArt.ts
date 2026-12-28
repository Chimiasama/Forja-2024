import acolito from '../assets/backgrounds/acolito.webp';
import andarilho from '../assets/backgrounds/andarilho.webp';
import artesao from '../assets/backgrounds/artesao.webp';
import artista from '../assets/backgrounds/artista.webp';
import charlatao from '../assets/backgrounds/charlatao.webp';
import criminoso from '../assets/backgrounds/criminoso.webp';
import eremita from '../assets/backgrounds/eremita.webp';
import escriba from '../assets/backgrounds/escriba.webp';
import fazendeiro from '../assets/backgrounds/fazendeiro.webp';
import guarda from '../assets/backgrounds/guarda.webp';
import guia from '../assets/backgrounds/guia.webp';
import marinheiro from '../assets/backgrounds/marinheiro.webp';
import mercador from '../assets/backgrounds/mercador.webp';
import nobre from '../assets/backgrounds/nobre.webp';
import sabio from '../assets/backgrounds/sabio.webp';
import soldado from '../assets/backgrounds/soldado.webp';
import dnduAldeaoOculto from '../assets/backgrounds/dndu-aldeao-oculto.webp';
import dnduViajantePlanar from '../assets/backgrounds/dndu-viajante-planar.webp';
import fr25CorsarioChondathan from '../assets/backgrounds/fr25-corsario-chondathan.webp';
import fr25HabitanteMagiaMorta from '../assets/backgrounds/fr25-habitante-magia-morta.webp';
import fr25CultistaDragao from '../assets/backgrounds/fr25-cultista-dragao.webp';
import fr25CuidadorEnclaveEsmeralda from '../assets/backgrounds/fr25-cuidador-enclave-esmeralda.webp';
import fr25MercenarioPunhoFlamejante from '../assets/backgrounds/fr25-mercenario-punho-flamejante.webp';
import fr25TocadoPelosGenios from '../assets/backgrounds/fr25-tocado-pelos-genios.webp';
import fr25Harpista from '../assets/backgrounds/fr25-harpista.webp';
import fr25PescadorGelo from '../assets/backgrounds/fr25-pescador-gelo.webp';
import fr25CavaleiroManopla from '../assets/backgrounds/fr25-cavaleiro-manopla.webp';
import fr25VassaloAliancaLordes from '../assets/backgrounds/fr25-vassalo-alianca-lordes.webp';
import fr25PeregrinoPocoLunar from '../assets/backgrounds/fr25-peregrino-poco-lunar.webp';
import fr25SaqueadorTumbasMulhorandi from '../assets/backgrounds/fr25-saqueador-tumbas-mulhorandi.webp';
import fr25GuardiaoMythal from '../assets/backgrounds/fr25-guardiao-mythal.webp';
import fr25EscudeiroDragaoPurpura from '../assets/backgrounds/fr25-escudeiro-dragao-purpura.webp';
import fr25AndarilhoRashemi from '../assets/backgrounds/fr25-andarilho-rashemi.webp';
import fr25ExiladoMestresSombras from '../assets/backgrounds/fr25-exilado-mestres-sombras.webp';
import fr25IniciadoFogoMagico from '../assets/backgrounds/fr25-iniciado-fogo-magico.webp';
import fr25MercenarioZhentarim from '../assets/backgrounds/fr25-mercenario-zhentarim.webp';

/**
 * Vinhetas ilustradas dos antecedentes (WebP otimizado, 640×480).
 * PHB 2024: 16/16 | D&DU Homebrew: 2/2 | FR 2025: 18/18 (100% completos!).
 */
export const BACKGROUND_ART: Record<string, string | undefined> = {
  acolito,
  andarilho,
  artesao,
  artista,
  charlatao,
  criminoso,
  eremita,
  escriba,
  fazendeiro,
  guarda,
  guia,
  marinheiro,
  mercador,
  nobre,
  sabio,
  soldado,
  'dndu-aldeao-oculto': dnduAldeaoOculto,
  'dndu-viajante-planar': dnduViajantePlanar,
  'fr25-corsario-chondathan': fr25CorsarioChondathan,
  'fr25-habitante-magia-morta': fr25HabitanteMagiaMorta,
  'fr25-cultista-dragao': fr25CultistaDragao,
  'fr25-cuidador-enclave-esmeralda': fr25CuidadorEnclaveEsmeralda,
  'fr25-mercenario-punho-flamejante': fr25MercenarioPunhoFlamejante,
  'fr25-tocado-pelos-genios': fr25TocadoPelosGenios,
  'fr25-harpista': fr25Harpista,
  'fr25-pescador-gelo': fr25PescadorGelo,
  'fr25-cavaleiro-manopla': fr25CavaleiroManopla,
  'fr25-vassalo-alianca-lordes': fr25VassaloAliancaLordes,
  'fr25-peregrino-poco-lunar': fr25PeregrinoPocoLunar,
  'fr25-saqueador-tumbas-mulhorandi': fr25SaqueadorTumbasMulhorandi,
  'fr25-guardiao-mythal': fr25GuardiaoMythal,
  'fr25-escudeiro-dragao-purpura': fr25EscudeiroDragaoPurpura,
  'fr25-andarilho-rashemi': fr25AndarilhoRashemi,
  'fr25-exilado-mestres-sombras': fr25ExiladoMestresSombras,
  'fr25-iniciado-fogo-magico': fr25IniciadoFogoMagico,
  'fr25-mercenario-zhentarim': fr25MercenarioZhentarim,
};

export function getBackgroundArt(backgroundId: string | undefined): string | undefined {
  if (!backgroundId) return undefined;
  return BACKGROUND_ART[backgroundId];
}
