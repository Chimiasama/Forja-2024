import { ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import type { SourceBookId } from '../data/sources';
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
  ComputedCharacter,
  FeatCategory,
  LevelUpSnapshot,
  RollLogEntry,
  SkillKey,
  Spell,
} from '../types/dnd2024';
import { COMPENDIUM } from '../data';
import { useThemeSkin } from '../utils/themeSkins';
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
  rollWeaponDamageWithExtras,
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
  getSpellSourceQuotas,
  replaceSourceSpellList,
  resolveSpellSourceSelections,
  spellMatchesQuota,
} from '../rules/spellSources';
import { getLanguageRequirements } from '../rules/languages';
import {
  WIZARD_SCHOLAR_SKILLS,
  getClassExpertiseGainAtLevel,
  getExpertiseRequirements,
} from '../rules/expertise';
import {
  CharacterResource,
  applyRestToResources,
  computeCharacterResources,
  getMartialArtsDieSides,
  recoverSpellSlotsByBudget,
} from '../rules/resources';
import { getActionableChoiceIssues } from '../rules/levelUpQueue';
import {
  getActiveClassChoices,
  getClassChoiceOptionTitle,
  validateClassChoiceSelection,
} from '../rules/classChoices';
import { getBackgroundToolChoiceSpec } from '../rules/backgroundChoices';
import { getActiveFeatChoiceDefs } from '../rules/featEffects';
import {
  formatMagicItemsSummary,
  getStartingTierGuidance,
  getTargetLevelProgress,
  rollStartingTierGold,
  shouldContinueTargetLevelQueue,
} from '../rules/higherLevelStart';
import {
  applyPlayLevelChange,
  getDisplayCharacter,
  getEffectivePlayLevel,
  isPlayingBelowPlannedLevel,
} from '../rules/levelProjection';
import { ChoiceModal, ChoiceOptionItem } from './ChoiceModal';
import { SpellSlotPickerModal } from './SpellSlotPickerModal';
import { AbilityEditorModal } from './AbilityEditorModal';
import { EquipmentTab } from './EquipmentTab';
import { FeatGrantPicker } from './FeatGrantPicker';
import { LevelUpModal } from './LevelUpModal';
import { RestModal } from './RestModal';
import { PdfExportModal } from './PdfExportModal';
import { useBackHandler } from '../hooks/useBackButton';
import { DiceTray } from './DiceTray';
import { NameGeneratorButton } from './NameGeneratorButton';
import { CombatModeOverlay } from './CombatModeOverlay';
import { SlotRow } from './planner/SlotRow';
import { SheetNotesTab } from './planner/SheetNotesTab';
import { SheetFeatsTab } from './planner/SheetFeatsTab';
import { SheetAttributesTab } from './planner/SheetAttributesTab';
import { SheetCombatTab } from './planner/SheetCombatTab';
import { SheetSpellsTab } from './planner/SheetSpellsTab';
import { SheetHeaderRibbon } from './planner/SheetHeaderRibbon';

type SheetTab = 'atributos' | 'combate' | 'magias' | 'equipamento' | 'talentos' | 'notas';

type ActivePicker =
  | null
  | { kind: 'species'; readOnly?: boolean; lockLevel?: number }
  | { kind: 'lineage'; readOnly?: boolean; lockLevel?: number }
  | { kind: 'lineage_ability'; readOnly?: boolean; lockLevel?: number }
  | { kind: 'size'; readOnly?: boolean; lockLevel?: number }
  | { kind: 'background'; readOnly?: boolean; lockLevel?: number }
  | { kind: 'bg_tool'; readOnly?: boolean; lockLevel?: number }
  | { kind: 'class'; readOnly?: boolean; lockLevel?: number }
  | { kind: 'subclass'; readOnly?: boolean; lockLevel?: number }
  | { kind: 'mc_subclass'; classId: string }
  | { kind: 'class_skills'; readOnly?: boolean; lockLevel?: number }
  | { kind: 'species_skills'; readOnly?: boolean; lockLevel?: number }
  | { kind: 'expertise_skills'; readOnly?: boolean; lockLevel?: number }
  | { kind: 'languages'; readOnly?: boolean; lockLevel?: number }
  | { kind: 'weapon_masteries'; readOnly?: boolean; lockLevel?: number }
  | { kind: 'equip_weapons'; readOnly?: boolean; lockLevel?: number }
  | { kind: 'cantrips'; sourceId?: string; readOnly?: boolean; lockLevel?: number }
  | { kind: 'prepared_spells'; sourceId?: string; readOnly?: boolean; lockLevel?: number }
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
      defKey?: string;
      label: string;
      subtitle?: string;
      options: string[];
      multiSelect?: boolean;
      maxSelect?: number;
      allowClear?: boolean;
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
  onOpenEditWizard?: () => void;
  enabledSources?: SourceBookId[];
  pdfRequestId?: number;
  undoLevelUpRequestId?: number;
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
  onOpenEditWizard,
  enabledSources,
  pdfRequestId,
  undoLevelUpRequestId,
}: PlannerWorkspaceProps) {
  const [tab, setTab] = useState<SheetTab>('atributos');
  const [showAllLevels, setShowAllLevels] = useState(true);
  const [picker, setPicker] = useState<ActivePicker>(null);
  const themeSkin = useThemeSkin();
  const [abilityModalOpen, setAbilityModalOpen] = useState(false);
  const [draftAsiIncreases, setDraftAsiIncreases] = useState<[AbilityKey, AbilityKey]>(['str', 'str']);
  const [draftFeatAbilities, setDraftFeatAbilities] = useState<Record<string, AbilityKey>>({});
  const [levelUpModalOpen, setLevelUpModalOpen] = useState(false);
  const [confirmLevelDownOpen, setConfirmLevelDownOpen] = useState(false);
  const [hpModalOpen, setHpModalOpen] = useState(false);
  const [quickHpInput, setQuickHpInput] = useState<string>('5');
  const [quickTempInput, setQuickTempInput] = useState<string>('');
  const [pdfModalOpen, setPdfModalOpen] = useState(false);
  const [combatModeOpen, setCombatModeOpen] = useState(false);
  const [mobileShowPlanner, setMobileShowPlanner] = useState(false);
  const [rollMode, setRollMode] = useState<'normal' | 'vantagem' | 'desvantagem'>('normal');
  const [restNotice, setRestNotice] = useState<string | null>(null);
  const [restModalMode, setRestModalMode] = useState<'curto' | 'longo' | null>(null);
  const [cleanupNotice, setCleanupNotice] = useState<string[] | null>(null);
  const [poolHealAmount, setPoolHealAmount] = useState<string>('5');
  const [spellsCatalog, setSpellsCatalog] = useState<Spell[] | null>(null);
  const [levelUpQueueActive, setLevelUpQueueActive] = useState(false);
  const [showSwapsPanel, setShowSwapsPanel] = useState(false);
  const queueJustConfirmedRef = useRef(false);
  const visitedIssueIdsRef = useRef<Set<string>>(new Set());
  const autoTargetStartedRef = useRef(false);
  const nameInputRef = useRef<HTMLInputElement>(null);

  // Navegação móvel: botão Voltar fecha painéis/modais ou retorna para a aba principal
  useBackHandler(confirmLevelDownOpen, () => setConfirmLevelDownOpen(false));
  useBackHandler(hpModalOpen, () => setHpModalOpen(false));
  useBackHandler(picker?.kind === 'feat_grants', () => {
    queueJustConfirmedRef.current = false;
    setLevelUpQueueActive(false);
    setPicker(null);
  });
  useBackHandler(mobileShowPlanner, () => setMobileShowPlanner(false));
  useBackHandler(!mobileShowPlanner && tab !== 'atributos', () => setTab('atributos'));

  useEffect(() => {
    if (!pdfRequestId) return;
    setPdfModalOpen(true);
  }, [pdfRequestId]);

  const lastUndoReqRef = useRef(undoLevelUpRequestId ?? 0);
  useEffect(() => {
    if (!undoLevelUpRequestId || undoLevelUpRequestId === lastUndoReqRef.current) return;
    lastUndoReqRef.current = undoLevelUpRequestId;
    handleUndoLevelUp();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [undoLevelUpRequestId]);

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
    } else if (initialIssueId === 'languages') {
      setMobileShowPlanner(true);
      setPicker({ kind: 'languages' });
    } else if (initialIssueId === 'expertise') {
      setMobileShowPlanner(true);
      setPicker({ kind: 'expertise_skills' });
    } else if (initialIssueId === 'class-skills') {
      setMobileShowPlanner(true);
      setPicker({ kind: 'class_skills' });
    } else if (initialIssueId === 'species-skills') {
      setMobileShowPlanner(true);
      setPicker({ kind: 'species_skills' });
    } else if (initialIssueId === 'mastery') {
      setMobileShowPlanner(true);
      setPicker({ kind: 'weapon_masteries' });
    } else if (initialIssueId === 'cantrips') {
      setTab('magias');
      setMobileShowPlanner(false);
      setPicker({ kind: 'cantrips' });
    } else if (initialIssueId === 'spells-missing' || initialIssueId === 'spells-over') {
      setTab('magias');
      setMobileShowPlanner(false);
      setPicker({ kind: 'prepared_spells' });
    } else if (initialIssueId.startsWith('subclass-')) {
      const targetClassId = initialIssueId.replace('subclass-', '');
      setMobileShowPlanner(true);
      if (targetClassId === character.classId) {
        setPicker({ kind: 'subclass' });
      } else {
        setPicker({ kind: 'mc_subclass', classId: targetClassId });
      }
    } else if (initialIssueId.startsWith('feat-')) {
      const slotId = initialIssueId.replace(/^feat-(?:grants?-|prereq-)?/, '');
      setMobileShowPlanner(true);
      if (initialIssueId.startsWith('feat-grant-') || initialIssueId.startsWith('feat-grants-')) {
        setPicker({ kind: 'feat_grants', slotId });
      } else {
        const slot = computeCharacter(character).requiredFeatSlots.find((s) => s.slotId === slotId);
        if (slot) {
          setPicker({
            kind: 'feat_slot',
            slotId: slot.slotId,
            sourceLabel: slot.sourceLabel,
            levelAcquired: slot.levelAcquired,
            allowedCategories: slot.allowedCategories,
          });
        } else {
          setTab('talentos');
          setMobileShowPlanner(false);
        }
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
  const effectivePlayLevel = getEffectivePlayLevel(character);
  const isPlayingBelowPlanned = isPlayingBelowPlannedLevel(character);
  const displayCharacter = useMemo(
    () => getDisplayCharacter(character, spellsCatalog ?? undefined),
    [character, spellsCatalog]
  );
  const displayComputed = useMemo(
    () => (displayCharacter === character ? computed : computeCharacter(displayCharacter)),
    [displayCharacter, character, computed]
  );
  const displayResources = useMemo(
    () =>
      displayCharacter === character
        ? liveResources
        : computeCharacterResources(displayCharacter, displayComputed),
    [displayCharacter, character, liveResources, displayComputed]
  );
  const species = COMPENDIUM.species.find((s) => s.id === character.speciesId);
  const lineage = species?.lineages?.find((l) => l.id === character.lineageId);
  const background = COMPENDIUM.backgrounds.find((b) => b.id === character.backgroundId);
  const cls = COMPENDIUM.classes.find((c) => c.id === character.classId);
  const subclass = cls?.subclasses.find((sc) => sc.id === character.subclassId);
  const displayCls = COMPENDIUM.classes.find((c) => c.id === displayCharacter.classId);
  const displaySubclass = displayCls?.subclasses.find((sc) => sc.id === displayCharacter.subclassId);
  const remainingHitDice = Math.max(0, displayCharacter.level - displayCharacter.spentHitDice);

  const pendingIssues = useMemo(
    () => computed.issues.filter((i) => i.severity === 'pendente'),
    [computed.issues]
  );
  const actionablePendingIssues = useMemo(
    () => getActionableChoiceIssues(computed.issues),
    [computed.issues]
  );
  const pendingCount = pendingIssues.length;
  const hasPendingSpellIssue = pendingIssues.some(
    (i) => i.id === 'cantrips' || i.id === 'spells-missing' || i.id === 'spells-over'
  );
  const langReq = useMemo(() => getLanguageRequirements(character), [character]);
  const expReq = useMemo(() => getExpertiseRequirements(character), [character]);
  const characterWithSources = useMemo(
    () => (enabledSources ? { ...character, enabledSources } : character),
    [character, enabledSources]
  );
  const activeClassChoices = useMemo(
    () => getActiveClassChoices(characterWithSources),
    [characterWithSources]
  );

  const openIssueTarget = (
    issueId: string,
    options?: {
      preserveTab?: boolean;
      requiredFeatSlots?: ComputedCharacter['requiredFeatSlots'];
      classIdOverride?: string;
    }
  ) => {
    const activeClassId = options?.classIdOverride ?? character.classId;
    const featSlots = options?.requiredFeatSlots ?? computed.requiredFeatSlots;
    if (issueId === 'name') {
      nameInputRef.current?.focus();
    } else if (issueId === 'species') {
      setPicker({ kind: 'species' });
    } else if (issueId === 'bg') {
      setPicker({ kind: 'background' });
    } else if (
      issueId === 'bg-abilities' ||
      issueId === 'point-buy' ||
      issueId === 'standard-array' ||
      issueId === 'pb-over' ||
      issueId === 'pb-left' ||
      issueId === 'std-invalid'
    ) {
      setAbilityModalOpen(true);
    } else if (issueId === 'class') {
      setPicker({ kind: 'class' });
    } else if (issueId === 'languages') {
      setPicker({ kind: 'languages' });
    } else if (issueId === 'expertise') {
      setPicker({ kind: 'expertise_skills' });
    } else if (issueId === 'class-skills') {
      setPicker({ kind: 'class_skills' });
    } else if (issueId === 'species-skills') {
      setPicker({ kind: 'species_skills' });
    } else if (issueId === 'mastery') {
      setPicker({ kind: 'weapon_masteries' });
    } else if (issueId === 'cantrips') {
      if (!options?.preserveTab) {
        setTab('magias');
        setMobileShowPlanner(false);
      }
      setPicker({ kind: 'cantrips' });
    } else if (issueId === 'spells-missing' || issueId === 'spells-over') {
      if (!options?.preserveTab) {
        setTab('magias');
        setMobileShowPlanner(false);
      }
      setPicker({ kind: 'prepared_spells' });
    } else if (issueId.startsWith('subclass-')) {
      const targetClassId = issueId.replace('subclass-', '');
      if (targetClassId === activeClassId) {
        setPicker({ kind: 'subclass' });
      } else {
        setPicker({ kind: 'mc_subclass', classId: targetClassId });
      }
    } else if (issueId.startsWith('feat-grant-')) {
      const slotId = issueId.replace('feat-grant-', '');
      setPicker({ kind: 'feat_grants', slotId });
    } else if (issueId.startsWith('feature-choice-')) {
      const choiceKey = issueId.replace('feature-choice-', '');
      const active = activeClassChoices.find((item) => item.def.key === choiceKey);
      if (active) {
        setPicker({
          kind: 'feature_choice',
          choiceKey: active.def.key,
          defKey: active.def.key,
          label: active.def.label,
          subtitle: active.def.swapNote,
          options: [],
          multiSelect: active.maxCount > 1,
          maxSelect: active.maxCount,
          allowClear: Boolean(active.isOptional),
        });
      }
    } else if (issueId.startsWith('feat-')) {
      const slotId = issueId.replace(/^feat-(?:prereq-)?/, '');
      const slot = featSlots.find((s) => s.slotId === slotId);
      if (slot) {
        setPicker({
          kind: 'feat_slot',
          slotId: slot.slotId,
          sourceLabel: slot.sourceLabel,
          levelAcquired: slot.levelAcquired,
          allowedCategories: slot.allowedCategories,
        });
      } else {
        setTab('talentos');
        setMobileShowPlanner(false);
      }
    }
  };

  const startPendingChoiceQueue = () => {
    const first = actionablePendingIssues[0] ?? pendingIssues[0];
    if (!first) return;
    visitedIssueIdsRef.current = new Set([first.id]);
    queueJustConfirmedRef.current = false;
    setLevelUpQueueActive(actionablePendingIssues.length > 0);
    openIssueTarget(first.id, { preserveTab: true });
  };

  useEffect(() => {
    if (!levelUpQueueActive || picker !== null || !queueJustConfirmedRef.current) return;
    const timer = window.setTimeout(() => {
      if (!queueJustConfirmedRef.current) return;
      queueJustConfirmedRef.current = false;
      const next = actionablePendingIssues.find(
        (iss) => !visitedIssueIdsRef.current.has(iss.id)
      );
      if (next) {
        visitedIssueIdsRef.current.add(next.id);
        openIssueTarget(next.id, { preserveTab: true });
      } else {
        setLevelUpQueueActive(false);
        if (actionablePendingIssues.length === 0) {
          if (shouldContinueTargetLevelQueue(character)) {
            setRestNotice(
              `Nível ${character.level} completo! Seguindo para o próximo nível rumo ao Nível ${character.targetLevel}.`
            );
            setLevelUpModalOpen(true);
          } else {
            setRestNotice(`Nível ${character.level} completo! Todas as escolhas foram aplicadas.`);
          }
        } else {
          setRestNotice(
            `Restam ${actionablePendingIssues.length} ${
              actionablePendingIssues.length === 1 ? 'escolha pendente' : 'escolhas pendentes'
            }. Use o aviso no topo da ficha quando quiser concluir.`
          );
        }
      }
    }, 60);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [levelUpQueueActive, picker, actionablePendingIssues, character.level, character.targetLevel]);

  // Ao chegar do assistente no Nível 1 com meta de nível > 1, inicia a subida guiada automaticamente
  useEffect(() => {
    if (autoTargetStartedRef.current) return;
    if (
      character.level === 1 &&
      shouldContinueTargetLevelQueue(character) &&
      pendingIssues.length === 0
    ) {
      autoTargetStartedRef.current = true;
      const t = window.setTimeout(() => {
        setLevelUpModalOpen(true);
      }, 120);
      return () => window.clearTimeout(t);
    }
  }, [character, pendingIssues.length]);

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
  const displayEffectiveClassEntries = useMemo(
    () => getEffectiveClassEntries(displayCharacter),
    [displayCharacter]
  );
  const displayClassSummaryText = useMemo(
    () => formatClassSummary(displayEffectiveClassEntries),
    [displayEffectiveClassEntries]
  );
  const displayHitDicePoolText = useMemo(
    () => formatHitDicePool(displayComputed.hitDicePool),
    [displayComputed.hitDicePool]
  );

  const visibleLevels = useMemo(() => {
    const maxLvl = showAllLevels ? 20 : character.level;
    return Array.from({ length: maxLvl }, (_, i) => i + 1);
  }, [showAllLevels, character.level]);

  const handleSetPlayLevel = (nextLevel: number) => {
    const built = character.level;
    const clamped = Math.max(1, Math.min(built, Math.floor(nextLevel || built)));
    onUpdateCharacter((p) => applyPlayLevelChange(p, clamped));
    setRestNotice(
      clamped < built
        ? `Exibindo ficha no Nível ${clamped} (planejada até Nível ${built}). Todas as escolhas futuras continuam salvas.`
        : `Exibindo ficha completa no Nível ${built}.`
    );
  };

  // Ações de Descanso e PV
  const applyHpChange = (delta: number) => {
    onUpdateCharacter((p) => {
      const capMaxHp = displayComputed.maxHp;
      const baseHp = Math.min(p.currentHp, capMaxHp);
      if (delta < 0) {
        let dmg = Math.abs(delta);
        const absorbed = Math.min(p.tempHp, dmg);
        dmg -= absorbed;
        return {
          ...p,
          tempHp: p.tempHp - absorbed,
          currentHp: Math.max(0, baseHp - dmg),
        };
      }
      return {
        ...p,
        currentHp: Math.min(capMaxHp, baseHp + delta),
      };
    });
  };

  const handleShortRest = (options?: {
    hitDiceToSpend?: number;
    useSorcerousRestoration?: boolean;
    useArcaneRecovery?: boolean;
    useNaturalRecovery?: boolean;
  }) => {
    const restResult = applyRestToResources(character, computed, 'curto');
    const requestedHd = options?.hitDiceToSpend ?? (remainingHitDice > 0 ? 1 : 0);
    const spendHd = Math.max(0, Math.min(remainingHitDice, requestedHd));
    let totalHealed = 0;

    if (spendHd > 0) {
      for (let i = 0; i < spendHd; i++) {
        const r = rollDice(
          `Descanso Curto (d${computed.hitDie})`,
          1,
          computed.hitDie,
          computed.abilityModifiers.con,
          'normal'
        );
        totalHealed += Math.max(1, r.total);
        onRoll(r);
      }
    }

    const entries = getEffectiveClassEntries(character);
    const sorcEntry = entries.find((e) => e.classId === 'feiticeiro');
    const sorcLvl = sorcEntry?.level ?? 0;
    const spentPF = character.spentSorceryPoints ?? 0;
    const restoreAmount = Math.floor(sorcLvl / 2);
    const applySorcerous =
      Boolean(options?.useSorcerousRestoration) &&
      sorcLvl >= 5 &&
      !character.sorcerousRestorationUsed &&
      spentPF > 0;
    const restoredPF = applySorcerous ? Math.min(spentPF, restoreAmount) : 0;

    let nextUsedSlots = restResult.resetSpellSlots ? {} : { ...character.usedSpellSlots };
    const recoveryNotes: string[] = [];
    let appliedArcane = false;
    let appliedNatural = false;

    const wizEntry = entries.find((e) => e.classId === 'mago');
    if (options?.useArcaneRecovery && wizEntry && !character.arcaneRecoveryUsed && !restResult.resetSpellSlots) {
      const budget = Math.ceil(wizEntry.level / 2);
      const res = recoverSpellSlotsByBudget(nextUsedSlots, budget, 5);
      nextUsedSlots = res.nextUsedSlots;
      appliedArcane = true;
      if (res.recovered.length > 0) {
        recoveryNotes.push(
          `Recuperação Arcana (${res.recovered.map((r) => `${r.count}×${r.circle}º`).join(', ')})`
        );
      }
    }

    const druidEntry = entries.find(
      (e) => e.classId === 'druida' && e.subclassId === 'circulo-da-terra' && e.level >= 6
    );
    if (options?.useNaturalRecovery && druidEntry && !character.naturalRecoveryUsed && !restResult.resetSpellSlots) {
      const budget = Math.ceil(druidEntry.level / 2);
      const res = recoverSpellSlotsByBudget(nextUsedSlots, budget, 5);
      nextUsedSlots = res.nextUsedSlots;
      appliedNatural = true;
      if (res.recovered.length > 0) {
        recoveryNotes.push(
          `Recuperação Natural (${res.recovered.map((r) => `${r.count}×${r.circle}º`).join(', ')})`
        );
      }
    }

    onUpdateCharacter((p) => ({
      ...p,
      spentHitDice: Math.min(p.level, p.spentHitDice + spendHd),
      currentHp: spendHd > 0 ? Math.min(computed.maxHp, p.currentHp + totalHealed) : p.currentHp,
      usedSpellSlots: nextUsedSlots,
      usedPactSpellSlots: computed.classLevels.some((e) => e.classId === 'bruxo')
        ? {}
        : p.usedPactSpellSlots,
      spentSorceryPoints: applySorcerous
        ? Math.max(0, (p.spentSorceryPoints ?? 0) - restoredPF)
        : p.spentSorceryPoints,
      sorcerousRestorationUsed: applySorcerous ? true : p.sorcerousRestorationUsed,
      arcaneRecoveryUsed: appliedArcane ? true : p.arcaneRecoveryUsed,
      naturalRecoveryUsed: appliedNatural ? true : p.naturalRecoveryUsed,
      resourceUses: restResult.resourceUses,
      activeToggles: restResult.activeToggles,
    }));

    const parts: string[] = [];
    if (spendHd > 0) parts.push(`+${totalHealed} PV (${spendHd}d${computed.hitDie} gasto${spendHd > 1 ? 's' : ''})`);
    else parts.push(remainingHitDice > 0 ? 'Nenhum Dado de Vida gasto' : 'Sem Dados de Vida restantes');
    if (restoredPF > 0) parts.push(`Restauração Feiticeira (+${restoredPF} PF)`);
    if (recoveryNotes.length > 0) parts.push(...recoveryNotes);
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
      action?: RollLogEntry['action'];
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
    if (options?.action) entry.action = options.action;
    onRoll(entry);
    return entry;
  };

  const handleLongRest = () => {
    const restResult = applyRestToResources(displayCharacter, displayComputed, 'longo');
    onUpdateCharacter((p) => ({
      ...p,
      currentHp: displayComputed.maxHp,
      tempHp: 0,
      spentHitDice: 0,
      usedSpellSlots: {},
      usedPactSpellSlots: {},
      extraSpellSlots: {},
      spentSorceryPoints: 0,
      innateSorceryActive: false,
      innateSorceryUsesUsed: 0,
      sorcerousRestorationUsed: false,
      arcaneRecoveryUsed: false,
      naturalRecoveryUsed: false,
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
      const consumesUse =
        res.max > 0 &&
        res.actionConsumesUse !== false &&
        !(res.toggleKey && res.actionKind === 'roll_dmg');
      if (consumesUse && avail <= 0) return;
      const r = rollDice(res.label, res.rollDiceCount, res.rollDieSides, res.rollModifier ?? 0, 'normal');
      onRoll(r);
      if (res.actionKind === 'heal_roll') {
        const healed = Math.max(1, r.total);
        applyHpChange(healed);
        setRestNotice(`${res.label}: +${healed} PV restaurados.`);
      }
      if (consumesUse) {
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

  // Sincroniza o rascunho de atributos (ASI / meio-talentos) sempre que um slot de talento é aberto
  useEffect(() => {
    if (picker?.kind !== 'feat_slot') return;
    const current = character.featSelections.find((f) => f.slotId === picker.slotId);
    if (current?.isAsi && current.asiIncreases && current.asiIncreases.length >= 2) {
      setDraftAsiIncreases([current.asiIncreases[0], current.asiIncreases[1]]);
    } else {
      // Escolhe por padrão o primeiro atributo abaixo de 20
      const firstOpen =
        ABILITY_ORDER.find((ab) => (computed.abilities[ab] ?? 10) < 20) ?? 'str';
      setDraftAsiIncreases([firstOpen, firstOpen]);
    }
    const nextFeatAbilities: Record<string, AbilityKey> = {};
    if (current && !current.isAsi && current.featId && current.chosenAbility) {
      nextFeatAbilities[current.featId] = current.chosenAbility;
    }
    setDraftFeatAbilities(nextFeatAbilities);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [picker?.kind, picker?.kind === 'feat_slot' ? picker.slotId : null]);

  // Configuração dinâmica do ChoiceModal estilo Pathbuilder 2e
  const modalConfig = useMemo<{
    title: string;
    subtitle?: string;
    items: ChoiceOptionItem[];
    selectedIds: string[];
    multiSelect?: boolean;
    maxSelect?: number;
    showEligibilityFilter?: boolean;
    allowClear?: boolean;
    hidePreview?: boolean;
    readOnly?: boolean;
    readOnlyMessage?: string;
    renderExpandedContent?: (item: ChoiceOptionItem, isSelected: boolean) => ReactNode;
    canConfirm?: (ids: string[]) => boolean;
    resolveEligibility?: (
      item: ChoiceOptionItem,
      draftIds: string[]
    ) => { eligible: boolean; ineligibleReason?: string };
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
            source: sp.source,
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
                lineageId: sp.lineageOptional ? undefined : sp.lineages?.[0]?.id,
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
          title: species?.lineageSectionLabel
            ? `${species.name} — ${species.lineageSectionLabel}`
            : `Escolher Linhagem (${species?.name ?? ''})`,
          selectedIds: character.lineageId ? [character.lineageId] : [],
          items: (species?.lineages ?? []).map((lin) => ({
            id: lin.id,
            title: lin.name,
            source: lin.source ?? species?.source,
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
              source: bg.source,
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

      case 'bg_tool': {
        const toolSpec = getBackgroundToolChoiceSpec(background);
        if (!toolSpec) return null;
        return {
          title: `Ferramenta do Antecedente (${background?.name ?? ''})`,
          subtitle: toolSpec.label,
          selectedIds: character.backgroundToolChoice ? [character.backgroundToolChoice] : [],
          allowClear: true,
          items: toolSpec.options.map((opt) => ({
            id: opt,
            title: opt,
            subtitle: toolSpec.label,
            description: `Define "${opt}" como sua proficiência de ferramenta do antecedente.`,
          })),
          onConfirm: ([id]) =>
            onUpdateCharacter((p) => ({
              ...p,
              backgroundToolChoice: id || undefined,
            })),
        };
      }

      case 'class':
        return {
          title: 'Escolher Classe',
          subtitle: 'Define Dado de Vida, salvaguardas, progressão 1–20 e conjuração.',
          selectedIds: [character.classId],
          items: COMPENDIUM.classes.map((c) => ({
            id: c.id,
            title: c.name,
            source: c.source,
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
            source: sc.source,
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
            source: sc.source,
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
          hidePreview: true,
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
          hidePreview: true,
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
        const req = getExpertiseRequirements(character);
        const maxExp = Math.max(req.maxExpertise, character.expertiseSkills.length);
        const scholarOnly = req.scholarOnly;
        const profList = Array.from(computed.skillProficiencies).filter(
          (sk) => !scholarOnly || WIZARD_SCHOLAR_SKILLS.includes(sk)
        );
        return {
          title: 'Especialização (Dobro da Proficiência)',
          subtitle: `Dobra o bônus de proficiência (+${computed.proficiencyBonus} → +${computed.proficiencyBonus * 2}) nas perícias escolhidas. ${req.sources.map((s) => `${s.label} (+${s.count})`).join(' · ') || 'Perícias'} · Limite: ${maxExp}.${req.hasScholar ? ' Acadêmico (Mago): apenas Arcanismo, História, Investigação, Medicina, Natureza ou Religião.' : ''}`,
          multiSelect: true,
          maxSelect: maxExp,
          hidePreview: true,
          selectedIds: character.expertiseSkills,
          items: profList.map((sk) => {
            const def = COMPENDIUM.skills.find((d) => d.key === sk)!;
            const isAlreadyExp = character.expertiseSkills.includes(sk);
            return {
              id: sk,
              title: def.label,
              subtitle: `${ABILITY_LABELS[def.ability].full}${WIZARD_SCHOLAR_SKILLS.includes(sk) && req.hasScholar ? ' · Acadêmico' : ''}`,
              metaRight: formatModifier(
                isAlreadyExp
                  ? computed.skills[sk].modifier
                  : computed.skills[sk].modifier + computed.proficiencyBonus
              ),
              description: '',
            };
          }),
          onConfirm: (ids) => onUpdateCharacter((p) => ({ ...p, expertiseSkills: ids as SkillKey[] })),
        };
      }

      case 'languages': {
        const req = getLanguageRequirements(character);
        return {
          title: 'Idiomas Conhecidos',
          subtitle: `Automáticos: ${req.autoGranted.join(', ')} · Escolha ${req.extraChoices} idioma(s)${req.classBonusNotes.length > 0 ? ` (${req.classBonusNotes.join('; ')})` : ''}.`,
          multiSelect: true,
          hidePreview: true,
          selectedIds: character.languages,
          items: [
            ...COMPENDIUM.commonLanguages.map((lang) => ({
              id: lang.name,
              title: lang.name,
              subtitle: `Origem: ${lang.origin}`,
              group: 'Idiomas Padrão',
              description: `Permite falar, ler e escrever em ${lang.name}.`,
            })),
            ...COMPENDIUM.rareLanguages.map((lang) => ({
              id: lang.name,
              title: lang.name,
              subtitle: `Origem: ${lang.origin}`,
              group: 'Idiomas Raros (aprovação do Mestre)',
              description: `Idioma raro (${lang.origin}). Confirme com o Mestre caso não seja concedido por classe.`,
            })),
          ],
          onConfirm: (ids) =>
            onUpdateCharacter((p) => ({
              ...p,
              languages: Array.from(new Set([...req.autoGranted, ...ids])),
            })),
        };
      }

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

      case 'cantrips':
      case 'prepared_spells':
        // Renderizado pelo SpellSlotPickerModal (mesmo formato de espaços da criação)
        return null;

      case 'feat_slot': {
        const current = character.featSelections.find((f) => f.slotId === picker.slotId);
        const allowAsi =
          picker.slotId.startsWith('class-asi-') || picker.slotId.includes('-asi-');

        // Atributos base sem o aumento deste próprio slot (para prévia antes -> depois exata)
        const baseWithoutThisSlot: Record<AbilityKey, number> = { ...computed.abilities };
        if (current?.isAsi && current.asiIncreases) {
          for (const ab of current.asiIncreases) {
            baseWithoutThisSlot[ab] = Math.max(1, (baseWithoutThisSlot[ab] ?? 10) - 1);
          }
        } else if (current && !current.isAsi && current.featId && current.chosenAbility) {
          const prevFeat = COMPENDIUM.feats.find((f) => f.id === current.featId);
          if (prevFeat?.abilityBonusOptions?.length) {
            baseWithoutThisSlot[current.chosenAbility] = Math.max(
              1,
              (baseWithoutThisSlot[current.chosenAbility] ?? 10) - (prevFeat.abilityBonusAmount ?? 1)
            );
          }
        }

        const featItems: ChoiceOptionItem[] = COMPENDIUM.feats
          .filter((f) => picker.allowedCategories.includes(f.category))
          .filter((f) => allowAsi || f.id !== 'aumento-no-valor-de-atributo')
          .map((f) => {
            const elig = isFeatEligible(
              f,
              character,
              computed.abilities,
              cls,
              allResolvedClassEntries,
              picker.slotId
            );
            return {
              id: f.id,
              title: f.name,
              source: f.source,
              subtitle: `${f.category}${f.prerequisiteText ? ` · ${f.prerequisiteText}` : ''}`,
              previewSummary: f.summary,
              description: f.summary,
              bullets: f.benefits,
              eligible: elig.eligible,
              ineligibleReason: elig.reason,
              searchTerms: f.aliases,
            };
          });

        const isAsiValid = (pair: [AbilityKey, AbilityKey]) => {
          const [a, b] = pair;
          if (a === b) return (baseWithoutThisSlot[a] ?? 10) + 2 <= 20;
          return (baseWithoutThisSlot[a] ?? 10) + 1 <= 20 && (baseWithoutThisSlot[b] ?? 10) + 1 <= 20;
        };

        const isSameMode = draftAsiIncreases[0] === draftAsiIncreases[1];

        return {
          title: picker.sourceLabel,
          subtitle: `Categorias permitidas: ${picker.allowedCategories.join(', ')}`,
          selectedIds: current?.isAsi
            ? ['aumento-no-valor-de-atributo']
            : current?.featId
              ? [current.featId]
              : [],
          showEligibilityFilter: true,
          allowClear: true,
          items: featItems,
          canConfirm: (ids) => {
            const id = ids[0];
            if (!id) return false;
            if (id === '__asi__' || id === 'aumento-no-valor-de-atributo') {
              return isAsiValid(draftAsiIncreases);
            }
            const feat = COMPENDIUM.feats.find((f) => f.id === id);
            if (!feat) return false;
            return isFeatEligible(
              feat,
              character,
              computed.abilities,
              cls,
              allResolvedClassEntries,
              picker.slotId
            ).eligible;
          },
          renderExpandedContent: (item) => {
            if (item.id === '__asi__' || item.id === 'aumento-no-valor-de-atributo') {
              return (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <button
                      type="button"
                      onClick={() => {
                        const first =
                          ABILITY_ORDER.find((ab) => baseWithoutThisSlot[ab] + 2 <= 20) ??
                          draftAsiIncreases[0];
                        setDraftAsiIncreases([first, first]);
                      }}
                      className={`px-2.5 py-1 rounded-md border font-medium cursor-pointer transition-colors ${
                        isSameMode
                          ? 'bg-[#7F1D1D] dark:bg-[#B8322E] text-white border-transparent'
                          : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#CBD5E1] hover:border-[#9B2C2C]'
                      }`}
                    >
                      +2 em um atributo
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const openTwo = ABILITY_ORDER.filter((ab) => baseWithoutThisSlot[ab] + 1 <= 20);
                        const a = openTwo[0] ?? 'str';
                        const b = openTwo[1] ?? a;
                        setDraftAsiIncreases([a, b]);
                      }}
                      className={`px-2.5 py-1 rounded-md border font-medium cursor-pointer transition-colors ${
                        !isSameMode
                          ? 'bg-[#7F1D1D] dark:bg-[#B8322E] text-white border-transparent'
                          : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#CBD5E1] hover:border-[#9B2C2C]'
                      }`}
                    >
                      +1 em dois atributos
                    </button>
                  </div>

                  {isSameMode ? (
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                      {ABILITY_ORDER.map((ab) => {
                        const base = baseWithoutThisSlot[ab] ?? 10;
                        const canAdd2 = base + 2 <= 20;
                        const active = draftAsiIncreases[0] === ab && draftAsiIncreases[1] === ab;
                        return (
                          <button
                            key={ab}
                            type="button"
                            disabled={!canAdd2}
                            onClick={() => setDraftAsiIncreases([ab, ab])}
                            className={`px-2 py-2 rounded-lg border text-center transition-colors ${
                              active
                                ? 'bg-[#F9F0F0] dark:bg-[#2A191B] border-[#7F1D1D] dark:border-[#DC4C46] text-[#7F1D1D] dark:text-[#FCA5A5] cursor-pointer'
                                : canAdd2
                                  ? 'border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#161A22] hover:border-[#9B2C2C] cursor-pointer'
                                  : 'border-[#E5E2DA] dark:border-[#232A37] opacity-40 cursor-not-allowed'
                            }`}
                          >
                            <span className="block text-[10px] font-bold">{ABILITY_LABELS[ab].short}</span>
                            <span className="block font-mono text-[11px] mt-0.5 tabular-nums">
                              {base} → {Math.min(20, base + 2)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                      {[0, 1].map((idx) => (
                        <label key={idx} className="space-y-1 block">
                          <span className="text-[11px] font-medium text-[#57534E] dark:text-[#94A3B8]">
                            {idx + 1}º atributo (+1)
                          </span>
                          <select
                            value={draftAsiIncreases[idx]}
                            onChange={(e) => {
                              const next: [AbilityKey, AbilityKey] = [
                                draftAsiIncreases[0],
                                draftAsiIncreases[1],
                              ];
                              next[idx] = e.target.value as AbilityKey;
                              setDraftAsiIncreases(next);
                            }}
                            className="w-full px-2.5 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] text-[#1C1917] dark:text-[#F1F5F9]"
                          >
                            {ABILITY_ORDER.map((ab) => {
                              const base = baseWithoutThisSlot[ab] ?? 10;
                              const otherAb = draftAsiIncreases[idx === 0 ? 1 : 0];
                              const extra = otherAb === ab ? 2 : 1;
                              const disabled = base + extra > 20;
                              return (
                                <option key={ab} value={ab} disabled={disabled}>
                                  {ABILITY_LABELS[ab].full} ({base} → {Math.min(20, base + extra)})
                                </option>
                              );
                            })}
                          </select>
                        </label>
                      ))}
                    </div>
                  )}

                  {!isAsiValid(draftAsiIncreases) && (
                    <p className="text-[11px] font-medium text-[#9A3412] dark:text-[#FBBF24]">
                      Escolha atributos que não ultrapassem o máximo de 20.
                    </p>
                  )}
                </div>
              );
            }

            const feat = COMPENDIUM.feats.find((f) => f.id === item.id);
            if (!feat?.abilityBonusOptions || feat.abilityBonusOptions.length === 0) return null;
            const bonus = feat.abilityBonusAmount ?? 1;
            const selectedAb =
              draftFeatAbilities[feat.id] ??
              (current && !current.isAsi && current.featId === feat.id
                ? current.chosenAbility
                : undefined) ??
              feat.abilityBonusOptions[0];

            return (
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                  Escolha o atributo para receber +{bonus}:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {feat.abilityBonusOptions.map((ab) => {
                    const base = baseWithoutThisSlot[ab] ?? 10;
                    const active = selectedAb === ab;
                    return (
                      <button
                        key={ab}
                        type="button"
                        onClick={() =>
                          setDraftFeatAbilities((prev) => ({ ...prev, [feat.id]: ab }))
                        }
                        className={`px-2.5 py-1.5 rounded-lg border text-xs font-medium cursor-pointer transition-colors ${
                          active
                            ? 'bg-[#7F1D1D] dark:bg-[#B8322E] text-white border-transparent'
                            : 'border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#161A22] text-[#1C1917] dark:text-[#CBD5E1] hover:border-[#9B2C2C]'
                        }`}
                      >
                        +{bonus} {ABILITY_LABELS[ab].short}{' '}
                        <span className="font-mono opacity-80">
                          ({base}→{Math.min(20, base + bonus)})
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          },
          onConfirm: ([id]) => {
            if (!id) {
              applySanitizedUpdate((p) => ({
                ...p,
                featSelections: p.featSelections.filter((f) => f.slotId !== picker.slotId),
              }));
              return;
            }
            const isAsiChoice = id === '__asi__' || id === 'aumento-no-valor-de-atributo';
            if (!isAsiChoice) {
              const feat = COMPENDIUM.feats.find((f) => f.id === id);
              if (
                !feat ||
                !isFeatEligible(
                  feat,
                  character,
                  computed.abilities,
                  cls,
                  allResolvedClassEntries,
                  picker.slotId
                ).eligible
              ) {
                return;
              }
            }
            applySanitizedUpdate((p) => {
              const others = p.featSelections.filter((f) => f.slotId !== picker.slotId);
              const built = buildFeatSelectionForSlot(
                picker.slotId,
                picker.sourceLabel,
                picker.levelAcquired,
                picker.allowedCategories,
                isAsiChoice ? '__asi__' : id,
                current
              );
              const finalSel = isAsiChoice
                ? { ...built, asiIncreases: [draftAsiIncreases[0], draftAsiIncreases[1]] as AbilityKey[] }
                : draftFeatAbilities[id]
                  ? { ...built, chosenAbility: draftFeatAbilities[id] }
                  : built;
              return {
                ...p,
                featSelections: [...others, finalSel],
              };
            });
            // Se o talento escolhido requer escolhas de perícias/ferramentas/especialização, abre o seletor imediatamente
            if (!isAsiChoice) {
              const spec = getFeatGrantSpec(id);
              if (spec?.mode) {
                const targetSlotId = picker.slotId;
                setTimeout(() => {
                  visitedIssueIdsRef.current.add(`feat-grant-${targetSlotId}`);
                  setPicker({ kind: 'feat_grants', slotId: targetSlotId });
                }, 0);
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
            .map((s) => {
              const comps = [
                s.components.v ? 'V' : null,
                s.components.s ? 'S' : null,
                s.components.m ? `M (${s.components.m})` : null,
              ].filter(Boolean).join(', ');
              return {
                id: s.id,
                title: s.name,
                source: s.source,
                group: `${s.level}º círculo`,
                subtitle: `${s.level}º círculo · ${s.school}${s.concentration ? ' · Conc.' : ''}${s.ritual ? ' · Ritual' : ''}`,
                metaRight: s.castingTime,
                description: s.description,
                bullets: [
                  `Tempo de conjuração: ${s.castingTime}`,
                  `Alcance: ${s.range}`,
                  `Componentes: ${comps || 'Nenhum'}`,
                  `Duração: ${s.duration}`,
                ],
                extraLine: s.higherLevels ? `Em círculos superiores: ${s.higherLevels}` : undefined,
              };
            }),
          onConfirm: () => {},
        };

      case 'feature_choice': {
        const active = picker.defKey
          ? activeClassChoices.find((item) => item.def.key === picker.defKey)
          : undefined;
        if (active) {
          const allOpts = active.def.options(active.classLevel, character);
          const staticItems: ChoiceOptionItem[] = allOpts.map((opt) => {
            const meetsLevel = !opt.minLevel || active.classLevel >= opt.minLevel;
            return {
              id: opt.id,
              title: opt.title,
              subtitle: opt.subtitle,
              description: opt.description,
              group: opt.group,
              metaRight: opt.metaRight,
              eligible: meetsLevel,
              ineligibleReason: !meetsLevel ? `Requer Nv. ${opt.minLevel}+` : undefined,
            };
          });
          const hasDynamicReqs = allOpts.some((o) => o.requiresIds && o.requiresIds.length > 0);
          return {
            title: active.def.label,
            subtitle: active.def.swapNote,
            selectedIds: active.selectedIds,
            multiSelect: active.maxCount > 1,
            maxSelect: active.maxCount,
            showEligibilityFilter: staticItems.some((i) => i.eligible === false),
            allowClear: Boolean(active.isOptional),
            items: staticItems,
            resolveEligibility: hasDynamicReqs
              ? (item, draftIds) => {
                  const baseOpt = allOpts.find((o) => o.id === item.id);
                  if (!baseOpt) return { eligible: true };
                  if (baseOpt.minLevel && active.classLevel < baseOpt.minLevel) {
                    return { eligible: false, ineligibleReason: `Requer Nv. ${baseOpt.minLevel}+` };
                  }
                  if (baseOpt.requiresIds && baseOpt.requiresIds.length > 0) {
                    const missing = baseOpt.requiresIds.filter((req) => !draftIds.includes(req));
                    if (missing.length > 0) {
                      const names = missing
                        .map((id) => allOpts.find((x) => x.id === id)?.title ?? id)
                        .join(', ');
                      return { eligible: false, ineligibleReason: `Requer: ${names}` };
                    }
                  }
                  return { eligible: true };
                }
              : undefined,
            canConfirm: (ids) =>
              validateClassChoiceSelection(active.def, active.classLevel, character, ids).length === 0,
            onConfirm: (ids) =>
              onUpdateCharacter((p) => {
                const nextChoices = { ...p.featureChoices, [active.def.key]: ids };
                // Se remover Pacto da Lâmina, limpa sub-escolha de tipo de dano
                if (active.def.key === 'bruxo_invocacoes' && !ids.includes('pacto-lamina')) {
                  delete nextChoices['bruxo_pacto_lamina_dano'];
                }
                return { ...p, featureChoices: nextChoices };
              }),
          };
        }
        return {
          title: picker.label,
          subtitle: picker.subtitle,
          selectedIds: character.featureChoices[picker.choiceKey] ?? [],
          multiSelect: picker.multiSelect,
          maxSelect: picker.maxSelect,
          allowClear: picker.allowClear,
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
    }
  }, [
    picker,
    character,
    species,
    background,
    cls,
    computed,
    onUpdateCharacter,
    draftAsiIncreases,
    draftFeatAbilities,
    allResolvedClassEntries,
    activeClassChoices,
  ]);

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
    const used = displayCharacter.usedSpellSlots[circle] ?? 0;
    const max = displayComputed.spellcasting.slots[circle] ?? 0;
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
    const used = displayCharacter.usedPactSpellSlots?.[circle] ?? 0;
    const max = displayComputed.spellcasting.pactSlots?.[circle] ?? 0;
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
      <SheetHeaderRibbon
        character={displayCharacter}
        computed={displayComputed}
        species={species}
        background={background}
        classSummaryText={displayClassSummaryText}
        hitDicePoolText={displayHitDicePoolText}
        rollLogs={rollLogs}
        diceTrayOpen={diceTrayOpen}
        onDiceTrayOpenChange={onDiceTrayOpenChange}
        prereqWarnings={prereqWarnings}
        cleanupNotice={cleanupNotice}
        restNotice={restNotice}
        nameInputRef={nameInputRef}
        onUpdateCharacter={onUpdateCharacter}
        onRoll={onRoll}
        onClearRolls={onClearRolls}
        rollD20WithRules={rollD20WithRules}
        onExportJson={onExportJson}
        onOpenLevelDown={() => setConfirmLevelDownOpen(true)}
        onLevelUp={handleLevelUp}
        onUndoLevelUp={handleUndoLevelUp}
        onOpenCombatMode={() => setCombatModeOpen(true)}
        onOpenEditWizard={onOpenEditWizard}
        onShortRest={() => setRestModalMode('curto')}
        onLongRest={() => setRestModalMode('longo')}
        onOpenPdfModal={() => setPdfModalOpen(true)}
        onOpenHpModal={() => {
          setQuickTempInput(displayCharacter.tempHp > 0 ? String(displayCharacter.tempHp) : '');
          setHpModalOpen(true);
        }}
        onDismissCleanupNotice={() => setCleanupNotice(null)}
        onDismissRestNotice={() => setRestNotice(null)}
        compactOnMobile={tab !== 'atributos'}
        plannedLevel={isPlayingBelowPlanned ? character.level : undefined}
        onSetPlayLevel={handleSetPlayLevel}
      />

      {isPlayingBelowPlanned && (
        <div className="no-print px-3.5 py-2.5 rounded-xl border border-[#B45309]/40 bg-[#FEF3C7]/70 dark:bg-[#2E2514] text-xs text-[#78350F] dark:text-[#FDE68A] flex flex-wrap items-center justify-between gap-2.5">
          <div className="min-w-0 space-y-0.5">
            <p className="font-bold">
              Nível em uso: {effectivePlayLevel} (planejado até o Nível {character.level})
            </p>
            <p className="text-[11px] opacity-90">
              A ficha, o modo combate e o PDF mostram apenas o Nível {effectivePlayLevel}. Todas as escolhas até o Nível {character.level} continuam salvas e editáveis no Planejador.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => handleSetPlayLevel(effectivePlayLevel + 1)}
              className="px-2.5 py-1.5 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-[11px] font-bold hover:opacity-90 cursor-pointer"
            >
              Avançar p/ Nv. {effectivePlayLevel + 1}
            </button>
            <button
              type="button"
              onClick={() => handleSetPlayLevel(character.level)}
              className="px-2.5 py-1.5 rounded-lg border border-[#B45309]/40 bg-white/80 dark:bg-[#161A22] text-[#78350F] dark:text-[#FDE68A] text-[11px] font-semibold hover:bg-white cursor-pointer"
            >
              Ver Nv. {character.level}
            </button>
          </div>
        </div>
      )}

      <RestModal
        open={restModalMode !== null}
        mode={restModalMode ?? 'curto'}
        character={displayCharacter}
        computed={displayComputed}
        remainingHitDice={remainingHitDice}
        isElf={species?.id === 'elfo'}
        onClose={() => setRestModalMode(null)}
        onConfirmShortRest={(opts) => handleShortRest(opts)}
        onConfirmLongRest={handleLongRest}
      />

      {/* Banner de criação guiada até meta de nível (pausa / retomada / ouro opcional PHB 2024) */}
      {(() => {
        const progress = getTargetLevelProgress(character);
        if (!progress.active) return null;
        const guidance = getStartingTierGuidance(progress.target);
        return (
          <div className="no-print px-3.5 py-2.5 rounded-xl border border-[#7F1D1D]/35 dark:border-[#DC4C46]/40 bg-[#F9F0F0] dark:bg-[#24181A] space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="min-w-0 flex-1 space-y-1">
                <p className="text-xs font-bold text-[#7F1D1D] dark:text-[#FCA5A5]">
                  Subida guiada — Nível {progress.current} de {progress.target} ({progress.remaining}{' '}
                  {progress.remaining === 1 ? 'nível restante' : 'níveis restantes'})
                </p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 max-w-[200px] h-1.5 rounded-full bg-[#E5E2DA] dark:bg-[#333C4D] overflow-hidden">
                    <div
                      className="h-full bg-[#7F1D1D] dark:bg-[#DC4C46] transition-all"
                      style={{ width: `${progress.percent}%` }}
                    />
                  </div>
                  <span className="font-mono text-[10px] text-[#57534E] dark:text-[#CBD5E1]">
                    {progress.percent}%
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    if (actionablePendingIssues.length > 0) {
                      startPendingChoiceQueue();
                    } else {
                      setLevelUpModalOpen(true);
                    }
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-semibold hover:bg-[#651717] cursor-pointer"
                >
                  <TrendingUp className="w-3.5 h-3.5" />
                  {actionablePendingIssues.length > 0
                    ? `Resolver Nv. ${progress.current}`
                    : `Continuar até Nv. ${progress.target}`}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateCharacter((p) => ({ ...p, targetLevel: undefined }))
                  }
                  className="px-2.5 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-[11px] font-medium text-[#57534E] dark:text-[#CBD5E1] hover:text-[#7F1D1D] cursor-pointer"
                >
                  Encerrar meta
                </button>
              </div>
            </div>
            {guidance.averageExtraGold > 0 && !character.startingTierGoldApplied && (
              <div className="pt-2 border-t border-[#7F1D1D]/15 dark:border-[#DC4C46]/25 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#57534E] dark:text-[#CBD5E1]">
                <span>
                  Opcional ({guidance.source} · {guidance.levelRangeLabel}):{' '}
                  <strong>{guidance.goldFormulaLabel}</strong> · Itens:{' '}
                  <strong>{formatMagicItemsSummary(guidance.magicItems)}</strong>
                </span>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateCharacter((p) => ({
                        ...p,
                        coins: { ...p.coins, gp: p.coins.gp + guidance.averageExtraGold },
                        startingTierGoldApplied: true,
                      }))
                    }
                    className="px-2 py-0.5 rounded border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] text-[10px] font-semibold cursor-pointer"
                  >
                    +{guidance.averageExtraGold.toLocaleString('pt-BR')} PO
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const { totalGp } = rollStartingTierGold(progress.target);
                      onUpdateCharacter((p) => ({
                        ...p,
                        coins: { ...p.coins, gp: p.coins.gp + totalGp },
                        startingTierGoldApplied: true,
                      }));
                    }}
                    className="px-2 py-0.5 rounded bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-[10px] font-semibold cursor-pointer"
                  >
                    Rolar 1d10 PO
                  </button>
                </div>
              </div>
            )}
          </div>
        );
      })()}

      {/* Aviso compacto no topo da ficha quando há escolhas pendentes (evita caçar aba no mobile) */}
      {pendingIssues.length > 0 && (
        <div className="no-print px-3.5 py-2.5 rounded-xl border border-[#B45309]/35 bg-[#FEF3C7]/60 dark:bg-[#2E2514]/65 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-start gap-2 min-w-0 flex-1">
            <AlertTriangle className="w-4 h-4 text-[#B45309] dark:text-[#FBBF24] shrink-0 mt-0.5" />
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#78350F] dark:text-[#FDE68A]">
                {pendingIssues.length === 1
                  ? `1 escolha pendente no nível ${character.level}`
                  : `${pendingIssues.length} escolhas pendentes no nível ${character.level}`}
              </p>
              <p className="text-[11px] text-[#92400E] dark:text-[#FCD34D] leading-snug">
                {pendingIssues[0].message}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={startPendingChoiceQueue}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#B45309] dark:bg-[#D97706] text-white text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer shrink-0"
          >
            Resolver agora
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* WORKSPACE DUPLO (Planejador 1–20 à esquerda | Ficha em Abas à direita) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* COLUNA ESQUERDA: PLANEJADOR NÍVEL A NÍVEL (estilo Pathbuilder 2e) */}
        <aside
          className={`${
            mobileShowPlanner ? 'flex' : 'hidden lg:flex'
          } lg:col-span-5 theme-card-framed-flush no-print bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl overflow-hidden flex-col lg:max-h-[calc(100vh-12rem)]`}
        >
          <div className="px-4 py-3 border-b border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] flex items-center justify-between gap-2 shrink-0">
            <div>
              <h2 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                Progressão nível a nível
              </h2>
              <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                {pendingCount === 0
                  ? `Planejado até o nível ${character.level} · completo`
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

          {character.level > 1 && (
            <div className="px-4 py-2.5 border-b border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF5F5]/65 dark:bg-[#1B171B] flex flex-wrap items-center justify-between gap-2 text-xs shrink-0">
              <div className="min-w-0">
                <span className="block text-[11px] font-bold text-[#7F1D1D] dark:text-[#FCA5A5]">
                  Nível em uso na ficha
                </span>
                <span className="text-[10px] text-[#57534E] dark:text-[#94A3B8]">
                  Você pode planejar até Nv. {character.level} e exibir só o nível atual.
                </span>
              </div>
              <select
                aria-label="Selecionar nível em uso na ficha"
                value={effectivePlayLevel}
                onChange={(e) => handleSetPlayLevel(Number(e.target.value) || character.level)}
                className="px-2.5 py-1 rounded-md border border-[#DCD7CD] dark:border-[#3B3340] bg-white dark:bg-[#161A22] font-mono text-xs font-bold text-[#7F1D1D] dark:text-[#FCA5A5] cursor-pointer"
              >
                {Array.from({ length: character.level }, (_, i) => i + 1).map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl === character.level ? `Nível ${lvl} (completo)` : `Nível ${lvl}`}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="overflow-y-auto slim-scroll divide-y divide-[#E5E2DA] dark:divide-[#232A37]">
            {/* Resumo clicável de TODAS as pendências atuais (magias novas ao subir nível, idiomas, especialização etc.) */}
            {pendingIssues.length > 0 && (
              <div className="p-3 bg-[#FEF3C7]/45 dark:bg-[#2E2514]/50 space-y-1.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#92400E] dark:text-[#FCD34D]">
                  Pendências para resolver ({pendingIssues.length})
                </p>
                <div className="space-y-1">
                  {pendingIssues.map((iss) => (
                    <button
                      key={iss.id}
                      type="button"
                      onClick={() => openIssueTarget(iss.id)}
                      className="w-full text-left flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-white/85 dark:bg-[#161A22]/85 border border-[#B45309]/25 text-[11px] text-[#78350F] dark:text-[#FDE68A] hover:border-[#B45309] transition-colors cursor-pointer"
                    >
                      <span className="min-w-0 leading-snug">{iss.message}</span>
                      <span className="font-semibold underline shrink-0">Abrir</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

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
                      {entry.classId === 'guerreiro' && entry.subclassId === 'campeao' && entry.level >= 7 && (
                        <SlotRow
                          label={`Estilo de Luta Extra (${mcCls.name} 7)`}
                          value={getFeatSlotLabel(`mc-${entry.classId}-fs-7`)}
                          pending={!getFeatSlotLabel(`mc-${entry.classId}-fs-7`)}
                          onClick={() =>
                            setPicker({
                              kind: 'feat_slot',
                              slotId: `mc-${entry.classId}-fs-7`,
                              sourceLabel: `Estilo de Luta Extra — Campeão (${mcCls.name} 7)`,
                              levelAcquired: character.level,
                              allowedCategories: ['Estilo de Luta'],
                            })
                          }
                        />
                      )}
                      {activeClassChoices
                        .filter((item) => item.def.classId === entry.classId)
                        .map((item) => {
                          const summary =
                            item.selectedIds.length > 0
                              ? item.selectedIds
                                  .map((id) =>
                                    getClassChoiceOptionTitle(item.def, item.classLevel, character, id)
                                  )
                                  .join(', ')
                              : null;
                          return (
                            <SlotRow
                              key={item.def.key}
                              label={`${item.def.shortLabel} (${item.selectedIds.length}/${item.maxCount})`}
                              value={summary}
                              pending={!item.isOptional && item.selectedIds.length < item.maxCount}
                              onClick={() =>
                                setPicker({
                                  kind: 'feature_choice',
                                  choiceKey: item.def.key,
                                  defKey: item.def.key,
                                  label: item.def.label,
                                  subtitle: item.def.swapNote,
                                  options: [],
                                  multiSelect: item.maxCount > 1,
                                  maxSelect: item.maxCount,
                                  allowClear: Boolean(item.isOptional),
                                })
                              }
                            />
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
              const classChoicesAtLvl = activeClassChoices.filter(
                (item) => item.def.classId === cls?.id && item.def.unlockLevel === lvl
              );
              const declarativeKeys = new Set(activeClassChoices.map((i) => i.def.key));
              const legacyFeatureChoicesAtLvl =
                cls?.features.filter(
                  (f) =>
                    (f.level ?? 1) === lvl &&
                    f.choiceKey &&
                    f.choiceOptions &&
                    !declarativeKeys.has(f.choiceKey)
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
                            label={`Especialização (${character.expertiseSkills.length}/${expReq.maxExpertise})`}
                            value={
                              character.expertiseSkills
                                .map((sk) => COMPENDIUM.skills.find((d) => d.key === sk)?.label)
                                .join(', ') || null
                            }
                            pending={expReq.missingChoices > 0}
                            onClick={() => setPicker({ kind: 'expertise_skills' })}
                          />
                        )}
                        <SlotRow
                          label="3. Antecedente"
                          value={background?.name}
                          onClick={() => setPicker({ kind: 'background' })}
                        />
                        {(() => {
                          const toolSpec = getBackgroundToolChoiceSpec(background);
                          if (!toolSpec) return null;
                          return (
                            <SlotRow
                              label="Ferramenta (Ant.)"
                              value={character.backgroundToolChoice ?? null}
                              pending={!character.backgroundToolChoice}
                              onClick={() => setPicker({ kind: 'bg_tool' })}
                            />
                          );
                        })()}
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
                          label={`Idiomas (${langReq.chosenExtra.length}/${langReq.extraChoices})`}
                          value={character.languages.join(', ')}
                          pending={langReq.missingChoices > 0}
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
                            label="6. Magias"
                            value={`${character.selectedCantripIds.length}/${computed.spellcasting.maxCantrips} truq. · ${character.preparedSpellIds.length}/${computed.spellcasting.maxPreparedSpells} prep.`}
                            pending={hasPendingSpellIssue}
                            onClick={() => setTab('magias')}
                          />
                        )}
                      </>
                    )}

                    {/* Especialização ganha neste nível (Ladino 6, Bardo 2/9, Guardião 2/9, Mago 2 Acadêmico) */}
                    {cls && lvl >= 2 && (() => {
                      const gain = getClassExpertiseGainAtLevel(cls.id, lvl);
                      if (!gain) return null;
                      return (
                        <SlotRow
                          label={gain.label}
                          value={
                            isFuture
                              ? null
                              : character.expertiseSkills.length > 0
                                ? `${character.expertiseSkills.length}/${expReq.maxExpertise} (${character.expertiseSkills
                                    .map((sk) => COMPENDIUM.skills.find((d) => d.key === sk)?.label)
                                    .join(', ')})`
                                : null
                          }
                          pending={!isFuture && expReq.missingChoices > 0}
                          locked={isFuture}
                          onClick={() => setPicker({ kind: 'expertise_skills', readOnly: isFuture, lockLevel: lvl })}
                        />
                      );
                    })()}

                    {/* Idiomas extras de Guardião Nível 2 (Explorador Hábil) */}
                    {cls?.id === 'guardiao' && lvl === 2 && (
                      <SlotRow
                        label="Explorador Hábil (+2 idiomas)"
                        value={isFuture ? null : `${langReq.chosenExtra.length}/${langReq.extraChoices} escolhidos`}
                        pending={!isFuture && langReq.missingChoices > 0}
                        locked={isFuture}
                        onClick={() => setPicker({ kind: 'languages', readOnly: isFuture, lockLevel: lvl })}
                      />
                    )}

                    {/* Escolhas declarativas de classe e subclasse do nível (2024) */}
                    {classChoicesAtLvl.map((item) => {
                      const summary =
                        item.selectedIds.length > 0
                          ? item.selectedIds
                              .map((id) =>
                                getClassChoiceOptionTitle(item.def, item.classLevel, character, id)
                              )
                              .join(', ')
                          : null;
                      return (
                        <SlotRow
                          key={item.def.key}
                          label={`${item.def.shortLabel} (${item.selectedIds.length}/${item.maxCount})`}
                          value={isFuture ? null : summary}
                          pending={
                            !isFuture &&
                            !item.isOptional &&
                            item.selectedIds.length < item.maxCount
                          }
                          locked={isFuture}
                          onClick={() =>
                            setPicker({
                              kind: 'feature_choice',
                              choiceKey: item.def.key,
                              defKey: item.def.key,
                              label: item.def.label,
                              subtitle: item.def.swapNote,
                              options: [],
                              multiSelect: item.maxCount > 1,
                              maxSelect: item.maxCount,
                              allowClear: Boolean(item.isOptional),
                              readOnly: isFuture,
                              lockLevel: lvl,
                            })
                          }
                        />
                      );
                    })}

                    {/* Escolhas legadas (caso alguma classe não declarativa tenha choiceKey) */}
                    {legacyFeatureChoicesAtLvl.map((feat) => (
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

                    {(progRow?.fightingStyleChoice ||
                      (cls?.id === 'guerreiro' && subclass?.id === 'campeao' && lvl === 7)) && (
                      <SlotRow
                        label={
                          cls?.id === 'guerreiro' && subclass?.id === 'campeao' && lvl === 7
                            ? 'Estilo de Luta (Campeão)'
                            : 'Estilo de Luta'
                        }
                        value={isFuture ? null : getFeatSlotLabel(`class-fs-${lvl}`)}
                        pending={!isFuture && !getFeatSlotLabel(`class-fs-${lvl}`)}
                        locked={isFuture}
                        onClick={() =>
                          setPicker({
                            kind: 'feat_slot',
                            slotId: `class-fs-${lvl}`,
                            sourceLabel:
                              cls?.id === 'guerreiro' && subclass?.id === 'campeao' && lvl === 7
                                ? 'Estilo de Luta Extra (Campeão · Nível 7)'
                                : `Estilo de Luta (Nível ${lvl})`,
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
          } lg:col-span-7 theme-sheet-card ${themeSkin?.cardFrame ? 'theme-card-framed-sheet' : ''} relative bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl overflow-visible flex-col ${
            themeSkin ? 'pb-20 sm:pb-24' : ''
          }`}
        >
          {/* Barra de Abas (desktop; no mobile/tablet a navegação fica apenas na barra inferior fixa) */}
          <div className="hidden lg:flex rounded-t-[10px] border-b border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] px-3 items-center gap-1 overflow-x-auto slim-scroll no-print">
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

          {/* Painel unificado de Trocas Disponíveis (Descanso / Nível) & Escolhas de Talentos */}
          {(() => {
            const activeClassSwaps = getActiveClassChoices(character).filter(
              (item) => item.def.swapRule !== 'fixed'
            );
            const activeFeatDefs = getActiveFeatChoiceDefs(character, computed.activeFeats ?? []);
            const shortChoices = activeClassSwaps.filter(
              (i) => i.def.swapRule === 'rest_short_long'
            );
            const longChoices = activeClassSwaps.filter((i) => i.def.swapRule === 'rest_long');
            const levelChoices = activeClassSwaps.filter(
              (i) => i.def.swapRule === 'level' || i.def.swapRule === 'new_option'
            );
            const totalCount = activeClassSwaps.length + activeFeatDefs.length;
            if (totalCount === 0) return null;
            return (
              <div className="border-b border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] px-4 py-2 no-print">
                <button
                  type="button"
                  onClick={() => setShowSwapsPanel((v) => !v)}
                  className="w-full flex items-center justify-between text-[11px] font-semibold text-[#57534E] dark:text-[#CBD5E1] hover:text-[#1C1917] dark:hover:text-white cursor-pointer"
                >
                  <span>
                    Trocas por Descanso / Nível & Talentos ({totalCount})
                  </span>
                  <span className="font-mono text-[10px] text-[#7F1D1D] dark:text-[#FCA5A5]">
                    {showSwapsPanel ? 'Ocultar' : 'Abrir'}
                  </span>
                </button>
                {showSwapsPanel && (
                  <div className="mt-2.5 pt-2.5 border-t border-[#E5E2DA] dark:border-[#262D3B] space-y-2.5 text-[11px]">
                    {[
                      { title: 'Descanso Curto / Longo', items: shortChoices },
                      { title: 'Descanso Longo', items: longChoices },
                      { title: 'Subida de Nível', items: levelChoices },
                    ].map(
                      (grp) =>
                        grp.items.length > 0 && (
                          <div key={grp.title} className="space-y-1">
                            <span className="block text-[10px] uppercase tracking-wider font-bold text-[#78716C] dark:text-[#94A3B8]">
                              {grp.title}
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {grp.items.map((item) => (
                                <button
                                  key={item.def.key}
                                  type="button"
                                  onClick={() =>
                                    openIssueTarget(`feature-choice-${item.def.key}`, {
                                      preserveTab: true,
                                    })
                                  }
                                  className="px-2 py-1 rounded border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] text-[10px] font-medium hover:border-[#7F1D1D] cursor-pointer"
                                >
                                  {item.def.shortLabel}{' '}
                                  <span className="font-mono text-[#78716C]">
                                    ({item.selectedIds.length}/{item.maxCount})
                                  </span>
                                </button>
                              ))}
                            </div>
                          </div>
                        )
                    )}
                    {activeFeatDefs.length > 0 && (
                      <div className="space-y-1.5">
                        <span className="block text-[10px] uppercase tracking-wider font-bold text-[#78716C] dark:text-[#94A3B8]">
                          Escolhas Internas de Talentos
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {activeFeatDefs.map((fd) => {
                            const cur = character.featureChoices?.[fd.key] ?? [];
                            return (
                              <div
                                key={fd.key}
                                className="p-2 rounded border border-[#E5E2DA] dark:border-[#262D3B] bg-white dark:bg-[#161A22] space-y-1"
                              >
                                <div className="flex items-baseline justify-between gap-1">
                                  <strong className="text-[10px] text-[#1C1917] dark:text-[#F1F5F9]">
                                    {fd.label}
                                  </strong>
                                  <span className="text-[9px] text-[#78716C]">{fd.swapNote}</span>
                                </div>
                                {fd.maxCount === 1 ? (
                                  <select
                                    value={cur[0] ?? ''}
                                    onChange={(e) => {
                                      const val = e.target.value;
                                      onUpdateCharacter((p) => ({
                                        ...p,
                                        featureChoices: {
                                          ...p.featureChoices,
                                          [fd.key]: val ? [val] : [],
                                        },
                                      }));
                                    }}
                                    className="w-full px-2 py-1 rounded border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-[10px]"
                                  >
                                    <option value="">— Escolher —</option>
                                    {fd.options.map((opt) => (
                                      <option key={opt.id} value={opt.id}>
                                        {opt.label}
                                      </option>
                                    ))}
                                  </select>
                                ) : (
                                  <div className="flex flex-wrap gap-1">
                                    {fd.options.map((opt) => {
                                      const active = cur.includes(opt.id);
                                      return (
                                        <button
                                          key={opt.id}
                                          type="button"
                                          onClick={() =>
                                            onUpdateCharacter((p) => {
                                              const prev = p.featureChoices?.[fd.key] ?? [];
                                              const next = prev.includes(opt.id)
                                                ? prev.filter((x) => x !== opt.id)
                                                : prev.length < fd.maxCount
                                                  ? [...prev, opt.id]
                                                  : [...prev.slice(1), opt.id];
                                              return {
                                                ...p,
                                                featureChoices: {
                                                  ...p.featureChoices,
                                                  [fd.key]: next,
                                                },
                                              };
                                            })
                                          }
                                          className={`px-1.5 py-0.5 rounded border text-[9px] cursor-pointer ${
                                            active
                                              ? 'border-[#7F1D1D] bg-[#7F1D1D] text-white'
                                              : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#CBD5E1]'
                                          }`}
                                        >
                                          {opt.label}
                                        </button>
                                      );
                                    })}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })()}

          <div id="forja-sheet-tab-top" className="p-5 space-y-6 scroll-mt-20">
            {/* ABA 1: ATRIBUTOS & PERÍCIAS */}
            {tab === 'atributos' && (
              <SheetAttributesTab
                character={displayCharacter}
                computed={displayComputed}
                species={species}
                rollMode={rollMode}
                setRollMode={setRollMode}
                isBarbarianRageActive={isBarbarianRageActive}
                isGoliathLargeActive={isGoliathLargeActive}
                hasGnomeCunning={hasGnomeCunning}
                toggleCondition={toggleCondition}
                rollD20WithRules={rollD20WithRules}
              />
            )}

            {/* ABA 2: COMBATE */}
            {tab === 'combate' && (
              <SheetCombatTab
                character={displayCharacter}
                computed={displayComputed}
                cls={displayCls}
                subclass={displaySubclass}
                remainingHitDice={remainingHitDice}
                liveResources={displayResources}
                hasDurable={hasDurable}
                hasWarCaster={hasWarCaster}
                poolHealAmount={poolHealAmount}
                setPoolHealAmount={setPoolHealAmount}
                onUpdateCharacter={onUpdateCharacter}
                onRoll={onRoll}
                rollD20WithRules={rollD20WithRules}
                applyHpChange={applyHpChange}
                setExhaustion={setExhaustion}
                handleRollDeathSave={handleRollDeathSave}
                adjustResourceUse={adjustResourceUse}
                handleResourceAction={handleResourceAction}
                toggleCondition={toggleCondition}
                setRestNotice={setRestNotice}
                onOpenEquipWeapons={() => setPicker({ kind: 'equip_weapons' })}
                onOpenClassChoice={(choiceKey) =>
                  openIssueTarget(`feature-choice-${choiceKey}`, { preserveTab: true })
                }
              />
            )}

            {/* ABA 3: MAGIAS */}
            {tab === 'magias' && (
              <SheetSpellsTab
                character={displayCharacter}
                computed={displayComputed}
                cls={displayCls}
                subclass={displaySubclass}
                species={species}
                lineage={lineage}
                spellsCatalog={spellsCatalog}
                onUpdateCharacter={onUpdateCharacter}
                rollD20WithRules={rollD20WithRules}
                toggleSpellSlot={toggleSpellSlot}
                togglePactSpellSlot={togglePactSpellSlot}
                onOpenCantrips={(sourceId) => setPicker({ kind: 'cantrips', sourceId })}
                onOpenPreparedSpells={(sourceId) => setPicker({ kind: 'prepared_spells', sourceId })}
                onOpenFutureSpells={() => setPicker({ kind: 'future_spells', readOnly: true })}
                onOpenClassChoice={(choiceKey) =>
                  openIssueTarget(`feature-choice-${choiceKey}`, { preserveTab: true })
                }
                enabledSources={enabledSources}
              />
            )}

            {/* ABA 4: EQUIPAMENTO E INVENTÁRIO COMPLETO */}
            {tab === 'equipamento' && (
              <EquipmentTab
                character={displayCharacter}
                computed={displayComputed}
                onUpdateCharacter={onUpdateCharacter}
                onOpenEquipWeapons={() => setPicker({ kind: 'equip_weapons' })}
              />
            )}

            {/* ABA 5: TALENTOS & TRAÇOS */}
            {tab === 'talentos' && <SheetFeatsTab computed={displayComputed} />}

            {/* ABA 6: NOTAS */}
            {tab === 'notas' && (
              <SheetNotesTab
                character={displayCharacter}
                onUpdateCharacter={onUpdateCharacter}
              />
            )}
          </div>
          {themeSkin?.cornerBl && (
            <img
              src={themeSkin.cornerBl}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="no-print pointer-events-none select-none absolute -bottom-2 -left-2 sm:-bottom-3 sm:-left-3 w-24 sm:w-32 lg:w-36 z-10 drop-shadow-sm"
            />
          )}
          {themeSkin?.cornerBr && (
            <img
              src={themeSkin.cornerBr}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="no-print pointer-events-none select-none absolute -bottom-2 -right-2 sm:-bottom-3 sm:-right-3 w-24 sm:w-32 lg:w-36 z-10 drop-shadow-sm"
            />
          )}
        </section>
      </div>

      {/* Modal contextual de seleção (Pathbuilder 2e Choice Slot Picker) */}
      {modalConfig && (
        <ChoiceModal
          open
          title={modalConfig.title}
          subtitle={
            levelUpQueueActive && actionablePendingIssues.length > 0
              ? `${
                  actionablePendingIssues.length <= 1
                    ? 'Subida de nível · última escolha'
                    : `Subida de nível · ${actionablePendingIssues.length} escolhas restantes`
                }${modalConfig.subtitle ? ` — ${modalConfig.subtitle}` : ''}`
              : modalConfig.subtitle
          }
          items={modalConfig.items}
          selectedIds={modalConfig.selectedIds}
          multiSelect={modalConfig.multiSelect}
          maxSelect={modalConfig.maxSelect}
          showEligibilityFilter={modalConfig.showEligibilityFilter}
          allowClear={modalConfig.allowClear}
          hidePreview={modalConfig.hidePreview}
          readOnly={modalConfig.readOnly ?? (picker !== null && 'readOnly' in picker && Boolean(picker.readOnly))}
          readOnlyMessage={
            modalConfig.readOnlyMessage ??
            (picker !== null && 'lockLevel' in picker && picker.lockLevel
              ? `Modo consulta: disponível apenas ao atingir o nível ${picker.lockLevel}. Suba de nível para escolher.`
              : undefined)
          }
          renderExpandedContent={modalConfig.renderExpandedContent}
          canConfirm={modalConfig.canConfirm}
          resolveEligibility={modalConfig.resolveEligibility}
          onClose={() => {
            if (!queueJustConfirmedRef.current && levelUpQueueActive) {
              setLevelUpQueueActive(false);
            }
            setPicker(null);
          }}
          onConfirm={(ids) => {
            if (levelUpQueueActive) {
              queueJustConfirmedRef.current = true;
            }
            modalConfig.onConfirm(ids);
          }}
        />
      )}

      {/* Modal de Magias/Truques no mesmo formato de espaços da criação */}
      {(picker?.kind === 'cantrips' || picker?.kind === 'prepared_spells') && (
        <SpellSlotPickerModal
          open
          title={picker.kind === 'cantrips' ? 'Escolher Truques' : 'Preparar Magias'}
          subtitle={
            levelUpQueueActive && actionablePendingIssues.length > 0
              ? actionablePendingIssues.length <= 1
                ? 'Subida de nível · última escolha'
                : `Subida de nível · ${actionablePendingIssues.length} escolhas restantes`
              : picker.kind === 'cantrips'
                ? 'Toque em cada espaço para escolher um truque em ordem alfabética.'
                : 'Toque em cada espaço para escolher ou trocar suas magias preparadas.'
          }
          character={character}
          computed={computed}
          cls={cls}
          spellsCatalog={spellsCatalog}
          focusSourceId={picker.sourceId}
          focusKind={picker.kind === 'cantrips' ? 'cantrip' : 'spell'}
          onUpdateCharacter={onUpdateCharacter}
          onClose={() => {
            if (!queueJustConfirmedRef.current && levelUpQueueActive) {
              setLevelUpQueueActive(false);
            }
            setPicker(null);
          }}
          onConfirm={() => {
            if (levelUpQueueActive) {
              queueJustConfirmedRef.current = true;
            }
            setPicker(null);
          }}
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
              if (e.target === e.currentTarget) {
                queueJustConfirmedRef.current = false;
                setLevelUpQueueActive(false);
                setPicker(null);
              }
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
                  onClick={() => {
                    queueJustConfirmedRef.current = false;
                    setLevelUpQueueActive(false);
                    setPicker(null);
                  }}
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
                  onClick={() => {
                    if (levelUpQueueActive) {
                      queueJustConfirmedRef.current = true;
                    }
                    setPicker(null);
                  }}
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
        onClearTargetLevel={() => {
          onUpdateCharacter((p) => ({ ...p, targetLevel: undefined }));
          setLevelUpModalOpen(false);
        }}
        onConfirm={(nextChar, summaryMessage) => {
          const { levelUpHistory: prevHist = [], ...snapshotBase } = character;
          const entry: LevelUpSnapshot = {
            savedAt: new Date().toISOString(),
            fromLevel: character.level,
            toLevel: nextChar.level,
            summary: summaryMessage,
            snapshot: snapshotBase,
          };
          const reachedTarget = Boolean(
            nextChar.targetLevel && nextChar.level >= nextChar.targetLevel
          );
          const updatedChar: Character = {
            ...nextChar,
            targetLevel: reachedTarget ? undefined : nextChar.targetLevel,
            levelUpHistory: [entry, ...prevHist].slice(0, 5),
          };
          const nextComp = computeCharacter(updatedChar);
          const nextPendingChoices = getActionableChoiceIssues(nextComp.issues);
          applySanitizedUpdate(() => updatedChar);
          setRestNotice(
            reachedTarget
              ? `${summaryMessage} Criação guiada concluída no Nível ${updatedChar.level}!`
              : summaryMessage
          );
          if (nextPendingChoices.length > 0) {
            setLevelUpModalOpen(false);
            const first = nextPendingChoices[0];
            visitedIssueIdsRef.current = new Set([first.id]);
            queueJustConfirmedRef.current = false;
            setLevelUpQueueActive(true);
            openIssueTarget(first.id, {
              preserveTab: true,
              requiredFeatSlots: nextComp.requiredFeatSlots,
              classIdOverride: updatedChar.classId,
            });
          } else {
            setLevelUpQueueActive(false);
            if (shouldContinueTargetLevelQueue(updatedChar)) {
              setLevelUpModalOpen(true);
            } else {
              setLevelUpModalOpen(false);
            }
          }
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
        character={displayCharacter}
        computed={displayComputed}
        resources={displayResources}
        onClose={() => setCombatModeOpen(false)}
        onUpdateCharacter={onUpdateCharacter}
        onRollD20={rollD20WithRules}
        onRollDamage={(label, expr, bonus, extraDice, baseDamageType) =>
          onRoll(
            extraDice && extraDice.length > 0
              ? rollWeaponDamageWithExtras(label, expr, bonus, extraDice, baseDamageType)
              : rollDamageExpression(label, expr, bonus)
          )
        }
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
                    {displayCharacter.currentHp}
                  </span>
                  <span className="text-base text-[#57534E] dark:text-[#94A3B8]">
                    / {displayComputed.maxHp}
                  </span>
                  {displayCharacter.tempHp > 0 && (
                    <span className="text-sm font-semibold text-[#15803D] dark:text-[#4ADE80]">
                      +{displayCharacter.tempHp} tmp
                    </span>
                  )}
                </div>
                <div className="h-2 w-full rounded-full bg-[#EFEDE7] dark:bg-[#232A37] overflow-hidden">
                  <div
                    className="h-full bg-[#7F1D1D] dark:bg-[#B8322E] transition-all"
                    style={{
                      width: `${Math.min(100, Math.max(0, (displayCharacter.currentHp / Math.max(1, displayComputed.maxHp)) * 100))}%`,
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
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 no-print bg-[#F4F3EF]/98 dark:bg-[#0F1115]/98 backdrop-blur-sm border-t border-[#E2DED5] dark:border-[#232A37] px-1 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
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
                  requestAnimationFrame(() => {
                    const target = document.getElementById('forja-sheet-tab-top');
                    if (target && window.innerWidth < 1024) {
                      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  });
                }}
                className={`relative flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-lg text-[10px] font-medium cursor-pointer transition-colors ${
                  active
                    ? 'text-[#7F1D1D] dark:text-[#F87171] bg-[#FAF5F5] dark:bg-[#2A191B]'
                    : 'text-[#57534E] dark:text-[#94A3B8]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="truncate max-w-full">{label}</span>
                {id === 'magias' && hasPendingSpellIssue && (
                  <span className="absolute top-1 right-2 w-2 h-2 rounded-full bg-[#B45309] dark:bg-[#FBBF24]" />
                )}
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


