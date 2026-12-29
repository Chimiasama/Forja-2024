import { describe, expect, it } from 'vitest';
import { computeCharacter, createBlankCharacter } from '../calculator';

describe('Fases 17–23 — Itens Mágicos, Sintonização, Cobertura, Unarmed e WeaponTarget', () => {
  it('soma magicAcBonus de item sintonizado e conta attunedCount (máx. 3)', () => {
    const ch = createBlankCharacter();
    ch.equippedArmorId = undefined;
    ch.hasShield = false;
    ch.baseAbilities = { str: 10, dex: 14, con: 12, int: 10, wis: 10, cha: 10 };
    ch.backgroundAbilities = { mode: '2-1', plusTwo: 'dex', plusOne: 'con' }; // DES 14 (+2)
    ch.inventoryItems = [
      {
        id: 'manto-prot',
        name: 'Manto de Proteção',
        category: 'Mágico',
        quantity: 1,
        weightKg: 0.5,
        valueGp: 500,
        containerId: 'mochila',
        attuned: true,
        magicAcBonus: 1,
      },
      {
        id: 'anel-prot',
        name: 'Anel de Proteção',
        category: 'Mágico',
        quantity: 1,
        weightKg: 0.1,
        valueGp: 500,
        containerId: 'mochila',
        attuned: true,
        magicAcBonus: 1,
      },
    ];
    const comp = computeCharacter(ch);
    expect(comp.attunedCount).toBe(2);
    expect(comp.armorClass).toBe(10 + 3 + 1 + 1); // DES 16 (+3) + Manto + Anel = 15
  });

  it('aplica Cobertura Parcial (+2) e Cobertura 3/4 (+5) sem acumular ambas', () => {
    const ch = createBlankCharacter();
    ch.equippedArmorId = undefined;
    ch.hasShield = false;
    ch.baseAbilities = { str: 10, dex: 14, con: 12, int: 10, wis: 10, cha: 10 };
    ch.backgroundAbilities = { mode: '2-1', plusTwo: 'dex', plusOne: 'con' }; // DES 14 (+2)
    const baseAc = computeCharacter(ch).armorClass; // 12

    expect(
      computeCharacter({ ...ch, activeToggles: { 'ca-cobertura-parcial': true } }).armorClass
    ).toBe(baseAc + 2);
    expect(
      computeCharacter({
        ...ch,
        activeToggles: { 'ca-cobertura-parcial': true, 'ca-cobertura-34': true },
      }).armorClass
    ).toBe(baseAc + 5);
  });

  it('escopo de weaponBonus via artificerWeaponTargetId e exposição de artificerUnarmedBonus', () => {
    const ch = createBlankCharacter();
    ch.classId = 'artifice';
    ch.level = 10;
    ch.multiclass = [{ classId: 'artifice', level: 10 }];
    ch.levelClassOrder = Array.from({ length: 10 }, () => 'artifice');
    ch.equippedWeaponIds = ['espada-longa', 'adaga'];
    ch.featureChoices = {
      artifice_itens_ativos: ['arma-mais-2', 'faixas-poder-desarmado-2'],
    };
    ch.artificerWeaponTargetId = 'espada-longa';

    const comp = computeCharacter(ch);
    expect(comp.artificerUnarmedBonus).toBe(2);

    const longsword = comp.weaponAttacks.find((a) => a.weapon.id === 'espada-longa')!;
    const dagger = comp.weaponAttacks.find((a) => a.weapon.id === 'adaga')!;
    expect(longsword.fightingStyleTags).toContain('Replicar (+2)');
    expect(dagger.fightingStyleTags ?? []).not.toContain('Replicar (+2)');
  });

  it('aplica magicAttackBonus de arma mágica do inventário no ataque e dano', () => {
    const ch = createBlankCharacter();
    ch.equippedWeaponIds = ['espada-longa'];
    ch.inventoryItems = [
      {
        id: 'sword-1',
        name: 'Espada Longa +1',
        category: 'Arma',
        quantity: 1,
        weightKg: 1.5,
        valueGp: 515,
        containerId: 'cintura',
        catalogRefId: 'espada-longa',
        magicAttackBonus: 1,
      },
    ];
    const base = { ...ch, inventoryItems: [] };
    const compBase = computeCharacter(base).weaponAttacks[0];
    const compMagic = computeCharacter(ch).weaponAttacks[0];

    expect(compMagic.attackBonus).toBe(compBase.attackBonus + 1);
    expect(compMagic.damageBonus).toBe(compBase.damageBonus + 1);
  });
});
