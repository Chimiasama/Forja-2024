import { useState } from 'react';
import { Check, X } from 'lucide-react';
import {
  AbilityKey,
  CharacterFeatSelection,
  ComputedCharacter,
  Feat,
  SkillKey,
} from '../types/dnd2024';
import { COMPENDIUM } from '../data';
import { ABILITY_LABELS } from '../rules/calculator';
import {
  ALL_TOOLS,
  ARTISAN_TOOLS,
  MUSICAL_INSTRUMENTS,
  getFeatGrantProgress,
  getFeatGrantSpec,
} from '../rules/proficiencies';

interface FeatGrantPickerProps {
  feat: Feat;
  selection: CharacterFeatSelection;
  computed: ComputedCharacter;
  onChange: (
    patch: Partial<
      Pick<
        CharacterFeatSelection,
        'chosenSkills' | 'chosenTools' | 'chosenExpertiseSkills' | 'chosenAbility'
      >
    >
  ) => void;
  showAbilityChoice?: boolean;
}

export function FeatGrantPicker({
  feat,
  selection,
  computed,
  onChange,
  showAbilityChoice = false,
}: FeatGrantPickerProps) {
  const spec = getFeatGrantSpec(feat.id);
  const progress = getFeatGrantProgress(feat, selection);
  const [subTab, setSubTab] = useState<'skills' | 'tools'>('skills');

  const chosenSkills = selection.chosenSkills ?? [];
  const chosenTools = selection.chosenTools ?? [];
  const chosenExp = selection.chosenExpertiseSkills ?? [];

  const isSkillFromOtherSource = (sk: SkillKey): boolean => {
    const sources = computed.skillSources[sk] ?? [];
    if (sources.length === 0) return false;
    // Se esta perícia veio só deste talento, permite desmarcar normalmente
    const ownTag = `Talento (${feat.name})`;
    const otherSources = sources.filter((s) => s !== ownTag);
    if (otherSources.length > 0) return true;
    // Se há dois talentos iguais (ex.: dois Habilidoso), verifica se outro slot também escolheu
    return false;
  };

  const isToolFromOtherSource = (toolName: string): boolean => {
    const entry = computed.toolProficiencies.find((t) => t.name === toolName);
    if (!entry) return false;
    const ownTag = `Talento (${feat.name})`;
    return entry.sources.some((s) => s !== ownTag);
  };

  const toggleSkillOrToolSkill = (sk: SkillKey) => {
    if (chosenSkills.includes(sk)) {
      onChange({ chosenSkills: chosenSkills.filter((x) => x !== sk) });
      return;
    }
    const max = spec?.count ?? 3;
    if (chosenSkills.length + chosenTools.length >= max) return;
    onChange({ chosenSkills: [...chosenSkills, sk] });
  };

  const toggleSkillOrToolTool = (toolName: string) => {
    if (chosenTools.includes(toolName)) {
      onChange({ chosenTools: chosenTools.filter((x) => x !== toolName) });
      return;
    }
    const max = spec?.count ?? 3;
    if (chosenSkills.length + chosenTools.length >= max) return;
    onChange({ chosenTools: [...chosenTools, toolName] });
  };

  const toggleToolOnly = (toolName: string, max: number) => {
    if (chosenTools.includes(toolName)) {
      onChange({ chosenTools: chosenTools.filter((x) => x !== toolName) });
      return;
    }
    if (chosenTools.length >= max) return;
    onChange({ chosenTools: [...chosenTools, toolName] });
  };

  const toggleSkillOnly = (sk: SkillKey, max: number) => {
    if (chosenSkills.includes(sk)) {
      const nextSkills = chosenSkills.filter((x) => x !== sk);
      // Se a Especialização deste mesmo talento dependia desta perícia e não há outra fonte, limpa junto
      const nextExp = chosenExp.filter((e) => e !== sk || isSkillFromOtherSource(sk));
      onChange({ chosenSkills: nextSkills, chosenExpertiseSkills: nextExp });
      return;
    }
    if (max === 1) {
      const oldSk = chosenSkills[0];
      const nextExp =
        oldSk && oldSk !== sk
          ? chosenExp.filter((e) => e !== oldSk || isSkillFromOtherSource(oldSk))
          : chosenExp;
      onChange({ chosenSkills: [sk], chosenExpertiseSkills: nextExp });
      return;
    }
    if (chosenSkills.length >= max) return;
    onChange({ chosenSkills: [...chosenSkills, sk] });
  };

  const toggleExpertise = (sk: SkillKey, max: number) => {
    if (chosenExp.includes(sk)) {
      onChange({ chosenExpertiseSkills: chosenExp.filter((x) => x !== sk) });
      return;
    }
    if (max === 1) {
      onChange({ chosenExpertiseSkills: [sk] });
      return;
    }
    if (chosenExp.length >= max) return;
    onChange({ chosenExpertiseSkills: [...chosenExp, sk] });
  };

  const availableExpertiseSkills = COMPENDIUM.skills.filter(
    (d) =>
      spec?.grantsAllSkills ||
      computed.skillProficiencies.has(d.key) ||
      chosenSkills.includes(d.key)
  );

  return (
    <div className="space-y-3">
      {/* Cabeçalho resumo */}
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
            {feat.name}{' '}
            <span className="font-normal text-[#57534E] dark:text-[#94A3B8]">
              — {selection.sourceLabel}
            </span>
          </p>
          {spec?.label && (
            <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">{spec.label}</p>
          )}
        </div>
        {progress && (
          <span
            className={`font-mono text-xs font-semibold tabular-nums ${
              progress.complete
                ? 'text-[#166534] dark:text-[#4ADE80]'
                : 'text-[#B45309] dark:text-[#FCD34D]'
            }`}
          >
            {progress.done} / {progress.total}
          </span>
        )}
      </div>

      {/* Escolha de atributo do talento (ex.: Resiliente ou +1 em Geral) com referência ao vivo */}
      {showAbilityChoice && feat.abilityBonusOptions && feat.abilityBonusOptions.length > 0 && (
        <div className="space-y-2">
          <label className="block space-y-1">
            <span className="text-[11px] font-semibold text-[#57534E] dark:text-[#94A3B8]">
              Atributo aumentado (+{feat.abilityBonusAmount ?? 1}
              {feat.id === 'resiliente' ? ' e proficiência na salvaguarda' : ''})
            </span>
            <select
              value={selection.chosenAbility ?? feat.abilityBonusOptions[0]}
              onChange={(e) => onChange({ chosenAbility: e.target.value as AbilityKey })}
              className="w-full sm:w-72 px-3 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] text-xs"
            >
              {feat.abilityBonusOptions.map((ab) => {
                const amt = feat.abilityBonusAmount ?? 1;
                const current = computed.abilities[ab];
                const isSelected = (selection.chosenAbility ?? feat.abilityBonusOptions![0]) === ab;
                const baseBeforeThis = isSelected ? Math.max(1, current - amt) : current;
                const nextVal = Math.min(20, baseBeforeThis + amt);
                const nextMod = Math.floor((nextVal - 10) / 2);
                return (
                  <option key={ab} value={ab}>
                    {ABILITY_LABELS[ab].full} ({baseBeforeThis} → {nextVal},{' '}
                    {nextMod >= 0 ? `+${nextMod}` : nextMod})
                  </option>
                );
              })}
            </select>
          </label>
          <div className="flex flex-wrap gap-1.5">
            {feat.abilityBonusOptions.map((ab) => {
              const amt = feat.abilityBonusAmount ?? 1;
              const current = computed.abilities[ab];
              const isSelected = (selection.chosenAbility ?? feat.abilityBonusOptions![0]) === ab;
              const mod = Math.floor((current - 10) / 2);
              return (
                <button
                  key={ab}
                  type="button"
                  onClick={() => onChange({ chosenAbility: ab })}
                  className={`px-2 py-1 rounded-md border font-mono text-[10px] tabular-nums cursor-pointer transition-colors ${
                    isSelected
                      ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#FAF5F5] dark:bg-[#2A191B] text-[#7F1D1D] dark:text-[#FCA5A5] font-bold'
                      : 'border-[#E5E2DA] dark:border-[#262D3B] bg-white dark:bg-[#161A22] text-[#57534E] dark:text-[#94A3B8] hover:border-[#C9C3B6]'
                  }`}
                >
                  {ABILITY_LABELS[ab].short} {current} ({mod >= 0 ? `+${mod}` : mod})
                  {isSelected ? ` · +${amt}` : ''}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Resumo rápido de escolhas ativas com botão remover (X) */}
      {(chosenSkills.length > 0 || chosenTools.length > 0 || chosenExp.length > 0) && (
        <div className="flex flex-wrap gap-1.5">
          {chosenSkills.map((sk) => {
            const label = COMPENDIUM.skills.find((d) => d.key === sk)?.label ?? sk;
            const upgraded =
              spec?.mode === 'skill_or_upgrade_expertise' && isSkillFromOtherSource(sk);
            return (
              <button
                key={`sk-${sk}`}
                type="button"
                onClick={() =>
                  spec?.mode === 'skill_or_tool'
                    ? toggleSkillOrToolSkill(sk)
                    : toggleSkillOnly(sk, spec?.skillCount ?? spec?.count ?? 1)
                }
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#F9F0F0] dark:bg-[#2A191B] border border-[#7F1D1D]/40 dark:border-[#DC4C46]/50 text-[11px] font-medium text-[#7F1D1D] dark:text-[#FCA5A5] cursor-pointer"
                title="Clique para remover"
              >
                {label}
                {upgraded ? ' (Especialização)' : ''}
                <X className="w-3 h-3" />
              </button>
            );
          })}
          {chosenTools.map((t) => (
            <button
              key={`tl-${t}`}
              type="button"
              onClick={() =>
                spec?.mode === 'skill_or_tool'
                  ? toggleSkillOrToolTool(t)
                  : toggleToolOnly(t, spec?.count ?? 3)
              }
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#F0F4F8] dark:bg-[#1B2432] border border-[#64748B]/40 text-[11px] font-medium text-[#334155] dark:text-[#CBD5E1] cursor-pointer"
              title="Clique para remover"
            >
              {t}
              <X className="w-3 h-3" />
            </button>
          ))}
          {chosenExp.map((sk) => {
            const label = COMPENDIUM.skills.find((d) => d.key === sk)?.label ?? sk;
            return (
              <button
                key={`ex-${sk}`}
                type="button"
                onClick={() => toggleExpertise(sk, spec?.expertiseCount ?? 1)}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#FEF3C7] dark:bg-[#2E2514] border border-[#B45309]/40 text-[11px] font-medium text-[#92400E] dark:text-[#FCD34D] cursor-pointer"
                title="Clique para remover Especialização"
              >
                ◆ {label}
                <X className="w-3 h-3" />
              </button>
            );
          })}
        </div>
      )}

      {/* MODO 1: Habilidoso (qualquer combinação de 3 perícias ou ferramentas) */}
      {spec?.mode === 'skill_or_tool' && (
        <div className="space-y-2.5">
          <div className="inline-flex rounded-md p-0.5 bg-[#E5E2DA] dark:bg-[#1D2330] text-[11px]">
            <button
              type="button"
              onClick={() => setSubTab('skills')}
              className={`px-3 py-1 rounded cursor-pointer ${
                subTab === 'skills'
                  ? 'bg-white dark:bg-[#2B3342] text-[#1C1917] dark:text-white font-semibold'
                  : 'text-[#57534E] dark:text-[#94A3B8]'
              }`}
            >
              Perícias ({chosenSkills.length})
            </button>
            <button
              type="button"
              onClick={() => setSubTab('tools')}
              className={`px-3 py-1 rounded cursor-pointer ${
                subTab === 'tools'
                  ? 'bg-white dark:bg-[#2B3342] text-[#1C1917] dark:text-white font-semibold'
                  : 'text-[#57534E] dark:text-[#94A3B8]'
              }`}
            >
              Ferramentas &amp; Instrumentos ({chosenTools.length})
            </button>
          </div>

          {subTab === 'skills' ? (
            <div className="flex flex-wrap gap-1.5">
              {COMPENDIUM.skills.map((def) => {
                const checked = chosenSkills.includes(def.key);
                const alreadyOwned = !checked && isSkillFromOtherSource(def.key);
                const full = !checked && chosenSkills.length + chosenTools.length >= (spec.count ?? 3);
                return (
                  <button
                    key={def.key}
                    type="button"
                    disabled={alreadyOwned || full}
                    onClick={() => toggleSkillOrToolSkill(def.key)}
                    title={alreadyOwned ? 'Você já possui proficiência por outra fonte' : undefined}
                    className={`px-2.5 py-1 rounded-md border text-[11px] font-medium transition-colors cursor-pointer disabled:cursor-not-allowed ${
                      checked
                        ? 'bg-[#7F1D1D] dark:bg-[#B8322E] border-[#7F1D1D] dark:border-[#B8322E] text-white'
                        : alreadyOwned
                          ? 'border-[#E5E2DA] dark:border-[#232A37] text-[#A8A29E] dark:text-[#475569] line-through'
                          : full
                            ? 'border-[#E5E2DA] dark:border-[#232A37] text-[#A8A29E] dark:text-[#475569]'
                            : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632]'
                    }`}
                  >
                    {checked && <Check className="w-3 h-3 inline mr-1" />}
                    {def.label}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="space-y-2 max-h-52 overflow-y-auto slim-scroll pr-1">
              {(['Ferramenta de Artesão', 'Instrumento Musical', 'Outra Ferramenta'] as const).map(
                (cat) => (
                  <div key={cat} className="space-y-1">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#78716C] dark:text-[#64748B]">
                      {cat}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {ALL_TOOLS.filter((t) => t.category === cat).map((t) => {
                        const checked = chosenTools.includes(t.name);
                        const alreadyOwned = !checked && isToolFromOtherSource(t.name);
                        const full =
                          !checked && chosenSkills.length + chosenTools.length >= (spec.count ?? 3);
                        return (
                          <button
                            key={t.name}
                            type="button"
                            disabled={alreadyOwned || full}
                            onClick={() => toggleSkillOrToolTool(t.name)}
                            className={`px-2 py-1 rounded border text-[11px] transition-colors cursor-pointer disabled:cursor-not-allowed ${
                              checked
                                ? 'bg-[#7F1D1D] dark:bg-[#B8322E] border-[#7F1D1D] dark:border-[#B8322E] text-white'
                                : alreadyOwned
                                  ? 'border-[#E5E2DA] dark:border-[#232A37] text-[#A8A29E] dark:text-[#475569] line-through'
                                  : full
                                    ? 'border-[#E5E2DA] dark:border-[#232A37] text-[#A8A29E] dark:text-[#475569]'
                                    : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632]'
                            }`}
                          >
                            {t.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )
              )}
            </div>
          )}
        </div>
      )}

      {/* MODO 2: Artifista (3 Ferramentas de Artesão) */}
      {spec?.mode === 'artisan_tool' && (
        <div className="flex flex-wrap gap-1.5">
          {ARTISAN_TOOLS.map((t) => {
            const checked = chosenTools.includes(t.name);
            const alreadyOwned = !checked && isToolFromOtherSource(t.name);
            const full = !checked && chosenTools.length >= (spec.count ?? 3);
            return (
              <button
                key={t.name}
                type="button"
                disabled={alreadyOwned || full}
                onClick={() => toggleToolOnly(t.name, spec.count ?? 3)}
                className={`px-2.5 py-1 rounded-md border text-[11px] font-medium cursor-pointer disabled:cursor-not-allowed ${
                  checked
                    ? 'bg-[#7F1D1D] dark:bg-[#B8322E] border-[#7F1D1D] dark:border-[#B8322E] text-white'
                    : alreadyOwned
                      ? 'border-[#E5E2DA] dark:border-[#232A37] text-[#A8A29E] dark:text-[#475569] line-through'
                      : full
                        ? 'border-[#E5E2DA] dark:border-[#232A37] text-[#A8A29E] dark:text-[#475569]'
                        : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#1C1917] dark:text-[#E2E8F0]'
                }`}
              >
                {t.name}
              </button>
            );
          })}
        </div>
      )}

      {/* MODO 3: Músico (3 Instrumentos Musicais) */}
      {spec?.mode === 'instrument' && (
        <div className="flex flex-wrap gap-1.5">
          {MUSICAL_INSTRUMENTS.map((t) => {
            const checked = chosenTools.includes(t.name);
            const alreadyOwned = !checked && isToolFromOtherSource(t.name);
            const full = !checked && chosenTools.length >= (spec.count ?? 3);
            return (
              <button
                key={t.name}
                type="button"
                disabled={alreadyOwned || full}
                onClick={() => toggleToolOnly(t.name, spec.count ?? 3)}
                className={`px-2.5 py-1 rounded-md border text-[11px] font-medium cursor-pointer disabled:cursor-not-allowed ${
                  checked
                    ? 'bg-[#7F1D1D] dark:bg-[#B8322E] border-[#7F1D1D] dark:border-[#B8322E] text-white'
                    : alreadyOwned
                      ? 'border-[#E5E2DA] dark:border-[#232A37] text-[#A8A29E] dark:text-[#475569] line-through'
                      : full
                        ? 'border-[#E5E2DA] dark:border-[#232A37] text-[#A8A29E] dark:text-[#475569]'
                        : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#1C1917] dark:text-[#E2E8F0]'
                }`}
              >
                {t.name}
              </button>
            );
          })}
        </div>
      )}

      {/* MODO 4: Especialista em Perícia (1 perícia + 1 Especialização) */}
      {spec?.mode === 'skill_and_expertise' && (
        <div className="space-y-3">
          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
              1. Nova proficiência em perícia ({chosenSkills.length}/{spec.skillCount ?? 1})
            </p>
            <div className="flex flex-wrap gap-1.5">
              {COMPENDIUM.skills.map((def) => {
                const checked = chosenSkills.includes(def.key);
                const alreadyOwned = !checked && isSkillFromOtherSource(def.key);
                return (
                  <button
                    key={def.key}
                    type="button"
                    disabled={alreadyOwned}
                    onClick={() => toggleSkillOnly(def.key, spec.skillCount ?? 1)}
                    className={`px-2.5 py-1 rounded-md border text-[11px] font-medium cursor-pointer disabled:cursor-not-allowed ${
                      checked
                        ? 'bg-[#7F1D1D] dark:bg-[#B8322E] border-[#7F1D1D] dark:border-[#B8322E] text-white'
                        : alreadyOwned
                          ? 'border-[#E5E2DA] dark:border-[#232A37] text-[#A8A29E] dark:text-[#475569] line-through'
                          : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#1C1917] dark:text-[#E2E8F0]'
                    }`}
                  >
                    {def.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5 pt-2 border-t border-[#E5E2DA] dark:border-[#262D3B]">
            <p className="text-[11px] font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
              2. Especialização em perícia proficiente ({chosenExp.length}/{spec.expertiseCount ?? 1})
            </p>
            <div className="flex flex-wrap gap-1.5">
              {availableExpertiseSkills.map((def) => {
                const checked = chosenExp.includes(def.key);
                return (
                  <button
                    key={def.key}
                    type="button"
                    onClick={() => toggleExpertise(def.key, spec.expertiseCount ?? 1)}
                    className={`px-2.5 py-1 rounded-md border text-[11px] font-medium cursor-pointer ${
                      checked
                        ? 'bg-[#B45309] dark:bg-[#D97706] border-[#B45309] dark:border-[#D97706] text-white'
                        : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#1C1917] dark:text-[#E2E8F0]'
                    }`}
                  >
                    ◆ {def.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* MODO 5: Analítico / Mente Aguçada (proficiência, ou sobe para Especialização se já proficiente) */}
      {spec?.mode === 'skill_or_upgrade_expertise' && (
        <div className="flex flex-wrap gap-1.5">
          {(spec.allowedSkills ?? []).map((sk) => {
            const def = COMPENDIUM.skills.find((d) => d.key === sk)!;
            const checked = chosenSkills.includes(sk);
            const alreadyProficient = isSkillFromOtherSource(sk);
            return (
              <button
                key={sk}
                type="button"
                onClick={() => toggleSkillOnly(sk, spec.count ?? 1)}
                className={`px-3 py-1.5 rounded-md border text-[11px] font-medium cursor-pointer ${
                  checked
                    ? 'bg-[#7F1D1D] dark:bg-[#B8322E] border-[#7F1D1D] dark:border-[#B8322E] text-white'
                    : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#1C1917] dark:text-[#E2E8F0]'
                }`}
              >
                {def.label}{' '}
                <span className="opacity-80 text-[10px]">
                  ({alreadyProficient ? 'sobe p/ Especialização' : 'ganha proficiência'})
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* MODO 6: Dádiva da Proficiência em Perícia (todas as 18 + 1 Especialização) */}
      {spec?.mode === 'all_skills_and_expertise' && (
        <div className="space-y-2">
          <p className="text-[11px] text-[#166534] dark:text-[#4ADE80]">
            Proficiência em todas as 18 perícias concedida automaticamente enquanto este talento estiver ativo.
          </p>
          <p className="text-[11px] font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
            Escolha 1 Especialização ({chosenExp.length}/{spec.expertiseCount ?? 1}):
          </p>
          <div className="flex flex-wrap gap-1.5">
            {COMPENDIUM.skills.map((def) => {
              const checked = chosenExp.includes(def.key);
              return (
                <button
                  key={def.key}
                  type="button"
                  onClick={() => toggleExpertise(def.key, spec.expertiseCount ?? 1)}
                  className={`px-2.5 py-1 rounded-md border text-[11px] font-medium cursor-pointer ${
                    checked
                      ? 'bg-[#B45309] dark:bg-[#D97706] border-[#B45309] dark:border-[#D97706] text-white'
                      : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#1C1917] dark:text-[#E2E8F0]'
                  }`}
                >
                  ◆ {def.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
