import { Character, SkillKey } from '../types/dnd2024';
import { getEffectiveClassEntries } from './multiclass';

export const WIZARD_SCHOLAR_SKILLS: SkillKey[] = [
  'arcana',
  'history',
  'investigation',
  'medicine',
  'nature',
  'religion',
];

export interface ExpertiseSourceInfo {
  classId: string;
  label: string;
  count: number;
  level: number;
  note?: string;
}

export interface ExpertiseRequirements {
  /** Total de perícias com Especialização (2× Bônus de Proficiência) liberadas por classe/multiclasse. */
  maxExpertise: number;
  /** Quantas o jogador já escolheu (limitado às proficiências atuais). */
  chosenCount: number;
  /** Quantas ainda faltam escolher. */
  missingChoices: number;
  /** Detalhamento por fonte de classe. */
  sources: ExpertiseSourceInfo[];
  /** Verdadeiro se a única fonte de Especialização for Mago nv. 2 (Acadêmico). */
  scholarOnly: boolean;
  /** Verdadeiro se o personagem possui Mago nv. 2+ (Acadêmico). */
  hasScholar: boolean;
}

/**
 * Quantidade de Especializações ganhas por uma classe em um nível exato (D&D 2024).
 */
export function getClassExpertiseGainAtLevel(classId: string, level: number): { count: number; label: string; note?: string } | null {
  if (classId === 'ladino' && level === 1) return { count: 2, label: 'Especialização (Ladino nv. 1)' };
  if (classId === 'ladino' && level === 6) return { count: 2, label: 'Especialização (Ladino nv. 6)' };
  if (classId === 'bardo' && level === 2) return { count: 2, label: 'Especialista (Bardo nv. 2)' };
  if (classId === 'bardo' && level === 9) return { count: 2, label: 'Especialização (Bardo nv. 9)' };
  if (classId === 'guardiao' && level === 2) return { count: 1, label: 'Explorador Hábil (Guardião nv. 2)' };
  if (classId === 'guardiao' && level === 9) return { count: 2, label: 'Especialista (Guardião nv. 9)' };
  if (classId === 'mago' && level === 2) {
    return {
      count: 1,
      label: 'Acadêmico (Mago nv. 2)',
      note: 'Arcanismo, História, Investigação, Medicina, Natureza ou Religião',
    };
  }
  return null;
}

/**
 * Calcula quantas Especializações (dobro do Bônus de Proficiência) o personagem deve escolher
 * considerando classe principal e multiclasse (D&D 2024).
 */
export function getExpertiseRequirements(character: Character): ExpertiseRequirements {
  const entries = getEffectiveClassEntries(character);
  const sources: ExpertiseSourceInfo[] = [];

  for (const entry of entries) {
    for (let lvl = 1; lvl <= entry.level; lvl++) {
      const gain = getClassExpertiseGainAtLevel(entry.classId, lvl);
      if (gain) {
        sources.push({
          classId: entry.classId,
          label: gain.label,
          count: gain.count,
          level: lvl,
          note: gain.note,
        });
      }
    }
  }

  const maxExpertise = sources.reduce((sum, s) => sum + s.count, 0);
  const chosenCount = (character.expertiseSkills ?? []).length;
  const missingChoices = Math.max(0, maxExpertise - chosenCount);
  const hasScholar = sources.some((s) => s.classId === 'mago');
  const scholarOnly = hasScholar && sources.every((s) => s.classId === 'mago');

  return {
    maxExpertise,
    chosenCount,
    missingChoices,
    sources,
    scholarOnly,
    hasScholar,
  };
}
