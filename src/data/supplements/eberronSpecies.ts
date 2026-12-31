import { Species } from '../../types/dnd2024';

/**
 * 5 Espécies oficiais revisadas para D&D 2024 de Eberron: Forge of the Artificer (EFA).
 * Tradução integral para PT-BR, com medidas em metros (e baseSpeed em pés conforme interface).
 */
export const EFA_SPECIES: Species[] = [
  {
    id: 'efa-metamorfo',
    name: 'Metamorfo',
    source: 'eb-forge',
    sourceStatus: 'doc',
    creatureType: 'Feérico',
    baseSpeed: 30,
    sizes: ['Médio', 'Pequeno'],
    heightNote: 'Médio (aprox. 1,2–2,1 m) ou Pequeno (aprox. 0,6–1,2 m), à escolha ao selecionar a espécie.',
    summary:
      'Seres feéricos de aparência mutável capazes de assumir qualquer rosto e voz com facilidade, obtendo Vantagem em testes de Carisma enquanto transformados.',
    lore: [
      'Com aparências em constante mudança, metamorfos vivem em diversas sociedades sem serem detectados. Em sua forma verdadeira, parecem pálidos e de traços pouco definidos, mas muitos criam personas completas com história e crenças para cada rosto que assumem.',
      'Os primeiros metamorfos do multiverso surgiram em Agrestia das Fadas, e a essência mutável daquele plano permanece viva neles — mesmo naqueles que nunca pisaram no reino feérico.',
    ],
    extraSkillChoiceCount: 2,
    extraSkillChoiceLabel: 'Instintos Metamorfos (2 perícias sociais)',
    extraSkillOptions: ['deception', 'insight', 'intimidation', 'performance', 'persuasion'],
    traits: [
      {
        id: 'efa-met-instintos',
        level: 1,
        name: 'Instintos Metamorfos',
        description:
          'Graças à sua conexão com o reino feérico, você recebe proficiência em duas das seguintes perícias à sua escolha: Atuação, Enganação, Intimidação, Intuição ou Persuasão.',
      },
      {
        id: 'efa-met-metamorfose',
        level: 1,
        name: 'Metamorfose',
        description:
          'Como uma ação, você pode alterar sua aparência e sua voz. Você determina os detalhes das mudanças, incluindo coloração, comprimento do cabelo e sexo. Também pode ajustar sua altura e peso e alternar seu tamanho entre Médio e Pequeno. Você pode parecer membro de outra espécie jogável, embora nenhuma estatística de jogo mude. Não pode duplicar a aparência de alguém que nunca viu e deve adotar uma forma com a mesma disposição básica de membros. Este traço não altera roupas nem equipamento.\n\nEnquanto transformado com este traço, você tem Vantagem em testes de Carisma. Você permanece na nova forma até usar uma ação para retornar à sua forma verdadeira.',
      },
    ],
  },
  {
    id: 'efa-kalashtar',
    name: 'Kalashtar',
    source: 'eb-forge',
    sourceStatus: 'doc',
    creatureType: 'Aberração',
    baseSpeed: 30,
    sizes: ['Médio'],
    heightNote: 'Médio (aprox. 1,8–2,1 m).',
    summary:
      'Descendentes da união entre humanos e espíritos quori renegados do plano dos sonhos — possuem Vantagem em salvaguardas mentais, Resistência Psíquica e telepatia.',
    lore: [
      'Kalashtar aparentam ser humanos com traços simétricos e levemente angulares, e seus olhos frequentemente brilham quando se concentram ou expressam emoções intensas.',
      'Eles não conversam diretamente com seus espíritos quori, mas sentem sua presença como instinto, inspiração e memórias durante o sono, o que concede habilidades psiônicas sutis e defesa contra ataques mentais.',
    ],
    extraSkillChoiceCount: 1,
    extraSkillChoiceLabel: 'Separado dos Sonhos (1 perícia, trocável após Descanso Longo)',
    traits: [
      {
        id: 'efa-kal-mente-dual',
        level: 1,
        name: 'Mente Dual',
        description:
          'Você tem Vantagem em salvaguardas de Sabedoria e de Carisma.',
      },
      {
        id: 'efa-kal-disciplina-mental',
        level: 1,
        name: 'Disciplina Mental',
        description: 'Você tem Resistência a dano Psíquico.',
      },
      {
        id: 'efa-kal-elo-mental',
        level: 1,
        name: 'Elo Mental',
        description:
          'Você possui telepatia com alcance em metros igual a 3 vezes o seu nível de personagem (10 pés por nível). Quando usar este traço para falar telepaticamente com uma criatura, você pode realizar uma ação de Magia para conceder a essa criatura a capacidade de falar telepaticamente com você por 1 hora ou até você realizar outra ação de Magia para encerrar este efeito.',
      },
      {
        id: 'efa-kal-separado-sonhos',
        level: 1,
        name: 'Separado dos Sonhos',
        description:
          'Você não pode ser alvo da magia Sonho. Além disso, sempre que terminar um Descanso Longo, você ganha proficiência em uma perícia à sua escolha. Essa proficiência dura até você terminar outro Descanso Longo.',
      },
    ],
  },
  {
    id: 'efa-khoravar',
    name: 'Khoravar',
    source: 'eb-forge',
    sourceStatus: 'doc',
    creatureType: 'Humanoide',
    baseSpeed: 30,
    sizes: ['Médio', 'Pequeno'],
    darkvision: 60,
    heightNote: 'Médio (aprox. 1,2–1,8 m) ou Pequeno (aprox. 0,6–1,2 m), à escolha ao selecionar a espécie.',
    summary:
      '“Filhos de Khorvaire”, descendentes de humanos e elfos com cultura própria — unem Visão no Escuro, Ancestralidade Feérica, truque mutável e perícia/ferramenta versátil.',
    lore: [
      'Ao longo de séculos, os descendentes de humanos e elfos desenvolveram comunidades e tradições próprias em Khorvaire, fortalecidas pela ascensão das Casas Lyrandar e Medani. Eles rejeitam o termo “meio-elfo”, preferindo Khoravar.',
      'Muitos se veem como pontes entre culturas, atuando como bardos, diplomatas, mediadores, tradutores ou ligados ao plano feérico de Thelanis.',
    ],
    extraSkillChoiceCount: 1,
    extraSkillChoiceLabel: 'Versatilidade em Perícia (ou 1 ferramenta, trocável após Descanso Longo)',
    spellsByLevel: [{ level: 1, name: 'Amizade', spellId: 'amizade' }],
    traits: [
      {
        id: 'efa-kho-visao',
        level: 1,
        name: 'Visão no Escuro',
        description: 'Você possui Visão no Escuro com alcance de 18 m.',
      },
      {
        id: 'efa-kho-ancestralidade',
        level: 1,
        name: 'Ancestralidade Feérica',
        description:
          'Você tem Vantagem em salvaguardas realizadas para evitar ou encerrar a condição Enfeitiçado.',
      },
      {
        id: 'efa-kho-dadiva',
        level: 1,
        name: 'Dádiva Feérica',
        description:
          'Você conhece o truque Amizade. Sempre que terminar um Descanso Longo, pode substituir esse truque por outro truque da lista de magias de Clérigo, Druida ou Mago.',
      },
      {
        id: 'efa-kho-letargia',
        level: 1,
        name: 'Resiliência à Letargia',
        description:
          'Quando você falhar em uma salvaguarda para evitar ou encerrar a condição Inconsciente, pode escolher ser bem-sucedido em vez disso. Depois de usar este traço, não pode usá-lo novamente até terminar 1d4 Descansos Longos.',
      },
      {
        id: 'efa-kho-versatilidade',
        level: 1,
        name: 'Versatilidade em Perícia',
        description:
          'Você ganha proficiência em uma perícia ou em uma ferramenta à sua escolha. Sempre que terminar um Descanso Longo, pode substituí-la por outra proficiência em perícia ou ferramenta.',
      },
    ],
  },
  {
    id: 'efa-transmorfo',
    name: 'Transmorfo',
    source: 'eb-forge',
    sourceStatus: 'doc',
    creatureType: 'Humanoide',
    baseSpeed: 30,
    sizes: ['Médio', 'Pequeno'],
    darkvision: 60,
    heightNote: 'Médio (aprox. 1,2–2,1 m) ou Pequeno (aprox. 0,6–1,2 m), à escolha ao selecionar a espécie.',
    summary:
      'Humanoides de traços bestiais capazes de despertar temporariamente seu lado feral (Transformação), ganhando PV Temporários e um benefício de linhagem.',
    lore: [
      'Às vezes chamados de “tocados pela fera”, os transmorfos descendem de pessoas afetadas por licantropia total ou parcial. Embora não mudem completamente de forma, podem acentuar temporariamente seus traços animais.',
      'Costumam ser ágeis e flexíveis, com olhos grandes, orelhas pontudas, presas proeminentes e pelos cobrindo grande parte do corpo.',
    ],
    extraSkillChoiceCount: 1,
    extraSkillChoiceLabel: 'Instintos Bestiais (1 perícia)',
    extraSkillOptions: ['acrobatics', 'athletics', 'intimidation', 'survival'],
    traits: [
      {
        id: 'efa-tra-instintos',
        level: 1,
        name: 'Instintos Bestiais',
        description:
          'Canalizando a fera interior, você recebe proficiência em uma das seguintes perícias à sua escolha: Acrobacia, Atletismo, Intimidação ou Sobrevivência.',
      },
      {
        id: 'efa-tra-visao',
        level: 1,
        name: 'Visão no Escuro',
        description: 'Você possui Visão no Escuro com alcance de 18 m.',
      },
      {
        id: 'efa-tra-transformacao',
        level: 1,
        name: 'Transformação',
        description:
          'Como uma Ação Bônus, você pode assumir uma aparência mais bestial por 1 minuto ou até reverter como Ação Bônus. Ao se transformar, recebe Pontos de Vida Temporários iguais a 2 × seu Bônus de Proficiência. Você pode usar este traço um número de vezes igual ao seu Bônus de Proficiência, recuperando todos os usos ao terminar um Descanso Longo. Além disso, recebe o benefício da linhagem escolhida no seletor acima.',
      },
    ],
    lineages: [
      {
        id: 'efa-tra-pele-fera',
        name: 'Pele-Fera',
        source: 'eb-forge',
        description: 'Resiliência feral: PV Temporários extras e +1 na CA enquanto transformado.',
        extraTraits: [
          'Enquanto transformado, você ganha 1d6 Pontos de Vida Temporários adicionais e um bônus de +1 na sua Classe de Armadura.',
        ],
      },
      {
        id: 'efa-tra-dente-longo',
        name: 'Dente-Longo',
        source: 'eb-forge',
        description: 'Presas alongadas: ataque desarmado Perfurante (1d6 + Força) como Ação Bônus.',
        extraTraits: [
          'Ao se transformar e como Ação Bônus nos seus outros turnos enquanto transformado, você pode usar suas presas alongadas para realizar um Ataque Desarmado. Se acertar e causar dano, causa dano Perfurante igual a 1d6 + seu modificador de Força em vez do dano normal.',
        ],
      },
      {
        id: 'efa-tra-passo-veloz',
        name: 'Passo-Veloz',
        source: 'eb-forge',
        description: 'Agilidade predadora: +3 m de deslocamento e reposicionamento reativo sem oportunidade.',
        extraTraits: [
          'Enquanto transformado, seu Deslocamento aumenta em 3 m. Além disso, você pode se mover até 3 m como Reação quando uma criatura terminar o turno a até 1,5 m de você; este movimento reativo não provoca Ataques de Oportunidade.',
        ],
      },
      {
        id: 'efa-tra-caca-selvagem',
        name: 'Caça-Selvagem',
        source: 'eb-forge',
        description: 'Instinto apurado: Vantagem em testes de Sabedoria e anula Vantagem inimiga a até 9 m.',
        extraTraits: [
          'Enquanto transformado, você tem Vantagem em testes de Sabedoria. Além disso, nenhuma criatura a até 9 m de você pode ter Vantagem em jogadas de ataque contra você, a menos que você esteja Incapacitado.',
        ],
      },
    ],
  },
  {
    id: 'efa-forjado-belico',
    name: 'Forjado Bélico',
    source: 'eb-forge',
    sourceStatus: 'doc',
    creatureType: 'Constructo',
    baseSpeed: 30,
    sizes: ['Médio', 'Pequeno'],
    heightNote: 'Médio (aprox. 1,8–2,4 m) ou Pequeno (aprox. 0,9–1,2 m), à escolha ao selecionar a espécie.',
    summary:
      'Constructos sencientes de madeira e metal forjados para a Última Guerra — oferecem +1 CA, imunidade ao sono, resistência a veneno e resistência à Exaustão física.',
    lore: [
      'Forjados Bélicos são seres mecânicos criados como armas para a Última Guerra, mas um avanço inesperado deu origem a indivíduos sencientes capazes de sentir dor e emoção.',
      'Feitos de cabos semelhantes a raízes infundidos com fluidos alquímicos envolvidos em aço, madeira escura ou pedra, muitos personalizam suas placas e feições para expressar sua individualidade.',
    ],
    extraSkillChoiceCount: 1,
    extraSkillChoiceLabel: 'Projeto Especializado (1 perícia + 1 ferramenta)',
    traits: [
      {
        id: 'efa-for-resiliencia',
        level: 1,
        name: 'Resiliência de Constructo',
        description:
          'Você tem Resistência a dano Venenoso e Vantagem em salvaguardas para evitar ou encerrar a condição Envenenado.',
      },
      {
        id: 'efa-for-protecao',
        level: 1,
        name: 'Proteção Integrada',
        description:
          'Você recebe um bônus de +1 na sua Classe de Armadura. Além disso, armaduras que você vestir não podem ser removidas contra a sua vontade enquanto você estiver vivo.',
      },
      {
        id: 'efa-for-repouso',
        level: 1,
        name: 'Repouso de Sentinela',
        description:
          'Você não precisa dormir, e magia não pode colocá-lo para dormir. Você pode concluir um Descanso Longo em 6 horas se permanecer em um estado inativo e imóvel durante esse período, aparentando estar inerte, mas permanecendo consciente.',
      },
      {
        id: 'efa-for-projeto',
        level: 1,
        name: 'Projeto Especializado',
        description:
          'Você recebe proficiência em uma perícia e em uma ferramenta à sua escolha.',
      },
      {
        id: 'efa-for-incansavel',
        level: 1,
        name: 'Incansável',
        description:
          'Você não sofre níveis de Exaustão por desidratação, desnutrição ou sufocamento.',
      },
    ],
  },
];
