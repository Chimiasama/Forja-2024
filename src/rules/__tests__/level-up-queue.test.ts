import { describe, expect, it } from 'vitest';
import { createBlankCharacter, computeCharacter } from '../calculator';
import { getActionableChoiceIssues, isLevelUpChoiceIssue } from '../levelUpQueue';
import { syncAutoLanguages } from '../languages';
import { Character } from '../../types/dnd2024';

function buildReadyLevelChar(overrides: Partial<Character>): Character {
  const base = createBlankCharacter();
  const next: Character = {
    ...base,
    name: 'Herói Teste',
    speciesId: 'humano',
    backgroundId: 'soldado',
    classId: 'guerreiro',
    level: 1,
    classSkillChoices: ['athletics', 'perception'],
    speciesSkillChoices: ['survival'],
    languages: ['Comum', 'Élfico', 'Anão'],
    featSelections: [
      {
        slotId: 'bg-origin',
        sourceLabel: 'Origem',
        levelAcquired: 1,
        allowedCategories: ['Origem'],
        featId: 'atacante-selvagem',
      },
      {
        slotId: 'species-origin-1',
        sourceLabel: 'Versátil (Humano)',
        levelAcquired: 1,
        allowedCategories: ['Origem'],
        featId: 'duro',
      },
      {
        slotId: 'class-fs-1',
        sourceLabel: 'Estilo de Luta',
        levelAcquired: 1,
        allowedCategories: ['Estilo de Luta'],
        featId: 'defesa',
      },
    ],
    ...overrides,
  };
  return {
    ...next,
    languages: syncAutoLanguages(next.languages, next),
  };
}

describe('Fila automática de escolhas na subida de nível', () => {
  it('classifica corretamente apenas pendências acionáveis de escolha', () => {
    expect(isLevelUpChoiceIssue('subclass-guerreiro')).toBe(true);
    expect(isLevelUpChoiceIssue('feat-asi-4')).toBe(true);
    expect(isLevelUpChoiceIssue('feat-grant-asi-4')).toBe(true);
    expect(isLevelUpChoiceIssue('feat-prereq-asi-4')).toBe(false);
    expect(isLevelUpChoiceIssue('spells-missing')).toBe(true);
    expect(isLevelUpChoiceIssue('cantrips')).toBe(true);
    expect(isLevelUpChoiceIssue('languages')).toBe(true);
    expect(isLevelUpChoiceIssue('expertise')).toBe(true);
    expect(isLevelUpChoiceIssue('name')).toBe(false);
    expect(isLevelUpChoiceIssue('pb-over')).toBe(false);
    expect(isLevelUpChoiceIssue('mastery')).toBe(false);
  });

  it('Guerreiro nível 2 não abre janelas desnecessárias', () => {
    const ch = buildReadyLevelChar({ classId: 'guerreiro', level: 2 });
    const actionable = getActionableChoiceIssues(computeCharacter(ch).issues);
    expect(actionable).toHaveLength(0);
  });

  it('Guerreiro nível 3 dispara escolha de subclasse', () => {
    const ch = buildReadyLevelChar({ classId: 'guerreiro', level: 3, subclassId: undefined });
    const ids = getActionableChoiceIssues(computeCharacter(ch).issues).map((i) => i.id);
    expect(ids).toContain('subclass-guerreiro');
  });

  it('Mago nível 2 dispara pendência de magias preparadas', () => {
    const ch = buildReadyLevelChar({
      classId: 'mago',
      level: 2,
      featSelections: [
        {
          slotId: 'bg-origin',
          sourceLabel: 'Origem',
          levelAcquired: 1,
          allowedCategories: ['Origem'],
          featId: 'atacante-selvagem',
        },
        {
          slotId: 'species-origin-1',
          sourceLabel: 'Versátil (Humano)',
          levelAcquired: 1,
          allowedCategories: ['Origem'],
          featId: 'duro',
        },
      ],
      selectedCantripIds: ['raio-de-fogo', 'luz', 'maos-magicas'],
      preparedSpellIds: ['misseis-magicos', 'escudo-arcano', 'armadura-arcana', 'detectar-magia'],
      expertiseSkills: ['arcana'],
    });
    const ids = getActionableChoiceIssues(computeCharacter(ch).issues).map((i) => i.id);
    expect(ids).toContain('spells-missing');
  });

  it('Guardião nível 2 dispara escolha de novos idiomas (Explorador Hábil)', () => {
    const ch = buildReadyLevelChar({
      classId: 'guardiao',
      level: 2,
      classSkillChoices: ['perception', 'nature', 'athletics'],
      expertiseSkills: ['perception'],
      featSelections: [
        {
          slotId: 'bg-origin',
          sourceLabel: 'Origem',
          levelAcquired: 1,
          allowedCategories: ['Origem'],
          featId: 'atacante-selvagem',
        },
        {
          slotId: 'species-origin-1',
          sourceLabel: 'Versátil (Humano)',
          levelAcquired: 1,
          allowedCategories: ['Origem'],
          featId: 'duro',
        },
        {
          slotId: 'class-fs-2',
          sourceLabel: 'Estilo de Luta',
          levelAcquired: 2,
          allowedCategories: ['Estilo de Luta'],
          featId: 'arquearia',
        },
      ],
    });
    const ids = getActionableChoiceIssues(computeCharacter(ch).issues).map((i) => i.id);
    expect(ids).toContain('languages');
  });

  it('Ladino nível 6 dispara escolha adicional de Especialização', () => {
    const ch = buildReadyLevelChar({
      classId: 'ladino',
      level: 6,
      subclassId: 'ladrao',
      classSkillChoices: ['stealth', 'acrobatics', 'sleight_of_hand', 'deception'],
      expertiseSkills: ['stealth', 'sleight_of_hand'],
    });
    const ids = getActionableChoiceIssues(computeCharacter(ch).issues).map((i) => i.id);
    expect(ids).toContain('expertise');
  });
});
