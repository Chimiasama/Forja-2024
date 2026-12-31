import { Fragment, useRef, useState } from 'react';
import { ZoomIn } from 'lucide-react';
import { Character, ComputedCharacter, SkillKey, Species } from '../../types/dnd2024';
import { COMPENDIUM } from '../../data';
import { ABILITY_LABELS, buildFeatSelectionForSlot } from '../../rules/calculator';
import { getFeatGrantSpec } from '../../rules/proficiencies';
import { getSpeciesPortrait } from '../../utils/speciesPortraits';
import { ImageLightbox } from '../ImageLightbox';
import { SourceBadge } from '../SourceBadge';
import { SourceLegend } from '../SourceLegend';
import { SourceBookId, isSourceEnabled, resolveSourceBook } from '../../data/sources';

interface WizardSpeciesStepProps {
  character: Character;
  computed: ComputedCharacter;
  species?: Species;
  enabledSources: SourceBookId[];
  onSelectSpecies: (speciesId: string) => void;
  onToggleSpeciesSkill: (skill: SkillKey) => void;
  onUpdateCharacter: (updater: (c: Character) => Character) => void;
  onApplySanitizedUpdate: (updater: (c: Character) => Character) => void;
}

export function WizardSpeciesStep({
  character,
  computed,
  species,
  enabledSources,
  onSelectSpecies,
  onToggleSpeciesSkill,
  onUpdateCharacter,
  onApplySanitizedUpdate,
}: WizardSpeciesStepProps) {
  const [lightboxSpecies, setLightboxSpecies] = useState<{ src: string; name: string; subtitle: string } | null>(null);
  const selectedPanelRef = useRef<HTMLDivElement | null>(null);
  const visibleSpecies = COMPENDIUM.species.filter(
    (sp) => sp.id === character.speciesId || isSourceEnabled(sp.source, enabledSources)
  );

  const handleSelect = (spId: string) => {
    onSelectSpecies(spId);
    window.setTimeout(() => {
      selectedPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  };

  const selectedLineage =
    species?.lineages?.find((l) => l.id === character.lineageId) ??
    (species?.lineages?.length === 1 ? species.lineages[0] : undefined);
  const hasChoices = Boolean(
    species &&
      ((species.lineages && species.lineages.length > 0) ||
        species.sizes.length > 1 ||
        species.extraSkillChoiceCount ||
        species.extraOriginFeatCount)
  );

  return (
    <div className="space-y-5">
      <p className="text-sm text-[#57534E] dark:text-[#CBD5E1]">
        Escolha sua <strong className="text-[#1C1917] dark:text-white">Espécie (Raça)</strong>, linhagem e tamanho.{' '}
        <span className="text-xs text-[#78716C] dark:text-[#94A3B8]">
          Em D&amp;D 2024, a espécie não soma atributos — os bônus (+2/+1 ou +1/+1/+1) vêm do Antecedente.
        </span>
      </p>

      {/* Atalho superior para a espécie selecionada */}
      {species && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#F9F0F0] dark:bg-[#2A191B] border border-[#7F1D1D]/35 dark:border-[#DC4C46]/40 text-xs">
          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
            <span className="text-[#57534E] dark:text-[#CBD5E1]">Selecionado: </span>
            <strong className="text-[#1C1917] dark:text-white">{species.name}</strong>
            <SourceBadge source={species.source} />
            {selectedLineage && (
              <>
                <span className="mx-1 text-[#A8A29E]">·</span>
                <span className="text-[#7F1D1D] dark:text-[#FCA5A5] font-medium">{selectedLineage.name}</span>
              </>
            )}
            <span className="mx-1.5 text-[#A8A29E]">·</span>
            <span className="font-mono text-[#57534E] dark:text-[#CBD5E1]">
              {species.sizes.length > 1 && character.wizardSizeChosen === false
                ? 'Tamanho pendente'
                : character.chosenSize}
            </span>
          </div>
          <button
            type="button"
            onClick={() => selectedPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
            className="text-[11px] font-semibold text-[#7F1D1D] dark:text-[#FCA5A5] underline underline-offset-2 cursor-pointer shrink-0"
          >
            {hasChoices ? `Editar escolhas de ${species.name}` : `Ver traços de ${species.name}`}
          </button>
        </div>
      )}

      <SourceLegend />

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3">
        {visibleSpecies.map((sp) => {
          const selected = sp.id === character.speciesId;
          const portrait = getSpeciesPortrait(sp.id);
          const subtitle = `${sp.sizes.join(' / ')}${sp.darkvision ? ` · Visão no escuro ${sp.darkvision * 0.3} m` : ''}`;
          return (
            <Fragment key={sp.id}>
              <button
                type="button"
                onClick={() => handleSelect(sp.id)}
                className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer flex items-start gap-3 ${
                  selected
                    ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#F9F0F0] dark:bg-[#2A191B] ring-1 ring-[#7F1D1D]/25 dark:ring-[#DC4C46]/30'
                    : 'border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] hover:border-[#B9B2A4] dark:hover:border-[#3B4559]'
                }`}
              >
                {portrait && (
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxSpecies({ src: portrait, name: sp.name, subtitle });
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        e.stopPropagation();
                        setLightboxSpecies({ src: portrait, name: sp.name, subtitle });
                      }
                    }}
                    title={`Ampliar ilustração de ${sp.name}`}
                    aria-label={`Ampliar ilustração de ${sp.name}`}
                    className="relative group shrink-0 w-16 h-[86px] rounded-lg overflow-hidden shadow-sm ring-1 ring-black/15 dark:ring-white/10 cursor-zoom-in"
                  >
                    <img
                      src={portrait}
                      alt={`Ilustração de ${sp.name}`}
                      className="w-full h-full object-cover object-top transition-transform duration-200 group-hover:scale-105"
                    />
                    <span className="absolute bottom-1 right-1 p-0.5 rounded bg-black/60 text-white opacity-80 group-hover:opacity-100">
                      <ZoomIn className="w-2.5 h-2.5" />
                    </span>
                  </div>
                )}
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                      <span className="font-display text-2xl font-bold text-[#1C1917] dark:text-[#F8FAFC] leading-tight break-words">
                        {sp.name}
                      </span>
                      <SourceBadge source={sp.source} />
                    </div>
                    <span className="font-mono text-xs text-[#57534E] dark:text-[#94A3B8] shrink-0 pt-1">
                      {Math.round(sp.baseSpeed * 0.3 * 10) / 10} m
                    </span>
                  </div>
                  <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                    {subtitle}
                  </p>
                  <p className="text-xs text-[#57534E] dark:text-[#CBD5E1] line-clamp-2">
                    {sp.summary}
                  </p>
                </div>
              </button>

              {selected && species && (
                <div
                  ref={selectedPanelRef}
                  className="col-span-full min-w-0 p-4 rounded-xl bg-[#FAF9F6] dark:bg-[#12161D] border-2 border-[#7F1D1D]/50 dark:border-[#DC4C46]/50 space-y-4 scroll-mt-24"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E2DA] dark:border-[#262D3B] pb-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#7F1D1D] dark:text-[#FCA5A5]">
                        Escolhas e benefícios — {species.name}
                      </span>
                      <SourceBadge source={species.source} />
                    </div>
                    <span className="text-[11px] font-mono text-[#57534E] dark:text-[#94A3B8]">
                      {species.creatureType} · {Math.round(species.baseSpeed * 0.3 * 10) / 10} m
                    </span>
                  </div>

                  {/* ESCOLHAS SEMPRE NO TOPO DO QUADRO */}
                  {((species.lineages && species.lineages.length > 0) || species.sizes.length > 1) && (
                    <div
                      className={`grid grid-cols-1 gap-3 ${
                        species.lineages && species.lineages.length > 0 && species.sizes.length > 1
                          ? 'sm:grid-cols-2'
                          : ''
                      }`}
                    >
                      {species.lineages && species.lineages.length > 0 && (
                        <label className="block space-y-1.5 min-w-0">
                          <span className="text-xs font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                            {species.lineageSectionLabel ?? `Linhagem de ${species.name}`}
                          </span>
                          <select
                            value={
                              character.lineageId ??
                              (species.lineages.length === 1 ? species.lineages[0].id : '')
                            }
                            onChange={(e) =>
                              onUpdateCharacter((p) => ({
                                ...p,
                                lineageId: e.target.value || undefined,
                                lineageSpellcastingAbility: undefined,
                              }))
                            }
                            className="w-full px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#161A22] text-xs"
                          >
                            {(species.lineages.length > 1 || species.lineageOptional) && (
                              <option value="">
                                {species.lineageOptional ? `— ${species.name} Padrão (D&D 2024) —` : '— Escolha uma linhagem —'}
                              </option>
                            )}
                            {species.lineages.map((l) => (
                              <option key={l.id} value={l.id}>
                                {l.name}
                              </option>
                            ))}
                          </select>
                        </label>
                      )}

                      {species.sizes.length > 1 && (
                        <label className="block space-y-1.5 min-w-0">
                          <span className="text-xs font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                            Tamanho
                          </span>
                          <select
                            value={character.wizardSizeChosen === false ? '' : character.chosenSize}
                            onChange={(e) => {
                              const nextSize = e.target.value as Character['chosenSize'] | '';
                              onUpdateCharacter((p) => ({
                                ...p,
                                chosenSize: nextSize || p.chosenSize,
                                wizardSizeChosen: Boolean(nextSize),
                              }));
                            }}
                            className="w-full px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#161A22] text-xs"
                          >
                            <option value="">— Escolha o tamanho —</option>
                            {species.sizes.map((sz) => (
                              <option key={sz} value={sz}>
                                {sz}
                              </option>
                            ))}
                          </select>
                        </label>
                      )}
                    </div>
                  )}

                  {selectedLineage?.allowsSpellcastingAbilityChoice && (
                    <div className="p-3 rounded-xl bg-white dark:bg-[#161A22] border border-[#E5E2DA] dark:border-[#262D3B] space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                          Atributo usado para conjurar as magias da linhagem ({selectedLineage.name}):
                        </span>
                        {(['int', 'wis', 'cha'] as const).map((ab) => (
                          <button
                            key={ab}
                            type="button"
                            onClick={() => onUpdateCharacter((p) => ({ ...p, lineageSpellcastingAbility: ab }))}
                            className={`px-2.5 py-1 rounded border text-[11px] font-mono cursor-pointer ${
                              (character.lineageSpellcastingAbility === ab)
                                ? 'bg-[#7F1D1D] dark:bg-[#B8322E] border-[#7F1D1D] dark:border-[#B8322E] text-white'
                                : 'border-[#DCD7CD] dark:border-[#2B3342]'
                            }`}
                          >
                            {ABILITY_LABELS[ab].short}
                          </button>
                        ))}
                      </div>
                      <p className="text-[10px] text-[#78716C] dark:text-[#94A3B8]">
                        Não aumenta o valor do atributo — apenas define qual modificador calcula a CD e o ataque das magias desta linhagem.
                      </p>
                    </div>
                  )}

                  {species.extraSkillChoiceCount ? (
                    <div className="space-y-2">
                      <span className="block text-xs font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                        {species.extraSkillChoiceLabel ?? `Perícia extra de ${species.name}`} ({character.speciesSkillChoices.length}/{species.extraSkillChoiceCount})
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {(species.extraSkillOptions
                          ? COMPENDIUM.skills.filter((d) => species.extraSkillOptions!.includes(d.key))
                          : COMPENDIUM.skills
                        ).map((def) => {
                          const checked = character.speciesSkillChoices.includes(def.key);
                          const otherSources = (computed.skillSources[def.key] ?? []).filter(
                            (src) => !src.startsWith('Espécie (')
                          );
                          const blocked = !checked && otherSources.length > 0;
                          return (
                            <button
                              key={def.key}
                              type="button"
                              disabled={blocked}
                              title={
                                blocked
                                  ? `Já obtida via: ${otherSources.join(', ')}`
                                  : undefined
                              }
                              onClick={() => onToggleSpeciesSkill(def.key)}
                              className={`px-2.5 py-1 rounded-md border text-[11px] font-medium transition-colors ${
                                checked
                                  ? 'bg-[#7F1D1D] dark:bg-[#B8322E] border-[#7F1D1D] dark:border-[#B8322E] text-white cursor-pointer'
                                  : blocked
                                    ? 'border-[#DCD7CD] dark:border-[#2B3342] text-[#78716C] dark:text-[#64748B] line-through opacity-50 cursor-not-allowed'
                                    : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#1C1917] dark:text-[#E2E8F0] hover:border-[#7F1D1D]/50 cursor-pointer'
                              }`}
                            >
                              {def.label}
                              {blocked && (
                                <span className="ml-1 no-underline inline-block text-[10px] font-normal">
                                  ({otherSources[0]})
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ) : null}

                  {species.extraOriginFeatCount ? (() => {
                    const currentSpFeatId =
                      character.featSelections.find((f) => f.slotId === 'species-origin-1')?.featId ?? '';
                    const currentSpSpec = getFeatGrantSpec(currentSpFeatId);
                    return (
                      <div className="space-y-2">
                        <span className="block text-xs font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                          Talento de Origem extra ({species.name})
                        </span>
                        <select
                          value={currentSpFeatId}
                          onChange={(e) => {
                            const nextFeatId = e.target.value;
                            onApplySanitizedUpdate((p) => {
                              const prevSel = p.featSelections.find((f) => f.slotId === 'species-origin-1');
                              const rest = p.featSelections.filter((f) => f.slotId !== 'species-origin-1');
                              if (!nextFeatId) {
                                return { ...p, featSelections: rest };
                              }
                              return {
                                ...p,
                                featSelections: [
                                  ...rest,
                                  buildFeatSelectionForSlot(
                                    'species-origin-1',
                                    `Espécie (${species.name})`,
                                    1,
                                    ['Origem'],
                                    nextFeatId,
                                    prevSel
                                  ),
                                ],
                              };
                            });
                          }}
                          className="w-full sm:w-80 px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#161A22] text-xs"
                        >
                          <option value="">— Escolha um Talento de Origem —</option>
                          {COMPENDIUM.feats
                            .filter((f) => f.category === 'Origem')
                            .map((f) => {
                              const srcMeta = resolveSourceBook(f.source);
                              return (
                                <option key={f.id} value={f.id}>
                                  {f.name}{srcMeta.id !== 'phb-2024' ? ` [${srcMeta.shortLabel}]` : ''}
                                </option>
                              );
                            })}
                        </select>
                        {currentSpSpec?.mode && (
                          <p className="text-[11px] text-[#7F1D1D] dark:text-[#FCA5A5]">
                            Este talento inclui: {currentSpSpec.label}.
                          </p>
                        )}
                      </div>
                    );
                  })() : null}

                  {/* DESCRIÇÕES E TRAÇOS LOGO ABAIXO DAS ESCOLHAS */}
                  {selectedLineage && (
                    <div className="p-3.5 rounded-xl bg-white dark:bg-[#161A22] border border-[#E5E2DA] dark:border-[#262D3B] space-y-2 text-xs min-w-0 break-words">
                      <p className="text-[#1C1917] dark:text-[#E2E8F0] leading-relaxed whitespace-pre-line">{selectedLineage.description}</p>
                      {selectedLineage.lore && (
                        <p className="text-[#57534E] dark:text-[#94A3B8] italic">{selectedLineage.lore}</p>
                      )}
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-mono text-[#7F1D1D] dark:text-[#F87171]">
                        {selectedLineage.overrideSpeedFeet && (
                          <span>Deslocamento: {Math.round(selectedLineage.overrideSpeedFeet * 0.3 * 10) / 10} m</span>
                        )}
                        {selectedLineage.overrideDarkvisionFeet && (
                          <span>Visão no Escuro: {Math.round(selectedLineage.overrideDarkvisionFeet * 0.3 * 10) / 10} m</span>
                        )}
                      </div>
                      {selectedLineage.spellsByLevel && selectedLineage.spellsByLevel.length > 0 && (
                        <div className="pt-2 border-t border-[#E5E2DA] dark:border-[#262D3B] flex flex-wrap gap-3 text-[11px]">
                          {selectedLineage.spellsByLevel.map((lnSp) => (
                            <span key={`${lnSp.level}-${lnSp.name}`} className="text-[#57534E] dark:text-[#CBD5E1]">
                              <strong className="font-mono">Nv.{lnSp.level}:</strong> {lnSp.name}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {species.traits.length > 0 && (
                    <div className="space-y-2 text-[11px]">
                      {species.traits.map((tr) => (
                        <div
                          key={tr.id}
                          className="p-2.5 rounded-lg bg-white dark:bg-[#161A22] border border-[#E5E2DA] dark:border-[#262D3B] space-y-0.5"
                        >
                          <p className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">{tr.name}</p>
                          <p className="text-[#57534E] dark:text-[#CBD5E1] leading-relaxed whitespace-pre-line">{tr.description}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </Fragment>
          );
        })}
      </div>

      <ImageLightbox
        open={Boolean(lightboxSpecies)}
        src={lightboxSpecies?.src}
        title={lightboxSpecies?.name ?? ''}
        subtitle={lightboxSpecies?.subtitle}
        onClose={() => setLightboxSpecies(null)}
      />
    </div>
  );
}
