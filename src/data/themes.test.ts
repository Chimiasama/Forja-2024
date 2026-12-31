import { describe, expect, it } from 'vitest';
import {
  THEME_PALETTES,
  THEME_PALETTE_IDS,
  THEME_PALETTE_MAP,
  isValidThemePalette,
} from './themes';
import { getPalette } from '../utils/pdf/palette';
import { getThemeSkin } from '../utils/themeSkins';

describe('Temas visuais D&D (14 opções)', () => {
  it('inclui 14 temas únicos com Padrão Limpo como padrão inicial', () => {
    expect(THEME_PALETTES).toHaveLength(14);
    expect(THEME_PALETTE_IDS.size).toBe(14);
    expect(THEME_PALETTES[0]?.id).toBe('limpo');
    expect(isValidThemePalette('limpo')).toBe(true);
    expect(isValidThemePalette('elfico')).toBe(true);
    expect(isValidThemePalette('inexistente')).toBe(false);
  });

  it('define tokens de cor CSS e RGB válidos para PDF em todos os temas', () => {
    for (const theme of THEME_PALETTES) {
      expect(theme.label.length).toBeGreaterThan(2);
      expect(theme.swatch).toMatch(/^#[0-9a-fA-F]{6}$/);
      expect(theme.swatchSecondary).toMatch(/^#[0-9a-fA-F]{6}$/);
      expect(theme.pdfAccent).toHaveLength(3);
      expect(theme.pdfAccentSoft).toHaveLength(3);
      for (const ch of [...theme.pdfAccent, ...theme.pdfAccentSoft]) {
        expect(ch).toBeGreaterThanOrEqual(0);
        expect(ch).toBeLessThanOrEqual(255);
      }
      expect(theme.vars.accent).toBeTruthy();
      expect(theme.vars.bgLight).toBeTruthy();
      expect(theme.vars.bgDark).toBeTruthy();
    }
  });

  it('aplica cor do tema escolhido no PDF sem afetar o papel base', () => {
    const elficoClassic = getPalette('classic', 'elfico');
    expect(elficoClassic.accent).toEqual(THEME_PALETTE_MAP.elfico.pdfAccent);
    expect(elficoClassic.accentSoft).toEqual(THEME_PALETTE_MAP.elfico.pdfAccentSoft);
    expect(elficoClassic.bg).toEqual([255, 255, 255]);

    const dragaoParchment = getPalette('parchment', 'dragao');
    expect(dragaoParchment.accent).toEqual(THEME_PALETTE_MAP.dragao.pdfAccent);
    expect(dragaoParchment.bg).toEqual([248, 243, 232]);

    const defaultClassic = getPalette('classic');
    expect(defaultClassic.accent).toEqual([127, 29, 29]);
  });

  it('carrega pacote de skin ilustrada para Floresta Élfica e preserva Padrão Limpo', () => {
    expect(getThemeSkin('limpo')).toBeUndefined();
    const elfico = getThemeSkin('elfico');
    expect(elfico).toBeDefined();
    expect(elfico?.pageBg).toBeTruthy();
    expect(elfico?.cornerTl).toBeTruthy();
    expect(elfico?.cornerTr).toBeTruthy();
    expect(elfico?.cornerBl).toBeTruthy();
    expect(elfico?.cornerBr).toBeTruthy();
    expect(elfico?.pdfBgA4).toBeTruthy();

    const painted = getPalette('classic', 'elfico', 'data:image/jpeg;base64,TESTE');
    expect(painted.bgImageDataUrl).toBe('data:image/jpeg;base64,TESTE');
    expect(painted.cardBg).toEqual(elfico?.pdfCardBgRgb);
    expect(painted.border).toEqual(elfico?.pdfCardBorderRgb);
  });
});
