export type ThemePalette =
  | 'limpo'
  | 'forja'
  | 'pergaminho'
  | 'arcano'
  | 'elfico'
  | 'fogo'
  | 'gelo'
  | 'fadas'
  | 'dragao'
  | 'sombra'
  | 'aberracao'
  | 'multidimensional'
  | 'horror'
  | 'celestial';

export type ThemeGroup = 'Padrão' | 'Elementais' | 'Natureza & Feérico' | 'Classes & Poder' | 'Sombrio & Cósmico';

export interface ThemePaletteMeta {
  id: ThemePalette;
  label: string;
  desc: string;
  group: ThemeGroup;
  swatch: string;
  swatchSecondary: string;
  /** RGB for PDF accent tint when exporting a sheet in this theme */
  pdfAccent: [number, number, number];
  pdfAccentSoft: [number, number, number];
  vars: {
    accent: string;
    accentHover: string;
    accentBright: string;
    accentBrightHover: string;
    accentBorder: string;
    accentSoft: string;
    accentSofter: string;
    surfaceLight: string;
    surfaceLightAlt: string;
    surfaceDark: string;
    bgLight: string;
    bgDark: string;
    glow: string;
  };
}

export const THEME_PALETTES: ThemePaletteMeta[] = [
  // ── Padrão ────────────────────────────────────────────────────────────────
  {
    id: 'limpo',
    label: 'Padrão Limpo',
    desc: 'Minimalista, sem ornamentos',
    group: 'Padrão',
    swatch: '#7F1D1D',
    swatchSecondary: '#A8A29E',
    pdfAccent: [127, 29, 29],
    pdfAccentSoft: [248, 236, 236],
    vars: {
      accent: '#7F1D1D',
      accentHover: '#651717',
      accentBright: '#B8322E',
      accentBrightHover: '#9E2824',
      accentBorder: '#DC4C46',
      accentSoft: '#F87171',
      accentSofter: '#FCA5A5',
      surfaceLight: '#FAF5F5',
      surfaceLightAlt: '#F9F0F0',
      surfaceDark: '#2A191B',
      bgLight: '#F4F3EF',
      bgDark: '#0F1115',
      glow: 'rgba(127, 29, 29, 0.10)',
    },
  },
  {
    id: 'forja',
    label: 'Forja Carmesim',
    desc: 'Bigorna, brasas & aço',
    group: 'Padrão',
    swatch: '#B8322E',
    swatchSecondary: '#F97316',
    pdfAccent: [138, 36, 32],
    pdfAccentSoft: [250, 235, 232],
    vars: {
      accent: '#7F1D1D',
      accentHover: '#651717',
      accentBright: '#B8322E',
      accentBrightHover: '#9E2824',
      accentBorder: '#DC4C46',
      accentSoft: '#F87171',
      accentSofter: '#FCA5A5',
      surfaceLight: '#FAF5F5',
      surfaceLightAlt: '#F9F0F0',
      surfaceDark: '#2A191B',
      bgLight: '#F4F2EE',
      bgDark: '#0F1014',
      glow: 'rgba(184, 50, 46, 0.18)',
    },
  },
  {
    id: 'pergaminho',
    label: 'Pergaminho Antigo',
    desc: 'Grimório, tinta & ouro',
    group: 'Padrão',
    swatch: '#B45309',
    swatchSecondary: '#D97706',
    pdfAccent: [133, 77, 14],
    pdfAccentSoft: [246, 236, 212],
    vars: {
      accent: '#854D0E',
      accentHover: '#713F12',
      accentBright: '#B45309',
      accentBrightHover: '#92400E',
      accentBorder: '#D97706',
      accentSoft: '#FBBF24',
      accentSofter: '#FCD34D',
      surfaceLight: '#FBF6EA',
      surfaceLightAlt: '#F6ECD4',
      surfaceDark: '#2A2112',
      bgLight: '#F7F1E3',
      bgDark: '#15120E',
      glow: 'rgba(180, 83, 9, 0.18)',
    },
  },

  // ── Elementais ────────────────────────────────────────────────────────────
  {
    id: 'fogo',
    label: 'Chama Elemental',
    desc: 'Labaredas & cinzas vivas',
    group: 'Elementais',
    swatch: '#EA580C',
    swatchSecondary: '#FACC15',
    pdfAccent: [194, 65, 12],
    pdfAccentSoft: [255, 237, 213],
    vars: {
      accent: '#C2410C',
      accentHover: '#9A3412',
      accentBright: '#EA580C',
      accentBrightHover: '#C2410C',
      accentBorder: '#FB923C',
      accentSoft: '#FB923C',
      accentSofter: '#FDBA74',
      surfaceLight: '#FFF7ED',
      surfaceLightAlt: '#FFEDD5',
      surfaceDark: '#2D180B',
      bgLight: '#FBF4EE',
      bgDark: '#150D09',
      glow: 'rgba(234, 88, 12, 0.22)',
    },
  },
  {
    id: 'gelo',
    label: 'Geada Elemental',
    desc: 'Cristais, neve & inverno',
    group: 'Elementais',
    swatch: '#0284C7',
    swatchSecondary: '#67E8F9',
    pdfAccent: [3, 105, 161],
    pdfAccentSoft: [224, 242, 254],
    vars: {
      accent: '#0369A1',
      accentHover: '#075985',
      accentBright: '#0284C7',
      accentBrightHover: '#0369A1',
      accentBorder: '#38BDF8',
      accentSoft: '#38BDF8',
      accentSofter: '#7DD3FC',
      surfaceLight: '#F0F9FF',
      surfaceLightAlt: '#E0F2FE',
      surfaceDark: '#0C2233',
      bgLight: '#EEF6FB',
      bgDark: '#09131B',
      glow: 'rgba(14, 165, 233, 0.20)',
    },
  },

  // ── Natureza & Feérico ────────────────────────────────────────────────────
  {
    id: 'elfico',
    label: 'Floresta Élfica',
    desc: 'Galhos, folhas & musgo',
    group: 'Natureza & Feérico',
    swatch: '#16A34A',
    swatchSecondary: '#84CC16',
    pdfAccent: [20, 83, 45],
    pdfAccentSoft: [229, 243, 234],
    vars: {
      accent: '#14532D',
      accentHover: '#104224',
      accentBright: '#15803D',
      accentBrightHover: '#166534',
      accentBorder: '#4ADE80',
      accentSoft: '#4ADE80',
      accentSofter: '#86EFAC',
      surfaceLight: '#F1F8F3',
      surfaceLightAlt: '#E5F3EA',
      surfaceDark: '#12261B',
      bgLight: '#F0F5F1',
      bgDark: '#0C1410',
      glow: 'rgba(22, 163, 74, 0.20)',
    },
  },
  {
    id: 'fadas',
    label: 'Reino Feérico',
    desc: 'Pétalas, borboletas & brilhos',
    group: 'Natureza & Feérico',
    swatch: '#DB2777',
    swatchSecondary: '#F9A8D4',
    pdfAccent: [157, 23, 77],
    pdfAccentSoft: [252, 231, 243],
    vars: {
      accent: '#9D174D',
      accentHover: '#831843',
      accentBright: '#DB2777',
      accentBrightHover: '#BE185D',
      accentBorder: '#F472B6',
      accentSoft: '#F472B6',
      accentSofter: '#FBCFE8',
      surfaceLight: '#FDF2F8',
      surfaceLightAlt: '#FCE7F3',
      surfaceDark: '#2E1122',
      bgLight: '#FAF1F6',
      bgDark: '#160B13',
      glow: 'rgba(219, 39, 119, 0.20)',
    },
  },

  // ── Classes & Poder ───────────────────────────────────────────────────────
  {
    id: 'arcano',
    label: 'Grimório Arcano',
    desc: 'Runas, círculos & estrelas',
    group: 'Classes & Poder',
    swatch: '#6366F1',
    swatchSecondary: '#38BDF8',
    pdfAccent: [55, 48, 163],
    pdfAccentSoft: [233, 236, 250],
    vars: {
      accent: '#3730A3',
      accentHover: '#312E81',
      accentBright: '#4F46E5',
      accentBrightHover: '#4338CA',
      accentBorder: '#818CF8',
      accentSoft: '#818CF8',
      accentSofter: '#A5B4FC',
      surfaceLight: '#F3F4FC',
      surfaceLightAlt: '#E9ECFA',
      surfaceDark: '#1B1E36',
      bgLight: '#F1F2F8',
      bgDark: '#0D101B',
      glow: 'rgba(99, 102, 241, 0.20)',
    },
  },
  {
    id: 'dragao',
    label: 'Legado Dracônico',
    desc: 'Escamas, garras & brasão',
    group: 'Classes & Poder',
    swatch: '#B91C1C',
    swatchSecondary: '#EAB308',
    pdfAccent: [153, 27, 27],
    pdfAccentSoft: [254, 242, 226],
    vars: {
      accent: '#991B1B',
      accentHover: '#7F1D1D',
      accentBright: '#B45309',
      accentBrightHover: '#92400E',
      accentBorder: '#F59E0B',
      accentSoft: '#FBBF24',
      accentSofter: '#FDE68A',
      surfaceLight: '#FEF7EE',
      surfaceLightAlt: '#FCEBD8',
      surfaceDark: '#2B1510',
      bgLight: '#F8F2EC',
      bgDark: '#140C0A',
      glow: 'rgba(185, 28, 28, 0.20)',
    },
  },
  {
    id: 'celestial',
    label: 'Luz Celestial',
    desc: 'Auréola, raios & asas',
    group: 'Classes & Poder',
    swatch: '#CA8A04',
    swatchSecondary: '#FEF08A',
    pdfAccent: [161, 98, 7],
    pdfAccentSoft: [254, 249, 195],
    vars: {
      accent: '#A16207',
      accentHover: '#854D0E',
      accentBright: '#CA8A04',
      accentBrightHover: '#A16207',
      accentBorder: '#FACC15',
      accentSoft: '#FACC15',
      accentSofter: '#FEF08A',
      surfaceLight: '#FEFCE8',
      surfaceLightAlt: '#FEF9C3',
      surfaceDark: '#2A230E',
      bgLight: '#FAF7EC',
      bgDark: '#141109',
      glow: 'rgba(202, 138, 4, 0.20)',
    },
  },

  // ── Sombrio & Cósmico ─────────────────────────────────────────────────────
  {
    id: 'sombra',
    label: 'Umbral & Sombra',
    desc: 'Bruma, eclipse & corvos',
    group: 'Sombrio & Cósmico',
    swatch: '#475569',
    swatchSecondary: '#94A3B8',
    pdfAccent: [51, 65, 85],
    pdfAccentSoft: [226, 232, 240],
    vars: {
      accent: '#334155',
      accentHover: '#1E293B',
      accentBright: '#64748B',
      accentBrightHover: '#475569',
      accentBorder: '#94A3B8',
      accentSoft: '#CBD5E1',
      accentSofter: '#E2E8F0',
      surfaceLight: '#F1F5F9',
      surfaceLightAlt: '#E2E8F0',
      surfaceDark: '#1E242E',
      bgLight: '#ECEFF3',
      bgDark: '#0A0C10',
      glow: 'rgba(71, 85, 105, 0.24)',
    },
  },
  {
    id: 'aberracao',
    label: 'Abismo Aberrante',
    desc: 'Tentáculos, olhos & fendas',
    group: 'Sombrio & Cósmico',
    swatch: '#0D9488',
    swatchSecondary: '#A855F7',
    pdfAccent: [15, 118, 110],
    pdfAccentSoft: [204, 251, 241],
    vars: {
      accent: '#0F766E',
      accentHover: '#115E59',
      accentBright: '#14B8A6',
      accentBrightHover: '#0D9488',
      accentBorder: '#2DD4BF',
      accentSoft: '#5EEAD4',
      accentSofter: '#99F6E4',
      surfaceLight: '#F0FDFA',
      surfaceLightAlt: '#CCFBF1',
      surfaceDark: '#0E2428',
      bgLight: '#ECF5F4',
      bgDark: '#091215',
      glow: 'rgba(13, 148, 136, 0.22)',
    },
  },
  {
    id: 'multidimensional',
    label: 'Plano Astral',
    desc: 'Portais, órbitas & cosmos',
    group: 'Sombrio & Cósmico',
    swatch: '#7C3AED',
    swatchSecondary: '#22D3EE',
    pdfAccent: [109, 40, 217],
    pdfAccentSoft: [237, 233, 254],
    vars: {
      accent: '#6D28D9',
      accentHover: '#5B21B6',
      accentBright: '#7C3AED',
      accentBrightHover: '#6D28D9',
      accentBorder: '#A78BFA',
      accentSoft: '#A78BFA',
      accentSofter: '#DDD6FE',
      surfaceLight: '#F5F3FF',
      surfaceLightAlt: '#EDE9FE',
      surfaceDark: '#1F1538',
      bgLight: '#F2EFFB',
      bgDark: '#0D091A',
      glow: 'rgba(124, 58, 237, 0.24)',
    },
  },
  {
    id: 'horror',
    label: 'Horror Gótico',
    desc: 'Arcos, névoa & morcegos',
    group: 'Sombrio & Cósmico',
    swatch: '#881337',
    swatchSecondary: '#64748B',
    pdfAccent: [136, 19, 55],
    pdfAccentSoft: [255, 228, 230],
    vars: {
      accent: '#881337',
      accentHover: '#4C0519',
      accentBright: '#BE123C',
      accentBrightHover: '#9F1239',
      accentBorder: '#FB7185',
      accentSoft: '#FB7185',
      accentSofter: '#FECDD3',
      surfaceLight: '#FFF1F2',
      surfaceLightAlt: '#FFE4E6',
      surfaceDark: '#2A1019',
      bgLight: '#F3ECEE',
      bgDark: '#0C080A',
      glow: 'rgba(136, 19, 55, 0.24)',
    },
  },
];

export const THEME_PALETTE_MAP: Record<ThemePalette, ThemePaletteMeta> = Object.fromEntries(
  THEME_PALETTES.map((p) => [p.id, p])
) as Record<ThemePalette, ThemePaletteMeta>;

export const THEME_PALETTE_IDS = new Set<ThemePalette>(THEME_PALETTES.map((p) => p.id));

export function isValidThemePalette(value: unknown): value is ThemePalette {
  return typeof value === 'string' && THEME_PALETTE_IDS.has(value as ThemePalette);
}

/**
 * Aplica as variáveis CSS da paleta selecionada diretamente em document.documentElement.
 */
export function applyThemePaletteVars(palette: ThemePalette): void {
  const meta = THEME_PALETTE_MAP[palette] ?? THEME_PALETTE_MAP.limpo;
  const root = document.documentElement;
  root.setAttribute('data-palette', meta.id);
  root.style.setProperty('--forja-accent', meta.vars.accent);
  root.style.setProperty('--forja-accent-hover', meta.vars.accentHover);
  root.style.setProperty('--forja-accent-bright', meta.vars.accentBright);
  root.style.setProperty('--forja-accent-bright-hover', meta.vars.accentBrightHover);
  root.style.setProperty('--forja-accent-border', meta.vars.accentBorder);
  root.style.setProperty('--forja-accent-soft', meta.vars.accentSoft);
  root.style.setProperty('--forja-accent-softer', meta.vars.accentSofter);
  root.style.setProperty('--forja-surface-light', meta.vars.surfaceLight);
  root.style.setProperty('--forja-surface-light-alt', meta.vars.surfaceLightAlt);
  root.style.setProperty('--forja-surface-dark', meta.vars.surfaceDark);
  root.style.setProperty('--forja-bg-light', meta.vars.bgLight);
  root.style.setProperty('--forja-bg-dark', meta.vars.bgDark);
  root.style.setProperty('--forja-glow', meta.vars.glow);
}
