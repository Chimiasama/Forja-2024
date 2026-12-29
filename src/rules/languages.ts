import { COMPENDIUM } from '../data';
import { Character } from '../types/dnd2024';
import { getEffectiveClassEntries } from './multiclass';
import { getSpeciesMechanicalEffects } from './speciesEffects';
import { getClassChoiceMechanicalEffects } from './classChoices';

export interface LanguageRequirements {
  /** Idiomas concedidos automaticamente (ex.: Comum, Druídico, Gíria dos Ladrões). */
  autoGranted: string[];
  /** Quantidade de idiomas adicionais que o jogador deve escolher (padrão 2024: 2, +1 se Ladino, +2 se Guardião nv. 2+). */
  extraChoices: number;
  /** Idiomas já selecionados pelo jogador excluindo os automáticos. */
  chosenExtra: string[];
  /** Quantos idiomas adicionais ainda faltam escolher. */
  missingChoices: number;
  /** Motivo detalhado de bônus de classe (se houver). */
  classBonusNotes: string[];
}

const RARE_SET = new Set(COMPENDIUM.rareLanguages.map((l) => l.name));

export function isRareLanguage(name: string): boolean {
  return RARE_SET.has(name);
}

/**
 * Calcula requisitos de idiomas conhecidos segundo as regras de D&D 2024:
 * - Todo personagem conhece Comum + 2 idiomas à escolha (tabela Padrão; Raros com aprovação do Mestre).
 * - Druida (nv. 1+): conhece Druídico automaticamente (bônus).
 * - Ladino (nv. 1+): conhece Gíria dos Ladrões automaticamente + 1 idioma adicional à escolha.
 * - Guardião (nv. 2+ — Explorador Hábil): aprende +2 idiomas adicionais à escolha.
 */
export function getLanguageRequirements(character: Character): LanguageRequirements {
  const entries = getEffectiveClassEntries(character);
  const hasDruid = entries.some((e) => e.classId === 'druida' && e.level >= 1);
  const hasRogue = entries.some((e) => e.classId === 'ladino' && e.level >= 1);
  const hasRangerLv2 = entries.some((e) => e.classId === 'guardiao' && e.level >= 2);

  const autoGranted: string[] = ['Comum'];
  const classBonusNotes: string[] = [];

  if (hasDruid) {
    autoGranted.push('Druídico');
    classBonusNotes.push('Druida: Druídico automático');
  }
  if (hasRogue) {
    autoGranted.push('Gíria dos Ladrões');
    classBonusNotes.push('Ladino: Gíria dos Ladrões automática + 1 idioma extra');
  }
  if (hasRangerLv2) {
    classBonusNotes.push('Guardião nv. 2+ (Explorador Hábil): +2 idiomas extras');
  }

  const spEffects = getSpeciesMechanicalEffects(character);
  const clsEffects = getClassChoiceMechanicalEffects(character);
  const featIds = new Set((character.featSelections ?? []).filter((s) => !s.isAsi).map((s) => s.featId));
  const bg = COMPENDIUM.backgrounds.find((b) => b.id === character.backgroundId);
  const bgExtraLangs = bg?.extraLanguageChoiceCount ?? 0;
  if (bgExtraLangs > 0) {
    classBonusNotes.push(`Antecedente (${bg?.name}): +${bgExtraLangs} idiomas extras`);
  }
  const featAutoLangs: string[] = [];
  if (featIds.has('xge-teleporte-feerico')) featAutoLangs.push('Silvestre');
  if (featIds.has('fr25-iniciado-culto-dragao')) featAutoLangs.push('Dracônico');
  if (featIds.has('efa-marca-escrita') || featIds.has('efa-marca-maior-escrita')) featAutoLangs.push('Gnômico');
  if (featIds.has('xge-prodigio')) {
    for (const l of character.featureChoices?.['talento_prodigio_idioma'] ?? []) featAutoLangs.push(l);
  }
  for (const lang of [...spEffects.extraLanguages, ...clsEffects.extraLanguages, ...featAutoLangs]) {
    if (lang && !autoGranted.includes(lang)) {
      autoGranted.push(lang);
    }
  }

  const autoSet = new Set(autoGranted);
  const extraChoices = 2 + (hasRogue ? 1 : 0) + (hasRangerLv2 ? 2 : 0) + bgExtraLangs;
  const chosenExtra = (character.languages ?? []).filter((lang) => !autoSet.has(lang));
  const missingChoices = Math.max(0, extraChoices - chosenExtra.length);

  return {
    autoGranted,
    extraChoices,
    chosenExtra,
    missingChoices,
    classBonusNotes,
  };
}

/**
 * Garante que os idiomas automáticos (Comum e bônus de classe) estejam na lista
 * sem remover escolhas já feitas pelo jogador.
 */
export function syncAutoLanguages(languages: string[], character: Character): string[] {
  const req = getLanguageRequirements(character);
  const next = new Set(languages);
  for (const autoLang of req.autoGranted) {
    next.add(autoLang);
  }
  return Array.from(next);
}
