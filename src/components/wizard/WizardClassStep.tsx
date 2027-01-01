import { Fragment, useRef, useState } from 'react';
import { BookOpen, Lock, ZoomIn } from 'lucide-react';
import { Character, CharacterClass, ClassProgressionRow } from '../../types/dnd2024';
import { COMPENDIUM } from '../../data';
import { ABILITY_LABELS } from '../../rules/calculator';
import { getClassPortrait } from '../../utils/classPortraits';
import { ImageLightbox } from '../ImageLightbox';
import { SourceBookId, isSourceEnabled } from '../../data/sources';
import { SourceBadge } from '../SourceBadge';
import { SourceLegend } from '../SourceLegend';
import {
  formatMagicItemsSummary,
  getStartingTierGuidance,
} from '../../rules/higherLevelStart';

interface WizardClassStepProps {
  character: Character;
  cls?: CharacterClass;
  progRow1?: ClassProgressionRow;
  enabledSources: SourceBookId[];
  onSelectClass: (classId: string) => void;
  onOpenClassDetail: () => void;
  onOpenSubclassPreview: () => void;
  onUpdateCharacter: (updater: (c: Character) => Character) => void;
  showTargetLevel?: boolean;
}

export function WizardClassStep({
  character,
  cls,
  progRow1,
  enabledSources,
  onSelectClass,
  onOpenClassDetail,
  onOpenSubclassPreview,
  onUpdateCharacter,
  showTargetLevel = false,
}: WizardClassStepProps) {
  const [lightboxClass, setLightboxClass] = useState<{ src: string; name: string; summary: string } | null>(null);
  const selectedPanelRef = useRef<HTMLDivElement | null>(null);
  const visibleClasses = COMPENDIUM.classes.filter(
    (c) => c.id === character.classId || isSourceEnabled(c.source, enabledSources)
  );

  const handleSelect = (classId: string) => {
    onSelectClass(classId);
    window.setTimeout(() => {
      selectedPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  };

  return (
    <div className="space-y-5">
      <p className="text-sm text-[#57534E] dark:text-[#CBD5E1]">
        Escolha sua classe base. Ao tocar em uma classe, as escolhas e benefícios de nível 1 abrem logo junto dela.
      </p>

      {showTargetLevel && (() => {
        const target = Math.max(1, Math.min(20, character.targetLevel ?? 1));
        const guidance = getStartingTierGuidance(target);
        return (
          <div className="p-3.5 rounded-xl bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] space-y-2 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="min-w-0">
                <span className="block font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                  Nível inicial desejado
                </span>
                <span className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                  {target === 1
                    ? 'Começar no Nível 1 (padrão).'
                    : `Monta o Nível 1 e conduz você nível a nível até o Nível ${target}, podendo pausar e retomar quando quiser.`}
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  disabled={target <= 1}
                  aria-label="Diminuir nível inicial"
                  onClick={() =>
                    onUpdateCharacter((p) => {
                      const next = Math.max(1, (p.targetLevel ?? 1) - 1);
                      return {
                        ...p,
                        targetLevel: next > 1 ? next : undefined,
                        playLevel: next > 1 ? p.playLevel : undefined,
                      };
                    })
                  }
                  className="w-7 h-7 rounded-md border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] font-mono text-sm font-bold disabled:opacity-40 cursor-pointer"
                >
                  −
                </button>
                <select
                  aria-label="Nível inicial desejado"
                  value={target}
                  onChange={(e) => {
                    const next = Math.max(1, Math.min(20, Number(e.target.value) || 1));
                    onUpdateCharacter((p) => ({
                      ...p,
                      targetLevel: next > 1 ? next : undefined,
                      playLevel: next > 1 ? p.playLevel : undefined,
                    }));
                  }}
                  className="px-2.5 py-1 rounded-md border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] font-mono text-xs font-bold text-[#7F1D1D] dark:text-[#FCA5A5]"
                >
                  {Array.from({ length: 20 }, (_, i) => i + 1).map((lvl) => (
                    <option key={lvl} value={lvl}>
                      Nível {lvl}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  disabled={target >= 20}
                  aria-label="Aumentar nível inicial"
                  onClick={() =>
                    onUpdateCharacter((p) => {
                      const next = Math.min(20, (p.targetLevel ?? 1) + 1);
                      return { ...p, targetLevel: next > 1 ? next : undefined };
                    })
                  }
                  className="w-7 h-7 rounded-md border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] font-mono text-sm font-bold disabled:opacity-40 cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
            {target > 1 && (
              <label className="pt-2 border-t border-[#E5E2DA] dark:border-[#262D3B] flex items-start gap-2 cursor-pointer text-[11px] text-[#1C1917] dark:text-[#E2E8F0]">
                <input
                  type="checkbox"
                  checked={character.playLevel === 1}
                  onChange={(e) =>
                    onUpdateCharacter((p) => ({
                      ...p,
                      playLevel: e.target.checked ? 1 : undefined,
                    }))
                  }
                  className="mt-0.5 w-4 h-4 accent-[#7F1D1D] shrink-0"
                />
                <span>
                  <strong>Deixar planejado, mas começar jogando no Nível 1</strong> — todas as escolhas até o Nível {target} ficam salvas e você só avança o nível quando a campanha subir.
                </span>
              </label>
            )}
            {target > 1 && (
              <div className="pt-2 border-t border-[#E5E2DA] dark:border-[#262D3B] flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#57534E] dark:text-[#CBD5E1]">
                <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                  Guia opcional ({guidance.source} · {guidance.levelRangeLabel}):
                </span>
                <span>
                  Ouro extra: <strong className="font-mono">{guidance.goldFormulaLabel}</strong>
                </span>
                <span>
                  Itens mágicos: <strong>{formatMagicItemsSummary(guidance.magicItems)}</strong>
                </span>
              </div>
            )}
          </div>
        );
      })()}

      {/* Atalho superior para a classe selecionada */}
      {cls && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#F9F0F0] dark:bg-[#2A191B] border border-[#7F1D1D]/35 dark:border-[#DC4C46]/40 text-xs">
          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
            <span className="text-[#57534E] dark:text-[#CBD5E1]">Selecionado: </span>
            <strong className="text-[#1C1917] dark:text-white">{cls.name}</strong>
            <SourceBadge source={cls.source} />
            <span className="mx-1 text-[#A8A29E]">·</span>
            <span className="font-mono text-[#7F1D1D] dark:text-[#FCA5A5]">d{cls.hitDie}</span>
            {cls.spellcasting && (
              <>
                <span className="mx-1.5 text-[#A8A29E]">·</span>
                <span className="text-[#57534E] dark:text-[#CBD5E1]">
                  Magia ({ABILITY_LABELS[cls.spellcasting.ability].short})
                </span>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={() => selectedPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
            className="text-[11px] font-semibold text-[#7F1D1D] dark:text-[#FCA5A5] underline underline-offset-2 cursor-pointer shrink-0"
          >
            {progRow1?.fightingStyleChoice ? `Editar Estilo de Luta (${cls.name})` : `Ver detalhes de ${cls.name}`}
          </button>
        </div>
      )}

      <SourceLegend />

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3">
        {visibleClasses.map((c) => {
          const selected = c.id === character.classId;
          const portrait = getClassPortrait(c.id);
          return (
            <Fragment key={c.id}>
              <button
                type="button"
                onClick={() => handleSelect(c.id)}
                className={`p-3 rounded-xl border text-left transition-colors cursor-pointer flex items-center gap-3 ${
                  selected
                    ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#F9F0F0] dark:bg-[#2A191B] ring-1 ring-[#7F1D1D]/25 dark:ring-[#DC4C46]/30 shadow-sm'
                    : 'border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] hover:border-[#B9B2A4] dark:hover:border-[#3B4559]'
                }`}
              >
                {portrait ? (
                  <div className="relative shrink-0 group">
                    <img
                      src={portrait}
                      alt={c.name}
                      loading="lazy"
                      className="w-16 h-20 rounded-lg object-cover object-top ring-1 ring-black/15 dark:ring-white/10"
                    />
                    <span
                      role="button"
                      tabIndex={0}
                      aria-label={`Ampliar ilustração de ${c.name}`}
                      title={`Ampliar ilustração de ${c.name}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setLightboxClass({ src: portrait, name: c.name, summary: c.summary });
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          e.stopPropagation();
                          setLightboxClass({ src: portrait, name: c.name, summary: c.summary });
                        }
                      }}
                      className="absolute bottom-1 right-1 p-1 rounded-md bg-black/65 text-white hover:bg-black/85 cursor-zoom-in"
                    >
                      <ZoomIn className="w-3 h-3" />
                    </span>
                  </div>
                ) : (
                  <div className="w-16 h-20 rounded-lg bg-[#1C212C] text-[#CBD5E1] flex items-center justify-center font-display text-2xl font-bold shrink-0 ring-1 ring-black/15 dark:ring-white/10">
                    {c.name.slice(0, 1)}
                  </div>
                )}
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                      <span className="font-display text-xl font-bold text-[#1C1917] dark:text-[#F8FAFC] leading-tight break-words">
                        {c.name}
                      </span>
                      <SourceBadge source={c.source} />
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#7F1D1D] dark:text-[#F87171] shrink-0 pt-0.5">
                      d{c.hitDie}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8] leading-snug break-words">
                    {c.primaryAbilities.map((a) => ABILITY_LABELS[a].short).join(' / ')}
                    {c.spellcasting ? ` · Magia (${ABILITY_LABELS[c.spellcasting.ability].short})` : ' · Marcial'}
                  </p>
                  <p className="text-[11px] text-[#57534E] dark:text-[#CBD5E1] line-clamp-2">
                    {c.summary}
                  </p>
                </div>
              </button>

              {selected && cls && (
                <div
                  ref={selectedPanelRef}
                  className="col-span-full min-w-0 p-4 rounded-xl bg-[#FAF9F6] dark:bg-[#12161D] border-2 border-[#7F1D1D]/50 dark:border-[#DC4C46]/50 space-y-4 scroll-mt-24"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E2DA] dark:border-[#262D3B] pb-2.5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#7F1D1D] dark:text-[#FCA5A5]">
                      Escolhas e benefícios de Nível 1 — {cls.name}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={onOpenClassDetail}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#161A22] text-[11px] font-medium text-[#7F1D1D] dark:text-[#F87171] hover:bg-[#FAF5F5] dark:hover:bg-[#2A191B] cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        Tabela 1–20 e descrição
                      </button>
                      <button
                        type="button"
                        onClick={onOpenSubclassPreview}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#161A22] text-[11px] font-medium text-[#92400E] dark:text-[#FCD34D] hover:bg-[#FEF3C7]/40 dark:hover:bg-[#2E2514] cursor-pointer"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        Subclasses (nv. {cls.subclassUnlockLevel})
                      </button>
                    </div>
                  </div>

                  {/* ESCOLHA DE NÍVEL 1 SEMPRE NO TOPO (ex.: Estilo de Luta) */}
                  {progRow1?.fightingStyleChoice && (
                    <div className="space-y-2">
                      <span className="block text-xs font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                        Estilo de Luta (Nível 1){' '}
                        {!character.featSelections.find((s) => s.slotId === 'class-fs-1')?.featId && (
                          <span className="text-[#B45309] dark:text-[#FCD34D] font-normal">
                            — escolha obrigatória
                          </span>
                        )}
                      </span>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
                        {COMPENDIUM.feats
                          .filter((f) => f.category === 'Estilo de Luta')
                          .map((fs) => {
                            const fsSelected =
                              character.featSelections.find((s) => s.slotId === 'class-fs-1')?.featId === fs.id;
                            return (
                              <button
                                key={fs.id}
                                type="button"
                                onClick={() =>
                                  onUpdateCharacter((prev) => ({
                                    ...prev,
                                    featSelections: [
                                      ...prev.featSelections.filter((s) => s.slotId !== 'class-fs-1'),
                                      {
                                        slotId: 'class-fs-1',
                                        sourceLabel: 'Estilo de Luta (Nível 1)',
                                        levelAcquired: 1,
                                        allowedCategories: ['Estilo de Luta'],
                                        featId: fs.id,
                                      },
                                    ],
                                  }))
                                }
                                className={`p-3 rounded-lg border text-left cursor-pointer ${
                                  fsSelected
                                    ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#F9F0F0] dark:bg-[#2A191B]'
                                    : 'border-[#E5E2DA] dark:border-[#262D3B] bg-white dark:bg-[#161A22]'
                                }`}
                              >
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <p className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                                    {fs.name}
                                  </p>
                                  <SourceBadge source={fs.source} hideCore />
                                </div>
                                <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8] mt-0.5">
                                  {fs.summary}
                                </p>
                              </button>
                            );
                          })}
                      </div>
                    </div>
                  )}

                  {/* Resumo informativo abaixo das escolhas */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
                    <div className="p-2.5 rounded-lg bg-white dark:bg-[#161A22] border border-[#E5E2DA] dark:border-[#262D3B]">
                      <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">Dado de Vida:</span>{' '}
                      <span className="font-mono text-[#57534E] dark:text-[#CBD5E1]">d{cls.hitDie}</span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-white dark:bg-[#161A22] border border-[#E5E2DA] dark:border-[#262D3B]">
                      <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">Salvaguardas:</span>{' '}
                      <span className="text-[#57534E] dark:text-[#CBD5E1]">
                        {cls.savingThrowProficiencies.map((a) => ABILITY_LABELS[a].short).join(' · ')}
                      </span>
                    </div>
                    <div className="p-2.5 rounded-lg bg-white dark:bg-[#161A22] border border-[#E5E2DA] dark:border-[#262D3B]">
                      <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">Armaduras:</span>{' '}
                      <span className="text-[#57534E] dark:text-[#CBD5E1]">
                        {cls.armorTraining.length > 0 ? cls.armorTraining.join(', ') : 'Nenhuma'}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </Fragment>
          );
        })}
      </div>

      <ImageLightbox
        open={Boolean(lightboxClass)}
        src={lightboxClass?.src}
        title={lightboxClass?.name}
        subtitle={lightboxClass?.summary}
        onClose={() => setLightboxClass(null)}
      />
    </div>
  );
}
