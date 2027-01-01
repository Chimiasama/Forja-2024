import {
  AbilityKey,
  Background,
  Character,
  CharacterClass,
  CharacterFeatSelection,
  Feat,
  Species,
} from '../types/dnd2024';
import { COMPENDIUM } from '../data';
import { ABILITY_LABELS } from './constants';
import { FEAT_PREREQUISITES } from './featEffects';
import { getThirdCasterInfo } from './multiclass';

export function getRequiredFeatSlots(
  species: Species | undefined,
  background: Background | undefined,
  cls: CharacterClass | undefined,
  level: number,
  extraClassEntries?: { cls: CharacterClass; level: number; subclassId?: string }[],
  primarySubclassId?: string
): Omit<CharacterFeatSelection, 'featId' | 'isAsi' | 'asiIncreases' | 'chosenAbility' | 'chosenSkills' | 'chosenTools' | 'chosenExpertiseSkills'>[] {
  const slots: Omit<
    CharacterFeatSelection,
    'featId' | 'isAsi' | 'asiIncreases' | 'chosenAbility' | 'chosenSkills' | 'chosenTools' | 'chosenExpertiseSkills'
  >[] = [];

  if (background) {
    slots.push({
      slotId: 'bg-origin',
      sourceLabel: `Antecedente (${background.name})`,
      levelAcquired: 1,
      allowedCategories: ['Origem'],
    });
  }

  if (species && species.extraOriginFeatCount) {
    for (let i = 0; i < species.extraOriginFeatCount; i += 1) {
      slots.push({
        slotId: `species-origin-${i + 1}`,
        sourceLabel: `Espécie (${species.name})`,
        levelAcquired: 1,
        allowedCategories: ['Origem'],
      });
    }
  }

  const pushClassSlots = (c: CharacterClass, cLvl: number, isPrimary: boolean, subclassId?: string) => {
    const prefix = isPrimary ? 'class' : `mc-${c.id}`;
    const suffix = isPrimary && !(extraClassEntries && extraClassEntries.length > 0) ? '' : ` · ${c.name}`;
    for (const row of c.progression) {
      if (row.level > cLvl) continue;
      if (row.fightingStyleChoice) {
        slots.push({
          slotId: `${prefix}-fs-${row.level}`,
          sourceLabel: `Estilo de Luta (${isPrimary ? '' : `${c.name} `}Nv. ${row.level})`,
          levelAcquired: row.level,
          allowedCategories: ['Estilo de Luta'],
        });
      }
      if (c.id === 'guerreiro' && subclassId === 'campeao' && row.level === 7) {
        slots.push({
          slotId: `${prefix}-fs-7`,
          sourceLabel: `Estilo de Luta Adicional (Campeão ${isPrimary ? '' : `${c.name} `}Nv. 7)`,
          levelAcquired: 7,
          allowedCategories: ['Estilo de Luta'],
        });
      }
      if (c.id === 'bardo' && subclassId === 'xge-colegio-espadas' && row.level === 3) {
        slots.push({
          slotId: `${prefix}-fs-espadas-3`,
          sourceLabel: `Estilo de Luta (Colégio das Espadas ${isPrimary ? '' : `${c.name} `}Nv. 3)`,
          levelAcquired: 3,
          allowedCategories: ['Estilo de Luta'],
        });
      }
      if (row.asiOrFeat) {
        slots.push({
          slotId: `${prefix}-asi-${row.level}`,
          sourceLabel: `Talento ou Atributo (Nv. ${row.level}${suffix})`,
          levelAcquired: row.level,
          allowedCategories: ['Geral', 'Origem', 'Estilo de Luta'],
        });
      }
      if (row.epicBoonChoice) {
        slots.push({
          slotId: `${prefix}-epic-${row.level}`,
          sourceLabel: `Dádiva Épica (Nv. ${row.level}${suffix})`,
          levelAcquired: row.level,
          allowedCategories: ['Dádiva Épica', 'Geral'],
        });
      }
    }
  };

  if (cls) {
    pushClassSlots(cls, level, true, primarySubclassId);
  }
  if (extraClassEntries) {
    for (const extra of extraClassEntries) {
      pushClassSlots(extra.cls, extra.level, false, extra.subclassId);
    }
  }

  return slots;
}

const REPEATABLE_FEAT_IDS = new Set([
  'aumento-no-valor-de-atributo',
  'habilidoso',
  'adepto-elemental',
]);

function isFeatRepeatable(feat: Feat): boolean {
  if (REPEATABLE_FEAT_IDS.has(feat.id)) return true;
  if (/repet[íi]vel/i.test(feat.summary)) return true;
  return (feat.benefits ?? []).some((b) => /repet[íi]vel/i.test(b));
}

export function isFeatEligible(
  feat: Feat,
  character: Character,
  abilities: Record<AbilityKey, number>,
  cls: CharacterClass | undefined,
  allClassEntries?: { cls: CharacterClass; level: number; subclassId?: string }[],
  currentSlotId?: string
): { eligible: boolean; reason?: string } {
  // Talento já adquirido em outro slot (a menos que seja repetível)
  const alreadyOwnedInOtherSlot = (character.featSelections ?? []).some(
    (s) => s.slotId !== currentSlotId && !s.isAsi && s.featId === feat.id
  );
  if (alreadyOwnedInOtherSlot && !isFeatRepeatable(feat)) {
    return { eligible: false, reason: 'Já adquirido' };
  }
  if (feat.minLevel && character.level < feat.minLevel) {
    return { eligible: false, reason: `Requer nível ${feat.minLevel}+` };
  }
  if (feat.minAbility) {
    for (const [k, minVal] of Object.entries(feat.minAbility) as [AbilityKey, number][]) {
      if ((abilities[k] ?? 10) < minVal) {
        return { eligible: false, reason: `Requer ${ABILITY_LABELS[k].short} ${minVal}+` };
      }
    }
  }
  const activeClasses = allClassEntries?.length
    ? allClassEntries
    : cls
      ? [{ cls, level: character.level, subclassId: character.subclassId }]
      : [];
  const hasCasterClass = activeClasses.some(
    (e) => Boolean(e.cls.spellcasting) || Boolean(getThirdCasterInfo(e.subclassId, e.level))
  );
  if (feat.requiresSpellcasting && !hasCasterClass) {
    return { eligible: false, reason: 'Requer característica de Conjuração' };
  }
  if (feat.requiresFightingStyleFeature) {
    const hasFs = activeClasses.some((e) =>
      e.cls.progression.some((r) => r.level <= e.level && r.fightingStyleChoice)
    );
    if (!hasFs) {
      return { eligible: false, reason: 'Requer característica Estilo de Luta' };
    }
  }

  const rule = FEAT_PREREQUISITES[feat.id];
  if (rule) {
    if (rule.speciesIds && !rule.speciesIds.includes(character.speciesId)) {
      return { eligible: false, reason: `Requer espécie ${rule.speciesLabel ?? rule.speciesIds.join('/')}` };
    }
    const chosenIds = new Set(
      (character.featSelections ?? [])
        .filter((s) => !s.isAsi && s.featId && s.featId !== feat.id)
        .map((s) => s.featId)
    );
    if (rule.requiredFeatIds && !rule.requiredFeatIds.every((id) => chosenIds.has(id))) {
      return { eligible: false, reason: `Requer talento ${rule.requiredFeatLabel ?? rule.requiredFeatIds.join(', ')}` };
    }
    if (rule.requiresAnyOfFeatIds && !rule.requiresAnyOfFeatIds.some((id) => chosenIds.has(id))) {
      return { eligible: false, reason: `Requer ${rule.requiredFeatLabel ?? 'talento prévio'}` };
    }
  }
  return { eligible: true };
}

/**
 * Cria um objeto de seleção de talento limpo para um slot, sempre zerando
 * escolhas derivadas (perícias, ferramentas, especialização) quando o talento muda.
 */
export function buildFeatSelectionForSlot(
  slotId: string,
  sourceLabel: string,
  levelAcquired: number,
  allowedCategories: CharacterFeatSelection['allowedCategories'],
  featIdOrAsi: string,
  prevSel?: CharacterFeatSelection
): CharacterFeatSelection {
  if (featIdOrAsi === '__asi__') {
    return {
      slotId,
      sourceLabel,
      levelAcquired,
      allowedCategories,
      featId: '',
      isAsi: true,
      asiIncreases: prevSel?.isAsi && prevSel.asiIncreases ? prevSel.asiIncreases : ['str', 'str'],
    };
  }
  const sameFeat = prevSel && !prevSel.isAsi && prevSel.featId === featIdOrAsi;
  const feat = COMPENDIUM.feats.find((f) => f.id === featIdOrAsi);
  return {
    slotId,
    sourceLabel,
    levelAcquired,
    allowedCategories,
    featId: featIdOrAsi,
    isAsi: false,
    chosenAbility: sameFeat
      ? prevSel.chosenAbility ?? feat?.abilityBonusOptions?.[0]
      : feat?.abilityBonusOptions?.[0],
    chosenSkills: sameFeat ? prevSel.chosenSkills : undefined,
    chosenTools: sameFeat ? prevSel.chosenTools : undefined,
    chosenExpertiseSkills: sameFeat ? prevSel.chosenExpertiseSkills : undefined,
  };
}
