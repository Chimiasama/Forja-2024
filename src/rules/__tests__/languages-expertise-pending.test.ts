import { describe, expect, it } from 'vitest';
import { computeCharacter, createBlankCharacter } from '../calculator';
import { getLanguageRequirements, syncAutoLanguages } from '../languages';
import { getExpertiseRequirements } from '../expertise';

describe('Idiomas, Especialização e Pendências ao Subir de Nível (D&D 2024)', () => {
  it('personagem novo começa apenas com Comum e pede 2 idiomas conhecidos', () => {
    const ch = createBlankCharacter();
    const req = getLanguageRequirements(ch);
    expect(req.autoGranted).toEqual(['Comum']);
    expect(req.extraChoices).toBe(2);
    expect(req.missingChoices).toBe(2);

    const comp = computeCharacter(ch);
    expect(comp.issues.some((i) => i.id === 'languages' && i.severity === 'pendente')).toBe(true);

    const filled = { ...ch, languages: ['Comum', 'Élfico', 'Anão'] };
    const compFilled = computeCharacter(filled);
    expect(compFilled.issues.some((i) => i.id === 'languages')).toBe(false);
  });

  it('Guardião no nível 2 ganha +2 idiomas extras e +1 Especialização (Explorador Hábil)', () => {
    const ranger = createBlankCharacter();
    ranger.classId = 'guardiao';
    ranger.level = 2;
    ranger.multiclass = [{ classId: 'guardiao', level: 2 }];
    ranger.languages = ['Comum', 'Élfico', 'Anão'];
    ranger.classSkillChoices = ['perception', 'stealth', 'survival'];
    ranger.expertiseSkills = [];

    const langReq = getLanguageRequirements(ranger);
    expect(langReq.extraChoices).toBe(4); // 2 base + 2 Explorador Hábil
    expect(langReq.missingChoices).toBe(2);

    const expReq = getExpertiseRequirements(ranger);
    expect(expReq.maxExpertise).toBe(1);
    expect(expReq.missingChoices).toBe(1);

    const comp = computeCharacter(ranger);
    expect(comp.issues.some((i) => i.id === 'languages' && i.severity === 'pendente')).toBe(true);
    expect(comp.issues.some((i) => i.id === 'expertise' && i.severity === 'pendente')).toBe(true);

    // Aplicando Especialização em Furtividade dobra o Bônus de Proficiência (+2 -> +4 no nível 2)
    const withExp = { ...ranger, expertiseSkills: ['stealth' as const] };
    const compWithExp = computeCharacter(withExp);
    expect(compWithExp.skills.stealth.expertise).toBe(true);
    expect(compWithExp.skills.stealth.modifier).toBe(
      comp.skills.stealth.modifier + comp.proficiencyBonus
    );
    expect(compWithExp.issues.some((i) => i.id === 'expertise')).toBe(false);
  });

  it('Ladino ganha Gíria dos Ladrões + 1 idioma extra e Especialização nos níveis 1 (2) e 6 (4)', () => {
    const rogue = createBlankCharacter();
    rogue.classId = 'ladino';
    rogue.level = 1;
    rogue.multiclass = [{ classId: 'ladino', level: 1 }];
    rogue.languages = syncAutoLanguages(rogue.languages, rogue);

    expect(rogue.languages).toContain('Gíria dos Ladrões');
    expect(getLanguageRequirements(rogue).extraChoices).toBe(3); // 2 base + 1
    expect(getExpertiseRequirements(rogue).maxExpertise).toBe(2);

    const rogue6 = { ...rogue, level: 6, multiclass: [{ classId: 'ladino', level: 6 }] };
    expect(getExpertiseRequirements(rogue6).maxExpertise).toBe(4);
  });

  it('Bardo ganha Especialização nos níveis 2 e 9; Mago ganha Acadêmico no nível 2; Druida ganha Druídico', () => {
    const bard2 = createBlankCharacter();
    bard2.classId = 'bardo';
    bard2.level = 2;
    bard2.multiclass = [{ classId: 'bardo', level: 2 }];
    expect(getExpertiseRequirements(bard2).maxExpertise).toBe(2);

    const bard9 = { ...bard2, level: 9, multiclass: [{ classId: 'bardo', level: 9 }] };
    expect(getExpertiseRequirements(bard9).maxExpertise).toBe(4);

    const wizard2 = createBlankCharacter();
    wizard2.classId = 'mago';
    wizard2.level = 2;
    wizard2.multiclass = [{ classId: 'mago', level: 2 }];
    const wizExp = getExpertiseRequirements(wizard2);
    expect(wizExp.maxExpertise).toBe(1);
    expect(wizExp.scholarOnly).toBe(true);

    const druid = createBlankCharacter();
    druid.classId = 'druida';
    druid.level = 1;
    druid.multiclass = [{ classId: 'druida', level: 1 }];
    expect(getLanguageRequirements(druid).autoGranted).toEqual(['Comum', 'Druídico']);
  });

  it('subir de nível como conjurador cria pendências para truques e magias preparadas faltantes', () => {
    const wiz = createBlankCharacter();
    wiz.classId = 'mago';
    wiz.level = 2;
    wiz.multiclass = [{ classId: 'mago', level: 2 }];
    wiz.languages = ['Comum', 'Élfico', 'Dracônico'];
    wiz.selectedCantripIds = ['raio-de-fogo'];
    wiz.preparedSpellIds = ['armadura-arcana', 'escudo-arcano'];

    const comp = computeCharacter(wiz);
    expect(comp.issues.some((i) => i.id === 'cantrips' && i.severity === 'pendente')).toBe(true);
    expect(comp.issues.some((i) => i.id === 'spells-missing' && i.severity === 'pendente')).toBe(true);
  });
});
