import { describe, expect, it } from 'vitest';
import {
  computeCharacter,
  createBlankCharacter,
  sanitizeCharacterAfterChange,
} from '../calculator';
import {
  CLASS_CHOICE_DEFS,
  getActiveClassChoices,
  getArtificerActiveItemsMaxCount,
  getArtificerBlueprintsMaxCount,
  getBattleMasterManeuversMaxCount,
  getClassChoiceIssues,
  getClassChoiceLevelUpHints,
  getInvocationsMaxCount,
  getMetamagicMaxCount,
  validateClassChoiceSelection,
} from '../classChoices';
import { computeCharacterResources } from '../resources';
import { getRequiredFeatSlots } from '../featRules';
import { isLevelUpChoiceIssue } from '../levelUpQueue';
import { getSpellSourceQuotas } from '../spellSources';
import { getThirdCasterInfo } from '../multiclass';
import { COMPENDIUM } from '../../data';
import { Character } from '../../types/dnd2024';

function makeChar(overrides: Partial<Character>): Character {
  return {
    ...createBlankCharacter(),
    name: 'Teste 2024',
    speciesId: 'humano',
    backgroundId: 'soldado',
    featureChoices: {},
    ...overrides,
  };
}

describe('Motor declarativo de escolhas de classe e subclasse 2024', () => {
  it('escala corretamente as contagens de Metamagia (Feiticeiro)', () => {
    expect(getMetamagicMaxCount(1)).toBe(0);
    expect(getMetamagicMaxCount(2)).toBe(2);
    expect(getMetamagicMaxCount(9)).toBe(2);
    expect(getMetamagicMaxCount(10)).toBe(4);
    expect(getMetamagicMaxCount(16)).toBe(4);
    expect(getMetamagicMaxCount(17)).toBe(6);
    expect(getMetamagicMaxCount(20)).toBe(6);
  });

  it('gera pendência e dicas de troca para Metamagia do Feiticeiro', () => {
    const ch = makeChar({ classId: 'feiticeiro', level: 2, featureChoices: {} });
    const issues = getClassChoiceIssues(ch);
    expect(issues.some((i) => i.id === 'feature-choice-feiticeiro_metamagia')).toBe(true);
    expect(isLevelUpChoiceIssue('feature-choice-feiticeiro_metamagia')).toBe(true);

    const hintsLv2 = getClassChoiceLevelUpHints('feiticeiro', undefined, 2, ch);
    expect(hintsLv2.some((h) => h.includes('Metamagia'))).toBe(true);

    const hintsLv3 = getClassChoiceLevelUpHints('feiticeiro', undefined, 3, ch);
    expect(hintsLv3.some((h) => h.toLowerCase().includes('trocar 1'))).toBe(true);

    const hintsLv10 = getClassChoiceLevelUpHints('feiticeiro', undefined, 10, ch);
    expect(hintsLv10.some((h) => h.includes('+2 Metamagia'))).toBe(true);
  });

  it('escala Invocações Místicas (Bruxo) e valida cadeia Pacto da Lâmina → Lâmina Sedenta → Lâmina Devoradora', () => {
    expect(getInvocationsMaxCount(1)).toBe(1);
    expect(getInvocationsMaxCount(2)).toBe(3);
    expect(getInvocationsMaxCount(5)).toBe(5);
    expect(getInvocationsMaxCount(7)).toBe(6);
    expect(getInvocationsMaxCount(9)).toBe(7);
    expect(getInvocationsMaxCount(12)).toBe(8);
    expect(getInvocationsMaxCount(15)).toBe(9);
    expect(getInvocationsMaxCount(18)).toBe(10);

    const invDef = CLASS_CHOICE_DEFS.find((d) => d.key === 'bruxo_invocacoes')!;
    const ch = makeChar({ classId: 'bruxo', level: 12 });

    expect(validateClassChoiceSelection(invDef, 12, ch, ['lamina-sedenta']).length).toBeGreaterThan(0);
    expect(
      validateClassChoiceSelection(invDef, 12, ch, ['pacto-lamina', 'lamina-devoradora']).length
    ).toBeGreaterThan(0);
    expect(
      validateClassChoiceSelection(invDef, 12, ch, ['pacto-lamina', 'lamina-sedenta', 'lamina-devoradora'])
    ).toHaveLength(0);

    // Sub-escolha de tipo de dano do Pacto da Lâmina só aparece se pacto-lamina estiver selecionado
    const withoutPact = getActiveClassChoices(makeChar({ classId: 'bruxo', level: 3, featureChoices: {} }));
    expect(withoutPact.some((x) => x.def.key === 'bruxo_pacto_lamina_dano')).toBe(false);

    const withPact = getActiveClassChoices(
      makeChar({ classId: 'bruxo', level: 3, featureChoices: { bruxo_invocacoes: ['pacto-lamina'] } })
    );
    expect(withPact.some((x) => x.def.key === 'bruxo_pacto_lamina_dano')).toBe(true);
  });

  it('aplica Artífice Replicar Item Mágico, bônus de Armeiro Nv. 9 e recursos', () => {
    expect(getArtificerBlueprintsMaxCount(2)).toBe(4);
    expect(getArtificerBlueprintsMaxCount(6)).toBe(5);
    expect(getArtificerBlueprintsMaxCount(10)).toBe(6);
    expect(getArtificerBlueprintsMaxCount(14)).toBe(7);
    expect(getArtificerBlueprintsMaxCount(18)).toBe(8);
    expect(getArtificerActiveItemsMaxCount(2)).toBe(2);
    expect(getArtificerActiveItemsMaxCount(18)).toBe(6);

    const ch = makeChar({
      classId: 'artifice',
      subclassId: 'efa-armeiro',
      level: 9,
      featureChoices: {
        artifice_projetos: ['escudo-mais-1', 'armadura-mais-1', 'arma-mais-1', 'bolsa-armazenamento'],
        artifice_modelo_armadura: ['Infiltrador'],
      },
    });
    const computed = computeCharacter(ch);
    const resources = computeCharacterResources(ch, computed);
    expect(resources.some((r) => r.id.startsWith('artifice-'))).toBe(true);

    const active = getActiveClassChoices(ch);
    expect(active.some((a) => a.def.key === 'artifice_armeiro_armadura')).toBe(true);
    expect(computed.speedFeet).toBe(35); // Infiltrador +5 pés (1,5 m)
  });

  it('aplica Ordem Divina (Clérigo), Ordem Primal (Druida) e Golpes Abençoados 2d8 no Nv. 14', () => {
    const clericProt = makeChar({
      classId: 'clerigo',
      level: 1,
      featureChoices: { clerigo_ordem_divina: ['Protetor'] },
    });
    const computedProt = computeCharacter(clericProt);
    expect(computedProt.armorProficiencyMissing).toBe(false);

    const clericThau = makeChar({
      classId: 'clerigo',
      level: 14,
      baseAbilities: { str: 10, dex: 10, con: 12, int: 10, wis: 16, cha: 10 },
      featureChoices: {
        clerigo_ordem_divina: ['Taumaturgo'],
        clerigo_golpes_abencoados: ['Golpe Divino'],
      },
    });
    const computedThau = computeCharacter(clericThau);
    expect(computedThau.spellcasting.maxCantrips).toBe(6); // 5 base Nv 14 + 1 Taumaturgo
    const res = computeCharacterResources(clericThau, computedThau);
    const gd = res.find((r) => r.id === 'clerigo-golpe-divino');
    expect(gd).toBeDefined();
    expect(gd?.dieLabel).toBe('2d8');

    const druidXama = makeChar({
      classId: 'druida',
      subclassId: 'circulo-da-terra',
      landTerrain: 'arido',
      level: 10,
      baseAbilities: { str: 10, dex: 10, con: 12, int: 10, wis: 16, cha: 10 },
      featureChoices: { druida_ordem_primal: ['Xamã'] },
    });
    const computedDru = computeCharacter(druidXama);
    expect(computedDru.spellcasting.maxCantrips).toBe(5); // 4 base Nv 10 + 1 Xamã
    expect(computedDru.resistances).toContain('Ígneo');
  });

  it('aplica resistência elemental da Feitiçaria Dracônica (Nv. 6)', () => {
    const ch = makeChar({
      classId: 'feiticeiro',
      subclassId: 'feiticaria-draconica',
      level: 6,
      featureChoices: { feiticeiro_afinidade_draconica: ['Gélido'] },
    });
    const computed = computeCharacter(ch);
    expect(computed.resistances).toContain('Gélido');
  });

  it('concede e preserva o 2º Estilo de Luta do Guerreiro Campeão (Nv. 7)', () => {
    const species = COMPENDIUM.species.find((s) => s.id === 'humano');
    const background = COMPENDIUM.backgrounds.find((b) => b.id === 'soldado');
    const fighter = COMPENDIUM.classes.find((c) => c.id === 'guerreiro');
    const slots = getRequiredFeatSlots(species, background, fighter, 7, [], 'campeao');
    expect(slots.some((s) => s.slotId === 'class-fs-7')).toBe(true);

    const ch = makeChar({
      classId: 'guerreiro',
      subclassId: 'campeao',
      level: 7,
      featSelections: [
        {
          slotId: 'class-fs-1',
          sourceLabel: 'Estilo de Luta (Nv. 1)',
          levelAcquired: 1,
          allowedCategories: ['Estilo de Luta'],
          featId: 'defesa',
        },
        {
          slotId: 'class-fs-7',
          sourceLabel: 'Estilo de Luta (Campeão)',
          levelAcquired: 7,
          allowedCategories: ['Estilo de Luta'],
          featId: 'arquearia',
        },
      ],
    });
    const { character: sanitized } = sanitizeCharacterAfterChange(ch, ch);
    expect(sanitized.featSelections.some((s) => s.slotId === 'class-fs-7')).toBe(true);
  });

  it('suporta Combatente Druídico, Combatente Abençoado e Monge Guerreiro das Artes Místicas', () => {
    const ranger = makeChar({
      classId: 'guardiao',
      level: 3,
      featureChoices: { guardiao_estilo_alternativo: ['combatente_druidico'] },
    });
    const rangerQuotas = getSpellSourceQuotas(ranger, computeCharacter(ranger));
    expect(rangerQuotas.some((q) => q.classIds.includes('druida') && q.maxCantrips === 2)).toBe(true);

    const paladin = makeChar({
      classId: 'paladino',
      level: 3,
      featureChoices: { paladino_estilo_alternativo: ['combatente_abencoado'] },
    });
    const palQuotas = getSpellSourceQuotas(paladin, computeCharacter(paladin));
    expect(palQuotas.some((q) => q.classIds.includes('clerigo') && q.maxCantrips === 2)).toBe(true);

    const monkInfo = getThirdCasterInfo('au-guerreiro-artes-misticas', 3);
    expect(monkInfo).toMatchObject({ classId: 'feiticeiro', ability: 'wis' });
  });

  it('cria pools de Dados de Energia Psiônica e escala Manobras de Mestre da Batalha', () => {
    expect(getBattleMasterManeuversMaxCount(3)).toBe(3);
    expect(getBattleMasterManeuversMaxCount(7)).toBe(5);
    expect(getBattleMasterManeuversMaxCount(10)).toBe(7);
    expect(getBattleMasterManeuversMaxCount(15)).toBe(9);

    const psiWarrior = makeChar({
      classId: 'guerreiro',
      subclassId: 'combatente-psiquico',
      level: 5,
    });
    const psiRes = computeCharacterResources(psiWarrior, computeCharacter(psiWarrior));
    expect(psiRes.some((r) => r.id === 'guerreiro-energia-psionica')).toBe(true);

    const soulknife = makeChar({
      classId: 'ladino',
      subclassId: 'adaga-espiritual',
      level: 5,
    });
    const skRes = computeCharacterResources(soulknife, computeCharacter(soulknife));
    expect(skRes.some((r) => r.id === 'ladino-energia-psionica')).toBe(true);
  });
});
