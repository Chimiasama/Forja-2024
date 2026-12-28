import { useEffect, useMemo } from 'react';
import { Sparkles, X } from 'lucide-react';
import { Character, CharacterClass, ComputedCharacter, Spell } from '../types/dnd2024';
import { SOURCE_BOOK_LIST, SourceBookId } from '../data/sources';
import { computeCharacter } from '../rules/calculator';
import {
  getSpellSourceQuotas,
  removeSpellFromSource,
  setSpellInSource,
} from '../rules/spellSources';
import { WizardSpellsStep } from './wizard/WizardSpellsStep';
import { useBackHandler } from '../hooks/useBackButton';

interface SpellSlotPickerModalProps {
  open: boolean;
  title: string;
  subtitle?: string;
  character: Character;
  computed: ComputedCharacter;
  cls?: CharacterClass;
  spellsCatalog: Spell[] | null;
  focusSourceId?: string;
  focusKind?: 'cantrip' | 'spell';
  enabledSources?: SourceBookId[];
  onUpdateCharacter: (updater: (c: Character) => Character) => void;
  onClose: () => void;
  onConfirm: () => void;
}

const ALL_SOURCE_IDS: SourceBookId[] = SOURCE_BOOK_LIST.map((b) => b.id);

export function SpellSlotPickerModal({
  open,
  title,
  subtitle,
  character,
  computed,
  cls,
  spellsCatalog,
  focusSourceId,
  focusKind,
  enabledSources = ALL_SOURCE_IDS,
  onUpdateCharacter,
  onClose,
  onConfirm,
}: SpellSlotPickerModalProps) {
  useBackHandler(open, onClose);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const activeSources = useMemo<SourceBookId[]>(
    () => (enabledSources.length > 0 ? enabledSources : ALL_SOURCE_IDS),
    [enabledSources]
  );

  if (!open) return null;

  const catalog = spellsCatalog ?? [];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-black/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full sm:max-w-3xl max-h-[90vh] bg-white dark:bg-[#161A22] border border-[#D8D3C8] dark:border-[#2B3342] rounded-t-2xl sm:rounded-xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-start gap-2.5 min-w-0 flex-1">
            <div className="w-8 h-8 rounded-lg bg-[#7F1D1D]/10 dark:bg-[#DC4C46]/20 flex items-center justify-center shrink-0 mt-0.5">
              <Sparkles className="w-4 h-4 text-[#7F1D1D] dark:text-[#F87171]" />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="text-base font-bold text-[#1C1917] dark:text-[#F1F5F9] leading-snug break-words">
                {title}
              </h2>
              {subtitle && (
                <p className="text-xs text-[#57534E] dark:text-[#94A3B8] mt-0.5 leading-snug break-words">
                  {subtitle}
                </p>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar seletor de magias"
            className="p-1.5 rounded-lg text-[#57534E] dark:text-[#94A3B8] hover:bg-[#EFEDE7] dark:hover:bg-[#232A37] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body reusing the creation slot-grid format */}
        <div className="flex-1 overflow-y-auto slim-scroll p-4 sm:p-5">
          {!spellsCatalog ? (
            <div className="py-10 text-center text-xs text-[#57534E] dark:text-[#94A3B8]">
              Carregando catálogo de magias...
            </div>
          ) : (
            <WizardSpellsStep
              character={character}
              computed={computed}
              cls={cls}
              isSpellcaster={computed.spellcasting.hasSpellcasting}
              spellsCatalog={catalog}
              enabledSources={activeSources}
              focusSourceId={focusSourceId}
              focusKind={focusKind}
              hideIntro
              onPickSpellForSource={(sourceId, kind, newSpellId, currentSpellId) => {
                onUpdateCharacter((prev) => {
                  const comp = computeCharacter(prev);
                  const qList = getSpellSourceQuotas(prev, comp);
                  return setSpellInSource(prev, qList, catalog, sourceId, kind, newSpellId, currentSpellId);
                });
              }}
              onRemoveSpellFromSource={(sourceId, kind, spellId) => {
                onUpdateCharacter((prev) => {
                  const comp = computeCharacter(prev);
                  const qList = getSpellSourceQuotas(prev, comp);
                  return removeSpellFromSource(prev, qList, catalog, sourceId, kind, spellId);
                });
              }}
            />
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] flex items-center justify-between gap-3 shrink-0">
          <span className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
            Toque em qualquer espaço para escolher ou trocar a magia.
          </span>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#EFEDE7] dark:hover:bg-[#1F2632] cursor-pointer"
            >
              Fechar
            </button>
            <button
              type="button"
              onClick={onConfirm}
              className="px-4 py-2 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-semibold hover:bg-[#651717] dark:hover:bg-[#9E2824] cursor-pointer"
            >
              Concluir escolha
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
