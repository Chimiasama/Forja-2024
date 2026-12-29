export type SourceBookId =
  | 'phb-2024'
  | 'au-2026'
  | 'eb-forge'
  | 'fr-2025'
  | 'xge'
  | 'tce'
  | 'scag'
  | 'mtof'
  | 'vgtm'
  | 'wgte'
  | 'dndu-eab';

export interface SourceBookMeta {
  id: SourceBookId;
  shortLabel: string;
  fullName: string;
  category: 'core' | 'official-supplement' | 'legacy' | 'homebrew';
}

/**
 * Registro central de origem do material exibido no Forja 2024.
 * Itens sem `source` explícito são tratados como Livro do Jogador 2024 (`phb-2024`).
 */
export const SOURCE_BOOKS: Record<SourceBookId, SourceBookMeta> = {
  'phb-2024': {
    id: 'phb-2024',
    shortLabel: 'LJ 24',
    fullName: 'Livro do Jogador (2024)',
    category: 'core',
  },
  'au-2026': {
    id: 'au-2026',
    shortLabel: 'AU 26',
    fullName: 'Arcana Unleashed (2026)',
    category: 'official-supplement',
  },
  'eb-forge': {
    id: 'eb-forge',
    shortLabel: 'EFA',
    fullName: 'Eberron: Forja do Artífice',
    category: 'official-supplement',
  },
  'fr-2025': {
    id: 'fr-2025',
    shortLabel: 'FR 25',
    fullName: 'Forgotten Realms: Aventuras em Faerûn (2025)',
    category: 'official-supplement',
  },
  xge: {
    id: 'xge',
    shortLabel: 'XGE',
    fullName: 'Guia de Xanathar para Todas as Coisas',
    category: 'legacy',
  },
  tce: {
    id: 'tce',
    shortLabel: 'TCE',
    fullName: 'Caldeirão de Tasha para Todas as Coisas',
    category: 'legacy',
  },
  scag: {
    id: 'scag',
    shortLabel: 'SCAG',
    fullName: 'Guia de Aventureiros da Costa da Espada',
    category: 'legacy',
  },
  mtof: {
    id: 'mtof',
    shortLabel: 'MToF',
    fullName: 'Tomo dos Inimigos de Mordenkainen',
    category: 'legacy',
  },
  vgtm: {
    id: 'vgtm',
    shortLabel: 'VGtM',
    fullName: 'Guia de Volo para Monstros',
    category: 'legacy',
  },
  wgte: {
    id: 'wgte',
    shortLabel: 'WGtE',
    fullName: 'Guia do Viajante para Eberron',
    category: 'legacy',
  },
  'dndu-eab': {
    id: 'dndu-eab',
    shortLabel: 'D&DU',
    fullName: 'D&D Unleashed: Elementos e Além',
    category: 'homebrew',
  },
};

export const SOURCE_BOOK_LIST: SourceBookMeta[] = Object.values(SOURCE_BOOKS);

export function resolveSourceBookId(source?: string): SourceBookId {
  if (!source) return 'phb-2024';
  if (source in SOURCE_BOOKS) return source as SourceBookId;
  const s = source.toLowerCase();
  if (s.includes('arcana unleashed') || s === 'au-2026' || s === 'au 26') return 'au-2026';
  if (s.includes('elements and beyond') || s.includes('elementos e além') || s.includes('unleashed')) return 'dndu-eab';
  if (s.includes('forja do artífice') || s.includes('forge of the artificer')) return 'eb-forge';
  if (s.includes('forgotten realms') || s.includes('adventures in faer') || s.includes('aventuras em faer')) return 'fr-2025';
  if (s.includes('xanathar')) return 'xge';
  if (s.includes('tasha')) return 'tce';
  if (s.includes('costa da espada') || s.includes('sword coast')) return 'scag';
  if (s.includes('mordenkainen')) return 'mtof';
  if (s.includes('volo')) return 'vgtm';
  if (s.includes('wayfinder') || s.includes('viajante')) return 'wgte';
  return 'phb-2024';
}

export function resolveSourceBook(source?: string): SourceBookMeta {
  return SOURCE_BOOKS[resolveSourceBookId(source)];
}

/**
 * Fontes ativas por padrão na criação de personagem: apenas material D&D 2024 atual
 * (Livro Básico + suplementos oficiais 2024). Materiais legado e homebrew são opt-in.
 */
export const DEFAULT_ENABLED_SOURCE_IDS: SourceBookId[] = SOURCE_BOOK_LIST.filter(
  (b) => b.category === 'core' || b.category === 'official-supplement'
).map((b) => b.id);

export function isSourceEnabled(
  source: string | undefined,
  enabledSources?: readonly SourceBookId[]
): boolean {
  const id = resolveSourceBookId(source);
  if (id === 'phb-2024') return true;
  if (!Array.isArray(enabledSources)) return false;
  return enabledSources.includes(id);
}

