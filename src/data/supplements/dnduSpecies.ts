import { Species } from '../../types/dnd2024';

/**
 * 4 Novas Espécies de D&D Unleashed: The Elements and Beyond (D&DU — conteúdo 2024).
 * Tradução integral para PT-BR, com medidas em metros (baseSpeed em pés conforme interface).
 */
export const DNDU_SPECIES: Species[] = [
  {
    id: 'dndu-corvian',
    name: 'Corviano',
    source: 'dndu-eab',
    sourceStatus: 'doc',
    creatureType: 'Humanoide',
    baseSpeed: 25,
    sizes: ['Médio'],
    darkvision: 60,
    heightNote: 'Médio (aprox. 1,8–2,1 m, 45–63 kg, postura esguia e levemente curvada).',
    summary:
      'Avianos semelhantes a corvos com voo curto (4,5 m), Visão no Escuro 18 m, História, memória fotográfica, imunidade à surpresa, garras e vigilância durante o sono.',
    traits: [
      {
        id: 'cor-voo',
        level: 1,
        name: 'Voo Desajeitado',
        description:
          'Você possui Deslocamento de Voo de 4,5 m, mas cai ao final do seu turno se ainda estiver no ar, a menos que consiga impedir a queda. Para usar este deslocamento, não pode estar vestindo armadura média ou pesada.',
      },
      {
        id: 'cor-visao',
        level: 1,
        name: 'Visão no Escuro',
        description: 'Você possui Visão no Escuro com alcance de 18 m.',
      },
      {
        id: 'cor-historia',
        level: 1,
        name: 'Memória para Saberes',
        description: 'Você tem proficiência na perícia História.',
      },
      {
        id: 'cor-memoria',
        level: 1,
        name: 'Nunca Esquecer, Nunca Perdoar',
        description:
          'Você possui memória fotográfica e não esquece nada por pelo menos 1 ano. Sempre reconhece um rosto visto ou voz ouvida no último ano (salvo disfarce) e tem Vantagem em testes ou salvaguardas para desvendar tais disfarces. Se viu ou ouviu uma criatura lhe causar dano, a lembrança do rosto ou voz dela dura para sempre e não pode ser apagada por magia.',
      },
      {
        id: 'cor-paranoia',
        level: 1,
        name: 'Paranoia e Um Olho Aberto',
        description:
          'Você não pode ficar Surpreso enquanto estiver consciente. Além disso, permanece plenamente atento aos arredores mesmo dormindo ou inconsciente (inclusive por sono mágico) e tem Vantagem em salvaguardas para resistir ao sono mágico.',
      },
      {
        id: 'cor-garras',
        level: 1,
        name: 'Garras',
        description:
          'Você é proficiente com seus Ataques Desarmados, que causam 1d4 de dano Cortante ao acertar.',
      },
    ],
  },
  {
    id: 'dndu-crystalkin',
    name: 'Cristalino',
    source: 'dndu-eab',
    sourceStatus: 'doc',
    creatureType: 'Humanoide',
    baseSpeed: 30,
    sizes: ['Médio'],
    heightNote: 'Médio (aprox. 1,5–1,95 m, corpo feito de cristal vivo).',
    summary:
      'Humanoides de cristal vivo nascidos da Cristal-Mãe no Plano Astral — CA natural 12 + DES, Resistência Venenosa, imune a doenças e duas linhagens (Mente-de-Estilhaço e Coração-de-Vidro).',
    traits: [
      {
        id: 'cri-metabolismo',
        level: 1,
        name: 'Metabolismo de Cristal',
        description:
          'Seu corpo é feito de cristal vivo em vez de carne:\n• Você tem Vantagem em salvaguardas contra ficar Envenenado e Resistência a dano Venenoso.\n• Você é imune a doenças, não possui sangue e não precisa comer, beber nem respirar.\n• Sem armadura, sua CA é 12 + seu modificador de Destreza (escudos se aplicam normalmente).',
      },
      {
        id: 'cri-eterno',
        level: 1,
        name: 'Atemporal',
        description:
          'Você não envelhece e é imune a efeitos mágicos de envelhecimento.',
      },
    ],
    lineages: [
      {
        id: 'dndu-shardmind',
        name: 'Mente-de-Estilhaço (Shardmind)',
        source: 'dndu-eab',
        description:
          'Lógicos e ligados à Cristal-Mãe: Híbrido Aberrante (Humanoide e Aberração), Repouso Astral (4 h meditando) e Resistência a dano Psíquico.',
        extraTraits: [
          'Híbrido Aberrante: Você possui dois tipos de criatura — Humanoide e Aberração.',
          'Repouso Astral: Você não precisa dormir (imune ao sono mágico). Em vez disso, medita por 4 horas consciente dos arredores para obter um Descanso Longo.',
          'Mente Cristalina: Você tem Resistência a dano Psíquico.',
          'Idiomas: Comum, Subterrâneo (Deep Speech) e mais um idioma à sua escolha.',
        ],
      },
      {
        id: 'dndu-glassheart',
        name: 'Coração-de-Vidro (Glassheart)',
        source: 'dndu-eab',
        description:
          'Purificados pela luz celestial: Híbrido Celestial (Humanoide e Celestial), proficiência em Intuição e Resistência a dano Radiante.',
        extraTraits: [
          'Híbrido Celestial: Você possui dois tipos de criatura — Humanoide e Celestial.',
          'Empático: Você tem proficiência na perícia Intuição.',
          'Translúcido: Você tem Resistência a dano Radiante.',
          'Idiomas: Comum, Celestial e mais um idioma à sua escolha.',
        ],
      },
    ],
  },
  {
    id: 'dndu-deepling',
    name: 'Abissal',
    source: 'dndu-eab',
    sourceStatus: 'doc',
    creatureType: 'Humanoide',
    baseSpeed: 25,
    sizes: ['Médio'],
    darkvision: 120,
    heightNote: 'Médio (altura maleável entre 0,9 m e 2,7 m; mais robusto que humanos).',
    summary:
      'Povo aquático tentacular de mente distribuída — Visão no Escuro 36 m, natação 9 m, anfíbio, Resistência Psíquica, camuflagem/disfarce corporal e passagem por frestas estreitas.',
    traits: [
      {
        id: 'abi-visao',
        level: 1,
        name: 'Visão no Escuro Superior',
        description: 'Você possui Visão no Escuro com alcance de 36 m.',
      },
      {
        id: 'abi-anfibio',
        level: 1,
        name: 'Anfíbio',
        description:
          'Você tem Deslocamento de Natação de 9 m e pode respirar tanto ar quanto água.',
      },
      {
        id: 'abi-mente',
        level: 1,
        name: 'Mente Distribuída',
        description:
          'Você tem Resistência a dano Psíquico e estar Atordoado não impede você de se mover.',
      },
      {
        id: 'abi-forma',
        level: 1,
        name: 'Forma Dinâmica',
        description:
          'Como uma ação, você pode alterar sua altura entre 0,9 m e 2,7 m, adotando a forma disfarçada de uma criatura ou objeto Pequeno ou Médio (Vantagem em testes para se passar pela forma) ou camuflando-se no ambiente (sem armadura, pode tentar Esconder-se mesmo visível, com Desvantagem). Não altera roupas ou equipamento.',
      },
      {
        id: 'abi-corpo',
        level: 1,
        name: 'Corpo Mole',
        description:
          'Seu corpo sem ossos (exceto o bico) permite espremer-se por espaços de até 7,5 cm de largura (deslocamento reduzido a 0,3 m em frestas menores que 30 cm, sem incluir equipamento). Além disso, ignora quaisquer penalidades de ambientes submarinos profundos.',
      },
    ],
  },
  {
    id: 'dndu-fairy',
    name: 'Fada',
    source: 'dndu-eab',
    sourceStatus: 'doc',
    creatureType: 'Humanoide',
    baseSpeed: 10,
    sizes: ['Pequeno'],
    heightNote: 'Miúdo (aprox. 12–25 cm de altura, 1–1,5 kg; registrado como Pequeno no seletor de ficha).',
    summary:
      'Fadas aladas minúsculas com voo 9 m, Híbrido Feérico (Humanoide e Feérico), Corpo Frágil e três linhagens: Pixie, Sprite e Travessa.',
    traits: [
      {
        id: 'fad-voo',
        level: 1,
        name: 'Voo das Fadas',
        description:
          'Você possui Deslocamento de Voo de 9 m (não pode estar vestindo armadura média ou pesada). Enquanto voa usando este deslocamento, tem Desvantagem em salvaguardas de Força e Constituição contra ser empurrado, puxado ou derrubado.',
      },
      {
        id: 'fad-hibrido',
        level: 1,
        name: 'Híbrido Feérico',
        description:
          'Você possui dois tipos de criatura — Humanoide e Feérico — podendo ser afetado por efeitos que funcionem em qualquer um dos dois.',
      },
      {
        id: 'fad-corpo',
        level: 1,
        name: 'Corpo Frágil',
        description:
          'Por seu tamanho diminuto, você não pode empunhar armas Pesadas, tem Desvantagem em testes de Força e reduz pela metade qualquer dano Contundente, Perfurante ou Cortante causado por seus ataques com arma.',
      },
    ],
    lineages: [
      {
        id: 'dndu-pixie',
        name: 'Pixie',
        source: 'dndu-eab',
        description:
          'Travessas e brilhantes: Druidismo e Luzes Dançantes (truques), Sono (nv. 3), Invisibilidade (nv. 5), foco arcano com mão livre e Brilho de Pixie (Ação Bônus: 3 m Luz Plena + 3 m Meia-Luz).',
        spellsByLevel: [
          { level: 1, name: 'Druidismo' },
          { level: 1, name: 'Luzes Dançantes' },
          { level: 3, name: 'Sono' },
          { level: 5, name: 'Invisibilidade' },
        ],
        extraTraits: [
          'Pó de Pixie: Você pode usar uma mão livre como Foco de Conjuração para qualquer magia que conjurar.',
          'Brilho de Pixie: Como Ação Bônus, comece ou pare de brilhar na cor desejada (Luz Plena em 3 m e Meia-Luz em mais 3 m).',
        ],
      },
      {
        id: 'dndu-sprite',
        name: 'Sprite',
        source: 'dndu-eab',
        description:
          'Guardiãs da natureza: Visão do Coração (sente emoção e tendência), Invisibilidade em si (1×/Descanso Longo, Sabedoria) e Treino de Guerra (espada longa/curta, arco curto e kit de envenenador).',
        spellsByLevel: [
          { level: 1, name: 'Invisibilidade' },
        ],
        extraTraits: [
          'Visão do Coração: Como ação, toque uma criatura para saber seu estado emocional; salvaguarda de Carisma (CD 8 + BP) revela também a tendência (Celestiais, Ínferos e Mortos-Vivos falham automaticamente). Recuperável após Descanso Curto ou Longo.',
          'Invisibilidade: Conjura Invisibilidade em si mesmo (sem componentes materiais) 1×/Descanso Longo usando Sabedoria.',
          'Treino de Guerra Sprite: Proficiência com espada longa, espada curta, arco curto e kit de envenenador. Idioma Élfico.',
        ],
      },
      {
        id: 'dndu-scamp',
        name: 'Travessa (Scamp)',
        source: 'dndu-eab',
        description:
          'Astutas e imprevisíveis: Ilusão Menor (truque), Imagem Silenciosa (nv. 3), Invisibilidade (nv. 5, Carisma) e proficiência em Enganação + 1 Kit de Jogo.',
        spellsByLevel: [
          { level: 1, name: 'Ilusão Menor' },
          { level: 3, name: 'Imagem Silenciosa' },
          { level: 5, name: 'Invisibilidade' },
        ],
        extraTraits: [
          'Trapaceiro: Você tem proficiência na perícia Enganação e em um Kit de Jogo à sua escolha.',
          'Idioma Extra: Aprende um idioma adicional à sua escolha.',
        ],
      },
    ],
  },
];
