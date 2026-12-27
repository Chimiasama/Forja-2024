import { useState } from 'react';
import { ZoomIn } from 'lucide-react';
import { Character, SkillKey, Species } from '../../types/dnd2024';
import { COMPENDIUM } from '../../data';
import { ABILITY_LABELS, buildFeatSelectionForSlot } from '../../rules/calculator';
import { getFeatGrantSpec } from '../../rules/proficiencies';
import { getSpeciesPortrait } from '../../utils/speciesPortraits';
import { ImageLightbox } from '../ImageLightbox';
import { SourceBookId, isSourceEnabled } from '../../data/sources';

interface WizardSpeciesStepProps {
  character: Character;
  species?: Species;
  enabledSources: SourceBookId[];
  onSelectSpecies: (speciesId: string) => void;
  onToggleSpeciesSkill: (skill: SkillKey) => void;
  onUpdateCharacter: (updater: (c: Character) => Character) => void;
  onApplySanitizedUpdate: (updater: (c: Character) => Character) => void;
}

export function WizardSpeciesStep({
  character,
  species,
  enabledSources,
  onSelectSpecies,
  onToggleSpeciesSkill,
  onUpdateCharacter,
  onApplySanitizedUpdate,
}: WizardSpeciesStepProps) {
  const [lightboxSpecies, setLightboxSpecies] = useState<{ src: string; name: string; subtitle: string } | null>(null);
  const visibleSpecies = COMPENDIUM.species.filter(
    (sp) => sp.id === character.speciesId || isSourceEnabled(sp.source, enabledSources)
  );

  return (
    <div className="space-y-6">
      <p className="text-sm text-[#57534E] dark:text-[#CBD5E1]">
        Escolha sua <strong className="text-[#1C1917] dark:text-white">Espécie (Raça)</strong>, linhagem e tamanho.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {visibleSpecies.map((sp) => {
          const selected = sp.id === character.speciesId;
          const portrait = getSpeciesPortrait(sp.id);
          const subtitle = `${sp.sizes.join(' / ')}${sp.darkvision ? ` · Visão no escuro ${sp.darkvision * 0.3} m` : ''}`;
          return (
            <button
              key={sp.id}
              type="button"
              onClick={() => onSelectSpecies(sp.id)}
              className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer flex items-start gap-3 ${
                selected
                  ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#F9F0F0] dark:bg-[#2A191B]'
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
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-2xl font-bold text-[#1C1917] dark:text-[#F8FAFC] leading-tight">
                    {sp.name}
                  </span>
                  <span className="font-mono text-xs text-[#57534E] dark:text-[#94A3B8] shrink-0">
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

      {species && (
        <div className="pt-4 border-t border-[#E5E2DA] dark:border-[#262D3B] grid grid-cols-1 sm:grid-cols-2 gap-4">
          {species.lineages && species.lineages.length > 0 && (
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                Linhagem de {species.name}
              </span>
              <select
                value={character.lineageId ?? species.lineages[0].id}
                onChange={(e) => onUpdateCharacter((p) => ({ ...p, lineageId: e.target.value }))}
                className="w-full px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-xs"
              >
                {species.lineages.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.name}
                  </option>
                ))}
              </select>
            </label>
          )}

          {species.sizes.length > 1 && (
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                Tamanho
              </span>
              <select
                value={character.chosenSize}
                onChange={(e) =>
                  onUpdateCharacter((p) => ({
                    ...p,
                    chosenSize: e.target.value as Character['chosenSize'],
                  }))
                }
                className="w-full px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-xs"
              >
                {species.sizes.map((sz) => (
                  <option key={sz} value={sz}>
                    {sz}
                  </option>
                ))}
              </select>
            </label>
          )}

          {species.lineages && species.lineages.length > 0 && (() => {
            const selLineage = species.lineages.find((l) => l.id === character.lineageId) ?? species.lineages[0];
            return (
              <div className="sm:col-span-2 p-4 rounded-xl bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] space-y-2.5 text-xs">
                <p className="text-[#1C1917] dark:text-[#E2E8F0] leading-relaxed">{selLineage.description}</p>
                {selLineage.lore && (
                  <p className="text-[#57534E] dark:text-[#94A3B8] italic">{selLineage.lore}</p>
                )}
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-mono text-[#7F1D1D] dark:text-[#F87171]">
                  {selLineage.overrideSpeedFeet && (
                    <span>Deslocamento: {Math.round(selLineage.overrideSpeedFeet * 0.3 * 10) / 10} m</span>
                  )}
                  {selLineage.overrideDarkvisionFeet && (
                    <span>Visão no Escuro: {Math.round(selLineage.overrideDarkvisionFeet * 0.3 * 10) / 10} m</span>
                  )}
                </div>
                {selLineage.spellsByLevel && selLineage.spellsByLevel.length > 0 && (
                  <div className="pt-2 border-t border-[#E5E2DA] dark:border-[#262D3B] flex flex-wrap gap-3 text-[11px]">
                    {selLineage.spellsByLevel.map((sp) => (
                      <span key={`${sp.level}-${sp.name}`} className="text-[#57534E] dark:text-[#CBD5E1]">
                        <strong className="font-mono">Nv.{sp.level}:</strong> {sp.name}
                      </span>
                    ))}
                  </div>
                )}
                {selLineage.allowsSpellcastingAbilityChoice && (
                  <div className="pt-2 border-t border-[#E5E2DA] dark:border-[#262D3B] flex items-center gap-2">
                    <span className="text-[11px] font-semibold">Atributo de conjuração da linhagem:</span>
                    {(['int', 'wis', 'cha'] as const).map((ab) => (
                      <button
                        key={ab}
                        type="button"
                        onClick={() => onUpdateCharacter((p) => ({ ...p, lineageSpellcastingAbility: ab }))}
                        className={`px-2.5 py-1 rounded border text-[11px] font-mono cursor-pointer ${
                          (character.lineageSpellcastingAbility ?? 'int') === ab
                            ? 'bg-[#7F1D1D] dark:bg-[#B8322E] border-[#7F1D1D] dark:border-[#B8322E] text-white'
                            : 'border-[#DCD7CD] dark:border-[#2B3342]'
                        }`}
                      >
                        {ABILITY_LABELS[ab].short}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })()}

          {species.extraSkillChoiceCount ? (
            <div className="sm:col-span-2 space-y-2">
              <span className="block text-xs font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                {species.extraSkillChoiceLabel ?? `Perícia extra de ${species.name}`} ({character.speciesSkillChoices.length}/{species.extraSkillChoiceCount})
              </span>
              <div className="flex flex-wrap gap-1.5">
                {(species.extraSkillOptions
                  ? COMPENDIUM.skills.filter((d) => species.extraSkillOptions!.includes(d.key))
                  : COMPENDIUM.skills
                ).map((def) => {
                  const checked = character.speciesSkillChoices.includes(def.key);
                  return (
                    <button
                      key={def.key}
                      type="button"
                      onClick={() => onToggleSpeciesSkill(def.key)}
                      className={`px-2.5 py-1 rounded-md border text-[11px] font-medium cursor-pointer ${
                        checked
                          ? 'bg-[#7F1D1D] dark:bg-[#B8322E] border-[#7F1D1D] dark:border-[#B8322E] text-white'
                          : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#1C1917] dark:text-[#E2E8F0]'
                      }`}
                    >
                      {def.label}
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
              <div className="sm:col-span-2 space-y-2">
                <span className="block text-xs font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                  Talento de Origem extra ({species.name})
                </span>
                <select
                  value={currentSpFeatId}
                  onChange={(e) => {
                    const nextFeatId = e.target.value;
                    onApplySanitizedUpdate((p) => {
                      const prevSel = p.featSelections.find((f) => f.slotId === 'species-origin-1');
                      return {
                        ...p,
                        featSelections: [
                          ...p.featSelections.filter((f) => f.slotId !== 'species-origin-1'),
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
                  className="w-full sm:w-80 px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-xs"
                >
                  {COMPENDIUM.feats
                    .filter((f) => f.category === 'Origem')
                    .map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.name}
                      </option>
                    ))}
                </select>
                {currentSpSpec?.mode && (
                  <p className="text-[11px] text-[#7F1D1D] dark:text-[#FCA5A5]">
                    Este talento inclui: {currentSpSpec.label}.
                  </p>
                )}
              </div>
            );
          })() : null}
        </div>
      )}
    </div>
  );
}
