import { Species } from '../types/dnd2024';

/**
 * Estrutura base de Espécies (D&D 2024).
 * Adicione ou substitua entradas com os dados da pasta /doc/01_especies.md.
 */
export const SPECIES: Species[] = [
  {
    id: 'humano',
    name: 'Humano',
    source: 'PHB 2024 (esqueleto)',
    sourceStatus: 'exemplo',
    summary: 'Versáteis e resilientes, começam com Inspiração Heroica após Descanso Longo, uma perícia extra e um Talento de Origem adicional.',
    creatureType: 'Humanoide',
    baseSpeed: 30,
    sizes: ['Médio', 'Pequeno'],
    extraOriginFeatCount: 1,
    extraSkillChoiceCount: 1,
    traits: [
      {
        id: 'humano-engenhoso',
        name: 'Engenhoso',
        description: 'Você ganha Inspiração Heroica sempre que terminar um Descanso Longo.',
      },
      {
        id: 'humano-habilidoso',
        name: 'Habilidoso',
        description: 'Você ganha proficiência em uma perícia à sua escolha.',
      },
      {
        id: 'humano-versatil',
        name: 'Versátil',
        description: 'Você ganha um Talento de Origem à sua escolha (automatizado na etapa Talentos).',
      },
    ],
  },
  {
    id: 'elfo',
    name: 'Elfo',
    source: 'PHB 2024 (esqueleto)',
    sourceStatus: 'exemplo',
    summary: 'Seres feéricos de sentidos aguçados e linhagens mágicas distintas (Alto Elfo, Elfo da Floresta, Drow).',
    creatureType: 'Humanoide',
    baseSpeed: 30,
    sizes: ['Médio'],
    darkvision: 60,
    traits: [
      {
        id: 'elfo-visao',
        name: 'Visão no Escuro',
        description: 'Alcance de 18 m (60 pés) na escuridão como penumbra.',
      },
      {
        id: 'elfo-ancestralidade',
        name: 'Ancestralidade Feérica',
        description: 'Vantagem em salvaguardas para evitar ou encerrar a condição Enfeitiçado.',
      },
      {
        id: 'elfo-transe',
        name: 'Transe',
        description: 'Completa um Descanso Longo em 4 horas de meditação consciente.',
      },
    ],
    lineages: [
      {
        id: 'alto-elfo',
        name: 'Alto Elfo',
        description: 'Aprende o truque Prestidigitação (trocável após Descanso Longo) e magias arcanas nos níveis 3 e 5.',
        extraTraits: ['Nível 1: Prestidigitação', 'Nível 3: Detectar Magia', 'Nível 5: Passo Nebuloso'],
      },
      {
        id: 'elfo-da-floresta',
        name: 'Elfo da Floresta',
        description: 'Deslocamento base aumenta para 10,5 m (35 pés) e recebe magias ligadas à natureza.',
        extraTraits: ['Nível 1: Arte Druídica', 'Nível 3: Passos Longos', 'Nível 5: Passos sem Pegadas'],
      },
      {
        id: 'drow',
        name: 'Drow',
        description: 'Visão no Escuro ampliada para 36 m (120 pés) e magias sombrias nos níveis 1, 3 e 5.',
        extraTraits: ['Nível 1: Luzes Dançantes', 'Nível 3: Fogo das Fadas', 'Nível 5: Escuridão'],
      },
    ],
  },
  {
    id: 'anao',
    name: 'Anão',
    source: 'PHB 2024 (esqueleto)',
    sourceStatus: 'exemplo',
    summary: 'Povo vigoroso das profundezas, com +1 PV por nível, resistência a veneno e Sentido Sísmico.',
    creatureType: 'Humanoide',
    baseSpeed: 30,
    sizes: ['Médio'],
    darkvision: 120,
    bonusHpPerLevel: 1,
    traits: [
      {
        id: 'anao-visao',
        name: 'Visão no Escuro',
        description: 'Alcance de 36 m (120 pés).',
      },
      {
        id: 'anao-resiliencia',
        name: 'Resiliência Anã',
        description: 'Resistência a dano de veneno e Vantagem em salvaguardas para evitar Envenenado.',
      },
      {
        id: 'anao-tenacidade',
        name: 'Tenacidade Anã',
        description: 'Seu máximo de Pontos de Vida aumenta em +1 por nível (aplicado automaticamente).',
      },
      {
        id: 'anao-sismico',
        name: 'Conhecimento da Pedra',
        description: 'Como Ação Bônus sobre pedra, ganha Sentido Sísmico de 18 m por 10 minutos.',
      },
    ],
  },
  {
    id: 'halfling',
    name: 'Halfling',
    source: 'PHB 2024 (esqueleto)',
    sourceStatus: 'exemplo',
    summary: 'Ágeis e afortunados, capazes de rerrolar resultados 1 naturais em Testes de D20.',
    creatureType: 'Humanoide',
    baseSpeed: 30,
    sizes: ['Pequeno'],
    traits: [
      {
        id: 'halfling-bravo',
        name: 'Bravo',
        description: 'Vantagem em salvaguardas contra a condição Amedrontado.',
      },
      {
        id: 'halfling-agilidade',
        name: 'Agilidade Halfling',
        description: 'Pode atravessar o espaço de qualquer criatura de tamanho maior que o seu.',
      },
      {
        id: 'halfling-sorte',
        name: 'Sorte',
        description: 'Quando rolar 1 no d20 em um Teste de D20, pode rerrolar o dado (use o novo valor).',
      },
    ],
  },
];
