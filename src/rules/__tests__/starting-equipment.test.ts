import { describe, expect, it } from 'vitest';
import { COMPENDIUM } from '../../data';
import { createBlankCharacter } from '../calculator';
import {
  applyBackgroundStartingEquipment,
  applyClassStartingEquipment,
  parseEquipmentLabel,
} from '../startingEquipment';
import {
  applyTrinketToCharacter,
  getCharacterTrinket,
  removeTrinketFromCharacter,
} from '../../utils/trinket';
import { buildCharacterBackup, validateAndParseBackup } from '../../utils/storage';

describe('Equipamentos Iniciais de Classe e Origem (D&D 2024)', () => {
  it('faz parse de quantidades em entradas textuais de kits iniciais', () => {
    expect(parseEquipmentLabel('4 Machadinhas')).toEqual({ quantity: 4, label: 'Machadinhas' });
    expect(parseEquipmentLabel('20 Flechas')).toEqual({ quantity: 20, label: 'Flechas' });
    expect(parseEquipmentLabel('Cimitarra')).toEqual({ quantity: 1, label: 'Cimitarra' });
  });

  it('aplica Guardião Opção A automaticamente com Cimitarra, Espada Curta, Arco Longo, Couro Batido e 20 Flechas', () => {
    const ranger = COMPENDIUM.classes.find((c) => c.id === 'guardiao')!;
    const guide = COMPENDIUM.backgrounds.find((b) => b.id === 'guia')!;
    const blank = createBlankCharacter();
    blank.inventoryItems = [];

    const withClass = applyClassStartingEquipment(blank, ranger, 'guardiao-a', guide);
    expect(withClass.startingEquipmentOptionId).toBe('guardiao-a');
    expect(withClass.equippedWeaponIds).toEqual(
      expect.arrayContaining(['cimitarra', 'espada-curta', 'arco-longo'])
    );
    expect(withClass.equippedArmorId).toBe('couro-batido');
    expect(withClass.hasShield).toBe(false);

    const scimitarItem = withClass.inventoryItems.find((i) => i.catalogRefId === 'cimitarra');
    expect(scimitarItem).toBeDefined();
    expect(scimitarItem?.category).toBe('Arma');

    const arrows = withClass.inventoryItems.find((i) => i.name.toLowerCase().includes('flecha'));
    expect(arrows).toBeDefined();
    expect(arrows?.quantity).toBe(20);

    const armorItem = withClass.inventoryItems.find((i) => i.catalogRefId === 'couro-batido');
    expect(armorItem).toBeDefined();
    expect(armorItem?.category).toBe('Armadura');

    // Trocar para Opção B (apenas ouro) limpa os itens e armas da opção A
    const withGold = applyClassStartingEquipment(withClass, ranger, 'guardiao-b', guide);
    expect(withGold.startingEquipmentOptionId).toBe('guardiao-b');
    expect(withGold.equippedWeaponIds).toHaveLength(0);
    expect(withGold.equippedArmorId).toBeUndefined();
    expect(withGold.coins.gp).toBe(150 + guide.startingGold);

    // Aplicar Antecedente Guia Opção A preserva ouro da classe e adiciona itens de origem
    const withBg = applyBackgroundStartingEquipment(withGold, guide, 'A', ranger);
    expect(withBg.backgroundEquipmentOption).toBe('A');
    expect(withBg.inventoryItems.some((i) => i.id.startsWith('bg-eq-guia-'))).toBe(true);
    expect(withBg.coins.gp).toBe(150 + guide.startingGold);
  });

  it('aplica Clérigo Opção A equipando Escudo, Maça e Cota de Malha Parcial', () => {
    const cleric = COMPENDIUM.classes.find((c) => c.id === 'clerigo')!;
    const blank = createBlankCharacter();
    blank.inventoryItems = [];
    const withCleric = applyClassStartingEquipment(blank, cleric, 'clerigo-a');

    expect(withCleric.hasShield).toBe(true);
    expect(withCleric.equippedArmorId).toBe('camisao-de-malha');
    expect(withCleric.equippedWeaponIds).toContain('maca');
    expect(withCleric.inventoryItems.some((i) => i.catalogRefId === 'escudo')).toBe(true);
  });

  it('preserva bugiganga ao trocar equipamentos iniciais e ao salvar/importar JSON', () => {
    const ranger = COMPENDIUM.classes.find((c) => c.id === 'guardiao')!;
    const guide = COMPENDIUM.backgrounds.find((b) => b.id === 'guia')!;
    const blank = createBlankCharacter();
    blank.inventoryItems = [];

    // Escolhe manualmente a bugiganga #14
    const withTrinket = applyTrinketToCharacter(blank, 14, 'chosen');
    expect(getCharacterTrinket(withTrinket)).toEqual({
      roll: 14,
      text: COMPENDIUM.trinkets100[13],
    });

    // Troca pacote inicial de classe e antecedente — bugiganga deve permanecer intacta
    const withClass = applyClassStartingEquipment(withTrinket, ranger, 'guardiao-a', guide);
    const withBg = applyBackgroundStartingEquipment(withClass, guide, 'A', ranger);
    expect(getCharacterTrinket(withBg)?.roll).toBe(14);

    // Salva em JSON e reimporta
    const backup = buildCharacterBackup(withBg);
    const roundTrip = JSON.parse(JSON.stringify(backup));
    const parsed = validateAndParseBackup(roundTrip);
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;

    const imported = parsed.result.characters[0];
    expect(getCharacterTrinket(imported)).toEqual({
      roll: 14,
      text: COMPENDIUM.trinkets100[13],
    });

    // Substituir por outra bugiganga não duplica itens
    const replaced = applyTrinketToCharacter(imported, 74, 'rolled');
    expect(replaced.inventoryItems.filter((i) => i.id === 'wizard-trinket')).toHaveLength(1);
    expect(getCharacterTrinket(replaced)).toEqual({
      roll: 74,
      text: COMPENDIUM.trinkets100[73],
    });

    // Remover limpa completamente
    const cleared = removeTrinketFromCharacter(replaced);
    expect(getCharacterTrinket(cleared)).toBeNull();
  });
});
