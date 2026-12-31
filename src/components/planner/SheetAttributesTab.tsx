import { useState } from 'react';
import { Dices, Plus, X } from 'lucide-react';
import {
  AbilityKey,
  Character,
  ComputedCharacter,
  RollLogEntry,
  SkillKey,
  Species,
} from '../../types/dnd2024';
import { COMPENDIUM } from '../../data';
import { ABILITY_REFERENCE, SKILL_REFERENCE } from '../../data/abilityAndSkillReference';
import {
  ABILITY_LABELS,
  ABILITY_ORDER,
  formatModifier,
  getConditionRollModifiers,
} from '../../rules/calculator';
import { useThemePalette, useThemeSkin } from '../../utils/themeSkins';

function ProfMarker({
  palette,
  proficient,
  expertise = false,
}: {
  palette: string;
  proficient: boolean;
  expertise?: boolean;
}) {
  if (palette === 'elfico') {
    return (
      <svg
        viewBox="0 0 16 16"
        className="w-3.5 h-3.5 shrink-0"
        aria-hidden="true"
      >
        <path d="M8 1.5c.6 0 1 .4 1 1v.8" stroke="#5C4024" strokeWidth="1.4" strokeLinecap="round" fill="none" />
        <path
          d="M3.2 6.8C3.2 4.9 5.3 3.5 8 3.5s4.8 1.4 4.8 3.3z"
          fill={expertise ? '#B45309' : proficient ? '#6B4A2B' : 'none'}
          stroke="#5C4024"
          strokeWidth="1.2"
        />
        <path
          d="M4.1 6.8c0 3.7 1.8 6.4 3.9 7.2 2.1-.8 3.9-3.5 3.9-7.2z"
          fill={expertise ? '#4C7C38' : proficient ? '#739B53' : 'none'}
          stroke="#5C4024"
          strokeWidth="1.2"
        />
        {expertise && <circle cx="8" cy="10" r="1.4" fill="#FEF3C7" />}
      </svg>
    );
  }
  if (palette === 'gelo') {
    return (
      <svg
        viewBox="0 0 16 16"
        className="w-3.5 h-3.5 shrink-0"
        aria-hidden="true"
      >
        <g stroke={expertise ? '#0369A1' : proficient ? '#0284C7' : '#7AA5C4'} strokeWidth={proficient || expertise ? '1.5' : '1'} strokeLinecap="round">
          <line x1="8" y1="1.8" x2="8" y2="14.2" />
          <line x1="2.6" y1="4.9" x2="13.4" y2="11.1" />
          <line x1="13.4" y1="4.9" x2="2.6" y2="11.1" />
        </g>
        {(proficient || expertise) && (
          <circle cx="8" cy="8" r={expertise ? '2.8' : '2'} fill={expertise ? '#0369A1' : '#38BDF8'} />
        )}
      </svg>
    );
  }
  return (
    <span className="font-mono text-[#7F1D1D] dark:text-[#F87171]">
      {expertise ? '◆' : proficient ? '●' : '○'}
    </span>
  );
}

export interface SheetAttributesTabProps {
  character: Character;
  computed: ComputedCharacter;
  species: Species | undefined;
  rollMode: 'normal' | 'vantagem' | 'desvantagem';
  setRollMode: (mode: 'normal' | 'vantagem' | 'desvantagem') => void;
  isBarbarianRageActive: boolean;
  isGoliathLargeActive: boolean;
  hasGnomeCunning: boolean;
  toggleCondition: (condId: string) => void;
  rollD20WithRules: (
    label: string,
    modifier: number,
    options?: {
      advReasons?: string[];
      disReasons?: string[];
      autoFailReason?: string;
      situationalNote?: string;
    }
  ) => RollLogEntry;
}

type RefModalTarget =
  | { kind: 'ability'; key: AbilityKey; focusSave?: boolean }
  | { kind: 'skill'; key: SkillKey };

export function SheetAttributesTab({
  character,
  computed,
  species,
  rollMode,
  setRollMode,
  isBarbarianRageActive,
  isGoliathLargeActive,
  hasGnomeCunning,
  toggleCondition,
  rollD20WithRules,
}: SheetAttributesTabProps) {
  const [inspectedCondId, setInspectedCondId] = useState<string | null>(null);
  const [showConditionPicker, setShowConditionPicker] = useState(false);
  const [refTarget, setRefTarget] = useState<RefModalTarget | null>(null);
  const themePalette = useThemePalette();
  const themeSkin = useThemeSkin();

  const rollAbilityCheck = (k: AbilityKey) => {
    const mod = computed.abilityModifiers[k] - computed.exhaustionPenalty;
    const cond = getConditionRollModifiers(computed, 'ability', { ability: k });
    const adv = [
      ...cond.advReasons,
      ...(k === 'str' && isBarbarianRageActive ? ['Fúria'] : []),
      ...(k === 'str' && isGoliathLargeActive ? ['Forma Grande'] : []),
    ];
    rollD20WithRules(`Teste de ${ABILITY_LABELS[k].full}`, mod, {
      advReasons: adv,
      disReasons: cond.disReasons,
      autoFailReason: cond.autoFailReason,
      situationalNote:
        species?.id === 'golias' && k === 'str'
          ? 'Porte Poderoso: Vantagem para encerrar Imobilizado.'
          : undefined,
    });
  };

  const rollSavingThrow = (k: AbilityKey) => {
    const save = computed.savingThrows[k];
    const cond = getConditionRollModifiers(computed, 'save', { ability: k });
    rollD20WithRules(`Salvaguarda: ${ABILITY_LABELS[k].full}`, save.modifier, {
      autoFailReason: cond.autoFailReason,
      advReasons: [
        ...cond.advReasons,
        ...(k === 'str' && isBarbarianRageActive ? ['Fúria'] : []),
        ...(hasGnomeCunning && (k === 'int' || k === 'wis' || k === 'cha')
          ? ['Astúcia de Gnomo']
          : []),
      ],
      disReasons: cond.disReasons,
      situationalNote:
        k === 'con' && species?.id === 'anao'
          ? 'Resistência a Toxinas: Vant. contra Envenenado.'
          : k === 'wis' && species?.id === 'elfo'
            ? 'Ancestralidade Feérica: Vant. contra Enfeitiçado.'
            : k === 'wis' && species?.id === 'halfling'
              ? 'Corajoso: Vant. contra Amedrontado.'
              : undefined,
    });
  };

  const rollSkillCheck = (key: SkillKey) => {
    const def = COMPENDIUM.skills.find((d) => d.key === key);
    if (!def) return;
    const sk = computed.skills[key];
    const cond = getConditionRollModifiers(computed, 'skill', {
      ability: def.ability,
      skill: def.key,
    });
    const adv = [
      ...cond.advReasons,
      ...(def.ability === 'str' && isBarbarianRageActive ? ['Fúria'] : []),
      ...(def.ability === 'str' && isGoliathLargeActive ? ['Forma Grande'] : []),
    ];
    const extraNotes = cond.notes.filter((n) => !n.startsWith('Exaustão '));
    rollD20WithRules(`Perícia: ${def.label}`, sk.modifier, {
      advReasons: adv,
      disReasons: cond.disReasons,
      autoFailReason: cond.autoFailReason,
      situationalNote: extraNotes.length > 0 ? extraNotes.join(' · ') : undefined,
    });
  };

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2 no-print">
        <p className="text-xs text-[#57534E] dark:text-[#94A3B8]">
          Toque no nome para ver o que faz, ou no dado à direita para rolar.
        </p>
        <div className="theme-roll-mode flex items-center gap-1 p-0.5 rounded-md bg-[#EFEDE7] dark:bg-[#11151C] text-[11px]">
          {(['normal', 'vantagem', 'desvantagem'] as const).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={rollMode === m}
              onClick={() => setRollMode(m)}
              className={`px-2.5 py-1 rounded capitalize cursor-pointer ${
                rollMode === m
                  ? 'bg-white dark:bg-[#232A37] text-[#1C1917] dark:text-white font-medium shadow-sm'
                  : 'text-[#57534E] dark:text-[#94A3B8]'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* 6 Atributos: toque no card abre explicação; botão de dado no canto superior direito rola */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 tabular-nums">
        {ABILITY_ORDER.map((k) => {
          const mod = computed.abilityModifiers[k] - computed.exhaustionPenalty;
          return (
            <div
              key={k}
              className={`theme-stat-box ${themeSkin?.cardFrame ? 'theme-card-framed' : ''} relative rounded-lg border border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] hover:border-[#9B2C2C] dark:hover:border-[#DC4C46] transition-colors`}
            >
              <button
                type="button"
                onClick={() => setRefTarget({ kind: 'ability', key: k })}
                title={`Ver descrição de ${ABILITY_LABELS[k].full}`}
                className="w-full p-3 text-center cursor-pointer rounded-lg"
              >
                <span className="block text-[10px] font-semibold text-[#57534E] dark:text-[#94A3B8] pr-4">
                  {ABILITY_LABELS[k].short}
                </span>
                <span className="block font-mono text-xl font-bold text-[#7F1D1D] dark:text-[#F87171] my-0.5">
                  {formatModifier(mod)}
                </span>
                <span className="block font-mono text-xs text-[#1C1917] dark:text-[#CBD5E1]">
                  {computed.abilities[k]}
                </span>
              </button>
              <button
                type="button"
                onClick={() => rollAbilityCheck(k)}
                aria-label={`Rolar teste de ${ABILITY_LABELS[k].full}`}
                title={`Rolar teste de ${ABILITY_LABELS[k].full}`}
                className="no-print absolute top-1.5 right-1.5 p-1 rounded-md text-[#78716C] dark:text-[#94A3B8] hover:text-[#7F1D1D] dark:hover:text-[#F87171] hover:bg-[#EFEDE7] dark:hover:bg-[#232A37] cursor-pointer"
              >
                <Dices className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Salvaguardas + Perícias em grade compacta */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
        <div className="sm:col-span-5 space-y-2">
          <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9] border-b border-[#EFEDE7] dark:border-[#232A37] pb-1.5">
            Salvaguardas
          </h3>
          <div className="space-y-0.5">
            {ABILITY_ORDER.map((k) => {
              const save = computed.savingThrows[k];
              return (
                <div
                  key={k}
                  className="w-full px-1 py-0.5 rounded hover:bg-[#FAF9F6] dark:hover:bg-[#1C212C] flex items-center justify-between text-xs"
                >
                  <button
                    type="button"
                    onClick={() => setRefTarget({ kind: 'ability', key: k, focusSave: true })}
                    title={`Ver descrição de Salvaguarda de ${ABILITY_LABELS[k].full}`}
                    className="flex-1 min-w-0 px-1.5 py-1 flex items-center gap-2 text-left text-[#1C1917] dark:text-[#E2E8F0] hover:underline cursor-pointer"
                  >
                    <ProfMarker palette={themePalette} proficient={save.proficient} />
                    <span className="truncate">{ABILITY_LABELS[k].full}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => rollSavingThrow(k)}
                    aria-label={`Rolar salvaguarda de ${ABILITY_LABELS[k].full}`}
                    title={`Rolar salvaguarda de ${ABILITY_LABELS[k].full}`}
                    className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md font-mono font-semibold tabular-nums hover:bg-[#EFEDE7] dark:hover:bg-[#232A37] text-[#1C1917] dark:text-[#F1F5F9] hover:text-[#7F1D1D] dark:hover:text-[#F87171] cursor-pointer shrink-0"
                  >
                    <span>{formatModifier(save.modifier)}</span>
                    <Dices className="w-3.5 h-3.5 text-[#78716C] dark:text-[#94A3B8]" aria-hidden="true" />
                  </button>
                </div>
              );
            })}
          </div>

          <div className="pt-4 space-y-2">
            <div className="flex items-center justify-between border-b border-[#EFEDE7] dark:border-[#232A37] pb-1.5">
              <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                Condições ativas
              </h3>
              <button
                type="button"
                onClick={() => setShowConditionPicker((v) => !v)}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-[#7F1D1D] dark:text-[#F87171] hover:underline cursor-pointer"
              >
                <Plus className="w-3 h-3" />
                {showConditionPicker ? 'Fechar' : 'Condição'}
              </button>
            </div>
            {(() => {
              const activeConds = COMPENDIUM.conditions.filter(
                (cond) =>
                  character.conditions.includes(cond.id) ||
                  (cond.isExhaustion && character.exhaustionLevel > 0)
              );
              const inactiveConds = COMPENDIUM.conditions.filter(
                (cond) =>
                  !character.conditions.includes(cond.id) &&
                  !(cond.isExhaustion && character.exhaustionLevel > 0)
              );
              return (
                <>
                  {activeConds.length === 0 ? (
                    <p className="text-[11px] text-[#78716C] dark:text-[#64748B]">
                      Nenhuma condição ativa.
                    </p>
                  ) : (
                    <div className="flex flex-wrap gap-1.5">
                      {activeConds.map((cond) => (
                        <div
                          key={cond.id}
                          className="inline-flex items-center rounded bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-[11px] overflow-hidden"
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setInspectedCondId((prev) =>
                                prev === cond.id ? null : cond.id
                              )
                            }
                            title="Ver efeitos"
                            className="px-2 py-1 cursor-pointer hover:bg-black/10"
                          >
                            {cond.name}
                            {cond.isExhaustion && character.exhaustionLevel > 0
                              ? ` (${character.exhaustionLevel})`
                              : ''}
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleCondition(cond.id)}
                            aria-label={`Remover ${cond.name}`}
                            title={`Remover ${cond.name}`}
                            className="px-1.5 py-1 border-l border-white/20 hover:bg-black/20 cursor-pointer"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {showConditionPicker && (
                    <div className="p-2 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] flex flex-wrap gap-1.5">
                      {inactiveConds.length === 0 ? (
                        <span className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                          Todas as condições já estão ativas.
                        </span>
                      ) : (
                        inactiveConds.map((cond) => (
                          <button
                            key={cond.id}
                            type="button"
                            title={cond.summary}
                            onClick={() => {
                              toggleCondition(cond.id);
                              setInspectedCondId(cond.id);
                            }}
                            className="px-2 py-1 rounded border text-[11px] bg-white dark:bg-[#161A22] text-[#57534E] dark:text-[#CBD5E1] border-[#E5E2DA] dark:border-[#262D3B] hover:border-[#9B2C2C] cursor-pointer"
                          >
                            + {cond.name}
                          </button>
                        ))
                      )}
                    </div>
                  )}
                </>
              );
            })()}
            {inspectedCondId && (() => {
              const info = COMPENDIUM.conditions.find((c) => c.id === inspectedCondId);
              if (!info) return null;
              return (
                <div className="p-2.5 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] text-[11px] space-y-1">
                  <div className="flex items-center justify-between">
                    <strong className="text-[#1C1917] dark:text-white">{info.name}</strong>
                    <button
                      type="button"
                      onClick={() => setInspectedCondId(null)}
                      className="text-[#78716C] hover:text-[#1C1917] dark:hover:text-white cursor-pointer"
                    >
                      ×
                    </button>
                  </div>
                  <p className="text-[#57534E] dark:text-[#CBD5E1]">{info.summary}</p>
                  {info.bullets && (
                    <ul className="space-y-0.5 text-[#57534E] dark:text-[#94A3B8]">
                      {info.bullets.map((b, i) => (
                        <li key={i}>• {b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })()}
          </div>

          {/* Ferramentas Proficientes com Proveniência */}
          {computed.toolProficiencies.length > 0 && (
            <div className="pt-3 border-t border-[#EFEDE7] dark:border-[#232A37] space-y-1.5">
              <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                Ferramentas ({computed.toolProficiencies.length})
              </h3>
              <ul className="space-y-1 text-[11px]">
                {computed.toolProficiencies.map((t) => (
                  <li
                    key={t.name}
                    title={`Fonte: ${t.sources.join(', ')}`}
                    className="flex flex-col text-[#1C1917] dark:text-[#E2E8F0]"
                  >
                    <span className="font-medium leading-tight">{t.name}</span>
                    <span className="text-[10px] text-[#78716C] dark:text-[#64748B]">
                      {t.sources.join(', ')}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="sm:col-span-7 space-y-2">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#EFEDE7] dark:border-[#232A37] pb-1.5">
            <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
              Perícias (18)
            </h3>
            <span className="text-[10px] text-[#78716C] dark:text-[#94A3B8] font-mono">
              ○ sem prof. · ● proficiente · ◆ especializ.
            </span>
          </div>
          <div className="divide-y divide-[#F0EDE6] dark:divide-[#1D2330]">
            {COMPENDIUM.skills.map((def) => {
              const sk = computed.skills[def.key];
              const srcs = computed.skillSources[def.key] ?? [];
              const expSrcs = computed.expertiseSources[def.key] ?? [];
              const tooltip =
                srcs.length > 0
                  ? `${sk.expertise ? `Especialização (${expSrcs.join(', ')}) · ` : ''}Proficiência: ${srcs.join(', ')}`
                  : 'Sem proficiência — toque para ver o que faz';
              return (
                <div
                  key={def.key}
                  className="w-full px-1 py-0.5 hover:bg-[#FAF9F6] dark:hover:bg-[#1C212C] flex items-center justify-between text-xs"
                >
                  <button
                    type="button"
                    title={tooltip}
                    onClick={() => setRefTarget({ kind: 'skill', key: def.key })}
                    className="flex-1 min-w-0 px-1.5 py-1 flex items-center gap-2 text-left text-[#1C1917] dark:text-[#E2E8F0] hover:underline cursor-pointer"
                  >
                    <span
                      className="w-3.5 shrink-0 inline-flex items-center justify-center"
                      title={sk.expertise ? 'Especialização' : sk.proficient ? 'Proficiente' : ''}
                    >
                      <ProfMarker
                        palette={themePalette}
                        proficient={sk.proficient}
                        expertise={sk.expertise}
                      />
                    </span>
                    <span className="truncate">{def.label}</span>
                    <span className="text-[11px] text-[#78716C] dark:text-[#64748B] shrink-0">
                      {ABILITY_LABELS[def.ability].short}
                    </span>
                    {srcs.length > 0 && (
                      <span className="hidden xl:inline text-[10px] text-[#78716C] dark:text-[#64748B] truncate">
                        · {srcs.map((s) => s.replace(/^Talento \(|\)$|^Antecedente \(|^Classe \(|^Espécie \(/g, '')).join(', ')}
                      </span>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => rollSkillCheck(def.key)}
                    aria-label={`Rolar teste de ${def.label}`}
                    title={`Rolar teste de ${def.label}`}
                    className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md font-mono font-semibold tabular-nums shrink-0 ml-1 hover:bg-[#EFEDE7] dark:hover:bg-[#232A37] text-[#1C1917] dark:text-[#F1F5F9] hover:text-[#7F1D1D] dark:hover:text-[#F87171] cursor-pointer"
                  >
                    <span>{formatModifier(sk.modifier)}</span>
                    <Dices className="w-3.5 h-3.5 text-[#78716C] dark:text-[#94A3B8]" aria-hidden="true" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Modal de referência ao tocar no nome de Atributo, Salvaguarda ou Perícia */}
      {refTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setRefTarget(null);
          }}
        >
          <div className="w-full max-w-md bg-white dark:bg-[#161A22] border border-[#D8D3C8] dark:border-[#2B3342] rounded-xl shadow-2xl overflow-hidden">
            {refTarget.kind === 'ability' ? (() => {
              const info = ABILITY_REFERENCE[refTarget.key];
              const score = computed.abilities[refTarget.key];
              const mod = computed.abilityModifiers[refTarget.key] - computed.exhaustionPenalty;
              const save = computed.savingThrows[refTarget.key];
              return (
                <>
                  <div className="px-5 py-3.5 border-b border-[#E5E2DA] dark:border-[#262D3B] flex items-center justify-between gap-3">
                    <div>
                      <h3 className="text-base font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                        {info.title} ({info.short})
                      </h3>
                      <p className="text-xs font-mono text-[#57534E] dark:text-[#94A3B8] tabular-nums">
                        Valor {score} · Teste {formatModifier(mod)} · Salvaguarda {formatModifier(save.modifier)}
                        {save.proficient ? ' (Proficiente)' : ''}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setRefTarget(null)}
                      aria-label="Fechar explicação"
                      className="p-1.5 rounded-lg text-[#57534E] dark:text-[#94A3B8] hover:bg-[#EFEDE7] dark:hover:bg-[#232A37] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="p-5 space-y-3 text-xs leading-relaxed text-[#1C1917] dark:text-[#CBD5E1]">
                    <p>{info.summary}</p>
                    <div
                      className={`p-3 rounded-lg border ${
                        !refTarget.focusSave
                          ? 'border-[#D8D3C8] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D]'
                          : 'border-[#EFEDE7] dark:border-[#232A37]'
                      }`}
                    >
                      <strong className="block text-[#1C1917] dark:text-[#F1F5F9] mb-1">
                        Teste de {info.title}
                      </strong>
                      <p className="text-[#57534E] dark:text-[#94A3B8]">{info.checkDescription}</p>
                    </div>
                    <div
                      className={`p-3 rounded-lg border ${
                        refTarget.focusSave
                          ? 'border-[#7F1D1D]/40 dark:border-[#DC4C46]/40 bg-[#FBF3F3] dark:bg-[#24181A]'
                          : 'border-[#EFEDE7] dark:border-[#232A37]'
                      }`}
                    >
                      <strong className="block text-[#1C1917] dark:text-[#F1F5F9] mb-1">
                        Salvaguarda de {info.title}
                      </strong>
                      <p className="text-[#57534E] dark:text-[#94A3B8]">{info.saveDescription}</p>
                    </div>
                    <div className="space-y-1">
                      <strong className="block text-[#1C1917] dark:text-[#F1F5F9]">
                        Exemplos de uso
                      </strong>
                      <ul className="space-y-1 text-[#57534E] dark:text-[#94A3B8]">
                        {info.examples.map((ex, i) => (
                          <li key={i}>• {ex}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="px-5 py-3 border-t border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (refTarget.focusSave) rollSavingThrow(refTarget.key);
                        else rollAbilityCheck(refTarget.key);
                        setRefTarget(null);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium text-[#1C1917] dark:text-[#E2E8F0] hover:border-[#9B2C2C] cursor-pointer"
                    >
                      <Dices className="w-3.5 h-3.5" />
                      {refTarget.focusSave ? 'Rolar salvaguarda' : 'Rolar teste'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setRefTarget(null)}
                      className="px-3.5 py-1.5 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-medium hover:bg-[#651717] dark:hover:bg-[#9E2824] cursor-pointer"
                    >
                      Fechar
                    </button>
                  </div>
                </>
              );
            })() : (() => {
              const info = SKILL_REFERENCE[refTarget.key];
              const sk = computed.skills[refTarget.key];
              const srcs = computed.skillSources[refTarget.key] ?? [];
              const expSrcs = computed.expertiseSources[refTarget.key] ?? [];
              return (
                <>
                  <div className="px-5 py-3.5 border-b border-[#E5E2DA] dark:border-[#262D3B] flex items-center justify-between gap-3">
                    <div>
                      <h3 className="text-base font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                        {info.title} ({ABILITY_LABELS[info.ability].short})
                      </h3>
                      <p className="text-xs font-mono text-[#57534E] dark:text-[#94A3B8] tabular-nums">
                        Bônus {formatModifier(sk.modifier)} ·{' '}
                        {sk.expertise
                          ? 'Especialização'
                          : sk.proficient
                            ? 'Proficiente'
                            : 'Sem proficiência'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setRefTarget(null)}
                      aria-label="Fechar explicação"
                      className="p-1.5 rounded-lg text-[#57534E] dark:text-[#94A3B8] hover:bg-[#EFEDE7] dark:hover:bg-[#232A37] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="p-5 space-y-3 text-xs leading-relaxed text-[#1C1917] dark:text-[#CBD5E1]">
                    <p>{info.summary}</p>
                    <div className="space-y-1">
                      <strong className="block text-[#1C1917] dark:text-[#F1F5F9]">
                        Quando usar
                      </strong>
                      <ul className="space-y-1 text-[#57534E] dark:text-[#94A3B8]">
                        {info.uses.map((u, i) => (
                          <li key={i}>• {u}</li>
                        ))}
                      </ul>
                    </div>
                    {info.note && (
                      <p className="p-2.5 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#EFEDE7] dark:border-[#232A37] text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                        {info.note}
                      </p>
                    )}
                    {srcs.length > 0 && (
                      <p className="text-[11px] text-[#78716C] dark:text-[#94A3B8] pt-2 border-t border-[#EFEDE7] dark:border-[#232A37]">
                        <strong>Origem na sua ficha:</strong>{' '}
                        {srcs.join(', ')}
                        {expSrcs.length > 0 ? ` · Especialização: ${expSrcs.join(', ')}` : ''}
                      </p>
                    )}
                  </div>
                  <div className="px-5 py-3 border-t border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        rollSkillCheck(refTarget.key);
                        setRefTarget(null);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium text-[#1C1917] dark:text-[#E2E8F0] hover:border-[#9B2C2C] cursor-pointer"
                    >
                      <Dices className="w-3.5 h-3.5" />
                      Rolar {info.title}
                    </button>
                    <button
                      type="button"
                      onClick={() => setRefTarget(null)}
                      className="px-3.5 py-1.5 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-medium hover:bg-[#651717] dark:hover:bg-[#9E2824] cursor-pointer"
                    >
                      Fechar
                    </button>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}
    </>
  );
}

