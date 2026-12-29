import { describe, expect, it } from 'vitest';
import { COMPENDIUM } from '../../data';
import { SPELLS as TEST_SPELLS } from '../../data/spells';
import {
  computeCharacter,
  createBlankCharacter,
  feetToMeters,
  getAbilityModifier,
  getConcentrationDc,
  getConditionRollModifiers,
  getProficiencyBonus,
  getSpellSlotsForClass,
  resolveEffectiveRollMode,
  sanitizeCharacterAfterChange,
  sumManualAdjustments,
} from '../calculator';
import {
  checkMulticlassPrereq,
  getEffectiveClassEntries,
  getHitDicePool,
  getMulticlassSpellcastingLevel,
} from '../multiclass';
import { getFeatGrantProgress, getFeatGrantSpec } from '../proficiencies';
import { applyRestToResources, computeCharacterResources } from '../resources';
import { canCharacterLearnSpell } from '../spellAccess';
import {
  CURRENT_SCHEMA_VERSION,
  buildCharacterBackup,
  buildRosterBackup,
  parseAndMigrateBackup,
  validateAndParseBackup,
} from '../../utils/storage';
import { pdfSafe } from '../../utils/pdfSheetGenerator';

describe('calculator.ts — regras centrais D&D 2024', () => {
  it('escala o Bônus de Proficiência corretamente dos níveis 1 a 20', () => {
    expect(getProficiencyBonus(1)).toBe(2);
    expect(getProficiencyBonus(4)).toBe(2);
    expect(getProficiencyBonus(5)).toBe(3);
    expect(getProficiencyBonus(8)).toBe(3);
    expect(getProficiencyBonus(9)).toBe(4);
    expect(getProficiencyBonus(12)).toBe(4);
    expect(getProficiencyBonus(13)).toBe(5);
    expect(getProficiencyBonus(16)).toBe(5);
    expect(getProficiencyBonus(17)).toBe(6);
    expect(getProficiencyBonus(20)).toBe(6);
  });

  it('calcula modificadores de atributo corretamente', () => {
    expect(getAbilityModifier(8)).toBe(-1);
    expect(getAbilityModifier(9)).toBe(-1);
    expect(getAbilityModifier(10)).toBe(0);
    expect(getAbilityModifier(11)).toBe(0);
    expect(getAbilityModifier(12)).toBe(1);
    expect(getAbilityModifier(15)).toBe(2);
    expect(getAbilityModifier(20)).toBe(5);
  });

  it('resolve Vantagem e Desvantagem anulando-se mutuamente', () => {
    expect(resolveEffectiveRollMode('normal', {}).mode).toBe('normal');
    expect(resolveEffectiveRollMode('vantagem', {}).mode).toBe('vantagem');
    expect(resolveEffectiveRollMode('desvantagem', {}).mode).toBe('desvantagem');
    expect(
      resolveEffectiveRollMode('vantagem', { disReasons: ['Caído'] }).mode
    ).toBe('normal');
    expect(
      resolveEffectiveRollMode('normal', {
        advReasons: ['Invisível'],
        disReasons: ['Envenenado'],
      }).mode
    ).toBe('normal');
  });

  it('calcula CA sem armadura, armadura leve/média/pesada, escudo e Defesa sem Armadura (Bárbaro)', () => {
    const base = createBlankCharacter();
    base.classId = 'guerreiro';
    base.featSelections = [];
    base.baseAbilities = { str: 15, dex: 16, con: 14, int: 10, wis: 10, cha: 8 };
    base.backgroundAbilities = { mode: '2-1', plusTwo: 'str', plusOne: 'int' };
    base.equippedArmorId = undefined;
    base.hasShield = false;

    // Sem armadura: 10 + DES (+3) = 13
    expect(computeCharacter(base).armorClass).toBe(13);

    // Com escudo: 13 + 2 = 15
    expect(computeCharacter({ ...base, hasShield: true }).armorClass).toBe(15);

    // Armadura leve (Couro: 11 + DES)
    const leather = COMPENDIUM.armors.find((a) => a.category === 'Leve');
    if (leather) {
      expect(computeCharacter({ ...base, equippedArmorId: leather.id }).armorClass).toBe(
        leather.baseAc + 3
      );
    }

    // Armadura média (limita DES em +2)
    const medium = COMPENDIUM.armors.find((a) => a.category === 'Média');
    if (medium) {
      expect(computeCharacter({ ...base, equippedArmorId: medium.id }).armorClass).toBe(
        medium.baseAc + 2
      );
    }

    // Armadura pesada (ignora DES)
    const heavy = COMPENDIUM.armors.find((a) => a.category === 'Pesada');
    if (heavy) {
      expect(computeCharacter({ ...base, equippedArmorId: heavy.id }).armorClass).toBe(
        heavy.baseAc
      );
    }

    // Defesa sem Armadura do Bárbaro: 10 + DES (+3) + CON (+2) = 15
    expect(
      computeCharacter({ ...base, classId: 'barbaro', equippedArmorId: undefined }).armorClass
    ).toBe(15);
  });

  it('aplica penalidade de Exaustão 2024 (-2 por nível em Testes de D20)', () => {
    const ch = createBlankCharacter();
    ch.exhaustionLevel = 3;
    const comp = computeCharacter(ch);
    expect(comp.exhaustionPenalty).toBe(6);
  });

  it('calcula PV máximo no nível 1 e progressão com modificador de Constituição', () => {
    const ch = createBlankCharacter();
    ch.classId = 'guerreiro'; // d10
    ch.speciesId = 'humano';
    ch.level = 1;
    ch.baseAbilities = { str: 15, dex: 12, con: 14, int: 10, wis: 10, cha: 8 };
    ch.backgroundAbilities = { mode: '2-1', plusTwo: 'str', plusOne: 'int' };
    expect(computeCharacter(ch).maxHp).toBe(12); // 10 + CON(+2)
  });
});

describe('multiclass.ts — pré-requisitos e conjuração combinada', () => {
  it('valida pré-requisitos de multiclasse (incluindo OU do Guerreiro e E de Paladino/Guardião/Monge)', () => {
    const low = { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 };
    expect(checkMulticlassPrereq('guerreiro', low).eligible).toBe(false);
    expect(checkMulticlassPrereq('guerreiro', { ...low, str: 13 }).eligible).toBe(true);
    expect(checkMulticlassPrereq('guerreiro', { ...low, dex: 13 }).eligible).toBe(true);

    expect(checkMulticlassPrereq('paladino', { ...low, str: 13 }).eligible).toBe(false);
    expect(checkMulticlassPrereq('paladino', { ...low, str: 13, cha: 13 }).eligible).toBe(true);

    expect(checkMulticlassPrereq('guardiao', { ...low, dex: 13 }).eligible).toBe(false);
    expect(checkMulticlassPrereq('guardiao', { ...low, dex: 13, wis: 13 }).eligible).toBe(true);

    expect(checkMulticlassPrereq('monge', { ...low, wis: 13 }).eligible).toBe(false);
    expect(checkMulticlassPrereq('monge', { ...low, dex: 13, wis: 13 }).eligible).toBe(true);

    expect(checkMulticlassPrereq('mago', { ...low, int: 13 }).eligible).toBe(true);
    expect(checkMulticlassPrereq('barbaro', { ...low, str: 13 }).eligible).toBe(true);
    expect(checkMulticlassPrereq('bruxo', { ...low, cha: 13 }).eligible).toBe(true);
  });

  it('soma nível efetivo de conjurador (2024: half arredonda para cima; Bruxo separado)', () => {
    const mago = COMPENDIUM.classes.find((c) => c.id === 'mago')!;
    const paladino = COMPENDIUM.classes.find((c) => c.id === 'paladino')!;
    const bruxo = COMPENDIUM.classes.find((c) => c.id === 'bruxo')!;

    // Mago 3 (full: 3) + Paladino 1 (half ceil(1/2) = 1) + Bruxo 2 (pact: separado = 0)
    expect(
      getMulticlassSpellcastingLevel([
        { cls: mago, level: 3 },
        { cls: paladino, level: 1 },
        { cls: bruxo, level: 2 },
      ])
    ).toBe(4);
  });

  it('agrupa Dados de Vida e mantém retrocompatibilidade de fichas antigas sem multiclass[]', () => {
    const ch = createBlankCharacter();
    ch.classId = 'guerreiro';
    ch.level = 5;
    ch.multiclass = undefined;

    expect(getEffectiveClassEntries(ch)).toEqual([
      { classId: 'guerreiro', level: 5, subclassId: ch.subclassId },
    ]);

    const guerreiro = COMPENDIUM.classes.find((c) => c.id === 'guerreiro')!;
    const mago = COMPENDIUM.classes.find((c) => c.id === 'mago')!;
    expect(
      getHitDicePool([
        { cls: mago, level: 2 },
        { cls: guerreiro, level: 3 },
      ])
    ).toEqual([
      { sides: 10, count: 3 },
      { sides: 6, count: 2 },
    ]);
  });
});

describe('proficiencies.ts & revogação em cascata de talentos', () => {
  it('acompanha progresso de Habilidoso (3 perícias ou ferramentas)', () => {
    const feat = COMPENDIUM.feats.find((f) => f.id === 'habilidoso');
    expect(getFeatGrantSpec('habilidoso')?.count).toBe(3);

    const partial = getFeatGrantProgress(feat, {
      chosenSkills: ['athletics', 'acrobatics'],
      chosenTools: [],
    });
    expect(partial?.done).toBe(2);
    expect(partial?.complete).toBe(false);

    const full = getFeatGrantProgress(feat, {
      chosenSkills: ['athletics', 'acrobatics'],
      chosenTools: ['Ferramentas de Ladrão'],
    });
    expect(full?.done).toBe(3);
    expect(full?.complete).toBe(true);
  });

  it('revoga automaticamente perícias e ferramentas ao remover o talento Habilidoso', () => {
    const prev = createBlankCharacter();
    prev.backgroundId = 'acolito';
    prev.featSelections = [
      {
        slotId: 'bg-origin',
        sourceLabel: 'Origem (Antecedente)',
        levelAcquired: 1,
        allowedCategories: ['Origem'],
        featId: 'habilidoso',
        chosenSkills: ['athletics', 'acrobatics', 'medicine'],
      },
    ];
    const withFeat = computeCharacter(prev);
    expect(withFeat.skills.athletics.proficient).toBe(true);
    expect(withFeat.skills.acrobatics.proficient).toBe(true);
    expect(withFeat.skills.medicine.proficient).toBe(true);

    // Jogador remove/troca o talento Habilidoso
    const nextRaw = {
      ...prev,
      featSelections: [
        {
          slotId: 'bg-origin',
          sourceLabel: 'Origem (Antecedente)',
          levelAcquired: 1,
          allowedCategories: ['Origem' as const],
          featId: '',
        },
      ],
    };
    const { character: clean } = sanitizeCharacterAfterChange(prev, nextRaw);
    const afterRemoval = computeCharacter(clean);

    // Se nenhuma outra fonte concede medicina, deixa de ser proficiente
    const hasMedicineSource = (afterRemoval.skillSources.medicine?.length ?? 0) > 0;
    expect(afterRemoval.skills.medicine.proficient).toBe(hasMedicineSource);
  });

  it('remove perícias duplicadas em cascata (Antecedente -> Classe -> Espécie -> Talento posterior)', () => {
    const soldado = COMPENDIUM.backgrounds.find((b) => b.id === 'soldado')!;
    // soldado concede athletics e intimidation
    expect(soldado.skillProficiencies).toContain('athletics');
    expect(soldado.skillProficiencies).toContain('intimidation');

    const prev = createBlankCharacter();
    prev.level = 4;
    prev.classId = 'guerreiro';
    prev.speciesId = 'humano';
    prev.backgroundId = 'acolito';
    prev.classSkillChoices = ['athletics', 'perception'];
    prev.speciesSkillChoices = ['intimidation'];
    prev.featSelections = [
      {
        slotId: 'class-asi-4',
        sourceLabel: 'Talento (Nv. 4)',
        levelAcquired: 4,
        allowedCategories: ['Geral'],
        featId: 'habilidoso',
        chosenSkills: ['perception', 'stealth', 'medicine'],
      },
    ];

    const nextRaw = { ...prev, backgroundId: 'soldado' };
    const { character: clean, removedSummary } = sanitizeCharacterAfterChange(prev, nextRaw);

    // athletics é removida da classe (já vem de Soldado), perception permanece
    expect(clean.classSkillChoices).toEqual(['perception']);
    // intimidation é removida da espécie (já vem de Soldado), deixando slot aberto
    expect(clean.speciesSkillChoices).toEqual([]);
    // perception é removida do talento Habilidoso (Nv. 4) porque já veio da classe
    const hab = clean.featSelections.find((f) => f.slotId === 'class-asi-4');
    expect(hab?.chosenSkills).toEqual(['stealth', 'medicine']);
    expect(removedSummary.length).toBeGreaterThanOrEqual(3);
  });

  it('preserva duplicata de perícia em talento que promove para Especialização (Analítico)', () => {
    const prev = createBlankCharacter();
    prev.level = 4;
    prev.classId = 'guerreiro';
    prev.speciesId = 'humano';
    prev.backgroundId = 'acolito';
    prev.classSkillChoices = ['perception'];
    prev.featSelections = [
      {
        slotId: 'class-asi-4',
        sourceLabel: 'Talento (Nv. 4)',
        levelAcquired: 4,
        allowedCategories: ['Geral'],
        featId: 'analitico',
        chosenAbility: 'wis',
        chosenSkills: ['perception'],
      },
    ];

    const { character: clean, removedSummary } = sanitizeCharacterAfterChange(prev, prev);
    const ana = clean.featSelections.find((f) => f.slotId === 'class-asi-4');
    expect(ana?.chosenSkills).toEqual(['perception']);
    expect(removedSummary).toHaveLength(0);
    expect(computeCharacter(clean).skills.perception.expertise).toBe(true);
  });
});

describe('storage.ts — backup versionado e migração', () => {
  it('exporta e reimporta ficha individual v2 e backup completo do elenco', () => {
    const ch = createBlankCharacter();
    ch.name = 'Thalor';

    const single = buildCharacterBackup(ch);
    expect(single.schemaVersion).toBe(CURRENT_SCHEMA_VERSION);
    const parsedSingle = parseAndMigrateBackup(single);
    expect(parsedSingle?.kind).toBe('character');
    expect(parsedSingle?.characters[0].name).toBe('Thalor');

    const roster = buildRosterBackup([ch]);
    expect(roster.schemaVersion).toBe(CURRENT_SCHEMA_VERSION);
    const parsedRoster = parseAndMigrateBackup(roster);
    expect(parsedRoster?.kind).toBe('roster');
    expect(parsedRoster?.characters).toHaveLength(1);
  });

  it('migra JSONs legados (v1 sem schemaVersion e arrays diretos) e rejeita lixo', () => {
    const legacy = createBlankCharacter();
    legacy.name = 'Legado';
    const parsedObj = parseAndMigrateBackup(legacy);
    expect(parsedObj?.kind).toBe('character');
    expect(parsedObj?.schemaVersion).toBe(1);
    expect(parsedObj?.characters[0].name).toBe('Legado');

    const parsedArr = parseAndMigrateBackup([legacy]);
    expect(parsedArr?.kind).toBe('roster');
    expect(parsedArr?.characters[0].name).toBe('Legado');

    expect(parseAndMigrateBackup({ foo: 'bar' })).toBeNull();
    expect(parseAndMigrateBackup(null)).toBeNull();
  });

  it('valida estritamente backups com mensagens específicas em pt-BR (validateAndParseBackup)', () => {
    expect(validateAndParseBackup([]).ok).toBe(false);
    const wrongApp = validateAndParseBackup({ app: 'outro-app', kind: 'roster', characters: [] });
    expect(wrongApp.ok).toBe(false);
    if (!wrongApp.ok) expect(wrongApp.error).toContain('outro aplicativo');

    const futureVer = validateAndParseBackup({
      app: 'forja2024',
      kind: 'roster',
      schemaVersion: CURRENT_SCHEMA_VERSION + 5,
      characters: [createBlankCharacter()],
    });
    expect(futureVer.ok).toBe(false);
    if (!futureVer.ok) expect(futureVer.error).toContain('mais recente');

    const missingAbilities = validateAndParseBackup({
      app: 'forja2024',
      kind: 'character',
      schemaVersion: CURRENT_SCHEMA_VERSION,
      character: { classId: 'mago', baseAbilities: { str: 10 } },
    });
    expect(missingAbilities.ok).toBe(false);

    const invalidClass = validateAndParseBackup({
      app: 'forja2024',
      kind: 'character',
      schemaVersion: CURRENT_SCHEMA_VERSION,
      character: { ...createBlankCharacter(), classId: '' },
    });
    expect(invalidClass.ok).toBe(false);

    const ch = createBlankCharacter();
    ch.name = 'Lyra';
    const valid = buildRosterBackup([ch]);
    const res = validateAndParseBackup(valid);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.result.exportedAt).toBe(valid.exportedAt);
      expect(res.result.schemaVersion).toBe(CURRENT_SCHEMA_VERSION);
      expect(res.result.characters[0].name).toBe('Lyra');
    }
  });
});

describe('pdfSheetGenerator.ts — sanitização WinAnsi (pdfSafe)', () => {
  it('preserva acentuação pt-BR e converte símbolos não suportados pelo helvetica', () => {
    expect(pdfSafe('Magias de Éter — 3º Círculo • ÇÃO ãõéêíóú')).toBe(
      'Magias de Éter  -  3º Círculo • ÇÃO ãõéêíóú'
    );
    expect(pdfSafe('→ ← ≥ ≤ × ✓ ◆ … “oi”')).toBe('-> <- >= <= x x * ... "oi"');
    expect(pdfSafe('Teste 🎲🔥')).toBe('Teste ');
  });
});

describe('Etapa 3 — PV, Tenacidade Anã, Vigoroso, CA, Perícias, Especialização, Iniciativa e Percepção Passiva', () => {
  it('calcula Tenacidade Anã (+1 PV/nível), Vigoroso (+2 PV/nível) e ambos acumulados (+3 PV/nível)', () => {
    const base = createBlankCharacter();
    base.classId = 'guerreiro'; // d10 (média 6 nos níveis 2+)
    base.speciesId = 'humano';
    base.level = 5;
    base.hpMode = 'average';
    base.baseAbilities = { str: 15, dex: 12, con: 14, int: 10, wis: 10, cha: 8 };
    base.backgroundAbilities = { mode: '2-1', plusTwo: 'str', plusOne: 'int' };
    base.featSelections = [];

    // Sem bônus: nv1 (10+2) + 4×(6+2) = 12 + 32 = 44
    expect(computeCharacter(base).maxHp).toBe(44);

    // Tenacidade Anã (+1/nível): 44 + 5 = 49
    expect(computeCharacter({ ...base, speciesId: 'anao' }).maxHp).toBe(49);

    // Vigoroso (+2/nível): 44 + 10 = 54
    const withTough = {
      ...base,
      featSelections: [
        {
          slotId: 'bg-origin',
          sourceLabel: 'Antecedente',
          levelAcquired: 1,
          allowedCategories: ['Origem' as const],
          featId: 'vigoroso',
        },
      ],
    };
    expect(computeCharacter(withTough).maxHp).toBe(54);

    // Anão + Vigoroso (+3/nível): 44 + 15 = 59
    expect(computeCharacter({ ...withTough, speciesId: 'anao' }).maxHp).toBe(59);
  });

  it('calcula PV manual e bônus de Feitiçaria Dracônica (+1/nível de Feiticeiro no nv 3+)', () => {
    const ch = createBlankCharacter();
    ch.classId = 'feiticeiro'; // d6
    ch.subclassId = 'feiticaria-draconica';
    ch.speciesId = 'humano';
    ch.level = 3;
    ch.hpMode = 'manual';
    ch.manualHpRolls = { 2: 5, 3: 4 };
    ch.baseAbilities = { str: 8, dex: 14, con: 14, int: 10, wis: 10, cha: 15 };
    ch.backgroundAbilities = { mode: '2-1', plusTwo: 'cha', plusOne: 'con' }; // CON 15 (+2)
    ch.featSelections = [];
    // nv1: 6+2=8, nv2: 5+2=7, nv3: 4+2=6 => base 21 + 3 dracônico = 24
    expect(computeCharacter(ch).maxHp).toBe(24);
  });

  it('calcula CA para Monge, Resiliência Dracônica, Escudo sem treinamento, Defesa e Mestre em Armaduras Médias', () => {
    const base = createBlankCharacter();
    base.featSelections = [];
    base.baseAbilities = { str: 10, dex: 16, con: 14, int: 10, wis: 14, cha: 16 };
    base.backgroundAbilities = { mode: '2-1', plusTwo: 'dex', plusOne: 'wis' }; // DES 18 (+4), SAB 15 (+2), CAR 16 (+3)
    base.equippedArmorId = undefined;
    base.hasShield = false;

    // Monge sem armadura/escudo: 10 + DES(+4) + SAB(+2) = 16
    expect(computeCharacter({ ...base, classId: 'monge' }).armorClass).toBe(16);
    // Monge com escudo (sem treinamento): perde Defesa de Monge e não recebe +2 do escudo => 10 + DES(+4) = 14
    const monkShield = computeCharacter({ ...base, classId: 'monge', hasShield: true });
    expect(monkShield.shieldProficiencyMissing).toBe(true);
    expect(monkShield.armorClass).toBe(14);

    // Feitiçaria Dracônica (desbloqueia no nível 3): 10 + DES(+4) + CAR(+3) = 17
    expect(
      computeCharacter({
        ...base,
        classId: 'feiticeiro',
        subclassId: 'feiticaria-draconica',
        level: 3,
      }).armorClass
    ).toBe(17);

    // Guerreiro com armadura média + Mestre em Armaduras Médias (DES cap +3 em vez de +2) + Defesa (+1)
    const med = COMPENDIUM.armors.find((a) => a.category === 'Média')!;
    const fighter = computeCharacter({
      ...base,
      classId: 'guerreiro',
      level: 4,
      equippedArmorId: med.id,
      featSelections: [
        {
          slotId: 'class-fs-1',
          sourceLabel: 'Estilo de Luta',
          levelAcquired: 1,
          allowedCategories: ['Estilo de Luta'],
          featId: 'defesa',
        },
        {
          slotId: 'class-asi-4',
          sourceLabel: 'Talento',
          levelAcquired: 4,
          allowedCategories: ['Geral'],
          featId: 'mestre-em-armaduras-medias',
        },
      ],
    });
    expect(fighter.armorClass).toBe(med.baseAc + 3 + 1);
  });

  it('calcula Iniciativa com Alerta (+BP) e Percepção Passiva com Proficiência e Especialização', () => {
    const ch = createBlankCharacter();
    ch.classId = 'ladino';
    ch.speciesId = 'humano';
    ch.backgroundId = 'soldado';
    ch.level = 5; // BP +3
    ch.baseAbilities = { str: 10, dex: 16, con: 12, int: 12, wis: 14, cha: 10 };
    ch.backgroundAbilities = { mode: '2-1', plusTwo: 'dex', plusOne: 'con' }; // DES 18 (+4), SAB 14 (+2)
    ch.classSkillChoices = ['perception', 'stealth'];
    ch.expertiseSkills = ['perception'];
    ch.featSelections = [];

    const withoutAlert = computeCharacter(ch);
    expect(withoutAlert.initiative).toBe(4);
    expect(withoutAlert.skills.perception.modifier).toBe(2 + 6); // SAB(+2) + 2×BP(6) = +8
    expect(withoutAlert.passivePerception).toBe(18);
    expect(withoutAlert.skills.stealth.modifier).toBe(4 + 3); // DES(+4) + BP(3) = +7

    const withAlert = computeCharacter({
      ...ch,
      featSelections: [
        {
          slotId: 'species-origin-1',
          sourceLabel: 'Espécie (Humano)',
          levelAcquired: 1,
          allowedCategories: ['Origem'],
          featId: 'alerta',
        },
      ],
    });
    expect(withAlert.initiative).toBe(4 + 3); // DES(+4) + Alerta(+3) = +7

    // Com Exaustão 2: -4 em D20 (incluindo Iniciativa e Percepção Passiva)
    const exhausted = computeCharacter({ ...ch, exhaustionLevel: 2 });
    expect(exhausted.initiative).toBe(4 - 4);
    expect(exhausted.passivePerception).toBe(18 - 4);
  });

  it('promove perícia já proficiente para Especialização com Analítico / Mente Aguçada', () => {
    const ch = createBlankCharacter();
    ch.classId = 'guerreiro';
    ch.speciesId = 'humano';
    ch.backgroundId = 'soldado';
    ch.level = 4; // BP +2
    ch.classSkillChoices = ['perception'];
    ch.featSelections = [
      {
        slotId: 'class-asi-4',
        sourceLabel: 'Talento',
        levelAcquired: 4,
        allowedCategories: ['Geral'],
        featId: 'analitico',
        chosenAbility: 'wis',
        chosenSkills: ['perception'],
      },
    ];
    const comp = computeCharacter(ch);
    expect(comp.skills.perception.proficient).toBe(true);
    expect(comp.skills.perception.expertise).toBe(true);
    expect(comp.expertiseSources.perception).toEqual(['Talento (Analítico)']);
  });
});

describe('Etapa 3 — Concentração, Exaustão (1 a 6) e Condições nas rolagens', () => {
  it('calcula CD de Concentração (10 ou metade do dano, mínimo 10 e máximo 30)', () => {
    expect(getConcentrationDc(0)).toBe(10);
    expect(getConcentrationDc(1)).toBe(10);
    expect(getConcentrationDc(19)).toBe(10);
    expect(getConcentrationDc(20)).toBe(10);
    expect(getConcentrationDc(22)).toBe(11);
    expect(getConcentrationDc(41)).toBe(20);
    expect(getConcentrationDc(60)).toBe(30);
    expect(getConcentrationDc(120)).toBe(30);
  });

  it('aplica Exaustão 1–6 (-2 em Testes de D20 e -1,5 m/nível; nível 6 = morte e Desl. 0)', () => {
    const base = createBlankCharacter();
    base.speciesId = 'humano'; // 30 pés = 9 m
    base.equippedArmorId = undefined;
    base.featSelections = [];
    base.baseAbilities = { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 };
    base.backgroundAbilities = { mode: '2-1', plusTwo: 'str', plusOne: 'con' };

    for (let lvl = 1; lvl <= 5; lvl += 1) {
      const comp = computeCharacter({ ...base, exhaustionLevel: lvl });
      expect(comp.exhaustionPenalty).toBe(lvl * 2);
      expect(comp.exhaustionSpeedPenaltyFeet).toBe(lvl * 5);
      expect(feetToMeters(comp.exhaustionSpeedPenaltyFeet)).toBeCloseTo(lvl * 1.5, 1);
      expect(comp.effectiveSpeedFeet).toBe(30 - lvl * 5);
      expect(comp.conditionEffects.speedZero).toBe(false);
    }

    const dead = computeCharacter({ ...base, exhaustionLevel: 6 });
    expect(dead.exhaustionPenalty).toBe(12);
    expect(dead.effectiveSpeedFeet).toBe(0);
    expect(dead.conditionEffects.speedZero).toBe(true);
    expect(dead.conditionEffects.alerts.some((a) => a.includes('MORTO'))).toBe(true);
  });

  it('propaga condições ativas com motivos explícitos para ataques, perícias, salvaguardas, iniciativa e concentração', () => {
    const base = createBlankCharacter();
    base.equippedArmorId = undefined;
    base.featSelections = [];

    // Envenenado + Amedrontado
    const poisoned = computeCharacter({ ...base, conditions: ['envenenado', 'amedrontado'] });
    expect(getConditionRollModifiers(poisoned, 'attack').disReasons).toEqual(
      expect.arrayContaining(['Envenenado', 'Amedrontado'])
    );
    expect(getConditionRollModifiers(poisoned, 'skill', { skill: 'athletics', ability: 'str' }).disReasons).toEqual(
      expect.arrayContaining(['Envenenado', 'Amedrontado'])
    );

    // Invisível -> Vantagem em ataques e Iniciativa
    const invisible = computeCharacter({ ...base, conditions: ['invisivel'] });
    expect(getConditionRollModifiers(invisible, 'attack').advReasons).toContain('Invisível');
    expect(getConditionRollModifiers(invisible, 'initiative').advReasons).toContain('Invisível');

    // Paralisado -> falha automática em SG FOR/DES + Concentração interrompida + Desv. em Iniciativa
    const paralyzed = computeCharacter({ ...base, conditions: ['paralisado'] });
    expect(getConditionRollModifiers(paralyzed, 'save', { ability: 'dex' }).autoFailReason).toContain('Paralisado');
    expect(getConditionRollModifiers(paralyzed, 'save', { ability: 'str' }).autoFailReason).toContain('Paralisado');
    expect(getConditionRollModifiers(paralyzed, 'save', { ability: 'wis' }).autoFailReason).toBeUndefined();
    expect(getConditionRollModifiers(paralyzed, 'concentration').autoFailReason).toContain('Paralisado');
    expect(getConditionRollModifiers(paralyzed, 'initiative').disReasons).toContain('Incapacitado');

    // Cego e Surdo -> notas claras em Percepção
    const blindDeaf = computeCharacter({ ...base, conditions: ['cego', 'surdo'] });
    const percMod = getConditionRollModifiers(blindDeaf, 'skill', { skill: 'perception', ability: 'wis' });
    expect(percMod.notes.some((n) => n.includes('Cego'))).toBe(true);
    expect(percMod.notes.some((n) => n.includes('Surdo'))).toBe(true);

    // Contido -> Desvantagem em SG DES
    const restrained = computeCharacter({ ...base, conditions: ['contido'] });
    expect(getConditionRollModifiers(restrained, 'save', { ability: 'dex' }).disReasons).toContain('Contido');
  });
});

describe('Etapa 3 — Espaços de Magia, Recursos, Descansos e Subclasses 1/3', () => {
  it('calcula espaços de conjurador completo, meio-conjurador, pacto e subclasses 1/3 (Cavaleiro Místico / Trapaceiro Arcano)', () => {
    const mago = COMPENDIUM.classes.find((c) => c.id === 'mago')!;
    const paladino = COMPENDIUM.classes.find((c) => c.id === 'paladino')!;
    const bruxo = COMPENDIUM.classes.find((c) => c.id === 'bruxo')!;

    expect(getSpellSlotsForClass(mago, 5)).toEqual({ 1: 4, 2: 3, 3: 2 });
    expect(getSpellSlotsForClass(paladino, 1)).toEqual({ 1: 2 }); // D&D 2024: espaços desde o nível 1
    expect(getSpellSlotsForClass(bruxo, 5)).toEqual({ 3: 2 });

    const eldritchKnight = createBlankCharacter();
    eldritchKnight.classId = 'guerreiro';
    eldritchKnight.subclassId = 'cavaleiro-mistico';
    eldritchKnight.level = 3;
    const ekComp = computeCharacter(eldritchKnight);
    expect(ekComp.spellcasting.hasSpellcasting).toBe(true);
    expect(ekComp.spellcasting.slots).toEqual({ 1: 2 });
    expect(ekComp.spellcasting.maxCantrips).toBe(2);
    expect(ekComp.spellcasting.maxPreparedSpells).toBe(3);

    const arcaneTrickster = createBlankCharacter();
    arcaneTrickster.classId = 'ladino';
    arcaneTrickster.subclassId = 'trapaceiro-arcano';
    arcaneTrickster.level = 7;
    const atComp = computeCharacter(arcaneTrickster);
    expect(atComp.spellcasting.slots).toEqual({ 1: 4, 2: 2 }); // ceil(7/3) = 3 => full 3
    expect(atComp.spellcasting.maxCantrips).toBe(3); // Mãos Mágicas + 2
    expect(atComp.spellcasting.maxPreparedSpells).toBe(5);
  });

  it('recupera recursos e espaços corretamente no Descanso Curto e no Descanso Longo', () => {
    // Bruxo recupera espaços no Descanso Curto
    const warlock = createBlankCharacter();
    warlock.classId = 'bruxo';
    warlock.level = 3;
    const wRest = applyRestToResources(warlock, computeCharacter(warlock), 'curto');
    expect(wRest.resetSpellSlots).toBe(true);

    // Bárbaro recupera +1 Fúria no Curto e todas no Longo
    const barb = createBlankCharacter();
    barb.classId = 'barbaro';
    barb.level = 3;
    barb.resourceUses = { 'barbaro-furia': 3 };
    barb.activeToggles = { furia: true };
    const bComp = computeCharacter(barb);
    expect(applyRestToResources(barb, bComp, 'curto').resourceUses['barbaro-furia']).toBe(2);
    const bLong = applyRestToResources(barb, bComp, 'longo');
    expect(bLong.resourceUses['barbaro-furia']).toBe(0);
    expect(bLong.activeToggles['furia']).toBe(false);

    // Bardo nv. 5 recupera toda Inspiração Bárdica no Descanso Curto
    const bard = createBlankCharacter();
    bard.classId = 'bardo';
    bard.level = 5;
    bard.baseAbilities = { str: 8, dex: 14, con: 12, int: 10, wis: 10, cha: 16 };
    bard.resourceUses = { 'bardo-inspiracao': 3 };
    const bardComp = computeCharacter(bard);
    expect(computeCharacterResources(bard, bardComp).find((r) => r.id === 'bardo-inspiracao')?.recover).toBe('curto');
    expect(applyRestToResources(bard, bardComp, 'curto').resourceUses['bardo-inspiracao']).toBe(0);
  });
});

describe('Etapa 3 — Elegibilidade do botão Aprender/Preparar Magias (spellAccess.ts)', () => {
  const spell = (id: string) => TEST_SPELLS.find((s) => s.id === id)!;

  it('bloqueia magias para classes sem conjuração e libera via talentos, espécies e subclasses conjuradoras', () => {
    const barb = createBlankCharacter();
    barb.classId = 'barbaro';
    barb.speciesId = 'humano';
    barb.level = 4;
    barb.featSelections = [];

    expect(canCharacterLearnSpell(barb, spell('desejo')).allowed).toBe(false);
    expect(canCharacterLearnSpell(barb, spell('raio-de-fogo')).allowed).toBe(false);

    // Com Iniciado em Magia (Mago): libera truque e 1º círculo de Mago, bloqueia 2º círculo
    const barbInitiate = {
      ...barb,
      featSelections: [
        {
          slotId: 'bg-origin',
          sourceLabel: 'Origem',
          levelAcquired: 1,
          allowedCategories: ['Origem' as const],
          featId: 'iniciado-em-magia-mago',
        },
      ],
    };
    expect(canCharacterLearnSpell(barbInitiate, spell('raio-de-fogo')).allowed).toBe(true);
    expect(canCharacterLearnSpell(barbInitiate, spell('misseis-magicos')).allowed).toBe(true);
    expect(canCharacterLearnSpell(barbInitiate, spell('passo-nebuloso')).allowed).toBe(false);

    // Iniciado em Magia soma +2 truques e +1 magia de 1º círculo (sem alterar slots de círculo)
    const barbInitComp = computeCharacter(barbInitiate);
    expect(barbInitComp.spellcasting.maxCantrips).toBe(2);
    expect(barbInitComp.spellcasting.maxPreparedSpells).toBe(1);

    const clericBase = createBlankCharacter();
    clericBase.classId = 'clerigo';
    clericBase.level = 1;
    clericBase.backgroundId = 'guarda';
    clericBase.featSelections = [];
    const clericBaseComp = computeCharacter(clericBase);

    const clericAcolyte = {
      ...clericBase,
      backgroundId: 'acolito',
      featSelections: [
        {
          slotId: 'bg-origin',
          sourceLabel: 'Antecedente (Acólito)',
          levelAcquired: 1,
          allowedCategories: ['Origem' as const],
          featId: 'iniciado-em-magia-clerigo',
        },
      ],
    };
    const clericAcolyteComp = computeCharacter(clericAcolyte);
    expect(clericAcolyteComp.spellcasting.maxCantrips).toBe(clericBaseComp.spellcasting.maxCantrips + 2);
    expect(clericAcolyteComp.spellcasting.maxPreparedSpells).toBe(clericBaseComp.spellcasting.maxPreparedSpells + 1);

    // Com Tocado pelas Fadas: libera Passo Nebuloso e 1º círculo de Adivinhação/Encantamento
    const barbFey = {
      ...barb,
      featSelections: [
        {
          slotId: 'class-asi-4',
          sourceLabel: 'Talento',
          levelAcquired: 4,
          allowedCategories: ['Geral' as const],
          featId: 'tocado-pelas-fadas',
        },
      ],
    };
    expect(canCharacterLearnSpell(barbFey, spell('passo-nebuloso')).allowed).toBe(true);
    expect(canCharacterLearnSpell(barbFey, spell('detectar-magia')).allowed).toBe(true); // Adivinhação 1º

    // Alto Elfo nv. 3: libera truques de Mago e Detectar Magia; nv. 5 libera Passo Nebuloso
    const highElfLv3 = { ...barb, speciesId: 'elfo', lineageId: 'alto-elfo', level: 3 };
    expect(canCharacterLearnSpell(highElfLv3, spell('raio-de-fogo')).allowed).toBe(true);
    expect(canCharacterLearnSpell(highElfLv3, spell('detectar-magia')).allowed).toBe(true);
    expect(canCharacterLearnSpell(highElfLv3, spell('passo-nebuloso')).allowed).toBe(false);
    expect(canCharacterLearnSpell({ ...highElfLv3, level: 5 }, spell('passo-nebuloso')).allowed).toBe(true);

    // Guerreiro Cavaleiro Místico nv. 3: libera 1º círculo de Mago, bloqueia Bola de Fogo (3º)
    const ek = { ...barb, classId: 'guerreiro', subclassId: 'cavaleiro-mistico', level: 3 };
    expect(canCharacterLearnSpell(ek, spell('escudo-arcano')).allowed).toBe(true);
    expect(canCharacterLearnSpell(ek, spell('bola-de-fogo')).allowed).toBe(false);

    // Ladino Trapaceiro Arcano nv. 7: libera 2º círculo de Mago
    const at = { ...barb, classId: 'ladino', subclassId: 'trapaceiro-arcano', level: 7 };
    expect(canCharacterLearnSpell(at, spell('invisibilidade')).allowed).toBe(true);
  });

  it('bloqueia magias de círculo acima do nível do conjurador', () => {
    const mageLv1 = createBlankCharacter();
    mageLv1.classId = 'mago';
    mageLv1.level = 1;
    mageLv1.speciesId = 'humano';
    mageLv1.featSelections = [];
    expect(canCharacterLearnSpell(mageLv1, spell('misseis-magicos')).allowed).toBe(true);
    expect(canCharacterLearnSpell(mageLv1, spell('bola-de-fogo')).allowed).toBe(false);
  });
});

describe('Etapa 6 — Ajustes manuais com justificativa', () => {
  it('soma ajustes por atributo e recalcula CA, PV máximo, Iniciativa, Deslocamento, CD e Ataque mágico', () => {
    const base = createBlankCharacter();
    base.classId = 'mago';
    base.level = 3;
    base.speciesId = 'humano';
    base.featSelections = [];
    base.baseAbilities = { str: 8, dex: 14, con: 14, int: 16, wis: 12, cha: 10 };
    base.backgroundAbilities = { mode: '2-1', plusTwo: 'int', plusOne: 'con' };

    const before = computeCharacter(base);
    const adjusted = {
      ...base,
      manualAdjustments: [
        { id: '1', stat: 'ca' as const, value: 1, source: 'Anel de Proteção', reason: 'Item mágico sintonizado', createdAt: '2026-12-26T00:00:00Z' },
        { id: '2', stat: 'ca' as const, value: 2, source: 'Manto', reason: 'Bônus concedido em sessão', createdAt: '2026-12-26T00:00:00Z' },
        { id: '3', stat: 'hpMax' as const, value: 5, source: 'Bênção', reason: 'Recompensa de missão', createdAt: '2026-12-26T00:00:00Z' },
        { id: '4', stat: 'initiative' as const, value: 3, source: 'Sentinela Arcana', reason: 'Encantamento temporário', createdAt: '2026-12-26T00:00:00Z' },
        { id: '5', stat: 'speedFeet' as const, value: 10, source: 'Botas', reason: 'Botas de Passo Longo', createdAt: '2026-12-26T00:00:00Z' },
        { id: '6', stat: 'saveDc' as const, value: 1, source: 'Grimório +1', reason: 'Foco arcano aprimorado', createdAt: '2026-12-26T00:00:00Z' },
        { id: '7', stat: 'attackBonus' as const, value: 2, source: 'Grimório +2', reason: 'Foco arcano raro', createdAt: '2026-12-26T00:00:00Z' },
      ],
    };

    expect(sumManualAdjustments(adjusted, 'ca').total).toBe(3);
    expect(sumManualAdjustments(adjusted, 'ca').items).toHaveLength(2);

    const after = computeCharacter(adjusted);
    expect(after.armorClass).toBe(before.armorClass + 3);
    expect(after.maxHp).toBe(before.maxHp + 5);
    expect(after.initiative).toBe(before.initiative + 3);
    expect(after.speedFeet).toBe(before.speedFeet + 10);
    expect(after.spellcasting.saveDc).toBe(before.spellcasting.saveDc + 1);
    expect(after.spellcasting.attackBonus).toBe(before.spellcasting.attackBonus + 2);
  });
});

describe('Refinamento — Interação de CA (Defesa sem Armadura, Escudo, Armadura) e deduplicação de peso', () => {
  it('Bárbaro soma Escudo (+2) à Defesa sem Armadura, mas vestir armadura substitui e emite aviso', () => {
    const barb = createBlankCharacter();
    barb.classId = 'barbaro';
    barb.level = 1;
    barb.featSelections = [];
    barb.baseAbilities = { str: 15, dex: 14, con: 16, int: 8, wis: 10, cha: 10 }; // DES +2, CON +3
    barb.backgroundAbilities = { mode: '2-1', plusTwo: 'str', plusOne: 'wis' };
    barb.equippedArmorId = undefined;
    barb.hasShield = true;

    const unarmoredWithShield = computeCharacter(barb);
    expect(unarmoredWithShield.armorClass).toBe(10 + 2 + 3 + 2); // 17
    expect(unarmoredWithShield.issues.some((i) => i.id === 'ca-barb-unarmored')).toBe(false);

    const wearingArmor = computeCharacter({ ...barb, equippedArmorId: 'gibao-de-peles', hasShield: false });
    expect(wearingArmor.armorClass).toBe(12 + 2); // 14 (armadura substitui Defesa sem Armadura)
    expect(wearingArmor.issues.some((i) => i.id === 'ca-barb-unarmored' && i.severity === 'aviso')).toBe(true);
  });

  it('Monge perde Defesa sem Armadura ao usar escudo ou armadura e recebe aviso discreto', () => {
    const monk = createBlankCharacter();
    monk.classId = 'monge';
    monk.level = 1;
    monk.featSelections = [];
    monk.baseAbilities = { str: 10, dex: 16, con: 14, int: 10, wis: 16, cha: 8 }; // +2 DES -> DES 18 (+4), SAB 16 (+3)
    monk.backgroundAbilities = { mode: '2-1', plusTwo: 'dex', plusOne: 'con' };
    monk.equippedArmorId = undefined;
    monk.hasShield = false;

    const pureMonk = computeCharacter(monk);
    expect(pureMonk.armorClass).toBe(17); // 10 + 4 (DES) + 3 (SAB)
    expect(pureMonk.issues.some((i) => i.id === 'ca-monk-unarmored')).toBe(false);

    const monkWithShield = computeCharacter({ ...monk, hasShield: true });
    expect(monkWithShield.armorClass).toBe(14); // 10 + DES (+4), sem SAB e sem +2 por falta de proficiência
    expect(monkWithShield.issues.some((i) => i.id === 'ca-monk-unarmored' && i.severity === 'aviso')).toBe(true);
    expect(monkWithShield.issues.some((i) => i.id === 'ca-shield-prof' && i.severity === 'aviso')).toBe(true);
  });

  it('não duplica peso nem valor quando armadura e escudo equipados estão listados no inventário', () => {
    const ch = createBlankCharacter();
    ch.equippedWeaponIds = [];
    ch.equippedArmorId = 'cota-de-malha';
    ch.hasShield = true;
    ch.inventoryItems = [];
    const withoutInv = computeCharacter(ch);

    ch.inventoryItems = [
      { id: 'arm-1', name: 'Cota de Malha', category: 'Armadura', quantity: 1, weightKg: 27.5, valueGp: 75, containerId: 'cintura', catalogRefId: 'cota-de-malha' },
      { id: 'shd-1', name: 'Escudo', category: 'Escudo', quantity: 1, weightKg: 3, valueGp: 10, containerId: 'cintura', catalogRefId: 'escudo' },
    ];
    const withInv = computeCharacter(ch);

    expect(withInv.encumbrance.totalCarriedKg).toBe(withoutInv.encumbrance.totalCarriedKg);
    expect(withInv.encumbrance.totalItemsGp).toBe(withoutInv.encumbrance.totalItemsGp);
  });
});


