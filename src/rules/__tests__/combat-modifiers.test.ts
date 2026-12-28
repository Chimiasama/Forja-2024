import { describe, expect, it } from 'vitest';
import { Character } from '../../types/dnd2024';
import {
  computeCharacter,
  createBlankCharacter,
  formatDamageFormula,
  rollWeaponDamageWithExtras,
} from '../calculator';
import { applyRestToResources, computeCharacterResources } from '../resources';

const makeChar = (overrides: Partial<Character>): Character => ({
  ...createBlankCharacter(),
  ...overrides,
});

describe('Modificadores automatizados de dano (todas as classes/espécies)', () => {
  it('Guardião Caçador: integra Marca do Predador (+1d6) e Assassino de Colossos (+1d8) e não gasta uso no botão de dano', () => {
    const base = makeChar({
      classId: 'guardiao',
      level: 3,
      subclassId: 'cacador',
      baseAbilities: { str: 10, dex: 14, con: 14, int: 10, wis: 14, cha: 10 },
      backgroundAbilities: { mode: '2-1', plusTwo: 'int', plusOne: 'cha' },
      equippedArmorId: undefined,
      equippedWeaponIds: ['espada-curta'],
    });

    const resources = computeCharacterResources(base, computeCharacter(base));
    const marcaRes = resources.find((r) => r.id === 'guardiao-marca');
    const colossoRes = resources.find((r) => r.id === 'guardiao-colosso');
    expect(marcaRes?.actionConsumesUse).toBe(false);
    expect(colossoRes?.toggleKey).toBe('assassino-colossos');

    // Sem toggles
    const offAtk = computeCharacter(base).weaponAttacks[0];
    expect(offAtk.extraDamageDice).toBeUndefined();
    expect(formatDamageFormula(offAtk.damageDice, offAtk.damageBonus, offAtk.extraDamageDice)).toBe('1d6+2');

    // Apenas Marca do Predador ativa
    const marked = { ...base, activeToggles: { 'marca-cacador': true } };
    const markAtk = computeCharacter(marked).weaponAttacks[0];
    expect(markAtk.extraDamageDice?.map((e) => e.id)).toEqual(['marca-cacador']);
    expect(formatDamageFormula(markAtk.damageDice, markAtk.damageBonus, markAtk.extraDamageDice)).toBe('1d6+2+1d6');

    // Marca + Assassino de Colossos ativos
    const both = {
      ...base,
      activeToggles: { 'marca-cacador': true, 'assassino-colossos': true },
    };
    const bothAtk = computeCharacter(both).weaponAttacks[0];
    expect(bothAtk.extraDamageDice?.map((e) => e.id)).toEqual([
      'marca-cacador',
      'assassino-colossos',
    ]);
    expect(formatDamageFormula(bothAtk.damageDice, bothAtk.damageBonus, bothAtk.extraDamageDice)).toBe('1d6+2+1d6+1d8');

    // Rolagem crítica dobra todos os dados (2d6 + 2d6 + 2d8 = 6 dados), sem dobrar +2
    const critRoll = rollWeaponDamageWithExtras(
      'Dano: Espada Curta',
      bothAtk.damageDice,
      bothAtk.damageBonus,
      bothAtk.extraDamageDice,
      bothAtk.damageType,
      true
    );
    expect(critRoll.formula).toBe('2d6+2+2d6+2d8');
    expect(critRoll.rolls).toHaveLength(6);
    expect(critRoll.modifier).toBe(2);

    // Descanso Longo limpa toggles inclusive os de max: 0
    const rested = applyRestToResources(both, computeCharacter(both), 'longo');
    expect(rested.activeToggles['marca-cacador']).toBe(false);
    expect(rested.activeToggles['assassino-colossos']).toBe(false);
  });

  it('Guardião Nv. 20: Marca do Predador sobe para 1d10', () => {
    const r20 = makeChar({
      classId: 'guardiao',
      level: 20,
      subclassId: 'cacador',
      equippedWeaponIds: ['espada-curta'],
      activeToggles: { 'marca-cacador': true },
    });
    const atk = computeCharacter(r20).weaponAttacks[0];
    expect(atk.extraDamageDice?.[0].diceExpr).toBe('1d10');
  });

  it('Ladino: Ataque Furtivo só soma em armas com Acuidade ou à Distância', () => {
    const rogue = makeChar({
      classId: 'ladino',
      level: 3,
      equippedWeaponIds: ['espada-curta', 'espada-longa'],
      activeToggles: { 'ataque-furtivo': true },
    });
    const comp = computeCharacter(rogue);
    const shortAtk = comp.weaponAttacks.find((a) => a.weapon.id === 'espada-curta')!;
    const longAtk = comp.weaponAttacks.find((a) => a.weapon.id === 'espada-longa')!;
    expect(shortAtk.extraDamageDice?.map((e) => `${e.id}:${e.diceExpr}`)).toEqual(['ataque-furtivo:2d6']);
    expect(longAtk.extraDamageDice).toBeUndefined();
  });

  it('Bárbaro Berserker e Fanático: Frenesi e Fúria Divina exigem Fúria ativa', () => {
    const berserkerOff = makeChar({
      classId: 'barbaro',
      level: 3,
      subclassId: 'trilha-berserker',
      baseAbilities: { str: 16, dex: 12, con: 14, int: 8, wis: 10, cha: 10 },
      backgroundAbilities: { mode: '2-1', plusTwo: 'int', plusOne: 'cha' },
      equippedArmorId: undefined,
      equippedWeaponIds: ['machado-grande'],
      activeToggles: { frenesi: true },
    });
    expect(computeCharacter(berserkerOff).weaponAttacks[0].extraDamageDice).toBeUndefined();

    const berserkerOn = { ...berserkerOff, activeToggles: { furia: true, frenesi: true } };
    const bAtk = computeCharacter(berserkerOn).weaponAttacks[0];
    expect(bAtk.extraDamageDice?.map((e) => `${e.id}:${e.diceExpr}`)).toEqual(['frenesi:2d6']);

    const zealot = makeChar({
      classId: 'barbaro',
      level: 4,
      subclassId: 'trilha-fanatico',
      baseAbilities: { str: 16, dex: 12, con: 14, int: 8, wis: 10, cha: 10 },
      backgroundAbilities: { mode: '2-1', plusTwo: 'int', plusOne: 'cha' },
      equippedArmorId: undefined,
      equippedWeaponIds: ['machado-grande'],
      activeToggles: { furia: true, 'furia-divina': true },
    });
    const zAtk = computeCharacter(zealot).weaponAttacks[0];
    expect(zAtk.extraDamageDice?.[0].diceExpr).toBe('1d6');
    expect(zAtk.extraDamageDice?.[0].flatBonus).toBe(2);
    // 1d12 + (3 FOR + 2 Fúria + 2 Fúria Divina) + 1d6
    expect(formatDamageFormula(zAtk.damageDice, zAtk.damageBonus, zAtk.extraDamageDice)).toBe('1d12+7+1d6');
  });

  it('Paladino Nv. 11, Clérigo Nv. 7, Druida Nv. 7/15 e Aasimar Revelação Celestial', () => {
    const pal = makeChar({
      classId: 'paladino',
      level: 11,
      equippedWeaponIds: ['espada-longa', 'arco-longo'],
    });
    const palComp = computeCharacter(pal);
    expect(
      palComp.weaponAttacks.find((a) => a.weapon.id === 'espada-longa')?.extraDamageDice?.[0].id
    ).toBe('golpes-radiantes');
    expect(
      palComp.weaponAttacks.find((a) => a.weapon.id === 'arco-longo')?.extraDamageDice
    ).toBeUndefined();

    const dru15 = makeChar({
      classId: 'druida',
      level: 15,
      equippedWeaponIds: ['bordao'],
      activeToggles: { 'ataque-primal': true },
    });
    expect(computeCharacter(dru15).weaponAttacks[0].extraDamageDice?.[0].diceExpr).toBe('2d8');

    const aasimar = makeChar({
      speciesId: 'aasimar',
      classId: 'guerreiro',
      level: 3,
      baseAbilities: { str: 16, dex: 12, con: 14, int: 10, wis: 10, cha: 10 },
      backgroundAbilities: { mode: '2-1', plusTwo: 'int', plusOne: 'cha' },
      equippedWeaponIds: ['espada-longa'],
      activeToggles: { 'revelacao-celestial': true },
    });
    const aaAtk = computeCharacter(aasimar).weaponAttacks[0];
    expect(aaAtk.extraDamageDice?.[0]).toMatchObject({
      id: 'revelacao-celestial',
      diceExpr: '',
      flatBonus: 2,
    });
    // 1d8 + (3 FOR + 2 BP Aasimar) = 1d8+5 (e no crítico: 2d8+5, não dobra bônus fixo)
    const aaCrit = rollWeaponDamageWithExtras(
      'Dano: Espada Longa',
      aaAtk.damageDice,
      aaAtk.damageBonus,
      aaAtk.extraDamageDice,
      aaAtk.damageType,
      true
    );
    expect(aaCrit.formula).toBe('2d8+5');
    expect(aaCrit.modifier).toBe(5);
  });
});
