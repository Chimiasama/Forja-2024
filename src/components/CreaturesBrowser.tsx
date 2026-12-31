import { useEffect, useMemo, useState } from 'react';
import { Search, X, Expand } from 'lucide-react';
import { AbilityKey, Character, CreatureStatBlock, CreatureTag } from '../types/dnd2024';
import { COMPENDIUM } from '../data';
import { matchesSearch } from '../utils/search';
import { getCreatureArt } from '../utils/creatureArt';

type CreatureRoleFilter = 'all' | 'eligible_wildshape' | CreatureTag;
type CrFilter = 'all' | '0' | '1/8' | '1/4' | '1/2' | '1' | '4';
type MoveFilter = 'all' | 'fly' | 'swim' | 'climb' | 'burrow';

const ABILITY_ORDER: { key: AbilityKey; label: string }[] = [
  { key: 'str', label: 'FOR' },
  { key: 'dex', label: 'DES' },
  { key: 'con', label: 'CON' },
  { key: 'int', label: 'INT' },
  { key: 'wis', label: 'SAB' },
  { key: 'cha', label: 'CAR' },
];

const ROLE_LABELS: Record<CreatureTag, string> = {
  wildshape: 'Forma Selvagem',
  familiar: 'Familiar',
  pact_familiar: 'Pacto da Corrente',
  mount: 'Montaria',
  undead: 'Morto-Vivo',
};

function fmtSigned(n: number): string {
  return n >= 0 ? `+${n}` : `−${Math.abs(n)}`;
}

interface WildShapeInfo {
  druidLevel: number;
  isMoonDruid: boolean;
  maxCr: number;
  maxCrLabel: string;
  canFly: boolean;
  knownForms: number;
}

function getDruidWildShapeInfo(character?: Character): WildShapeInfo | null {
  if (!character) return null;
  let druidLevel = 0;
  let druidSubclassId: string | undefined;

  if (character.multiclass && character.multiclass.length > 0) {
    const mcEntry = character.multiclass.find((m) => m.classId === 'druida');
    if (mcEntry) {
      druidLevel = mcEntry.level;
      druidSubclassId = mcEntry.subclassId;
    } else if (character.classId === 'druida') {
      const mcTotal = character.multiclass.reduce((acc, m) => acc + m.level, 0);
      druidLevel = Math.max(0, character.level - mcTotal);
      druidSubclassId = character.subclassId;
    }
  } else if (character.classId === 'druida') {
    druidLevel = character.level;
    druidSubclassId = character.subclassId;
  }

  if (druidLevel < 2) return null;

  const lvl = druidLevel;
  const isMoonDruid = druidSubclassId === 'circulo-da-lua' && lvl >= 3;
  const canFly = lvl >= 8;
  const knownForms = lvl >= 8 ? 8 : lvl >= 4 ? 6 : 4;

  let maxCr = 0.25;
  let maxCrLabel = '1/4';
  if (isMoonDruid) {
    const moonCr = Math.max(1, Math.floor(lvl / 3));
    maxCr = moonCr;
    maxCrLabel = String(moonCr);
  } else if (lvl >= 8) {
    maxCr = 1;
    maxCrLabel = '1';
  } else if (lvl >= 4) {
    maxCr = 0.5;
    maxCrLabel = '1/2';
  }

  return {
    druidLevel: lvl,
    isMoonDruid,
    maxCr,
    maxCrLabel,
    canFly,
    knownForms,
  };
}

function isWildShapeEligible(creature: CreatureStatBlock, info: WildShapeInfo): boolean {
  if (!creature.tags.includes('wildshape')) return false;
  if (creature.crNumeric > info.maxCr) return false;
  if (creature.hasFly && !info.canFly) return false;
  return true;
}

interface CreaturesBrowserProps {
  character?: Character;
}

export function CreaturesBrowser({ character }: CreaturesBrowserProps) {
  const wildShape = useMemo(() => getDruidWildShapeInfo(character), [character]);
  const [query, setQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<CreatureRoleFilter>('all');
  const [crFilter, setCrFilter] = useState<CrFilter>('all');
  const [moveFilter, setMoveFilter] = useState<MoveFilter>('all');
  const [selectedId, setSelectedId] = useState<string>(COMPENDIUM.creatures[0]?.id ?? '');

  const filtered = useMemo(() => {
    const q = query.trim();
    return COMPENDIUM.creatures.filter((c) => {
      if (roleFilter === 'eligible_wildshape') {
        if (!wildShape || !isWildShapeEligible(c, wildShape)) return false;
      } else if (roleFilter !== 'all' && !c.tags.includes(roleFilter)) {
        return false;
      }
      if (crFilter !== 'all' && c.cr !== crFilter) return false;
      if (moveFilter === 'fly' && !c.hasFly) return false;
      if (moveFilter === 'swim' && !c.hasSwim) return false;
      if (moveFilter === 'climb' && !c.hasClimb) return false;
      if (moveFilter === 'burrow' && !c.hasBurrow) return false;
      if (!q) return true;
      return matchesSearch(
        q,
        c.name,
        ...(c.aliases ?? []),
        c.creatureType,
        c.size,
        c.speed,
        c.senses,
        c.skills,
        c.resistances,
        c.immunities,
        ...(c.traits ?? []).flatMap((t) => [t.name, t.description]),
        ...c.actions.flatMap((a) => [a.name, a.description]),
        ...(c.bonusActions ?? []).flatMap((a) => [a.name, a.description]),
        ...(c.reactions ?? []).flatMap((r) => [r.name, r.description])
      );
    });
  }, [query, roleFilter, crFilter, moveFilter, wildShape]);

  const activeCreature =
    filtered.find((c) => c.id === selectedId) ?? filtered[0] ?? null;

  return (
    <div className="space-y-4">
      {wildShape && (
        <div className="p-3.5 rounded-xl border border-[#7F1D1D]/30 dark:border-[#DC4C46]/40 bg-[#FAF5F5] dark:bg-[#2A191B]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <div className="space-y-0.5">
            <p className="font-semibold text-[#1C1917] dark:text-[#F8FAFC]">
              Forma Selvagem ativa para {character?.name || 'Druida'} (Druida Nv. {wildShape.druidLevel}
              {wildShape.isMoonDruid ? ' · Círculo da Lua' : ''})
            </p>
            <p className="text-[#57534E] dark:text-[#CBD5E1]">
              ND máx.: <strong className="font-mono">{wildShape.maxCrLabel}</strong> · Formas conhecidas:{' '}
              <strong className="font-mono">{wildShape.knownForms}</strong> · Deslocamento de Voo:{' '}
              <strong>{wildShape.canFly ? 'Liberado' : 'Bloqueado (Nv. 8)'}</strong>
              {wildShape.isMoonDruid
                ? ` · PV Temp. = ${wildShape.druidLevel * 3} (3× nível) e CA mín. 13 + SAB`
                : ` · PV Temp. = ${wildShape.druidLevel} (nível de Druida)`}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setRoleFilter((cur) => (cur === 'eligible_wildshape' ? 'all' : 'eligible_wildshape'))
            }
            className={`px-3 py-1.5 rounded-lg text-xs font-medium shrink-0 cursor-pointer transition-colors ${
              roleFilter === 'eligible_wildshape'
                ? 'bg-[#7F1D1D] dark:bg-[#B8322E] text-white'
                : 'border border-[#7F1D1D]/40 dark:border-[#DC4C46]/60 text-[#7F1D1D] dark:text-[#FCA5A5] hover:bg-[#7F1D1D]/10'
            }`}
          >
            {roleFilter === 'eligible_wildshape'
              ? 'Mostrando elegíveis'
              : 'Filtrar elegíveis p/ Forma Selvagem'}
          </button>
        </div>
      )}

      {/* Filtros */}
      <div className="flex flex-col lg:flex-row lg:items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar criatura, traço, ataque ou sentido..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#161A22] text-sm focus:border-[#9B2C2C] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as CreatureRoleFilter)}
            aria-label="Filtrar por uso"
            className="px-2.5 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#161A22]"
          >
            <option value="all">Todas as categorias ({COMPENDIUM.creatures.length})</option>
            {wildShape && <option value="eligible_wildshape">Elegíveis na Forma Selvagem</option>}
            <option value="wildshape">Feras / Forma Selvagem &amp; Polimorfia</option>
            <option value="familiar">Familiares (ND 0)</option>
            <option value="pact_familiar">Familiares (Pacto da Corrente)</option>
            <option value="mount">Montarias</option>
            <option value="undead">Mortos-Vivos (Animar Mortos)</option>
          </select>

          <select
            value={crFilter}
            onChange={(e) => setCrFilter(e.target.value as CrFilter)}
            aria-label="Filtrar por Nível de Desafio"
            className="px-2.5 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#161A22] font-mono"
          >
            <option value="all">ND: Todos</option>
            <option value="0">ND 0</option>
            <option value="1/8">ND 1/8</option>
            <option value="1/4">ND 1/4</option>
            <option value="1/2">ND 1/2</option>
            <option value="1">ND 1</option>
            <option value="4">ND 4</option>
          </select>

          <select
            value={moveFilter}
            onChange={(e) => setMoveFilter(e.target.value as MoveFilter)}
            aria-label="Filtrar por deslocamento"
            className="px-2.5 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#161A22]"
          >
            <option value="all">Deslocamento: Todos</option>
            <option value="fly">Com Voo</option>
            <option value="swim">Com Natação</option>
            <option value="climb">Com Escalada</option>
            <option value="burrow">Com Escavação</option>
          </select>
        </div>
      </div>

      {/* Lista + Ficha da Criatura */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <aside className="lg:col-span-4 theme-card-framed-flush bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl overflow-hidden lg:sticky lg:top-20">
          <div className="px-3.5 py-2.5 border-b border-[#E5E2DA] dark:border-[#262D3B] text-[11px] font-bold uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8] bg-[#FAF9F6] dark:bg-[#12161D] flex items-center justify-between">
            <span>Criaturas</span>
            <span className="font-mono">{filtered.length}</span>
          </div>
          {filtered.length === 0 ? (
            <p className="p-6 text-center text-xs text-[#57534E] dark:text-[#94A3B8]">
              Nenhuma criatura corresponde aos filtros.
            </p>
          ) : (
            <div className="divide-y divide-[#EFEDE7] dark:divide-[#232A37] max-h-[65vh] overflow-y-auto slim-scroll">
              {filtered.map((c) => {
                const active = activeCreature?.id === c.id;
                const eligible = wildShape ? isWildShapeEligible(c, wildShape) : false;
                const art = getCreatureArt(c.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedId(c.id)}
                    className={`w-full px-3 py-2 text-left flex items-center gap-2.5 text-xs cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#F9F0F0] dark:bg-[#2A191B] text-[#7F1D1D] dark:text-[#FCA5A5] font-semibold'
                        : 'text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#FAF9F6] dark:hover:bg-[#1C212C]'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 bg-[#F2EFE9] dark:bg-[#1F2533] border border-[#E5E2DA] dark:border-[#2B3342] flex items-center justify-center">
                      {art ? (
                        <img
                          src={art}
                          alt={c.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <span className="font-display text-sm font-bold text-[#78716C] dark:text-[#64748B] select-none">
                          {c.name.slice(0, 1).toUpperCase()}
                        </span>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="block truncate">{c.name}</span>
                      <span className="block text-[10px] font-normal text-[#78716C] dark:text-[#94A3B8] truncate">
                        {c.creatureType} {c.size}
                        {eligible ? ' · Elegível' : ''}
                      </span>
                    </div>
                    <span className="font-mono tabular-nums text-[11px] shrink-0 text-[#57534E] dark:text-[#94A3B8]">
                      ND {c.cr}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </aside>

        <section className="lg:col-span-8 theme-card-framed-sheet bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl p-5 sm:p-6">
          {activeCreature ? (
            <CreatureStatBlockCard creature={activeCreature} />
          ) : (
            <p className="text-sm text-[#57534E] dark:text-[#94A3B8] py-8 text-center">
              Selecione uma criatura para ver o bloco de estatísticas completo.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}

function CreatureStatBlockCard({ creature }: { creature: CreatureStatBlock }) {
  const art = getCreatureArt(creature.id);
  const [imgFailed, setImgFailed] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);

  useEffect(() => {
    setImgFailed(false);
    setZoomOpen(false);
  }, [creature.id]);

  useEffect(() => {
    if (!zoomOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomOpen]);

  const showArt = Boolean(art && !imgFailed);

  return (
    <article className="space-y-5">
      <div className={`grid gap-5 items-stretch ${showArt ? 'grid-cols-1 md:grid-cols-12' : 'grid-cols-1'}`}>
        <div className={`flex flex-col justify-between gap-4 ${showArt ? 'md:col-span-7' : ''}`}>
          <header className="border-b border-[#E2DED5] dark:border-[#262D3B] pb-3.5 space-y-1.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1917] dark:text-[#F8FAFC] text-balance">
                {creature.name}
              </h2>
            </div>
            <p className="text-xs italic text-[#57534E] dark:text-[#CBD5E1]">
              {creature.creatureType} {creature.size}, {creature.alignment}
            </p>
            {creature.tags.length > 0 && (
              <p className="text-[11px] font-medium text-[#7F1D1D] dark:text-[#F87171]">
                {creature.tags.map((tag) => ROLE_LABELS[tag]).join(' · ')}
              </p>
            )}
          </header>

          {/* Linha de combate principal */}
          <div className="grid grid-cols-2 gap-2.5 text-xs tabular-nums">
            <div className="p-3 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B]">
              <span className="block text-[10px] uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
                Classe de Armadura
              </span>
              <strong className="font-mono text-lg text-[#1C1917] dark:text-white">
                {creature.ac}
              </strong>
            </div>
            <div className="p-3 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B]">
              <span className="block text-[10px] uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
                Pontos de Vida
              </span>
              <strong className="font-mono text-lg text-[#1C1917] dark:text-white">
                {creature.hp}
              </strong>{' '}
              <span className="font-mono text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                ({creature.hpFormula})
              </span>
            </div>
            <div className="p-3 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B]">
              <span className="block text-[10px] uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
                Iniciativa
              </span>
              <strong className="font-mono text-lg text-[#1C1917] dark:text-white">
                {fmtSigned(creature.initiativeMod)}
              </strong>{' '}
              <span className="font-mono text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                ({creature.initiativeScore})
              </span>
            </div>
            <div className="p-3 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B]">
              <span className="block text-[10px] uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
                Deslocamento
              </span>
              <strong className="text-xs text-[#1C1917] dark:text-white leading-snug block mt-0.5">
                {creature.speed}
              </strong>
            </div>
          </div>
        </div>

        {showArt && (
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              aria-label={`Ampliar ilustração de ${creature.name}`}
              className="group relative w-full h-full min-h-[220px] aspect-[4/3] md:aspect-auto rounded-xl overflow-hidden border border-[#E5E2DA] dark:border-[#262D3B] bg-[#1C1917] cursor-zoom-in block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B2C2C]"
            >
              <img
                src={art}
                alt={`Ilustração de ${creature.name}`}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="pointer-events-none absolute right-2.5 bottom-2.5 w-8 h-8 rounded-lg bg-black/55 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Expand className="w-4 h-4" />
              </span>
            </button>
          </div>
        )}
      </div>

      {zoomOpen && showArt && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Ilustração ampliada de ${creature.name}`}
          onClick={() => setZoomOpen(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs p-4 sm:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full rounded-xl overflow-hidden bg-[#12161D] border border-white/15 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setZoomOpen(false)}
              aria-label="Fechar visualização ampliada"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-lg bg-black/65 hover:bg-black/85 text-white flex items-center justify-center cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={art}
              alt={`Ilustração ampliada de ${creature.name}`}
              referrerPolicy="no-referrer"
              className="w-full h-auto max-h-[82vh] object-contain bg-[#0E1117]"
            />
            <div className="px-4 py-3 border-t border-white/10 flex items-baseline justify-between gap-2 text-white">
              <span className="font-display text-lg font-bold">{creature.name}</span>
              <span className="text-xs text-white/70">
                {creature.creatureType} {creature.size} · ND {creature.cr}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Grade de 6 Atributos (Valor / Mod / SG) */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 tabular-nums">
        {ABILITY_ORDER.map(({ key, label }) => {
          const stat = creature.abilities[key];
          const hasSaveProf = stat.save !== stat.mod;
          return (
            <div
              key={key}
              className="p-2.5 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] text-center space-y-1"
            >
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#7F1D1D] dark:text-[#F87171]">
                {label}
              </span>
              <div className="font-mono text-base font-bold text-[#1C1917] dark:text-white">
                {stat.score}
              </div>
              <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono text-[#57534E] dark:text-[#94A3B8]">
                <span>Mod {fmtSigned(stat.mod)}</span>
              </div>
              <div
                className={`text-[10px] font-mono ${
                  hasSaveProf
                    ? 'font-bold text-[#7F1D1D] dark:text-[#FCA5A5]'
                    : 'text-[#78716C] dark:text-[#64748B]'
                }`}
              >
                SG {fmtSigned(stat.save)}
              </div>
            </div>
          );
        })}
      </div>

      {/* Propriedades */}
      <div className="p-3.5 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] text-xs space-y-1">
        {creature.skills && (
          <p>
            <strong className="text-[#1C1917] dark:text-white">Perícias:</strong>{' '}
            <span className="text-[#57534E] dark:text-[#CBD5E1]">{creature.skills}</span>
          </p>
        )}
        {creature.vulnerabilities && (
          <p>
            <strong className="text-[#1C1917] dark:text-white">Vulnerabilidades:</strong>{' '}
            <span className="text-[#57534E] dark:text-[#CBD5E1]">{creature.vulnerabilities}</span>
          </p>
        )}
        {creature.resistances && (
          <p>
            <strong className="text-[#1C1917] dark:text-white">Resistências:</strong>{' '}
            <span className="text-[#57534E] dark:text-[#CBD5E1]">{creature.resistances}</span>
          </p>
        )}
        {creature.immunities && (
          <p>
            <strong className="text-[#1C1917] dark:text-white">Imunidades:</strong>{' '}
            <span className="text-[#57534E] dark:text-[#CBD5E1]">{creature.immunities}</span>
          </p>
        )}
        {creature.equipment && (
          <p>
            <strong className="text-[#1C1917] dark:text-white">Equipamento:</strong>{' '}
            <span className="text-[#57534E] dark:text-[#CBD5E1]">{creature.equipment}</span>
          </p>
        )}
        <p>
          <strong className="text-[#1C1917] dark:text-white">Sentidos:</strong>{' '}
          <span className="text-[#57534E] dark:text-[#CBD5E1]">{creature.senses}</span>
        </p>
        <p>
          <strong className="text-[#1C1917] dark:text-white">Idiomas:</strong>{' '}
          <span className="text-[#57534E] dark:text-[#CBD5E1]">{creature.languages}</span>
        </p>
        <p className="font-mono tabular-nums">
          <strong className="font-sans text-[#1C1917] dark:text-white">ND:</strong>{' '}
          <span className="text-[#7F1D1D] dark:text-[#F87171] font-bold">{creature.cr}</span>{' '}
          <span className="text-[#57534E] dark:text-[#94A3B8]">
            (XP {creature.xp.toLocaleString('pt-BR')}; BP +{creature.pb})
          </span>
        </p>
      </div>

      {/* Traços */}
      {creature.traits && creature.traits.length > 0 && (
        <section className="space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#7F1D1D] dark:text-[#F87171] border-b border-[#EFEDE7] dark:border-[#232A37] pb-1">
            Traços
          </h3>
          <div className="space-y-2 text-xs leading-relaxed">
            {creature.traits.map((t) => (
              <p key={t.name} className="text-[#57534E] dark:text-[#CBD5E1] whitespace-pre-line">
                <strong className="text-[#1C1917] dark:text-[#F1F5F9]">{t.name}.</strong>{' '}
                {t.description}
              </p>
            ))}
          </div>
        </section>
      )}

      {/* Ações */}
      <section className="space-y-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#7F1D1D] dark:text-[#F87171] border-b border-[#EFEDE7] dark:border-[#232A37] pb-1">
          Ações
        </h3>
        <div className="space-y-2 text-xs leading-relaxed">
          {creature.actions.map((a) => (
            <p key={a.name} className="text-[#57534E] dark:text-[#CBD5E1] whitespace-pre-line">
              <strong className="text-[#1C1917] dark:text-[#F1F5F9]">{a.name}.</strong>{' '}
              {a.description}
            </p>
          ))}
        </div>
      </section>

      {/* Ações Bônus */}
      {creature.bonusActions && creature.bonusActions.length > 0 && (
        <section className="space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#7F1D1D] dark:text-[#F87171] border-b border-[#EFEDE7] dark:border-[#232A37] pb-1">
            Ações Bônus
          </h3>
          <div className="space-y-2 text-xs leading-relaxed">
            {creature.bonusActions.map((a) => (
              <p key={a.name} className="text-[#57534E] dark:text-[#CBD5E1] whitespace-pre-line">
                <strong className="text-[#1C1917] dark:text-[#F1F5F9]">{a.name}.</strong>{' '}
                {a.description}
              </p>
            ))}
          </div>
        </section>
      )}

      {/* Reações */}
      {creature.reactions && creature.reactions.length > 0 && (
        <section className="space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#7F1D1D] dark:text-[#F87171] border-b border-[#EFEDE7] dark:border-[#232A37] pb-1">
            Reações
          </h3>
          <div className="space-y-2 text-xs leading-relaxed">
            {creature.reactions.map((r) => (
              <p key={r.name} className="text-[#57534E] dark:text-[#CBD5E1] whitespace-pre-line">
                <strong className="text-[#1C1917] dark:text-[#F1F5F9]">{r.name}.</strong>{' '}
                {r.description}
              </p>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
