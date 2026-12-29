import { Background, Feat } from '../../types/dnd2024';

/**
 * 2 Antecedentes de D&D Unleashed: Elementos e Além (D&DU), traduzidos integralmente para PT-BR.
 * Adaptados ao formato D&D 2024 (3 atributos permitidos + Talento de Origem do PHB 2024).
 */
export const DNDU_BACKGROUNDS: Background[] = [
  {
    id: 'dndu-aldeao-oculto',
    name: 'Aldeão Oculto',
    source: 'dndu-eab',
    sourceStatus: 'doc',
    summary:
      'Você cresceu em uma comunidade isolada e escondida do mundo exterior, aprendendo a camuflar rastros e vigiar intrusos. Comum entre Fadas, Elfos Verdes, Elfos Dedal, Anões de Pedra, Pequeninos da Selva, Firbolgs e Tritões.\n\nLocais típicos (d10): 1. Dentro de uma árvore antiga; 2. Toca subterrânea; 3. Atrás de uma cachoeira; 4. Sob um vulcão; 5. Acima das nuvens; 6. Em uma tempestade sem fim; 7. Ilha não mapeada; 8. Antigo bosque druídico; 9. Sob o oceano; 10. Dentro de um semiplano.\n\nCaracterística: Desconhecido pelo Mundo — sua cultura, sotaque, gestos e costumes são totalmente desconhecidos por governos e registros oficiais.',
    allowedAbilities: ['dex', 'wis', 'con'],
    originFeatId: 'alerta',
    skillProficiencies: ['perception', 'stealth'],
    toolProficiency: 'Kit de Jogos (local) e Navegador ou Herbalismo',
    toolChoiceType: 'navigator_or_herbalism',
    extraFixedTools: ['Kit de Jogos'],
    startingEquipment: [
      'Cantil',
      'Caixa de fogo (tinderbox)',
      'Kit de jogos à sua escolha',
      'Lâmpada',
      'Saco de dormir',
      'Roupas de Viajante',
      'Bugiganga que lembra seu lar',
      'Gema no valor de 10 PO',
    ],
    startingGold: 50,
  },
  {
    id: 'dndu-viajante-planar',
    name: 'Viajante Planar',
    source: 'dndu-eab',
    sourceStatus: 'doc',
    summary:
      'Você viajou pelos planos para chegar onde está, enfrentando maravilhas e perigos ao longo do caminho. Comum entre Cristalinos, Elfos Luminosos, Anões das Brasas, Anões de Pedra, Genasi, Aarakocra e Tiferinos.\n\nPlano Principal (d8): 1. Faéria (Feywild); 2. Pendor das Sombras (Shadowfell); 3. Plano Elemental; 4. Plano Superior; 5. Plano Inferior; 6. Plano do Caos; 7. Plano da Ordem; 8. Reino Distante (Far Realm).\n\nCaracterística: Familiaridade Planar — você conhece os habitantes, geografia e culturas do seu plano principal como um morador centenário e sempre reconhece portais mágicos que levam até ele.',
    allowedAbilities: ['int', 'wis', 'cha'],
    originFeatId: 'habilidoso',
    skillProficiencies: ['arcana', 'survival'],
    toolProficiency: 'Nenhuma ferramenta',
    extraLanguageChoiceCount: 2,
    extraLanguageOptions: [
      'Abissal',
      'Celestial',
      'Língua das Profundezas',
      'Infernal',
      'Primordial',
      'Silvestre',
    ],
    startingEquipment: [
      'Saco de dormir',
      'Cantil',
      'Vara de 3 m',
      '15 m de corda de seda',
      'Espelho de aço',
      'Fragmento de diapasão metálico quebrado usado em Viagem Planar',
      'Bugiganga de outro plano',
      'Roupas de Viajante',
      'Algibeira com duas gemas de 10 PO cada',
    ],
    startingGold: 50,
  },
];

/**
 * 20 Talentos de D&D Unleashed: Elementos e Além (D&DU) — 8 de Conjuração + 12 Raciais.
 * Traduzidos integralmente para PT-BR (sem omissões ou resumos, medidas no sistema métrico).
 */
export const DNDU_FEATS: Feat[] = [
  // === Talentos de Conjuração (8) ===
  {
    id: 'dndu-aeromante',
    name: 'Aeromante',
    category: 'Geral',
    source: 'dndu-eab',
    sourceStatus: 'doc',
    prerequisiteText: 'Característica Conjuração ou Magia de Pacto',
    summary:
      'Especialista em magia do ar e vento (Proeza Mágica em aeromancia, magias extras, deslocamento de empurrão +1,5 m e voo temporário).',
    benefits: [
      'Você possui Proeza Mágica (Spell Prowess) com magias de aeromancia: soma metade do Bônus de Proficiência às jogadas de dano e, se o círculo for ≤ 2/3 do Bônus de Proficiência, pode ignorar um componente não consumido/≤ 10 PO (sem zerar todos os componentes).',
      'As magias Controlar Ventos, Lufada, Silêncio e Redemoinho (whirlwind) são adicionadas à lista da sua classe conjuradora.',
      'Ao conjurar uma magia de aeromancia, escolha uma criatura a até 1,5 m: ela não pode fazer ataques de oportunidade contra você neste turno. Além disso, se a magia empurrar ou puxar uma criatura, ela a move 1,5 m extra.',
      'Ao conjurar uma magia de aeromancia de 1º círculo ou superior, se tiver Deslocamento de Voo, aumenta-o em 4,5 m neste turno; caso contrário, ganha Deslocamento de Voo de 4,5 m neste turno (cai ao final do turno se ainda estiver no ar sem apoio).',
    ],
  },
  {
    id: 'dndu-elementalista',
    name: 'Elementalista',
    category: 'Geral',
    source: 'dndu-eab',
    sourceStatus: 'doc',
    prerequisiteText: 'Característica Conjuração ou Magia de Pacto',
    summary:
      'Comanda os quatro elementos em ritmo fluido, ganhando Proeza Mágica e resistência elemental após conjurar.',
    benefits: [
      'Você possui Proeza Mágica com magias de elemancia.',
      'As magias Absorver Elementos e Flagelo Elemental (elemental bane) são adicionadas à lista da sua classe conjuradora, além de Armadura de Golem e Orbe Mágico (D&DU).',
      'Após conjurar uma magia de aeromancia, geomancia, hidromancia ou piromancia, você ganha Proeza Mágica com as outras três especializações até o final do seu próximo turno.',
      'Ao conjurar uma magia de 1º círculo ou superior dessas quatro especializações com Proeza Mágica, escolha Ácido, Gélido, Ígneo, Elétrico ou Trovejante para receber Resistência até o final do seu próximo turno.',
    ],
  },
  {
    id: 'dndu-especialista-energia',
    name: 'Especialista em Energia',
    category: 'Geral',
    source: 'dndu-eab',
    sourceStatus: 'doc',
    prerequisiteText: 'Característica Conjuração ou Magia de Pacto',
    summary:
      'Soma metade do Bônus de Proficiência ao dano de um tipo de energia escolhido e aplica efeitos críticos/1 natural.',
    benefits: [
      'Pode ser escolhido múltiplas vezes, mas sempre com um tipo de dano diferente.',
      'Escolha um tipo de dano abaixo; soma metade do Bônus de Proficiência às jogadas de dano de magias desse tipo.',
      'Quando uma criatura rolar 1 natural no d20 e falhar na salvaguarda (ou sofrer acerto crítico de ataque mágico) contra sua magia desse tipo, aplica um efeito especial: Ácido (inimigos têm Vantagem até fim do próximo turno; armadura não mágica perde 3 CA permanentemente); Gélido (Contido até início do próximo turno e Deslocamento pela metade até fim do próximo turno); Ígneo (em chamas, dano Ígneo = BP no início de cada turno até apagar com ação); Elétrico (Caído e sem Reação até fim do próximo turno); Necrótico (não recupera PV até fim do próximo turno; você ganha PV Temp = BP se não for morto-vivo/construto); Venenoso (Envenenado até fim do próximo turno; se já estava, Paralisado até início do próximo turno); Psíquico (Amedrontado ou Enfeitiçado até fim do próximo turno); Radiante (Desvantagem em ataques dependentes da visão até fim do próximo turno); Trovejante (Ensurdecido até fim do próximo turno e pode empurrar até 4,5 m).',
    ],
  },
  {
    id: 'dndu-geomante',
    name: 'Geomante',
    category: 'Geral',
    source: 'dndu-eab',
    sourceStatus: 'doc',
    prerequisiteText: 'Característica Conjuração ou Magia de Pacto',
    summary:
      'Especialista em magia da terra (Proeza Mágica, +1 CA e PV temporários ao conjurar, +1d4 na Concentração).',
    benefits: [
      'Você possui Proeza Mágica com magias de geomancia.',
      'As magias Ossos da Terra (bones of the earth), Moldar Terra, Escudo da Fé e Moldar Rochas são adicionadas à lista da sua classe conjuradora.',
      'Sempre que conjurar uma magia de geomancia, recebe +1 de bônus na CA e PV Temporários iguais à metade do seu Bônus de Proficiência até o final do seu próximo turno ou até rolar Iniciativa.',
      'Sempre que fizer uma salvaguarda para manter Concentração em uma magia de geomancia, role 1d4 e some ao resultado.',
    ],
  },
  {
    id: 'dndu-hidromante',
    name: 'Hidromante',
    category: 'Geral',
    source: 'dndu-eab',
    sourceStatus: 'doc',
    prerequisiteText: 'Característica Conjuração ou Magia de Pacto',
    summary:
      'Especialista em magia da água (alcance +9 m, empurrões/puxões +3 m, redução de deslocamento +3 m e dobro de água criada).',
    benefits: [
      'Você possui Proeza Mágica com magias de hidromancia.',
      'As magias Criar ou Destruir Água, Voragem (maelstrom), Moldar Água e Tsunami são adicionadas à lista da sua classe conjuradora.',
      'O alcance das suas magias de hidromancia aumenta em 9 m (exceto Pessoal; também aumenta magias de Toque).',
      'Quando uma magia de hidromancia sua empurra ou puxa uma criatura, move 3 m extras; ao derrubá-la (Caída), também pode empurrá-la 3 m; ao reduzir deslocamento, reduz em 3 m adicionais; ao criar água líquida, cria o dobro.',
    ],
  },
  {
    id: 'dndu-piromante',
    name: 'Piromante',
    category: 'Geral',
    source: 'dndu-eab',
    sourceStatus: 'doc',
    prerequisiteText: 'Característica Conjuração ou Magia de Pacto',
    summary:
      'Especialista em magia de fogo (Proeza Mágica, luz plena e opções de Explodir +1,5 m ou Incendiar objetos).',
    benefits: [
      'Você possui Proeza Mágica com magias de piromancia.',
      'As magias Controlar Chamas, Tempestade de Fogo, Esquentar Metal e Imolação são adicionadas à lista da sua classe conjuradora.',
      'Ao conjurar uma magia de piromancia, você pode escolher emitir luz plena em raio de 6 m e penumbra por mais 6 m até o final do seu próximo turno.',
      'Ao conjurar uma magia de piromancia de 1º círculo ou superior, escolha Explodir (aumenta um alcance, comprimento ou raio da descrição em +1,5 m, exceto Pessoal/Toque) ou Incendiar (incendeia objetos inflamáveis não vestidos/carregados na área da magia, a até 3 m de você ou a até 3 m de um alvo atingido; objetos já em chamas sofrem dano Ígneo = BP + 2×círculo ignorando Resistência).',
    ],
  },
  {
    id: 'dndu-invocador',
    name: 'Invocador',
    category: 'Geral',
    source: 'dndu-eab',
    sourceStatus: 'doc',
    prerequisiteText: 'Característica Conjuração ou Magia de Pacto',
    summary:
      'Fortalece criaturas invocadas com PV extras, bônus na CA/salvaguardas e resistência a dissipação.',
    benefits: [
      'Qualquer criatura invocada ou criada por uma magia sua surge com +1 PV por Dado de Vida que possuir (para estatísticas sem Dados de Vida, considere 1 DV para cada 8 PV máximos).',
      'Enquanto você estiver a até 9 m dela, puder vê-la e controlá-la, ela ganha bônus na CA e em salvaguardas igual à metade do seu Bônus de Proficiência, e testes de atributo para dissipá-la têm Desvantagem.',
      'Não afeta criaturas invocadas que possuam níveis de classe.',
    ],
  },
  {
    id: 'dndu-mago-protecao',
    name: 'Mago de Proteção',
    category: 'Geral',
    source: 'dndu-eab',
    sourceStatus: 'doc',
    prerequisiteText: 'Característica Conjuração ou Magia de Pacto',
    summary:
      'Reforça barreiras, muralhas mágicas, proteções de PV, PV temporários e bônus de CA concedidos por suas magias.',
    benefits: [
      'Quando uma magia ou característica de classe sua concede uma proteção com PV (como a Proteção Arcana do Mago Abjurador), concede PV extras iguais ao seu Bônus de Proficiência.',
      'Quando uma magia sua cria uma muralha ou barreira sem criatura como alvo (como Muralha de Pedra), aumenta os PV do objeto em 2× seu Bônus de Proficiência e a CA em +2.',
      'Quando uma magia sua concede PV Temporários a uma criatura, aumenta o valor em seu Bônus de Proficiência.',
      'Qualquer criatura que receba aumento de CA ou proteção com PV de uma magia sua ganha +1 de bônus adicional na CA (não cumulativo).',
    ],
  },

  // === Talentos Raciais D&DU (12) ===
  {
    id: 'dndu-resiliencia-celestial',
    name: 'Resiliência Celestial',
    category: 'Geral',
    source: 'dndu-eab',
    sourceStatus: 'doc',
    prerequisiteText: 'Elfo (Luminoso)',
    summary: '+1 Constituição, Resistência a Venenoso e Necrótico, Vantagem contra veneno e doença.',
    benefits: [
      'Aumenta seu valor de Constituição em 1 (máximo 20).',
      'Você recebe Resistência a dano Venenoso e a dano Necrótico.',
      'Você tem Vantagem em salvaguardas contra veneno e doenças.',
    ],
  },
  {
    id: 'dndu-telepatia-cristalina',
    name: 'Telepatia Cristalina',
    category: 'Geral',
    source: 'dndu-eab',
    sourceStatus: 'doc',
    prerequisiteText: 'Cristalino (Coração-de-Vidro ou Mente-de-Estilhaço)',
    summary: '+1 Int/Sab/Car e telepatia de 18 m (ou dobra o alcance se já possuir).',
    benefits: [
      'Aumenta sua Inteligência, Sabedoria ou Carisma em 1 (máximo 20).',
      'Você pode se comunicar telepaticamente com qualquer criatura visível a até 18 m (não precisa compartilhar idioma, mas ela deve entender pelo menos um). Se já tiver telepatia de outra fonte, o alcance dobra e o alvo pode responder telepaticamente.',
    ],
  },
  {
    id: 'dndu-escuridao-profundezas',
    name: 'Escuridão das Profundezas',
    category: 'Geral',
    source: 'dndu-eab',
    sourceStatus: 'doc',
    prerequisiteText: 'Abissal (Deepling)',
    summary: 'Resistência a Gélido, aprende Névoa Obscurecente e Escuridão (1×/Descanso Longo) e oculta-se de Percepção às Cegas.',
    benefits: [
      'Você recebe Resistência a dano Gélido.',
      'Você aprende Névoa Obscurecente e Escuridão, podendo conjurar cada uma 1× por Descanso Longo sem espaço de magia (Inteligência é o atributo de conjuração). Enquanto estiver na área dessas conjurações, não pode ser detectado por Percepção às Cegas (blindsight).',
    ],
  },
  {
    id: 'dndu-arauto-morte',
    name: 'Arauto da Morte',
    category: 'Geral',
    source: 'dndu-eab',
    sourceStatus: 'doc',
    prerequisiteText: 'Corviano',
    summary: 'Visão no Escuro 36 m, Resistência Necrótico/Psíquico, sem envelhecimento mágico e truques à vontade.',
    benefits: [
      'Sua Visão no Escuro aumenta para 36 m.',
      'Você tem Resistência a dano Necrótico e a dano Psíquico.',
      'Você tem Vantagem em salvaguardas para resistir a maldições ou leitura mental, e não pode ser envelhecido magicamente.',
      'Você aprende os truques Acudir os Moribundos e Badalar dos Mortos (toll the dead) à vontade (Inteligência é o atributo de conjuração).',
    ],
  },
  {
    id: 'dndu-anatomia-kraken',
    name: 'Anatomia de Kraken',
    category: 'Geral',
    source: 'dndu-eab',
    sourceStatus: 'doc',
    prerequisiteText: 'Abissal (Deepling)',
    summary: '+1 For/Des/Con, dois tentáculos extras, agarrão superior e +3 m de natação.',
    benefits: [
      'Aumenta sua Força, Destreza ou Constituição em 1 (máximo 20).',
      'Você não pode ser desarmado, tem Vantagem em testes/salvaguardas para evitar ou escapar de Agarrado/Contido, e criaturas têm Desvantagem para escapar dos seus agarrões.',
      'Você possui dois braços extras (tentáculos) que pode esconder no corpo quando vazios (não podem empunhar armas nem escudos).',
      'Seu Deslocamento de Natação base aumenta em 3 m.',
    ],
  },
  {
    id: 'dndu-magia-driades',
    name: 'Magia das Dríades',
    category: 'Geral',
    source: 'dndu-eab',
    sourceStatus: 'doc',
    prerequisiteText: 'Elfo (Verde)',
    summary: 'Aprende Chicote de Espinhos (à vontade), Pele de Árvore e Passos sem Pegadas (1×/Descanso Longo).',
    benefits: [
      'Você aprende Chicote de Espinhos (à vontade), Pele de Árvore (1×/Descanso Longo) e Passos sem Pegadas (1×/Descanso Longo) sem gastar espaços de magia. Carisma é o atributo de conjuração.',
    ],
  },
  {
    id: 'dndu-combatente-agil',
    name: 'Combatente Ágil',
    category: 'Geral',
    source: 'dndu-eab',
    sourceStatus: 'doc',
    prerequisiteText: 'Fada ou Elfo (Dedal)',
    summary: '+1 Des/Con, Esquivar como Ação Bônus (usos limitados) e Vantagem contra agarrão de maiores.',
    benefits: [
      'Aumenta sua Destreza ou Constituição em 1 (máximo 20).',
      'Você pode realizar a ação Esquivar como Ação Bônus até 1 + metade do seu Bônus de Proficiência vezes por Descanso Longo.',
      'Você tem Vantagem em testes de Destreza para evitar ser Agarrado por criaturas maiores que você.',
    ],
  },
  {
    id: 'dndu-talento-pixie',
    name: 'Talento Mágico de Pixie',
    category: 'Geral',
    source: 'dndu-eab',
    sourceStatus: 'doc',
    prerequisiteText: 'Fada (Pixie)',
    summary: 'Detectar o Bem e o Mal (à vontade), Detectar Pensamentos e Voar (1×/Descanso Longo).',
    benefits: [
      'Você aprende Detectar o Bem e o Mal (à vontade), Detectar Pensamentos (1×/Descanso Longo) e Voar (1×/Descanso Longo) sem gastar espaços de magia. Carisma é o atributo de conjuração.',
    ],
  },
  {
    id: 'dndu-truques-travessa',
    name: 'Truques Sociais de Travessa',
    category: 'Geral',
    source: 'dndu-eab',
    sourceStatus: 'doc',
    prerequisiteText: 'Fada (Travessa)',
    summary: 'Amizade e Mensagem (à vontade), Enfeitiçar Pessoa e Cativar (1×/Descanso Longo, apenas Verbal).',
    benefits: [
      'Você aprende Amizade e Mensagem (à vontade), Enfeitiçar Pessoa (1×/Descanso Longo) e Cativar (1×/Descanso Longo) sem gastar espaços de magia. Carisma é o atributo de conjuração. Conjuradas assim, exigem apenas componentes Verbais e não afetam criaturas Ensurdecidas.',
    ],
  },
  {
    id: 'dndu-enxame-estilhacos',
    name: 'Enxame de Estilhaços',
    category: 'Geral',
    source: 'dndu-eab',
    sourceStatus: 'doc',
    prerequisiteText: 'Cristalino',
    summary: 'Passo Nebuloso 1×/Descanso Curto ou Longo (alcance dobrado) deixando nuvem cristalina.',
    benefits: [
      'Você aprende Passo Nebuloso (1× por Descanso Curto ou Longo sem espaço de magia; Constituição é o atributo de conjuração).',
      'Ao conjurar assim, o alcance dobra e você pode deixar uma nuvem de pó de cristal em esfera de 4,5 m de diâmetro no espaço de origem até o final do seu próximo turno (terreno difícil e fortemente obscurecido para outras criaturas).',
    ],
  },
  {
    id: 'dndu-dadivas-sprite',
    name: 'Dádivas Físicas de Sprite',
    category: 'Geral',
    source: 'dndu-eab',
    sourceStatus: 'doc',
    prerequisiteText: 'Fada (Sprite)',
    summary: '+3 m de Voo, conta como um tamanho maior para carga/agarrão e ignora Corpo Frágil.',
    benefits: [
      'Seu Deslocamento de Voo base aumenta em 3 m.',
      'Você conta como um tamanho maior para determinar capacidade de carga, peso que pode empurrar/arrastar/erguer e agarrões.',
      'Você ignora os efeitos do traço racial Corpo Frágil (Puny Body).',
    ],
  },
  {
    id: 'dndu-ouvido-corvo',
    name: 'O Ouvido do Corvo',
    category: 'Geral',
    source: 'dndu-eab',
    sourceStatus: 'doc',
    prerequisiteText: 'Corviano',
    summary: '+1 Int/Sab, Vantagem em Investigação e Percepção auditivas e mímica vocal.',
    benefits: [
      'Aumenta sua Inteligência ou Sabedoria em 1 (máximo 20).',
      'Você tem Vantagem em testes de Inteligência (Investigação) e Sabedoria (Percepção) que dependam da audição.',
      'Você pode imitar sons que ouviu, incluindo vozes (quem ouve identifica a imitação passando em Sabedoria [Intuição] oposto ao seu Carisma [Enganação]).',
    ],
  },
];
