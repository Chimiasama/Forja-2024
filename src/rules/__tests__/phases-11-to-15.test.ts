import { describe, expect, it } from 'vitest';
import { COMPENDIUM } from '../../data';
import type { Character, Spell } from '../../types/dnd2024';
import { createEmptyDraftCharacter } from '../characterFactories';
import { computeCharacter } from '../calculator';
import { computeCharacterResources } from '../resources';
import { isFeatEligible } from '../featRules';
import { getLanguageRequirements } from '../languages';
import { getBackgroundDuplicateSkills, getBackgroundToolChoiceSpec, getResolvedBackgroundTools } from '../backgroundChoices';
import { getAvailableCompanions, getEligibleWildShapeCreatures, getWildShapeRules } from '../companions';
import { getScalableSummonStats, getSpellMaterialInfo, getWizardGrimoireCopyCost } from '../spellMeta';
import { getAutoGrantedClassAndSubclassSpells } from '../autoSpells';

function makeChar(overrides: Partial<Character>): Character {
  return {
    ...createEmptyDraftCharacter(),
    speciesId: 'humano',
    backgroundId: 'soldado',
    baseAbilities: { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 },
    ...overrides,
  };
}

describe('Fases 11 a 15 — Talentos, Antecedentes, Criaturas, Equipamentos e Magias', () => {
  it('valida pré-requisitos de espécie, talento prévio e conjurador 1/3 em isFeatEligible', () => {
    const dragonFeat = COMPENDIUM.feats.find((f) => f.id === 'xge-couro-draconico')!;
    const human = makeChar({ speciesId: 'humano' });
    expect(isFeatEligible(dragonFeat, human, human.baseAbilities, undefined).eligible).toBe(false);
    const dragonborn = makeChar({ speciesId: 'draconato' });
    expect(isFeatEligible(dragonFeat, dragonborn, dragonborn.baseAbilities, undefined).eligible).toBe(true);

    const greaterMark = COMPENDIUM.feats.find((f) => f.id === 'efa-marca-maior-cura')!;
    expect(isFeatEligible(greaterMark, human, human.baseAbilities, undefined).eligible).toBe(false);
    const withMinor = makeChar({
      level: 4,
      featSelections: [
        { slotId: 'bg-origin', sourceLabel: 'Bg', levelAcquired: 1, allowedCategories: ['Origem'], featId: 'efa-marca-cura' },
      ],
    });
    expect(isFeatEligible(greaterMark, withMinor, withMinor.baseAbilities, undefined).eligible).toBe(true);

    const warCaster = COMPENDIUM.feats.find((f) => f.id === 'conjurador-de-guerra')!;
    const fighter = COMPENDIUM.classes.find((c) => c.id === 'guerreiro')!;
    const ek = makeChar({ classId: 'guerreiro', subclassId: 'cavaleiro-mistico', level: 4 });
    expect(
      isFeatEligible(warCaster, ek, { ...ek.baseAbilities, str: 14 }, fighter, [
        { cls: fighter, level: 4, subclassId: 'cavaleiro-mistico' },
      ]).eligible
    ).toBe(true);
  });

  it('aplica resistências, CA natural, idiomas, magias e pools de talentos', () => {
    const ch = makeChar({
      speciesId: 'draconato',
      classId: 'guerreiro',
      level: 8,
      baseAbilities: { str: 14, dex: 16, con: 14, int: 10, wis: 10, cha: 10 },
      featSelections: [
        { slotId: 'bg-origin', sourceLabel: 'Bg', levelAcquired: 1, allowedCategories: ['Origem'], featId: 'efa-marca-tempestade' },
        { slotId: 'class-asi-4', sourceLabel: 'Nv. 4', levelAcquired: 4, allowedCategories: ['Geral'], featId: 'xge-couro-draconico' },
        { slotId: 'class-asi-6', sourceLabel: 'Nv. 6', levelAcquired: 6, allowedCategories: ['Geral'], featId: 'chef' },
        { slotId: 'class-asi-8', sourceLabel: 'Nv. 8', levelAcquired: 8, allowedCategories: ['Geral'], featId: 'tce-adepto-metamagia' },
      ],
    });
    const comp = computeCharacter(ch);
    expect(comp.resistances).toContain('Elétrico');
    expect(comp.armorClass).toBe(16); // Couro Dracônico 13 + 3 DES
    expect(comp.armorClassAlternatives?.length).toBeGreaterThanOrEqual(1);

    const res = computeCharacterResources(ch, comp);
    expect(res.some((r) => r.id === 'talento-chef-guloseimas')).toBe(true);
    expect(res.some((r) => r.id === 'talento-adepto-metamagia-pf' && r.max === 2)).toBe(true);
    expect(res.some((r) => r.id === 'talento-efa-marca-tempestade')).toBe(true);

    const auto = getAutoGrantedClassAndSubclassSpells(ch, [
      { id: 'lufada', name: 'Lufada', level: 0, school: 'Transmutação', classIds: ['mago'], castingTime: '1 ação', range: '9 m', components: { v: true, s: true }, duration: 'Instantânea', summary: '', description: '', concentration: false, ritual: false },
    ]);
    expect(auto.some((a) => a.spell.name === 'Lufada')).toBe(true);
  });

  it('estrutura antecedentes SCAG/D&DU com idiomas fora de toolProficiency e detecta perícia duplicada', () => {
    const scagGuard = COMPENDIUM.backgrounds.find((b) => b.id === 'scag-guarda-cidade')!;
    expect(scagGuard.extraLanguageChoiceCount).toBe(2);
    expect(scagGuard.toolProficiency.toLowerCase()).not.toContain('idioma');

    const planar = COMPENDIUM.backgrounds.find((b) => b.id === 'dndu-viajante-planar')!;
    expect(planar.extraLanguageChoiceCount).toBe(2);
    expect(planar.extraLanguageOptions?.length).toBe(6);

    const ch = makeChar({
      backgroundId: 'scag-guarda-cidade',
      classId: 'guerreiro',
      classSkillChoices: ['athletics'],
    });
    expect(getLanguageRequirements(ch).extraChoices).toBe(4); // 2 padrão + 2 antecedente
    expect(getBackgroundDuplicateSkills(ch)).toContain('athletics');

    const artisan = COMPENDIUM.backgrounds.find((b) => b.id === 'artesao')!;
    expect(getBackgroundToolChoiceSpec(artisan)?.type).toBe('artisan');
    expect(
      getResolvedBackgroundTools(makeChar({ backgroundId: 'artesao', backgroundToolChoice: 'Ferramentas de Ferreiro' }))
    ).toContain('Ferramentas de Ferreiro');
  });

  it('normaliza Zumbi, adiciona Feras ND 2/3/5/6 para Círculo da Lua e escala companheiros', () => {
    const zumbi = COMPENDIUM.creatures.find((c) => c.id === 'zumbi');
    expect(zumbi?.creatureType).toBe('Morto-Vivo');

    const moon18 = makeChar({ classId: 'druida', subclassId: 'circulo-da-lua', level: 18 });
    const rules = getWildShapeRules(moon18);
    expect(rules.maxCr).toBe(6);
    expect(rules.knownFormsMax).toBe(8);
    const eligible = getEligibleWildShapeCreatures(moon18);
    expect(eligible.some((c) => c.crNumeric === 2)).toBe(true);
    expect(eligible.some((c) => c.crNumeric === 3)).toBe(true);
    expect(eligible.some((c) => c.crNumeric === 5)).toBe(true);
    expect(eligible.some((c) => c.crNumeric === 6)).toBe(true);

    const art = makeChar({ classId: 'artifice', subclassId: 'artifice-batalhador', level: 5 });
    const comps = getAvailableCompanions(art, 3, { str: 0, dex: 1, con: 2, int: 4, wis: 0, cha: 0 });
    expect(comps.some((c) => c.id === 'defensor-de-aco' && c.hp === 31)).toBe(true); // 2 + 4 + 25
  });

  it('aplica empunhadura Versátil 2M, alerta de Estilo de Luta duplicado e Força insuficiente em armadura pesada', () => {
    const ch = makeChar({
      classId: 'guerreiro',
      level: 4,
      baseAbilities: { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 },
      equippedWeaponIds: ['espada-longa'],
      equippedArmorId: 'armadura-de-placas',
      versatileTwoHanded: { 'espada-longa': true },
      featSelections: [
        { slotId: 'class-fs-1', sourceLabel: 'FS1', levelAcquired: 1, allowedCategories: ['Estilo de Luta'], featId: 'defesa' },
        { slotId: 'class-asi-4', sourceLabel: 'FS2', levelAcquired: 4, allowedCategories: ['Estilo de Luta'], featId: 'defesa' },
      ],
    });
    const comp = computeCharacter(ch);
    expect(comp.weaponAttacks[0].damageDice).toBe('1d10');
    expect(comp.issues.some((i) => i.id === 'ca-armor-str')).toBe(true);
    expect(comp.issues.some((i) => i.id === 'fs-dup-defesa')).toBe(true);
  });

  it('identifica custos materiais em PO/consumo, invocações escaláveis e custo de cópia do Grimório', () => {
    const sp: Spell = {
      id: 'glifo',
      name: 'Glifo de Proteção',
      level: 3,
      school: 'Abjuração',
      classIds: ['mago'],
      castingTime: '1 h',
      range: 'Toque',
      components: { v: true, s: true, m: 'pó de diamante valendo 200 PO, consumido pela magia' },
      duration: 'Até ser dissipada',
      summary: '',
      description: '',
      concentration: false,
      ritual: false,
    };
    const mat = getSpellMaterialInfo(sp);
    expect(mat.hasCost).toBe(true);
    expect(mat.costGp).toBe(200);
    expect(mat.consumed).toBe(true);

    const summon = getScalableSummonStats('invocar-fera', 'Convocar Fera', 4);
    expect(summon?.ac).toBe(15); // 11 + 4
    expect(summon?.hp).toBe(40); // 30 + (4-2)*5
    expect(summon?.attacks).toBe(2);

    expect(getWizardGrimoireCopyCost(3, false)).toEqual({ goldGp: 150, hours: 6 });
    expect(getWizardGrimoireCopyCost(3, true)).toEqual({ goldGp: 75, hours: 3 });
  });
});
