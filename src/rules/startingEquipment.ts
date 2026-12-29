import { COMPENDIUM } from '../data';
import {
  Background,
  Character,
  CharacterClass,
  InventoryItem,
} from '../types/dnd2024';

function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/^armadura de\s+/, '')
    .replace(/^kit de\s+/, 'pacote de ')
    .trim();
}

function singularizePt(word: string): string {
  const trimmed = word.trim();
  if (trimmed.endsWith('oes')) return trimmed.slice(0, -3) + 'ao';
  if (trimmed.endsWith('aes')) return trimmed.slice(0, -3) + 'ao';
  if (trimmed.endsWith('is')) return trimmed.slice(0, -2) + 'l';
  if (trimmed.endsWith('s') && trimmed.length > 3) return trimmed.slice(0, -1);
  return trimmed;
}

/**
 * Extrai quantidade e nome base de uma entrada textual de pacote inicial.
 * Ex.: "4 Machadinhas" -> { quantity: 4, label: "Machadinhas" }
 *      "20 Flechas" -> { quantity: 20, label: "Flechas" }
 *      "Cimitarra" -> { quantity: 1, label: "Cimitarra" }
 */
export function parseEquipmentLabel(raw: string): { quantity: number; label: string } {
  const trimmed = raw.trim();
  const match = trimmed.match(/^(\d+)\s+(.+)$/);
  if (match) {
    return {
      quantity: Math.max(1, Number(match[1]) || 1),
      label: match[2].trim(),
    };
  }
  return { quantity: 1, label: trimmed };
}

export interface ResolvedStartingItem {
  item: InventoryItem;
  weaponId?: string;
  armorId?: string;
  isShield?: boolean;
}

export function resolveStartingInventoryItem(
  rawLabel: string,
  id: string
): ResolvedStartingItem {
  const { quantity, label } = parseEquipmentLabel(rawLabel);
  const norm = normalize(label);
  const normSing = singularizePt(norm);

  // 1) Escudo
  if (norm === 'escudo' || norm === 'shield') {
    return {
      isShield: true,
      item: {
        id,
        name: quantity > 1 ? rawLabel : 'Escudo',
        category: 'Escudo',
        quantity,
        weightKg: 3,
        valueGp: 10,
        containerId: 'mochila',
        catalogRefId: 'escudo',
      },
    };
  }

  // 2) Armadura
  const armor = COMPENDIUM.armors.find((a) => {
    const aNorm = normalize(a.name);
    const aIdNorm = normalize(a.id.replace(/-/g, ' '));
    return aNorm === norm || aNorm === normSing || aIdNorm === norm || aIdNorm === normSing;
  });
  if (armor) {
    return {
      armorId: armor.id,
      item: {
        id,
        name: armor.name,
        category: 'Armadura',
        quantity,
        weightKg: armor.weightKg,
        valueGp: armor.costGp,
        containerId: 'mochila',
        catalogRefId: armor.id,
      },
    };
  }

  // 3) Arma
  const weapon = COMPENDIUM.weapons.find((w) => {
    const wNorm = normalize(w.name);
    const wIdNorm = normalize(w.id.replace(/-/g, ' '));
    return (
      wNorm === norm ||
      wNorm === normSing ||
      wIdNorm === norm ||
      wIdNorm === normSing
    );
  });
  if (weapon) {
    return {
      weaponId: weapon.id,
      item: {
        id,
        name: weapon.name,
        category: 'Arma',
        quantity,
        weightKg: weapon.weightKg,
        valueGp: weapon.costGp,
        containerId: 'mochila',
        catalogRefId: weapon.id,
      },
    };
  }

  // 4) Equipamento do catálogo
  const gear = COMPENDIUM.gearCatalog.find((g) => {
    const gNorm = normalize(g.name);
    return gNorm === norm || gNorm === normSing;
  });
  if (gear) {
    return {
      item: {
        id,
        name: gear.name,
        category:
          gear.category === 'Ferramenta'
            ? 'Ferramenta'
            : gear.category === 'Consumível'
              ? 'Consumível'
              : 'Equipamento',
        quantity,
        weightKg: gear.weightKg,
        valueGp: gear.costGp,
        containerId: 'mochila',
        catalogRefId: gear.id,
      },
    };
  }

  // 5) Fallback textual (preserva o rótulo oficial)
  return {
    item: {
      id,
      name: label,
      category: 'Equipamento',
      quantity,
      weightKg: norm.includes('flecha') || norm.includes('virote') ? 0.05 : 0.5,
      valueGp: 0,
      containerId: 'mochila',
    },
  };
}

/**
 * Aplica o pacote inicial de equipamento da classe (Opção A/B/C):
 * - Substitui itens `starting-eq-*` pelos itens reais do catálogo (peso/valor/categoria/ref).
 * - Atualiza armas equipadas, armadura equipada e escudo com base no pacote escolhido.
 * - Soma o ouro inicial da classe com o ouro do antecedente.
 */
export function applyClassStartingEquipment(
  character: Character,
  cls: CharacterClass,
  optionId: string,
  background?: Background
): Character {
  const opt = cls.startingEquipmentOptions.find((o) => o.id === optionId);
  if (!opt) return character;

  const keptItems = character.inventoryItems.filter((it) => !it.id.startsWith('starting-eq-'));
  const resolved = opt.items.map((raw, idx) =>
    resolveStartingInventoryItem(raw, `starting-eq-${opt.id}-${idx}`)
  );

  const addedItems = resolved.map((r) => r.item);
  const kitWeaponIds = Array.from(
    new Set(resolved.map((r) => r.weaponId).filter((id): id is string => Boolean(id)))
  );
  const kitArmorId = resolved.find((r) => r.armorId)?.armorId;
  const kitHasShield = resolved.some((r) => Boolean(r.isShield));
  const keptHasShield = keptItems.some(
    (it) => it.category === 'Escudo' || it.catalogRefId === 'escudo' || normalize(it.name) === 'escudo'
  );

  const bgGold =
    (character.backgroundEquipmentOption ?? 'A') === 'B'
      ? 50
      : background?.startingGold ?? 0;

  return {
    ...character,
    startingEquipmentOptionId: opt.id,
    inventoryItems: [...keptItems, ...addedItems],
    equippedWeaponIds: kitWeaponIds,
    equippedArmorId: kitArmorId,
    hasShield: kitHasShield || keptHasShield,
    coins: {
      ...character.coins,
      gp: opt.gold + bgGold,
    },
  };
}

/**
 * Aplica o pacote inicial do antecedente (Opção A: itens + ouro restante | Opção B: 50 PO).
 */
export function applyBackgroundStartingEquipment(
  character: Character,
  background: Background,
  mode: 'A' | 'B',
  cls?: CharacterClass
): Character {
  const keptItems = character.inventoryItems.filter((it) => !it.id.startsWith('bg-eq-'));
  const replaceGenericTool = (raw: string): string => {
    const picked = character.backgroundToolChoice?.trim();
    if (!picked) return raw;
    const norm = normalize(raw);
    if (
      norm.startsWith('ferramenta de artesao') ||
      norm.startsWith('ferramentas de artesao') ||
      norm.startsWith('instrumento musical') ||
      norm.startsWith('kit de jogos') ||
      norm.startsWith('kit de jogo') ||
      norm.startsWith('conjunto de jogos')
    ) {
      return picked;
    }
    return raw;
  };
  const resolved =
    mode === 'A'
      ? background.startingEquipment.map((raw, idx) =>
          resolveStartingInventoryItem(replaceGenericTool(raw), `bg-eq-${background.id}-${idx}`)
        )
      : [];

  const addedItems = resolved.map((r) => r.item);
  const clsOpt = cls?.startingEquipmentOptions.find(
    (o) => o.id === character.startingEquipmentOptionId
  );
  const clsGold = clsOpt?.gold ?? 0;
  const bgGold = mode === 'B' ? 50 : background.startingGold;

  // Se o antecedente concedeu armas (ex.: Adaga), garante presença no inventário
  // (e mantém as armas da classe já equipadas).
  const nextWeapons = [...character.equippedWeaponIds];
  for (const r of resolved) {
    if (r.weaponId && !nextWeapons.includes(r.weaponId)) {
      nextWeapons.push(r.weaponId);
    }
  }

  return {
    ...character,
    backgroundEquipmentOption: mode,
    inventoryItems: [...keptItems, ...addedItems],
    equippedWeaponIds: nextWeapons,
    coins: {
      ...character.coins,
      gp: clsGold + bgGold,
    },
  };
}
