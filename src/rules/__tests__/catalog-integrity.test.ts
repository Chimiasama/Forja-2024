import { describe, expect, it } from 'vitest';
import { COMPENDIUM } from '../../data';
import { SPELLS } from '../../data/spells';
import { SOURCE_BOOKS, resolveSourceBookId } from '../../data/sources';
import { SUBCLASS_ALWAYS_PREPARED_SPELLS } from '../autoSpells';

describe('Integridade completa do catálogo (PHB 2024 + Suplementos)', () => {
  const allSubclasses = COMPENDIUM.classes.flatMap((c) =>
    c.subclasses.map((sc) => ({ ...sc, classId: c.id }))
  );

  it('possui os totais esperados e zero IDs duplicados em todas as coleções', () => {
    const assertUniqueIds = (label: string, arr: { id: string }[]) => {
      const seen = new Set<string>();
      const dups: string[] = [];
      for (const item of arr) {
        if (seen.has(item.id)) dups.push(item.id);
        seen.add(item.id);
      }
      expect(dups, `IDs duplicados em ${label}`).toEqual([]);
    };

    expect(COMPENDIUM.classes.length).toBeGreaterThanOrEqual(13);
    expect(allSubclasses.length).toBeGreaterThanOrEqual(141);
    expect(COMPENDIUM.species.length).toBeGreaterThanOrEqual(30);
    expect(COMPENDIUM.backgrounds.length).toBeGreaterThanOrEqual(75);
    expect(COMPENDIUM.feats.length).toBeGreaterThanOrEqual(208);
    expect(SPELLS.length).toBeGreaterThanOrEqual(666);

    assertUniqueIds('classes', COMPENDIUM.classes);
    assertUniqueIds('subclasses', allSubclasses);
    assertUniqueIds('species', COMPENDIUM.species);
    assertUniqueIds('backgrounds', COMPENDIUM.backgrounds);
    assertUniqueIds('feats', COMPENDIUM.feats);
    assertUniqueIds('spells', SPELLS);
  });

  it('não possui nomes duplicados de magias nem campos essenciais vazios', () => {
    const names = new Set<string>();
    const dupNames: string[] = [];
    const incomplete: string[] = [];

    for (const sp of SPELLS) {
      const key = sp.name.trim().toLowerCase();
      if (names.has(key)) dupNames.push(sp.name);
      names.add(key);

      if (
        !sp.description ||
        sp.description.trim().length < 30 ||
        !sp.summary?.trim() ||
        !sp.castingTime?.trim() ||
        !sp.range?.trim() ||
        !sp.duration?.trim() ||
        !sp.school?.trim() ||
        !sp.classIds?.length
      ) {
        incomplete.push(`${sp.id} (${sp.name})`);
      }
    }

    expect(dupNames, 'Nomes duplicados de magias').toEqual([]);
    expect(incomplete, 'Magias com campos incompletos').toEqual([]);
  });

  it('todos os antecedentes apontam para um talento de origem existente e válido', () => {
    const featIds = new Set(COMPENDIUM.feats.map((f) => f.id));
    const broken = COMPENDIUM.backgrounds
      .filter((bg) => !featIds.has(bg.originFeatId))
      .map((bg) => `${bg.id} -> ${bg.originFeatId}`);
    expect(broken, 'Antecedentes com originFeatId quebrado').toEqual([]);
  });

  it('todos os talentos possuem benefits[] e todas as subclasses possuem features[]', () => {
    const emptyFeats = COMPENDIUM.feats
      .filter((f) => !f.benefits || f.benefits.length === 0 || f.benefits.some((b) => !b.trim()))
      .map((f) => f.id);
    const emptySubs = allSubclasses
      .filter((s) => !s.features || s.features.length === 0)
      .map((s) => s.id);
    const emptySpecies = COMPENDIUM.species
      .filter((s) => !s.traits || s.traits.length === 0)
      .map((s) => s.id);

    expect(emptyFeats, 'Talentos sem benefits[]').toEqual([]);
    expect(emptySubs, 'Subclasses sem features[]').toEqual([]);
    expect(emptySpecies, 'Espécies sem traits[]').toEqual([]);
  });

  it('todas as magias sempre preparadas de subclasse (autoSpells.ts) existem no catálogo', () => {
    const byName = new Map(SPELLS.map((s) => [s.name.toLowerCase(), s.id]));
    const missing: string[] = [];

    for (const [subId, entry] of Object.entries(SUBCLASS_ALWAYS_PREPARED_SPELLS)) {
      for (const tier of entry.byLevel) {
        for (const spellName of tier.spells) {
          if (!byName.has(spellName.toLowerCase())) {
            missing.push(`${subId} (nv. ${tier.level}): ${spellName}`);
          }
        }
      }
    }

    expect(missing, 'Magias de autoSpells.ts não encontradas em SPELLS').toEqual([]);
  });

  it('todas as origens (source) de suplementos estão registradas em SOURCE_BOOKS', () => {
    const unknown = new Set<string>();
    const check = (source: string | undefined) => {
      if (!source) return;
      const resolved = resolveSourceBookId(source);
      if (!(resolved in SOURCE_BOOKS)) unknown.add(`${source} -> ${resolved}`);
    };
    for (const c of COMPENDIUM.classes) check(c.source);
    for (const sc of allSubclasses) check(sc.source);
    for (const sp of COMPENDIUM.species) check(sp.source);
    for (const bg of COMPENDIUM.backgrounds) check(bg.source);
    for (const f of COMPENDIUM.feats) check(f.source);
    for (const s of SPELLS) check(s.source);

    expect(Array.from(unknown)).toEqual([]);
  });

  it('Orbe Cromático preserva custo material exato (50 PO) e descrição completa', () => {
    const orbe = SPELLS.find((s) => s.id === 'orbe-cromatico');
    expect(orbe).toBeDefined();
    expect(orbe!.components.m).toMatch(/50/);
    expect(orbe!.description.length).toBeGreaterThan(150);
  });
});
