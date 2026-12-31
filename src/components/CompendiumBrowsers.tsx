import { useEffect, useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Search, SlidersHorizontal, Star } from 'lucide-react';
import { Character, FeatCategory, Spell, SpellSchool } from '../types/dnd2024';
import { COMPENDIUM } from '../data';
import { loadSpells } from '../data/spellsLoader';
import { computeCharacter, isFeatEligible } from '../rules/calculator';
import { canCharacterLearnSpell } from '../rules/spellAccess';
import { matchesSearch } from '../utils/search';
import { getSchoolArt } from '../utils/schoolArt';
import { ImageLightbox } from './ImageLightbox';
import { SourceBadge } from './SourceBadge';
import { SourceLegend } from './SourceLegend';
import { WizardSourceSelector } from './wizard/WizardSourceSelector';
import { SOURCE_BOOK_LIST, SourceBookId, isSourceEnabled } from '../data/sources';

const ALL_SOURCE_IDS: SourceBookId[] = SOURCE_BOOK_LIST.map((b) => b.id);

interface SpellsBrowserProps {
  character: Character;
  onUpdateCharacter: (updater: (c: Character) => Character) => void;
  enabledSources?: SourceBookId[];
  onChangeSources?: (next: SourceBookId[]) => void;
}

const SCHOOLS: SpellSchool[] = [
  'Abjuração',
  'Adivinhação',
  'Encantamento',
  'Evocação',
  'Ilusão',
  'Invocação',
  'Necromancia',
  'Transmutação',
];

export function SpellsBrowser({
  character,
  onUpdateCharacter,
  enabledSources = ALL_SOURCE_IDS,
  onChangeSources,
}: SpellsBrowserProps) {
  const [spells, setSpells] = useState<Spell[] | null>(null);
  const [query, setQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<string>('all');
  const [schoolFilter, setSchoolFilter] = useState<string>('all');
  const [classFilter, setClassFilter] = useState<string>('all');
  const [onlyMyClass, setOnlyMyClass] = useState(false);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [onlyPrepared, setOnlyPrepared] = useState(false);
  const [onlyConc, setOnlyConc] = useState(false);
  const [onlyRitual, setOnlyRitual] = useState(false);
  const [castingTimeFilter, setCastingTimeFilter] = useState<string>('all');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showRules, setShowRules] = useState(false);
  const [lightboxSchool, setLightboxSchool] = useState<{
    src: string;
    title: string;
    subtitle: string;
  } | null>(null);

  useEffect(() => {
    let active = true;
    void loadSpells().then((loaded) => {
      if (active) setSpells(loaded);
    });
    return () => {
      active = false;
    };
  }, []);

  const computed = useMemo(() => computeCharacter(character), [character]);
  const activeClass = COMPENDIUM.classes.find((c) => c.id === character.classId);
  const favoriteIds = character.favoriteSpellIds ?? [];

  const activeExtraFilterCount = useMemo(() => {
    let count = 0;
    if (levelFilter !== 'all') count += 1;
    if (schoolFilter !== 'all') count += 1;
    if (classFilter !== 'all') count += 1;
    if (castingTimeFilter !== 'all') count += 1;
    if (onlyConc) count += 1;
    if (onlyRitual) count += 1;
    return count;
  }, [levelFilter, schoolFilter, classFilter, castingTimeFilter, onlyConc, onlyRitual]);

  const filtered = useMemo(() => {
    if (!spells) return [];
    return spells
      .filter((s) => {
        if (!isSourceEnabled(s.source, enabledSources)) return false;
        if (!matchesSearch(query, s.name, s.summary, s.description, s.components.m, s.aliases)) return false;
        if (onlyMyClass && !s.classIds.includes(character.classId)) return false;
        if (onlyFavorites && !favoriteIds.includes(s.id)) return false;
        if (onlyPrepared) {
          const isPrep =
            s.level === 0
              ? character.selectedCantripIds.includes(s.id)
              : character.preparedSpellIds.includes(s.id);
          if (!isPrep) return false;
        }
        if (levelFilter !== 'all' && s.level !== Number(levelFilter)) return false;
        if (schoolFilter !== 'all' && s.school !== schoolFilter) return false;
        if (classFilter !== 'all' && !s.classIds.includes(classFilter)) return false;
        if (castingTimeFilter !== 'all') {
          const ct = s.castingTime.toLowerCase();
          if (castingTimeFilter === 'bonus' && !ct.includes('bônus') && !ct.includes('bonus')) return false;
          if (castingTimeFilter === 'reacao' && !ct.includes('reação') && !ct.includes('reacao')) return false;
          if (
            castingTimeFilter === 'acao' &&
            (!ct.includes('ação') && !ct.includes('acao') || ct.includes('bônus') || ct.includes('bonus') || ct.includes('reação') || ct.includes('reacao'))
          ) {
            return false;
          }
          if (castingTimeFilter === 'longa' && !ct.includes('min') && !ct.includes('hora')) return false;
        }
        if (onlyConc && !s.concentration) return false;
        if (onlyRitual && !s.ritual) return false;
        return true;
      })
      .sort((a, b) => a.level - b.level || a.name.localeCompare(b.name, 'pt-BR'));
  }, [
    spells,
    query,
    onlyMyClass,
    onlyFavorites,
    onlyPrepared,
    favoriteIds,
    character.classId,
    character.selectedCantripIds,
    character.preparedSpellIds,
    levelFilter,
    schoolFilter,
    classFilter,
    castingTimeFilter,
    onlyConc,
    onlyRitual,
    enabledSources,
  ]);

  const toggleSpell = (spellId: string, level: number) => {
    onUpdateCharacter((prev) => {
      if (level === 0) {
        const exists = prev.selectedCantripIds.includes(spellId);
        return {
          ...prev,
          selectedCantripIds: exists
            ? prev.selectedCantripIds.filter((id) => id !== spellId)
            : [...prev.selectedCantripIds, spellId],
        };
      }
      const exists = prev.preparedSpellIds.includes(spellId);
      return {
        ...prev,
        preparedSpellIds: exists
          ? prev.preparedSpellIds.filter((id) => id !== spellId)
          : [...prev.preparedSpellIds, spellId],
      };
    });
  };

  const toggleFavorite = (spellId: string) => {
    onUpdateCharacter((prev) => {
      const current = prev.favoriteSpellIds ?? [];
      const exists = current.includes(spellId);
      return {
        ...prev,
        favoriteSpellIds: exists
          ? current.filter((id) => id !== spellId)
          : [...current, spellId],
      };
    });
  };

  return (
    <div className="space-y-4">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-[#E2DED5] dark:border-[#262D3B] pb-3.5">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1917] dark:text-[#F8FAFC]">
            Grimório de magias
          </h1>
          <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#94A3B8] mt-1">
            {spells
              ? `${filtered.length} de ${spells.length} magias · D&D 2024`
              : 'Carregando grimório...'}
            <button
              type="button"
              onClick={() => setShowRules((v) => !v)}
              className="ml-3 text-xs font-medium text-[#7F1D1D] dark:text-[#F87171] hover:underline cursor-pointer"
            >
              {showRules ? 'Ocultar regras' : 'Ver regras de conjuração'}
            </button>
          </p>
        </div>
        {computed.spellcasting.hasSpellcasting && (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#57534E] dark:text-[#94A3B8] tabular-nums">
            <span>
              Ativo:{' '}
              <strong className="text-[#1C1917] dark:text-white">
                {character.name || 'Sem nome'}
              </strong>{' '}
              ({activeClass?.name})
            </span>
            <span>
              Truques:{' '}
              <strong className="font-mono text-[#1C1917] dark:text-white">
                {character.selectedCantripIds.length}/{computed.spellcasting.maxCantrips}
              </strong>
            </span>
            <span>
              Preparadas:{' '}
              <strong className="font-mono text-[#1C1917] dark:text-white">
                {character.preparedSpellIds.length}/{computed.spellcasting.maxPreparedSpells}
              </strong>
            </span>
          </div>
        )}
      </header>

      <div className="space-y-2.5">
        {onChangeSources && (
          <WizardSourceSelector
            enabledSources={enabledSources}
            onChange={onChangeSources}
            label="Livros exibidos na consulta:"
            resetLabel="Mostrar todos os livros"
            defaultSources={ALL_SOURCE_IDS}
            className="rounded-xl border border-[#E2DED5] dark:border-[#262D3B] bg-white dark:bg-[#161A22] px-4 py-2.5"
          />
        )}
        <SourceLegend />
      </div>

      {showRules && (
        <section className="theme-card-framed-panel bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl p-4 grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
          <div className="space-y-2">
            <h2 className="font-bold uppercase tracking-wider text-[11px] text-[#1C1917] dark:text-[#F1F5F9]">
              Magias Preparadas por Classe
            </h2>
            <div className="divide-y divide-[#EFEDE7] dark:divide-[#232A37]">
              {COMPENDIUM.spellRules.preparedByClass.map((r) => (
                <div key={r.className} className="py-1 flex justify-between gap-2">
                  <span className="font-semibold">{r.className}</span>
                  <span className="text-[#57534E] dark:text-[#94A3B8] text-right">
                    {r.count} · {r.when}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <h2 className="font-bold uppercase tracking-wider text-[11px] text-[#1C1917] dark:text-[#F1F5F9]">
              Escolas de Magia
            </h2>
            <div className="space-y-1.5">
              {COMPENDIUM.spellRules.schools.map((sc) => {
                const art = getSchoolArt(sc.school);
                return (
                  <div key={sc.school} className="flex items-start gap-2">
                    {art && (
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxSchool({
                            src: art,
                            title: sc.school,
                            subtitle: sc.effects,
                          })
                        }
                        title={`Ampliar emblema de ${sc.school}`}
                        className="w-7 h-7 rounded-md overflow-hidden border border-[#DCD7CD] dark:border-[#2B3342] shrink-0 mt-0.5 cursor-zoom-in hover:scale-105 transition-transform"
                      >
                        <img
                          src={art}
                          alt={`Emblema de ${sc.school}`}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </button>
                    )}
                    <p className="text-[#57534E] dark:text-[#94A3B8]">
                      <strong className="text-[#1C1917] dark:text-[#E2E8F0]">{sc.school}:</strong>{' '}
                      {sc.effects}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="space-y-2">
            <h2 className="font-bold uppercase tracking-wider text-[11px] text-[#1C1917] dark:text-[#F1F5F9]">
              Regras Essenciais
            </h2>
            <div className="space-y-1.5">
              {COMPENDIUM.spellRules.rules.map((rule) => (
                <p key={rule.title} className="text-[#57534E] dark:text-[#94A3B8] whitespace-pre-line leading-relaxed">
                  <strong className="text-[#1C1917] dark:text-[#E2E8F0]">{rule.title}:</strong>{' '}
                  {rule.text}
                </p>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Busca + Filtros rápidos + Botão recolhível de filtros extras */}
      <div className="theme-card-framed-panel bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl p-3 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[180px]">
            <Search className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar magia..."
              className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] focus:border-[#9B2C2C] focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => setFiltersOpen((o) => !o)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
              filtersOpen || activeExtraFilterCount > 0
                ? 'border-[#7F1D1D] dark:border-[#DC4C46] text-[#7F1D1D] dark:text-[#FCA5A5] bg-[#FAF5F5] dark:bg-[#2A191B]'
                : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#1C1917] dark:text-[#E2E8F0]'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Filtros
            {activeExtraFilterCount > 0 ? ` (${activeExtraFilterCount})` : ''}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setOnlyMyClass((v) => !v)}
            className={`px-2.5 py-1.5 rounded-md text-xs font-medium border cursor-pointer transition-colors whitespace-nowrap ${
              onlyMyClass
                ? 'bg-[#7F1D1D] dark:bg-[#B8322E] text-white border-[#7F1D1D] dark:border-[#B8322E]'
                : 'border-[#E2DED5] dark:border-[#2B3342] text-[#57534E] dark:text-[#CBD5E1] hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632]'
            }`}
          >
            Só da minha classe{activeClass ? ` (${activeClass.name})` : ''}
          </button>
          <button
            type="button"
            onClick={() => setOnlyFavorites((v) => !v)}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium border cursor-pointer transition-colors whitespace-nowrap ${
              onlyFavorites
                ? 'bg-[#7F1D1D] dark:bg-[#B8322E] text-white border-[#7F1D1D] dark:border-[#B8322E]'
                : 'border-[#E2DED5] dark:border-[#2B3342] text-[#57534E] dark:text-[#CBD5E1] hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632]'
            }`}
          >
            <Star className="w-3 h-3" />
            Favoritas{favoriteIds.length > 0 ? ` (${favoriteIds.length})` : ''}
          </button>
          <button
            type="button"
            onClick={() => setOnlyPrepared((v) => !v)}
            className={`px-2.5 py-1.5 rounded-md text-xs font-medium border cursor-pointer transition-colors whitespace-nowrap ${
              onlyPrepared
                ? 'bg-[#7F1D1D] dark:bg-[#B8322E] text-white border-[#7F1D1D] dark:border-[#B8322E]'
                : 'border-[#E2DED5] dark:border-[#2B3342] text-[#57534E] dark:text-[#CBD5E1] hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632]'
            }`}
          >
            Preparadas / aprendidas
          </button>
        </div>

        {filtersOpen && (
          <div className="pt-2.5 border-t border-[#EFEDE7] dark:border-[#232A37] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5 items-center">
            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              className="px-3 py-1.5 text-sm rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D]"
            >
              <option value="all">Todos círculos</option>
              <option value="0">Truque (0)</option>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((lvl) => (
                <option key={lvl} value={String(lvl)}>
                  {lvl}º círculo
                </option>
              ))}
            </select>
            <select
              value={schoolFilter}
              onChange={(e) => setSchoolFilter(e.target.value)}
              className="px-3 py-1.5 text-sm rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D]"
            >
              <option value="all">Todas escolas</option>
              {SCHOOLS.map((sc) => (
                <option key={sc} value={sc}>
                  {sc}
                </option>
              ))}
            </select>
            <select
              value={classFilter}
              onChange={(e) => setClassFilter(e.target.value)}
              className="px-3 py-1.5 text-sm rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D]"
            >
              <option value="all">Todas classes</option>
              {Object.entries(COMPENDIUM.spellRules.classLabels).map(([id, label]) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
            <select
              value={castingTimeFilter}
              onChange={(e) => setCastingTimeFilter(e.target.value)}
              aria-label="Filtrar por tempo de conjuração"
              className="px-3 py-1.5 text-sm rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D]"
            >
              <option value="all">Qualquer tempo</option>
              <option value="acao">Ação</option>
              <option value="bonus">Ação Bônus</option>
              <option value="reacao">Reação</option>
              <option value="longa">1 min ou mais</option>
            </select>
            <div className="flex items-center justify-between gap-3 text-xs px-1 sm:col-span-2 md:col-span-4">
              <div className="flex items-center gap-3">
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={onlyConc}
                    onChange={(e) => setOnlyConc(e.target.checked)}
                    className="accent-[#9B2C2C]"
                  />
                  Conc.
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={onlyRitual}
                    onChange={(e) => setOnlyRitual(e.target.checked)}
                    className="accent-[#9B2C2C]"
                  />
                  Ritual
                </label>
              </div>
              {activeExtraFilterCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setLevelFilter('all');
                    setSchoolFilter('all');
                    setClassFilter('all');
                    setCastingTimeFilter('all');
                    setOnlyConc(false);
                    setOnlyRitual(false);
                  }}
                  className="text-[11px] text-[#7F1D1D] dark:text-[#F87171] hover:underline cursor-pointer"
                >
                  Limpar filtros
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="theme-card-framed-flush bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl overflow-hidden divide-y divide-[#E2DED5] dark:divide-[#232A37]">
        {!spells && (
          <div className="px-5 py-10 text-center text-sm text-[#57534E] dark:text-[#94A3B8]">
            Carregando catálogo de magias...
          </div>
        )}
        {spells && filtered.length === 0 && (
          <div className="px-5 py-10 text-center text-sm text-[#57534E] dark:text-[#94A3B8]">
            Nenhuma magia encontrada com esses filtros.
          </div>
        )}
        {filtered.map((spell) => {
          const isOpen = expandedId === spell.id;
          const isSelected =
            spell.level === 0
              ? character.selectedCantripIds.includes(spell.id)
              : character.preparedSpellIds.includes(spell.id);
          const isFav = favoriteIds.includes(spell.id);
          const access = canCharacterLearnSpell(character, spell, computed);
          const canToggle = isSelected || access.allowed;
          return (
            <div key={spell.id} className={isSelected ? 'bg-[#FAF5F5] dark:bg-[#231719]' : ''}>
              <div className="px-4 sm:px-5 py-3 flex items-center justify-between gap-2.5">
                <button
                  type="button"
                  onClick={() => toggleFavorite(spell.id)}
                  aria-label={isFav ? `Remover ${spell.name} das favoritas` : `Favoritar ${spell.name}`}
                  title={isFav ? 'Remover das favoritas' : 'Marcar como favorita'}
                  className={`p-1.5 -ml-1.5 rounded-lg shrink-0 cursor-pointer transition-colors ${
                    isFav
                      ? 'text-[#B45309] dark:text-[#FBBF24]'
                      : 'text-[#A8A29E] dark:text-[#64748B] hover:text-[#B45309] dark:hover:text-[#FBBF24]'
                  }`}
                >
                  <Star className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                </button>
                {getSchoolArt(spell.school) && (
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxSchool({
                        src: getSchoolArt(spell.school)!,
                        title: spell.school,
                        subtitle: `${spell.name} · ${spell.level === 0 ? 'Truque' : `${spell.level}º círculo`}`,
                      })
                    }
                    title={`Ampliar emblema de ${spell.school}`}
                    className="w-8 h-8 rounded-lg overflow-hidden border border-[#DCD7CD] dark:border-[#2B3342] shrink-0 cursor-zoom-in hover:scale-105 transition-transform"
                  >
                    <img
                      src={getSchoolArt(spell.school)}
                      alt={`Emblema de ${spell.school}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : spell.id)}
                  className="flex-1 min-w-0 text-left cursor-pointer"
                >
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <span className="text-sm font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                      {spell.name}
                    </span>
                    <SourceBadge source={spell.source} />
                    <span className="text-xs text-[#57534E] dark:text-[#94A3B8]">
                      {spell.level === 0 ? 'Truque' : `${spell.level}º círculo`} · {spell.school}
                      {spell.concentration ? ' · Conc.' : ''}
                      {spell.ritual ? ' · Ritual' : ''}
                    </span>
                  </div>
                  <p className="text-xs text-[#57534E] dark:text-[#94A3B8] truncate mt-0.5">
                    {spell.summary}
                  </p>
                </button>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    disabled={!canToggle}
                    title={
                      isSelected
                        ? `Remover ${spell.name}`
                        : access.allowed
                          ? `Disponível via: ${access.sources.join(' · ')}`
                          : access.reason
                    }
                    onClick={() => {
                      if (canToggle) toggleSpell(spell.id, spell.level);
                    }}
                    className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#7F1D1D] dark:bg-[#B8322E] text-white cursor-pointer'
                        : access.allowed
                          ? 'border border-[#DCD7CD] dark:border-[#2B3342] text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632] cursor-pointer'
                          : 'border border-[#E5E2DA] dark:border-[#262D3B] text-[#A8A29E] dark:text-[#64748B] bg-[#F5F4F0] dark:bg-[#12161D] opacity-70 cursor-not-allowed'
                    }`}
                  >
                    {isSelected
                      ? spell.level === 0
                        ? 'Aprendido'
                        : 'Preparada'
                      : !access.allowed
                        ? 'Indisponível'
                        : spell.level === 0
                          ? 'Aprender'
                          : 'Preparar'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : spell.id)}
                    aria-label="Expandir"
                    className="p-1 text-[#57534E] dark:text-[#94A3B8] cursor-pointer"
                  >
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
              {isOpen && (
                <div className="px-4 sm:px-5 pb-4 pt-3 border-t border-[#EFEDE7] dark:border-[#232A37] bg-[#FAF9F6] dark:bg-[#12161D] space-y-3 text-xs text-[#1C1917] dark:text-[#CBD5E1]">
                  {/* Bloco estatístico completo (estilo Livro do Jogador 2024) */}
                  <div className="rounded-lg border border-[#E5E2DA] dark:border-[#262D3B] bg-white dark:bg-[#161A22] p-3 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                    <div>
                      <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">Círculo e Escola:</span>{' '}
                      <span className="text-[#57534E] dark:text-[#CBD5E1]">
                        {spell.level === 0 ? 'Truque' : `${spell.level}º círculo`} · {spell.school}
                      </span>
                    </div>
                    <div>
                      <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">Tempo de Conjuração:</span>{' '}
                      <span className="text-[#57534E] dark:text-[#CBD5E1]">
                        {spell.castingTime}
                        {spell.ritual ? ' (Ritual)' : ''}
                      </span>
                    </div>
                    <div>
                      <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">Alcance:</span>{' '}
                      <span className="text-[#57534E] dark:text-[#CBD5E1]">{spell.range}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">Duração:</span>{' '}
                      <span className="text-[#57534E] dark:text-[#CBD5E1]">
                        {spell.concentration && !spell.duration.toLowerCase().includes('concentra')
                          ? `Concentração, ${spell.duration}`
                          : spell.duration}
                      </span>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">Componentes:</span>{' '}
                      <span className="text-[#57534E] dark:text-[#CBD5E1]">
                        {[
                          spell.components.v ? 'V' : null,
                          spell.components.s ? 'S' : null,
                          spell.components.m
                            ? `M (${spell.components.m})`
                            : null,
                        ]
                          .filter(Boolean)
                          .join(', ') || 'Nenhum'}
                      </span>
                    </div>
                    {spell.classIds.length > 0 && (
                      <div className="sm:col-span-2">
                        <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">Classes:</span>{' '}
                        <span className="text-[#57534E] dark:text-[#CBD5E1]">
                          {spell.classIds
                            .map((cid) => COMPENDIUM.classes.find((c) => c.id === cid)?.name ?? cid)
                            .join(', ')}
                        </span>
                      </div>
                    )}
                  </div>

                  <p
                    className={
                      access.allowed
                        ? 'text-[#166534] dark:text-[#86EFAC]'
                        : 'text-[#9A3412] dark:text-[#FDBA74]'
                    }
                  >
                    {access.allowed
                      ? `Disponível para ${character.name || 'ativo'} via: ${access.sources.join(' · ')}`
                      : `Indisponível: ${access.reason}`}
                  </p>
                  <p className="text-sm leading-relaxed whitespace-pre-line">{spell.description}</p>
                  {spell.higherLevels && (
                    <p className="text-xs leading-relaxed text-[#57534E] dark:text-[#CBD5E1] pt-1 border-t border-[#EFEDE7] dark:border-[#232A37] whitespace-pre-line">
                      <strong className="text-[#1C1917] dark:text-[#F1F5F9]">Usando um Espaço de Magia de Círculo Superior:</strong>{' '}
                      {spell.higherLevels}
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <ImageLightbox
        open={Boolean(lightboxSchool)}
        src={lightboxSchool?.src}
        title={lightboxSchool?.title}
        subtitle={lightboxSchool?.subtitle}
        onClose={() => setLightboxSchool(null)}
      />
    </div>
  );
}

interface FeatsBrowserProps {
  character: Character;
  enabledSources?: SourceBookId[];
  onChangeSources?: (next: SourceBookId[]) => void;
}

const FEAT_CATEGORIES: ('Todos' | FeatCategory)[] = [
  'Todos',
  'Origem',
  'Geral',
  'Estilo de Luta',
  'Dádiva Épica',
];

export function FeatsBrowser({
  character,
  enabledSources = ALL_SOURCE_IDS,
  onChangeSources,
}: FeatsBrowserProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'Todos' | FeatCategory>('Todos');
  const [onlyEligible, setOnlyEligible] = useState(false);
  const [expandedIds, setExpandedIds] = useState<string[]>([]);
  const computed = useMemo(() => computeCharacter(character), [character]);
  const activeClass = COMPENDIUM.classes.find((c) => c.id === character.classId);

  const filtered = useMemo(() => {
    return COMPENDIUM.feats.filter((f) => {
      if (!isSourceEnabled(f.source, enabledSources)) return false;
      if (category !== 'Todos' && f.category !== category) return false;
      if (!matchesSearch(query, f.name, f.summary, f.aliases)) return false;
      if (onlyEligible) {
        const check = isFeatEligible(f, character, computed.abilities, activeClass);
        const chosen = character.featSelections.some((s) => s.featId === f.id);
        if (!check.eligible && !chosen) return false;
      }
      return true;
    });
  }, [query, category, onlyEligible, character, computed.abilities, activeClass, enabledSources]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="space-y-4">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-[#E2DED5] dark:border-[#262D3B] pb-3.5">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1917] dark:text-[#F8FAFC]">
            Catálogo de talentos
          </h1>
          <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#94A3B8] mt-1">
            {filtered.length} de {COMPENDIUM.feats.length} talentos · D&amp;D 2024
          </p>
        </div>
        <span className="text-xs text-[#57534E] dark:text-[#94A3B8]">
          Elegibilidade para{' '}
          <strong className="text-[#1C1917] dark:text-white">
            {character.name || 'ativo'}
          </strong>{' '}
          (Nv. {character.level})
        </span>
      </header>

      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[200px] md:max-w-xs">
            <Search className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar talento..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#161A22] text-sm"
            />
          </div>
          <button
            type="button"
            onClick={() => setOnlyEligible((v) => !v)}
            className={`px-3 py-2 rounded-lg border text-xs font-medium cursor-pointer whitespace-nowrap transition-colors ${
              onlyEligible
                ? 'bg-[#7F1D1D] dark:bg-[#B8322E] text-white border-[#7F1D1D] dark:border-[#B8322E]'
                : 'border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#161A22] text-[#1C1917] dark:text-[#E2E8F0]'
            }`}
          >
            Só elegíveis
          </button>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#EFEDE7] dark:bg-[#161A22] border border-transparent dark:border-[#262D3B] overflow-x-auto no-scrollbar w-full sm:w-fit">
          {FEAT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                category === cat
                  ? 'bg-white dark:bg-[#232A37] text-[#1C1917] dark:text-white shadow-sm'
                  : 'text-[#57534E] dark:text-[#94A3B8]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="space-y-2.5">
          {onChangeSources && (
            <WizardSourceSelector
              enabledSources={enabledSources}
              onChange={onChangeSources}
              label="Livros exibidos na consulta:"
              resetLabel="Mostrar todos os livros"
              defaultSources={ALL_SOURCE_IDS}
              className="rounded-xl border border-[#E2DED5] dark:border-[#262D3B] bg-white dark:bg-[#161A22] px-4 py-2.5"
            />
          )}
          <SourceLegend />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
        {filtered.map((feat) => {
          const check = isFeatEligible(feat, character, computed.abilities, activeClass);
          const chosen = character.featSelections.some((s) => s.featId === feat.id);
          const isLong = feat.benefits.length > 2;
          const isExpanded = expandedIds.includes(feat.id);
          return (
            <article
              key={feat.id}
              className={`theme-card-framed-panel ${
                chosen
                  ? 'theme-card-active border-[#7F1D1D] dark:border-[#DC4C46]'
                  : 'border-[#E2DED5] dark:border-[#262D3B]'
              } bg-white dark:bg-[#161A22] border rounded-xl p-4 sm:p-5 space-y-2.5`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="font-display text-2xl font-bold text-[#1C1917] dark:text-[#F8FAFC] leading-tight">
                      {feat.name}
                    </h2>
                    <SourceBadge source={feat.source} />
                  </div>
                  <p className="text-xs text-[#57534E] dark:text-[#94A3B8]">
                    {feat.category}
                    {feat.prerequisiteText ? ` · ${feat.prerequisiteText}` : ' · Sem pré-requisito'}
                  </p>
                </div>
                <span
                  className={`text-xs font-medium shrink-0 text-right ${
                    chosen
                      ? 'text-[#7F1D1D] dark:text-[#F87171]'
                      : check.eligible
                        ? 'text-[#15803D] dark:text-[#4ADE80]'
                        : 'text-[#78716C] dark:text-[#64748B]'
                  }`}
                >
                  {chosen ? 'Ativo' : check.eligible ? 'Elegível' : check.reason}
                </span>
              </div>
              <p className="text-sm text-[#57534E] dark:text-[#CBD5E1]">{feat.summary}</p>
              {(!isLong || isExpanded) && (
                <ul className="space-y-1 pt-2 border-t border-[#EFEDE7] dark:border-[#232A37] text-xs text-[#1C1917] dark:text-[#CBD5E1]">
                  {feat.benefits.map((b, i) => (
                    <li key={i} className="whitespace-pre-line leading-relaxed">— {b}</li>
                  ))}
                </ul>
              )}
              {isLong && (
                <button
                  type="button"
                  onClick={() => toggleExpand(feat.id)}
                  className="text-xs font-medium text-[#7F1D1D] dark:text-[#F87171] hover:underline cursor-pointer"
                >
                  {isExpanded
                    ? 'Recolher benefícios'
                    : `Ver benefícios (${feat.benefits.length})`}
                </button>
              )}
            </article>
          );
        })}
        {filtered.length === 0 && (
          <div className="lg:col-span-2 bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl p-8 text-center text-sm text-[#57534E] dark:text-[#94A3B8]">
            Nenhum talento encontrado com esses filtros.
          </div>
        )}
      </div>
    </div>
  );
}
