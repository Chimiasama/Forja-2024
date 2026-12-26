import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Dices,
  Lock,
  Search,
  Shield,
  Sparkles,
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
import { getClassPortrait } from '../utils/classPortraits';
import { NameGeneratorButton } from './NameGeneratorButton';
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
import { ChoiceModal, ChoiceOptionItem } from './ChoiceModal';
import { ClassFullDetail } from './CompendiumLibrary';
import { FeatGrantPicker } from './FeatGrantPicker';

type WizardStepId =
  | 'atributos'
  | 'classe'
  | 'antecedente'
  | 'especie'
  | 'pericias'
  | 'equipamentos'
  | 'magias'
  | 'resumo';

const WIZARD_STEPS: { id: WizardStepId; label: string; shortLabel: string }[] = [
  { id: 'atributos', label: 'Atributos', shortLabel: 'Atributos' },
  { id: 'classe', label: 'Classe', shortLabel: 'Classe' },
  { id: 'antecedente', label: 'Antecedente', shortLabel: 'Antecedente' },
  { id: 'especie', label: 'Espécie', shortLabel: 'Espécie' },
  { id: 'pericias', label: 'Perícias e Ferramentas', shortLabel: 'Perícias' },
  { id: 'equipamentos', label: 'Equipamentos', shortLabel: 'Equip.' },
  { id: 'magias', label: 'Magias', shortLabel: 'Magias' },
  { id: 'resumo', label: 'Nome e Resumo', shortLabel: 'Resumo' },
];

interface NewCharacterWizardProps {
  character: Character;
  onUpdateCharacter: (updater: (c: Character) => Character) => void;
  onFinish: () => void;
  onCancel: () => void;
}

export function NewCharacterWizard({
  character,
  onUpdateCharacter,
  onFinish,
  onCancel,
}: NewCharacterWizardProps) {
  const [stepIdx, setStepIdx] = useState(0);
  const [spellPreviewOpen, setSpellPreviewOpen] = useState(false);
  const [subclassPreviewOpen, setSubclassPreviewOpen] = useState(false);
  const [classDetailOpen, setClassDetailOpen] = useState(false);
  const [cleanupNotice, setCleanupNotice] = useState<string[] | null>(null);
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
        return {
          ...prev,
          abilityMethod: method,
          baseAbilities: {
            str: STANDARD_ARRAY[0],
            dex: STANDARD_ARRAY[1],
            con: STANDARD_ARRAY[2],
            int: STANDARD_ARRAY[3],
            wis: STANDARD_ARRAY[4],
            cha: STANDARD_ARRAY[5],
          },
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
      return { ...prev, abilityMethod: method };
    });
  };

  const handleAssignStandard = (targetKey: AbilityKey, nextVal: number) => {
    onUpdateCharacter((prev) => {
      const currVal = prev.baseAbilities[targetKey];
      const nextBase = { ...prev.baseAbilities };
      const owner = ABILITY_ORDER.find((ab) => ab !== targetKey && nextBase[ab] === nextVal);
      if (owner) nextBase[owner] = currVal;
      nextBase[targetKey] = nextVal;
      return { ...prev, baseAbilities: nextBase };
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
      return { ...prev, rolledAbilityAssignments: assignments, baseAbilities: nextBase };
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
      const nextFeats = prev.featSelections.filter((f) => !f.slotId.startsWith('class-fs-'));
      const prog1 = nextCls.progression.find((r) => r.level === 1);
      if (prog1?.fightingStyleChoice) {
        const fsFeat = COMPENDIUM.feats.find((f) => f.category === 'Estilo de Luta');
        if (fsFeat) {
          nextFeats.push(
            buildFeatSelectionForSlot(
              'class-fs-1',
              'Estilo de Luta (Nível 1)',
              1,
              ['Estilo de Luta'],
              fsFeat.id
            )
          );
        }
      }
      const nextArmor = nextCls.armorTraining.includes('Pesada')
        ? 'cota-de-malha'
        : nextCls.armorTraining.includes('Média')
          ? 'brunea'
          : nextCls.armorTraining.includes('Leve')
            ? 'couro'
            : undefined;
      const nextShield = nextCls.armorTraining.includes('Escudos');
      const nextWeapons =
        nextCls.id === 'mago'
          ? ['bordao', 'adaga']
          : nextCls.id === 'ladino'
            ? ['adaga', 'arco-curto']
            : nextCls.id === 'clerigo'
              ? ['maca']
              : ['espada-longa', 'arco-longo'];

      return {
        ...prev,
        level: 1,
        classId: nextCls.id,
        subclassId: undefined,
        classSkillChoices: prev.classSkillChoices
          .filter((sk) => nextCls.skillOptions.includes(sk))
          .slice(0, nextCls.skillChoiceCount),
        expertiseSkills:
          nextCls.id === 'ladino'
            ? prev.expertiseSkills.slice(0, 2)
            : [],
        featSelections: nextFeats,
        equippedArmorId: nextArmor,
        hasShield: nextShield,
        equippedWeaponIds: nextWeapons,
        masteryWeaponIds: prog1?.weaponMasteries
          ? nextWeapons.slice(0, prog1.weaponMasteries)
          : [],
        selectedCantripIds: [],
        preparedSpellIds: [],
      };
    });
  };

  const handleSelectBackground = (bgId: string) => {
    const bg = COMPENDIUM.backgrounds.find((b) => b.id === bgId);
    if (!bg) return;
    applySanitizedUpdate((prev) => {
      const prevBgFeat = prev.featSelections.find((f) => f.slotId === 'bg-origin');
      return {
        ...prev,
        backgroundId: bg.id,
        backgroundAbilities: {
          mode: '2-1',
          plusTwo: bg.allowedAbilities[0],
          plusOne: bg.allowedAbilities[1],
        },
        featSelections: [
          ...prev.featSelections.filter((f) => f.slotId !== 'bg-origin'),
          buildFeatSelectionForSlot(
            'bg-origin',
            `Antecedente (${bg.name})`,
            1,
            ['Origem'],
            bg.originFeatId,
            prevBgFeat
          ),
        ],
        coins: {
          ...prev.coins,
          gp: bg.startingGold || prev.coins.gp,
        },
      };
    });
  };

  const handleSelectSpecies = (speciesId: string) => {
    const sp = COMPENDIUM.species.find((s) => s.id === speciesId);
    if (!sp) return;
    applySanitizedUpdate((prev) => {
      const prevSpFeat = prev.featSelections.find((f) => f.slotId === 'species-origin-1');
      const nextFeats = prev.featSelections.filter((f) => !f.slotId.startsWith('species-origin-'));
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
        ...prev,
        speciesId: sp.id,
        lineageId: sp.lineages?.[0]?.id,
        chosenSize: sp.sizes.includes(prev.chosenSize) ? prev.chosenSize : sp.sizes[0],
        speciesSkillChoices: sp.extraSkillChoiceCount
          ? prev.speciesSkillChoices.slice(0, sp.extraSkillChoiceCount)
          : [],
        featSelections: nextFeats,
      };
    });
  };

  const handleFinish = () => {
    const fresh = computeCharacter(character);
    onUpdateCharacter((prev) => ({
      ...prev,
      level: 1,
      currentHp: fresh.maxHp,
    }));
    onFinish();
  };

  const toggleClassSkill = (sk: SkillKey) => {
    const max = cls?.skillChoiceCount ?? 2;
    const classSourceLabel = cls ? `Classe (${cls.name})` : '';
    const ownedElsewhere = (computed.skillSources[sk] ?? []).some(
      (s) => s !== classSourceLabel && !s.startsWith('Classe (')
    );
    onUpdateCharacter((prev) => {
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
    onUpdateCharacter((prev) => {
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

  const toggleCantrip = (spId: string) => {
    const max = computed.spellcasting.maxCantrips;
    onUpdateCharacter((prev) => {
      if (prev.selectedCantripIds.includes(spId)) {
        return { ...prev, selectedCantripIds: prev.selectedCantripIds.filter((id) => id !== spId) };
      }
      if (prev.selectedCantripIds.length >= max) return prev;
      return { ...prev, selectedCantripIds: [...prev.selectedCantripIds, spId] };
    });
  };

  const togglePreparedSpell = (spId: string) => {
    const max = computed.spellcasting.maxPreparedSpells;
    onUpdateCharacter((prev) => {
      if (prev.preparedSpellIds.includes(spId)) {
        return { ...prev, preparedSpellIds: prev.preparedSpellIds.filter((id) => id !== spId) };
      }
      if (prev.preparedSpellIds.length >= max) return prev;
      return { ...prev, preparedSpellIds: [...prev.preparedSpellIds, spId] };
    });
  };

  const futureSpellItems: ChoiceOptionItem[] = useMemo(() => {
    return (spellsCatalog ?? [])
      .filter((s) => s.level > 1 && (!cls || s.classIds.includes(cls.id)))
      .sort((a, b) => a.level - b.level)
      .map((s) => ({
        id: s.id,
        title: s.name,
        subtitle: `${s.level}º círculo · ${s.school}${s.concentration ? ' · Conc.' : ''}${s.ritual ? ' · Ritual' : ''}`,
        metaRight: s.castingTime,
        description: s.description,
        extraLine: `Alcance: ${s.range} · Duração: ${s.duration}`,
      }));
  }, [cls, spellsCatalog]);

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
    return (cls?.subclasses ?? []).map((sc) => ({
      id: sc.id,
      title: sc.name,
      subtitle: `Subclasse de ${cls?.name ?? ''} · Nível ${cls?.subclassUnlockLevel ?? 3}`,
      description: sc.summary,
      bullets: sc.features.map((f) => `Nível ${f.level ?? 3} — ${f.name}: ${f.description}`),
    }));
  }, [cls]);

  return (
    <div className="space-y-5 w-full">
      {/* Header + Stepper */}
      <section className="bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E5E2DA] dark:border-[#262D3B] flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider text-[#7F1D1D] dark:text-[#F87171]">
              Criação de Personagem · Nível 1
            </p>
            <h1 className="font-display text-3xl font-bold text-[#1C1917] dark:text-[#F8FAFC] leading-tight">
              Passo {stepIdx + 1} de {WIZARD_STEPS.length}: {step.label}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleFinish}
              className="px-3 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium text-[#57534E] dark:text-[#CBD5E1] hover:text-[#1C1917] dark:hover:text-white hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632] cursor-pointer"
            >
              Pular para a ficha
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-[#57534E] dark:text-[#94A3B8] hover:text-[#1C1917] dark:hover:text-white cursor-pointer"
            >
              Voltar ao início
            </button>
          </div>
        </div>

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
              const isPast = idx < stepIdx;
              const hasPendingSkills =
                st.id === 'pericias' &&
                computed.issues.some(
                  (i) =>
                    i.severity === 'pendente' &&
                    (i.id === 'class-skills' ||
                      i.id === 'species-skills' ||
                      i.id.startsWith('feat-grant-'))
                );
              return (
                <button
                  key={st.id}
                  ref={(el) => {
                    stepButtonRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => setStepIdx(idx)}
                  className={`px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 flex items-center gap-2 transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-[#7F1D1D] dark:bg-[#B8322E] text-white'
                      : hasPendingSkills
                        ? 'text-[#B45309] dark:text-[#FCD34D] bg-[#FEF3C7]/40 dark:bg-[#2E2514]/50 hover:bg-[#FEF3C7]/70'
                        : isPast
                          ? 'text-[#15803D] dark:text-[#4ADE80] hover:bg-[#EFEDE7] dark:hover:bg-[#1D2330]'
                          : 'text-[#57534E] dark:text-[#94A3B8] hover:bg-[#EFEDE7] dark:hover:bg-[#1D2330]'
                  }`}
                >
                  <span className="font-mono text-[10px]">
                    {isPast && !hasPendingSkills ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                  </span>
                  {st.shortLabel}
                  {hasPendingSkills && (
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
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-[#57534E] dark:text-[#CBD5E1]">
                Distribua os 6 atributos base do seu personagem. Os bônus de{' '}
                <strong className="text-[#1C1917] dark:text-white">+2/+1</strong> ou{' '}
                <strong className="text-[#1C1917] dark:text-white">+1/+1/+1</strong> serão definidos no passo de Antecedente.
              </p>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EFEDE7] dark:bg-[#11151C] rounded-lg">
                  {(
                    [
                      ['point_buy', 'Compra (27 pts)'],
                      ['standard_array', 'Matriz Padrão'],
                      ['rolled', 'Rolagem 4d6↓'],
                      ['manual', 'Livre'],
                    ] as [AbilityGenerationMethod, string][]
                  ).map(([m, label]) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => handleMethod(m)}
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
                  onClick={handleRoll4d6}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632] cursor-pointer"
                >
                  <Dices className="w-3.5 h-3.5" />
                  Rolar 4d6↓
                </button>
                {cls && COMPENDIUM.standardArrayByClass[cls.id] && (
                  <button
                    type="button"
                    title="Aplica a Matriz Padrão (15, 14, 13, 12, 10, 8) sugerida para a classe selecionada no Passo 2."
                    onClick={() =>
                      onUpdateCharacter((prev) => ({
                        ...prev,
                        abilityMethod: 'standard_array',
                        baseAbilities: { ...COMPENDIUM.standardArrayByClass[cls.id] },
                      }))
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium text-[#7F1D1D] dark:text-[#F87171] hover:bg-[#FAF5F5] dark:hover:bg-[#2A191B] cursor-pointer"
                  >
                    Preset Matriz Padrão ({cls.name})
                  </button>
                )}
              </div>
            </div>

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
                const nextCost =
                  bd.base < 15
                    ? (POINT_BUY_COSTS[bd.base + 1] ?? 99) - (POINT_BUY_COSTS[bd.base] ?? 0)
                    : 99;
                const canInc = bd.base < 15 && computed.pointBuyRemaining >= nextCost;
                return (
                  <div
                    key={k}
                    className="p-4 rounded-xl border border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] flex flex-col justify-between gap-3 tabular-nums"
                  >
                    <div className="flex items-baseline justify-between">
                      <span className="text-sm font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                        {ABILITY_LABELS[k].full}
                      </span>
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
                          onChange={(e) => handleAssignStandard(k, Number(e.target.value))}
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
                          onChange={(e) => handleAssignRolled(k, Number(e.target.value))}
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
                          Final: <strong className="text-[#1C1917] dark:text-white">{computed.abilities[k]}</strong>
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* PASSO 2: CLASSE */}
        {step.id === 'classe' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm text-[#57534E] dark:text-[#CBD5E1]">
                Escolha sua classe base. Subclasses e habilidades avançadas ficam bloqueadas até o nível correspondente — mas você pode consultá-las abaixo.
              </p>
              {cls && (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setClassDetailOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium text-[#7F1D1D] dark:text-[#F87171] hover:bg-[#FAF5F5] dark:hover:bg-[#2A191B] cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    Ver tabela 1–20 e descrição
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubclassPreviewOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium text-[#92400E] dark:text-[#FCD34D] hover:bg-[#FEF3C7]/40 dark:hover:bg-[#2E2514] cursor-pointer"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    Consultar subclasses (nv. {cls.subclassUnlockLevel})
                  </button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {COMPENDIUM.classes.map((c) => {
                const selected = c.id === character.classId;
                const portrait = getClassPortrait(c.id);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => handleSelectClass(c.id)}
                    className={`p-3 rounded-xl border text-left transition-colors cursor-pointer flex items-center gap-3 ${
                      selected
                        ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#F9F0F0] dark:bg-[#2A191B] shadow-sm'
                        : 'border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] hover:border-[#B9B2A4] dark:hover:border-[#3B4559]'
                    }`}
                  >
                    {portrait ? (
                      <img
                        src={portrait}
                        alt={c.name}
                        loading="lazy"
                        className="w-16 h-20 rounded-lg object-cover object-top shrink-0 ring-1 ring-black/15 dark:ring-white/10"
                      />
                    ) : (
                      <div className="w-16 h-20 rounded-lg bg-[#1C212C] text-[#CBD5E1] flex items-center justify-center font-display text-2xl font-bold shrink-0 ring-1 ring-black/15 dark:ring-white/10">
                        {c.name.slice(0, 1)}
                      </div>
                    )}
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-display text-xl font-bold text-[#1C1917] dark:text-[#F8FAFC] truncate">
                          {c.name}
                        </span>
                        <span className="font-mono text-xs font-semibold text-[#7F1D1D] dark:text-[#F87171] shrink-0">
                          d{c.hitDie}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8] truncate">
                        {c.primaryAbilities.map((a) => ABILITY_LABELS[a].short).join(' / ')}
                        {c.spellcasting ? ` · Magia (${ABILITY_LABELS[c.spellcasting.ability].short})` : ' · Marcial'}
                      </p>
                      <p className="text-[11px] text-[#57534E] dark:text-[#CBD5E1] line-clamp-2">
                        {c.summary}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {cls && (
              <div className="pt-4 border-t border-[#E5E2DA] dark:border-[#262D3B] space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
                  Escolhas de Nível 1 — {cls.name}
                </h3>

                {/* Aviso: perícias escolhidas após Antecedente e Espécie */}
                <div className="p-3 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E] dark:text-[#94A3B8]">
                  <span>
                    <strong className="text-[#1C1917] dark:text-[#F1F5F9]">Perícias ({cls.skillChoiceCount} de {cls.name}):</strong>{' '}
                    definidas no passo <strong>5. Perícias e Ferramentas</strong>, após Antecedente, Espécie e Talentos de Origem (evitando escolhas repetidas).
                  </span>
                  <button
                    type="button"
                    onClick={() => setStepIdx(WIZARD_STEPS.findIndex((s) => s.id === 'pericias'))}
                    className="text-[#7F1D1D] dark:text-[#F87171] font-semibold hover:underline cursor-pointer"
                  >
                    Ir para Perícias
                  </button>
                </div>

                {/* Estilo de Luta (ex.: Guerreiro nv. 1) */}
                {progRow1?.fightingStyleChoice && (
                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                      Estilo de Luta (Nível 1)
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {COMPENDIUM.feats
                        .filter((f) => f.category === 'Estilo de Luta')
                        .map((fs) => {
                          const selected =
                            character.featSelections.find((s) => s.slotId === 'class-fs-1')?.featId === fs.id;
                          return (
                            <button
                              key={fs.id}
                              type="button"
                              onClick={() =>
                                onUpdateCharacter((prev) => ({
                                  ...prev,
                                  featSelections: [
                                    ...prev.featSelections.filter((s) => s.slotId !== 'class-fs-1'),
                                    {
                                      slotId: 'class-fs-1',
                                      sourceLabel: 'Estilo de Luta (Nível 1)',
                                      levelAcquired: 1,
                                      allowedCategories: ['Estilo de Luta'],
                                      featId: fs.id,
                                    },
                                  ],
                                }))
                              }
                              className={`p-3 rounded-lg border text-left cursor-pointer ${
                                selected
                                  ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#F9F0F0] dark:bg-[#2A191B]'
                                  : 'border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D]'
                              }`}
                            >
                              <p className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                                {fs.name}
                              </p>
                              <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8] mt-0.5">
                                {fs.summary}
                              </p>
                            </button>
                          );
                        })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* PASSO 3: ANTECEDENTE (BIOGRAFIA / PROFISSÃO) */}
        {step.id === 'antecedente' && (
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
                    onClick={() => handleSelectBackground(bg.id)}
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
        )}

        {/* PASSO 4: ESPÉCIE (RAÇA) */}
        {step.id === 'especie' && (
          <div className="space-y-6">
            <p className="text-sm text-[#57534E] dark:text-[#CBD5E1]">
              Escolha sua <strong className="text-[#1C1917] dark:text-white">Espécie (Raça)</strong>, linhagem e tamanho.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {COMPENDIUM.species.map((sp) => {
                const selected = sp.id === character.speciesId;
                return (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() => handleSelectSpecies(sp.id)}
                    className={`p-4 rounded-xl border text-left transition-colors cursor-pointer space-y-2 ${
                      selected
                        ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#F9F0F0] dark:bg-[#2A191B]'
                        : 'border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] hover:border-[#B9B2A4] dark:hover:border-[#3B4559]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-2xl font-bold text-[#1C1917] dark:text-[#F8FAFC]">
                        {sp.name}
                      </span>
                      <span className="font-mono text-xs text-[#57534E] dark:text-[#94A3B8]">
                        {Math.round(sp.baseSpeed * 0.3 * 10) / 10} m
                      </span>
                    </div>
                    <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                      {sp.sizes.join(' / ')}
                      {sp.darkvision ? ` · Visão no escuro ${sp.darkvision * 0.3} m` : ''}
                    </p>
                    <p className="text-xs text-[#57534E] dark:text-[#CBD5E1] line-clamp-2">
                      {sp.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            {species && (
              <div className="pt-4 border-t border-[#E5E2DA] dark:border-[#262D3B] grid grid-cols-1 sm:grid-cols-2 gap-4">
                {species.lineages && species.lineages.length > 0 && (
                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                      Linhagem de {species.name}
                    </span>
                    <select
                      value={character.lineageId ?? species.lineages[0].id}
                      onChange={(e) => onUpdateCharacter((p) => ({ ...p, lineageId: e.target.value }))}
                      className="w-full px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-xs"
                    >
                      {species.lineages.map((l) => (
                        <option key={l.id} value={l.id}>
                          {l.name}
                        </option>
                      ))}
                    </select>
                  </label>
                )}

                {species.sizes.length > 1 && (
                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                      Tamanho
                    </span>
                    <select
                      value={character.chosenSize}
                      onChange={(e) =>
                        onUpdateCharacter((p) => ({
                          ...p,
                          chosenSize: e.target.value as Character['chosenSize'],
                        }))
                      }
                      className="w-full px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-xs"
                    >
                      {species.sizes.map((sz) => (
                        <option key={sz} value={sz}>
                          {sz}
                        </option>
                      ))}
                    </select>
                  </label>
                )}

                {species.lineages && species.lineages.length > 0 && (() => {
                  const selLineage = species.lineages.find((l) => l.id === character.lineageId) ?? species.lineages[0];
                  return (
                    <div className="sm:col-span-2 p-4 rounded-xl bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] space-y-2.5 text-xs">
                      <p className="text-[#1C1917] dark:text-[#E2E8F0] leading-relaxed">{selLineage.description}</p>
                      {selLineage.lore && (
                        <p className="text-[#57534E] dark:text-[#94A3B8] italic">{selLineage.lore}</p>
                      )}
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-mono text-[#7F1D1D] dark:text-[#F87171]">
                        {selLineage.overrideSpeedFeet && (
                          <span>Deslocamento: {Math.round(selLineage.overrideSpeedFeet * 0.3 * 10) / 10} m</span>
                        )}
                        {selLineage.overrideDarkvisionFeet && (
                          <span>Visão no Escuro: {Math.round(selLineage.overrideDarkvisionFeet * 0.3 * 10) / 10} m</span>
                        )}
                      </div>
                      {selLineage.spellsByLevel && selLineage.spellsByLevel.length > 0 && (
                        <div className="pt-2 border-t border-[#E5E2DA] dark:border-[#262D3B] flex flex-wrap gap-3 text-[11px]">
                          {selLineage.spellsByLevel.map((sp) => (
                            <span key={`${sp.level}-${sp.name}`} className="text-[#57534E] dark:text-[#CBD5E1]">
                              <strong className="font-mono">Nv.{sp.level}:</strong> {sp.name}
                            </span>
                          ))}
                        </div>
                      )}
                      {selLineage.allowsSpellcastingAbilityChoice && (
                        <div className="pt-2 border-t border-[#E5E2DA] dark:border-[#262D3B] flex items-center gap-2">
                          <span className="text-[11px] font-semibold">Atributo de conjuração da linhagem:</span>
                          {(['int', 'wis', 'cha'] as const).map((ab) => (
                            <button
                              key={ab}
                              type="button"
                              onClick={() => onUpdateCharacter((p) => ({ ...p, lineageSpellcastingAbility: ab }))}
                              className={`px-2.5 py-1 rounded border text-[11px] font-mono cursor-pointer ${
                                (character.lineageSpellcastingAbility ?? 'int') === ab
                                  ? 'bg-[#7F1D1D] dark:bg-[#B8322E] border-[#7F1D1D] dark:border-[#B8322E] text-white'
                                  : 'border-[#DCD7CD] dark:border-[#2B3342]'
                              }`}
                            >
                              {ABILITY_LABELS[ab].short}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })()}

                {species.extraSkillChoiceCount ? (
                  <div className="sm:col-span-2 space-y-2">
                    <span className="block text-xs font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                      {species.extraSkillChoiceLabel ?? `Perícia extra de ${species.name}`} ({character.speciesSkillChoices.length}/{species.extraSkillChoiceCount})
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {(species.extraSkillOptions
                        ? COMPENDIUM.skills.filter((d) => species.extraSkillOptions!.includes(d.key))
                        : COMPENDIUM.skills
                      ).map((def) => {
                        const checked = character.speciesSkillChoices.includes(def.key);
                        return (
                          <button
                            key={def.key}
                            type="button"
                            onClick={() => toggleSpeciesSkill(def.key)}
                            className={`px-2.5 py-1 rounded-md border text-[11px] font-medium cursor-pointer ${
                              checked
                                ? 'bg-[#7F1D1D] dark:bg-[#B8322E] border-[#7F1D1D] dark:border-[#B8322E] text-white'
                                : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#1C1917] dark:text-[#E2E8F0]'
                            }`}
                          >
                            {def.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : null}

                {species.extraOriginFeatCount ? (() => {
                  const currentSpFeatId =
                    character.featSelections.find((f) => f.slotId === 'species-origin-1')?.featId ?? '';
                  const currentSpSpec = getFeatGrantSpec(currentSpFeatId);
                  return (
                    <div className="sm:col-span-2 space-y-2">
                      <span className="block text-xs font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                        Talento de Origem extra ({species.name})
                      </span>
                      <select
                        value={currentSpFeatId}
                        onChange={(e) => {
                          const nextFeatId = e.target.value;
                          applySanitizedUpdate((p) => {
                            const prevSel = p.featSelections.find((f) => f.slotId === 'species-origin-1');
                            return {
                              ...p,
                              featSelections: [
                                ...p.featSelections.filter((f) => f.slotId !== 'species-origin-1'),
                                buildFeatSelectionForSlot(
                                  'species-origin-1',
                                  `Espécie (${species.name})`,
                                  1,
                                  ['Origem'],
                                  nextFeatId,
                                  prevSel
                                ),
                              ],
                            };
                          });
                        }}
                        className="w-full sm:w-80 px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-xs"
                      >
                        {COMPENDIUM.feats
                          .filter((f) => f.category === 'Origem')
                          .map((f) => (
                            <option key={f.id} value={f.id}>
                              {f.name}
                            </option>
                          ))}
                      </select>
                      {currentSpSpec?.mode && (
                        <p className="text-[11px] text-[#7F1D1D] dark:text-[#FCA5A5]">
                          Este talento concede escolhas extras ({currentSpSpec.label}) — configure no próximo passo <strong>5. Perícias e Ferramentas</strong>.
                        </p>
                      )}
                    </div>
                  );
                })() : null}
              </div>
            )}
          </div>
        )}

        {/* PASSO 5: PERÍCIAS, FERRAMENTAS E ESCOLHAS DE TALENTOS (PÓS-TALENTOS DE ORIGEM) */}
        {step.id === 'pericias' && (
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
                        onClick={() => toggleClassSkill(sk)}
                        className={`px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer transition-colors disabled:cursor-not-allowed ${
                          checked
                            ? 'bg-[#7F1D1D] dark:bg-[#B8322E] border-[#7F1D1D] dark:border-[#B8322E] text-white'
                            : ownedElsewhere
                              ? 'border-[#E5E2DA] dark:border-[#232A37] text-[#A8A29E] dark:text-[#475569] line-through'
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
                        onClick={() => toggleSpeciesSkill(def.key)}
                        className={`px-2.5 py-1 rounded-md border text-[11px] font-medium cursor-pointer disabled:cursor-not-allowed ${
                          checked
                            ? 'bg-[#7F1D1D] dark:bg-[#B8322E] border-[#7F1D1D] dark:border-[#B8322E] text-white'
                            : otherOwned
                              ? 'border-[#E5E2DA] dark:border-[#232A37] text-[#A8A29E] dark:text-[#475569] line-through'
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

            {/* Escolhas de Talentos ativos que concedem perícias / ferramentas (Habilidoso, Artifista, Músico, etc.) */}
            {(() => {
              const grantSlots = computed.requiredFeatSlots
                .map((slot) => {
                  const sel = character.featSelections.find((f) => f.slotId === slot.slotId);
                  if (!sel || sel.isAsi || !sel.featId) return null;
                  const feat = COMPENDIUM.feats.find((f) => f.id === sel.featId);
                  const spec = getFeatGrantSpec(feat?.id);
                  if (!feat || !spec?.mode) return null;
                  return { sel, feat };
                })
                .filter((x): x is { sel: (typeof character.featSelections)[number]; feat: (typeof COMPENDIUM.feats)[number] } => Boolean(x));

              if (grantSlots.length === 0) return null;
              return (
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
                          applySanitizedUpdate((p) => ({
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
              );
            })()}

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
                          <span className="text-[#78716C] dark:text-[#64748B] truncate text-[10px]">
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
                        <span className="text-[#78716C] dark:text-[#64748B] truncate text-[10px]">
                          {t.sources.join(', ')}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* PASSO 5: EQUIPAMENTOS */}
        {step.id === 'equipamentos' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] tabular-nums">
              <div>
                <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                  Carga inicial calculada automaticamente
                </p>
                <p className="font-mono text-base font-bold text-[#1C1917] dark:text-white">
                  {formatKg(computed.encumbrance.totalCarriedKg)} / {formatKg(computed.encumbrance.carryingCapacityKg)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">CA atual / Ouro</p>
                <p className="font-mono text-base font-bold text-[#7F1D1D] dark:text-[#F87171]">
                  CA {computed.armorClass} · {formatGp(computed.encumbrance.totalCoinsGp)}
                </p>
              </div>
            </div>

            {/* Pacote Inicial Oficial da Classe (Opção A / Opção B) */}
            {cls && cls.startingEquipmentOptions.length > 0 && (
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                    Equipamento inicial de {cls.name} (Opção A ou B)
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {cls.startingEquipmentOptions.map((opt) => {
                    const selected = character.startingEquipmentOptionId === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          onUpdateCharacter((p) => {
                            const kept = p.inventoryItems.filter(
                              (it) => !it.id.startsWith('starting-eq-')
                            );
                            const added = opt.items.map((label, idx) => ({
                              id: `starting-eq-${opt.id}-${idx}`,
                              name: label,
                              category: 'Equipamento' as const,
                              quantity: 1,
                              weightKg: 0.5,
                              valueGp: 0,
                              containerId: 'mochila',
                            }));
                            const bgGold =
                              (p.backgroundEquipmentOption ?? 'A') === 'B'
                                ? 50
                                : background?.startingGold ?? 0;
                            return {
                              ...p,
                              startingEquipmentOptionId: opt.id,
                              inventoryItems: [...kept, ...added],
                              coins: {
                                ...p.coins,
                                gp: opt.gold + bgGold,
                              },
                            };
                          });
                        }}
                        className={`p-3.5 rounded-xl border text-left text-xs space-y-1.5 cursor-pointer transition-colors ${
                          selected
                            ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#F9F0F0] dark:bg-[#2A191B]'
                            : 'border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] hover:border-[#B9B2A4] dark:hover:border-[#3B4559]'
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                            {opt.label}
                          </span>
                          <span className="font-mono text-[11px] font-semibold text-[#7F1D1D] dark:text-[#F87171]">
                            {opt.gold} PO
                          </span>
                        </div>
                        {opt.items.length > 0 ? (
                          <p className="text-[11px] text-[#57534E] dark:text-[#CBD5E1]">
                            {opt.items.join(', ')}
                          </p>
                        ) : (
                          <p className="text-[11px] text-[#57534E] dark:text-[#CBD5E1]">
                            Apenas ouro inicial para comprar equipamento livremente.
                          </p>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Pacote Inicial do Antecedente (Opção A / Opção B: 50 PO) */}
            {background && (
              <div className="space-y-2.5">
                <span className="block text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                  Equipamento inicial de {background.name} (Opção A ou B)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(['A', 'B'] as const).map((mode) => {
                    const selected = (character.backgroundEquipmentOption ?? 'A') === mode;
                    const optGold = mode === 'B' ? 50 : background.startingGold;
                    return (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => {
                          onUpdateCharacter((p) => {
                            const kept = p.inventoryItems.filter(
                              (it) => !it.id.startsWith('bg-eq-')
                            );
                            const added =
                              mode === 'A'
                                ? background.startingEquipment.map((label, idx) => ({
                                    id: `bg-eq-${background.id}-${idx}`,
                                    name: label,
                                    category: 'Equipamento' as const,
                                    quantity: 1,
                                    weightKg: 0.5,
                                    valueGp: 0,
                                    containerId: 'mochila',
                                  }))
                                : [];
                            const clsOpt = cls?.startingEquipmentOptions.find(
                              (o) => o.id === p.startingEquipmentOptionId
                            );
                            const clsGold = clsOpt?.gold ?? 0;
                            return {
                              ...p,
                              backgroundEquipmentOption: mode,
                              inventoryItems: [...kept, ...added],
                              coins: {
                                ...p.coins,
                                gp: clsGold + optGold,
                              },
                            };
                          });
                        }}
                        className={`p-3.5 rounded-xl border text-left text-xs space-y-1.5 cursor-pointer transition-colors ${
                          selected
                            ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#F9F0F0] dark:bg-[#2A191B]'
                            : 'border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] hover:border-[#B9B2A4] dark:hover:border-[#3B4559]'
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                            {mode === 'A' ? 'Opção A (Pacote do Antecedente)' : 'Opção B (Apenas Ouro)'}
                          </span>
                          <span className="font-mono text-[11px] font-semibold text-[#7F1D1D] dark:text-[#F87171]">
                            {optGold} PO
                          </span>
                        </div>
                        <p className="text-[11px] text-[#57534E] dark:text-[#CBD5E1]">
                          {mode === 'A'
                            ? background.startingEquipment.join(', ')
                            : 'Recebe 50 PO em vez do pacote inicial do antecedente.'}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Armadura & Escudo (sincronizados com o inventário do personagem) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                  Armadura inicial
                </span>
                <select
                  value={character.equippedArmorId ?? ''}
                  onChange={(e) => {
                    const nextArmorId = e.target.value || undefined;
                    onUpdateCharacter((p) => ({
                      ...p,
                      equippedArmorId: nextArmorId,
                      inventoryItems: nextArmorId
                        ? ensureArmorInInventory(p, nextArmorId)
                        : p.inventoryItems,
                    }));
                  }}
                  className="w-full px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-xs"
                >
                  <option value="">Sem armadura (Defesa base / sem armadura)</option>
                  {COMPENDIUM.armors.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.name} ({a.category}, CA {a.baseAc}, {formatKg(a.weightKg)})
                    </option>
                  ))}
                </select>
              </label>

              <div className="space-y-1.5">
                <span className="block text-xs font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                  Escudo (+2 CA · 3 kg)
                </span>
                <button
                  type="button"
                  aria-pressed={character.hasShield}
                  onClick={() =>
                    onUpdateCharacter((p) => {
                      const nextShield = !p.hasShield;
                      return {
                        ...p,
                        hasShield: nextShield,
                        inventoryItems: nextShield
                          ? ensureShieldInInventory(p)
                          : p.inventoryItems,
                      };
                    })
                  }
                  className={`w-full inline-flex items-center justify-center gap-2 p-2 rounded-lg border cursor-pointer text-xs font-semibold transition-colors ${
                    character.hasShield
                      ? 'bg-[#7F1D1D] dark:bg-[#B8322E] border-transparent text-white'
                      : 'border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-[#1C1917] dark:text-[#E2E8F0] hover:border-[#9B2C2C]'
                  }`}
                >
                  <Shield className="w-3.5 h-3.5" />
                  {character.hasShield ? 'Com escudo' : 'Sem escudo'}
                </button>
              </div>
            </div>

            {/* Armas iniciais (busca + filtros + seções colapsáveis) */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                  Armas iniciais ({character.equippedWeaponIds.length} selecionadas)
                </span>
                <span className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                  Filtre por família ou busque pelo nome
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1 max-w-xs">
                  <Search className="w-3.5 h-3.5 text-[#78716C] absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={weaponSearch}
                    onChange={(e) => setWeaponSearch(e.target.value)}
                    placeholder="Buscar arma, dano ou maestria..."
                    className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-xs"
                  />
                </div>
                <div className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-0.5">
                  {(['all', 'Simples', 'Marcial', ...WEAPON_FAMILY_ORDER.slice(0, 5)] as string[]).map(
                    (f) => {
                      const active = weaponFilter === f;
                      const label =
                        f === 'all'
                          ? 'Todas'
                          : f === 'À Distância e Armas de Fogo'
                            ? 'À Distância'
                            : f;
                      return (
                        <button
                          key={f}
                          type="button"
                          onClick={() => setWeaponFilter(f)}
                          className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                            active
                              ? 'bg-[#7F1D1D] dark:bg-[#B8322E] text-white border-transparent'
                              : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#94A3B8]'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              <div className="space-y-2">
                {groupedWeapons.length === 0 ? (
                  <p className="text-xs text-[#57534E] dark:text-[#94A3B8] py-4 text-center border border-dashed border-[#DCD7CD] dark:border-[#2B3342] rounded-lg">
                    Nenhuma arma encontrada para este filtro.
                  </p>
                ) : (
                  groupedWeapons.map(({ key: family, items: familyWeapons }) => {
                    const hasSelectedInFamily = familyWeapons.some((w) =>
                      character.equippedWeaponIds.includes(w.id)
                    );
                    const isOpen =
                      weaponSearch.trim().length > 0 ||
                      weaponFilter !== 'all' ||
                      hasSelectedInFamily ||
                      !collapsedWeaponGroups[family];
                    return (
                      <div
                        key={family}
                        className="border border-[#E5E2DA] dark:border-[#262D3B] rounded-xl overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setCollapsedWeaponGroups((prev) => ({
                              ...prev,
                              [family]: !prev[family],
                            }))
                          }
                          className="w-full px-3.5 py-2 bg-[#FAF9F6] dark:bg-[#12161D] flex items-center justify-between text-xs font-semibold text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#EFEDE7] dark:hover:bg-[#1C212C] cursor-pointer"
                        >
                          <span className="flex items-center gap-1.5">
                            {isOpen ? (
                              <ChevronDown className="w-3.5 h-3.5 text-[#57534E]" />
                            ) : (
                              <ChevronRight className="w-3.5 h-3.5 text-[#57534E]" />
                            )}
                            {family}{' '}
                            <span className="font-mono text-[11px] font-normal text-[#78716C] dark:text-[#94A3B8]">
                              ({familyWeapons.length})
                            </span>
                          </span>
                          {hasSelectedInFamily && (
                            <span className="font-mono text-[10px] text-[#7F1D1D] dark:text-[#FCA5A5]">
                              {familyWeapons.filter((w) => character.equippedWeaponIds.includes(w.id)).length} selec.
                            </span>
                          )}
                        </button>
                        {isOpen && (
                          <div className="p-2.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                            {familyWeapons.map((w) => {
                              const selected = character.equippedWeaponIds.includes(w.id);
                              return (
                                <button
                                  key={w.id}
                                  type="button"
                                  onClick={() => toggleWeapon(w.id)}
                                  className={`px-3 py-2 rounded-lg border text-left text-xs cursor-pointer transition-colors ${
                                    selected
                                      ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#F9F0F0] dark:bg-[#2A191B]'
                                      : 'border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D]'
                                  }`}
                                >
                                  <div className="flex items-baseline justify-between gap-2">
                                    <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                                      {w.name}
                                    </span>
                                    <span className="font-mono text-[11px] text-[#7F1D1D] dark:text-[#F87171]">
                                      {w.damageDice}
                                    </span>
                                  </div>
                                  <span className="block text-[10px] text-[#57534E] dark:text-[#94A3B8] mt-0.5">
                                    {getWeaponComplexity(w)} · {w.damageType} · {w.mastery} · {formatKg(w.weightKg)}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Maestrias de arma se a classe tiver no nível 1 */}
            {progRow1?.weaponMasteries ? (
              <div className="space-y-2 pt-3 border-t border-[#E5E2DA] dark:border-[#262D3B]">
                <span className="block text-xs font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                  Maestrias de arma ({character.masteryWeaponIds.length}/{progRow1.weaponMasteries})
                </span>
                <div className="flex flex-wrap gap-2">
                  {character.equippedWeaponIds.map((wId) => {
                    const w = COMPENDIUM.weapons.find((x) => x.id === wId);
                    if (!w) return null;
                    const active = character.masteryWeaponIds.includes(wId);
                    return (
                      <button
                        key={wId}
                        type="button"
                        title={WEAPON_MASTERY_DESCRIPTIONS[w.mastery]}
                        onClick={() => toggleMastery(wId)}
                        className={`px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer ${
                          active
                            ? 'bg-[#7F1D1D] dark:bg-[#B8322E] border-[#7F1D1D] dark:border-[#B8322E] text-white'
                            : 'border-[#DCD7CD] dark:border-[#2B3342]'
                        }`}
                      >
                        {w.name} ({w.mastery})
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}

            {/* Bugiganga inicial (d100) */}
            <div className="pt-4 border-t border-[#E5E2DA] dark:border-[#262D3B] space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="block text-xs font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                    Bugiganga inicial (opcional · d100)
                  </span>
                  <span className="block text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                    Role diretamente na tabela oficial de 100 bugigangas para adicionar ao inventário do personagem.
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleRollTrinket}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-medium hover:bg-[#651717] dark:hover:bg-[#9E2824] cursor-pointer"
                  >
                    <Dices className="w-3.5 h-3.5" />
                    {rolledTrinket ? 'Rolar outra bugiganga' : 'Rolar Bugiganga (d100)'}
                  </button>
                  {rolledTrinket && (
                    <button
                      type="button"
                      onClick={handleRemoveTrinket}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs text-[#57534E] dark:text-[#94A3B8] hover:text-[#DC2626] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                      Remover
                    </button>
                  )}
                </div>
              </div>

              {rolledTrinket && (
                <div className="px-4 py-3 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] flex items-center gap-3 text-xs">
                  <span className="font-mono text-sm font-bold text-[#7F1D1D] dark:text-[#F87171] tabular-nums shrink-0">
                    d100: {rolledTrinket.roll}
                  </span>
                  <span className="text-[#1C1917] dark:text-[#E2E8F0]">
                    {rolledTrinket.text}
                  </span>
                </div>
              )}
            </div>

            <p className="text-xs text-[#57534E] dark:text-[#94A3B8]">
              Mochila, rações e itens pessoais completos podem ser gerenciados depois na aba <strong>Equipamento</strong> da ficha.
            </p>
          </div>
        )}

        {/* PASSO 6: MAGIAS */}
        {step.id === 'magias' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm text-[#57534E] dark:text-[#CBD5E1]">
                {isSpellcaster
                  ? `Escolha seus truques e magias de 1º círculo como ${cls?.name}. Magias de círculos superiores podem ser consultadas abaixo, mas só desbloqueiam ao subir de nível.`
                  : `${cls?.name ?? 'Esta classe'} não possui magias no nível 1. Você ainda pode consultar a lista de magias futuras para planejar.`}
              </p>
              <button
                type="button"
                onClick={() => setSpellPreviewOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium text-[#92400E] dark:text-[#FCD34D] hover:bg-[#FEF3C7]/40 dark:hover:bg-[#2E2514] cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                Consultar magias de círculos futuros
              </button>
            </div>

            {isSpellcaster ? (
              <div className="space-y-6">
                {/* Truques */}
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between border-b border-[#EFEDE7] dark:border-[#232A37] pb-1.5 text-xs">
                    <span className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                      Truques disponíveis (Nível 1)
                    </span>
                    <span className="font-mono text-[#57534E] dark:text-[#94A3B8]">
                      {character.selectedCantripIds.length} / {computed.spellcasting.maxCantrips}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {(spellsCatalog ?? [])
                      .filter((s) => s.level === 0 && s.classIds.includes(character.classId))
                      .map((sp) => {
                        const selected = character.selectedCantripIds.includes(sp.id);
                        return (
                          <button
                            key={sp.id}
                            type="button"
                            onClick={() => toggleCantrip(sp.id)}
                            className={`p-3 rounded-lg border text-left cursor-pointer ${
                              selected
                                ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#F9F0F0] dark:bg-[#2A191B]'
                                : 'border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D]'
                            }`}
                          >
                            <div className="flex items-baseline justify-between text-xs">
                              <span className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                                {sp.name}
                              </span>
                              <span className="text-[10px] text-[#57534E] dark:text-[#94A3B8]">
                                {sp.school}
                              </span>
                            </div>
                            <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8] mt-1">
                              {sp.summary}
                            </p>
                          </button>
                        );
                      })}
                  </div>
                </div>

                {/* 1º círculo */}
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between border-b border-[#EFEDE7] dark:border-[#232A37] pb-1.5 text-xs">
                    <span className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                      Magias de 1º círculo (preparadas)
                    </span>
                    <span className="font-mono text-[#57534E] dark:text-[#94A3B8]">
                      {character.preparedSpellIds.length} / {computed.spellcasting.maxPreparedSpells}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {(spellsCatalog ?? [])
                      .filter((s) => s.level === 1 && s.classIds.includes(character.classId))
                      .map((sp) => {
                        const selected = character.preparedSpellIds.includes(sp.id);
                        return (
                          <button
                            key={sp.id}
                            type="button"
                            onClick={() => togglePreparedSpell(sp.id)}
                            className={`p-3 rounded-lg border text-left cursor-pointer ${
                              selected
                                ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#F9F0F0] dark:bg-[#2A191B]'
                                : 'border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D]'
                            }`}
                          >
                            <div className="flex items-baseline justify-between text-xs">
                              <span className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                                {sp.name}
                              </span>
                              <span className="text-[10px] text-[#57534E] dark:text-[#94A3B8]">
                                {sp.school} · {sp.castingTime}
                              </span>
                            </div>
                            <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8] mt-1">
                              {sp.summary}
                            </p>
                          </button>
                        );
                      })}
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-10 text-center space-y-2 border border-dashed border-[#DCD7CD] dark:border-[#2B3342] rounded-xl">
                <Sparkles className="w-6 h-6 mx-auto text-[#78716C] dark:text-[#64748B]" />
                <p className="text-sm font-medium text-[#1C1917] dark:text-[#E2E8F0]">
                  Sem conjuração no nível 1
                </p>
                <p className="text-xs text-[#57534E] dark:text-[#94A3B8]">
                  Você pode avançar diretamente para o nome e resumo do personagem.
                </p>
              </div>
            )}
          </div>
        )}

        {/* PASSO 7: NOME E RESUMO */}
        {step.id === 'resumo' && (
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
                    autoFocus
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
                  <div key={k} className="p-2.5 rounded-lg bg-white dark:bg-[#161A22] border border-[#E5E2DA] dark:border-[#262D3B]">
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

              {computed.issues.some((i) => i.severity === 'pendente' && (i.id === 'class-skills' || i.id === 'species-skills' || i.id.startsWith('feat-grant-'))) && (
                <div className="pt-3 border-t border-[#E5E2DA] dark:border-[#262D3B] flex flex-wrap items-center justify-between gap-2 text-xs text-[#92400E] dark:text-[#FCD34D]">
                  <span>Existem perícias ou ferramentas pendentes para completar.</span>
                  <button
                    type="button"
                    onClick={() => setStepIdx(WIZARD_STEPS.findIndex((s) => s.id === 'pericias'))}
                    className="font-semibold underline cursor-pointer"
                  >
                    Completar agora
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </section>

      {/* Footer Nav fixo na base da tela para avançar sem precisar rolar */}
      <div className="sticky bottom-0 z-20 -mx-3.5 sm:-mx-4 lg:-mx-6 px-3.5 sm:px-4 lg:px-6 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-[#F4F3EF]/95 dark:bg-[#0F1115]/95 backdrop-blur-sm border-t border-[#E2DED5] dark:border-[#232A37] flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => (stepIdx === 0 ? onCancel() : setStepIdx((i) => i - 1))}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#161A22] text-xs font-medium text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {stepIdx === 0 ? 'Voltar ao início' : 'Passo anterior'}
        </button>

        {stepIdx < WIZARD_STEPS.length - 1 ? (
          <button
            type="button"
            onClick={() => {
              setStepIdx((i) => i + 1);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-semibold hover:bg-[#651717] dark:hover:bg-[#9E2824] shadow-sm cursor-pointer"
          >
            Próximo: {WIZARD_STEPS[stepIdx + 1].shortLabel}
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleFinish}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-semibold hover:bg-[#651717] dark:hover:bg-[#9E2824] shadow-sm cursor-pointer"
          >
            <Check className="w-4 h-4" />
            Concluir e abrir ficha (Nível 1)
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
