import { useEffect } from 'react';
import { useBackHandler } from '../hooks/useBackButton';
import { Dices, X } from 'lucide-react';
import { AbilityGenerationMethod, AbilityKey, Character } from '../types/dnd2024';
import { COMPENDIUM } from '../data';
import {
  ABILITY_LABELS,
  ABILITY_ORDER,
  POINT_BUY_BUDGET,
  POINT_BUY_COSTS,
  STANDARD_ARRAY,
  computeCharacter,
  formatModifier,
  rollAbilityPool4d6,
} from '../rules/calculator';

interface AbilityEditorModalProps {
  open: boolean;
  character: Character;
  onUpdateCharacter: (updater: (c: Character) => Character) => void;
  onClose: () => void;
}

export function AbilityEditorModal({
  open,
  character,
  onUpdateCharacter,
  onClose,
}: AbilityEditorModalProps) {
  useBackHandler(open, onClose);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const computed = computeCharacter(character);
  const background = COMPENDIUM.backgrounds.find((b) => b.id === character.backgroundId);

  const handleMethod = (method: AbilityGenerationMethod) => {
    onUpdateCharacter((prev) => {
      if (method === 'standard_array') {
        return {
          ...prev,
          abilityMethod: method,
          baseAbilities: {
            str: STANDARD_ARRAY[0],
            dex: STANDARD_ARRAY[1],
            con: STANDARD_ARRAY[2],
            int: STANDARD_ARRAY[3],
            wis: STANDARD_ARRAY[4],
            cha: STANDARD_ARRAY[5],
          },
        };
      }
      if (method === 'rolled') {
        const pool = prev.rolledAbilityPool?.length === 6 ? prev.rolledAbilityPool : rollAbilityPool4d6();
        const assignments: Partial<Record<AbilityKey, number>> = {
          str: pool[0].id,
          dex: pool[1].id,
          con: pool[2].id,
          int: pool[3].id,
          wis: pool[4].id,
          cha: pool[5].id,
        };
        const base: Record<AbilityKey, number> = {
          str: pool[0].total,
          dex: pool[1].total,
          con: pool[2].total,
          int: pool[3].total,
          wis: pool[4].total,
          cha: pool[5].total,
        };
        return {
          ...prev,
          abilityMethod: 'rolled',
          rolledAbilityPool: pool,
          rolledAbilityAssignments: assignments,
          baseAbilities: base,
        };
      }
      if (method === 'point_buy') {
        return {
          ...prev,
          abilityMethod: method,
          baseAbilities: {
            str: Math.min(15, Math.max(8, prev.baseAbilities.str)),
            dex: Math.min(15, Math.max(8, prev.baseAbilities.dex)),
            con: Math.min(15, Math.max(8, prev.baseAbilities.con)),
            int: Math.min(15, Math.max(8, prev.baseAbilities.int)),
            wis: Math.min(15, Math.max(8, prev.baseAbilities.wis)),
            cha: Math.min(15, Math.max(8, prev.baseAbilities.cha)),
          },
        };
      }
      return { ...prev, abilityMethod: method };
    });
  };

  const handleAssignStandard = (targetKey: AbilityKey, nextVal: number) => {
    onUpdateCharacter((prev) => {
      const currVal = prev.baseAbilities[targetKey];
      const nextBase = { ...prev.baseAbilities };
      const owner = ABILITY_ORDER.find((ab) => ab !== targetKey && nextBase[ab] === nextVal);
      if (owner) nextBase[owner] = currVal;
      nextBase[targetKey] = nextVal;
      return { ...prev, baseAbilities: nextBase };
    });
  };

  const handleAssignRolled = (targetKey: AbilityKey, nextEntryId: number) => {
    onUpdateCharacter((prev) => {
      const pool = prev.rolledAbilityPool;
      if (!pool || pool.length !== 6) return prev;
      const assignments: Partial<Record<AbilityKey, number>> = { ...(prev.rolledAbilityAssignments ?? {}) };
      const currEntryId = assignments[targetKey];
      const owner = ABILITY_ORDER.find((ab) => ab !== targetKey && assignments[ab] === nextEntryId);
      if (owner && currEntryId !== undefined) assignments[owner] = currEntryId;
      assignments[targetKey] = nextEntryId;
      const nextBase = { ...prev.baseAbilities };
      ABILITY_ORDER.forEach((ab) => {
        const entry = pool.find((p) => p.id === assignments[ab]);
        if (entry) nextBase[ab] = entry.total;
      });
      return { ...prev, rolledAbilityAssignments: assignments, baseAbilities: nextBase };
    });
  };

  const handleRoll4d6 = () => {
    const pool = rollAbilityPool4d6();
    const assignments: Partial<Record<AbilityKey, number>> = {
      str: pool[0].id,
      dex: pool[1].id,
      con: pool[2].id,
      int: pool[3].id,
      wis: pool[4].id,
      cha: pool[5].id,
    };
    const base: Record<AbilityKey, number> = {
      str: pool[0].total,
      dex: pool[1].total,
      con: pool[2].total,
      int: pool[3].total,
      wis: pool[4].total,
      cha: pool[5].total,
    };
    onUpdateCharacter((prev) => ({
      ...prev,
      abilityMethod: 'rolled',
      rolledAbilityPool: pool,
      rolledAbilityAssignments: assignments,
      baseAbilities: base,
    }));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Distribuir atributos"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl max-h-[88vh] bg-white dark:bg-[#161A22] border border-[#D8D3C8] dark:border-[#2B3342] rounded-xl shadow-2xl flex flex-col overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E5E2DA] dark:border-[#262D3B] flex items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-[#1C1917] dark:text-[#F1F5F9]">
              Atributos e bônus de antecedente
            </h2>
            <p className="text-xs text-[#57534E] dark:text-[#94A3B8] mt-0.5">
              Cálculo automático com Antecedente (+2/+1 ou +1/+1/+1) e Talentos.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="p-1.5 rounded-lg text-[#57534E] dark:text-[#94A3B8] hover:bg-[#EFEDE7] dark:hover:bg-[#232A37] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto slim-scroll space-y-5">
          {/* Método */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EFEDE7] dark:bg-[#11151C] rounded-lg">
              {(
                [
                  ['point_buy', 'Compra (27)'],
                  ['standard_array', 'Matriz Padrão'],
                  ['rolled', 'Rolagem 4d6↓'],
                  ['manual', 'Livre'],
                ] as [AbilityGenerationMethod, string][]
              ).map(([m, label]) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => handleMethod(m)}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                    character.abilityMethod === m
                      ? 'bg-white dark:bg-[#232A37] text-[#1C1917] dark:text-white shadow-sm'
                      : 'text-[#57534E] dark:text-[#94A3B8]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleRoll4d6}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632] cursor-pointer"
            >
              <Dices className="w-3.5 h-3.5" />
              Rolar 4d6↓
            </button>
          </div>

          {character.abilityMethod === 'standard_array' && (
            <p className="text-[11px] px-3 py-2 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] text-[#57534E] dark:text-[#CBD5E1]">
              Matriz Padrão oficial (D&amp;D 2024): distribua exatamente <strong className="font-mono text-[#1C1917] dark:text-white">15, 14, 13, 12, 10 e 8</strong>. Ao escolher um valor já em uso, os atributos trocam automaticamente.
            </p>
          )}

          {character.abilityMethod === 'rolled' && character.rolledAbilityPool && (
            <div className="p-3 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] space-y-2 text-[11px]">
              <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                Resultados rolados (4d6 descartando o menor) — atribua abaixo:
              </span>
              <div className="flex flex-wrap gap-2">
                {character.rolledAbilityPool.map((entry) => (
                  <div
                    key={entry.id}
                    className="px-2.5 py-1 rounded border border-[#E5E2DA] dark:border-[#262D3B] bg-white dark:bg-[#1A1F29] font-mono"
                  >
                    <strong className="text-[#7F1D1D] dark:text-[#F87171] mr-1.5">{entry.total}</strong>
                    <span className="text-[10px] text-[#78716C] dark:text-[#94A3B8]">
                      [{entry.dice.join(',')}] (−{entry.dropped})
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {character.abilityMethod === 'point_buy' && (
            <div className="flex items-center justify-between px-4 py-2.5 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] text-xs tabular-nums">
              <span className="text-[#57534E] dark:text-[#94A3B8]">Pontos restantes</span>
              <span
                className={`font-mono text-base font-bold ${
                  computed.pointBuyRemaining < 0
                    ? 'text-[#B91C1C] dark:text-[#F87171]'
                    : computed.pointBuyRemaining === 0
                      ? 'text-[#15803D] dark:text-[#4ADE80]'
                      : 'text-[#1C1917] dark:text-white'
                }`}
              >
                {computed.pointBuyRemaining} / {POINT_BUY_BUDGET}
              </span>
            </div>
          )}

          {/* Bônus de Antecedente 2024 */}
          {background && (
            <div className="p-4 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#1C1917] dark:text-[#E2E8F0]">
                  Bônus de {background.name} (
                  {background.allowedAbilities.map((a) => ABILITY_LABELS[a].short).join(', ')})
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
                    className={`px-2.5 py-1 text-[11px] rounded cursor-pointer ${
                      character.backgroundAbilities.mode === '2-1'
                        ? 'bg-white dark:bg-[#2B3342] text-[#1C1917] dark:text-white font-medium'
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
                    className={`px-2.5 py-1 text-[11px] rounded cursor-pointer ${
                      character.backgroundAbilities.mode === '1-1-1'
                        ? 'bg-white dark:bg-[#2B3342] text-[#1C1917] dark:text-white font-medium'
                        : 'text-[#57534E] dark:text-[#94A3B8]'
                    }`}
                  >
                    +1 / +1 / +1
                  </button>
                </div>
              </div>

              {character.backgroundAbilities.mode === '2-1' && (
                <div className="grid grid-cols-2 gap-3">
                  <label className="block space-y-1">
                    <span className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">+2 em</span>
                    <select
                      value={character.backgroundAbilities.plusTwo ?? ''}
                      onChange={(e) => {
                        const val = e.target.value as AbilityKey;
                        onUpdateCharacter((p) => ({
                          ...p,
                          backgroundAbilities: {
                            mode: '2-1',
                            plusTwo: val,
                            plusOne:
                              p.backgroundAbilities.plusOne === val
                                ? background.allowedAbilities.find((a) => a !== val)
                                : p.backgroundAbilities.plusOne,
                          },
                        }));
                      }}
                      className="w-full px-2.5 py-1.5 rounded-md border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] text-xs text-[#1C1917] dark:text-[#F1F5F9]"
                    >
                      {background.allowedAbilities.map((ab) => (
                        <option key={ab} value={ab}>
                          {ABILITY_LABELS[ab].full}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block space-y-1">
                    <span className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">+1 em</span>
                    <select
                      value={character.backgroundAbilities.plusOne ?? ''}
                      onChange={(e) => {
                        const val = e.target.value as AbilityKey;
                        onUpdateCharacter((p) => ({
                          ...p,
                          backgroundAbilities: {
                            mode: '2-1',
                            plusTwo: p.backgroundAbilities.plusTwo,
                            plusOne: val,
                          },
                        }));
                      }}
                      className="w-full px-2.5 py-1.5 rounded-md border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] text-xs text-[#1C1917] dark:text-[#F1F5F9]"
                    >
                      {background.allowedAbilities
                        .filter((ab) => ab !== character.backgroundAbilities.plusTwo)
                        .map((ab) => (
                          <option key={ab} value={ab}>
                            {ABILITY_LABELS[ab].full}
                          </option>
                        ))}
                    </select>
                  </label>
                </div>
              )}
            </div>
          )}

          {/* Grade dos 6 atributos */}
          <div className="divide-y divide-[#EFEDE7] dark:divide-[#232A37] border border-[#E5E2DA] dark:border-[#262D3B] rounded-lg overflow-hidden">
            {ABILITY_ORDER.map((k) => {
              const bd = computed.abilityBreakdown[k];
              return (
                <div
                  key={k}
                  className="px-4 py-2.5 grid grid-cols-12 items-center gap-2 bg-white dark:bg-[#161A22] tabular-nums"
                >
                  <div className="col-span-4 sm:col-span-3">
                    <span className="text-sm font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                      {ABILITY_LABELS[k].full}
                    </span>
                  </div>

                  <div className="col-span-5 sm:col-span-4 flex items-center gap-2">
                    {character.abilityMethod === 'point_buy' ? (() => {
                      const nextCost =
                        bd.base < 15
                          ? (POINT_BUY_COSTS[bd.base + 1] ?? 99) - (POINT_BUY_COSTS[bd.base] ?? 0)
                          : 99;
                      const canInc = bd.base < 15 && computed.pointBuyRemaining >= nextCost;
                      return (
                        <>
                          <button
                            type="button"
                            disabled={bd.base <= 8}
                            onClick={() =>
                              onUpdateCharacter((p) => ({
                                ...p,
                                baseAbilities: {
                                  ...p.baseAbilities,
                                  [k]: Math.max(8, p.baseAbilities[k] - 1),
                                },
                              }))
                            }
                            className="w-7 h-7 rounded border border-[#DCD7CD] dark:border-[#2B3342] hover:bg-[#FAF9F6] dark:hover:bg-[#232A37] text-sm cursor-pointer disabled:opacity-40 disabled:bg-[#E5E2DA] dark:disabled:bg-[#11151C] disabled:text-[#78716C] dark:disabled:text-[#64748B] disabled:cursor-not-allowed"
                          >
                            −
                          </button>
                          <span className="font-mono text-sm font-semibold w-6 text-center">
                            {bd.base}
                          </span>
                          <button
                            type="button"
                            disabled={!canInc}
                            onClick={() =>
                              onUpdateCharacter((p) => ({
                                ...p,
                                baseAbilities: {
                                  ...p.baseAbilities,
                                  [k]: Math.min(15, p.baseAbilities[k] + 1),
                                },
                              }))
                            }
                            className="w-7 h-7 rounded border border-[#DCD7CD] dark:border-[#2B3342] hover:bg-[#FAF9F6] dark:hover:bg-[#232A37] text-sm cursor-pointer disabled:opacity-40 disabled:bg-[#E5E2DA] dark:disabled:bg-[#11151C] disabled:text-[#78716C] dark:disabled:text-[#64748B] disabled:cursor-not-allowed"
                          >
                            +
                          </button>
                          <span className="font-mono text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                            ({POINT_BUY_COSTS[bd.base] ?? 0}pt)
                          </span>
                        </>
                      );
                    })() : character.abilityMethod === 'standard_array' ? (
                      <select
                        value={bd.base}
                        aria-label={`Valor de ${ABILITY_LABELS[k].full}`}
                        onChange={(e) => handleAssignStandard(k, Number(e.target.value))}
                        className="px-2.5 py-1.5 rounded border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#1A1F29] font-mono text-sm font-semibold"
                      >
                        {STANDARD_ARRAY.map((val) => {
                          const owner = ABILITY_ORDER.find(
                            (ab) => ab !== k && character.baseAbilities[ab] === val
                          );
                          return (
                            <option key={val} value={val}>
                              {val}{owner ? ` (troca com ${ABILITY_LABELS[owner].short})` : ''}
                            </option>
                          );
                        })}
                      </select>
                    ) : character.abilityMethod === 'rolled' && character.rolledAbilityPool ? (
                      <select
                        value={character.rolledAbilityAssignments?.[k] ?? character.rolledAbilityPool[0].id}
                        aria-label={`Rolagem para ${ABILITY_LABELS[k].full}`}
                        onChange={(e) => handleAssignRolled(k, Number(e.target.value))}
                        className="px-2.5 py-1.5 rounded border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#1A1F29] font-mono text-sm font-semibold"
                      >
                        {character.rolledAbilityPool.map((entry) => {
                          const owner = ABILITY_ORDER.find(
                            (ab) => ab !== k && character.rolledAbilityAssignments?.[ab] === entry.id
                          );
                          return (
                            <option key={entry.id} value={entry.id}>
                              {entry.total} [{entry.dice.join(',')}]{owner ? ` (troca ${ABILITY_LABELS[owner].short})` : ''}
                            </option>
                          );
                        })}
                      </select>
                    ) : (
                      <input
                        type="number"
                        min={3}
                        max={20}
                        value={bd.base}
                        onChange={(e) =>
                          onUpdateCharacter((p) => ({
                            ...p,
                            baseAbilities: {
                              ...p.baseAbilities,
                              [k]: Math.max(3, Math.min(20, Number(e.target.value) || 8)),
                            },
                          }))
                        }
                        className="w-16 px-2 py-1 rounded border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#1A1F29] font-mono text-sm text-center"
                      />
                    )}
                  </div>

                  <div className="hidden sm:block sm:col-span-2 font-mono text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                    {bd.background > 0 ? `+${bd.background} ant ` : ''}
                    {bd.feats > 0 ? `+${bd.feats} tal` : ''}
                    {bd.background === 0 && bd.feats === 0 ? '—' : ''}
                  </div>

                  <div className="col-span-3 flex items-center justify-end gap-2.5">
                    <span className="font-mono text-base font-bold text-[#1C1917] dark:text-white">
                      {computed.abilities[k]}
                    </span>
                    <span className="font-mono text-sm font-semibold text-[#9B2C2C] dark:text-[#F87171] w-8 text-right">
                      {formatModifier(computed.abilityModifiers[k])}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="px-5 py-3.5 border-t border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-medium hover:bg-[#651717] cursor-pointer"
          >
            Concluir
          </button>
        </div>
      </div>
    </div>
  );
}
