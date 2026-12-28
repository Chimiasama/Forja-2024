import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  AlertTriangle,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Dices,
  Lock,
  RotateCcw,
  Save,
  Search,
  Shield,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {
  AbilityGenerationMethod,
  AbilityKey,
  Character,
  SkillKey,
  Spell,
} from '../types/dnd2024';
import { loadSpells } from '../data/spellsLoader';
import { WizardSummaryStep } from './wizard/WizardSummaryStep';
import { WizardClassStep } from './wizard/WizardClassStep';
import { WizardAbilitiesStep } from './wizard/WizardAbilitiesStep';
import { WizardBackgroundStep } from './wizard/WizardBackgroundStep';
import { WizardSpeciesStep } from './wizard/WizardSpeciesStep';
import { WizardSkillsStep } from './wizard/WizardSkillsStep';
import { WizardEquipmentStep } from './wizard/WizardEquipmentStep';
import { WizardSpellsStep } from './wizard/WizardSpellsStep';
import { matchesSearch } from '../utils/search';
import {
  WEAPON_FAMILY_ORDER,
  ensureArmorInInventory,
  ensureShieldInInventory,
  getWeaponComplexity,
  getWeaponFamily,
  groupByKey,
} from '../utils/equipmentGroups';
import { COMPENDIUM } from '../data';
import {
  ABILITY_LABELS,
  ABILITY_ORDER,
  POINT_BUY_BUDGET,
  POINT_BUY_COSTS,
  STANDARD_ARRAY,
  WEAPON_MASTERY_DESCRIPTIONS,
  buildFeatSelectionForSlot,
  computeCharacter,
  formatGp,
  formatKg,
  formatModifier,
  rollAbilityPool4d6,
  sanitizeCharacterAfterChange,
} from '../rules/calculator';
import { getFeatGrantSpec } from '../rules/proficiencies';
import { syncAutoLanguages } from '../rules/languages';
import {
  getSpellSourceQuotas,
  removeSpellFromSource,
  setSpellInSource,
} from '../rules/spellSources';
import { getWizardStepRequirement } from '../rules/wizardValidation';
import { ChoiceModal, ChoiceOptionItem } from './ChoiceModal';
import { ClassFullDetail } from './CompendiumLibrary';
import { FeatGrantPicker } from './FeatGrantPicker';
import { WizardSourceSelector } from './wizard/WizardSourceSelector';
import {
  DEFAULT_ENABLED_SOURCE_IDS,
  SourceBookId,
  isSourceEnabled,
  resolveSourceBookId,
} from '../data/sources';

export type WizardStepId =
  | 'atributos'
  | 'classe'
  | 'antecedente'
  | 'especie'
  | 'pericias'
  | 'equipamentos'
  | 'magias'
  | 'resumo';

const WIZARD_STEPS: { id: WizardStepId; label: string; shortLabel: string }[] = [
  { id: 'classe', label: 'Classe', shortLabel: 'Classe' },
  { id: 'atributos', label: 'Atributos', shortLabel: 'Atributos' },
  { id: 'antecedente', label: 'Antecedente', shortLabel: 'Antecedente' },
  { id: 'especie', label: 'Espécie', shortLabel: 'Espécie' },
  { id: 'pericias', label: 'Perícias, Idiomas e Ferramentas', shortLabel: 'Perícias' },
  { id: 'equipamentos', label: 'Equipamentos', shortLabel: 'Equip.' },
  { id: 'magias', label: 'Magias', shortLabel: 'Magias' },
  { id: 'resumo', label: 'Nome e Resumo', shortLabel: 'Resumo' },
];

interface NewCharacterWizardProps {
  character: Character;
  mode?: 'create' | 'edit';
  initialStepId?: WizardStepId;
  onUpdateCharacter: (updater: (c: Character) => Character) => void;
  onFinish: () => void;
  onCancel: () => void;
  onDiscard?: () => void;
}

export function NewCharacterWizard({
  character,
  mode = 'create',
  initialStepId,
  onUpdateCharacter,
  onFinish,
  onCancel,
  onDiscard,
}: NewCharacterWizardProps) {
  const isEditMode = mode === 'edit';
  const initialSnapshotRef = useRef<Character | null>(null);
  if (isEditMode && initialSnapshotRef.current === null) {
    initialSnapshotRef.current = JSON.parse(JSON.stringify(character)) as Character;
  }

  const [stepIdx, setStepIdxState] = useState(() => {
    if (initialStepId) {
      const target = WIZARD_STEPS.findIndex((s) => s.id === initialStepId);
      if (target >= 0) return target;
    }
    if (isEditMode) return 1; // Atributos é o ajuste mais comum ao editar uma ficha pronta
    const saved = character.wizardStep ?? 0;
    return Math.max(0, Math.min(WIZARD_STEPS.length - 1, saved));
  });
  const setStepIdx = (next: number | ((prev: number) => number)) => {
    setStepIdxState((prev) => {
      const target = typeof next === 'function' ? next(prev) : next;
      const clamped = Math.max(0, Math.min(WIZARD_STEPS.length - 1, target));
      if (!isEditMode) {
        onUpdateCharacter((c) => (c.wizardStep === clamped ? c : { ...c, wizardStep: clamped }));
      }
      return clamped;
    });
  };
  const [spellPreviewOpen, setSpellPreviewOpen] = useState(false);
  const [subclassPreviewOpen, setSubclassPreviewOpen] = useState(false);
  const [classDetailOpen, setClassDetailOpen] = useState(false);
  const [cleanupNotice, setCleanupNotice] = useState<string[] | null>(null);
  const [enabledSources, setEnabledSources] = useState<SourceBookId[]>(() => {
    const initial = new Set<SourceBookId>(DEFAULT_ENABLED_SOURCE_IDS);
    const curCls = COMPENDIUM.classes.find((c) => c.id === character.classId);
    const curBg = COMPENDIUM.backgrounds.find((b) => b.id === character.backgroundId);
    const curSp = COMPENDIUM.species.find((s) => s.id === character.speciesId);
    if (curCls?.source) initial.add(resolveSourceBookId(curCls.source));
    if (curBg?.source) initial.add(resolveSourceBookId(curBg.source));
    if (curSp?.source) initial.add(resolveSourceBookId(curSp.source));
    if (character.subclassId && curCls) {
      const curSub = curCls.subclasses.find((sc) => sc.id === character.subclassId);
      if (curSub?.source) initial.add(resolveSourceBookId(curSub.source));
    }
    character.multiclass?.forEach((mc) => {
      const mcCls = COMPENDIUM.classes.find((c) => c.id === mc.classId);
      if (mcCls?.source) initial.add(resolveSourceBookId(mcCls.source));
      if (mc.subclassId && mcCls) {
        const mcSub = mcCls.subclasses.find((sc) => sc.id === mc.subclassId);
        if (mcSub?.source) initial.add(resolveSourceBookId(mcSub.source));
      }
    });
    character.featSelections.forEach((fs) => {
      if (!fs.isAsi && fs.featId) {
        const feat = COMPENDIUM.feats.find((f) => f.id === fs.featId);
        if (feat?.source) initial.add(resolveSourceBookId(feat.source));
      }
    });
    return Array.from(initial);
  });
  const [rolledTrinket, setRolledTrinket] = useState<{ roll: number; text: string } | null>(null);
  const [spellsCatalog, setSpellsCatalog] = useState<Spell[] | null>(null);
  const [weaponSearch, setWeaponSearch] = useState('');
  const [weaponFilter, setWeaponFilter] = useState<string>('all');
  const [collapsedWeaponGroups, setCollapsedWeaponGroups] = useState<Record<string, boolean>>({
    'Machados': true,
    'Haste e Lanças': true,
    'Contundentes': true,
    'À Distância e Armas de Fogo': true,
    'Outras Armas': true,
  });

  const stepperRef = useRef<HTMLDivElement>(null);
  const stepButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateStepperScrollHints = () => {
    const el = stepperRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  useEffect(() => {
    const btn = stepButtonRefs.current[stepIdx];
    btn?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    const t = window.setTimeout(updateStepperScrollHints, 220);
    return () => window.clearTimeout(t);
  }, [stepIdx]);

  useEffect(() => {
    updateStepperScrollHints();
    window.addEventListener('resize', updateStepperScrollHints);
    return () => window.removeEventListener('resize', updateStepperScrollHints);
  }, []);

  useEffect(() => {
    if (stepIdx !== 6 && !spellPreviewOpen) return;
    if (spellsCatalog) return;
    let active = true;
    void loadSpells().then((list) => {
      if (active) setSpellsCatalog(list);
    });
    return () => {
      active = false;
    };
  }, [stepIdx, spellPreviewOpen, spellsCatalog]);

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

  const step = WIZARD_STEPS[stepIdx];
  const computed = useMemo(() => computeCharacter(character), [character]);
  const cls = COMPENDIUM.classes.find((c) => c.id === character.classId);
  const background = COMPENDIUM.backgrounds.find((b) => b.id === character.backgroundId);
  const species = COMPENDIUM.species.find((s) => s.id === character.speciesId);
  const progRow1 = cls?.progression.find((r) => r.level === 1);

  const isSpellcaster = Boolean(cls?.spellcasting);

  const handleMethod = (method: AbilityGenerationMethod) => {
    onUpdateCharacter((prev) => {
      if (method === 'standard_array') {
        const suggested = prev.classId
          ? COMPENDIUM.standardArrayByClass[prev.classId]
          : undefined;
        return {
          ...prev,
          abilityMethod: method,
          baseAbilities: suggested
            ? { ...suggested }
            : {
                str: STANDARD_ARRAY[0],
                dex: STANDARD_ARRAY[1],
                con: STANDARD_ARRAY[2],
                int: STANDARD_ARRAY[3],
                wis: STANDARD_ARRAY[4],
                cha: STANDARD_ARRAY[5],
              },
          wizardAbilitiesConfirmed: Boolean(suggested),
        };
      }
      if (method === 'rolled') {
        const pool = prev.rolledAbilityPool?.length === 6 ? prev.rolledAbilityPool : rollAbilityPool4d6();
        const assignments: Partial<Record<AbilityKey, number>> = {
          str: pool[0].id,
          dex: pool[1].id,
          con: pool[2].id,
          int: pool[3].id,
          wis: pool[4].id,
          cha: pool[5].id,
        };
        const base: Record<AbilityKey, number> = {
          str: pool[0].total,
          dex: pool[1].total,
          con: pool[2].total,
          int: pool[3].total,
          wis: pool[4].total,
          cha: pool[5].total,
        };
        return {
          ...prev,
          abilityMethod: 'rolled',
          rolledAbilityPool: pool,
          rolledAbilityAssignments: assignments,
          baseAbilities: base,
          wizardAbilitiesConfirmed: true,
        };
      }
      if (method === 'point_buy') {
        return {
          ...prev,
          abilityMethod: method,
          baseAbilities: {
            str: Math.min(15, Math.max(8, prev.baseAbilities.str)),
            dex: Math.min(15, Math.max(8, prev.baseAbilities.dex)),
            con: Math.min(15, Math.max(8, prev.baseAbilities.con)),
            int: Math.min(15, Math.max(8, prev.baseAbilities.int)),
            wis: Math.min(15, Math.max(8, prev.baseAbilities.wis)),
            cha: Math.min(15, Math.max(8, prev.baseAbilities.cha)),
          },
        };
      }
      return {
        ...prev,
        abilityMethod: method,
        wizardAbilitiesConfirmed: prev.wizardAbilitiesConfirmed,
      };
    });
  };

  const handleAssignStandard = (targetKey: AbilityKey, nextVal: number) => {
    onUpdateCharacter((prev) => {
      const currVal = prev.baseAbilities[targetKey];
      const nextBase = { ...prev.baseAbilities };
      const owner = ABILITY_ORDER.find((ab) => ab !== targetKey && nextBase[ab] === nextVal);
      if (owner) nextBase[owner] = currVal;
      nextBase[targetKey] = nextVal;
      return { ...prev, baseAbilities: nextBase, wizardAbilitiesConfirmed: true };
    });
  };

  const handleAssignRolled = (targetKey: AbilityKey, nextEntryId: number) => {
    onUpdateCharacter((prev) => {
      const pool = prev.rolledAbilityPool;
      if (!pool || pool.length !== 6) return prev;
      const assignments: Partial<Record<AbilityKey, number>> = { ...(prev.rolledAbilityAssignments ?? {}) };
      const currEntryId = assignments[targetKey];
      const owner = ABILITY_ORDER.find((ab) => ab !== targetKey && assignments[ab] === nextEntryId);
      if (owner && currEntryId !== undefined) assignments[owner] = currEntryId;
      assignments[targetKey] = nextEntryId;
      const nextBase = { ...prev.baseAbilities };
      ABILITY_ORDER.forEach((ab) => {
        const entry = pool.find((p) => p.id === assignments[ab]);
        if (entry) nextBase[ab] = entry.total;
      });
      return {
        ...prev,
        rolledAbilityAssignments: assignments,
        baseAbilities: nextBase,
        wizardAbilitiesConfirmed: true,
      };
    });
  };

  const handleRoll4d6 = () => {
    const pool = rollAbilityPool4d6();
    const assignments: Partial<Record<AbilityKey, number>> = {
      str: pool[0].id,
      dex: pool[1].id,
      con: pool[2].id,
      int: pool[3].id,
      wis: pool[4].id,
      cha: pool[5].id,
    };
    const base: Record<AbilityKey, number> = {
      str: pool[0].total,
      dex: pool[1].total,
      con: pool[2].total,
      int: pool[3].total,
      wis: pool[4].total,
      cha: pool[5].total,
    };
    onUpdateCharacter((prev) => ({
      ...prev,
      abilityMethod: 'rolled',
      rolledAbilityPool: pool,
      rolledAbilityAssignments: assignments,
      baseAbilities: base,
      wizardAbilitiesConfirmed: true,
    }));
  };

  const handleRollTrinket = () => {
    const idx = Math.floor(Math.random() * COMPENDIUM.trinkets100.length);
    const roll = idx + 1;
    const text = COMPENDIUM.trinkets100[idx];
    setRolledTrinket({ roll, text });
    onUpdateCharacter((prev) => {
      const rest = (prev.inventoryItems ?? []).filter((it) => it.id !== 'wizard-trinket');
      return {
        ...prev,
        inventoryItems: [
          ...rest,
          {
            id: 'wizard-trinket',
            name: `Bugiganga (#${roll}): ${text}`,
            category: 'Equipamento',
            quantity: 1,
            weightKg: 0,
            valueGp: 0,
            containerId: 'cintura',
            notes: `Rolado na tabela de Bugigangas (d100 = ${roll}).`,
          },
        ],
      };
    });
  };

  const handleRemoveTrinket = () => {
    setRolledTrinket(null);
    onUpdateCharacter((prev) => ({
      ...prev,
      inventoryItems: (prev.inventoryItems ?? []).filter((it) => it.id !== 'wizard-trinket'),
    }));
  };

  const handleSelectClass = (classId: string) => {
    const nextCls = COMPENDIUM.classes.find((c) => c.id === classId);
    if (!nextCls) return;
    applySanitizedUpdate((prev) => {
      const changingClass = prev.classId !== nextCls.id;
      const prevMulticlass = prev.multiclass?.length
        ? prev.multiclass
        : [{ classId: prev.classId, level: prev.level, subclassId: prev.subclassId }];
      const primaryLevel = isEditMode ? (prevMulticlass[0]?.level ?? prev.level) : 1;

      const nextMulticlass = isEditMode
        ? prevMulticlass.map((mc, idx) =>
            idx === 0
              ? {
                  classId: nextCls.id,
                  level: mc.level,
                  subclassId: changingClass ? undefined : mc.subclassId,
                }
              : mc
          )
        : [{ classId: nextCls.id, level: 1, subclassId: undefined }];

      const nextOrder = isEditMode
        ? (prev.levelClassOrder?.length ? prev.levelClassOrder : [prev.classId]).map((cid) =>
            cid === prev.classId && changingClass ? nextCls.id : cid
          )
        : [nextCls.id];

      const nextFeats = changingClass
        ? prev.featSelections.filter((f) => !f.slotId.startsWith('class-fs-'))
        : [...prev.featSelections];

      const maxExpertise =
        nextCls.id === 'ladino'
          ? primaryLevel >= 6
            ? 4
            : 2
          : (nextCls.id === 'bardo' || nextCls.id === 'guardiao') && primaryLevel >= 2
            ? primaryLevel >= 9
              ? 4
              : 2
            : 0;

      return {
        ...prev,
        level: isEditMode ? prev.level : 1,
        classId: nextCls.id,
        subclassId: isEditMode && !changingClass ? prev.subclassId : undefined,
        multiclass: nextMulticlass,
        levelClassOrder: nextOrder,
        classSkillChoices: prev.classSkillChoices
          .filter((sk) => nextCls.skillOptions.includes(sk))
          .slice(0, nextCls.skillChoiceCount),
        expertiseSkills: prev.expertiseSkills.slice(0, maxExpertise),
        languages: syncAutoLanguages(
          prev.languages.filter((l) => {
            const hasDruid = nextMulticlass.some((m) => m.classId === 'druida');
            const hasRogue = nextMulticlass.some((m) => m.classId === 'ladino');
            if (l === 'Druídico' && !hasDruid) return false;
            if (l === 'Gíria dos Ladrões' && !hasRogue) return false;
            return true;
          }),
          { ...prev, classId: nextCls.id, multiclass: nextMulticlass }
        ),
        featSelections: nextFeats,
        ...(changingClass
          ? {
              ...(prev.abilityMethod === 'standard_array' &&
              COMPENDIUM.standardArrayByClass[nextCls.id]
                ? {
                    baseAbilities: { ...COMPENDIUM.standardArrayByClass[nextCls.id] },
                    wizardAbilitiesConfirmed: true,
                  }
                : {}),
              startingEquipmentOptionId: isEditMode ? prev.startingEquipmentOptionId : undefined,
              equippedArmorId: isEditMode ? prev.equippedArmorId : undefined,
              hasShield: isEditMode ? prev.hasShield : false,
              equippedWeaponIds: isEditMode ? prev.equippedWeaponIds : [],
              masteryWeaponIds: isEditMode ? prev.masteryWeaponIds : [],
              selectedCantripIds: [],
              preparedSpellIds: [],
            }
          : {}),
      };
    });
  };

  const handleSelectBackground = (bgId: string) => {
    const bg = COMPENDIUM.backgrounds.find((b) => b.id === bgId);
    if (!bg) return;
    applySanitizedUpdate((prev) => {
      const changingBg = prev.backgroundId !== bg.id;
      const prevBgFeat = prev.featSelections.find((f) => f.slotId === 'bg-origin');
      return {
        ...prev,
        backgroundId: bg.id,
        backgroundAbilities: changingBg
          ? { mode: '2-1', plusTwo: undefined, plusOne: undefined }
          : prev.backgroundAbilities,
        backgroundEquipmentOption: changingBg ? undefined : prev.backgroundEquipmentOption,
        featSelections: [
          ...prev.featSelections.filter((f) => f.slotId !== 'bg-origin'),
          buildFeatSelectionForSlot(
            'bg-origin',
            `Antecedente (${bg.name})`,
            1,
            ['Origem'],
            bg.originFeatId,
            changingBg ? undefined : prevBgFeat
          ),
        ],
      };
    });
  };

  const handleSelectSpecies = (speciesId: string) => {
    const sp = COMPENDIUM.species.find((s) => s.id === speciesId);
    if (!sp) return;
    applySanitizedUpdate((prev) => {
      const changingSp = prev.speciesId !== sp.id;
      const nextFeats = changingSp
        ? prev.featSelections.filter((f) => !f.slotId.startsWith('species-origin-'))
        : [...prev.featSelections];
      const nextLineageId =
        sp.lineages && sp.lineages.length === 1
          ? sp.lineages[0].id
          : changingSp
            ? undefined
            : prev.lineageId;
      const singleSize = sp.sizes.length === 1;
      return {
        ...prev,
        speciesId: sp.id,
        lineageId: nextLineageId,
        lineageSpellcastingAbility: changingSp ? undefined : prev.lineageSpellcastingAbility,
        chosenSize: singleSize
          ? sp.sizes[0]
          : sp.sizes.includes(prev.chosenSize)
            ? prev.chosenSize
            : sp.sizes[0],
        wizardSizeChosen: singleSize ? true : changingSp ? false : prev.wizardSizeChosen,
        speciesSkillChoices:
          changingSp || !sp.extraSkillChoiceCount
            ? []
            : prev.speciesSkillChoices.slice(0, sp.extraSkillChoiceCount),
        featSelections: nextFeats,
      };
    });
  };

  const handleFinish = () => {
    const fresh = computeCharacter(character);
    if (isEditMode) {
      onUpdateCharacter((prev) => ({
        ...prev,
        currentHp: Math.max(0, Math.min(prev.currentHp, fresh.maxHp)),
      }));
    } else {
      onUpdateCharacter((prev) => ({
        ...prev,
        level: 1,
        currentHp: fresh.maxHp,
      }));
    }
    onFinish();
  };

  const handleDiscardEdits = () => {
    if (isEditMode && initialSnapshotRef.current) {
      const snap = initialSnapshotRef.current;
      onUpdateCharacter(() => snap);
    }
    onCancel();
  };

  const toggleClassSkill = (sk: SkillKey) => {
    const max = cls?.skillChoiceCount ?? 2;
    const classSourceLabel = cls ? `Classe (${cls.name})` : '';
    const ownedElsewhere = (computed.skillSources[sk] ?? []).some(
      (s) => s !== classSourceLabel && !s.startsWith('Classe (')
    );
    applySanitizedUpdate((prev) => {
      if (prev.classSkillChoices.includes(sk)) {
        return { ...prev, classSkillChoices: prev.classSkillChoices.filter((x) => x !== sk) };
      }
      if (ownedElsewhere || prev.classSkillChoices.length >= max) return prev;
      return { ...prev, classSkillChoices: [...prev.classSkillChoices, sk] };
    });
  };

  const toggleSpeciesSkill = (sk: SkillKey) => {
    const max = species?.extraSkillChoiceCount ?? 1;
    const speciesSourceLabel = species ? `Espécie (${species.name})` : '';
    const ownedElsewhere = (computed.skillSources[sk] ?? []).some(
      (s) => s !== speciesSourceLabel && !s.startsWith('Espécie (')
    );
    applySanitizedUpdate((prev) => {
      if (prev.speciesSkillChoices.includes(sk)) {
        return { ...prev, speciesSkillChoices: prev.speciesSkillChoices.filter((x) => x !== sk) };
      }
      if (ownedElsewhere || prev.speciesSkillChoices.length >= max) return prev;
      return { ...prev, speciesSkillChoices: [...prev.speciesSkillChoices, sk] };
    });
  };

  const toggleWeapon = (wId: string) => {
    onUpdateCharacter((prev) => {
      const exists = prev.equippedWeaponIds.includes(wId);
      const next = exists
        ? prev.equippedWeaponIds.filter((id) => id !== wId)
        : [...prev.equippedWeaponIds, wId];
      return {
        ...prev,
        equippedWeaponIds: next,
        masteryWeaponIds: prev.masteryWeaponIds.filter((id) => next.includes(id)),
      };
    });
  };

  const toggleMastery = (wId: string) => {
    const max = progRow1?.weaponMasteries ?? 0;
    onUpdateCharacter((prev) => {
      if (prev.masteryWeaponIds.includes(wId)) {
        return { ...prev, masteryWeaponIds: prev.masteryWeaponIds.filter((id) => id !== wId) };
      }
      if (prev.masteryWeaponIds.length >= max) return prev;
      return { ...prev, masteryWeaponIds: [...prev.masteryWeaponIds, wId] };
    });
  };

  const handlePickSpellForSource = (
    sourceId: string,
    kind: 'cantrip' | 'spell',
    newSpellId: string,
    currentSpellId?: string
  ) => {
    const catalog = spellsCatalog ?? [];
    onUpdateCharacter((prev) => {
      const prevComp = computeCharacter(prev);
      const quotas = getSpellSourceQuotas(prev, prevComp);
      return setSpellInSource(prev, quotas, catalog, sourceId, kind, newSpellId, currentSpellId);
    });
  };

  const handleRemoveSpellFromSource = (
    sourceId: string,
    kind: 'cantrip' | 'spell',
    spellId: string
  ) => {
    const catalog = spellsCatalog ?? [];
    onUpdateCharacter((prev) => {
      const prevComp = computeCharacter(prev);
      const quotas = getSpellSourceQuotas(prev, prevComp);
      return removeSpellFromSource(prev, quotas, catalog, sourceId, kind, spellId);
    });
  };

  const futureSpellItems: ChoiceOptionItem[] = useMemo(() => {
    return (spellsCatalog ?? [])
      .filter(
        (s) =>
          s.level > 1 &&
          (!cls || s.classIds.includes(cls.id)) &&
          isSourceEnabled(s.source, enabledSources)
      )
      .sort((a, b) => a.level - b.level)
      .map((s) => ({
        id: s.id,
        title: s.name,
        source: s.source,
        group: `${s.level}º círculo`,
        subtitle: `${s.level}º círculo · ${s.school}${s.concentration ? ' · Conc.' : ''}${s.ritual ? ' · Ritual' : ''}`,
        metaRight: s.castingTime,
        description: s.description,
        extraLine: `Alcance: ${s.range} · Duração: ${s.duration}`,
      }));
  }, [cls, spellsCatalog, enabledSources]);

  const groupedWeapons = useMemo(() => {
    const q = weaponSearch.trim();
    const list = COMPENDIUM.weapons.filter((w) => {
      if (weaponFilter === 'Simples' && getWeaponComplexity(w) !== 'Simples') return false;
      if (weaponFilter === 'Marcial' && getWeaponComplexity(w) !== 'Marcial') return false;
      if (
        weaponFilter !== 'all' &&
        weaponFilter !== 'Simples' &&
        weaponFilter !== 'Marcial' &&
        getWeaponFamily(w) !== weaponFilter
      ) {
        return false;
      }
      if (q && !matchesSearch(q, w.name, w.category, w.damageType, w.mastery, w.properties)) {
        return false;
      }
      return true;
    });
    return groupByKey(list, getWeaponFamily, WEAPON_FAMILY_ORDER);
  }, [weaponSearch, weaponFilter]);

  const futureSubclassItems: ChoiceOptionItem[] = useMemo(() => {
    return (cls?.subclasses ?? [])
      .filter((sc) => isSourceEnabled(sc.source, enabledSources))
      .map((sc) => ({
        id: sc.id,
        title: sc.name,
        source: sc.source,
        subtitle: `Subclasse de ${cls?.name ?? ''} · Nível ${cls?.subclassUnlockLevel ?? 3}`,
        description: sc.summary,
        bullets: sc.features.map((f) => `Nível ${f.level ?? 3} — ${f.name}: ${f.description}`),
      }));
  }, [cls, enabledSources]);

  const stepRequirements = useMemo(
    () =>
      WIZARD_STEPS.map((st) =>
        getWizardStepRequirement(character, computed, st.id, spellsCatalog)
      ),
    [character, computed, spellsCatalog]
  );
  const currentReq = stepRequirements[stepIdx] ?? { canProceed: true, missing: [] };
  const firstIncompleteIdx = stepRequirements.findIndex((r) => !r.canProceed);
  const maxReachableIdx = isEditMode
    ? WIZARD_STEPS.length - 1
    : firstIncompleteIdx === -1
      ? WIZARD_STEPS.length - 1
      : firstIncompleteIdx;
  const allStepsComplete = firstIncompleteIdx === -1;
  const pendingEditSteps = isEditMode
    ? WIZARD_STEPS.map((st, idx) => ({ st, idx, req: stepRequirements[idx] })).filter(
        (entry) => !entry.req.canProceed
      )
    : [];

  return (
    <div className="space-y-5 w-full">
      {/* Header + Stepper */}
      <section className="bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E5E2DA] dark:border-[#262D3B] flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider text-[#7F1D1D] dark:text-[#F87171]">
              {isEditMode
                ? `Edição de Personagem · Nível ${character.level}`
                : 'Criação de Personagem · Nível 1'}
            </p>
            <h1 className="font-display text-3xl font-bold text-[#1C1917] dark:text-[#F8FAFC] leading-tight">
              {isEditMode
                ? `Editar: ${step.label}`
                : `Passo ${stepIdx + 1} de ${WIZARD_STEPS.length}: ${step.label}`}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isEditMode ? (
              <>
                <button
                  type="button"
                  onClick={handleDiscardEdits}
                  title="Descarta todas as alterações feitas nesta edição e volta à ficha anterior"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium text-[#57534E] dark:text-[#CBD5E1] hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Descartar</span>
                </button>
                <button
                  type="button"
                  onClick={handleFinish}
                  title="Salva as alterações preservando nível, inventário e progresso"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-semibold hover:bg-[#651717] dark:hover:bg-[#9E2824] shadow-sm cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Salvar e voltar</span>
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={onCancel}
                  title="Salva o rascunho para você consultar classes/magias e continuar depois"
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-[#57534E] dark:text-[#94A3B8] hover:text-[#1C1917] dark:hover:text-white cursor-pointer"
                >
                  Salvar e sair
                </button>
                {onDiscard && (
                  <button
                    type="button"
                    onClick={onDiscard}
                    title="Cancelar construção e excluir este personagem em andamento"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-red-300/60 dark:border-red-500/30 text-xs font-medium text-[#991B1B] dark:text-[#FCA5A5] hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Excluir rascunho</span>
                  </button>
                )}
              </>
            )}
          </div>
        </div>

        <WizardSourceSelector
          enabledSources={enabledSources}
          onChange={setEnabledSources}
        />

        {/* Step Navigation Bar com centralização automática e indicadores laterais */}
        <div className="relative bg-[#FAF9F6] dark:bg-[#12161D]">
          {canScrollLeft && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 bottom-0 w-9 bg-gradient-to-r from-[#FAF9F6] dark:from-[#12161D] to-transparent z-10 flex items-center pl-1"
            >
              <ChevronLeft className="w-4 h-4 text-[#78716C] dark:text-[#94A3B8]" />
            </div>
          )}
          <div
            ref={stepperRef}
            onScroll={updateStepperScrollHints}
            className="px-3 py-2 flex items-center gap-1 overflow-x-auto no-scrollbar scroll-smooth"
          >
            {WIZARD_STEPS.map((st, idx) => {
              const isCurrent = idx === stepIdx;
              const req = stepRequirements[idx];
              const isLocked = !isEditMode && idx > maxReachableIdx;
              const isComplete = isEditMode
                ? req.canProceed && !isCurrent
                : (req.canProceed && idx < firstIncompleteIdx) ||
                  (req.canProceed && allStepsComplete && !isCurrent);
              const hasIssue = !req.canProceed && (isEditMode || idx <= stepIdx);
              return (
                <button
                  key={st.id}
                  ref={(el) => {
                    stepButtonRefs.current[idx] = el;
                  }}
                  type="button"
                  disabled={isLocked}
                  title={isLocked ? 'Complete as etapas anteriores para liberar' : st.label}
                  onClick={() => {
                    if (!isLocked) setStepIdx(idx);
                  }}
                  className={`px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-colors ${
                    isCurrent
                      ? 'bg-[#7F1D1D] dark:bg-[#B8322E] text-white cursor-pointer'
                      : isLocked
                        ? 'text-[#A8A29E] dark:text-[#475569] opacity-55 cursor-not-allowed'
                        : hasIssue
                          ? 'text-[#B45309] dark:text-[#FCD34D] bg-[#FEF3C7]/40 dark:bg-[#2E2514]/50 hover:bg-[#FEF3C7]/70 cursor-pointer'
                          : isComplete
                            ? 'text-[#15803D] dark:text-[#4ADE80] hover:bg-[#EFEDE7] dark:hover:bg-[#1D2330] cursor-pointer'
                            : 'text-[#57534E] dark:text-[#94A3B8] hover:bg-[#EFEDE7] dark:hover:bg-[#1D2330] cursor-pointer'
                  }`}
                >
                  <span className="font-mono text-[10px]">
                    {isLocked ? (
                      <Lock className="w-3 h-3" />
                    ) : isComplete ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      idx + 1
                    )}
                  </span>
                  {st.shortLabel}
                  {hasIssue && !isCurrent && (
                    <span className="text-[10px] font-mono">!</span>
                  )}
                </button>
              );
            })}
          </div>
          {canScrollRight && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-0 bottom-0 w-9 bg-gradient-to-l from-[#FAF9F6] dark:from-[#12161D] to-transparent z-10 flex items-center justify-end pr-1"
            >
              <ChevronRight className="w-4 h-4 text-[#78716C] dark:text-[#94A3B8]" />
            </div>
          )}
        </div>
      </section>

      {/* Aviso de etapas com escolhas abertas no modo de edição */}
      {isEditMode && pendingEditSteps.length > 0 && (
        <div className="px-4 py-3 rounded-xl border border-[#B45309]/40 bg-[#FEF3C7]/60 dark:bg-[#2E2514]/70 text-xs text-[#92400E] dark:text-[#FCD34D] space-y-2">
          <div className="flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <p className="font-semibold">
              {pendingEditSteps.length === 1
                ? '1 etapa tem escolha em aberto (toque para revisar):'
                : `${pendingEditSteps.length} etapas têm escolhas em aberto (toque para revisar):`}
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {pendingEditSteps.map(({ st, idx, req }) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setStepIdx(idx)}
                title={req.missing.join(' · ')}
                className="px-2.5 py-1 rounded-lg bg-white/80 dark:bg-[#161A22]/80 border border-[#B45309]/40 text-[11px] font-semibold text-[#92400E] dark:text-[#FCD34D] hover:bg-white dark:hover:bg-[#1F2632] cursor-pointer"
              >
                {st.shortLabel} ({req.missing.length})
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Aviso automático de limpeza em cascata quando uma escolha perde sua fonte */}
      {cleanupNotice && cleanupNotice.length > 0 && (
        <div className="px-4 py-3 rounded-xl border border-[#B45309]/40 bg-[#FEF3C7]/70 dark:bg-[#2E2514] text-xs text-[#92400E] dark:text-[#FCD34D] flex items-start justify-between gap-3">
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
            className="p-1 hover:opacity-75 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Step Content */}
      <section className="bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl p-5 sm:p-6 space-y-6">
        {/* PASSO 1: ATRIBUTOS */}
        {step.id === 'atributos' && (
          <WizardAbilitiesStep
            character={character}
            computed={computed}
            cls={cls}
            onMethodChange={handleMethod}
            onRoll4d6={handleRoll4d6}
            onAssignStandard={handleAssignStandard}
            onAssignRolled={handleAssignRolled}
            onUpdateCharacter={onUpdateCharacter}
          />
        )}

        {/* PASSO 2: CLASSE */}
        {step.id === 'classe' && (
          <WizardClassStep
            character={character}
            cls={cls}
            progRow1={progRow1}
            enabledSources={enabledSources}
            onSelectClass={handleSelectClass}
            onOpenClassDetail={() => setClassDetailOpen(true)}
            onOpenSubclassPreview={() => setSubclassPreviewOpen(true)}
            onUpdateCharacter={onUpdateCharacter}
          />
        )}

        {/* PASSO 3: ANTECEDENTE (BIOGRAFIA / PROFISSÃO) */}
        {step.id === 'antecedente' && (
          <WizardBackgroundStep
            character={character}
            background={background}
            enabledSources={enabledSources}
            onSelectBackground={handleSelectBackground}
            onUpdateCharacter={onUpdateCharacter}
          />
        )}

        {/* PASSO 4: ESPÉCIE (RAÇA) */}
        {step.id === 'especie' && (
          <WizardSpeciesStep
            character={character}
            computed={computed}
            species={species}
            enabledSources={enabledSources}
            onSelectSpecies={handleSelectSpecies}
            onToggleSpeciesSkill={toggleSpeciesSkill}
            onUpdateCharacter={onUpdateCharacter}
            onApplySanitizedUpdate={applySanitizedUpdate}
          />
        )}

        {/* PASSO 5: PERÍCIAS, FERRAMENTAS E ESCOLHAS DE TALENTOS (PÓS-TALENTOS DE ORIGEM) */}
        {step.id === 'pericias' && (
          <WizardSkillsStep
            character={character}
            computed={computed}
            cls={cls}
            background={background}
            species={species}
            onToggleClassSkill={toggleClassSkill}
            onToggleSpeciesSkill={toggleSpeciesSkill}
            onUpdateCharacter={onUpdateCharacter}
            onApplySanitizedUpdate={applySanitizedUpdate}
          />
        )}

        {/* PASSO 5: EQUIPAMENTOS */}
        {step.id === 'equipamentos' && (
          <WizardEquipmentStep
            character={character}
            computed={computed}
            cls={cls}
            background={background}
            progRow1={progRow1}
            weaponSearch={weaponSearch}
            onWeaponSearchChange={setWeaponSearch}
            weaponFilter={weaponFilter}
            onWeaponFilterChange={setWeaponFilter}
            groupedWeapons={groupedWeapons}
            collapsedWeaponGroups={collapsedWeaponGroups}
            onToggleWeaponGroup={(family) =>
              setCollapsedWeaponGroups((prev) => ({
                ...prev,
                [family]: !prev[family],
              }))
            }
            onToggleWeapon={toggleWeapon}
            onToggleMastery={toggleMastery}
            rolledTrinket={rolledTrinket}
            onRollTrinket={handleRollTrinket}
            onRemoveTrinket={handleRemoveTrinket}
            onUpdateCharacter={onUpdateCharacter}
          />
        )}

        {/* PASSO 6: MAGIAS */}
        {step.id === 'magias' && (
          <WizardSpellsStep
            character={character}
            computed={computed}
            cls={cls}
            isSpellcaster={isSpellcaster}
            spellsCatalog={spellsCatalog}
            enabledSources={enabledSources}
            onPickSpellForSource={handlePickSpellForSource}
            onRemoveSpellFromSource={handleRemoveSpellFromSource}
            onOpenSpellPreview={() => setSpellPreviewOpen(true)}
          />
        )}

        {/* PASSO 7: NOME E RESUMO */}
        {step.id === 'resumo' && (
          <WizardSummaryStep
            character={character}
            computed={computed}
            species={species}
            cls={cls}
            background={background}
            onUpdateCharacter={onUpdateCharacter}
            onJumpToSkills={() =>
              setStepIdx(WIZARD_STEPS.findIndex((s) => s.id === 'pericias'))
            }
          />
        )}
      </section>

      {/* Aviso das escolhas obrigatórias restantes antes de avançar */}
      {!currentReq.canProceed && (
        <div
          role="status"
          className="px-4 py-2.5 rounded-xl border border-[#B45309]/40 bg-[#FEF3C7]/75 dark:bg-[#2E2514] text-xs text-[#92400E] dark:text-[#FCD34D]"
        >
          <span className="font-semibold">
            {isEditMode ? 'Pendências nesta etapa: ' : 'Para avançar: '}
          </span>
          {currentReq.missing.join(' · ')}
        </div>
      )}

      {/* Footer Nav fixo na base da tela para avançar sem precisar rolar */}
      <div className="sticky bottom-0 z-20 -mx-3.5 sm:-mx-4 lg:-mx-6 px-3.5 sm:px-4 lg:px-6 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-[#F4F3EF]/95 dark:bg-[#0F1115]/95 backdrop-blur-sm border-t border-[#E2DED5] dark:border-[#232A37] flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() =>
            stepIdx === 0
              ? isEditMode
                ? handleDiscardEdits()
                : onCancel()
              : setStepIdx((i) => i - 1)
          }
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#161A22] text-xs font-medium text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {stepIdx === 0
            ? isEditMode
              ? 'Descartar e voltar'
              : 'Voltar ao início'
            : 'Passo anterior'}
        </button>

        {stepIdx < WIZARD_STEPS.length - 1 ? (
          <button
            type="button"
            disabled={!isEditMode && !currentReq.canProceed}
            title={
              !isEditMode && !currentReq.canProceed
                ? currentReq.missing[0]
                : undefined
            }
            onClick={() => {
              if (!isEditMode && !currentReq.canProceed) return;
              setStepIdx((i) => i + 1);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-semibold hover:bg-[#651717] dark:hover:bg-[#9E2824] shadow-sm cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed disabled:hover:bg-[#7F1D1D] dark:disabled:hover:bg-[#B8322E]"
          >
            Próximo: {WIZARD_STEPS[stepIdx + 1].shortLabel}
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            disabled={!isEditMode && !allStepsComplete}
            title={
              !isEditMode && !allStepsComplete
                ? currentReq.missing[0] ?? 'Complete todas as etapas obrigatórias'
                : undefined
            }
            onClick={() => {
              if (!isEditMode && !allStepsComplete) return;
              handleFinish();
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-semibold hover:bg-[#651717] dark:hover:bg-[#9E2824] shadow-sm cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed disabled:hover:bg-[#7F1D1D] dark:disabled:hover:bg-[#B8322E]"
          >
            <Check className="w-4 h-4" />
            {isEditMode
              ? 'Salvar e voltar à ficha'
              : 'Concluir e abrir ficha (Nível 1)'}
          </button>
        )}
      </div>

      {/* Modais de consulta somente leitura para níveis/círculos futuros */}
      <ChoiceModal
        open={spellPreviewOpen}
        title={`Consulta de Magias Futuras (${cls?.name ?? 'Todas'})`}
        subtitle="Apenas visualização — magias de 2º círculo ou superior são liberadas ao subir de nível."
        items={futureSpellItems}
        selectedIds={[]}
        readOnly
        readOnlyMessage="Modo consulta: estas magias ainda não estão disponíveis no nível 1. Você poderá prepará-las quando desbloquear os espaços correspondentes."
        onClose={() => setSpellPreviewOpen(false)}
        onConfirm={() => {}}
      />

      <ChoiceModal
        open={subclassPreviewOpen}
        title={`Subclasses de ${cls?.name ?? ''}`}
        subtitle={`Desbloqueado no nível ${cls?.subclassUnlockLevel ?? 3}`}
        items={futureSubclassItems}
        selectedIds={[]}
        readOnly
        readOnlyMessage={`Modo consulta: a subclasse só pode ser escolhida quando você alcançar o nível ${cls?.subclassUnlockLevel ?? 3}.`}
        onClose={() => setSubclassPreviewOpen(false)}
        onConfirm={() => {}}
      />

      {classDetailOpen && cls && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={`Descrição completa de ${cls.name}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setClassDetailOpen(false);
          }}
        >
          <div className="w-full max-w-5xl max-h-[90vh] bg-white dark:bg-[#161A22] border border-[#D8D3C8] dark:border-[#2B3342] rounded-xl shadow-2xl flex flex-col overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#E5E2DA] dark:border-[#262D3B] flex items-center justify-between gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#7F1D1D] dark:text-[#F87171]">
                Referência Completa — {cls.name}
              </span>
              <button
                type="button"
                onClick={() => setClassDetailOpen(false)}
                aria-label="Fechar"
                className="p-1.5 rounded-lg text-[#57534E] dark:text-[#94A3B8] hover:bg-[#EFEDE7] dark:hover:bg-[#232A37] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 overflow-y-auto slim-scroll">
              <ClassFullDetail cls={cls} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
