import {
  Background,
  Character,
  CharacterClass,
  ComputedCharacter,
  Species,
} from '../../types/dnd2024';
import { COMPENDIUM } from '../../data';
import {
  ABILITY_LABELS,
  ABILITY_ORDER,
  formatKg,
  formatModifier,
} from '../../rules/calculator';
import { NameGeneratorButton } from '../NameGeneratorButton';
import {
  formatMagicItemsSummary,
  getStartingTierGuidance,
  rollStartingTierGold,
} from '../../rules/higherLevelStart';

interface WizardSummaryStepProps {
  character: Character;
  computed: ComputedCharacter;
  species?: Species;
  cls?: CharacterClass;
  background?: Background;
  onUpdateCharacter: (updater: (c: Character) => Character) => void;
  onJumpToSkills: () => void;
  showTargetLevel?: boolean;
}

export function WizardSummaryStep({
  character,
  computed,
  species,
  cls,
  background,
  onUpdateCharacter,
  onJumpToSkills,
  showTargetLevel = false,
}: WizardSummaryStepProps) {
  const hasPendingSkills = computed.issues.some(
    (i) =>
      i.severity === 'pendente' &&
      (i.id === 'class-skills' ||
        i.id === 'species-skills' ||
        i.id === 'languages' ||
        i.id === 'expertise' ||
        i.id.startsWith('feat-grant-'))
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="space-y-1 sm:col-span-1">
          <label
            htmlFor="wizard-char-name"
            className="block text-xs font-semibold text-[#1C1917] dark:text-[#F1F5F9]"
          >
            Nome do personagem
          </label>
          <div className="flex items-center gap-1.5">
            <input
              id="wizard-char-name"
              type="text"
              value={character.name}
              onChange={(e) => onUpdateCharacter((p) => ({ ...p, name: e.target.value }))}
              placeholder="Ex.: Kaelen Pedralta"
              className="min-w-0 flex-1 px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-sm"
            />
            <NameGeneratorButton
              defaultSpeciesId={character.speciesId}
              onSelectName={(name) => onUpdateCharacter((p) => ({ ...p, name }))}
            />
          </div>
        </div>

        <label className="block space-y-1">
          <span className="text-xs font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
            Jogador
          </span>
          <input
            type="text"
            value={character.playerName}
            onChange={(e) => onUpdateCharacter((p) => ({ ...p, playerName: e.target.value }))}
            placeholder="Seu nome"
            className="w-full px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-sm"
          />
        </label>

        <label className="block space-y-1">
          <span className="text-xs font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
            Tendência
          </span>
          <select
            value={character.alignment}
            onChange={(e) => onUpdateCharacter((p) => ({ ...p, alignment: e.target.value }))}
            className="w-full px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-sm"
          >
            <option value="">— Escolha uma tendência —</option>
            {COMPENDIUM.alignments.map((al) => (
              <option key={al} value={al}>
                {al}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="p-5 rounded-xl bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E5E2DA] dark:border-[#262D3B] pb-3">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#1C1917] dark:text-[#F8FAFC]">
              {character.name.trim() || 'Novo Herói'}
            </h2>
            <p className="text-xs text-[#57534E] dark:text-[#94A3B8]">
              {species?.name ?? '—'} · {cls?.name ?? '—'} · {background?.name ?? '—'} ·{' '}
              {showTargetLevel && (character.targetLevel ?? 1) > 1
                ? `Nível 1 → Meta: Nível ${character.targetLevel}`
                : `Nível ${character.level}`}
            </p>
          </div>
          <span className="font-mono text-xs text-[#7F1D1D] dark:text-[#F87171]">
            {showTargetLevel && (character.targetLevel ?? 1) > 1
              ? `Subida guiada até Nv. ${character.targetLevel}`
              : 'Pronto para começar no Nível 1'}
          </span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 text-center tabular-nums">
          {ABILITY_ORDER.map((k) => (
            <div
              key={k}
              className="p-2.5 rounded-lg bg-white dark:bg-[#161A22] border border-[#E5E2DA] dark:border-[#262D3B]"
            >
              <span className="block text-[10px] font-semibold text-[#57534E] dark:text-[#94A3B8]">
                {ABILITY_LABELS[k].short}
              </span>
              <span className="block font-mono text-lg font-bold text-[#7F1D1D] dark:text-[#F87171]">
                {formatModifier(computed.abilityModifiers[k])}
              </span>
              <span className="block font-mono text-xs">{computed.abilities[k]}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2 border-t border-[#E5E2DA] dark:border-[#262D3B] tabular-nums text-xs">
          <div>
            <span className="block text-[10px] text-[#57534E] dark:text-[#94A3B8]">PV Máx.</span>
            <span className="font-mono text-base font-bold">{computed.maxHp}</span>
          </div>
          <div>
            <span className="block text-[10px] text-[#57534E] dark:text-[#94A3B8]">CA</span>
            <span className="font-mono text-base font-bold">{computed.armorClass}</span>
          </div>
          <div>
            <span className="block text-[10px] text-[#57534E] dark:text-[#94A3B8]">Iniciativa</span>
            <span className="font-mono text-base font-bold">{formatModifier(computed.initiative)}</span>
          </div>
          <div>
            <span className="block text-[10px] text-[#57534E] dark:text-[#94A3B8]">Desloc.</span>
            <span className="font-mono text-base font-bold">
              {Math.round(computed.effectiveSpeedFeet * 0.3 * 10) / 10} m
            </span>
          </div>
          <div>
            <span className="block text-[10px] text-[#57534E] dark:text-[#94A3B8]">Carga</span>
            <span className="font-mono text-base font-bold">
              {formatKg(computed.encumbrance.totalCarriedKg)}
            </span>
          </div>
        </div>

        <div className="pt-2 border-t border-[#E5E2DA] dark:border-[#262D3B] text-xs text-[#57534E] dark:text-[#CBD5E1]">
          <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">Idiomas:</span>{' '}
          {character.languages.length > 0 ? character.languages.join(', ') : 'Nenhum definido'}
        </div>

        {hasPendingSkills && (
          <div className="pt-3 border-t border-[#E5E2DA] dark:border-[#262D3B] flex flex-wrap items-center justify-between gap-2 text-xs text-[#92400E] dark:text-[#FCD34D]">
            <span>Existem perícias, idiomas ou ferramentas pendentes para completar.</span>
            <button
              type="button"
              onClick={onJumpToSkills}
              className="font-semibold underline cursor-pointer"
            >
              Completar agora
            </button>
          </div>
        )}
      </div>

      {showTargetLevel && (() => {
        const target = Math.max(1, Math.min(20, character.targetLevel ?? 1));
        const guidance = getStartingTierGuidance(target);
        const canApplyGold = guidance.averageExtraGold > 0 && !character.startingTierGoldApplied;
        return (
          <div className="p-4 rounded-xl bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] space-y-2.5 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="block font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                  Meta de nível inicial (opcional)
                </span>
                <span className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                  Você conclui o Nível 1 agora e segue nível a nível até o alvo — podendo pausar em qualquer nível e retomar depois.
                </span>
              </div>
              <select
                aria-label="Ajustar meta de nível inicial"
                value={target}
                onChange={(e) => {
                  const next = Math.max(1, Math.min(20, Number(e.target.value) || 1));
                  onUpdateCharacter((p) => ({
                    ...p,
                    targetLevel: next > 1 ? next : undefined,
                    playLevel: next > 1 ? p.playLevel : undefined,
                  }));
                }}
                className="px-3 py-1.5 rounded-md border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] font-mono text-xs font-bold text-[#7F1D1D] dark:text-[#FCA5A5]"
              >
                {Array.from({ length: 20 }, (_, i) => i + 1).map((lvl) => (
                  <option key={lvl} value={lvl}>
                    Nível {lvl}
                  </option>
                ))}
              </select>
            </div>
            {target > 1 && (
              <label className="pt-2 border-t border-[#E5E2DA] dark:border-[#262D3B] flex items-start gap-2 cursor-pointer text-[11px] text-[#1C1917] dark:text-[#E2E8F0]">
                <input
                  type="checkbox"
                  checked={character.playLevel === 1}
                  onChange={(e) =>
                    onUpdateCharacter((p) => ({
                      ...p,
                      playLevel: e.target.checked ? 1 : undefined,
                    }))
                  }
                  className="mt-0.5 w-4 h-4 accent-[#7F1D1D] shrink-0"
                />
                <span>
                  <strong>Deixar planejado, mas começar jogando no Nível 1</strong> — a ficha exibirá apenas o Nível 1 enquanto suas escolhas até o Nível {target} ficam salvas.
                </span>
              </label>
            )}
            {target > 1 && (
              <div className="pt-2 border-t border-[#E5E2DA] dark:border-[#262D3B] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#57534E] dark:text-[#CBD5E1]">
                <div className="space-y-0.5">
                  <p>
                    <strong className="text-[#1C1917] dark:text-[#F1F5F9]">
                      Riqueza sugerida ({guidance.source} · {guidance.levelRangeLabel}):
                    </strong>{' '}
                    {guidance.goldFormulaLabel}
                  </p>
                  <p>
                    <strong className="text-[#1C1917] dark:text-[#F1F5F9]">
                      Itens mágicos sugeridos:
                    </strong>{' '}
                    {formatMagicItemsSummary(guidance.magicItems)} (adicione livremente em Equipamento se o Mestre permitir).
                  </p>
                </div>
                {guidance.averageExtraGold > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                    {character.startingTierGoldApplied ? (
                      <span className="font-mono text-[10px] font-semibold text-[#15803D] dark:text-[#4ADE80]">
                        Ouro do patamar já aplicado
                      </span>
                    ) : (
                      <>
                        <button
                          type="button"
                          disabled={!canApplyGold}
                          onClick={() =>
                            onUpdateCharacter((p) => ({
                              ...p,
                              coins: {
                                ...p.coins,
                                gp: p.coins.gp + guidance.averageExtraGold,
                              },
                              startingTierGoldApplied: true,
                            }))
                          }
                          className="px-2.5 py-1 rounded border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] text-[11px] font-semibold hover:border-[#7F1D1D] cursor-pointer"
                        >
                          +{guidance.averageExtraGold.toLocaleString('pt-BR')} PO (média)
                        </button>
                        <button
                          type="button"
                          disabled={!canApplyGold}
                          onClick={() => {
                            const { totalGp } = rollStartingTierGold(target);
                            onUpdateCharacter((p) => ({
                              ...p,
                              coins: {
                                ...p.coins,
                                gp: p.coins.gp + totalGp,
                              },
                              startingTierGoldApplied: true,
                            }));
                          }}
                          className="px-2.5 py-1 rounded bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-[11px] font-semibold hover:bg-[#651717] cursor-pointer"
                        >
                          Rolar 1d10 PO
                        </button>
                      </>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })()}
    </div>
  );
}
