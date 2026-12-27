import { resolveSourceBook } from '../data/sources';

interface SourceBadgeProps {
  source?: string;
  /** Quando true, oculta o selo discreto do Livro do Jogador 2024 (útil em listas muito densas). */
  hideCore?: boolean;
  className?: string;
}

const STYLE_BY_CATEGORY: Record<string, string> = {
  core: 'bg-[#EFEDE7]/80 text-[#78716C] border-[#DCD7CD]/80 dark:bg-[#1E2430]/80 dark:text-[#94A3B8] dark:border-[#2B3342]/80',
  'official-supplement':
    'bg-indigo-500/10 text-indigo-700 border-indigo-500/25 dark:bg-indigo-400/15 dark:text-indigo-300 dark:border-indigo-400/30',
  legacy:
    'bg-amber-500/10 text-amber-800 border-amber-500/25 dark:bg-amber-400/15 dark:text-amber-300 dark:border-amber-400/30',
  homebrew:
    'bg-emerald-500/10 text-emerald-800 border-emerald-500/25 dark:bg-emerald-400/15 dark:text-emerald-300 dark:border-emerald-400/30',
};

/**
 * Selo sutil e não invasivo indicando a origem de cada item (Livro do Jogador 2024 ou suplemento).
 */
export function SourceBadge({ source, hideCore = false, className = '' }: SourceBadgeProps) {
  const meta = resolveSourceBook(source);
  if (hideCore && meta.id === 'phb-2024') return null;
  const colorCls = STYLE_BY_CATEGORY[meta.category] ?? STYLE_BY_CATEGORY.core;

  return (
    <span
      title={`Origem: ${meta.fullName}`}
      className={`inline-flex items-center px-1.5 py-[1px] rounded border text-[9px] font-mono font-semibold uppercase tracking-wide leading-tight shrink-0 select-none ${colorCls} ${className}`}
    >
      {meta.shortLabel}
    </span>
  );
}
