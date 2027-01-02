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
  /** Exibe o guia rápido de compatibilidade e cores das siglas dentro do painel aberto. */
  showLegend?: boolean;
  /** Modo compacto com rótulo curto (ex.: em cabeçalhos de abas do compêndio). */
  compact?: boolean;
  /** Controle opcional externo do estado aberto/fechado. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Permite renderizar apenas o painel (quando o gatilho fica em outra linha do cabeçalho). */
  panelOnly?: boolean;
}

const GROUPS: {
  key: 'current' | 'legacy' | 'homebrew';
  title: string;
  hint: string;
  badgeCls: string;
  filter: (b: SourceBookMeta) => boolean;
}[] = [
  {
    key: 'current',
    title: 'D&D 2024 (ativos por padrão)',
    hint: 'Regras atuais da edição 5.5e. O Livro do Jogador é sempre obrigatório.',
    badgeCls:
      'bg-indigo-500/10 text-indigo-700 border-indigo-500/25 dark:bg-indigo-400/15 dark:text-indigo-300 dark:border-indigo-400/30',
    filter: (b) => b.category === 'core' || b.category === 'official-supplement',
  },
  {
    key: 'legacy',
    title: 'Material legado (opcional)',
    hint: 'Compatível com 5.5e seguindo o Guia de Edição — confirme com o Mestre antes de usar.',
    badgeCls:
      'bg-amber-500/10 text-amber-800 border-amber-500/25 dark:bg-amber-400/15 dark:text-amber-300 dark:border-amber-400/30',
    filter: (b) => b.category === 'legacy',
  },
  {
    key: 'homebrew',
    title: 'Homebrew (opcional)',
    hint: 'Conteúdo não oficial criado por fãs — desativado por padrão; ative apenas se o Mestre permitir.',
    badgeCls:
      'bg-emerald-500/10 text-emerald-800 border-emerald-500/25 dark:bg-emerald-400/15 dark:text-emerald-300 dark:border-emerald-400/30',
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
  showLegend = false,
  compact = false,
  open: controlledOpen,
  onOpenChange,
  panelOnly = false,
}: WizardSourceSelectorProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen ?? internalOpen;
  const setOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    const resolved = typeof next === 'function' ? next(open) : next;
    if (onOpenChange) onOpenChange(resolved);
    else setInternalOpen(resolved);
  };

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

  const countText = `${currentEnabledCount} de 2024${
    legacyEnabledCount > 0 ? ` + ${legacyEnabledCount} opciona${legacyEnabledCount > 1 ? 'is' : 'l'}` : ''
  }`;

  const panelContent = open && (
    <div className={panelOnly ? 'space-y-3 text-xs' : 'mt-3 space-y-3 text-xs'}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-medium text-[#57534E] dark:text-[#94A3B8]">
          Ative ou oculte livros e consulte o significado de cada sigla abaixo:
        </span>
        <button
          type="button"
          onClick={resetDefaults}
          className="text-[11px] font-medium text-[#7F1D1D] dark:text-[#FCA5A5] hover:underline cursor-pointer"
        >
          {resetLabel}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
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
                  const badgeStyle = isCore
                    ? 'bg-[#EFEDE7]/80 text-[#78716C] border-[#DCD7CD]/80 dark:bg-[#1E2430]/80 dark:text-[#94A3B8] dark:border-[#2B3342]/80'
                    : group.badgeCls;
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
                      <span
                        className={`inline-flex items-center justify-center min-w-[2.9rem] px-1 py-[1px] rounded border font-mono text-[9px] font-semibold uppercase tracking-wide shrink-0 ${badgeStyle}`}
                      >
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

      {showLegend && (
        <div className="pt-2.5 border-t border-[#E5E2DA] dark:border-[#262D3B] text-[11px] text-[#57534E] dark:text-[#94A3B8] leading-relaxed">
          <strong className="text-[#1C1917] dark:text-[#F1F5F9]">Guia rápido 5.5e:</strong> use sempre a classe base e a espécie de D&amp;D 2024; subclasses legadas (<strong>XGE</strong>, <strong>TCE</strong>, <strong>SCAG</strong> etc.) entram no <strong className="text-[#1C1917] dark:text-[#F1F5F9]">nível 3</strong> (Clérigos usam <em>Golpes Abençoados</em> no nv. 7; Monges usam <em>Pontos de Foco</em> no lugar de <em>ki</em>). Materiais legados e homebrew ficam <strong>ocultos por padrão</strong> na criação.
        </div>
      )}
    </div>
  );

  if (panelOnly) {
    return open ? <div className={className}>{panelContent}</div> : null;
  }

  return (
    <div className={className}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className={
            compact
              ? 'inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#E2DED5] dark:border-[#262D3B] bg-white/90 dark:bg-[#161A22] text-xs font-medium text-[#44403C] dark:text-[#CBD5E1] hover:text-[#1C1917] dark:hover:text-white cursor-pointer whitespace-nowrap transition-colors'
              : 'inline-flex items-center gap-2 text-xs font-medium text-[#44403C] dark:text-[#CBD5E1] hover:text-[#1C1917] dark:hover:text-white cursor-pointer'
          }
        >
          <BookMarked className="w-3.5 h-3.5 text-[#7F1D1D] dark:text-[#FCA5A5] shrink-0" />
          <span>
            {label}{' '}
            <strong className="text-[#1C1917] dark:text-white">{countText}</strong>
          </span>
          {!compact && legacyEnabledCount === 0 && (
            <span className="hidden sm:inline text-[10px] text-[#78716C] dark:text-[#94A3B8]">
              (Legados ocultos)
            </span>
          )}
          {open ? (
            <ChevronUp className="w-3.5 h-3.5 shrink-0" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 shrink-0" />
          )}
        </button>

        {open && !compact && (
          <button
            type="button"
            onClick={resetDefaults}
            className="text-[11px] font-medium text-[#7F1D1D] dark:text-[#FCA5A5] hover:underline cursor-pointer"
          >
            {resetLabel}
          </button>
        )}
      </div>

      {panelContent}
    </div>
  );
}
