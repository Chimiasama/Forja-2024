import { Character, CreatureStatBlock } from '../types/dnd2024';
import { COMPENDIUM } from '../data';
import { getEffectiveClassEntries } from './multiclass';

export interface WildShapeRules {
  eligible: boolean;
  isMoonDruid: boolean;
  knownFormsMax: number;
  maxCr: number;
  canSwim: boolean;
  canFly: boolean;
  druidLevel: number;
}

/**
 * Regras oficiais de Forma Selvagem do Druida (D&D 2024):
 * - Formas conhecidas: 4 (Nv. 2) → 6 (Nv. 4) → 8 (Nv. 8)
 * - ND máximo padrão: 1/4 (Nv. 2) → 1/2 (Nv. 4) → 1 (Nv. 8)
 * - Círculo da Lua: ND máximo = floor(nível / 3) (mínimo 1 no Nv. 3)
 * - Voo desbloqueia no Nv. 8 de Druida; Natação no Nv. 2/4 (livre em 2024).
 */
export function getWildShapeRules(character: Character): WildShapeRules {
  const entries = getEffectiveClassEntries(character);
  const druid = entries.find((e) => e.classId === 'druida');
  const lvl = druid?.level ?? 0;
  const isMoonDruid = druid?.subclassId === 'circulo-da-lua';
  if (lvl < 2) {
    return {
      eligible: false,
      isMoonDruid: false,
      knownFormsMax: 0,
      maxCr: 0,
      canSwim: false,
      canFly: false,
      druidLevel: lvl,
    };
  }
  const knownFormsMax = lvl >= 8 ? 8 : lvl >= 4 ? 6 : 4;
  const baseMaxCr = lvl >= 8 ? 1 : lvl >= 4 ? 0.5 : 0.25;
  const moonMaxCr = lvl >= 3 ? Math.max(1, Math.floor(lvl / 3)) : baseMaxCr;
  return {
    eligible: true,
    isMoonDruid,
    knownFormsMax,
    maxCr: isMoonDruid ? Math.max(baseMaxCr, moonMaxCr) : baseMaxCr,
    canSwim: true,
    canFly: lvl >= 8,
    druidLevel: lvl,
  };
}

export function getEligibleWildShapeCreatures(character: Character): CreatureStatBlock[] {
  const rules = getWildShapeRules(character);
  if (!rules.eligible) return [];
  return COMPENDIUM.creatures.filter((c) => {
    if (c.creatureType !== 'Fera') return false;
    if (c.crNumeric > rules.maxCr) return false;
    if (c.hasFly && !rules.canFly) return false;
    return true;
  });
}

export interface CompanionTemplate {
  id: string;
  name: string;
  sourceLabel: string;
  size: string;
  creatureType: string;
  ac: number;
  hp: number;
  speed: string;
  attackBonus: number;
  damageNote: string;
  summary: string;
}

/**
 * Gera fichas dinâmicas de companheiros oficiais escaladas pelo nível/BP/atributo
 * do personagem (Defensor de Aço, Fera Primal, Companheiro Vestígio, Familiar, Montaria).
 */
export function getAvailableCompanions(
  character: Character,
  proficiencyBonus: number,
  abilityModifiers: Record<'str' | 'dex' | 'con' | 'int' | 'wis' | 'cha', number>
): CompanionTemplate[] {
  const entries = getEffectiveClassEntries(character);
  const out: CompanionTemplate[] = [];

  const artificer = entries.find((e) => e.classId === 'artifice');
  if (artificer && artificer.subclassId === 'artifice-batalhador' && artificer.level >= 3) {
    const intMod = abilityModifiers.int;
    out.push({
      id: 'defensor-de-aco',
      name: 'Defensor de Aço',
      sourceLabel: 'Artífice — Batalhador',
      size: 'Médio',
      creatureType: 'Constructo',
      ac: 15,
      hp: 2 + intMod + 5 * artificer.level,
      speed: '12 m',
      attackBonus: proficiencyBonus + intMod,
      damageNote: `1d8 + ${proficiencyBonus} Energético (Pancada de Energia)`,
      summary: 'Ação Bônus p/ comandar; Reação Defletir Ataque impõe Desvantagem a até 1,5 m.',
    });
  }

  const ranger = entries.find((e) => e.classId === 'guardiao');
  if (ranger && ranger.subclassId === 'senhor-das-feras' && ranger.level >= 3) {
    const wisMod = abilityModifiers.wis;
    out.push(
      {
        id: 'fera-primal-terra',
        name: 'Fera da Terra',
        sourceLabel: 'Guardião — Senhor das Feras',
        size: 'Médio',
        creatureType: 'Fera',
        ac: 13 + wisMod,
        hp: 5 + 5 * ranger.level,
        speed: '12 m, Escalada 12 m',
        attackBonus: proficiencyBonus + wisMod,
        damageNote: `1d8 + 2 + ${wisMod} (pode derrubar se avançou 6 m)`,
        summary: 'Investida terrestre versátil.',
      },
      {
        id: 'fera-primal-ceu',
        name: 'Fera do Céu',
        sourceLabel: 'Guardião — Senhor das Feras',
        size: 'Pequeno',
        creatureType: 'Fera',
        ac: 13 + wisMod,
        hp: 4 + 4 * ranger.level,
        speed: '3 m, Voo 18 m',
        attackBonus: proficiencyBonus + wisMod,
        damageNote: `1d4 + 3 + ${wisMod} Cortante`,
        summary: 'Sobrevôo (não provoca Ataque de Oportunidade ao voar).',
      },
      {
        id: 'fera-primal-mar',
        name: 'Fera do Mar',
        sourceLabel: 'Guardião — Senhor das Feras',
        size: 'Médio',
        creatureType: 'Fera',
        ac: 13 + wisMod,
        hp: 5 + 5 * ranger.level,
        speed: '1,5 m, Natação 18 m',
        attackBonus: proficiencyBonus + wisMod,
        damageNote: `1d6 + 2 + ${wisMod} (Agarra ao acertar)`,
        summary: 'Anfíbia e especialista em agarrar alvos.',
      }
    );
  }

  if (ranger && ranger.subclassId === 'fr25-guardiao-vestigios' && ranger.level >= 3) {
    const wisMod = abilityModifiers.wis;
    out.push({
      id: 'companheiro-vestigio',
      name: 'Companheiro Vestígio',
      sourceLabel: 'Guardião — Guardião dos Vestígios (FR 25)',
      size: 'Pequeno ou Médio',
      creatureType: 'Monstruosidade',
      ac: 13 + wisMod,
      hp: 5 + 5 * ranger.level,
      speed: '9 m (adapta-se à forma)',
      attackBonus: proficiencyBonus + wisMod,
      damageNote: `1d6 + 2 + ${wisMod} Energético`,
      summary: 'Acompanha e protege você com sentidos aguçados e forma mutável.',
    });
  }

  const paladin = entries.find((e) => e.classId === 'paladino');
  if (paladin && paladin.level >= 5) {
    const slotLvl = paladin.level >= 13 ? 4 : paladin.level >= 9 ? 3 : 2;
    out.push({
      id: 'montaria-sobrenatural',
      name: 'Montaria Sobrenatural',
      sourceLabel: `Paladino (Nv. ${paladin.level} · espaço ${slotLvl}º)`,
      size: 'Grande',
      creatureType: 'Celestial, Feérico ou Ínfero',
      ac: 10 + slotLvl,
      hp: 5 + 10 * slotLvl,
      speed: slotLvl >= 4 ? '18 m, Voo 18 m' : '18 m',
      attackBonus: proficiencyBonus + abilityModifiers.cha,
      damageNote: `1d8 + ${slotLvl} (ataque radiante/necrótico/psíquico)`,
      summary: 'Invocada por Convocar Montaria (1× grátis por Descanso Longo).',
    });
  }

  return out;
}
