import { describe, expect, it } from 'vitest';
import { COMPENDIUM } from '../../data';
import type { Character, Spell } from '../../types/dnd2024';
import { createEmptyDraftCharacter } from '../characterFactories';
import { computeCharacter } from '../calculator';
import { computeCharacterResources } from '../resources';
import { getActiveClassChoices, getRuneKnightRunesMaxCount } from '../classChoices';
import { getLanguageRequirements } from '../languages';
import { getRequiredFeatSlots } from '../featRules';
import { LAND_TERRAINS, getAutoGrantedClassAndSubclassSpells } from '../autoSpells';
import { canCharacterLearnSpell } from '../spellAccess';

function makeChar(overrides: Partial<Character>): Character {
  return {
    ...createEmptyDraftCharacter(),
    speciesId: 'humano',
    backgroundId: 'soldado',
    baseAbilities: { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 },
    ...overrides,
  };
}

describe('Legado, Homebrew (D&DU) e Espécies', () => {
  it('limpa o vazamento de OCR em tif-presenca e marca Aasimar como opcional', () => {
    const tiferino = COMPENDIUM.species.find((s) => s.id === 'tiferino');
    const presenca = tiferino?.traits.find((t) => t.id === 'tif-presenca');
    expect(presenca?.description).not.toContain('Weathermay');
    expect(presenca?.description).not.toContain('Ravenloft');

    const aasimar = COMPENDIUM.species.find((s) => s.id === 'aasimar');
    expect(aasimar?.lineageOptional).toBe(true);

    const kalashtar = COMPENDIUM.species.find((s) => s.id === 'efa-kalashtar');
    expect(kalashtar?.extraSkillChoiceCount).toBe(1);
  });

  it('expõe invocações D&DU somente quando dndu-eab está ativo (ou já selecionadas)', () => {
    const chOff = makeChar({ classId: 'bruxo', level: 5, enabledSources: ['phb-2024'] });
    const invOff = getActiveClassChoices(chOff).find((c) => c.def.key === 'bruxo_invocacoes');
    const optsOff = invOff?.def.options(5, chOff) ?? [];
    expect(optsOff.some((o) => o.id.startsWith('dndu-'))).toBe(false);

    const chOn = makeChar({ classId: 'bruxo', level: 5, enabledSources: ['phb-2024', 'dndu-eab'] });
    const invOn = getActiveClassChoices(chOn).find((c) => c.def.key === 'bruxo_invocacoes');
    const optsOn = invOn?.def.options(5, chOn) ?? [];
    expect(optsOn.filter((o) => o.id.startsWith('dndu-')).length).toBe(37);
  });

  it('escala runas do Cavaleiro Rúnico e injeta idioma Gigante, Ferreiro e recursos', () => {
    expect(getRuneKnightRunesMaxCount(3)).toBe(2);
    expect(getRuneKnightRunesMaxCount(7)).toBe(3);
    expect(getRuneKnightRunesMaxCount(10)).toBe(4);
    expect(getRuneKnightRunesMaxCount(15)).toBe(5);

    const ch = makeChar({
      classId: 'guerreiro',
      subclassId: 'tce-cavaleiro-runico',
      level: 7,
      featureChoices: { guerreiro_runico_runas: ['pedra', 'colina', 'fogo'] },
    });
    const comp = computeCharacter(ch);
    expect(comp.resistances).toContain('Venenoso');
    expect(comp.darkvisionFeet).toBeGreaterThanOrEqual(120);
    expect(getLanguageRequirements(ch).autoGranted).toContain('Gigante');
    expect(comp.toolProficiencies.some((t) => t.name === 'Ferramentas de Ferreiro')).toBe(true);

    const res = computeCharacterResources(ch, comp);
    expect(res.some((r) => r.id === 'sub-tce-runico-gigante')).toBe(true);
    expect(res.some((r) => r.id === 'sub-tce-runico-escudo')).toBe(true);
    expect(res.some((r) => r.id === 'sub-tce-runa-pedra')).toBe(true);
  });

  it('concede Estilo de Luta para Bardo Colégio das Espadas no Nv. 3', () => {
    const bardo = COMPENDIUM.classes.find((c) => c.id === 'bardo');
    const slots = getRequiredFeatSlots(undefined, undefined, bardo, 3, [], 'xge-colegio-espadas');
    expect(slots.some((s) => s.slotId === 'class-fs-espadas-3')).toBe(true);
  });

  it('soma bônus de iniciativa de Espadachim (+CAR), Magia de Guerra (+INT) e Sentinelas (+BP)', () => {
    const swash = makeChar({
      classId: 'ladino',
      subclassId: 'xge-espadachim',
      level: 3,
      baseAbilities: { str: 10, dex: 16, con: 10, int: 10, wis: 10, cha: 16 },
    });
    expect(computeCharacter(swash).initiative).toBe(6);

    const war = makeChar({
      classId: 'mago',
      subclassId: 'xge-magia-guerra',
      level: 3,
      baseAbilities: { str: 10, dex: 14, con: 10, int: 18, wis: 10, cha: 10 },
    });
    expect(computeCharacter(war).initiative).toBe(6);

    const watch = makeChar({
      classId: 'paladino',
      subclassId: 'tce-juramento-sentinelas',
      level: 7,
      baseAbilities: { str: 16, dex: 12, con: 14, int: 10, wis: 10, cha: 16 },
    });
    expect(computeCharacter(watch).initiative).toBe(4); // +1 DES + 3 BP
  });

  it('libera lista de Clérigo para Feiticeiro Alma Divina', () => {
    const ch = makeChar({
      classId: 'feiticeiro',
      subclassId: 'xge-alma-divina',
      level: 3,
    });
    const comp = computeCharacter(ch);
    const clericOnlySpell: Spell = {
      id: 'curar-ferimentos',
      name: 'Curar Ferimentos',
      level: 1,
      school: 'Abjuração',
      classIds: ['clerigo', 'druida', 'bardo', 'paladino', 'guardiao'],
      castingTime: '1 ação',
      range: 'Toque',
      components: { v: true, s: true },
      duration: 'Instantânea',
      summary: 'Cura.',
      description: 'Cura.',
      concentration: false,
      ritual: false,
    };
    const res = canCharacterLearnSpell(ch, clericOnlySpell, comp);
    expect(res.allowed).toBe(true);
  });

  it('aplica resistências, CA natural, +1 CA e pools de espécies EFA, Legado e D&DU', () => {
    const warforged = makeChar({
      speciesId: 'efa-forjado-belico',
      classId: 'guerreiro',
      level: 1,
      equippedArmorId: undefined,
    });
    warforged.baseAbilities.dex = 14;
    const wfComp = computeCharacter(warforged);
    expect(wfComp.resistances).toContain('Venenoso');
    expect(wfComp.armorClass).toBe(13); // 10 + 2 DES + 1 Proteção Integrada

    const lizard = makeChar({
      speciesId: 'vgtm-povo-lagarto',
      classId: 'druida',
      level: 1,
      equippedArmorId: undefined,
    });
    lizard.baseAbilities.dex = 14;
    const lzComp = computeCharacter(lizard);
    expect(lzComp.armorClass).toBe(15); // 13 + 2 DES
    expect(computeCharacterResources(lizard, lzComp).some((r) => r.id === 'especie-lagarto-mandibulas')).toBe(true);

    const genasi = makeChar({
      speciesId: 'dndu-genasi',
      lineageId: 'dndu-genasi-tempestade',
      classId: 'guerreiro',
      level: 1,
    });
    const gComp = computeCharacter(genasi);
    expect(gComp.resistances).toContain('Elétrico');
    expect(gComp.resistances).toContain('Trovejante');
    expect(computeCharacterResources(genasi, gComp).some((r) => r.id === 'especie-genasi-detectar')).toBe(true);

    const shifter = makeChar({
      speciesId: 'efa-transmorfo',
      lineageId: 'efa-tra-pele-fera',
      classId: 'guerreiro',
      level: 1,
      equippedArmorId: undefined,
      activeToggles: { 'transmorfo-transformacao': true },
    });
    shifter.baseAbilities.dex = 14;
    expect(computeCharacter(shifter).armorClass).toBe(13);
  });

  it('aplica mecânicas de D&DU: Magia Elemental, O Dragão e terrenos extras do Círculo da Terra', () => {
    expect(LAND_TERRAINS.some((t) => t.id === 'selva')).toBe(true);
    expect(LAND_TERRAINS.some((t) => t.id === 'ceu')).toBe(true);
    expect(LAND_TERRAINS.some((t) => t.id === 'subaquatico')).toBe(true);
    expect(LAND_TERRAINS.some((t) => t.id === 'vulcanico')).toBe(true);

    const elem = makeChar({
      classId: 'feiticeiro',
      subclassId: 'dndu-magia-elemental',
      level: 6,
      baseAbilities: { str: 8, dex: 14, con: 14, int: 10, wis: 10, cha: 16 },
      equippedArmorId: undefined,
      featureChoices: { feiticeiro_elemental_especialidade: ['terra'] },
    });
    const eComp = computeCharacter(elem);
    expect(eComp.armorClass).toBe(15); // 13 + 2 DES
    expect(computeCharacterResources(elem, eComp).find((r) => r.id === 'sub-dndu-elemental-pf-bonus')?.max).toBe(3);

    const drag = makeChar({
      classId: 'bruxo',
      subclassId: 'dndu-o-dragao',
      level: 6,
      featureChoices: { bruxo_dragao_linhagem: ['azul'] },
    });
    const dComp = computeCharacter(drag);
    expect(dComp.resistances).toContain('Elétrico');
    expect(computeCharacterResources(drag, dComp).find((r) => r.id === 'sub-dndu-dragao-sopro')?.max).toBe(4); // 1 + floor(6/2)

    const genasiAuto = getAutoGrantedClassAndSubclassSpells(
      makeChar({ speciesId: 'vgtm-tritao', classId: 'guerreiro', level: 5 }),
      [
        { id: 'nevoa', name: 'Névoa Obscurecente', level: 1, school: 'Invocação', classIds: ['mago'], castingTime: '1 ação', range: '36 m', components: { v: true, s: true }, duration: '1 h', summary: '', description: '', concentration: true, ritual: false },
        { id: 'lufada', name: 'Lufada de Vento', level: 2, school: 'Evocação', classIds: ['mago'], castingTime: '1 ação', range: 'Pessoal', components: { v: true, s: true, m: 'uma semente de leguminosa' }, duration: '1 min', summary: '', description: '', concentration: true, ritual: false },
        { id: 'muralha', name: 'Muralha de Água', level: 3, school: 'Evocação', classIds: ['mago'], castingTime: '1 ação', range: '18 m', components: { v: true, s: true, m: 'uma gota de água' }, duration: '10 min', summary: '', description: '', concentration: true, ritual: false },
      ]
    );
    expect(genasiAuto.map((a) => a.spell.name)).toEqual(['Névoa Obscurecente', 'Lufada de Vento', 'Muralha de Água']);
  });
});
