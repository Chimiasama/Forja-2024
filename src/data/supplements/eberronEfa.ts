import { Background, Feat } from '../../types/dnd2024';

/**
 * Suplemento: Eberron: Forge of the Artificer (EFA) — traduzido integralmente para PT-BR.
 * Contém os 13 Talentos de Marca do Dragão (Origem / Campanha de Eberron) e
 * os 13 Antecedentes com blocos estatísticos completos legíveis no compêndio 2024+.
 */
export const EFA_DRAGONMARK_FEATS: Feat[] = [
  {
    id: 'efa-marca-aberrante',
    name: 'Marca do Dragão Aberrante',
    category: 'Origem',
    source: 'eb-forge',
    sourceStatus: 'doc',
    prerequisiteText: 'Campanha de Eberron, não pode possuir outro talento de Marca do Dragão',
    summary:
      'Soma 1d4 em uma salvaguarda de Constituição falhada (1×/Descanso Longo), concede 1 truque e 1 magia de 1º círculo de Feiticeiro e permite gastar Dado de Vida para PV Temporários ou dano Energético.',
    benefits: [
      'Fortitude Aberrante. Quando você falhar em uma salvaguarda de Constituição, pode usar uma Reação para rolar 1d4 e adicionar o resultado à salvaguarda, podendo transformar a falha em sucesso. Depois de usar este benefício, não pode usá-lo novamente até terminar um Descanso Longo.',
      'Magia Aberrante. Você conhece um truque à sua escolha da lista de magias de Feiticeiro. Além disso, escolha uma magia de 1º círculo dessa lista. Você sempre tem essa magia preparada, pode conjurá-la uma vez sem gastar um espaço de magia (recupera o uso ao terminar um Descanso Curto ou Longo) e também pode conjurá-la usando quaisquer espaços de magia que possua. Constituição é seu atributo de conjuração para essas magias.',
      'Surto Aberrante. Quando conjurar a magia de 1º círculo deste talento, pode gastar um dos seus Dados de Vida e rolá-lo. Se o resultado for par, você ganha um número de Pontos de Vida Temporários igual ao número rolado. Se for ímpar, uma criatura a até 9 m de você (exceto você) sofre dano Energético igual ao número rolado (se não houver outra criatura no alcance, você sofre o dano).',
    ],
  },
  {
    id: 'efa-marca-deteccao',
    name: 'Marca da Detecção',
    category: 'Origem',
    source: 'eb-forge',
    sourceStatus: 'doc',
    prerequisiteText: 'Campanha de Eberron, não pode possuir outro talento de Marca do Dragão',
    summary:
      'Soma 1d4 em Investigação e Intuição, prepara Detectar Magia e Detectar Veneno e Doença (e Ver o Invisível no nv. 3) e expande a lista de magias.',
    benefits: [
      'Intuição Dedutiva. Quando realizar um teste de Inteligência (Investigação) ou Sabedoria (Intuição), pode rolar 1d4 e adicionar o resultado ao teste.',
      'Detecção Mágica. Você sempre tem as magias Detectar Magia e Detectar Veneno e Doença preparadas. Pode conjurar cada uma uma vez sem gastar um espaço de magia (recupera ao terminar um Descanso Longo) e também com quaisquer espaços de magia de círculo apropriado. Inteligência, Sabedoria ou Carisma é seu atributo de conjuração (escolha ao selecionar este talento). No 3º nível de personagem, você também sempre tem a magia Ver o Invisível preparada e pode conjurá-la da mesma forma.',
      'Magias da Marca. Se possuir a característica Conjuração ou Magia de Pacto, as magias abaixo são adicionadas à sua lista de magias:\n• 1º círculo: Detectar o Bem e o Mal, Identificar\n• 2º círculo: Detectar Pensamentos, Encontrar Armadilhas\n• 3º círculo: Clarividência, Indetectável\n• 4º círculo: Olho Arcano, Adivinhação\n• 5º círculo: Lendas e Histórias',
    ],
  },
  {
    id: 'efa-marca-encontrar',
    name: 'Marca de Encontrar',
    category: 'Origem',
    source: 'eb-forge',
    sourceStatus: 'doc',
    prerequisiteText: 'Campanha de Eberron, não pode possuir outro talento de Marca do Dragão',
    summary:
      'Soma 1d4 em Percepção e Sobrevivência, prepara Marca do Predador (e Localizar Objeto no nv. 3) e expande a lista de magias.',
    benefits: [
      'Intuição do Caçador. Quando realizar um teste de Sabedoria (Percepção ou Sobrevivência), pode rolar 1d4 e adicionar o resultado ao teste.',
      'Magia do Rastreador. Você sempre tem a magia Marca do Predador preparada. Pode conjurá-la uma vez sem gastar um espaço de magia (recupera ao terminar um Descanso Longo) e também com quaisquer espaços de magia de círculo apropriado. Inteligência, Sabedoria ou Carisma é seu atributo de conjuração (escolha ao selecionar este talento). No 3º nível de personagem, você também sempre tem a magia Localizar Objeto preparada e pode conjurá-la da mesma forma.',
      'Magias da Marca. Se possuir a característica Conjuração ou Magia de Pacto, as magias abaixo são adicionadas à sua lista de magias:\n• 1º círculo: Fogo das Fadas, Passos Longos\n• 2º círculo: Localizar Animais ou Plantas, Espinho Mental\n• 3º círculo: Clarividência, Falar com Plantas\n• 4º círculo: Adivinhação, Localizar Criatura\n• 5º círculo: Comunhão com a Natureza',
    ],
  },
  {
    id: 'efa-marca-manejo',
    name: 'Marca do Manejo',
    category: 'Origem',
    source: 'eb-forge',
    sourceStatus: 'doc',
    prerequisiteText: 'Campanha de Eberron, não pode possuir outro talento de Marca do Dragão',
    summary:
      'Soma 1d4 em Natureza e Adestrar Animais, prepara Amizade Animal e Falar com Animais (atinge Monstruosidades Int ≤ 3 no nv. 3) e expande a lista de magias.',
    benefits: [
      'Intuição Selvagem. Quando realizar um teste de Inteligência (Natureza) ou Sabedoria (Adestrar Animais), pode rolar 1d4 e adicionar o resultado ao teste.',
      'Conexão Primal. Você sempre tem as magias Amizade Animal e Falar com Animais preparadas. Pode conjurar cada uma uma vez sem gastar um espaço de magia (recupera ao terminar um Descanso Longo) e também com quaisquer espaços de magia. Inteligência, Sabedoria ou Carisma é seu atributo de conjuração (escolha ao selecionar este talento).',
      'Conexões Monstruosas. Quando atingir o 3º nível de personagem, você pode escolher uma Monstruosidade como alvo de Amizade Animal ou Falar com Animais se o valor de Inteligência da criatura for 3 ou inferior.',
      'Magias da Marca. Se possuir a característica Conjuração ou Magia de Pacto, as magias abaixo são adicionadas à sua lista de magias:\n• 1º círculo: Comando, Encontrar Familiar\n• 2º círculo: Sentido Feral, Acalmar Emoções\n• 3º círculo: Sinal de Esperança, Invocar Animais\n• 4º círculo: Aura de Vida, Dominar Fera\n• 5º círculo: Despertar',
    ],
  },
  {
    id: 'efa-marca-cura',
    name: 'Marca da Cura',
    category: 'Origem',
    source: 'eb-forge',
    sourceStatus: 'doc',
    prerequisiteText: 'Campanha de Eberron, não pode possuir outro talento de Marca do Dragão',
    summary:
      'Soma 1d4 em Medicina e Kit de Herbalismo, prepara Curar Ferimentos (e Restauração Menor no nv. 3) e expande a lista de magias.',
    benefits: [
      'Intuição Médica. Quando realizar um teste de Sabedoria (Medicina) ou um teste de atributo usando Kit de Herbalismo, pode rolar 1d4 e adicionar o resultado ao teste.',
      'Toque Curativo. Você sempre tem a magia Curar Ferimentos preparada. Pode conjurá-la uma vez sem gastar um espaço de magia (recupera ao terminar um Descanso Longo) e também com quaisquer espaços de magia de círculo apropriado. Inteligência, Sabedoria ou Carisma é seu atributo de conjuração (escolha ao selecionar este talento). No 3º nível de personagem, você também sempre tem a magia Restauração Menor preparada e pode conjurá-la da mesma forma.',
      'Magias da Marca. Se possuir a característica Conjuração ou Magia de Pacto, as magias abaixo são adicionadas à sua lista de magias:\n• 1º círculo: Vitalidade Vazia, Palavra Curativa\n• 2º círculo: Vigor Arcano, Oração Curativa\n• 3º círculo: Aura de Vitalidade, Palavra Curativa em Massa\n• 4º círculo: Aura de Vida, Aura de Pureza\n• 5º círculo: Restauração Maior',
    ],
  },
  {
    id: 'efa-marca-hospitalidade',
    name: 'Marca da Hospitalidade',
    category: 'Origem',
    source: 'eb-forge',
    sourceStatus: 'doc',
    prerequisiteText: 'Campanha de Eberron, não pode possuir outro talento de Marca do Dragão',
    summary:
      'Soma 1d4 em Persuasão, Suprimentos de Cervejeiro e Utensílios de Cozinheiro, prepara Purificar Alimentos e Bebidas e Servo Invisível (e Acalmar Emoções no nv. 3).',
    benefits: [
      'Sempre Hospitaleiro. Quando realizar um teste de Carisma (Persuasão) ou um teste de atributo usando Suprimentos de Cervejeiro ou Utensílios de Cozinheiro, pode rolar 1d4 e adicionar o resultado ao teste.',
      'Magia do Estalajadeiro. Você sempre tem as magias Purificar Alimentos e Bebidas e Servo Invisível preparadas. Pode conjurar cada uma uma vez sem gastar um espaço de magia (recupera ao terminar um Descanso Longo) e também com quaisquer espaços de magia de círculo apropriado. Inteligência, Sabedoria ou Carisma é seu atributo de conjuração (escolha ao selecionar este talento). No 3º nível de personagem, você também sempre tem a magia Acalmar Emoções preparada e pode conjurá-la da mesma forma.',
      'Magias da Marca. Se possuir a característica Conjuração ou Magia de Pacto, as magias abaixo são adicionadas à sua lista de magias:\n• 1º círculo: Bom Fruto, Sono\n• 2º círculo: Auxílio, Aprimorar Atributo\n• 3º círculo: Criar Comida e Água, Pequeno Refúgio de Leomund\n• 4º círculo: Aura de Pureza, Santuário Particular de Mordenkainen\n• 5º círculo: Consagrar',
    ],
  },
  {
    id: 'efa-marca-criacao',
    name: 'Marca da Criação',
    category: 'Origem',
    source: 'eb-forge',
    sourceStatus: 'doc',
    prerequisiteText: 'Campanha de Eberron, não pode possuir outro talento de Marca do Dragão',
    summary:
      'Soma 1d4 em Arcanismo e Ferramentas de Artesão, aprende Consertar, prepara Arma Mágica e expande a lista de magias.',
    benefits: [
      'Intuição do Artesão. Quando realizar um teste de Inteligência (Arcanismo) ou um teste de atributo usando Ferramentas de Artesão, pode rolar 1d4 e adicionar o resultado ao teste.',
      'Ferreiro de Magia. Você conhece o truque Consertar. Você também sempre tem a magia Arma Mágica preparada. Pode conjurá-la uma vez sem gastar um espaço de magia (recupera ao terminar um Descanso Longo) e também com quaisquer espaços de magia que possua. Inteligência, Sabedoria ou Carisma é seu atributo de conjuração (escolha ao selecionar este talento).',
      'Magias da Marca. Se possuir a característica Conjuração ou Magia de Pacto, as magias abaixo são adicionadas à sua lista de magias:\n• 1º círculo: Identificar, Disco Flutuante de Tenser\n• 2º círculo: Chama Contínua, Arma Espiritual\n• 3º círculo: Invocar Saraivada, Arma Elemental\n• 4º círculo: Fabricar, Moldar Rochas\n• 5º círculo: Criação',
    ],
  },
  {
    id: 'efa-marca-passagem',
    name: 'Marca da Passagem',
    category: 'Origem',
    source: 'eb-forge',
    sourceStatus: 'doc',
    prerequisiteText: 'Campanha de Eberron, não pode possuir outro talento de Marca do Dragão',
    summary:
      'Aumenta seu deslocamento em 1,5 m, soma 1d4 em Atletismo e Acrobacia, prepara Passo Nebuloso e expande a lista de magias.',
    benefits: [
      'Velocidade do Mensageiro. Seu Deslocamento aumenta em 1,5 m.',
      'Movimento Intuitivo. Quando realizar um teste de Força (Atletismo) ou Destreza (Acrobacia), pode rolar 1d4 e adicionar o resultado ao teste.',
      'Passagem Mágica. Você sempre tem a magia Passo Nebuloso preparada. Pode conjurá-la uma vez sem gastar um espaço de magia (recupera ao terminar um Descanso Longo) e também com quaisquer espaços de magia que possua. Inteligência, Sabedoria ou Carisma é seu atributo de conjuração (escolha ao selecionar este talento).',
      'Magias da Marca. Se possuir a característica Conjuração ou Magia de Pacto, as magias abaixo são adicionadas à sua lista de magias:\n• 1º círculo: Recuo Acelerado, Salto\n• 2º círculo: Convocar Montaria, Passo Sem Rastro\n• 3º círculo: Piscar, Montaria Fantasmagórica\n• 4º círculo: Porta Dimensional, Movimentação Livre\n• 5º círculo: Círculo de Teleporte',
    ],
  },
  {
    id: 'efa-marca-escrita',
    name: 'Marca da Escrita',
    category: 'Origem',
    source: 'eb-forge',
    sourceStatus: 'doc',
    prerequisiteText: 'Campanha de Eberron, não pode possuir outro talento de Marca do Dragão',
    summary:
      'Soma 1d4 em História e Suprimentos de Calígrafo, aprende Mensagem, prepara Compreender Idiomas (e Boca Mágica no nv. 3) e expande a lista de magias.',
    benefits: [
      'Escriba Talentoso. Quando realizar um teste de Inteligência (História) ou um teste de atributo usando Suprimentos de Calígrafo, pode rolar 1d4 e adicionar o resultado ao teste.',
      'Intuição do Escriba. Você conhece o truque Mensagem. Você também sempre tem a magia Compreender Idiomas preparada. Pode conjurá-la uma vez sem gastar um espaço de magia (recupera ao terminar um Descanso Longo) e também com quaisquer espaços de magia de círculo apropriado. Inteligência, Sabedoria ou Carisma é seu atributo de conjuração (escolha ao selecionar este talento). No 3º nível de personagem, você também sempre tem a magia Boca Mágica preparada e pode conjurá-la da mesma forma.',
      'Magias da Marca. Se possuir a característica Conjuração ou Magia de Pacto, as magias abaixo são adicionadas à sua lista de magias:\n• 1º círculo: Comando, Escrita Ilusória\n• 2º círculo: Mensageiro Animal, Silêncio\n• 3º círculo: Remeter, Idiomas\n• 4º círculo: Olho Arcano, Confusão\n• 5º círculo: Sonho',
    ],
  },
  {
    id: 'efa-marca-sentinela',
    name: 'Marca da Sentinela',
    category: 'Origem',
    source: 'eb-forge',
    sourceStatus: 'doc',
    prerequisiteText: 'Campanha de Eberron, não pode possuir outro talento de Marca do Dragão',
    summary:
      'Soma 1d4 em Intuição e Percepção, prepara Escudo Arcano, permite trocar de lugar como Reação para absorver um ataque (BP×/Descanso Longo) e expande a lista de magias.',
    benefits: [
      'Intuição da Sentinela. Quando realizar um teste de Sabedoria (Intuição ou Percepção), pode rolar 1d4 e adicionar o resultado ao teste.',
      'Escudo do Guardião. Você sempre tem a magia Escudo Arcano preparada. Pode conjurá-la uma vez sem gastar um espaço de magia (recupera ao terminar um Descanso Longo) e também com quaisquer espaços de magia que possua. Inteligência, Sabedoria ou Carisma é seu atributo de conjuração (escolha ao selecionar este talento).',
      'Guardião Vigilante. Quando uma criatura que você possa ver a até 1,5 m de você for atingida por uma jogada de ataque, você pode usar uma Reação para trocar de lugar com ela, sofrendo o ataque no lugar dela. Você pode usar esta característica um número de vezes igual ao seu Bônus de Proficiência, recuperando todos os usos ao terminar um Descanso Longo.',
      'Magias da Marca. Se possuir a característica Conjuração ou Magia de Pacto, as magias abaixo são adicionadas à sua lista de magias:\n• 1º círculo: Duelo Compelido, Escudo da Fé\n• 2º círculo: Vínculo de Proteção, Zona da Verdade\n• 3º círculo: Contramagia, Proteção Contra Energia\n• 4º círculo: Proteção Contra a Morte, Defensor da Fé\n• 5º círculo: Mão de Bigby',
    ],
  },
  {
    id: 'efa-marca-sombra',
    name: 'Marca da Sombra',
    category: 'Origem',
    source: 'eb-forge',
    sourceStatus: 'doc',
    prerequisiteText: 'Campanha de Eberron, não pode possuir outro talento de Marca do Dragão',
    summary:
      'Soma 1d4 em Furtividade e Atuação, aprende Ilusão Menor, prepara Invisibilidade e expande a lista de magias.',
    benefits: [
      'Intuição Astuta. Quando realizar um teste de Destreza (Furtividade) ou Carisma (Atuação), pode rolar 1d4 e adicionar o resultado ao teste.',
      'Moldar Sombras. Você conhece o truque Ilusão Menor. Você também sempre tem a magia Invisibilidade preparada. Pode conjurá-la uma vez sem gastar um espaço de magia (recupera ao terminar um Descanso Longo) e também com quaisquer espaços de magia de círculo apropriado. Inteligência, Sabedoria ou Carisma é seu atributo de conjuração (escolha ao selecionar este talento).',
      'Magias da Marca. Se possuir a característica Conjuração ou Magia de Pacto, as magias abaixo são adicionadas à sua lista de magias:\n• 1º círculo: Disfarçar-se, Imagem Silenciosa\n• 2º círculo: Escuridão, Passo Sem Rastro\n• 3º círculo: Clarividência, Imagem Maior\n• 4º círculo: Invisibilidade Maior, Terreno Alucinógeno\n• 5º círculo: Despistar',
    ],
  },
  {
    id: 'efa-marca-tempestade',
    name: 'Marca da Tempestade',
    category: 'Origem',
    source: 'eb-forge',
    sourceStatus: 'doc',
    prerequisiteText: 'Campanha de Eberron, não pode possuir outro talento de Marca do Dragão',
    summary:
      'Soma 1d4 em Acrobacia e Ferramentas de Navegador, concede Resistência a dano Elétrico, aprende Estalo Trovejante (e Lufada de Vento no nv. 3) e expande a lista de magias.',
    benefits: [
      'Intuição do Navegador. Quando realizar um teste de Destreza (Acrobacia) ou um teste de atributo usando Ferramentas de Navegador, pode rolar 1d4 e adicionar o resultado ao teste.',
      'Dádiva da Tempestade. Você adquire Resistência a dano Elétrico.',
      'Magia da Tempestade. Você conhece o truque Estalo Trovejante. Quando atingir o 3º nível de personagem, você também sempre tem a magia Lufada de Vento preparada. Pode conjurá-la uma vez sem gastar um espaço de magia (recupera ao terminar um Descanso Longo) e também com quaisquer espaços de magia de círculo apropriado. Inteligência, Sabedoria ou Carisma é seu atributo de conjuração (escolha ao selecionar este talento).',
      'Magias da Marca. Se possuir a característica Conjuração ou Magia de Pacto, as magias abaixo são adicionadas à sua lista de magias:\n• 1º círculo: Queda Suave, Névoa Obscurecente\n• 2º círculo: Levitação, Despedaçar\n• 3º círculo: Nevasca, Muralha de Vento\n• 4º círculo: Invocar Elementais Menores, Controlar Água\n• 5º círculo: Invocar Elemental',
    ],
  },
  {
    id: 'efa-marca-protecao',
    name: 'Marca da Proteção',
    category: 'Origem',
    source: 'eb-forge',
    sourceStatus: 'doc',
    prerequisiteText: 'Campanha de Eberron, não pode possuir outro talento de Marca do Dragão',
    summary:
      'Soma 1d4 em Investigação e Ferramentas de Ladrão, prepara Alarme e Armadura Arcana (e Tranca Arcana no nv. 3) e expande a lista de magias.',
    benefits: [
      'Intuição do Guardião. Quando realizar um teste de Inteligência (Investigação) ou um teste de atributo usando Ferramentas de Ladrão, pode rolar 1d4 e adicionar o resultado ao teste.',
      'Proteções e Selos. Você sempre tem as magias Alarme e Armadura Arcana preparadas. Pode conjurar cada uma uma vez sem gastar um espaço de magia (recupera ao terminar um Descanso Longo) e também com quaisquer espaços de magia de círculo apropriado. Inteligência, Sabedoria ou Carisma é seu atributo de conjuração (escolha ao selecionar este talento). No 3º nível de personagem, você também sempre tem a magia Tranca Arcana preparada e pode conjurá-la da mesma forma.',
      'Magias da Marca. Se possuir a característica Conjuração ou Magia de Pacto, as magias abaixo são adicionadas à sua lista de magias:\n• 1º círculo: Armadura de Agathys, Santuário\n• 2º círculo: Arrombar, Aura Mágica de Nystul\n• 3º círculo: Glifo de Proteção, Círculo Mágico\n• 4º círculo: Arca Secreta de Leomund, Cão Fiel de Mordenkainen\n• 5º círculo: Cúpula Antivida',
    ],
  },
];

export const EFA_BACKGROUNDS: Background[] = [
  {
    id: 'efa-herdeiro-aberrante',
    name: 'Herdeiro Aberrante',
    source: 'eb-forge',
    sourceStatus: 'doc',
    summary:
      'Sua marca do dragão aberrante tornou a vida desafiadora desde que se manifestou — ocultando-a, enfrentando suspeitas das casas ou sobrevivendo com a astúcia e o poder da marca.',
    allowedAbilities: ['str', 'con', 'cha'],
    originFeatId: 'efa-marca-aberrante',
    skillProficiencies: ['history', 'intimidation'],
    toolProficiency: 'Kit de Disfarce',
    startingEquipment: ['Adaga', 'Kit de Disfarce', 'Fantasia', 'Roupas de Viajante', '16 PO'],
    startingGold: 50,
  },
  {
    id: 'efa-arqueologo',
    name: 'Arqueólogo',
    source: 'eb-forge',
    sourceStatus: 'doc',
    summary:
      'Você dedicou a vida ao estudo de culturas perdidas do passado, visitando ruínas antigas, decifrando registros escritos e examinando obras sobreviventes.',
    allowedAbilities: ['dex', 'int', 'wis'],
    originFeatId: 'habilidoso',
    skillProficiencies: ['history', 'survival'],
    toolProficiency: 'Ferramentas de Cartógrafo',
    startingEquipment: [
      'Ferramentas de Cartógrafo',
      'Lanterna Furta-fogo',
      'Mapa',
      'Estojo de Mapas ou Pergaminhos',
      'Pá',
      'Tenda',
      'Roupas de Viajante',
      '17 PO',
    ],
    startingGold: 50,
  },
  {
    id: 'efa-herdeiro-cannith',
    name: 'Herdeiro da Casa Cannith',
    source: 'eb-forge',
    sourceStatus: 'doc',
    summary:
      'Como descendente da Casa Cannith, você carrega um legado orgulhoso de invenção, erudição e maravilhas do mundo moderno em meio às disputas dos três barões.',
    allowedAbilities: ['str', 'dex', 'int'],
    originFeatId: 'efa-marca-criacao',
    skillProficiencies: ['investigation', 'sleight_of_hand'],
    toolProficiency: 'Um tipo de Ferramentas de Artesão à sua escolha',
    startingEquipment: ['Ferramentas de Artesão (mesma escolhida)', 'Pé de Cabra', 'Roupas Finas', '2 Algibeiras', '17 PO'],
    startingGold: 50,
  },
  {
    id: 'efa-herdeiro-deneith',
    name: 'Herdeiro da Casa Deneith',
    source: 'eb-forge',
    sourceStatus: 'doc',
    summary:
      'Como herdeiro da Casa Deneith, foi treinado para o combate, aprendeu o valor do dever, da honra e das leis como guarda-costas, mercenário ou marechal.',
    allowedAbilities: ['str', 'con', 'wis'],
    originFeatId: 'efa-marca-sentinela',
    skillProficiencies: ['insight', 'perception'],
    toolProficiency: 'Um tipo de Kit de Jogo à sua escolha',
    startingEquipment: [
      'Lança',
      'Arco Curto',
      '20 Flechas',
      'Kit de Jogo (mesmo escolhido)',
      'Roupas Finas',
      'Kit de Curandeiro',
      'Aljava',
      '1 PO',
    ],
    startingGold: 50,
  },
  {
    id: 'efa-herdeiro-ghallanda',
    name: 'Herdeiro da Casa Ghallanda',
    source: 'eb-forge',
    sourceStatus: 'doc',
    summary:
      'Graças aos laços com a Casa Ghallanda, cresceu cercado por conforto, boa conversa, bebidas finas e culinária marcante, seja como anfitrião afável ou articulador astuto.',
    allowedAbilities: ['dex', 'wis', 'cha'],
    originFeatId: 'efa-marca-hospitalidade',
    skillProficiencies: ['insight', 'persuasion'],
    toolProficiency: 'Utensílios de Cozinheiro',
    startingEquipment: ['Utensílios de Cozinheiro', 'Roupas Finas', 'Panela de Ferro', 'Lâmpada', 'Óleo (5 frascos)', 'Perfume', '26 PO'],
    startingGold: 50,
  },
  {
    id: 'efa-herdeiro-jorasco',
    name: 'Herdeiro da Casa Jorasco',
    source: 'eb-forge',
    sourceStatus: 'doc',
    summary:
      'Treinado pela Casa Jorasco para combater doenças e ferimentos tanto mágica quanto medicamente, servindo ao público e garantindo a prosperidade da casa.',
    allowedAbilities: ['dex', 'con', 'wis'],
    originFeatId: 'efa-marca-cura',
    skillProficiencies: ['medicine', 'stealth'],
    toolProficiency: 'Kit de Herbalismo',
    startingEquipment: ['Kit de Herbalismo', 'Roupas Finas', 'Kit de Curandeiro', '25 PO'],
    startingGold: 50,
  },
  {
    id: 'efa-herdeiro-kundarak',
    name: 'Herdeiro da Casa Kundarak',
    source: 'eb-forge',
    sourceStatus: 'doc',
    summary:
      'Como herdeiro da Casa Kundarak, orgulha-se de proteger os bens mais valiosos de Khorvaire com profissionalismo, honra e ordem — ou desafiar as expectativas do clã.',
    allowedAbilities: ['str', 'con', 'int'],
    originFeatId: 'efa-marca-protecao',
    skillProficiencies: ['arcana', 'investigation'],
    toolProficiency: 'Ferramentas de Ladrão',
    startingEquipment: ['Ferramentas de Ladrão', 'Roupas Finas', '10 PO'],
    startingGold: 50,
  },
  {
    id: 'efa-herdeiro-medani',
    name: 'Herdeiro da Casa Medani',
    source: 'eb-forge',
    sourceStatus: 'doc',
    summary:
      'Membro da Casa Medani voltado à prevenção de subterfúgios e tramas, usando instinto para prever ameaças aos clientes antes que uma lâmina seja sacada.',
    allowedAbilities: ['dex', 'int', 'wis'],
    originFeatId: 'efa-marca-deteccao',
    skillProficiencies: ['insight', 'investigation'],
    toolProficiency: 'Kit de Disfarce',
    startingEquipment: ['Kit de Disfarce', 'Roupas Finas', '10 PO'],
    startingGold: 50,
  },
  {
    id: 'efa-herdeiro-phiarlan',
    name: 'Herdeiro da Casa Phiarlan',
    source: 'eb-forge',
    sourceStatus: 'doc',
    summary:
      'Criado entre riqueza, fama e beleza na Casa Phiarlan, considera o conhecimento o maior tesouro — seja como artista atento a segredos ou ligado à Mesa Serpentina.',
    allowedAbilities: ['dex', 'wis', 'cha'],
    originFeatId: 'efa-marca-sombra',
    skillProficiencies: ['deception', 'stealth'],
    toolProficiency: 'Kit de Disfarce',
    startingEquipment: ['Kit de Disfarce', 'Roupas Finas', '10 PO'],
    startingGold: 50,
  },
  {
    id: 'efa-herdeiro-tharashk',
    name: 'Herdeiro da Casa Tharashk',
    source: 'eb-forge',
    sourceStatus: 'doc',
    summary:
      'Na jovem Casa Tharashk você aprendeu autossuficiência cedo, assumindo o papel de caçador que estuda inimigos e explora fraquezas com determinação.',
    allowedAbilities: ['con', 'int', 'wis'],
    originFeatId: 'efa-marca-encontrar',
    skillProficiencies: ['perception', 'survival'],
    toolProficiency: 'Um tipo de Kit de Jogo à sua escolha',
    startingEquipment: ['Kit de Jogo (mesmo escolhido)', 'Kit de Escalada', 'Roupas Finas', 'Algemas', 'Armadilha', '2 PO'],
    startingGold: 50,
  },
  {
    id: 'efa-herdeiro-thuranni',
    name: 'Herdeiro da Casa Thuranni',
    source: 'eb-forge',
    sourceStatus: 'doc',
    summary:
      'Na jovem e focada Casa Thuranni, cada passo é observado e até artistas e artesãos acompanham eventos políticos para coletar informações quando solicitado.',
    allowedAbilities: ['dex', 'int', 'cha'],
    originFeatId: 'efa-marca-sombra',
    skillProficiencies: ['performance', 'stealth'],
    toolProficiency: 'Um tipo de Instrumento Musical à sua escolha',
    startingEquipment: ['Instrumento Musical (mesmo escolhido)', 'Fantasia', 'Roupas Finas', '13 PO'],
    startingGold: 50,
  },
  {
    id: 'efa-herdeiro-vadalis',
    name: 'Herdeiro da Casa Vadalis',
    source: 'eb-forge',
    sourceStatus: 'doc',
    summary:
      'Cresceu com respeito pela família e pela natureza na Casa Vadalis, compreendendo a vida e os mistérios selvagens acima dos jogos políticos das cidades.',
    allowedAbilities: ['con', 'wis', 'cha'],
    originFeatId: 'efa-marca-manejo',
    skillProficiencies: ['animal_handling', 'nature'],
    toolProficiency: 'Kit de Herbalismo',
    startingEquipment: ['Kit de Herbalismo', 'Roupas Finas', 'Rede', '29 PO'],
    startingGold: 50,
  },
  {
    id: 'efa-investigador',
    name: 'Investigador',
    source: 'eb-forge',
    sourceStatus: 'doc',
    summary:
      'Afiou talentos de investigação e dedução movido por curiosidade sem limites para desvendar mistérios, localizar desaparecidos, recuperar bens e solucionar crimes.',
    allowedAbilities: ['con', 'int', 'cha'],
    originFeatId: 'alerta',
    skillProficiencies: ['insight', 'investigation'],
    toolProficiency: 'Ferramentas de Ladrão',
    startingEquipment: [
      'Ferramentas de Ladrão',
      'Lanterna Furta-fogo',
      'Pé de Cabra',
      'Óleo (10 frascos)',
      'Roupas de Viajante',
      '10 PO',
    ],
    startingGold: 50,
  },
];

/**
 * 13 Talentos Gerais de Marca do Dragão Maior, Marca do Dragão Potente e
 * a Dádiva Épica Dádiva de Siberys — Eberron: Forge of the Artificer (EFA).
 */
export const EFA_GREATER_DRAGONMARK_FEATS: Feat[] = [
  {
    id: 'efa-marca-maior-aberrante',
    name: 'Marca Aberrante Maior',
    category: 'Geral',
    source: 'eb-forge',
    sourceStatus: 'doc',
    minLevel: 4,
    prerequisiteText: 'Nível 4+, talento Marca do Dragão Aberrante',
    summary:
      '+1 em Constituição (máx. 20), melhora Fortitude Aberrante para 1d6 (Descanso Curto ou Longo) e ao conjurar truque permite gastar 1–2 Dados de Vida para PV Temporários e dano Energético.',
    benefits: [
      'Aumento no Valor de Atributo. Aumente seu valor de Constituição em 1, até o máximo de 20.',
      'Fortitude Aprimorada. Quando usar o benefício Fortitude Aberrante do seu talento Marca do Dragão Aberrante, você pode rolar 1d6 em vez de 1d4. Você também passa a recuperar o uso de Fortitude Aberrante sempre que terminar um Descanso Curto ou Longo.',
      'Marca de Inspiração. Quando você conjurar um truque, pode rolar um ou dois dos seus Dados de Vida não gastos. Você ganha Pontos de Vida Temporários iguais ao total rolado + seu modificador de Constituição, e uma criatura à sua escolha a até 9 m (exceto você) sofre dano Energético igual ao total rolado. Esses dados são então gastos. Você pode usar este benefício um número de vezes igual ao seu Bônus de Proficiência, recuperando todos os usos ao terminar um Descanso Longo.',
    ],
  },
  {
    id: 'efa-marca-maior-deteccao',
    name: 'Marca da Detecção Maior',
    category: 'Geral',
    source: 'eb-forge',
    sourceStatus: 'doc',
    minLevel: 4,
    prerequisiteText: 'Nível 4+, talento Marca da Detecção',
    summary:
      '+1 em um atributo à escolha (máx. 20), melhora Intuição Dedutiva para 1d6 e permite compartilhar Ver o Invisível com outra criatura a até 9 m.',
    benefits: [
      'Aumento no Valor de Atributo. Aumente um valor de atributo à sua escolha em 1, até o máximo de 20.',
      'Intuição Aprimorada. Quando usar o benefício Intuição Dedutiva do seu talento Marca da Detecção, você pode rolar 1d6 em vez de 1d4.',
      'Detecção Compartilhada. Quando usar o benefício Detecção Mágica do seu talento Marca da Detecção para conjurar Ver o Invisível sem gastar um espaço de magia, você pode escolher uma criatura que possa ver a até 9 m. Essa criatura também recebe os benefícios da magia pela duração.',
    ],
  },
  {
    id: 'efa-marca-maior-encontrar',
    name: 'Marca de Encontrar Maior',
    category: 'Geral',
    source: 'eb-forge',
    sourceStatus: 'doc',
    minLevel: 4,
    prerequisiteText: 'Nível 4+, talento Marca de Encontrar',
    summary:
      '+1 em um atributo à escolha (máx. 20), melhora Intuição do Caçador para 1d6, dobra o alcance de Marca do Predador e impede que o alvo se beneficie da condição Invisível.',
    benefits: [
      'Aumento no Valor de Atributo. Aumente um valor de atributo à sua escolha em 1, até o máximo de 20.',
      'Intuição Aprimorada. Quando usar o benefício Intuição do Caçador do seu talento Marca de Encontrar, você pode rolar 1d6 em vez de 1d4.',
      'Rastreamento Aprimorado. Quando usar o benefício Magia do Rastreador do seu talento Marca de Encontrar para conjurar Marca do Predador sem gastar um espaço de magia, o alcance da magia é dobrado, e você pode modificar a magia para que o alvo não possa se beneficiar da condição Invisível pela duração.',
    ],
  },
  {
    id: 'efa-marca-maior-manejo',
    name: 'Marca do Manejo Maior',
    category: 'Geral',
    source: 'eb-forge',
    sourceStatus: 'doc',
    minLevel: 4,
    prerequisiteText: 'Nível 4+, talento Marca do Manejo',
    summary:
      '+1 em um atributo (máx. 20), Intuição Selvagem sobe para 1d6, montaria reage ao acertar ataque corpo a corpo e ação Subjugar Animal amedronta Feras/Monstruosidades.',
    benefits: [
      'Aumento no Valor de Atributo. Aumente um valor de atributo à sua escolha em 1, até o máximo de 20.',
      'Intuição Aprimorada. Quando usar o benefício Intuição Selvagem do seu talento Marca do Manejo, você pode rolar 1d6 em vez de 1d4.',
      'Manejo Aprimorado. Enquanto estiver montado, imediatamente após acertar um alvo a até 1,5 m da sua montaria com uma jogada de ataque corpo a corpo, sua montaria pode usar uma Reação para se mover até o deslocamento dela ou realizar a ação Atacar para fazer apenas um ataque (à sua escolha).',
      'Subjugar Animal. Como uma ação de Magia, você impõe seu comando sobre uma Fera ou Monstruosidade que possa ver a até 9 m. O alvo deve passar em uma salvaguarda de Sabedoria (CD 8 + seu modificador de Sabedoria + seu Bônus de Proficiência) ou fica com a condição Amedrontado até o início do seu próximo turno. Você pode usar este benefício um número de vezes igual ao seu Bônus de Proficiência, recuperando todos os usos ao terminar um Descanso Longo.',
    ],
  },
  {
    id: 'efa-marca-maior-cura',
    name: 'Marca da Cura Maior',
    category: 'Geral',
    source: 'eb-forge',
    sourceStatus: 'doc',
    minLevel: 4,
    prerequisiteText: 'Nível 4+, talento Marca da Cura',
    summary:
      '+1 em um atributo (máx. 20), Intuição Médica sobe para 1d6, permite conjurar Curar Ferimentos grátis BP vezes/Descanso Longo e trata 1 ou 2 nos dados como 3.',
    benefits: [
      'Aumento no Valor de Atributo. Aumente um valor de atributo à sua escolha em 1, até o máximo de 20.',
      'Intuição Aprimorada. Quando usar o benefício Intuição Médica do seu talento Marca da Cura, você pode rolar 1d6 em vez de 1d4.',
      'Cura Aprimorada. Você agora pode usar o benefício Toque Curativo do seu talento Marca da Cura para conjurar Curar Ferimentos sem gastar um espaço de magia um número de vezes igual ao seu Bônus de Proficiência, recuperando todos os usos ao terminar um Descanso Longo. Além disso, sempre que conjurar Curar Ferimentos e rolar dados para determinar os Pontos de Vida restaurados, você pode tratar qualquer resultado 1 ou 2 como 3.',
    ],
  },
  {
    id: 'efa-marca-maior-hospitalidade',
    name: 'Marca da Hospitalidade Maior',
    category: 'Geral',
    source: 'eb-forge',
    sourceStatus: 'doc',
    minLevel: 4,
    prerequisiteText: 'Nível 4+, talento Marca da Hospitalidade',
    summary:
      '+1 em um atributo (máx. 20), Sempre Hospitaleiro sobe para 1d6 e Purificar Alimentos e Bebidas pode reduzir Exaustão em 1 e dar PV Temporários a aliados a até 9 m.',
    benefits: [
      'Aumento no Valor de Atributo. Aumente um valor de atributo à sua escolha em 1, até o máximo de 20.',
      'Intuição Aprimorada. Quando usar o benefício Sempre Hospitaleiro do seu talento Marca da Hospitalidade, você pode rolar 1d6 em vez de 1d4.',
      'Hospitalidade Inspirada. Quando conjurar Purificar Alimentos e Bebidas, você pode modificar a magia para que, em vez do efeito normal, cada criatura à sua escolha a até 9 m de você seja revigorada. Cada criatura afetada reduz seu nível de Exaustão em 1 e recebe Pontos de Vida Temporários iguais ao seu Bônus de Proficiência + seu modificador de Inteligência, Sabedoria ou Carisma (escolha ao selecionar este talento). Depois de modificar a magia com este benefício, você não pode fazê-lo novamente até terminar um Descanso Longo.',
    ],
  },
  {
    id: 'efa-marca-maior-criacao',
    name: 'Marca da Criação Maior',
    category: 'Geral',
    source: 'eb-forge',
    sourceStatus: 'doc',
    minLevel: 4,
    prerequisiteText: 'Nível 4+, talento Marca da Criação',
    summary:
      '+1 em um atributo (máx. 20), Intuição do Artesão sobe para 1d6 e conjurar Arma Mágica grátis sai como versão de 3º círculo.',
    benefits: [
      'Aumento no Valor de Atributo. Aumente um valor de atributo à sua escolha em 1, até o máximo de 20.',
      'Intuição Aprimorada. Quando usar o benefício Intuição do Artesão do seu talento Marca da Criação, você pode rolar 1d6 em vez de 1d4.',
      'Criação Aprimorada. Quando usar o benefício Ferreiro de Magia do seu talento Marca da Criação para conjurar Arma Mágica sem gastar um espaço de magia, você a conjura como a versão de 3º círculo.',
    ],
  },
  {
    id: 'efa-marca-maior-passagem',
    name: 'Marca da Passagem Maior',
    category: 'Geral',
    source: 'eb-forge',
    sourceStatus: 'doc',
    minLevel: 4,
    prerequisiteText: 'Nível 4+, talento Marca da Passagem',
    summary:
      '+1 em um atributo (máx. 20), Movimento Intuitivo sobe para 1d6 e Passo Nebuloso grátis permite que até dois aliados voluntários também se teleportem até 9 m como Reação.',
    benefits: [
      'Aumento no Valor de Atributo. Aumente um valor de atributo à sua escolha em 1, até o máximo de 20.',
      'Intuição Aprimorada. Quando usar o benefício Movimento Intuitivo do seu talento Marca da Passagem, você pode rolar 1d6 em vez de 1d4.',
      'Passagem Inspirada. Quando usar o benefício Passagem Mágica do seu talento Marca da Passagem para conjurar Passo Nebuloso sem gastar um espaço de magia, você também pode escolher até duas criaturas voluntárias que possa ver a até 9 m antes de se teleportar. Cada alvo pode então usar uma Reação para também se teleportar até 9 m para um espaço desocupado que possa ver.',
    ],
  },
  {
    id: 'efa-marca-maior-escrita',
    name: 'Marca da Escrita Maior',
    category: 'Geral',
    source: 'eb-forge',
    sourceStatus: 'doc',
    minLevel: 4,
    prerequisiteText: 'Nível 4+, talento Marca da Escrita',
    summary:
      '+1 em um atributo (máx. 20), Escriba Talentoso sobe para 1d6 e Compreender Idiomas pode incluir até 3 aliados a até 15 m com telepatia a até 1,5 km.',
    benefits: [
      'Aumento no Valor de Atributo. Aumente um valor de atributo à sua escolha em 1, até o máximo de 20.',
      'Intuição Aprimorada. Quando usar o benefício Escriba Talentoso do seu talento Marca da Escrita, você pode rolar 1d6 em vez de 1d4.',
      'Escrita Inspirada. Quando conjurar Compreender Idiomas, você pode modificar a magia para abranger até três criaturas voluntárias que possa ver a até 15 m. Cada criatura escolhida também recebe os benefícios da magia pela duração. Além disso, durante a duração da magia, você e as criaturas escolhidas podem se comunicar telepaticamente entre si enquanto estiverem a até 1,5 km umas das outras. Depois de modificar a magia com este benefício, você não pode fazê-lo novamente até terminar um Descanso Longo.',
    ],
  },
  {
    id: 'efa-marca-maior-sentinela',
    name: 'Marca da Sentinela Maior',
    category: 'Geral',
    source: 'eb-forge',
    sourceStatus: 'doc',
    minLevel: 4,
    prerequisiteText: 'Nível 4+, talento Marca da Sentinela',
    summary:
      '+1 em um atributo (máx. 20), Intuição da Sentinela sobe para 1d6 e Guardião Vigilante permite fazer um ataque ou Ataque Desarmado na mesma Reação.',
    benefits: [
      'Aumento no Valor de Atributo. Aumente um valor de atributo à sua escolha em 1, até o máximo de 20.',
      'Intuição Aprimorada. Quando usar o benefício Intuição da Sentinela do seu talento Marca da Sentinela, você pode rolar 1d6 em vez de 1d4.',
      'Sentinela Aprimorada. Quando usar o benefício Guardião Vigilante do seu talento Marca da Sentinela, você também pode realizar um ataque com uma arma ou um Ataque Desarmado como parte dessa mesma Reação.',
    ],
  },
  {
    id: 'efa-marca-maior-sombra',
    name: 'Marca da Sombra Maior',
    category: 'Geral',
    source: 'eb-forge',
    sourceStatus: 'doc',
    minLevel: 4,
    prerequisiteText: 'Nível 4+, talento Marca da Sombra',
    summary:
      '+1 em um atributo (máx. 20), Intuição Astuta sobe para 1d6 e conjurar Invisibilidade grátis sai como versão de 3º círculo.',
    benefits: [
      'Aumento no Valor de Atributo. Aumente um valor de atributo à sua escolha em 1, até o máximo de 20.',
      'Intuição Aprimorada. Quando usar o benefício Intuição Astuta do seu talento Marca da Sombra, você pode rolar 1d6 em vez de 1d4.',
      'Sombra Aprimorada. Quando usar o benefício Moldar Sombras do seu talento Marca da Sombra para conjurar Invisibilidade sem gastar um espaço de magia, você a conjura como a versão de 3º círculo.',
    ],
  },
  {
    id: 'efa-marca-maior-tempestade',
    name: 'Marca da Tempestade Maior',
    category: 'Geral',
    source: 'eb-forge',
    sourceStatus: 'doc',
    minLevel: 4,
    prerequisiteText: 'Nível 4+, talento Marca da Tempestade',
    summary:
      '+1 em um atributo (máx. 20), Intuição do Navegador sobe para 1d6 e conjurar Lufada de Vento grátis concede Deslocamento de Voo de 18 m pela duração.',
    benefits: [
      'Aumento no Valor de Atributo. Aumente um valor de atributo à sua escolha em 1, até o máximo de 20.',
      'Intuição Aprimorada. Quando usar o benefício Intuição do Navegador do seu talento Marca da Tempestade, você pode rolar 1d6 em vez de 1d4.',
      'Tempestade Aprimorada. Quando usar o benefício Magia da Tempestade do seu talento Marca da Tempestade para conjurar Lufada de Vento sem gastar um espaço de magia, você também ganha Deslocamento de Voo de 18 m pela duração da magia.',
    ],
  },
  {
    id: 'efa-marca-maior-protecao',
    name: 'Marca da Proteção Maior',
    category: 'Geral',
    source: 'eb-forge',
    sourceStatus: 'doc',
    minLevel: 4,
    prerequisiteText: 'Nível 4+, talento Marca da Proteção',
    summary:
      '+1 em um atributo (máx. 20), Intuição do Guardião sobe para 1d6 e permite usar Reação para impor Desvantagem em ataques contra você ou aliado a até 9 m (BP×/Descanso Longo).',
    benefits: [
      'Aumento no Valor de Atributo. Aumente um valor de atributo à sua escolha em 1, até o máximo de 20.',
      'Intuição Aprimorada. Quando usar o benefício Intuição do Guardião do seu talento Marca da Proteção, você pode rolar 1d6 em vez de 1d4.',
      'Proteção Aprimorada. Quando uma criatura fizer uma jogada de ataque contra você ou uma criatura que possa ver a até 9 m, você pode usar uma Reação para impor Desvantagem nessa jogada. Você pode usar este benefício um número de vezes igual ao seu Bônus de Proficiência, recuperando todos os usos ao terminar um Descanso Longo.',
    ],
  },
  {
    id: 'efa-marca-potente',
    name: 'Marca do Dragão Potente',
    category: 'Geral',
    source: 'eb-forge',
    sourceStatus: 'doc',
    minLevel: 4,
    prerequisiteText: 'Nível 4+, qualquer talento de Marca do Dragão',
    summary:
      'Sempre prepara todas as Magias da Marca e recebe um espaço de magia extra exclusivo (círculo = metade do nível, arredondado para cima, máx. 5º), recuperável em Descanso Curto ou Longo.',
    benefits: [
      'Preparação da Marca. Você sempre tem preparadas as magias da sua lista de Magias da Marca (se houver).',
      'Conjuração da Marca. Você possui um espaço de magia extra para conjurar as magias concedidas pelo seu talento de Marca do Dragão. O círculo desse espaço é igual à metade do seu nível de personagem (arredondado para cima), até o máximo de 5º círculo. Você recupera o espaço gasto ao terminar um Descanso Curto ou Longo. Você pode usar este espaço apenas para conjurar uma magia que tenha preparada devido ao seu talento de Marca do Dragão ou ao benefício Preparação da Marca deste talento.',
    ],
  },
  {
    id: 'efa-dadiva-siberys',
    name: 'Dádiva de Siberys',
    category: 'Dádiva Épica',
    source: 'eb-forge',
    sourceStatus: 'doc',
    minLevel: 19,
    prerequisiteText: 'Nível 19+, Campanha de Eberron',
    summary:
      '+1 em um atributo (máx. 30) e concede uma magia épica de até 8º círculo de Feiticeiro ou da tabela de Siberys, conjurável 1× grátis sem componentes por Descanso Curto ou Longo.',
    benefits: [
      'Aumento no Valor de Atributo. Aumente um valor de atributo à sua escolha em 1, até o máximo de 30.',
      'Magia Aberrante. Escolha uma magia de 8º círculo ou inferior da lista de Feiticeiro ou uma magia da tabela de Magias da Marca de Siberys. Você sempre tem essa magia preparada. Pode conjurá-la uma vez sem gastar espaço de magia ou componentes, recuperando a capacidade de fazê-lo ao terminar um Descanso Curto ou Longo. Também pode conjurá-la usando quaisquer espaços de magia de círculo apropriado. Inteligência, Sabedoria ou Carisma é seu atributo de conjuração para essa magia (escolha ao obter este talento).',
      'Magias da Marca de Siberys (sugestão por marca):\n• Formas Animais (Manejo) • Controlar o Clima (Tempestade) • Semiplano (Criação) • Banquete de Heróis (Hospitalidade) • Labirinto (Proteção) • Limpar a Mente (Sentinela) • Viagem Planar (Passagem) • Projetar Imagem (Sombra) • Regeneração (Cura) • Símbolo (Escrita) • Teleporte (Encontrar) • Visão da Verdade (Detecção)',
    ],
  },
];

