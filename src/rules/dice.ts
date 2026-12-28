import {
  AbilityKey,
  ComputedCharacter,
  RolledAbilityEntry,
  RollLogEntry,
  SkillKey,
} from '../types/dnd2024';
import { COMPENDIUM } from '../data';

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

export interface DamageExtraDieInput {
  label: string;
  diceExpr: string;
  flatBonus?: number;
  damageType?: string;
}

export function formatDamageFormula(
  baseDiceExpr: string,
  modifier: number,
  extraDice: DamageExtraDieInput[] = []
): string {
  const flatExtras = extraDice.reduce((sum, e) => sum + (e.flatBonus ?? 0), 0);
  const totalFlat = modifier + flatExtras;
  const modStr = totalFlat === 0 ? '' : totalFlat > 0 ? `+${totalFlat}` : `${totalFlat}`;
  const extrasStr = extraDice
    .filter((e) => e.diceExpr.trim().length > 0)
    .map((e) => `+${e.diceExpr}`)
    .join('');
  return `${baseDiceExpr}${modStr}${extrasStr}`;
}

export function rollWeaponDamageWithExtras(
  label: string,
  baseDiceExpr: string,
  modifier: number,
  extraDice: DamageExtraDieInput[] = [],
  baseDamageType?: string,
  isCrit = false
): RollLogEntry {
  if (!extraDice || extraDice.length === 0) {
    return rollDamageExpression(label, baseDiceExpr, modifier, isCrit);
  }

  const parseDice = (expr: string): { count: number; sides: number } => {
    const m = expr.trim().match(/^(\d+)d(\d+)$/i);
    if (!m) return { count: 1, sides: 6 };
    return { count: Number(m[1]), sides: Number(m[2]) };
  };

  const rollPart = (count: number, sides: number): number[] => {
    const totalCount = count * (isCrit ? 2 : 1);
    const out: number[] = [];
    for (let i = 0; i < totalCount; i++) {
      out.push(Math.floor(Math.random() * sides) + 1);
    }
    return out;
  };

  const hasBaseDice = baseDiceExpr.trim().length > 0 && baseDiceExpr.trim().toLowerCase() !== '0d0';
  const base = hasBaseDice ? parseDice(baseDiceExpr) : { count: 0, sides: 0 };
  const baseRolls = hasBaseDice ? rollPart(base.count, base.sides) : [];
  const allRolls = [...baseRolls];
  let totalFlat = modifier;
  let diceSum = baseRolls.reduce((a, b) => a + b, 0);

  const baseCountLabel = hasBaseDice ? `${base.count * (isCrit ? 2 : 1)}d${base.sides}` : '';
  const modLabel = modifier === 0 ? '' : modifier > 0 ? (hasBaseDice ? ` + ${modifier}` : `${modifier}`) : ` ${modifier}`;
  const parts: string[] = [
    hasBaseDice
      ? `Arma: ${baseCountLabel} [${baseRolls.join(', ')}]${modLabel}${baseDamageType ? ` (${baseDamageType})` : ''}`
      : `Base: ${modifier}${baseDamageType ? ` (${baseDamageType})` : ''}`,
  ];
  const formulaExtras: string[] = [];

  for (const ex of extraDice) {
    const exFlat = ex.flatBonus ?? 0;
    totalFlat += exFlat;
    const hasDice = ex.diceExpr.trim().length > 0;
    if (hasDice) {
      const parsed = parseDice(ex.diceExpr);
      const r = rollPart(parsed.count, parsed.sides);
      allRolls.push(...r);
      diceSum += r.reduce((a, b) => a + b, 0);
      const exExpr = `${parsed.count * (isCrit ? 2 : 1)}d${parsed.sides}`;
      formulaExtras.push(`+${exExpr}`);
      const flatText = exFlat === 0 ? '' : exFlat > 0 ? ` + ${exFlat}` : ` ${exFlat}`;
      parts.push(
        `${ex.label}: ${exExpr} [${r.join(', ')}]${flatText}${ex.damageType ? ` (${ex.damageType})` : ''}`
      );
    } else if (exFlat !== 0) {
      parts.push(
        `${ex.label}: ${exFlat > 0 ? `+${exFlat}` : exFlat}${ex.damageType ? ` (${ex.damageType})` : ''}`
      );
    }
  }

  const modStr =
    totalFlat === 0
      ? ''
      : totalFlat > 0
        ? baseCountLabel
          ? `+${totalFlat}`
          : `${totalFlat}`
        : `${totalFlat}`;
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: new Date().toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }),
    label: isCrit ? `${label} (CRÍTICO)` : label,
    formula: `${baseCountLabel}${modStr}${formulaExtras.join('')}`,
    rolls: allRolls,
    modifier: totalFlat,
    total: diceSum + totalFlat,
    detail: `${isCrit ? 'Acerto Crítico (dados dobrados) · ' : ''}${parts.join(' · ')}`,
  };
}

