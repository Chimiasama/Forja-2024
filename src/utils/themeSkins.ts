import { createContext, useContext } from 'react';
import type { ThemePalette } from '../data/themes';
import elficoPageBg from '../assets/themes/elfico/page-bg.webp';
import elficoCornerTl from '../assets/themes/elfico/corner-tl.webp';
import elficoCornerTr from '../assets/themes/elfico/corner-tr.webp';
import elficoCornerBl from '../assets/themes/elfico/corner-bl.webp';
import elficoCornerBr from '../assets/themes/elfico/corner-br.webp';
import elficoPdfA4Bg from '../assets/themes/elfico/pdf-a4-bg.jpg';

export interface ThemeSkinAssets {
  id: ThemePalette;
  /** Fundo sutil em aquarela exibido atrás da interface do app. */
  pageBg: string;
  /** Adesivos transparentes posicionados nos cantos externos dos cards principais. */
  cornerTl?: string;
  cornerTr?: string;
  cornerBl?: string;
  cornerBr?: string;
  /** Fundo A4 pintado (sem texto) embutido na exportação de PDF. */
  pdfBgA4: string;
  /** Margens de segurança opcionais (mm) para PDFs pintados. */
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
    pdfCardBorderRgb: [130, 152, 114],
    pdfCardBgRgb: [255, 253, 246],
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
