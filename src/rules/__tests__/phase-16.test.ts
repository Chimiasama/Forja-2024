import { describe, expect, it } from 'vitest';
import { COMPENDIUM } from '../../data';
import type { Character } from '../../types/dnd2024';
import { createEmptyDraftCharacter } from '../characterFactories';
import { computeCharacter } from '../calculator';
import { getActiveArtificerItemEffects, getActiveFeatChoiceDefs } from '../featEffects';
import { applyBackgroundStartingEquipment } from '../startingEquipment';

function makeChar(overrides: Partial<Character>): Character {
  return {
    ...createEmptyDraftCharacter(),
    speciesId: 'humano',
    backgroundId: 'artesao',
    baseAbilities: { str: 10, dex: 12, con: 12, int: 16, wis: 10, cha: 10 },
    ...overrides,
  };
}

describe('Fase 16 — Replicáveis do Artífice, Pacotes A/B, Velocidade e Talentos Específicos', () => {
  it('aplica bônus ativos de Replicar Item Mágico em CA, salvaguardas, armas e resistências', () => {
    const ch = makeChar({
      classId: 'artifice',
      level: 14,
      equippedArmorId: 'peitoral',
      hasShield: true,
      equippedWeaponIds: ['espada-longa'],
      featureChoices: {
        artifice_projetos: [
          'armadura-mais-1',
          'escudo-mais-2',
          'arma-mais-2',
          'anel-protecao',
          'armadura-resistencia',
        ],
        artifice_itens_ativos: [
          'armadura-mais-1',
          'escudo-mais-2',
          'arma-mais-2',
          'anel-protecao',
          'armadura-resistencia',
        ],
      },
      artificeItemDetails: {
        'armadura-resistencia': { damageType: 'igneo' },
      },
    });

    const art = getActiveArtificerItemEffects(ch);
    expect(art.saveBonus).toBe(1);
    expect(art.weaponBonus).toBe(2);
    expect(art.resistances).toContain('Ígneo');

    const baseComp = computeCharacter({
      ...ch,
      featureChoices: { ...ch.featureChoices, artifice_itens_ativos: [] },
    });
    const activeComp = computeCharacter(ch);

    // Armadura +1 + Escudo +2 + Anel de Proteção +1 = +4 CA
    expect(activeComp.armorClass).toBe(baseComp.armorClass + 4);
    expect(activeComp.savingThrows.int.modifier).toBe(baseComp.savingThrows.int.modifier + 1);
    expect(activeComp.weaponAttacks[0].attackBonus).toBe(baseComp.weaponAttacks[0].attackBonus + 2);
    expect(activeComp.weaponAttacks[0].damageBonus).toBe(baseComp.weaponAttacks[0].damageBonus + 2);
    expect(activeComp.resistances).toContain('Ígneo');
  });

  it('reutiliza backgroundToolChoice ao aplicar pacote inicial Opção A do antecedente', () => {
    const artesao = COMPENDIUM.backgrounds.find((b) => b.id === 'artesao')!;
    const ch = makeChar({
      backgroundId: 'artesao',
      backgroundToolChoice: 'Ferramentas de Ferreiro',
    });
    const applied = applyBackgroundStartingEquipment(ch, artesao, 'A');
    expect(applied.inventoryItems.some((it) => it.name === 'Ferramentas de Ferreiro')).toBe(true);
    expect(applied.inventoryItems.some((it) => it.name === 'Ferramentas de Artesão')).toBe(false);
  });

  it('não duplica bônus de deslocamento de Velocista e Dádiva da Velocidade', () => {
    const base = makeChar({ classId: 'guerreiro', level: 19 });
    const withSpeed = makeChar({
      classId: 'guerreiro',
      level: 19,
      featSelections: [
        { slotId: 'class-asi-4', sourceLabel: 'Nv. 4', levelAcquired: 4, allowedCategories: ['Geral'], featId: 'velocista' },
        { slotId: 'class-epic-19', sourceLabel: 'Nv. 19', levelAcquired: 19, allowedCategories: ['Dádiva Épica'], featId: 'dadiva-da-velocidade' },
      ],
    });
    const compBase = computeCharacter(base);
    const compSpeed = computeCharacter(withSpeed);
    expect(compSpeed.speedFeet - compBase.speedFeet).toBe(40); // +10 Velocista + 30 Dádiva
  });

  it('expõe escolhas internas para talentos específicos em getActiveFeatChoiceDefs', () => {
    const ch = makeChar({
      classId: 'guerreiro',
      level: 19,
      featSelections: [
        { slotId: 'class-asi-4', sourceLabel: 'Nv. 4', levelAcquired: 4, allowedCategories: ['Geral'], featId: 'adepto-elemental' },
        { slotId: 'class-asi-6', sourceLabel: 'Nv. 6', levelAcquired: 6, allowedCategories: ['Geral'], featId: 'tce-adepto-mistico' },
        { slotId: 'class-asi-8', sourceLabel: 'Nv. 8', levelAcquired: 8, allowedCategories: ['Geral'], featId: 'tce-iniciado-combate' },
        { slotId: 'class-asi-12', sourceLabel: 'Nv. 12', levelAcquired: 12, allowedCategories: ['Geral'], featId: 'mestre-das-armas' },
        { slotId: 'class-epic-19', sourceLabel: 'Nv. 19', levelAcquired: 19, allowedCategories: ['Dádiva Épica'], featId: 'dadiva-da-resistencia-a-energia' },
      ],
    });
    const comp = computeCharacter(ch);
    const defs = getActiveFeatChoiceDefs(ch, comp.activeFeats ?? []);
    const keys = defs.map((d) => d.key);
    expect(keys).toContain('talento_adepto_elemental');
    expect(keys).toContain('talento_adepto_mistico_invocacao');
    expect(keys).toContain('talento_iniciado_combate_estilo');
    expect(keys).toContain('talento_mestre_armas');
    expect(keys).toContain('talento_resistencia_energia');
  });
});
