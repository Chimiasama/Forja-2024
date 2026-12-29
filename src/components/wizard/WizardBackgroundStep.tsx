import { Fragment, useRef, useState } from 'react';
import { AbilityKey, Background, Character } from '../../types/dnd2024';
import { COMPENDIUM } from '../../data';
import { ABILITY_LABELS, ABILITY_ORDER } from '../../rules/calculator';
import { getFeatGrantSpec } from '../../rules/proficiencies';
import { getBackgroundArt } from '../../utils/backgroundArt';
import { ImageLightbox } from '../ImageLightbox';
import { SourceBadge } from '../SourceBadge';
import { SourceLegend } from '../SourceLegend';
import { SourceBookId, isSourceEnabled } from '../../data/sources';
import {
  getBackgroundDuplicateSkills,
  getBackgroundToolChoiceSpec,
} from '../../rules/backgroundChoices';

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
  const selectedPanelRef = useRef<HTMLDivElement | null>(null);
  const visibleBackgrounds = COMPENDIUM.backgrounds.filter(
    (bg) => bg.id === character.backgroundId || isSourceEnabled(bg.source, enabledSources)
  );

  const handleSelect = (bgId: string) => {
    onSelectBackground(bgId);
    window.setTimeout(() => {
      selectedPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  };

  const activeBonusSummary = background
    ? character.backgroundAbilities.mode === '1-1-1'
      ? background.allowedAbilities.map((a) => `+1 ${ABILITY_LABELS[a].short}`).join(' · ')
      : (() => {
          const p2 =
            character.backgroundAbilities.plusTwo &&
            background.allowedAbilities.includes(character.backgroundAbilities.plusTwo)
              ? character.backgroundAbilities.plusTwo
              : undefined;
          const p1 =
            character.backgroundAbilities.plusOne &&
            character.backgroundAbilities.plusOne !== p2 &&
            background.allowedAbilities.includes(character.backgroundAbilities.plusOne)
              ? character.backgroundAbilities.plusOne
              : undefined;
          if (!p2 && !p1) return 'Escolha +2 / +1';
          if (p2 && !p1) return `+2 ${ABILITY_LABELS[p2].short} · escolha +1`;
          if (!p2 && p1) return `Escolha +2 · +1 ${ABILITY_LABELS[p1].short}`;
          return `+2 ${ABILITY_LABELS[p2!].short} · +1 ${ABILITY_LABELS[p1!].short}`;
        })()
    : '—';

  return (
    <div className="space-y-5">
      <p className="text-sm text-[#57534E] dark:text-[#CBD5E1]">
        Na edição 2024, sua profissão/biografia se chama <strong className="text-[#1C1917] dark:text-white">Antecedente</strong>. Ao escolher um card abaixo, as escolhas de atributo (+2/+1 ou +1/+1/+1) abrem <strong className="text-[#1C1917] dark:text-white">logo no topo do painel selecionado</strong>.
      </p>

      {/* Atalho superior para não precisar rolar dezenas de opções */}
      {background && (
        <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#F9F0F0] dark:bg-[#2A191B] border border-[#7F1D1D]/35 dark:border-[#DC4C46]/40 text-xs">
          <div className="min-w-0">
            <span className="text-[#57534E] dark:text-[#CBD5E1]">Selecionado: </span>
            <strong className="text-[#1C1917] dark:text-white">{background.name}</strong>
            <span className="mx-1.5 text-[#A8A29E]">·</span>
            <span className="font-mono font-semibold text-[#7F1D1D] dark:text-[#FCA5A5]">
              {activeBonusSummary}
            </span>
          </div>
          <button
            type="button"
            onClick={() => selectedPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
            className="text-[11px] font-semibold text-[#7F1D1D] dark:text-[#FCA5A5] underline underline-offset-2 cursor-pointer shrink-0"
          >
            Editar escolhas de {background.name}
          </button>
        </div>
      )}

      <SourceLegend />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {visibleBackgrounds.map((bg) => {
          const selected = bg.id === character.backgroundId;
          const originFeat = COMPENDIUM.feats.find((f) => f.id === bg.originFeatId);
          const art = getBackgroundArt(bg.id);
          return (
            <Fragment key={bg.id}>
              <div
                onClick={() => handleSelect(bg.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelect(bg.id);
                  }
                }}
                className={`rounded-xl border text-left transition-colors cursor-pointer overflow-hidden flex flex-col ${
                  selected
                    ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#F9F0F0] dark:bg-[#2A191B] ring-1 ring-[#7F1D1D]/25 dark:ring-[#DC4C46]/30'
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
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                      <span className="font-display text-2xl font-bold text-[#1C1917] dark:text-[#F8FAFC] leading-tight break-words">
                        {bg.name}
                      </span>
                      <SourceBadge source={bg.source} />
                    </div>
                    {originFeat?.name && (
                      <p className="text-[11px] font-semibold text-[#7F1D1D] dark:text-[#F87171]">
                        Talento de Origem: {originFeat.name}
                      </p>
                    )}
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

              {selected && background && (
                <div
                  ref={selectedPanelRef}
                  className="col-span-full min-w-0 p-4 rounded-xl bg-[#FAF9F6] dark:bg-[#12161D] border-2 border-[#7F1D1D]/50 dark:border-[#DC4C46]/50 space-y-4 scroll-mt-24"
                >
                  {/* Cabeçalho + alternância +2/+1 vs +1/+1/+1 logo no topo */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E2DA] dark:border-[#262D3B] pb-2.5">
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#7F1D1D] dark:text-[#FCA5A5]">
                        Escolhas de atributo — {background.name}
                      </span>
                      <span className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                        Distribua os bônus de origem entre {background.allowedAbilities.map((a) => ABILITY_LABELS[a].full).join(', ')}.
                      </span>
                    </div>
                    <div className="flex items-center gap-1 p-0.5 bg-[#E5E2DA] dark:bg-[#1D2330] rounded-md">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateCharacter((p) => ({
                            ...p,
                            backgroundAbilities: {
                              mode: '2-1',
                              plusTwo: undefined,
                              plusOne: undefined,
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

                  {/* Seletores de +2/+1 imediatamente visíveis no topo */}
                  {character.backgroundAbilities.mode === '2-1' && (() => {
                    const validPlusTwo =
                      character.backgroundAbilities.plusTwo &&
                      background.allowedAbilities.includes(character.backgroundAbilities.plusTwo)
                        ? character.backgroundAbilities.plusTwo
                        : '';
                    const validPlusOne =
                      character.backgroundAbilities.plusOne &&
                      character.backgroundAbilities.plusOne !== validPlusTwo &&
                      background.allowedAbilities.includes(character.backgroundAbilities.plusOne)
                        ? character.backgroundAbilities.plusOne
                        : '';

                    return (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <label className="block space-y-1">
                          <span className="text-[11px] font-semibold text-[#1C1917] dark:text-[#F1F5F9]">+2 em</span>
                          <select
                            value={validPlusTwo}
                            onChange={(e) => {
                              const raw = e.target.value as AbilityKey | '';
                              const val = raw || undefined;
                              const nextPlusOne =
                                val && validPlusOne === val
                                  ? undefined
                                  : (validPlusOne || undefined);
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
                            <option value="">— Escolha +2 —</option>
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
                          <span className="text-[11px] font-semibold text-[#1C1917] dark:text-[#F1F5F9]">+1 em</span>
                          <select
                            value={validPlusOne}
                            onChange={(e) => {
                              const raw = e.target.value as AbilityKey | '';
                              onUpdateCharacter((p) => ({
                                ...p,
                                backgroundAbilities: {
                                  mode: '2-1',
                                  plusTwo: validPlusTwo || undefined,
                                  plusOne: raw || undefined,
                                },
                              }));
                            }}
                            className="w-full px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] text-xs"
                          >
                            <option value="">— Escolha +1 —</option>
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

                  {/* Prévia dos atributos finais */}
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

                  {/* Benefícios e descrição abaixo das escolhas */}
                  <div className="pt-2.5 border-t border-[#E5E2DA] dark:border-[#262D3B] space-y-1.5 text-[11px] text-[#57534E] dark:text-[#CBD5E1]">
                    <p>{background.summary}</p>
                    <p>
                      <strong className="text-[#1C1917] dark:text-[#F1F5F9]">Perícias incluídas:</strong>{' '}
                      {background.skillProficiencies
                        .map((sk) => COMPENDIUM.skills.find((d) => d.key === sk)?.label ?? sk)
                        .join(', ')}
                      {' · '}
                      <strong className="text-[#1C1917] dark:text-[#F1F5F9]">Ferramenta:</strong>{' '}
                      {background.toolProficiency}
                      {' · '}
                      <strong className="text-[#1C1917] dark:text-[#F1F5F9]">Ouro:</strong>{' '}
                      {background.startingGold} PO
                    </p>
                    {(() => {
                      const toolSpec = getBackgroundToolChoiceSpec(background);
                      const dupSkills = getBackgroundDuplicateSkills(character);
                      return (
                        <div className="space-y-2 pt-1.5">
                          {toolSpec && (
                            <label className="block space-y-1">
                              <span className="text-[11px] font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                                Escolha da ferramenta ({toolSpec.label})
                              </span>
                              <select
                                value={character.backgroundToolChoice ?? ''}
                                onChange={(e) =>
                                  onUpdateCharacter((p) => ({
                                    ...p,
                                    backgroundToolChoice: e.target.value || undefined,
                                  }))
                                }
                                className="w-full sm:max-w-sm px-3 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] text-xs text-[#1C1917] dark:text-[#F1F5F9]"
                              >
                                <option value="">— Selecione {toolSpec.label} —</option>
                                {toolSpec.options.map((opt) => (
                                  <option key={opt} value={opt}>
                                    {opt}
                                  </option>
                                ))}
                              </select>
                            </label>
                          )}
                          {dupSkills.length > 0 && (
                            <p className="px-2.5 py-1.5 rounded-lg border border-[#D97706]/40 bg-[#FEF3C7]/60 dark:bg-[#451A03]/30 text-[11px] text-[#92400E] dark:text-[#FCD34D]">
                              Perícia duplicada com classe/espécie:{' '}
                              <strong>
                                {dupSkills
                                  .map((sk) => COMPENDIUM.skills.find((d) => d.key === sk)?.label ?? sk)
                                  .join(', ')}
                              </strong>
                              . Pela regra 2024, escolha outra perícia na etapa de Perícias.
                            </p>
                          )}
                        </div>
                      );
                    })()}
                    {(() => {
                      const bgFeat = COMPENDIUM.feats.find((f) => f.id === background.originFeatId);
                      const grantSpec = getFeatGrantSpec(bgFeat?.id);
                      if (!bgFeat) return null;
                      return (
                        <p>
                          <strong className="text-[#1C1917] dark:text-[#F1F5F9]">Talento de Origem:</strong>{' '}
                          {bgFeat.name}
                          {grantSpec?.mode ? ` — inclui ${grantSpec.label} (configurado no passo Perícias).` : ''}
                        </p>
                      );
                    })()}
                  </div>
                </div>
              )}
            </Fragment>
          );
        })}
      </div>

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
