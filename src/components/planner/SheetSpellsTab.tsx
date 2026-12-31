import { useState } from 'react';
import { Dices, Lock } from 'lucide-react';
import {
  Character,
  CharacterClass,
  ComputedCharacter,
  RollLogEntry,
  Species,
  SpeciesLineage,
  Spell,
  Subclass,
} from '../../types/dnd2024';
import { COMPENDIUM } from '../../data';
import { DADIVAS_DE_FAERIA } from '../../data/rules';
import { SourceBookId, isSourceEnabled } from '../../data/sources';
import {
  ABILITY_LABELS,
  formatModifier,
  getConditionRollModifiers,
} from '../../rules/calculator';
import { getEffectiveClassEntries } from '../../rules/multiclass';
import {
  LAND_TERRAINS,
  getAutoGrantedClassAndSubclassSpells,
} from '../../rules/autoSpells';
import {
  SPELL_MODAL_OPTIONS,
  getScalableSummonStats,
  getSpellMaterialInfo,
  getUpcastEffect,
  getWizardGrimoireCopyCost,
  getWizardSpecialtySchool,
} from '../../rules/spellMeta';
import {
  getAvailableCompanions,
  getEligibleWildShapeCreatures,
  getWildShapeRules,
} from '../../rules/companions';
import {
  getSpellSourceQuotas,
  resolveSpellSourceSelections,
} from '../../rules/spellSources';
import {
  getInvocationsMaxCount,
  getMetamagicMaxCount,
} from '../../rules/classChoices';

export interface SheetSpellsTabProps {
  character: Character;
  computed: ComputedCharacter;
  cls: CharacterClass | undefined;
  subclass: Subclass | undefined;
  species: Species | undefined;
  lineage: SpeciesLineage | undefined;
  spellsCatalog: Spell[] | null;
  onUpdateCharacter: (updater: (c: Character) => Character) => void;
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
  toggleSpellSlot: (circle: number, index: number) => void;
  togglePactSpellSlot: (circle: number, index: number) => void;
  onOpenCantrips: (sourceId?: string) => void;
  onOpenPreparedSpells: (sourceId?: string) => void;
  onOpenFutureSpells: () => void;
  onOpenClassChoice?: (choiceKey: string) => void;
  enabledSources?: SourceBookId[];
}

export function SheetSpellsTab({
  character,
  computed,
  cls,
  subclass,
  species,
  lineage,
  spellsCatalog,
  onUpdateCharacter,
  rollD20WithRules,
  toggleSpellSlot,
  togglePactSpellSlot,
  onOpenCantrips,
  onOpenPreparedSpells,
  onOpenFutureSpells,
  onOpenClassChoice,
  enabledSources,
}: SheetSpellsTabProps) {
  const [surgeRoll, setSurgeRoll] = useState<{ roll: number; effect: string } | null>(null);
  const [showSurgeTable, setShowSurgeTable] = useState(false);
  const [orderRoll, setOrderRoll] = useState<{ roll: number; text: string } | null>(null);
  const [feyGiftRoll, setFeyGiftRoll] = useState<{ roll: number; text: string } | null>(null);
  const [upcastCircles, setUpcastCircles] = useState<Record<string, number>>({});
  const [showAllMetamagic, setShowAllMetamagic] = useState(false);
  const [showAllInvocations, setShowAllInvocations] = useState(false);
  const [grimoirePickId, setGrimoirePickId] = useState('');
  const [expandedSpellIds, setExpandedSpellIds] = useState<Record<string, boolean>>({});
  const toggleSpellExpanded = (key: string) =>
    setExpandedSpellIds((prev) => ({ ...prev, [key]: !prev[key] }));

  const catalog = spellsCatalog ?? [];
  const spellSourceQuotas = getSpellSourceQuotas(character, computed);
  const spellSourceMap = resolveSpellSourceSelections(character, spellSourceQuotas, catalog);
  const hasRangerLevel = getEffectiveClassEntries(character).some(
    (entry) => entry.classId === 'guardiao' && entry.level >= 1
  );

  // Magias de linhagem desbloqueadas resolvidas contra o catálogo (ex.: Raio de Fogo, Taumaturgia do Tiferino)
  const unlockedLineageEntries = computed.lineageSpells
    .filter((ls) => ls.unlocked)
    .map((ls) => ({
      ls,
      spell: catalog.find((s) => s.name.toLowerCase() === ls.name.toLowerCase()),
    }));
  const lineageCantrips = unlockedLineageEntries.filter((e) => (e.spell?.level ?? 0) === 0);
  const lineageLeveledSpells = unlockedLineageEntries.filter((e) => (e.spell?.level ?? 1) >= 1);

  // Magias sempre preparadas automaticamente pela classe (Inimigo Favorito) e subclasses
  // (Feitiçaria Dracônica, Aberrante, Mecânica, Domínios de Clérigo, Círculos de Druida, Juramentos, Patronos etc.)
  const autoClassSpells: { spell: Spell; badge: string }[] =
    getAutoGrantedClassAndSubclassSpells(character, catalog)
      .filter(
        (g) =>
          !character.preparedSpellIds.includes(g.spell.id) &&
          !character.selectedCantripIds.includes(g.spell.id)
      )
      .map((g) => ({
        spell: g.spell,
        badge: `${g.sourceLabel} · Sempre preparada`,
      }));

  const renderSpellCardBody = (sp: Spell, expandKey: string) => {
    const isExpanded = Boolean(expandedSpellIds[expandKey]);
    return (
      <>
        <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8] leading-relaxed whitespace-pre-line">
          {isExpanded ? sp.description : sp.summary}
        </p>
        {isExpanded && sp.higherLevels && (
          <div className="space-y-1.5">
            <p className="text-[11px] italic text-[#57534E] dark:text-[#94A3B8] leading-relaxed whitespace-pre-line">
              <strong>Em círculos superiores:</strong> {sp.higherLevels}
            </p>
            {sp.level >= 1 && sp.level < 9 && (() => {
              const selectedCircle = upcastCircles[expandKey] ?? sp.level;
              const effect = getUpcastEffect(sp, selectedCircle);
              return (
                <div className="flex flex-wrap items-center gap-2 text-[10px]">
                  <label className="inline-flex items-center gap-1 text-[#57534E] dark:text-[#CBD5E1]">
                    <span>Simular círculo:</span>
                    <select
                      value={selectedCircle}
                      onChange={(e) =>
                        setUpcastCircles((prev) => ({
                          ...prev,
                          [expandKey]: Number(e.target.value),
                        }))
                      }
                      className="px-1.5 py-0.5 rounded border border-[#D6D3CD] dark:border-[#333C4D] bg-white dark:bg-[#11151C] font-mono text-[10px]"
                    >
                      {Array.from({ length: 10 - sp.level }, (_, i) => sp.level + i).map((c) => (
                        <option key={c} value={c}>
                          {c}º{c === sp.level ? ' (base)' : ''}
                        </option>
                      ))}
                    </select>
                  </label>
                  {effect && effect.delta > 0 && effect.summary && (
                    <span className="px-2 py-0.5 rounded-full bg-[#7F1D1D]/10 dark:bg-[#F87171]/15 text-[#7F1D1D] dark:text-[#FCA5A5] font-mono font-semibold">
                      {effect.summary}
                    </span>
                  )}
                </div>
              );
            })()}
          </div>
        )}
        {isExpanded && sp.components.m && (
          <p className="text-[10px] font-mono text-[#78716C] dark:text-[#94A3B8]">
            Material: {sp.components.m}
          </p>
        )}
        <button
          type="button"
          onClick={() => toggleSpellExpanded(expandKey)}
          className="text-[10px] font-semibold text-[#7F1D1D] dark:text-[#F87171] hover:underline cursor-pointer"
        >
          {isExpanded ? 'Mostrar resumo' : 'Ver texto completo'}
        </button>
      </>
    );
  };

  return (
    <div className="space-y-5">
      {computed.spellcasting.hasSpellcasting ? (
        <>
          <div className="grid grid-cols-3 gap-3 p-3.5 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] text-center tabular-nums">
            <div>
              <span className="block text-[10px] text-[#57534E] dark:text-[#94A3B8]">Atributo</span>
              <span className="font-mono text-base font-bold text-[#1C1917] dark:text-white">
                {ABILITY_LABELS[computed.spellcasting.ability].short}
              </span>
            </div>
            <div>
              <span className="block text-[10px] text-[#57534E] dark:text-[#94A3B8]">CD de Magia</span>
              <span className="font-mono text-base font-bold text-[#7F1D1D] dark:text-[#F87171]">
                {computed.spellcasting.saveDc}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                const cond = getConditionRollModifiers(computed, 'spell_attack');
                rollD20WithRules('Ataque Mágico', computed.spellcasting.attackBonus, {
                  autoFailReason: cond.autoFailReason,
                  advReasons: cond.advReasons,
                  disReasons: cond.disReasons,
                });
              }}
              className="group cursor-pointer"
            >
              <span className="block text-[10px] text-[#57534E] dark:text-[#94A3B8] group-hover:text-[#9B2C2C] dark:group-hover:text-[#F87171]">
                Ataque Mágico
              </span>
              <span className="inline-flex items-center justify-center gap-1 font-mono text-base font-bold text-[#1C1917] dark:text-white group-hover:text-[#7F1D1D] dark:group-hover:text-[#F87171]">
                <Dices className="w-3 h-3 opacity-70" />
                {formatModifier(computed.spellcasting.attackBonus)}
              </span>
            </button>
          </div>

          {/* Aviso de pendências de truques / magias preparadas por fonte */}
          {(() => {
            const pendingQuotas = spellSourceQuotas
              .map((q) => {
                const usedCantrips = spellSourceMap[q.id]?.cantripIds.length ?? 0;
                const usedSpells = spellSourceMap[q.id]?.spellIds.length ?? 0;
                const pendingCantrips = Math.max(0, q.maxCantrips - usedCantrips);
                const pendingSpells = Math.max(0, q.maxSpells - usedSpells);
                return { ...q, pendingCantrips, pendingSpells };
              })
              .filter((q) => q.pendingCantrips > 0 || q.pendingSpells > 0);

            if (pendingQuotas.length === 0) return null;

            return (
              <div className="p-3 rounded-lg border border-[#B45309]/35 bg-[#FEF3C7]/45 dark:bg-[#2E2514]/55 text-xs text-[#78350F] dark:text-[#FDE68A] space-y-2">
                <p className="font-bold">Você tem magias pendentes para escolher:</p>
                <div className="space-y-1.5">
                  {pendingQuotas.map((q) => (
                    <div key={q.id} className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[#B45309]/20 first:border-0 first:pt-0">
                      <div className="text-[11px]">
                        <strong className="text-[#1C1917] dark:text-[#F1F5F9] font-semibold">{q.label}: </strong>
                        {q.pendingCantrips > 0 && `+${q.pendingCantrips} truque(s) `}
                        {q.pendingCantrips > 0 && q.pendingSpells > 0 && '· '}
                        {q.pendingSpells > 0 && `+${q.pendingSpells} magia(s) `}
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {q.pendingCantrips > 0 && (
                          <button
                            type="button"
                            onClick={() => onOpenCantrips(q.id)}
                            className="px-2.5 py-1 rounded-md bg-[#92400E] dark:bg-[#B45309] text-white text-[10px] font-semibold hover:bg-[#78350F] cursor-pointer"
                          >
                            Escolher truques ({q.label})
                          </button>
                        )}
                        {q.pendingSpells > 0 && (
                          <button
                            type="button"
                            onClick={() => onOpenPreparedSpells(q.id)}
                            className="px-2.5 py-1 rounded-md bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-[10px] font-semibold hover:bg-[#651717] cursor-pointer"
                          >
                            Preparar magias ({q.label})
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}

          {/* Espaços de Magia */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                Espaços de magia
                {computed.spellcasting.combinedCasterLevel
                  ? ` (Multiclasse · NC ${computed.spellcasting.combinedCasterLevel})`
                  : ''}
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {Object.entries(computed.spellcasting.slots).map(([cStr, max]) => {
                const circle = Number(cStr);
                const used = character.usedSpellSlots[circle] ?? 0;
                return (
                  <div
                    key={circle}
                    className="px-3 py-2 rounded-lg border border-[#E5E2DA] dark:border-[#262D3B] flex items-center justify-between text-xs"
                  >
                    <span className="font-medium">{circle}º círculo</span>
                    <div className="flex items-center gap-1.5">
                      {Array.from({ length: max }).map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          aria-label={`Espaço ${circle}º círculo #${idx + 1}`}
                          onClick={() => toggleSpellSlot(circle, idx)}
                          className={`w-6 h-6 sm:w-5 sm:h-5 rounded border font-mono text-[10px] cursor-pointer ${
                            idx < used
                              ? 'bg-[#7F1D1D] dark:bg-[#B8322E] border-[#7F1D1D] dark:border-[#B8322E] text-white'
                              : 'border-[#C9C3B6] dark:border-[#3B4559]'
                          }`}
                        >
                          {idx < used ? '×' : ''}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Magia de Pacto (Bruxo separado em multiclasse) */}
          {computed.spellcasting.pactSlots &&
            Object.keys(computed.spellcasting.pactSlots).length > 0 && (
              <div className="space-y-2 p-3 rounded-lg border border-[#7F1D1D]/25 dark:border-[#DC4C46]/30 bg-[#FAF5F5]/60 dark:bg-[#1E171A]">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xs font-bold text-[#7F1D1D] dark:text-[#FCA5A5]">
                    Magia de Pacto (Bruxo)
                  </h3>
                  <span className="text-[10px] text-[#57534E] dark:text-[#94A3B8]">
                    Recupera em Descanso Curto
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {Object.entries(computed.spellcasting.pactSlots).map(([cStr, max]) => {
                    const circle = Number(cStr);
                    const used = character.usedPactSpellSlots?.[circle] ?? 0;
                    return (
                      <div
                        key={`pact-${circle}`}
                        className="px-3 py-2 rounded-lg border border-[#E5E2DA] dark:border-[#2B3342] bg-white dark:bg-[#161A22] flex items-center justify-between text-xs"
                      >
                        <span className="font-medium">{circle}º círculo (Pacto)</span>
                        <div className="flex items-center gap-1.5">
                          {Array.from({ length: max }).map((_, idx) => (
                            <button
                              key={idx}
                              type="button"
                              aria-label={`Espaço de Pacto ${circle}º círculo #${idx + 1}`}
                              onClick={() => togglePactSpellSlot(circle, idx)}
                              className={`w-6 h-6 sm:w-5 sm:h-5 rounded border font-mono text-[10px] cursor-pointer ${
                                idx < used
                                  ? 'bg-[#7F1D1D] dark:bg-[#B8322E] border-[#7F1D1D] dark:border-[#B8322E] text-white'
                                  : 'border-[#C9C3B6] dark:border-[#3B4559]'
                              }`}
                            >
                              {idx < used ? '×' : ''}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

          {/* Truques */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFEDE7] dark:border-[#232A37] pb-1.5">
              <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                Truques ({character.selectedCantripIds.length}/{computed.spellcasting.maxCantrips})
                {lineageCantrips.length > 0 && (
                  <span className="ml-1.5 font-normal text-[#57534E] dark:text-[#94A3B8]">
                    + {lineageCantrips.length} de linhagem
                  </span>
                )}
              </h3>
              <div className="flex flex-wrap items-center gap-2">
                {spellSourceQuotas.filter((q) => q.maxCantrips > 0).length > 1 ? (
                  spellSourceQuotas
                    .filter((q) => q.maxCantrips > 0)
                    .map((q) => {
                      const count = spellSourceMap[q.id]?.cantripIds.length ?? 0;
                      return (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => onOpenCantrips(q.id)}
                          className="text-[11px] font-medium px-2 py-0.5 rounded-md border border-[#7F1D1D]/30 dark:border-[#F87171]/30 text-[#7F1D1D] dark:text-[#FCA5A5] hover:bg-[#7F1D1D]/10 cursor-pointer"
                        >
                          {q.shortLabel} ({count}/{q.maxCantrips})
                        </button>
                      );
                    })
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenCantrips(spellSourceQuotas.find((q) => q.maxCantrips > 0)?.id)}
                    className="text-xs font-medium text-[#7F1D1D] dark:text-[#F87171] hover:underline cursor-pointer"
                  >
                    + Escolher truques
                  </button>
                )}
              </div>
            </div>
            <div className="divide-y divide-[#F0EDE6] dark:divide-[#1D2330]">
              {character.selectedCantripIds.map((id) => {
                const sp = catalog.find((s) => s.id === id);
                if (!sp) return null;
                const comps = [
                  sp.components.v ? 'V' : null,
                  sp.components.s ? 'S' : null,
                  sp.components.m ? `M` : null,
                ]
                  .filter(Boolean)
                  .join(', ');
                const isConc = character.concentratingSpell === sp.name;
                return (
                  <div key={id} className="py-2.5 space-y-1">
                    <div className="flex items-start justify-between gap-2 text-xs">
                      <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                        <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                          {sp.name}
                        </span>
                        {sp.concentration && (
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#B45309]/15 text-[#92400E] dark:bg-[#F59E0B]/20 dark:text-[#FCD34D]">
                            Conc.
                          </span>
                        )}
                        {sp.ritual && (
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#EFEDE7] text-[#57534E] dark:bg-[#232A37] dark:text-[#CBD5E1]">
                            Ritual
                          </span>
                        )}
                      </div>
                      {sp.concentration && (
                        <button
                          type="button"
                          aria-pressed={isConc}
                          onClick={() =>
                            onUpdateCharacter((p) => ({
                              ...p,
                              concentratingSpell:
                                p.concentratingSpell === sp.name ? undefined : sp.name,
                            }))
                          }
                          className={`shrink-0 px-2 py-0.5 rounded border text-[10px] font-semibold cursor-pointer ${
                            isConc
                              ? 'border-[#B45309] bg-[#B45309] text-white'
                              : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#CBD5E1] hover:border-[#B45309]'
                          }`}
                        >
                          {isConc ? 'Conc. ativa' : 'Concentrar'}
                        </button>
                      )}
                    </div>
                    <p className="text-[11px] font-mono text-[#57534E] dark:text-[#94A3B8] leading-snug">
                      {sp.castingTime} · Alcance: {sp.range}
                      {comps ? ` · ${comps}` : ''} · {sp.duration}
                    </p>
                    {renderSpellCardBody(sp, `cantrip-${id}`)}
                  </div>
                );
              })}

              {/* Truques concedidos pela Espécie/Linhagem (ex.: Raio de Fogo, Taumaturgia do Tiferino) */}
              {lineageCantrips.map(({ ls, spell: sp }) => {
                if (!sp) {
                  return (
                    <div key={`lin-${ls.level}-${ls.name}`} className="py-2.5 space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5 text-xs">
                        <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                          {ls.name}
                        </span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#7F1D1D]/10 text-[#7F1D1D] dark:bg-[#7F1D1D]/30 dark:text-[#FCA5A5]">
                          Linhagem ({lineage?.name ?? species?.name})
                        </span>
                      </div>
                      <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">{ls.note}</p>
                    </div>
                  );
                }
                const comps = [
                  sp.components.v ? 'V' : null,
                  sp.components.s ? 'S' : null,
                  sp.components.m ? `M` : null,
                ]
                  .filter(Boolean)
                  .join(', ');
                const isConc = character.concentratingSpell === sp.name;
                return (
                  <div key={`lin-c-${sp.id}`} className="py-2.5 space-y-1">
                    <div className="flex items-start justify-between gap-2 text-xs">
                      <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                        <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                          {sp.name}
                        </span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#7F1D1D]/10 text-[#7F1D1D] dark:bg-[#7F1D1D]/30 dark:text-[#FCA5A5]">
                          Linhagem · {ABILITY_LABELS[ls.ability].short} (CD {ls.saveDc})
                        </span>
                        {sp.concentration && (
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#B45309]/15 text-[#92400E] dark:bg-[#F59E0B]/20 dark:text-[#FCD34D]">
                            Conc.
                          </span>
                        )}
                      </div>
                      {sp.concentration && (
                        <button
                          type="button"
                          aria-pressed={isConc}
                          onClick={() =>
                            onUpdateCharacter((p) => ({
                              ...p,
                              concentratingSpell:
                                p.concentratingSpell === sp.name ? undefined : sp.name,
                            }))
                          }
                          className={`shrink-0 px-2 py-0.5 rounded border text-[10px] font-semibold cursor-pointer ${
                            isConc
                              ? 'border-[#B45309] bg-[#B45309] text-white'
                              : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#CBD5E1] hover:border-[#B45309]'
                          }`}
                        >
                          {isConc ? 'Conc. ativa' : 'Concentrar'}
                        </button>
                      )}
                    </div>
                    <p className="text-[11px] font-mono text-[#57534E] dark:text-[#94A3B8] leading-snug">
                      {sp.castingTime} · Alcance: {sp.range}
                      {comps ? ` · ${comps}` : ''} · {sp.duration}
                    </p>
                    {renderSpellCardBody(sp, `lin-cantrip-${sp.id}`)}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Preparadas */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFEDE7] dark:border-[#232A37] pb-1.5">
              <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                Preparadas ({character.preparedSpellIds.length}/{computed.spellcasting.maxPreparedSpells})
                {(autoClassSpells.length + lineageLeveledSpells.length) > 0 && (
                  <span className="ml-1.5 font-normal text-[#57534E] dark:text-[#94A3B8]">
                    + {autoClassSpells.length + lineageLeveledSpells.length} sempre preparada(s)
                  </span>
                )}
              </h3>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={onOpenFutureSpells}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#92400E] dark:text-[#FCD34D] hover:underline cursor-pointer"
                >
                  <Lock className="w-3 h-3" />
                  Consultar círculos futuros
                </button>
                {spellSourceQuotas.filter((q) => q.maxSpells > 0).length > 1 ? (
                  spellSourceQuotas
                    .filter((q) => q.maxSpells > 0)
                    .map((q) => {
                      const count = spellSourceMap[q.id]?.spellIds.length ?? 0;
                      return (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => onOpenPreparedSpells(q.id)}
                          className="text-[11px] font-medium px-2 py-0.5 rounded-md border border-[#7F1D1D]/30 dark:border-[#F87171]/30 text-[#7F1D1D] dark:text-[#FCA5A5] hover:bg-[#7F1D1D]/10 cursor-pointer"
                        >
                          {q.shortLabel} ({count}/{q.maxSpells})
                        </button>
                      );
                    })
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenPreparedSpells(spellSourceQuotas.find((q) => q.maxSpells > 0)?.id)
                    }
                    className="text-xs font-medium text-[#7F1D1D] dark:text-[#F87171] hover:underline cursor-pointer"
                  >
                    + Preparar magias
                  </button>
                )}
              </div>
            </div>
            <div className="divide-y divide-[#F0EDE6] dark:divide-[#1D2330]">
              {/* Magias sempre preparadas automaticamente pela classe (ex.: Marca do Predador do Guardião) */}
              {autoClassSpells.map(({ spell: sp, badge }) => {
                const comps = [
                  sp.components.v ? 'V' : null,
                  sp.components.s ? 'S' : null,
                  sp.components.m ? 'M' : null,
                ]
                  .filter(Boolean)
                  .join(', ');
                const isConc = character.concentratingSpell === sp.name;
                return (
                  <div key={`auto-${sp.id}`} className="py-2.5 space-y-1">
                    <div className="flex items-start justify-between gap-2 text-xs">
                      <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                        <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                          {sp.name}
                        </span>
                        <span className="text-[10px] font-mono text-[#57534E] dark:text-[#94A3B8]">
                          ({sp.level}º)
                        </span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#166534]/12 text-[#166534] dark:bg-[#22C55E]/20 dark:text-[#86EFAC]">
                          {badge}
                        </span>
                        {sp.concentration && (
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#B45309]/15 text-[#92400E] dark:bg-[#F59E0B]/20 dark:text-[#FCD34D]">
                            Conc.
                          </span>
                        )}
                      </div>
                      {sp.concentration && (
                        <button
                          type="button"
                          aria-pressed={isConc}
                          onClick={() =>
                            onUpdateCharacter((p) => ({
                              ...p,
                              concentratingSpell:
                                p.concentratingSpell === sp.name ? undefined : sp.name,
                            }))
                          }
                          className={`shrink-0 px-2 py-0.5 rounded border text-[10px] font-semibold cursor-pointer ${
                            isConc
                              ? 'border-[#B45309] bg-[#B45309] text-white'
                              : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#CBD5E1] hover:border-[#B45309]'
                          }`}
                        >
                          {isConc ? 'Conc. ativa' : 'Concentrar'}
                        </button>
                      )}
                    </div>
                    <p className="text-[11px] font-mono text-[#57534E] dark:text-[#94A3B8] leading-snug">
                      {sp.castingTime} · Alcance: {sp.range}
                      {comps ? ` · ${comps}` : ''} · {sp.duration}
                    </p>
                    {renderSpellCardBody(sp, `auto-${sp.id}`)}
                  </div>
                );
              })}

              {/* Magias de círculo >= 1 desbloqueadas pela linhagem */}
              {lineageLeveledSpells.map(({ ls, spell: sp }) => {
                if (!sp) return null;
                const comps = [
                  sp.components.v ? 'V' : null,
                  sp.components.s ? 'S' : null,
                  sp.components.m ? 'M' : null,
                ]
                  .filter(Boolean)
                  .join(', ');
                const isConc = character.concentratingSpell === sp.name;
                return (
                  <div key={`lin-s-${sp.id}`} className="py-2.5 space-y-1">
                    <div className="flex items-start justify-between gap-2 text-xs">
                      <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                        <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                          {sp.name}
                        </span>
                        <span className="text-[10px] font-mono text-[#57534E] dark:text-[#94A3B8]">
                          ({sp.level}º)
                        </span>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#7F1D1D]/10 text-[#7F1D1D] dark:bg-[#7F1D1D]/30 dark:text-[#FCA5A5]">
                          Linhagem · {ABILITY_LABELS[ls.ability].short} (CD {ls.saveDc})
                        </span>
                        {sp.concentration && (
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#B45309]/15 text-[#92400E] dark:bg-[#F59E0B]/20 dark:text-[#FCD34D]">
                            Conc.
                          </span>
                        )}
                      </div>
                      {sp.concentration && (
                        <button
                          type="button"
                          aria-pressed={isConc}
                          onClick={() =>
                            onUpdateCharacter((p) => ({
                              ...p,
                              concentratingSpell:
                                p.concentratingSpell === sp.name ? undefined : sp.name,
                            }))
                          }
                          className={`shrink-0 px-2 py-0.5 rounded border text-[10px] font-semibold cursor-pointer ${
                            isConc
                              ? 'border-[#B45309] bg-[#B45309] text-white'
                              : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#CBD5E1] hover:border-[#B45309]'
                          }`}
                        >
                          {isConc ? 'Conc. ativa' : 'Concentrar'}
                        </button>
                      )}
                    </div>
                    <p className="text-[11px] font-mono text-[#57534E] dark:text-[#94A3B8] leading-snug">
                      {sp.castingTime} · Alcance: {sp.range}
                      {comps ? ` · ${comps}` : ''} · {sp.duration}
                    </p>
                    {renderSpellCardBody(sp, `lin-spell-${sp.id}`)}
                  </div>
                );
              })}

              {character.preparedSpellIds
                .map((id) => catalog.find((s) => s.id === id))
                .filter((s): s is NonNullable<typeof s> => Boolean(s))
                .sort((a, b) => a.level - b.level || a.name.localeCompare(b.name, 'pt-BR'))
                .map((sp) => {
                  const comps = [
                    sp.components.v ? 'V' : null,
                    sp.components.s ? 'S' : null,
                    sp.components.m ? 'M' : null,
                  ]
                    .filter(Boolean)
                    .join(', ');
                  const isConc = character.concentratingSpell === sp.name;
                  return (
                    <div key={sp.id} className="py-2.5 space-y-1">
                      <div className="flex items-start justify-between gap-2 text-xs">
                        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                          <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                            {sp.name}
                          </span>
                          <span className="text-[10px] font-mono text-[#57534E] dark:text-[#94A3B8]">
                            ({sp.level}º)
                          </span>
                          {hasRangerLevel && sp.id === 'marca-do-predador' && (
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#166534]/12 text-[#166534] dark:bg-[#22C55E]/20 dark:text-[#86EFAC]">
                              Inimigo Favorito
                            </span>
                          )}
                          {sp.concentration && (
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#B45309]/15 text-[#92400E] dark:bg-[#F59E0B]/20 dark:text-[#FCD34D]">
                              Conc.
                            </span>
                          )}
                          {sp.ritual && (
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#EFEDE7] text-[#57534E] dark:bg-[#232A37] dark:text-[#CBD5E1]">
                              Ritual
                            </span>
                          )}
                          {(() => {
                            const mat = getSpellMaterialInfo(sp);
                            if (!mat.hasCost && !mat.consumed) return null;
                            const canPay = Boolean(mat.costGp && character.coins.gp >= mat.costGp);
                            return (
                              <span className="inline-flex items-center gap-1">
                                <span
                                  title={sp.components.m}
                                  className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#7F1D1D]/10 text-[#7F1D1D] dark:bg-[#EF4444]/15 dark:text-[#FCA5A5]"
                                >
                                  {mat.rawCost ?? 'M'}
                                  {mat.consumed ? ' · consome' : ''}
                                </span>
                                {mat.costGp && (
                                  <button
                                    type="button"
                                    disabled={!canPay}
                                    title={
                                      canPay
                                        ? `Abater ${mat.costGp} PO do inventário`
                                        : `Ouro insuficiente (${character.coins.gp} PO)`
                                    }
                                    onClick={() =>
                                      onUpdateCharacter((p) => ({
                                        ...p,
                                        coins: {
                                          ...p.coins,
                                          gp: Math.max(0, p.coins.gp - mat.costGp!),
                                        },
                                      }))
                                    }
                                    className="text-[10px] font-mono px-1.5 py-0.5 rounded border border-[#7F1D1D]/40 text-[#7F1D1D] dark:text-[#FCA5A5] hover:bg-[#7F1D1D] hover:text-white disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                                  >
                                    −{mat.costGp} PO
                                  </button>
                                )}
                              </span>
                            );
                          })()}
                        </div>
                        {sp.concentration && (
                          <button
                            type="button"
                            aria-pressed={isConc}
                            onClick={() =>
                              onUpdateCharacter((p) => ({
                                ...p,
                                concentratingSpell:
                                  p.concentratingSpell === sp.name ? undefined : sp.name,
                              }))
                            }
                            className={`shrink-0 px-2 py-0.5 rounded border text-[10px] font-semibold cursor-pointer ${
                              isConc
                                ? 'border-[#B45309] bg-[#B45309] text-white'
                                : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#CBD5E1] hover:border-[#B45309]'
                            }`}
                          >
                            {isConc ? 'Conc. ativa' : 'Concentrar'}
                          </button>
                        )}
                      </div>
                      <p className="text-[11px] font-mono text-[#57534E] dark:text-[#94A3B8] leading-snug">
                        {sp.castingTime} · Alcance: {sp.range}
                        {comps ? ` · ${comps}` : ''} · {sp.duration}
                      </p>
                      {SPELL_MODAL_OPTIONS[sp.id] && (
                        <div className="flex flex-wrap gap-1 pt-0.5">
                          {SPELL_MODAL_OPTIONS[sp.id].map((opt) => {
                            const active = character.activeSpellModes?.[sp.id] === opt.id;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                aria-pressed={active}
                                onClick={() =>
                                  onUpdateCharacter((p) => ({
                                    ...p,
                                    activeSpellModes: {
                                      ...(p.activeSpellModes ?? {}),
                                      [sp.id]: opt.id,
                                    },
                                  }))
                                }
                                className={`px-2 py-0.5 rounded border text-[10px] font-semibold cursor-pointer ${
                                  active
                                    ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                                    : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#CBD5E1]'
                                }`}
                              >
                                {opt.label}
                              </button>
                            );
                          })}
                        </div>
                      )}
                      {(() => {
                        const sum = getScalableSummonStats(sp.id, sp.name, sp.level);
                        if (!sum) return null;
                        return (
                          <p className="text-[10px] font-mono px-2 py-1 rounded bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] text-[#57534E] dark:text-[#CBD5E1]">
                            Invocação (círculo {sum.baseSlot}): CA {sum.ac} · PV {sum.hp} · {sum.attacks} atq. · {sum.damageDice}+{sum.damageBonus} — {sum.summary}
                          </p>
                        );
                      })()}
                      {renderSpellCardBody(sp, `prep-${sp.id}`)}
                    </div>
                  );
                })}
            </div>
          </div>
        </>
      ) : (
        <p className="text-sm text-[#57534E] dark:text-[#94A3B8] py-8 text-center">
          {cls?.name ?? 'Esta classe'} não possui Conjuração base. Suba de nível ou escolha um talento de Iniciado em Magia no planejador à esquerda.
        </p>
      )}

      {/* Magias de Linhagem (ex.: Elfo / Gnomo / Tiferino) */}
      {computed.lineageSpells.length > 0 && (
        <div className="space-y-2 pt-3 border-t border-[#EFEDE7] dark:border-[#232A37]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
              Magias de Linhagem ({lineage?.name ?? species?.name}) · {ABILITY_LABELS[computed.lineageSpells[0].ability].short} (CD {computed.lineageSpells[0].saveDc})
            </h3>
            {lineage?.allowsSpellcastingAbilityChoice && (
              <div className="inline-flex items-center gap-1 text-[10px]">
                <span className="text-[#57534E] dark:text-[#94A3B8]">Atributo:</span>
                {(['int', 'wis', 'cha'] as const).map((ab) => {
                  const active = (character.lineageSpellcastingAbility ?? 'int') === ab;
                  return (
                    <button
                      key={ab}
                      type="button"
                      onClick={() =>
                        onUpdateCharacter((p) => ({ ...p, lineageSpellcastingAbility: ab }))
                      }
                      className={`px-1.5 py-0.5 rounded border font-mono font-semibold cursor-pointer ${
                        active
                          ? 'border-[#7F1D1D] bg-[#7F1D1D] text-white'
                          : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#CBD5E1] hover:border-[#7F1D1D]'
                      }`}
                    >
                      {ABILITY_LABELS[ab].short}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          <div className="divide-y divide-[#F0EDE6] dark:divide-[#1D2330] text-xs">
            {computed.lineageSpells.map((ls) => (
              <div
                key={`${ls.level}-${ls.name}`}
                className={`py-1.5 flex items-center justify-between gap-2 ${
                  ls.unlocked ? '' : 'opacity-50'
                }`}
              >
                <span className="inline-flex items-center gap-1.5 font-medium">
                  {!ls.unlocked && <Lock className="w-3 h-3" />}
                  {ls.name}
                </span>
                <span className="font-mono text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                  {ls.unlocked ? `Liberada (Nv. ${ls.level})` : `Bloqueada (Nv. ${ls.level})`}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Escolha diária (Descanso Longo): Druida — Círculo da Terra */}
      {subclass?.id === 'circulo-da-terra' && character.level >= 3 && (() => {
        const currentTerrain = character.landTerrain ?? 'arido';
        const visibleTerrains = LAND_TERRAINS.filter(
          (t) =>
            !t.source ||
            isSourceEnabled(t.source, enabledSources ?? character.enabledSources) ||
            t.id === currentTerrain
        );
        const activeMeta = visibleTerrains.find((t) => t.id === currentTerrain) ?? visibleTerrains[0];
        return (
          <div className="p-3 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] space-y-2 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                Terreno do Círculo da Terra (Descanso Longo)
              </span>
              <span className="font-mono text-[10px] text-[#57534E] dark:text-[#94A3B8]">
                Resistência nv. 10: {activeMeta.resistance}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {visibleTerrains.map((t) => {
                const isActive = t.id === currentTerrain;
                return (
                  <button
                    key={t.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() =>
                      onUpdateCharacter((p) => ({ ...p, landTerrain: t.id }))
                    }
                    className={`px-2.5 py-1 rounded-md border text-[11px] font-semibold cursor-pointer ${
                      isActive
                        ? 'border-[#166534] bg-[#166534] text-white'
                        : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#CBD5E1] hover:border-[#166534]'
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
              As magias de <strong>{activeMeta.label}</strong> já aparecem automaticamente na lista de Preparadas acima e no PDF/Cartas.
            </p>
          </div>
        );
      })()}

      {/* Escolha ativa na mesa: Druida — Círculo das Estrelas (Forma Estrelada) */}
      {subclass?.id === 'circulo-das-estrelas' && character.level >= 3 && (() => {
        const currentForm = character.activeStarForm ?? 'arqueiro';
        const forms: { id: 'arqueiro' | 'calice' | 'dragao'; label: string; note: string }[] = [
          {
            id: 'arqueiro',
            label: 'Arqueiro',
            note: 'Ação Bônus: ataque mágico à distância (18 m), 1d8 + SAB Radiante.',
          },
          {
            id: 'calice',
            label: 'Cálice',
            note: 'Ao curar com espaço de magia, cura +1d8 + SAB em outra criatura (ou si) a até 9 m.',
          },
          {
            id: 'dragao',
            label: 'Dragão',
            note: 'Trate resultados 9 ou menos no d20 como 10 em testes de INT/SAB e SG CON (Concentração).',
          },
        ];
        const activeMeta = forms.find((f) => f.id === currentForm) ?? forms[0];
        return (
          <div className="p-3 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] space-y-2 text-xs">
            <div className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
              Forma Estrelada (Círculo das Estrelas)
            </div>
            <div className="flex flex-wrap gap-1.5">
              {forms.map((f) => {
                const isActive = f.id === currentForm;
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() =>
                      onUpdateCharacter((p) => ({ ...p, activeStarForm: f.id }))
                    }
                    className={`px-2.5 py-1 rounded-md border text-[11px] font-semibold cursor-pointer ${
                      isActive
                        ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                        : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#CBD5E1] hover:border-[#1D4ED8]'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
              {activeMeta.note}
            </p>
          </div>
        );
      })()}

      {/* Forma Selvagem (Druida Nv. 2+) */}
      {(() => {
        const ws = getWildShapeRules(character);
        if (!ws.eligible) return null;
        const eligible = getEligibleWildShapeCreatures(character);
        const known = character.knownWildShapeIds ?? [];
        return (
          <div className="p-3 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] space-y-2 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                Forma Selvagem ({known.length}/{ws.knownFormsMax} formas conhecidas)
              </span>
              <span className="font-mono text-[10px] text-[#57534E] dark:text-[#94A3B8]">
                ND máx: {ws.maxCr} {ws.canFly ? '· Voo liberado' : '· Sem voo (Nv. 8)'}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto">
              {eligible.map((cr) => {
                const selected = known.includes(cr.id);
                return (
                  <button
                    key={cr.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() =>
                      onUpdateCharacter((p) => {
                        const prev = p.knownWildShapeIds ?? [];
                        const next = prev.includes(cr.id)
                          ? prev.filter((id) => id !== cr.id)
                          : prev.length < ws.knownFormsMax
                            ? [...prev, cr.id]
                            : prev;
                        return { ...p, knownWildShapeIds: next };
                      })
                    }
                    className={`px-2 py-0.5 rounded border text-[10px] font-semibold cursor-pointer ${
                      selected
                        ? 'border-[#166534] bg-[#166534] text-white'
                        : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#CBD5E1]'
                    }`}
                  >
                    {cr.name} (ND {cr.cr})
                  </button>
                );
              })}
            </div>
          </div>
        );
      })()}

      {/* Companheiros ativos (Defensor de Aço, Fera Primal, Vestígio, Montaria) */}
      {(() => {
        const comps = getAvailableCompanions(
          character,
          computed.proficiencyBonus,
          computed.abilityModifiers
        );
        if (comps.length === 0) return null;
        return (
          <div className="p-3 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] space-y-2 text-xs">
            <div className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">Companheiros & Montarias</div>
            <div className="grid gap-2 sm:grid-cols-2">
              {comps.map((c) => (
                <div
                  key={c.id}
                  className="p-2 rounded border border-[#E5E2DA] dark:border-[#262D3B] bg-white dark:bg-[#161A22] space-y-0.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">{c.name}</span>
                    <span className="font-mono text-[10px] text-[#57534E] dark:text-[#94A3B8]">
                      CA {c.ac} · PV {c.hp}
                    </span>
                  </div>
                  <p className="font-mono text-[10px] text-[#57534E] dark:text-[#94A3B8]">
                    {c.speed} · Atq {formatModifier(c.attackBonus)} · {c.damageNote}
                  </p>
                  <p className="text-[10px] text-[#57534E] dark:text-[#94A3B8]">{c.summary}</p>
                </div>
              ))}
            </div>
          </div>
        );
      })()}

      {/* Grimório do Mago (acervo × preparadas + adição/remoção e custo de cópia) */}
      {getEffectiveClassEntries(character).some((e) => e.classId === 'mago') && (() => {
        const wizardEntry = getEffectiveClassEntries(character).find((e) => e.classId === 'mago');
        const specialtySchool = getWizardSpecialtySchool(wizardEntry?.subclassId);
        const isSpec = (sp: Spell) => Boolean(specialtySchool && sp.school === specialtySchool);
        const grimoireIds = character.grimoireSpellIds ?? character.preparedSpellIds;
        const grimoireSpells = grimoireIds
          .map((id) => catalog.find((s) => s.id === id))
          .filter((s): s is Spell => Boolean(s))
          .filter((s) => s.level >= 1)
          .sort((a, b) => a.level - b.level || a.name.localeCompare(b.name, 'pt-BR'));
        const addableWizardSpells = catalog
          .filter((s) => s.level >= 1 && s.classIds.includes('mago') && !grimoireIds.includes(s.id))
          .sort((a, b) => a.level - b.level || a.name.localeCompare(b.name, 'pt-BR'));
        const addSpellToGrimoire = (spellId: string, payCost: boolean) => {
          const sp = catalog.find((s) => s.id === spellId);
          if (!sp) return;
          const cost = getWizardGrimoireCopyCost(sp.level, isSpec(sp));
          onUpdateCharacter((p) => {
            if (payCost && p.coins.gp < cost.goldGp) return p;
            const current = p.grimoireSpellIds ?? p.preparedSpellIds;
            if (current.includes(spellId)) return p;
            return {
              ...p,
              grimoireSpellIds: [...current, spellId],
              coins: payCost
                ? { ...p.coins, gp: Math.max(0, p.coins.gp - cost.goldGp) }
                : p.coins,
            };
          });
        };
        const removeFromGrimoire = (spellId: string) => {
          onUpdateCharacter((p) => {
            const current = p.grimoireSpellIds ?? p.preparedSpellIds;
            return {
              ...p,
              grimoireSpellIds: current.filter((id) => id !== spellId),
            };
          });
        };
        return (
          <div className="p-3 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] space-y-2.5 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                Grimório do Mago ({grimoireSpells.length} magias)
              </span>
              <span className="font-mono text-[10px] text-[#57534E] dark:text-[#94A3B8]">
                Cópia: 50 PO / 2 h por círculo{specialtySchool ? ` (−50% em ${specialtySchool})` : ''} · Ouro: {character.coins.gp} PO
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {grimoireSpells.map((sp) => {
                const spec = isSpec(sp);
                const cost = getWizardGrimoireCopyCost(sp.level, spec);
                const isPrep = character.preparedSpellIds.includes(sp.id);
                return (
                  <span
                    key={sp.id}
                    title={`Custo de cópia: ${cost.goldGp} PO · ${cost.hours} h${spec ? ` (desconto de ${specialtySchool})` : ''}${isPrep ? ' · Preparada' : ''}`}
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border text-[10px] font-mono ${
                      isPrep
                        ? 'border-[#1D4ED8]/40 bg-[#1D4ED8]/10 text-[#1D4ED8] dark:text-[#93C5FD]'
                        : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#CBD5E1]'
                    }`}
                  >
                    <span>
                      {sp.name} ({sp.level}º)
                    </span>
                    <button
                      type="button"
                      aria-label={`Remover ${sp.name} do Grimório`}
                      title="Remover do Grimório"
                      onClick={() => removeFromGrimoire(sp.id)}
                      className="opacity-60 hover:opacity-100 hover:text-[#DC2626] cursor-pointer ml-0.5"
                    >
                      ×
                    </button>
                  </span>
                );
              })}
            </div>
            {addableWizardSpells.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-[#E5E2DA] dark:border-[#262D3B]">
                <select
                  value={grimoirePickId}
                  onChange={(e) => setGrimoirePickId(e.target.value)}
                  className="flex-1 min-w-[180px] px-2.5 py-1 rounded border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] text-[11px] text-[#1C1917] dark:text-[#F1F5F9]"
                >
                  <option value="">— Selecionar magia de Mago —</option>
                  {addableWizardSpells.map((s) => {
                    const spec = isSpec(s);
                    return (
                      <option key={s.id} value={s.id}>
                        {s.level}º · {s.name} ({getWizardGrimoireCopyCost(s.level, spec).goldGp} PO{spec ? ' ★' : ''})
                      </option>
                    );
                  })}
                </select>
                {(() => {
                  const picked = addableWizardSpells.find((s) => s.id === grimoirePickId);
                  const cost = picked ? getWizardGrimoireCopyCost(picked.level, isSpec(picked)) : null;
                  const canPay = Boolean(cost && character.coins.gp >= cost.goldGp);
                  return (
                    <>
                      <button
                        type="button"
                        disabled={!picked}
                        onClick={() => {
                          if (!picked) return;
                          addSpellToGrimoire(picked.id, false);
                          setGrimoirePickId('');
                        }}
                        className="px-2.5 py-1 rounded border border-[#DCD7CD] dark:border-[#2B3342] text-[11px] font-semibold text-[#1C1917] dark:text-[#F1F5F9] hover:border-[#1D4ED8] disabled:opacity-40 cursor-pointer"
                      >
                        + Grátis
                      </button>
                      <button
                        type="button"
                        disabled={!picked || !canPay}
                        onClick={() => {
                          if (!picked) return;
                          addSpellToGrimoire(picked.id, true);
                          setGrimoirePickId('');
                        }}
                        className="px-2.5 py-1 rounded bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-[11px] font-semibold disabled:opacity-40 cursor-pointer"
                      >
                        Copiar{cost ? ` (−${cost.goldGp} PO)` : ''}
                      </button>
                    </>
                  );
                })()}
              </div>
            )}
          </div>
        );
      })()}

      {/* Referência Feiticeiro: Feitiçaria Inata, PF, Metamagia, Criando Espaços, Magias de Subclasse e Tabelas */}
      {(() => {
        const sorcEntry = getEffectiveClassEntries(character).find((e) => e.classId === 'feiticeiro');
        if (!sorcEntry) return null;
        const sorcererLevel = sorcEntry.level;
        const maxPF = sorcererLevel >= 2 ? sorcererLevel : 0;
        const spentPF = Math.min(maxPF, character.spentSorceryPoints ?? 0);
        const availablePF = Math.max(0, maxPF - spentPF);
        const innateUsed = character.innateSorceryUsesUsed ?? 0;
        const innateRemaining = Math.max(0, 2 - innateUsed);
        const innateActive = Boolean(character.innateSorceryActive);
        const canRestorePF = sorcererLevel >= 5 && !character.sorcerousRestorationUsed && spentPF > 0;
        const restoreAmount = Math.floor(sorcererLevel / 2);

        return (
          <div className="space-y-4 pt-3 border-t border-[#EFEDE7] dark:border-[#232A37] text-xs">
            {/* Feitiçaria Inata (Nv. 1+) & Pontos de Feitiçaria (Nv. 2+) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                    Feitiçaria Inata (Nv. 1)
                  </span>
                  <span className="font-mono text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                    {innateRemaining}/2 usos
                  </span>
                </div>
                <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                  Ação Bônus (1 min): +1 na CD de Magia e Vantagem em ataques mágicos de Feiticeiro.
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (innateActive) {
                        onUpdateCharacter((p) => ({ ...p, innateSorceryActive: false }));
                        return;
                      }
                      if (innateRemaining > 0) {
                        onUpdateCharacter((p) => ({
                          ...p,
                          innateSorceryActive: true,
                          innateSorceryUsesUsed: (p.innateSorceryUsesUsed ?? 0) + 1,
                        }));
                      } else if (character.level >= 7 && availablePF >= 2) {
                        onUpdateCharacter((p) => ({
                          ...p,
                          innateSorceryActive: true,
                          spentSorceryPoints: (p.spentSorceryPoints ?? 0) + 2,
                        }));
                      }
                    }}
                    disabled={!innateActive && innateRemaining <= 0 && !(character.level >= 7 && availablePF >= 2)}
                    className={`px-3 py-1.5 rounded text-[11px] font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                      innateActive
                        ? 'bg-[#166534] dark:bg-[#15803D] text-white'
                        : 'bg-[#7F1D1D] dark:bg-[#B8322E] text-white'
                    }`}
                  >
                    {innateActive
                      ? 'Ativa (+1 CD / Vant.) — Encerrar'
                      : innateRemaining > 0
                        ? 'Ativar (1 uso)'
                        : character.level >= 7
                          ? 'Ativar (2 PF — Encarnada)'
                          : 'Sem usos restantes'}
                  </button>
                </div>
              </div>

              {maxPF > 0 && (
                <div className="p-3 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                      Pontos de Feitiçaria (PF)
                    </span>
                    <div className="flex items-center gap-1.5 tabular-nums">
                      <button
                        type="button"
                        disabled={availablePF <= 0}
                        onClick={() =>
                          onUpdateCharacter((p) => ({
                            ...p,
                            spentSorceryPoints: Math.min(maxPF, (p.spentSorceryPoints ?? 0) + 1),
                          }))
                        }
                        className="w-6 h-6 rounded border border-[#DCD7CD] dark:border-[#2B3342] font-mono text-xs cursor-pointer disabled:opacity-35"
                      >
                        −
                      </button>
                      <span className="font-mono text-sm font-bold text-[#7F1D1D] dark:text-[#F87171] min-w-[40px] text-center">
                        {availablePF}/{maxPF}
                      </span>
                      <button
                        type="button"
                        disabled={spentPF <= 0}
                        onClick={() =>
                          onUpdateCharacter((p) => ({
                            ...p,
                            spentSorceryPoints: Math.max(0, (p.spentSorceryPoints ?? 0) - 1),
                          }))
                        }
                        className="w-6 h-6 rounded border border-[#DCD7CD] dark:border-[#2B3342] font-mono text-xs cursor-pointer disabled:opacity-35"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {character.level >= 5 && (
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="text-[#57534E] dark:text-[#94A3B8]">
                        Restauração Feiticeira (Desc. Curto)
                      </span>
                      <button
                        type="button"
                        disabled={!canRestorePF}
                        onClick={() =>
                          onUpdateCharacter((p) => ({
                            ...p,
                            spentSorceryPoints: Math.max(0, (p.spentSorceryPoints ?? 0) - restoreAmount),
                            sorcerousRestorationUsed: true,
                          }))
                        }
                        className="px-2 py-1 rounded border border-[#DCD7CD] dark:border-[#2B3342] font-mono text-[10px] hover:border-[#9B2C2C] cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        {character.sorcerousRestorationUsed ? 'Usada hoje' : `+${restoreAmount} PF`}
                      </button>
                    </div>
                  )}

                  {Object.keys(computed.spellcasting.slots).length > 0 && (
                    <div className="pt-1 border-t border-[#E5E2DA] dark:border-[#262D3B] space-y-1">
                      <span className="block text-[10px] text-[#57534E] dark:text-[#94A3B8]">
                        Converter espaço em PF (sem ação):
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {Object.entries(computed.spellcasting.slots).map(([cStr, total]) => {
                          const circle = Number(cStr);
                          const used = character.usedSpellSlots[circle] ?? 0;
                          const canConvert = used < total && availablePF < maxPF;
                          return (
                            <button
                              key={circle}
                              type="button"
                              disabled={!canConvert}
                              onClick={() =>
                                onUpdateCharacter((p) => ({
                                  ...p,
                                  usedSpellSlots: {
                                    ...p.usedSpellSlots,
                                    [circle]: (p.usedSpellSlots[circle] ?? 0) + 1,
                                  },
                                  spentSorceryPoints: Math.max(0, (p.spentSorceryPoints ?? 0) - circle),
                                }))
                              }
                              className="px-2 py-0.5 rounded border border-[#DCD7CD] dark:border-[#2B3342] font-mono text-[10px] hover:border-[#9B2C2C] cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
                            >
                              {circle}º → +{circle} PF
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Criando Espaços de Magia */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                  Criando Espaços de Magia (Fonte de Magia)
                </h3>
                <span className="font-mono text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                  Nv. {character.level}
                </span>
              </div>
              <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                Como Ação Bônus, converta Pontos de Feitiçaria (PF) em espaço de magia até o 5º círculo (some ao concluir Descanso Longo).
              </p>
              <div className="overflow-x-auto rounded-lg border border-[#E5E2DA] dark:border-[#262D3B]">
                <table className="w-full text-[11px] text-left">
                  <thead className="bg-[#FAF9F6] dark:bg-[#12161D] text-[#57534E] dark:text-[#94A3B8]">
                    <tr>
                      <th className="px-2.5 py-1.5 font-semibold">Círculo</th>
                      <th className="px-2.5 py-1.5 font-semibold">Custo</th>
                      <th className="px-2.5 py-1.5 font-semibold">Nível mín.</th>
                      <th className="px-2.5 py-1.5 font-semibold text-right">Ação</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFEDE7] dark:divide-[#232A37]">
                    {COMPENDIUM.sorcerer.criandoEspacos.map((row) => {
                      const unlocked = character.level >= row.minLevel;
                      const extra = character.extraSpellSlots?.[row.circle] ?? 0;
                      const canCreate = unlocked && availablePF >= row.cost;
                      return (
                        <tr
                          key={row.circle}
                          className={unlocked ? '' : 'opacity-55'}
                        >
                          <td className="px-2.5 py-1.5 font-mono font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                            {row.circle}º círculo
                            {extra > 0 && (
                              <span className="ml-1.5 text-[10px] text-[#166534] dark:text-[#4ADE80]">
                                (+{extra})
                              </span>
                            )}
                          </td>
                          <td className="px-2.5 py-1.5 font-mono text-[#7F1D1D] dark:text-[#F87171]">
                            {row.cost} PF
                          </td>
                          <td className="px-2.5 py-1.5 font-mono text-[#57534E] dark:text-[#94A3B8]">
                            Nv. {row.minLevel}
                          </td>
                          <td className="px-2.5 py-1.5 text-right font-mono text-[10px]">
                            {unlocked ? (
                              <button
                                type="button"
                                disabled={!canCreate}
                                onClick={() =>
                                  onUpdateCharacter((p) => ({
                                    ...p,
                                    spentSorceryPoints: (p.spentSorceryPoints ?? 0) + row.cost,
                                    extraSpellSlots: {
                                      ...(p.extraSpellSlots ?? {}),
                                      [row.circle]: (p.extraSpellSlots?.[row.circle] ?? 0) + 1,
                                    },
                                  }))
                                }
                                className="px-2 py-0.5 rounded bg-[#7F1D1D] dark:bg-[#B8322E] text-white font-semibold cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
                              >
                                Criar
                              </button>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-[#57534E] dark:text-[#94A3B8]">
                                <Lock className="w-2.5 h-2.5" />
                                Nv. {row.minLevel}
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Magias de Subclasse (sempre preparadas) */}
            {subclass && COMPENDIUM.sorcerer.subclassSpells[subclass.id] && (
              <div className="space-y-2">
                <h3 className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                  Magias de {subclass.name} (sempre preparadas)
                </h3>
                <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                  Não contam no limite de magias preparadas da classe e são consideradas magias de Feiticeiro.
                </p>
                <div className="space-y-1.5 text-[11px]">
                  {COMPENDIUM.sorcerer.subclassSpells[subclass.id].map((group) => {
                    const unlocked = character.level >= group.level;
                    return (
                      <div
                        key={group.level}
                        className={`flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 px-2.5 py-2 rounded-lg border ${
                          unlocked
                            ? 'bg-[#FAF9F6] dark:bg-[#12161D] border-[#E5E2DA] dark:border-[#262D3B]'
                            : 'bg-[#FAF9F6]/60 dark:bg-[#12161D]/50 border-dashed border-[#D6D3CD] dark:border-[#2C3546] opacity-65'
                        }`}
                      >
                        <span className="inline-flex items-center gap-1 font-mono font-semibold shrink-0 text-[#7F1D1D] dark:text-[#F87171]">
                          {!unlocked && <Lock className="w-3 h-3" />}
                          Nv. {group.level}
                        </span>
                        <span className="text-[#1C1917] dark:text-[#E2E8F0]">
                          {group.spells.join(', ')}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Metamagia */}
            {(() => {
              const sorcEntry = getEffectiveClassEntries(character).find((e) => e.classId === 'feiticeiro');
              const sorcLevel = sorcEntry?.level ?? (cls?.id === 'feiticeiro' ? character.level : 0);
              const maxMm = getMetamagicMaxCount(sorcLevel);
              const chosenIds = character.featureChoices?.['feiticeiro_metamagia'] ?? [];
              const chosenItems = COMPENDIUM.sorcerer.metamagia.filter((mm) => chosenIds.includes(mm.id));
              const otherItems = COMPENDIUM.sorcerer.metamagia.filter((mm) => !chosenIds.includes(mm.id));
              const pendingMm = maxMm > 0 && chosenIds.length < maxMm;
              const isDraconic6 =
                sorcLevel >= 6 &&
                (sorcEntry?.subclassId ?? (cls?.id === 'feiticeiro' ? subclass?.id : undefined)) ===
                  'feiticaria-draconica';
              const draconicEl = character.featureChoices?.['feiticeiro_afinidade_draconica']?.[0];

              return (
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                        Metamagia {maxMm > 0 ? `(${chosenIds.length}/${maxMm})` : '(desbloqueia no Nv. 2)'}
                      </h3>
                      {pendingMm && (
                        <span className="text-[10px] font-semibold text-[#9A3412] dark:text-[#FBBF24]">
                          Pendente: faltam {maxMm - chosenIds.length}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {maxMm > 0 && onOpenClassChoice && (
                        <button
                          type="button"
                          onClick={() => onOpenClassChoice('feiticeiro_metamagia')}
                          className="px-2.5 py-1 rounded bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-[11px] font-medium hover:bg-[#651717] cursor-pointer"
                        >
                          {chosenIds.length === 0 ? 'Escolher Metamagias' : 'Editar escolhas'}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setShowAllMetamagic((v) => !v)}
                        className="px-2 py-1 rounded border border-[#D6D3CD] dark:border-[#333C4D] text-[11px] text-[#57534E] dark:text-[#CBD5E1] hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
                      >
                        {showAllMetamagic ? 'Ocultar catálogo' : `Ver todas (${COMPENDIUM.sorcerer.metamagia.length})`}
                      </button>
                    </div>
                  </div>

                  {isDraconic6 && (
                    <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] text-[11px]">
                      <span>
                        <strong className="text-[#1C1917] dark:text-[#F1F5F9]">Afinidade Elemental Dracônica:</strong>{' '}
                        <span className={draconicEl ? 'text-[#7F1D1D] dark:text-[#FCA5A5] font-semibold' : 'text-[#9A3412] dark:text-[#FBBF24]'}>
                          {draconicEl ? `${draconicEl} (resistência + +CAR no dano)` : 'Não escolhida'}
                        </span>
                      </span>
                      {onOpenClassChoice && (
                        <button
                          type="button"
                          onClick={() => onOpenClassChoice('feiticeiro_afinidade_draconica')}
                          className="text-[11px] font-semibold text-[#7F1D1D] dark:text-[#FCA5A5] hover:underline cursor-pointer"
                        >
                          {draconicEl ? 'Alterar' : 'Escolher'}
                        </button>
                      )}
                    </div>
                  )}

                  {chosenItems.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                      {chosenItems.map((mm) => (
                        <div
                          key={mm.id}
                          className="p-2.5 rounded-lg bg-[#FBF3F3] dark:bg-[#24181A] border border-[#D4A4A4] dark:border-[#7F1D1D]"
                        >
                          <div className="flex justify-between font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                            <span>{mm.name}</span>
                            <span className="font-mono text-[#7F1D1D] dark:text-[#FCA5A5]">{mm.cost} PF</span>
                          </div>
                          <p className="text-[#44403C] dark:text-[#CBD5E1] mt-0.5 whitespace-pre-line">{mm.description}</p>
                        </div>
                      ))}
                    </div>
                  ) : maxMm > 0 ? (
                    <p className="text-[11px] text-[#78716C] dark:text-[#94A3B8] italic">
                      Nenhuma metamagia selecionada ainda. Clique em &ldquo;Escolher Metamagias&rdquo; para definir suas {maxMm} opções ativas.
                    </p>
                  ) : null}

                  {(showAllMetamagic || maxMm === 0) && otherItems.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] pt-1">
                      {otherItems.map((mm) => (
                        <div key={mm.id} className="p-2 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] opacity-80">
                          <div className="flex justify-between font-semibold">
                            <span>{mm.name}</span>
                            <span className="font-mono text-[#7F1D1D] dark:text-[#F87171]">{mm.cost} PF</span>
                          </div>
                          <p className="text-[#57534E] dark:text-[#94A3B8] mt-0.5 whitespace-pre-line">{mm.description}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })()}

            {/* Manifestações da Ordem (Feitiçaria Mecânica) */}
            {subclass?.id === 'feiticaria-mecanica' && (
              <div className="p-3 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                    Manifestações da Ordem (1d6)
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const roll = Math.floor(Math.random() * 6) + 1;
                      const entry = COMPENDIUM.sorcerer.manifestacoesOrdem.find((m) => m.roll === roll);
                      if (entry) setOrderRoll(entry);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-[11px] font-medium cursor-pointer"
                  >
                    <Dices className="w-3 h-3" />
                    Rolar 1d6
                  </button>
                </div>
                <ul className="space-y-1 text-[11px]">
                  {COMPENDIUM.sorcerer.manifestacoesOrdem.map((m) => {
                    const active = orderRoll?.roll === m.roll;
                    return (
                      <li
                        key={m.roll}
                        className={`flex items-baseline gap-2 px-2 py-1 rounded ${
                          active
                            ? 'bg-[#7F1D1D]/10 dark:bg-[#F87171]/15 font-medium text-[#1C1917] dark:text-[#F1F5F9]'
                            : 'text-[#57534E] dark:text-[#94A3B8]'
                        }`}
                      >
                        <span className="font-mono font-semibold text-[#7F1D1D] dark:text-[#F87171] w-3 shrink-0">
                          {m.roll}
                        </span>
                        <span>{m.text}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {/* Surto de Magia Selvagem (1d100) */}
            {subclass?.id === 'feiticaria-selvagem' && (
              <div className="p-3 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                    Surto de Magia Selvagem (1d100)
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowSurgeTable((v) => !v)}
                      className="px-2 py-1 rounded border border-[#D6D3CD] dark:border-[#333C4D] text-[11px] text-[#57534E] dark:text-[#CBD5E1] hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
                    >
                      {showSurgeTable ? 'Ocultar tabela' : 'Ver tabela d100'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const roll = Math.floor(Math.random() * 100) + 1;
                        const entry = COMPENDIUM.sorcerer.surtoMagiaSelvagem.find(
                          (e) => roll >= e.min && roll <= e.max
                        );
                        setSurgeRoll({
                          roll,
                          effect: entry?.effect ?? 'Consulte a tabela de surtos de magia.',
                        });
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-[11px] font-medium cursor-pointer"
                    >
                      <Dices className="w-3 h-3" />
                      Rolar 1d100
                    </button>
                  </div>
                </div>
                {surgeRoll && (
                  <p className="text-[11px] text-[#1C1917] dark:text-[#E2E8F0]">
                    <strong className="font-mono text-[#7F1D1D] dark:text-[#F87171]">[{surgeRoll.roll}]</strong>{' '}
                    {surgeRoll.effect}
                  </p>
                )}
                {showSurgeTable && (
                  <div className="max-h-72 overflow-y-auto slim-scroll border-t border-[#E5E2DA] dark:border-[#262D3B] pt-2">
                    <table className="w-full text-[11px] text-left">
                      <tbody className="divide-y divide-[#EFEDE7] dark:divide-[#232A37]">
                        {COMPENDIUM.sorcerer.surtoMagiaSelvagem.map((entry) => {
                          const hit = surgeRoll && surgeRoll.roll >= entry.min && surgeRoll.roll <= entry.max;
                          return (
                            <tr
                              key={entry.range}
                              className={hit ? 'bg-[#7F1D1D]/10 dark:bg-[#F87171]/15' : ''}
                            >
                              <td className="py-1.5 pr-2 font-mono font-semibold text-[#7F1D1D] dark:text-[#F87171] whitespace-nowrap align-top">
                                {entry.range}
                              </td>
                              <td className="py-1.5 text-[#1C1917] dark:text-[#CBD5E1]">
                                {entry.effect}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })()}

      {/* Dádivas de Faéria (Guardião — Andarilho Feérico) */}
      {(() => {
        const rangerEntry = getEffectiveClassEntries(character).find((e) => e.classId === 'guardiao');
        const isFeyWanderer =
          rangerEntry?.subclassId === 'andarilho-feerico' ||
          (cls?.id === 'guardiao' && subclass?.id === 'andarilho-feerico');
        if (!isFeyWanderer) return null;
        return (
          <div className="p-3 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] space-y-2 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                Dádivas de Faéria (1d6)
              </span>
              <button
                type="button"
                onClick={() => {
                  const roll = Math.floor(Math.random() * 6) + 1;
                  const entry = DADIVAS_DE_FAERIA.find((d) => d.roll === roll);
                  if (entry) setFeyGiftRoll(entry);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-[11px] font-medium cursor-pointer"
              >
                <Dices className="w-3 h-3" />
                Rolar 1d6
              </button>
            </div>
            <ul className="space-y-1 text-[11px]">
              {DADIVAS_DE_FAERIA.map((d) => {
                const active = feyGiftRoll?.roll === d.roll;
                return (
                  <li
                    key={d.roll}
                    className={`flex items-baseline gap-2 px-2 py-1 rounded ${
                      active
                        ? 'bg-[#7F1D1D]/10 dark:bg-[#F87171]/15 font-medium text-[#1C1917] dark:text-[#F1F5F9]'
                        : 'text-[#57534E] dark:text-[#94A3B8]'
                    }`}
                  >
                    <span className="font-mono font-semibold text-[#7F1D1D] dark:text-[#F87171] w-3 shrink-0">
                      {d.roll}
                    </span>
                    <span>{d.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })()}

      {/* Referência Bruxo: Invocações Místicas e escolhas de patrono */}
      {(() => {
        const warlockEntry = getEffectiveClassEntries(character).find((e) => e.classId === 'bruxo');
        if (!warlockEntry && cls?.id !== 'bruxo') return null;
        const warlockLevel = warlockEntry?.level ?? character.level;
        const warlockSub = warlockEntry?.subclassId ?? (cls?.id === 'bruxo' ? subclass?.id : undefined);
        const maxInv = getInvocationsMaxCount(warlockLevel);
        const chosenIds = character.featureChoices?.['bruxo_invocacoes'] ?? [];
        const chosenInvs = COMPENDIUM.invocacoes.filter((inv) => chosenIds.includes(inv.id));
        const otherInvs = COMPENDIUM.invocacoes.filter((inv) => !chosenIds.includes(inv.id));
        const pendingInv = maxInv > 0 && chosenIds.length < maxInv;
        const hasPactBlade = chosenIds.includes('pacto-lamina');
        const pactBladeDmg = character.featureChoices?.['bruxo_pacto_lamina_dano']?.[0];
        const fiendRes = character.featureChoices?.['bruxo_resistencia_infera']?.[0];
        const vestigeComp = character.featureChoices?.['bruxo_companheiro_vestigio']?.[0];
        const vestigeDom = character.featureChoices?.['bruxo_dominio_vestigio']?.[0];

        return (
          <div className="space-y-2.5 pt-3 border-t border-[#EFEDE7] dark:border-[#232A37] text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                  Invocações Místicas ({chosenIds.length}/{maxInv})
                </h3>
                {pendingInv && (
                  <span className="text-[10px] font-semibold text-[#9A3412] dark:text-[#FBBF24]">
                    Pendente: faltam {maxInv - chosenIds.length}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                {maxInv > 0 && onOpenClassChoice && (
                  <button
                    type="button"
                    onClick={() => onOpenClassChoice('bruxo_invocacoes')}
                    className="px-2.5 py-1 rounded bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-[11px] font-medium hover:bg-[#651717] cursor-pointer"
                  >
                    {chosenIds.length === 0 ? 'Escolher Invocações' : 'Editar escolhas'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setShowAllInvocations((v) => !v)}
                  className="px-2 py-1 rounded border border-[#D6D3CD] dark:border-[#333C4D] text-[11px] text-[#57534E] dark:text-[#CBD5E1] hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
                >
                  {showAllInvocations ? 'Ocultar catálogo' : `Ver todas (${COMPENDIUM.invocacoes.length})`}
                </button>
              </div>
            </div>

            {/* Sub-escolhas de Bruxo */}
            {(hasPactBlade || (warlockSub === 'patrono-infero' && warlockLevel >= 10) || (warlockSub === 'au-patrono-vestigio' && warlockLevel >= 3)) && (
              <div className="flex flex-wrap gap-2 text-[11px]">
                {hasPactBlade && onOpenClassChoice && (
                  <button
                    type="button"
                    onClick={() => onOpenClassChoice('bruxo_pacto_lamina_dano')}
                    className="px-2.5 py-1 rounded border border-[#D4A4A4] dark:border-[#7F1D1D] bg-[#FBF3F3] dark:bg-[#24181A] text-[#1C1917] dark:text-[#F1F5F9] hover:border-[#7F1D1D] cursor-pointer"
                  >
                    Pacto da Lâmina: <strong>{pactBladeDmg ?? 'Escolher dano'}</strong>
                  </button>
                )}
                {warlockSub === 'patrono-infero' && warlockLevel >= 10 && onOpenClassChoice && (
                  <button
                    type="button"
                    onClick={() => onOpenClassChoice('bruxo_resistencia_infera')}
                    className="px-2.5 py-1 rounded border border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] text-[#1C1917] dark:text-[#F1F5F9] hover:border-[#7F1D1D] cursor-pointer"
                  >
                    Resistência Ínfera: <strong>{fiendRes ?? 'Escolher'}</strong>
                  </button>
                )}
                {warlockSub === 'au-patrono-vestigio' && warlockLevel >= 3 && onOpenClassChoice && (
                  <>
                    <button
                      type="button"
                      onClick={() => onOpenClassChoice('bruxo_companheiro_vestigio')}
                      className="px-2.5 py-1 rounded border border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] text-[#1C1917] dark:text-[#F1F5F9] hover:border-[#7F1D1D] cursor-pointer"
                    >
                      Companheiro Vestígio: <strong>{vestigeComp ?? 'Escolher'}</strong>
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenClassChoice('bruxo_dominio_vestigio')}
                      className="px-2.5 py-1 rounded border border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] text-[#1C1917] dark:text-[#F1F5F9] hover:border-[#7F1D1D] cursor-pointer"
                    >
                      Domínio Vestígio: <strong>{vestigeDom ?? 'Escolher'}</strong>
                    </button>
                  </>
                )}
              </div>
            )}

            {chosenInvs.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                {chosenInvs.map((inv) => (
                  <div
                    key={inv.id}
                    className="p-2.5 rounded-lg bg-[#FBF3F3] dark:bg-[#24181A] border border-[#D4A4A4] dark:border-[#7F1D1D]"
                  >
                    <strong className="text-[#1C1917] dark:text-[#F1F5F9]">{inv.name}</strong>
                    {inv.req && <span className="text-[10px] text-[#7F1D1D] dark:text-[#FCA5A5] ml-1">({inv.req})</span>}
                    <p className="text-[#44403C] dark:text-[#CBD5E1] mt-0.5">{inv.summary}</p>
                  </div>
                ))}
              </div>
            ) : maxInv > 0 ? (
              <p className="text-[11px] text-[#78716C] dark:text-[#94A3B8] italic">
                Nenhuma invocação selecionada ainda. Clique em &ldquo;Escolher Invocações&rdquo; para definir suas {maxInv} opções.
              </p>
            ) : null}

            {showAllInvocations && otherInvs.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] max-h-80 overflow-y-auto slim-scroll pr-1 pt-1">
                {otherInvs.map((inv) => (
                  <div key={inv.id} className="p-2 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] opacity-80">
                    <strong className="text-[#1C1917] dark:text-[#F1F5F9]">{inv.name}</strong>
                    {inv.req && <span className="text-[10px] text-[#7F1D1D] dark:text-[#F87171] ml-1">({inv.req})</span>}
                    <p className="text-[#57534E] dark:text-[#94A3B8] mt-0.5">{inv.summary}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })()}
    </div>
  );
}
