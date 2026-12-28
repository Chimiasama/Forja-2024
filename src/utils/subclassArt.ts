import efaAlquimista from '../assets/subclasses/efa-alquimista.webp';
import efaArmeiro from '../assets/subclasses/efa-armeiro.webp';
import efaArtilheiro from '../assets/subclasses/efa-artilheiro.webp';
import efaCartografo from '../assets/subclasses/efa-cartografo.webp';
import efaFerreiroBatalha from '../assets/subclasses/efa-ferreiro-batalha.webp';
import trilhaArvoreDoMundo from '../assets/subclasses/trilha-arvore-do-mundo.webp';
import trilhaBerserker from '../assets/subclasses/trilha-berserker.webp';
import trilhaCoracaoSelvagem from '../assets/subclasses/trilha-coracao-selvagem.webp';
import trilhaFanatico from '../assets/subclasses/trilha-fanatico.webp';
import colegioBravura from '../assets/subclasses/colegio-bravura.webp';
import colegioDanca from '../assets/subclasses/colegio-danca.webp';
import colegioConhecimento from '../assets/subclasses/colegio-conhecimento.webp';
import colegioGlamour from '../assets/subclasses/colegio-glamour.webp';
import patronoArquifada from '../assets/subclasses/patrono-arquifada.webp';
import patronoCelestial from '../assets/subclasses/patrono-celestial.webp';
import patronoGrandeAntigo from '../assets/subclasses/patrono-grande-antigo.webp';
import patronoInfero from '../assets/subclasses/patrono-infero.webp';
import feiticariaAberrante from '../assets/subclasses/feiticaria-aberrante.webp';
import feiticariaDraconica from '../assets/subclasses/feiticaria-draconica.webp';
import feiticariaMecanica from '../assets/subclasses/feiticaria-mecanica.webp';
import feiticariaSelvagem from '../assets/subclasses/feiticaria-selvagem.webp';
import abjurador from '../assets/subclasses/abjurador.webp';
import adivinhador from '../assets/subclasses/adivinhador.webp';
import evocador from '../assets/subclasses/evocador.webp';
import ilusionista from '../assets/subclasses/ilusionista.webp';
import dominioDaGuerra from '../assets/subclasses/dominio-da-guerra.webp';
import dominioDaLuz from '../assets/subclasses/dominio-da-luz.webp';
import dominioDaTrapaca from '../assets/subclasses/dominio-da-trapaca.webp';

/**
 * Retratos editoriais das subclasses (WebP otimizado, 600×800, 3:4).
 * À medida que cada lote de artes for gerado, basta importar o arquivo
 * em `src/assets/subclasses/` e registrar aqui.
 */
export const SUBCLASS_ART: Record<string, string | undefined> = {
  'efa-alquimista': efaAlquimista,
  'efa-armeiro': efaArmeiro,
  'efa-artilheiro': efaArtilheiro,
  'efa-cartografo': efaCartografo,
  'efa-ferreiro-batalha': efaFerreiroBatalha,
  'trilha-arvore-do-mundo': trilhaArvoreDoMundo,
  'trilha-berserker': trilhaBerserker,
  'trilha-coracao-selvagem': trilhaCoracaoSelvagem,
  'trilha-fanatico': trilhaFanatico,
  'colegio-bravura': colegioBravura,
  'colegio-danca': colegioDanca,
  'colegio-conhecimento': colegioConhecimento,
  'colegio-glamour': colegioGlamour,
  'patrono-arquifada': patronoArquifada,
  'patrono-celestial': patronoCelestial,
  'patrono-grande-antigo': patronoGrandeAntigo,
  'patrono-infero': patronoInfero,
  'feiticaria-aberrante': feiticariaAberrante,
  'feiticaria-draconica': feiticariaDraconica,
  'feiticaria-mecanica': feiticariaMecanica,
  'feiticaria-selvagem': feiticariaSelvagem,
  'abjurador': abjurador,
  'adivinhador': adivinhador,
  'evocador': evocador,
  'ilusionista': ilusionista,
  'dominio-da-guerra': dominioDaGuerra,
  'dominio-da-luz': dominioDaLuz,
  'dominio-da-trapaca': dominioDaTrapaca,
};

export function getSubclassArt(subclassId: string | undefined): string | undefined {
  if (!subclassId) return undefined;
  return SUBCLASS_ART[subclassId];
}
