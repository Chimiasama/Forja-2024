import { useEffect, useMemo, useRef, useState } from 'react';
import { RefreshCw, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import {
  NAME_GENDER_OPTIONS,
  NAME_SPECIES_OPTIONS,
  NAME_THEME_OPTIONS,
  NAME_TITLE_OPTIONS,
  NameGender,
  NameSpeciesFilter,
  NameTheme,
  NameTitleMode,
  SPECIES_NAME_POOLS,
  countNameDatabaseStats,
  generateCharacterName,
  generateCharacterNameBatch,
} from '../data/names';

interface NameGeneratorButtonProps {
  defaultSpeciesId?: string;
  onSelectName: (name: string) => void;
  compact?: boolean;
}

function toSpeciesFilter(id?: string): NameSpeciesFilter {
  if (id && id in SPECIES_NAME_POOLS) return id as NameSpeciesFilter;
  return 'todas';
}

export function NameGeneratorButton({
  defaultSpeciesId,
  onSelectName,
  compact = false,
}: NameGeneratorButtonProps) {
  const [open, setOpen] = useState(false);
  const [gender, setGender] = useState<NameGender>('qualquer');
  const [species, setSpecies] = useState<NameSpeciesFilter>(() =>
    toSpeciesFilter(defaultSpeciesId)
  );
  const [theme, setTheme] = useState<NameTheme>('qualquer');
  const [titleMode, setTitleMode] = useState<NameTitleMode>('as_vezes');
  const [includeSurname, setIncludeSurname] = useState(true);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  const stats = useMemo(() => countNameDatabaseStats(), []);

  const options = useMemo(
    () => ({ gender, species, theme, titleMode, includeSurname }),
    [gender, species, theme, titleMode, includeSurname]
  );

  // Atualiza a espécie padrão automaticamente quando ainda não foi aberto pelo usuário
  useEffect(() => {
    if (!open && defaultSpeciesId) {
      setSpecies(toSpeciesFilter(defaultSpeciesId));
    }
  }, [defaultSpeciesId, open]);

  // Gera um lote inicial sempre que abre ou muda um filtro
  useEffect(() => {
    if (!open) return;
    setSuggestions(generateCharacterNameBatch(options, 6));
  }, [open, options]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const handleQuickRoll = () => {
    onSelectName(generateCharacterName(options));
  };

  const handleRefresh = () => {
    setSuggestions(generateCharacterNameBatch(options, 6));
  };

  return (
    <div ref={containerRef} className="relative inline-flex items-center shrink-0">
      <div className="inline-flex items-center rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] overflow-hidden">
        <button
          type="button"
          onClick={handleQuickRoll}
          title="Sortear nome aleatório"
          aria-label="Sortear nome aleatório"
          className={`inline-flex items-center gap-1 text-[#7F1D1D] dark:text-[#FCA5A5] hover:bg-[#EFEDE7] dark:hover:bg-[#232A37] transition-colors cursor-pointer ${
            compact ? 'px-1.5 py-1 text-[11px]' : 'px-2 py-2 text-xs font-medium'
          }`}
        >
          <Sparkles className={compact ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
          {!compact && <span className="hidden sm:inline">Sortear</span>}
        </button>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          title="Opções do gerador de nomes (gênero, raça, título, tema)"
          aria-label="Abrir opções do gerador de nomes"
          aria-expanded={open}
          className={`border-l border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#94A3B8] hover:text-[#1C1917] dark:hover:text-white hover:bg-[#EFEDE7] dark:hover:bg-[#232A37] transition-colors cursor-pointer ${
            compact ? 'px-1.5 py-1' : 'px-2 py-2'
          } ${open ? 'bg-[#EFEDE7] dark:bg-[#232A37] text-[#7F1D1D] dark:text-[#FCA5A5]' : ''}`}
        >
          <SlidersHorizontal className={compact ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
        </button>
      </div>

      {open && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setOpen(false)}
            className="sm:hidden fixed inset-0 z-40 bg-black/45 backdrop-blur-[1px]"
          />
          <div
            role="dialog"
            aria-label="Gerador de nomes"
            className="fixed sm:absolute left-1/2 -translate-x-1/2 bottom-4 sm:bottom-auto sm:left-auto sm:translate-x-0 sm:right-0 sm:top-full sm:mt-2 z-50 w-[min(340px,calc(100vw-1.5rem))] bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#2B3342] rounded-xl shadow-2xl overflow-hidden"
          >
            {/* Cabeçalho */}
            <div className="px-4 py-3 border-b border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] flex items-center justify-between gap-2">
              <div>
                <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#7F1D1D] dark:text-[#FCA5A5]" />
                  Gerador de Nomes
                </h3>
                <p className="text-[10px] text-[#57534E] dark:text-[#94A3B8]">
                  {stats.firstNames} nomes · {stats.surnames} sobrenomes · {stats.titles} títulos
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fechar gerador de nomes"
                className="p-1 rounded-md text-[#57534E] dark:text-[#94A3B8] hover:text-[#1C1917] dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Filtros */}
            <div className="p-3.5 space-y-2.5 border-b border-[#EFEDE7] dark:border-[#232A37]">
              <div className="grid grid-cols-2 gap-2">
                <label className="space-y-1">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
                    Espécie / Origem
                  </span>
                  <select
                    value={species}
                    onChange={(e) => setSpecies(e.target.value as NameSpeciesFilter)}
                    className="w-full px-2 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] text-xs"
                  >
                    {NAME_SPECIES_OPTIONS.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="space-y-1">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
                    Tema / Tom
                  </span>
                  <select
                    value={theme}
                    onChange={(e) => setTheme(e.target.value as NameTheme)}
                    className="w-full px-2 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] text-xs"
                  >
                    {NAME_THEME_OPTIONS.map((o) => (
                      <option key={o.id} value={o.id}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
                  Gênero
                </span>
                <div className="grid grid-cols-4 gap-1 p-0.5 rounded-lg bg-[#EFEDE7] dark:bg-[#11151C]">
                  {NAME_GENDER_OPTIONS.map((o) => (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => setGender(o.id)}
                      className={`py-1 rounded-md text-[11px] font-medium cursor-pointer transition-colors ${
                        gender === o.id
                          ? 'bg-white dark:bg-[#232A37] text-[#1C1917] dark:text-white shadow-sm'
                          : 'text-[#57534E] dark:text-[#94A3B8]'
                      }`}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1 p-0.5 rounded-lg bg-[#EFEDE7] dark:bg-[#11151C]">
                  {NAME_TITLE_OPTIONS.map((o) => (
                    <button
                      key={o.id}
                      type="button"
                      onClick={() => setTitleMode(o.id)}
                      className={`px-2 py-1 rounded-md text-[10px] font-medium cursor-pointer transition-colors whitespace-nowrap ${
                        titleMode === o.id
                          ? 'bg-white dark:bg-[#232A37] text-[#1C1917] dark:text-white shadow-sm'
                          : 'text-[#57534E] dark:text-[#94A3B8]'
                      }`}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
                <label className="inline-flex items-center gap-1.5 text-[11px] text-[#57534E] dark:text-[#CBD5E1] cursor-pointer whitespace-nowrap">
                  <input
                    type="checkbox"
                    checked={includeSurname}
                    onChange={(e) => setIncludeSurname(e.target.checked)}
                    className="w-3.5 h-3.5 accent-[#7F1D1D]"
                  />
                  Sobrenome
                </label>
              </div>
            </div>

            {/* Sugestões */}
            <div className="p-2.5 space-y-1 max-h-60 overflow-y-auto slim-scroll">
              {suggestions.map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => {
                    onSelectName(name);
                    setOpen(false);
                  }}
                  className="w-full px-3 py-2 rounded-lg text-left text-xs font-medium text-[#1C1917] dark:text-[#F1F5F9] hover:bg-[#FAF5F5] dark:hover:bg-[#2A191B] hover:text-[#7F1D1D] dark:hover:text-[#FCA5A5] transition-colors cursor-pointer"
                >
                  {name}
                </button>
              ))}
            </div>

            {/* Rodapé */}
            <div className="px-3.5 py-2.5 border-t border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] flex items-center justify-between gap-2">
              <span className="text-[10px] text-[#78716C] dark:text-[#64748B]">
                Toque em um nome para usar
              </span>
              <button
                type="button"
                onClick={handleRefresh}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-[11px] font-semibold hover:bg-[#651717] dark:hover:bg-[#9E2824] cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                Gerar mais
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
