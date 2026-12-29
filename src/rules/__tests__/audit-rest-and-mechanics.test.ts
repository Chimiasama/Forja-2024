import { describe, expect, it } from 'vitest';
import { computeCharacter, createBlankCharacter } from '../calculator';
import { applyRestToResources } from '../resources';
import { getWizardGrimoireCopyCost, getWizardSpecialtySchool } from '../spellMeta';

describe('Auditoria — Descanso Curto/Longo, Multiclasse e Grimório', () => {
  it('multiclasse Bruxo 2 / Mago 3 NÃO reseta espaços de Mago no Descanso Curto', () => {
    const ch = createBlankCharacter();
    ch.classId = 'bruxo';
    ch.level = 5;
    ch.multiclass = [
      { classId: 'bruxo', level: 2 },
      { classId: 'mago', level: 3 },
    ];
    ch.levelClassOrder = ['bruxo', 'bruxo', 'mago', 'mago', 'mago'];
    const comp = computeCharacter(ch);

    const shortRest = applyRestToResources(ch, comp, 'curto');
    expect(shortRest.resetSpellSlots).toBe(false);
    expect(shortRest.summaryNotes).toContain('Espaços de Magia de Pacto restaurados');

    const longRest = applyRestToResources(ch, comp, 'longo');
    expect(longRest.resetSpellSlots).toBe(true);
  });

  it('Bruxo puro reseta espaços no Descanso Curto', () => {
    const ch = createBlankCharacter();
    ch.classId = 'bruxo';
    ch.level = 3;
    ch.multiclass = [{ classId: 'bruxo', level: 3 }];
    ch.levelClassOrder = ['bruxo', 'bruxo', 'bruxo'];
    const comp = computeCharacter(ch);

    const shortRest = applyRestToResources(ch, comp, 'curto');
    expect(shortRest.resetSpellSlots).toBe(true);
  });

  it('Guardião: Marca do Predador (guardiao-marca) NÃO volta no curto e VOLTA no longo', () => {
    const ch = createBlankCharacter();
    ch.classId = 'guardiao';
    ch.level = 1;
    ch.multiclass = [{ classId: 'guardiao', level: 1 }];
    ch.levelClassOrder = ['guardiao'];
    ch.resourceUses = { 'guardiao-marca': 2 };
    ch.activeToggles = { 'marca-cacador': true };
    const comp = computeCharacter(ch);

    const shortRest = applyRestToResources(ch, comp, 'curto');
    expect(shortRest.resourceUses['guardiao-marca']).toBe(2);
    expect(shortRest.activeToggles['marca-cacador']).toBe(true);

    const longRest = applyRestToResources(ch, comp, 'longo');
    expect(longRest.resourceUses['guardiao-marca']).toBe(0);
    expect(longRest.activeToggles['marca-cacador']).toBe(false);
  });

  it('Mago: identifica escola de especialização e aplica desconto de 50% na cópia do Grimório', () => {
    expect(getWizardSpecialtySchool('evocador')).toBe('Evocação');
    expect(getWizardSpecialtySchool('abjurador')).toBe('Abjuração');
    expect(getWizardSpecialtySchool('adivinho')).toBe('Adivinhação');
    expect(getWizardSpecialtySchool('ilusionista')).toBe('Ilusão');
    expect(getWizardSpecialtySchool('au-necromante')).toBe('Necromancia');
    expect(getWizardSpecialtySchool('inexistente')).toBeUndefined();

    expect(getWizardGrimoireCopyCost(3, false)).toEqual({ goldGp: 150, hours: 6 });
    expect(getWizardGrimoireCopyCost(3, true)).toEqual({ goldGp: 75, hours: 3 });
  });
});
