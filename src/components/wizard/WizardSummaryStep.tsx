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

interface WizardSummaryStepProps {
  character: Character;
  computed: ComputedCharacter;
  species?: Species;
  cls?: CharacterClass;
  background?: Background;
  onUpdateCharacter: (updater: (c: Character) => Character) => void;
  onJumpToSkills: () => void;
}

export function WizardSummaryStep({
  character,
  computed,
  species,
  cls,
  background,
  onUpdateCharacter,
  onJumpToSkills,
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
              {species?.name ?? '—'} · {cls?.name ?? '—'} · {background?.name ?? '—'} · Nível 1
            </p>
          </div>
          <span className="font-mono text-xs text-[#7F1D1D] dark:text-[#F87171]">
            Pronto para começar no Nível 1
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
    </div>
  );
}
