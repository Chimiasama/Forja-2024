import { COMPENDIUM } from '../data';
import { Armor, Character, InventoryItem, Weapon } from '../types/dnd2024';
import { normalizeSearchText } from './search';

export type WeaponFamily =
  | 'Lâminas e Espadas'
  | 'Machados'
  | 'Haste e Lanças'
  | 'Contundentes'
  | 'À Distância e Armas de Fogo'
  | 'Outras Armas';

export const WEAPON_FAMILY_ORDER: WeaponFamily[] = [
  'Lâminas e Espadas',
  'Machados',
  'Haste e Lanças',
  'Contundentes',
  'À Distância e Armas de Fogo',
  'Outras Armas',
];

export function getWeaponFamily(weapon: Weapon): WeaponFamily {
  if (weapon.category.includes('Distância') || weapon.ranged) {
    return 'À Distância e Armas de Fogo';
  }
  const n = normalizeSearchText(weapon.name);
  if (/(espada|adaga|rapieira|cimitarra|foice)/.test(n)) return 'Lâminas e Espadas';
  if (/(machado|machadinha)/.test(n)) return 'Machados';
  if (/(lanca|azagaia|alabarda|glaive|tridente|picareta)/.test(n)) return 'Haste e Lanças';
  if (/(clava|maca|martelo|malho|mangual|cajado|bordao|chicote)/.test(n)) return 'Contundentes';
  return 'Outras Armas';
}

export function getWeaponComplexity(weapon: Weapon): 'Simples' | 'Marcial' {
  return weapon.category.startsWith('Marcial') ? 'Marcial' : 'Simples';
}

export type ArmorGroup = 'Leves' | 'Médias' | 'Pesadas';

export const ARMOR_GROUP_ORDER: ArmorGroup[] = ['Leves', 'Médias', 'Pesadas'];

export function getArmorGroup(armor: Armor): ArmorGroup {
  if (armor.category === 'Leve') return 'Leves';
  if (armor.category === 'Média') return 'Médias';
  return 'Pesadas';
}

export function getGearFamily(item: { name: string; category: string }): string {
  const n = normalizeSearchText(item.name);
  if (item.category === 'Escudo' || n === 'escudo') return 'Escudos';
  if (item.category === 'Armadura') return 'Armaduras';
  if (item.category === 'Arma') return 'Armas';
  if (item.category === 'Ferramenta') return 'Ferramentas';
  if (item.category === 'Consumível') return 'Consumíveis';
  if (item.category === 'Mágico') return 'Itens Mágicos';
  if (item.category === 'Tesouro') return 'Tesouros';
  if (/(mochila|bolsa|alforje|bau|caixa|barril|cesta|saco|aljava|estojo|cantil|garrafa|frasco)/.test(n)) {
    return 'Recipientes';
  }
  if (/(pacote|kit)/.test(n)) return 'Pacotes e Kits';
  return 'Pacotes e Geral';
}

export function findCatalogArmorForItem(item: InventoryItem): Armor | undefined {
  if (item.catalogRefId) {
    const byId = COMPENDIUM.armors.find((a) => a.id === item.catalogRefId && a.category !== 'Escudo');
    if (byId) return byId;
  }
  if (item.category === 'Armadura') {
    const norm = normalizeSearchText(item.name);
    return COMPENDIUM.armors.find(
      (a) =>
        a.category !== 'Escudo' &&
        (normalizeSearchText(a.name) === norm ||
          (a.aliases ?? []).some((al) => normalizeSearchText(al) === norm))
    );
  }
  return undefined;
}

export function getOwnedArmors(character: Character): Armor[] {
  const seen = new Set<string>();
  const owned: Armor[] = [];
  for (const item of character.inventoryItems ?? []) {
    const match = findCatalogArmorForItem(item);
    if (match && !seen.has(match.id)) {
      seen.add(match.id);
      owned.push(match);
    }
  }
  return owned;
}

export function isShieldInventoryItem(item: InventoryItem): boolean {
  if (item.category === 'Escudo' || item.catalogRefId === 'escudo') return true;
  return normalizeSearchText(item.name) === 'escudo';
}

export function hasOwnedShield(character: Character): boolean {
  return (character.inventoryItems ?? []).some(isShieldInventoryItem);
}

export function getOwnedShieldItems(character: Character): InventoryItem[] {
  return (character.inventoryItems ?? []).filter(isShieldInventoryItem);
}

function getPreferredContainerId(character: Character): string {
  return (
    character.containers.find((c) => c.id === 'cintura')?.id ??
    character.containers.find((c) => c.id === 'mochila')?.id ??
    character.containers[0]?.id ??
    'mochila'
  );
}

export function ensureArmorInInventory(character: Character, armorId: string): InventoryItem[] {
  const armor = COMPENDIUM.armors.find((a) => a.id === armorId && a.category !== 'Escudo');
  const items = character.inventoryItems ?? [];
  if (!armor) return items;
  if (getOwnedArmors(character).some((a) => a.id === armor.id)) return items;
  const newItem: InventoryItem = {
    id: `inv-armor-${armor.id}-${Date.now().toString(36)}`,
    name: armor.name,
    category: 'Armadura',
    quantity: 1,
    weightKg: armor.weightKg,
    valueGp: armor.costGp,
    containerId: getPreferredContainerId(character),
    catalogRefId: armor.id,
    notes: `CA ${armor.baseAc} (${armor.category})`,
  };
  return [...items, newItem];
}

export function ensureShieldInInventory(character: Character): InventoryItem[] {
  const items = character.inventoryItems ?? [];
  if (hasOwnedShield(character)) return items;
  const shield = COMPENDIUM.shieldStats;
  const newItem: InventoryItem = {
    id: `inv-shield-${Date.now().toString(36)}`,
    name: 'Escudo',
    category: 'Escudo',
    quantity: 1,
    weightKg: shield.weightKg,
    valueGp: shield.costGp,
    containerId: getPreferredContainerId(character),
    catalogRefId: 'escudo',
    notes: '+2 na CA',
  };
  return [...items, newItem];
}

/** Agrupa itens preservando a ordem informada (ou ordem de aparição). */
export function groupByKey<T>(
  items: T[],
  keyFn: (item: T) => string,
  order?: string[]
): { key: string; items: T[] }[] {
  const map = new Map<string, T[]>();
  for (const item of items) {
    const k = keyFn(item);
    const list = map.get(k);
    if (list) list.push(item);
    else map.set(k, [item]);
  }
  const keys = Array.from(map.keys());
  if (order) {
    keys.sort((a, b) => {
      const ia = order.indexOf(a);
      const ib = order.indexOf(b);
      if (ia === -1 && ib === -1) return a.localeCompare(b, 'pt-BR');
      if (ia === -1) return 1;
      if (ib === -1) return -1;
      return ia - ib;
    });
  }
  return keys.map((key) => ({ key, items: map.get(key) ?? [] }));
}
