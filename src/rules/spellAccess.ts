import { Character, ComputedCharacter, Spell } from '../types/dnd2024';
import { COMPENDIUM } from '../data';
import {
  FULL_CASTER_SLOTS,
  getRequiredFeatSlots,
  getSpellSlotsForClass,
} from './calculator';
import { getEffectiveClassEntries, getThirdCasterInfo } from './multiclass';
import { hasClassChoice } from './classChoices';

export interface ThirdCasterProgression {
  classId: 'mago' | 'feiticeiro';
  ability: 'int' | 'wis';
  cantrips: number;
  prepared: number;
  slots: Record<number, number>;
}

/**
 * Progressão oficial de conjurador de 1/3 (Cavaleiro Místico e Trapaceiro Arcano — D&D 2024).
 */
export function getThirdCasterTable(
  subclassId: string | undefined,
  classLevel: number
): ThirdCasterProgression | null {
  const info = getThirdCasterInfo(subclassId, classLevel);
  if (!info) return null;
  return {
    classId: info.classId,
    ability: info.ability,
    cantrips: info.cantrips,
    prepared: info.prepared,
    slots: { ...(FULL_CASTER_SLOTS[info.effectiveLevel] ?? {}) },
  };
}

function getMaxSlotLevel(slots: Record<number, number> | undefined): number {
  if (!slots) return 0;
  let maxLvl = 0;
  for (const [k, count] of Object.entries(slots)) {
    const num = Number(k);
    if (count > 0 && num > maxLvl) maxLvl = num;
  }
  return maxLvl;
}

function normalizeSpellName(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export interface SpellAccessResult {
  allowed: boolean;
  sources: string[];
  reason?: string;
}

/**
 * Determina se o personagem pode aprender (truque) ou preparar (círculo 1+) uma magia,
 * considerando classes (incluindo multiclasse), subclasses conjuradoras (Cavaleiro Místico
 * e Trapaceiro Arcano), talentos ativos e magias de espécie/linhagem.
 */
export function canCharacterLearnSpell(
  character: Character,
  spell: Spell,
  computed?: ComputedCharacter
): SpellAccessResult {
  const sources: string[] = [];
  const reasons: string[] = [];

  const entries = getEffectiveClassEntries(character);
  const resolvedEntries = entries
    .map((e) => {
      const cls = COMPENDIUM.classes.find((c) => c.id === e.classId);
      return cls ? { ...e, cls } : null;
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const species = COMPENDIUM.species.find((s) => s.id === character.speciesId);
  const background = COMPENDIUM.backgrounds.find((b) => b.id === character.backgroundId);
  const primaryEntry = resolvedEntries[0];
  const validSlotIds = new Set(
    getRequiredFeatSlots(
      species,
      background,
      primaryEntry?.cls,
      primaryEntry?.level ?? character.level,
      resolvedEntries.slice(1).map((e) => ({ cls: e.cls, level: e.level }))
    ).map((s) => s.slotId)
  );

  // Maior círculo disponível via espaços combinados ou pacto (usando computed quando disponível)
  const combinedMaxSlot = computed
    ? Math.max(
        getMaxSlotLevel(computed.spellcasting.baseSlots),
        getMaxSlotLevel(computed.spellcasting.pactSlots),
        getMaxSlotLevel(computed.spellcasting.slots)
      )
    : 0;

  let hasAnyClassCasting = false;

  // 1) Classes conjuradoras (inclui multiclasse e Segredos Mágicos do Bardo Nv. 10+)
  for (const e of resolvedEntries) {
    if (!e.cls.spellcasting) continue;
    hasAnyClassCasting = true;
    const isBardSecrets = e.cls.id === 'bardo' && e.level >= 10 && spell.level >= 1;
    const isDivineSoul = e.cls.id === 'feiticeiro' && e.subclassId === 'xge-alma-divina' && e.level >= 3;
    const isOnList = isBardSecrets
      ? ['bardo', 'clerigo', 'druida', 'mago'].some((cid) => spell.classIds.includes(cid))
      : isDivineSoul
        ? spell.classIds.includes('feiticeiro') || spell.classIds.includes('clerigo')
        : spell.classIds.includes(e.cls.id);
    if (!isOnList) continue;

    if (spell.level === 0) {
      const row = e.cls.progression
        .filter((r) => r.level <= e.level)
        .sort((a, b) => b.level - a.level)[0];
      if ((row?.cantripsKnown ?? 0) > 0) {
        sources.push(`Classe: ${e.cls.name}`);
      } else {
        reasons.push(`${e.cls.name} (Nv. ${e.level}) não aprende truques`);
      }
    } else {
      const classSlots = getSpellSlotsForClass(e.cls, e.level);
      const classMax = Math.max(
        getMaxSlotLevel(classSlots),
        // Em D&D 2024, prepara-se magias pelos espaços DA PRÓPRIA classe (não pelo nível combinado)
        0
      );
      if (spell.level <= classMax) {
        sources.push(`Classe: ${e.cls.name}`);
      } else if (classMax > 0) {
        reasons.push(`${e.cls.name} Nv. ${e.level} prepara até ${classMax}º círculo`);
      } else {
        reasons.push(`${e.cls.name} Nv. ${e.level} ainda não tem espaços de ${spell.level}º círculo`);
      }
    }
  }

  // 2) Subclasses conjuradoras (1/3 conjuradores: Cavaleiro Místico e Trapaceiro Arcano)
  for (const e of resolvedEntries) {
    const third = getThirdCasterTable(e.subclassId, e.level);
    if (!third) continue;
    hasAnyClassCasting = true;
    const subclass = e.cls.subclasses.find((sc) => sc.id === e.subclassId);
    const subLabel = subclass?.name ?? e.subclassId;

    if (!spell.classIds.includes(third.classId)) continue;
    if (spell.level === 0) {
      sources.push(`Subclasse: ${subLabel}`);
    } else {
      const maxThird = getMaxSlotLevel(third.slots);
      if (spell.level <= maxThird) {
        sources.push(`Subclasse: ${subLabel}`);
      } else {
        reasons.push(`${subLabel} Nv. ${e.level} prepara até ${maxThird}º círculo`);
      }
    }
  }

  // 2b) Estilos alternativos: Combatente Druídico (Guardião) e Combatente Abençoado (Paladino)
  if (
    spell.level === 0 &&
    spell.classIds.includes('druida') &&
    hasClassChoice(character, 'guardiao_estilo_alternativo', 'combatente_druidico') &&
    resolvedEntries.some((e) => e.cls.id === 'guardiao' && e.level >= 2)
  ) {
    sources.push('Estilo: Combatente Druídico (Guardião)');
  }
  if (
    spell.level === 0 &&
    spell.classIds.includes('clerigo') &&
    hasClassChoice(character, 'paladino_estilo_alternativo', 'combatente_abencoado') &&
    resolvedEntries.some((e) => e.cls.id === 'paladino' && e.level >= 2)
  ) {
    sources.push('Estilo: Combatente Abençoado (Paladino)');
  }

  // 3) Talentos ativos que concedem magias
  const spellNorm = normalizeSpellName(spell.name);
  for (const sel of character.featSelections ?? []) {
    if (!validSlotIds.has(sel.slotId) || sel.isAsi || !sel.featId) continue;
    switch (sel.featId) {
      case 'iniciado-em-magia-clerigo':
        if (spell.classIds.includes('clerigo') && spell.level <= 1) {
          sources.push('Talento: Iniciado em Magia (Clérigo)');
        }
        break;
      case 'iniciado-em-magia-druida':
        if (spell.classIds.includes('druida') && spell.level <= 1) {
          sources.push('Talento: Iniciado em Magia (Druida)');
        }
        break;
      case 'iniciado-em-magia-mago':
        if (spell.classIds.includes('mago') && spell.level <= 1) {
          sources.push('Talento: Iniciado em Magia (Mago)');
        }
        break;
      case 'conjurador-ritualista':
        if (spell.level === 1 && spell.ritual) {
          sources.push('Talento: Conjurador Ritualista');
        }
        break;
      case 'tocado-pela-sombra':
        if (
          spell.id === 'invisibilidade' ||
          (spell.level === 1 && (spell.school === 'Ilusão' || spell.school === 'Necromancia'))
        ) {
          sources.push('Talento: Tocado pela Sombra');
        }
        break;
      case 'tocado-pelas-fadas':
        if (
          spell.id === 'passo-nebuloso' ||
          (spell.level === 1 && (spell.school === 'Adivinhação' || spell.school === 'Encantamento'))
        ) {
          sources.push('Talento: Tocado pelas Fadas');
        }
        break;
      case 'telecinetico':
        if (spell.id === 'maos-magicas') {
          sources.push('Talento: Telecinético');
        }
        break;
      case 'telepatico':
        if (spell.id === 'detectar-pensamentos') {
          sources.push('Talento: Telepático');
        }
        break;
      default:
        break;
    }
  }

  // 4) Espécie / Linhagem
  const lineage = species?.lineages?.find((l) => l.id === character.lineageId);
  if (lineage?.spellsByLevel) {
    for (const entry of lineage.spellsByLevel) {
      if (character.level < entry.level) continue;
      if (normalizeSpellName(entry.name) === spellNorm) {
        sources.push(`Linhagem: ${lineage.name}`);
      }
    }
    // Alto Elfo: pode trocar Prestidigitação Arcana por qualquer truque de Mago no Descanso Longo
    if (lineage.id === 'alto-elfo' && spell.level === 0 && spell.classIds.includes('mago')) {
      sources.push('Linhagem: Alto Elfo (truque de Mago)');
    }
    // Elfo Luminoso (D&DU): escolhe truque de luz/radiante
    if (lineage.id === 'dndu-elfo-luminoso' && spell.level === 0 && spell.classIds.includes('clerigo')) {
      sources.push('Linhagem: Elfo Luminoso (truque)');
    }
    // Genasi do Lodo (D&DU): escolhe truque elemental/veneno/ácido
    if (lineage.id === 'dndu-genasi-lodo' && spell.level === 0 && (spell.classIds.includes('druida') || spell.classIds.includes('mago'))) {
      sources.push('Linhagem: Genasi do Lodo (truque)');
    }
  }
  // Khoravar (EFA): Dádiva Feérica — qualquer truque de Clérigo, Druida ou Mago
  if (
    species?.id === 'efa-khoravar' &&
    spell.level === 0 &&
    ['clerigo', 'druida', 'mago'].some((cid) => spell.classIds.includes(cid))
  ) {
    sources.push('Espécie: Khoravar (Dádiva Feérica)');
  }

  if (sources.length > 0) {
    return { allowed: true, sources: Array.from(new Set(sources)) };
  }

  if (reasons.length > 0) {
    return { allowed: false, sources: [], reason: reasons[0] };
  }

  if (!hasAnyClassCasting) {
    return {
      allowed: false,
      sources: [],
      reason: 'Sem acesso por classe, subclasse, talento ou espécie',
    };
  }

  const allowedLists = spell.classIds
    .map((id) => COMPENDIUM.spellRules.classLabels[id] ?? id)
    .join(', ');
  const fallback =
    spell.level > 0 && combinedMaxSlot > 0 && spell.level > combinedMaxSlot
      ? `Círculo ${spell.level}º acima do seu máximo (${combinedMaxSlot}º)`
      : `Fora da lista disponível (${allowedLists})`;

  return {
    allowed: false,
    sources: [],
    reason: fallback,
  };
}
