import { COMPENDIUM } from '../data';
import {
  Character,
  ComputedCharacter,
  Spell,
} from '../types/dnd2024';
import { isValidStandardArray } from './constants';
import { getExpertiseRequirements } from './expertise';
import { getLanguageRequirements } from './languages';
import { getFeatGrantProgress, getFeatGrantSpec } from './proficiencies';
import {
  getSpellSourceQuotas,
  resolveSpellSourceSelections,
} from './spellSources';

export type WizardStepId =
  | 'classe'
  | 'atributos'
  | 'antecedente'
  | 'especie'
  | 'pericias'
  | 'equipamentos'
  | 'magias'
  | 'resumo';

export interface WizardStepRequirement {
  canProceed: boolean;
  missing: string[];
}

export function getWizardStepRequirement(
  character: Character,
  computed: ComputedCharacter,
  stepId: WizardStepId,
  spellsCatalog: Spell[] | null = null
): WizardStepRequirement {
  const missing: string[] = [];
  const cls = COMPENDIUM.classes.find((c) => c.id === character.classId);
  const background = COMPENDIUM.backgrounds.find((b) => b.id === character.backgroundId);
  const species = COMPENDIUM.species.find((s) => s.id === character.speciesId);
  const progRow1 = cls?.progression.find((r) => r.level === 1);

  if (stepId === 'classe') {
    if (!cls) {
      missing.push('Escolha uma classe.');
    } else if (progRow1?.fightingStyleChoice) {
      const fs = character.featSelections.find((s) => s.slotId === 'class-fs-1');
      if (!fs || !fs.featId) {
        missing.push(`Escolha um Estilo de Luta para ${cls.name}.`);
      }
    }
    return { canProceed: missing.length === 0, missing };
  }

  if (stepId === 'atributos') {
    if (character.abilityMethod === 'point_buy') {
      if (computed.pointBuyRemaining > 0) {
        missing.push(
          `Distribua os ${computed.pointBuyRemaining} ${computed.pointBuyRemaining === 1 ? 'ponto restante' : 'pontos restantes'} na Compra de Pontos.`
        );
      } else if (computed.pointBuyRemaining < 0) {
        const diff = Math.abs(computed.pointBuyRemaining);
        missing.push(
          `Você excedeu o limite em ${diff} ${diff === 1 ? 'ponto' : 'pontos'} na Compra de Pontos.`
        );
      }
    } else if (character.abilityMethod === 'standard_array') {
      if (!isValidStandardArray(character.baseAbilities)) {
        missing.push('Atribua os valores 15, 14, 13, 12, 10 e 8 sem repetir.');
      } else if (character.wizardAbilitiesConfirmed === false) {
        missing.push('Ajuste ou confirme a distribuição da Matriz Padrão.');
      }
    } else if (character.abilityMethod === 'rolled') {
      const pool = character.rolledAbilityPool;
      const assignments = character.rolledAbilityAssignments ?? {};
      const allAssigned =
        Boolean(pool && pool.length === 6) &&
        (['str', 'dex', 'con', 'int', 'wis', 'cha'] as const).every(
          (k) => assignments[k] !== undefined
        );
      if (!allAssigned) {
        missing.push('Role os 4d6↓ e atribua todos os 6 resultados.');
      }
    } else if (character.abilityMethod === 'manual') {
      if (character.wizardAbilitiesConfirmed === false) {
        missing.push('Defina manualmente os valores dos 6 atributos.');
      }
    }
    return { canProceed: missing.length === 0, missing };
  }

  if (stepId === 'antecedente') {
    if (!background) {
      missing.push('Escolha um antecedente.');
    } else if (character.backgroundAbilities.mode === '2-1') {
      const { plusTwo, plusOne } = character.backgroundAbilities;
      const validTwo = Boolean(plusTwo && background.allowedAbilities.includes(plusTwo));
      const validOne = Boolean(
        plusOne && background.allowedAbilities.includes(plusOne) && plusOne !== plusTwo
      );
      if (!validTwo) {
        missing.push('Escolha qual atributo recebe +2.');
      }
      if (!validOne) {
        missing.push('Escolha qual atributo diferente recebe +1.');
      }
    }
    return { canProceed: missing.length === 0, missing };
  }

  if (stepId === 'especie') {
    if (!species) {
      missing.push('Escolha uma espécie.');
    } else {
      const lineages = species.lineages ?? [];
      if (lineages.length > 1 && !species.lineageOptional) {
        const validLineage = lineages.find((l) => l.id === character.lineageId);
        if (!validLineage) {
          missing.push(`Escolha uma linhagem de ${species.name}.`);
        } else if (
          validLineage.allowsSpellcastingAbilityChoice &&
          !character.lineageSpellcastingAbility
        ) {
          missing.push(`Escolha o atributo de conjuração da linhagem ${validLineage.name}.`);
        }
      } else if (
        lineages.length === 1 &&
        lineages[0].allowsSpellcastingAbilityChoice &&
        !character.lineageSpellcastingAbility
      ) {
        missing.push(`Escolha o atributo de conjuração da linhagem ${lineages[0].name}.`);
      }

      if (species.sizes.length > 1 && character.wizardSizeChosen === false) {
        missing.push(`Escolha o tamanho de ${species.name}.`);
      }

      if (species.extraOriginFeatCount) {
        const spFeat = character.featSelections.find((f) => f.slotId === 'species-origin-1');
        if (!spFeat || !spFeat.featId) {
          missing.push(`Escolha o Talento de Origem extra de ${species.name}.`);
        }
      }
    }
    return { canProceed: missing.length === 0, missing };
  }

  if (stepId === 'pericias') {
    if (cls && character.classSkillChoices.length < cls.skillChoiceCount) {
      const rem = cls.skillChoiceCount - character.classSkillChoices.length;
      missing.push(
        `Escolha mais ${rem} ${rem === 1 ? 'perícia' : 'perícias'} de ${cls.name}.`
      );
    }
    if (
      species?.extraSkillChoiceCount &&
      character.speciesSkillChoices.length < species.extraSkillChoiceCount
    ) {
      const rem = species.extraSkillChoiceCount - character.speciesSkillChoices.length;
      missing.push(
        `Escolha mais ${rem} ${rem === 1 ? 'perícia' : 'perícias'} de ${species.extraSkillChoiceLabel ?? species.name}.`
      );
    }
    for (const slot of computed.requiredFeatSlots) {
      const sel = character.featSelections.find((f) => f.slotId === slot.slotId);
      if (!sel || sel.isAsi || !sel.featId) continue;
      const feat = COMPENDIUM.feats.find((f) => f.id === sel.featId);
      const spec = getFeatGrantSpec(feat?.id);
      if (!feat || !spec?.mode) continue;
      const progress = getFeatGrantProgress(feat, sel);
      if (progress && !progress.complete) {
        missing.push(`Complete ${feat.name} (${progress.done}/${progress.total}).`);
      }
    }
    const expReq = getExpertiseRequirements(character);
    if (expReq.missingChoices > 0) {
      missing.push(
        `Escolha mais ${expReq.missingChoices} ${expReq.missingChoices === 1 ? 'perícia com Especialização' : 'perícias com Especialização'}.`
      );
    }
    const langReq = getLanguageRequirements(character);
    if (langReq.missingChoices > 0) {
      missing.push(
        `Escolha mais ${langReq.missingChoices} ${langReq.missingChoices === 1 ? 'idioma' : 'idiomas'}.`
      );
    }
    return { canProceed: missing.length === 0, missing };
  }

  if (stepId === 'equipamentos') {
    if (cls && cls.startingEquipmentOptions.length > 0) {
      const hasValidClassOpt = cls.startingEquipmentOptions.some(
        (o) => o.id === character.startingEquipmentOptionId
      );
      if (!hasValidClassOpt) {
        missing.push(`Escolha o pacote inicial de ${cls.name} (Opção A ou B).`);
      }
    }
    if (background && !character.backgroundEquipmentOption) {
      missing.push(`Escolha o pacote inicial de ${background.name} (Opção A ou B).`);
    }
    const maxMasteries = progRow1?.weaponMasteries ?? 0;
    const targetMasteries = Math.min(maxMasteries, character.equippedWeaponIds.length);
    if (targetMasteries > 0 && character.masteryWeaponIds.length < targetMasteries) {
      const rem = targetMasteries - character.masteryWeaponIds.length;
      missing.push(
        `Escolha mais ${rem} ${rem === 1 ? 'Maestria de Arma' : 'Maestrias de Arma'}.`
      );
    }
    return { canProceed: missing.length === 0, missing };
  }

  if (stepId === 'magias') {
    const quotas = getSpellSourceQuotas(character, computed);
    if (quotas.length > 0) {
      if (!spellsCatalog) {
        missing.push('Carregando catálogo de magias...');
      } else {
        const resolved = resolveSpellSourceSelections(character, quotas, spellsCatalog);
        for (const q of quotas) {
          const bucket = resolved[q.id] ?? { cantripIds: [], spellIds: [] };
          if (bucket.cantripIds.length < q.maxCantrips) {
            const rem = q.maxCantrips - bucket.cantripIds.length;
            missing.push(
              `${q.label}: escolha mais ${rem} ${rem === 1 ? 'truque' : 'truques'}.`
            );
          }
          if (bucket.spellIds.length < q.maxSpells) {
            const rem = q.maxSpells - bucket.spellIds.length;
            missing.push(
              `${q.label}: escolha mais ${rem} ${rem === 1 ? 'magia' : 'magias'}.`
            );
          }
        }
      }
    }
    return { canProceed: missing.length === 0, missing };
  }

  if (stepId === 'resumo') {
    if (!character.name.trim()) {
      missing.push('Defina o nome do personagem.');
    }
    if (!character.alignment.trim()) {
      missing.push('Escolha uma tendência.');
    }
    return { canProceed: missing.length === 0, missing };
  }

  return { canProceed: true, missing: [] };
}
