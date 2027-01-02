import { useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, Dices, Search } from 'lucide-react';
import { Character } from '../types/dnd2024';
import { COMPENDIUM } from '../data';
import { GlossaryCategory } from '../data/glossary';
import { matchesSearch } from '../utils/search';

type RulesFilter = 'Tudo' | 'Condições' | GlossaryCategory | 'Tabelas';

const FILTER_TABS: RulesFilter[] = [
  'Tudo',
  'Condições',
  'Ação',
  'Combate',
  'Risco',
  'Atitude',
  'Área de Efeito',
  'Exploração',
  'Regra',
  'Tabelas',
];

interface RulesGlossaryBrowserProps {
  character: Character;
  onUpdateCharacter: (updater: (c: Character) => Character) => void;
}

export function RulesGlossaryBrowser({
  character,
  onUpdateCharacter,
}: RulesGlossaryBrowserProps) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<RulesFilter>('Tudo');
  const [trinketResult, setTrinketResult] = useState<{ roll: number; text: string } | null>(null);
  const [openCondIds, setOpenCondIds] = useState<Record<string, boolean>>({});
  const [openEntryIds, setOpenEntryIds] = useState<Record<string, boolean>>({});

  const toggleCondOpen = (id: string) =>
    setOpenCondIds((prev) => ({ ...prev, [id]: !prev[id] }));
  const toggleEntryOpen = (id: string) =>
    setOpenEntryIds((prev) => ({ ...prev, [id]: !prev[id] }));

  const q = query.trim();

  const filteredConditions = useMemo(() => {
    if (filter !== 'Tudo' && filter !== 'Condições') return [];
    return COMPENDIUM.conditions.filter((c) => {
      if (!q) return true;
      return matchesSearch(q, c.name, c.summary, ...(c.bullets ?? []));
    });
  }, [filter, q]);

  const filteredEntries = useMemo(() => {
    if (filter === 'Condições' || filter === 'Tabelas') return [];
    return COMPENDIUM.glossary.entries.filter((entry) => {
      if (filter !== 'Tudo' && entry.category !== filter) return false;
      if (!q) return true;
      return matchesSearch(q, entry.term, entry.summary, entry.category, ...entry.details);
    });
  }, [filter, q]);

  const showTables = filter === 'Tabelas' || (filter === 'Tudo' && !q);

  const toggleCondition = (condId: string) => {
    onUpdateCharacter((p) => {
      const has = p.conditions.includes(condId);
      if (condId === 'exaustao') {
        return {
          ...p,
          conditions: has ? p.conditions.filter((c) => c !== condId) : [...p.conditions, condId],
          exhaustionLevel: has ? 0 : Math.max(1, p.exhaustionLevel),
        };
      }
      return {
        ...p,
        conditions: has ? p.conditions.filter((c) => c !== condId) : [...p.conditions, condId],
      };
    });
  };

  const setExhaustion = (lvl: number) => {
    const safe = Math.max(0, Math.min(6, lvl));
    onUpdateCharacter((p) => ({
      ...p,
      exhaustionLevel: safe,
      conditions:
        safe > 0
          ? Array.from(new Set([...p.conditions, 'exaustao']))
          : p.conditions.filter((c) => c !== 'exaustao'),
    }));
  };

  const rollTrinket = () => {
    const idx = Math.floor(Math.random() * COMPENDIUM.trinkets100.length);
    setTrinketResult({ roll: idx + 1, text: COMPENDIUM.trinkets100[idx] });
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E2DED5] dark:border-[#262D3B] pb-4">
        <div>
          <h1 className="font-display text-4xl font-bold text-[#1C1917] dark:text-[#F8FAFC]">
            Regras & Glossário
          </h1>
          <p className="text-sm text-[#57534E] dark:text-[#94A3B8] mt-1">
            {COMPENDIUM.conditions.length} condições e {COMPENDIUM.glossary.entries.length} verbetes para consulta rápida
          </p>
        </div>
        <div className="text-xs text-[#57534E] dark:text-[#94A3B8]">
          Aplicando condições em:{' '}
          <strong className="text-[#1C1917] dark:text-white">{character.name || 'Personagem ativo'}</strong>
          {character.conditions.length > 0 && (
            <span className="ml-2 font-mono text-[#7F1D1D] dark:text-[#F87171]">
              ({character.conditions.length} ativa{character.conditions.length > 1 ? 's' : ''})
            </span>
          )}
        </div>
      </header>

      {/* Busca e Filtros */}
      <div className="space-y-3">
        <div className="relative w-full md:w-96">
          <Search className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar condição, ação, risco ou regra..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#161A22] text-sm focus:border-[#9B2C2C] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1 p-1 rounded-lg bg-[#EFEDE7] dark:bg-[#161A22] border border-transparent dark:border-[#262D3B] w-fit">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                filter === tab
                  ? 'bg-white dark:bg-[#232A37] text-[#1C1917] dark:text-white shadow-sm'
                  : 'text-[#57534E] dark:text-[#94A3B8] hover:text-[#1C1917] dark:hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* CONDIÇÕES (com toggle direto no personagem ativo) */}
      {filteredConditions.length > 0 && (
        <section className="space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E2DED5] dark:border-[#262D3B] pb-2">
            <h2 className="font-display text-2xl font-bold text-[#1C1917] dark:text-[#F8FAFC]">
              Condições ({filteredConditions.length})
            </h2>
            <div className="flex items-center gap-2 text-[11px] font-medium">
              <button
                type="button"
                onClick={() => {
                  const next: Record<string, boolean> = {};
                  for (const c of filteredConditions) next[c.id] = true;
                  setOpenCondIds(next);
                }}
                className="text-[#7F1D1D] dark:text-[#F87171] hover:underline cursor-pointer"
              >
                Abrir tudo
              </button>
              <span className="text-[#D6D3D1] dark:text-[#334155]">·</span>
              <button
                type="button"
                onClick={() => setOpenCondIds({})}
                className="text-[#57534E] dark:text-[#94A3B8] hover:underline cursor-pointer"
              >
                Recolher
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-2.5">
            {filteredConditions.map((cond) => {
              const active =
                character.conditions.includes(cond.id) ||
                (cond.isExhaustion && character.exhaustionLevel > 0);
              const isOpen = Boolean(openCondIds[cond.id]);
              return (
                <article
                  key={cond.id}
                  className={`rounded-xl border transition-colors overflow-hidden ${
                    active
                      ? 'bg-[#FAF5F5] dark:bg-[#2A191B] border-[#7F1D1D] dark:border-[#DC4C46]'
                      : 'bg-white dark:bg-[#161A22] border-[#E2DED5] dark:border-[#262D3B]'
                  }`}
                >
                  <div className="p-3 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => toggleCondOpen(cond.id)}
                      aria-expanded={isOpen}
                      className="flex-1 min-w-0 flex items-center gap-1.5 text-left cursor-pointer"
                    >
                      {isOpen ? (
                        <ChevronDown className="w-3.5 h-3.5 text-[#7F1D1D] dark:text-[#F87171] shrink-0" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5 text-[#78716C] dark:text-[#94A3B8] shrink-0" />
                      )}
                      <h3 className="text-sm font-bold text-[#1C1917] dark:text-[#F8FAFC] truncate">
                        {cond.name}
                      </h3>
                    </button>
                    {cond.isExhaustion ? (
                      <div className="flex items-center gap-1 font-mono text-xs tabular-nums shrink-0">
                        <button
                          type="button"
                          onClick={() => setExhaustion(character.exhaustionLevel - 1)}
                          className="w-6 h-6 rounded border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] cursor-pointer"
                        >
                          −
                        </button>
                        <span className="w-5 text-center font-bold text-[#7F1D1D] dark:text-[#F87171]">
                          {character.exhaustionLevel}
                        </span>
                        <button
                          type="button"
                          onClick={() => setExhaustion(character.exhaustionLevel + 1)}
                          className="w-6 h-6 rounded border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => toggleCondition(cond.id)}
                        className={`px-2.5 py-1 rounded text-[11px] font-medium cursor-pointer shrink-0 ${
                          active
                            ? 'bg-[#7F1D1D] dark:bg-[#B8322E] text-white'
                            : 'border border-[#DCD7CD] dark:border-[#2B3342] text-[#1C1917] dark:text-[#CBD5E1] hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632]'
                        }`}
                      >
                        {active ? 'Ativa' : 'Aplicar'}
                      </button>
                    )}
                  </div>

                  {isOpen && (
                    <div className="px-3 pb-3 pt-2 border-t border-[#EFEDE7] dark:border-[#232A37] space-y-2">
                      <p className="text-xs text-[#57534E] dark:text-[#CBD5E1] leading-relaxed">
                        {cond.summary}
                      </p>
                      {cond.bullets && cond.bullets.length > 0 && (
                        <ul className="space-y-1 pt-1.5 border-t border-[#EFEDE7] dark:border-[#232A37] text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                          {cond.bullets.map((b, i) => (
                            <li key={i}>• {b}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* VERBETES DO GLOSSÁRIO */}
      {filteredEntries.length > 0 && (
        <section className="space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E2DED5] dark:border-[#262D3B] pb-2">
            <h2 className="font-display text-2xl font-bold text-[#1C1917] dark:text-[#F8FAFC]">
              Verbetes ({filteredEntries.length})
            </h2>
            <div className="flex items-center gap-2 text-[11px] font-medium">
              <button
                type="button"
                onClick={() => {
                  const next: Record<string, boolean> = {};
                  for (const e of filteredEntries) next[e.id] = true;
                  setOpenEntryIds(next);
                }}
                className="text-[#7F1D1D] dark:text-[#F87171] hover:underline cursor-pointer"
              >
                Abrir tudo
              </button>
              <span className="text-[#D6D3D1] dark:text-[#334155]">·</span>
              <button
                type="button"
                onClick={() => setOpenEntryIds({})}
                className="text-[#57534E] dark:text-[#94A3B8] hover:underline cursor-pointer"
              >
                Recolher
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
            {filteredEntries.map((entry) => {
              const isOpen = Boolean(openEntryIds[entry.id]);
              return (
                <article
                  key={entry.id}
                  className="theme-card-framed-panel bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleEntryOpen(entry.id)}
                    aria-expanded={isOpen}
                    className="w-full p-3 flex items-center justify-between gap-2 text-left hover:bg-[#FAF9F6] dark:hover:bg-[#1E2430] transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-1.5 min-w-0">
                      {isOpen ? (
                        <ChevronDown className="w-3.5 h-3.5 text-[#7F1D1D] dark:text-[#F87171] shrink-0" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5 text-[#78716C] dark:text-[#94A3B8] shrink-0" />
                      )}
                      <h3 className="text-sm font-bold text-[#1C1917] dark:text-[#F8FAFC] truncate">
                        {entry.term}
                      </h3>
                    </span>
                    <span className="flex items-baseline gap-2 shrink-0">
                      {entry.page && (
                        <span className="text-[10px] font-mono tabular-nums text-[#78716C] dark:text-[#64748B]">
                          p. {entry.page}
                        </span>
                      )}
                      <span className="text-[10px] font-medium uppercase tracking-wider text-[#7F1D1D] dark:text-[#F87171]">
                        {entry.category}
                      </span>
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-3 pb-3 pt-2 border-t border-[#EFEDE7] dark:border-[#232A37] space-y-2">
                      <p className="text-xs text-[#1C1917] dark:text-[#CBD5E1] leading-relaxed">
                        {entry.summary}
                      </p>
                      {entry.details.length > 0 && (
                        <ul className="space-y-1 pt-2 border-t border-[#EFEDE7] dark:border-[#232A37] text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                          {entry.details.map((d, i) => (
                            <li key={i}>• {d}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* TABELAS DE REFERÊNCIA */}
      {showTables && (
        <section className="space-y-4">
          <div className="border-b border-[#E2DED5] dark:border-[#262D3B] pb-2">
            <h2 className="font-display text-2xl font-bold text-[#1C1917] dark:text-[#F8FAFC]">
              Tabelas de Referência Rápida
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <TableCard title="Áreas de Conhecimento (Ação Analisar)">
              <table className="w-full text-xs text-left">
                <tbody className="divide-y divide-[#EFEDE7] dark:divide-[#232A37]">
                  {COMPENDIUM.glossary.knowledgeAreas.map((r) => (
                    <tr key={r.skill}>
                      <td className="py-1.5 pr-3 font-semibold whitespace-nowrap align-top">{r.skill}</td>
                      <td className="py-1.5 text-[#57534E] dark:text-[#94A3B8]">{r.areas}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </TableCard>

            <TableCard title="Testes de Influência & Procurar">
              <div className="space-y-3 text-xs">
                <table className="w-full text-left">
                  <tbody className="divide-y divide-[#EFEDE7] dark:divide-[#232A37]">
                    {COMPENDIUM.glossary.influenceTests.map((r) => (
                      <tr key={r.test}>
                        <td className="py-1 pr-3 font-semibold whitespace-nowrap">{r.test}</td>
                        <td className="py-1 text-[#57534E] dark:text-[#94A3B8]">{r.interaction}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="pt-2 border-t border-[#E2DED5] dark:border-[#262D3B]">
                  <p className="text-[11px] font-semibold mb-1">Ação Procurar (Sabedoria)</p>
                  <table className="w-full text-left">
                    <tbody className="divide-y divide-[#EFEDE7] dark:divide-[#232A37]">
                      {COMPENDIUM.glossary.searchSkills.map((r) => (
                        <tr key={r.skill}>
                          <td className="py-1 pr-3 font-semibold whitespace-nowrap">{r.skill}</td>
                          <td className="py-1 text-[#57534E] dark:text-[#94A3B8]">{r.detect}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </TableCard>

            <TableCard title="Capacidade de Carga & Necessidades Diárias">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs tabular-nums">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-[10px] uppercase text-[#57534E] dark:text-[#94A3B8]">
                      <th className="pb-1">Tamanho</th>
                      <th className="pb-1">Carregar</th>
                      <th className="pb-1">Erguer</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFEDE7] dark:divide-[#232A37]">
                    {COMPENDIUM.glossary.carryCapacity.map((r) => (
                      <tr key={r.size}>
                        <td className="py-1 font-medium">{r.size}</td>
                        <td className="py-1 font-mono">{r.carry}</td>
                        <td className="py-1 font-mono">{r.drag}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-[10px] uppercase text-[#57534E] dark:text-[#94A3B8]">
                      <th className="pb-1">Tamanho</th>
                      <th className="pb-1">Água/dia</th>
                      <th className="pb-1">Comida</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFEDE7] dark:divide-[#232A37]">
                    {COMPENDIUM.glossary.dailyNeeds.map((r) => (
                      <tr key={r.size}>
                        <td className="py-1 font-medium">{r.size}</td>
                        <td className="py-1 font-mono">{r.water}</td>
                        <td className="py-1 font-mono">{r.food}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TableCard>

            <TableCard title="Quebrando Objetos (CA & PV)">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs tabular-nums">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-[10px] uppercase text-[#57534E] dark:text-[#94A3B8]">
                      <th className="pb-1">Substância</th>
                      <th className="pb-1 text-right">CA</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFEDE7] dark:divide-[#232A37]">
                    {COMPENDIUM.glossary.objectAc.map((r) => (
                      <tr key={r.material}>
                        <td className="py-1">{r.material}</td>
                        <td className="py-1 font-mono text-right font-bold">{r.ac}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-[10px] uppercase text-[#57534E] dark:text-[#94A3B8]">
                      <th className="pb-1">Tamanho</th>
                      <th className="pb-1">Frágil</th>
                      <th className="pb-1">Resiliente</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFEDE7] dark:divide-[#232A37]">
                    {COMPENDIUM.glossary.objectHp.map((r) => (
                      <tr key={r.size}>
                        <td className="py-1">{r.size}</td>
                        <td className="py-1 font-mono">{r.fragile}</td>
                        <td className="py-1 font-mono">{r.resilient}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TableCard>

            <TableCard title="Tipos de Dano">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-xs">
                {COMPENDIUM.glossary.damageTypes.map((r) => (
                  <div key={r.type} className="flex justify-between gap-2 py-0.5 border-b border-[#EFEDE7] dark:border-[#232A37]">
                    <span className="font-semibold">{r.type}</span>
                    <span className="text-[#57534E] dark:text-[#94A3B8] text-right truncate">{r.examples}</span>
                  </div>
                ))}
              </div>
            </TableCard>

            <TableCard title="Siglas & Abreviações">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-xs">
                {COMPENDIUM.glossary.abbreviations.map((r) => (
                  <div key={r.abbr} className="py-0.5 border-b border-[#EFEDE7] dark:border-[#232A37]">
                    <span className="font-mono font-bold text-[#7F1D1D] dark:text-[#F87171] mr-2">{r.abbr}</span>
                    <span className="text-[#57534E] dark:text-[#94A3B8]">{r.meaning}</span>
                  </div>
                ))}
              </div>
            </TableCard>

            <TableCard title="Bugigangas Aleatórias (d100)">
              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[#57534E] dark:text-[#94A3B8]">
                    {COMPENDIUM.trinkets100.length} bugigangas aleatórias
                  </span>
                  <button
                    type="button"
                    onClick={rollTrinket}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-medium cursor-pointer"
                  >
                    <Dices className="w-3.5 h-3.5" />
                    Rolar 1d100
                  </button>
                </div>
                {trinketResult && (
                  <div className="p-3 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B]">
                    <span className="font-mono font-bold text-[#7F1D1D] dark:text-[#F87171] mr-2">
                      #{trinketResult.roll}
                    </span>
                    <span className="text-[#1C1917] dark:text-[#E2E8F0]">{trinketResult.text}</span>
                  </div>
                )}
              </div>
            </TableCard>

            <TableCard title="XP por Nível & Bônus de Proficiência">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono tabular-nums">
                {COMPENDIUM.xpByLevel.map((r) => (
                  <div
                    key={r.level}
                    className={`px-2 py-1 rounded border flex items-center justify-between ${
                      r.level === character.level
                        ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#FAF5F5] dark:bg-[#2A191B]'
                        : 'border-[#EFEDE7] dark:border-[#232A37]'
                    }`}
                  >
                    <span>Nv.{r.level}</span>
                    <span className="text-[#57534E] dark:text-[#94A3B8]">+{r.proficiency}</span>
                    <span className="text-[10px] text-[#78716C] dark:text-[#64748B]">
                      {r.xp.toLocaleString('pt-BR')}
                    </span>
                  </div>
                ))}
              </div>
            </TableCard>

            <TableCard title="Montarias, Arreios e Veículos de Tração">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs tabular-nums">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-[10px] uppercase text-[#57534E] dark:text-[#94A3B8]">
                      <th className="pb-1">Montaria</th>
                      <th className="pb-1">Carga</th>
                      <th className="pb-1 text-right">Custo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFEDE7] dark:divide-[#232A37]">
                    {COMPENDIUM.mountsTable.map((r) => (
                      <tr key={r.name}>
                        <td className="py-1 font-medium">{r.name}</td>
                        <td className="py-1 font-mono">{r.capacity}</td>
                        <td className="py-1 font-mono text-right">{r.cost}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-[10px] uppercase text-[#57534E] dark:text-[#94A3B8]">
                      <th className="pb-1">Arreio / Tração</th>
                      <th className="pb-1">Peso</th>
                      <th className="pb-1 text-right">Custo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFEDE7] dark:divide-[#232A37]">
                    {COMPENDIUM.tackAndDrawnVehicles.map((r) => (
                      <tr key={r.name}>
                        <td className="py-1 font-medium">{r.name}</td>
                        <td className="py-1 font-mono">{r.weight}</td>
                        <td className="py-1 font-mono text-right">{r.cost}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TableCard>

            <TableCard title="Veículos Aéreos e Aquáticos">
              <div className="overflow-x-auto">
                <table className="w-full text-[11px] text-left tabular-nums">
                  <thead>
                    <tr className="text-[10px] uppercase text-[#57534E] dark:text-[#94A3B8] border-b border-[#EFEDE7] dark:border-[#232A37]">
                      <th className="pb-1 pr-2">Embarcação</th>
                      <th className="pb-1 pr-2">Desl.</th>
                      <th className="pb-1 pr-2">Trip./Pass.</th>
                      <th className="pb-1 pr-2">CA/PV</th>
                      <th className="pb-1 pr-2">Limiar</th>
                      <th className="pb-1 text-right">Custo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFEDE7] dark:divide-[#232A37]">
                    {COMPENDIUM.airAndWaterVehicles.map((v) => (
                      <tr key={v.name}>
                        <td className="py-1 pr-2 font-medium whitespace-nowrap">{v.name}</td>
                        <td className="py-1 pr-2 font-mono whitespace-nowrap">{v.speed}</td>
                        <td className="py-1 pr-2 font-mono whitespace-nowrap">
                          {v.crew} / {v.passengers}
                        </td>
                        <td className="py-1 pr-2 font-mono whitespace-nowrap">
                          {v.ac} / {v.hp}
                        </td>
                        <td className="py-1 pr-2 font-mono text-center">{v.damageThreshold}</td>
                        <td className="py-1 font-mono text-right whitespace-nowrap">{v.cost}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TableCard>

            <TableCard title="Estilo de Vida & Serviços">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs tabular-nums">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-[10px] uppercase text-[#57534E] dark:text-[#94A3B8]">
                      <th className="pb-1">Estilo de Vida</th>
                      <th className="pb-1 text-right">Custo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFEDE7] dark:divide-[#232A37]">
                    {COMPENDIUM.lifestyleExpenses.map((r) => (
                      <tr key={r.name}>
                        <td className="py-1 font-medium">{r.name}</td>
                        <td className="py-1 font-mono text-right">{r.cost}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-[10px] uppercase text-[#57534E] dark:text-[#94A3B8]">
                      <th className="pb-1">Viagem / Trabalhadores</th>
                      <th className="pb-1 text-right">Custo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFEDE7] dark:divide-[#232A37]">
                    {COMPENDIUM.travelAndHirelingServices.map((r) => (
                      <tr key={r.service}>
                        <td className="py-1 pr-2">{r.service}</td>
                        <td className="py-1 font-mono text-right whitespace-nowrap">{r.cost}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TableCard>

            <TableCard title="Serviços de Conjuração & Pergaminhos">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs tabular-nums">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-[10px] uppercase text-[#57534E] dark:text-[#94A3B8]">
                      <th className="pb-1">Serviço</th>
                      <th className="pb-1">Local</th>
                      <th className="pb-1 text-right">Custo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFEDE7] dark:divide-[#232A37]">
                    {COMPENDIUM.spellcastingServices.map((r) => (
                      <tr key={r.circle}>
                        <td className="py-1 font-mono font-medium">{r.circle}</td>
                        <td className="py-1 text-[11px] text-[#57534E] dark:text-[#94A3B8]">{r.availability}</td>
                        <td className="py-1 font-mono text-right whitespace-nowrap">{r.cost}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-[10px] uppercase text-[#57534E] dark:text-[#94A3B8]">
                      <th className="pb-1">Pergaminho</th>
                      <th className="pb-1">Tempo</th>
                      <th className="pb-1 text-right">Custo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFEDE7] dark:divide-[#232A37]">
                    {COMPENDIUM.scrollCraftingCosts.map((r) => (
                      <tr key={r.circle}>
                        <td className="py-1 font-mono font-medium">{r.circle}</td>
                        <td className="py-1 font-mono">{r.time}</td>
                        <td className="py-1 font-mono text-right whitespace-nowrap">{r.cost}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </TableCard>
          </div>
        </section>
      )}
    </div>
  );
}

function TableCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="theme-card-framed-panel bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl p-4 space-y-2.5">
      <h3 className="text-xs font-bold uppercase tracking-wider text-[#1C1917] dark:text-[#F1F5F9]">
        {title}
      </h3>
      {children}
    </div>
  );
}
