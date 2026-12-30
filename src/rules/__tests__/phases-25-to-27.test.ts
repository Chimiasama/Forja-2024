import { describe, expect, it } from 'vitest';
import { getUpcastEffect } from '../spellMeta';
import { Spell } from '../../types/dnd2024';

const fireball: Spell = {
  id: 'bola-de-fogo',
  name: 'Bola de Fogo',
  source: 'PHB 2024',
  sourceStatus: 'doc',
  level: 3,
  school: 'Evocação',
  castingTime: '1 Ação',
  range: '45 m',
  components: { v: true, s: true, m: 'guano de morcego e enxofre' },
  duration: 'Instantânea',
  concentration: false,
  ritual: false,
  classIds: ['feiticeiro', 'mago'],
  summary: '8d6 ígneo em esfera de 6 m.',
  description: 'Explosão de fogo.',
  higherLevels: 'O dano aumenta em 1d6 para cada círculo acima do 3º.',
};

const holdPerson: Spell = {
  id: 'imobilizar-pessoa',
  name: 'Imobilizar Pessoa',
  source: 'PHB 2024',
  sourceStatus: 'doc',
  level: 2,
  school: 'Encantamento',
  castingTime: '1 Ação',
  range: '18 m',
  components: { v: true, s: true, m: 'pedaço de ferro' },
  duration: 'Concentração, até 1 min',
  concentration: true,
  ritual: false,
  classIds: ['bardo', 'bruxo', 'clerigo', 'druida', 'feiticeiro', 'mago'],
  summary: 'Paralisa um humanoide.',
  description: 'Alvo fica Paralisado.',
  higherLevels: 'Você pode escolher um alvo adicional para cada círculo acima do 2º.',
};

describe('Fase 26 — Upcasting opcional (getUpcastEffect)', () => {
  it('retorna null no círculo base para magias comuns sem invocação', () => {
    expect(getUpcastEffect(fireball, 3)).toBeNull();
  });

  it('calcula dados extras corretamente ao conjurar em círculo superior', () => {
    const up5 = getUpcastEffect(fireball, 5);
    expect(up5).not.toBeNull();
    expect(up5!.delta).toBe(2);
    expect(up5!.extraDice).toBe('2d6');
    expect(up5!.summary).toContain('+2d6');
  });

  it('calcula alvos adicionais corretamente ao conjurar em círculo superior', () => {
    const up4 = getUpcastEffect(holdPerson, 4);
    expect(up4).not.toBeNull();
    expect(up4!.delta).toBe(2);
    expect(up4!.extraTargets).toBe(2);
    expect(up4!.summary).toContain('+2 alvos');
  });

  it('retorna null para truques (círculo 0)', () => {
    expect(getUpcastEffect({ ...fireball, level: 0 }, 5)).toBeNull();
  });
});
