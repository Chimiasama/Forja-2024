import { useMemo, useState } from 'react';
import { BookOpen, ChevronDown, ChevronRight, Lock, Plus, Search, Sparkles, X } from 'lucide-react';
import {
  Character,
  CharacterClass,
  ComputedCharacter,
  Spell,
} from '../../types/dnd2024';
import { SourceBadge } from '../SourceBadge';
import { SourceBookId, isSourceEnabled } from '../../data/sources';
import { COMPENDIUM } from '../../data';
import {
  SpellSourceQuota,
  getSpellSourceQuotas,
  resolveSpellSourceSelections,
  spellMatchesQuota,
} from '../../rules/spellSources';
import { useBackHandler } from '../../hooks/useBackButton';

interface WizardSpellsStepProps {
  character: Character;
  computed: ComputedCharacter;
  cls?: CharacterClass;
  isSpellcaster: boolean;
  spellsCatalog: Spell[] | null;
  enabledSources: SourceBookId[];
  onPickSpellForSource: (
    sourceId: string,
    kind: 'cantrip' | 'spell',
    newSpellId: string,
    currentSpellId?: string
  ) => void;
  onRemoveSpellFromSource: (
    sourceId: string,
    kind: 'cantrip' | 'spell',
    spellId: string
  ) => void;
  onOpenSpellPreview?: () => void;
  focusSourceId?: string;
  focusKind?: 'cantrip' | 'spell';
  hideIntro?: boolean;
}

type PickerState = {
  sourceId: string;
  kind: 'cantrip' | 'spell';
  slotIndex: number;
  currentSpellId?: string;
} | null;

export function WizardSpellsStep({
  character,
  computed,
  cls,
  isSpellcaster,
  spellsCatalog,
  enabledSources,
  onPickSpellForSource,
  onRemoveSpellFromSource,
  onOpenSpellPreview,
  focusSourceId,
  focusKind,
  hideIntro = false,
}: WizardSpellsStepProps) {
  const [picker, setPicker] = useState<PickerState>(null);
  const [pickerSearch, setPickerSearch] = useState('');
  const [expandedCircles, setExpandedCircles] = useState<Record<number, boolean>>({});
  const [detailSpell, setDetailSpell] = useState<Spell | null>(null);
  useBackHandler(Boolean(picker), () => setPicker(null));
  useBackHandler(Boolean(detailSpell), () => setDetailSpell(null));

  const quotas = useMemo(
    () => getSpellSourceQuotas(character, computed),
    [character, computed]
  );

  const sourceSelections = useMemo(
    () => resolveSpellSourceSelections(character, quotas, spellsCatalog ?? []),
    [character, quotas, spellsCatalog]
  );

  const hasMagicInitiate = quotas.some((q) => q.kind === 'feat');
  const canPickSpells = quotas.length > 0;

  const spellById = useMemo(() => {
    const map = new Map<string, Spell>();
    for (const sp of spellsCatalog ?? []) map.set(sp.id, sp);
    return map;
  }, [spellsCatalog]);

  const activeQuota: SpellSourceQuota | undefined = picker
    ? quotas.find((q) => q.id === picker.sourceId)
    : undefined;

  const activePickerOptions = useMemo(() => {
    if (!picker || !activeQuota) return [];
    const currentBucket = sourceSelections[activeQuota.id] ?? { cantripIds: [], spellIds: [] };
    const selectedInSource =
      picker.kind === 'cantrip' ? currentBucket.cantripIds : currentBucket.spellIds;
    const q = pickerSearch.trim().toLowerCase();

    return (spellsCatalog ?? [])
      .filter((sp) => {
        if (!spellMatchesQuota(sp, activeQuota, picker.kind)) return false;
        if (!selectedInSource.includes(sp.id) && !isSourceEnabled(sp.source, enabledSources)) {
          return false;
        }
        if (!q) return true;
        return (
          sp.name.toLowerCase().includes(q) ||
          sp.summary.toLowerCase().includes(q) ||
          sp.description.toLowerCase().includes(q) ||
          (sp.components.m ?? '').toLowerCase().includes(q)
        );
      })
      .sort((a, b) => a.level - b.level || a.name.localeCompare(b.name, 'pt-BR'));
  }, [picker, activeQuota, sourceSelections, pickerSearch, spellsCatalog, enabledSources]);

  const openPicker = (next: PickerState) => {
    setPickerSearch('');
    if (next?.currentSpellId) {
      const currentSp = spellById.get(next.currentSpellId);
      setExpandedCircles(currentSp ? { [currentSp.level]: true } : {});
    } else {
      setExpandedCircles({});
    }
    setPicker(next);
  };

  const toggleCircle = (circle: number) => {
    setExpandedCircles((prev) => ({ ...prev, [circle]: !prev[circle] }));
  };

  const circleGroups = useMemo(() => {
    if (!picker || picker.kind !== 'spell') return null;
    const map = new Map<number, Spell[]>();
    for (const sp of activePickerOptions) {
      const list = map.get(sp.level);
      if (list) list.push(sp);
      else map.set(sp.level, [sp]);
    }
    const entries = Array.from(map.entries())
      .sort(([a], [b]) => a - b)
      .map(([level, spells]) => ({ level, spells }));
    return entries.length > 1 ? entries : null;
  }, [picker, activePickerOptions]);

  const handlePickIntoSlot = (
    sourceId: string,
    kind: 'cantrip' | 'spell',
    newSpellId: string,
    currentSpellId?: string
  ) => {
    onPickSpellForSource(sourceId, kind, newSpellId, currentSpellId);
    setPicker(null);
  };

  const allSelectedElsewhere = useMemo(() => {
    if (!picker) return new Set<string>();
    const set = new Set<string>();
    for (const q of quotas) {
      const bucket = sourceSelections[q.id];
      if (!bucket) continue;
      const list = picker.kind === 'cantrip' ? bucket.cantripIds : bucket.spellIds;
      for (const id of list) {
        if (q.id === picker.sourceId && id === picker.currentSpellId) continue;
        set.add(id);
      }
    }
    return set;
  }, [picker, quotas, sourceSelections]);

  const renderSlotGrid = (
    quota: SpellSourceQuota,
    kind: 'cantrip' | 'spell',
    selectedIds: string[],
    maxCount: number
  ) => {
    const isCantrip = kind === 'cantrip';
    return (
      <div className="space-y-2">
        <div className="flex items-baseline justify-between border-b border-[#EFEDE7] dark:border-[#232A37] pb-1 text-xs">
          <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
            {isCantrip
              ? `Truques (${quota.shortLabel})`
              : quota.maxSpellCircle > 1
                ? `Magias preparadas até ${quota.maxSpellCircle}º círculo (${quota.shortLabel})`
                : `Magias de 1º círculo (${quota.shortLabel})`}
          </span>
          <span className="font-mono text-[#57534E] dark:text-[#94A3B8]">
            {selectedIds.length} / {maxCount}
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {Array.from({ length: maxCount }).map((_, idx) => {
            const spellId = selectedIds[idx];
            const sp = spellId ? spellById.get(spellId) : undefined;
            if (!sp) {
              return (
                <button
                  key={`${quota.id}-${kind}-empty-${idx}`}
                  type="button"
                  onClick={() => openPicker({ sourceId: quota.id, kind, slotIndex: idx })}
                  className="p-3 rounded-xl border border-dashed border-[#C7BFB1] dark:border-[#333C4F] bg-[#FAF9F6] dark:bg-[#12161D] hover:border-[#7F1D1D] dark:hover:border-[#DC4C46] text-left flex items-center justify-between gap-2 transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2 text-xs font-medium text-[#57534E] dark:text-[#94A3B8]">
                    <Plus className="w-4 h-4 text-[#7F1D1D] dark:text-[#FCA5A5]" />
                    {isCantrip
                      ? `Truque ${idx + 1}`
                      : quota.maxSpellCircle > 1
                        ? `Magia ${idx + 1} (até ${quota.maxSpellCircle}º)`
                        : `Magia ${idx + 1} (1º)`}{' '}
                    de {quota.shortLabel} — toque para escolher
                  </span>
                </button>
              );
            }
            return (
              <div
                key={`${quota.id}-${kind}-${sp.id}`}
                className="p-3 rounded-xl border border-[#7F1D1D]/50 dark:border-[#DC4C46]/50 bg-[#F9F0F0] dark:bg-[#2A191B] space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      openPicker({
                        sourceId: quota.id,
                        kind,
                        slotIndex: idx,
                        currentSpellId: sp.id,
                      })
                    }
                    className="text-left min-w-0 flex-1 cursor-pointer"
                  >
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-bold text-xs text-[#1C1917] dark:text-[#F8FAFC]">
                        {sp.name}
                      </span>
                      <SourceBadge source={sp.source} hideCore />
                    </div>
                    <p className="text-[10px] text-[#57534E] dark:text-[#94A3B8]">
                      {sp.level > 0 ? `${sp.level}º círculo · ` : ''}{quota.shortLabel} · {sp.school} · {sp.castingTime}
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveSpellFromSource(quota.id, kind, sp.id)}
                    aria-label={`Remover ${sp.name}`}
                    title="Remover magia"
                    className="p-1 rounded-md text-[#57534E] dark:text-[#CBD5E1] hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] text-[#57534E] dark:text-[#CBD5E1] line-clamp-2 flex-1">
                    {sp.summary}
                  </p>
                  <button
                    type="button"
                    onClick={() => setDetailSpell(sp)}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-[#DCD7CD] dark:border-[#333C4F] bg-white/80 dark:bg-[#161A22] text-[10px] font-medium text-[#7F1D1D] dark:text-[#FCA5A5] shrink-0 cursor-pointer"
                  >
                    <BookOpen className="w-3 h-3" />
                    Ver mais
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-5">
      {!hideIntro && (
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-[#57534E] dark:text-[#CBD5E1]">
          {isSpellcaster
            ? `Cada fonte de magia possui sua própria lista e cota (regras oficiais D&D 2024). Toque em um espaço para escolher em ordem alfabética.`
            : hasMagicInitiate
              ? `${cls?.name ?? 'Esta classe'} não possui conjuração base, mas seu talento Iniciado em Magia libera espaços exclusivos abaixo.`
              : `${cls?.name ?? 'Esta classe'} não possui magias no nível ${character.level}. Você ainda pode consultar a lista de magias futuras para planejar.`}
        </p>
        {onOpenSpellPreview && (
          <button
            type="button"
            onClick={onOpenSpellPreview}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium text-[#92400E] dark:text-[#FCD34D] hover:bg-[#FEF3C7]/40 dark:hover:bg-[#2E2514] cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" />
            Consultar magias de círculos futuros
          </button>
        )}
      </div>
      )}

      {/* Magias concedidas automaticamente (Inimigo Favorito do Guardião + Linhagem/Espécie) */}
      {(character.classId === 'guardiao' || computed.lineageSpells.some((ls) => ls.unlocked)) && (
        <div className="p-3 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] space-y-1.5 text-xs">
          <div className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
            Já incluídas automaticamente (não ocupam seus espaços de escolha)
          </div>
          <div className="flex flex-wrap gap-1.5">
            {character.classId === 'guardiao' && (
              <span className="px-2 py-0.5 rounded-full bg-[#166534]/12 text-[#166534] dark:bg-[#22C55E]/20 dark:text-[#86EFAC] text-[11px] font-medium">
                Marca do Predador · Inimigo Favorito
              </span>
            )}
            {computed.lineageSpells
              .filter((ls) => ls.unlocked)
              .map((ls) => (
                <span
                  key={`${ls.level}-${ls.name}`}
                  className="px-2 py-0.5 rounded-full bg-[#7F1D1D]/10 text-[#7F1D1D] dark:bg-[#7F1D1D]/30 dark:text-[#FCA5A5] text-[11px] font-medium"
                >
                  {ls.name} · Linhagem
                </span>
              ))}
          </div>
        </div>
      )}

      {canPickSpells ? (
        <div className="space-y-5">
          {quotas
            .filter((q) => !focusSourceId || q.id === focusSourceId)
            .map((quota) => {
            const bucket = sourceSelections[quota.id] ?? { cantripIds: [], spellIds: [] };
            const isFeat = quota.kind === 'feat';
            const showCantrips = quota.maxCantrips > 0 && (!focusKind || focusKind === 'cantrip');
            const showSpells = quota.maxSpells > 0 && (!focusKind || focusKind === 'spell');
            return (
              <section
                key={quota.id}
                className={`rounded-xl border p-4 space-y-4 ${
                  isFeat
                    ? 'border-[#92400E]/35 dark:border-[#FCD34D]/35 bg-[#FEF3C7]/25 dark:bg-[#2E2514]/40'
                    : 'border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#161A22]'
                }`}
              >
                <div className="space-y-0.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3
                      className={`font-serif text-base font-bold ${
                        isFeat
                          ? 'text-[#92400E] dark:text-[#FCD34D]'
                          : 'text-[#1C1917] dark:text-[#F8FAFC]'
                      }`}
                    >
                      {quota.label}
                    </h3>
                    <span className="font-mono text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                      {quota.maxCantrips} truque(s) · {quota.maxSpells} magia(s)
                    </span>
                  </div>
                  {quota.ruleNote && (
                    <p className="text-[11px] text-[#57534E] dark:text-[#CBD5E1]">
                      {quota.ruleNote}
                    </p>
                  )}
                </div>

                {showCantrips &&
                  renderSlotGrid(quota, 'cantrip', bucket.cantripIds, quota.maxCantrips)}
                {showSpells &&
                  renderSlotGrid(quota, 'spell', bucket.spellIds, quota.maxSpells)}
              </section>
            );
          })}
        </div>
      ) : (
        <div className="py-10 text-center space-y-2 border border-dashed border-[#DCD7CD] dark:border-[#2B3342] rounded-xl">
          <Sparkles className="w-6 h-6 mx-auto text-[#78716C] dark:text-[#64748B]" />
          <p className="text-sm font-medium text-[#1C1917] dark:text-[#E2E8F0]">
            Sem conjuração no nível 1
          </p>
          <p className="text-xs text-[#57534E] dark:text-[#94A3B8]">
            Você pode avançar diretamente para o nome e resumo do personagem.
          </p>
        </div>
      )}

      {/* Modal Seletor estritamente filtrado pela fonte (ordem alfabética, fecha ao selecionar) */}
      {picker && activeQuota && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="wizard-spell-picker-title"
          onClick={() => setPicker(null)}
        >
          <div
            className="w-full max-w-xl max-h-[85vh] flex flex-col rounded-2xl border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#161A22] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 border-b border-[#E5E2DA] dark:border-[#262D3B] space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <h3
                    id="wizard-spell-picker-title"
                    className="font-serif text-lg font-bold text-[#1C1917] dark:text-[#F8FAFC]"
                  >
                    {picker.kind === 'cantrip'
                      ? `Truque ${picker.slotIndex + 1} — ${activeQuota.label}`
                      : activeQuota.maxSpellCircle > 1
                        ? `Magia ${picker.slotIndex + 1} (até ${activeQuota.maxSpellCircle}º círculo) — ${activeQuota.label}`
                        : `Magia de 1º círculo (${picker.slotIndex + 1}) — ${activeQuota.label}`}
                  </h3>
                  <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                    Exibindo apenas magias permitidas pela lista de{' '}
                    <strong>
                      {activeQuota.classIds
                        .map((cid) => COMPENDIUM.classes.find((c) => c.id === cid)?.name ?? cid)
                        .join(', ')}
                    </strong>
                    .
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPicker(null)}
                  aria-label="Fechar seletor"
                  className="p-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#CBD5E1] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#78716C]" />
                <input
                  type="text"
                  value={pickerSearch}
                  onChange={(e) => setPickerSearch(e.target.value)}
                  placeholder="Buscar magia em ordem alfabética..."
                  className="w-full pl-8 pr-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#12161D] text-xs text-[#1C1917] dark:text-[#F1F5F9]"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {activePickerOptions.length === 0 ? (
                <p className="py-8 text-center text-xs text-[#57534E] dark:text-[#94A3B8]">
                  Nenhuma magia encontrada para este filtro.
                </p>
              ) : circleGroups ? (
                circleGroups.map(({ level, spells }) => {
                  const isSearching = pickerSearch.trim().length > 0;
                  const isExpanded = isSearching || Boolean(expandedCircles[level]);
                  const chosenCount = spells.filter(
                    (sp) => picker.currentSpellId === sp.id || allSelectedElsewhere.has(sp.id)
                  ).length;
                  const hasCurrent = Boolean(
                    picker.currentSpellId && spells.some((sp) => sp.id === picker.currentSpellId)
                  );
                  return (
                    <div
                      key={level}
                      className="rounded-xl border border-[#E5E2DA] dark:border-[#262D3B] bg-white dark:bg-[#12161D] overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() => toggleCircle(level)}
                        aria-expanded={isExpanded}
                        className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left bg-[#FAF9F6] dark:bg-[#181D27] hover:bg-[#EFEDE7] dark:hover:bg-[#1F2633] transition-colors cursor-pointer sticky top-0 z-10"
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          {isExpanded ? (
                            <ChevronDown className="w-4 h-4 shrink-0 text-[#7F1D1D] dark:text-[#FCA5A5]" />
                          ) : (
                            <ChevronRight className="w-4 h-4 shrink-0 text-[#57534E] dark:text-[#94A3B8]" />
                          )}
                          <span className="text-xs font-bold text-[#1C1917] dark:text-[#F8FAFC]">
                            {level}º círculo
                          </span>
                          <span className="font-mono text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                            ({spells.length})
                          </span>
                        </span>
                        <span className="flex items-center gap-2 shrink-0">
                          {hasCurrent && (
                            <span className="text-[10px] font-semibold text-[#7F1D1D] dark:text-[#FCA5A5]">
                              atual
                            </span>
                          )}
                          {chosenCount > 0 && (
                            <span className="font-mono text-[10px] text-[#57534E] dark:text-[#94A3B8]">
                              {chosenCount} escolh.
                            </span>
                          )}
                        </span>
                      </button>
                      {isExpanded && (
                        <div className="p-2 space-y-1.5 border-t border-[#E5E2DA] dark:border-[#262D3B]">
                          {spells.map((sp) => {
                            const isCurrent = picker.currentSpellId === sp.id;
                            const isTakenOtherSlot = !isCurrent && allSelectedElsewhere.has(sp.id);
                            return (
                              <div
                                key={sp.id}
                                className={`p-2.5 rounded-xl border flex items-start justify-between gap-2 transition-colors ${
                                  isCurrent
                                    ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#F9F0F0] dark:bg-[#2A191B]'
                                    : isTakenOtherSlot
                                      ? 'border-[#E5E2DA] dark:border-[#262D3B] bg-black/[0.02] dark:bg-white/[0.02] opacity-55'
                                      : 'border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6]/60 dark:bg-[#161A22] hover:border-[#7F1D1D]/60'
                                }`}
                              >
                                <button
                                  type="button"
                                  disabled={isTakenOtherSlot}
                                  onClick={() =>
                                    handlePickIntoSlot(
                                      picker.sourceId,
                                      picker.kind,
                                      sp.id,
                                      picker.currentSpellId
                                    )
                                  }
                                  className="text-left min-w-0 flex-1 cursor-pointer disabled:cursor-not-allowed"
                                >
                                  <div className="flex items-center gap-1.5 flex-wrap">
                                    <span
                                      className={`text-xs font-bold ${
                                        isTakenOtherSlot
                                          ? 'line-through text-[#78716C] dark:text-[#64748B]'
                                          : 'text-[#1C1917] dark:text-[#F8FAFC]'
                                      }`}
                                    >
                                      {sp.name}
                                    </span>
                                    <SourceBadge source={sp.source} hideCore />
                                    {isTakenOtherSlot && (
                                      <span className="text-[10px] text-[#78716C] dark:text-[#94A3B8]">
                                        (já selecionada)
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-[10px] text-[#57534E] dark:text-[#94A3B8]">
                                    {sp.school} · {sp.castingTime}
                                  </p>
                                  <p className="text-[11px] text-[#57534E] dark:text-[#CBD5E1] mt-0.5 line-clamp-2">
                                    {sp.summary}
                                  </p>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setDetailSpell(sp)}
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-[#DCD7CD] dark:border-[#333C4F] text-[10px] font-medium text-[#7F1D1D] dark:text-[#FCA5A5] shrink-0 cursor-pointer"
                                >
                                  <BookOpen className="w-3 h-3" />
                                  Ver
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })
              ) : (
                activePickerOptions.map((sp) => {
                  const isCurrent = picker.currentSpellId === sp.id;
                  const isTakenOtherSlot = !isCurrent && allSelectedElsewhere.has(sp.id);
                  return (
                    <div
                      key={sp.id}
                      className={`p-2.5 rounded-xl border flex items-start justify-between gap-2 transition-colors ${
                        isCurrent
                          ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#F9F0F0] dark:bg-[#2A191B]'
                          : isTakenOtherSlot
                            ? 'border-[#E5E2DA] dark:border-[#262D3B] bg-black/[0.02] dark:bg-white/[0.02] opacity-55'
                            : 'border-[#E5E2DA] dark:border-[#262D3B] bg-white dark:bg-[#12161D] hover:border-[#7F1D1D]/60'
                      }`}
                    >
                      <button
                        type="button"
                        disabled={isTakenOtherSlot}
                        onClick={() =>
                          handlePickIntoSlot(
                            picker.sourceId,
                            picker.kind,
                            sp.id,
                            picker.currentSpellId
                          )
                        }
                        className="text-left min-w-0 flex-1 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span
                            className={`text-xs font-bold ${
                              isTakenOtherSlot
                                ? 'line-through text-[#78716C] dark:text-[#64748B]'
                                : 'text-[#1C1917] dark:text-[#F8FAFC]'
                            }`}
                          >
                            {sp.name}
                          </span>
                          <SourceBadge source={sp.source} hideCore />
                          {isTakenOtherSlot && (
                            <span className="text-[10px] text-[#78716C] dark:text-[#94A3B8]">
                              (já selecionada)
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] text-[#57534E] dark:text-[#94A3B8]">
                          {sp.level > 0 ? `${sp.level}º círculo · ` : ''}{sp.school} · {sp.castingTime}
                        </p>
                        <p className="text-[11px] text-[#57534E] dark:text-[#CBD5E1] mt-0.5 line-clamp-2">
                          {sp.summary}
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => setDetailSpell(sp)}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-[#DCD7CD] dark:border-[#333C4F] text-[10px] font-medium text-[#7F1D1D] dark:text-[#FCA5A5] shrink-0 cursor-pointer"
                      >
                        <BookOpen className="w-3 h-3" />
                        Ver
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* Modal com texto completo e bloco estatístico oficial da magia */}
      {detailSpell && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/65 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="wizard-spell-detail-title"
          onClick={() => setDetailSpell(null)}
        >
          <div
            className="w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-2xl border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#161A22] shadow-2xl p-5 space-y-4 text-xs text-[#1C1917] dark:text-[#CBD5E1]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3
                    id="wizard-spell-detail-title"
                    className="font-serif text-xl font-bold text-[#1C1917] dark:text-[#F8FAFC]"
                  >
                    {detailSpell.name}
                  </h3>
                  <SourceBadge source={detailSpell.source} hideCore />
                </div>
                <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                  {detailSpell.level === 0 ? 'Truque' : `${detailSpell.level}º círculo`} · {detailSpell.school}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDetailSpell(null)}
                aria-label="Fechar detalhes da magia"
                className="p-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#CBD5E1] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-lg border border-[#E5E2DA] dark:border-[#262D3B] bg-white dark:bg-[#12161D] p-3 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
              <div>
                <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">Tempo de Conjuração:</span>{' '}
                <span className="text-[#57534E] dark:text-[#CBD5E1]">
                  {detailSpell.castingTime}
                  {detailSpell.ritual ? ' (Ritual)' : ''}
                </span>
              </div>
              <div>
                <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">Alcance:</span>{' '}
                <span className="text-[#57534E] dark:text-[#CBD5E1]">{detailSpell.range}</span>
              </div>
              <div className="sm:col-span-2">
                <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">Duração:</span>{' '}
                <span className="text-[#57534E] dark:text-[#CBD5E1]">
                  {detailSpell.concentration && !detailSpell.duration.toLowerCase().includes('concentra')
                    ? `Concentração, ${detailSpell.duration}`
                    : detailSpell.duration}
                </span>
              </div>
              <div className="sm:col-span-2">
                <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">Componentes:</span>{' '}
                <span className="text-[#57534E] dark:text-[#CBD5E1]">
                  {[
                    detailSpell.components.v ? 'V' : null,
                    detailSpell.components.s ? 'S' : null,
                    detailSpell.components.m ? `M (${detailSpell.components.m})` : null,
                  ]
                    .filter(Boolean)
                    .join(', ') || 'Nenhum'}
                </span>
              </div>
              {detailSpell.classIds.length > 0 && (
                <div className="sm:col-span-2">
                  <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">Classes:</span>{' '}
                  <span className="text-[#57534E] dark:text-[#CBD5E1]">
                    {detailSpell.classIds
                      .map((cid) => COMPENDIUM.classes.find((c) => c.id === cid)?.name ?? cid)
                      .join(', ')}
                  </span>
                </div>
              )}
            </div>

            <p className="text-sm leading-relaxed whitespace-pre-line">{detailSpell.description}</p>

            {detailSpell.higherLevels && (
              <p className="text-xs leading-relaxed text-[#57534E] dark:text-[#CBD5E1] pt-2 border-t border-[#EFEDE7] dark:border-[#232A37] whitespace-pre-line">
                <strong className="text-[#1C1917] dark:text-[#F1F5F9]">
                  Usando um Espaço de Magia de Círculo Superior:
                </strong>{' '}
                {detailSpell.higherLevels}
              </p>
            )}

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#EFEDE7] dark:border-[#232A37]">
              <button
                type="button"
                onClick={() => setDetailSpell(null)}
                className="px-3 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium text-[#57534E] dark:text-[#CBD5E1] cursor-pointer"
              >
                Fechar
              </button>
              {picker && activeQuota && spellMatchesQuota(detailSpell, activeQuota, picker.kind) && (
                <button
                  type="button"
                  onClick={() => {
                    handlePickIntoSlot(
                      picker.sourceId,
                      picker.kind,
                      detailSpell.id,
                      picker.currentSpellId
                    );
                    setDetailSpell(null);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-[#7F1D1D] dark:bg-[#DC4C46] text-white text-xs font-semibold cursor-pointer"
                >
                  Selecionar neste espaço
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
