import { Character, Coins, EquipmentLoadout, InventoryItem } from '../types/dnd2024';
import { COMPENDIUM } from '../data';
import { coinsToCp, formatGp } from './currency';

function cpToStandardCoins(totalCp: number): Coins {
  let rem = Math.max(0, Math.round(totalCp));
  const gp = Math.floor(rem / 100);
  rem -= gp * 100;
  const sp = Math.floor(rem / 10);
  rem -= sp * 10;
  const cp = rem;
  return { pp: 0, gp, ep: 0, sp, cp };
}

/**
 * Desconta um valor em PO (aceita frações como 0.5 PO / 5 PP ou 0.02 PO / 2 PC)
 * usando todas as moedas do personagem (PL, PO, PE, PP, PC) com troco automático.
 */
export function spendGpFromCoins(
  coins: Coins,
  costGp: number
): { ok: boolean; coins: Coins; error?: string } {
  const safeCostCp = Math.max(0, Math.round((costGp || 0) * 100));
  if (safeCostCp === 0) return { ok: true, coins };

  const totalCp = Math.round(coinsToCp(coins));
  if (totalCp < safeCostCp) {
    return {
      ok: false,
      coins,
      error: `Saldo insuficiente: precisa de ${formatGp(safeCostCp / 100)}, você tem ${formatGp(totalCp / 100)}.`,
    };
  }

  return { ok: true, coins: cpToStandardCoins(totalCp - safeCostCp) };
}

/**
 * Credita um valor em PO (ex.: venda a 50% ou reembolso integral a 100%)
 * somando ao saldo atual do personagem em moedas padrão (PO, PP, PC).
 */
export function creditGpToCoins(coins: Coins, valueGp: number, ratio = 1): Coins {
  const creditCp = Math.max(0, Math.round((valueGp || 0) * ratio * 100));
  if (creditCp === 0) return coins;

  const gp = Math.floor(creditCp / 100);
  let rem = creditCp - gp * 100;
  const sp = Math.floor(rem / 10);
  rem -= sp * 10;
  const cp = rem;

  return {
    pp: Math.max(0, coins.pp || 0),
    gp: Math.max(0, coins.gp || 0) + gp,
    ep: Math.max(0, coins.ep || 0),
    sp: Math.max(0, coins.sp || 0) + sp,
    cp: Math.max(0, coins.cp || 0) + cp,
  };
}

export function isShieldInventoryItem(item: InventoryItem): boolean {
  if ((item.quantity || 0) <= 0) return false;
  if (item.catalogRefId === 'escudo') return true;
  if (item.category === 'Escudo') return true;
  return item.name.trim().toLowerCase() === 'escudo';
}

export function hasOwnedShield(items: InventoryItem[] | undefined): boolean {
  return (items ?? []).some(isShieldInventoryItem);
}

export function getOwnedArmorIds(items: InventoryItem[] | undefined): Set<string> {
  const set = new Set<string>();
  for (const item of items ?? []) {
    if ((item.quantity || 0) <= 0) continue;
    if (item.category === 'Armadura' && item.catalogRefId) {
      const armor = COMPENDIUM.armors.find(
        (a) => a.id === item.catalogRefId && a.category !== 'Escudo'
      );
      if (armor) set.add(armor.id);
    } else if (item.category === 'Armadura') {
      const byName = COMPENDIUM.armors.find(
        (a) =>
          a.category !== 'Escudo' &&
          a.name.trim().toLowerCase() === item.name.trim().toLowerCase()
      );
      if (byName) set.add(byName.id);
    }
  }
  return set;
}

export function isArmorOwned(
  items: InventoryItem[] | undefined,
  armorId: string | undefined
): boolean {
  if (!armorId) return false;
  return getOwnedArmorIds(items).has(armorId);
}

/**
 * Remove um item do inventário; se for a armadura ou escudo atualmente equipados
 * (e não restar nenhuma outra cópia no inventário), desequipa automaticamente.
 */
export function removeInventoryItemClean(
  character: Character,
  itemId: string,
  options?: { refundRatio?: number }
): Character {
  const target = (character.inventoryItems ?? []).find((it) => it.id === itemId);
  if (!target) return character;

  const nextItems = character.inventoryItems.filter((it) => it.id !== itemId);
  const ownedArmors = getOwnedArmorIds(nextItems);
  const nextArmorId =
    character.equippedArmorId && ownedArmors.has(character.equippedArmorId)
      ? character.equippedArmorId
      : undefined;
  const nextHasShield = character.hasShield && hasOwnedShield(nextItems);

  const refundRatio = options?.refundRatio ?? 0;
  const totalItemValueGp = Math.max(0, (target.valueGp || 0) * (target.quantity || 1));
  const nextCoins =
    refundRatio > 0 ? creditGpToCoins(character.coins, totalItemValueGp, refundRatio) : character.coins;

  return {
    ...character,
    inventoryItems: nextItems,
    equippedArmorId: nextArmorId,
    hasShield: nextHasShield,
    coins: nextCoins,
  };
}

/**
 * Aplica um Grupo de Equipamento (Loadout), alternando arma principal,
 * arma secundária (ação bônus) e uso de escudo de uma só vez.
 */
export function applyEquipmentLoadout(
  character: Character,
  loadout: EquipmentLoadout
): Character {
  const nextWeapons: string[] = [];
  if (loadout.primaryWeaponId) nextWeapons.push(loadout.primaryWeaponId);
  if (loadout.secondaryWeaponId && loadout.secondaryWeaponId !== loadout.primaryWeaponId) {
    nextWeapons.push(loadout.secondaryWeaponId);
  }
  const canEquipShield = Boolean(loadout.hasShield) && hasOwnedShield(character.inventoryItems);
  return {
    ...character,
    equippedWeaponIds: nextWeapons,
    hasShield: canEquipShield,
    activeLoadoutId: loadout.id,
  };
}
