import { CoinKey, Coins } from '../types/dnd2024';

export const COIN_ORDER: CoinKey[] = ['pp', 'gp', 'ep', 'sp', 'cp'];

export const COIN_META: Record<CoinKey, { short: string; label: string; toCp: number; toGp: number }> = {
  pp: { short: 'PL', label: 'Platina', toCp: 1000, toGp: 10 },
  gp: { short: 'PO', label: 'Ouro', toCp: 100, toGp: 1 },
  ep: { short: 'PE', label: 'Electrum', toCp: 50, toGp: 0.5 },
  sp: { short: 'PP', label: 'Prata', toCp: 10, toGp: 0.1 },
  cp: { short: 'PC', label: 'Cobre', toCp: 1, toGp: 0.01 },
};

export function roundKg(value: number): number {
  return Math.round(value * 100) / 100;
}

export function roundGp(value: number): number {
  return Math.round(value * 100) / 100;
}

export function formatKg(value: number): string {
  return `${roundKg(value).toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: 2 })} kg`;
}

export function formatGp(value: number): string {
  return `${roundGp(value).toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: 2 })} PO`;
}

export function coinsToCp(coins: Coins): number {
  return (
    Math.max(0, coins.pp || 0) * 1000 +
    Math.max(0, coins.gp || 0) * 100 +
    Math.max(0, coins.ep || 0) * 50 +
    Math.max(0, coins.sp || 0) * 10 +
    Math.max(0, coins.cp || 0)
  );
}

export function coinsToGp(coins: Coins): number {
  return roundGp(coinsToCp(coins) / 100);
}

export function calculateCoinCount(coins: Coins): number {
  return (
    Math.max(0, Math.floor(coins.pp || 0)) +
    Math.max(0, Math.floor(coins.gp || 0)) +
    Math.max(0, Math.floor(coins.ep || 0)) +
    Math.max(0, Math.floor(coins.sp || 0)) +
    Math.max(0, Math.floor(coins.cp || 0))
  );
}

/** Regra D&D 2024: 50 moedas pesam 1 lb (~0,5 kg), ou seja, 0,01 kg por moeda. */
export function calculateCoinWeightKg(coins: Coins): number {
  return roundKg(calculateCoinCount(coins) * 0.01);
}

/** Consolida moedas para a maior denominação (opcionalmente usando Platina e Electrum). */
export function consolidateCoins(coins: Coins, includePlatinum = false): Coins {
  let rem = Math.max(0, Math.round(coinsToCp(coins)));
  const pp = includePlatinum ? Math.floor(rem / 1000) : 0;
  rem -= pp * 1000;
  const gp = Math.floor(rem / 100);
  rem -= gp * 100;
  const sp = Math.floor(rem / 10);
  rem -= sp * 10;
  const cp = rem;
  return { pp, gp, ep: 0, sp, cp };
}

/** Aplica um ganho ou gasto de moedas; ao gastar com troco automático, converte de moedas maiores se preciso. */
export function applyCoinTransaction(
  coins: Coins,
  coin: CoinKey,
  delta: number,
  autoMakeChange = true
): { ok: boolean; coins: Coins; error?: string } {
  const safeDelta = Math.round(delta);
  if (safeDelta === 0) return { ok: true, coins };

  if (safeDelta > 0) {
    return {
      ok: true,
      coins: { ...coins, [coin]: Math.max(0, (coins[coin] || 0) + safeDelta) },
    };
  }

  const cost = Math.abs(safeDelta);
  const current = coins[coin] || 0;
  if (current >= cost) {
    return {
      ok: true,
      coins: { ...coins, [coin]: current - cost },
    };
  }

  if (!autoMakeChange) {
    return {
      ok: false,
      coins,
      error: `Saldo insuficiente de ${COIN_META[coin].label} (${current} disponíveis).`,
    };
  }

  const totalCp = coinsToCp(coins);
  const costCp = cost * COIN_META[coin].toCp;
  if (totalCp < costCp) {
    return {
      ok: false,
      coins,
      error: `Saldo total insuficiente (precisa de ${formatGp(costCp / 100)}, tem ${formatGp(totalCp / 100)}).`,
    };
  }

  let rem = Math.round(totalCp - costCp);
  const gp = Math.floor(rem / 100);
  rem -= gp * 100;
  const sp = Math.floor(rem / 10);
  rem -= sp * 10;
  const cp = rem;
  return { ok: true, coins: { pp: 0, gp, ep: 0, sp, cp } };
}
