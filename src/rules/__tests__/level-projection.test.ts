import { describe, expect, it } from 'vitest';
import { createBlankCharacter } from '../characterFactories';
import { computeCharacter, normalizeCharacter } from '../calculator';
import {
  applyPlayLevelChange,
  getDisplayCharacter,
  getEffectivePlayLevel,
  isPlayingBelowPlannedLevel,
  projectCharacterAtLevel,
} from '../levelProjection';
import { Spell } from '../../types/dnd2024';

function makeLevel10Fighter() {
  const base = createBlankCharacter();
  return {
    ...base,
    name: 'Valen',
    speciesId: 'humano',
    backgroundId: 'soldado',
    classId: 'guerreiro',
    level: 10,
    subclassId: 'campeao',
    multiclass: [{ classId: 'guerreiro', level: 10, subclassId: 'campeao' }],
    levelClassOrder: Array.from({ length: 10 }, () => 'guerreiro'),
    baseAbilities: { str: 15, dex: 14, con: 14, int: 10, wis: 10, cha: 8 },
    backgroundAbilities: { mode: '2-1' as const, plusTwo: 'str' as const, plusOne: 'con' as const },
    masteryWeaponIds: ['espada-longa', 'arco-longo', 'machado-de-batalha', 'alabarda', 'adaga'],
    featSelections: [
      {
        slotId: 'class-asi-4',
        sourceLabel: 'Guerreiro 4',
        levelAcquired: 4,
        allowedCategories: ['Geral' as const],
        featId: '__asi__',
        isAsi: true,
        asiIncreases: ['str' as const, 'str' as const],
      },
      {
        slotId: 'class-asi-6',
        sourceLabel: 'Guerreiro 6',
        levelAcquired: 6,
        allowedCategories: ['Geral' as const],
        featId: '__asi__',
        isAsi: true,
        asiIncreases: ['con' as const, 'con' as const],
      },
    ],
    manualHpRolls: { 2: 8, 3: 7, 4: 6, 5: 9, 6: 8, 7: 7, 8: 6, 9: 8, 10: 9 },
    currentHp: 90,
  };
}

describe('levelProjection — Pathbuilder-style active vs planned level', () => {
  it('returns the exact same reference when playLevel is unset or equals built level', () => {
    const ch = makeLevel10Fighter();
    expect(getEffectivePlayLevel(ch)).toBe(10);
    expect(isPlayingBelowPlannedLevel(ch)).toBe(false);
    expect(getDisplayCharacter(ch)).toBe(ch);
    expect(projectCharacterAtLevel(ch, 10)).toBe(ch);
  });

  it('projects a level-10 Fighter down to levels 1, 3, 4, and 6 without mutating the source', () => {
    const ch = makeLevel10Fighter();
    const fullComp = computeCharacter(ch);

    const p1 = projectCharacterAtLevel(ch, 1);
    const c1 = computeCharacter(p1);
    expect(p1.level).toBe(1);
    expect(c1.proficiencyBonus).toBe(2);
    expect(p1.subclassId).toBeUndefined(); // Campeão unlocks at 3
    expect(p1.featSelections).toHaveLength(0); // ASI 4 and 6 hidden
    expect(c1.abilities.str).toBe(17); // 15 + 2 bg only (no +2 ASI from lvl 4)
    expect(c1.abilities.con).toBe(15); // 14 + 1 bg only
    expect(p1.masteryWeaponIds.length).toBeLessThanOrEqual(3); // Fighter 1 has 3 masteries
    expect(p1.currentHp).toBeLessThanOrEqual(c1.maxHp);
    expect(Object.keys(p1.manualHpRolls)).toHaveLength(0);

    const p3 = projectCharacterAtLevel(ch, 3);
    expect(p3.subclassId).toBe('campeao');
    expect(p3.featSelections).toHaveLength(0);

    const p4 = projectCharacterAtLevel(ch, 4);
    const c4 = computeCharacter(p4);
    expect(p4.featSelections).toHaveLength(1);
    expect(c4.abilities.str).toBe(19);
    expect(c4.abilities.con).toBe(15);

    const p6 = projectCharacterAtLevel(ch, 6);
    const c6 = computeCharacter(p6);
    expect(p6.featSelections).toHaveLength(2);
    expect(c6.abilities.con).toBe(17);

    // Source remains untouched!
    expect(ch.level).toBe(10);
    expect(ch.subclassId).toBe('campeao');
    expect(ch.featSelections).toHaveLength(2);
    expect(ch.masteryWeaponIds).toHaveLength(5);
    expect(ch.currentHp).toBe(90);
    expect(fullComp.proficiencyBonus).toBe(4);
  });

  it('projects multiclass order, hit dice pool, and expertise accurately', () => {
    const base = createBlankCharacter();
    const mc = {
      ...base,
      name: 'Lyra',
      speciesId: 'elfo',
      backgroundId: 'sabio',
      classId: 'mago',
      level: 5,
      subclassId: 'evocador',
      multiclass: [
        { classId: 'mago', level: 3, subclassId: 'evocador' },
        { classId: 'ladino', level: 2 },
      ],
      levelClassOrder: ['mago', 'mago', 'mago', 'ladino', 'ladino'],
      expertiseSkills: ['arcana' as const, 'stealth' as const, 'investigation' as const],
      selectedCantripIds: ['raio-de-fogo', 'luz', 'prestidigitacao', 'toque-chocante'],
      preparedSpellIds: ['misseis-magicos', 'armadura-arcana', 'escudo-arcano', 'passo-nebuloso', 'teia', 'invisibilidade'],
      usedSpellSlots: { 1: 2, 2: 1 },
    };

    const fakeSpells = [
      { id: 'misseis-magicos', name: 'Mísseis Mágicos', level: 1 },
      { id: 'armadura-arcana', name: 'Armadura Arcana', level: 1 },
      { id: 'escudo-arcano', name: 'Escudo Arcano', level: 1 },
      { id: 'passo-nebuloso', name: 'Passo Nebuloso', level: 2 },
      { id: 'teia', name: 'Teia', level: 2 },
      { id: 'invisibilidade', name: 'Invisibilidade', level: 2 },
    ] as Spell[];

    // At level 1: pure Wizard 1 (no Rogue expertise, no 2nd circle spells, no subclass yet)
    const p1 = projectCharacterAtLevel(mc, 1, fakeSpells);
    expect(p1.multiclass).toEqual([{ classId: 'mago', level: 1, subclassId: undefined }]);
    expect(p1.expertiseSkills).toHaveLength(0);
    expect(p1.usedSpellSlots).toEqual({ 1: 2 });
    expect(p1.preparedSpellIds.every((id) => ['misseis-magicos', 'armadura-arcana', 'escudo-arcano'].includes(id))).toBe(true);
    expect(p1.selectedCantripIds).toHaveLength(3); // Wizard 1 knows 3 cantrips

    // At level 4: Wizard 3 / Rogue 1 (subclass unlocked, 2nd-circle spells allowed, expertise unlocked)
    const p4 = projectCharacterAtLevel(mc, 4, fakeSpells);
    expect(p4.multiclass).toEqual([
      { classId: 'mago', level: 3, subclassId: 'evocador' },
      { classId: 'ladino', level: 1, subclassId: undefined },
    ]);
    expect(p4.expertiseSkills.length).toBe(3); // Scholar (1) + Rogue Expertise (2)
    expect(computeCharacter(p4).hitDicePool).toEqual([
      { sides: 8, count: 1 },
      { sides: 6, count: 3 },
    ]);
  });

  it('preserves full HP when peeking lower levels and scales HP cleanly when damaged or rested at play level', () => {
    const ch = makeLevel10Fighter();
    const max1 = computeCharacter(projectCharacterAtLevel(ch, 1)).maxHp;
    const max2 = computeCharacter(projectCharacterAtLevel(ch, 2)).maxHp;

    // Case A: full HP at level 10 -> peek level 1 -> advance to level 2 -> return to 10
    const peek1 = applyPlayLevelChange(ch, 1);
    expect(peek1.playLevel).toBe(1);
    expect(peek1.currentHp).toBe(90); // untouched!
    const back10 = applyPlayLevelChange(peek1, 10);
    expect(back10.playLevel).toBeUndefined();
    expect(back10.currentHp).toBe(90);

    // Case B: player took 4 damage at level 1, then levels up to level 2
    const injuredAt1 = { ...peek1, currentHp: max1 - 4 };
    const advTo2 = applyPlayLevelChange(injuredAt1, 2);
    expect(advTo2.playLevel).toBe(2);
    expect(advTo2.currentHp).toBe(max2 - 4);

    // Case C: player took a Long Rest at level 1 (currentHp === max1), then levels up to level 2
    const restedAt1 = { ...peek1, currentHp: max1 };
    const restedAdv2 = applyPlayLevelChange(restedAt1, 2);
    expect(restedAdv2.currentHp).toBe(max2);
  });

  it('normalizes playLevel cleanly in normalizeCharacter', () => {
    const ch = makeLevel10Fighter();
    expect(normalizeCharacter({ ...ch, playLevel: 3 }).playLevel).toBe(3);
    expect(normalizeCharacter({ ...ch, playLevel: 0 }).playLevel).toBe(1);
    expect(normalizeCharacter({ ...ch, playLevel: 10 }).playLevel).toBeUndefined();
    expect(normalizeCharacter({ ...ch, playLevel: 15 }).playLevel).toBeUndefined();
  });
});
