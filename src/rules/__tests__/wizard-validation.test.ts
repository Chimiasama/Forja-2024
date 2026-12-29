import { describe, expect, it } from 'vitest';
import { computeCharacter, createEmptyDraftCharacter } from '../calculator';
import { getWizardStepRequirement } from '../wizardValidation';

describe('Assistente de Criação — Sem pré-seleções & Validação obrigatória por etapa', () => {
  it('inicia um rascunho vazio apenas com regras genuinamente automáticas (Comum)', () => {
    const ch = createEmptyDraftCharacter();
    expect(ch.classId).toBe('');
    expect(ch.backgroundId).toBe('');
    expect(ch.speciesId).toBe('');
    expect(ch.backgroundAbilities.plusTwo).toBeUndefined();
    expect(ch.backgroundAbilities.plusOne).toBeUndefined();
    expect(ch.startingEquipmentOptionId).toBeUndefined();
    expect(ch.backgroundEquipmentOption).toBeUndefined();
    expect(ch.equippedWeaponIds).toHaveLength(0);
    expect(ch.equippedArmorId).toBeUndefined();
    expect(ch.hasShield).toBe(false);
    expect(ch.featSelections).toHaveLength(0);
    expect(ch.alignment).toBe('');
    expect(ch.name).toBe('');
    expect(ch.languages).toEqual(['Comum']);
    expect(ch.isDraft).toBe(true);
    expect(ch.wizardSizeChosen).toBe(false);
  });

  it('bloqueia o avanço em Classe até selecionar classe e Estilo de Luta (quando exigido)', () => {
    const empty = createEmptyDraftCharacter();
    expect(getWizardStepRequirement(empty, computeCharacter(empty), 'classe').canProceed).toBe(false);

    // Guerreiro exige Estilo de Luta no nível 1
    const fighterNoStyle = { ...empty, classId: 'guerreiro' };
    const reqNoStyle = getWizardStepRequirement(
      fighterNoStyle,
      computeCharacter(fighterNoStyle),
      'classe'
    );
    expect(reqNoStyle.canProceed).toBe(false);
    expect(reqNoStyle.missing[0]).toMatch(/Estilo de Luta/i);

    const fighterWithStyle = {
      ...fighterNoStyle,
      featSelections: [
        {
          slotId: 'class-fs-1',
          sourceLabel: 'Estilo de Luta (Nível 1)',
          levelAcquired: 1,
          allowedCategories: ['Estilo de Luta' as const],
          featId: 'defesa',
        },
      ],
    };
    expect(
      getWizardStepRequirement(fighterWithStyle, computeCharacter(fighterWithStyle), 'classe')
        .canProceed
    ).toBe(true);

    // Mago não exige Estilo de Luta
    const wizard = { ...empty, classId: 'mago' };
    expect(getWizardStepRequirement(wizard, computeCharacter(wizard), 'classe').canProceed).toBe(
      true
    );
  });

  it('inicia rascunho em Matriz Padrão e bloqueia Compra de Pontos enquanto restarem pontos', () => {
    const defaultDraft = createEmptyDraftCharacter();
    expect(defaultDraft.abilityMethod).toBe('standard_array');

    const empty = {
      ...defaultDraft,
      abilityMethod: 'point_buy' as const,
      baseAbilities: { str: 8, dex: 8, con: 8, int: 8, wis: 8, cha: 8 },
    };
    expect(getWizardStepRequirement(empty, computeCharacter(empty), 'atributos').canProceed).toBe(
      false
    );

    const spent27 = {
      ...empty,
      abilityMethod: 'point_buy' as const,
      baseAbilities: { str: 15, dex: 14, con: 13, int: 12, wis: 10, cha: 8 },
    };
    expect(
      getWizardStepRequirement(spent27, computeCharacter(spent27), 'atributos').canProceed
    ).toBe(true);
  });

  it('bloqueia Antecedente até escolher +2/+1 (ou alternar para +1/+1/+1)', () => {
    const empty = createEmptyDraftCharacter();
    expect(
      getWizardStepRequirement(empty, computeCharacter(empty), 'antecedente').canProceed
    ).toBe(false);

    const bgNoAlloc = { ...empty, backgroundId: 'soldado' };
    expect(
      getWizardStepRequirement(bgNoAlloc, computeCharacter(bgNoAlloc), 'antecedente').canProceed
    ).toBe(false);

    const bg21 = {
      ...bgNoAlloc,
      backgroundAbilities: { mode: '2-1' as const, plusTwo: 'str' as const, plusOne: 'con' as const },
    };
    expect(
      getWizardStepRequirement(bg21, computeCharacter(bg21), 'antecedente').canProceed
    ).toBe(true);

    const bg111 = {
      ...bgNoAlloc,
      backgroundAbilities: { mode: '1-1-1' as const },
    };
    expect(
      getWizardStepRequirement(bg111, computeCharacter(bg111), 'antecedente').canProceed
    ).toBe(true);
  });

  it('bloqueia Espécie até escolher tamanho (quando múltiplo), linhagem e talento extra', () => {
    const humanUnset = { ...createEmptyDraftCharacter(), speciesId: 'humano' };
    const reqHuman = getWizardStepRequirement(
      humanUnset,
      computeCharacter(humanUnset),
      'especie'
    );
    expect(reqHuman.canProceed).toBe(false);
    expect(reqHuman.missing.join(' ')).toMatch(/tamanho/i);
    expect(reqHuman.missing.join(' ')).toMatch(/Talento de Origem/i);

    const humanComplete = {
      ...humanUnset,
      chosenSize: 'Médio' as const,
      wizardSizeChosen: true,
      featSelections: [
        {
          slotId: 'species-origin-1',
          sourceLabel: 'Espécie (Humano)',
          levelAcquired: 1,
          allowedCategories: ['Origem' as const],
          featId: 'alerta',
        },
      ],
    };
    expect(
      getWizardStepRequirement(humanComplete, computeCharacter(humanComplete), 'especie').canProceed
    ).toBe(true);
  });

  it('bloqueia Equipamentos até escolher pacotes iniciais e Resumo até nome/tendência', () => {
    const ch = {
      ...createEmptyDraftCharacter(),
      classId: 'mago',
      backgroundId: 'sabio',
    };
    expect(getWizardStepRequirement(ch, computeCharacter(ch), 'equipamentos').canProceed).toBe(
      false
    );
    const chEq = {
      ...ch,
      startingEquipmentOptionId: 'mago-b',
      backgroundEquipmentOption: 'B' as const,
    };
    expect(
      getWizardStepRequirement(chEq, computeCharacter(chEq), 'equipamentos').canProceed
    ).toBe(true);

    expect(getWizardStepRequirement(chEq, computeCharacter(chEq), 'resumo').canProceed).toBe(false);
    const chDone = { ...chEq, name: 'Vex', alignment: 'Neutro' };
    expect(
      getWizardStepRequirement(chDone, computeCharacter(chDone), 'resumo').canProceed
    ).toBe(true);
  });
});
