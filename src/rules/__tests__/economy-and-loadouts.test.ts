import { describe, expect, it } from 'vitest';
import { COMPENDIUM } from '../../data';
import { computeCharacter, createBlankCharacter } from '../calculator';
import { coinsToGp } from '../currency';
import { createSeedCharacters } from '../characterFactories';
import {
  applyEquipmentLoadout,
  creditGpToCoins,
  getOwnedWeaponIds,
  hasOwnedShield,
  isArmorOwned,
  removeInventoryItemClean,
  spendGpFromCoins,
  unequipWeaponId,
} from '../economy';
import { EquipmentLoadout } from '../../types/dnd2024';

describe('Economia D&D 5.5 (Moedas, Compra, Venda e Reembolso)', () => {
  it('converte e soma todas as moedas diversas (PL, PO, PE, PP, PC) em valor de PO', () => {
    const coins = { pp: 2, gp: 15, ep: 4, sp: 15, cp: 50 };
    // 20 + 15 + 2 + 1.5 + 0.5 = 39 PO
    expect(coinsToGp(coins)).toBe(39);
  });

  it('compra com troco automático usando moedas maiores e bloqueia saldo insuficiente', () => {
    const start = { pp: 2, gp: 0, ep: 0, sp: 0, cp: 0 }; // 20 PO
    const res = spendGpFromCoins(start, 7.5); // 7 PO e 5 PP
    expect(res.ok).toBe(true);
    expect(coinsToGp(res.coins)).toBe(12.5);
    expect(res.coins.gp).toBe(12);
    expect(res.coins.sp).toBe(5);

    const fail = spendGpFromCoins(res.coins, 50);
    expect(fail.ok).toBe(false);
    expect(fail.error).toMatch(/insuficiente/i);
    expect(coinsToGp(fail.coins)).toBe(12.5);
  });

  it('credita venda (50%) e reembolso total (100%) corretamente', () => {
    const base = { pp: 0, gp: 10, ep: 0, sp: 0, cp: 0 };
    const sold = creditGpToCoins(base, 15, 0.5); // +7.5 PO
    expect(coinsToGp(sold)).toBe(17.5);
    const refunded = creditGpToCoins(base, 15, 1); // +15 PO
    expect(coinsToGp(refunded)).toBe(25);
  });

  it('remove item e desequipa armadura/escudo se não houver outra cópia no inventário', () => {
    const plate = COMPENDIUM.armors.find((a) => a.name.toLowerCase().includes('placa'))!;
    const ch = createBlankCharacter();
    ch.coins = { pp: 0, gp: 0, ep: 0, sp: 0, cp: 0 };
    ch.inventoryItems = [
      {
        id: 'arm-1',
        name: plate.name,
        category: 'Armadura',
        quantity: 1,
        weightKg: plate.weightKg,
        valueGp: plate.costGp,
        containerId: 'mochila',
        catalogRefId: plate.id,
      },
      {
        id: 'sh-1',
        name: 'Escudo',
        category: 'Escudo',
        quantity: 1,
        weightKg: 3,
        valueGp: 10,
        containerId: 'mochila',
        catalogRefId: 'escudo',
      },
    ];
    ch.equippedArmorId = plate.id;
    ch.hasShield = true;

    expect(isArmorOwned(ch.inventoryItems, plate.id)).toBe(true);
    expect(hasOwnedShield(ch.inventoryItems)).toBe(true);

    // Vender armadura por 50% desequipa e soma PO
    const afterArmor = removeInventoryItemClean(ch, 'arm-1', { refundRatio: 0.5 });
    expect(afterArmor.equippedArmorId).toBeUndefined();
    expect(coinsToGp(afterArmor.coins)).toBe(plate.costGp * 0.5);

    // Remover escudo sem reembolso desequipa e não ganha nada
    const afterShield = removeInventoryItemClean(afterArmor, 'sh-1', { refundRatio: 0 });
    expect(afterShield.hasShield).toBe(false);
    expect(coinsToGp(afterShield.coins)).toBe(plate.costGp * 0.5);
  });
});

describe('Loadouts (Grupos de Armas) & Estilos de Luta Automatizados', () => {
  it('aplica CA real com Armadura de Placas + Escudo + Estilo Defesa (+1 CA)', () => {
    const plate = COMPENDIUM.armors.find((a) => a.id === 'armadura-de-placas')!;
    const ch = createBlankCharacter();
    ch.classId = 'guerreiro';
    ch.level = 1;
    ch.baseAbilities = { str: 16, dex: 10, con: 14, int: 10, wis: 10, cha: 10 };
    ch.equippedArmorId = plate.id;
    ch.hasShield = true;
    ch.featSelections = [
      {
        slotId: 'class-fs-1',
        sourceLabel: 'Estilo de Luta',
        levelAcquired: 1,
        allowedCategories: ['Estilo de Luta'],
        featId: 'defesa',
      },
    ];
    const comp = computeCharacter(ch);
    // 18 (Placas) + 2 (Escudo) + 1 (Defesa) = 21
    expect(comp.armorClass).toBe(21);
  });

  it('alterna entre Loadout Duas Armas e Espada + Escudo e aplica Duelismo e Combate com Duas Armas corretamente', () => {
    const scimitar = COMPENDIUM.weapons.find((w) => w.name.toLowerCase() === 'cimitarra')!;
    const shortsword = COMPENDIUM.weapons.find((w) => w.name.toLowerCase() === 'espada curta')!;
    const longsword = COMPENDIUM.weapons.find((w) => w.name.toLowerCase() === 'espada longa')!;

    const loDual: EquipmentLoadout = {
      id: 'lo-dual',
      name: 'Duas Armas',
      primaryWeaponId: scimitar.id,
      secondaryWeaponId: shortsword.id,
      hasShield: false,
    };
    const loShield: EquipmentLoadout = {
      id: 'lo-shield',
      name: 'Espada + Escudo',
      primaryWeaponId: longsword.id,
      hasShield: true,
    };

    const base = createBlankCharacter();
    base.classId = 'guerreiro';
    base.level = 1;
    base.baseAbilities = { str: 16, dex: 16, con: 14, int: 10, wis: 10, cha: 10 };
    base.equippedArmorId = undefined;
    base.backgroundAbilities = { mode: '2-1', plusTwo: 'str', plusOne: 'con' }; // FOR 18 (+4), DES 16 (+3)
    base.inventoryItems = [
      {
        id: 'sh-1',
        name: 'Escudo',
        category: 'Escudo',
        quantity: 1,
        weightKg: 3,
        valueGp: 10,
        containerId: 'mochila',
        catalogRefId: 'escudo',
      },
    ];
    base.loadouts = [loDual, loShield];

    // 1. Duas Armas SEM estilo: secundária NÃO soma mod. de atributo ao dano
    base.featSelections = [];
    const dualNoStyle = applyEquipmentLoadout(base, loDual);
    const compNoStyle = computeCharacter(dualNoStyle);
    const secNoStyle = compNoStyle.weaponAttacks.find((a) => a.weapon.id === shortsword.id)!;
    expect(secNoStyle.loadoutRole).toBe('secondary');
    expect(secNoStyle.damageBonus).toBe(0);

    // 2. Duas Armas COM estilo Combate com Duas Armas: secundária SOMA mod. (+4) ao dano
    const dualWithStyle = applyEquipmentLoadout(
      {
        ...base,
        featSelections: [
          {
            slotId: 'class-fs-1',
            sourceLabel: 'Estilo de Luta',
            levelAcquired: 1,
            allowedCategories: ['Estilo de Luta'],
            featId: 'combate-com-duas-armas',
          },
        ],
      },
      loDual
    );
    const compDualStyle = computeCharacter(dualWithStyle);
    const secWithStyle = compDualStyle.weaponAttacks.find((a) => a.weapon.id === shortsword.id)!;
    expect(secWithStyle.damageBonus).toBe(4);
    expect(secWithStyle.fightingStyleTags).toContain('Duas Armas (+4 dano)');

    // 3. Duelismo: +2 dano com Espada Longa + Escudo (1 arma), e ZERO quando dual-wielding
    const duelistBase = {
      ...base,
      featSelections: [
        {
          slotId: 'class-fs-1',
          sourceLabel: 'Estilo de Luta',
          levelAcquired: 1,
          allowedCategories: ['Estilo de Luta' as const],
          featId: 'duelismo',
        },
      ],
    };
    const shieldComp = computeCharacter(applyEquipmentLoadout(duelistBase, loShield));
    expect(shieldComp.weaponAttacks[0].damageBonus).toBe(4 + 2);
    expect(shieldComp.weaponAttacks[0].fightingStyleTags).toContain('Duelismo (+2 dano)');
    expect(shieldComp.armorClass).toBe(10 + 3 + 2); // DES (+3) + Escudo (+2)

    const dualDuelistComp = computeCharacter(applyEquipmentLoadout(duelistBase, loDual));
    const primDualDuelist = dualDuelistComp.weaponAttacks.find((a) => a.weapon.id === scimitar.id)!;
    expect(primDualDuelist.damageBonus).toBe(4); // sem +2 porque empunha duas armas
  });

  it('desequipa arma e limpa referências em loadouts ao remover a última cópia do inventário', () => {
    const ch = createBlankCharacter();
    ch.coins = { pp: 0, gp: 0, ep: 0, sp: 0, cp: 0 };
    ch.equippedWeaponIds = ['espada-longa', 'adaga'];
    ch.inventoryItems = [
      {
        id: 'w-long-1',
        name: 'Espada Longa',
        category: 'Arma',
        quantity: 1,
        weightKg: 1.5,
        valueGp: 15,
        containerId: 'mochila',
        catalogRefId: 'espada-longa',
      },
      {
        id: 'w-dag-1',
        name: 'Adaga',
        category: 'Arma',
        quantity: 1,
        weightKg: 0.5,
        valueGp: 2,
        containerId: 'mochila',
        catalogRefId: 'adaga',
      },
      {
        id: 'w-dag-2',
        name: 'Adaga',
        category: 'Arma',
        quantity: 1,
        weightKg: 0.5,
        valueGp: 2,
        containerId: 'mochila',
        catalogRefId: 'adaga',
      },
    ];
    ch.loadouts = [
      {
        id: 'lo-1',
        name: 'Principal',
        primaryWeaponId: 'espada-longa',
        secondaryWeaponId: 'adaga',
        hasShield: false,
      },
    ];

    // Guardar (unequip) remove apenas de equippedWeaponIds, preservando o item na mochila
    const stored = unequipWeaponId(ch, 'espada-longa');
    expect(stored.equippedWeaponIds).not.toContain('espada-longa');
    expect(stored.inventoryItems.some((i) => i.id === 'w-long-1')).toBe(true);

    // Remover 1 cópia quando ainda existe outra mantém a arma equipada e no loadout
    const afterOneDagger = removeInventoryItemClean(ch, 'w-dag-1', { refundRatio: 0 });
    expect(afterOneDagger.equippedWeaponIds).toContain('adaga');
    expect(afterOneDagger.loadouts?.[0].secondaryWeaponId).toBe('adaga');

    // Remover a única cópia da Espada Longa desequipa e limpa o loadout (com venda de 50%)
    const afterLongsword = removeInventoryItemClean(afterOneDagger, 'w-long-1', { refundRatio: 0.5 });
    expect(afterLongsword.equippedWeaponIds).not.toContain('espada-longa');
    expect(afterLongsword.loadouts?.[0].primaryWeaponId).toBeUndefined();
    expect(afterLongsword.loadouts?.[0].secondaryWeaponId).toBe('adaga');
    expect(coinsToGp(afterLongsword.coins)).toBe(7.5);
  });

  it('mantém todas as armas equipadas iniciais registradas no inventário', () => {
    const all = [createBlankCharacter(), ...createSeedCharacters()];
    for (const ch of all) {
      const owned = getOwnedWeaponIds(ch.inventoryItems);
      for (const wId of ch.equippedWeaponIds) {
        expect(owned.has(wId)).toBe(true);
      }
    }
  });
});
