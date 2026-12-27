import { Fragment, useState } from 'react';
import { BookOpen, Lock, ZoomIn } from 'lucide-react';
import { Character, CharacterClass, ClassProgressionRow } from '../../types/dnd2024';
import { COMPENDIUM } from '../../data';
import { ABILITY_LABELS } from '../../rules/calculator';
import { getClassPortrait } from '../../utils/classPortraits';
import { ImageLightbox } from '../ImageLightbox';
import { SourceBookId, isSourceEnabled } from '../../data/sources';
import { SourceBadge } from '../SourceBadge';

interface WizardClassStepProps {
  character: Character;
  cls?: CharacterClass;
  progRow1?: ClassProgressionRow;
  enabledSources: SourceBookId[];
  onSelectClass: (classId: string) => void;
  onOpenClassDetail: () => void;
  onOpenSubclassPreview: () => void;
  onUpdateCharacter: (updater: (c: Character) => Character) => void;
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
}: WizardClassStepProps) {
  const [lightboxClass, setLightboxClass] = useState<{ src: string; name: string; summary: string } | null>(null);
  const visibleClasses = COMPENDIUM.classes.filter(
    (c) => c.id === character.classId || isSourceEnabled(c.source, enabledSources)
  );

  return (
    <div className="space-y-6">
      <p className="text-sm text-[#57534E] dark:text-[#CBD5E1]">
        Escolha sua classe base. Ao tocar em uma classe, os benefícios e escolhas de nível 1 se expandem logo abaixo dela.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {visibleClasses.map((c) => {
          const selected = c.id === character.classId;
          const portrait = getClassPortrait(c.id);
          return (
            <Fragment key={c.id}>
              <button
                type="button"
                onClick={() => onSelectClass(c.id)}
                className={`p-3 rounded-xl border text-left transition-colors cursor-pointer flex items-center gap-3 ${
                  selected
                    ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#F9F0F0] dark:bg-[#2A191B] shadow-sm'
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
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="font-display text-xl font-bold text-[#1C1917] dark:text-[#F8FAFC] truncate">
                        {c.name}
                      </span>
                      <SourceBadge source={c.source} />
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#7F1D1D] dark:text-[#F87171] shrink-0">
                      d{c.hitDie}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8] truncate">
                    {c.primaryAbilities.map((a) => ABILITY_LABELS[a].short).join(' / ')}
                    {c.spellcasting ? ` · Magia (${ABILITY_LABELS[c.spellcasting.ability].short})` : ' · Marcial'}
                  </p>
                  <p className="text-[11px] text-[#57534E] dark:text-[#CBD5E1] line-clamp-2">
                    {c.summary}
                  </p>
                </div>
              </button>

              {selected && cls && (
                <div className="col-span-full p-4 rounded-xl bg-[#FAF9F6] dark:bg-[#12161D] border border-[#7F1D1D]/40 dark:border-[#DC4C46]/40 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E2DA] dark:border-[#262D3B] pb-2.5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#7F1D1D] dark:text-[#FCA5A5]">
                      Benefícios e escolhas de Nível 1 — {cls.name}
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

                  {/* Estilo de Luta (ex.: Guerreiro nv. 1) */}
                  {progRow1?.fightingStyleChoice && (
                    <div className="space-y-2">
                      <span className="block text-xs font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                        Estilo de Luta (Nível 1)
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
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
                                <p className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                                  {fs.name}
                                </p>
                                <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8] mt-0.5">
                                  {fs.summary}
                                </p>
                              </button>
                            );
                          })}
                      </div>
                    </div>
                  )}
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
