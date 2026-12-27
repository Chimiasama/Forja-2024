import { useState } from 'react';
import { AbilityKey, Background, Character } from '../../types/dnd2024';
import { COMPENDIUM } from '../../data';
import { ABILITY_LABELS, ABILITY_ORDER } from '../../rules/calculator';
import { getFeatGrantSpec } from '../../rules/proficiencies';
import { getBackgroundArt } from '../../utils/backgroundArt';
import { ImageLightbox } from '../ImageLightbox';
import { SourceBadge } from '../SourceBadge';
import { SourceLegend } from '../SourceLegend';
import { SourceBookId, isSourceEnabled } from '../../data/sources';

interface WizardBackgroundStepProps {
  character: Character;
  background?: Background;
  enabledSources: SourceBookId[];
  onSelectBackground: (backgroundId: string) => void;
  onUpdateCharacter: (updater: (c: Character) => Character) => void;
}

export function WizardBackgroundStep({
  character,
  background,
  enabledSources,
  onSelectBackground,
  onUpdateCharacter,
}: WizardBackgroundStepProps) {
  const [lightboxBg, setLightboxBg] = useState<{ src: string; name: string; subtitle: string } | null>(null);
  const visibleBackgrounds = COMPENDIUM.backgrounds.filter(
    (bg) => bg.id === character.backgroundId || isSourceEnabled(bg.source, enabledSources)
  );

  return (
    <div className="space-y-6">
      <p className="text-sm text-[#57534E] dark:text-[#CBD5E1]">
        Na edição 2024, sua profissão/biografia se chama <strong className="text-[#1C1917] dark:text-white">Antecedente</strong>. Ele define seu bônus de atributos (+2/+1 ou +1/+1/+1), um Talento de Origem, duas perícias e ouro inicial.
      </p>

      <SourceLegend />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {visibleBackgrounds.map((bg) => {
          const selected = bg.id === character.backgroundId;
          const originFeat = COMPENDIUM.feats.find((f) => f.id === bg.originFeatId);
          const art = getBackgroundArt(bg.id);
          return (
            <div
              key={bg.id}
              onClick={() => onSelectBackground(bg.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectBackground(bg.id);
                }
              }}
              className={`rounded-xl border text-left transition-colors cursor-pointer overflow-hidden flex flex-col ${
                selected
                  ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#F9F0F0] dark:bg-[#2A191B]'
                  : 'border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] hover:border-[#B9B2A4] dark:hover:border-[#3B4559]'
              }`}
            >
              {art && (
                <div className="relative aspect-[10/3] w-full overflow-hidden bg-[#161A22]">
                  <img
                    src={art}
                    alt={`Ilustração de ${bg.name}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <button
                    type="button"
                    aria-label={`Ampliar ilustração de ${bg.name}`}
                    title={`Ampliar ilustração de ${bg.name}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxBg({
                        src: art,
                        name: bg.name,
                        subtitle: `${originFeat?.name ?? ''} · ${bg.startingGold} PO`,
                      });
                    }}
                    className="absolute bottom-2 right-2 px-2 py-1 rounded-md bg-black/60 hover:bg-black/80 text-white text-[10px] font-medium backdrop-blur-[2px] cursor-zoom-in"
                  >
                    Ampliar
                  </button>
                </div>
              )}
              <div className="p-4 space-y-2 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 min-w-0">
                    <span className="font-display text-2xl font-bold text-[#1C1917] dark:text-[#F8FAFC] truncate">
                      {bg.name}
                    </span>
                    <SourceBadge source={bg.source} />
                  </span>
                  <span className="text-[11px] font-medium text-[#7F1D1D] dark:text-[#F87171] shrink-0">
                    {originFeat?.name ?? ''}
                  </span>
                </div>
                <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                  Atributos: {bg.allowedAbilities.map((a) => ABILITY_LABELS[a].short).join(', ')} · Ouro: {bg.startingGold} PO
                </p>
                <p className="text-xs text-[#57534E] dark:text-[#CBD5E1]">{bg.summary}</p>
                <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                  Perícias: {bg.skillProficiencies.map((sk) => COMPENDIUM.skills.find((d) => d.key === sk)?.label ?? sk).join(', ')} · {bg.toolProficiency}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {background && (
        <div className="p-4 rounded-xl bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
              Distribuição de atributos de {background.name}
            </span>
            <div className="flex items-center gap-1 p-0.5 bg-[#E5E2DA] dark:bg-[#1D2330] rounded-md">
              <button
                type="button"
                onClick={() =>
                  onUpdateCharacter((p) => ({
                    ...p,
                    backgroundAbilities: {
                      mode: '2-1',
                      plusTwo: background.allowedAbilities[0],
                      plusOne: background.allowedAbilities[1],
                    },
                  }))
                }
                className={`px-3 py-1 text-xs rounded cursor-pointer ${
                  character.backgroundAbilities.mode === '2-1'
                    ? 'bg-white dark:bg-[#2B3342] text-[#1C1917] dark:text-white font-semibold'
                    : 'text-[#57534E] dark:text-[#94A3B8]'
                }`}
              >
                +2 / +1
              </button>
              <button
                type="button"
                onClick={() =>
                  onUpdateCharacter((p) => ({
                    ...p,
                    backgroundAbilities: { mode: '1-1-1' },
                  }))
                }
                className={`px-3 py-1 text-xs rounded cursor-pointer ${
                  character.backgroundAbilities.mode === '1-1-1'
                    ? 'bg-white dark:bg-[#2B3342] text-[#1C1917] dark:text-white font-semibold'
                    : 'text-[#57534E] dark:text-[#94A3B8]'
                }`}
              >
                +1 / +1 / +1
              </button>
            </div>
          </div>

          {/* Referência rápida de atributos com prévia dos bônus do antecedente */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
            {ABILITY_ORDER.map((ab) => {
              const baseVal = character.baseAbilities[ab];
              const bonus =
                character.backgroundAbilities.mode === '1-1-1'
                  ? background.allowedAbilities.includes(ab)
                    ? 1
                    : 0
                  : character.backgroundAbilities.plusTwo === ab
                    ? 2
                    : character.backgroundAbilities.plusOne === ab
                      ? 1
                      : 0;
              const nextVal = baseVal + bonus;
              const mod = Math.floor((nextVal - 10) / 2);
              return (
                <div
                  key={ab}
                  className={`px-2 py-1.5 rounded-lg border text-center tabular-nums ${
                    bonus > 0
                      ? 'border-[#7F1D1D]/50 dark:border-[#DC4C46]/60 bg-[#FAF5F5] dark:bg-[#2A191B]'
                      : 'border-[#E5E2DA] dark:border-[#262D3B] bg-white dark:bg-[#161A22]'
                  }`}
                >
                  <div className="text-[10px] font-bold uppercase text-[#57534E] dark:text-[#94A3B8]">
                    {ABILITY_LABELS[ab].short}
                  </div>
                  <div className="font-mono text-xs font-bold text-[#1C1917] dark:text-white">
                    {bonus > 0 ? (
                      <>
                        <span className="text-[#78716C] dark:text-[#64748B] font-normal">
                          {baseVal}→
                        </span>
                        <span className="text-[#7F1D1D] dark:text-[#FCA5A5]">{nextVal}</span>
                      </>
                    ) : (
                      baseVal
                    )}
                  </div>
                  <div className="font-mono text-[10px] text-[#57534E] dark:text-[#94A3B8]">
                    {mod >= 0 ? `+${mod}` : mod}
                    {bonus > 0 ? ` (+${bonus})` : ''}
                  </div>
                </div>
              );
            })}
          </div>

          {character.backgroundAbilities.mode === '2-1' && (() => {
            const validPlusTwo =
              character.backgroundAbilities.plusTwo &&
              background.allowedAbilities.includes(character.backgroundAbilities.plusTwo)
                ? character.backgroundAbilities.plusTwo
                : background.allowedAbilities[0];
            const validPlusOne =
              character.backgroundAbilities.plusOne &&
              character.backgroundAbilities.plusOne !== validPlusTwo &&
              background.allowedAbilities.includes(character.backgroundAbilities.plusOne)
                ? character.backgroundAbilities.plusOne
                : background.allowedAbilities.find((a) => a !== validPlusTwo) ?? background.allowedAbilities[1];

            return (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">+2 em</span>
                  <select
                    value={validPlusTwo}
                    onChange={(e) => {
                      const val = e.target.value as AbilityKey;
                      const nextPlusOne =
                        validPlusOne === val
                          ? background.allowedAbilities.find((a) => a !== val)
                          : validPlusOne;
                      onUpdateCharacter((p) => ({
                        ...p,
                        backgroundAbilities: {
                          mode: '2-1',
                          plusTwo: val,
                          plusOne: nextPlusOne,
                        },
                      }));
                    }}
                    className="w-full px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] text-xs"
                  >
                    {background.allowedAbilities.map((ab) => {
                      const baseVal = character.baseAbilities[ab];
                      const nextVal = baseVal + 2;
                      const mod = Math.floor((nextVal - 10) / 2);
                      return (
                        <option key={ab} value={ab}>
                          {ABILITY_LABELS[ab].full} ({baseVal} → {nextVal}, {mod >= 0 ? `+${mod}` : mod})
                        </option>
                      );
                    })}
                  </select>
                </label>
                <label className="block space-y-1">
                  <span className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">+1 em</span>
                  <select
                    value={validPlusOne}
                    onChange={(e) =>
                      onUpdateCharacter((p) => ({
                        ...p,
                        backgroundAbilities: {
                          mode: '2-1',
                          plusTwo: validPlusTwo,
                          plusOne: e.target.value as AbilityKey,
                        },
                      }))
                    }
                    className="w-full px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] text-xs"
                  >
                    {background.allowedAbilities
                      .filter((ab) => ab !== validPlusTwo)
                      .map((ab) => {
                        const baseVal = character.baseAbilities[ab];
                        const nextVal = baseVal + 1;
                        const mod = Math.floor((nextVal - 10) / 2);
                        return (
                          <option key={ab} value={ab}>
                            {ABILITY_LABELS[ab].full} ({baseVal} → {nextVal}, {mod >= 0 ? `+${mod}` : mod})
                          </option>
                        );
                      })}
                  </select>
                </label>
              </div>
            );
          })()}
          {(() => {
            const bgFeat = COMPENDIUM.feats.find((f) => f.id === background.originFeatId);
            const grantSpec = getFeatGrantSpec(bgFeat?.id);
            if (!bgFeat || !grantSpec?.mode) return null;
            return (
              <div className="pt-2 border-t border-[#E5E2DA] dark:border-[#262D3B] text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                O talento de origem <strong className="text-[#1C1917] dark:text-[#E2E8F0]">{bgFeat.name}</strong> inclui: {grantSpec.label}.
              </div>
            );
          })()}
        </div>
      )}

      <ImageLightbox
        open={Boolean(lightboxBg)}
        src={lightboxBg?.src}
        title={lightboxBg?.name ?? ''}
        subtitle={lightboxBg?.subtitle}
        onClose={() => setLightboxBg(null)}
      />
    </div>
  );
}
