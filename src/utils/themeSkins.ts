import { createContext, useContext } from 'react';
import type { ThemePalette } from '../data/themes';

import elficoPageBg from '../assets/themes/elfico/page-bg.webp';
import elficoCornerTl from '../assets/themes/elfico/corner-tl.webp';
import elficoCornerTr from '../assets/themes/elfico/corner-tr.webp';
import elficoCornerBl from '../assets/themes/elfico/corner-bl.webp';
import elficoCornerBr from '../assets/themes/elfico/corner-br.webp';
import elficoPdfA4Bg from '../assets/themes/elfico/pdf-a4-bg.jpg';
import elficoPdfGrimoireBg from '../assets/themes/elfico/pdf-a4-grimoire.jpg';
import elficoAcShield from '../assets/themes/elfico/ac-shield.webp';
import elficoCardFrame from '../assets/themes/elfico/card-frame.webp';
import elficoPdfSheetIntegrated from '../assets/themes/elfico/pdf-sheet-integrated.jpg';

import geloPageBg from '../assets/themes/gelo/page-bg.webp';
import geloCornerTl from '../assets/themes/gelo/corner-tl.webp';
import geloCornerTr from '../assets/themes/gelo/corner-tr.webp';
import geloCornerBl from '../assets/themes/gelo/corner-bl.webp';
import geloCornerBr from '../assets/themes/gelo/corner-br.webp';
import geloPdfA4Bg from '../assets/themes/gelo/pdf-a4-bg.jpg';
import geloPdfGrimoireBg from '../assets/themes/gelo/pdf-a4-grimoire.jpg';
import geloAcShield from '../assets/themes/gelo/ac-shield.webp';
import geloCardFrame from '../assets/themes/gelo/card-frame.webp';
import geloPdfSheetIntegrated from '../assets/themes/gelo/pdf-sheet-integrated.jpg';

import fogoPageBg from '../assets/themes/fogo/page-bg.webp';
import fogoCornerTl from '../assets/themes/fogo/corner-tl.webp';
import fogoCornerTr from '../assets/themes/fogo/corner-tr.webp';
import fogoCornerBl from '../assets/themes/fogo/corner-bl.webp';
import fogoCornerBr from '../assets/themes/fogo/corner-br.webp';
import fogoPdfA4Bg from '../assets/themes/fogo/pdf-a4-bg.jpg';
import fogoPdfGrimoireBg from '../assets/themes/fogo/pdf-a4-grimoire.jpg';
import fogoAcShield from '../assets/themes/fogo/ac-shield.webp';
import fogoCardFrame from '../assets/themes/fogo/card-frame.webp';

import arcanoPageBg from '../assets/themes/arcano/page-bg.webp';
import arcanoCornerTl from '../assets/themes/arcano/corner-tl.webp';
import arcanoCornerTr from '../assets/themes/arcano/corner-tr.webp';
import arcanoCornerBl from '../assets/themes/arcano/corner-bl.webp';
import arcanoCornerBr from '../assets/themes/arcano/corner-br.webp';
import arcanoPdfA4Bg from '../assets/themes/arcano/pdf-a4-bg.jpg';
import arcanoPdfGrimoireBg from '../assets/themes/arcano/pdf-a4-grimoire.jpg';
import arcanoAcShield from '../assets/themes/arcano/ac-shield.webp';
import arcanoCardFrame from '../assets/themes/arcano/card-frame.webp';

import fadasPageBg from '../assets/themes/fadas/page-bg.webp';
import fadasCornerTl from '../assets/themes/fadas/corner-tl.webp';
import fadasCornerTr from '../assets/themes/fadas/corner-tr.webp';
import fadasCornerBl from '../assets/themes/fadas/corner-bl.webp';
import fadasCornerBr from '../assets/themes/fadas/corner-br.webp';
import fadasPdfA4Bg from '../assets/themes/fadas/pdf-a4-bg.jpg';
import fadasPdfGrimoireBg from '../assets/themes/fadas/pdf-a4-grimoire.jpg';
import fadasAcShield from '../assets/themes/fadas/ac-shield.webp';
import fadasCardFrame from '../assets/themes/fadas/card-frame.webp';

import dragaoPageBg from '../assets/themes/dragao/page-bg.webp';
import dragaoCornerTl from '../assets/themes/dragao/corner-tl.webp';
import dragaoCornerTr from '../assets/themes/dragao/corner-tr.webp';
import dragaoCornerBl from '../assets/themes/dragao/corner-bl.webp';
import dragaoCornerBr from '../assets/themes/dragao/corner-br.webp';
import dragaoPdfA4Bg from '../assets/themes/dragao/pdf-a4-bg.jpg';
import dragaoPdfGrimoireBg from '../assets/themes/dragao/pdf-a4-grimoire.jpg';
import dragaoAcShield from '../assets/themes/dragao/ac-shield.webp';

import celestialPageBg from '../assets/themes/celestial/page-bg.webp';
import celestialCornerTl from '../assets/themes/celestial/corner-tl.webp';
import celestialCornerTr from '../assets/themes/celestial/corner-tr.webp';
import celestialCornerBl from '../assets/themes/celestial/corner-bl.webp';
import celestialCornerBr from '../assets/themes/celestial/corner-br.webp';
import celestialPdfA4Bg from '../assets/themes/celestial/pdf-a4-bg.jpg';
import celestialPdfGrimoireBg from '../assets/themes/celestial/pdf-a4-grimoire.jpg';
import celestialAcShield from '../assets/themes/celestial/ac-shield.webp';

import forjaPageBg from '../assets/themes/forja/page-bg.webp';
import forjaCornerTl from '../assets/themes/forja/corner-tl.webp';
import forjaCornerTr from '../assets/themes/forja/corner-tr.webp';
import forjaCornerBl from '../assets/themes/forja/corner-bl.webp';
import forjaCornerBr from '../assets/themes/forja/corner-br.webp';
import forjaPdfA4Bg from '../assets/themes/forja/pdf-a4-bg.jpg';
import forjaPdfGrimoireBg from '../assets/themes/forja/pdf-a4-grimoire.jpg';
import forjaAcShield from '../assets/themes/forja/ac-shield.webp';
import forjaCardFrame from '../assets/themes/forja/card-frame.webp';

import pergaminhoPageBg from '../assets/themes/pergaminho/page-bg.webp';
import pergaminhoCornerTl from '../assets/themes/pergaminho/corner-tl.webp';
import pergaminhoCornerTr from '../assets/themes/pergaminho/corner-tr.webp';
import pergaminhoCornerBl from '../assets/themes/pergaminho/corner-bl.webp';
import pergaminhoCornerBr from '../assets/themes/pergaminho/corner-br.webp';
import pergaminhoPdfA4Bg from '../assets/themes/pergaminho/pdf-a4-bg.jpg';
import pergaminhoPdfGrimoireBg from '../assets/themes/pergaminho/pdf-a4-grimoire.jpg';
import pergaminhoAcShield from '../assets/themes/pergaminho/ac-shield.webp';
import pergaminhoCardFrame from '../assets/themes/pergaminho/card-frame.webp';

import sombraPageBg from '../assets/themes/sombra/page-bg.webp';
import sombraCornerTl from '../assets/themes/sombra/corner-tl.webp';
import sombraCornerTr from '../assets/themes/sombra/corner-tr.webp';
import sombraCornerBl from '../assets/themes/sombra/corner-bl.webp';
import sombraCornerBr from '../assets/themes/sombra/corner-br.webp';
import sombraPdfA4Bg from '../assets/themes/sombra/pdf-a4-bg.jpg';
import sombraPdfGrimoireBg from '../assets/themes/sombra/pdf-a4-grimoire.jpg';
import sombraAcShield from '../assets/themes/sombra/ac-shield.webp';
import sombraCardFrame from '../assets/themes/sombra/card-frame.webp';

import aberracaoPageBg from '../assets/themes/aberracao/page-bg.webp';
import aberracaoCornerTl from '../assets/themes/aberracao/corner-tl.webp';
import aberracaoCornerTr from '../assets/themes/aberracao/corner-tr.webp';
import aberracaoCornerBl from '../assets/themes/aberracao/corner-bl.webp';
import aberracaoCornerBr from '../assets/themes/aberracao/corner-br.webp';
import aberracaoPdfA4Bg from '../assets/themes/aberracao/pdf-a4-bg.jpg';
import aberracaoPdfGrimoireBg from '../assets/themes/aberracao/pdf-a4-grimoire.jpg';
import aberracaoAcShield from '../assets/themes/aberracao/ac-shield.webp';

import multidimensionalPageBg from '../assets/themes/multidimensional/page-bg.webp';
import multidimensionalCornerTl from '../assets/themes/multidimensional/corner-tl.webp';
import multidimensionalCornerTr from '../assets/themes/multidimensional/corner-tr.webp';
import multidimensionalCornerBl from '../assets/themes/multidimensional/corner-bl.webp';
import multidimensionalCornerBr from '../assets/themes/multidimensional/corner-br.webp';
import multidimensionalPdfA4Bg from '../assets/themes/multidimensional/pdf-a4-bg.jpg';
import multidimensionalPdfGrimoireBg from '../assets/themes/multidimensional/pdf-a4-grimoire.jpg';
import multidimensionalAcShield from '../assets/themes/multidimensional/ac-shield.webp';

import horrorPageBg from '../assets/themes/horror/page-bg.webp';
import horrorCornerTl from '../assets/themes/horror/corner-tl.webp';
import horrorCornerTr from '../assets/themes/horror/corner-tr.webp';
import horrorCornerBl from '../assets/themes/horror/corner-bl.webp';
import horrorCornerBr from '../assets/themes/horror/corner-br.webp';
import horrorPdfA4Bg from '../assets/themes/horror/pdf-a4-bg.jpg';
import horrorPdfGrimoireBg from '../assets/themes/horror/pdf-a4-grimoire.jpg';
import horrorAcShield from '../assets/themes/horror/ac-shield.webp';

export interface ThemeSkinAssets {
  id: ThemePalette;
  /** Fundo sutil em aquarela exibido atrás da interface do app. */
  pageBg: string;
  /** Adesivos transparentes posicionados nos cantos externos dos cards principais. */
  cornerTl?: string;
  cornerTr?: string;
  cornerBl?: string;
  cornerBr?: string;
  /** Fundo A4 pintado (sem texto) embutido nas páginas de ficha do PDF. */
  pdfBgA4?: string;
  /** Versão A4 mais leve e ampla usada em Grimório, notas e páginas de referência. */
  pdfGrimoireBgA4?: string;
  /** Escudo ilustrado em branco (WebP RGBA) exibido atrás do valor real de CA no app. */
  acShield?: string;
  /** Moldura 9-slice (WebP RGBA) usada nos cards principais e caixas de atributo. */
  cardFrame?: string;
  /** Tamanho da fatia (px) do cardFrame 512x512 para border-image-slice. */
  cardFrameSlice?: number;
  /** Fundo A4 ilustrado integrado (com caixas vazias dedicadas para o modelo 'ilustrada'). */
  pdfSheetIntegrated?: string;
  /** Cores sugeridas para bordas e cartões no PDF temático. */
  pdfCardBorderRgb: [number, number, number];
  pdfCardBgRgb: [number, number, number];
}

export const THEME_SKINS: Partial<Record<ThemePalette, ThemeSkinAssets>> = {
  elfico: {
    id: 'elfico',
    pageBg: elficoPageBg,
    cornerTl: elficoCornerTl,
    cornerTr: elficoCornerTr,
    cornerBl: elficoCornerBl,
    cornerBr: elficoCornerBr,
    pdfBgA4: elficoPdfA4Bg,
    pdfGrimoireBgA4: elficoPdfGrimoireBg,
    acShield: elficoAcShield,
    cardFrame: elficoCardFrame,
    cardFrameSlice: 64,
    pdfSheetIntegrated: elficoPdfSheetIntegrated,
    pdfCardBorderRgb: [130, 152, 114],
    pdfCardBgRgb: [255, 253, 246],
  },
  gelo: {
    id: 'gelo',
    pageBg: geloPageBg,
    cornerTl: geloCornerTl,
    cornerTr: geloCornerTr,
    cornerBl: geloCornerBl,
    cornerBr: geloCornerBr,
    pdfBgA4: geloPdfA4Bg,
    pdfGrimoireBgA4: geloPdfGrimoireBg,
    acShield: geloAcShield,
    cardFrame: geloCardFrame,
    cardFrameSlice: 78,
    pdfSheetIntegrated: geloPdfSheetIntegrated,
    pdfCardBorderRgb: [120, 168, 206],
    pdfCardBgRgb: [246, 250, 255],
  },
  fogo: {
    id: 'fogo',
    pageBg: fogoPageBg,
    cornerTl: fogoCornerTl,
    cornerTr: fogoCornerTr,
    cornerBl: fogoCornerBl,
    cornerBr: fogoCornerBr,
    pdfBgA4: fogoPdfA4Bg,
    pdfGrimoireBgA4: fogoPdfGrimoireBg,
    acShield: fogoAcShield,
    cardFrame: fogoCardFrame,
    cardFrameSlice: 60,
    pdfCardBorderRgb: [194, 110, 68],
    pdfCardBgRgb: [255, 249, 242],
  },
  arcano: {
    id: 'arcano',
    pageBg: arcanoPageBg,
    cornerTl: arcanoCornerTl,
    cornerTr: arcanoCornerTr,
    cornerBl: arcanoCornerBl,
    cornerBr: arcanoCornerBr,
    pdfBgA4: arcanoPdfA4Bg,
    pdfGrimoireBgA4: arcanoPdfGrimoireBg,
    acShield: arcanoAcShield,
    cardFrame: arcanoCardFrame,
    cardFrameSlice: 102,
    pdfCardBorderRgb: [108, 114, 184],
    pdfCardBgRgb: [248, 249, 254],
  },
  fadas: {
    id: 'fadas',
    pageBg: fadasPageBg,
    cornerTl: fadasCornerTl,
    cornerTr: fadasCornerTr,
    cornerBl: fadasCornerBl,
    cornerBr: fadasCornerBr,
    pdfBgA4: fadasPdfA4Bg,
    pdfGrimoireBgA4: fadasPdfGrimoireBg,
    acShield: fadasAcShield,
    cardFrame: fadasCardFrame,
    cardFrameSlice: 76,
    pdfCardBorderRgb: [192, 126, 156],
    pdfCardBgRgb: [254, 247, 250],
  },
  dragao: {
    id: 'dragao',
    pageBg: dragaoPageBg,
    cornerTl: dragaoCornerTl,
    cornerTr: dragaoCornerTr,
    cornerBl: dragaoCornerBl,
    cornerBr: dragaoCornerBr,
    pdfBgA4: dragaoPdfA4Bg,
    pdfGrimoireBgA4: dragaoPdfGrimoireBg,
    acShield: dragaoAcShield,
    cardFrame: fogoCardFrame,
    cardFrameSlice: 60,
    pdfCardBorderRgb: [168, 112, 68],
    pdfCardBgRgb: [254, 249, 240],
  },
  celestial: {
    id: 'celestial',
    pageBg: celestialPageBg,
    cornerTl: celestialCornerTl,
    cornerTr: celestialCornerTr,
    cornerBl: celestialCornerBl,
    cornerBr: celestialCornerBr,
    pdfBgA4: celestialPdfA4Bg,
    pdfGrimoireBgA4: celestialPdfGrimoireBg,
    acShield: celestialAcShield,
    cardFrame: pergaminhoCardFrame,
    cardFrameSlice: 84,
    pdfCardBorderRgb: [184, 156, 92],
    pdfCardBgRgb: [255, 253, 245],
  },
  forja: {
    id: 'forja',
    pageBg: forjaPageBg,
    cornerTl: forjaCornerTl,
    cornerTr: forjaCornerTr,
    cornerBl: forjaCornerBl,
    cornerBr: forjaCornerBr,
    pdfBgA4: forjaPdfA4Bg,
    pdfGrimoireBgA4: forjaPdfGrimoireBg,
    acShield: forjaAcShield,
    cardFrame: forjaCardFrame,
    cardFrameSlice: 62,
    pdfCardBorderRgb: [142, 98, 84],
    pdfCardBgRgb: [252, 247, 244],
  },
  pergaminho: {
    id: 'pergaminho',
    pageBg: pergaminhoPageBg,
    cornerTl: pergaminhoCornerTl,
    cornerTr: pergaminhoCornerTr,
    cornerBl: pergaminhoCornerBl,
    cornerBr: pergaminhoCornerBr,
    pdfBgA4: pergaminhoPdfA4Bg,
    pdfGrimoireBgA4: pergaminhoPdfGrimoireBg,
    acShield: pergaminhoAcShield,
    cardFrame: pergaminhoCardFrame,
    cardFrameSlice: 84,
    pdfCardBorderRgb: [176, 137, 76],
    pdfCardBgRgb: [252, 247, 234],
  },
  sombra: {
    id: 'sombra',
    pageBg: sombraPageBg,
    cornerTl: sombraCornerTl,
    cornerTr: sombraCornerTr,
    cornerBl: sombraCornerBl,
    cornerBr: sombraCornerBr,
    pdfBgA4: sombraPdfA4Bg,
    pdfGrimoireBgA4: sombraPdfGrimoireBg,
    acShield: sombraAcShield,
    cardFrame: sombraCardFrame,
    cardFrameSlice: 60,
    pdfCardBorderRgb: [117, 134, 156],
    pdfCardBgRgb: [244, 247, 250],
  },
  aberracao: {
    id: 'aberracao',
    pageBg: aberracaoPageBg,
    cornerTl: aberracaoCornerTl,
    cornerTr: aberracaoCornerTr,
    cornerBl: aberracaoCornerBl,
    cornerBr: aberracaoCornerBr,
    pdfBgA4: aberracaoPdfA4Bg,
    pdfGrimoireBgA4: aberracaoPdfGrimoireBg,
    acShield: aberracaoAcShield,
    cardFrame: arcanoCardFrame,
    cardFrameSlice: 102,
    pdfCardBorderRgb: [61, 154, 146],
    pdfCardBgRgb: [243, 252, 251],
  },
  multidimensional: {
    id: 'multidimensional',
    pageBg: multidimensionalPageBg,
    cornerTl: multidimensionalCornerTl,
    cornerTr: multidimensionalCornerTr,
    cornerBl: multidimensionalCornerBl,
    cornerBr: multidimensionalCornerBr,
    pdfBgA4: multidimensionalPdfA4Bg,
    pdfGrimoireBgA4: multidimensionalPdfGrimoireBg,
    acShield: multidimensionalAcShield,
    cardFrame: arcanoCardFrame,
    cardFrameSlice: 102,
    pdfCardBorderRgb: [138, 106, 224],
    pdfCardBgRgb: [248, 246, 255],
  },
  horror: {
    id: 'horror',
    pageBg: horrorPageBg,
    cornerTl: horrorCornerTl,
    cornerTr: horrorCornerTr,
    cornerBl: horrorCornerBl,
    cornerBr: horrorCornerBr,
    pdfBgA4: horrorPdfA4Bg,
    pdfGrimoireBgA4: horrorPdfGrimoireBg,
    acShield: horrorAcShield,
    cardFrame: sombraCardFrame,
    cardFrameSlice: 60,
    pdfCardBorderRgb: [150, 76, 98],
    pdfCardBgRgb: [253, 245, 246],
  },
};

export function getThemeSkin(palette: ThemePalette | undefined): ThemeSkinAssets | undefined {
  if (!palette) return undefined;
  return THEME_SKINS[palette];
}

export const ThemePaletteContext = createContext<ThemePalette>('limpo');

export function useThemePalette(): ThemePalette {
  return useContext(ThemePaletteContext);
}

export function useThemeSkin(): ThemeSkinAssets | undefined {
  const palette = useContext(ThemePaletteContext);
  return getThemeSkin(palette);
}
