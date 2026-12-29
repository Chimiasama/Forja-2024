import { describe, expect, it } from 'vitest';
import {
  formatMagicItemsSummary,
  getStartingTierGuidance,
  getTargetLevelProgress,
  rollStartingTierGold,
  shouldContinueTargetLevelQueue,
} from '../higherLevelStart';

describe('higherLevelStart — PHB 2024 Starting Equipment at Higher Levels', () => {
  it('classifies levels 1–20 into the four official PHB 2024 tiers', () => {
    // Tier 1 (1–4)
    for (const lvl of [1, 4]) {
      const g = getStartingTierGuidance(lvl);
      expect(g.tier).toBe(1);
      expect(g.baseGold).toBe(0);
      expect(g.diceCount).toBe(0);
      expect(g.averageExtraGold).toBe(0);
      expect(g.magicItems).toEqual({ common: 1, uncommon: 0, rare: 0, veryRare: 0 });
    }

    // Tier 2 (5–10)
    for (const lvl of [5, 10]) {
      const g = getStartingTierGuidance(lvl);
      expect(g.tier).toBe(2);
      expect(g.baseGold).toBe(500);
      expect(g.diceCount).toBe(1);
      expect(g.diceSides).toBe(10);
      expect(g.diceMultiplier).toBe(25);
      expect(g.averageExtraGold).toBe(638);
      expect(g.magicItems).toEqual({ common: 1, uncommon: 1, rare: 0, veryRare: 0 });
    }

    // Tier 3 (11–16)
    for (const lvl of [11, 16]) {
      const g = getStartingTierGuidance(lvl);
      expect(g.tier).toBe(3);
      expect(g.baseGold).toBe(5000);
      expect(g.diceCount).toBe(1);
      expect(g.diceSides).toBe(10);
      expect(g.diceMultiplier).toBe(250);
      expect(g.averageExtraGold).toBe(6375);
      expect(g.magicItems).toEqual({ common: 2, uncommon: 3, rare: 1, veryRare: 0 });
    }

    // Tier 4 (17–20)
    for (const lvl of [17, 20]) {
      const g = getStartingTierGuidance(lvl);
      expect(g.tier).toBe(4);
      expect(g.baseGold).toBe(20000);
      expect(g.diceCount).toBe(1);
      expect(g.diceSides).toBe(10);
      expect(g.diceMultiplier).toBe(250);
      expect(g.averageExtraGold).toBe(21375);
      expect(g.magicItems).toEqual({ common: 2, uncommon: 4, rare: 3, veryRare: 1 });
    }
  });

  it('clamps out-of-range levels safely to 1–20', () => {
    expect(getStartingTierGuidance(0).tier).toBe(1);
    expect(getStartingTierGuidance(-5).tier).toBe(1);
    expect(getStartingTierGuidance(25).tier).toBe(4);
  });

  it('rolls deterministic extra starting gold across all four tiers', () => {
    const minRng = () => 0;
    const maxRng = () => 0.999;

    // Tier 1 has no extra gold roll
    expect(rollStartingTierGold(1, minRng)).toEqual({ die: 0, totalGp: 0 });
    expect(rollStartingTierGold(4, maxRng)).toEqual({ die: 0, totalGp: 0 });

    // Tier 2: 500 + 1d10 * 25 -> 525..750
    expect(rollStartingTierGold(5, minRng)).toEqual({ die: 1, totalGp: 525 });
    expect(rollStartingTierGold(10, maxRng)).toEqual({ die: 10, totalGp: 750 });

    // Tier 3: 5000 + 1d10 * 250 -> 5250..7500
    expect(rollStartingTierGold(11, minRng)).toEqual({ die: 1, totalGp: 5250 });
    expect(rollStartingTierGold(16, maxRng)).toEqual({ die: 10, totalGp: 7500 });

    // Tier 4: 20000 + 1d10 * 250 -> 20250..22500
    expect(rollStartingTierGold(17, minRng)).toEqual({ die: 1, totalGp: 20250 });
    expect(rollStartingTierGold(20, maxRng)).toEqual({ die: 10, totalGp: 22500 });
  });

  it('formats singular and plural Portuguese magic item summaries', () => {
    expect(formatMagicItemsSummary(getStartingTierGuidance(1).magicItems)).toBe('1 Comum');
    expect(formatMagicItemsSummary(getStartingTierGuidance(5).magicItems)).toBe(
      '1 Comum, 1 Incomum'
    );
    expect(formatMagicItemsSummary(getStartingTierGuidance(11).magicItems)).toBe(
      '2 Comuns, 3 Incomuns, 1 Raro'
    );
    expect(formatMagicItemsSummary(getStartingTierGuidance(17).magicItems)).toBe(
      '2 Comuns, 4 Incomuns, 3 Raros, 1 Muito Raro'
    );
    expect(
      formatMagicItemsSummary({ common: 0, uncommon: 0, rare: 0, veryRare: 0 })
    ).toBe('Nenhum');
    expect(
      formatMagicItemsSummary({ common: 0, uncommon: 0, rare: 2, veryRare: 2 })
    ).toBe('2 Raros, 2 Muito Raros');
  });

  it('computes target level progress and queue continuation accurately', () => {
    // No target
    expect(getTargetLevelProgress({ level: 1 })).toEqual({
      active: false,
      current: 1,
      target: 1,
      remaining: 0,
      percent: 100,
    });
    expect(shouldContinueTargetLevelQueue({ level: 1 })).toBe(false);

    // Target equal to current level
    expect(getTargetLevelProgress({ level: 5, targetLevel: 5 })).toEqual({
      active: false,
      current: 5,
      target: 5,
      remaining: 0,
      percent: 100,
    });
    expect(shouldContinueTargetLevelQueue({ level: 5, targetLevel: 5 })).toBe(false);

    // Target lower than current level
    expect(shouldContinueTargetLevelQueue({ level: 8, targetLevel: 5 })).toBe(false);

    // Level 1 -> 10
    expect(getTargetLevelProgress({ level: 1, targetLevel: 10 })).toEqual({
      active: true,
      current: 1,
      target: 10,
      remaining: 9,
      percent: 0,
    });
    expect(shouldContinueTargetLevelQueue({ level: 1, targetLevel: 10 })).toBe(true);

    // Paused at level 5 -> target 10
    expect(getTargetLevelProgress({ level: 5, targetLevel: 10 })).toEqual({
      active: true,
      current: 5,
      target: 10,
      remaining: 5,
      percent: 44,
    });
    expect(shouldContinueTargetLevelQueue({ level: 5, targetLevel: 10 })).toBe(true);

    // Reached level 10 -> target 10
    expect(getTargetLevelProgress({ level: 10, targetLevel: 10 })).toEqual({
      active: false,
      current: 10,
      target: 10,
      remaining: 0,
      percent: 100,
    });
    expect(shouldContinueTargetLevelQueue({ level: 10, targetLevel: 10 })).toBe(false);
  });
});
