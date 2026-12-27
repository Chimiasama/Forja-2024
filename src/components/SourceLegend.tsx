import { useState } from 'react';
import { BookMarked, ChevronDown, ChevronUp } from 'lucide-react';
import { SOURCE_BOOK_LIST } from '../data/sources';

const CATEGORY_LABEL: Record<string, string> = {
  core: 'Básico',
  'official-supplement': 'Suplemento oficial',
  legacy: 'Material legado',
  homebrew: 'Homebrew (fã)',
};

const STYLE_BY_CATEGORY: Record<string, string> = {
  core: 'bg-[#EFEDE7]/80 text-[#78716C] border-[#DCD7CD]/80 dark:bg-[#1E2430]/80 dark:text-[#94A3B8] dark:border-[#2B3342]/80',
  'official-supplement':
    'bg-indigo-500/10 text-indigo-700 border-indigo-500/25 dark:bg-indigo-400/15 dark:text-indigo-300 dark:border-indigo-400/30',
  legacy:
    'bg-amber-500/10 text-amber-800 border-amber-500/25 dark:bg-amber-400/15 dark:text-amber-300 dark:border-amber-400/30',
  homebrew:
    'bg-emerald-500/10 text-emerald-800 border-emerald-500/25 dark:bg-emerald-400/15 dark:text-emerald-300 dark:border-emerald-400/30',
};

interface SourceLegendProps {
  className?: string;
}

/**
 * Legenda discreta e recolhível explicando o significado de cada sigla de origem (LJ 24, AU 26, EFA, etc.).
 * Útil especialmente em dispositivos móveis, onde tooltips de mouse não aparecem.
 */
export function SourceLegend({ className = '' }: SourceLegendProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`text-xs ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[#E2DED5] dark:border-[#262D3B] bg-white/80 dark:bg-[#161A22] text-[#57534E] dark:text-[#94A3B8] hover:text-[#1C1917] dark:hover:text-[#F1F5F9] cursor-pointer transition-colors"
      >
        <BookMarked className="w-3.5 h-3.5 text-[#7F1D1D] dark:text-[#FCA5A5]" />
        <span className="font-medium">Legenda das siglas de origem</span>
        {open ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
      </button>

      {open && (
        <div className="mt-2 p-3 rounded-xl border border-[#E2DED5] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-2">
            {SOURCE_BOOK_LIST.map((book) => {
              const colorCls = STYLE_BY_CATEGORY[book.category] ?? STYLE_BY_CATEGORY.core;
              return (
                <div key={book.id} className="flex items-start gap-2 min-w-0">
                  <span
                    className={`inline-flex items-center justify-center min-w-[2.9rem] px-1.5 py-[1px] rounded border text-[9px] font-mono font-semibold uppercase tracking-wide shrink-0 mt-0.5 ${colorCls}`}
                  >
                    {book.shortLabel}
                  </span>
                  <div className="min-w-0 leading-snug">
                    <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9] block">
                      {book.fullName}
                    </span>
                    <span className="text-[10px] text-[#78716C] dark:text-[#64748B]">
                      {CATEGORY_LABEL[book.category] ?? book.category}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-2.5 border-t border-[#E5E2DA] dark:border-[#262D3B] text-[11px] text-[#57534E] dark:text-[#94A3B8] leading-relaxed">
            <strong className="text-[#1C1917] dark:text-[#F1F5F9]">Guia rápido de compatibilidade 5.5e:</strong>{' '}
            use sempre a classe base e a espécie de D&amp;D 2024; subclasses legadas (<strong>XGE</strong>, <strong>TCE</strong>, <strong>SCAG</strong> etc.) entram no <strong className="text-[#1C1917] dark:text-[#F1F5F9]">nível 3</strong> (Clérigos usam <em>Golpes Abençoados</em> no nv. 7; Monges usam <em>Pontos de Foco</em> no lugar de <em>ki</em>). Materiais legados e homebrew ficam <strong>ocultos por padrão</strong> na criação e devem ser ativados apenas se o Mestre permitir.
          </div>
        </div>
      )}
    </div>
  );
}
