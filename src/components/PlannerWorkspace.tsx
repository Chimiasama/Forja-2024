import { useMemo, useState } from 'react';
import {
  ChevronRight,
  Dices,
  Moon,
  Plus,
  Printer,
  Sun,
} from 'lucide-react';
import { AbilityKey, Character, FeatCategory, RollLogEntry, SkillKey } from '../types/dnd2024';
import { COMPENDIUM } from '../data';
import {
  ABILITY_LABELS,
  ABILITY_ORDER,
  WEAPON_MASTERY_DESCRIPTIONS,
  computeCharacter,
  formatModifier,
  isFeatEligible,
  rollDamageExpression,
  rollDice,
} from '../rules/calculator';
import { ChoiceModal, ChoiceOptionItem } from './ChoiceModal';
import { AbilityEditorModal } from './AbilityEditorModal';

type SheetTab = 'atributos' | 'combate' | 'magias' | 'equipamento' | 'talentos' | 'notas';

type ActivePicker =
  | null
  | { kind: 'species' }
  | { kind: 'lineage' }
  | { kind: 'size' }
  | { kind: 'background' }
  | { kind: 'class' }
  | { kind: 'subclass' }
  | { kind: 'class_skills' }
  | { kind: 'species_skills' }
  | { kind: 'expertise_skills' }
  | { kind: 'languages' }
  | { kind: 'weapon_masteries' }
  | { kind: 'equip_weapons' }
  | { kind: 'cantrips' }
  | { kind: 'prepared_spells' }
  | {
      kind: 'feat_slot';
      slotId: string;
      sourceLabel: string;
      levelAcquired: number;
      allowedCategories: FeatCategory[];
    }
  | { kind: 'feature_choice'; choiceKey: string; label: string; options: string[] };

interface PlannerWorkspaceProps {
  character: Character;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onUpdateCharacter: (updater: (c: Character) => Character) => void;
  onRoll: (entry: RollLogEntry) => void;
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
  onToggleTheme,
  onUpdateCharacter,
  onRoll,
}: PlannerWorkspaceProps) {
  const [tab, setTab] = useState<SheetTab>('atributos');
  const [showAllLevels, setShowAllLevels] = useState(true);
  const [picker, setPicker] = useState<ActivePicker>(null);
  const [abilityModalOpen, setAbilityModalOpen] = useState(false);
  const [rollMode, setRollMode] = useState<'normal' | 'vantagem' | 'desvantagem'>('normal');
  const [hpDelta, setHpDelta] = useState<string>('1');
  const [newItem, setNewItem] = useState('');
  const [restNotice, setRestNotice] = useState<string | null>(null);

  const computed = useMemo(() => computeCharacter(character), [character]);
  const species = COMPENDIUM.species.find((s) => s.id === character.speciesId);
  const lineage = species?.lineages?.find((l) => l.id === character.lineageId);
  const background = COMPENDIUM.backgrounds.find((b) => b.id === character.backgroundId);
  const cls = COMPENDIUM.classes.find((c) => c.id === character.classId);
  const subclass = cls?.subclasses.find((sc) => sc.id === character.subclassId);
  const remainingHitDice = Math.max(0, character.level - character.spentHitDice);

  const pendingCount = computed.issues.filter((i) => i.severity === 'pendente').length;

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
    if (remainingHitDice <= 0) {
      setRestNotice('Sem Dados de Vida restantes para gastar.');
      return;
    }
    const r = rollDice(`Descanso Curto (d${computed.hitDie})`, 1, computed.hitDie, computed.abilityModifiers.con, 'normal');
    const healed = Math.max(1, r.total);
    onRoll(r);
    onUpdateCharacter((p) => ({
      ...p,
      spentHitDice: Math.min(p.level, p.spentHitDice + 1),
      currentHp: Math.min(computed.maxHp, p.currentHp + healed),
    }));
    setRestNotice(`Descanso curto: +${healed} PV (1d${computed.hitDie} gasto).`);
  };

  const handleLongRest = () => {
    const recoveredDice = Math.max(1, Math.floor(character.level / 2));
    onUpdateCharacter((p) => ({
      ...p,
      currentHp: computed.maxHp,
      tempHp: 0,
      spentHitDice: Math.max(0, p.spentHitDice - recoveredDice),
      usedSpellSlots: {},
      exhaustionLevel: Math.max(0, p.exhaustionLevel - 1),
      deathSaves: { successes: 0, failures: 0 },
      heroicInspiration: p.speciesId === 'humano' ? true : p.heroicInspiration,
    }));
    setRestNotice('Descanso longo concluído: PV, espaços e metade dos Dados de Vida restaurados.');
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
            onUpdateCharacter((p) => ({
              ...p,
              speciesId: sp.id,
              lineageId: sp.lineages?.[0]?.id,
              chosenSize: sp.sizes.includes(p.chosenSize) ? p.chosenSize : sp.sizes[0],
              speciesSkillChoices: sp.extraSkillChoiceCount
                ? p.speciesSkillChoices.slice(0, sp.extraSkillChoiceCount)
                : [],
            }));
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
            onUpdateCharacter((p) => ({
              ...p,
              backgroundId: bg.id,
              backgroundAbilities: {
                mode: '2-1',
                plusTwo: bg.allowedAbilities[0],
                plusOne: bg.allowedAbilities[1],
              },
              featSelections: [
                ...p.featSelections.filter((f) => f.slotId !== 'bg-origin'),
                {
                  slotId: 'bg-origin',
                  sourceLabel: `Antecedente (${bg.name})`,
                  levelAcquired: 1,
                  allowedCategories: ['Origem'],
                  featId: bg.originFeatId,
                },
              ],
            }));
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
            onUpdateCharacter((p) => ({
              ...p,
              classId: nextCls.id,
              subclassId: p.level >= nextCls.subclassUnlockLevel ? nextCls.subclasses[0]?.id : undefined,
              classSkillChoices: p.classSkillChoices.filter((sk) => nextCls.skillOptions.includes(sk)).slice(0, nextCls.skillChoiceCount),
              selectedCantripIds: nextCls.spellcasting ? p.selectedCantripIds : [],
              preparedSpellIds: nextCls.spellcasting ? p.preparedSpellIds : [],
            }));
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
          onConfirm: ([id]) => onUpdateCharacter((p) => ({ ...p, subclassId: id })),
        };

      case 'class_skills':
        return {
          title: `Perícias da Classe (${cls?.name ?? ''})`,
          subtitle: `Escolha até ${cls?.skillChoiceCount ?? 2} perícias.`,
          multiSelect: true,
          maxSelect: cls?.skillChoiceCount ?? 2,
          selectedIds: character.classSkillChoices,
          items: (cls?.skillOptions ?? []).map((sk) => {
            const def = COMPENDIUM.skills.find((d) => d.key === sk)!;
            const fromBg = background?.skillProficiencies.includes(sk);
            return {
              id: sk,
              title: def.label,
              subtitle: `Atributo: ${ABILITY_LABELS[def.ability].full}`,
              metaRight: fromBg ? 'Já do antec.' : formatModifier(computed.skills[sk].modifier),
              description: `Concede proficiência (+${computed.proficiencyBonus}) em testes de ${def.label}.`,
              eligible: !fromBg,
              ineligibleReason: fromBg ? 'Concedida pelo antecedente' : undefined,
            };
          }),
          onConfirm: (ids) => onUpdateCharacter((p) => ({ ...p, classSkillChoices: ids as SkillKey[] })),
        };

      case 'species_skills':
        return {
          title: `Perícia Extra (${species?.name ?? ''})`,
          multiSelect: true,
          maxSelect: species?.extraSkillChoiceCount ?? 1,
          selectedIds: character.speciesSkillChoices,
          items: COMPENDIUM.skills.map((def) => ({
            id: def.key,
            title: def.label,
            subtitle: `Atributo: ${ABILITY_LABELS[def.ability].full}`,
            metaRight: formatModifier(computed.skills[def.key].modifier),
            description: `Concede proficiência (+${computed.proficiencyBonus}) em testes de ${def.label}.`,
          })),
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
            description: `Causa ${w.damageDice} de dano ${w.damageType}. ${WEAPON_MASTERY_DESCRIPTIONS[w.mastery]}`,
            extraLine: w.properties.length > 0 ? `Propriedades: ${w.properties.join(', ')}` : undefined,
          })),
          onConfirm: (ids) => onUpdateCharacter((p) => ({ ...p, equippedWeaponIds: ids })),
        };

      case 'cantrips':
        return {
          title: 'Escolher Truques',
          subtitle: `Limite atual: ${computed.spellcasting.maxCantrips} truques.`,
          multiSelect: true,
          maxSelect: computed.spellcasting.maxCantrips,
          selectedIds: character.selectedCantripIds,
          items: COMPENDIUM.spells
            .filter((s) => s.level === 0 && s.classIds.includes(character.classId))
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

      case 'prepared_spells':
        return {
          title: 'Preparar Magias',
          subtitle: `Limite atual: ${computed.spellcasting.maxPreparedSpells} magias preparadas.`,
          multiSelect: true,
          maxSelect: computed.spellcasting.maxPreparedSpells,
          selectedIds: character.preparedSpellIds,
          items: COMPENDIUM.spells
            .filter((s) => s.level > 0 && s.classIds.includes(character.classId) && (computed.spellcasting.slots[s.level] ?? 0) > 0)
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

      case 'feat_slot': {
        const current = character.featSelections.find((f) => f.slotId === picker.slotId);
        const allowAsi = picker.slotId.startsWith('class-asi-');
        const featItems: ChoiceOptionItem[] = COMPENDIUM.feats
          .filter((f) => picker.allowedCategories.includes(f.category))
          .map((f) => {
            const elig = isFeatEligible(f, character, computed.abilities, cls);
            return {
              id: f.id,
              title: f.name,
              subtitle: `${f.category}${f.prerequisiteText ? ` · ${f.prerequisiteText}` : ''}`,
              description: f.summary,
              bullets: f.benefits,
              eligible: elig.eligible,
              ineligibleReason: elig.reason,
            };
          });

        if (allowAsi) {
          featItems.unshift({
            id: '__asi__',
            title: 'Aumento no Valor de Atributo (+2 / +1+1)',
            subtitle: 'Melhoria direta (máximo 20)',
            metaRight: '+2 pts',
            description: 'Distribua +2 em um atributo ou +1 em dois atributos à sua escolha (edite os atributos escolhidos logo no slot após confirmar).',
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
            onUpdateCharacter((p) => {
              const others = p.featSelections.filter((f) => f.slotId !== picker.slotId);
              if (id === '__asi__') {
                return {
                  ...p,
                  featSelections: [
                    ...others,
                    {
                      slotId: picker.slotId,
                      sourceLabel: picker.sourceLabel,
                      levelAcquired: picker.levelAcquired,
                      allowedCategories: picker.allowedCategories,
                      featId: '',
                      isAsi: true,
                      asiIncreases: current?.asiIncreases ?? ['str', 'str'],
                    },
                  ],
                };
              }
              const chosenFeat = COMPENDIUM.feats.find((f) => f.id === id);
              return {
                ...p,
                featSelections: [
                  ...others,
                  {
                    slotId: picker.slotId,
                    sourceLabel: picker.sourceLabel,
                    levelAcquired: picker.levelAcquired,
                    allowedCategories: picker.allowedCategories,
                    featId: id,
                    isAsi: false,
                    chosenAbility: chosenFeat?.abilityBonusOptions?.[0],
                  },
                ],
              };
            });
          },
        };
      }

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

  return (
    <div className="space-y-4 print-sheet">
      {/* FAIXA DE ESTATÍSTICAS SEMPRE VISÍVEL (Pathbuilder 2e Header Ribbon) */}
      <section className="bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Identidade + Nível */}
          <div className="flex flex-wrap items-center gap-3 min-w-0">
            <input
              type="text"
              value={character.name}
              onChange={(e) => onUpdateCharacter((p) => ({ ...p, name: e.target.value }))}
              placeholder="Nome do personagem..."
              aria-label="Nome do personagem"
              className="font-display text-2xl sm:text-3xl font-bold bg-transparent text-[#1C1917] dark:text-[#F8FAFC] border-b border-transparent hover:border-[#D6D1C7] dark:hover:border-[#333C4F] focus:border-[#9B2C2C] focus:outline-none w-56 sm:w-64 truncate"
            />

            <div className="inline-flex items-center gap-1 rounded-lg bg-[#EFEDE7] dark:bg-[#11151C] p-1 no-print">
              <span className="text-[11px] font-medium text-[#57534E] dark:text-[#94A3B8] pl-2 pr-1">
                Nível
              </span>
              <button
                type="button"
                onClick={() => onUpdateCharacter((p) => ({ ...p, level: Math.max(1, p.level - 1) }))}
                className="w-6 h-6 rounded text-xs font-mono hover:bg-white dark:hover:bg-[#232A37] cursor-pointer"
              >
                −
              </button>
              <span className="font-mono text-sm font-bold text-[#7F1D1D] dark:text-[#F87171] w-6 text-center tabular-nums">
                {character.level}
              </span>
              <button
                type="button"
                onClick={() => onUpdateCharacter((p) => ({ ...p, level: Math.min(20, p.level + 1) }))}
                className="w-6 h-6 rounded text-xs font-mono hover:bg-white dark:hover:bg-[#232A37] cursor-pointer"
              >
                +
              </button>
            </div>

            <span className="text-xs text-[#57534E] dark:text-[#94A3B8] truncate">
              {species?.name ?? '—'} · {cls?.name ?? '—'}
              {subclass ? ` (${subclass.name})` : ''} · {background?.name ?? '—'}
            </span>
          </div>

          {/* Ações Rápidas */}
          <div className="flex flex-wrap items-center gap-1.5 no-print">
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
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Alternar tema claro/escuro"
              title="Alternar tema claro/escuro"
              className="p-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#CBD5E1] hover:bg-[#FAF9F6] dark:hover:bg-[#232A37] cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              aria-label="Imprimir ficha"
              title="Imprimir ficha"
              className="p-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#CBD5E1] hover:bg-[#FAF9F6] dark:hover:bg-[#232A37] cursor-pointer"
            >
              <Printer className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* KPIs de Combate Sempre Visíveis */}
        <div className="pt-3 border-t border-[#EFEDE7] dark:border-[#232A37] grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-8 gap-3 items-center tabular-nums">
          <div className="col-span-2 sm:col-span-2">
            <span className="block text-[10px] uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
              Pontos de Vida
            </span>
            <div className="flex items-baseline gap-1.5">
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
            </div>
          </div>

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
            onClick={() => onRoll(rollDice('Iniciativa', 1, 20, computed.initiative, rollMode))}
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
        </div>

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
        <aside className="lg:col-span-5 no-print bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl overflow-hidden flex flex-col lg:max-h-[calc(100vh-12rem)]">
          <div className="px-4 py-3 border-b border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] flex items-center justify-between gap-2 shrink-0">
            <div>
              <h2 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                Progressão nível a nível
              </h2>
              <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                {pendingCount === 0
                  ? 'Todas escolhas do nível atual completas'
                  : `${pendingCount} pendência(s) no nível ${character.level}`}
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
                    <span className="font-mono">Nível {lvl}</span>
                    {isFuture ? (
                      <button
                        type="button"
                        onClick={() => onUpdateCharacter((p) => ({ ...p, level: lvl }))}
                        className="underline hover:text-[#1C1917] dark:hover:text-white cursor-pointer"
                      >
                        Planejado · subir para {lvl}
                      </button>
                    ) : isCurrent ? (
                      <span>Nível ativo</span>
                    ) : null}
                  </div>

                  {/* Slots clicáveis do Nível */}
                  <div className="divide-y divide-[#F0EDE6] dark:divide-[#1D2330]">
                    {lvl === 1 && (
                      <>
                        <SlotRow
                          label="Espécie"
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
                        {species && species.sizes.length > 1 && (
                          <SlotRow
                            label="Tamanho"
                            value={character.chosenSize}
                            onClick={() => setPicker({ kind: 'size' })}
                          />
                        )}
                        <SlotRow
                          label="Antecedente"
                          value={background?.name}
                          onClick={() => setPicker({ kind: 'background' })}
                        />
                        <SlotRow
                          label="Atributos"
                          value={`Base + Antec. (${
                            character.backgroundAbilities.mode === '2-1' ? '+2/+1' : '+1/+1/+1'
                          })`}
                          subValue={ABILITY_ORDER.map(
                            (k) => `${ABILITY_LABELS[k].short} ${computed.abilities[k]}`
                          ).join(' · ')}
                          onClick={() => setAbilityModalOpen(true)}
                        />
                        <SlotRow
                          label="Classe"
                          value={cls?.name}
                          onClick={() => setPicker({ kind: 'class' })}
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
                        {species?.extraOriginFeatCount ? (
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
                        ) : null}
                        <SlotRow
                          label={`Perícias Classe (${character.classSkillChoices.length}/${cls?.skillChoiceCount ?? 2})`}
                          value={
                            character.classSkillChoices.length > 0
                              ? character.classSkillChoices
                                  .map((sk) => COMPENDIUM.skills.find((d) => d.key === sk)?.label)
                                  .join(', ')
                              : null
                          }
                          pending={Boolean(cls && character.classSkillChoices.length < cls.skillChoiceCount)}
                          onClick={() => setPicker({ kind: 'class_skills' })}
                        />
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
                          label="Idiomas"
                          value={character.languages.join(', ')}
                          onClick={() => setPicker({ kind: 'languages' })}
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
                      </>
                    )}

                    {/* Escolhas de características de classe do nível */}
                    {featureChoicesAtLvl.map((feat) => (
                      <SlotRow
                        key={feat.id}
                        label={feat.choiceLabel ?? feat.name}
                        value={character.featureChoices[feat.choiceKey!]?.[0] ?? null}
                        pending={!character.featureChoices[feat.choiceKey!]?.[0]}
                        onClick={() =>
                          setPicker({
                            kind: 'feature_choice',
                            choiceKey: feat.choiceKey!,
                            label: feat.choiceLabel ?? feat.name,
                            options: feat.choiceOptions!,
                          })
                        }
                      />
                    ))}

                    {progRow?.fightingStyleChoice && (
                      <SlotRow
                        label="Estilo de Luta"
                        value={getFeatSlotLabel(`class-fs-${lvl}`)}
                        pending={!getFeatSlotLabel(`class-fs-${lvl}`)}
                        onClick={() =>
                          setPicker({
                            kind: 'feat_slot',
                            slotId: `class-fs-${lvl}`,
                            sourceLabel: `Estilo de Luta (Nível ${lvl})`,
                            levelAcquired: lvl,
                            allowedCategories: ['Estilo de Luta'],
                          })
                        }
                      />
                    )}

                    {progRow?.subclassChoice && (
                      <SlotRow
                        label="Subclasse"
                        value={subclass?.name ?? null}
                        pending={!subclass}
                        onClick={() => setPicker({ kind: 'subclass' })}
                      />
                    )}

                    {progRow?.asiOrFeat && (() => {
                      const slotId = `class-asi-${lvl}`;
                      const sel = character.featSelections.find((f) => f.slotId === slotId);
                      return (
                        <div>
                          <SlotRow
                            label="Aumento / Talento"
                            value={getFeatSlotLabel(slotId)}
                            pending={!isFuture && !getFeatSlotLabel(slotId)}
                            onClick={() =>
                              setPicker({
                                kind: 'feat_slot',
                                slotId,
                                sourceLabel: `Talento ou Atributo (Nível ${lvl})`,
                                levelAcquired: lvl,
                                allowedCategories: ['Geral', 'Origem', 'Estilo de Luta'],
                              })
                            }
                          />
                          {sel?.isAsi && (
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
                        </div>
                      );
                    })()}

                    {progRow?.epicBoonChoice && (
                      <SlotRow
                        label="Dádiva Épica"
                        value={getFeatSlotLabel(`class-epic-${lvl}`)}
                        pending={!isFuture && !getFeatSlotLabel(`class-epic-${lvl}`)}
                        onClick={() =>
                          setPicker({
                            kind: 'feat_slot',
                            slotId: `class-epic-${lvl}`,
                            sourceLabel: `Dádiva Épica (Nível ${lvl})`,
                            levelAcquired: lvl,
                            allowedCategories: ['Dádiva Épica', 'Geral'],
                          })
                        }
                      />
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
        <section className="lg:col-span-7 bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl overflow-hidden flex flex-col">
          {/* Barra de Abas */}
          <div className="border-b border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] px-3 flex items-center gap-1 overflow-x-auto slim-scroll no-print">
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
                        onClick={() => onRoll(rollDice(`Teste de ${ABILITY_LABELS[k].full}`, 1, 20, mod, rollMode))}
                        className="p-3 rounded-lg border border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] hover:border-[#9B2C2C] dark:hover:border-[#DC4C46] text-center transition-colors cursor-pointer"
                      >
                        <span className="block text-[10px] font-semibold text-[#57534E] dark:text-[#94A3B8]">
                          {ABILITY_LABELS[k].short}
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
                            onClick={() =>
                              onRoll(rollDice(`Salvaguarda: ${ABILITY_LABELS[k].full}`, 1, 20, save.modifier, rollMode))
                            }
                            className="w-full px-2 py-1.5 rounded hover:bg-[#FAF9F6] dark:hover:bg-[#1C212C] flex items-center justify-between text-xs cursor-pointer"
                          >
                            <span className="flex items-center gap-2 text-[#1C1917] dark:text-[#E2E8F0]">
                              <span className="font-mono text-[#7F1D1D] dark:text-[#F87171]">
                                {save.proficient ? '●' : '○'}
                              </span>
                              {ABILITY_LABELS[k].full}
                            </span>
                            <span className="font-mono font-semibold tabular-nums">
                              {formatModifier(save.modifier)}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="pt-4 space-y-2">
                      <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9] border-b border-[#EFEDE7] dark:border-[#232A37] pb-1.5">
                        Condições ativas
                      </h3>
                      <div className="flex flex-wrap gap-1.5">
                        {COMPENDIUM.conditions.map((cond) => {
                          const active = character.conditions.includes(cond.id);
                          return (
                            <button
                              key={cond.id}
                              type="button"
                              title={cond.summary}
                              onClick={() =>
                                onUpdateCharacter((p) => ({
                                  ...p,
                                  conditions: active
                                    ? p.conditions.filter((c) => c !== cond.id)
                                    : [...p.conditions, cond.id],
                                }))
                              }
                              className={`px-2 py-1 rounded border text-[11px] cursor-pointer ${
                                active
                                  ? 'bg-[#7F1D1D] dark:bg-[#B8322E] text-white border-[#7F1D1D] dark:border-[#B8322E]'
                                  : 'bg-[#FAF9F6] dark:bg-[#12161D] text-[#57534E] dark:text-[#94A3B8] border-[#E5E2DA] dark:border-[#262D3B]'
                              }`}
                            >
                              {cond.name}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="sm:col-span-7 space-y-2">
                    <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9] border-b border-[#EFEDE7] dark:border-[#232A37] pb-1.5">
                      Perícias (18)
                    </h3>
                    <div className="divide-y divide-[#F0EDE6] dark:divide-[#1D2330]">
                      {COMPENDIUM.skills.map((def) => {
                        const sk = computed.skills[def.key];
                        return (
                          <button
                            key={def.key}
                            type="button"
                            onClick={() =>
                              onRoll(rollDice(`Perícia: ${def.label}`, 1, 20, sk.modifier, rollMode))
                            }
                            className="w-full px-2 py-1.5 hover:bg-[#FAF9F6] dark:hover:bg-[#1C212C] flex items-center justify-between text-xs cursor-pointer"
                          >
                            <span className="flex items-center gap-2 text-[#1C1917] dark:text-[#E2E8F0]">
                              <span
                                className="font-mono text-[#7F1D1D] dark:text-[#F87171] w-3"
                                title={sk.expertise ? 'Especialização' : sk.proficient ? 'Proficiente' : ''}
                              >
                                {sk.expertise ? '◆' : sk.proficient ? '●' : '○'}
                              </span>
                              {def.label}
                              <span className="text-[11px] text-[#78716C] dark:text-[#64748B]">
                                {ABILITY_LABELS[def.ability].short}
                              </span>
                            </span>
                            <span className="font-mono font-semibold tabular-nums">
                              {formatModifier(sk.modifier)}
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
                          onClick={() =>
                            onUpdateCharacter((p) => ({
                              ...p,
                              exhaustionLevel: Math.max(0, p.exhaustionLevel - 1),
                            }))
                          }
                          className="w-7 h-7 rounded border border-[#DCD7CD] dark:border-[#2B3342] font-mono text-sm cursor-pointer"
                        >
                          −
                        </button>
                        <span className="font-mono text-base font-bold w-5 text-center text-[#7F1D1D] dark:text-[#F87171]">
                          {character.exhaustionLevel}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateCharacter((p) => ({
                              ...p,
                              exhaustionLevel: Math.min(6, p.exhaustionLevel + 1),
                            }))
                          }
                          className="w-7 h-7 rounded border border-[#DCD7CD] dark:border-[#2B3342] font-mono text-sm cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-[#E5E2DA] dark:border-[#262D3B] flex items-center justify-between text-xs">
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
                    </div>
                  </div>
                </div>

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
                                onClick={() =>
                                  onRoll(rollDice(`Ataque: ${atk.weapon.name}`, 1, 20, atk.attackBonus, rollMode))
                                }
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
                            </div>
                          </div>
                          {atk.isMastered && (
                            <p className="text-[11px] text-[#7F1D1D] dark:text-[#FCA5A5]">
                              <strong>Maestria ({atk.weapon.mastery}):</strong> {atk.masteryDescription}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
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
                      <div>
                        <span className="block text-[10px] text-[#57534E] dark:text-[#94A3B8]">Ataque Mágico</span>
                        <span className="font-mono text-base font-bold text-[#1C1917] dark:text-white">
                          {formatModifier(computed.spellcasting.attackBonus)}
                        </span>
                      </div>
                    </div>

                    {/* Espaços de Magia */}
                    <div className="space-y-2">
                      <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                        Espaços de magia
                      </h3>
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
                                    className={`w-5 h-5 rounded border font-mono text-[10px] cursor-pointer ${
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
                          const sp = COMPENDIUM.spells.find((s) => s.id === id);
                          if (!sp) return null;
                          return (
                            <div key={id} className="py-2">
                              <div className="flex items-baseline justify-between text-xs">
                                <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">{sp.name}</span>
                                <span className="text-[#57534E] dark:text-[#94A3B8]">{sp.castingTime} · {sp.range}</span>
                              </div>
                              <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8] mt-0.5">{sp.summary}</p>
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
                        <button
                          type="button"
                          onClick={() => setPicker({ kind: 'prepared_spells' })}
                          className="text-xs font-medium text-[#7F1D1D] dark:text-[#F87171] hover:underline cursor-pointer"
                        >
                          + Preparar magias
                        </button>
                      </div>
                      <div className="divide-y divide-[#F0EDE6] dark:divide-[#1D2330]">
                        {character.preparedSpellIds
                          .map((id) => COMPENDIUM.spells.find((s) => s.id === id))
                          .filter((s): s is NonNullable<typeof s> => Boolean(s))
                          .sort((a, b) => a.level - b.level)
                          .map((sp) => (
                            <div key={sp.id} className="py-2">
                              <div className="flex items-baseline justify-between text-xs">
                                <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                                  {sp.name}{' '}
                                  <span className="font-normal text-[#57534E] dark:text-[#94A3B8]">
                                    ({sp.level}º{sp.concentration ? ', Conc.' : ''}{sp.ritual ? ', Ritual' : ''})
                                  </span>
                                </span>
                                <span className="text-[#57534E] dark:text-[#94A3B8]">{sp.castingTime} · {sp.range}</span>
                              </div>
                              <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8] mt-0.5">{sp.summary}</p>
                            </div>
                          ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <p className="text-sm text-[#57534E] dark:text-[#94A3B8] py-8 text-center">
                    {cls?.name ?? 'Esta classe'} não possui Conjuração base. Suba de nível ou escolha um talento de Iniciado em Magia no planejador à esquerda.
                  </p>
                )}
              </div>
            )}

            {/* ABA 4: EQUIPAMENTO */}
            {tab === 'equipamento' && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
                  <label className="sm:col-span-2 block space-y-1">
                    <span className="text-xs font-medium text-[#1C1917] dark:text-[#E2E8F0]">
                      Armadura equipada
                    </span>
                    <select
                      value={character.equippedArmorId ?? ''}
                      onChange={(e) =>
                        onUpdateCharacter((p) => ({ ...p, equippedArmorId: e.target.value || undefined }))
                      }
                      className="w-full px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-xs"
                    >
                      <option value="">Sem armadura (CA 10 + DES)</option>
                      {COMPENDIUM.armors.map((a) => (
                        <option key={a.id} value={a.id}>
                          {a.name} ({a.category} — CA {a.baseAc})
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-xs cursor-pointer">
                    <input
                      type="checkbox"
                      checked={character.hasShield}
                      onChange={(e) => onUpdateCharacter((p) => ({ ...p, hasShield: e.target.checked }))}
                      className="accent-[#9B2C2C]"
                    />
                    Escudo (+2 CA)
                  </label>
                </div>

                {/* Moedas */}
                <div className="grid grid-cols-4 gap-2 text-center tabular-nums">
                  {(['pp', 'gp', 'sp', 'cp'] as const).map((coin) => {
                    const labels = { pp: 'PL', gp: 'PO', sp: 'PP', cp: 'PC' };
                    return (
                      <label key={coin} className="block space-y-1">
                        <span className="text-[11px] font-medium text-[#57534E] dark:text-[#94A3B8]">
                          {labels[coin]}
                        </span>
                        <input
                          type="number"
                          min={0}
                          value={character.coins[coin]}
                          onChange={(e) =>
                            onUpdateCharacter((p) => ({
                              ...p,
                              coins: { ...p.coins, [coin]: Math.max(0, Number(e.target.value) || 0) },
                            }))
                          }
                          className="w-full px-2 py-1.5 rounded border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] font-mono text-xs text-center"
                        />
                      </label>
                    );
                  })}
                </div>

                {/* Itens */}
                <div className="space-y-2">
                  <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9] border-b border-[#EFEDE7] dark:border-[#232A37] pb-1.5">
                    Mochila e itens
                  </h3>
                  <ul className="divide-y divide-[#F0EDE6] dark:divide-[#1D2330] text-xs">
                    {character.inventoryItems.map((it, idx) => (
                      <li key={idx} className="py-1.5 flex items-center justify-between gap-2">
                        <span>{it}</span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateCharacter((p) => ({
                              ...p,
                              inventoryItems: p.inventoryItems.filter((_, i) => i !== idx),
                            }))
                          }
                          className="text-[11px] text-[#78716C] hover:text-[#DC2626] cursor-pointer"
                        >
                          remover
                        </button>
                      </li>
                    ))}
                  </ul>
                  <form
                    className="flex gap-2 pt-2"
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newItem.trim()) return;
                      onUpdateCharacter((p) => ({
                        ...p,
                        inventoryItems: [...p.inventoryItems, newItem.trim()],
                      }));
                      setNewItem('');
                    }}
                  >
                    <input
                      type="text"
                      value={newItem}
                      onChange={(e) => setNewItem(e.target.value)}
                      placeholder="Adicionar item..."
                      className="flex-1 px-3 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-xs"
                    />
                    <button
                      type="submit"
                      className="px-3.5 py-1.5 rounded-lg bg-[#1C1917] dark:bg-[#B8322E] text-white text-xs font-medium cursor-pointer"
                    >
                      Adicionar
                    </button>
                  </form>
                </div>
              </div>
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
          onClose={() => setPicker(null)}
          onConfirm={modalConfig.onConfirm}
        />
      )}

      {/* Modal de Atributos & Bônus +2/+1 */}
      <AbilityEditorModal
        open={abilityModalOpen}
        character={character}
        onUpdateCharacter={onUpdateCharacter}
        onClose={() => setAbilityModalOpen(false)}
      />
    </div>
  );
}

interface SlotRowProps {
  label: string;
  value?: string | null;
  subValue?: string;
  pending?: boolean;
  onClick: () => void;
}

function SlotRow({ label, value, subValue, pending, onClick }: SlotRowProps) {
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
            className={`text-xs font-semibold truncate text-right ${
              pending
                ? 'text-[#B45309] dark:text-[#FBBF24]'
                : value
                  ? 'text-[#1C1917] dark:text-[#F1F5F9]'
                  : 'text-[#78716C] dark:text-[#64748B]'
            }`}
          >
            {value || 'Escolher...'}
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
