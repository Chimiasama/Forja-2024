import { describe, expect, it } from 'vitest';
import { COMPENDIUM } from '../../data';
import {
  NAME_GENDER_OPTIONS,
  NAME_SPECIES_OPTIONS,
  NAME_THEME_OPTIONS,
  SPECIES_NAME_POOLS,
  THEME_POOLS,
  countNameDatabaseStats,
  generateCharacterName,
  generateCharacterNameBatch,
} from '../../data/names';

describe('Gerador de Nomes D&D 2024', () => {
  it('cobre todas as 10 espécies oficiais do compêndio', () => {
    for (const sp of COMPENDIUM.species) {
      expect(sp.id in SPECIES_NAME_POOLS).toBe(true);
      const pool = SPECIES_NAME_POOLS[sp.id as keyof typeof SPECIES_NAME_POOLS];
      expect(pool.masculino.length).toBeGreaterThanOrEqual(18);
      expect(pool.feminino.length).toBeGreaterThanOrEqual(18);
      expect(pool.neutro.length).toBeGreaterThanOrEqual(15);
      expect(pool.sobrenomes.length).toBeGreaterThanOrEqual(15);
    }
  });

  it('possui um banco amplo com centenas de nomes, sobrenomes e títulos', () => {
    const stats = countNameDatabaseStats();
    expect(stats.firstNames).toBeGreaterThanOrEqual(600);
    expect(stats.surnames).toBeGreaterThanOrEqual(200);
    expect(stats.titles).toBeGreaterThanOrEqual(50);
  });

  it('gera nomes válidos em todas as combinações de gênero, espécie e tema', () => {
    for (const g of NAME_GENDER_OPTIONS) {
      for (const sp of NAME_SPECIES_OPTIONS) {
        for (const t of NAME_THEME_OPTIONS) {
          const name = generateCharacterName({
            gender: g.id,
            species: sp.id,
            theme: t.id,
            titleMode: 'sempre',
            includeSurname: true,
          });
          expect(name.trim().length).toBeGreaterThan(3);
          expect(name).not.toContain('undefined');
          expect(name).not.toContain('null');
        }
      }
    }
  });

  it('respeita o modo sem título e sem sobrenome', () => {
    const allTitles = Object.values(THEME_POOLS).flatMap((t) => [
      ...t.prefixos.flatMap((p) => [p.m, p.f, p.n]),
      ...t.sufixos.flatMap((s) => [s.m, s.f, s.n]),
    ]);
    for (let i = 0; i < 40; i += 1) {
      const name = generateCharacterName({
        gender: 'neutro',
        species: 'elfo',
        theme: 'heroi',
        titleMode: 'nunca',
        includeSurname: false,
      });
      expect(name.includes(',')).toBe(false);
      expect(allTitles.some((title) => name.includes(`, ${title}`))).toBe(false);
    }
  });

  it('gera lotes com alta variedade sem repetição imediata', () => {
    const batch = generateCharacterNameBatch(
      {
        gender: 'qualquer',
        species: 'todas',
        theme: 'qualquer',
        titleMode: 'as_vezes',
        includeSurname: true,
      },
      30
    );
    expect(batch.length).toBe(30);
    expect(new Set(batch).size).toBe(30);
  });

  it('evita nomes cotidianos reais e prioriza sonoridade de alta fantasia', () => {
    const mundaneFirst = [
      'Adriano', 'Bruno', 'Carlos', 'Eduardo', 'Felipe', 'Gabriel', 'João',
      'Lucas', 'Marcos', 'Mateus', 'Pedro', 'Rafael', 'Ricardo', 'Rodrigo',
      'Thiago', 'Ana', 'Amanda', 'Beatriz', 'Camila', 'Fernanda', 'Giovanna',
      'Isabela', 'Júlia', 'Letícia', 'Mariana', 'Natália', 'Rafaela', 'Zé',
    ];
    const mundaneSurnames = [
      'Gomes', 'Silva', 'Santos', 'Oliveira', 'Ferreira', 'Almeida', 'Pereira',
      'Barbosa', 'Cavalcanti', 'Vasconcelos', 'Ribeiro', 'Martins', 'Sousa',
    ];

    for (const pool of [SPECIES_NAME_POOLS.humano, SPECIES_NAME_POOLS.generico, SPECIES_NAME_POOLS.aasimar]) {
      const allFirst = [...pool.masculino, ...pool.feminino, ...pool.neutro];
      for (const bad of mundaneFirst) {
        expect(allFirst).not.toContain(bad);
      }
      for (const bad of mundaneSurnames) {
        expect(pool.sobrenomes).not.toContain(bad);
      }
    }

    expect(SPECIES_NAME_POOLS.humano.masculino).toContain('Afrian');
    expect(SPECIES_NAME_POOLS.humano.masculino).toContain('Arkin');
    expect(SPECIES_NAME_POOLS.humano.sobrenomes).toContain('Geist');
    expect(SPECIES_NAME_POOLS.humano.sobrenomes).toContain('Gorus');
  });
});
