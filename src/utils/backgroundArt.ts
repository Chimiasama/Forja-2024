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

/**
 * Vinhetas ilustradas dos antecedentes D&D 2024 (WebP otimizado, 640×480).
 * 16/16 concluídos!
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
};

export function getBackgroundArt(backgroundId: string | undefined): string | undefined {
  if (!backgroundId) return undefined;
  return BACKGROUND_ART[backgroundId];
}
