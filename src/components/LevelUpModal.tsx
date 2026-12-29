import { useEffect, useMemo, useState } from 'react';
import { useBackHandler } from '../hooks/useBackButton';
import { AlertTriangle, Check, Dices, Sparkles, TrendingUp, X } from 'lucide-react';
import { Character, ComputedCharacter, MulticlassEntry } from '../types/dnd2024';
import { COMPENDIUM } from '../data';
import {
  ABILITY_LABELS,
  FULL_CASTER_SLOTS,
  computeCharacter,
  formatModifier,
  getSpellSlotsForClass,
  rollDice,
} from '../rules/calculator';
import {
  MULTICLASS_PROFICIENCIES,
  checkMulticlassPrereq,
  formatMulticlassGainedProficiencies,
  getEffectiveClassEntries,
  getEffectiveLevelClassOrder,
  getMulticlassSpellcastingLevel,
} from '../rules/multiclass';
import { getClassExpertiseGainAtLevel } from '../rules/expertise';
import { syncAutoLanguages } from '../rules/languages';
import { getActionableChoiceIssues } from '../rules/levelUpQueue';
import { getClassChoiceLevelUpHints } from '../rules/classChoices';
import { getTargetLevelProgress } from '../rules/higherLevelStart';

interface LevelUpModalProps {
  open: boolean;
  character: Character;
  computed: ComputedCharacter;
  onConfirm: (nextCharacter: Character, summaryMessage: string) => void;
  onClose: () => void;
  onClearTargetLevel?: () => void;
}

export function LevelUpModal({
  open,
  character,
  computed,
  onConfirm,
  onClose,
  onClearTargetLevel,
}: LevelUpModalProps) {
  const nextTotalLevel = Math.min(20, character.level + 1);
  const targetProgress = useMemo(() => getTargetLevelProgress(character), [character]);
  const currentEntries = useMemo(() => getEffectiveClassEntries(character), [character]);
  const [selectedClassId, setSelectedClassId] = useState<string>(character.classId);
  const [hpChoice, setHpChoice] = useState<'average' | 'roll'>('average');
  const [rolledDie, setRolledDie] = useState<number | null>(null);
  const [showAllClasses, setShowAllClasses] = useState(false);
  useBackHandler(open, onClose);

  useEffect(() => {
    if (!open) return;
    setSelectedClassId(character.classId);
    setHpChoice('average');
    setRolledDie(null);
    setShowAllClasses(false);
  }, [open, character.classId, character.level]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const selectedCls = COMPENDIUM.classes.find((c) => c.id === selectedClassId);
  const existingEntry = currentEntries.find((e) => e.classId === selectedClassId);
  const isNewMulticlass = !existingEntry;
  const nextClassLevel = (existingEntry?.level ?? 0) + 1;

  // Pré-requisitos oficiais de Multiclasse (Cap. 2, p. 44): 13+ para sair E para entrar
  const leavingPrereqIssues = useMemo(() => {
    if (!isNewMulticlass) return [];
    return currentEntries
      .map((e) => {
        const cls = COMPENDIUM.classes.find((c) => c.id === e.classId);
        const check = checkMulticlassPrereq(e.classId, computed.abilities);
        return check.eligible
          ? null
          : `${cls?.name ?? e.classId}: ${check.reason ?? check.label}`;
      })
      .filter((x): x is string => Boolean(x));
  }, [isNewMulticlass, currentEntries, computed.abilities]);

  const enteringCheck = useMemo(
    () => checkMulticlassPrereq(selectedClassId, computed.abilities),
    [selectedClassId, computed.abilities]
  );

  // Cálculo de PV deste nível
  const conMod = computed.abilityModifiers.con;
  const hitDie = selectedCls?.hitDie ?? 8;
  const avgDie = Math.floor(hitDie / 2) + 1;
  const activeDieGain = hpChoice === 'roll' && rolledDie !== null ? rolledDie : avgDie;
  const isDraconicSorc =
    selectedClassId === 'feiticeiro' &&
    currentEntries.some(
      (e) => e.classId === 'feiticeiro' && e.subclassId === 'feiticaria-draconica'
    ) &&
    nextClassLevel >= 3;
  const speciesPerLvl =
    COMPENDIUM.species.find((s) => s.id === character.speciesId)?.bonusHpPerLevel ?? 0;
  const featPerLvl = character.featSelections.reduce((sum, sel) => {
    if (sel.isAsi || !sel.featId) return sum;
    const feat = COMPENDIUM.feats.find((f) => f.id === sel.featId);
    return sum + (feat?.grantsBonusHpPerLevel ?? 0);
  }, 0);
  const totalHpGain = Math.max(1, activeDieGain + conMod) + (isDraconicSorc ? 1 : 0) + speciesPerLvl + featPerLvl;

  // Prévia de desbloqueios
  const prevClassLevel = existingEntry?.level ?? 0;
  const prevProgRow = selectedCls?.progression.find((r) => r.level === prevClassLevel);
  const progRow = selectedCls?.progression.find((r) => r.level === nextClassLevel);
  const unlockedItems: string[] = [];
  if (progRow?.subclassChoice) unlockedItems.push('Escolha de Subclasse');
  if (progRow?.asiOrFeat) unlockedItems.push('Aumento no Valor de Atributo / Talento');
  if (progRow?.fightingStyleChoice) unlockedItems.push('Estilo de Luta');
  if (progRow?.epicBoonChoice) unlockedItems.push('Dádiva Épica');
  const cantripDiff = (progRow?.cantripsKnown ?? 0) - (prevProgRow?.cantripsKnown ?? 0);
  if (cantripDiff > 0) unlockedItems.push(`+${cantripDiff} ${cantripDiff === 1 ? 'novo truque' : 'novos truques'}`);
  const preparedDiff = (progRow?.preparedSpells ?? 0) - (prevProgRow?.preparedSpells ?? 0);
  if (preparedDiff > 0) unlockedItems.push(`+${preparedDiff} ${preparedDiff === 1 ? 'nova magia preparada' : 'novas magias preparadas'}`);
  const expGain = getClassExpertiseGainAtLevel(selectedClassId, nextClassLevel);
  if (expGain) unlockedItems.push(`+${expGain.count} Especialização (2× prof.)`);
  if (selectedClassId === 'guardiao' && nextClassLevel === 2) unlockedItems.push('+2 novos idiomas (Explorador Hábil)');
  if (selectedClassId === 'ladino' && nextClassLevel === 1 && isNewMulticlass) unlockedItems.push('Gíria dos Ladrões + 1 idioma');
  if (selectedClassId === 'druida' && nextClassLevel === 1 && isNewMulticlass) unlockedItems.push('Idioma Druídico');
  unlockedItems.push(
    ...getClassChoiceLevelUpHints(selectedClassId, existingEntry?.subclassId, nextClassLevel, character)
  );
  if (progRow?.features && progRow.features.length > 0 && progRow.features[0] !== '—') {
    unlockedItems.push(...progRow.features);
  }

  // Prévia de espaços de magia combinados se for multiclasse ou conjurador
  const spellPreview = useMemo(() => {
    const nextEntries: MulticlassEntry[] = existingEntry
      ? currentEntries.map((e) =>
          e.classId === selectedClassId ? { ...e, level: e.level + 1 } : e
        )
      : [...currentEntries, { classId: selectedClassId, level: 1 }];

    const resolved = nextEntries
      .map((e) => {
        const c = COMPENDIUM.classes.find((item) => item.id === e.classId);
        return c ? { cls: c, level: e.level } : null;
      })
      .filter((x): x is { cls: NonNullable<typeof selectedCls>; level: number } => Boolean(x));

    const nonPact = resolved.filter(
      (r) => r.cls.spellcasting && r.cls.spellcasting.casterType !== 'pact'
    );
    const warlock = resolved.find((r) => r.cls.spellcasting?.casterType === 'pact');

    if (nonPact.length === 0 && !warlock) return null;

    const parts: string[] = [];
    if (resolved.length > 1 && nonPact.length > 0) {
      const combined = getMulticlassSpellcastingLevel(nonPact);
      const slots = FULL_CASTER_SLOTS[combined] ?? {};
      const slotSummary = Object.entries(slots)
        .map(([c, n]) => `${c}º: ${n}`)
        .join(' · ');
      parts.push(`Espaços combinados (NC ${combined}): ${slotSummary || '—'}`);
    } else if (nonPact.length === 1) {
      const sSlots = getSpellSlotsForClass(nonPact[0].cls, nonPact[0].level);
      const slotSummary = Object.entries(sSlots)
        .map(([c, n]) => `${c}º: ${n}`)
        .join(' · ');
      if (slotSummary) parts.push(`Espaços de magia: ${slotSummary}`);
    }
    if (warlock) {
      const wSlots = getSpellSlotsForClass(warlock.cls, warlock.level);
      const wSummary = Object.entries(wSlots)
        .map(([c, n]) => `${n} ${n === 1 ? 'espaço' : 'espaços'} de ${c}º`)
        .join(', ');
      if (wSummary) parts.push(`Magia de Pacto (Bruxo): ${wSummary}`);
    }
    return parts;
  }, [currentEntries, existingEntry, selectedClassId]);

  const simulatedNextChar = useMemo<Character>(() => {
    const nextOrder = [...getEffectiveLevelClassOrder(character), selectedClassId];
    const nextEntries: MulticlassEntry[] = existingEntry
      ? currentEntries.map((e) =>
          e.classId === selectedClassId ? { ...e, level: e.level + 1 } : e
        )
      : [...currentEntries, { classId: selectedClassId, level: 1 }];

    const minXpForLevel =
      COMPENDIUM.xpByLevel.find((r) => r.level === nextTotalLevel)?.xp ?? character.xp;
    const nextManualRolls = { ...character.manualHpRolls };
    let nextHpMode = character.hpMode;
    if (hpChoice === 'roll' && rolledDie !== null) {
      nextManualRolls[nextTotalLevel] = rolledDie;
      nextHpMode = 'manual';
    } else if (nextHpMode === 'manual') {
      // Se já usava rolagem manual antes e escolheu média aqui, remove o roll específico para cair na média
      delete nextManualRolls[nextTotalLevel];
    }

    const draftNextChar: Character = {
      ...character,
      level: nextTotalLevel,
      xp: Math.max(character.xp, minXpForLevel),
      multiclass: nextEntries,
      levelClassOrder: nextOrder,
      hpMode: nextHpMode,
      manualHpRolls: nextManualRolls,
      currentHp: character.currentHp + totalHpGain,
    };
    return {
      ...draftNextChar,
      languages: syncAutoLanguages(character.languages, draftNextChar),
    };
  }, [
    character,
    currentEntries,
    existingEntry,
    hpChoice,
    nextTotalLevel,
    rolledDie,
    selectedClassId,
    totalHpGain,
  ]);

  const pendingAfterChoices = useMemo(
    () => getActionableChoiceIssues(computeCharacter(simulatedNextChar).issues),
    [simulatedNextChar]
  );

  if (!open || character.level >= 20) return null;

  const handleRollHp = () => {
    const res = rollDice(
      `PV Nível ${nextTotalLevel} (${selectedCls?.name ?? selectedClassId})`,
      1,
      hitDie,
      0,
      'normal'
    );
    setRolledDie(res.total);
    setHpChoice('roll');
  };

  const handleConfirm = () => {
    const classTag = `${selectedCls?.name ?? selectedClassId} ${nextClassLevel}`;
    const mcNote = isNewMulticlass ? ' (nova multiclasse)' : '';
    const unlockedTxt = unlockedItems.length > 0 ? ` · Liberado: ${unlockedItems.slice(0, 4).join(', ')}` : '';
    onConfirm(
      simulatedNextChar,
      `Subiu para o nível ${nextTotalLevel} como ${classTag}${mcNote} (+${totalHpGain} PV)${unlockedTxt}.`
    );
  };

  const otherClasses = COMPENDIUM.classes.filter(
    (c) => !currentEntries.some((e) => e.classId === c.id)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-black/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={`Subir para o nível ${nextTotalLevel}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full sm:max-w-2xl max-h-[92vh] bg-white dark:bg-[#161A22] border border-[#D8D3C8] dark:border-[#2B3342] rounded-t-2xl sm:rounded-xl shadow-2xl flex flex-col overflow-hidden">
        {/* Cabeçalho */}
        <div className="px-5 py-4 border-b border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-[#7F1D1D]/10 dark:bg-[#DC4C46]/20 flex items-center justify-center shrink-0">
              <TrendingUp className="w-5 h-5 text-[#7F1D1D] dark:text-[#F87171]" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                Subir para o Nível {nextTotalLevel}
              </h2>
              <p className="text-xs text-[#57534E] dark:text-[#94A3B8] truncate">
                {character.name || 'Personagem'} · XP sugerido:{' '}
                {(COMPENDIUM.xpByLevel.find((r) => r.level === nextTotalLevel)?.xp ?? 0).toLocaleString('pt-BR')}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="p-2 rounded-lg text-[#57534E] dark:text-[#94A3B8] hover:bg-[#EFEDE7] dark:hover:bg-[#232A37] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Barra de progresso quando em criação guiada até meta de nível */}
        {targetProgress.active && (
          <div className="px-5 py-2 border-b border-[#E5E2DA] dark:border-[#262D3B] bg-[#F9F0F0] dark:bg-[#24181A] flex flex-wrap items-center justify-between gap-2 text-[11px] shrink-0">
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <span className="font-bold text-[#7F1D1D] dark:text-[#FCA5A5] shrink-0">
                Meta: Nv. {nextTotalLevel} de {targetProgress.target}
              </span>
              <div className="flex-1 max-w-[160px] h-1.5 rounded-full bg-[#E5E2DA] dark:bg-[#333C4D] overflow-hidden">
                <div
                  className="h-full bg-[#7F1D1D] dark:bg-[#DC4C46] transition-all"
                  style={{ width: `${Math.min(100, Math.round(((nextTotalLevel - 1) / Math.max(1, targetProgress.target - 1)) * 100))}%` }}
                />
              </div>
            </div>
            {onClearTargetLevel && (
              <button
                type="button"
                onClick={onClearTargetLevel}
                className="text-[10px] font-semibold text-[#57534E] dark:text-[#CBD5E1] hover:text-[#7F1D1D] dark:hover:text-[#FCA5A5] underline cursor-pointer shrink-0"
              >
                Encerrar meta
              </button>
            )}
          </div>
        )}

        {/* Corpo */}
        <div className="p-5 overflow-y-auto slim-scroll space-y-5 flex-1">
          {/* Passo 1: Classe do novo nível */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
                1. Classe para este nível
              </h3>
              <button
                type="button"
                onClick={() => setShowAllClasses((v) => !v)}
                className="text-xs font-semibold text-[#7F1D1D] dark:text-[#F87171] hover:underline cursor-pointer"
              >
                {showAllClasses ? 'Ocultar multiclasse' : '+ Adicionar multiclasse'}
              </button>
            </div>

            {/* Classes atuais */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {currentEntries.map((entry) => {
                const c = COMPENDIUM.classes.find((item) => item.id === entry.classId);
                if (!c) return null;
                const active = selectedClassId === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setSelectedClassId(c.id);
                      setRolledDie(null);
                    }}
                    className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#FAF5F5] dark:bg-[#2A191B]'
                        : 'border-[#E2DED5] dark:border-[#262D3B] hover:border-[#C9C3B6] dark:hover:border-[#3B4559]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                        {c.name}
                      </span>
                      <span className="font-mono text-xs font-bold text-[#7F1D1D] dark:text-[#F87171]">
                        {entry.level} → {entry.level + 1}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8] mt-0.5">
                      Dado de Vida d{c.hitDie} · Continuar classe
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Opções de Multiclasse */}
            {showAllClasses && (
              <div className="pt-2 space-y-2">
                <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                  Regra D&amp;D 2024: requer 13+ no atributo principal da classe atual e da nova classe.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {otherClasses.map((c) => {
                    const check = checkMulticlassPrereq(c.id, computed.abilities);
                    const active = selectedClassId === c.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => {
                          setSelectedClassId(c.id);
                          setRolledDie(null);
                        }}
                        className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                          active
                            ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#FAF5F5] dark:bg-[#2A191B]'
                            : 'border-[#E2DED5] dark:border-[#262D3B] hover:border-[#C9C3B6] dark:hover:border-[#3B4559]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                            {c.name}
                          </span>
                          <span
                            className={`text-[10px] font-mono font-semibold ${
                              check.eligible
                                ? 'text-[#15803D] dark:text-[#4ADE80]'
                                : 'text-[#B45309] dark:text-[#FBBF24]'
                            }`}
                          >
                            {check.label}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8] mt-0.5">
                          d{c.hitDie} · {c.primaryAbilities.map((a) => ABILITY_LABELS[a].short).join('/')}
                          {!check.eligible ? ' · Pré-req. pendente' : ''}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Avisos de pré-requisito e proficiências de multiclasse */}
            {isNewMulticlass && (
              <div className="space-y-2">
                {(leavingPrereqIssues.length > 0 || !enteringCheck.eligible) && (
                  <div className="p-3 rounded-lg border border-[#B45309]/40 bg-[#FEF3C7]/70 dark:bg-[#2E2514] text-xs text-[#92400E] dark:text-[#FCD34D] flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      <p className="font-semibold">Pré-requisito de multiclasse não atendido:</p>
                      {leavingPrereqIssues.map((msg) => (
                        <p key={msg}>Saída — {msg}</p>
                      ))}
                      {!enteringCheck.eligible && (
                        <p>
                          Entrada — {selectedCls?.name}: {enteringCheck.reason ?? enteringCheck.label}
                        </p>
                      )}
                      <p className="text-[11px] opacity-90 pt-0.5">
                        Você ainda pode confirmar caso o Mestre permita exceção, mas o aviso ficará visível na ficha.
                      </p>
                    </div>
                  </div>
                )}
                <div className="p-3 rounded-lg border border-[#E2DED5] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] text-xs text-[#57534E] dark:text-[#CBD5E1]">
                  <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                    Ganho ao entrar em {selectedCls?.name}:{' '}
                  </span>
                  {formatMulticlassGainedProficiencies(selectedClassId)}
                  {MULTICLASS_PROFICIENCIES[selectedClassId]?.skillChoiceCount ? (
                    <span className="block text-[11px] text-[#B45309] dark:text-[#FBBF24] mt-1">
                      Ao confirmar, a janela para escolher a perícia extra abrirá automaticamente.
                    </span>
                  ) : null}
                </div>
              </div>
            )}
          </div>

          {/* Passo 2: Pontos de Vida */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
              2. Pontos de Vida (d{hitDie} {formatModifier(conMod)} CON)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setHpChoice('average')}
                className={`p-3.5 rounded-lg border text-left transition-colors cursor-pointer ${
                  hpChoice === 'average'
                    ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#FAF5F5] dark:bg-[#2A191B]'
                    : 'border-[#E2DED5] dark:border-[#262D3B] hover:border-[#C9C3B6] dark:hover:border-[#3B4559]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                    Média fixa (recomendado)
                  </span>
                  <span className="font-mono text-base font-bold text-[#7F1D1D] dark:text-[#F87171] tabular-nums">
                    +{Math.max(1, avgDie + conMod) + (isDraconicSorc ? 1 : 0) + speciesPerLvl + featPerLvl}
                  </span>
                </div>
                <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8] mt-1 font-mono tabular-nums">
                  {avgDie} (média d{hitDie}) {formatModifier(conMod)} CON
                  {isDraconicSorc ? ' +1 Drac.' : ''}
                  {speciesPerLvl > 0 ? ` +${speciesPerLvl} esp.` : ''}
                  {featPerLvl > 0 ? ` +${featPerLvl} tal.` : ''}
                </p>
              </button>

              <div
                className={`p-3.5 rounded-lg border transition-colors ${
                  hpChoice === 'roll'
                    ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#FAF5F5] dark:bg-[#2A191B]'
                    : 'border-[#E2DED5] dark:border-[#262D3B]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={handleRollHp}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#1C1917] dark:bg-[#B8322E] text-white text-xs font-semibold hover:opacity-90 cursor-pointer"
                  >
                    <Dices className="w-3.5 h-3.5" />
                    {rolledDie === null ? `Rolar 1d${hitDie}` : `Rolar novamente`}
                  </button>
                  <span className="font-mono text-base font-bold text-[#7F1D1D] dark:text-[#F87171] tabular-nums">
                    {rolledDie === null
                      ? '—'
                      : `+${Math.max(1, rolledDie + conMod) + (isDraconicSorc ? 1 : 0) + speciesPerLvl + featPerLvl}`}
                  </span>
                </div>
                <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8] mt-1.5 font-mono tabular-nums">
                  {rolledDie === null
                    ? `Role 1d${hitDie} aqui mesmo para definir o ganho.`
                    : `Dado: ${rolledDie} ${formatModifier(conMod)} CON${isDraconicSorc ? ' +1 Drac.' : ''}${speciesPerLvl > 0 ? ` +${speciesPerLvl} esp.` : ''}${featPerLvl > 0 ? ` +${featPerLvl} tal.` : ''}`}
                </p>
              </div>
            </div>
          </div>

          {/* Passo 3: O que você ganha */}
          <div className="p-4 rounded-lg border border-[#E2DED5] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#7F1D1D] dark:text-[#F87171]" />
              3. Desbloqueios em {selectedCls?.name} {nextClassLevel}
            </h3>
            {unlockedItems.length > 0 ? (
              <ul className="space-y-1 text-xs text-[#1C1917] dark:text-[#E2E8F0]">
                {unlockedItems.map((item, idx) => (
                  <li key={`${item}-${idx}`} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[#15803D] dark:text-[#4ADE80] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-[#57534E] dark:text-[#94A3B8]">
                Aumento de Pontos de Vida e progressão de espaços/recursos conforme a classe.
              </p>
            )}
            {spellPreview && spellPreview.length > 0 && (
              <div className="pt-2 border-t border-[#E5E2DA] dark:border-[#262D3B] space-y-0.5 text-[11px] font-mono text-[#57534E] dark:text-[#CBD5E1] tabular-nums">
                {spellPreview.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            )}
            {pendingAfterChoices.length > 0 && (
              <div className="pt-2 border-t border-[#E5E2DA] dark:border-[#262D3B] text-[11px] text-[#92400E] dark:text-[#FCD34D] font-medium">
                {pendingAfterChoices.length === 1
                  ? 'Ao confirmar, a escolha pendente abrirá automaticamente para você definir.'
                  : `Ao confirmar, as ${pendingAfterChoices.length} escolhas pendentes abrirão em sequência para você definir.`}
              </div>
            )}
          </div>
        </div>

        {/* Rodapé */}
        <div className="px-5 py-3.5 border-t border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <p className="text-xs font-mono text-[#57534E] dark:text-[#94A3B8] tabular-nums">
            PV máx: {computed.maxHp} → <strong className="text-[#1C1917] dark:text-white">{computed.maxHp + totalHpGain}</strong> (+{totalHpGain})
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium text-[#1C1917] dark:text-[#E2E8F0] hover:bg-white dark:hover:bg-[#1C212C] cursor-pointer"
            >
              {targetProgress.active ? `Pausar no Nv. ${character.level}` : 'Cancelar'}
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              className="px-4 py-2 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-bold hover:bg-[#651717] dark:hover:bg-[#9E2824] cursor-pointer inline-flex items-center gap-1.5"
            >
              <TrendingUp className="w-3.5 h-3.5" />
              {pendingAfterChoices.length > 0
                ? `Confirmar e escolher (${pendingAfterChoices.length})`
                : `Confirmar Nível ${nextTotalLevel}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
