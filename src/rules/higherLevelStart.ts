import { Character } from '../types/dnd2024';

export interface StartingMagicItems {
  common: number;
  uncommon: number;
  rare: number;
  veryRare: number;
}

export interface StartingTierGuidance {
  tier: 1 | 2 | 3 | 4;
  label: string;
  levelRangeLabel: string;
  baseGold: number;
  diceCount: number;
  diceSides: number;
  diceMultiplier: number;
  averageExtraGold: number;
  goldFormulaLabel: string;
  magicItems: StartingMagicItems;
  source: string;
}

/**
 * Tabela oficial "Starting Equipment at Higher Levels" (PHB 2024, Cap. 2).
 * Os valores de ouro e itens mágicos somam-se ao equipamento inicial normal
 * de classe e antecedente (sujeito à aprovação do Mestre).
 */
export function getStartingTierGuidance(level: number): StartingTierGuidance {
  const clamped = Math.max(1, Math.min(20, Math.floor(level || 1)));
  if (clamped <= 4) {
    return {
      tier: 1,
      label: 'Patamar 1',
      levelRangeLabel: 'Níveis 1–4',
      baseGold: 0,
      diceCount: 0,
      diceSides: 0,
      diceMultiplier: 0,
      averageExtraGold: 0,
      goldFormulaLabel: 'Equipamento inicial normal',
      magicItems: {
        common: 1,
        uncommon: 0,
        rare: 0,
        veryRare: 0,
      },
      source: 'PHB 2024, Cap. 2',
    };
  }
  if (clamped <= 10) {
    return {
      tier: 2,
      label: 'Patamar 2',
      levelRangeLabel: 'Níveis 5–10',
      baseGold: 500,
      diceCount: 1,
      diceSides: 10,
      diceMultiplier: 25,
      averageExtraGold: 638, // 500 + 5.5 * 25 = 637.5 -> 638
      goldFormulaLabel: '500 PO + 1d10 × 25 PO (média 638 PO)',
      magicItems: {
        common: 1,
        uncommon: 1,
        rare: 0,
        veryRare: 0,
      },
      source: 'PHB 2024, Cap. 2',
    };
  }
  if (clamped <= 16) {
    return {
      tier: 3,
      label: 'Patamar 3',
      levelRangeLabel: 'Níveis 11–16',
      baseGold: 5000,
      diceCount: 1,
      diceSides: 10,
      diceMultiplier: 250,
      averageExtraGold: 6375, // 5000 + 5.5 * 250 = 6375
      goldFormulaLabel: '5.000 PO + 1d10 × 250 PO (média 6.375 PO)',
      magicItems: {
        common: 2,
        uncommon: 3,
        rare: 1,
        veryRare: 0,
      },
      source: 'PHB 2024, Cap. 2',
    };
  }
  return {
    tier: 4,
    label: 'Patamar 4',
    levelRangeLabel: 'Níveis 17–20',
    baseGold: 20000,
    diceCount: 1,
    diceSides: 10,
    diceMultiplier: 250,
    averageExtraGold: 21375, // 20000 + 5.5 * 250 = 21375
    goldFormulaLabel: '20.000 PO + 1d10 × 250 PO (média 21.375 PO)',
    magicItems: {
      common: 2,
      uncommon: 4,
      rare: 3,
      veryRare: 1,
    },
    source: 'PHB 2024, Cap. 2',
  };
}

export function formatMagicItemsSummary(items: StartingMagicItems): string {
  const parts: string[] = [];
  if (items.common > 0) parts.push(`${items.common} ${items.common === 1 ? 'Comum' : 'Comuns'}`);
  if (items.uncommon > 0) parts.push(`${items.uncommon} ${items.uncommon === 1 ? 'Incomum' : 'Incomuns'}`);
  if (items.rare > 0) parts.push(`${items.rare} ${items.rare === 1 ? 'Raro' : 'Raros'}`);
  if (items.veryRare > 0) parts.push(`${items.veryRare} ${items.veryRare === 1 ? 'Muito Raro' : 'Muito Raros'}`);
  return parts.length > 0 ? parts.join(', ') : 'Nenhum';
}

/**
 * Rola o ouro extra sugerido para começar em níveis superiores.
 * Retorna `{ die, totalGp }`; para o Patamar 1 (Nv. 1–4), retorna `{ die: 0, totalGp: 0 }`.
 */
export function rollStartingTierGold(
  level: number,
  rng: () => number = Math.random
): { die: number; totalGp: number } {
  const guidance = getStartingTierGuidance(level);
  if (guidance.diceCount === 0) return { die: 0, totalGp: 0 };
  const die = Math.floor(rng() * guidance.diceSides) + 1;
  return {
    die,
    totalGp: guidance.baseGold + die * guidance.diceMultiplier,
  };
}

export interface TargetLevelProgress {
  active: boolean;
  current: number;
  target: number;
  remaining: number;
  percent: number;
}

export function getTargetLevelProgress(character: Pick<Character, 'level' | 'targetLevel'>): TargetLevelProgress {
  const current = Math.max(1, Math.min(20, character.level));
  const rawTarget = character.targetLevel;
  if (!rawTarget || rawTarget <= current) {
    return { active: false, current, target: current, remaining: 0, percent: 100 };
  }
  const target = Math.max(current + 1, Math.min(20, Math.floor(rawTarget)));
  const remaining = target - current;
  const percent = Math.round(((current - 1) / Math.max(1, target - 1)) * 100);
  return { active: true, current, target, remaining, percent };
}

export function shouldContinueTargetLevelQueue(
  character: Pick<Character, 'level' | 'targetLevel'>
): boolean {
  return getTargetLevelProgress(character).active;
}
