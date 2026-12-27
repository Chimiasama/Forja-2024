import { describe, expect, it } from 'vitest';
import { SPELLS } from '../../data/spells';
import { computeCharacter, createBlankCharacter } from '../calculator';
import {
  getSpellSourceQuotas,
  replaceSourceSpellList,
  resolveSpellSourceSelections,
  setSpellInSource,
} from '../spellSources';

function buildDrowSorcererGuide() {
  const ch = createBlankCharacter();
  ch.classId = 'feiticeiro';
  ch.level = 1;
  ch.speciesId = 'elfo';
  ch.lineageId = 'drow';
  ch.backgroundId = 'guia';
  ch.selectedCantripIds = [];
  ch.preparedSpellIds = [];
  ch.featSelections = [
    {
      slotId: 'bg-origin',
      sourceLabel: 'Antecedente: Guia',
      levelAcquired: 1,
      allowedCategories: ['Origem'],
      featId: 'iniciado-em-magia-druida',
    },
  ];
  return ch;
}

describe('Magias por Fonte (D&D 2024 — Feiticeiro + Elfo Drow + Guia)', () => {
  it('separa cotas de Feiticeiro (4 trq / 2 magias) e Iniciado em Magia: Druida (2 trq / 1 magia)', () => {
    const ch = buildDrowSorcererGuide();
    const comp = computeCharacter(ch);
    const quotas = getSpellSourceQuotas(ch, comp);

    expect(quotas).toHaveLength(2);
    const sorc = quotas.find((q) => q.id === 'class:feiticeiro')!;
    const druidFeat = quotas.find((q) => q.id === 'feat:iniciado-em-magia-druida')!;

    expect(sorc).toBeDefined();
    expect(sorc.classIds).toEqual(['feiticeiro']);
    expect(sorc.maxCantrips).toBe(4);
    expect(sorc.maxSpells).toBe(2);
    expect(sorc.maxSpellCircle).toBe(1);

    expect(druidFeat).toBeDefined();
    expect(druidFeat.classIds).toEqual(['druida']);
    expect(druidFeat.maxCantrips).toBe(2);
    expect(druidFeat.maxSpells).toBe(1);
    expect(druidFeat.maxSpellCircle).toBe(1);
  });

  it('impede preencher os slots de Feiticeiro com truques exclusivos de Druida e respeita o limite de 2+1', () => {
    const ch = buildDrowSorcererGuide();
    const comp = computeCharacter(ch);
    const quotas = getSpellSourceQuotas(ch, comp);

    const druidOnlyCantrips = SPELLS.filter(
      (s) => s.level === 0 && s.classIds.includes('druida') && !s.classIds.includes('feiticeiro')
    );
    const sorcOnlyCantrips = SPELLS.filter(
      (s) => s.level === 0 && s.classIds.includes('feiticeiro') && !s.classIds.includes('druida')
    );
    const druidOnlyLevel1 = SPELLS.filter(
      (s) => s.level === 1 && s.classIds.includes('druida') && !s.classIds.includes('feiticeiro')
    );
    const sorcOnlyLevel1 = SPELLS.filter(
      (s) => s.level === 1 && s.classIds.includes('feiticeiro') && !s.classIds.includes('druida')
    );

    expect(druidOnlyCantrips.length).toBeGreaterThanOrEqual(3);
    expect(sorcOnlyCantrips.length).toBeGreaterThanOrEqual(4);
    expect(druidOnlyLevel1.length).toBeGreaterThanOrEqual(2);
    expect(sorcOnlyLevel1.length).toBeGreaterThanOrEqual(2);

    // Tentar adicionar truque exclusivo de Druida na cota de Feiticeiro -> BLOQUEADO
    const blocked1 = setSpellInSource(
      ch,
      quotas,
      SPELLS,
      'class:feiticeiro',
      'cantrip',
      druidOnlyCantrips[0].id
    );
    expect(blocked1.selectedCantripIds).toHaveLength(0);

    // Tentar adicionar 3 truques de Druida na cota de Iniciado em Magia (Druida) -> só aceita 2
    let next = ch;
    next = setSpellInSource(next, quotas, SPELLS, 'feat:iniciado-em-magia-druida', 'cantrip', druidOnlyCantrips[0].id);
    next = setSpellInSource(next, quotas, SPELLS, 'feat:iniciado-em-magia-druida', 'cantrip', druidOnlyCantrips[1].id);
    next = setSpellInSource(next, quotas, SPELLS, 'feat:iniciado-em-magia-druida', 'cantrip', druidOnlyCantrips[2].id);
    expect(next.spellSourceSelections?.['feat:iniciado-em-magia-druida'].cantripIds).toHaveLength(2);

    // Tentar adicionar magia exclusiva de Feiticeiro na cota de Druida -> BLOQUEADO
    const blocked2 = setSpellInSource(
      next,
      quotas,
      SPELLS,
      'feat:iniciado-em-magia-druida',
      'spell',
      sorcOnlyLevel1[0].id
    );
    expect(blocked2.spellSourceSelections?.['feat:iniciado-em-magia-druida'].spellIds ?? []).toHaveLength(0);

    // Preenche corretamente 4 truques de Feiticeiro + 2 magias de Feiticeiro + 1 magia de Druida
    next = replaceSourceSpellList(
      next,
      quotas,
      SPELLS,
      'class:feiticeiro',
      'cantrip',
      sorcOnlyCantrips.slice(0, 4).map((s) => s.id)
    );
    next = replaceSourceSpellList(
      next,
      quotas,
      SPELLS,
      'class:feiticeiro',
      'spell',
      sorcOnlyLevel1.slice(0, 2).map((s) => s.id)
    );
    next = setSpellInSource(
      next,
      quotas,
      SPELLS,
      'feat:iniciado-em-magia-druida',
      'spell',
      druidOnlyLevel1[0].id
    );

    expect(next.selectedCantripIds).toHaveLength(6); // 4 Feiticeiro + 2 Druida
    expect(next.preparedSpellIds).toHaveLength(3); // 2 Feiticeiro + 1 Druida
    expect(next.spellSourceSelections?.['class:feiticeiro'].cantripIds).toHaveLength(4);
    expect(next.spellSourceSelections?.['feat:iniciado-em-magia-druida'].cantripIds).toHaveLength(2);
    expect(next.spellSourceSelections?.['class:feiticeiro'].spellIds).toHaveLength(2);
    expect(next.spellSourceSelections?.['feat:iniciado-em-magia-druida'].spellIds).toHaveLength(1);
  });

  it('impede que uma ficha legada com 6 truques exclusivos de Druida invada a cota de Feiticeiro', () => {
    const druidOnlyCantrips = SPELLS.filter(
      (s) => s.level === 0 && s.classIds.includes('druida') && !s.classIds.includes('feiticeiro')
    );
    const legacy = buildDrowSorcererGuide();
    legacy.selectedCantripIds = druidOnlyCantrips.slice(0, 6).map((s) => s.id);
    delete legacy.spellSourceSelections;

    const comp = computeCharacter(legacy);
    const quotas = getSpellSourceQuotas(legacy, comp);
    const resolved = resolveSpellSourceSelections(legacy, quotas, SPELLS);

    expect(resolved['class:feiticeiro'].cantripIds).toHaveLength(0);
    expect(resolved['feat:iniciado-em-magia-druida'].cantripIds).toHaveLength(2);
  });
});
