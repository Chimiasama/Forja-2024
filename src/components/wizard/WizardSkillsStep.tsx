import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import {
  Background,
  Character,
  CharacterClass,
  ComputedCharacter,
  SkillKey,
  Species,
} from '../../types/dnd2024';
import { COMPENDIUM } from '../../data';
import { getFeatGrantSpec } from '../../rules/proficiencies';
import { getLanguageRequirements } from '../../rules/languages';
import { FeatGrantPicker } from '../FeatGrantPicker';

interface WizardSkillsStepProps {
  character: Character;
  computed: ComputedCharacter;
  cls?: CharacterClass;
  background?: Background;
  species?: Species;
  onToggleClassSkill: (skill: SkillKey) => void;
  onToggleSpeciesSkill: (skill: SkillKey) => void;
  onUpdateCharacter: (updater: (c: Character) => Character) => void;
  onApplySanitizedUpdate: (updater: (c: Character) => Character) => void;
}

export function WizardSkillsStep({
  character,
  computed,
  cls,
  background,
  species,
  onToggleClassSkill,
  onToggleSpeciesSkill,
  onUpdateCharacter,
  onApplySanitizedUpdate,
}: WizardSkillsStepProps) {
  const [showRareLanguages, setShowRareLanguages] = useState(false);
  const langReq = getLanguageRequirements(character);
  const autoLangSet = new Set(langReq.autoGranted);
  const commonOptions = COMPENDIUM.commonLanguages.filter((l) => !autoLangSet.has(l.name));
  const rareOptions = COMPENDIUM.rareLanguages.filter((l) => !autoLangSet.has(l.name));

  const toggleLanguage = (langName: string) => {
    if (autoLangSet.has(langName)) return;
    onUpdateCharacter((p) => {
      const has = p.languages.includes(langName);
      if (has) {
        return { ...p, languages: p.languages.filter((l) => l !== langName) };
      }
      const nextChosen = p.languages.filter((l) => !autoLangSet.has(l));
      if (nextChosen.length >= langReq.extraChoices) return p;
      return { ...p, languages: [...p.languages, langName] };
    });
  };

  const grantSlots = computed.requiredFeatSlots
    .map((slot) => {
      const sel = character.featSelections.find((f) => f.slotId === slot.slotId);
      if (!sel || sel.isAsi || !sel.featId) return null;
      const feat = COMPENDIUM.feats.find((f) => f.id === sel.featId);
      const spec = getFeatGrantSpec(feat?.id);
      if (!feat || !spec?.mode) return null;
      return { sel, feat };
    })
    .filter(
      (x): x is { sel: (typeof character.featSelections)[number]; feat: (typeof COMPENDIUM.feats)[number] } =>
        Boolean(x)
    );

  return (
    <div className="space-y-6">
      <p className="text-sm text-[#57534E] dark:text-[#CBD5E1]">
        Agora que você já escolheu <strong className="text-[#1C1917] dark:text-white">Classe</strong>,{' '}
        <strong className="text-[#1C1917] dark:text-white">Antecedente</strong> e{' '}
        <strong className="text-[#1C1917] dark:text-white">Espécie</strong> (e todos os Talentos de Origem),
        defina suas perícias, ferramentas e especializações sem desperdiçar escolhas repetidas.
        Se trocar ou remover um talento depois, as perícias/ferramentas ligadas a ele serão removidas automaticamente.
      </p>

      {/* Proficiências fixas (Antecedente + Classe + Talentos fixos) */}
      <div className="p-4 rounded-xl bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] space-y-2 text-xs">
        <p className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
          Proficiências automáticas (já incluídas)
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px] text-[#57534E] dark:text-[#CBD5E1]">
          <div>
            <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
              Antecedente ({background?.name ?? '—'}):
            </span>{' '}
            {background
              ? background.skillProficiencies
                  .map((sk) => COMPENDIUM.skills.find((d) => d.key === sk)?.label ?? sk)
                  .join(', ')
              : '—'}
            {background?.toolProficiency ? ` · ${background.toolProficiency}` : ''}
          </div>
          <div>
            <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
              Ferramentas da Classe ({cls?.name ?? '—'}):
            </span>{' '}
            {cls && cls.toolProficiencies.length > 0 ? cls.toolProficiencies.join(', ') : 'Nenhuma'}
          </div>
        </div>
      </div>

      {/* Perícias da Classe */}
      {cls && (
        <div className="p-4 rounded-xl border border-[#E5E2DA] dark:border-[#262D3B] space-y-2.5">
          <div className="flex items-baseline justify-between gap-2 text-xs">
            <span className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
              Perícias da Classe ({cls.name})
            </span>
            <span
              className={`font-mono font-semibold tabular-nums ${
                character.classSkillChoices.length >= cls.skillChoiceCount
                  ? 'text-[#166534] dark:text-[#4ADE80]'
                  : 'text-[#B45309] dark:text-[#FCD34D]'
              }`}
            >
              {character.classSkillChoices.length} / {cls.skillChoiceCount}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {cls.skillOptions.map((sk) => {
              const def = COMPENDIUM.skills.find((d) => d.key === sk);
              const checked = character.classSkillChoices.includes(sk);
              const otherSources = (computed.skillSources[sk] ?? []).filter(
                (s) => !s.startsWith('Classe (')
              );
              const ownedElsewhere = !checked && otherSources.length > 0;
              return (
                <button
                  key={sk}
                  type="button"
                  disabled={ownedElsewhere}
                  title={
                    ownedElsewhere
                      ? `Já concedida por: ${otherSources.join(', ')}`
                      : undefined
                  }
                  onClick={() => onToggleClassSkill(sk)}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer transition-colors disabled:cursor-not-allowed ${
                    checked
                      ? 'bg-[#7F1D1D] dark:bg-[#B8322E] border-[#7F1D1D] dark:border-[#B8322E] text-white'
                      : ownedElsewhere
                        ? 'border-[#E5E2DA] dark:border-[#232A37] text-[#A8A29E] dark:text-[#475569] line-through opacity-50'
                        : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632]'
                  }`}
                >
                  {def?.label ?? sk}
                  {ownedElsewhere && (
                    <span className="ml-1 text-[9px] no-underline font-normal opacity-80">
                      ({otherSources[0].split(' (')[0]})
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Perícia extra da Espécie (ex.: Humano / Elfo) */}
      {species?.extraSkillChoiceCount ? (
        <div className="p-4 rounded-xl border border-[#E5E2DA] dark:border-[#262D3B] space-y-2.5">
          <div className="flex items-baseline justify-between gap-2 text-xs">
            <span className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
              {species.extraSkillChoiceLabel ?? `Perícia extra de ${species.name}`}
            </span>
            <span
              className={`font-mono font-semibold tabular-nums ${
                character.speciesSkillChoices.length >= species.extraSkillChoiceCount
                  ? 'text-[#166534] dark:text-[#4ADE80]'
                  : 'text-[#B45309] dark:text-[#FCD34D]'
              }`}
            >
              {character.speciesSkillChoices.length} / {species.extraSkillChoiceCount}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(species.extraSkillOptions
              ? COMPENDIUM.skills.filter((d) => species.extraSkillOptions!.includes(d.key))
              : COMPENDIUM.skills
            ).map((def) => {
              const checked = character.speciesSkillChoices.includes(def.key);
              const otherSources = (computed.skillSources[def.key] ?? []).filter(
                (s) => !s.startsWith('Espécie (')
              );
              const otherOwned = !checked && otherSources.length > 0;
              return (
                <button
                  key={def.key}
                  type="button"
                  disabled={otherOwned}
                  title={
                    otherOwned
                      ? `Já concedida por: ${otherSources.join(', ')}`
                      : undefined
                  }
                  onClick={() => onToggleSpeciesSkill(def.key)}
                  className={`px-2.5 py-1 rounded-md border text-[11px] font-medium cursor-pointer disabled:cursor-not-allowed ${
                    checked
                      ? 'bg-[#7F1D1D] dark:bg-[#B8322E] border-[#7F1D1D] dark:border-[#B8322E] text-white'
                      : otherOwned
                        ? 'border-[#E5E2DA] dark:border-[#232A37] text-[#A8A29E] dark:text-[#475569] line-through opacity-50'
                        : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#1C1917] dark:text-[#E2E8F0]'
                  }`}
                >
                  {def.label}
                  {otherOwned && (
                    <span className="ml-1 text-[9px] no-underline font-normal opacity-80">
                      ({otherSources[0].split(' (')[0]})
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* Escolhas de Talentos ativos que concedem perícias / ferramentas */}
      {grantSlots.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#7F1D1D] dark:text-[#F87171]">
            Escolhas concedidas pelos seus Talentos
          </h3>
          {grantSlots.map(({ sel, feat }) => (
            <div
              key={sel.slotId}
              className="p-4 rounded-xl border border-[#7F1D1D]/30 dark:border-[#DC4C46]/40 bg-[#FAF9F6] dark:bg-[#12161D]"
            >
              <FeatGrantPicker
                feat={feat}
                selection={sel}
                computed={computed}
                onChange={(patch) =>
                  onApplySanitizedUpdate((p) => ({
                    ...p,
                    featSelections: p.featSelections.map((f) =>
                      f.slotId === sel.slotId ? { ...f, ...patch } : f
                    ),
                  }))
                }
              />
            </div>
          ))}
        </div>
      )}

      {/* Especialização de Classe (ex.: Ladino Nível 1) */}
      {cls?.id === 'ladino' && (
        <div className="p-4 rounded-xl border border-[#E5E2DA] dark:border-[#262D3B] space-y-2.5">
          <div className="flex items-baseline justify-between gap-2 text-xs">
            <span className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
              Especialização de Ladino (Dobro da Proficiência)
            </span>
            <span className="font-mono font-semibold tabular-nums text-[#57534E] dark:text-[#94A3B8]">
              {character.expertiseSkills.length} / 2
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {Array.from(computed.skillProficiencies).map((sk) => {
              const def = COMPENDIUM.skills.find((d) => d.key === sk)!;
              const checked = character.expertiseSkills.includes(sk);
              return (
                <button
                  key={sk}
                  type="button"
                  onClick={() =>
                    onUpdateCharacter((p) => {
                      if (p.expertiseSkills.includes(sk)) {
                        return {
                          ...p,
                          expertiseSkills: p.expertiseSkills.filter((x) => x !== sk),
                        };
                      }
                      if (p.expertiseSkills.length >= 2) return p;
                      return { ...p, expertiseSkills: [...p.expertiseSkills, sk] };
                    })
                  }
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

      {/* Idiomas Conhecidos (D&D 2024: Comum + 2 padrão, + bônus de classe) */}
      <div className="p-4 rounded-xl border border-[#E5E2DA] dark:border-[#262D3B] space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
          <div>
            <span className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
              Idiomas Conhecidos
            </span>
            <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8] mt-0.5">
              Padrão D&amp;D 2024: <strong>Comum + 2 idiomas</strong> à escolha.
              {langReq.classBonusNotes.length > 0 && ` ${langReq.classBonusNotes.join(' · ')}.`}
            </p>
          </div>
          <span
            className={`font-mono font-semibold tabular-nums ${
              langReq.missingChoices === 0
                ? 'text-[#166534] dark:text-[#4ADE80]'
                : 'text-[#B45309] dark:text-[#FCD34D]'
            }`}
          >
            {langReq.chosenExtra.length} / {langReq.extraChoices}
          </span>
        </div>

        {/* Automáticos */}
        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
          <span className="text-[#57534E] dark:text-[#94A3B8] mr-1">Automáticos:</span>
          {langReq.autoGranted.map((lang) => (
            <span
              key={lang}
              className="px-2.5 py-1 rounded-md border border-[#166534]/35 dark:border-[#4ADE80]/35 bg-[#F0FDF4] dark:bg-[#132219] text-[#166534] dark:text-[#86EFAC] font-medium"
            >
              {lang}
            </span>
          ))}
        </div>

        {/* Idiomas Padrão */}
        <div className="space-y-1.5">
          <span className="block text-[11px] font-semibold text-[#57534E] dark:text-[#CBD5E1]">
            Idiomas Padrão
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
            {commonOptions.map((lang) => {
              const checked = character.languages.includes(lang.name);
              const limitReached = !checked && langReq.missingChoices === 0;
              return (
                <button
                  key={lang.name}
                  type="button"
                  disabled={limitReached}
                  onClick={() => toggleLanguage(lang.name)}
                  className={`px-2.5 py-1.5 rounded-lg border text-left transition-colors ${
                    checked
                      ? 'bg-[#7F1D1D] dark:bg-[#B8322E] border-[#7F1D1D] dark:border-[#B8322E] text-white cursor-pointer'
                      : limitReached
                        ? 'border-[#E5E2DA] dark:border-[#232A37] text-[#A8A29E] dark:text-[#475569] opacity-50 cursor-not-allowed'
                        : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#1C1917] dark:text-[#E2E8F0] hover:border-[#7F1D1D]/50 cursor-pointer'
                  }`}
                >
                  <span className="block text-[11px] font-semibold leading-tight">{lang.name}</span>
                  <span
                    className={`block text-[10px] leading-tight mt-0.5 ${
                      checked ? 'text-white/80' : 'text-[#78716C] dark:text-[#94A3B8]'
                    }`}
                  >
                    {lang.origin}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Idiomas Raros (colapsável) */}
        <div className="pt-2 border-t border-[#EFEDE7] dark:border-[#232A37] space-y-2">
          <button
            type="button"
            onClick={() => setShowRareLanguages((v) => !v)}
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#57534E] dark:text-[#94A3B8] hover:text-[#1C1917] dark:hover:text-white cursor-pointer"
          >
            {showRareLanguages ? (
              <ChevronDown className="w-3.5 h-3.5" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5" />
            )}
            Idiomas Raros ({rareOptions.length}) — com aprovação do Mestre
          </button>
          {showRareLanguages && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {rareOptions.map((lang) => {
                const checked = character.languages.includes(lang.name);
                const limitReached = !checked && langReq.missingChoices === 0;
                return (
                  <button
                    key={lang.name}
                    type="button"
                    disabled={limitReached}
                    onClick={() => toggleLanguage(lang.name)}
                    className={`px-2.5 py-1.5 rounded-lg border text-left transition-colors ${
                      checked
                        ? 'bg-[#92400E] dark:bg-[#B45309] border-[#92400E] dark:border-[#D97706] text-white cursor-pointer'
                        : limitReached
                          ? 'border-[#E5E2DA] dark:border-[#232A37] text-[#A8A29E] dark:text-[#475569] opacity-50 cursor-not-allowed'
                          : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#1C1917] dark:text-[#E2E8F0] hover:border-[#92400E]/50 cursor-pointer'
                    }`}
                  >
                    <span className="block text-[11px] font-semibold leading-tight">{lang.name}</span>
                    <span
                      className={`block text-[10px] leading-tight mt-0.5 ${
                        checked ? 'text-white/80' : 'text-[#78716C] dark:text-[#94A3B8]'
                      }`}
                    >
                      {lang.origin}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Resumo consolidado de todas as perícias e ferramentas ativas */}
      <div className="p-4 rounded-xl bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div>
          <p className="font-bold text-[#1C1917] dark:text-[#F1F5F9] mb-1.5">
            Perícias Proficientes ({computed.skillProficiencies.size})
          </p>
          <div className="space-y-0.5 text-[11px]">
            {COMPENDIUM.skills
              .filter((d) => computed.skillProficiencies.has(d.key))
              .map((d) => {
                const sk = computed.skills[d.key];
                const srcs = computed.skillSources[d.key] ?? [];
                return (
                  <div key={d.key} className="flex items-baseline justify-between gap-2">
                    <span>
                      <span className="font-mono text-[#7F1D1D] dark:text-[#F87171] mr-1">
                        {sk.expertise ? '◆' : '●'}
                      </span>
                      {d.label}
                    </span>
                    <span className="text-[#78716C] dark:text-[#64748B] text-right break-words text-[10px]">
                      {srcs.join(', ')}
                    </span>
                  </div>
                );
              })}
          </div>
        </div>
        <div>
          <p className="font-bold text-[#1C1917] dark:text-[#F1F5F9] mb-1.5">
            Ferramentas Proficientes ({computed.toolProficiencies.length})
          </p>
          {computed.toolProficiencies.length === 0 ? (
            <p className="text-[11px] text-[#78716C] dark:text-[#64748B]">Nenhuma ferramenta adicionada.</p>
          ) : (
            <div className="space-y-0.5 text-[11px]">
              {computed.toolProficiencies.map((t) => (
                <div key={t.name} className="flex items-baseline justify-between gap-2">
                  <span>{t.name}</span>
                  <span className="text-[#78716C] dark:text-[#64748B] text-right break-words text-[10px]">
                    {t.sources.join(', ')}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
