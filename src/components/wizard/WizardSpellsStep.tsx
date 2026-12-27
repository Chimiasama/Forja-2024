import { useMemo, useState } from 'react';
import { BookOpen, Lock, Plus, Search, Sparkles, X } from 'lucide-react';
import {
  Character,
  CharacterClass,
  ComputedCharacter,
  Spell,
} from '../../types/dnd2024';
import { SourceBadge } from '../SourceBadge';
import { SourceBookId, isSourceEnabled } from '../../data/sources';
import { COMPENDIUM } from '../../data';

interface WizardSpellsStepProps {
  character: Character;
  computed: ComputedCharacter;
  cls?: CharacterClass;
  isSpellcaster: boolean;
  spellsCatalog: Spell[] | null;
  enabledSources: SourceBookId[];
  onToggleCantrip: (spellId: string) => void;
  onTogglePreparedSpell: (spellId: string) => void;
  onOpenSpellPreview: () => void;
}

const MAGIC_INITIATE_MAP: Record<string, { classId: string; label: string }> = {
  'iniciado-em-magia-clerigo': { classId: 'clerigo', label: 'Clérigo' },
  'iniciado-em-magia-druida': { classId: 'druida', label: 'Druida' },
  'iniciado-em-magia-mago': { classId: 'mago', label: 'Mago' },
};

type PickerState =
  | { kind: 'cantrip'; slotIndex: number; currentSpellId?: string }
  | { kind: 'spell1'; slotIndex: number; currentSpellId?: string }
  | null;

export function WizardSpellsStep({
  character,
  computed,
  cls,
  isSpellcaster,
  spellsCatalog,
  enabledSources,
  onToggleCantrip,
  onTogglePreparedSpell,
  onOpenSpellPreview,
}: WizardSpellsStepProps) {
  const [picker, setPicker] = useState<PickerState>(null);
  const [pickerSearch, setPickerSearch] = useState('');
  const [pickerSourceFilter, setPickerSourceFilter] = useState<'all' | 'class' | 'feat'>('all');
  const [detailSpell, setDetailSpell] = useState<Spell | null>(null);

  const magicInitiateGrants = computed.activeFeats
    .map((f) => MAGIC_INITIATE_MAP[f.id])
    .filter((entry): entry is { classId: string; label: string } => Boolean(entry));
  const hasMagicInitiate = magicInitiateGrants.length > 0;
  const canPickSpells = isSpellcaster || hasMagicInitiate;

  const allowedClassIds = useMemo(() => {
    const set = new Set<string>();
    if (isSpellcaster && character.classId) set.add(character.classId);
    for (const grant of magicInitiateGrants) set.add(grant.classId);
    return set;
  }, [isSpellcaster, character.classId, magicInitiateGrants]);

  const getFeatSourceTag = (spell: Spell): string | null => {
    if (isSpellcaster && spell.classIds.includes(character.classId)) return null;
    const match = magicInitiateGrants.find((g) => spell.classIds.includes(g.classId));
    return match ? `Iniciado: ${match.label}` : null;
  };

  const spellById = useMemo(() => {
    const map = new Map<string, Spell>();
    for (const sp of spellsCatalog ?? []) map.set(sp.id, sp);
    return map;
  }, [spellsCatalog]);

  const cantripOptions = useMemo(
    () =>
      (spellsCatalog ?? [])
        .filter(
          (s) =>
            s.level === 0 &&
            s.classIds.some((cid) => allowedClassIds.has(cid)) &&
            (character.selectedCantripIds.includes(s.id) || isSourceEnabled(s.source, enabledSources))
        )
        .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR')),
    [spellsCatalog, allowedClassIds, character.selectedCantripIds, enabledSources]
  );

  const firstCircleOptions = useMemo(
    () =>
      (spellsCatalog ?? [])
        .filter(
          (s) =>
            s.level === 1 &&
            s.classIds.some((cid) => allowedClassIds.has(cid)) &&
            (character.preparedSpellIds.includes(s.id) || isSourceEnabled(s.source, enabledSources))
        )
        .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR')),
    [spellsCatalog, allowedClassIds, character.preparedSpellIds, enabledSources]
  );

  const openPicker = (next: PickerState) => {
    setPickerSearch('');
    setPickerSourceFilter('all');
    setPicker(next);
  };

  const handlePickIntoSlot = (kind: 'cantrip' | 'spell1', newSpellId: string, currentSpellId?: string) => {
    const selectedIds = kind === 'cantrip' ? character.selectedCantripIds : character.preparedSpellIds;
    const toggle = kind === 'cantrip' ? onToggleCantrip : onTogglePreparedSpell;

    if (currentSpellId && currentSpellId !== newSpellId && selectedIds.includes(currentSpellId)) {
      toggle(currentSpellId);
    }
    if (!selectedIds.includes(newSpellId)) {
      toggle(newSpellId);
    }
    setPicker(null);
  };

  const activePickerOptions = useMemo(() => {
    if (!picker) return [];
    const base = picker.kind === 'cantrip' ? cantripOptions : firstCircleOptions;
    const q = pickerSearch.trim().toLowerCase();
    return base.filter((sp) => {
      const isClassSpell = isSpellcaster && sp.classIds.includes(character.classId);
      const isFeatSpell = magicInitiateGrants.some((g) => sp.classIds.includes(g.classId));
      if (pickerSourceFilter === 'class' && !isClassSpell) return false;
      if (pickerSourceFilter === 'feat' && !isFeatSpell) return false;
      if (!q) return true;
      return (
        sp.name.toLowerCase().includes(q) ||
        sp.summary.toLowerCase().includes(q) ||
        sp.description.toLowerCase().includes(q) ||
        (sp.components.m ?? '').toLowerCase().includes(q)
      );
    });
  }, [
    picker,
    cantripOptions,
    firstCircleOptions,
    pickerSearch,
    pickerSourceFilter,
    isSpellcaster,
    character.classId,
    magicInitiateGrants,
  ]);

  const maxCantrips = Math.max(computed.spellcasting.maxCantrips, character.selectedCantripIds.length);
  const maxPrepared = Math.max(computed.spellcasting.maxPreparedSpells, character.preparedSpellIds.length);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-[#57534E] dark:text-[#CBD5E1]">
          {isSpellcaster
            ? `Toque em um espaço abaixo para escolher seus truques e magias de 1º círculo como ${cls?.name}. A lista abre em ordem alfabética e fecha automaticamente ao selecionar.`
            : hasMagicInitiate
              ? `${cls?.name ?? 'Esta classe'} não possui conjuração no nível 1, mas seu talento Iniciado em Magia libera espaços abaixo.`
              : `${cls?.name ?? 'Esta classe'} não possui magias no nível 1. Você ainda pode consultar a lista de magias futuras para planejar.`}
        </p>
        <button
          type="button"
          onClick={onOpenSpellPreview}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium text-[#92400E] dark:text-[#FCD34D] hover:bg-[#FEF3C7]/40 dark:hover:bg-[#2E2514] cursor-pointer"
        >
          <Lock className="w-3.5 h-3.5" />
          Consultar magias de círculos futuros
        </button>
      </div>

      {/* Bônus de escolha vindos de Iniciado em Magia */}
      {hasMagicInitiate && (
        <div className="p-3 rounded-lg border border-[#92400E]/30 dark:border-[#FCD34D]/30 bg-[#FEF3C7]/40 dark:bg-[#2E2514]/60 space-y-1 text-xs">
          <div className="font-bold text-[#92400E] dark:text-[#FCD34D]">
            Espaços extras de Iniciado em Magia já somados abaixo
          </div>
          <p className="text-[11px] text-[#57534E] dark:text-[#E2E8F0]">
            {magicInitiateGrants.map((g) => `Iniciado em Magia (${g.label})`).join(' · ')} —{' '}
            <strong>+{magicInitiateGrants.length * 2} truques</strong> e{' '}
            <strong>+{magicInitiateGrants.length} magia de 1º círculo</strong> (conjurável 1× grátis por Descanso Longo).
          </p>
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
        <div className="space-y-6">
          {/* Slots de Truques */}
          <div className="space-y-2.5">
            <div className="flex items-baseline justify-between border-b border-[#EFEDE7] dark:border-[#232A37] pb-1.5 text-xs">
              <span className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                Truques (Nível 1)
              </span>
              <span className="font-mono text-[#57534E] dark:text-[#94A3B8]">
                {character.selectedCantripIds.length} / {computed.spellcasting.maxCantrips}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {Array.from({ length: maxCantrips }).map((_, idx) => {
                const spellId = character.selectedCantripIds[idx];
                const sp = spellId ? spellById.get(spellId) : undefined;
                if (!sp) {
                  return (
                    <button
                      key={`cantrip-empty-${idx}`}
                      type="button"
                      onClick={() => openPicker({ kind: 'cantrip', slotIndex: idx })}
                      className="p-3 rounded-xl border border-dashed border-[#C7BFB1] dark:border-[#333C4F] bg-[#FAF9F6] dark:bg-[#12161D] hover:border-[#7F1D1D] dark:hover:border-[#DC4C46] text-left flex items-center justify-between gap-2 transition-colors cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-2 text-xs font-medium text-[#57534E] dark:text-[#94A3B8]">
                        <Plus className="w-4 h-4 text-[#7F1D1D] dark:text-[#FCA5A5]" />
                        Truque {idx + 1} — toque para escolher
                      </span>
                    </button>
                  );
                }
                const featTag = getFeatSourceTag(sp);
                return (
                  <div
                    key={`cantrip-${sp.id}`}
                    className="p-3 rounded-xl border border-[#7F1D1D]/50 dark:border-[#DC4C46]/50 bg-[#F9F0F0] dark:bg-[#2A191B] space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => openPicker({ kind: 'cantrip', slotIndex: idx, currentSpellId: sp.id })}
                        className="text-left min-w-0 flex-1 cursor-pointer"
                      >
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-bold text-xs text-[#1C1917] dark:text-[#F8FAFC]">
                            {sp.name}
                          </span>
                          <SourceBadge source={sp.source} hideCore />
                        </div>
                        <p className="text-[10px] text-[#57534E] dark:text-[#94A3B8]">
                          {featTag ? `${featTag} · ` : ''}
                          {sp.school} · {sp.castingTime}
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleCantrip(sp.id)}
                        aria-label={`Remover ${sp.name}`}
                        title="Remover truque"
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

          {/* Slots de Magias de 1º círculo */}
          <div className="space-y-2.5">
            <div className="flex items-baseline justify-between border-b border-[#EFEDE7] dark:border-[#232A37] pb-1.5 text-xs">
              <span className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                Magias de 1º círculo (preparadas)
              </span>
              <span className="font-mono text-[#57534E] dark:text-[#94A3B8]">
                {character.preparedSpellIds.length} / {computed.spellcasting.maxPreparedSpells}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {Array.from({ length: maxPrepared }).map((_, idx) => {
                const spellId = character.preparedSpellIds[idx];
                const sp = spellId ? spellById.get(spellId) : undefined;
                if (!sp) {
                  return (
                    <button
                      key={`spell1-empty-${idx}`}
                      type="button"
                      onClick={() => openPicker({ kind: 'spell1', slotIndex: idx })}
                      className="p-3 rounded-xl border border-dashed border-[#C7BFB1] dark:border-[#333C4F] bg-[#FAF9F6] dark:bg-[#12161D] hover:border-[#7F1D1D] dark:hover:border-[#DC4C46] text-left flex items-center justify-between gap-2 transition-colors cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-2 text-xs font-medium text-[#57534E] dark:text-[#94A3B8]">
                        <Plus className="w-4 h-4 text-[#7F1D1D] dark:text-[#FCA5A5]" />
                        Magia {idx + 1} (1º círculo) — toque para escolher
                      </span>
                    </button>
                  );
                }
                const featTag = getFeatSourceTag(sp);
                return (
                  <div
                    key={`spell1-${sp.id}`}
                    className="p-3 rounded-xl border border-[#7F1D1D]/50 dark:border-[#DC4C46]/50 bg-[#F9F0F0] dark:bg-[#2A191B] space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => openPicker({ kind: 'spell1', slotIndex: idx, currentSpellId: sp.id })}
                        className="text-left min-w-0 flex-1 cursor-pointer"
                      >
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-bold text-xs text-[#1C1917] dark:text-[#F8FAFC]">
                            {sp.name}
                          </span>
                          <SourceBadge source={sp.source} hideCore />
                        </div>
                        <p className="text-[10px] text-[#57534E] dark:text-[#94A3B8]">
                          {featTag ? `${featTag} · ` : ''}
                          {sp.school} · {sp.castingTime}
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => onTogglePreparedSpell(sp.id)}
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

      {/* Modal Seletor por Slot (ordem alfabética, busca e fecha automaticamente ao escolher) */}
      {picker && (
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
                <h3
                  id="wizard-spell-picker-title"
                  className="font-serif text-lg font-bold text-[#1C1917] dark:text-[#F8FAFC]"
                >
                  {picker.kind === 'cantrip'
                    ? `Escolher Truque ${picker.slotIndex + 1}`
                    : `Escolher Magia de 1º círculo (${picker.slotIndex + 1})`}
                </h3>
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
              {isSpellcaster && hasMagicInitiate && (
                <div className="flex flex-wrap gap-1.5 text-[11px]">
                  {[
                    { id: 'all', label: 'Todas (A–Z)' },
                    { id: 'class', label: cls?.name ?? 'Classe' },
                    { id: 'feat', label: magicInitiateGrants.map((g) => `Iniciado: ${g.label}`).join(' / ') },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setPickerSourceFilter(f.id as 'all' | 'class' | 'feat')}
                      className={`px-2.5 py-1 rounded-full border font-medium cursor-pointer ${
                        pickerSourceFilter === f.id
                          ? 'bg-[#7F1D1D] dark:bg-[#B8322E] border-[#7F1D1D] dark:border-[#B8322E] text-white'
                          : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#CBD5E1]'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
              {activePickerOptions.length === 0 ? (
                <p className="py-8 text-center text-xs text-[#57534E] dark:text-[#94A3B8]">
                  Nenhuma magia encontrada para este filtro.
                </p>
              ) : (
                activePickerOptions.map((sp) => {
                  const alreadySelectedIds =
                    picker.kind === 'cantrip' ? character.selectedCantripIds : character.preparedSpellIds;
                  const isCurrent = picker.currentSpellId === sp.id;
                  const isTakenOtherSlot = !isCurrent && alreadySelectedIds.includes(sp.id);
                  const featTag = getFeatSourceTag(sp);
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
                        onClick={() => handlePickIntoSlot(picker.kind, sp.id, picker.currentSpellId)}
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
                          {featTag ? `${featTag} · ` : ''}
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
              <p className="text-xs leading-relaxed text-[#57534E] dark:text-[#CBD5E1] pt-2 border-t border-[#EFEDE7] dark:border-[#232A37]">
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
              {picker && (
                <button
                  type="button"
                  onClick={() => {
                    handlePickIntoSlot(picker.kind, detailSpell.id, picker.currentSpellId);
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
