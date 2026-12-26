import { AbilityKey, Background, Character } from '../../types/dnd2024';
import { COMPENDIUM } from '../../data';
import { ABILITY_LABELS, ABILITY_ORDER } from '../../rules/calculator';
import { getFeatGrantSpec } from '../../rules/proficiencies';

interface WizardBackgroundStepProps {
  character: Character;
  background?: Background;
  onSelectBackground: (backgroundId: string) => void;
  onUpdateCharacter: (updater: (c: Character) => Character) => void;
}

export function WizardBackgroundStep({
  character,
  background,
  onSelectBackground,
  onUpdateCharacter,
}: WizardBackgroundStepProps) {
  return (
    <div className="space-y-6">
      <p className="text-sm text-[#57534E] dark:text-[#CBD5E1]">
        Na edição 2024, sua profissão/biografia se chama <strong className="text-[#1C1917] dark:text-white">Antecedente</strong>. Ele define seu bônus de atributos (+2/+1 ou +1/+1/+1), um Talento de Origem, duas perícias e ouro inicial.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {COMPENDIUM.backgrounds.map((bg) => {
          const selected = bg.id === character.backgroundId;
          const originFeat = COMPENDIUM.feats.find((f) => f.id === bg.originFeatId);
          return (
            <button
              key={bg.id}
              type="button"
              onClick={() => onSelectBackground(bg.id)}
              className={`p-4 rounded-xl border text-left transition-colors cursor-pointer space-y-2 ${
                selected
                  ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#F9F0F0] dark:bg-[#2A191B]'
                  : 'border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] hover:border-[#B9B2A4] dark:hover:border-[#3B4559]'
              }`}
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-display text-2xl font-bold text-[#1C1917] dark:text-[#F8FAFC]">
                  {bg.name}
                </span>
                <span className="text-[11px] font-medium text-[#7F1D1D] dark:text-[#F87171]">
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
            </button>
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

          {character.backgroundAbilities.mode === '2-1' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">+2 em</span>
                <select
                  value={character.backgroundAbilities.plusTwo ?? background.allowedAbilities[0]}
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
                  value={character.backgroundAbilities.plusOne ?? background.allowedAbilities[1]}
                  onChange={(e) =>
                    onUpdateCharacter((p) => ({
                      ...p,
                      backgroundAbilities: {
                        mode: '2-1',
                        plusTwo: p.backgroundAbilities.plusTwo,
                        plusOne: e.target.value as AbilityKey,
                      },
                    }))
                  }
                  className="w-full px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] text-xs"
                >
                  {background.allowedAbilities
                    .filter((ab) => ab !== character.backgroundAbilities.plusTwo)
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
          )}
          {(() => {
            const bgFeat = COMPENDIUM.feats.find((f) => f.id === background.originFeatId);
            const grantSpec = getFeatGrantSpec(bgFeat?.id);
            if (!bgFeat || !grantSpec?.mode) return null;
            return (
              <div className="pt-2 border-t border-[#E5E2DA] dark:border-[#262D3B] text-[11px] text-[#7F1D1D] dark:text-[#FCA5A5]">
                O talento de origem <strong>{bgFeat.name}</strong> concede escolhas extras ({grantSpec.label}) — configure no passo <strong>5. Perícias e Ferramentas</strong>.
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
}
