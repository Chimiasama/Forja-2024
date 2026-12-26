import {
  AbilityKey,
  Background,
  Character,
  CharacterClass,
  CharacterFeatSelection,
  CoinKey,
  Coins,
  ComputedCharacter,
  ComputedEncumbrance,
  ComputedWeaponAttack,
  EncumbranceStatus,
  Feat,
  InventoryItem,
  ManualAdjustment,
  ManualAdjustmentStat,
  RolledAbilityEntry,
  RollLogEntry,
  SizeOption,
  SkillKey,
  Species,
  ValidationIssue,
  WeaponMasteryProperty,
} from '../types/dnd2024';
import { COMPENDIUM } from '../data';
import { getFeatGrantProgress, getFeatGrantSpec } from './proficiencies';
import {
  MULTICLASS_PROFICIENCIES,
  checkMulticlassPrereq,
  getEffectiveClassEntries,
  getEffectiveLevelClassOrder,
  getHitDicePool,
  getMulticlassSpellcastingLevel,
  getThirdCasterInfo,
} from './multiclass';

export const COIN_ORDER: CoinKey[] = ['pp', 'gp', 'ep', 'sp', 'cp'];

export const COIN_META: Record<CoinKey, { short: string; label: string; toCp: number; toGp: number }> = {
  pp: { short: 'PL', label: 'Platina', toCp: 1000, toGp: 10 },
  gp: { short: 'PO', label: 'Ouro', toCp: 100, toGp: 1 },
  ep: { short: 'PE', label: 'Electrum', toCp: 50, toGp: 0.5 },
  sp: { short: 'PP', label: 'Prata', toCp: 10, toGp: 0.1 },
  cp: { short: 'PC', label: 'Cobre', toCp: 1, toGp: 0.01 },
};

const SIZE_CAPACITY_MULTIPLIER: Record<SizeOption, number> = {
  Pequeno: 1,
  Médio: 1,
  Grande: 2,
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

export function sumManualAdjustments(
  character: Character,
  stat: ManualAdjustmentStat
): { total: number; items: ManualAdjustment[] } {
  const items = (character.manualAdjustments ?? []).filter((a) => a.stat === stat);
  const total = items.reduce((sum, a) => sum + (Number.isFinite(a.value) ? a.value : 0), 0);
  return { total, items };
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

/** Garante compatibilidade com fichas antigas salvas no localStorage ou importadas via JSON. */
export function normalizeCharacter(raw: Character): Character {
  const defaultContainers = COMPENDIUM.defaultContainers.map((c) => ({ ...c }));
  const containers =
    Array.isArray(raw.containers) && raw.containers.length > 0 ? raw.containers : defaultContainers;
  const fallbackContainerId = containers[0]?.id ?? 'mochila';

  const normalizedItems: InventoryItem[] = Array.isArray(raw.inventoryItems)
    ? (raw.inventoryItems as Array<string | InventoryItem>).map((entry, idx) => {
        if (typeof entry === 'string') {
          const match = COMPENDIUM.gearCatalog.find(
            (g) => g.name.toLowerCase() === entry.toLowerCase()
          );
          return {
            id: `item-mig-${idx}-${entry.slice(0, 6).replace(/\s+/g, '')}`,
            name: entry,
            category: match?.category ?? 'Equipamento',
            quantity: 1,
            weightKg: match?.weightKg ?? 0.5,
            valueGp: match?.costGp ?? 0,
            containerId: fallbackContainerId === 'corpo' ? (containers[1]?.id ?? 'corpo') : fallbackContainerId,
          };
        }
        return {
          ...entry,
          quantity: Math.max(0, Number(entry.quantity) || 0),
          weightKg: Math.max(0, Number(entry.weightKg) || 0),
          valueGp: Math.max(0, Number(entry.valueGp) || 0),
          containerId: containers.some((c) => c.id === entry.containerId)
            ? entry.containerId
            : fallbackContainerId,
        };
      })
    : [];

  const effectiveEntries = getEffectiveClassEntries(raw);
  const primary = effectiveEntries[0];
  const levelClassOrder = getEffectiveLevelClassOrder({
    ...raw,
    classId: primary?.classId ?? raw.classId,
    subclassId: primary?.subclassId ?? raw.subclassId,
    multiclass: effectiveEntries,
  });

  return {
    ...raw,
    classId: primary?.classId ?? raw.classId,
    subclassId: primary?.subclassId ?? raw.subclassId,
    multiclass: effectiveEntries,
    levelClassOrder,
    containers,
    inventoryItems: normalizedItems,
    coins: {
      pp: Math.max(0, Math.floor(raw.coins?.pp ?? 0)),
      gp: Math.max(0, Math.floor(raw.coins?.gp ?? 0)),
      ep: Math.max(0, Math.floor(raw.coins?.ep ?? 0)),
      sp: Math.max(0, Math.floor(raw.coins?.sp ?? 0)),
      cp: Math.max(0, Math.floor(raw.coins?.cp ?? 0)),
    },
    encumbranceSettings: {
      useVariantEncumbrance: Boolean(raw.encumbranceSettings?.useVariantEncumbrance),
      countCoinWeight: raw.encumbranceSettings?.countCoinWeight !== false,
    },
  };
}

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

export function rollAbilityPool4d6(): RolledAbilityEntry[] {
  return Array.from({ length: 6 }, (_, idx) => {
    const dice = Array.from({ length: 4 }, () => Math.floor(Math.random() * 6) + 1);
    const minVal = Math.min(...dice);
    const total = dice.reduce((s, d) => s + d, 0) - minVal;
    return { id: idx, dice, dropped: minVal, total };
  });
}

export function resolveEffectiveRollMode(
  manualMode: 'normal' | 'vantagem' | 'desvantagem',
  autoSources: { advReasons?: string[]; disReasons?: string[] }
): { mode: 'normal' | 'vantagem' | 'desvantagem'; note?: string } {
  const adv = [...(autoSources.advReasons ?? [])];
  const dis = [...(autoSources.disReasons ?? [])];
  if (manualMode === 'vantagem') adv.push('Manual');
  if (manualMode === 'desvantagem') dis.push('Manual');

  if (adv.length > 0 && dis.length > 0) {
    return {
      mode: 'normal',
      note: `Vantagem (${adv.join(', ')}) e Desvantagem (${dis.join(', ')}) se anulam`,
    };
  }
  if (adv.length > 0) {
    return {
      mode: 'vantagem',
      note: `Vantagem (${adv.join(', ')})`,
    };
  }
  if (dis.length > 0) {
    return {
      mode: 'desvantagem',
      note: `Desvantagem (${dis.join(', ')})`,
    };
  }
  return { mode: 'normal' };
}

/**
 * CD de Concentração oficial D&D 2024 (Apêndice C, p. 365):
 * 10 ou metade do dano sofrido (arredondado para baixo), o que for maior, até o máximo de 30.
 */
export function getConcentrationDc(damage: number): number {
  const safeDamage = Math.max(0, Math.floor(Number(damage) || 0));
  return Math.min(30, Math.max(10, Math.floor(safeDamage / 2)));
}

export type RollKind =
  | 'attack'
  | 'spell_attack'
  | 'ability'
  | 'skill'
  | 'save'
  | 'initiative'
  | 'concentration';

/**
 * Consolida todos os efeitos automáticos de condições ativas, exaustão e treinamento
 * sobre uma rolagem de D20, sempre devolvendo os motivos explícitos para exibição.
 */
export function getConditionRollModifiers(
  computed: ComputedCharacter,
  kind: RollKind,
  opts?: {
    ability?: AbilityKey;
    skill?: SkillKey;
    heavyWeaponDisadvantage?: boolean;
  }
): {
  advReasons: string[];
  disReasons: string[];
  autoFailReason?: string;
  notes: string[];
} {
  const advReasons: string[] = [];
  const disReasons: string[] = [];
  const notes: string[] = [];
  let autoFailReason: string | undefined;

  const activeDefs = computed.conditionEffects.activeIds
    .map((id) => COMPENDIUM.conditions.find((c) => c.id === id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const exhaustionLevel =
    computed.exhaustionPenalty > 0 ? Math.round(computed.exhaustionPenalty / 2) : 0;
  if (exhaustionLevel >= 6) {
    notes.push('Exaustão 6: MORTO (−12 em D20, Desl. 0)');
  } else if (exhaustionLevel > 0) {
    notes.push(`Exaustão ${exhaustionLevel}: −${computed.exhaustionPenalty} já aplicado`);
  }

  const isPhysicalAbility = opts?.ability === 'str' || opts?.ability === 'dex';
  const isSightCondition = computed.conditionEffects.activeIds.includes('cego');
  const isDeafCondition = computed.conditionEffects.activeIds.includes('surdo');

  if (kind === 'initiative') {
    if (computed.conditionEffects.isInvisible) advReasons.push('Invisível');
    if (computed.conditionEffects.incapacitated) disReasons.push('Incapacitado');
    if (computed.armorProficiencyMissing) disReasons.push('Armadura sem treinamento');
  } else if (kind === 'attack') {
    if (computed.conditionEffects.isInvisible) advReasons.push('Invisível');
    activeDefs.forEach((c) => {
      if (c.disadvantageAttacks) disReasons.push(c.name);
    });
    if (computed.conditionEffects.activeIds.includes('imobilizado')) {
      notes.push('Imobilizado: Desvantagem contra alvos que não sejam o imobilizador');
    }
    if (opts?.heavyWeaponDisadvantage) {
      disReasons.push('Arma Pesada (atributo < 13)');
    }
    if (computed.armorProficiencyMissing && isPhysicalAbility) {
      disReasons.push('Armadura sem treinamento');
    }
  } else if (kind === 'spell_attack') {
    if (computed.armorProficiencyMissing) {
      autoFailReason = 'Armadura sem treinamento impede conjurar magias (Apêndice C, p. 376)';
    }
    if (computed.conditionEffects.isInvisible) advReasons.push('Invisível');
    if (computed.spellcasting.innateSorceryActive) advReasons.push('Feitiçaria Inata');
    activeDefs.forEach((c) => {
      if (c.disadvantageAttacks) disReasons.push(c.name);
    });
  } else if (kind === 'ability' || kind === 'skill') {
    activeDefs.forEach((c) => {
      if (c.disadvantageAbilityChecks) disReasons.push(c.name);
    });
    if (opts?.skill === 'stealth' && computed.armorStealthDisadvantage) {
      disReasons.push('Armadura (Furtividade)');
    }
    if (computed.armorProficiencyMissing && isPhysicalAbility) {
      disReasons.push('Armadura sem treinamento');
    }
    if (
      computed.encumbrance.disadvantageOnPhysical &&
      (opts?.ability === 'str' || opts?.ability === 'dex' || opts?.ability === 'con')
    ) {
      disReasons.push('Sobrecarga de carga');
    }
    if (isSightCondition && (opts?.skill === 'perception' || opts?.skill === 'investigation')) {
      notes.push('Cego: falha automática se depender da visão');
    }
    if (isDeafCondition && opts?.skill === 'perception') {
      notes.push('Surdo: falha automática se depender da audição');
    }
  } else if (kind === 'save') {
    if (computed.conditionEffects.autoFailStrDexSaves && isPhysicalAbility) {
      const autoFailNames = activeDefs
        .filter((c) => c.autoFailStrDexSaves)
        .map((c) => c.name);
      autoFailReason = `Falha automática (${autoFailNames.join('/')})`;
    }
    if (opts?.ability === 'dex' && computed.conditionEffects.disadvantageDexSaves) {
      disReasons.push('Contido');
    }
    if (computed.armorProficiencyMissing && isPhysicalAbility) {
      disReasons.push('Armadura sem treinamento');
    }
  } else if (kind === 'concentration') {
    if (computed.conditionEffects.incapacitated) {
      const incNames = activeDefs.filter((c) => c.incapacitated).map((c) => c.name);
      autoFailReason = `Concentração interrompida automaticamente (${incNames.join('/')})`;
    }
  }

  return {
    advReasons: Array.from(new Set(advReasons)),
    disReasons: Array.from(new Set(disReasons)),
    autoFailReason,
    notes,
  };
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

export function getProficiencyBonus(level: number): number {
  const safe = Math.max(1, Math.min(20, level));
  return Math.floor((safe - 1) / 4) + 2;
}

export function getAbilityModifier(score: number): number {
  return Math.floor((score - 10) / 2);
}

export function formatModifier(mod: number): string {
  return mod >= 0 ? `+${mod}` : `${mod}`;
}

export function feetToMeters(feet: number): number {
  return Math.round((feet * 0.3) * 10) / 10;
}

export function calculatePointBuySpent(abilities: Record<AbilityKey, number>): number {
  return ABILITY_ORDER.reduce((sum, key) => {
    const score = abilities[key];
    return sum + (POINT_BUY_COSTS[score] ?? 0);
  }, 0);
}

export function getSpellSlotsForClass(cls: CharacterClass, level: number): Record<number, number> {
  if (!cls.spellcasting) return {};
  const { casterType } = cls.spellcasting;
  if (casterType === 'full') return { ...(FULL_CASTER_SLOTS[level] ?? {}) };
  if (casterType === 'half') {
    const effective = Math.ceil(level / 2);
    return { ...(FULL_CASTER_SLOTS[effective] ?? {}) };
  }
  if (casterType === 'third') {
    const effective = Math.ceil(level / 3);
    return effective > 0 ? { ...(FULL_CASTER_SLOTS[effective] ?? {}) } : {};
  }
  if (casterType === 'pact') {
    if (level <= 1) return { 1: 1 };
    if (level === 2) return { 1: 2 };
    if (level <= 4) return { 2: 2 };
    if (level <= 6) return { 3: 2 };
    if (level <= 8) return { 4: 2 };
    if (level <= 10) return { 5: 2 };
    if (level <= 16) return { 5: 3 };
    return { 5: 4 };
  }
  return {};
}

export function getRequiredFeatSlots(
  species: Species | undefined,
  background: Background | undefined,
  cls: CharacterClass | undefined,
  level: number,
  extraClassEntries?: { cls: CharacterClass; level: number }[]
): Omit<CharacterFeatSelection, 'featId' | 'isAsi' | 'asiIncreases' | 'chosenAbility' | 'chosenSkills' | 'chosenTools' | 'chosenExpertiseSkills'>[] {
  const slots: Omit<
    CharacterFeatSelection,
    'featId' | 'isAsi' | 'asiIncreases' | 'chosenAbility' | 'chosenSkills' | 'chosenTools' | 'chosenExpertiseSkills'
  >[] = [];

  if (background) {
    slots.push({
      slotId: 'bg-origin',
      sourceLabel: `Antecedente (${background.name})`,
      levelAcquired: 1,
      allowedCategories: ['Origem'],
    });
  }

  if (species && species.extraOriginFeatCount) {
    for (let i = 0; i < species.extraOriginFeatCount; i += 1) {
      slots.push({
        slotId: `species-origin-${i + 1}`,
        sourceLabel: `Espécie (${species.name})`,
        levelAcquired: 1,
        allowedCategories: ['Origem'],
      });
    }
  }

  const pushClassSlots = (c: CharacterClass, cLvl: number, isPrimary: boolean) => {
    const prefix = isPrimary ? 'class' : `mc-${c.id}`;
    const suffix = isPrimary && !(extraClassEntries && extraClassEntries.length > 0) ? '' : ` · ${c.name}`;
    for (const row of c.progression) {
      if (row.level > cLvl) continue;
      if (row.fightingStyleChoice) {
        slots.push({
          slotId: `${prefix}-fs-${row.level}`,
          sourceLabel: `Estilo de Luta (${isPrimary ? '' : `${c.name} `}Nv. ${row.level})`,
          levelAcquired: row.level,
          allowedCategories: ['Estilo de Luta'],
        });
      }
      if (row.asiOrFeat) {
        slots.push({
          slotId: `${prefix}-asi-${row.level}`,
          sourceLabel: `Talento ou Atributo (Nv. ${row.level}${suffix})`,
          levelAcquired: row.level,
          allowedCategories: ['Geral', 'Origem', 'Estilo de Luta'],
        });
      }
      if (row.epicBoonChoice) {
        slots.push({
          slotId: `${prefix}-epic-${row.level}`,
          sourceLabel: `Dádiva Épica (Nv. ${row.level}${suffix})`,
          levelAcquired: row.level,
          allowedCategories: ['Dádiva Épica', 'Geral'],
        });
      }
    }
  };

  if (cls) {
    pushClassSlots(cls, level, true);
  }
  if (extraClassEntries) {
    for (const extra of extraClassEntries) {
      pushClassSlots(extra.cls, extra.level, false);
    }
  }

  return slots;
}

export function isFeatEligible(
  feat: Feat,
  character: Character,
  abilities: Record<AbilityKey, number>,
  cls: CharacterClass | undefined,
  allClassEntries?: { cls: CharacterClass; level: number }[]
): { eligible: boolean; reason?: string } {
  if (feat.minLevel && character.level < feat.minLevel) {
    return { eligible: false, reason: `Requer nível ${feat.minLevel}+` };
  }
  if (feat.minAbility) {
    for (const [k, minVal] of Object.entries(feat.minAbility) as [AbilityKey, number][]) {
      if ((abilities[k] ?? 10) < minVal) {
        return { eligible: false, reason: `Requer ${ABILITY_LABELS[k].short} ${minVal}+` };
      }
    }
  }
  const activeClasses = allClassEntries?.length
    ? allClassEntries
    : cls
      ? [{ cls, level: character.level }]
      : [];
  if (feat.requiresSpellcasting && !activeClasses.some((e) => Boolean(e.cls.spellcasting))) {
    return { eligible: false, reason: 'Requer característica de Conjuração' };
  }
  if (feat.requiresFightingStyleFeature) {
    const hasFs = activeClasses.some((e) =>
      e.cls.progression.some((r) => r.level <= e.level && r.fightingStyleChoice)
    );
    if (!hasFs) {
      return { eligible: false, reason: 'Requer característica Estilo de Luta' };
    }
  }
  return { eligible: true };
}

export function computeCharacter(character: Character): ComputedCharacter {
  const species = COMPENDIUM.species.find((s) => s.id === character.speciesId);
  const background = COMPENDIUM.backgrounds.find((b) => b.id === character.backgroundId);

  const rawEntries = getEffectiveClassEntries(character);
  const resolvedEntries = rawEntries
    .map((e) => {
      const foundCls = COMPENDIUM.classes.find((c) => c.id === e.classId);
      if (!foundCls) return null;
      const foundSub = foundCls.subclasses.find((sc) => sc.id === e.subclassId);
      return { ...e, cls: foundCls, subclass: foundSub };
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const primaryEntry = resolvedEntries[0];
  const secondaryEntries = resolvedEntries.slice(1);
  const isMulticlass = resolvedEntries.length > 1;
  const cls = primaryEntry?.cls ?? COMPENDIUM.classes.find((c) => c.id === character.classId);
  const subclass = primaryEntry?.subclass ?? cls?.subclasses.find((sc) => sc.id === character.subclassId);
  const classLevelOf = (id: string) => resolvedEntries.find((e) => e.cls.id === id)?.level ?? 0;
  const hasSubclass = (cId: string, scId: string) =>
    resolvedEntries.some((e) => e.cls.id === cId && e.subclass?.id === scId && e.level >= e.cls.subclassUnlockLevel);

  const classLevels: ComputedCharacter['classLevels'] = resolvedEntries.map((e) => ({
    classId: e.cls.id,
    className: e.cls.name,
    level: e.level,
    hitDie: e.cls.hitDie,
    subclassId: e.subclass?.id,
    subclassName: e.subclass?.name,
  }));
  const hitDicePool = getHitDicePool(resolvedEntries.map((e) => ({ cls: e.cls, level: e.level })));
  const levelClassOrder = getEffectiveLevelClassOrder(character);

  const pb = getProficiencyBonus(character.level);
  const requiredFeatSlots = getRequiredFeatSlots(
    species,
    background,
    cls,
    primaryEntry?.level ?? character.level,
    secondaryEntries.map((e) => ({ cls: e.cls, level: e.level }))
  );
  const validSlotIds = new Set(requiredFeatSlots.map((s) => s.slotId));

  // Calcula bônus do Antecedente (2024: +2/+1 ou +1/+1/+1 nos 3 atributos do antecedente)
  const bgBonus: Record<AbilityKey, number> = { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 };
  if (background) {
    const allowed = new Set(background.allowedAbilities);
    if (character.backgroundAbilities.mode === '1-1-1') {
      background.allowedAbilities.forEach((key) => {
        bgBonus[key] += 1;
      });
    } else {
      const { plusTwo, plusOne } = character.backgroundAbilities;
      if (plusTwo && allowed.has(plusTwo)) bgBonus[plusTwo] += 2;
      if (plusOne && allowed.has(plusOne) && plusOne !== plusTwo) bgBonus[plusOne] += 1;
    }
  }

  // Talentos ativos
  const featBonus: Record<AbilityKey, number> = { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 };
  const abilityCaps: Record<AbilityKey, number> = { str: 20, dex: 20, con: 20, int: 20, wis: 20, cha: 20 };
  const activeFeats: Feat[] = [];

  for (const sel of character.featSelections) {
    if (!validSlotIds.has(sel.slotId)) continue;
    if (sel.isAsi && sel.asiIncreases) {
      sel.asiIncreases.forEach((k) => {
        featBonus[k] += 1;
      });
      continue;
    }
    const feat = COMPENDIUM.feats.find((f) => f.id === sel.featId);
    if (!feat) continue;
    activeFeats.push(feat);
    if (feat.abilityCap && feat.abilityCap > 20) {
      if (sel.chosenAbility) {
        abilityCaps[sel.chosenAbility] = Math.max(abilityCaps[sel.chosenAbility], feat.abilityCap);
      }
    }
    if (feat.abilityBonusAmount && sel.chosenAbility) {
      featBonus[sel.chosenAbility] += feat.abilityBonusAmount;
    }
  }

  // Atributos finais e modificadores
  const abilities: Record<AbilityKey, number> = { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 };
  const abilityModifiers: Record<AbilityKey, number> = { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 };
  const abilityBreakdown: ComputedCharacter['abilityBreakdown'] = {
    str: { base: 10, background: 0, feats: 0, cap: 20 },
    dex: { base: 10, background: 0, feats: 0, cap: 20 },
    con: { base: 10, background: 0, feats: 0, cap: 20 },
    int: { base: 10, background: 0, feats: 0, cap: 20 },
    wis: { base: 10, background: 0, feats: 0, cap: 20 },
    cha: { base: 10, background: 0, feats: 0, cap: 20 },
  };

  ABILITY_ORDER.forEach((key) => {
    const base = character.baseAbilities[key] ?? 10;
    const cap = abilityCaps[key];
    const total = Math.min(cap, Math.max(1, base + bgBonus[key] + featBonus[key]));
    abilities[key] = total;
    abilityModifiers[key] = getAbilityModifier(total);
    abilityBreakdown[key] = { base, background: bgBonus[key], feats: featBonus[key], cap };
  });

  // Exaustão 2024: -2 em todos os Testes de D20 por nível, -5 pés (1,5 m) de deslocamento por nível
  const rawExhaustion = Math.max(0, Math.min(6, character.exhaustionLevel ?? 0));
  const hasExhaustionFlag = (character.conditions ?? []).includes('exaustao');
  const exhaustionLevel = rawExhaustion > 0 ? rawExhaustion : hasExhaustionFlag ? 1 : 0;
  const exhaustionPenalty = exhaustionLevel * 2;
  const exhaustionSpeedPenaltyFeet = exhaustionLevel * 5;

  // Salvaguardas (inclui Resiliente no atributo escolhido)
  const saveProfs = new Set<AbilityKey>(cls?.savingThrowProficiencies ?? []);
  for (const sel of character.featSelections) {
    if (!validSlotIds.has(sel.slotId) || sel.isAsi) continue;
    if (sel.featId === 'resiliente' && sel.chosenAbility) {
      saveProfs.add(sel.chosenAbility);
    }
  }
  const savingThrows = {} as ComputedCharacter['savingThrows'];
  ABILITY_ORDER.forEach((key) => {
    const proficient = saveProfs.has(key);
    savingThrows[key] = {
      proficient,
      modifier: abilityModifiers[key] + (proficient ? pb : 0) - exhaustionPenalty,
    };
  });

  // Proficiências em Perícias, Ferramentas e Especialização (derivadas 100% de fontes ativas com rastreamento)
  const skillProficiencies = new Set<SkillKey>();
  const skillSources: Partial<Record<SkillKey, string[]>> = {};
  const addSkillSource = (sk: SkillKey, source: string) => {
    skillProficiencies.add(sk);
    const list = skillSources[sk] ?? [];
    if (!list.includes(source)) {
      skillSources[sk] = [...list, source];
    }
  };

  if (background) {
    background.skillProficiencies.forEach((sk) => addSkillSource(sk, `Antecedente (${background.name})`));
  }
  if (cls) {
    character.classSkillChoices.forEach((sk) => addSkillSource(sk, `Classe (${cls.name})`));
  }
  if (species && species.extraSkillChoiceCount) {
    character.speciesSkillChoices.forEach((sk) => addSkillSource(sk, `Espécie (${species.name})`));
  }

  const toolMap = new Map<string, string[]>();
  const addToolSource = (toolName: string, source: string) => {
    const clean = toolName.trim();
    if (!clean) return;
    const list = toolMap.get(clean) ?? [];
    if (!list.includes(source)) {
      toolMap.set(clean, [...list, source]);
    }
  };
  if (cls) {
    cls.toolProficiencies.forEach((t) => addToolSource(t, `Classe (${cls.name})`));
  }
  for (const sec of secondaryEntries) {
    const mcProf = MULTICLASS_PROFICIENCIES[sec.cls.id];
    mcProf?.tools.forEach((t) => addToolSource(t, `Multiclasse (${sec.cls.name})`));
  }
  if (background?.toolProficiency) {
    addToolSource(background.toolProficiency, `Antecedente (${background.name})`);
  }

  const expertiseSet = new Set<SkillKey>();
  const expertiseSources: Partial<Record<SkillKey, string[]>> = {};
  const addExpertiseSource = (sk: SkillKey, source: string) => {
    expertiseSet.add(sk);
    const list = expertiseSources[sk] ?? [];
    if (!list.includes(source)) {
      expertiseSources[sk] = [...list, source];
    }
  };

  // Primeiro: soma todas as perícias e ferramentas de talentos ativos válidos
  const nonUpgradeSkillCounts = new Map<SkillKey, number>();
  const bumpNonUpgrade = (sk: SkillKey) => {
    nonUpgradeSkillCounts.set(sk, (nonUpgradeSkillCounts.get(sk) ?? 0) + 1);
  };
  background?.skillProficiencies.forEach(bumpNonUpgrade);
  character.classSkillChoices.forEach(bumpNonUpgrade);
  if (species?.extraSkillChoiceCount) {
    character.speciesSkillChoices.forEach(bumpNonUpgrade);
  }

  for (const sel of character.featSelections) {
    if (!validSlotIds.has(sel.slotId) || sel.isAsi) continue;
    const feat = COMPENDIUM.feats.find((f) => f.id === sel.featId);
    if (!feat) continue;
    const spec = getFeatGrantSpec(feat.id);
    const srcLabel = `Talento (${feat.name})`;

    if (spec?.fixedTools) {
      spec.fixedTools.forEach((t) => addToolSource(t, srcLabel));
    }
    if (spec?.grantsAllSkills) {
      COMPENDIUM.skills.forEach((skDef) => {
        addSkillSource(skDef.key, srcLabel);
        bumpNonUpgrade(skDef.key);
      });
    }
    if (sel.chosenSkills) {
      sel.chosenSkills.forEach((sk) => {
        addSkillSource(sk, srcLabel);
        if (spec?.mode !== 'skill_or_upgrade_expertise') {
          bumpNonUpgrade(sk);
        }
      });
    }
    if (sel.chosenTools) {
      sel.chosenTools.forEach((t) => addToolSource(t, srcLabel));
    }
  }

  // Segundo: Especialização (da classe, de talentos diretos, e upgrades automáticos de Analítico / Mente Aguçada)
  character.expertiseSkills.forEach((sk) => {
    if (skillProficiencies.has(sk)) {
      addExpertiseSource(sk, `Classe (${cls?.name ?? 'Especialização'})`);
    }
  });
  for (const sel of character.featSelections) {
    if (!validSlotIds.has(sel.slotId) || sel.isAsi) continue;
    const feat = COMPENDIUM.feats.find((f) => f.id === sel.featId);
    if (!feat) continue;
    const spec = getFeatGrantSpec(feat.id);
    const srcLabel = `Talento (${feat.name})`;
    if (sel.chosenExpertiseSkills) {
      sel.chosenExpertiseSkills.forEach((sk) => {
        if (skillProficiencies.has(sk)) {
          addExpertiseSource(sk, srcLabel);
        }
      });
    }
    // Analítico e Mente Aguçada: se já tinha proficiência por outra fonte, sobe automaticamente para Especialização
    if (spec?.mode === 'skill_or_upgrade_expertise' && sel.chosenSkills) {
      sel.chosenSkills.forEach((sk) => {
        if ((nonUpgradeSkillCounts.get(sk) ?? 0) > 0) {
          addExpertiseSource(sk, srcLabel);
        }
      });
    }
  }

  const toolProficiencies = Array.from(toolMap.entries()).map(([name, sources]) => ({
    name,
    sources,
  }));

  const skills = {} as ComputedCharacter['skills'];
  for (const skDef of COMPENDIUM.skills) {
    const proficient = skillProficiencies.has(skDef.key);
    const expertise = proficient && expertiseSet.has(skDef.key);
    const baseMod = abilityModifiers[skDef.ability] + (expertise ? pb * 2 : proficient ? pb : 0);
    const modifier = baseMod - exhaustionPenalty;
    skills[skDef.key] = {
      proficient,
      expertise,
      modifier,
      passive: 10 + baseMod - exhaustionPenalty,
    };
  }

  // Pontos de Vida (PV) — soma o Dado de Vida específico de cada classe em cada nível
  const hitDie = cls?.hitDie ?? 8;
  const conMod = abilityModifiers.con;
  const speciesHpBonus = (species?.bonusHpPerLevel ?? 0) * character.level;
  const featHpBonus = activeFeats.reduce((sum, f) => sum + (f.grantsBonusHpPerLevel ?? 0) * character.level, 0);
  let baseHp = hitDie + conMod;
  for (let lvl = 2; lvl <= character.level; lvl += 1) {
    const lvlClsId = levelClassOrder[lvl - 1] ?? cls?.id;
    const lvlCls = COMPENDIUM.classes.find((c) => c.id === lvlClsId) ?? cls;
    const lvlHitDie = lvlCls?.hitDie ?? hitDie;
    const lvlAvgGain = Math.floor(lvlHitDie / 2) + 1;
    const dieGain =
      character.hpMode === 'manual' && character.manualHpRolls[lvl]
        ? character.manualHpRolls[lvl]
        : lvlAvgGain;
    baseHp += Math.max(1, dieGain + conMod);
  }
  // Bônus de PV de Subclasse: Feitiçaria Dracônica (nível 3+ de Feiticeiro: +1 por nível de Feiticeiro)
  const sorcLevel = classLevelOf('feiticeiro');
  const draconicHpBonus =
    hasSubclass('feiticeiro', 'feiticaria-draconica') && sorcLevel >= 3 ? sorcLevel : 0;
  // Dádiva da Fortitude (Cap. 5 p. 210): +40 PV máximos
  const epicFortitudeHpBonus = activeFeats.some((f) => f.id === 'dadiva-da-fortitude') ? 40 : 0;
  const manualHpAdj = sumManualAdjustments(character, 'hpMax').total;
  const maxHp = Math.max(
    1,
    baseHp + speciesHpBonus + featHpBonus + draconicHpBonus + epicFortitudeHpBonus + manualHpAdj
  );

  // Treinamento com Armaduras e Escudo (Cap. 6 p. 219 / Apêndice C p. 376 + Multiclasse p. 45)
  const armorTrainingSet = new Set<string>(cls?.armorTraining ?? []);
  for (const sec of secondaryEntries) {
    MULTICLASS_PROFICIENCIES[sec.cls.id]?.armor.forEach((a) => armorTrainingSet.add(a));
  }
  const armor = COMPENDIUM.armors.find((a) => a.id === character.equippedArmorId && a.category !== 'Escudo');
  const hasArmorTraining = (cat: 'Leve' | 'Média' | 'Pesada' | 'Escudo'): boolean => {
    if (cat === 'Leve') {
      return armorTrainingSet.has('Leves') || activeFeats.some((f) => f.id === 'especialista-em-armaduras-leves');
    }
    if (cat === 'Média') {
      return armorTrainingSet.has('Médias') || activeFeats.some((f) => f.id === 'especialista-em-armaduras-medias');
    }
    if (cat === 'Pesada') {
      return armorTrainingSet.has('Pesadas') || activeFeats.some((f) => f.id === 'especialista-em-armaduras-pesadas');
    }
    return armorTrainingSet.has('Escudos') || activeFeats.some((f) => f.id === 'especialista-em-armaduras-leves');
  };
  const armorProficiencyMissing = Boolean(armor && !hasArmorTraining(armor.category));
  const shieldProficiencyMissing = Boolean(character.hasShield && !hasArmorTraining('Escudo'));
  const hasMediumArmorMaster = activeFeats.some((f) => f.id === 'mestre-em-armaduras-medias');

  // Classe de Armadura (CA) — inclui Defesas sem Armadura oficiais D&D 2024
  let armorClass = 10 + abilityModifiers.dex;
  let armorClassFormula = `10 + DES (${formatModifier(abilityModifiers.dex)})`;

  if (armor) {
    const effectiveDexCap =
      armor.category === 'Média' && hasMediumArmorMaster && abilities.dex >= 16
        ? 3
        : armor.dexCap;
    const dexPart = armor.addDex
      ? effectiveDexCap !== undefined
        ? Math.min(effectiveDexCap, abilityModifiers.dex)
        : abilityModifiers.dex
      : 0;
    armorClass = armor.baseAc + dexPart;
    armorClassFormula = `${armor.name} (${armor.baseAc})${
      armor.addDex ? ` + DES (${formatModifier(dexPart)})` : ''
    }`;
  } else {
    // Escolhe o maior cálculo base sem armadura (regra Apêndice C: não se acumula fórmulas base)
    const candidates: { ac: number; formula: string }[] = [
      { ac: 10 + abilityModifiers.dex, formula: `10 + DES (${formatModifier(abilityModifiers.dex)})` },
    ];
    if (classLevelOf('barbaro') >= 1) {
      candidates.push({
        ac: 10 + abilityModifiers.dex + abilityModifiers.con,
        formula: `Defesa sem Armadura (Bárbaro): 10 + DES (${formatModifier(abilityModifiers.dex)}) + CON (${formatModifier(abilityModifiers.con)})`,
      });
    }
    if (classLevelOf('monge') >= 1 && !character.hasShield) {
      candidates.push({
        ac: 10 + abilityModifiers.dex + abilityModifiers.wis,
        formula: `Defesa sem Armadura (Monge): 10 + DES (${formatModifier(abilityModifiers.dex)}) + SAB (${formatModifier(abilityModifiers.wis)})`,
      });
    }
    if (hasSubclass('feiticeiro', 'feiticaria-draconica')) {
      candidates.push({
        ac: 10 + abilityModifiers.dex + abilityModifiers.cha,
        formula: `Resiliência Dracônica: 10 + DES (${formatModifier(abilityModifiers.dex)}) + CAR (${formatModifier(abilityModifiers.cha)})`,
      });
    }
    if (hasSubclass('bardo', 'colegio-danca') && !character.hasShield) {
      candidates.push({
        ac: 10 + abilityModifiers.dex + abilityModifiers.cha,
        formula: `Defesa sem Armadura (Dança): 10 + DES (${formatModifier(abilityModifiers.dex)}) + CAR (${formatModifier(abilityModifiers.cha)})`,
      });
    }
    const best = candidates.reduce((a, b) => (b.ac > a.ac ? b : a));
    armorClass = best.ac;
    armorClassFormula = best.formula;
  }
  if (character.hasShield && !shieldProficiencyMissing) {
    armorClass += 2;
    armorClassFormula += ' + Escudo (+2)';
  }
  const defenseBonus = activeFeats.reduce((sum, f) => sum + (f.grantsDefenseAcBonus ?? 0), 0);
  if (defenseBonus > 0 && armor) {
    armorClass += defenseBonus;
    armorClassFormula += ` + Defesa (+${defenseBonus})`;
  }
  const manualCaAdj = sumManualAdjustments(character, 'ca');
  if (manualCaAdj.total !== 0) {
    armorClass += manualCaAdj.total;
    armorClassFormula += ` + Ajustes (${formatModifier(manualCaAdj.total)})`;
  }
  const armorStrengthPenaltyFeet =
    armor?.minStrength && abilities.str < armor.minStrength && species?.id !== 'anao' ? 10 : 0;
  const armorStealthDisadvantage = Boolean(armor?.stealthDisadvantage);

  // Cálculo automático de Inventário, Peso de Carga e Moedas (D&D 2024)
  const droppedContainerIds = new Set(
    (character.containers ?? []).filter((c) => c.dropped).map((c) => c.id)
  );
  // Evita dupla contagem caso armadura, escudo ou arma equipada também exista no inventário
  const equippedWeaponIdSet = new Set(character.equippedWeaponIds);
  const ownedWeaponNames = new Set(
    (character.inventoryItems ?? [])
      .filter((it) => it.category === 'Arma' || (it.catalogRefId && equippedWeaponIdSet.has(it.catalogRefId)))
      .map((it) => (it.catalogRefId && equippedWeaponIdSet.has(it.catalogRefId) ? it.catalogRefId : it.name.toLowerCase().trim()))
  );
  const hasArmorInInventory = Boolean(
    armor &&
      (character.inventoryItems ?? []).some(
        (it) =>
          it.catalogRefId === armor.id ||
          (it.category === 'Armadura' && it.name.toLowerCase().trim() === armor.name.toLowerCase().trim())
      )
  );
  const hasShieldInInventory = Boolean(
    character.hasShield &&
      (character.inventoryItems ?? []).some(
        (it) =>
          it.catalogRefId === 'escudo' ||
          it.category === 'Escudo' ||
          it.name.toLowerCase().trim() === 'escudo'
      )
  );
  const equippedArmorWeight = armor && !hasArmorInInventory ? armor.weightKg : 0;
  const equippedShieldWeight = character.hasShield && !hasShieldInInventory ? COMPENDIUM.shieldStats.weightKg : 0;
  const equippedWeaponsWeight = character.equippedWeaponIds.reduce((sum, id) => {
    const w = COMPENDIUM.weapons.find((wp) => wp.id === id);
    if (!w) return sum;
    if (ownedWeaponNames.has(id) || ownedWeaponNames.has(w.name.toLowerCase().trim())) return sum;
    return sum + w.weightKg;
  }, 0);
  const equippedGearWeightKg = roundKg(
    equippedArmorWeight + equippedShieldWeight + equippedWeaponsWeight
  );

  const equippedWeaponValue = character.equippedWeaponIds.reduce((sum, id) => {
    const w = COMPENDIUM.weapons.find((wp) => wp.id === id);
    if (!w) return sum;
    if (ownedWeaponNames.has(id) || ownedWeaponNames.has(w.name.toLowerCase().trim())) return sum;
    return sum + w.costGp;
  }, 0);
  const equippedArmorValue =
    (armor && !hasArmorInInventory ? armor.costGp : 0) +
    (character.hasShield && !hasShieldInInventory ? COMPENDIUM.shieldStats.costGp : 0);

  let inventoryWeightKg = 0;
  let totalStoredKg = 0;
  let totalItemsGp = equippedWeaponValue + equippedArmorValue;
  let attunedCount = 0;

  for (const item of character.inventoryItems ?? []) {
    const lineWeight = item.weightKg * item.quantity;
    const lineValue = item.valueGp * item.quantity;
    if (item.attuned) attunedCount += 1;
    totalItemsGp += lineValue;
    if (droppedContainerIds.has(item.containerId)) {
      totalStoredKg += lineWeight;
    } else {
      inventoryWeightKg += lineWeight;
    }
  }

  const coins = character.coins ?? { pp: 0, gp: 0, ep: 0, sp: 0, cp: 0 };
  const totalCoinCount = calculateCoinCount(coins);
  const rawCoinWeightKg = calculateCoinWeightKg(coins);
  const coinWeightKg = character.encumbranceSettings?.countCoinWeight === false ? 0 : rawCoinWeightKg;
  const totalCoinsGp = coinsToGp(coins);
  const totalWealthGp = roundGp(totalCoinsGp + totalItemsGp);

  const totalCarriedKg = roundKg(equippedGearWeightKg + inventoryWeightKg + coinWeightKg);
  const baseSizeMultiplier = SIZE_CAPACITY_MULTIPLIER[character.chosenSize] ?? 1;
  // Golias — Porte Poderoso: conta como um tamanho maior ao determinar capacidade de carga
  const sizeMultiplier = species?.id === 'golias' ? Math.max(baseSizeMultiplier, 2) : baseSizeMultiplier;
  // Sistema métrico oficial PT-BR (Apêndice C, p. 364): Pequeno/Médio = FOR × 7 kg (carregar) / FOR × 13,5 kg (arrastar); Grande = 13,5 / 27 kg
  const carryPerStr = sizeMultiplier >= 2 ? 13.5 : 7;
  const dragPerStr = sizeMultiplier >= 2 ? 27 : 13.5;
  const carryingCapacityKg = roundKg(abilities.str * carryPerStr);
  const dragLiftPushKg = roundKg(abilities.str * dragPerStr);
  const encumberedThresholdKg = roundKg(abilities.str * 2.5 * sizeMultiplier);
  const heavilyEncumberedThresholdKg = roundKg(abilities.str * 5 * sizeMultiplier);

  const useVariant = Boolean(character.encumbranceSettings?.useVariantEncumbrance);
  let encStatus: EncumbranceStatus = 'normal';
  let encSpeedPenaltyFeet = 0;
  let disadvantageOnPhysical = false;

  if (totalCarriedKg > carryingCapacityKg) {
    encStatus = 'excesso';
    disadvantageOnPhysical = useVariant;
  } else if (useVariant && totalCarriedKg > heavilyEncumberedThresholdKg) {
    encStatus = 'muito_sobrecarregado';
    encSpeedPenaltyFeet = 20;
    disadvantageOnPhysical = true;
  } else if (useVariant && totalCarriedKg > encumberedThresholdKg) {
    encStatus = 'sobrecarregado';
    encSpeedPenaltyFeet = 10;
  }

  const encumbrance: ComputedEncumbrance = {
    equippedGearWeightKg,
    inventoryWeightKg: roundKg(inventoryWeightKg),
    coinWeightKg,
    totalCoinCount,
    totalCarriedKg,
    totalStoredKg: roundKg(totalStoredKg),
    sizeMultiplier,
    carryingCapacityKg,
    dragLiftPushKg,
    encumberedThresholdKg,
    heavilyEncumberedThresholdKg,
    status: encStatus,
    speedPenaltyFeet: encSpeedPenaltyFeet,
    disadvantageOnPhysical,
    totalCoinsGp,
    totalItemsGp: roundGp(totalItemsGp),
    totalWealthGp,
    attunedCount,
    attunedMax: 3,
  };

  // Iniciativa (D&D 2024: Alerta soma Bônus de Proficiência!)
  const hasAlert = activeFeats.some((f) => f.grantsInitiativeProficiency);
  const manualInitAdj = sumManualAdjustments(character, 'initiative').total;
  const initiative = abilityModifiers.dex + (hasAlert ? pb : 0) - exhaustionPenalty + manualInitAdj;
  const initiativeFormula = `DES (${formatModifier(abilityModifiers.dex)})${
    hasAlert ? ` + Alerta (+${pb})` : ''
  }${exhaustionPenalty > 0 ? ` − Exaustão (${exhaustionPenalty})` : ''}${
    manualInitAdj !== 0 ? ` + Ajustes (${formatModifier(manualInitAdj)})` : ''
  }`;

  // Condições ativas (Apêndice C)
  const activeConditionIds = Array.from(
    new Set([
      ...(character.conditions ?? []),
      ...(exhaustionLevel > 0 ? ['exaustao'] : []),
    ])
  );
  const activeConditionDefs = activeConditionIds
    .map((id) => COMPENDIUM.conditions.find((c) => c.id === id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const speedZeroBy = activeConditionDefs.filter((c) => c.setsSpeedZero).map((c) => c.name);
  const incapacitated = activeConditionDefs.some((c) => c.incapacitated);
  const disadvantageAttacks = activeConditionDefs.some((c) => c.disadvantageAttacks);
  const advantageAttacksAgainst = activeConditionDefs.some((c) => c.advantageAttacksAgainst);
  const disadvantageAbilityChecks = activeConditionDefs.some((c) => c.disadvantageAbilityChecks);
  const autoFailStrDexSaves = activeConditionDefs.some((c) => c.autoFailStrDexSaves);
  const autoCritWithin1_5m = activeConditionDefs.some((c) => c.autoCritWithin1_5m);
  const disadvantageDexSaves = activeConditionDefs.some((c) => c.disadvantageDexSaves);
  const isInvisible = activeConditionIds.includes('invisivel');

  const conditionAlerts: string[] = [];
  if (speedZeroBy.length > 0) conditionAlerts.push(`Deslocamento 0 (${speedZeroBy.join(', ')})`);
  if (exhaustionLevel >= 6) conditionAlerts.push('Exaustão 6: MORTO');
  else if (exhaustionLevel > 0) conditionAlerts.push(`Exaustão ${exhaustionLevel}: −${exhaustionPenalty} em D20, −${feetToMeters(exhaustionSpeedPenaltyFeet)} m`);
  if (incapacitated) conditionAlerts.push('Incapacitado: sem ações/reações; perde Concentração; Desv. em Iniciativa');
  if (autoFailStrDexSaves) conditionAlerts.push('Falha automática em SG de FOR e DES');
  else if (disadvantageDexSaves) conditionAlerts.push('Desvantagem em SG de DES');
  if (disadvantageAttacks) conditionAlerts.push('Desvantagem nas suas jogadas de ataque');
  if (disadvantageAbilityChecks) conditionAlerts.push('Desvantagem em testes de atributo');
  if (advantageAttacksAgainst) conditionAlerts.push('Ataques contra você têm Vantagem');
  if (isInvisible) conditionAlerts.push('Invisível: Vantagem em ataques e Iniciativa');
  if (autoCritWithin1_5m) conditionAlerts.push('Acertos a até 1,5 m são Críticos automáticos');
  if (armorProficiencyMissing) conditionAlerts.push('Armadura sem treinamento: Desv. em Testes D20 de FOR/DES e sem conjuração');
  if (shieldProficiencyMissing) conditionAlerts.push('Escudo sem treinamento: bônus +2 CA não aplicado');

  const conditionEffects: ComputedCharacter['conditionEffects'] = {
    activeIds: activeConditionIds,
    speedZero: speedZeroBy.length > 0 || exhaustionLevel >= 6,
    speedZeroBy,
    incapacitated,
    disadvantageAttacks,
    advantageAttacksAgainst,
    disadvantageAbilityChecks,
    autoFailStrDexSaves,
    autoCritWithin1_5m,
    disadvantageDexSaves,
    isInvisible,
    alerts: conditionAlerts,
  };

  // Deslocamento e Visão no Escuro (considera Linhagem + Bárbaro + Monge + Guardião + Condições)
  const lineage = species?.lineages?.find((l) => l.id === character.lineageId);
  const darkvisionFeet = lineage?.overrideDarkvisionFeet ?? species?.darkvision ?? 0;
  let classSpeedBonusFeet = 0;
  const isHeavyArmor = armor?.category === 'Pesada';
  const barbLvl = classLevelOf('barbaro');
  const monkLvl = classLevelOf('monge');
  const rangerLvl = classLevelOf('guardiao');
  if (barbLvl >= 5 && !isHeavyArmor) {
    classSpeedBonusFeet += 10;
  }
  if (monkLvl >= 2 && !armor && !character.hasShield) {
    if (monkLvl >= 18) classSpeedBonusFeet += 30;
    else if (monkLvl >= 14) classSpeedBonusFeet += 25;
    else if (monkLvl >= 10) classSpeedBonusFeet += 20;
    else if (monkLvl >= 6) classSpeedBonusFeet += 15;
    else classSpeedBonusFeet += 10;
  }
  if (rangerLvl >= 6 && !isHeavyArmor) {
    classSpeedBonusFeet += 10;
  }
  // Talentos e traços que aumentam deslocamento
  if (activeFeats.some((f) => f.id === 'velocista')) classSpeedBonusFeet += 10;
  if (activeFeats.some((f) => f.id === 'dadiva-da-velocidade')) classSpeedBonusFeet += 30;
  if (species?.id === 'golias' && character.activeToggles?.['forma-grande']) classSpeedBonusFeet += 10;
  const manualSpeedAdj = sumManualAdjustments(character, 'speedFeet').total;
  const speedFeet = Math.max(
    0,
    (lineage?.overrideSpeedFeet ?? species?.baseSpeed ?? 30) + classSpeedBonusFeet + manualSpeedAdj
  );
  const rawEffectiveSpeed =
    encStatus === 'excesso'
      ? 5
      : Math.max(0, speedFeet - exhaustionSpeedPenaltyFeet - armorStrengthPenaltyFeet - encSpeedPenaltyFeet);
  const effectiveSpeedFeet = conditionEffects.speedZero ? 0 : rawEffectiveSpeed;

  // Magias de Linhagem (ex.: Linhagem Élfica: nível 1 truque, nível 3 e 5 magias)
  const lineageAbility: AbilityKey = character.lineageSpellcastingAbility ?? 'int';
  const lineageAbilityMod = abilityModifiers[lineageAbility];
  const lineageSpells = (lineage?.spellsByLevel ?? []).map((entry) => ({
    ...entry,
    unlocked: character.level >= entry.level,
    ability: lineageAbility,
    saveDc: 8 + pb + lineageAbilityMod,
    attackBonus: pb + lineageAbilityMod - exhaustionPenalty,
  }));

  // Maestria de Armas (D&D 2024) — soma a maior maestria disponível entre as classes
  const maxWeaponMasteries = resolvedEntries.reduce((maxM, e) => {
    const row = e.cls.progression
      .filter((r) => r.level <= e.level)
      .sort((a, b) => b.level - a.level)[0];
    return Math.max(maxM, row?.weaponMasteries ?? 0);
  }, 0);

  // Conjuração (suporta Multiclasse com espaços combinados + Magia de Pacto separada + subclasses 1/3)
  const thirdCasterEntries = resolvedEntries
    .map((e) => {
      const info = getThirdCasterInfo(e.subclass?.id, e.level);
      return info ? { ...e, third: info } : null;
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const spellEntries = resolvedEntries.filter((e) => Boolean(e.cls.spellcasting));
  const nonPactSpellEntries = spellEntries.filter((e) => e.cls.spellcasting?.casterType !== 'pact');
  const warlockEntry = spellEntries.find((e) => e.cls.spellcasting?.casterType === 'pact');
  const hasSpellcasting = spellEntries.length > 0 || thirdCasterEntries.length > 0;
  const primarySpellEntry = spellEntries[0];
  const spellAbility: AbilityKey =
    primarySpellEntry?.cls.spellcasting?.ability ??
    thirdCasterEntries[0]?.third.ability ??
    'int';
  const spellAbilityMod = abilityModifiers[spellAbility];

  let baseSlots: Record<number, number> = {};
  let pactSlots: Record<number, number> | undefined;
  let combinedCasterLevel: number | undefined;

  if (!isMulticlass) {
    if (cls?.spellcasting) {
      baseSlots = getSpellSlotsForClass(cls, character.level);
    } else if (thirdCasterEntries.length > 0) {
      baseSlots = { ...(FULL_CASTER_SLOTS[thirdCasterEntries[0].third.effectiveLevel] ?? {}) };
    }
  } else {
    const hasAnyStandardCaster = nonPactSpellEntries.length > 0 || thirdCasterEntries.length > 0;
    if (hasAnyStandardCaster) {
      const baseCombined = getMulticlassSpellcastingLevel(
        nonPactSpellEntries.map((e) => ({ cls: e.cls, level: e.level }))
      );
      const thirdCombined = thirdCasterEntries.reduce(
        (sum, e) => sum + Math.floor(e.level / 3),
        0
      );
      combinedCasterLevel = Math.min(20, baseCombined + thirdCombined);
      if (combinedCasterLevel > 0) {
        baseSlots = { ...(FULL_CASTER_SLOTS[combinedCasterLevel] ?? {}) };
      } else if (nonPactSpellEntries.length === 0 && thirdCasterEntries.length > 0) {
        // Apenas uma subclasse 1/3 no nível 3–5 combinada com marcial não-conjurador
        baseSlots = { ...(FULL_CASTER_SLOTS[thirdCasterEntries[0].third.effectiveLevel] ?? {}) };
      }
    }
    if (warlockEntry) {
      const wSlots = getSpellSlotsForClass(warlockEntry.cls, warlockEntry.level);
      if (!hasAnyStandardCaster) {
        baseSlots = wSlots;
      } else {
        pactSlots = wSlots;
      }
    }
  }

  const extraSlots = character.extraSpellSlots ?? {};
  const slots: Record<number, number> = { ...baseSlots };
  for (const [cStr, amt] of Object.entries(extraSlots)) {
    const c = Number(cStr);
    if (amt > 0) slots[c] = (slots[c] ?? 0) + amt;
  }
  const innateSorceryActive = classLevelOf('feiticeiro') >= 1 && Boolean(character.innateSorceryActive);
  const maxCantrips =
    spellEntries.reduce((sum, e) => {
      const row = e.cls.progression
        .filter((r) => r.level <= e.level)
        .sort((a, b) => b.level - a.level)[0];
      return sum + (row?.cantripsKnown ?? 0);
    }, 0) + thirdCasterEntries.reduce((sum, e) => sum + e.third.cantrips, 0);
  const maxPreparedSpells =
    spellEntries.reduce((sum, e) => {
      const row = e.cls.progression
        .filter((r) => r.level <= e.level)
        .sort((a, b) => b.level - a.level)[0];
      return sum + (row?.preparedSpells ?? 0);
    }, 0) + thirdCasterEntries.reduce((sum, e) => sum + e.third.prepared, 0);

  // Ataques com armas
  const duelingBonus = activeFeats.reduce((sum, f) => sum + (f.grantsDuelingDamageBonus ?? 0), 0);
  const hasArchery = activeFeats.some((f) => f.id === 'arquearia');
  const hasThrownFighting = activeFeats.some((f) => f.id === 'combate-com-armas-de-arremesso');
  const isRaging = barbLvl >= 1 && Boolean(character.activeToggles?.['furia']) && !isHeavyArmor;
  const rageDamageBonus = isRaging
    ? barbLvl >= 16
      ? 4
      : barbLvl >= 9
        ? 3
        : 2
    : 0;
  const masterySet = new Set(character.masteryWeaponIds);
  const allWeaponProfLabels = [
    ...(cls?.weaponProficiencies ?? []),
    ...secondaryEntries.flatMap((sec) => MULTICLASS_PROFICIENCIES[sec.cls.id]?.weapons ?? []),
  ];
  const weaponAttacks: ComputedWeaponAttack[] = character.equippedWeaponIds
    .map((id) => COMPENDIUM.weapons.find((w) => w.id === id))
    .filter((w): w is NonNullable<typeof w> => Boolean(w))
    .map((weapon) => {
      const abilityUsed: AbilityKey = weapon.finesse
        ? abilityModifiers.dex >= abilityModifiers.str
          ? 'dex'
          : 'str'
        : weapon.ranged
          ? 'dex'
          : 'str';
      const isMartial = weapon.category.startsWith('Marcial');
      const isProficient = Boolean(
        allWeaponProfLabels.some((p) => {
          const lower = p.toLowerCase();
          if (lower.includes('marciais') && isMartial) return true;
          if (lower.includes('simples') && !isMartial) return true;
          return lower.includes(weapon.name.toLowerCase());
        }) ||
          (isMartial && activeFeats.some((f) => f.id === 'treinamento-com-armas-marciais'))
      );
      const archeryBonus = hasArchery && weapon.ranged ? 2 : 0;
      const attackBonus = abilityModifiers[abilityUsed] + (isProficient ? pb : 0) + archeryBonus - exhaustionPenalty;
      const appliesDueling =
        duelingBonus > 0 && !weapon.ranged && !weapon.properties.includes('Duas Mãos');
      const appliesThrown =
        hasThrownFighting && weapon.properties.some((p) => p.toLowerCase().includes('arremesso'));
      const rageBonusApplied = !weapon.ranged && abilityUsed === 'str' ? rageDamageBonus : 0;
      const damageBonus =
        abilityModifiers[abilityUsed] +
        (appliesDueling ? duelingBonus : 0) +
        (appliesThrown ? 2 : 0) +
        rageBonusApplied;
      const isMastered = masterySet.has(weapon.id);
      // Cap. 6 p. 214: Arma Pesada corpo a corpo requer FOR 13; à distância requer DES 13
      const isHeavy = weapon.properties.some((p) => p.toLowerCase().includes('pesada'));
      const heavyWeaponDisadvantage = isHeavy && (weapon.ranged ? abilities.dex < 13 : abilities.str < 13);

      return {
        weapon,
        abilityUsed,
        attackBonus,
        damageDice: weapon.damageDice,
        damageBonus,
        damageType: weapon.damageType,
        isProficient,
        isMastered,
        masteryDescription: WEAPON_MASTERY_DESCRIPTIONS[weapon.mastery],
        heavyWeaponDisadvantage,
        rageBonusApplied: rageBonusApplied > 0 ? rageBonusApplied : undefined,
      };
    });

  // Características ativas (espécie + todas as classes/subclasses até o nível atual de cada uma)
  const activeFeatures = [
    ...(species?.traits ?? []),
    ...resolvedEntries.flatMap((e) => [
      ...e.cls.features.filter((f) => (f.level ?? 1) <= e.level),
      ...(e.subclass && e.level >= e.cls.subclassUnlockLevel
        ? e.subclass.features.filter((f) => (f.level ?? 3) <= e.level)
        : []),
    ]),
  ];

  // Validação automática da ficha
  const issues: ValidationIssue[] = [];
  const pointBuySpent = calculatePointBuySpent(character.baseAbilities);
  const pointBuyRemaining = POINT_BUY_BUDGET - pointBuySpent;

  if (!character.name.trim()) {
    issues.push({ id: 'name', step: 1, severity: 'pendente', message: 'Defina o nome do personagem.' });
  }
  if (!species) {
    issues.push({ id: 'species', step: 2, severity: 'pendente', message: 'Escolha uma espécie.' });
  }
  if (!background) {
    issues.push({ id: 'bg', step: 3, severity: 'pendente', message: 'Escolha um antecedente.' });
  } else if (character.backgroundAbilities.mode === '2-1') {
    if (!character.backgroundAbilities.plusTwo || !character.backgroundAbilities.plusOne) {
      issues.push({
        id: 'bg-abilities',
        step: 3,
        severity: 'pendente',
        message: 'Distribua o bônus +2/+1 nos atributos do antecedente.',
      });
    }
  }
  if (!cls) {
    issues.push({ id: 'class', step: 4, severity: 'pendente', message: 'Escolha uma classe.' });
  } else {
    for (const entry of resolvedEntries) {
      if (entry.level >= entry.cls.subclassUnlockLevel && !entry.subclass) {
        issues.push({
          id: `subclass-${entry.cls.id}`,
          step: 4,
          severity: 'pendente',
          message: `Em ${entry.cls.name} (Nv. ${entry.level}), escolha uma subclasse.`,
        });
      }
      if (isMulticlass) {
        const mcCheck = checkMulticlassPrereq(entry.cls.id, abilities);
        if (!mcCheck.eligible) {
          issues.push({
            id: `mc-prereq-${entry.cls.id}`,
            step: 5,
            severity: 'aviso',
            message: `Pré-requisito de multiclasse de ${entry.cls.name} não atendido (${mcCheck.reason}).`,
          });
        }
      }
    }
  }
  if (character.abilityMethod === 'point_buy' && pointBuyRemaining > 0) {
    issues.push({
      id: 'pb-left',
      step: 5,
      severity: 'aviso',
      message: `Você ainda tem ${pointBuyRemaining} pontos não gastos na Compra de Pontos.`,
    });
  }
  if (character.abilityMethod === 'point_buy' && pointBuyRemaining < 0) {
    issues.push({
      id: 'pb-over',
      step: 5,
      severity: 'pendente',
      message: (() => {
        const diff = Math.abs(pointBuyRemaining);
        return `Compra de Pontos excedeu o limite em ${diff} ${diff === 1 ? 'ponto' : 'pontos'}.`;
      })(),
    });
  }
  if (character.abilityMethod === 'standard_array' && !isValidStandardArray(character.baseAbilities)) {
    issues.push({
      id: 'std-invalid',
      step: 5,
      severity: 'pendente',
      message: 'Na Matriz Padrão, distribua exatamente os valores 15, 14, 13, 12, 10 e 8 sem repetir.',
    });
  }
  if (armorProficiencyMissing) {
    issues.push({
      id: 'ca-armor-prof',
      step: 7,
      severity: 'aviso',
      message: `Armadura (${armor?.name}) sem treinamento: impõe Desvantagem em FOR/DES e impede conjurar magias.`,
    });
  }
  if (shieldProficiencyMissing) {
    issues.push({
      id: 'ca-shield-prof',
      step: 7,
      severity: 'aviso',
      message: 'Escudo equipado sem treinamento: o bônus de +2 na CA não está sendo aplicado.',
    });
  }
  if (classLevelOf('monge') >= 1 && (Boolean(armor) || character.hasShield)) {
    issues.push({
      id: 'ca-monk-unarmored',
      step: 7,
      severity: 'aviso',
      message: 'Monge usando armadura ou escudo: Defesa sem Armadura (10 + DES + SAB) desativada.',
    });
  }
  if (classLevelOf('barbaro') >= 1 && Boolean(armor)) {
    issues.push({
      id: 'ca-barb-unarmored',
      step: 7,
      severity: 'aviso',
      message: 'Bárbaro vestindo armadura: Defesa sem Armadura (10 + DES + CON) não é aplicada.',
    });
  }
  const resolvedClassList = resolvedEntries.map((e) => ({ cls: e.cls, level: e.level }));
  for (const slot of requiredFeatSlots) {
    const sel = character.featSelections.find((f) => f.slotId === slot.slotId);
    if (!sel || (!sel.featId && !sel.isAsi)) {
      issues.push({
        id: `feat-${slot.slotId}`,
        step: 6,
        severity: 'pendente',
        message: `Selecione a escolha de talento em: ${slot.sourceLabel}.`,
      });
    } else if (!sel.isAsi && sel.featId) {
      const feat = COMPENDIUM.feats.find((f) => f.id === sel.featId);
      if (feat) {
        const elig = isFeatEligible(feat, character, abilities, cls, resolvedClassList);
        if (!elig.eligible) {
          issues.push({
            id: `feat-prereq-${slot.slotId}`,
            step: 6,
            severity: 'aviso',
            message: `${feat.name} (${slot.sourceLabel}): pré-requisito não atendido (${elig.reason}).`,
          });
        }
      }
      const progress = getFeatGrantProgress(feat, sel);
      if (progress && !progress.complete) {
        issues.push({
          id: `feat-grant-${slot.slotId}`,
          step: 7,
          severity: 'pendente',
          message: `Complete as escolhas de ${feat?.name} (${progress.done}/${progress.total}) — ${slot.sourceLabel}.`,
        });
      }
    }
  }
  const extraMcSkills = secondaryEntries.reduce(
    (sum, sec) => sum + (MULTICLASS_PROFICIENCIES[sec.cls.id]?.skillChoiceCount ?? 0),
    0
  );
  const expectedClassSkills = (cls?.skillChoiceCount ?? 0) + extraMcSkills;
  if (cls && character.classSkillChoices.length < expectedClassSkills) {
    const missing = expectedClassSkills - character.classSkillChoices.length;
    issues.push({
      id: 'class-skills',
      step: 7,
      severity: 'pendente',
      message: `Escolha mais ${missing} ${missing === 1 ? 'perícia' : 'perícias'} de classe/multiclasse.`,
    });
  }
  if (species?.extraSkillChoiceCount && character.speciesSkillChoices.length < species.extraSkillChoiceCount) {
    const missing = species.extraSkillChoiceCount - character.speciesSkillChoices.length;
    issues.push({
      id: 'species-skills',
      step: 2,
      severity: 'pendente',
      message: `Escolha ${missing} ${missing === 1 ? 'perícia' : 'perícias'} de ${species.extraSkillChoiceLabel ?? species.name}.`,
    });
  }
  if (maxWeaponMasteries > 0 && character.masteryWeaponIds.length < maxWeaponMasteries) {
    const missing = maxWeaponMasteries - character.masteryWeaponIds.length;
    issues.push({
      id: 'mastery',
      step: 8,
      severity: 'aviso',
      message: `Você pode escolher mais ${missing} ${missing === 1 ? 'Maestria' : 'Maestrias'} de Arma.`,
    });
  }
  if (hasSpellcasting) {
    if (character.selectedCantripIds.length < maxCantrips) {
      const missing = maxCantrips - character.selectedCantripIds.length;
      issues.push({
        id: 'cantrips',
        step: 9,
        severity: 'aviso',
        message: `Escolha mais ${missing} ${missing === 1 ? 'truque' : 'truques'}.`,
      });
    }
    if (character.preparedSpellIds.length > maxPreparedSpells) {
      issues.push({
        id: 'spells-over',
        step: 9,
        severity: 'pendente',
        message: `Magias preparadas (${character.preparedSpellIds.length}) acima do limite (${maxPreparedSpells}).`,
      });
    }
  }

  return {
    proficiencyBonus: pb,
    abilities,
    abilityModifiers,
    abilityBreakdown,
    maxHp,
    hitDie,
    hitDicePool,
    isMulticlass,
    classLevels,
    armorClass,
    armorClassFormula,
    armorStrengthPenaltyFeet,
    armorStealthDisadvantage,
    armorProficiencyMissing,
    shieldProficiencyMissing,
    rageDamageBonus,
    initiative,
    initiativeFormula,
    speedFeet,
    speedMeters: feetToMeters(speedFeet),
    darkvisionFeet,
    exhaustionPenalty,
    exhaustionSpeedPenaltyFeet,
    effectiveSpeedFeet,
    conditionEffects,
    encumbrance,
    lineageSpells,
    savingThrows,
    skills,
    passivePerception: skills.perception.passive,
    passiveInvestigation: skills.investigation.passive,
    passiveInsight: skills.insight.passive,
    spellcasting: {
      ability: spellAbility,
      abilityMod: spellAbilityMod,
      saveDc:
        8 +
        pb +
        spellAbilityMod +
        (innateSorceryActive ? 1 : 0) +
        sumManualAdjustments(character, 'saveDc').total,
      attackBonus:
        pb +
        spellAbilityMod -
        exhaustionPenalty +
        sumManualAdjustments(character, 'attackBonus').total,
      maxCantrips,
      maxPreparedSpells,
      slots,
      baseSlots,
      extraSlots,
      pactSlots,
      combinedCasterLevel,
      hasSpellcasting,
      innateSorceryActive,
    },
    weaponAttacks,
    maxWeaponMasteries,
    pointBuySpent,
    pointBuyRemaining,
    requiredFeatSlots,
    activeFeats,
    activeFeatures,
    skillProficiencies,
    skillSources,
    expertiseSources,
    toolProficiencies,
    issues,
    isComplete: issues.every((i) => i.severity !== 'pendente'),
  };
}

/**
 * Cria um objeto de seleção de talento limpo para um slot, sempre zerando
 * escolhas derivadas (perícias, ferramentas, especialização) quando o talento muda.
 */
export function buildFeatSelectionForSlot(
  slotId: string,
  sourceLabel: string,
  levelAcquired: number,
  allowedCategories: CharacterFeatSelection['allowedCategories'],
  featIdOrAsi: string,
  prevSel?: CharacterFeatSelection
): CharacterFeatSelection {
  if (featIdOrAsi === '__asi__') {
    return {
      slotId,
      sourceLabel,
      levelAcquired,
      allowedCategories,
      featId: '',
      isAsi: true,
      asiIncreases: prevSel?.isAsi && prevSel.asiIncreases ? prevSel.asiIncreases : ['str', 'str'],
    };
  }
  const sameFeat = prevSel && !prevSel.isAsi && prevSel.featId === featIdOrAsi;
  const feat = COMPENDIUM.feats.find((f) => f.id === featIdOrAsi);
  return {
    slotId,
    sourceLabel,
    levelAcquired,
    allowedCategories,
    featId: featIdOrAsi,
    isAsi: false,
    chosenAbility: sameFeat
      ? prevSel.chosenAbility ?? feat?.abilityBonusOptions?.[0]
      : feat?.abilityBonusOptions?.[0],
    chosenSkills: sameFeat ? prevSel.chosenSkills : undefined,
    chosenTools: sameFeat ? prevSel.chosenTools : undefined,
    chosenExpertiseSkills: sameFeat ? prevSel.chosenExpertiseSkills : undefined,
  };
}

/**
 * Limpeza automática em cascata (proveniência estrita):
 * - Remove slots de talento que deixaram de existir (ex.: saiu de Humano, baixou nível, trocou classe).
 * - Remove Especializações órfãs quando o personagem perdeu a proficiência na perícia.
 * - Retorna resumo legível do que foi revogado para feedback imediato na interface.
 */
export function sanitizeCharacterAfterChange(
  prev: Character,
  next: Character
): { character: Character; removedSummary: string[] } {
  const removedSummary: string[] = [];

  const nextSpecies = COMPENDIUM.species.find((s) => s.id === next.speciesId);
  const nextBg = COMPENDIUM.backgrounds.find((b) => b.id === next.backgroundId);
  const nextEntries = getEffectiveClassEntries(next)
    .map((e) => {
      const c = COMPENDIUM.classes.find((x) => x.id === e.classId);
      return c ? { cls: c, level: e.level } : null;
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));
  const nextPrimary = nextEntries[0];
  const nextCls = nextPrimary?.cls ?? COMPENDIUM.classes.find((c) => c.id === next.classId);

  const validSlots = getRequiredFeatSlots(
    nextSpecies,
    nextBg,
    nextCls,
    nextPrimary?.level ?? next.level,
    nextEntries.slice(1)
  );
  const validSlotIds = new Set(validSlots.map((s) => s.slotId));

  const skillLabel = (sk: SkillKey) => COMPENDIUM.skills.find((d) => d.key === sk)?.label ?? sk;

  // Detecta escolhas de talentos que foram removidas ou substituídas
  const nextFeatBySlot = new Map(
    next.featSelections.filter((f) => validSlotIds.has(f.slotId)).map((f) => [f.slotId, f])
  );
  for (const oldSel of prev.featSelections) {
    if (oldSel.isAsi || !oldSel.featId) continue;
    const newSel = nextFeatBySlot.get(oldSel.slotId);
    const featName = COMPENDIUM.feats.find((f) => f.id === oldSel.featId)?.name ?? oldSel.featId;
    const wasRemovedOrReplaced = !newSel || newSel.isAsi || newSel.featId !== oldSel.featId;

    if (wasRemovedOrReplaced) {
      const lostParts: string[] = [];
      if (oldSel.chosenSkills && oldSel.chosenSkills.length > 0) {
        lostParts.push(`perícias: ${oldSel.chosenSkills.map(skillLabel).join(', ')}`);
      }
      if (oldSel.chosenTools && oldSel.chosenTools.length > 0) {
        lostParts.push(`ferramentas: ${oldSel.chosenTools.join(', ')}`);
      }
      if (oldSel.chosenExpertiseSkills && oldSel.chosenExpertiseSkills.length > 0) {
        lostParts.push(`especialização: ${oldSel.chosenExpertiseSkills.map(skillLabel).join(', ')}`);
      }
      if (lostParts.length > 0) {
        removedSummary.push(`Removido de ${featName}: ${lostParts.join(' · ')}`);
      }
    }
  }

  const prunedFeatSelections = next.featSelections.filter((f) => validSlotIds.has(f.slotId));

  // Calcula proficiências efetivas após a mudança
  const provisional: Character = { ...next, featSelections: prunedFeatSelections };
  const effectiveProfs = new Set<SkillKey>();
  nextBg?.skillProficiencies.forEach((sk) => effectiveProfs.add(sk));
  provisional.classSkillChoices.forEach((sk) => effectiveProfs.add(sk));
  if (nextSpecies?.extraSkillChoiceCount) {
    provisional.speciesSkillChoices.forEach((sk) => effectiveProfs.add(sk));
  }
  for (const sel of prunedFeatSelections) {
    if (sel.isAsi || !sel.featId) continue;
    const spec = getFeatGrantSpec(sel.featId);
    if (spec?.grantsAllSkills) {
      COMPENDIUM.skills.forEach((d) => effectiveProfs.add(d.key));
    }
    sel.chosenSkills?.forEach((sk) => effectiveProfs.add(sk));
  }

  // Remove Especialização órfã (se perdeu a proficiência que a sustentava)
  const keptExpertise = provisional.expertiseSkills.filter((sk) => effectiveProfs.has(sk));
  const droppedExpertise = provisional.expertiseSkills.filter((sk) => !effectiveProfs.has(sk));
  if (droppedExpertise.length > 0) {
    removedSummary.push(`Especialização removida por falta de proficiência: ${droppedExpertise.map(skillLabel).join(', ')}`);
  }

  const cleanedFeatSelections = prunedFeatSelections.map((sel) => {
    if (sel.isAsi || !sel.chosenExpertiseSkills?.length) return sel;
    const kept = sel.chosenExpertiseSkills.filter((sk) => effectiveProfs.has(sk));
    if (kept.length === sel.chosenExpertiseSkills.length) return sel;
    return { ...sel, chosenExpertiseSkills: kept };
  });

  return {
    character: {
      ...provisional,
      expertiseSkills: keptExpertise,
      featSelections: cleanedFeatSelections,
    },
    removedSummary,
  };
}

export function rollDice(
  label: string,
  count: number,
  sides: number,
  modifier: number,
  mode: 'normal' | 'vantagem' | 'desvantagem' = 'normal'
): RollLogEntry {
  const rolls: number[] = [];
  let chosen = 0;
  let detail: string | undefined;

  if (count === 1 && sides === 20 && mode !== 'normal') {
    const r1 = Math.floor(Math.random() * 20) + 1;
    const r2 = Math.floor(Math.random() * 20) + 1;
    rolls.push(r1, r2);
    chosen = mode === 'vantagem' ? Math.max(r1, r2) : Math.min(r1, r2);
    detail = `${mode === 'vantagem' ? 'Vantagem' : 'Desvantagem'} (${r1}, ${r2} → ${chosen})`;
  } else {
    for (let i = 0; i < count; i += 1) {
      const r = Math.floor(Math.random() * sides) + 1;
      rolls.push(r);
      chosen += r;
    }
  }

  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    label,
    formula: `${count}d${sides}${modifier === 0 ? '' : modifier > 0 ? `+${modifier}` : `${modifier}`}`,
    rolls,
    modifier,
    total: chosen + modifier,
    detail,
  };
}

export function rollDamageExpression(
  label: string,
  diceExpr: string,
  modifier: number,
  isCrit = false
): RollLogEntry {
  const match = diceExpr.trim().match(/^(\d+)d(\d+)$/i);
  if (!match) {
    return rollDice(label, isCrit ? 2 : 1, 6, modifier, 'normal');
  }
  const count = Number(match[1]) * (isCrit ? 2 : 1);
  const entry = rollDice(
    isCrit ? `${label} (CRÍTICO)` : label,
    count,
    Number(match[2]),
    modifier,
    'normal'
  );
  if (isCrit) {
    entry.detail = `Acerto Crítico: dados dobrados (${count}d${match[2]} [${entry.rolls.join(', ')}])${
      modifier === 0 ? '' : modifier > 0 ? ` + ${modifier}` : ` ${modifier}`
    }`;
  }
  return entry;
}

export function createBlankCharacter(): Character {
  return {
    id: `char-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    updatedAt: new Date().toISOString(),
    name: '',
    playerName: '',
    alignment: 'Neutro',
    level: 1,
    xp: 0,
    notes: '',
    backstory: '',
    speciesId: 'humano',
    chosenSize: 'Médio',
    backgroundId: 'soldado',
    backgroundAbilities: { mode: '2-1', plusTwo: 'str', plusOne: 'con' },
    classId: 'guerreiro',
    featureChoices: {},
    abilityMethod: 'standard_array',
    baseAbilities: { str: 15, dex: 13, con: 14, int: 8, wis: 12, cha: 10 },
    hpMode: 'average',
    manualHpRolls: {},
    classSkillChoices: ['athletics', 'perception'],
    speciesSkillChoices: ['insight'],
    expertiseSkills: [],
    languages: ['Comum', 'Élfico', 'Anão'],
    featSelections: [
      {
        slotId: 'bg-origin',
        sourceLabel: 'Antecedente (Soldado)',
        levelAcquired: 1,
        allowedCategories: ['Origem'],
        featId: 'atacante-selvagem',
      },
      {
        slotId: 'species-origin-1',
        sourceLabel: 'Espécie (Humano)',
        levelAcquired: 1,
        allowedCategories: ['Origem'],
        featId: 'alerta',
      },
      {
        slotId: 'class-fs-1',
        sourceLabel: 'Estilo de Luta (Nível 1)',
        levelAcquired: 1,
        allowedCategories: ['Estilo de Luta'],
        featId: 'defesa',
      },
    ],
    equippedWeaponIds: ['espada-longa', 'arco-longo'],
    masteryWeaponIds: ['espada-longa', 'arco-longo', 'machadinha'],
    equippedArmorId: 'cota-de-malha',
    hasShield: true,
    containers: COMPENDIUM.defaultContainers.map((c) => ({ ...c })),
    inventoryItems: [
      { id: 'item-cota-malha', name: 'Cota de Malha', category: 'Armadura', quantity: 1, weightKg: 27, valueGp: 75, containerId: 'cintura', catalogRefId: 'cota-de-malha', notes: 'CA 16 (Pesada)' },
      { id: 'item-escudo', name: 'Escudo', category: 'Escudo', quantity: 1, weightKg: 3, valueGp: 10, containerId: 'cintura', catalogRefId: 'escudo', notes: '+2 na CA' },
      { id: 'item-mochila', name: 'Mochila', category: 'Equipamento', quantity: 1, weightKg: 2.5, valueGp: 2, containerId: 'mochila' },
      { id: 'item-racoes', name: 'Rações de viagem (1 dia)', category: 'Consumível', quantity: 10, weightKg: 1, valueGp: 0.5, containerId: 'mochila' },
      { id: 'item-corda', name: 'Corda de cânhamo (15 m)', category: 'Equipamento', quantity: 1, weightKg: 2.5, valueGp: 1, containerId: 'mochila' },
      { id: 'item-cantil', name: 'Cantil (cheio)', category: 'Equipamento', quantity: 1, weightKg: 2.5, valueGp: 0.2, containerId: 'mochila' },
      { id: 'item-kit-cura', name: 'Kit de curandeiro (10 usos)', category: 'Consumível', quantity: 1, weightKg: 1.5, valueGp: 5, containerId: 'cintura' },
    ],
    coins: { pp: 0, gp: 15, ep: 0, sp: 0, cp: 0 },
    encumbranceSettings: { useVariantEncumbrance: false, countCoinWeight: true },
    selectedCantripIds: [],
    preparedSpellIds: [],
    currentHp: 12,
    tempHp: 0,
    spentHitDice: 0,
    usedSpellSlots: {},
    heroicInspiration: true,
    exhaustionLevel: 0,
    conditions: [],
    deathSaves: { successes: 0, failures: 0 },
  };
}

export function createSeedCharacters(): Character[] {
  const warrior: Character = {
    ...createBlankCharacter(),
    id: 'seed-aldric',
    name: 'Aldric Vane',
    playerName: '',
    alignment: 'Leal e Bom',
    level: 3,
    xp: 900,
    speciesId: 'humano',
    chosenSize: 'Médio',
    backgroundId: 'soldado',
    backgroundAbilities: { mode: '2-1', plusTwo: 'str', plusOne: 'con' },
    classId: 'guerreiro',
    subclassId: 'campeao',
    abilityMethod: 'point_buy',
    baseAbilities: { str: 15, dex: 12, con: 14, int: 10, wis: 13, cha: 8 },
    classSkillChoices: ['athletics', 'intimidation'],
    speciesSkillChoices: ['perception'],
    equippedWeaponIds: ['espada-longa', 'machado-grande', 'azagaia'],
    masteryWeaponIds: ['espada-longa', 'machado-grande', 'azagaia'],
    equippedArmorId: 'cota-de-malha',
    hasShield: true,
    inventoryItems: [
      { id: 'ald-cota-malha', name: 'Cota de Malha', category: 'Armadura', quantity: 1, weightKg: 27, valueGp: 75, containerId: 'cintura', catalogRefId: 'cota-de-malha', notes: 'CA 16 (Pesada)' },
      { id: 'ald-escudo', name: 'Escudo', category: 'Escudo', quantity: 1, weightKg: 3, valueGp: 10, containerId: 'cintura', catalogRefId: 'escudo', notes: '+2 na CA' },
      { id: 'ald-mochila', name: 'Mochila', category: 'Equipamento', quantity: 1, weightKg: 2.5, valueGp: 2, containerId: 'mochila' },
      { id: 'ald-racoes', name: 'Rações de viagem (1 dia)', category: 'Consumível', quantity: 5, weightKg: 1, valueGp: 0.5, containerId: 'mochila' },
      { id: 'ald-corda', name: 'Corda de cânhamo (15 m)', category: 'Equipamento', quantity: 1, weightKg: 2.5, valueGp: 1, containerId: 'mochila' },
      { id: 'ald-pocao', name: 'Poção de Cura', category: 'Consumível', quantity: 2, weightKg: 0.25, valueGp: 50, containerId: 'cintura' },
      { id: 'ald-saco', name: 'Saco de dormir', category: 'Equipamento', quantity: 1, weightKg: 3.5, valueGp: 1, containerId: 'acampamento' },
    ],
    coins: { pp: 1, gp: 42, ep: 0, sp: 18, cp: 35 },
    backstory: 'Veterano da guarda fronteiriça com foco em combate corpo a corpo e proteção de aliados.',
    notes: '',
    currentHp: 28,
    heroicInspiration: true,
  };

  const mage: Character = {
    ...createBlankCharacter(),
    id: 'seed-lyra',
    name: 'Lyra Solís',
    playerName: '',
    alignment: 'Neutro e Bom',
    level: 3,
    xp: 900,
    speciesId: 'elfo',
    lineageId: 'alto-elfo',
    lineageSpellcastingAbility: 'int',
    chosenSize: 'Médio',
    backgroundId: 'sabio',
    backgroundAbilities: { mode: '2-1', plusTwo: 'int', plusOne: 'con' },
    classId: 'mago',
    subclassId: 'evocador',
    abilityMethod: 'point_buy',
    baseAbilities: { str: 8, dex: 14, con: 14, int: 15, wis: 12, cha: 10 },
    classSkillChoices: ['investigation', 'insight'],
    speciesSkillChoices: ['perception'],
    featSelections: [
      {
        slotId: 'bg-origin',
        sourceLabel: 'Antecedente (Sábio)',
        levelAcquired: 1,
        allowedCategories: ['Origem'],
        featId: 'iniciado-em-magia-mago',
      },
    ],
    equippedWeaponIds: ['adaga', 'bordao'],
    masteryWeaponIds: [],
    equippedArmorId: undefined,
    hasShield: false,
    inventoryItems: [
      { id: 'lyr-grimorio', name: 'Grimório', category: 'Equipamento', quantity: 1, weightKg: 1.5, valueGp: 50, containerId: 'cintura' },
      { id: 'lyr-comp', name: 'Bolsa de componentes', category: 'Equipamento', quantity: 1, weightKg: 1, valueGp: 25, containerId: 'cintura' },
      { id: 'lyr-calig', name: 'Suprimentos de calígrafo', category: 'Ferramenta', quantity: 1, weightKg: 2.5, valueGp: 10, containerId: 'mochila' },
      { id: 'lyr-pocao', name: 'Poção de Cura', category: 'Consumível', quantity: 1, weightKg: 0.25, valueGp: 50, containerId: 'cintura' },
    ],
    coins: { pp: 0, gp: 68, ep: 4, sp: 15, cp: 20 },
    selectedCantripIds: ['raio-de-fogo', 'mao-maga', 'luz'],
    preparedSpellIds: ['armadura-arcana', 'escudo-arcano', 'misseis-magicos', 'sono', 'passo-nebuloso', 'teia'],
    currentHp: 20,
    heroicInspiration: false,
    backstory: 'Estudiosa de tomos arcanos dedicada à escola de Evocação.',
    notes: '',
  };

  return [warrior, mage];
}
