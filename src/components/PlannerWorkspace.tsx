import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Backpack,
  BookOpen,
  ChevronRight,
  Dices,
  FileDown,
  FileJson,
  Layers,
  Lock,
  Moon,
  MoreVertical,
  Plus,
  ScrollText,
  Sparkles,
  Sun,
  Swords,
  TrendingUp,
  Undo2,
  User,
  X,
} from 'lucide-react';
import {
  AbilityKey,
  Character,
  FeatCategory,
  LevelUpSnapshot,
  RollLogEntry,
  SkillKey,
  Spell,
} from '../types/dnd2024';
import { COMPENDIUM } from '../data';
import { loadSpells } from '../data/spellsLoader';
import { getWeaponFamily } from '../utils/equipmentGroups';
import {
  ABILITY_LABELS,
  ABILITY_ORDER,
  WEAPON_MASTERY_DESCRIPTIONS,
  buildFeatSelectionForSlot,
  computeCharacter,
  formatModifier,
  getConcentrationDc,
  getConditionRollModifiers,
  isFeatEligible,
  resolveEffectiveRollMode,
  rollDamageExpression,
  rollDice,
  sanitizeCharacterAfterChange,
} from '../rules/calculator';
import { getFeatGrantProgress, getFeatGrantSpec } from '../rules/proficiencies';
import {
  MULTICLASS_PROFICIENCIES,
  formatClassSummary,
  formatHitDicePool,
  formatMulticlassGainedProficiencies,
  getEffectiveClassEntries,
  getEffectiveLevelClassOrder,
} from '../rules/multiclass';
import {
  CharacterResource,
  applyRestToResources,
  computeCharacterResources,
  getMartialArtsDieSides,
} from '../rules/resources';
import { ChoiceModal, ChoiceOptionItem } from './ChoiceModal';
import { AbilityEditorModal } from './AbilityEditorModal';
import { EquipmentTab } from './EquipmentTab';
import { FeatGrantPicker } from './FeatGrantPicker';
import { LevelUpModal } from './LevelUpModal';
import { PdfExportModal } from './PdfExportModal';
import { DiceTray } from './DiceTray';
import { NameGeneratorButton } from './NameGeneratorButton';
import { CombatModeOverlay } from './CombatModeOverlay';
import { JournalAndAdjustments } from './JournalAndAdjustments';

type SheetTab = 'atributos' | 'combate' | 'magias' | 'equipamento' | 'talentos' | 'notas';

type ActivePicker =
  | null
  | { kind: 'species'; readOnly?: boolean; lockLevel?: number }
  | { kind: 'lineage'; readOnly?: boolean; lockLevel?: number }
  | { kind: 'lineage_ability'; readOnly?: boolean; lockLevel?: number }
  | { kind: 'size'; readOnly?: boolean; lockLevel?: number }
  | { kind: 'background'; readOnly?: boolean; lockLevel?: number }
  | { kind: 'class'; readOnly?: boolean; lockLevel?: number }
  | { kind: 'subclass'; readOnly?: boolean; lockLevel?: number }
  | { kind: 'mc_subclass'; classId: string }
  | { kind: 'class_skills'; readOnly?: boolean; lockLevel?: number }
  | { kind: 'species_skills'; readOnly?: boolean; lockLevel?: number }
  | { kind: 'expertise_skills'; readOnly?: boolean; lockLevel?: number }
  | { kind: 'languages'; readOnly?: boolean; lockLevel?: number }
  | { kind: 'weapon_masteries'; readOnly?: boolean; lockLevel?: number }
  | { kind: 'equip_weapons'; readOnly?: boolean; lockLevel?: number }
  | { kind: 'cantrips'; readOnly?: boolean; lockLevel?: number }
  | { kind: 'prepared_spells'; readOnly?: boolean; lockLevel?: number }
  | { kind: 'future_spells'; readOnly: true }
  | {
      kind: 'feat_slot';
      slotId: string;
      sourceLabel: string;
      levelAcquired: number;
      allowedCategories: FeatCategory[];
      readOnly?: boolean;
      lockLevel?: number;
    }
  | {
      kind: 'feat_grants';
      slotId: string;
    }
  | {
      kind: 'feature_choice';
      choiceKey: string;
      label: string;
      options: string[];
      readOnly?: boolean;
      lockLevel?: number;
    };

interface PlannerWorkspaceProps {
  character: Character;
  theme: 'dark' | 'light';
  initialIssueId?: string | null;
  onClearInitialIssue?: () => void;
  onToggleTheme: () => void;
  onUpdateCharacter: (updater: (c: Character) => Character) => void;
  onRoll: (entry: RollLogEntry) => void;
  rollLogs: RollLogEntry[];
  onClearRolls: () => void;
  diceTrayOpen?: boolean;
  onDiceTrayOpenChange?: (open: boolean) => void;
  onExportJson?: () => void;
}

const SHEET_TABS: { id: SheetTab; label: string }[] = [
  { id: 'atributos', label: 'Atributos' },
  { id: 'combate', label: 'Combate' },
  { id: 'magias', label: 'Magias' },
  { id: 'equipamento', label: 'Equipamento' },
  { id: 'talentos', label: 'Talentos' },
  { id: 'notas', label: 'Notas' },
];

export function PlannerWorkspace({
  character,
  theme,
  initialIssueId,
  onClearInitialIssue,
  onToggleTheme,
  onUpdateCharacter,
  onRoll,
  rollLogs,
  onClearRolls,
  diceTrayOpen,
  onDiceTrayOpenChange,
  onExportJson,
}: PlannerWorkspaceProps) {
  const [tab, setTab] = useState<SheetTab>('atributos');
  const [showAllLevels, setShowAllLevels] = useState(true);
  const [picker, setPicker] = useState<ActivePicker>(null);
  const [abilityModalOpen, setAbilityModalOpen] = useState(false);
  const [levelUpModalOpen, setLevelUpModalOpen] = useState(false);
  const [confirmLevelDownOpen, setConfirmLevelDownOpen] = useState(false);
  const [hpModalOpen, setHpModalOpen] = useState(false);
  const [quickHpInput, setQuickHpInput] = useState<string>('5');
  const [quickTempInput, setQuickTempInput] = useState<string>('');
  const [pdfModalOpen, setPdfModalOpen] = useState(false);
  const [combatModeOpen, setCombatModeOpen] = useState(false);
  const [mobileShowPlanner, setMobileShowPlanner] = useState(false);
  const [rollMode, setRollMode] = useState<'normal' | 'vantagem' | 'desvantagem'>('normal');
  const [hpDelta, setHpDelta] = useState<string>('1');
  const [restNotice, setRestNotice] = useState<string | null>(null);
  const [cleanupNotice, setCleanupNotice] = useState<string[] | null>(null);
  const [surgeRoll, setSurgeRoll] = useState<{ roll: number; effect: string } | null>(null);
  const [showSurgeTable, setShowSurgeTable] = useState(false);
  const [orderRoll, setOrderRoll] = useState<{ roll: number; text: string } | null>(null);
  const [inspectedCondId, setInspectedCondId] = useState<string | null>(null);
  const [showConditionPicker, setShowConditionPicker] = useState(false);
  const [showCombatConditionPicker, setShowCombatConditionPicker] = useState(false);
  const [optionsMenuOpen, setOptionsMenuOpen] = useState(false);
  const [concDamage, setConcDamage] = useState<string>('10');
  const [poolHealAmount, setPoolHealAmount] = useState<string>('5');
  const [spellsCatalog, setSpellsCatalog] = useState<Spell[] | null>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const optionsMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    loadSpells().then((list) => {
      if (active) setSpellsCatalog(list);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!optionsMenuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (optionsMenuRef.current && !optionsMenuRef.current.contains(e.target as Node)) {
        setOptionsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [optionsMenuOpen]);

  useEffect(() => {
    if (!initialIssueId) return;
    if (initialIssueId === 'name') {
      nameInputRef.current?.focus();
    } else if (initialIssueId === 'species') {
      setMobileShowPlanner(true);
      setPicker({ kind: 'species' });
    } else if (initialIssueId === 'bg') {
      setMobileShowPlanner(true);
      setPicker({ kind: 'background' });
    } else if (
      initialIssueId === 'bg-abilities' ||
      initialIssueId === 'point-buy' ||
      initialIssueId === 'standard-array' ||
      initialIssueId === 'pb-over' ||
      initialIssueId === 'pb-left' ||
      initialIssueId === 'std-invalid'
    ) {
      setAbilityModalOpen(true);
    } else if (initialIssueId === 'class') {
      setMobileShowPlanner(true);
      setPicker({ kind: 'class' });
    } else if (initialIssueId.startsWith('subclass-')) {
      const targetClassId = initialIssueId.replace('subclass-', '');
      setMobileShowPlanner(true);
      if (targetClassId === character.classId) {
        setPicker({ kind: 'subclass' });
      } else {
        setPicker({ kind: 'mc_subclass', classId: targetClassId });
      }
    } else if (initialIssueId.startsWith('feat-')) {
      const slotId = initialIssueId.replace(/^feat-(?:grants-|prereq-)?/, '');
      setMobileShowPlanner(true);
      if (initialIssueId.startsWith('feat-grants-')) {
        setPicker({ kind: 'feat_grants', slotId });
      } else {
        setTab('talentos');
        setMobileShowPlanner(false);
      }
    } else {
      setMobileShowPlanner(true);
    }
    onClearInitialIssue?.();
  }, [initialIssueId, character.classId, onClearInitialIssue]);

  const applySanitizedUpdate = (updater: (c: Character) => Character) => {
    onUpdateCharacter((prev) => {
      const nextRaw = updater(prev);
      const { character: clean, removedSummary } = sanitizeCharacterAfterChange(prev, nextRaw);
      if (removedSummary.length > 0) {
        setCleanupNotice(removedSummary);
      }
      return clean;
    });
  };

  const computed = useMemo(() => computeCharacter(character), [character]);
  const liveResources = useMemo(
    () => computeCharacterResources(character, computed),
    [character, computed]
  );
  const species = COMPENDIUM.species.find((s) => s.id === character.speciesId);
  const lineage = species?.lineages?.find((l) => l.id === character.lineageId);
  const background = COMPENDIUM.backgrounds.find((b) => b.id === character.backgroundId);
  const cls = COMPENDIUM.classes.find((c) => c.id === character.classId);
  const subclass = cls?.subclasses.find((sc) => sc.id === character.subclassId);
  const remainingHitDice = Math.max(0, character.level - character.spentHitDice);

  const pendingCount = computed.issues.filter((i) => i.severity === 'pendente').length;
  const prereqWarnings = useMemo(
    () =>
      computed.issues.filter(
        (i) => i.id.startsWith('feat-prereq-') || i.id.startsWith('mc-prereq-')
      ),
    [computed.issues]
  );
  const effectiveClassEntries = useMemo(() => getEffectiveClassEntries(character), [character]);
  const extraMcSkills = useMemo(
    () =>
      effectiveClassEntries
        .slice(1)
        .reduce((sum, e) => sum + (MULTICLASS_PROFICIENCIES[e.classId]?.skillChoiceCount ?? 0), 0),
    [effectiveClassEntries]
  );
  const allResolvedClassEntries = useMemo(
    () =>
      effectiveClassEntries
        .map((e) => {
          const c = COMPENDIUM.classes.find((item) => item.id === e.classId);
          return c ? { cls: c, level: e.level } : null;
        })
        .filter((x): x is { cls: NonNullable<typeof cls>; level: number } => Boolean(x)),
    [effectiveClassEntries]
  );
  const classSummaryText = useMemo(
    () => formatClassSummary(effectiveClassEntries),
    [effectiveClassEntries]
  );
  const hitDicePoolText = useMemo(
    () => formatHitDicePool(computed.hitDicePool),
    [computed.hitDicePool]
  );

  const visibleLevels = useMemo(() => {
    const maxLvl = showAllLevels ? 20 : character.level;
    return Array.from({ length: maxLvl }, (_, i) => i + 1);
  }, [showAllLevels, character.level]);

  // Ações de Descanso e PV
  const applyHpChange = (delta: number) => {
    onUpdateCharacter((p) => {
      if (delta < 0) {
        let dmg = Math.abs(delta);
        const absorbed = Math.min(p.tempHp, dmg);
        dmg -= absorbed;
        return {
          ...p,
          tempHp: p.tempHp - absorbed,
          currentHp: Math.max(0, p.currentHp - dmg),
        };
      }
      return {
        ...p,
        currentHp: Math.min(computed.maxHp, p.currentHp + delta),
      };
    });
  };

  const handleShortRest = () => {
    const restResult = applyRestToResources(character, computed, 'curto');
    const canSpendHd = remainingHitDice > 0;
    let healed = 0;

    if (canSpendHd) {
      const r = rollDice(
        `Descanso Curto (d${computed.hitDie})`,
        1,
        computed.hitDie,
        computed.abilityModifiers.con,
        'normal'
      );
      healed = Math.max(1, r.total);
      onRoll(r);
    }

    onUpdateCharacter((p) => ({
      ...p,
      spentHitDice: canSpendHd ? Math.min(p.level, p.spentHitDice + 1) : p.spentHitDice,
      currentHp: canSpendHd ? Math.min(computed.maxHp, p.currentHp + healed) : p.currentHp,
      usedSpellSlots: restResult.resetSpellSlots ? {} : p.usedSpellSlots,
      usedPactSpellSlots: computed.classLevels.some((e) => e.classId === 'bruxo')
        ? {}
        : p.usedPactSpellSlots,
      resourceUses: restResult.resourceUses,
      activeToggles: restResult.activeToggles,
    }));

    const parts: string[] = [];
    if (canSpendHd) parts.push(`+${healed} PV (1d${computed.hitDie} gasto)`);
    else parts.push('Sem Dados de Vida restantes');
    if (restResult.summaryNotes.length > 0) parts.push(...restResult.summaryNotes);
    setRestNotice(`Descanso curto: ${parts.join(' · ')}.`);
  };

  const isBarbarianRageActive =
    cls?.id === 'barbaro' && Boolean(character.activeToggles?.['furia']) && !computed.armorProficiencyMissing;
  const isGoliathLargeActive =
    species?.id === 'golias' && Boolean(character.activeToggles?.['forma-grande']);
  const hasGnomeCunning = species?.id === 'gnomo';
  const hasHalflingLuck = species?.id === 'halfling';
  const hasWarCaster = computed.activeFeats.some((f) => f.id === 'conjurador-de-guerra');
  const hasDurable = computed.activeFeats.some((f) => f.id === 'resistente');

  const rollD20WithRules = (
    label: string,
    modifier: number,
    options?: {
      advReasons?: string[];
      disReasons?: string[];
      autoFailReason?: string;
      situationalNote?: string;
    }
  ): RollLogEntry => {
    if (options?.autoFailReason) {
      const autoEntry: RollLogEntry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        timestamp: new Date().toLocaleTimeString('pt-BR', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }),
        label,
        formula: 'AUTO',
        rolls: [],
        modifier: 0,
        total: 0,
        detail: options.autoFailReason,
      };
      onRoll(autoEntry);
      return autoEntry;
    }
    const resolved = resolveEffectiveRollMode(rollMode, {
      advReasons: options?.advReasons,
      disReasons: options?.disReasons,
    });
    const entry = rollDice(label, 1, 20, modifier, resolved.mode);
    const notes: string[] = [];
    if (computed.exhaustionPenalty > 0) {
      const exLvl = Math.round(computed.exhaustionPenalty / 2);
      notes.push(
        exLvl >= 6
          ? 'Exaustão 6: MORTO (−12 em D20)'
          : `Exaustão ${exLvl} (−${computed.exhaustionPenalty})`
      );
    }
    if (resolved.note) notes.push(resolved.note);
    if (entry.detail) notes.push(entry.detail);
    if (options?.situationalNote) notes.push(options.situationalNote);
    const rolledNat1 =
      resolved.mode === 'normal'
        ? entry.rolls[0] === 1
        : resolved.mode === 'vantagem'
          ? Math.max(...entry.rolls) === 1
          : Math.min(...entry.rolls) === 1;
    if (hasHalflingLuck && rolledNat1) {
      notes.push('Sorte (Pequenino): tirou 1 no d20 — pode rerrolar!');
    }
    if (notes.length > 0) entry.detail = notes.join(' · ');
    onRoll(entry);
    return entry;
  };

  const handleLongRest = () => {
    const restResult = applyRestToResources(character, computed, 'longo');
    onUpdateCharacter((p) => ({
      ...p,
      currentHp: computed.maxHp,
      tempHp: 0,
      spentHitDice: 0,
      usedSpellSlots: {},
      usedPactSpellSlots: {},
      extraSpellSlots: {},
      spentSorceryPoints: 0,
      innateSorceryActive: false,
      innateSorceryUsesUsed: 0,
      sorcerousRestorationUsed: false,
      resourceUses: restResult.resourceUses,
      activeToggles: restResult.activeToggles,
      exhaustionLevel: Math.max(0, p.exhaustionLevel - 1),
      deathSaves: { successes: 0, failures: 0 },
      heroicInspiration: p.speciesId === 'humano' ? true : p.heroicInspiration,
    }));
    setRestNotice(
      species?.id === 'elfo'
        ? 'Transe concluído (4 h): PV, espaços, todos os Dados de Vida, recursos e −1 Exaustão restaurados.'
        : 'Descanso longo concluído: PV, espaços, todos os Dados de Vida, recursos e −1 Exaustão restaurados.'
    );
  };

  const adjustResourceUse = (resId: string, max: number, deltaSpent: number) => {
    onUpdateCharacter((p) => {
      const curr = p.resourceUses?.[resId] ?? 0;
      const next = Math.max(0, Math.min(max, curr + deltaSpent));
      return {
        ...p,
        resourceUses: { ...(p.resourceUses ?? {}), [resId]: next },
      };
    });
  };

  const handleResourceAction = (res: CharacterResource) => {
    const spent = character.resourceUses?.[res.id] ?? 0;
    const avail = res.max > 0 ? Math.max(0, res.max - spent) : 1;

    if (res.actionKind === 'pool_heal') {
      const amt = Math.max(1, Math.min(avail, Number(poolHealAmount) || 1));
      if (avail <= 0) return;
      applyHpChange(amt);
      adjustResourceUse(res.id, res.max, amt);
      setRestNotice(`${res.label}: +${amt} PV curados (${avail - amt}/${res.max} restantes).`);
      return;
    }

    if (res.actionKind === 'restore_pact') {
      if (avail <= 0) return;
      const maxSlots = Object.values(computed.spellcasting.baseSlots).reduce((s, v) => s + v, 0);
      const recoverAmt = Math.ceil(maxSlots / 2);
      onUpdateCharacter((p) => {
        const nextSlots = { ...p.usedSpellSlots };
        let left = recoverAmt;
        for (const cStr of Object.keys(nextSlots)) {
          const c = Number(cStr);
          const u = nextSlots[c] ?? 0;
          const back = Math.min(u, left);
          nextSlots[c] = u - back;
          left -= back;
        }
        return {
          ...p,
          usedSpellSlots: nextSlots,
          resourceUses: { ...(p.resourceUses ?? {}), [res.id]: spent + 1 },
        };
      });
      setRestNotice(
        `Astúcia Mágica: recuperou até ${recoverAmt} ${
          recoverAmt === 1 ? 'espaço' : 'espaços'
        } de Magia de Pacto.`
      );
      return;
    }

    if (res.actionKind === 'arcane_recovery') {
      if (avail <= 0) return;
      let budget = Math.ceil(character.level / 2);
      const recovered: string[] = [];
      onUpdateCharacter((p) => {
        const nextSlots = { ...p.usedSpellSlots };
        const circles = Object.keys(computed.spellcasting.baseSlots)
          .map(Number)
          .filter((c) => c <= 5)
          .sort((a, b) => b - a);
        for (const c of circles) {
          let used = nextSlots[c] ?? 0;
          while (used > 0 && budget >= c) {
            used -= 1;
            budget -= c;
            recovered.push(`${c}º`);
          }
          nextSlots[c] = used;
        }
        return {
          ...p,
          usedSpellSlots: nextSlots,
          resourceUses: { ...(p.resourceUses ?? {}), [res.id]: spent + 1 },
        };
      });
      setRestNotice(
        recovered.length > 0
          ? `Recuperação Arcana: espaços recuperados (${recovered.join(', ')}).`
          : 'Recuperação Arcana marcada como usada (sem espaços gastos de 1º–5º círculo).'
      );
      return;
    }

    if (res.actionKind === 'monk_metabolism') {
      if (avail <= 0 || !res.rollDiceCount || !res.rollDieSides) return;
      const r = rollDice(res.label, res.rollDiceCount, res.rollDieSides, res.rollModifier ?? 0, 'normal');
      onRoll(r);
      const healed = Math.max(1, r.total);
      onUpdateCharacter((p) => ({
        ...p,
        currentHp: Math.min(computed.maxHp, p.currentHp + healed),
        resourceUses: { ...(p.resourceUses ?? {}), [res.id]: spent + 1, 'monge-foco': 0 },
      }));
      setRestNotice(`Metabolismo Sobrenatural: Pontos de Foco restaurados e +${healed} PV.`);
      return;
    }

    if (res.actionKind === 'temp_hp' && res.tempHpAmount) {
      if (avail <= 0) return;
      const amt = res.tempHpAmount;
      onUpdateCharacter((p) => ({
        ...p,
        tempHp: Math.max(p.tempHp, amt),
        resourceUses: { ...(p.resourceUses ?? {}), [res.id]: spent + 1 },
      }));
      setRestNotice(`${res.label}: +${amt} PV temporários concedidos.`);
      return;
    }

    if (res.rollDiceCount && res.rollDieSides) {
      if (res.max > 0 && avail <= 0) return;
      const r = rollDice(res.label, res.rollDiceCount, res.rollDieSides, res.rollModifier ?? 0, 'normal');
      onRoll(r);
      if (res.actionKind === 'heal_roll') {
        const healed = Math.max(1, r.total);
        applyHpChange(healed);
        setRestNotice(`${res.label}: +${healed} PV restaurados.`);
      }
      if (res.max > 0) {
        adjustResourceUse(res.id, res.max, 1);
      }
    }
  };

  const handleRollDeathSave = () => {
    const entry = rollD20WithRules('Salvaguarda contra Morte', 0, {
      advReasons: hasDurable ? ['Resistente'] : [],
    });
    const nat =
      entry.rolls.length === 2
        ? hasDurable
          ? Math.max(...entry.rolls)
          : entry.rolls[0]
        : entry.rolls[0] ?? 10;

    onUpdateCharacter((p) => {
      if (nat === 20) {
        return {
          ...p,
          currentHp: Math.max(1, p.currentHp + 1),
          deathSaves: { successes: 0, failures: 0 },
        };
      }
      if (nat === 1) {
        return {
          ...p,
          deathSaves: {
            ...p.deathSaves,
            failures: Math.min(3, p.deathSaves.failures + 2),
          },
        };
      }
      if (nat >= 10) {
        return {
          ...p,
          deathSaves: {
            ...p.deathSaves,
            successes: Math.min(3, p.deathSaves.successes + 1),
          },
        };
      }
      return {
        ...p,
        deathSaves: {
          ...p.deathSaves,
          failures: Math.min(3, p.deathSaves.failures + 1),
        },
      };
    });

    if (nat === 20) setRestNotice('Salvaguarda contra Morte: 20 natural! Volta com 1 PV.');
    else if (nat === 1) setRestNotice('Salvaguarda contra Morte: 1 natural! +2 falhas.');
    else if (nat >= 10) setRestNotice(`Salvaguarda contra Morte: ${nat} (Sucesso).`);
    else setRestNotice(`Salvaguarda contra Morte: ${nat} (Falha).`);
  };

  const toggleCondition = (condId: string) => {
    onUpdateCharacter((p) => {
      const has = p.conditions.includes(condId);
      if (condId === 'exaustao') {
        return {
          ...p,
          conditions: has ? p.conditions.filter((c) => c !== condId) : [...p.conditions, condId],
          exhaustionLevel: has ? 0 : Math.max(1, p.exhaustionLevel),
        };
      }
      return {
        ...p,
        conditions: has ? p.conditions.filter((c) => c !== condId) : [...p.conditions, condId],
      };
    });
  };

  const setExhaustion = (lvl: number) => {
    const safe = Math.max(0, Math.min(6, lvl));
    onUpdateCharacter((p) => ({
      ...p,
      exhaustionLevel: safe,
      conditions:
        safe > 0
          ? Array.from(new Set([...p.conditions, 'exaustao']))
          : p.conditions.filter((c) => c !== 'exaustao'),
    }));
  };

  const handleLevelUp = () => {
    if (character.level >= 20) return;
    setLevelUpModalOpen(true);
  };

  const handleLevelDown = () => {
    if (character.level <= 1) return;
    applySanitizedUpdate((p) => {
      const order = getEffectiveLevelClassOrder(p);
      const removedClassId = order[order.length - 1] ?? p.classId;
      const nextOrder = order.slice(0, -1);
      const entries = getEffectiveClassEntries(p);
      let nextEntries = entries
        .map((e) => (e.classId === removedClassId ? { ...e, level: e.level - 1 } : e))
        .filter((e) => e.level > 0);
      if (nextEntries.length === 0) {
        nextEntries = [{ classId: p.classId, level: 1, subclassId: p.subclassId }];
      }
      const primary = nextEntries[0];
      return {
        ...p,
        level: Math.max(1, p.level - 1),
        classId: primary.classId,
        subclassId: primary.subclassId,
        multiclass: nextEntries,
        levelClassOrder: nextOrder,
      };
    });
  };

  const handleUndoLevelUp = () => {
    const history = character.levelUpHistory ?? [];
    if (history.length === 0) return;
    const [latest, ...remaining] = history;
    onUpdateCharacter(() => ({
      ...latest.snapshot,
      levelUpHistory: remaining,
    }));
    setRestNotice(
      `Subida de nível desfeita: voltou do nível ${latest.toLevel} para o nível ${latest.fromLevel}.`
    );
  };

  // Configuração dinâmica do ChoiceModal estilo Pathbuilder 2e
  const modalConfig = useMemo<{
    title: string;
    subtitle?: string;
    items: ChoiceOptionItem[];
    selectedIds: string[];
    multiSelect?: boolean;
    maxSelect?: number;
    showEligibilityFilter?: boolean;
    readOnly?: boolean;
    readOnlyMessage?: string;
    onConfirm: (ids: string[]) => void;
  } | null>(() => {
    if (!picker) return null;

    switch (picker.kind) {
      case 'species':
        return {
          title: 'Escolher Espécie',
          subtitle: 'Define tamanho, deslocamento, visão no escuro e traços raciais.',
          selectedIds: [character.speciesId],
          items: COMPENDIUM.species.map((sp) => ({
            id: sp.id,
            title: sp.name,
            subtitle: `${sp.creatureType} · ${sp.sizes.join(' / ')}`,
            metaRight: `${Math.round(sp.baseSpeed * 0.3 * 10) / 10} m`,
            description: sp.summary,
            bullets: sp.traits.map((t) => `${t.name}: ${t.description}`),
            extraLine: sp.darkvision ? `Visão no Escuro: ${sp.darkvision * 0.3} m` : undefined,
          })),
          onConfirm: ([id]) => {
            const sp = COMPENDIUM.species.find((s) => s.id === id);
            if (!sp) return;
            applySanitizedUpdate((p) => {
              const prevSpFeat = p.featSelections.find((f) => f.slotId === 'species-origin-1');
              const nextFeats = p.featSelections.filter((f) => !f.slotId.startsWith('species-origin-'));
              if (sp.extraOriginFeatCount) {
                const defaultOrigin = COMPENDIUM.feats.find((f) => f.category === 'Origem');
                const nextFeatId = prevSpFeat?.featId || defaultOrigin?.id || '';
                if (nextFeatId) {
                  nextFeats.push(
                    buildFeatSelectionForSlot(
                      'species-origin-1',
                      `Espécie (${sp.name})`,
                      1,
                      ['Origem'],
                      nextFeatId,
                      prevSpFeat
                    )
                  );
                }
              }
              return {
                ...p,
                speciesId: sp.id,
                lineageId: sp.lineages?.[0]?.id,
                chosenSize: sp.sizes.includes(p.chosenSize) ? p.chosenSize : sp.sizes[0],
                speciesSkillChoices: sp.extraSkillChoiceCount
                  ? p.speciesSkillChoices.slice(0, sp.extraSkillChoiceCount)
                  : [],
                featSelections: nextFeats,
              };
            });
          },
        };

      case 'lineage':
        return {
          title: `Escolher Linhagem (${species?.name ?? ''})`,
          selectedIds: character.lineageId ? [character.lineageId] : [],
          items: (species?.lineages ?? []).map((lin) => ({
            id: lin.id,
            title: lin.name,
            subtitle: `Linhagem de ${species?.name ?? ''}`,
            description: lin.description,
            bullets: lin.extraTraits,
          })),
          onConfirm: ([id]) => onUpdateCharacter((p) => ({ ...p, lineageId: id })),
        };

      case 'lineage_ability':
        return {
          title: `Atributo de Conjuração (${lineage?.name ?? species?.name ?? 'Linhagem'})`,
          subtitle: 'Escolha o atributo usado pelas magias concedidas pela sua linhagem.',
          selectedIds: [character.lineageSpellcastingAbility ?? 'int'],
          items: (['int', 'wis', 'cha'] as const).map((ab) => ({
            id: ab,
            title: ABILITY_LABELS[ab].full,
            subtitle: `Modificador atual: ${formatModifier(computed.abilityModifiers[ab])}`,
            description: `Define ${ABILITY_LABELS[ab].full} como atributo das magias de linhagem (CD ${8 + computed.proficiencyBonus + computed.abilityModifiers[ab]}).`,
          })),
          onConfirm: ([ab]) =>
            onUpdateCharacter((p) => ({
              ...p,
              lineageSpellcastingAbility: ab as 'int' | 'wis' | 'cha',
            })),
        };

      case 'size':
        return {
          title: 'Escolher Tamanho',
          selectedIds: [character.chosenSize],
          items: (species?.sizes ?? ['Médio']).map((sz) => ({
            id: sz,
            title: sz,
            subtitle: `Opção válida para ${species?.name ?? 'esta espécie'}`,
            description: `Define seu personagem como criatura de tamanho ${sz}.`,
          })),
          onConfirm: ([sz]) => onUpdateCharacter((p) => ({ ...p, chosenSize: sz as Character['chosenSize'] })),
        };

      case 'background':
        return {
          title: 'Escolher Antecedente',
          subtitle: 'Regra 2024: define atributos +2/+1, Talento de Origem, 2 perícias e ferramenta.',
          selectedIds: [character.backgroundId],
          items: COMPENDIUM.backgrounds.map((bg) => {
            const originFeat = COMPENDIUM.feats.find((f) => f.id === bg.originFeatId);
            return {
              id: bg.id,
              title: bg.name,
              subtitle: `Atributos: ${bg.allowedAbilities.map((a) => ABILITY_LABELS[a].short).join(', ')}`,
              metaRight: originFeat?.name ?? '',
              description: bg.summary,
              bullets: [
                `Talento de Origem: ${originFeat?.name ?? bg.originFeatId}`,
                `Perícias: ${bg.skillProficiencies.map((sk) => COMPENDIUM.skills.find((d) => d.key === sk)?.label ?? sk).join(', ')}`,
                `Ferramenta: ${bg.toolProficiency}`,
              ],
              extraLine: `Equipamento: ${bg.startingEquipment.join(', ')}`,
            };
          }),
          onConfirm: ([id]) => {
            const bg = COMPENDIUM.backgrounds.find((b) => b.id === id);
            if (!bg) return;
            applySanitizedUpdate((p) => {
              const prevBgFeat = p.featSelections.find((f) => f.slotId === 'bg-origin');
              return {
                ...p,
                backgroundId: bg.id,
                backgroundAbilities: {
                  mode: '2-1',
                  plusTwo: bg.allowedAbilities[0],
                  plusOne: bg.allowedAbilities[1],
                },
                featSelections: [
                  ...p.featSelections.filter((f) => f.slotId !== 'bg-origin'),
                  buildFeatSelectionForSlot(
                    'bg-origin',
                    `Antecedente (${bg.name})`,
                    1,
                    ['Origem'],
                    bg.originFeatId,
                    prevBgFeat
                  ),
                ],
              };
            });
          },
        };

      case 'class':
        return {
          title: 'Escolher Classe',
          subtitle: 'Define Dado de Vida, salvaguardas, progressão 1–20 e conjuração.',
          selectedIds: [character.classId],
          items: COMPENDIUM.classes.map((c) => ({
            id: c.id,
            title: c.name,
            subtitle: `Principal: ${c.primaryAbilities.map((a) => ABILITY_LABELS[a].short).join('/')}${c.spellcasting ? ` · Conjuração (${ABILITY_LABELS[c.spellcasting.ability].short})` : ' · Marcial'}`,
            metaRight: `DV d${c.hitDie}`,
            description: c.summary,
            bullets: [
              `Salvaguardas: ${c.savingThrowProficiencies.map((s) => ABILITY_LABELS[s].full).join(' e ')}`,
              `Armaduras: ${c.armorTraining.length > 0 ? c.armorTraining.join(', ') : 'Nenhuma'}`,
              `Armas: ${c.weaponProficiencies.join(', ')}`,
              `Perícias: escolher ${c.skillChoiceCount}`,
            ],
          })),
          onConfirm: ([id]) => {
            const nextCls = COMPENDIUM.classes.find((c) => c.id === id);
            if (!nextCls) return;
            applySanitizedUpdate((p) => {
              const entries = getEffectiveClassEntries(p);
              const nextOrder = getEffectiveLevelClassOrder(p).map((cid) =>
                cid === p.classId ? nextCls.id : cid
              );
              const nextEntries = entries.map((e, idx) =>
                idx === 0
                  ? {
                      ...e,
                      classId: nextCls.id,
                      subclassId: e.level >= nextCls.subclassUnlockLevel ? nextCls.subclasses[0]?.id : undefined,
                    }
                  : e
              );
              return {
                ...p,
                classId: nextCls.id,
                subclassId:
                  nextEntries[0].level >= nextCls.subclassUnlockLevel
                    ? nextCls.subclasses[0]?.id
                    : undefined,
                multiclass: nextEntries,
                levelClassOrder: nextOrder,
                classSkillChoices: p.classSkillChoices.slice(0, nextCls.skillChoiceCount + extraMcSkills),
                selectedCantripIds: nextCls.spellcasting || entries.length > 1 ? p.selectedCantripIds : [],
                preparedSpellIds: nextCls.spellcasting || entries.length > 1 ? p.preparedSpellIds : [],
              };
            });
          },
        };

      case 'subclass':
        return {
          title: `Escolher Subclasse (${cls?.name ?? ''})`,
          selectedIds: character.subclassId ? [character.subclassId] : [],
          items: (cls?.subclasses ?? []).map((sc) => ({
            id: sc.id,
            title: sc.name,
            subtitle: `Subclasse de ${cls?.name ?? ''}`,
            description: sc.summary,
            bullets: sc.features.map((f) => `Nível ${f.level ?? 3} — ${f.name}: ${f.description}`),
          })),
          onConfirm: ([id]) =>
            onUpdateCharacter((p) => {
              const entries = getEffectiveClassEntries(p);
              const nextEntries = entries.map((e, idx) =>
                idx === 0 ? { ...e, subclassId: id } : e
              );
              return { ...p, subclassId: id, multiclass: nextEntries };
            }),
        };

      case 'mc_subclass': {
        const mcEntry = effectiveClassEntries.find((e) => e.classId === picker.classId);
        const mcCls = COMPENDIUM.classes.find((c) => c.id === picker.classId);
        return {
          title: `Escolher Subclasse (${mcCls?.name ?? picker.classId})`,
          selectedIds: mcEntry?.subclassId ? [mcEntry.subclassId] : [],
          items: (mcCls?.subclasses ?? []).map((sc) => ({
            id: sc.id,
            title: sc.name,
            subtitle: `Subclasse de ${mcCls?.name ?? ''}`,
            description: sc.summary,
            bullets: sc.features.map((f) => `Nível ${f.level ?? 3} — ${f.name}: ${f.description}`),
          })),
          onConfirm: ([id]) =>
            onUpdateCharacter((p) => ({
              ...p,
              multiclass: getEffectiveClassEntries(p).map((e) =>
                e.classId === picker.classId ? { ...e, subclassId: id } : e
              ),
            })),
        };
      }

      case 'class_skills': {
        const totalSkillMax = (cls?.skillChoiceCount ?? 2) + extraMcSkills;
        const allowedSkillKeys = new Set<SkillKey>(cls?.skillOptions ?? []);
        for (const sec of effectiveClassEntries.slice(1)) {
          const secCls = COMPENDIUM.classes.find((c) => c.id === sec.classId);
          if (MULTICLASS_PROFICIENCIES[sec.classId]?.skillChoiceCount) {
            if (sec.classId === 'bardo') {
              COMPENDIUM.skills.forEach((d) => allowedSkillKeys.add(d.key));
            } else {
              secCls?.skillOptions.forEach((sk) => allowedSkillKeys.add(sk));
            }
          }
        }
        return {
          title: `Perícias de Classe (${classSummaryText})`,
          subtitle:
            extraMcSkills > 0
              ? `Escolha até ${totalSkillMax} perícias (${cls?.skillChoiceCount ?? 2} inicial + ${extraMcSkills} de multiclasse).`
              : `Escolha até ${totalSkillMax} perícias.`,
          multiSelect: true,
          maxSelect: totalSkillMax,
          selectedIds: character.classSkillChoices,
          items: COMPENDIUM.skills
            .filter((d) => allowedSkillKeys.has(d.key))
            .map((def) => {
              const sk = def.key;
              const alreadySelectedHere = character.classSkillChoices.includes(sk);
              const otherSources = (computed.skillSources[sk] ?? []).filter(
                (s) => !s.startsWith('Classe (')
              );
              const ownedElsewhere = !alreadySelectedHere && otherSources.length > 0;
              return {
                id: sk,
                title: def.label,
                subtitle: `Atributo: ${ABILITY_LABELS[def.ability].full}`,
                metaRight: ownedElsewhere
                  ? `Já em ${otherSources[0].split(' (')[0]}`
                  : formatModifier(computed.skills[sk].modifier),
                description: `Concede proficiência (+${computed.proficiencyBonus}) em testes de ${def.label}.`,
                eligible: !ownedElsewhere,
                ineligibleReason: ownedElsewhere
                  ? `Já concedida por: ${otherSources.join(', ')}`
                  : undefined,
              };
            }),
          onConfirm: (ids) => onUpdateCharacter((p) => ({ ...p, classSkillChoices: ids as SkillKey[] })),
        };
      }

      case 'species_skills':
        return {
          title: species?.extraSkillChoiceLabel ?? `Perícia Extra (${species?.name ?? ''})`,
          multiSelect: true,
          maxSelect: species?.extraSkillChoiceCount ?? 1,
          selectedIds: character.speciesSkillChoices,
          items: (species?.extraSkillOptions
            ? COMPENDIUM.skills.filter((d) => species.extraSkillOptions!.includes(d.key))
            : COMPENDIUM.skills
          ).map((def) => {
            const sk = def.key;
            const alreadySelectedHere = character.speciesSkillChoices.includes(sk);
            const otherSources = (computed.skillSources[sk] ?? []).filter(
              (s) => !s.startsWith('Espécie (')
            );
            const ownedElsewhere = !alreadySelectedHere && otherSources.length > 0;
            return {
              id: sk,
              title: def.label,
              subtitle: `Atributo: ${ABILITY_LABELS[def.ability].full}`,
              metaRight: ownedElsewhere
                ? `Já em ${otherSources[0].split(' (')[0]}`
                : formatModifier(computed.skills[sk].modifier),
              description: `Concede proficiência (+${computed.proficiencyBonus}) em testes de ${def.label}.`,
              eligible: !ownedElsewhere,
              ineligibleReason: ownedElsewhere
                ? `Já concedida por: ${otherSources.join(', ')}`
                : undefined,
            };
          }),
          onConfirm: (ids) => onUpdateCharacter((p) => ({ ...p, speciesSkillChoices: ids as SkillKey[] })),
        };

      case 'expertise_skills': {
        const maxExp = character.level >= 6 ? 4 : 2;
        return {
          title: 'Especialização (Dobro da Proficiência)',
          subtitle: `Escolha até ${maxExp} perícias proficientes.`,
          multiSelect: true,
          maxSelect: maxExp,
          selectedIds: character.expertiseSkills,
          items: Array.from(computed.skillProficiencies).map((sk) => {
            const def = COMPENDIUM.skills.find((d) => d.key === sk)!;
            return {
              id: sk,
              title: def.label,
              subtitle: `Atributo: ${ABILITY_LABELS[def.ability].full}`,
              metaRight: formatModifier(computed.skills[sk].modifier),
              description: `Dobra o bônus de proficiência (+${computed.proficiencyBonus * 2}) em ${def.label}.`,
            };
          }),
          onConfirm: (ids) => onUpdateCharacter((p) => ({ ...p, expertiseSkills: ids as SkillKey[] })),
        };
      }

      case 'languages':
        return {
          title: 'Idiomas Conhecidos',
          subtitle: 'Padrão 2024: Comum + 2 idiomas adicionais.',
          multiSelect: true,
          selectedIds: character.languages,
          items: COMPENDIUM.languages.map((lang) => ({
            id: lang,
            title: lang,
            subtitle: 'Idioma padrão / exótico',
            description: `Permite falar, ler e escrever em ${lang}.`,
          })),
          onConfirm: (ids) => onUpdateCharacter((p) => ({ ...p, languages: ids })),
        };

      case 'weapon_masteries':
        return {
          title: 'Maestrias de Arma (D&D 2024)',
          subtitle: `Selecione até ${computed.maxWeaponMasteries} armas para ativar suas propriedades de maestria.`,
          multiSelect: true,
          maxSelect: computed.maxWeaponMasteries,
          selectedIds: character.masteryWeaponIds,
          items: COMPENDIUM.weapons.map((w) => ({
            id: w.id,
            title: w.name,
            subtitle: `${w.category} · ${w.damageDice} ${w.damageType}`,
            metaRight: w.mastery,
            group: getWeaponFamily(w),
            description: WEAPON_MASTERY_DESCRIPTIONS[w.mastery],
            extraLine: w.properties.length > 0 ? `Propriedades: ${w.properties.join(', ')}` : undefined,
          })),
          onConfirm: (ids) => onUpdateCharacter((p) => ({ ...p, masteryWeaponIds: ids })),
        };

      case 'equip_weapons':
        return {
          title: 'Armas Equipadas',
          multiSelect: true,
          selectedIds: character.equippedWeaponIds,
          items: COMPENDIUM.weapons.map((w) => ({
            id: w.id,
            title: w.name,
            subtitle: `${w.category} · Maestria: ${w.mastery}`,
            metaRight: w.damageDice,
            group: getWeaponFamily(w),
            description: `Causa ${w.damageDice} de dano ${w.damageType}. ${WEAPON_MASTERY_DESCRIPTIONS[w.mastery]}`,
            extraLine: w.properties.length > 0 ? `Propriedades: ${w.properties.join(', ')}` : undefined,
          })),
          onConfirm: (ids) => onUpdateCharacter((p) => ({ ...p, equippedWeaponIds: ids })),
        };

      case 'cantrips': {
        const spellClassIds = allResolvedClassEntries
          .filter((e) => Boolean(e.cls.spellcasting))
          .map((e) => e.cls.id);
        return {
          title: 'Escolher Truques',
          subtitle: `Limite atual: ${computed.spellcasting.maxCantrips} truques.`,
          multiSelect: true,
          maxSelect: computed.spellcasting.maxCantrips,
          selectedIds: character.selectedCantripIds,
          items: (spellsCatalog ?? [])
            .filter((s) => s.level === 0 && s.classIds.some((cid) => spellClassIds.includes(cid)))
            .map((s) => ({
              id: s.id,
              title: s.name,
              subtitle: `Truque · ${s.school}`,
              metaRight: s.castingTime,
              description: s.description,
              extraLine: `Alcance: ${s.range} · Duração: ${s.duration}`,
            })),
          onConfirm: (ids) => onUpdateCharacter((p) => ({ ...p, selectedCantripIds: ids })),
        };
      }

      case 'prepared_spells': {
        const spellClassIds = allResolvedClassEntries
          .filter((e) => Boolean(e.cls.spellcasting))
          .map((e) => e.cls.id);
        const availableMaxCircle = Math.max(
          0,
          ...Object.keys(computed.spellcasting.slots).map(Number),
          ...Object.keys(computed.spellcasting.pactSlots ?? {}).map(Number)
        );
        return {
          title: 'Preparar Magias',
          subtitle: `Limite atual: ${computed.spellcasting.maxPreparedSpells} magias preparadas.`,
          multiSelect: true,
          maxSelect: computed.spellcasting.maxPreparedSpells,
          selectedIds: character.preparedSpellIds,
          items: (spellsCatalog ?? [])
            .filter(
              (s) =>
                s.level > 0 &&
                s.classIds.some((cid) => spellClassIds.includes(cid)) &&
                ((computed.spellcasting.slots[s.level] ?? 0) > 0 ||
                  (computed.spellcasting.pactSlots?.[s.level] ?? 0) > 0 ||
                  s.level <= availableMaxCircle)
            )
            .sort((a, b) => a.level - b.level)
            .map((s) => ({
              id: s.id,
              title: s.name,
              subtitle: `${s.level}º círculo · ${s.school}${s.concentration ? ' · Conc.' : ''}${s.ritual ? ' · Ritual' : ''}`,
              metaRight: s.castingTime,
              description: s.description,
              extraLine: s.higherLevels ? `Em círculos superiores: ${s.higherLevels}` : undefined,
            })),
          onConfirm: (ids) => onUpdateCharacter((p) => ({ ...p, preparedSpellIds: ids })),
        };
      }

      case 'feat_slot': {
        const current = character.featSelections.find((f) => f.slotId === picker.slotId);
        const allowAsi =
          picker.slotId.startsWith('class-asi-') || picker.slotId.includes('-asi-');
        const featItems: ChoiceOptionItem[] = COMPENDIUM.feats
          .filter((f) => picker.allowedCategories.includes(f.category))
          .map((f) => {
            const elig = isFeatEligible(
              f,
              character,
              computed.abilities,
              cls,
              allResolvedClassEntries
            );
            return {
              id: f.id,
              title: f.name,
              subtitle: `${f.category}${f.prerequisiteText ? ` · ${f.prerequisiteText}` : ''}`,
              description: f.summary,
              bullets: f.benefits,
              eligible: elig.eligible,
              ineligibleReason: elig.reason,
              searchTerms: f.aliases,
            };
          });

        if (allowAsi) {
          const scoreSummary = ABILITY_ORDER.map(
            (ab) => `${ABILITY_LABELS[ab].short} ${computed.abilities[ab]} (${formatModifier(computed.abilityModifiers[ab])})`
          ).join(' · ');
          featItems.unshift({
            id: '__asi__',
            title: 'Aumento no Valor de Atributo (+2 / +1+1)',
            subtitle: 'Melhoria direta (máximo 20)',
            metaRight: '+2 pts',
            description: `Atributos atuais: ${scoreSummary}. Distribua +2 em um atributo ou +1 em dois atributos após confirmar.`,
            eligible: true,
          });
        }

        return {
          title: picker.sourceLabel,
          subtitle: `Categorias permitidas: ${picker.allowedCategories.join(', ')}`,
          selectedIds: current?.isAsi ? ['__asi__'] : current?.featId ? [current.featId] : [],
          showEligibilityFilter: true,
          items: featItems,
          onConfirm: ([id]) => {
            applySanitizedUpdate((p) => {
              const others = p.featSelections.filter((f) => f.slotId !== picker.slotId);
              return {
                ...p,
                featSelections: [
                  ...others,
                  buildFeatSelectionForSlot(
                    picker.slotId,
                    picker.sourceLabel,
                    picker.levelAcquired,
                    picker.allowedCategories,
                    id,
                    current
                  ),
                ],
              };
            });
            // Se o talento escolhido requer escolhas de perícias/ferramentas/especialização, abre o seletor imediatamente
            if (id !== '__asi__') {
              const spec = getFeatGrantSpec(id);
              if (spec?.mode) {
                setTimeout(() => setPicker({ kind: 'feat_grants', slotId: picker.slotId }), 0);
              }
            }
          },
        };
      }

      case 'feat_grants':
        return null;

      case 'future_spells':
        return {
          title: `Consulta de Magias Futuras (${cls?.name ?? 'Classe'})`,
          subtitle: 'Visualize magias de círculos ainda não desbloqueados no seu nível atual.',
          selectedIds: [],
          readOnly: true,
          readOnlyMessage:
            'Modo consulta: estas magias ainda não estão disponíveis no seu nível atual. Suba de nível para liberar os espaços correspondentes.',
          items: (spellsCatalog ?? [])
            .filter(
              (s) =>
                s.level > 0 &&
                s.classIds.includes(character.classId) &&
                (computed.spellcasting.slots[s.level] ?? 0) === 0
            )
            .sort((a, b) => a.level - b.level)
            .map((s) => ({
              id: s.id,
              title: s.name,
              subtitle: `${s.level}º círculo · ${s.school}${s.concentration ? ' · Conc.' : ''}${s.ritual ? ' · Ritual' : ''}`,
              metaRight: s.castingTime,
              description: s.description,
              extraLine: `Alcance: ${s.range} · Duração: ${s.duration}`,
            })),
          onConfirm: () => {},
        };

      case 'feature_choice':
        return {
          title: picker.label,
          selectedIds: character.featureChoices[picker.choiceKey] ?? [],
          items: picker.options.map((opt) => ({
            id: opt,
            title: opt,
            subtitle: `Opção de ${cls?.name ?? 'classe'}`,
            description: `Define "${opt}" como sua escolha ativa para ${picker.label}.`,
          })),
          onConfirm: (ids) =>
            onUpdateCharacter((p) => ({
              ...p,
              featureChoices: { ...p.featureChoices, [picker.choiceKey]: ids },
            })),
        };
    }
  }, [picker, character, species, background, cls, computed, onUpdateCharacter]);

  const getFeatSlotLabel = (slotId: string) => {
    const sel = character.featSelections.find((f) => f.slotId === slotId);
    if (!sel) return null;
    if (sel.isAsi) {
      const inc = sel.asiIncreases ?? [];
      return `+1 ${ABILITY_LABELS[inc[0] ?? 'str'].short} / +1 ${ABILITY_LABELS[inc[1] ?? 'str'].short}`;
    }
    return COMPENDIUM.feats.find((f) => f.id === sel.featId)?.name ?? null;
  };

  const renderFeatGrantSubRow = (slotId: string, isFuture: boolean) => {
    if (isFuture) return null;
    const sel = character.featSelections.find((f) => f.slotId === slotId);
    if (!sel || sel.isAsi || !sel.featId) return null;
    const feat = COMPENDIUM.feats.find((f) => f.id === sel.featId);
    if (!feat) return null;
    const progress = getFeatGrantProgress(feat, sel);
    const hasAbilityChoice = Boolean(feat.abilityBonusOptions && feat.abilityBonusOptions.length > 0);
    if (!progress && !hasAbilityChoice) return null;

    const chosenParts: string[] = [];
    if (sel.chosenAbility && hasAbilityChoice) {
      chosenParts.push(`+${feat.abilityBonusAmount ?? 1} ${ABILITY_LABELS[sel.chosenAbility].short}`);
    }
    if (sel.chosenSkills?.length) {
      chosenParts.push(
        sel.chosenSkills.map((sk) => COMPENDIUM.skills.find((d) => d.key === sk)?.label ?? sk).join(', ')
      );
    }
    if (sel.chosenTools?.length) {
      chosenParts.push(sel.chosenTools.join(', '));
    }
    if (sel.chosenExpertiseSkills?.length) {
      chosenParts.push(
        `◆ ${sel.chosenExpertiseSkills
          .map((sk) => COMPENDIUM.skills.find((d) => d.key === sk)?.label ?? sk)
          .join(', ')}`
      );
    }

    const label = progress
      ? `↳ Escolhas (${progress.done}/${progress.total})`
      : '↳ Atributo do talento';
    return (
      <SlotRow
        label={label}
        value={chosenParts.join(' · ') || null}
        pending={Boolean(progress && !progress.complete)}
        onClick={() => setPicker({ kind: 'feat_grants', slotId })}
      />
    );
  };

  const toggleSpellSlot = (circle: number, index: number) => {
    const used = character.usedSpellSlots[circle] ?? 0;
    const max = computed.spellcasting.slots[circle] ?? 0;
    const nextUsed = index < used ? index : index + 1;
    onUpdateCharacter((p) => ({
      ...p,
      usedSpellSlots: {
        ...p.usedSpellSlots,
        [circle]: Math.max(0, Math.min(max, nextUsed)),
      },
    }));
  };

  const togglePactSpellSlot = (circle: number, index: number) => {
    const used = character.usedPactSpellSlots?.[circle] ?? 0;
    const max = computed.spellcasting.pactSlots?.[circle] ?? 0;
    const nextUsed = index < used ? index : index + 1;
    onUpdateCharacter((p) => ({
      ...p,
      usedPactSpellSlots: {
        ...(p.usedPactSpellSlots ?? {}),
        [circle]: Math.max(0, Math.min(max, nextUsed)),
      },
    }));
  };

  return (
    <div className="space-y-4 print-sheet pb-28 lg:pb-24">
      {/* FAIXA DE ESTATÍSTICAS SEMPRE VISÍVEL (Pathbuilder 2e Header Ribbon) */}
      <section className="bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Identidade + Nível */}
          <div className="flex flex-wrap items-center gap-3 min-w-0 flex-1">
            <div className="flex items-center gap-2 min-w-0 flex-1 w-full sm:w-auto sm:min-w-[14rem] sm:max-w-md">
              <input
                ref={nameInputRef}
                type="text"
                value={character.name}
                onChange={(e) => onUpdateCharacter((p) => ({ ...p, name: e.target.value }))}
                placeholder="Nome do personagem..."
                aria-label="Nome do personagem"
                className="font-display text-xl sm:text-3xl leading-snug font-bold bg-transparent text-[#1C1917] dark:text-[#F8FAFC] border-b border-transparent hover:border-[#D6D1C7] dark:hover:border-[#333C4F] focus:border-[#9B2C2C] focus:outline-none min-w-0 flex-1"
              />
              <div className="no-print shrink-0">
                <NameGeneratorButton
                  compact
                  defaultSpeciesId={character.speciesId}
                  onSelectName={(name) => onUpdateCharacter((p) => ({ ...p, name }))}
                />
              </div>
            </div>

            <div className="inline-flex items-center gap-1 rounded-lg bg-[#EFEDE7] dark:bg-[#11151C] p-1 no-print">
              <span className="text-[11px] font-medium text-[#57534E] dark:text-[#94A3B8] pl-2 pr-1">
                Nível
              </span>
              <button
                type="button"
                disabled={character.level <= 1}
                onClick={() => setConfirmLevelDownOpen(true)}
                title="Reduzir nível (exige confirmação)"
                aria-label="Reduzir nível"
                className="w-6 h-6 rounded text-xs font-mono hover:bg-white dark:hover:bg-[#232A37] disabled:opacity-40 cursor-pointer"
              >
                −
              </button>
              <span className="font-mono text-sm font-bold text-[#7F1D1D] dark:text-[#F87171] w-6 text-center tabular-nums">
                {character.level}
              </span>
              <button
                type="button"
                disabled={character.level >= 20}
                onClick={handleLevelUp}
                title="Subir para o próximo nível (guiado / multiclasse)"
                className="px-2 h-6 rounded text-[11px] font-semibold bg-[#7F1D1D] dark:bg-[#B8322E] text-white hover:bg-[#651717] dark:hover:bg-[#9E2824] disabled:opacity-40 cursor-pointer inline-flex items-center gap-1"
              >
                <TrendingUp className="w-3 h-3" />
                Subir
              </button>
            </div>

            <span className="text-xs text-[#57534E] dark:text-[#94A3B8] truncate">
              {species?.name ?? '—'} · {classSummaryText} · {background?.name ?? '—'} · DV: {hitDicePoolText}
            </span>
          </div>

          {/* Ações Rápidas */}
          <div className="flex flex-wrap items-center gap-1.5 no-print">
            <button
              type="button"
              onClick={() => setCombatModeOpen(true)}
              title="Abrir Modo Combate em tela cheia (PV, CA, ataques, condições e espaços)"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#7F1D1D]/40 dark:border-[#B8322E]/60 bg-[#7F1D1D]/5 dark:bg-[#B8322E]/15 text-xs font-semibold text-[#7F1D1D] dark:text-[#FCA5A5] hover:bg-[#7F1D1D]/10 dark:hover:bg-[#B8322E]/25 cursor-pointer whitespace-nowrap"
            >
              <Swords className="w-3.5 h-3.5" />
              Combate
            </button>
            <button
              type="button"
              onClick={handleShortRest}
              className="px-2.5 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#FAF9F6] dark:hover:bg-[#232A37] cursor-pointer whitespace-nowrap"
            >
              Descanso curto
            </button>
            <button
              type="button"
              onClick={handleLongRest}
              className="px-2.5 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#FAF9F6] dark:hover:bg-[#232A37] cursor-pointer whitespace-nowrap"
            >
              Descanso longo
            </button>
            <DiceTray
              logs={rollLogs}
              onAddRoll={onRoll}
              onClearLogs={onClearRolls}
              open={diceTrayOpen}
              onOpenChange={onDiceTrayOpenChange}
            />
            <button
              type="button"
              onClick={() => setPdfModalOpen(true)}
              aria-label="Exportar ficha em PDF"
              title="Exportar ficha em PDF (múltiplos modelos e Grimório)"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-semibold hover:bg-[#651717] dark:hover:bg-[#9E2824] cursor-pointer whitespace-nowrap"
            >
              <FileDown className="w-3.5 h-3.5" />
              PDF
            </button>
            <div ref={optionsMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setOptionsMenuOpen((o) => !o)}
                aria-label="Mais opções"
                aria-expanded={optionsMenuOpen}
                title="Mais opções (tema e JSON)"
                className="p-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#CBD5E1] hover:bg-[#FAF9F6] dark:hover:bg-[#232A37] cursor-pointer"
              >
                <MoreVertical className="w-4 h-4" />
              </button>
              {optionsMenuOpen && (
                <div className="absolute right-0 mt-1.5 w-48 bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#2B3342] rounded-xl shadow-lg py-1 z-40 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      onToggleTheme();
                      setOptionsMenuOpen(false);
                    }}
                    className="w-full px-3.5 py-2 flex items-center gap-2 text-left text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#FAF9F6] dark:hover:bg-[#232A37] cursor-pointer"
                  >
                    {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                    {theme === 'dark' ? 'Tema claro' : 'Tema escuro'}
                  </button>
                  {(character.levelUpHistory?.length ?? 0) > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        handleUndoLevelUp();
                        setOptionsMenuOpen(false);
                      }}
                      className="w-full px-3.5 py-2 flex items-center gap-2 text-left text-[#B45309] dark:text-[#FBBF24] hover:bg-[#FAF9F6] dark:hover:bg-[#232A37] cursor-pointer"
                    >
                      <Undo2 className="w-3.5 h-3.5" />
                      Desfazer subida (Nv. {character.levelUpHistory![0].fromLevel})
                    </button>
                  )}
                  {onExportJson && (
                    <button
                      type="button"
                      onClick={() => {
                        onExportJson();
                        setOptionsMenuOpen(false);
                      }}
                      className="w-full px-3.5 py-2 flex items-center gap-2 text-left text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#FAF9F6] dark:hover:bg-[#232A37] cursor-pointer"
                    >
                      <FileJson className="w-3.5 h-3.5" />
                      Exportar JSON
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* KPIs de Combate Sempre Visíveis */}
        <div className="pt-3 border-t border-[#EFEDE7] dark:border-[#232A37] grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-8 gap-3 items-center tabular-nums">
          <button
            type="button"
            onClick={() => {
              setQuickTempInput(character.tempHp > 0 ? String(character.tempHp) : '');
              setHpModalOpen(true);
            }}
            title="Toque para aplicar Dano, Cura, PV Temporário ou Exaustão"
            className="col-span-2 sm:col-span-2 text-left rounded-lg px-2 py-1 -mx-2 -my-1 hover:bg-[#FAF9F6] dark:hover:bg-[#1C212C] transition-colors cursor-pointer group"
          >
            <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8] group-hover:text-[#7F1D1D] dark:group-hover:text-[#F87171]">
              <span>Pontos de Vida</span>
              <span className="text-[9px] font-mono lowercase opacity-70">ajustar</span>
            </span>
            <div className="flex items-baseline gap-1.5 flex-wrap">
              <span className="font-mono text-xl font-bold text-[#1C1917] dark:text-white">
                {character.currentHp}
              </span>
              <span className="font-mono text-sm text-[#57534E] dark:text-[#94A3B8]">
                / {computed.maxHp}
              </span>
              {character.tempHp > 0 && (
                <span className="font-mono text-xs text-[#15803D] dark:text-[#4ADE80]">
                  +{character.tempHp} tmp
                </span>
              )}
              {character.exhaustionLevel > 0 && (
                <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#991B1B]/15 text-[#991B1B] dark:bg-[#DC4C46]/25 dark:text-[#FCA5A5]">
                  Exaustão {character.exhaustionLevel} (−{character.exhaustionLevel * 2})
                </span>
              )}
            </div>
          </button>

          <div>
            <span className="block text-[10px] uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
              CA
            </span>
            <span className="font-mono text-xl font-bold text-[#1C1917] dark:text-white">
              {computed.armorClass}
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              const cond = getConditionRollModifiers(computed, 'initiative');
              rollD20WithRules('Iniciativa', computed.initiative, {
                advReasons: cond.advReasons,
                disReasons: cond.disReasons,
                autoFailReason: cond.autoFailReason,
              });
            }}
            className="text-left group cursor-pointer"
          >
            <span className="block text-[10px] uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8] group-hover:text-[#9B2C2C] dark:group-hover:text-[#F87171]">
              Iniciativa
            </span>
            <span className="font-mono text-xl font-bold text-[#7F1D1D] dark:text-[#F87171]">
              {formatModifier(computed.initiative)}
            </span>
          </button>

          <div>
            <span className="block text-[10px] uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
              Desloc.
            </span>
            <span className="font-mono text-xl font-bold text-[#1C1917] dark:text-white">
              {Math.round(computed.effectiveSpeedFeet * 0.3 * 10) / 10}m
            </span>
          </div>

          <div>
            <span className="block text-[10px] uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
              Prof.
            </span>
            <span className="font-mono text-xl font-bold text-[#1C1917] dark:text-white">
              {formatModifier(computed.proficiencyBonus)}
            </span>
          </div>

          <div>
            <span className="block text-[10px] uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
              Percep. Pas.
            </span>
            <span className="font-mono text-xl font-bold text-[#1C1917] dark:text-white">
              {computed.passivePerception}
            </span>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={character.heroicInspiration}
                onChange={(e) =>
                  onUpdateCharacter((p) => ({ ...p, heroicInspiration: e.target.checked }))
                }
                className="w-4 h-4 accent-[#9B2C2C]"
              />
              <span className="text-[11px] font-medium text-[#1C1917] dark:text-[#CBD5E1] leading-tight">
                Inspiração
              </span>
            </label>
            <label
              className="flex items-center gap-2 cursor-pointer"
              title={
                character.concentratingSpell
                  ? `Concentrando em: ${character.concentratingSpell}`
                  : 'Marcar Concentração ativa'
              }
            >
              <input
                type="checkbox"
                checked={Boolean(character.concentratingSpell)}
                onChange={(e) =>
                  onUpdateCharacter((p) => ({
                    ...p,
                    concentratingSpell: e.target.checked ? 'Magia ativa' : undefined,
                  }))
                }
                className="w-4 h-4 accent-[#B45309]"
              />
              <span
                className={`text-[11px] leading-tight truncate max-w-[110px] ${
                  character.concentratingSpell
                    ? 'font-bold text-[#B45309] dark:text-[#FBBF24]'
                    : 'font-medium text-[#1C1917] dark:text-[#CBD5E1]'
                }`}
              >
                {character.concentratingSpell && character.concentratingSpell !== 'Magia ativa'
                  ? `Conc.: ${character.concentratingSpell}`
                  : 'Conc.'}
              </span>
            </label>
          </div>
        </div>

        {computed.conditionEffects.alerts.length > 0 && (
          <div className="px-3 py-2 rounded-lg bg-[#FEF2F2] dark:bg-[#2A1518] border border-[#FECACA] dark:border-[#5C2428] text-xs space-y-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-[#991B1B] dark:text-[#FCA5A5]">
                Condições ativas ({computed.conditionEffects.activeIds.length}):{' '}
                {computed.conditionEffects.activeIds
                  .map((id) => COMPENDIUM.conditions.find((c) => c.id === id)?.name ?? id)
                  .join(', ')}
              </span>
              <button
                type="button"
                onClick={() =>
                  onUpdateCharacter((p) => ({ ...p, conditions: [], exhaustionLevel: 0 }))
                }
                className="text-[11px] underline text-[#991B1B] dark:text-[#FCA5A5] cursor-pointer"
              >
                Limpar todas
              </button>
            </div>
            <p className="text-[11px] text-[#7F1D1D] dark:text-[#FECACA]">
              {computed.conditionEffects.alerts.join(' · ')}
            </p>
          </div>
        )}

        {computed.darkvisionFeet > 0 && (
          <div className="text-[11px] text-[#57534E] dark:text-[#94A3B8] font-mono tabular-nums">
            Visão no Escuro: {Math.round(computed.darkvisionFeet * 0.3 * 10) / 10} m ({computed.darkvisionFeet} pés)
            {species?.id === 'elfo' ? ' · Transe (4 h)' : ''}
          </div>
        )}

        {prereqWarnings.length > 0 && (
          <div className="px-3.5 py-2.5 rounded-lg border border-[#B45309]/40 bg-[#FEF3C7]/70 dark:bg-[#2E2514] text-xs text-[#92400E] dark:text-[#FCD34D] flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <p className="font-semibold">
                Avisos de pré-requisito ({prereqWarnings.length}):
              </p>
              {prereqWarnings.map((w) => (
                <p key={w.id}>{w.message}</p>
              ))}
            </div>
          </div>
        )}
        {cleanupNotice && cleanupNotice.length > 0 && (
          <div className="px-3.5 py-2.5 rounded-lg border border-[#B45309]/40 bg-[#FEF3C7]/70 dark:bg-[#2E2514] text-xs text-[#92400E] dark:text-[#FCD34D] flex items-start justify-between gap-3">
            <div className="space-y-0.5">
              <p className="font-semibold">Escolhas dependentes atualizadas automaticamente:</p>
              {cleanupNotice.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setCleanupNotice(null)}
              aria-label="Fechar aviso"
              className="p-0.5 hover:opacity-75 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
        {restNotice && (
          <div className="no-print px-3 py-1.5 rounded-lg bg-[#FAF5F5] dark:bg-[#2A191B] text-xs text-[#7F1D1D] dark:text-[#FCA5A5] flex items-center justify-between">
            <span>{restNotice}</span>
            <button
              type="button"
              onClick={() => setRestNotice(null)}
              className="underline cursor-pointer"
            >
              OK
            </button>
          </div>
        )}
      </section>

      {/* WORKSPACE DUPLO (Planejador 1–20 à esquerda | Ficha em Abas à direita) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* COLUNA ESQUERDA: PLANEJADOR NÍVEL A NÍVEL (estilo Pathbuilder 2e) */}
        <aside
          className={`${
            mobileShowPlanner ? 'flex' : 'hidden lg:flex'
          } lg:col-span-5 no-print bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl overflow-hidden flex-col lg:max-h-[calc(100vh-12rem)]`}
        >
          <div className="px-4 py-3 border-b border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] flex items-center justify-between gap-2 shrink-0">
            <div>
              <h2 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                Progressão nível a nível
              </h2>
              <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                {pendingCount === 0
                  ? 'Todas escolhas do nível atual completas'
                  : `${pendingCount} ${pendingCount === 1 ? 'pendência' : 'pendências'} no nível ${character.level}`}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAllLevels((v) => !v)}
              className="px-2.5 py-1 rounded-md border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] text-[11px] font-medium text-[#1C1917] dark:text-[#E2E8F0] hover:border-[#9B2C2C] cursor-pointer whitespace-nowrap"
            >
              {showAllLevels ? `Só até nv. ${character.level}` : 'Planejar 1–20'}
            </button>
          </div>

          <div className="overflow-y-auto slim-scroll divide-y divide-[#E5E2DA] dark:divide-[#232A37]">
            {/* Seção dedicada de Multiclasse quando houver classes secundárias */}
            {computed.isMulticlass && (
              <div className="bg-[#FAF5F5]/60 dark:bg-[#1B171B] divide-y divide-[#E5E2DA] dark:divide-[#262D3B]">
                <div className="px-4 py-2 flex items-center justify-between text-[11px] font-bold text-[#7F1D1D] dark:text-[#FCA5A5]">
                  <span className="inline-flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5" />
                    Classes de Multiclasse
                  </span>
                  <span className="font-mono text-[10px] font-medium">{classSummaryText}</span>
                </div>
                {effectiveClassEntries.slice(1).map((entry) => {
                  const mcCls = COMPENDIUM.classes.find((c) => c.id === entry.classId);
                  if (!mcCls) return null;
                  const mcSub = mcCls.subclasses.find((sc) => sc.id === entry.subclassId);
                  const fsLevels = mcCls.progression.filter(
                    (r) => r.level <= entry.level && r.fightingStyleChoice
                  );
                  const asiLevels = mcCls.progression.filter(
                    (r) => r.level <= entry.level && r.asiOrFeat
                  );
                  const epicLevels = mcCls.progression.filter(
                    (r) => r.level <= entry.level && r.epicBoonChoice
                  );
                  return (
                    <div key={entry.classId} className="divide-y divide-[#F0EDE6] dark:divide-[#232A37]">
                      <div className="px-4 py-2 bg-white/60 dark:bg-[#161A22]">
                        <div className="flex items-center justify-between text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                          <span>
                            {mcCls.name} (Nv. {entry.level})
                          </span>
                          <span className="font-mono text-[10px] text-[#57534E] dark:text-[#94A3B8]">
                            {entry.level}d{mcCls.hitDie}
                          </span>
                        </div>
                        <p className="text-[10px] text-[#57534E] dark:text-[#94A3B8] mt-0.5">
                          Ganhos: {formatMulticlassGainedProficiencies(entry.classId)}
                        </p>
                      </div>
                      {entry.level >= mcCls.subclassUnlockLevel && (
                        <SlotRow
                          label={`Subclasse (${mcCls.name})`}
                          value={mcSub?.name ?? null}
                          pending={!mcSub}
                          onClick={() => setPicker({ kind: 'mc_subclass', classId: entry.classId })}
                        />
                      )}
                      {fsLevels.map((r) => {
                        const slotId = `mc-${entry.classId}-fs-${r.level}`;
                        return (
                          <div key={slotId}>
                            <SlotRow
                              label={`Estilo de Luta (${mcCls.name} ${r.level})`}
                              value={getFeatSlotLabel(slotId)}
                              pending={!getFeatSlotLabel(slotId)}
                              onClick={() =>
                                setPicker({
                                  kind: 'feat_slot',
                                  slotId,
                                  sourceLabel: `Estilo de Luta — ${mcCls.name} ${r.level}`,
                                  levelAcquired: character.level,
                                  allowedCategories: ['Estilo de Luta'],
                                })
                              }
                            />
                            {renderFeatGrantSubRow(slotId, false)}
                          </div>
                        );
                      })}
                      {asiLevels.map((r) => {
                        const slotId = `mc-${entry.classId}-asi-${r.level}`;
                        const sel = character.featSelections.find((f) => f.slotId === slotId);
                        return (
                          <div key={slotId}>
                            <SlotRow
                              label={`Atributo/Talento (${mcCls.name} ${r.level})`}
                              value={getFeatSlotLabel(slotId)}
                              pending={!getFeatSlotLabel(slotId)}
                              onClick={() =>
                                setPicker({
                                  kind: 'feat_slot',
                                  slotId,
                                  sourceLabel: `Aumento de Atributo / Talento — ${mcCls.name} ${r.level}`,
                                  levelAcquired: character.level,
                                  allowedCategories: ['Geral', 'Origem', 'Estilo de Luta'],
                                })
                              }
                            />
                            {!sel?.isAsi && renderFeatGrantSubRow(slotId, false)}
                          </div>
                        );
                      })}
                      {epicLevels.map((r) => {
                        const slotId = `mc-${entry.classId}-epic-${r.level}`;
                        return (
                          <div key={slotId}>
                            <SlotRow
                              label={`Dádiva Épica (${mcCls.name} ${r.level})`}
                              value={getFeatSlotLabel(slotId)}
                              pending={!getFeatSlotLabel(slotId)}
                              onClick={() =>
                                setPicker({
                                  kind: 'feat_slot',
                                  slotId,
                                  sourceLabel: `Dádiva Épica — ${mcCls.name} ${r.level}`,
                                  levelAcquired: character.level,
                                  allowedCategories: ['Dádiva Épica', 'Geral'],
                                })
                              }
                            />
                            {renderFeatGrantSubRow(slotId, false)}
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            )}
            {visibleLevels.map((lvl) => {
              const isFuture = lvl > character.level;
              const isCurrent = lvl === character.level;
              const progRow = cls?.progression.find((r) => r.level === lvl);
              const featureChoicesAtLvl =
                cls?.features.filter(
                  (f) => (f.level ?? 1) === lvl && f.choiceKey && f.choiceOptions
                ) ?? [];

              return (
                <div
                  key={lvl}
                  className={isFuture ? 'opacity-55 hover:opacity-100 transition-opacity' : ''}
                >
                  {/* Cabeçalho do Nível */}
                  <div
                    className={`px-4 py-2 flex items-center justify-between text-[11px] font-semibold ${
                      isCurrent
                        ? 'bg-[#F9F0F0] dark:bg-[#2A191B] text-[#7F1D1D] dark:text-[#FCA5A5]'
                        : 'bg-[#FAF9F6] dark:bg-[#12161D] text-[#57534E] dark:text-[#94A3B8]'
                    }`}
                  >
                    <span className="font-mono inline-flex items-center gap-1.5">
                      {isFuture && <Lock className="w-3 h-3" />}
                      Nível {lvl}
                    </span>
                    {isFuture ? (
                      lvl === character.level + 1 ? (
                        <button
                          type="button"
                          onClick={handleLevelUp}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-[10px] font-semibold hover:bg-[#651717] cursor-pointer"
                        >
                          <TrendingUp className="w-3 h-3" />
                          Subir para nv. {lvl}
                        </button>
                      ) : (
                        <span className="text-[10px] font-normal">
                          Bloqueado · consulte
                        </span>
                      )
                    ) : isCurrent ? (
                      <span>Nível ativo</span>
                    ) : null}
                  </div>

                  {/* Slots clicáveis do Nível */}
                  <div className="divide-y divide-[#F0EDE6] dark:divide-[#1D2330]">
                    {lvl === 1 && (
                      <>
                        <SlotRow
                          label="1. Atributos"
                          value={`Base + Antec. (${
                            character.backgroundAbilities.mode === '2-1' ? '+2/+1' : '+1/+1/+1'
                          })`}
                          subValue={ABILITY_ORDER.map(
                            (k) => `${ABILITY_LABELS[k].short} ${computed.abilities[k]}`
                          ).join(' · ')}
                          onClick={() => setAbilityModalOpen(true)}
                        />
                        <SlotRow
                          label="2. Classe"
                          value={cls?.name}
                          onClick={() => setPicker({ kind: 'class' })}
                        />
                        <SlotRow
                          label={`Perícias Classe (${character.classSkillChoices.length}/${(cls?.skillChoiceCount ?? 2) + extraMcSkills})`}
                          value={
                            character.classSkillChoices.length > 0
                              ? character.classSkillChoices
                                  .map((sk) => COMPENDIUM.skills.find((d) => d.key === sk)?.label)
                                  .join(', ')
                              : null
                          }
                          pending={Boolean(
                            cls && character.classSkillChoices.length < cls.skillChoiceCount + extraMcSkills
                          )}
                          onClick={() => setPicker({ kind: 'class_skills' })}
                        />
                        {cls?.id === 'ladino' && (
                          <SlotRow
                            label="Especialização"
                            value={
                              character.expertiseSkills
                                .map((sk) => COMPENDIUM.skills.find((d) => d.key === sk)?.label)
                                .join(', ') || null
                            }
                            onClick={() => setPicker({ kind: 'expertise_skills' })}
                          />
                        )}
                        <SlotRow
                          label="3. Antecedente (Biog.)"
                          value={background?.name}
                          onClick={() => setPicker({ kind: 'background' })}
                        />
                        <SlotRow
                          label="Talento Origem (Ant.)"
                          value={getFeatSlotLabel('bg-origin')}
                          pending={!getFeatSlotLabel('bg-origin')}
                          onClick={() =>
                            setPicker({
                              kind: 'feat_slot',
                              slotId: 'bg-origin',
                              sourceLabel: `Antecedente (${background?.name ?? ''})`,
                              levelAcquired: 1,
                              allowedCategories: ['Origem'],
                            })
                          }
                        />
                        {renderFeatGrantSubRow('bg-origin', false)}
                        <SlotRow
                          label="4. Espécie (Raça)"
                          value={species?.name}
                          onClick={() => setPicker({ kind: 'species' })}
                        />
                        {species?.lineages && species.lineages.length > 0 && (
                          <SlotRow
                            label="Linhagem"
                            value={lineage?.name}
                            onClick={() => setPicker({ kind: 'lineage' })}
                          />
                        )}
                        {lineage?.allowsSpellcastingAbilityChoice && (
                          <SlotRow
                            label="Atributo Linhagem"
                            value={ABILITY_LABELS[character.lineageSpellcastingAbility ?? 'int'].full}
                            onClick={() => setPicker({ kind: 'lineage_ability' })}
                          />
                        )}
                        {species && species.sizes.length > 1 && (
                          <SlotRow
                            label="Tamanho"
                            value={character.chosenSize}
                            onClick={() => setPicker({ kind: 'size' })}
                          />
                        )}
                        {species?.extraOriginFeatCount ? (
                          <>
                            <SlotRow
                              label="Talento Origem (Esp.)"
                              value={getFeatSlotLabel('species-origin-1')}
                              pending={!getFeatSlotLabel('species-origin-1')}
                              onClick={() =>
                                setPicker({
                                  kind: 'feat_slot',
                                  slotId: 'species-origin-1',
                                  sourceLabel: `Espécie (${species.name})`,
                                  levelAcquired: 1,
                                  allowedCategories: ['Origem'],
                                })
                              }
                            />
                            {renderFeatGrantSubRow('species-origin-1', false)}
                          </>
                        ) : null}
                        {species?.extraSkillChoiceCount ? (
                          <SlotRow
                            label="Perícia Extra (Esp.)"
                            value={
                              character.speciesSkillChoices
                                .map((sk) => COMPENDIUM.skills.find((d) => d.key === sk)?.label)
                                .join(', ') || null
                            }
                            pending={character.speciesSkillChoices.length < species.extraSkillChoiceCount}
                            onClick={() => setPicker({ kind: 'species_skills' })}
                          />
                        ) : null}
                        <SlotRow
                          label="Idiomas"
                          value={character.languages.join(', ')}
                          onClick={() => setPicker({ kind: 'languages' })}
                        />
                        <SlotRow
                          label="5. Equipamentos"
                          value={`${character.equippedWeaponIds.length} armas · ${character.inventoryItems.length} itens`}
                          onClick={() => setTab('equipamento')}
                        />
                        {progRow?.weaponMasteries ? (
                          <SlotRow
                            label={`Maestrias (${character.masteryWeaponIds.length}/${progRow.weaponMasteries})`}
                            value={
                              character.masteryWeaponIds
                                .map((id) => COMPENDIUM.weapons.find((w) => w.id === id)?.name)
                                .filter(Boolean)
                                .join(', ') || null
                            }
                            onClick={() => setPicker({ kind: 'weapon_masteries' })}
                          />
                        ) : null}
                        {cls?.spellcasting && (
                          <SlotRow
                            label="6. Magias (Nível 1)"
                            value={`${character.selectedCantripIds.length} truq. · ${character.preparedSpellIds.length} prep.`}
                            onClick={() => setTab('magias')}
                          />
                        )}
                      </>
                    )}

                    {/* Escolhas de características de classe do nível */}
                    {featureChoicesAtLvl.map((feat) => (
                      <SlotRow
                        key={feat.id}
                        label={feat.choiceLabel ?? feat.name}
                        value={isFuture ? null : (character.featureChoices[feat.choiceKey!]?.[0] ?? null)}
                        pending={!isFuture && !character.featureChoices[feat.choiceKey!]?.[0]}
                        locked={isFuture}
                        onClick={() =>
                          setPicker({
                            kind: 'feature_choice',
                            choiceKey: feat.choiceKey!,
                            label: feat.choiceLabel ?? feat.name,
                            options: feat.choiceOptions!,
                            readOnly: isFuture,
                            lockLevel: lvl,
                          })
                        }
                      />
                    ))}

                    {progRow?.fightingStyleChoice && (
                      <SlotRow
                        label="Estilo de Luta"
                        value={isFuture ? null : getFeatSlotLabel(`class-fs-${lvl}`)}
                        pending={!isFuture && !getFeatSlotLabel(`class-fs-${lvl}`)}
                        locked={isFuture}
                        onClick={() =>
                          setPicker({
                            kind: 'feat_slot',
                            slotId: `class-fs-${lvl}`,
                            sourceLabel: `Estilo de Luta (Nível ${lvl})`,
                            levelAcquired: lvl,
                            allowedCategories: ['Estilo de Luta'],
                            readOnly: isFuture,
                            lockLevel: lvl,
                          })
                        }
                      />
                    )}

                    {progRow?.subclassChoice && (
                      <SlotRow
                        label="Subclasse"
                        value={isFuture ? null : (subclass?.name ?? null)}
                        pending={!isFuture && !subclass}
                        locked={isFuture}
                        onClick={() =>
                          setPicker({
                            kind: 'subclass',
                            readOnly: isFuture,
                            lockLevel: lvl,
                          })
                        }
                      />
                    )}

                    {progRow?.asiOrFeat && (() => {
                      const slotId = `class-asi-${lvl}`;
                      const sel = character.featSelections.find((f) => f.slotId === slotId);
                      return (
                        <div>
                          <SlotRow
                            label="Aumento / Talento"
                            value={isFuture ? null : getFeatSlotLabel(slotId)}
                            pending={!isFuture && !getFeatSlotLabel(slotId)}
                            locked={isFuture}
                            onClick={() =>
                              setPicker({
                                kind: 'feat_slot',
                                slotId,
                                sourceLabel: `Talento ou Atributo (Nível ${lvl})`,
                                levelAcquired: lvl,
                                allowedCategories: ['Geral', 'Origem', 'Estilo de Luta'],
                                readOnly: isFuture,
                                lockLevel: lvl,
                              })
                            }
                          />
                          {!isFuture && sel?.isAsi && (
                            <div className="px-4 pb-2.5 flex items-center gap-2 text-[11px]">
                              {[0, 1].map((idx) => (
                                <select
                                  key={idx}
                                  value={sel.asiIncreases?.[idx] ?? 'str'}
                                  aria-label={`Aumento +1 (${idx + 1}º)`}
                                  onChange={(e) => {
                                    const next = [...(sel.asiIncreases ?? ['str', 'str'])] as AbilityKey[];
                                    next[idx] = e.target.value as AbilityKey;
                                    onUpdateCharacter((p) => ({
                                      ...p,
                                      featSelections: p.featSelections.map((f) =>
                                        f.slotId === slotId ? { ...f, asiIncreases: next } : f
                                      ),
                                    }));
                                  }}
                                  className="px-2 py-1 rounded border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] text-[#1C1917] dark:text-[#F1F5F9]"
                                >
                                  {ABILITY_ORDER.map((ab) => (
                                    <option key={ab} value={ab}>
                                      +1 {ABILITY_LABELS[ab].short}
                                    </option>
                                  ))}
                                </select>
                              ))}
                            </div>
                          )}
                          {!isFuture && !sel?.isAsi && renderFeatGrantSubRow(slotId, isFuture)}
                        </div>
                      );
                    })()}

                    {progRow?.epicBoonChoice && (
                      <>
                        <SlotRow
                          label="Dádiva Épica"
                          value={isFuture ? null : getFeatSlotLabel(`class-epic-${lvl}`)}
                          pending={!isFuture && !getFeatSlotLabel(`class-epic-${lvl}`)}
                          locked={isFuture}
                          onClick={() =>
                            setPicker({
                              kind: 'feat_slot',
                              slotId: `class-epic-${lvl}`,
                              sourceLabel: `Dádiva Épica (Nível ${lvl})`,
                              levelAcquired: lvl,
                              allowedCategories: ['Dádiva Épica', 'Geral'],
                              readOnly: isFuture,
                              lockLevel: lvl,
                            })
                          }
                        />
                        {renderFeatGrantSubRow(`class-epic-${lvl}`, isFuture)}
                      </>
                    )}

                    {/* Recursos automáticos do nível */}
                    {progRow &&
                      progRow.features.length > 0 &&
                      progRow.features[0] !== '—' && (
                        <div className="px-4 py-2 text-[11px] text-[#57534E] dark:text-[#7C8AA0]">
                          Automático: {progRow.features.join(' · ')}
                        </div>
                      )}
                  </div>
                </div>
              );
            })}
          </div>
        </aside>

        {/* COLUNA DIREITA: FICHA VIVA EM ABAS (Pathbuilder 2e Tabs) */}
        <section
          className={`${
            mobileShowPlanner ? 'hidden lg:flex' : 'flex'
          } lg:col-span-7 bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl overflow-hidden flex-col`}
        >
          {/* Barra de Abas (desktop; no mobile/tablet a navegação fica apenas na barra inferior fixa) */}
          <div className="hidden lg:flex border-b border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] px-3 items-center gap-1 overflow-x-auto slim-scroll no-print">
            {SHEET_TABS.map((t) => {
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`px-3.5 py-3 text-xs font-semibold border-b-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'border-[#7F1D1D] dark:border-[#DC4C46] text-[#7F1D1D] dark:text-[#F87171]'
                      : 'border-transparent text-[#57534E] dark:text-[#94A3B8] hover:text-[#1C1917] dark:hover:text-white'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>

          <div className="p-5 space-y-6">
            {/* ABA 1: ATRIBUTOS & PERÍCIAS */}
            {tab === 'atributos' && (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 no-print">
                  <p className="text-xs text-[#57534E] dark:text-[#94A3B8]">
                    Clique em qualquer atributo, salvaguarda ou perícia para rolar.
                  </p>
                  <div className="flex items-center gap-1 p-0.5 rounded-md bg-[#EFEDE7] dark:bg-[#11151C] text-[11px]">
                    {(['normal', 'vantagem', 'desvantagem'] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setRollMode(m)}
                        className={`px-2.5 py-1 rounded capitalize cursor-pointer ${
                          rollMode === m
                            ? 'bg-white dark:bg-[#232A37] text-[#1C1917] dark:text-white font-medium shadow-sm'
                            : 'text-[#57534E] dark:text-[#94A3B8]'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 6 Atributos */}
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 tabular-nums">
                  {ABILITY_ORDER.map((k) => {
                    const mod = computed.abilityModifiers[k] - computed.exhaustionPenalty;
                    return (
                      <button
                        key={k}
                        type="button"
                        onClick={() => {
                          const cond = getConditionRollModifiers(computed, 'ability', { ability: k });
                          const adv = [
                            ...cond.advReasons,
                            ...(k === 'str' && isBarbarianRageActive ? ['Fúria'] : []),
                            ...(k === 'str' && isGoliathLargeActive ? ['Forma Grande'] : []),
                          ];
                          rollD20WithRules(`Teste de ${ABILITY_LABELS[k].full}`, mod, {
                            advReasons: adv,
                            disReasons: cond.disReasons,
                            autoFailReason: cond.autoFailReason,
                            situationalNote:
                              species?.id === 'golias' && k === 'str'
                                ? 'Porte Poderoso: Vantagem para encerrar Imobilizado.'
                                : undefined,
                          });
                        }}
                        className="p-3 rounded-lg border border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] hover:border-[#9B2C2C] dark:hover:border-[#DC4C46] text-center transition-colors cursor-pointer"
                      >
                        <span className="flex items-center justify-center gap-1 text-[10px] font-semibold text-[#57534E] dark:text-[#94A3B8]">
                          <span>{ABILITY_LABELS[k].short}</span>
                          <Dices className="w-2.5 h-2.5 opacity-50" aria-hidden="true" />
                        </span>
                        <span className="block font-mono text-xl font-bold text-[#7F1D1D] dark:text-[#F87171] my-0.5">
                          {formatModifier(mod)}
                        </span>
                        <span className="block font-mono text-xs text-[#1C1917] dark:text-[#CBD5E1]">
                          {computed.abilities[k]}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Salvaguardas + Perícias em grade compacta */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
                  <div className="sm:col-span-5 space-y-2">
                    <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9] border-b border-[#EFEDE7] dark:border-[#232A37] pb-1.5">
                      Salvaguardas
                    </h3>
                    <div className="space-y-0.5">
                      {ABILITY_ORDER.map((k) => {
                        const save = computed.savingThrows[k];
                        return (
                          <button
                            key={k}
                            type="button"
                            onClick={() => {
                              const cond = getConditionRollModifiers(computed, 'save', { ability: k });
                              rollD20WithRules(`Salvaguarda: ${ABILITY_LABELS[k].full}`, save.modifier, {
                                autoFailReason: cond.autoFailReason,
                                advReasons: [
                                  ...cond.advReasons,
                                  ...(k === 'str' && isBarbarianRageActive ? ['Fúria'] : []),
                                  ...(hasGnomeCunning && (k === 'int' || k === 'wis' || k === 'cha')
                                    ? ['Astúcia de Gnomo']
                                    : []),
                                ],
                                disReasons: cond.disReasons,
                                situationalNote:
                                  k === 'con' && species?.id === 'anao'
                                    ? 'Resistência a Toxinas: Vant. contra Envenenado.'
                                    : k === 'wis' && species?.id === 'elfo'
                                      ? 'Ancestralidade Feérica: Vant. contra Enfeitiçado.'
                                      : k === 'wis' && species?.id === 'halfling'
                                        ? 'Corajoso: Vant. contra Amedrontado.'
                                        : undefined,
                              });
                            }}
                            className="w-full px-2 py-1.5 rounded hover:bg-[#FAF9F6] dark:hover:bg-[#1C212C] flex items-center justify-between text-xs cursor-pointer"
                          >
                            <span className="flex items-center gap-2 text-[#1C1917] dark:text-[#E2E8F0]">
                              <span className="font-mono text-[#7F1D1D] dark:text-[#F87171]">
                                {save.proficient ? '●' : '○'}
                              </span>
                              {ABILITY_LABELS[k].full}
                            </span>
                            <span className="inline-flex items-center gap-1.5 font-mono font-semibold tabular-nums">
                              <span>{formatModifier(save.modifier)}</span>
                              <Dices className="w-3 h-3 text-[#78716C]/50 dark:text-[#64748B]/60" aria-hidden="true" />
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="pt-4 space-y-2">
                      <div className="flex items-center justify-between border-b border-[#EFEDE7] dark:border-[#232A37] pb-1.5">
                        <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                          Condições ativas
                        </h3>
                        <button
                          type="button"
                          onClick={() => setShowConditionPicker((v) => !v)}
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-[#7F1D1D] dark:text-[#F87171] hover:underline cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                          {showConditionPicker ? 'Fechar' : 'Condição'}
                        </button>
                      </div>
                      {(() => {
                        const activeConds = COMPENDIUM.conditions.filter(
                          (cond) =>
                            character.conditions.includes(cond.id) ||
                            (cond.isExhaustion && character.exhaustionLevel > 0)
                        );
                        const inactiveConds = COMPENDIUM.conditions.filter(
                          (cond) =>
                            !character.conditions.includes(cond.id) &&
                            !(cond.isExhaustion && character.exhaustionLevel > 0)
                        );
                        return (
                          <>
                            {activeConds.length === 0 ? (
                              <p className="text-[11px] text-[#78716C] dark:text-[#64748B]">
                                Nenhuma condição ativa.
                              </p>
                            ) : (
                              <div className="flex flex-wrap gap-1.5">
                                {activeConds.map((cond) => (
                                  <div
                                    key={cond.id}
                                    className="inline-flex items-center rounded bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-[11px] overflow-hidden"
                                  >
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setInspectedCondId((prev) =>
                                          prev === cond.id ? null : cond.id
                                        )
                                      }
                                      title="Ver efeitos"
                                      className="px-2 py-1 cursor-pointer hover:bg-black/10"
                                    >
                                      {cond.name}
                                      {cond.isExhaustion && character.exhaustionLevel > 0
                                        ? ` (${character.exhaustionLevel})`
                                        : ''}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => toggleCondition(cond.id)}
                                      aria-label={`Remover ${cond.name}`}
                                      title={`Remover ${cond.name}`}
                                      className="px-1.5 py-1 border-l border-white/20 hover:bg-black/20 cursor-pointer"
                                    >
                                      ×
                                    </button>
                                  </div>
                                ))}
                              </div>
                            )}

                            {showConditionPicker && (
                              <div className="p-2 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] flex flex-wrap gap-1.5">
                                {inactiveConds.length === 0 ? (
                                  <span className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                                    Todas as condições já estão ativas.
                                  </span>
                                ) : (
                                  inactiveConds.map((cond) => (
                                    <button
                                      key={cond.id}
                                      type="button"
                                      title={cond.summary}
                                      onClick={() => {
                                        toggleCondition(cond.id);
                                        setInspectedCondId(cond.id);
                                      }}
                                      className="px-2 py-1 rounded border text-[11px] bg-white dark:bg-[#161A22] text-[#57534E] dark:text-[#CBD5E1] border-[#E5E2DA] dark:border-[#262D3B] hover:border-[#9B2C2C] cursor-pointer"
                                    >
                                      + {cond.name}
                                    </button>
                                  ))
                                )}
                              </div>
                            )}
                          </>
                        );
                      })()}
                      {inspectedCondId && (() => {
                        const info = COMPENDIUM.conditions.find((c) => c.id === inspectedCondId);
                        if (!info) return null;
                        return (
                          <div className="p-2.5 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] text-[11px] space-y-1">
                            <div className="flex items-center justify-between">
                              <strong className="text-[#1C1917] dark:text-white">{info.name}</strong>
                              <button
                                type="button"
                                onClick={() => setInspectedCondId(null)}
                                className="text-[#78716C] hover:text-[#1C1917] dark:hover:text-white cursor-pointer"
                              >
                                ×
                              </button>
                            </div>
                            <p className="text-[#57534E] dark:text-[#CBD5E1]">{info.summary}</p>
                            {info.bullets && (
                              <ul className="space-y-0.5 text-[#57534E] dark:text-[#94A3B8]">
                                {info.bullets.map((b, i) => (
                                  <li key={i}>• {b}</li>
                                ))}
                              </ul>
                            )}
                          </div>
                        );
                      })()}
                    </div>

                    {/* Ferramentas Proficientes com Proveniência */}
                    {computed.toolProficiencies.length > 0 && (
                      <div className="pt-3 border-t border-[#EFEDE7] dark:border-[#232A37] space-y-1.5">
                        <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                          Ferramentas ({computed.toolProficiencies.length})
                        </h3>
                        <ul className="space-y-1 text-[11px]">
                          {computed.toolProficiencies.map((t) => (
                            <li
                              key={t.name}
                              title={`Fonte: ${t.sources.join(', ')}`}
                              className="flex flex-col text-[#1C1917] dark:text-[#E2E8F0]"
                            >
                              <span className="font-medium leading-tight">{t.name}</span>
                              <span className="text-[10px] text-[#78716C] dark:text-[#64748B]">
                                {t.sources.join(', ')}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="sm:col-span-7 space-y-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#EFEDE7] dark:border-[#232A37] pb-1.5">
                      <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                        Perícias (18)
                      </h3>
                      <span className="text-[10px] text-[#78716C] dark:text-[#94A3B8] font-mono">
                        ○ sem prof. · ● proficiente · ◆ especializ.
                      </span>
                    </div>
                    <div className="divide-y divide-[#F0EDE6] dark:divide-[#1D2330]">
                      {COMPENDIUM.skills.map((def) => {
                        const sk = computed.skills[def.key];
                        const srcs = computed.skillSources[def.key] ?? [];
                        const expSrcs = computed.expertiseSources[def.key] ?? [];
                        const tooltip =
                          srcs.length > 0
                            ? `${sk.expertise ? `Especialização (${expSrcs.join(', ')}) · ` : ''}Proficiência: ${srcs.join(', ')}`
                            : 'Sem proficiência';
                        return (
                          <button
                            key={def.key}
                            type="button"
                            title={tooltip}
                            onClick={() => {
                              const cond = getConditionRollModifiers(computed, 'skill', {
                                ability: def.ability,
                                skill: def.key,
                              });
                              const adv = [
                                ...cond.advReasons,
                                ...(def.ability === 'str' && isBarbarianRageActive ? ['Fúria'] : []),
                                ...(def.ability === 'str' && isGoliathLargeActive ? ['Forma Grande'] : []),
                              ];
                              const extraNotes = cond.notes.filter((n) => !n.startsWith('Exaustão '));
                              rollD20WithRules(`Perícia: ${def.label}`, sk.modifier, {
                                advReasons: adv,
                                disReasons: cond.disReasons,
                                autoFailReason: cond.autoFailReason,
                                situationalNote: extraNotes.length > 0 ? extraNotes.join(' · ') : undefined,
                              });
                            }}
                            className="w-full px-2 py-1.5 hover:bg-[#FAF9F6] dark:hover:bg-[#1C212C] flex items-center justify-between text-xs cursor-pointer"
                          >
                            <span className="flex items-center gap-2 text-[#1C1917] dark:text-[#E2E8F0] min-w-0">
                              <span
                                className="font-mono text-[#7F1D1D] dark:text-[#F87171] w-3 shrink-0"
                                title={sk.expertise ? 'Especialização' : sk.proficient ? 'Proficiente' : ''}
                              >
                                {sk.expertise ? '◆' : sk.proficient ? '●' : '○'}
                              </span>
                              <span className="truncate">{def.label}</span>
                              <span className="text-[11px] text-[#78716C] dark:text-[#64748B] shrink-0">
                                {ABILITY_LABELS[def.ability].short}
                              </span>
                              {srcs.length > 0 && (
                                <span className="hidden xl:inline text-[10px] text-[#78716C] dark:text-[#64748B] truncate">
                                  · {srcs.map((s) => s.replace(/^Talento \(|\)$|^Antecedente \(|^Classe \(|^Espécie \(/g, '')).join(', ')}
                                </span>
                              )}
                            </span>
                            <span className="inline-flex items-center gap-1.5 font-mono font-semibold tabular-nums shrink-0 ml-2">
                              <span>{formatModifier(sk.modifier)}</span>
                              <Dices className="w-3 h-3 text-[#78716C]/50 dark:text-[#64748B]/60" aria-hidden="true" />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* ABA 2: COMBATE */}
            {tab === 'combate' && (
              <div className="space-y-6">
                {/* Ajuste rápido de PV + Exaustão + Morte */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg border border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] space-y-3">
                    <div className="flex items-baseline justify-between">
                      <span className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                        Controle de PV
                      </span>
                      <span className="font-mono text-[11px] text-[#57534E] dark:text-[#94A3B8] tabular-nums">
                        DV: {remainingHitDice}/{character.level} d{computed.hitDie}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min={1}
                        value={hpDelta}
                        onChange={(e) => setHpDelta(e.target.value)}
                        aria-label="Valor de dano ou cura"
                        className="w-16 px-2 py-1.5 rounded border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] font-mono text-sm text-center"
                      />
                      <button
                        type="button"
                        onClick={() => applyHpChange(-(Number(hpDelta) || 1))}
                        className="flex-1 px-3 py-1.5 rounded bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-medium cursor-pointer"
                      >
                        Dano
                      </button>
                      <button
                        type="button"
                        onClick={() => applyHpChange(Number(hpDelta) || 1)}
                        className="flex-1 px-3 py-1.5 rounded bg-[#166534] dark:bg-[#15803D] text-white text-xs font-medium cursor-pointer"
                      >
                        Curar
                      </button>
                    </div>
                    <label className="flex items-center justify-between text-xs text-[#57534E] dark:text-[#94A3B8]">
                      <span>PV temporários</span>
                      <input
                        type="number"
                        min={0}
                        value={character.tempHp}
                        onChange={(e) =>
                          onUpdateCharacter((p) => ({
                            ...p,
                            tempHp: Math.max(0, Number(e.target.value) || 0),
                          }))
                        }
                        className="w-16 px-2 py-1 rounded border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] font-mono text-xs text-right"
                      />
                    </label>
                  </div>

                  <div className="p-4 rounded-lg border border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                          Exaustão 2024
                        </p>
                        <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                          {character.exhaustionLevel === 0
                            ? 'Sem penalidades'
                            : `−${computed.exhaustionPenalty} em Testes D20`}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setExhaustion(character.exhaustionLevel - 1)}
                          className="w-7 h-7 rounded border border-[#DCD7CD] dark:border-[#2B3342] font-mono text-sm cursor-pointer"
                        >
                          −
                        </button>
                        <span className="font-mono text-base font-bold w-5 text-center text-[#7F1D1D] dark:text-[#F87171]">
                          {character.exhaustionLevel}
                        </span>
                        <button
                          type="button"
                          onClick={() => setExhaustion(character.exhaustionLevel + 1)}
                          className="w-7 h-7 rounded border border-[#DCD7CD] dark:border-[#2B3342] font-mono text-sm cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-[#E5E2DA] dark:border-[#262D3B] space-y-2 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[#57534E] dark:text-[#94A3B8]">Salva:</span>
                          {[1, 2, 3].map((n) => (
                            <button
                              key={n}
                              type="button"
                              aria-label={`Sucesso ${n}`}
                              onClick={() =>
                                onUpdateCharacter((p) => ({
                                  ...p,
                                  deathSaves: {
                                    ...p.deathSaves,
                                    successes: p.deathSaves.successes === n ? n - 1 : n,
                                  },
                                }))
                              }
                              className={`w-3.5 h-3.5 rounded-full border cursor-pointer ${
                                character.deathSaves.successes >= n
                                  ? 'bg-[#16A34A] border-[#16A34A]'
                                  : 'border-[#94A3B8]'
                              }`}
                            />
                          ))}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[#57534E] dark:text-[#94A3B8]">Falha:</span>
                          {[1, 2, 3].map((n) => (
                            <button
                              key={n}
                              type="button"
                              aria-label={`Falha ${n}`}
                              onClick={() =>
                                onUpdateCharacter((p) => ({
                                  ...p,
                                  deathSaves: {
                                    ...p.deathSaves,
                                    failures: p.deathSaves.failures === n ? n - 1 : n,
                                  },
                                }))
                              }
                              className={`w-3.5 h-3.5 rounded-full border cursor-pointer ${
                                character.deathSaves.failures >= n
                                  ? 'bg-[#DC2626] border-[#DC2626]'
                                  : 'border-[#94A3B8]'
                              }`}
                            />
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={handleRollDeathSave}
                          title={hasDurable ? 'Resistente: Vantagem em Salvaguarda contra Morte' : 'Rolar d20 (1 = 2 falhas, 20 = +1 PV)'}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded border border-[#DCD7CD] dark:border-[#2B3342] text-[10px] font-semibold hover:border-[#9B2C2C] cursor-pointer"
                        >
                          <Dices className="w-3 h-3" />
                          Rolar Morte
                        </button>
                      </div>

                      {/* Concentração (Apêndice C p. 364–365) */}
                      <div className="pt-2 border-t border-[#E5E2DA] dark:border-[#262D3B] flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                          Concentração (dano):
                        </span>
                        <div className="flex items-center gap-1.5">
                          <input
                            type="number"
                            min={1}
                            value={concDamage}
                            onChange={(e) => setConcDamage(e.target.value)}
                            aria-label="Dano sofrido para teste de Concentração"
                            className="w-12 px-1.5 py-0.5 rounded border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] font-mono text-[11px] text-center"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const dmg = Math.max(0, Number(concDamage) || 0);
                              const dc = getConcentrationDc(dmg);
                              const cond = getConditionRollModifiers(computed, 'concentration');
                              const r = rollD20WithRules(
                                `Concentração (CD ${dc})`,
                                computed.savingThrows.con.modifier,
                                {
                                  autoFailReason: cond.autoFailReason,
                                  advReasons: [
                                    ...cond.advReasons,
                                    ...(hasWarCaster ? ['Conjurador Bélico'] : []),
                                  ],
                                  disReasons: cond.disReasons,
                                }
                              );
                              setRestNotice(
                                cond.autoFailReason
                                  ? `Concentração (CD ${dc}): ${cond.autoFailReason}`
                                  : `Concentração (CD ${dc}): resultado ${r.total} — ${
                                      r.total >= dc ? 'Manteve!' : 'Perdeu!'
                                    }`
                              );
                            }}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#FAF5F5] dark:bg-[#2A191B] text-[#7F1D1D] dark:text-[#FCA5A5] font-mono text-[10px] font-semibold cursor-pointer"
                          >
                            <Dices className="w-3 h-3" />
                            CD {getConcentrationDc(Number(concDamage) || 0)}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recursos da Classe, Espécie e Talentos (Todas as 12 Classes + 10 Espécies) */}
                {liveResources.length > 0 && (
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between border-b border-[#EFEDE7] dark:border-[#232A37] pb-1.5">
                      <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                        Recursos de Classe, Espécie e Talentos
                      </h3>
                      <span className="text-[10px] text-[#57534E] dark:text-[#94A3B8]">
                        Recuperação automática nos descansos
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {liveResources.map((res) => {
                        const spent = character.resourceUses?.[res.id] ?? 0;
                        const avail = res.max > 0 ? Math.max(0, res.max - spent) : 0;
                        const toggleActive = res.toggleKey
                          ? Boolean(character.activeToggles?.[res.toggleKey])
                          : false;
                        return (
                          <div
                            key={res.id}
                            className="p-3 rounded-lg border border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] space-y-2 text-xs"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <p className="font-bold text-[#1C1917] dark:text-[#F1F5F9] truncate">
                                  {res.label}
                                </p>
                                <span className="text-[10px] text-[#78716C] dark:text-[#94A3B8]">
                                  {res.group === 'classe'
                                    ? 'Classe'
                                    : res.group === 'especie'
                                      ? 'Espécie'
                                      : 'Talento'}{' '}
                                  · {res.recoverLabel}
                                </span>
                              </div>
                              {res.max > 0 && (
                                <div className="flex items-center gap-1 shrink-0 tabular-nums">
                                  <button
                                    type="button"
                                    disabled={avail <= 0}
                                    onClick={() => adjustResourceUse(res.id, res.max, 1)}
                                    className="w-6 h-6 rounded border border-[#DCD7CD] dark:border-[#2B3342] font-mono text-xs cursor-pointer disabled:opacity-35"
                                  >
                                    −
                                  </button>
                                  <span className="font-mono text-xs font-bold text-[#7F1D1D] dark:text-[#F87171] min-w-[38px] text-center">
                                    {avail}/{res.max}
                                  </span>
                                  <button
                                    type="button"
                                    disabled={spent <= 0}
                                    onClick={() => adjustResourceUse(res.id, res.max, -1)}
                                    className="w-6 h-6 rounded border border-[#DCD7CD] dark:border-[#2B3342] font-mono text-xs cursor-pointer disabled:opacity-35"
                                  >
                                    +
                                  </button>
                                </div>
                              )}
                            </div>

                            {res.note && (
                              <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8] leading-snug">
                                {res.note}
                              </p>
                            )}

                            {toggleActive && res.toggleEffectNote && (
                              <p className="text-[11px] text-[#15803D] dark:text-[#4ADE80] font-medium">
                                Ativo: {res.toggleEffectNote}
                              </p>
                            )}

                            <div className="flex flex-wrap items-center gap-1.5">
                              {res.toggleKey && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (toggleActive) {
                                      onUpdateCharacter((p) => ({
                                        ...p,
                                        activeToggles: {
                                          ...(p.activeToggles ?? {}),
                                          [res.toggleKey!]: false,
                                        },
                                      }));
                                    } else {
                                      if (res.max > 0 && avail <= 0) return;
                                      onUpdateCharacter((p) => ({
                                        ...p,
                                        activeToggles: {
                                          ...(p.activeToggles ?? {}),
                                          [res.toggleKey!]: true,
                                        },
                                        resourceUses:
                                          res.max > 0
                                            ? {
                                                ...(p.resourceUses ?? {}),
                                                [res.id]: spent + 1,
                                              }
                                            : p.resourceUses,
                                      }));
                                    }
                                  }}
                                  disabled={!toggleActive && res.max > 0 && avail <= 0}
                                  className={`px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                                    toggleActive
                                      ? 'bg-[#166534] dark:bg-[#15803D] text-white'
                                      : 'bg-[#7F1D1D] dark:bg-[#B8322E] text-white'
                                  }`}
                                >
                                  {toggleActive ? 'Encerrar' : `Ativar ${res.toggleLabel ?? ''}`}
                                </button>
                              )}

                              {res.actionKind === 'pool_heal' ? (
                                <>
                                  <input
                                    type="number"
                                    min={1}
                                    max={Math.max(1, avail)}
                                    value={poolHealAmount}
                                    onChange={(e) => setPoolHealAmount(e.target.value)}
                                    aria-label="Pontos de Imposição das Mãos"
                                    className="w-12 px-1.5 py-1 rounded border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] font-mono text-[11px] text-center"
                                  />
                                  <button
                                    type="button"
                                    disabled={avail <= 0}
                                    onClick={() => handleResourceAction(res)}
                                    className="px-2.5 py-1 rounded bg-[#166534] dark:bg-[#15803D] text-white text-[11px] font-semibold cursor-pointer disabled:opacity-40"
                                  >
                                    {res.actionLabel}
                                  </button>
                                </>
                              ) : res.actionLabel ? (
                                <button
                                  type="button"
                                  disabled={res.max > 0 && avail <= 0 && !res.toggleKey}
                                  onClick={() => handleResourceAction(res)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] text-[11px] font-semibold text-[#7F1D1D] dark:text-[#FCA5A5] hover:border-[#9B2C2C] cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                                >
                                  <Dices className="w-3 h-3" />
                                  {res.actionLabel}
                                </button>
                              ) : null}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Ataques */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between border-b border-[#EFEDE7] dark:border-[#232A37] pb-2">
                    <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                      Ataques e Maestrias de Arma
                    </h3>
                    <button
                      type="button"
                      onClick={() => setPicker({ kind: 'equip_weapons' })}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#7F1D1D] dark:text-[#F87171] hover:underline cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Equipar armas
                    </button>
                  </div>

                  {computed.weaponAttacks.length === 0 ? (
                    <p className="text-xs text-[#57534E] dark:text-[#94A3B8] py-4">
                      Nenhuma arma equipada. Clique em "Equipar armas" acima.
                    </p>
                  ) : (
                    <div className="divide-y divide-[#EFEDE7] dark:divide-[#232A37]">
                      {computed.weaponAttacks.map((atk) => (
                        <div key={atk.weapon.id} className="py-3 space-y-1">
                          <div className="flex items-center justify-between gap-3">
                            <div>
                              <p className="text-sm font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                                {atk.weapon.name}
                              </p>
                              <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                                {atk.damageType}
                                {atk.weapon.properties.length > 0
                                  ? ` · ${atk.weapon.properties.join(', ')}`
                                  : ''}
                              </p>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => {
                                  const cond = getConditionRollModifiers(computed, 'attack', {
                                    ability: atk.abilityUsed,
                                    heavyWeaponDisadvantage: atk.heavyWeaponDisadvantage,
                                  });
                                  const extraNotes = cond.notes.filter((n) => !n.startsWith('Exaustão '));
                                  rollD20WithRules(`Ataque: ${atk.weapon.name}`, atk.attackBonus, {
                                    advReasons: cond.advReasons,
                                    disReasons: cond.disReasons,
                                    autoFailReason: cond.autoFailReason,
                                    situationalNote: extraNotes.length > 0 ? extraNotes.join(' · ') : undefined,
                                  });
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-[#DCD7CD] dark:border-[#2B3342] font-mono text-xs font-bold hover:border-[#9B2C2C] cursor-pointer tabular-nums"
                              >
                                <Dices className="w-3 h-3" />
                                {formatModifier(atk.attackBonus)}
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  onRoll(rollDamageExpression(`Dano: ${atk.weapon.name}`, atk.damageDice, atk.damageBonus))
                                }
                                className="px-2.5 py-1.5 rounded bg-[#FAF5F5] dark:bg-[#2A191B] font-mono text-xs font-bold text-[#7F1D1D] dark:text-[#FCA5A5] cursor-pointer tabular-nums"
                              >
                                {atk.damageDice}
                                {atk.damageBonus === 0
                                  ? ''
                                  : atk.damageBonus > 0
                                    ? `+${atk.damageBonus}`
                                    : atk.damageBonus}
                              </button>
                              <button
                                type="button"
                                title="Rolar dano de Acerto Crítico (dobra apenas os dados, não o modificador)"
                                onClick={() =>
                                  onRoll(rollDamageExpression(`Dano: ${atk.weapon.name}`, atk.damageDice, atk.damageBonus, true))
                                }
                                className="px-2 py-1.5 rounded border border-[#FECACA] dark:border-[#5C2428] bg-[#FEF2F2] dark:bg-[#2A1518] font-mono text-[10px] font-bold text-[#991B1B] dark:text-[#FCA5A5] hover:bg-[#FEE2E2] dark:hover:bg-[#3B1D21] cursor-pointer"
                              >
                                ×2
                              </button>
                            </div>
                          </div>
                          {atk.heavyWeaponDisadvantage && (
                            <p className="text-[11px] text-[#B45309] dark:text-[#FBBF24]">
                              Arma Pesada: Desvantagem no ataque ({atk.weapon.ranged ? 'DES' : 'FOR'} abaixo de 13).
                            </p>
                          )}
                          {atk.rageBonusApplied && (
                            <p className="text-[11px] text-[#15803D] dark:text-[#4ADE80]">
                              Fúria aplicada: +{atk.rageBonusApplied} no dano corpo a corpo.
                            </p>
                          )}
                          {atk.isMastered && (
                            <p className="text-[11px] text-[#7F1D1D] dark:text-[#FCA5A5]">
                              <strong>Maestria ({atk.weapon.mastery}):</strong> {atk.masteryDescription}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Ataque Desarmado (Apêndice C p. 362 + Monge + Valentão de Taverna + Combate Desarmado) */}
                  {(() => {
                    const isMonk = cls?.id === 'monge';
                    const hasTavernBrawler = computed.activeFeats.some((f) => f.id === 'valentao-de-taverna');
                    const hasUnarmedStyle = computed.activeFeats.some((f) => f.id === 'combate-desarmado');
                    const unarmedAb: AbilityKey =
                      isMonk && computed.abilityModifiers.dex >= computed.abilityModifiers.str
                        ? 'dex'
                        : 'str';
                    const unarmedAtk =
                      computed.abilityModifiers[unarmedAb] +
                      computed.proficiencyBonus -
                      computed.exhaustionPenalty;
                    const unarmedDmgBonus =
                      computed.abilityModifiers[unarmedAb] +
                      (unarmedAb === 'str' ? computed.rageDamageBonus : 0);
                    const noGear = character.equippedWeaponIds.length === 0 && !character.hasShield;
                    const unarmedDieExpr = isMonk
                      ? `1d${getMartialArtsDieSides(character.level)}`
                      : hasUnarmedStyle
                        ? noGear
                          ? '1d8'
                          : '1d6'
                        : hasTavernBrawler
                          ? '1d4'
                          : null;
                    const shoveDc = 8 + computed.abilityModifiers.str + computed.proficiencyBonus;

                    return (
                      <div className="pt-2 border-t border-[#EFEDE7] dark:border-[#232A37] flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div>
                          <p className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                            Ataque Desarmado
                          </p>
                          <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                            Contundente · Empurrar/Imobilizar CD {shoveDc} (8 + FOR + BP)
                            {isMonk ? ' · Artes Marciais' : hasUnarmedStyle ? ' · Estilo Combate Desarmado' : hasTavernBrawler ? ' · Valentão de Taverna' : ''}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              const cond = getConditionRollModifiers(computed, 'attack', {
                                ability:
                                  isMonk && computed.abilityModifiers.dex > computed.abilityModifiers.str
                                    ? 'dex'
                                    : 'str',
                              });
                              const extraNotes = cond.notes.filter((n) => !n.startsWith('Exaustão '));
                              rollD20WithRules('Ataque Desarmado', unarmedAtk, {
                                advReasons: cond.advReasons,
                                disReasons: cond.disReasons,
                                autoFailReason: cond.autoFailReason,
                                situationalNote: extraNotes.length > 0 ? extraNotes.join(' · ') : undefined,
                              });
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-[#DCD7CD] dark:border-[#2B3342] font-mono text-xs font-bold hover:border-[#9B2C2C] cursor-pointer tabular-nums"
                          >
                            <Dices className="w-3 h-3" />
                            {formatModifier(unarmedAtk)}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (unarmedDieExpr) {
                                onRoll(rollDamageExpression('Dano: Ataque Desarmado', unarmedDieExpr, unarmedDmgBonus));
                              } else {
                                onRoll({
                                  id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                                  timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
                                  label: 'Dano: Ataque Desarmado',
                                  formula: `1+${unarmedDmgBonus}`,
                                  rolls: [],
                                  modifier: unarmedDmgBonus,
                                  total: Math.max(0, 1 + unarmedDmgBonus),
                                  detail: 'Dano Contundente fixo (1 + modif. FOR)',
                                });
                              }
                            }}
                            className="px-2.5 py-1.5 rounded bg-[#FAF5F5] dark:bg-[#2A191B] font-mono text-xs font-bold text-[#7F1D1D] dark:text-[#FCA5A5] cursor-pointer tabular-nums"
                          >
                            {unarmedDieExpr
                              ? `${unarmedDieExpr}${unarmedDmgBonus === 0 ? '' : unarmedDmgBonus > 0 ? `+${unarmedDmgBonus}` : unarmedDmgBonus}`
                              : `${Math.max(0, 1 + unarmedDmgBonus)} fixo`}
                          </button>
                          {unarmedDieExpr && (
                            <button
                              type="button"
                              onClick={() =>
                                onRoll(rollDamageExpression('Dano: Ataque Desarmado', unarmedDieExpr, unarmedDmgBonus, true))
                              }
                              className="px-2 py-1.5 rounded border border-[#FECACA] dark:border-[#5C2428] bg-[#FEF2F2] dark:bg-[#2A1518] font-mono text-[10px] font-bold text-[#991B1B] dark:text-[#FCA5A5] cursor-pointer"
                            >
                              ×2
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })()}
                </div>

                {/* Condições rápidas em Combate (somente ativas + botão + Condição) */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between border-b border-[#EFEDE7] dark:border-[#232A37] pb-1.5">
                    <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                      Condições em combate
                    </h3>
                    <button
                      type="button"
                      onClick={() => setShowCombatConditionPicker((v) => !v)}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[#7F1D1D] dark:text-[#F87171] hover:underline cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                      {showCombatConditionPicker ? 'Fechar' : 'Condição'}
                    </button>
                  </div>
                  {(() => {
                    const activeConds = COMPENDIUM.conditions.filter(
                      (cond) =>
                        character.conditions.includes(cond.id) ||
                        (cond.isExhaustion && character.exhaustionLevel > 0)
                    );
                    const inactiveConds = COMPENDIUM.conditions.filter(
                      (cond) =>
                        !character.conditions.includes(cond.id) &&
                        !(cond.isExhaustion && character.exhaustionLevel > 0)
                    );
                    return (
                      <>
                        {activeConds.length === 0 ? (
                          <p className="text-[11px] text-[#78716C] dark:text-[#64748B]">
                            Nenhuma condição ativa no momento.
                          </p>
                        ) : (
                          <div className="flex flex-wrap gap-1.5">
                            {activeConds.map((cond) => (
                              <button
                                key={cond.id}
                                type="button"
                                title={cond.summary}
                                onClick={() => toggleCondition(cond.id)}
                                className="px-2 py-1 rounded bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-[11px] cursor-pointer"
                              >
                                {cond.name}
                                {cond.isExhaustion && character.exhaustionLevel > 0
                                  ? ` (${character.exhaustionLevel})`
                                  : ''}{' '}
                                ×
                              </button>
                            ))}
                          </div>
                        )}
                        {showCombatConditionPicker && (
                          <div className="p-2 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] flex flex-wrap gap-1.5">
                            {inactiveConds.map((cond) => (
                              <button
                                key={cond.id}
                                type="button"
                                title={cond.summary}
                                onClick={() => toggleCondition(cond.id)}
                                className="px-2 py-1 rounded border text-[11px] bg-white dark:bg-[#161A22] text-[#57534E] dark:text-[#CBD5E1] border-[#E5E2DA] dark:border-[#262D3B] hover:border-[#9B2C2C] cursor-pointer"
                              >
                                + {cond.name}
                              </button>
                            ))}
                          </div>
                        )}
                      </>
                    );
                  })()}
                </div>

                {/* Referência de Manobras — Mestre de Batalha */}
                {cls?.id === 'guerreiro' && subclass?.id === 'mestre-de-batalha' && (
                  <div className="space-y-2 pt-2 border-t border-[#EFEDE7] dark:border-[#232A37]">
                    <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                      Manobras de Mestre de Batalha ({COMPENDIUM.manobras.length})
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                      {COMPENDIUM.manobras.map((m) => (
                        <div key={m.id} className="p-2 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B]">
                          <strong className="text-[#1C1917] dark:text-[#F1F5F9]">{m.name}:</strong>{' '}
                          <span className="text-[#57534E] dark:text-[#94A3B8]">{m.summary}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ABA 3: MAGIAS */}
            {tab === 'magias' && (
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
                      <div className="flex items-center justify-between border-b border-[#EFEDE7] dark:border-[#232A37] pb-1.5">
                        <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                          Truques ({character.selectedCantripIds.length}/{computed.spellcasting.maxCantrips})
                        </h3>
                        <button
                          type="button"
                          onClick={() => setPicker({ kind: 'cantrips' })}
                          className="text-xs font-medium text-[#7F1D1D] dark:text-[#F87171] hover:underline cursor-pointer"
                        >
                          + Escolher truques
                        </button>
                      </div>
                      <div className="divide-y divide-[#F0EDE6] dark:divide-[#1D2330]">
                        {character.selectedCantripIds.map((id) => {
                          const sp = (spellsCatalog ?? []).find((s) => s.id === id);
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
                              <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8] leading-relaxed">
                                {sp.summary}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Preparadas */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between border-b border-[#EFEDE7] dark:border-[#232A37] pb-1.5">
                        <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                          Preparadas ({character.preparedSpellIds.length}/{computed.spellcasting.maxPreparedSpells})
                        </h3>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setPicker({ kind: 'future_spells', readOnly: true })}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#92400E] dark:text-[#FCD34D] hover:underline cursor-pointer"
                          >
                            <Lock className="w-3 h-3" />
                            Consultar círculos futuros
                          </button>
                          <button
                            type="button"
                            onClick={() => setPicker({ kind: 'prepared_spells' })}
                            className="text-xs font-medium text-[#7F1D1D] dark:text-[#F87171] hover:underline cursor-pointer"
                          >
                            + Preparar magias
                          </button>
                        </div>
                      </div>
                      <div className="divide-y divide-[#F0EDE6] dark:divide-[#1D2330]">
                        {character.preparedSpellIds
                          .map((id) => (spellsCatalog ?? []).find((s) => s.id === id))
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
                                <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8] leading-relaxed">
                                  {sp.summary}
                                </p>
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
                    <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                      Magias de Linhagem ({lineage?.name ?? species?.name}) · {ABILITY_LABELS[computed.lineageSpells[0].ability].short} (CD {computed.lineageSpells[0].saveDc})
                    </h3>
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

                {/* Referência Feiticeiro: Feitiçaria Inata, PF, Metamagia, Criando Espaços, Magias de Subclasse e Tabelas */}
                {cls?.id === 'feiticeiro' && (() => {
                  const maxPF = character.level >= 2 ? character.level : 0;
                  const spentPF = Math.min(maxPF, character.spentSorceryPoints ?? 0);
                  const availablePF = Math.max(0, maxPF - spentPF);
                  const innateUsed = character.innateSorceryUsesUsed ?? 0;
                  const innateRemaining = Math.max(0, 2 - innateUsed);
                  const innateActive = Boolean(character.innateSorceryActive);
                  const canRestorePF = character.level >= 5 && !character.sorcerousRestorationUsed && spentPF > 0;
                  const restoreAmount = Math.floor(character.level / 2);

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
                    <div className="space-y-2">
                      <h3 className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                        Opções de Metamagia ({COMPENDIUM.sorcerer.metamagia.length})
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                        {COMPENDIUM.sorcerer.metamagia.map((mm) => (
                          <div key={mm.id} className="p-2 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B]">
                            <div className="flex justify-between font-semibold">
                              <span>{mm.name}</span>
                              <span className="font-mono text-[#7F1D1D] dark:text-[#F87171]">{mm.cost} PF</span>
                            </div>
                            <p className="text-[#57534E] dark:text-[#94A3B8] mt-0.5">{mm.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>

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

                {/* Referência Bruxo: Invocações Místicas */}
                {cls?.id === 'bruxo' && (
                  <div className="space-y-2 pt-3 border-t border-[#EFEDE7] dark:border-[#232A37] text-xs">
                    <h3 className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                      Invocações Místicas (Bruxo · {COMPENDIUM.invocacoes.length})
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] max-h-80 overflow-y-auto slim-scroll pr-1">
                      {COMPENDIUM.invocacoes.map((inv) => (
                        <div key={inv.id} className="p-2 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B]">
                          <strong className="text-[#1C1917] dark:text-[#F1F5F9]">{inv.name}</strong>
                          {inv.req && <span className="text-[10px] text-[#7F1D1D] dark:text-[#F87171] ml-1">({inv.req})</span>}
                          <p className="text-[#57534E] dark:text-[#94A3B8] mt-0.5">{inv.summary}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ABA 4: EQUIPAMENTO E INVENTÁRIO COMPLETO */}
            {tab === 'equipamento' && (
              <EquipmentTab
                character={character}
                computed={computed}
                onUpdateCharacter={onUpdateCharacter}
                onOpenEquipWeapons={() => setPicker({ kind: 'equip_weapons' })}
              />
            )}

            {/* ABA 5: TALENTOS & TRAÇOS */}
            {tab === 'talentos' && (
              <div className="space-y-5">
                {computed.activeFeats.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9] border-b border-[#EFEDE7] dark:border-[#232A37] pb-1.5">
                      Talentos ativos
                    </h3>
                    {computed.activeFeats.map((feat) => (
                      <div key={feat.id} className="space-y-1">
                        <p className="text-sm font-semibold text-[#7F1D1D] dark:text-[#F87171]">
                          {feat.name}{' '}
                          <span className="font-normal text-xs text-[#57534E] dark:text-[#94A3B8]">
                            ({feat.category})
                          </span>
                        </p>
                        <p className="text-xs text-[#57534E] dark:text-[#CBD5E1] leading-relaxed">
                          {feat.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9] border-b border-[#EFEDE7] dark:border-[#232A37] pb-1.5">
                    Características de espécie, classe e subclasse
                  </h3>
                  {computed.activeFeatures.map((f) => (
                    <div key={f.id} className="space-y-0.5">
                      <p className="text-xs font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                        {f.name}
                        {f.level ? ` (Nível ${f.level})` : ''}
                      </p>
                      <p className="text-xs text-[#57534E] dark:text-[#94A3B8] leading-relaxed">
                        {f.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ABA 6: NOTAS */}
            {tab === 'notas' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <label className="block space-y-1">
                    <span className="text-xs text-[#57534E] dark:text-[#94A3B8]">Jogador</span>
                    <input
                      type="text"
                      value={character.playerName}
                      onChange={(e) => onUpdateCharacter((p) => ({ ...p, playerName: e.target.value }))}
                      className="w-full px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-xs"
                    />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs text-[#57534E] dark:text-[#94A3B8]">Tendência</span>
                    <select
                      value={character.alignment}
                      onChange={(e) => onUpdateCharacter((p) => ({ ...p, alignment: e.target.value }))}
                      className="w-full px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-xs"
                    >
                      {COMPENDIUM.alignments.map((al) => (
                        <option key={al} value={al}>
                          {al}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs text-[#57534E] dark:text-[#94A3B8]">Modo de PV</span>
                    <select
                      value={character.hpMode}
                      onChange={(e) =>
                        onUpdateCharacter((p) => ({ ...p, hpMode: e.target.value as 'average' | 'manual' }))
                      }
                      className="w-full px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-xs"
                    >
                      <option value="average">Fixo médio</option>
                      <option value="manual">Manual</option>
                    </select>
                  </label>
                </div>

                <label className="block space-y-1">
                  <span className="text-xs text-[#57534E] dark:text-[#94A3B8]">História</span>
                  <textarea
                    rows={4}
                    value={character.backstory}
                    onChange={(e) => onUpdateCharacter((p) => ({ ...p, backstory: e.target.value }))}
                    className="w-full px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-xs resize-y"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs text-[#57534E] dark:text-[#94A3B8]">Anotações da sessão</span>
                  <textarea
                    rows={5}
                    value={character.notes}
                    onChange={(e) => onUpdateCharacter((p) => ({ ...p, notes: e.target.value }))}
                    className="w-full px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-xs resize-y"
                  />
                </label>

                <JournalAndAdjustments
                  character={character}
                  onUpdateCharacter={onUpdateCharacter}
                />
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Modal contextual de seleção (Pathbuilder 2e Choice Slot Picker) */}
      {modalConfig && (
        <ChoiceModal
          open
          title={modalConfig.title}
          subtitle={modalConfig.subtitle}
          items={modalConfig.items}
          selectedIds={modalConfig.selectedIds}
          multiSelect={modalConfig.multiSelect}
          maxSelect={modalConfig.maxSelect}
          showEligibilityFilter={modalConfig.showEligibilityFilter}
          readOnly={modalConfig.readOnly ?? (picker !== null && 'readOnly' in picker && Boolean(picker.readOnly))}
          readOnlyMessage={
            modalConfig.readOnlyMessage ??
            (picker !== null && 'lockLevel' in picker && picker.lockLevel
              ? `Modo consulta: disponível apenas ao atingir o nível ${picker.lockLevel}. Suba de nível para escolher.`
              : undefined)
          }
          onClose={() => setPicker(null)}
          onConfirm={modalConfig.onConfirm}
        />
      )}

      {/* Modal de escolhas derivadas do Talento (perícias, ferramentas, especialização, atributo) */}
      {picker?.kind === 'feat_grants' && (() => {
        const sel = character.featSelections.find((f) => f.slotId === picker.slotId);
        const feat = sel && !sel.isAsi ? COMPENDIUM.feats.find((f) => f.id === sel.featId) : undefined;
        if (!sel || !feat) return null;
        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-[2px]"
            role="dialog"
            aria-modal="true"
            aria-label={`Escolhas de ${feat.name}`}
            onClick={(e) => {
              if (e.target === e.currentTarget) setPicker(null);
            }}
          >
            <div className="w-full max-w-2xl max-h-[85vh] bg-white dark:bg-[#161A22] border border-[#D8D3C8] dark:border-[#2B3342] rounded-xl shadow-2xl flex flex-col overflow-hidden">
              <div className="px-5 py-4 border-b border-[#E5E2DA] dark:border-[#262D3B] flex items-center justify-between gap-4 shrink-0">
                <div>
                  <h2 className="text-base font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                    Configurar {feat.name}
                  </h2>
                  <p className="text-xs text-[#57534E] dark:text-[#94A3B8] mt-0.5">
                    As escolhas abaixo ficam vinculadas a este talento e são removidas automaticamente se ele for trocado.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPicker(null)}
                  aria-label="Fechar"
                  className="p-1.5 rounded-lg text-[#57534E] dark:text-[#94A3B8] hover:bg-[#EFEDE7] dark:hover:bg-[#232A37] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-5 overflow-y-auto slim-scroll">
                <FeatGrantPicker
                  feat={feat}
                  selection={sel}
                  computed={computed}
                  showAbilityChoice
                  onChange={(patch) =>
                    applySanitizedUpdate((p) => ({
                      ...p,
                      featSelections: p.featSelections.map((f) =>
                        f.slotId === sel.slotId ? { ...f, ...patch } : f
                      ),
                    }))
                  }
                />
              </div>
              <div className="px-5 py-3 border-t border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] flex justify-end shrink-0">
                <button
                  type="button"
                  onClick={() => setPicker(null)}
                  className="px-4 py-1.5 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-semibold hover:bg-[#651717] cursor-pointer"
                >
                  Concluir
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Modal de Atributos & Bônus +2/+1 */}
      <AbilityEditorModal
        open={abilityModalOpen}
        character={character}
        onUpdateCharacter={onUpdateCharacter}
        onClose={() => setAbilityModalOpen(false)}
      />

      {/* Modal guiado de Subida de Nível e Multiclasse */}
      <LevelUpModal
        open={levelUpModalOpen}
        character={character}
        computed={computed}
        onClose={() => setLevelUpModalOpen(false)}
        onConfirm={(nextChar, summaryMessage) => {
          const { levelUpHistory: prevHist = [], ...snapshotBase } = character;
          const entry: LevelUpSnapshot = {
            savedAt: new Date().toISOString(),
            fromLevel: character.level,
            toLevel: nextChar.level,
            summary: summaryMessage,
            snapshot: snapshotBase,
          };
          applySanitizedUpdate(() => ({
            ...nextChar,
            levelUpHistory: [entry, ...prevHist].slice(0, 5),
          }));
          setRestNotice(summaryMessage);
          setLevelUpModalOpen(false);
        }}
      />

      {/* Modal de Exportação em PDF (múltiplos modelos + Grimório) */}
      <PdfExportModal
        open={pdfModalOpen}
        character={character}
        computed={computed}
        onClose={() => setPdfModalOpen(false)}
        onExported={(msg) => setRestNotice(msg)}
      />

      {/* Modo Combate em tela cheia */}
      <CombatModeOverlay
        open={combatModeOpen}
        character={character}
        computed={computed}
        resources={liveResources}
        onClose={() => setCombatModeOpen(false)}
        onUpdateCharacter={onUpdateCharacter}
        onRollD20={rollD20WithRules}
        onRollDamage={(label, expr, bonus) => onRoll(rollDamageExpression(label, expr, bonus))}
        onToggleCondition={toggleCondition}
        onToggleSpellSlot={toggleSpellSlot}
        onTogglePactSlot={togglePactSpellSlot}
        onAdjustResource={(resId, delta, max) => adjustResourceUse(resId, max, delta)}
      />

      {/* Modal rápido de PV e Exaustão (D&D 2024) */}
      {hpModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-black/70 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Controle rápido de Pontos de Vida e Exaustão"
          onClick={(e) => {
            if (e.target === e.currentTarget) setHpModalOpen(false);
          }}
        >
          <div className="w-full sm:max-w-sm bg-white dark:bg-[#161A22] border border-[#D8D3C8] dark:border-[#2B3342] rounded-t-2xl sm:rounded-xl shadow-2xl overflow-hidden">
            <div className="px-4 py-3 border-b border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] flex items-center justify-between">
              <h2 className="text-sm font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                PV & Exaustão 2024
              </h2>
              <button
                type="button"
                onClick={() => setHpModalOpen(false)}
                aria-label="Fechar controle de PV"
                className="p-1 rounded text-[#57534E] dark:text-[#94A3B8] hover:bg-[#EFEDE7] dark:hover:bg-[#232A37] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 space-y-4">
              <div className="text-center space-y-1">
                <div className="flex items-baseline justify-center gap-1.5 font-mono tabular-nums">
                  <span className="text-3xl font-bold text-[#1C1917] dark:text-white">
                    {character.currentHp}
                  </span>
                  <span className="text-base text-[#57534E] dark:text-[#94A3B8]">
                    / {computed.maxHp}
                  </span>
                  {character.tempHp > 0 && (
                    <span className="text-sm font-semibold text-[#15803D] dark:text-[#4ADE80]">
                      +{character.tempHp} tmp
                    </span>
                  )}
                </div>
                <div className="h-2 w-full rounded-full bg-[#EFEDE7] dark:bg-[#232A37] overflow-hidden">
                  <div
                    className="h-full bg-[#7F1D1D] dark:bg-[#B8322E] transition-all"
                    style={{
                      width: `${Math.min(100, Math.max(0, (character.currentHp / Math.max(1, computed.maxHp)) * 100))}%`,
                    }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-[11px] font-semibold text-[#57534E] dark:text-[#94A3B8]">
                  Aplicar Dano ou Cura
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={1}
                    inputMode="numeric"
                    value={quickHpInput}
                    onChange={(e) => setQuickHpInput(e.target.value)}
                    className="w-20 px-2.5 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#11151C] text-sm font-mono text-center tabular-nums"
                  />
                  <button
                    type="button"
                    onClick={() => applyHpChange(-(Math.max(1, Math.floor(Number(quickHpInput) || 1))))}
                    className="flex-1 py-2 rounded-lg bg-[#991B1B] dark:bg-[#B8322E] text-white text-xs font-bold hover:opacity-90 cursor-pointer"
                  >
                    Dano
                  </button>
                  <button
                    type="button"
                    onClick={() => applyHpChange(Math.max(1, Math.floor(Number(quickHpInput) || 1)))}
                    className="flex-1 py-2 rounded-lg bg-[#15803D] text-white text-xs font-bold hover:opacity-90 cursor-pointer"
                  >
                    Cura
                  </button>
                </div>
                <div className="grid grid-cols-4 gap-1.5 font-mono text-xs">
                  {[-5, -1, 1, 5].map((step) => (
                    <button
                      key={step}
                      type="button"
                      onClick={() => applyHpChange(step)}
                      className="py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] hover:bg-[#FAF9F6] dark:hover:bg-[#232A37] cursor-pointer"
                    >
                      {step > 0 ? `+${step}` : step}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-[#EFEDE7] dark:border-[#232A37] space-y-2">
                <label className="block text-[11px] font-semibold text-[#57534E] dark:text-[#94A3B8]">
                  PV Temporário (atual: {character.tempHp})
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={0}
                    inputMode="numeric"
                    placeholder="Ex.: 8"
                    value={quickTempInput}
                    onChange={(e) => setQuickTempInput(e.target.value)}
                    className="flex-1 px-2.5 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#11151C] text-sm font-mono tabular-nums"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const val = Math.max(0, Math.floor(Number(quickTempInput) || 0));
                      onUpdateCharacter((p) => ({ ...p, tempHp: val }));
                    }}
                    className="px-3 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-semibold hover:bg-[#FAF9F6] dark:hover:bg-[#232A37] cursor-pointer"
                  >
                    Definir
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setQuickTempInput('');
                      onUpdateCharacter((p) => ({ ...p, tempHp: 0 }));
                    }}
                    className="px-2.5 py-1.5 rounded-lg text-xs text-[#57534E] dark:text-[#94A3B8] hover:underline cursor-pointer"
                  >
                    Zerar
                  </button>
                </div>
              </div>

              <div className="pt-3 border-t border-[#EFEDE7] dark:border-[#232A37] flex items-center justify-between gap-3">
                <div>
                  <span className="block text-[11px] font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                    Exaustão (D&D 2024)
                  </span>
                  <span className="text-[10px] font-mono text-[#57534E] dark:text-[#94A3B8]">
                    {character.exhaustionLevel === 0
                      ? 'Sem penalidade'
                      : `−${character.exhaustionLevel * 2} em Testes de D20${
                          character.exhaustionLevel >= 6 ? ' (Morte)' : ''
                        }`}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 font-mono">
                  <button
                    type="button"
                    disabled={character.exhaustionLevel <= 0}
                    onClick={() => setExhaustion(character.exhaustionLevel - 1)}
                    className="w-8 h-8 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-sm font-bold disabled:opacity-40 cursor-pointer"
                  >
                    −
                  </button>
                  <span className="w-7 text-center text-sm font-bold text-[#7F1D1D] dark:text-[#F87171]">
                    {character.exhaustionLevel}
                  </span>
                  <button
                    type="button"
                    disabled={character.exhaustionLevel >= 6}
                    onClick={() => setExhaustion(character.exhaustionLevel + 1)}
                    className="w-8 h-8 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-sm font-bold disabled:opacity-40 cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Confirmação para evitar redução acidental de nível */}
      {confirmLevelDownOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Confirmar redução de nível"
          onClick={(e) => {
            if (e.target === e.currentTarget) setConfirmLevelDownOpen(false);
          }}
        >
          <div className="w-full max-w-sm bg-white dark:bg-[#161A22] border border-[#D8D3C8] dark:border-[#2B3342] rounded-xl shadow-2xl p-5 space-y-4">
            <div className="space-y-1.5">
              <h2 className="text-base font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                Reduzir para o Nível {Math.max(1, character.level - 1)}?
              </h2>
              <p className="text-xs text-[#57534E] dark:text-[#94A3B8] leading-relaxed">
                O último nível adicionado será removido. Talentos, perícias ou magias exclusivos daquele nível serão limpos automaticamente.
              </p>
              {(character.levelUpHistory?.length ?? 0) > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    handleUndoLevelUp();
                    setConfirmLevelDownOpen(false);
                  }}
                  className="w-full px-3 py-2 rounded-lg border border-[#B45309]/40 bg-[#B45309]/10 text-xs font-semibold text-[#B45309] dark:text-[#FBBF24] hover:bg-[#B45309]/15 cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Undo2 className="w-3.5 h-3.5" />
                  Desfazer última subida (restaurar Nv. {character.levelUpHistory![0].fromLevel})
                </button>
              )}
            </div>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmLevelDownOpen(false)}
                className="px-3.5 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#FAF9F6] dark:hover:bg-[#232A37] cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => {
                  handleLevelDown();
                  setConfirmLevelDownOpen(false);
                }}
                className="px-3.5 py-2 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-bold hover:opacity-90 cursor-pointer"
              >
                Confirmar redução
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Barra inferior fixa para celular e tablet (acesso rápido com o polegar) */}
      <nav
        aria-label="Navegação rápida da ficha"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 no-print bg-[#F4F3EF]/95 dark:bg-[#0F1115]/95 backdrop-blur-sm border-t border-[#E2DED5] dark:border-[#232A37] px-1 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
      >
        <div className="grid grid-cols-7 gap-0.5 max-w-xl mx-auto">
          {[
            { id: 'atributos' as const, label: 'Atrib.', Icon: User },
            { id: 'combate' as const, label: 'Comb.', Icon: Swords },
            { id: 'magias' as const, label: 'Magia', Icon: BookOpen },
            { id: 'equipamento' as const, label: 'Equip.', Icon: Backpack },
            { id: 'talentos' as const, label: 'Talent.', Icon: Sparkles },
            { id: 'notas' as const, label: 'Notas', Icon: ScrollText },
          ].map(({ id, label, Icon }) => {
            const active = !mobileShowPlanner && tab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setMobileShowPlanner(false);
                  setTab(id);
                }}
                className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-lg text-[10px] font-medium cursor-pointer transition-colors ${
                  active
                    ? 'text-[#7F1D1D] dark:text-[#F87171] bg-[#FAF5F5] dark:bg-[#2A191B]'
                    : 'text-[#57534E] dark:text-[#94A3B8]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="truncate max-w-full">{label}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setMobileShowPlanner((v) => !v)}
            className={`relative flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-lg text-[10px] font-medium cursor-pointer transition-colors ${
              mobileShowPlanner
                ? 'text-[#7F1D1D] dark:text-[#F87171] bg-[#FAF5F5] dark:bg-[#2A191B]'
                : 'text-[#57534E] dark:text-[#94A3B8]'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span className="truncate max-w-full">Níveis</span>
            {pendingCount > 0 && (
              <span className="absolute top-1 right-2 w-2 h-2 rounded-full bg-[#B45309] dark:bg-[#FBBF24]" />
            )}
          </button>
        </div>
      </nav>
    </div>
  );
}

interface SlotRowProps {
  label: string;
  value?: string | null;
  subValue?: string;
  pending?: boolean;
  locked?: boolean;
  onClick: () => void;
}

function SlotRow({ label, value, subValue, pending, locked, onClick }: SlotRowProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full px-4 py-2.5 flex items-center justify-between gap-3 text-left hover:bg-[#FAF9F6] dark:hover:bg-[#1C212C] transition-colors cursor-pointer group"
    >
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-[11px] font-medium text-[#57534E] dark:text-[#94A3B8] shrink-0">
            {label}
          </span>
          <span
            className={`text-xs font-semibold truncate text-right inline-flex items-center gap-1 ${
              locked
                ? 'text-[#78716C] dark:text-[#64748B] font-normal'
                : pending
                  ? 'text-[#B45309] dark:text-[#FBBF24]'
                  : value
                    ? 'text-[#1C1917] dark:text-[#F1F5F9]'
                    : 'text-[#78716C] dark:text-[#64748B]'
            }`}
          >
            {locked ? (
              <>
                <Lock className="w-3 h-3 shrink-0" />
                Consultar
              </>
            ) : (
              value || 'Escolher...'
            )}
          </span>
        </div>
        {subValue && (
          <p className="font-mono text-[10px] text-[#78716C] dark:text-[#64748B] truncate mt-0.5 tabular-nums">
            {subValue}
          </p>
        )}
      </div>
      <ChevronRight className="w-3.5 h-3.5 text-[#A8A29E] dark:text-[#64748B] group-hover:text-[#7F1D1D] dark:group-hover:text-[#F87171] shrink-0" />
    </button>
  );
}
