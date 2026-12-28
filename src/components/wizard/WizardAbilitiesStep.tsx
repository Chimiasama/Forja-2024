import { Dices } from 'lucide-react';
import {
  AbilityGenerationMethod,
  AbilityKey,
  Character,
  CharacterClass,
  ComputedCharacter,
} from '../../types/dnd2024';
import { COMPENDIUM } from '../../data';
import {
  ABILITY_LABELS,
  ABILITY_ORDER,
  POINT_BUY_BUDGET,
  POINT_BUY_COSTS,
  STANDARD_ARRAY,
  formatModifier,
} from '../../rules/calculator';

interface WizardAbilitiesStepProps {
  character: Character;
  computed: ComputedCharacter;
  cls?: CharacterClass;
  onMethodChange: (method: AbilityGenerationMethod) => void;
  onRoll4d6: () => void;
  onAssignStandard: (key: AbilityKey, value: number) => void;
  onAssignRolled: (key: AbilityKey, entryId: number) => void;
  onUpdateCharacter: (updater: (c: Character) => Character) => void;
}

export function WizardAbilitiesStep({
  character,
  computed,
  cls,
  onMethodChange,
  onRoll4d6,
  onAssignStandard,
  onAssignRolled,
  onUpdateCharacter,
}: WizardAbilitiesStepProps) {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-[#57534E] dark:text-[#CBD5E1]">
          Distribua os 6 atributos base do seu personagem.
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EFEDE7] dark:bg-[#11151C] rounded-lg">
            {(
              [
                ['standard_array', 'Matriz Padrão'],
                ['point_buy', 'Compra (27 pts)'],
                ['rolled', 'Rolagem 4d6↓'],
                ['manual', 'Livre'],
              ] as [AbilityGenerationMethod, string][]
            ).map(([m, label]) => (
              <button
                key={m}
                type="button"
                onClick={() => onMethodChange(m)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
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
            onClick={onRoll4d6}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632] cursor-pointer"
          >
            <Dices className="w-3.5 h-3.5" />
            Rolar 4d6↓
          </button>
          {cls && COMPENDIUM.standardArrayByClass[cls.id] && (
            <button
              type="button"
              title="Aplica a Matriz Padrão (15, 14, 13, 12, 10, 8) sugerida pelo livro para a classe selecionada."
              onClick={() =>
                onUpdateCharacter((prev) => ({
                  ...prev,
                  abilityMethod: 'standard_array',
                  baseAbilities: { ...COMPENDIUM.standardArrayByClass[cls.id] },
                  wizardAbilitiesConfirmed: true,
                }))
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#7F1D1D]/40 dark:border-[#DC4C46]/50 bg-[#FAF5F5] dark:bg-[#2A191B] text-xs font-semibold text-[#7F1D1D] dark:text-[#FCA5A5] hover:bg-[#F3E6E6] dark:hover:bg-[#3A2225] cursor-pointer"
            >
              Aplicar sugerido ({cls.name})
            </button>
          )}
        </div>
      </div>

      {cls && COMPENDIUM.standardArrayByClass[cls.id] && (
        <div className="text-xs px-4 py-2.5 rounded-lg bg-[#FAF5F5]/70 dark:bg-[#24181A] border border-[#E6CFCF] dark:border-[#4A2A2D] text-[#57534E] dark:text-[#CBD5E1] flex flex-wrap items-center justify-between gap-2">
          <span>
            <strong className="text-[#7F1D1D] dark:text-[#FCA5A5]">
              Sugestão do livro para {cls.name}:
            </strong>{' '}
            {ABILITY_ORDER.map((k) => `${ABILITY_LABELS[k].short} ${COMPENDIUM.standardArrayByClass[cls.id][k]}`).join(' · ')}
          </span>
          <span className="text-[11px] opacity-80">
            Primário: {cls.primaryAbilities.map((a) => ABILITY_LABELS[a].full).join(' / ')}
          </span>
        </div>
      )}

      {character.abilityMethod === 'standard_array' && (
        <p className="text-xs px-4 py-2.5 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] text-[#57534E] dark:text-[#CBD5E1]">
          Matriz Padrão oficial (D&amp;D 2024): atribua exatamente <strong className="font-mono text-[#1C1917] dark:text-white">15, 14, 13, 12, 10 e 8</strong> aos seis atributos. Escolher um valor já em uso faz a troca automaticamente.
        </p>
      )}

      {character.abilityMethod === 'rolled' && character.rolledAbilityPool && (
        <div className="p-3.5 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] space-y-2 text-xs">
          <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
            Conjunto rolado (4d6 descartando o menor) — escolha em qual atributo cada valor vai:
          </span>
          <div className="flex flex-wrap gap-2">
            {character.rolledAbilityPool.map((entry) => (
              <div
                key={entry.id}
                className="px-2.5 py-1 rounded border border-[#E5E2DA] dark:border-[#262D3B] bg-white dark:bg-[#1A1F29] font-mono text-[11px]"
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
        <div className="flex items-center justify-between px-4 py-3 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] text-xs tabular-nums">
          <span className="text-[#57534E] dark:text-[#94A3B8]">Pontos restantes para distribuir</span>
          <span
            className={`font-mono text-lg font-bold ${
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {ABILITY_ORDER.map((k) => {
          const bd = computed.abilityBreakdown[k];
          const suggested = cls ? COMPENDIUM.standardArrayByClass[cls.id]?.[k] : undefined;
          const isPrimary = cls ? cls.primaryAbilities.includes(k) : false;
          const nextCost =
            bd.base < 15
              ? (POINT_BUY_COSTS[bd.base + 1] ?? 99) - (POINT_BUY_COSTS[bd.base] ?? 0)
              : 99;
          const canInc = bd.base < 15 && computed.pointBuyRemaining >= nextCost;
          return (
            <div
              key={k}
              className={`p-4 rounded-xl border flex flex-col justify-between gap-3 tabular-nums ${
                isPrimary
                  ? 'border-[#7F1D1D]/50 dark:border-[#DC4C46]/60 bg-[#FAF5F5]/60 dark:bg-[#221719]'
                  : 'border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D]'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-sm font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                      {ABILITY_LABELS[k].full}
                    </span>
                    {isPrimary && (
                      <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#7F1D1D]/15 dark:bg-[#DC4C46]/25 text-[#7F1D1D] dark:text-[#FCA5A5]">
                        Primário
                      </span>
                    )}
                  </div>
                  {suggested !== undefined && (
                    <span className="block text-[10px] font-mono text-[#78716C] dark:text-[#94A3B8] mt-0.5">
                      Sugerido ({cls?.name}): <strong className="text-[#1C1917] dark:text-[#E2E8F0]">{suggested}</strong>
                    </span>
                  )}
                </div>
                <span className="font-mono text-lg font-bold text-[#7F1D1D] dark:text-[#F87171]">
                  {formatModifier(computed.abilityModifiers[k])}
                </span>
              </div>

              <div className="flex items-center justify-between gap-2">
                {character.abilityMethod === 'point_buy' ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={bd.base <= 8}
                      onClick={() =>
                        onUpdateCharacter((p) => ({
                          ...p,
                          wizardAbilitiesConfirmed: true,
                          baseAbilities: {
                            ...p.baseAbilities,
                            [k]: Math.max(8, p.baseAbilities[k] - 1),
                          },
                        }))
                      }
                      className="w-8 h-8 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] text-sm font-mono hover:border-[#9B2C2C] cursor-pointer disabled:opacity-40 disabled:bg-[#E5E2DA] dark:disabled:bg-[#11151C] disabled:text-[#78716C] dark:disabled:text-[#64748B] disabled:cursor-not-allowed"
                    >
                      −
                    </button>
                    <span className="font-mono text-lg font-bold w-8 text-center">
                      {bd.base}
                    </span>
                    <button
                      type="button"
                      disabled={!canInc}
                      onClick={() =>
                        onUpdateCharacter((p) => ({
                          ...p,
                          wizardAbilitiesConfirmed: true,
                          baseAbilities: {
                            ...p.baseAbilities,
                            [k]: Math.min(15, p.baseAbilities[k] + 1),
                          },
                        }))
                      }
                      className="w-8 h-8 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] text-sm font-mono hover:border-[#9B2C2C] cursor-pointer disabled:opacity-40 disabled:bg-[#E5E2DA] dark:disabled:bg-[#11151C] disabled:text-[#78716C] dark:disabled:text-[#64748B] disabled:cursor-not-allowed"
                    >
                      +
                    </button>
                  </div>
                ) : character.abilityMethod === 'standard_array' ? (
                  <select
                    value={bd.base}
                    aria-label={`Valor de ${ABILITY_LABELS[k].full}`}
                    onChange={(e) => onAssignStandard(k, Number(e.target.value))}
                    className="px-2.5 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] font-mono text-sm font-bold"
                  >
                    {STANDARD_ARRAY.map((val) => {
                      const owner = ABILITY_ORDER.find(
                        (ab) => ab !== k && character.baseAbilities[ab] === val
                      );
                      return (
                        <option key={val} value={val}>
                          {val}{owner ? ` (troca ${ABILITY_LABELS[owner].short})` : ''}
                        </option>
                      );
                    })}
                  </select>
                ) : character.abilityMethod === 'rolled' && character.rolledAbilityPool ? (
                  <select
                    value={character.rolledAbilityAssignments?.[k] ?? character.rolledAbilityPool[0].id}
                    aria-label={`Rolagem para ${ABILITY_LABELS[k].full}`}
                    onChange={(e) => onAssignRolled(k, Number(e.target.value))}
                    className="px-2.5 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] font-mono text-sm font-bold max-w-[170px]"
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
                        wizardAbilitiesConfirmed: true,
                        baseAbilities: {
                          ...p.baseAbilities,
                          [k]: Math.max(3, Math.min(20, Number(e.target.value) || 8)),
                        },
                      }))
                    }
                    className="w-20 px-2.5 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] font-mono text-base font-bold text-center"
                  />
                )}

                <div className="text-right text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                  {character.abilityMethod === 'point_buy' && (
                    <span className="block font-mono">
                      Custo: {POINT_BUY_COSTS[bd.base] ?? 0} pt
                    </span>
                  )}
                  <span className="block font-mono">
                    Final:{' '}
                    <strong className="text-[#1C1917] dark:text-white">
                      {computed.abilities[k]}
                    </strong>
                    {bd.background > 0 && (
                      <span className="ml-1 text-[#7F1D1D] dark:text-[#FCA5A5] font-semibold">
                        (+{bd.background} orig.)
                      </span>
                    )}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
