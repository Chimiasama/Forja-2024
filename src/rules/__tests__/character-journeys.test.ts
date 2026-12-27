import { describe, expect, it } from 'vitest';
import { COMPENDIUM } from '../../data';
import { SPELLS } from '../../data/spells';
import { computeCharacter, createBlankCharacter } from '../calculator';
import { normalizeCharacter } from '../sanitize';
import { getAutoGrantedClassAndSubclassSpells } from '../autoSpells';
import { buildGrimoireGroups } from '../../utils/pdf/grimoirePages';
import { Character } from '../../types/dnd2024';

function buildCharacter(overrides: Partial<Character>): Character {
  const base = createBlankCharacter();
  const merged: Character = {
    ...base,
    ...overrides,
    multiclass: overrides.multiclass ?? [
      {
        classId: overrides.classId ?? base.classId,
        level: overrides.level ?? base.level,
        subclassId: overrides.subclassId,
      },
    ],
    levelClassOrder:
      overrides.levelClassOrder ??
      Array.from({ length: overrides.level ?? base.level }, () => overrides.classId ?? base.classId),
  };
  return normalizeCharacter(merged);
}

describe('Jornadas humanas de criação e evolução de personagem', () => {
  it('inicia personagem novo sem perícias de classe ou espécie pré-selecionadas', () => {
    const blank = createBlankCharacter();
    expect(blank.classSkillChoices).toEqual([]);
    expect(blank.speciesSkillChoices).toEqual([]);
  });

  it('preserva a classe escolhida (Feiticeiro, Mago, Artífice) ao salvar/retomar rascunho', () => {
    for (const classId of ['feiticeiro', 'mago', 'artifice', 'bardo', 'paladino']) {
      const draft = buildCharacter({
        name: `Rascunho ${classId}`,
        classId,
        level: 1,
        isDraft: true,
      });
      const reloaded = normalizeCharacter(JSON.parse(JSON.stringify(draft)) as Character);
      expect(reloaded.classId).toBe(classId);
      expect(reloaded.isDraft).toBe(true);
    }
  });

  it('Clérigo Aasimar + Acólito mantém Luz racial, talento de origem e magias de classe', () => {
    const ch = buildCharacter({
      name: 'Valen Sol',
      speciesId: 'aasimar',
      backgroundId: 'acolito',
      classId: 'clerigo',
      level: 3,
      subclassId: 'fr25-dominio-conhecimento',
      baseAbilities: { str: 10, dex: 12, con: 14, int: 13, wis: 15, cha: 14 },
      backgroundAbilities: { mode: '2-1', plusTwo: 'wis', plusOne: 'con' },
    });
    const comp = computeCharacter(ch);
    expect(comp.spellcasting.hasSpellcasting).toBe(true);
    const auto = getAutoGrantedClassAndSubclassSpells(ch, SPELLS);
    const autoNames = auto.map((a) => a.spell.name);
    expect(autoNames).toContain('Luz');
    expect(autoNames).toContain('Comando');
    expect(autoNames).toContain('Detectar Magia');
    expect(autoNames).toContain('Espinho Mental');
    expect(autoNames).toContain('Identificar');
  });

  it('Feiticeiro Elfo + Guia mantém conjuração de Feiticeiro junto com magias raciais', () => {
    const ch = buildCharacter({
      name: 'Lyra Vento',
      speciesId: 'elfo',
      lineageId: 'alto-elfo',
      backgroundId: 'guia',
      classId: 'feiticeiro',
      level: 5,
      subclassId: 'fr25-feiticaria-fogo-magico',
      baseAbilities: { str: 8, dex: 14, con: 14, int: 10, wis: 12, cha: 15 },
      backgroundAbilities: { mode: '2-1', plusTwo: 'cha', plusOne: 'con' },
    });
    const comp = computeCharacter(ch);
    expect(comp.spellcasting.hasSpellcasting).toBe(true);
    expect(comp.spellcasting.maxCantrips).toBeGreaterThanOrEqual(4);
    expect(comp.spellcasting.slots[3]).toBeGreaterThanOrEqual(1);

    const autoNames = getAutoGrantedClassAndSubclassSpells(ch, SPELLS).map((a) => a.spell.name);
    expect(autoNames).toContain('Curar Ferimentos');
    expect(autoNames).toContain('Raio Ardente');
    expect(autoNames).toContain('Aura de Vitalidade');
    expect(autoNames).toContain('Dissipar Magia');
  });

  it('Artífice (EFA) Armeiro + Herdeiro da Casa Lyrandar funciona ponta a ponta', () => {
    const ch = buildCharacter({
      name: 'Bram Forjavento',
      speciesId: 'gnomo',
      backgroundId: 'efa-herdeiro-lyrandar',
      classId: 'artifice',
      level: 5,
      subclassId: 'efa-armeiro',
      featSelections: [
        {
          slotId: 'bg-origin',
          sourceLabel: 'Antecedente (Herdeiro da Casa Lyrandar)',
          levelAcquired: 1,
          allowedCategories: ['Origem'],
          featId: 'efa-marca-tempestade',
        },
      ],
      baseAbilities: { str: 10, dex: 12, con: 14, int: 15, wis: 13, cha: 10 },
      backgroundAbilities: { mode: '2-1', plusTwo: 'int', plusOne: 'con' },
    });
    const comp = computeCharacter(ch);
    expect(ch.classId).toBe('artifice');
    expect(comp.spellcasting.hasSpellcasting).toBe(true);
    expect(comp.activeFeats.some((f) => f.id === 'efa-marca-tempestade')).toBe(true);
  });

  it('Subclasses FR 25 restantes concedem magias automáticas no nível correto', () => {
    const bardoLua = buildCharacter({
      classId: 'bardo',
      level: 6,
      subclassId: 'fr25-colegio-lua',
    });
    expect(getAutoGrantedClassAndSubclassSpells(bardoLua, SPELLS).map((a) => a.spell.name)).toContain(
      'Raio Lunar'
    );

    const paladinoGenio = buildCharacter({
      classId: 'paladino',
      level: 17,
      subclassId: 'fr25-juramento-genios-nobres',
    });
    const palNames = getAutoGrantedClassAndSubclassSpells(paladinoGenio, SPELLS).map((a) => a.spell.name);
    expect(palNames).toContain('Orbe Cromático');
    expect(palNames).toContain('Destruição Banidora');

    const guardiaoInverno = buildCharacter({
      classId: 'guardiao',
      level: 17,
      subclassId: 'fr25-andarilho-inverno',
    });
    const guaNames = getAutoGrantedClassAndSubclassSpells(guardiaoInverno, SPELLS).map((a) => a.spell.name);
    expect(guaNames).toContain('Faca de Gelo');
    expect(guaNames).toContain('Cone de Frio');
  });

  it('buildGrimoireGroups ordena alfabeticamente por círculo e preserva texto completo e material', () => {
    const orbe = SPELLS.find((s) => s.id === 'orbe-cromatico')!;
    const ch = buildCharacter({
      classId: 'mago',
      level: 3,
      selectedCantripIds: ['luz', 'prestidigitacao'],
      preparedSpellIds: [orbe.id, 'armadura-arcana'],
    });
    const comp = computeCharacter(ch);
    const groups = buildGrimoireGroups(ch, comp, true, SPELLS);

    expect(groups.length).toBeGreaterThanOrEqual(2);
    expect(groups[0].circle).toBe(0);
    const circle1 = groups.find((g) => g.circle === 1)!;
    expect(circle1).toBeDefined();
    // Ordem alfabética em pt-BR
    const sorted = [...circle1.spells].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
    expect(circle1.spells.map((s) => s.id)).toEqual(sorted.map((s) => s.id));

    const foundOrbe = circle1.spells.find((s) => s.id === orbe.id)!;
    expect(foundOrbe.components.m).toMatch(/50/);
    expect(foundOrbe.description).toBe(orbe.description);
  });

  it('todas as subclasses e antecedentes FR 25, D&DU e AU 26 são encontrados pelo compêndio', () => {
    expect(COMPENDIUM.classes.find((c) => c.id === 'bardo')?.subclasses.some((s) => s.id === 'fr25-colegio-lua')).toBe(true);
    expect(COMPENDIUM.classes.find((c) => c.id === 'barbaro')?.subclasses.some((s) => s.id === 'dndu-traz-tremor')).toBe(true);
    expect(COMPENDIUM.classes.find((c) => c.id === 'mago')?.subclasses.some((s) => s.id === 'au-necromante')).toBe(true);
    expect(COMPENDIUM.backgrounds.some((b) => b.id === 'efa-herdeiro-sivis')).toBe(true);
    expect(COMPENDIUM.backgrounds.some((b) => b.id === 'fr25-harpista')).toBe(true);
  });

  it('Guardião com SAB 14 e Eremita (+2 SAB, +1 CON) chega exatamente em SAB 16 (+3)', () => {
    const ch = buildCharacter({
      classId: 'guardiao',
      backgroundId: 'eremita',
      baseAbilities: { str: 10, dex: 15, con: 13, int: 8, wis: 14, cha: 12 },
      backgroundAbilities: { mode: '2-1', plusTwo: 'wis', plusOne: 'con' },
    });
    const comp = computeCharacter(ch);
    expect(comp.abilityBreakdown.wis.base).toBe(14);
    expect(comp.abilityBreakdown.wis.background).toBe(2);
    expect(comp.abilities.wis).toBe(16);
    expect(comp.abilityModifiers.wis).toBe(3);
    expect(comp.abilities.con).toBe(14);
    expect(comp.abilityModifiers.con).toBe(2);
  });
});
