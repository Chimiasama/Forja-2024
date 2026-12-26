import { AbilityKey, WeaponMasteryProperty } from '../types/dnd2024';

export const ABILITY_LABELS: Record<AbilityKey, { full: string; short: string }> = {
  str: { full: 'Força', short: 'FOR' },
  dex: { full: 'Destreza', short: 'DES' },
  con: { full: 'Constituição', short: 'CON' },
  int: { full: 'Inteligência', short: 'INT' },
  wis: { full: 'Sabedoria', short: 'SAB' },
  cha: { full: 'Carisma', short: 'CAR' },
};

export const ABILITY_ORDER: AbilityKey[] = ['str', 'dex', 'con', 'int', 'wis', 'cha'];

export const POINT_BUY_BUDGET = 27;
export const POINT_BUY_COSTS: Record<number, number> = {
  8: 0,
  9: 1,
  10: 2,
  11: 3,
  12: 4,
  13: 5,
  14: 7,
  15: 9,
};

export const STANDARD_ARRAY = [15, 14, 13, 12, 10, 8];

export function isValidStandardArray(abilities: Record<AbilityKey, number>): boolean {
  const vals = ABILITY_ORDER.map((k) => abilities[k]).sort((a, b) => b - a);
  return STANDARD_ARRAY.every((expected, idx) => vals[idx] === expected);
}

export function calculatePointBuySpent(abilities: Record<AbilityKey, number>): number {
  return ABILITY_ORDER.reduce((sum, key) => {
    const score = abilities[key];
    return sum + (POINT_BUY_COSTS[score] ?? 0);
  }, 0);
}

export const WEAPON_MASTERY_DESCRIPTIONS: Record<WeaponMasteryProperty, string> = {
  Afligir: 'Se atingir uma criatura e causar dano, você tem Vantagem na próxima jogada de ataque contra essa criatura antes do final do seu próximo turno.',
  Ágil: 'Ao realizar o ataque adicional da propriedade Leve, você pode fazê-lo como parte da ação Atacar em vez de uma Ação Bônus (1x por turno).',
  Derrubar: 'Ao atingir, pode forçar salvaguarda de Constituição (CD 8 + modif. de ataque + BP). Se falhar, a criatura fica Caída.',
  Drenar: 'Se atingir uma criatura, ela tem Desvantagem na próxima jogada de ataque antes do início do seu próximo turno.',
  Empurrar: 'Se atingir uma criatura Grande ou menor, pode empurrá-la até 3 m (10 pés) para longe de você.',
  Garantido: 'Se sua jogada de ataque errar, você ainda pode causar dano igual ao modificador de atributo usado no ataque (mesmo tipo da arma).',
  Lentidão: 'Se atingir e causar dano, reduz o Deslocamento da criatura em 3 m (10 pés) até o início do seu próximo turno (não acumula).',
  Trespassar: 'Ao atingir corpo a corpo, pode fazer 1 ataque extra com a mesma arma contra outra criatura a até 1,5 m da primeira (sem somar modif. no dano, 1x por turno).',
};

// Tabela padrão de Conjuração Completa (D&D 2024)
export const FULL_CASTER_SLOTS: Record<number, Record<number, number>> = {
  1: { 1: 2 },
  2: { 1: 3 },
  3: { 1: 4, 2: 2 },
  4: { 1: 4, 2: 3 },
  5: { 1: 4, 2: 3, 3: 2 },
  6: { 1: 4, 2: 3, 3: 3 },
  7: { 1: 4, 2: 3, 3: 3, 4: 1 },
  8: { 1: 4, 2: 3, 3: 3, 4: 2 },
  9: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 1 },
  10: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 2 },
  11: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 2, 6: 1 },
  12: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 2, 6: 1 },
  13: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 2, 6: 1, 7: 1 },
  14: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 2, 6: 1, 7: 1 },
  15: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 2, 6: 1, 7: 1, 8: 1 },
  16: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 2, 6: 1, 7: 1, 8: 1 },
  17: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 2, 6: 1, 7: 1, 8: 1, 9: 1 },
  18: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 3, 6: 1, 7: 1, 8: 1, 9: 1 },
  19: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 3, 6: 2, 7: 1, 8: 1, 9: 1 },
  20: { 1: 4, 2: 3, 3: 3, 4: 3, 5: 3, 6: 2, 7: 2, 8: 1, 9: 1 },
};
