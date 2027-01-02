import { ReactNode, useState } from 'react';
import { BookMarked, ChevronDown, ChevronUp } from 'lucide-react';
import { SOURCE_BOOK_LIST, SourceBookId } from '../data/sources';
import { WizardSourceSelector } from './wizard/WizardSourceSelector';

interface CompendiumSectionHeaderProps {
  title: string;
  subtitle: ReactNode;
  enabledSources?: SourceBookId[];
  onChangeSources?: (next: SourceBookId[]) => void;
  defaultSources?: SourceBookId[];
  /** Conteúdo extra opcional no lado direito ou abaixo do subtítulo (ex.: resumo de truques/preparadas). */
  meta?: ReactNode;
}

/**
 * Cabeçalho unificado para as abas de consulta (Classes, Espécies, Antecedentes, Criaturas, Magias, Talentos).
 * Junta título, subtítulo, filtro de livros ativos e legenda das siglas em um único bloco compacto e legível.
 */
export function CompendiumSectionHeader({
  title,
  subtitle,
  enabledSources,
  onChangeSources,
  defaultSources,
  meta,
}: CompendiumSectionHeaderProps) {
  const [sourcesOpen, setSourcesOpen] = useState(false);

  const showSourceControl = Boolean(enabledSources && onChangeSources);
  const currentEnabledCount = enabledSources
    ? SOURCE_BOOK_LIST.filter(
        (b) =>
          (b.category === 'core' || b.category === 'official-supplement') &&
          enabledSources.includes(b.id)
      ).length
    : 0;
  const legacyEnabledCount = enabledSources
    ? SOURCE_BOOK_LIST.filter(
        (b) =>
          (b.category === 'legacy' || b.category === 'homebrew') &&
          enabledSources.includes(b.id)
      ).length
    : 0;

  return (
    <header className="rounded-2xl border border-[#E2DED5] dark:border-[#262D3B] bg-white/85 dark:bg-[#161A22]/85 backdrop-blur-[2px] px-4 py-3.5 sm:px-5 sm:py-4 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
        <div className="min-w-0">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1917] dark:text-[#F8FAFC] leading-tight">
            {title}
          </h1>
          <div className="text-xs sm:text-sm text-[#57534E] dark:text-[#94A3B8] mt-0.5 leading-snug">
            {subtitle}
          </div>
        </div>

        {(showSourceControl || meta) && (
          <div className="flex flex-wrap items-center gap-2 shrink-0 sm:justify-end">
            {meta}
            {showSourceControl && (
              <button
                type="button"
                onClick={() => setSourcesOpen((v) => !v)}
                aria-expanded={sourcesOpen}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer whitespace-nowrap transition-colors ${
                  sourcesOpen
                    ? 'border-[#7F1D1D]/50 dark:border-[#DC4C46]/60 bg-[#FAF1F1] dark:bg-[#2A191B] text-[#7F1D1D] dark:text-[#FCA5A5]'
                    : 'border-[#E2DED5] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-[#44403C] dark:text-[#CBD5E1] hover:border-[#B9B2A4] dark:hover:border-[#3B4559] hover:text-[#1C1917] dark:hover:text-white'
                }`}
              >
                <BookMarked className="w-3.5 h-3.5 text-[#7F1D1D] dark:text-[#FCA5A5] shrink-0" />
                <span>
                  Fontes:{' '}
                  <strong className="text-[#1C1917] dark:text-white">
                    {currentEnabledCount}
                    {legacyEnabledCount > 0 ? ` + ${legacyEnabledCount}` : ''}
                  </strong>
                  <span className="hidden xs:inline text-[#78716C] dark:text-[#94A3B8]">
                    {' '}
                    · Legenda
                  </span>
                </span>
                {sourcesOpen ? (
                  <ChevronUp className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5 shrink-0" />
                )}
              </button>
            )}
          </div>
        )}
      </div>

      {showSourceControl && enabledSources && onChangeSources && (
        <WizardSourceSelector
          enabledSources={enabledSources}
          onChange={onChangeSources}
          defaultSources={defaultSources}
          resetLabel="Mostrar todos os livros"
          open={sourcesOpen}
          onOpenChange={setSourcesOpen}
          panelOnly
          showLegend
          className="mt-3 pt-3 border-t border-[#E5E2DA] dark:border-[#262D3B]"
        />
      )}
    </header>
  );
}
