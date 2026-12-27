import { SpellSchool } from '../../types/dnd2024';

export interface SpellPreparedRule {
  className: string;
  classId: string;
  when: string;
  count: string;
}

export interface SpellSchoolRule {
  school: SpellSchool;
  effects: string;
}

export const SPELL_CLASS_LABELS: Record<string, string> = {
  artifice: 'Artífice',
  bardo: 'Bardo',
  bruxo: 'Bruxo',
  clerigo: 'Clérigo',
  druida: 'Druida',
  feiticeiro: 'Feiticeiro',
  guardiao: 'Guardião',
  mago: 'Mago',
  paladino: 'Paladino',
};

/** Tabela Magias Preparadas por Classe — Livro do Jogador 2024, pág. 235 */
export const MAGIAS_PREPARADAS_POR_CLASSE: SpellPreparedRule[] = [
  { classId: 'artifice', className: 'Artífice', when: 'Termina um Descanso Longo', count: 'Qualquer uma' },
  { classId: 'bardo', className: 'Bardo', when: 'Avança um nível', count: 'Uma' },
  { classId: 'bruxo', className: 'Bruxo', when: 'Avança um nível', count: 'Uma' },
  { classId: 'clerigo', className: 'Clérigo', when: 'Termina um Descanso Longo', count: 'Qualquer uma' },
  { classId: 'druida', className: 'Druida', when: 'Termina um Descanso Longo', count: 'Qualquer uma' },
  { classId: 'feiticeiro', className: 'Feiticeiro', when: 'Avança um nível', count: 'Uma' },
  { classId: 'guardiao', className: 'Guardião', when: 'Termina um Descanso Longo', count: 'Uma' },
  { classId: 'mago', className: 'Mago', when: 'Termina um Descanso Longo', count: 'Qualquer uma' },
  { classId: 'paladino', className: 'Paladino', when: 'Termina um Descanso Longo', count: 'Uma' },
];

/** Tabela Escolas de Magia — Livro do Jogador 2024, pág. 236 */
export const ESCOLAS_DE_MAGIA: SpellSchoolRule[] = [
  { school: 'Abjuração', effects: 'Previne ou neutraliza efeitos nocivos' },
  { school: 'Adivinhação', effects: 'Revela informações' },
  { school: 'Encantamento', effects: 'Influencia mentes' },
  { school: 'Evocação', effects: 'Canaliza energia para criar efeitos que são muitas vezes destrutivos' },
  { school: 'Ilusão', effects: 'Engana os sentidos ou a mente' },
  { school: 'Invocação', effects: 'Transporta criaturas ou objetos' },
  { school: 'Necromancia', effects: 'Manipula a vida e a morte' },
  { school: 'Transmutação', effects: 'Transforma criaturas ou objetos' },
];

export const REGRAS_CONJURACAO_CAP7 = [
  {
    title: 'Conjuração e Armaduras',
    text: 'Você precisa ter treinamento com a armadura que está vestindo para conseguir conjurar magias enquanto a usa. De outra forma, a armadura impede que você conjure adequadamente.',
  },
  {
    title: 'Magias Sempre Preparadas',
    text: 'Algumas características podem fornecer uma magia que você mantém sempre preparada. Uma magia sempre preparada não conta no número máximo de magias da sua lista preparada.',
  },
  {
    title: 'Uma Magia com Espaço de Magia por Turno',
    text: 'Em um turno, você pode usar apenas um espaço de magia para conjurar uma magia, não podendo, por exemplo, usar um espaço com a ação Usar Magia e outro com uma Ação Bônus no mesmo turno.',
  },
  {
    title: 'Rituais',
    text: 'Certas magias possuem o marcador Ritual. A versão Ritual leva 10 minutos a mais para ser conjurada, mas não utiliza um espaço de magia. Para conjurar como Ritual, é necessário tê-la preparada.',
  },
  {
    title: 'Tempos de Conjuração Mais Longos',
    text: 'Ao conjurar uma magia com tempo de 1 minuto ou mais (incluindo Rituais), você deve executar a ação Usar Magia a cada turno e manter a Concentração. Se interrompida, a magia falha sem gastar o espaço.',
  },
  {
    title: 'Componentes (V, S, M)',
    text: 'Verbal (V): palavras esotéricas audíveis (falha se amordaçado/silenciado). Somático (S): gestos com pelo menos uma mão livre. Material (M): substituível por Bolsa de Componentes ou Foco de Conjuração se não tiver custo e não for consumido.',
  },
  {
    title: 'CD e Ataque Mágico',
    text: 'CD para evitar magia = 8 + modificador de atributo de conjuração + Bônus de Proficiência. Modificador de ataque mágico = modificador de atributo de conjuração + Bônus de Proficiência.',
  },
  {
    title: 'Combinando Efeitos Mágicos',
    text: 'Efeitos de diferentes magias se acumulam. A mesma magia conjurada várias vezes não se acumula — aplica-se apenas o efeito mais potente (ou o mais recente, se empatados).',
  },
  {
    title: 'Identificando uma Magia em Andamento',
    text: 'Para identificar uma magia não instantânea pelos efeitos causados enquanto dura, execute a ação Analisar e obtenha sucesso em um teste de Inteligência (Arcanismo) CD 15.',
  },
  {
    title: 'Áreas de Efeito',
    text: 'Cilindro, Cone, Cubo, Emanação, Esfera ou Linha — todas exigem um caminho livre até o alvo/ponto de origem (sem Cobertura Total).',
  },
];
