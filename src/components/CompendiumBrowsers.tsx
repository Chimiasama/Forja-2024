import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';
import { Character, FeatCategory, SpellSchool } from '../types/dnd2024';
import { COMPENDIUM } from '../data';
import { computeCharacter, isFeatEligible } from '../rules/calculator';

interface SpellsBrowserProps {
  character: Character;
  onUpdateCharacter: (updater: (c: Character) => Character) => void;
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

export function SpellsBrowser({ character, onUpdateCharacter }: SpellsBrowserProps) {
  const [query, setQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<string>('all');
  const [schoolFilter, setSchoolFilter] = useState<string>('all');
  const [classFilter, setClassFilter] = useState<string>('all');
  const [onlyConc, setOnlyConc] = useState(false);
  const [onlyRitual, setOnlyRitual] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showRules, setShowRules] = useState(false);

  const computed = useMemo(() => computeCharacter(character), [character]);
  const activeClass = COMPENDIUM.classes.find((c) => c.id === character.classId);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COMPENDIUM.spells
      .filter((s) => {
        if (q && !s.name.toLowerCase().includes(q) && !s.summary.toLowerCase().includes(q)) return false;
        if (levelFilter !== 'all' && s.level !== Number(levelFilter)) return false;
        if (schoolFilter !== 'all' && s.school !== schoolFilter) return false;
        if (classFilter !== 'all' && !s.classIds.includes(classFilter)) return false;
        if (onlyConc && !s.concentration) return false;
        if (onlyRitual && !s.ritual) return false;
        return true;
      })
      .sort((a, b) => a.level - b.level || a.name.localeCompare(b.name));
  }, [query, levelFilter, schoolFilter, classFilter, onlyConc, onlyRitual]);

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

  return (
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E2DED5] dark:border-[#262D3B] pb-4">
        <div>
          <h1 className="font-display text-4xl font-bold text-[#1C1917] dark:text-[#F8FAFC]">
            Grimório de magias
          </h1>
          <p className="text-sm text-[#57534E] dark:text-[#94A3B8] mt-1">
            {COMPENDIUM.spells.length} magias oficiais (Cap. 7 · D&amp;D 2024)
            <button
              type="button"
              onClick={() => setShowRules((v) => !v)}
              className="ml-3 text-xs font-medium text-[#7F1D1D] dark:text-[#F87171] hover:underline cursor-pointer"
            >
              {showRules ? 'Ocultar regras de conjuração' : 'Ver regras de conjuração (Cap. 7)'}
            </button>
          </p>
        </div>
        {computed.spellcasting.hasSpellcasting && (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#57534E] dark:text-[#94A3B8] tabular-nums">
            <span>
              Ativo: <strong className="text-[#1C1917] dark:text-white">{character.name || 'Sem nome'}</strong> ({activeClass?.name})
            </span>
            <span>
              Truques: <strong className="font-mono text-[#1C1917] dark:text-white">{character.selectedCantripIds.length}/{computed.spellcasting.maxCantrips}</strong>
            </span>
            <span>
              Preparadas: <strong className="font-mono text-[#1C1917] dark:text-white">{character.preparedSpellIds.length}/{computed.spellcasting.maxPreparedSpells}</strong>
            </span>
          </div>
        )}
      </header>

      {showRules && (
        <section className="bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl p-4 grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
          <div className="space-y-2">
            <h2 className="font-bold uppercase tracking-wider text-[11px] text-[#1C1917] dark:text-[#F1F5F9]">
              Magias Preparadas por Classe
            </h2>
            <div className="divide-y divide-[#EFEDE7] dark:divide-[#232A37]">
              {COMPENDIUM.spellRules.preparedByClass.map((r) => (
                <div key={r.className} className="py-1 flex justify-between gap-2">
                  <span className="font-semibold">{r.className}</span>
                  <span className="text-[#57534E] dark:text-[#94A3B8] text-right">{r.count} · {r.when}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <h2 className="font-bold uppercase tracking-wider text-[11px] text-[#1C1917] dark:text-[#F1F5F9]">
              Escolas de Magia
            </h2>
            <div className="space-y-1">
              {COMPENDIUM.spellRules.schools.map((sc) => (
                <p key={sc.school} className="text-[#57534E] dark:text-[#94A3B8]">
                  <strong className="text-[#1C1917] dark:text-[#E2E8F0]">{sc.school}:</strong> {sc.effects}
                </p>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <h2 className="font-bold uppercase tracking-wider text-[11px] text-[#1C1917] dark:text-[#F1F5F9]">
              Regras Essenciais
            </h2>
            <div className="space-y-1.5">
              {COMPENDIUM.spellRules.rules.map((rule) => (
                <p key={rule.title} className="text-[#57534E] dark:text-[#94A3B8]">
                  <strong className="text-[#1C1917] dark:text-[#E2E8F0]">{rule.title}:</strong> {rule.text}
                </p>
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl p-3.5 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        <div className="md:col-span-4 relative">
          <Search className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar magia..."
            className="w-full pl-9 pr-3 py-1.5 text-sm rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] focus:border-[#9B2C2C] focus:outline-none"
          />
        </div>
        <select
          value={levelFilter}
          onChange={(e) => setLevelFilter(e.target.value)}
          className="md:col-span-2 px-3 py-1.5 text-sm rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D]"
        >
          <option value="all">Todos círculos</option>
          <option value="0">Truque (0)</option>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((lvl) => (
            <option key={lvl} value={String(lvl)}>{lvl}º círculo</option>
          ))}
        </select>
        <select
          value={schoolFilter}
          onChange={(e) => setSchoolFilter(e.target.value)}
          className="md:col-span-2 px-3 py-1.5 text-sm rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D]"
        >
          <option value="all">Todas escolas</option>
          {SCHOOLS.map((sc) => <option key={sc} value={sc}>{sc}</option>)}
        </select>
        <select
          value={classFilter}
          onChange={(e) => setClassFilter(e.target.value)}
          className="md:col-span-2 px-3 py-1.5 text-sm rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D]"
        >
          <option value="all">Todas classes</option>
          {Object.entries(COMPENDIUM.spellRules.classLabels).map(([id, label]) => (
            <option key={id} value={id}>{label}</option>
          ))}
        </select>
        <div className="md:col-span-2 flex items-center gap-3 text-xs">
          <label className="inline-flex items-center gap-1.5 cursor-pointer">
            <input type="checkbox" checked={onlyConc} onChange={(e) => setOnlyConc(e.target.checked)} className="accent-[#9B2C2C]" />
            Conc.
          </label>
          <label className="inline-flex items-center gap-1.5 cursor-pointer">
            <input type="checkbox" checked={onlyRitual} onChange={(e) => setOnlyRitual(e.target.checked)} className="accent-[#9B2C2C]" />
            Ritual
          </label>
        </div>
      </div>

      <div className="bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl overflow-hidden divide-y divide-[#E2DED5] dark:divide-[#232A37]">
        {filtered.map((spell) => {
          const isOpen = expandedId === spell.id;
          const isSelected = spell.level === 0
            ? character.selectedCantripIds.includes(spell.id)
            : character.preparedSpellIds.includes(spell.id);
          return (
            <div key={spell.id} className={isSelected ? 'bg-[#FAF5F5] dark:bg-[#231719]' : ''}>
              <div className="px-5 py-3 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : spell.id)}
                  className="flex-1 min-w-0 text-left cursor-pointer"
                >
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="text-sm font-semibold text-[#1C1917] dark:text-[#F1F5F9]">{spell.name}</span>
                    <span className="text-xs text-[#57534E] dark:text-[#94A3B8]">
                      {spell.level === 0 ? 'Truque' : `${spell.level}º círculo`} · {spell.school}
                      {spell.concentration ? ' · Conc.' : ''}
                      {spell.ritual ? ' · Ritual' : ''}
                    </span>
                  </div>
                  <p className="text-xs text-[#57534E] dark:text-[#94A3B8] truncate mt-0.5">{spell.summary}</p>
                </button>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleSpell(spell.id, spell.level)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                      isSelected
                        ? 'bg-[#7F1D1D] dark:bg-[#B8322E] text-white'
                        : 'border border-[#DCD7CD] dark:border-[#2B3342] text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632]'
                    }`}
                  >
                    {isSelected ? (spell.level === 0 ? 'Aprendido' : 'Preparada') : spell.level === 0 ? 'Aprender' : 'Preparar'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : spell.id)}
                    aria-label="Expandir"
                    className="p-1 text-[#57534E] dark:text-[#94A3B8] cursor-pointer"
                  >
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              {isOpen && (
                <div className="px-5 pb-4 pt-2 border-t border-[#EFEDE7] dark:border-[#232A37] bg-[#FAF9F6] dark:bg-[#12161D] space-y-2 text-xs text-[#1C1917] dark:text-[#CBD5E1]">
                  <p className="text-[#57534E] dark:text-[#94A3B8]">
                    {spell.castingTime} · Alcance {spell.range} · Duração {spell.duration}
                  </p>
                  <p className="text-sm leading-relaxed">{spell.description}</p>
                  {spell.higherLevels && (
                    <p className="text-[#57534E] dark:text-[#94A3B8]">
                      <strong>Em círculos superiores:</strong> {spell.higherLevels}
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface FeatsBrowserProps {
  character: Character;
}

const FEAT_CATEGORIES: ('Todos' | FeatCategory)[] = [
  'Todos',
  'Origem',
  'Geral',
  'Estilo de Luta',
  'Dádiva Épica',
];

export function FeatsBrowser({ character }: FeatsBrowserProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'Todos' | FeatCategory>('Todos');
  const computed = useMemo(() => computeCharacter(character), [character]);
  const activeClass = COMPENDIUM.classes.find((c) => c.id === character.classId);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COMPENDIUM.feats.filter((f) => {
      if (category !== 'Todos' && f.category !== category) return false;
      if (q && !f.name.toLowerCase().includes(q) && !f.summary.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [query, category]);

  return (
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E2DED5] dark:border-[#262D3B] pb-4">
        <div>
          <h1 className="font-display text-4xl font-bold text-[#1C1917] dark:text-[#F8FAFC]">
            Catálogo de talentos
          </h1>
          <p className="text-sm text-[#57534E] dark:text-[#94A3B8] mt-1">
            {COMPENDIUM.feats.length} talentos oficiais (Cap. 5 · D&amp;D 2024)
          </p>
        </div>
        <span className="text-xs text-[#57534E] dark:text-[#94A3B8]">
          Elegibilidade para <strong className="text-[#1C1917] dark:text-white">{character.name || 'ativo'}</strong> (Nv. {character.level})
        </span>
      </header>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1 p-1 rounded-lg bg-[#EFEDE7] dark:bg-[#161A22] border border-transparent dark:border-[#262D3B] w-fit">
          {FEAT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
                category === cat
                  ? 'bg-white dark:bg-[#232A37] text-[#1C1917] dark:text-white shadow-sm'
                  : 'text-[#57534E] dark:text-[#94A3B8]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar talento..."
            className="w-full pl-9 pr-3 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#161A22] text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((feat) => {
          const check = isFeatEligible(feat, character, computed.abilities, activeClass);
          const chosen = character.featSelections.some((s) => s.featId === feat.id);
          return (
            <article
              key={feat.id}
              className={`bg-white dark:bg-[#161A22] border rounded-xl p-5 space-y-3 ${
                chosen ? 'border-[#7F1D1D] dark:border-[#DC4C46]' : 'border-[#E2DED5] dark:border-[#262D3B]'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#1C1917] dark:text-[#F8FAFC]">
                    {feat.name}
                  </h2>
                  <p className="text-xs text-[#57534E] dark:text-[#94A3B8]">
                    {feat.category}
                    {feat.prerequisiteText ? ` · ${feat.prerequisiteText}` : ' · Sem pré-requisito'}
                  </p>
                </div>
                <span
                  className={`text-xs font-medium shrink-0 ${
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
              <ul className="space-y-1 pt-2 border-t border-[#EFEDE7] dark:border-[#232A37] text-xs text-[#1C1917] dark:text-[#CBD5E1]">
                {feat.benefits.map((b, i) => <li key={i}>— {b}</li>)}
              </ul>
            </article>
          );
        })}
      </div>
    </div>
  );
}
