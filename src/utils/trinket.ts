import { COMPENDIUM } from '../data';
import { Character, InventoryItem } from '../types/dnd2024';

export const TRINKET_ITEM_ID = 'wizard-trinket';

export interface CharacterTrinket {
  roll: number;
  text: string;
}

const TRINKET_NAME_RE = /^Bugiganga\s*\(#(\d+)\):\s*(.+)$/i;
const TRINKET_NOTE_ROLL_RE = /(?:d100\s*=\s*|#)(\d+)/i;

export function isTrinketInventoryItem(item: Pick<InventoryItem, 'id' | 'name'>): boolean {
  return item.id === TRINKET_ITEM_ID || TRINKET_NAME_RE.test(item.name.trim());
}

function resolveTrinketFromItem(item: InventoryItem): CharacterTrinket {
  const nameMatch = item.name.trim().match(TRINKET_NAME_RE);
  if (nameMatch) {
    const roll = Math.max(0, Number(nameMatch[1]) || 0);
    const text = nameMatch[2].trim();
    return { roll, text };
  }

  const noteMatch = item.notes?.match(TRINKET_NOTE_ROLL_RE);
  if (noteMatch) {
    const roll = Number(noteMatch[1]) || 0;
    const officialText =
      roll >= 1 && roll <= COMPENDIUM.trinkets100.length
        ? COMPENDIUM.trinkets100[roll - 1]
        : item.name.trim();
    return { roll, text: officialText };
  }

  const exactIdx = COMPENDIUM.trinkets100.findIndex(
    (entry) => entry.toLowerCase() === item.name.trim().toLowerCase()
  );
  if (exactIdx >= 0) {
    return { roll: exactIdx + 1, text: COMPENDIUM.trinkets100[exactIdx] };
  }

  return { roll: 0, text: item.name.trim() };
}

/**
 * Lê a bugiganga atual do personagem a partir do inventário (fonte única de verdade).
 * Funciona tanto para fichas recém-criadas quanto após salvar/importar JSON ou recarregar.
 */
export function getCharacterTrinket(
  character: Pick<Character, 'inventoryItems'>
): CharacterTrinket | null {
  const items = character.inventoryItems ?? [];
  const primary = items.find((it) => it.id === TRINKET_ITEM_ID);
  if (primary) return resolveTrinketFromItem(primary);

  const fallback = items.find((it) => TRINKET_NAME_RE.test(it.name.trim()));
  if (fallback) return resolveTrinketFromItem(fallback);

  return null;
}

function getPreferredTrinketContainerId(character: Pick<Character, 'containers'>): string {
  const containers = character.containers ?? [];
  return (
    containers.find((c) => c.id === 'cintura')?.id ??
    containers.find((c) => c.id === 'mochila')?.id ??
    containers[0]?.id ??
    'cintura'
  );
}

/**
 * Grava (ou substitui) a bugiganga no inventário do personagem.
 */
export function applyTrinketToCharacter(
  character: Character,
  roll: number,
  origin: 'rolled' | 'chosen'
): Character {
  const total = COMPENDIUM.trinkets100.length;
  const safeRoll = Math.max(1, Math.min(total, Math.floor(roll)));
  const text = COMPENDIUM.trinkets100[safeRoll - 1];
  const rest = (character.inventoryItems ?? []).filter((it) => !isTrinketInventoryItem(it));
  const newItem: InventoryItem = {
    id: TRINKET_ITEM_ID,
    name: `Bugiganga (#${safeRoll}): ${text}`,
    category: 'Equipamento',
    quantity: 1,
    weightKg: 0,
    valueGp: 0,
    containerId: getPreferredTrinketContainerId(character),
    notes:
      origin === 'rolled'
        ? `Rolado na tabela de Bugigangas (d100 = ${safeRoll}).`
        : `Escolhido na tabela de Bugigangas (#${safeRoll}).`,
  };
  return {
    ...character,
    inventoryItems: [...rest, newItem],
  };
}

export function rollRandomTrinketNumber(): number {
  return Math.floor(Math.random() * COMPENDIUM.trinkets100.length) + 1;
}

export function removeTrinketFromCharacter(character: Character): Character {
  return {
    ...character,
    inventoryItems: (character.inventoryItems ?? []).filter((it) => !isTrinketInventoryItem(it)),
  };
}
