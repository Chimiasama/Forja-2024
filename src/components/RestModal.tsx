import { useEffect, useState } from 'react';
import { Moon, Sun, X } from 'lucide-react';
import { Character, ComputedCharacter } from '../types/dnd2024';
import { computeCharacterResources } from '../rules/resources';
import { getEffectiveClassEntries } from '../rules/multiclass';
import { formatModifier } from '../rules/calculator';

export interface RestModalProps {
  open: boolean;
  mode: 'curto' | 'longo';
  character: Character;
  computed: ComputedCharacter;
  remainingHitDice: number;
  isElf?: boolean;
  onClose: () => void;
  onConfirmShortRest: (options: {
    hitDiceToSpend: number;
    useSorcerousRestoration: boolean;
    useArcaneRecovery?: boolean;
    useNaturalRecovery?: boolean;
  }) => void;
  onConfirmLongRest: () => void;
}

export function RestModal({
  open,
  mode,
  character,
  computed,
  remainingHitDice,
  isElf,
  onClose,
  onConfirmShortRest,
  onConfirmLongRest,
}: RestModalProps) {
  const [hitDiceToSpend, setHitDiceToSpend] = useState(remainingHitDice > 0 ? 1 : 0);
  const entries = getEffectiveClassEntries(character);
  const hasWarlock = entries.some((e) => e.classId === 'bruxo');
  const sorcEntry = entries.find((e) => e.classId === 'feiticeiro');
  const sorcererLevel = sorcEntry?.level ?? 0;
  const maxPF = sorcererLevel >= 2 ? sorcererLevel : 0;
  const spentPF = Math.min(maxPF, character.spentSorceryPoints ?? 0);
  const sorcerousRestoreAmount = Math.floor(sorcererLevel / 2);
  const canUseSorcerousRestoration =
    sorcererLevel >= 5 && !character.sorcerousRestorationUsed && spentPF > 0;
  const [useSorcerousRestoration, setUseSorcerousRestoration] = useState(
    canUseSorcerousRestoration
  );

  const wizEntry = entries.find((e) => e.classId === 'mago');
  const wizBudget = wizEntry ? Math.ceil(wizEntry.level / 2) : 0;
  const spentRecoverableSlots = Object.entries(character.usedSpellSlots ?? {}).some(
    ([c, cnt]) => Number(c) <= 5 && cnt > 0
  );
  const canUseArcaneRecovery =
    Boolean(wizEntry) && !character.arcaneRecoveryUsed && spentRecoverableSlots;
  const [useArcaneRecovery, setUseArcaneRecovery] = useState(false);

  const landDruidEntry = entries.find(
    (e) => e.classId === 'druida' && e.subclassId === 'circulo-da-terra' && e.level >= 6
  );
  const druidBudget = landDruidEntry ? Math.ceil(landDruidEntry.level / 2) : 0;
  const canUseNaturalRecovery =
    Boolean(landDruidEntry) && !character.naturalRecoveryUsed && spentRecoverableSlots;
  const [useNaturalRecovery, setUseNaturalRecovery] = useState(false);

  useEffect(() => {
    if (open) {
      setHitDiceToSpend(remainingHitDice > 0 && character.currentHp < computed.maxHp ? 1 : 0);
      setUseSorcerousRestoration(canUseSorcerousRestoration);
      setUseArcaneRecovery(false);
      setUseNaturalRecovery(false);
    }
  }, [open, remainingHitDice, character.currentHp, computed.maxHp, canUseSorcerousRestoration]);

  if (!open) return null;

  const resources = computeCharacterResources(character, computed);
  const shortRecoverItems = resources.filter(
    (r) => r.max > 0 && (r.recover === 'curto' || r.recover === 'curto_parcial')
  );
  const longRecoverItems = resources.filter(
    (r) => r.max > 0 && (character.resourceUses?.[r.id] ?? 0) > 0
  );
  const spentSlotsCount = Object.values(character.usedSpellSlots ?? {}).reduce((a, b) => a + b, 0);
  const spentPactCount = Object.values(character.usedPactSpellSlots ?? {}).reduce((a, b) => a + b, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rest-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#161A22] shadow-2xl overflow-hidden text-xs text-[#1C1917] dark:text-[#E2E8F0]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 py-3 border-b border-[#E5E2DA] dark:border-[#262D3B] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {mode === 'curto' ? (
              <Sun className="w-4 h-4 text-[#B45309] dark:text-[#FCD34D]" />
            ) : (
              <Moon className="w-4 h-4 text-[#7F1D1D] dark:text-[#FCA5A5]" />
            )}
            <h3
              id="rest-modal-title"
              className="font-serif text-lg font-bold text-[#1C1917] dark:text-[#F8FAFC]"
            >
              {mode === 'curto'
                ? 'Descanso Curto (1 hora)'
                : isElf
                  ? 'Transe / Descanso Longo (4 horas)'
                  : 'Descanso Longo (8 horas)'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar modal de descanso"
            className="p-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#CBD5E1] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 space-y-4">
          {mode === 'curto' ? (
            <>
              <div className="p-3 rounded-xl border border-[#E5E2DA] dark:border-[#262D3B] bg-white dark:bg-[#12161D] space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                      Gastar Dados de Vida (1d{computed.hitDie} {formatModifier(computed.abilityModifiers.con)})
                    </p>
                    <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                      PV atuais: {character.currentHp}/{computed.maxHp} · Disponíveis: {remainingHitDice}/{character.level}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={hitDiceToSpend <= 0}
                      onClick={() => setHitDiceToSpend((n) => Math.max(0, n - 1))}
                      className="w-7 h-7 rounded-md border border-[#DCD7CD] dark:border-[#2B3342] font-mono font-bold disabled:opacity-40 cursor-pointer"
                    >
                      −
                    </button>
                    <span className="font-mono text-sm font-bold w-6 text-center">
                      {hitDiceToSpend}
                    </span>
                    <button
                      type="button"
                      disabled={hitDiceToSpend >= remainingHitDice}
                      onClick={() => setHitDiceToSpend((n) => Math.min(remainingHitDice, n + 1))}
                      className="w-7 h-7 rounded-md border border-[#DCD7CD] dark:border-[#2B3342] font-mono font-bold disabled:opacity-40 cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {canUseSorcerousRestoration && (
                <label className="flex items-start gap-2.5 p-3 rounded-xl border border-[#7F1D1D]/35 dark:border-[#DC4C46]/35 bg-[#FAF5F5] dark:bg-[#2A191B] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={useSorcerousRestoration}
                    onChange={(e) => setUseSorcerousRestoration(e.target.checked)}
                    className="mt-0.5"
                  />
                  <div>
                    <p className="font-semibold text-[#7F1D1D] dark:text-[#FCA5A5]">
                      Restauração Feiticeira (1×/Descanso Longo)
                    </p>
                    <p className="text-[11px] text-[#57534E] dark:text-[#CBD5E1]">
                      Recupera até <strong>+{Math.min(spentPF, sorcerousRestoreAmount)} PF</strong> agora ({spentPF} gastos).
                    </p>
                  </div>
                </label>
              )}

              {canUseArcaneRecovery && (
                <label className="flex items-start gap-2.5 p-3 rounded-xl border border-[#1D4ED8]/35 bg-[#EFF6FF] dark:bg-[#172033] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={useArcaneRecovery}
                    onChange={(e) => setUseArcaneRecovery(e.target.checked)}
                    className="mt-0.5"
                  />
                  <div>
                    <p className="font-semibold text-[#1D4ED8] dark:text-[#93C5FD]">
                      Recuperação Arcana (Mago · 1×/Descanso Longo)
                    </p>
                    <p className="text-[11px] text-[#57534E] dark:text-[#CBD5E1]">
                      Recupera espaços gastos com soma de círculos até <strong>{wizBudget}</strong> (máx. 5º círculo).
                    </p>
                  </div>
                </label>
              )}

              {canUseNaturalRecovery && (
                <label className="flex items-start gap-2.5 p-3 rounded-xl border border-[#15803D]/35 bg-[#ECFDF5] dark:bg-[#0F2A1E] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={useNaturalRecovery}
                    onChange={(e) => setUseNaturalRecovery(e.target.checked)}
                    className="mt-0.5"
                  />
                  <div>
                    <p className="font-semibold text-[#15803D] dark:text-[#4ADE80]">
                      Recuperação Natural (Círculo da Terra · 1×/Descanso Longo)
                    </p>
                    <p className="text-[11px] text-[#57534E] dark:text-[#CBD5E1]">
                      Recupera espaços gastos com soma de círculos até <strong>{druidBudget}</strong> (máx. 5º círculo).
                    </p>
                  </div>
                </label>
              )}

              <div className="space-y-1.5">
                <p className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                  O que será restaurado automaticamente:
                </p>
                <ul className="space-y-1 text-[11px] text-[#57534E] dark:text-[#CBD5E1] list-disc pl-4">
                  <li>
                    {hitDiceToSpend > 0
                      ? `Rola ${hitDiceToSpend}d${computed.hitDie} ${formatModifier(computed.abilityModifiers.con)} para recuperar PV.`
                      : 'Nenhum Dado de Vida será gasto.'}
                  </li>
                  {hasWarlock && (
                    <li>Espaços de Magia de Pacto (Bruxo) restaurados ({spentPactCount} gastos).</li>
                  )}
                  {shortRecoverItems.length > 0 ? (
                    shortRecoverItems.map((r) => {
                      const spent = character.resourceUses?.[r.id] ?? 0;
                      return (
                        <li key={r.id}>
                          <strong>{r.label}</strong>
                          {r.recover === 'curto_parcial' ? ' (+1 uso)' : ' (total)'}
                          {spent > 0 ? ` — ${spent} gasto(s)` : ' — já cheio'}
                        </li>
                      );
                    })
                  ) : !hasWarlock ? (
                    <li>Nenhum recurso adicional de descanso curto gasto no momento.</li>
                  ) : null}
                  {computed.activeFeats.some((f) => f.id === 'musico') && (
                    <li>
                      Talento <strong>Músico</strong>: pode conceder Inspiração Heroica a até {computed.proficiencyBonus} aliados.
                    </li>
                  )}
                </ul>
              </div>
            </>
          ) : (
            <div className="space-y-2">
              <p className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                O que será restaurado automaticamente:
              </p>
              <ul className="space-y-1 text-[11px] text-[#57534E] dark:text-[#CBD5E1] list-disc pl-4">
                <li>
                  <strong>Pontos de Vida:</strong> {character.currentHp} → <strong>{computed.maxHp}</strong> (PV temp zerados).
                </li>
                <li>
                  <strong>Dados de Vida:</strong> recupera todos ({character.spentHitDice} gasto(s) → {character.level}/{character.level} disponíveis).
                </li>
                <li>
                  <strong>Espaços de Magia:</strong> todos restaurados ({spentSlotsCount + spentPactCount} gasto(s) + espaços extras zerados).
                </li>
                {maxPF > 0 && (
                  <li>
                    <strong>Pontos de Feitiçaria &amp; Feitiçaria Inata:</strong> {spentPF} gasto(s) → cheio ({maxPF}/{maxPF} PF) e Restauração Feiticeira disponível novamente.
                  </li>
                )}
                {longRecoverItems.map((r) => (
                  <li key={r.id}>
                    <strong>{r.label}:</strong> {character.resourceUses?.[r.id] ?? 0} gasto(s) → restaurado ({r.max}/{r.max}).
                  </li>
                ))}
                {character.exhaustionLevel > 0 && (
                  <li>
                    <strong>Exaustão:</strong> {character.exhaustionLevel} → {character.exhaustionLevel - 1}.
                  </li>
                )}
                {character.speciesId === 'humano' && (
                  <li>
                    <strong>Inspiração Heroica (Humano):</strong> restaurada.
                  </li>
                )}
                <li>
                  <strong>Testes contra a Morte:</strong> zerados.
                </li>
              </ul>
            </div>
          )}
        </div>

        <div className="px-4 py-3 border-t border-[#E5E2DA] dark:border-[#262D3B] flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium text-[#57534E] dark:text-[#CBD5E1] cursor-pointer"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={() => {
              if (mode === 'curto') {
                onConfirmShortRest({
                  hitDiceToSpend,
                  useSorcerousRestoration,
                  useArcaneRecovery,
                  useNaturalRecovery,
                });
              } else {
                onConfirmLongRest();
              }
              onClose();
            }}
            className="px-4 py-1.5 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-semibold cursor-pointer"
          >
            {mode === 'curto' ? 'Confirmar Descanso Curto' : 'Confirmar Descanso Longo'}
          </button>
        </div>
      </div>
    </div>
  );
}
