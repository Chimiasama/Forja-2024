import { Species } from '../../types/dnd2024';

/**
 * 10 Espécies legadas (VGtM ×9 + MToF ×1 Gith com linhagens Githyanki e Githzerai)
 * do Character Creation Compendium (2024+), traduzidas integralmente para PT-BR.
 * Mantidas sob o filtro opcional de fontes legadas (`source: 'vgtm' | 'mtof'`).
 */
export const COMPENDIUM_LEGACY_SPECIES: Species[] = [
  {
    id: 'vgtm-firbolg',
    name: 'Firbolg',
    source: 'vgtm',
    sourceStatus: 'doc',
    creatureType: 'Humanoide',
    baseSpeed: 30,
    sizes: ['Médio'],
    heightNote: 'Médio (aprox. 2,1–2,4 m, 110–135 kg).',
    summary:
      'Guardiões gigantes das florestas antigas com magia feérica (Detectar Magia e Disfarçar-se), Passo Oculto invisível, Porte Poderoso e Fala da Fera e da Folha.',
    traits: [
      {
        id: 'fir-magia',
        level: 1,
        name: 'Magia Firbolg',
        description:
          'Você pode conjurar Detectar Magia e Disfarçar-se com este traço, usando Sabedoria como atributo de conjuração. Após conjurar qualquer uma delas, não pode conjurá-la novamente com este traço até terminar um Descanso Curto ou Longo. Nessa versão de Disfarçar-se, você pode parecer até 90 cm mais baixo que o normal.',
      },
      {
        id: 'fir-passo',
        level: 1,
        name: 'Passo Oculto',
        description:
          'Como uma Ação Bônus, você fica magicamente Invisível até o início do seu próximo turno ou até atacar, causar dano ou forçar alguém a fazer uma salvaguarda. Recuperável após Descanso Curto ou Longo.',
      },
      {
        id: 'fir-porte',
        level: 1,
        name: 'Porte Poderoso',
        description:
          'Você conta como um tamanho maior ao determinar sua capacidade de carga e o peso que pode empurrar, arrastar ou erguer.',
      },
      {
        id: 'fir-fala',
        level: 1,
        name: 'Fala da Fera e da Folha',
        description:
          'Você pode se comunicar de forma limitada com feras e plantas. Elas compreendem o significado das suas palavras, embora você não tenha habilidade especial para compreendê-las em retorno. Você tem Vantagem em todos os testes de Carisma para influenciá-las.',
      },
    ],
  },
  {
    id: 'vgtm-kenku',
    name: 'Kenku',
    source: 'vgtm',
    sourceStatus: 'doc',
    creatureType: 'Humanoide',
    baseSpeed: 30,
    sizes: ['Médio'],
    heightNote: 'Médio (aprox. 1,5 m, 40–55 kg).',
    summary:
      'Humanoides corvídeos mestres em falsificação, imitação de sons e vozes, com duas perícias furtivas à escolha.',
    extraSkillChoiceCount: 2,
    extraSkillChoiceLabel: 'Treinamento Kenku (2 perícias)',
    extraSkillOptions: ['acrobatics', 'deception', 'stealth', 'sleight_of_hand'],
    traits: [
      {
        id: 'ken-falsificacao',
        level: 1,
        name: 'Falsificação Especialista',
        description:
          'Você pode duplicar a caligrafia e o artesanato de outras criaturas. Você tem Vantagem em todos os testes feitos para produzir falsificações ou cópias de objetos existentes.',
      },
      {
        id: 'ken-treino',
        level: 1,
        name: 'Treinamento Kenku',
        description:
          'Você ganha proficiência em duas das seguintes perícias à sua escolha: Acrobacia, Enganação, Furtividade ou Prestidigitação.',
      },
      {
        id: 'ken-mimetismo',
        level: 1,
        name: 'Mimetismo',
        description:
          'Você pode imitar sons que tenha ouvido, incluindo vozes. Uma criatura que ouça os sons pode perceber que são imitações com sucesso em um teste de Sabedoria (Intuição) oposto ao seu teste de Carisma (Enganação).',
      },
    ],
  },
  {
    id: 'vgtm-povo-lagarto',
    name: 'Povo-Lagarto',
    source: 'vgtm',
    sourceStatus: 'doc',
    creatureType: 'Humanoide',
    baseSpeed: 30,
    sizes: ['Médio'],
    heightNote: 'Médio (ligeiramente mais alto e robusto que humanos).',
    summary:
      'Reptilianos pragmáticos dos pântanos com natação 9 m, mordida (1d6 Perfurante), Armadura Natural (CA 13 + DES), Mandíbulas Famintas e artesanato primitivo.',
    extraSkillChoiceCount: 2,
    extraSkillChoiceLabel: 'Conhecimento do Caçador (2 perícias)',
    extraSkillOptions: ['animal_handling', 'nature', 'perception', 'stealth', 'survival'],
    traits: [
      {
        id: 'lag-natacao',
        level: 1,
        name: 'Natação e Prender a Respiração',
        description:
          'Você tem Deslocamento de Natação de 9 m e pode prender a respiração por até 15 minutos seguidos.',
      },
      {
        id: 'lag-mordida',
        level: 1,
        name: 'Mordida',
        description:
          'Suas mandíbulas são uma arma natural para Ataques Desarmados. Se acertar, causa dano Perfurante igual a 1d6 + seu modificador de Força.',
      },
      {
        id: 'lag-armadura',
        level: 1,
        name: 'Armadura Natural',
        description:
          'Quando não estiver vestindo armadura, sua CA é 13 + seu modificador de Destreza. Você pode usar sua armadura natural se a armadura vestida resultar em uma CA menor. Escudos se aplicam normalmente.',
      },
      {
        id: 'lag-artesao',
        level: 1,
        name: 'Artesão Astuto',
        description:
          'Como parte de um Descanso Curto, você pode colher ossos e couro de uma fera, constructo, dragão, monstruosidade ou planta abatida (tamanho Pequeno ou maior) para criar um escudo, clava, azagaia ou 1d4 dardos/agulhas de zarabatana, usando uma lâmina ou ferramentas apropriadas.',
      },
      {
        id: 'lag-mandibulas',
        level: 1,
        name: 'Mandíbulas Famintas',
        description:
          'Como uma Ação Bônus, realize um ataque especial com sua Mordida. Se acertar, causa o dano normal e você ganha Pontos de Vida Temporários iguais ao seu modificador de Constituição (mínimo de 1). Recuperável após Descanso Curto ou Longo.',
      },
    ],
  },
  {
    id: 'vgtm-tabaxi',
    name: 'Tabaxi',
    source: 'vgtm',
    sourceStatus: 'doc',
    creatureType: 'Humanoide',
    baseSpeed: 30,
    sizes: ['Médio'],
    darkvision: 60,
    heightNote: 'Médio (mais alto e esguio que humanos em média).',
    summary:
      'Viajantes felinos curiosos com Visão no Escuro 18 m, Agilidade Felina (dobra deslocamento), escalada 6 m, garras (1d4 Cortante) e Percepção/Furtividade.',
    traits: [
      {
        id: 'tab-visao',
        level: 1,
        name: 'Visão no Escuro',
        description: 'Você possui Visão no Escuro com alcance de 18 m.',
      },
      {
        id: 'tab-agilidade',
        level: 1,
        name: 'Agilidade Felina',
        description:
          'Quando se mover no seu turno em combate, você pode dobrar seu Deslocamento até o final do turno. Após usar este traço, não pode usá-lo novamente até mover 0 m em um dos seus turnos.',
      },
      {
        id: 'tab-garras',
        level: 1,
        name: 'Garras de Gato',
        description:
          'Você possui Deslocamento de Escalada de 6 m e suas garras são armas naturais para Ataques Desarmados que causam 1d4 + modificador de Força de dano Cortante.',
      },
      {
        id: 'tab-talento',
        level: 1,
        name: 'Talento Felino',
        description: 'Você tem proficiência nas perícias Percepção e Furtividade.',
      },
    ],
  },
  {
    id: 'vgtm-tritao',
    name: 'Tritão',
    source: 'vgtm',
    sourceStatus: 'doc',
    creatureType: 'Humanoide',
    baseSpeed: 30,
    sizes: ['Médio'],
    heightNote: 'Médio (aprox. 1,5 m).',
    summary:
      'Guardiões das profundezas oceânicas — anfíbio, natação 9 m, Resistência Gélida, afinidade aquática e magias de ar e água (Carisma).',
    traits: [
      {
        id: 'tri-anfibio',
        level: 1,
        name: 'Anfíbio e Natação',
        description:
          'Você tem Deslocamento de Natação de 9 m e pode respirar tanto ar quanto água.',
      },
      {
        id: 'tri-controle',
        level: 1,
        name: 'Controlar Ar e Água',
        description:
          'Você pode conjurar Névoa Obscurecente com este traço. A partir do 3º nível, pode conjurar Lufada de Vento e, a partir do 5º nível, Muralha de Água. Cada magia pode ser conjurada 1×/Descanso Longo usando Carisma como atributo de conjuração.',
      },
      {
        id: 'tri-emissario',
        level: 1,
        name: 'Emissário do Mar',
        description:
          'Você pode comunicar ideias simples a feras que respiram água. Elas compreendem o significado das suas palavras, embora você não tenha habilidade especial para compreendê-las em retorno.',
      },
      {
        id: 'tri-guardioes',
        level: 1,
        name: 'Guardiões das Profundezas',
        description:
          'Você tem Resistência a dano Gélido e ignora quaisquer desvantagens causadas por ambientes submarinos profundos.',
      },
    ],
  },
  {
    id: 'vgtm-bugbear',
    name: 'Bugbear',
    source: 'vgtm',
    sourceStatus: 'doc',
    creatureType: 'Humanoide',
    baseSpeed: 30,
    sizes: ['Médio'],
    darkvision: 60,
    heightNote: 'Médio (aprox. 1,8–2,4 m, 115–160 kg).',
    summary:
      'Emboscadores de braços longos (+1,5 m de alcance corpo a corpo), Visão no Escuro 18 m, Porte Poderoso, proficiência em Furtividade e Ataque Surpresa (+2d6).',
    traits: [
      {
        id: 'bug-visao',
        level: 1,
        name: 'Visão no Escuro',
        description: 'Você possui Visão no Escuro com alcance de 18 m.',
      },
      {
        id: 'bug-bracos',
        level: 1,
        name: 'Braços Longos',
        description:
          'Quando realiza um ataque corpo a corpo no seu turno, seu alcance para esse ataque é 1,5 m maior que o normal.',
      },
      {
        id: 'bug-porte',
        level: 1,
        name: 'Porte Poderoso',
        description:
          'Você conta como um tamanho maior ao determinar sua capacidade de carga e o peso que pode empurrar, arrastar ou erguer.',
      },
      {
        id: 'bug-furtivo',
        level: 1,
        name: 'Furtivo',
        description: 'Você tem proficiência na perícia Furtividade.',
      },
      {
        id: 'bug-surpresa',
        level: 1,
        name: 'Ataque Surpresa',
        description:
          'Se você surpreender uma criatura e acertá-la com um ataque no seu primeiro turno de combate, o ataque causa 2d6 de dano extra. Usável apenas uma vez por combate.',
      },
    ],
  },
  {
    id: 'vgtm-goblin',
    name: 'Goblin',
    source: 'vgtm',
    sourceStatus: 'doc',
    creatureType: 'Humanoide',
    baseSpeed: 30,
    sizes: ['Pequeno'],
    darkvision: 60,
    heightNote: 'Pequeno (aprox. 0,9–1,2 m, 18–36 kg).',
    summary:
      'Pequenos e ágeis, com Visão no Escuro 18 m, Fúria dos Pequenos (dano extra = nível contra maiores) e Fuga Ágil (Desengajar/Esconder como Ação Bônus).',
    traits: [
      {
        id: 'gob-visao',
        level: 1,
        name: 'Visão no Escuro',
        description: 'Você possui Visão no Escuro com alcance de 18 m.',
      },
      {
        id: 'gob-furia',
        level: 1,
        name: 'Fúria dos Pequenos',
        description:
          'Quando causar dano a uma criatura maior que você com um ataque ou magia, pode causar dano extra igual ao seu nível de personagem. Recuperável após Descanso Curto ou Longo.',
      },
      {
        id: 'gob-fuga',
        level: 1,
        name: 'Fuga Ágil',
        description:
          'Você pode realizar a ação Desengajar ou Esconder como uma Ação Bônus em cada um dos seus turnos.',
      },
    ],
  },
  {
    id: 'vgtm-hobgoblin',
    name: 'Hobgoblin',
    source: 'vgtm',
    sourceStatus: 'doc',
    creatureType: 'Humanoide',
    baseSpeed: 30,
    sizes: ['Médio'],
    darkvision: 60,
    heightNote: 'Médio (aprox. 1,5–1,8 m, 68–90 kg).',
    summary:
      'Estrategistas marciais disciplinados com Visão no Escuro 18 m, Treinamento Marcial (armaduras leves + 2 armas marciais) e Salvar a Honra (+1 por aliado, máx. +5).',
    traits: [
      {
        id: 'hob-visao',
        level: 1,
        name: 'Visão no Escuro',
        description: 'Você possui Visão no Escuro com alcance de 18 m.',
      },
      {
        id: 'hob-treino',
        level: 1,
        name: 'Treinamento Marcial',
        description:
          'Você tem proficiência com armaduras leves e com duas armas marciais à sua escolha.',
      },
      {
        id: 'hob-honra',
        level: 1,
        name: 'Salvar a Honra',
        description:
          'Se errar uma jogada de ataque ou falhar em um teste de atributo ou salvaguarda, você pode receber um bônus na rolagem igual ao número de aliados que possa ver a até 9 m (bônus máximo de +5). Recuperável após Descanso Curto ou Longo.',
      },
    ],
  },
  {
    id: 'vgtm-kobold',
    name: 'Kobold',
    source: 'vgtm',
    sourceStatus: 'doc',
    creatureType: 'Humanoide',
    baseSpeed: 30,
    sizes: ['Pequeno'],
    darkvision: 60,
    heightNote: 'Pequeno (aprox. 0,6–0,9 m, 11–16 kg).',
    summary:
      'Reptilianos ardilosos com Visão no Escuro 18 m, Táticas de Matilha (Vantagem com aliado adjacente) e Rastejar, Encolher e Implorar.',
    traits: [
      {
        id: 'kob-visao',
        level: 1,
        name: 'Visão no Escuro',
        description: 'Você possui Visão no Escuro com alcance de 18 m.',
      },
      {
        id: 'kob-rastejar',
        level: 1,
        name: 'Rastejar, Encolher e Implorar',
        description:
          'Como uma ação no seu turno, você se encolhe pateticamente para distrair inimigos próximos. Até o final do seu próximo turno, seus aliados têm Vantagem em jogadas de ataque contra inimigos a até 3 m de você que possam vê-lo. Recuperável após Descanso Curto ou Longo.',
      },
      {
        id: 'kob-matilha',
        level: 1,
        name: 'Táticas de Matilha',
        description:
          'Você tem Vantagem em uma jogada de ataque contra uma criatura se pelo menos um dos seus aliados estiver a até 1,5 m dela e não estiver Incapacitado.',
      },
      {
        id: 'kob-luz',
        level: 1,
        name: 'Sensibilidade à Luz Solar',
        description:
          'Você tem Desvantagem em jogadas de ataque e testes de Sabedoria (Percepção) baseados em visão quando você, o alvo ou o objeto observado estiver sob luz solar direta.',
      },
    ],
  },
  {
    id: 'mtof-gith',
    name: 'Gith',
    source: 'mtof',
    sourceStatus: 'doc',
    creatureType: 'Humanoide',
    baseSpeed: 30,
    sizes: ['Médio'],
    heightNote: 'Médio (aprox. 1,5–1,85 m, esguio).',
    summary:
      'Povo planar dividido entre os guerreiros Githyanki (armaduras, espadas e teleporte psiônico) e os monges mentais Githzerai (disciplina psíquica e Escudo Arcano).',
    traits: [
      {
        id: 'git-idiomas',
        level: 1,
        name: 'Idiomas Planares',
        description: 'Você fala, lê e escreve Comum e Gith.',
      },
    ],
    lineages: [
      {
        id: 'mtof-githyanki',
        name: 'Githyanki',
        source: 'mtof',
        description:
          'Guerreiros do Plano Astral: Domínio Decadente (1 idioma + 1 perícia/ferramenta), Prodígio Marcial (armaduras leves/médias, espadas curtas/longas/grandes) e Psiônica Githyanki (Inteligência).',
        spellsByLevel: [
          { level: 1, name: 'Mãos Mágicas' },
          { level: 3, name: 'Salto' },
          { level: 5, name: 'Passo Nebuloso' },
        ],
        extraTraits: [
          'Domínio Decadente: Você aprende um idioma à escolha e ganha proficiência em uma perícia ou ferramenta à escolha.',
          'Prodígio Marcial: Proficiência com armaduras leves e médias, espadas curtas, espadas longas e espadas grandes.',
          'Psiônica Githyanki: Conhece Mãos Mágicas (invisível). No nv. 3 conjura Salto e no nv. 5 Passo Nebuloso (1× grátis/Descanso Longo, sem componentes, usando Inteligência).',
        ],
      },
      {
        id: 'mtof-githzerai',
        name: 'Githzerai',
        source: 'mtof',
        description:
          'Ascetas do Limbo: Disciplina Mental (Vantagem contra Enfeitiçado e Amedrontado) e Psiônica Githzerai (Sabedoria).',
        spellsByLevel: [
          { level: 1, name: 'Mãos Mágicas' },
          { level: 3, name: 'Escudo Arcano' },
          { level: 5, name: 'Detectar Pensamentos' },
        ],
        extraTraits: [
          'Disciplina Mental: Você tem Vantagem em salvaguardas contra as condições Enfeitiçado e Amedrontado.',
          'Psiônica Githzerai: Conhece Mãos Mágicas (invisível). No nv. 3 conjura Escudo Arcano e no nv. 5 Detectar Pensamentos (1× grátis/Descanso Longo, sem componentes, usando Sabedoria).',
        ],
      },
    ],
  },
];
