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
  Afligir: 'Se você acertar uma criatura com essa arma e causar dano a ela, terá Vantagem na sua próxima jogada de ataque contra essa criatura antes do fim do seu próximo turno.',
  Derrubar: 'Se você acertar uma criatura com essa arma, poderá forçá-la a fazer uma salvaguarda de Constituição (CD 8 + modificador de atributo usado no ataque + BP). Se falhar, a criatura fica sob a condição Caído.',
  Desacelerar: 'Se você acertar uma criatura com essa arma e causar dano a ela, poderá reduzir seu Deslocamento em 3 metros até o início do seu próximo turno (não acumula).',
  Empurrar: 'Se você acertar uma criatura com essa arma, poderá empurrá-la até 3 metros de distância de si mesmo se ela for Grande ou menor.',
  Entalhar: 'Ao executar o ataque extra da propriedade Leve, você poderá fazê-lo como parte da ação Atacar em vez de uma Ação Bônus (apenas 1x por turno).',
  Esfolar: 'Se sua jogada de ataque com essa arma errar uma criatura, você pode causar dano a ela igual ao modificador de atributo usado para fazer a jogada de ataque (mesmo tipo da arma).',
  Fender: 'Se você acertar uma criatura corpo a corpo com essa arma, poderá fazer outra jogada de ataque corpo a corpo contra uma segunda criatura a até 1,5 m da primeira e dentro do alcance (sem somar modificador de atributo no dano, 1x por turno).',
  Minar: 'Se você acertar uma criatura com essa arma, ela terá Desvantagem na próxima jogada de ataque antes do início do seu próximo turno.',
};

export const WEAPON_MASTERY_SHORT_LABELS: Record<WeaponMasteryProperty, string> = {
  Afligir: 'Acertar c/ dano -> Vantagem no próximo ataque contra o alvo até o fim do seu próximo turno.',
  Derrubar: 'Acertar -> salvaguarda CON (CD 8 + atrib. + BP) ou condição Caído.',
  Desacelerar: 'Acertar c/ dano -> reduz Deslocamento do alvo em 3 m até seu próximo turno.',
  Empurrar: 'Acertar -> empurra alvo Grande ou menor até 3 m de distância.',
  Entalhar: 'Ataque extra da propriedade Leve na mesma ação Atacar (1x/turno).',
  Esfolar: 'Errar ataque -> causa dano igual ao mod. do atributo de ataque.',
  Fender: 'Acertar corpo a corpo -> ataque extra em 2º alvo a até 1,5 m (sem mod. dano, 1x/turno).',
  Minar: 'Acertar -> alvo tem Desvantagem na próxima jogada de ataque.',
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
