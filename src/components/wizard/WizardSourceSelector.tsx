import { useState } from 'react';
import { BookMarked, Check, ChevronDown, ChevronUp, Lock } from 'lucide-react';
import {
  DEFAULT_ENABLED_SOURCE_IDS,
  SOURCE_BOOK_LIST,
  SourceBookId,
  SourceBookMeta,
} from '../../data/sources';

interface WizardSourceSelectorProps {
  enabledSources: SourceBookId[];
  onChange: (next: SourceBookId[]) => void;
  label?: string;
  resetLabel?: string;
  defaultSources?: SourceBookId[];
  className?: string;
}

const GROUPS: {
  key: 'current' | 'legacy' | 'homebrew';
  title: string;
  hint: string;
  filter: (b: SourceBookMeta) => boolean;
}[] = [
  {
    key: 'current',
    title: 'D&D 2024 (ativos por padrão)',
    hint: 'Regras atuais da edição 5.5e. O Livro do Jogador é sempre obrigatório.',
    filter: (b) => b.category === 'core' || b.category === 'official-supplement',
  },
  {
    key: 'legacy',
    title: 'Material legado (opcional)',
    hint: 'Compatível com 5.5e seguindo o Guia de Edição — confirme com o Mestre antes de usar.',
    filter: (b) => b.category === 'legacy',
  },
  {
    key: 'homebrew',
    title: 'Homebrew (opcional)',
    hint: 'Conteúdo não oficial criado por fãs — desativado por padrão; ative apenas se o Mestre permitir.',
    filter: (b) => b.category === 'homebrew',
  },
];

export function WizardSourceSelector({
  enabledSources,
  onChange,
  label = 'Livros ativos na criação:',
  resetLabel = 'Restaurar padrão (só 2024)',
  defaultSources = DEFAULT_ENABLED_SOURCE_IDS,
  className = 'border-t border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6]/70 dark:bg-[#12161D]/70 px-5 py-2.5',
}: WizardSourceSelectorProps) {
  const [open, setOpen] = useState(false);

  const toggleSource = (id: SourceBookId) => {
    if (id === 'phb-2024') return;
    if (enabledSources.includes(id)) {
      onChange(enabledSources.filter((s) => s !== id));
    } else {
      onChange([...enabledSources, id]);
    }
  };

  const legacyEnabledCount = SOURCE_BOOK_LIST.filter(
    (b) => (b.category === 'legacy' || b.category === 'homebrew') && enabledSources.includes(b.id)
  ).length;

  const currentEnabledCount = SOURCE_BOOK_LIST.filter(
    (b) => (b.category === 'core' || b.category === 'official-supplement') && enabledSources.includes(b.id)
  ).length;

  const resetDefaults = () => onChange([...defaultSources]);

  return (
    <div className={className}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="inline-flex items-center gap-2 text-xs font-medium text-[#44403C] dark:text-[#CBD5E1] hover:text-[#1C1917] dark:hover:text-white cursor-pointer"
        >
          <BookMarked className="w-3.5 h-3.5 text-[#7F1D1D] dark:text-[#FCA5A5]" />
          <span>
            {label}{' '}
            <strong className="text-[#1C1917] dark:text-white">
              {currentEnabledCount} de D&amp;D 2024
              {legacyEnabledCount > 0 ? ` + ${legacyEnabledCount} opcional${legacyEnabledCount > 1 ? 'is' : ''}` : ''}
            </strong>
          </span>
          {legacyEnabledCount === 0 && (
            <span className="hidden sm:inline text-[10px] text-[#78716C] dark:text-[#94A3B8]">
              (Legados ocultos)
            </span>
          )}
          {open ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        {open && (
          <button
            type="button"
            onClick={resetDefaults}
            className="text-[11px] font-medium text-[#7F1D1D] dark:text-[#FCA5A5] hover:underline cursor-pointer"
          >
            {resetLabel}
          </button>
        )}
      </div>

      {open && (
        <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          {GROUPS.map((group) => {
            const books = SOURCE_BOOK_LIST.filter(group.filter);
            if (books.length === 0) return null;
            return (
              <div
                key={group.key}
                className="rounded-xl border border-[#E2DED5] dark:border-[#262D3B] bg-white dark:bg-[#161A22] p-3 space-y-2"
              >
                <div>
                  <p className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">{group.title}</p>
                  <p className="text-[10px] text-[#78716C] dark:text-[#94A3B8] leading-snug">
                    {group.hint}
                  </p>
                </div>
                <div className="space-y-1.5">
                  {books.map((book) => {
                    const isCore = book.id === 'phb-2024';
                    const checked = isCore || enabledSources.includes(book.id);
                    return (
                      <button
                        key={book.id}
                        type="button"
                        disabled={isCore}
                        onClick={() => toggleSource(book.id)}
                        className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-lg border text-left transition-colors ${
                          isCore
                            ? 'border-[#DCD7CD] dark:border-[#2B3342] bg-[#F5F3EE] dark:bg-[#1B212C] cursor-default opacity-90'
                            : checked
                              ? 'border-[#7F1D1D]/50 dark:border-[#DC4C46]/60 bg-[#FAF1F1] dark:bg-[#2A191B] cursor-pointer'
                              : 'border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] hover:border-[#B9B2A4] dark:hover:border-[#3B4559] cursor-pointer'
                        }`}
                      >
                        <span
                          className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 ${
                            checked
                              ? 'bg-[#7F1D1D] border-[#7F1D1D] text-white dark:bg-[#DC4C46] dark:border-[#DC4C46]'
                              : 'border-[#CBD5E1] dark:border-[#475569] bg-white dark:bg-[#0F1218]'
                          }`}
                        >
                          {isCore ? (
                            <Lock className="w-2.5 h-2.5" />
                          ) : checked ? (
                            <Check className="w-3 h-3" />
                          ) : null}
                        </span>
                        <span className="font-mono text-[10px] font-semibold uppercase text-[#57534E] dark:text-[#94A3B8] min-w-[2.6rem]">
                          {book.shortLabel}
                        </span>
                        <span className="text-[11px] text-[#1C1917] dark:text-[#E2E8F0] leading-snug break-words">
                          {book.fullName}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
