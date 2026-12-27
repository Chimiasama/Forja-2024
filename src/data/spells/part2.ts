import { Spell } from '../../types/dnd2024';

const SRC = 'PHB 2024 PT-BR';

export const SPELLS_PART_2: Spell[] = [
  {
    "id": "elementalismo",
    "name": "Elementalismo",
    "level": 0,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "druida",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Cria pequenos efeitos de água, ar, fogo, terra ou escultura elemental.",
    "description": "Você exerce controle sobre os elementos, criando um dos seguintes efeitos no alcance da magia. Convocar Água. Você cria um jato de névoa fria que umedece levemente criaturas e objetos em um Cubo de 1,5 metro de lado. Como alternativa, você cria 1 xícara de água limpa em um recipiente aberto ou em uma superfície, e a água evapora em 1 minuto. Convocar Brisa. Você cria uma brisa forte o suficiente para ondular um tecido, mexer poeira, farfalhar folhas e fechar portas e persianas abertas, tudo em um Cubo de 1,5 metro de lado. Portas e persianas que estiverem sendo mantidas abertas por alguém ou alguma força não são afetadas. Convocar Fogo. Você cria uma fina nuvem de brasas inofensivas e fumaça colorida e perfumada em um Cubo de 1,5 metro de lados. Você escolhe a cor e o perfume, e as brasas podem acender velas, tochas ou lâmpadas nessa área. O cheiro da fumaça permanece por 1 minuto. Convocar Terra. Você cria uma fina camada de poeira ou areia que cobre superfícies em uma área quadrada de 1,5 metro de lado, ou faz com que uma única palavra apareça em sua caligrafia em um pedaço de terra ou areia. Esculpir Elemento. Você faz com que terra, areia, fogo, fumaça, névoa ou água que caiba em um Cubo de 30 centímetros de lado assuma uma forma rudimentar (como a de uma criatura) por 1 hora.\n\nUm draconato Druida usa Emaranhar para conter gnolls em frenesi."
  },
  {
    "id": "emaranhar",
    "name": "Emaranhar",
    "level": 1,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "27 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "druida",
      "guardiao"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Plantas em quadrado de 6 m criam Terreno Difícil e prendem (Contido).",
    "description": "Plantas agarradoras brotam do chão em um quadrado de 6 metros de lado no alcance da magia. Pela duração da magia, essas plantas transformam o terreno em Terreno Difícil. Elas desaparecem quando a magia termina. Cada criatura (exceto você) na área quando você conjura a magia deve ser bem-sucedida em uma salvaguarda de Força ou tem a condição Contido até que a magia termine. Uma criatura Contida pode executar uma ação para realizar um teste de Força (Atletismo) contra a CD para evitar sua magia. Em caso de sucesso, ela se liberta das plantas agarradoras e não está mais Contida por elas."
  },
  {
    "id": "encarnacao-fantasmagorica",
    "name": "Encarnação Fantasmagórica",
    "level": 9,
    "school": "Ilusão",
    "castingTime": "Ação",
    "range": "36 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bruxo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Terrores em Esfera de 9 m causam 10d10 Psíquico e Amedrontam.",
    "description": "a a o Você tenta criar terrores ilusórios na mente dos outros. Cada criatura à sua escolha em uma Esfera de 9 metros de raio centrada em um ponto no alcance da magia realiza uma salvaguarda de Sabedoria. Se falhar, um alvo sofre 10d10 pontos de dano Psíquico e tem a condição Amedrontado pela duração da magia. Em caso de sucesso, um alvo recebe apenas metade do dano. Um alvo Amedrontado realiza uma salvaguarda de Sabedoria no final de cada um dos turnos dele. Se falhar, sofre 5d10 pontos de dano Psíquico. Em caso de sucesso, a magia se encerra naquele alvo."
  },
  {
    "id": "encontrar-armadilhas",
    "name": "Encontrar Armadilhas",
    "level": 2,
    "school": "Adivinhação",
    "castingTime": "Ação",
    "range": "36 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "clerigo",
      "druida",
      "guardiao"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Detecta a presença e natureza geral de armadilhas à vista no alcance.",
    "description": "Esta magia revela que uma armadilha está presente, mas não sua localização. Você aprende a natureza gera do perigo representado por uma armadilha que sente."
  },
  {
    "id": "encontrar-o-caminho",
    "name": "Encontrar o Caminho",
    "level": 6,
    "school": "Adivinhação",
    "castingTime": "1 minuto",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "ferramentas de adivinhação no valor de 100+ PO"
    },
    "duration": "Concentração, até 1 dia",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "clerigo",
      "druida"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Revela a rota física mais curta e direta para um local conhecido.",
    "description": "Você sente magicamente a rota física mais direta para um local que você nomeia. Você deve estar familiarizado com o local, e a magia falha se você declarar um destino em outro plano de existência, um destino em movimento (como uma fortaleza móvel) ou um destino inespecífico (como “o covil de um dragão verde”). Enquanto durar a magia, desde que você esteja no mesmo plano de existência do destino, você sabe a que distância ele está e em que direção se encontra. Sempre que se depara com uma escolha de caminhos ao longo do trajeto, você sabe qual é o caminho mais direto."
  },
  {
    "id": "enfeiticar-monstro",
    "name": "Enfeitiçar Monstro",
    "level": 4,
    "school": "Encantamento",
    "castingTime": "Ação",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "1 hora",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "druida",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Enfeitiça uma criatura (SG Sabedoria; Vantagem em combate).",
    "description": "Uma criatura à sua vista e no alcance da magia realiza uma salvaguarda de Sabedoria. Ela tem Vantagem se você ou seus aliados estiverem lutando contra ela. Se falhar, o alvo tem a condição Enfeitiçado até que a magia termine ou até que você ou seus aliados causem dano a ele. A criatura Enfeitiçada é Amigável a você. Quando a magia termina, o alvo sabe que foi Enfeitiçado por você.",
    "higherLevels": "Você pode escolher uma criatura adicional para cada círculo de espaço de magia acima de 4."
  },
  {
    "id": "enfeiticar-pessoa",
    "name": "Enfeitiçar Pessoa",
    "level": 1,
    "school": "Encantamento",
    "castingTime": "Ação",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "1 hora",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "druida",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Enfeitiça um Humanoide (SG Sabedoria; Vantagem em combate).",
    "description": "Um Humanoide à sua vista e no alcance da magia realiza uma salvaguarda de Sabedoria. Ele tem Vantagem se você ou seus aliados estiverem lutando contra ele. Se falhar, o alvo tem a condição Enfeitiçado até que a o e magia termine ou até que você ou seus aliados causem dano a ele. A criatura Enfeitiçada é Amigável a você. Quando a magia termina, o alvo sabe que foi Enfeitiçado por você.",
    "higherLevels": "Você pode escolher uma criatura adicional para cada círculo de espaço de magia acima de 1."
  },
  {
    "id": "escalada-de-aranha",
    "name": "Escalada de Aranha",
    "level": 2,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "uma gota de betume e uma aranha"
    },
    "duration": "Concentração, até 1 hora",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Permite escalar paredes e tetos com as mãos livres.",
    "description": "Até que a magia termine, uma criatura voluntária que você tocar adquire a capacidade de se mover por superfícies verticais e ao longo de tetos, deixando as mãos livres. O alvo também adquire um Deslocamento de Escalada igual ao Deslocamento dele.",
    "higherLevels": "Você pode escolher uma criatura adicional para cada círculo de espaço de magia acima de 2."
  },
  {
    "id": "escrita-ilusoria",
    "name": "Escrita Ilusória",
    "level": 1,
    "school": "Ilusão",
    "castingTime": "1 minuto",
    "range": "Toque",
    "components": {
      "v": false,
      "s": true,
      "m": "tinta no valor de 10+ PO (consumida)"
    },
    "duration": "10 dias",
    "concentration": false,
    "ritual": true,
    "classIds": [
      "bardo",
      "bruxo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Esconde texto para leitores não designados (Visão Verdadeira revela).",
    "description": "Você escreve em pergaminho, papel ou outro material apropriado e o imbuí com uma ilusão que permanece pela duração. Para você e quaisquer criaturas que escolher ao conjurar a magia, a escrita parece normal, como se estivesse escrita por sua mão, e transmite o significado de sua intenção no momento em que o texto foi redigido. Para os demais, as palavras aparecem como se estivessem em um alfabeto desconhecido ou mágico, tornando-se ininteligíveis. Se preferir, a ilusão pode alterar o significado, a caligrafia e o idioma do texto, embora você deva conhecer o idioma. Se a magia for dissipada, o texto original e a ilusão desaparecem. Uma criatura que possui Visão Verdadeira pode ler a mensagem oculta."
  },
  {
    "id": "escudo-arcano",
    "name": "Escudo Arcano",
    "level": 1,
    "school": "Abjuração",
    "castingTime": "Reação (ao ser atingido por ataque ou alvo de Mísseis Mágicos)",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "1 rodada",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Reação: +5 na CA e imunidade a Mísseis Mágicos até o início do próximo turno.",
    "description": "Uma barreira imperceptível de energia mágica o protege. Até o início do seu próximo turno, você recebe um bônus de +5 na CA, incluindo contra o ataque que ativou a magia, e não sofre dano de Mísseis Mágicos."
  },
  {
    "id": "escudo-ardente",
    "name": "Escudo Ardente",
    "level": 4,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "fósforo ou um vaga-lume"
    },
    "duration": "10 minutos",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "druida",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Resistência a Gélido ou Ígneo e retalia ataques corpo a corpo com 2d8.",
    "description": "Chamas finas envolvem seu corpo pela duração da magia, emitindo Luz Plena em um raio de 3 metros e Meia-luz por mais 3 metros. As chamas fornecem um escudo quente ou frio, como você escolher. O escudo quente concede a você Resistência a dano Gélido, e o escudo frio concede a você Resistência a dano Ígneo. Além disso, sempre que uma criatura a até 1,5 metro de você o atinge com uma jogada de ataque corpo a corpo, o escudo irrompe em chamas. O atacante sofre 2d8 pontos de dano Ígneo de um escudo quente ou 2d8 pontos de dano Gélido de um escudo frio."
  },
  {
    "id": "escudo-da-fe",
    "name": "Escudo da Fé",
    "level": 1,
    "school": "Abjuração",
    "castingTime": "Ação Bônus",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um pergaminho de oração"
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "clerigo",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Concede +2 na CA a uma criatura no alcance.",
    "description": "Um campo cintilante envolve uma criatura à sua escolha no alcance da magia, concedendo um bônus de +2 na CA pela duração da magia."
  },
  {
    "id": "escuridao",
    "name": "Escuridão",
    "level": 2,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": false,
      "m": "pelo de morcego e carvão"
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Cria Esfera de escuridão mágica de 4,5 m (bloqueia Visão no Escuro).",
    "description": "Pela duração da magia, uma Escuridão mágica se espalha a partir de um ponto no alcance da magia e preenche uma Esfera de 4,5 metros de raio. Visão no escuro não pode ver através dela, e luz não mágica não pode iluminá-la. Como alternativa, você conjura a magia em um objeto que não esteja sendo usado ou carregado, fazendo com que a Escuridão preencha uma Emanação de 4,5 metros originada desse objeto. Cobrir esse objeto com algo opaco, como uma tigela ou elmo, bloqueia a Escuridão. Se qualquer área desta magia se sobrepuser a uma área de Luz Plena ou Meia-luz criada por uma magia de 2º círculo ou inferior, essa outra magia é dissipada.\n\nEsfera Congelante de Otiluke º Círculo, Evocação (Feiticeiro, Mago) empo de Conjuração: Ação lcance: 90 metros omponentes: V, S, M (uma esfera de cristal em miniatura) uração: Instantânea Um globo gelado se estende de você até um ponto à ua escolha no alcance da magia, onde explode em uma sfera de 18 metros de raio. Cada criatura nessa área ealiza uma salvaguarda de Constituição, sofrendo 0d6 pontos de dano Gélido se falhar ou metade desse ano em caso de sucesso. Se o globo atingir um corpo d’água, ele congela a gua a uma profundidade de 15 centímetros sobre uma rea de 9 metros quadrados. Esse gelo dura 1 minuto. Criaturas que estavam nadando na superfície da água ongelada estão presas no gelo e têm a condição Condo. Uma criatura presa pode executar uma ação para ealizar um teste de Força (Atletismo) contra a CD ara evitar sua magia para se libertar. Você pode escolher não disparar o globo após ompletar a conjuração da magia. Se você fizer isso, m globo do tamanho de uma bala de funda, gelado ao oque, aparece em sua mão. A qualquer momento, você u uma criatura a quem você dá o globo pode arremesá-lo (até um alcance de 12 metros) ou arremessá-lo om uma funda (até o alcance normal da funda). Ele se stilhaça com o impacto, com o mesmo efeito que uma onjuração normal da magia. Você também pode baiar o globo sem quebrá-lo. Após 1 minuto, se o globo inda não se estilhaçou, ele explode."
  },
  {
    "id": "esfera-congelante-de-otiluke",
    "name": "Esfera Congelante de Otiluke",
    "level": 6,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "90 m",
    "components": {
      "v": true,
      "s": true,
      "m": "uma esfera de cristal em miniatura"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Explosão de 18 m de raio causa 10d6 Gélido e congela água.",
    "description": "Um globo gelado se estende de você até um ponto à sua escolha no alcance da magia, onde explode em uma Esfera de 18 metros de raio. Cada criatura nessa área realiza uma salvaguarda de Constituição, sofrendo 10d6 pontos de dano Gélido se falhar ou metade desse dano em caso de sucesso. Se o globo atingir um corpo d’água, ele congela a água a uma profundidade de 15 centímetros sobre uma área de 9 metros quadrados. Esse gelo dura 1 minuto. Criaturas que estavam nadando na superfície da água congelada estão presas no gelo e têm a condição Contido. Uma criatura presa pode executar uma ação para realizar um teste de Força (Atletismo) contra a CD para evitar sua magia para se libertar. Você pode escolher não disparar o globo após completar a conjuração da magia. Se você fizer isso, um globo do tamanho de uma bala de funda, gelado ao toque, aparece em sua mão. A qualquer momento, você ou uma criatura a quem você dá o globo pode arremessá-lo (até um alcance de 12 metros) ou arremessá-lo com uma funda (até o alcance normal da funda). Ele se estilhaça com o impacto, com o mesmo efeito que uma conjuração normal da magia. Você também pode baixar o globo sem quebrá-lo. Após 1 minuto, se o globo ainda não se estilhaçou, ele explode.",
    "higherLevels": "O dano aumenta em 1d6 para cada círculo de espaço de magia acima de 6."
  },
  {
    "id": "esfera-flamejante",
    "name": "Esfera Flamejante",
    "level": 2,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true,
      "m": "uma bola de cera"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "druida",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Esfera de fogo móvel (Ação Bônus 9 m) causa 2d6 Ígneo a até 1,5 m.",
    "description": "Você cria uma esfera de fogo de 1,5 metro de diâmetro em um espaço desocupado no chão no alcance e pela duração da magia. Qualquer criatura que termine o turno a até 1,5 metro da esfera realiza uma salvaguarda de Destreza, sofrendo 2d6 pontos de dano Ígneo se falhar, ou metade desse dano em caso de sucesso. Como uma Ação Bônus, você pode mover a esfera até 9 metros, rolando-a pelo chão. Se você mover a esfera para o espaço de uma criatura, essa criatura realiza a salvaguarda contra a esfera, e a esfera para de se mover durante o turno. Ao mover a esfera, você pode direcioná-la sobre barreiras de até 1,5 metro de altura e saltar sobre poços de até 3 metros de largura. Objetos inflamáveis que não estão sendo usados ou carregados entram em combustão se tocados pela esfera, e ela emite Luz Plena em um raio de 6 metros e Meia-luz por mais 6 metros.",
    "higherLevels": "O dano aumenta em 1d6 para cada círculo de espaço de magia acima de 2."
  },
  {
    "id": "esfera-resiliente-de-otiluke",
    "name": "Esfera Resiliente de Otiluke",
    "level": 4,
    "school": "Abjuração",
    "castingTime": "Ação",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true,
      "m": "uma esfera de vidro"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Envolve criatura Grande ou menor em bolha impenetrável sem peso.",
    "description": "Uma Esfera cintilante envolve uma criatura ou objeto Grande ou menor no alcance da magia. Uma criatura involuntária deve ser bem-sucedida em uma salvaguarda de Destreza ou é envolta pela duração da magia. Nada — nem objetos físicos, energia ou outros efeitos de magia — pode atravessar a barreira, para dentro ou para fora, embora uma criatura na Esfera possa respirar lá. A Esfera é imune a todos os tipos de dano, e uma criatura ou objeto dentro dela não pode ser danificado por ataques ou efeitos provenientes de fora, nem uma criatura dentro da Esfera pode causar dano a qualquer coisa fora dela. A Esfera não tem peso e é grande o suficiente para conter a criatura ou objeto em seu interior. Uma criaa Um tiferino Feiticeiro libera a Esfera Vitriólica em nóticos. tura envolta pode executar uma ação para empurrar-se contra as paredes da Esfera e, assim, rolar a Esfera a até metade do Deslocamento da criatura. Da mesma forma, o globo pode ser pego e movido por outras criaturas. Uma magia Desintegrar que tenha o globo como alvo o destrói sem prejudicar nada em seu interior."
  },
  {
    "id": "esfera-vitriolica",
    "name": "Esfera Vitriólica",
    "level": 4,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "45 m",
    "components": {
      "v": true,
      "s": true,
      "m": "uma gota de bile"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Explosão ácida em Esfera de 6 m causa 10d4 + 5d4 no próximo turno.",
    "description": "Você aponta para um local no alcance da magia, e uma bola de ácido brilhante de 30 centímetros de diâmetro se espalha lá e explode em uma Esfera de 6 metros de raio. Cada criatura nessa área realiza uma salvaguarda de Destreza. Se falhar, uma criatura sofre 10d4 pontos de dano Ácido e outros 5d4 pontos de dano Ácido no final do próximo turno dela. Em caso de sucesso, uma criatura recebe apenas metade do dano inicial.",
    "higherLevels": "O dano inicial aumenta em 2d4 para cada círculo de espaço de magia acima de 4."
  },
  {
    "id": "espada-de-mordenkainen",
    "name": "Espada de Mordenkainen",
    "level": 7,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "27 m",
    "components": {
      "v": true,
      "s": true,
      "m": "espada em miniatura no valor de 250+ PO"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Espada espectral ataca com Ação Bônus causando 4d12 + modif. Energético.",
    "description": "Você cria uma espada espectral que fica suspensa no alcance da magia. Ela permanece pela duração da magia. Quando a espada aparece, você realiza um ataque mágico corpo a corpo contra um alvo a até 1,5 metro da espada. Em um acerto, o alvo sofre um dano Energético igual a 4d12 mais o seu modificador de atributo de conjuração. Nos turnos seguintes, você pode executar uma Ação Bônus para mover a espada até 9 metros para um ponto à sua vista e repetir o ataque contra o mesmo alvo ou um diferente."
  },
  {
    "id": "espinho-mental",
    "name": "Espinho Mental",
    "level": 2,
    "school": "Adivinhação",
    "castingTime": "Ação",
    "range": "36 m",
    "components": {
      "v": false,
      "s": true
    },
    "duration": "Concentração, até 1 hora",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Causa 3d8 Psíquico (SG Sabedoria) e rastreia a localização do alvo.",
    "description": "Você crava um espinho de energia psíquica na mente de uma criatura à sua vista e no alcance da magia. O alvo realiza uma salvaguarda de Sabedoria, sofrendo 3d8 pontos de dano Psíquico se falhar ou metade desse dano em caso de sucesso. Se falhar na salvaguarda, você também sempre sabe a localização do alvo até que a magia termine, mas apenas enquanto ambos estiverem no mesmo plano de existência. Enquanto você tiver essa informação, o alvo não pode se esconder de você, e se tem a condição Invisível, não obtém nenhum benefício dela contra você.",
    "higherLevels": "O dano aumenta em 1d8 para cada círculo de espaço de magia acima de 2."
  },
  {
    "id": "esquentar-metal",
    "name": "Esquentar Metal",
    "level": 2,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true,
      "m": "pedaço de ferro e uma chama"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "druida"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Aquece metal causando 2d8 Ígneo/turno e forçando largar ou Desvantagem.",
    "description": "Escolha um objeto de metal fabricado, como uma arma ou uma armadura de metal pesada ou média, à sua vista e no alcance da magia. Você faz com que o objeto brilhe em brasa. Qualquer criatura em contato físico com o objeto sofre 2d8 pontos de dano ígneo quando você conjura a magia. Enquanto a magia durar, você pode executar uma ação Bônus em cada um dos seus o e o a a o o o a turnos subsequentes para causar esse dano novamente, desde que o objeto esteja no alcance da magia. Se uma criatura estiver segurando ou usando o objeto e sofrer dano, ela deve ser bem-sucedida em uma salvaguarda de Constituição ou soltar o objeto, se puder. Se não soltar o objeto, ela tem Desvantagem em ogadas de ataque e testes de atributo até o início do seu próximo turno.",
    "higherLevels": "O dano aumenta em 1d8 para cada círculo de espaço de magia acima de 2."
  },
  {
    "id": "estatica-sinaptica",
    "name": "Estática Sináptica",
    "level": 5,
    "school": "Encantamento",
    "castingTime": "Ação",
    "range": "36 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Esfera de 6 m causa 8d6 Psíquico (SG INT) e impõe −1d6 em ataques/testes.",
    "description": "Você faz com que a energia psíquica entre em erupção em um ponto no alcance da magia. Cada criatura em uma Esfera de 6 metros de raio centrada nesse ponto realiza uma salvaguarda de Inteligência, sofrendo 8d6 pontos de dano Psíquico se falhar, ou metade desse dano em caso de sucesso. Se falhar, um alvo também tem pensamentos confusos por 1 minuto. Durante esse tempo, ele subtrai 1d6 de todas as suas jogadas de ataque e testes de atributo, bem como quaisquer salvaguardas de Constituição para manter a Concentração. A criatura realiza uma salvaguarda de Inteligência no final de cada um dos turnos dela, encerrando o efeito sobre si em caso de sucesso."
  },
  {
    "id": "explosao-elemental",
    "name": "Explosão Elemental",
    "level": 0,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "36 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "feiticeiro"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Ataque mágico de 1d8 (tipo à escolha); rolar 8 explode d8 extra!",
    "description": "Você dispara energia arcana contra uma criatura ou objeto no alcance da magia. Realize uma jogada de ataque à distância contra o alvo. Em caso de acerto, o alvo sofre 1d8 pontos de dano de um tipo à sua escoha: Ácido, Elétrico, Gélido, Ígneo, Psíquico, Trovejante ou Venenoso. Se você tirar um 8 no d8 para esta magia, pode jogar outro d8 e adicionar ao dano. Ao conjurar essa magia, o número máximo de d8 adicionais que você pode somar ao dano da magia é igual ao seu modificador de atributo de conjuração.",
    "higherLevels": "O dano aumenta em 1d8 quando você atinge os níveis 5 (2d8), 11 (3d8) e 17 (4d8)."
  },
  {
    "id": "explosao-solar",
    "name": "Explosão Solar",
    "level": 8,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "45 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um pedaço de pedra solar"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "clerigo",
      "druida",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Esfera de 18 m causa 12d6 Radiante, Cega e dissipa escuridão mágica.",
    "description": "Luz solar brilhante lampeja em uma Esfera de 18 metros de raio centrada em um ponto à sua escolha no alcance da magia. Cada criatura na Esfera realiza uma salvaguarda de Constituição. Se falhar, uma criatura sofre 12d6 pontos de dano Radiante e tem a condição Cego por 1 minuto. Em caso de sucesso, ela sofre apenas metade do dano. Uma criatura Cega por esta magia realiza outra salvaguarda de Constituição no final de cada um dos turnos dela, encerrando o efeito em caso de sucesso. Esta magia dissipa Escuridão criada por qualquer magia em sua área."
  },
  {
    "id": "fabricar",
    "name": "Fabricar",
    "level": 4,
    "school": "Transmutação",
    "castingTime": "10 minutos",
    "range": "36 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Converte matérias-primas em objetos acabados no alcance.",
    "description": "Você converte matérias-primas em produtos do mesmo material. Por exemplo, você pode fabricar uma ponte de madeira a partir de um grupo de árvores, uma corda a partir de um pedaço de cânhamo ou roupas a partir de linho ou lã. Escolha as matérias-primas à sua vista e no alcance da magia. Você pode fabricar um objeto Grande ou menor (que caiba em um Cubo de 3 metros de lado ou oito Cubos de 1,5 metro de lado conectados) com uma quantidade suficiente de material. Contudo, se você estiver trabalhando com metal, pedra ou outra substância mineral, o objeto fabricado não pode ser maior do que Médio (que caiba em um Cubo de 1,5 metro de lado). A qualidade de quaisquer objetos fabricados é baseada na qualidade das matérias-primas. Criaturas e itens mágicos não podem ser criados por esta magia. Você também não pode usá-la para criar itens que exijam um alto grau de habilidade — como armas e armaduras — a menos que você tenha proficiência com o tipo de Ferramentas de Artesão usadas para criar tais objetos."
  },
  {
    "id": "faca-de-gelo",
    "name": "Faca de Gelo",
    "level": 1,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": false,
      "s": true,
      "m": "uma gota de água ou pedaço de gelo"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "druida",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Ataque 1d10 Perfurante seguido de explosão de 2d6 Gélido (1,5 m).",
    "description": "Faça ataque mágico à distância (1d10 Perfurante em acerto). Acertando ou errando, explode: alvo e criaturas a até 1,5 m fazem salvaguarda de Destreza ou sofrem 2d6 Gélido.",
    "higherLevels": "O dano Gélido aumenta em 1d6 para cada círculo acima do 1º."
  },
  {
    "id": "fagulha-estelar",
    "name": "Fagulha Estelar",
    "level": 0,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "druida"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Ataque 1d8 Radiante que revela Invisíveis e emite Meia-luz.",
    "description": "Você lança uma faísca de luz em uma criatura ou objeto no alcance da magia. Realize um ataque mágico à distância contra o alvo. Em caso de acerto, o alvo sofre 1d8 pontos de dano Radiante e, até o final do seu próximo turno, emite Meia-luz em um raio de 3 metros e não pode se beneficiar da condição Invisível.",
    "higherLevels": "O dano aumenta em 1d8 quando você atinge os níveis 5 (2d8), 11 (3d8) e 17 (4d8)."
  },
  {
    "id": "falar-com-animais",
    "name": "Falar com Animais",
    "level": 1,
    "school": "Adivinhação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "10 minutos",
    "concentration": false,
    "ritual": true,
    "classIds": [
      "bardo",
      "bruxo",
      "druida",
      "guardiao"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Compreende e se comunica verbalmente com Feras.",
    "description": "Pela duração da magia, você pode compreender e se comunicar verbalmente com Feras, e pode usar com elas qualquer uma das opções de perícia da ação Influenciar. A maioria das Feras oferece pouca informação sobre assuntos que não estejam diretamente ligados à sobrevivência ou ao companheirismo mas, no mínimo, uma Fera pode fornecer informações sobre áreas vizinhas e monstros, incluindo o que percebeu no último dia.\n\nUm Druida humano usa Falar com Animais para conversar com seu melhor amigo urso.\n\nVocê imbuí plantas em uma Emanação imóvel de 9 metros com razão e intelecto limitado, permitindo que elas se comuniquem com você e sigam seus comandos simples. Você pode questionar as plantas sobre eventos na área da magia nas últimas 24 horas, obtendo informações sobre criaturas que passaram, clima e outras circunstâncias. Além disso, você pode transformar Terreno Difícil causado pelo crescimento vegetal (como moitas e vegetação densa) em terreno comum pela duração da magia. Como alternativa, você pode transformar terreno comum onde há plantas em Terreno Difícil, também pela duração da magia. A magia não permite que as plantas se desloquem, mas elas podem mover seus galhos, cipós e caules para você. Caso haja uma criatura do tipo Planta na área, você pode se comunicar com ela como se compartilhassem um idioma em comum."
  },
  {
    "id": "falar-com-mortos",
    "name": "Falar com Mortos",
    "level": 3,
    "school": "Necromancia",
    "castingTime": "Ação",
    "range": "3 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um incenso aceso"
    },
    "duration": "10 minutos",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "clerigo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Faz até 5 perguntas a um cadáver que possua boca.",
    "description": "Você confere uma aparência de vida a um cadáver à sua escolha que esteja no alcance da magia, permitindo que ele responda às perguntas que você fizer. O cadáver precisa ter boca, e a magia falha se a criatura morta era um Morto-Vivo quando pereceu ou se foi o alvo desta magia nos últimos 10 dias. Até que a magia termine, você pode fazer até cinco perguntas ao cadáver. O cadáver sabe apenas o que sabia em vida, incluindo os idiomas que conhecia. As respostas geralmente são breves, enigmáticas ou repetitivas, e o cadáver não tem obrigação de oferecer uma resposta verdadeira se você for hostil a ele ou se ele o reconhecer como um inimigo. Esta magia não devolve a alma da criatura ao corpo dela, apenas o espírito animado. Assim, o cadáver não pode aprender novas informações, não compreende nada do que aconteceu desde que morreu e não pode discorrer sobre eventos futuros."
  },
  {
    "id": "falar-com-plantas",
    "name": "Falar com Plantas",
    "level": 3,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "10 minutos",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "druida",
      "guardiao"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Comunica-se com plantas em Emanação de 9 m e molda vegetação.",
    "description": "Você imbuí plantas em uma Emanação imóvel de 9 metros com razão e intelecto limitado, permitindo que las se comuniquem com você e sigam seus comandos mples. Você pode questionar as plantas sobre eventos a área da magia nas últimas 24 horas, obtendo informações sobre criaturas que passaram, clima e outras ircunstâncias. Além disso, você pode transformar Terreno Difícil ausado pelo crescimento vegetal (como moitas e egetação densa) em terreno comum pela duração da magia. Como alternativa, você pode transformar terreo comum onde há plantas em Terreno Difícil, também ela duração da magia. A magia não permite que as plantas se desloquem, mas elas podem mover seus galhos, cipós e caules para ocê. Caso haja uma criatura do tipo Planta na área, você ode se comunicar com ela como se compartilhassem m idioma em comum.\n\nFavor Divino º Círculo, Transmutação (Paladino) empo de Conjuração: Ação Bônus lcance: Pessoal omponentes: V, S uração: 1 minuto Até que a magia termine, seus ataques com armas causam d4 pontos de dano Radiante adicionais em um acerto.\n\nFlecha Ácida de Melf º Círculo, Evocação (Mago) empo de Conjuração: Ação lcance: 27 metros omponentes: V, S, M (folha de ruibarbo em pó) uração: Instantânea Uma flecha verde brilhante dispara em direção a um lvo no alcance da magia, explodindo em um borrifo e ácido. Realize um ataque mágico à distância contra alvo. Em caso de acerto, o alvo sofre 4d4 pontos de ano Ácido e 2d4 pontos de dano Ácido no final do róximo turno dele. Se falhar, a flecha respinga ácido o alvo, causando somente metade do dano inicial."
  },
  {
    "id": "favor-divino",
    "name": "Favor Divino",
    "level": 1,
    "school": "Transmutação",
    "castingTime": "Ação Bônus",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "1 minuto",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Seus ataques com armas causam +1d4 de dano Radiante (sem Concentração!).",
    "description": "Até que a magia termine, seus ataques com armas causam 1d4 pontos de dano Radiante adicionais em um acerto."
  },
  {
    "id": "flecha-acida-de-melf",
    "name": "Flecha Ácida de Melf",
    "level": 2,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "27 m",
    "components": {
      "v": true,
      "s": true,
      "m": "folha de ruibarbo em pó"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Ataque 4d4 Ácido + 2d4 no fim do próximo turno do alvo.",
    "description": "Uma flecha verde brilhante dispara em direção a um alvo no alcance da magia, explodindo em um borrifo de ácido. Realize um ataque mágico à distância contra o alvo. Em caso de acerto, o alvo sofre 4d4 pontos de dano Ácido e 2d4 pontos de dano Ácido no final do próximo turno dele. Se falhar, a flecha respinga ácido no alvo, causando somente metade do dano inicial.",
    "higherLevels": "O dano (inicial e posterior) aumenta em 1d4 para cada círculo de espaço de magia acima de 2."
  },
  {
    "id": "flecha-relampago",
    "name": "Flecha Relâmpago",
    "level": 3,
    "school": "Transmutação",
    "castingTime": "Ação Bônus",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "guardiao"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Transforma ataque à distância em raio de 4d8 Elétrico + 2d8 em área (3 m).",
    "description": "Ação Bônus logo após atacar à distância: substitui o dano por 4d8 Elétrico no alvo (metade se errou) e criaturas a até 3 m fazem salvaguarda de Destreza sofrendo 2d8 Elétrico (ou metade).",
    "higherLevels": "Ambos os danos aumentam em 1d8 para cada círculo acima do 3º."
  },
  {
    "id": "fogo-das-fadas",
    "name": "Fogo das Fadas",
    "level": 1,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "druida"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Delineia alvos em Cubo 6 m, anula Invisibilidade e dá Vantagem em ataques.",
    "description": "Objetos em um Cubo de 6 metros de lado no alcance da magia são delineados por luz azul, verde ou violeta (à sua escolha). Cada criatura no Cubo também é delineada se falhar em uma salvaguarda de Destreza. Pela duração da magia, objetos e criaturas afetadas emitem Meia-Luz em um raio de 3 metros e não podem se beneficiar da condição Invisível. Jogadas de ataque contra uma criatura ou objeto afetado têm Vantagem se o atacante puder vê-la."
  },
  {
    "id": "fome-de-hadar",
    "name": "Fome de Hadar",
    "level": 3,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "45 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um tentáculo em conserva"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bruxo"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Esfera de 6 m escura e difícil: 2d6 Gélido ao iniciar e 2d6 Ácido ao terminar.",
    "description": "Você abre uma porta de entrada para o Reino Distante, uma região infestada de horrores indizíveis. Uma Esfera de Escuridão de 6 metros de raio aparece, centrada em um ponto no alcance e pela duração da magia. A Esfera é considerada Terreno Difícil, e está cheia de sussurros estranhos e sons de sucção que podem ser ouvidos a até 9 metros de distância. Nenhuma luz, seja mágica ou não, pode iluminar a área, e criaturas totalmente dentro da área têm a condição Cego. Qualquer criatura que comece seu turno na área sofre 2d6 pontos de dano Gélido. Qualquer criatura que termine seu turno na área deve ser bem-sucedida em uma salvaguarda de Destreza ou sofre 2d6 pontos de dano Ácido enquanto tentáculos esbranquiçados de outro mundo se esfregam nela.",
    "higherLevels": "O dano Ácido ou Gélido (à sua escolha) aumenta em 1d6 para cada círculo de espaço de magia acima de 3."
  },
  {
    "id": "fonte-do-luar",
    "name": "Fonte do Luar",
    "level": 4,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "druida"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Resistência a Radiante, +2d6 Radiante em ataques corpo a corpo e Cega em Reação.",
    "description": "Uma luz fria envolve seu corpo pela duração da magia, emitindo Luz Plena em um raio de 6 metros e Meia-luz por mais 6 metros. Até que a magia termine, você tem Resistência a dano Radiante e seus ataques corpo a corpo causam 2d6 pontos de dano Radiante adicionais em caso de acerto. Além disso, imediatamente após sofrer dano de uma criatura à sua vista a até 18 metros de si, você pode executar uma Reação para forçar a criatura a realizar uma salvaguarda de Constituição. Se falhar, a criatura tem a condição Cego até o final do seu próximo turno.\n\nUm Aasimar Bruxo expõe inimigos à Fome de Hadar, que tudo consome.\n\nForça Espectral º Círculo, Ilusão (Bardo, Feiticeiro, Mago)\n\nVocê tenta criar uma ilusão na mente de uma criatura sua vista e no alcance da magia. O alvo realiza uma alvaguarda de Inteligência. Se falhar, você cria um obeto, criatura ou outro fenômeno espectral que não seja maior do que um cubo de 3 metros de lado e que seja erceptível apenas para o alvo pela duração da magia. O espectro inclui som, temperatura e outros estímulos. O alvo pode executar uma ação Analisar para examiar o espectro com um teste de Inteligência (Investiação) contra a CD para evitar sua magia. Em caso de ucesso, o alvo percebe que o espectro é uma ilusão e a magia se encerra. Enquanto afetado pela magia, o alvo trata o espectro omo se fosse real e racionaliza quaisquer resultados ógicos da interação com ele. Por exemplo, um alvo ue esteja tentando atravessar uma ponte espectral sobreviva à queda acredita na existência da ponte e enta achar alguma explicação para a própria queda. empo de Conjuração: Ação lcance: 18 metros omponentes: V, S, M (um pouco de lã) uração: Concentração, até 1 minuto Um alvo afetado pode até sofrer dano da ilusão se o espectro representar uma criatura ou risco. Em cada um dos seus turnos, tal espectro pode causar 2d8 pontos de dano Psíquico ao alvo se estiver na área do espectro ou a até 1,5 metro do espectro. O alvo perce o dano como um tipo apropriado para a ilusão."
  },
  {
    "id": "forca-espectral",
    "name": "Força Espectral",
    "level": 2,
    "school": "Ilusão",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um pouco de lã"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Ilusão mental completa (até Cubo 3 m) que pode causar 2d8 Psíquico.",
    "description": "Um alvo afetado pode até sofrer dano da ilusão se o espectro representar uma criatura ou risco. Em cada um dos seus turnos, tal espectro pode causar 2d8 pontos de dano Psíquico ao alvo se estiver na área do espectro ou a até 1,5 metro do espectro. O alvo percebe o dano como um tipo apropriado para a ilusão.",
    "higherLevels": "O dano Ácido ou Gélido (à sua escolha) aumenta em 1d6 para cada círculo de espaço de magia acima de 3.\n\nUm alvo afetado pode até sofrer dano da ilusão se o espectro representar uma criatura ou risco. Em cada um dos seus turnos, tal espectro pode causar 2d8 pontos de dano Psíquico ao alvo se estiver na área do espectro ou a até 1,5 metro do espectro. O alvo percebe o dano como um tipo apropriado para a ilusão."
  },
  {
    "id": "forma-eterea",
    "name": "Forma Etérea",
    "level": 7,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "8 horas",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "clerigo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Entra na Fronteira Etérea por 8 horas atravessando obstáculos.",
    "description": "Você entra nas regiões de fronteira do Plano Etéreo, onde ele se sobrepõe ao seu plano atual. Você permanece na Fronteira Etérea pela duração da magia. Durante esse período, você pode se mover em qualquer direção. Se você se mover para cima ou para baixo, cada metro de movimento custa um metro adicional. Você pode ver o plano que você deixou, que parece cinza, e você não pode ver nada lá a mais de 18 metros de distância. Enquanto estiver no Plano Etéreo, você pode afetar e ser afetado apenas por criaturas, objetos e efeitos nesse plano. Criaturas que não estão no Plano Etéreo não podem perceber ou interagir com você, a menos que uma característica lhes dê a capacidade de fazê-lo. Quando a magia termina, você retorna ao plano que deixou no local que corresponde ao seu espaço na Fronteira Etérea. Se você aparecer em um espaço ocupado, você é direcionado para o espaço desocupado mais próximo e sofre dano Energético igual a 10 pontos para cada 1,5 metro que é movido. Esta magia se encerra instantaneamente se você a conjurar enquanto estiver no Plano Etéreo ou em um plano que não faz fronteira com ele, como um dos Planos Externos.",
    "higherLevels": "Você pode escolher até três criaturas voluntárias (incluindo você) para cada círculo de espaço de magia acima de 7. As criaturas devem estar a até 3 metros de você quando você conjurar a magia."
  },
  {
    "id": "forma-gasosa",
    "name": "Forma Gasosa",
    "level": 3,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "um pouco de gaze"
    },
    "duration": "Concentração, até 1 hora",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Transforma criatura em névoa com Voo 3 m, Resistências e Vantagem física.",
    "description": "Uma criatura voluntária que você toca multimorfa-se, junto com tudo o que está vestindo e carregando, em uma nuvem de neblina durante a duração da magia. A magia se encerra no alvo se ele for reduzido a 0 Pontos de Vida ou se executar uma ação Usar Magia para encerrá-la. e e e o Enquanto estiver nesta forma, o único método de movimento do alvo é um Deslocamento de Voo de 3 metros, e ele pode pairar. O alvo pode entrar e ocupar o espaço de outra criatura. O alvo tem Resistência a dano Contundente, Cortante e Perfurante; tem Imunidade à condição Caído; e tem Vantagem em salvaguardas de Força, Destreza e Constituição. O alvo pode passar por aberturas estreitas, mas considera líquidos como se fossem superfícies sólidas. O alvo não pode falar ou manipular objetos, e qualquer objeto que ele estava carregando ou segurando não pode ser derrubado, usado ou interagido de outra forma. Por fim, o alvo não pode atacar ou conjurar magias.",
    "higherLevels": "Você pode escolher uma criatura adicional para cada círculo de espaço de magia acima de 3."
  },
  {
    "id": "formas-animais",
    "name": "Formas Animais",
    "level": 8,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "24 horas",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "druida"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Transforma qualquer número de aliados em Feras de ND 4 ou menor.",
    "description": "Escolha qualquer número de criaturas voluntárias à vista e no alcance da magia. Cada alvo se multimorfa em uma Fera Grande ou menor à sua escolha e que tenha um Nível de Desafio igual ou inferior a 4. Você pode escolher uma forma diferente para cada alvo. Em turnos posteriores, você pode executar uma ação Usar Magia para transformar os alvos novamente. As estatísticas de jogo de um alvo são substituídas pelas estatísticas da Fera escolhida, mas o alvo mantém seu tipo de criatura, Pontos de Vida, Dados de Pontos de Vida, alinhamento, capacidade de comunicação, e valores de atributo de Inteligência, Sabedoria e Carisma. As ações do alvo são limitadas pela anatomia da forma da Fera, e ele não pode conjurar magias. O equipamento do alvo se funde com a nova forma, e o alvo não pode usar nenhum desses equipamentos enquanto estiver nesta forma. O alvo adquire um número de Pontos de Vida Temporários igual aos Pontos de Vida da primeira forma que assume. Esses Pontos de Vida Temporários desaparecem, caso ainda restem, quando a magia terminar. A transformação permanece pela duração da magia, até que o alvo encerre voluntariamente a transformação com uma Ação Bônus."
  },
  {
    "id": "gargalhada-nefasta-de-tasha",
    "name": "Gargalhada Nefasta de Tasha",
    "level": 1,
    "school": "Encantamento",
    "castingTime": "Ação",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true,
      "m": "uma torta e uma pena"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Derruba e Incapacita um alvo rindo (SG Sabedoria).",
    "description": "Uma criatura à sua escolha à sua vista e no alcance da magia realiza uma salvaguarda de Sabedoria. Se falhar, ela está com as condições Caído e Incapacitado pela duração da magia. Durante esse tempo, ela ri incontrolavelmente se for capaz de rir, e não pode encerrar a condição Caído por si só. No final de cada um dos turnos dela e cada vez que sofrer dano, a criatura realiza outra salvaguarda de Sabedoria. O alvo tem Vantagem na salvaguarda se a salvaguarda for acionada por dano. Em caso de sucesso, a magia encerra.",
    "higherLevels": "Você pode escolher uma criatura adicional para cada círculo de espaço de magia acima de 1."
  },
  {
    "id": "glifo-de-protecao",
    "name": "Glifo de Proteção",
    "level": 3,
    "school": "Abjuração",
    "castingTime": "1 hora",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "diamante em pó no valor de 200+ PO (consumido)"
    },
    "duration": "Até ser dissipada ou acionada",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "clerigo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Inscreve runa explosiva (5d8 elemental em 6 m) ou armazena magia de 3º círculo.",
    "description": "Você inscreve um glifo que mais tarde aciona um efeito mágico. Você o inscreve em uma superfície (como uma mesa ou uma seção de piso no chão) ou dentro de um objeto que pode ser fechado (como um livro ou baú) para ocultar o glifo. O glifo pode cobrir uma área não superior a 3 metros de diâmetro. Se a superfície ou objeto for movido a mais de 3 metros de onde você conjurou esta magia, o glifo é quebrado e a magia encerra sem ser acionada. O glifo é quase imperceptível e requer um teste bem-sucedido de Sabedoria (Percepção) contra a CD para evitar sua magia para ser notado. Quando inscreve o glifo, você define o gatilho dele e escolhe se ele é uma runa explosiva ou um glifo de magia, conforme explicado abaixo. Defina o Gatilho. Você decide o que aciona o glifo quando conjura a magia. Para glifos inscritos em uma superfície, os gatilhos comuns incluem tocar ou pisar no glifo, remover outro objeto que o cubra ou se aproximar a uma certa distância dele. Para glifos inscritos em um objeto, os gatilhos comuns incluem abrir esse objeto ou ver o glifo. Uma vez que um glifo é acionado, esta magia se encerra. Você pode ajustar o gatilho para que apenas criaturas de certos tipos o ativem (por exemplo, o glifo pode ser definido para afetar Aberrações). Você também pode definir condições para criaturas que não acionam o glifo, como aquelas que dizem uma determinada senha. Runa Explosiva. Quando acionado, o glifo irrompe com energia mágica em uma Esfera de 6 metros de raio centrada no glifo. Cada criatura na área realiza uma salvaguarda de Destreza. Se falhar, uma criatura sofre 5d8 pontos de dano Ácido, Elétrico, Gélido, Ígneo ou Trovejante (à sua escolha ao criar o glifo), ou metade desse dano em caso de sucesso. Glifo de Magia. Você pode armazenar uma magia preparada de 3º círculo ou inferior no glifo, conjurando-a a e a o como parte da criação do glifo. A magia deve ter como alvo uma única criatura ou uma área. A magia que está sendo armazenada não tem efeito imediato quando conjurada desse modo. Quando o glifo é acionado, a magia armazenada entra em efeito. Se a magia tiver um alvo, ela tem como alvo a criatura que acionou o glifo. Se a magia afetar uma área, a área está centrada nessa criatura. Se a magia nvocar criaturas hostis ou criar objetos ou armadilhas prejudiciais, elas aparecem o mais próximo possível do ntruso e o atacam. Se a magia exigir Concentração, ela dura até o final da duração total da magia.",
    "higherLevels": "O dano de uma runa explosiva aumenta em 1d8 para cada círculo de espaço de magia acima de 3. Se você criar um glifo de magia, você pode armazenar qualquer magia de até o mesmo círculo que o espaço de magia que você usa para o Glifo de Proteção."
  },
  {
    "id": "globo-de-invulnerabilidade",
    "name": "Globo de Invulnerabilidade",
    "level": 6,
    "school": "Abjuração",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "uma conta de vidro"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Emanação imóvel de 3 m bloqueia magias de até 5º círculo vindas de fora.",
    "description": "Uma barreira imóvel e cintilante aparece em uma Emanação de 3 metros ao seu redor e permanece pela duração da magia. Qualquer magia de 5º círculo ou inferior conjurada de fora da barreira não pode afetar nada dentro dela. Tal magia pode ter como alvo criaturas e objetos dentro da barreira, mas a magia não tem efeito sobre eles. Da mesma forma, a área dentro da barreira é excluída das áreas de efeito criadas por tais magias.",
    "higherLevels": "A barreira bloqueia magias de 1º círculo ou superior para cada círculo de espaço de magia acima de 6."
  },
  {
    "id": "golpe-certeiro",
    "name": "Golpe Certeiro",
    "level": 0,
    "school": "Adivinhação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": false,
      "s": true,
      "m": "arma com proficiência no valor de 1+ PP"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Ataca com arma usando atributo de conjuração (dano Radiante ou normal).",
    "description": "Guiado pelo lampejo de uma intuição mágica, você realiza um ataque com a arma usada na conjuração da magia. O ataque usa seu atributo de conjuração para as ogadas de ataque e dano em vez de usar Força ou Destreza. Se o ataque causar dano, ele pode ser Radiante ou do tipo de dano normal da arma (à sua escolha).",
    "higherLevels": "Seja o dano Radiante ou o tipo de dano normal da arma, o ataque causa dano Radiante adicional quando você atinge os níveis 5 (1d6), 11 (2d6) e 17 (3d6)."
  },
  {
    "id": "golpe-constritor",
    "name": "Golpe Constritor",
    "level": 1,
    "school": "Invocação",
    "castingTime": "Ação Bônus",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "guardiao"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Vinhas prendem (Contido) e causam 1d6 Perfurante por turno.",
    "description": "Ao acertar o alvo, vinhas agarradoras aparecem nele e ele realiza uma salvaguarda de Força. Uma criatura Grande ou maior tem Vantagem nesta salvaguarda. Se falhar, o alvo está com a condição Contido até que a magia termine. Em caso de sucesso, as videiras murcham e a magia se encerra. Enquanto Contido desse modo, o alvo sofre 1d6 pontos de dano Perfurante no início de cada um dos turnos dele. O alvo ou uma criatura ao alcance dele pode executar uma ação para realizar um teste de Força (Atletismo) contra a CD para evitar sua magia. Em caso de sucesso, as videiras desaparecem.",
    "higherLevels": "O dano aumenta em 1d6 pontos para cada círculo de espaço de magia acima de 1."
  },
  {
    "id": "golpe-de-arco",
    "name": "Golpe de Aço",
    "aliases": [
      "Golpe de Arço",
      "Golpe de Arco"
    ],
    "level": 5,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "9 m",
    "components": {
      "v": false,
      "s": true,
      "m": "arma corpo a corpo no valor de 1+ PP"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "guardiao",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Ataca até 5 alvos (6d10 Energético cada) e se teleporta perto de um deles.",
    "description": "Você brande a arma usada na conjuração e então desaparece para atacar com rapidez. Escolha até cinco criaturas à sua vista e no alcance da magia. Realize um ataque mágico corpo a corpo contra cada alvo. Em caso de acerto, o alvo sofre 6d10 pontos de dano Energético Você então se teleporta para um espaço desocupado à sua vista a até 1,5 metro de um dos alvos."
  },
  {
    "id": "graxa",
    "name": "Graxa",
    "level": 1,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true,
      "m": "banha de porco ou manteiga"
    },
    "duration": "1 minuto",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Quadrado de 3 m escorregadio (Terreno Difícil; SG Destreza ou Caído).",
    "description": "Uma graxa não inflamável cobre o solo em um quadrado de 3 metros de lados centrado em um ponto no alcance da magia e o transforma em Terreno Difícil pela duração da magia. Quando a graxa aparece, cada criatura em pé e na área da magia deve ser bem-sucedida em uma salvaguarda de Destreza ou tem a condição Caído. Uma criatura que entra na área ou termina o turno nela também deve ser bem-sucedida nessa salvaguarda ou fica Caída."
  },
  {
    "id": "espiritos-guardioes",
    "name": "Guardiões Espirituais",
    "level": 3,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "um pergaminho de oração"
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "clerigo"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Emanação de 4,5 m reduz deslocamento pela metade e causa 3d8 Radiante/Necrótico.",
    "description": "Espíritos protetores voam ao seu redor em uma Emanação de 4,5 metros pela duração da magia. Se você for bom ou neutro, a forma espectral deles parece angelical ou feérica (à sua escolha). Se você é mau, eles parecem ínferos. Ao conjurar esta magia, você pode escolher criaturas que não serão afetadas. O Deslocamento de quaisquer outras criaturas é reduzido pela metade na Emanação. Sempre que a Emanação entrar no espaço de uma criatura ou uma criatura entrar na Emanação, ou terminar seu turno nela, ela deve realizar uma salvaguarda de Sabedoria. Se falhar, a criatura sofre 3d8 pontos de dano Radiante (se você for bom ou neutro) ou 3d8 pontos de dano Necrótico (se for mau). Em caso de sucesso, a criatura sofre metade do dano. Cada criatura realiza essa salvaguarda apenas uma vez por turno.",
    "higherLevels": "O dano aumenta em 1d8 para cada círculo de espaço de magia acima de 3."
  },
  {
    "id": "heroismo",
    "name": "Heroísmo",
    "level": 1,
    "school": "Encantamento",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Imunidade a Amedrontado e PV Temporários por turno.",
    "description": "Você toca uma criatura voluntária que se torna imbuída de bravura. Até que a magia termine, a criatura é imune à condição Amedrontado e recebe Pontos de Vida Temporários igual ao seu modificador de atributo de conjuração no início de cada um dos turnos dela.",
    "higherLevels": "Você pode escolher uma criatura adicional para cada círculo de espaço de magia acima de 1."
  },
  {
    "id": "identificar",
    "name": "Identificar",
    "level": 1,
    "school": "Adivinhação",
    "castingTime": "1 minuto",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "uma pérola no valor de 100+ PO"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": true,
    "classIds": [
      "bardo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Revela propriedades, sintonização e cargas de um item mágico ou magias ativas.",
    "description": "Você toca um objeto durante a conjuração da magia. Se for um item mágico ou algum outro objeto mágico, você descobre suas propriedades e como usá-las, se ele requer Sintonização e quantas cargas possui, se houver. Você também descobre se alguma magia está afetando o item e quais são elas. Se o item foi criado por uma magia, você identifica o nome dessa magia.\n\nSe em vez disso você tocar uma criatura durante a conjuração, você descobre quais magias a estão afetando, caso estejam."
  },
  {
    "id": "ilusao-menor",
    "name": "Ilusão Menor",
    "level": 0,
    "school": "Ilusão",
    "castingTime": "Ação",
    "range": "9 m",
    "components": {
      "v": false,
      "s": true,
      "m": "um pouco de lã"
    },
    "duration": "1 minuto",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Cria um som ou imagem imóvel (até Cubo 1,5 m) sem outros estímulos.",
    "description": "Você cria um som ou uma imagem de um objeto no alcance da magia que permanece pela duração da magia. Veja as descrições abaixo para os efeitos de cada um. A ilusão encerra se você conjurar essa magia novamente. Se uma criatura executar uma ação Analisar para examinar o som ou a imagem, ela pode determinar que é uma ilusão com um teste bem-sucedido de Inteligência (Investigação) contra a CD para evitar sua magia. Se a criatura perceber a ilusão pelo que ela realmente é, a ilusão se torna tênue para essa criatura. Som. Se você criar um som, o volume pode variar de um sussurro a um grito. Pode ser sua voz, a voz de outra pessoa, o rugido de um leão, o bater de tambores ou qualquer outro som que você escolher. O som continua ininterrupto pela duração da magia, ou você pode criar sons distintos em diferentes momentos antes que a magia termine. Imagem. Se você criar a imagem de um objeto — como uma cadeira, pegadas enlameadas ou um pequeno baú — ela não pode ter dimensões superiores a um cubo de 1,5 metro de lados. A imagem não pode gerar som, luz, cheiro ou qualquer outro efeito sensorial. A interação física com a imagem demonstra que se trata de uma ilusão, pois os objetos podem atravessá-la."
  },
  {
    "id": "ilusao-programada",
    "name": "Ilusão Programada",
    "level": 6,
    "school": "Ilusão",
    "castingTime": "Ação",
    "range": "36 m",
    "components": {
      "v": true,
      "s": true,
      "m": "pó de jade no valor de 25+ PO"
    },
    "duration": "Até ser dissipada",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Ilusão visual/sonora (até Cubo 9 m) ativada por gatilho programado.",
    "description": "Você cria a ilusão de um objeto, criatura ou outro fenômeno visível no alcance da magia, ativada por um gatilho específico. A ilusão permanece imperceptível até o gatilho ocorrer. Ela não pode ser maior que um Cubo de 9 metros de lado. Ao conjurar a magia, você define o comportamento da ilusão e os sons que ela emite, com duração máxima de 5 minutos. Quando o gatilho especificado ocorre, a ilusão aparece e age conforme você a descreveu. Após a conclusão, ela desaparece e permanece inativa por 10 minutos, podendo ser ativada novamente depois desse período. O gatilho pode ser tão geral ou detalhado quanto você desejar, mas deve se basear em fenômenos visuais ou audíveis que ocorram a até 9 metros da área. Por exemplo, você pode criar uma ilusão de si mesmo que Um conjurador pode usar Ilusão Programada para fazer com que um cão de guarda apareça e peça gentilmente para que intrusos saiam. parece para alertar aqueles que tentarem abrir uma orta com armadilha. Interação física com a imagem revela sua natureza usória, já que objetos podem atravessá-la. Uma criatua que executa a ação Analisar para examinar a imagem ode determinar que se trata de uma ilusão com um este bem-sucedido de Inteligência (Investigação) conra a CD para evitar sua magia. Se uma criatura perceer a ilusão, ela pode ver através da imagem, e qualquer om que a ilusão emita parece vago para essa criatura. magem Maior º Círculo, Ilusão (Bardo, Bruxo, Feiticeiro, Mago)\n\nVocê cria a imagem de um objeto, uma criatura ou alum outro fenômeno visível que não seja maior do que m Cubo de 6 metros. A imagem aparece em um local sua vista e no alcance da magia e permanece pela uração. A imagem parece real, incluindo sons, cheiros temperatura apropriados para a coisa representada, mas não pode causar danos ou condições. Se você estiver dentro do alcance da imagem, pode sar a ação Usar Magia para movê-la para outro ponto o alcance da magia. Durante essa movimentação, você ode alterar sua aparência para que os movimentos areçam naturais. Por exemplo, ao mover a imagem de ma criatura, pode fazê-la parecer que está andando. Além disso, você pode fazer com que a imagem emita ons diferentes em momentos distintos, como continur uma conversa. A interação física com a imagem revela que ela é ma ilusão, pois as coisas podem passar por ela. Uma empo de Conjuração: Ação lcance: 36 metros omponentes: V, S, M (um pouco de lã) uração: Concentração, até 10 minutos criatura que executa uma ação Analisar para examina a imagem pode determinar que ela é uma ilusão com um teste bem-sucedido de Inteligência (Investigação) contra a CD para evitar sua magia. Se uma criatura perceber a ilusão pelo que ela é, ela pode ver através d imagem, e suas outras qualidades sensoriais tornam-s fracas para a criatura.",
    "higherLevels": "A magia dura até ser dissipada, sem exigir Concentração se conjurada com um espaço de magia de 4º círculo o superior."
  },
  {
    "id": "imagem-maior",
    "name": "Imagem Maior",
    "level": 3,
    "school": "Ilusão",
    "castingTime": "Ação",
    "range": "36 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um pouco de lã"
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Ilusão completa (som, cheiro, temperatura) de até Cubo 6 m.",
    "description": "criatura que executa uma ação Analisar para examinar a imagem pode determinar que ela é uma ilusão com um teste bem-sucedido de Inteligência (Investigação) contra a CD para evitar sua magia. Se uma criatura perceber a ilusão pelo que ela é, ela pode ver através da imagem, e suas outras qualidades sensoriais tornam-se fracas para a criatura.",
    "higherLevels": "A magia dura até ser dissipada, sem exigir Concentração, se conjurada com um espaço de magia de 4º círculo ou superior."
  },
  {
    "id": "imagem-silenciosa",
    "name": "Imagem Silenciosa",
    "level": 1,
    "school": "Ilusão",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um pouco de lã"
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Cria imagem móvel e silenciosa de até Cubo 4,5 m.",
    "description": "Você cria a imagem de um objeto, uma criatura ou algum outro fenômeno visível que não seja maior do que um Cubo de 4,5 metros de lado. A imagem aparece em um local pela duração e no alcance da magia. A imagem é puramente visual; não é acompanhada por som, cheiro ou outros efeitos sensoriais. Como uma ação Usar Magia, você pode mover a imagem para qualquer ponto no alcance da magia. À medida que a imagem muda de local, você pode alterar a aparência da imagem para que os movimentos dela pareçam naturais para a imagem. Por exemplo, se você criar a imagem de uma criatura e movê-la, pode alterá-la para que pareça estar andando. A interação física com a imagem revela que ela é uma ilusão, pois as coisas podem passar por ela. Uma criatura que executa uma ação Analisar para examinar a imagem pode determinar que ela é uma ilusão com um teste bem-sucedido de Inteligência (Investigação) contra a CD para evitar sua magia. Se uma criatura perceber a ilusão pelo que ela é, a criatura pode ver através da imagem."
  },
  {
    "id": "indetectavel",
    "name": "Indetectável",
    "level": 3,
    "school": "Abjuração",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "poeira de diamante no valor de 25+ PO (consumida)"
    },
    "duration": "8 horas",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "guardiao",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Protege criatura, local ou objeto contra qualquer magia de Adivinhação.",
    "description": "Pela duração da magia, você protege um alvo que tocar contra magias de Adivinhação. O alvo pode ser uma criatura voluntária, um local ou um objeto que não exceda 3 metros em qualquer dimensão. O alvo não pode ser afetado por nenhuma magia de Adivinhação nem percebido através de sensores mágicos de vidência. a e e Imagem Silenciosa pode criar ilusões mundanas e excêntricas."
  },
  {
    "id": "infligir-ferimentos",
    "name": "Infligir Ferimentos",
    "level": 1,
    "school": "Necromancia",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "clerigo"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Toque necrótico causa 2d10 Necrótico (SG Constituição ou metade).",
    "description": "Uma criatura que você tocar realiza uma salvaguarda de Constituição, sofrendo 2d10 pontos de dano Necrótico se falhar ou metade desse dano em caso de sucesso.",
    "higherLevels": "O dano aumenta em 1d10 para cada círculo de espaço de magia acima de 1."
  },
  {
    "id": "inseto-gigante",
    "name": "Inseto Gigante",
    "level": 4,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "druida"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Invoca aranha, centopeia ou vespa gigante aliada.",
    "description": "Você invoca uma aranha, centopeia ou vespa gigante (escolhida ao conjurar a magia). Ela se manifesta em um espaço desocupado à sua vista e no alcance da magia e usa o bloco de estatísticas do Inseto Gigante. A forma escolhida determina certos detalhes no bloco de estatísticas da criatura. A criatura desaparece ao ser reduzida a 0 Pontos de Vida ou quando a magia termina. A criatura é uma aliada sua e de seus aliados. Em combate, ela compartilha sua contagem de Iniciativa, mas o turno dela é imediatamente após o seu. Ele obedece aos seus comandos verbais (nenhuma ação é necessária). Se você não emitir nenhum, ela executa a ação Esquivar e usa o movimento dela para evitar o perigo.",
    "higherLevels": "Use o círculo do espaço de magia para o círculo da magia no bloco de estatísticas."
  },
  {
    "id": "inverter-a-gravidade",
    "name": "Inverter a Gravidade",
    "level": 7,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "30 m",
    "components": {
      "v": true,
      "s": true,
      "m": "pedra-ímã e raspas de ferro"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "druida",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Inverte gravidade em Cilindro de 15 m de raio × 30 m de altura.",
    "description": "Esta magia inverte a gravidade em um Cilindro de 15 metros de raio e 30 metros de altura, centrado em um ponto ao alcance da magia. Todas as criaturas e objetos na área que não estão fixos ao chão são levados para cima até o topo do Cilindro. Uma criatura pode realizar uma salvaguarda de Destreza para agarrar um objeto fixo que possa alcançar, evitando assim a queda ascendente. Se um teto ou objeto ancorado for encontrado nessa subida, criaturas e objetos colidem com ele como em uma queda normal. Se chegarem ao topo do Cilindro sem colidir com nada, pairam lá pela duração da magia. Quando a magia termina, criaturas e objetos afetados caem. nvisibilidade º Círculo, Ilusão (Bardo, Bruxo, Feiticeiro, Mago) empo de Conjuração: Ação lcance: Toque omponentes: V, S, M (um cílio envolto em goma arábica) uração: Concentração, até 1 hora Uma criatura que você toca tem a condição Invisível té que a magia termine. A magia se encerra antes se alvo realizar uma jogada de ataque, causar dano ou onjurar uma magia."
  },
  {
    "id": "invisibilidade",
    "name": "Invisibilidade",
    "level": 2,
    "school": "Ilusão",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "cílio envolto em goma arábica"
    },
    "duration": "Concentração, até 1 hora",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Torna criatura Invisível até atacar, causar dano ou conjurar magia.",
    "description": "Uma criatura que você toca tem a condição Invisível até que a magia termine. A magia se encerra antes se o alvo realizar uma jogada de ataque, causar dano ou conjurar uma magia.",
    "higherLevels": "Você pode escolher uma criatura adicional para cada círculo de espaço de magia acima de 2."
  },
  {
    "id": "invisibilidade-maior",
    "name": "Invisibilidade Maior",
    "level": 4,
    "school": "Ilusão",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Torna criatura Invisível mesmo atacando ou conjurando magias.",
    "description": "Uma criatura que você toca tem a condição Invisível até que a magia termine."
  },
  {
    "id": "invocacao-instantanea-de-drawmij",
    "name": "Invocação Instantânea de Drawmij",
    "level": 6,
    "school": "Invocação",
    "castingTime": "1 minuto",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "safira no valor de 1.000+ PO"
    },
    "duration": "Até ser dissipada",
    "concentration": false,
    "ritual": true,
    "classIds": [
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Vincula objeto (até 3 kg) a uma safira para convocá-lo instantaneamente.",
    "description": "Você toca a safira usada na conjuração e um objeto pesando 3 quilos ou menos, cuja dimensão mais longa é de 2 metros ou menos. A magia deixa uma marca nvisível nesse objeto e inscreve invisivelmente o nome do objeto na safira. Cada vez que você conjura essa magia, deve usar uma safira diferente. Depois disso, você pode executar uma ação Usar Magia para proferir o nome do objeto e esmagar a safira. O objeto aparece instantaneamente em sua mão, ndependentemente das distâncias físicas ou planares, e a magia termina. Se outra criatura estiver segurando ou carregando o objeto, esmagar a safira não a transporta, mas, em vez disso, você descobre quem é essa criatura e onde ela está localizada no momento."
  },
  {
    "id": "invocar-aberracao",
    "name": "Invocar Aberração",
    "level": 4,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "27 m",
    "components": {
      "v": true,
      "s": true,
      "m": "tentáculo e olho em frasco de platina (400+ PO)"
    },
    "duration": "Concentração, até 1 hora",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bruxo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Invoca Espírito Aberrante (Devorador de Mentes, Pseudo-observador ou Slaad).",
    "description": "Você invoca um Espírito Aberrante. Ele se manifesta em um espaço desocupado à sua vista e no alcance da magia e usa o bloco de estatísticas do Espírito Aberrante. Ao conjurar a magia, escolha entre Devorador de Mentes, Pseudo-observador ou Slaad. A criatura se assemelha a uma Aberração desse tipo, o que determina certos detalhes no bloco de estatísticas da criatura. A criatura desaparece ao ser reduzida a 0 Pontos de Vida ou quando a magia termina. A criatura é uma aliada sua e de seus aliados. Em combate, ela compartilha sua contagem de Iniciativa, mas o turno dela é imediatamente após o seu. Ela obedece aos seus comandos verbais (nenhuma ação é necessária). Se você não emitir nenhum, ela executa a ação Esquivar e usa o movimento dela para evitar o perigo.",
    "higherLevels": "Use o círculo do espaço de magia para o círculo da magia no bloco de estatísticas."
  },
  {
    "id": "invocar-animais",
    "name": "Invocar Animais",
    "level": 3,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "druida",
      "guardiao"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Bando espectral dá Vantagem em SG FOR e causa 3d10 Cortante (SG DES).",
    "description": "Você conjura espíritos da natureza que aparecem como um grande bando de animais espectrais e intangíveis em um espaço desocupado à sua vista e no alcance da magia. O bando permanece pela duração da magia e você escolhe a forma animal dos espíritos, como lobos, serpentes ou pássaros. Você tem Vantagem em salvaguardas de Força enquanto estiver a até 1,5 metro do bando e, quando se mover no seu turno, também pode mover o bando até 9 metros para um espaço desocupado à sua vista. Sempre que o bando se mover até 3 metros de uma criatura à sua vista ou quando uma criatura à sua vista entrar ou terminar seu turno a até 3 metros do bando, você pode forçá-la a realizar uma salvaguarda de Destreza. Se falhar, a criatura sofre 3d10 pontos de dano Cortante. Cada criatura só realiza essa salvaguarda uma vez por turno.",
    "higherLevels": "O dano aumenta em 1d10 para cada círculo de espaço de magia acima de 3."
  },
  {
    "id": "invocar-barragem",
    "name": "Invocar Barragem",
    "level": 3,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "arma no valor de 1+ PP"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "guardiao"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Cone de 18 m de armas espectrais causa 5d8 Energético (SG DES).",
    "description": "Você brande a arma usada para conjurar a magia e invoca armas espectrais semelhantes (ou munição apropriada para a arma) que são lançadas adiante e depois desaparecem. Cada criatura à sua escolha à sua vista em um Cone de 18 metros realiza uma salvaguarda de Destreza, sofrendo 5d8 pontos de dano Energético se falhar, ou metade desse dano em caso de sucesso.",
    "higherLevels": "O dano aumenta em 1d8 para cada círculo de espaço de magia acima de 3."
  },
  {
    "id": "invocar-celestial",
    "name": "Invocar Celestial",
    "level": 7,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "27 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "clerigo"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Pilar celestial móvel cura 4d12 + modif. ou causa 6d12 Radiante.",
    "description": "Você conjura um espírito dos Planos Superiores, que se manifesta como um pilar de luz em um Cilindro de 3 metros de raio e 12 metros de altura centrado em um ponto no alcance da magia. Para cada criatura à sua vista no Cilindro, escolha qual dessas luzes brilha sobre ela: Luz Curativa. O alvo recupera Pontos de Vida iguais a 4d12 mais seu modificador de atributo de conjuração. Luz Ardente. O alvo realiza uma salvaguarda de Destreza, sofrendo 6d12 pontos de dano Radiante se falhar, ou metade desse dano em caso de sucesso. Até que a magia termine, Luz Plena preenche o Cilindro e, quando você se mover no seu turno, também pode mover o Cilindro até 9 metros. Sempre que o Cilindro se mover para o espaço de uma criatura à sua vista e sempre que uma criatura à sua vista entrar no Cilindro ou terminar seu turno lá, você pode envolvê-lo com uma das luzes. Uma criatura pode ser afetada por esta magia apenas uma vez por turno.",
    "higherLevels": "A cura e o dano aumentam em 1d12 para cada círculo de espaço de magia acima de 7."
  },
  {
    "id": "invocar-constructo",
    "name": "Invocar Constructo",
    "level": 4,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "27 m",
    "components": {
      "v": true,
      "s": true,
      "m": "cofre no valor de 400+ PO"
    },
    "duration": "Concentração, até 1 hora",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Invoca Espírito do Constructo (Argila, Metal ou Pedra).",
    "description": "Você invoca o espírito de um Construto. Ele se manifesta em um espaço desocupado à sua vista e no alcance da magia e usa o bloco de estatísticas do Espírito do Constructo. Ao conjurar a magia, escolha um material: Argila, Metal ou Pedra. A criatura se assemelha a uma estátua animada (você determina a aparência) composto do material escolhido, que determina certos detalhes no bloco de estatísticas da criatura. A criatura desapao a o e o o rece ao ser reduzida a 0 Pontos de Vida ou quando a magia termina. A criatura é uma aliada sua e de seus aliados. Em combate, ela compartilha sua contagem de Iniciativa, mas o turno dela é imediatamente após o seu. Ela obedece aos seus comandos verbais (nenhuma ação é necessária). Se você não emitir nenhum, ela executa a ação Esquivar e usa o movimento dela para evitar o perigo.",
    "higherLevels": "Use o círculo do espaço de magia para o círculo da magia no bloco de estatísticas."
  },
  {
    "id": "invocar-dragao",
    "name": "Invocar Dragão",
    "level": 5,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true,
      "m": "objeto com imagem de dragão (500+ PO)"
    },
    "duration": "Concentração, até 1 hora",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Invoca Espírito Dracônico aliado que compartilha uma Resistência.",
    "description": "HECTOR ORTIZ, POLAR ENGINE Você invoca um Espírito Dracônico. Ele se manifesta em um espaço desocupado à sua vista e no alcance da magia e usa o bloco de estatísticas do Espírito Dracônico. A criatura desaparece ao ser reduzida a 0 Pontos de Vida ou quando a magia termina. A criatura é uma aliada sua e de seus aliados. Em combate, ela compartilha sua contagem de Iniciativa, mas o turno dela é imediatamente após o seu. Ele obedece aos seus comandos verbais (nenhuma ação é necessária). Se você não emitir nenhum, ela executa a ação Esquivar e usa o movimento dela para evitar o perigo.",
    "higherLevels": "Use o círculo do espaço de magia para o círculo da magia no bloco de estatísticas."
  },
  {
    "id": "invocar-elementais-menores",
    "name": "Invocar Elementais Menores",
    "level": 4,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "druida",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Emanação de 4,5 m (Terreno Difícil) soma +2d8 elemental nos seus ataques.",
    "description": "Emanação de 4,5 m cria Terreno Difícil para inimigos e faz qualquer ataque seu causar +2d8 Ácido, Elétrico, Gélido ou Ígneo (à escolha por ataque) em alvos dentro da área.",
    "higherLevels": "O dano aumenta em 2d8 para cada círculo de espaço de magia acima de 4."
  },
  {
    "id": "invocar-elemental",
    "name": "Invocar Elemental",
    "level": 5,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "druida",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Espírito elemental Grande prende (Contido) e causa 8d8 elemental.",
    "description": "Você conjura um espírito Grande e intangível dos Planos Elementais que aparece em um espaço desocupado no alcance da magia. Escolha o elemento do espírito, que determina o tipo de dano que ele causa: água (Gélido), ar (Elétrico), fogo (Ígneo) ou terra (Trovejante). O espírito permanece pela duração da magia. Sempre que uma criatura à sua vista entrar no espaço do espírito ou iniciar o turno a até 1,5 metro do espírito, você pode forçá-la a realizar uma salvaguarda de Destreza se o espírito não tiver nenhuma criatura Contida. Se falhar, o alvo sofre 8d8 pontos de dano do tipo do espírito, e tem a condição Contido até que a magia termine. No início de cada um dos turnos do alvo Contido, ele repete a salvaguarda. Se falhar, o alvo sofre 4d8 pontos de dano do tipo do espírito. Em caso de sucesso, o alvo não é Contido pelo espírito.",
    "higherLevels": "O dano aumenta em 1d8 para cada círculo de espaço de magia acima de 5."
  },
  {
    "id": "invocar-feirico",
    "name": "Invocar Feérico",
    "level": 6,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "druida"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Espírito feérico causa 3d12 + modif. Psíquico e Amedronta (móvel 9 m).",
    "description": "Você conjura um espírito Médio de Faéria em um espaço desocupado à sua vista e no alcance da magia. O espírito permanece pela duração da magia e se assemelha a uma criatura Feérica à sua escolha. Quando o espírito aparece, você pode realizar um ataque mágico corpo a corpo contra uma criatura a até 1,5 metro dele. Em caso de acerto, o alvo sofre dano Psíquico igual a 3d12 mais o seu modificador de atributo de conjuração, e o alvo tem a condição Amedrontado até o início do seu próximo turno, com você e o espírito como a fonte do medo. o e o e Como uma Ação Bônus em seus turnos posteriores, você pode teleportar o espírito para um espaço desocupado à sua vista a até 9 metros do espaço restante e reaizar o ataque contra uma criatura a até 1,5 metro dele.",
    "higherLevels": "O dano aumenta em 1d12 para cada círculo de espaço de magia acima de 6."
  },
  {
    "id": "invocar-fera",
    "name": "Invocar Fera",
    "level": 2,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "27 m",
    "components": {
      "v": true,
      "s": true,
      "m": "bolota dourada no valor de 200+ PO"
    },
    "duration": "Concentração, até 1 hora",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "druida",
      "guardiao"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Invoca Espírito Bestial aliado (Água, Ar ou Terra).",
    "description": "Você invoca um Espírito Bestial. Ele se manifesta em um espaço desocupado à sua vista e no alcance da magia e usa o bloco de estatísticas do Espírito Bestial. Ao conjurar a magia, escolha um ambiente: Água, Ar ou Terra. A criatura se assemelha a um animal à sua escolha que é nativo do ambiente escolhido, o que determina certos detalhes no bloco de estatísticas da criatura. A criatura desaparece ao ser reduzida a 0 Pontos de Vida ou quando a magia termina. A criatura é uma aliada sua e de seus aliados. Em combate, ela compartilha sua contagem de Iniciativa, mas o turno dela é imediatamente após o seu. Ele obedece aos seus comandos verbais (nenhuma ação é necessária). Se você não emitir nenhum, ela executa a ação Esquivar e usa o movimento dela para evitar o perigo.",
    "higherLevels": "Use o círculo do espaço de magia para o círculo da magia no bloco de estatísticas."
  },
  {
    "id": "invocar-infero",
    "name": "Invocar Ínfero",
    "level": 6,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "27 m",
    "components": {
      "v": true,
      "s": true,
      "m": "frasco com sangue no valor de 600+ PO"
    },
    "duration": "Concentração, até 1 hora",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bruxo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Invoca Espírito Ínfero Grande (Demônio, Diabo ou Yugoloth).",
    "description": "Você invoca um Espírito Ínfero. Ele se manifesta em um espaço desocupado à sua vista e no alcance da magia e usa o bloco de estatísticas do Espírito Ínfero. Ao conjurar a magia, escolha Demônio, Diabo ou Yugoloth. A criatura se assemelha a um Ínfero do tipo escolhido, o que determina certos detalhes no bloco de estatísticas da criatura. A criatura desaparece ao ser reduzida a 0 Pontos de Vida ou quando a magia termina.\n\nA criatura é uma aliada sua e de seus aliados. Em combate, ela compartilha sua contagem de Iniciativa, mas o turno dela é imediatamente após o seu. Ela obedece aos seus comandos verbais (nenhuma ação é necessária). Se você não emitir nenhum, ela executa a ação Esquivar e usa o movimento dela para evitar o perigo.",
    "higherLevels": "Use o círculo da magia para as estatísticas da criatura."
  },
  {
    "id": "invocar-morto-vivo",
    "name": "Invocar Morto-Vivo",
    "level": 3,
    "school": "Necromancia",
    "castingTime": "Ação",
    "range": "27 m",
    "components": {
      "v": true,
      "s": true,
      "m": "crânio dourado no valor de 300+ PO"
    },
    "duration": "Concentração, até 1 hora",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bruxo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Invoca Espírito Morto-Vivo (Esquelético, Fantasmagórico ou Pútrido).",
    "description": "Você invoca um Espírito Morto-Vivo. Ele se manifesta em um espaço desocupado à sua vista e no alcance da magia e usa o bloco de estatísticas do Espírito Morto-vivo. Ao conjurar a magia, escolha a forma da criatura: Esquelético, Fantasmagórico ou Pútrido. O espírito se assemelha a uma criatura Morta-viva com a forma escolhida, o que determina certos detalhes no bloco de estatísticas da criatura. A criatura desaparece ao ser reduzida a 0 Pontos de Vida ou quando a magia termina. A criatura é uma aliada sua e de seus aliados. Em combate, ela compartilha sua contagem de Iniciativa, mas o turno dela é imediatamente após o seu. Ele obedece aos seus comandos verbais (nenhuma ação é necessária). Se você não emitir nenhum, ela executa a ação Esquivar e usa o movimento dela para evitar o perigo.",
    "higherLevels": "Use o círculo do espaço de magia para o círculo da magia no bloco de estatísticas."
  },
  {
    "id": "invocar-saraivada",
    "name": "Invocar Saraivada",
    "level": 5,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "45 m",
    "components": {
      "v": true,
      "s": true,
      "m": "arma no valor de 1+ PP"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "guardiao"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Cilindro de 12 m de raio × 6 m causa 8d8 Energético (SG DES).",
    "description": "Você brande a arma usada para conjurar a magia e escolhe um ponto no alcance da magia. Centenas de armas espectrais similares (ou munição apropriada para a arma) caem em uma saraivada e depois desaparecem. Cada criatura à sua escolha à sua vista em um Cilindro de 12 metros de raio e 6 metros de altura, centrada nesse ponto, realiza uma salvaguarda de Destreza. Uma criatura sofre 8d8 pontos de dano Energético se falhar, ou metade desse dano em caso de sucesso."
  },
  {
    "id": "invocar-seres-da-floresta",
    "name": "Invocar Seres da Floresta",
    "level": 4,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "druida",
      "guardiao"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Emanação de 3 m causa 5d8 Energético (SG SAB) e dá Desengajar Bônus.",
    "description": "Você conjura espíritos da natureza que voam ao seu redor em uma Emanação de 3 metros pela duração da magia. Quando a Emanação invade o espaço de uma criatura à sua vista, ou quando uma criatura à sua vista entra ou termina o turno na Emanação, você pode forçá-la a realizar uma salvaguarda de Sabedoria. Se falhar, a criatura sofre 5d8 pontos de dano Energético ou metade desse dano se tiver sucesso. A criatura realiza essa salvaguarda apenas uma vez por turno. Além disso, você pode executar a ação Desengajar como uma Ação Bônus pela duração da magia.",
    "higherLevels": "O dano aumenta em 1d8 para cada círculo de espaço de magia acima de 4."
  },
  {
    "id": "labirinto",
    "name": "Labirinto",
    "level": 8,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Bane criatura sem salvaguarda para semiplano labiríntico (INT CD 20 sai).",
    "description": "Você bane uma criatura à sua vista e no alcance da magia para um semiplano labiríntico. O alvo permanece lá pela duração ou até escapar do labirinto. O alvo pode executar uma ação Analisar para tentar escapar. Quando isso acontece, ele realiza um teste de Inteligência (Investigação) CD 20. Em caso de sucesso, ele escapa e a magia se encerra. Quando a magia termina, o alvo reaparece no espaço que deixou ou, se esse espaço estiver ocupado, no espaço desocupado mais próximo."
  },
  {
    "id": "lamina-flamejante",
    "name": "Lâmina Flamejante",
    "level": 2,
    "school": "Evocação",
    "castingTime": "Ação Bônus",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "uma folha de sumagre"
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "druida",
      "feiticeiro"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Lâmina de fogo causa 3d6 + modif. Ígneo e ilumina (3 m / +3 m).",
    "description": "Você evoca uma lâmina flamejante em sua mão livre. A lâmina é semelhante em tamanho e forma a uma cimitarra e permanece pela duração da magia. Se você soltar a lâmina, ela desaparece, mas você pode evocá-la novamente como uma Ação Bônus. Como uma ação Usar Magia, você pode realizar um ataque mágico corpo a corpo com a lâmina flamejante. Em caso de acerto, o alvo sofre 3d6 pontos de dano Ígneo mais o seu modificador de atributo de conjuração. A lâmina flamejante emite Luz Plena em um raio de 3 metros e Meia-luz por mais 3 metros.",
    "higherLevels": "O dano aumenta em 1d6 para cada círculo de espaço de magia acima de 2."
  },
  {
    "id": "lendas-e-historias",
    "name": "Lendas e Histórias",
    "level": 5,
    "school": "Adivinhação",
    "castingTime": "10 minutos",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "incenso 250+ PO (consumido) e quatro tiras de marfim 50+ PO cada"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "clerigo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Traz conhecimento lendário sobre pessoa, lugar ou objeto famoso.",
    "description": "Nomeie ou descreva uma pessoa, lugar ou objeto famoso. A magia traz à sua mente um breve resumo do conhecimento significativo sobre essa coisa famosa, conforme descrito pelo Mestre. O conhecimento pode incluir detalhes significativos, revelações intrigantes ou até mesmo informações secretas que nunca foram amplamente divulgadas. Quanto mais você já sabe sobre o assunto, mais precisas e detalhadas se tornam as informações que recebe. Essas informações são exatas, mas podem ser expressas em linguagem figurada ou poesia, conforme determinado pelo Mestre. Se a coisa famosa que você escolheu não for realmente famosa, você ouve notas musicais tristes tocadas em um trombone, e a magia falha."
  },
  {
    "id": "lentidao",
    "name": "Lentidão",
    "level": 3,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "36 m",
    "components": {
      "v": true,
      "s": true,
      "m": "uma gota de melaço"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Até 6 alvos em Cubo 12 m: metade do desloc., −2 CA/DES, sem Reações.",
    "description": "Você altera a passagem do tempo em torno de até seis criaturas à sua escolha em um Cubo de 12 metros de lado no alcance da magia. Cada alvo deve ser bem-sucedido em uma salvaguarda de Sabedoria ou é afetado por esta magia pela sua duração. O Deslocamento de um alvo afetado é reduzido pela metade, sofre uma penalidade de −2 em salvaguardas de Destreza e na CA e não pode executar Reações. Nos turnos do alvo, ele pode executar uma ação ou uma Ação Bônus, não ambas, e pode realizar apenas um ataque se executar a ação Atacar. Se conjurar uma magia com um componente Somático, há uma chance de 25% da magia falhar como resultado do alvo fazer os gestos da magia muito lentamente. Um alvo afetado repete a salvaguarda no final de cada um dos turnos dele, encerrando a magia em caso de sucesso."
  },
  {
    "id": "leque-cromatico",
    "name": "Leque Cromático",
    "level": 1,
    "school": "Ilusão",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "uma pitada de areia colorida"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Cone de 4,5 m ofusca e Cega criaturas (SG Constituição).",
    "description": "Você lança uma série deslumbrante de luzes ofuscantes e coloridas. Cada criatura em um Cone de 4,5 metros originado em você deve ser bem-sucedida em uma salvaguarda de Constituição ou tem a condição Cego até o final do seu próximo turno."
  },
  {
    "id": "levitacao",
    "name": "Levitação",
    "level": 2,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true,
      "m": "uma mola de metal"
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Ergue criatura ou objeto (até 200 kg) verticalmente até 6 m.",
    "description": "Uma criatura ou objeto solto à sua escolha, à sua vista e no alcance da magia sobe verticalmente até 6 metros e permanece suspenso pela duração. A magia pode levitar um objeto que pesa até 200 quilos. Uma criatura involuntária que seja bem-sucedida em uma salvaguarda de Constituição não é afetada. O alvo pode se mover apenas empurrando ou puxando um objeto ou superfície fixa ao alcance dele (como uma parede ou um teto), o que permite que ele se mova como se estivesse escalando. No seu turno, você pode mudar a altitude do alvo em até 6 metros em qualquer direção. Se você for o alvo, pode se mover para cima ou para baixo como parte de seu movimento. Caso contrário, você pode executar uma ação Usar Magia para mover o alvo, que deve permanecer no alcance da magia. Quando a magia termina, o alvo flutua suavemente até o chão se ainda estiver no alto.\n\nLigação Telepática de Rary º Círculo, Adivinhação (Bardo, Mago) empo de Conjuração: Ação ou Ritual lcance: 9 metros omponentes: V, S, M (dois ovos) uração: 1 hora Você cria uma ligação telepática entre até oito criauras voluntárias à sua escolha no alcance da magia, inculando psiquicamente cada criatura a todas as ouras pela duração da magia. Criaturas que não podem e comunicar em nenhum idioma não são afetadas por sta magia. Até que a magia termine, os alvos podem se comuniar telepaticamente através da ligação, mesmo que não ompartilhem um idioma. A comunicação é possível a ualquer distância, embora não possa se estender para utros planos de existência.\n\nLimpar a Mente º Círculo, Abjuração (Bardo, Mago) empo de Conjuração: Ação lcance: Toque omponentes: V, S uração: 24 horas Até que a magia termine, uma criatura voluntária ue você toca adquire Imunidade a dano Psíquico e condição Enfeitiçado. O alvo também fica imune a ualquer coisa que possa detectar suas emoções ou linhamento, ler seus pensamentos, detectar magiamente sua localização, e nenhuma magia — nem mesmo Desejo — pode obter informações sobre o alvo, bservá-lo remotamente ou controlar sua mente.\n\nLínguas º Círculo, Adivinhação (Bardo, Bruxo, Clérigo, Feiticeiro, Mago) empo de Conjuração: Ação lcance: Toque omponentes: V, M (um zigurate em miniatura) uração: 1 hora sta magia concede à criatura que você toca a capaciade de entender qualquer idioma falado ou com línua de sinais que ela ouça ou veja. Além disso, quando alvo se comunica falando ou usando sinais, qualquer riatura que conheça pelo menos um idioma pode ntendê-lo se essa criatura puder ouvir as palavras ou er os sinais."
  },
  {
    "id": "ligacao-telepatica-de-rary",
    "name": "Ligação Telepática de Rary",
    "level": 5,
    "school": "Adivinhação",
    "castingTime": "Ação",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true,
      "m": "dois ovos"
    },
    "duration": "1 hora",
    "concentration": false,
    "ritual": true,
    "classIds": [
      "bardo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Conecta telepaticamente até 8 criaturas a qualquer distância no mesmo plano.",
    "description": "Você cria uma ligação telepática entre até oito criaturas voluntárias à sua escolha no alcance da magia, vinculando psiquicamente cada criatura a todas as outras pela duração da magia. Criaturas que não podem se comunicar em nenhum idioma não são afetadas por esta magia. Até que a magia termine, os alvos podem se comunicar telepaticamente através da ligação, mesmo que não compartilhem um idioma. A comunicação é possível a qualquer distância, embora não possa se estender para outros planos de existência."
  },
  {
    "id": "limpar-a-mente",
    "name": "Limpar a Mente",
    "level": 8,
    "school": "Abjuração",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "24 horas",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Imunidade a Psíquico, Enfeitiçado, leitura mental e Desejo investigativo.",
    "description": "Até que a magia termine, uma criatura voluntária que você toca adquire Imunidade a dano Psíquico e à condição Enfeitiçado. O alvo também fica imune a qualquer coisa que possa detectar suas emoções ou alinhamento, ler seus pensamentos, detectar magicamente sua localização, e nenhuma magia — nem mesmo Desejo — pode obter informações sobre o alvo, observá-lo remotamente ou controlar sua mente."
  },
  {
    "id": "linguas",
    "name": "Línguas",
    "level": 3,
    "school": "Adivinhação",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": false,
      "m": "zigurate em miniatura"
    },
    "duration": "1 hora",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "clerigo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Compreende e é compreendido em qualquer idioma falado ou de sinais.",
    "description": "Esta magia concede à criatura que você toca a capacidade de entender qualquer idioma falado ou com língua de sinais que ela ouça ou veja. Além disso, quando o alvo se comunica falando ou usando sinais, qualquer criatura que conheça pelo menos um idioma pode entendê-lo se essa criatura puder ouvir as palavras ou ver os sinais."
  },
  {
    "id": "localizar-animais-ou-plantas",
    "name": "Localizar Animais ou Plantas",
    "level": 2,
    "school": "Adivinhação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "pelo de cão de caça"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": true,
    "classIds": [
      "bardo",
      "druida",
      "guardiao"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Revela direção e distância da Fera ou planta mais próxima em 8 km.",
    "description": "Descreva ou nomeie uma criatura do tipo Fera, Planta ou planta não mágica. Você descobre a direção e a distância até a criatura ou planta mais próxima desse tipo a até 8 quilômetros, se houver alguma presente."
  },
  {
    "id": "localizar-criatura",
    "name": "Localizar Criatura",
    "level": 4,
    "school": "Adivinhação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "pelo de cão de caça"
    },
    "duration": "Concentração, até 1 hora",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "clerigo",
      "druida",
      "guardiao",
      "mago",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Localiza criatura conhecida ou tipo específico a até 300 m (bloqueado por chumbo).",
    "description": "Descreva ou nomeie uma criatura que você conheça bem. Você descobre a direção e a localização da criatura se ela estiver a até 300 metros de distância. Se a criatura estiver se movendo, você sabe em que direção. A magia pode localizar uma criatura específica que você conheça ou a criatura mais próxima de um tipo específico (como um humano ou um unicórnio) se você tiver visto tal criatura de perto — a até 9 metros — ao menos uma vez. Se a criatura que você descreveu ou nomeou estiver em uma forma diferente, como sob os efeitos de uma magia De Carne para Pedra ou Polimorfia, esta magia não localiza a criatura. Esta magia não pode localizar uma criatura se qualquer espessura de chumbo bloquear um caminho direto entre você e a criatura."
  },
  {
    "id": "localizar-objeto",
    "name": "Localizar Objeto",
    "level": 2,
    "school": "Adivinhação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "um galho bifurcado"
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "clerigo",
      "druida",
      "guardiao",
      "mago",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Localiza objeto conhecido ou tipo específico a até 300 m (bloqueado por chumbo).",
    "description": "Descreva ou nomeie um objeto que você conheça bem Você descobre a direção e a localização do objeto se e estiver a até 300 metros de você. Se o objeto estiver s movendo, você sabe em que direção. A magia pode localizar um objeto específico que você conheça se você o tiver visto de perto — a até 9 metros — ao menos uma vez. Se preferir, a magia pod localizar o objeto mais próximo de um tipo específico como um certo tipo de traje, joias, mobília, ferrament ou armas. Esta magia não pode localizar um objeto se qualque espessura de chumbo bloquear um caminho direto entre você e o objeto."
  },
  {
    "id": "loquacidade",
    "name": "Loquacidade",
    "level": 8,
    "school": "Encantamento",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "1 hora",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Substitui qualquer rolagem abaixo de 15 em testes de Carisma por 15.",
    "description": "Até que a magia termine, ao realizar um teste de Carisma, você pode substituir o número que você tirou por um 15. Além disso, não importa o que você diga, a magia que determinaria se você está dizendo a verdade indica que você está sendo verdadeiro."
  },
  {
    "id": "lufada-de-vento",
    "name": "Lufada de Vento",
    "level": 2,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "uma semente de legume"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "druida",
      "feiticeiro",
      "guardiao",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Linha de 18 m × 3 m empurra 4,5 m (SG FOR) e dispersa névoas.",
    "description": "Você sopra uma Linha com um vento forte de 18 metros de comprimento e 3 metros de largura em uma direção à sua escolha pela duração da magia. Cada criatura na Linha deve ser bem-sucedida em uma salvaguarda de Força ou é empurrada 4,5 metros para longe de você em uma direção seguindo a Linha. Uma criatura que termine o turno na Linha deve realizar a mesma salvaguarda. Qualquer criatura na Linha deve gastar 3 metros de movimento para cada 1,5 metro que se move ao se aproximar de você. A lufada dispersa gás ou vapor e extingue velas e chamas desprotegidas similares na área. Isso faz com que as chamas protegidas, como as de lanternas, dancem descontroladamente e possuem 50% de chance de serem extinguidas. Como uma Ação Bônus em seus turnos posteriores, você pode alterar a direção da Linha soprada por você."
  },
  {
    "id": "luz",
    "name": "Luz",
    "level": 0,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": false,
      "m": "um vaga-lume ou musgo fosforescente"
    },
    "duration": "1 hora",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "clerigo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Faz um objeto emitir Luz Plena em 6 m e Meia-luz em mais 6 m.",
    "description": "Você toca em um objeto Grande ou menor que não está sendo usado ou carregado por outra pessoa. Até que a magia termine, o objeto emite Luz Plena em um raio de 6 metros e Meia-luz por mais 6 metros. A luz pode ter a cor que você desejar. Cobrir o objeto com algo opaco bloqueia a luz. A magia se encerra se você a conjurar novamente.\n\nUm elfo Clérigo usa a magia Luz do Dia para trazer a luz do amanhecer para uma corte de vampiros."
  },
  {
    "id": "luz-do-dia",
    "name": "Luz do Dia",
    "level": 3,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "1 hora",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "clerigo",
      "druida",
      "feiticeiro",
      "guardiao",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Esfera de luz solar real de 18 m (dissipa Escuridão de até 3º círculo).",
    "description": "Pela duração da magia, a luz do sol se espalha de um ponto no alcance da magia e preenche uma Esfera de 18 metros de raio. A área da luz do sol é Luz Plena e emite Meia-luz por mais 18 metros. Como alternativa, você conjura a magia em um objeto que não esteja sendo usado ou carregado, fazendo com que a luz do sol preencha uma Emanação de 18 metros originada desse objeto. Cobrir esse objeto com algo opaco, como uma tigela ou elmo, bloqueia a luz do sol. Se qualquer área desta magia se sobrepuser a uma área de Escuridão criada por uma magia de 3º círculo ou inferior, essa outra magia é dissipada.\n\nLuzes Dançantes ruque de Ilusão (Bardo, Feiticeiro, Mago) empo de Conjuração: Ação lcance: 36 metros omponentes: V, S, M (um pouco de fósforo) uração: Concentração, até 1 minuto Você cria até quatro luzes do tamanho de tochas no alance da magia, fazendo com que elas pareçam tochas, anternas ou esferas brilhantes que pairam pela duração a magia. Como alternativa, você combina as quatro lues em uma forma Média, brilhante, a qual é vagamente umanoide. Seja qual for a forma que você escolher, ada luz emite Meia-luz em um raio de 3 metros. Como uma Ação Bônus, você pode mover as luzes té 18 metros para um espaço no alcance da magia. Uma luz deve estar a até 6 metros de outra luz criada or esta magia, e uma luz desaparece se ultrapassar o lcance da magia.\n\nMalogro empo de Conjuração: Ação lcance: 9 metros omponentes: V, S uração: Instantânea º Círculo, Necromancia (Bruxo, Druida, Feiticeiro, Mago)\n\nO Mago Mordenkainen recebe os hóspedes em sua residência mágica, a Mansão Magnífica de Mordenkainen.\n\nUma criatura à sua vista e no alcance da magia realiz uma salvaguarda de Constituição, sofrendo 8d8 pont de dano Necrótico se falhar ou metade desse dano em caso de sucesso. Uma criatura do tipo Planta falha automaticamente na salvaguarda. Como alternativa, escolha como alvo uma planta nã mágica que não seja uma criatura, como uma árvore ou um arbusto. Ela não realiza uma salvaguarda; ela simplesmente murcha e morre.",
    "higherLevels": "O dano aumenta em 1d8 para cada círculo de espaço de magia acima de 4."
  },
  {
    "id": "luzes-dancantes",
    "name": "Luzes Dançantes",
    "level": 0,
    "school": "Ilusão",
    "castingTime": "Ação",
    "range": "36 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um pouco de fósforo"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Cria até 4 luzes móveis (Meia-luz 3 m cada) ou 1 silhueta humana.",
    "description": "Você cria até quatro luzes do tamanho de tochas no alcance da magia, fazendo com que elas pareçam tochas, lanternas ou esferas brilhantes que pairam pela duração da magia. Como alternativa, você combina as quatro luzes em uma forma Média, brilhante, a qual é vagamente humanoide. Seja qual for a forma que você escolher, cada luz emite Meia-luz em um raio de 3 metros.\n\nComo uma Ação Bônus, você pode mover as luzes até 18 metros para um espaço no alcance da magia. Uma luz deve estar a até 6 metros de outra luz criada por esta magia, e uma luz desaparece se ultrapassar o alcance da magia."
  },
  {
    "id": "malogro",
    "name": "Malogro",
    "level": 4,
    "school": "Necromancia",
    "castingTime": "Ação",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bruxo",
      "druida",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Causa 8d8 Necrótico (SG CON; Plantas falham automaticamente).",
    "description": "Uma criatura faz salvaguarda de Constituição sofrendo 8d8 Necrótico (metade se passar). Plantas falham automaticamente; plantas não mágicas murcham e morrem.",
    "higherLevels": "O dano aumenta em 1d8 para cada círculo acima do 4º."
  },
  {
    "id": "mansao-magnifica-de-mordenkainen",
    "name": "Mansão Magnífica de Mordenkainen",
    "level": 7,
    "school": "Invocação",
    "castingTime": "1 minuto",
    "range": "90 m",
    "components": {
      "v": true,
      "s": true,
      "m": "porta em miniatura (15+ PO)"
    },
    "duration": "24 horas",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Cria residência extradimensional luxuosa com banquete e 100 servos.",
    "description": "Você conjura uma porta cintilante no alcance da magia que permanece por toda a duração da magia. A porta leva a uma moradia extradimensional e tem 1,5 metro de largura e 3 metros de altura. Você e qualquer criatura que você designe ao conjurar a magia podem entrar na residência extradimensional enquanto a porta permanecer aberta. Você pode abri-la ou fechá-la (nenhuma ação é necessária) se estiver a até 9 o a metros de distância dela. Quando fechada, a porta é imperceptível. Além da porta, há um magnífico saguão com várias câmaras ao fundo. A atmosfera da moradia é limpa, fresca e aquecida. Você pode criar qualquer projeto que desejar para a moradia, mas ela não pode exceder 50 Cubos contíguos de 3 metros de lado. O local é mobiliado e decorado à sua escolha. Contém comida suficiente para servir um banquete de nove pratos para até 100 pessoas. Mobílias e outros objetos criados por essa magia se dissipam em fumaça se removidos dela. Uma equipe de 100 servos quase transparentes atende a todos que entrarem. Você determina a aparência desses servos e as vestes deles. Eles são invulneráveis e obedecem aos seus comandos. Cada servo pode realizar tarefas que um humano poderia realizar, mas eles não podem atacar ou realizar qualquer ação que cause dano direto a outra criatura. Assim, os servos podem buscar coisas, limpar, remendar, dobrar roupas, acender fogos, servir comida, servir vinho, entre outras atividades. Os servos não podem deixar a moradia. Quando a magia termina, qualquer criatura ou objeto deixado no espaço extradimensional é expulso para os espaços desocupados mais próximos à entrada.\n\nO Mago Bigby usa sua magia autoral, Mão de Bigby, para evitar interrupções em sua pesquisa."
  },
  {
    "id": "manto-do-cruzado",
    "name": "Manto do Cruzado",
    "level": 3,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Emanação de 9 m concede +1d4 Radiante nos ataques de aliados.",
    "description": "Você irradia uma aura mágica em uma Emanação de 9 metros. Enquanto estiver na aura, você e seus aliados causam 1d4 pontos de dano Radiante adicionais ao atingir com uma arma ou um Ataque Desarmado."
  },
  {
    "id": "mao-de-bigby",
    "name": "Mão de Bigby",
    "level": 5,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "36 m",
    "components": {
      "v": true,
      "s": true,
      "m": "casca de ovo e uma luva"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Mão Grande (CA 20, PV = seus PV máx.) esmaga, empurra, protege ou soca (5d8).",
    "description": "Você cria uma mão Grande de energia mágica cintilante em um espaço desocupado à sua vista e no alcance da magia. A mão permanece pela duração da magia e se move ao seu comando, imitando os movimentos da sua própria mão. A mão é um objeto que tem CA 20 e Pontos de Vida iguais aos seus Pontos de Vida máximos. Se a mão é e a a e e e a reduzida a 0 Pontos de Vida, a magia encerra. A mão não ocupa um espaço. Ao conjurar a magia e como uma Ação Bônus em seus turnos posteriores, você pode mover a mão até 18 metros e causar um dos seguintes efeitos: Mão Esmagadora. A mão tenta imobilizar uma criatura Enorme ou menor a até 1,5 metro dela. O alvo deve ser bem-sucedido em uma salvaguarda de Destreza ou tem a condição Imobilizado, com uma CD para escapar igual à CD para evitar sua magia. Enquanto a mão imobiliza o alvo, você pode executar uma ação Bônus para fazer com que a mão o esmague, causando ao alvo 4d6 pontos de dano Contundente mais seu modificador de atributo de conjuração. Mão Interposta. A mão concede a você Cobertura Parcial contra ataques e outros efeitos originados do espaço da mão ou que passem por ele. Além disso, o espaço da mão conta como Terreno Difícil para seus nimigos. Mão Vigorosa. A mão tenta empurrar uma criatura Enorme ou menor a até 1,5 metro dela. O alvo deve ser bem-sucedido em uma salvaguarda de Força, ou a mão empurra o alvo até 1,5 metro mais 1,5 metro multiplicado pelo valor de seu modificador de atributo de conjuração. A mão se move com o alvo, permanecendo a até 1,5 metro dele. Punho Cerrado. A mão atinge um alvo a até 1,5 metro dela. Realize um ataque mágico corpo a corpo.\n\nEm caso de acerto, o alvo sofre 5d8 pontos de dano Energético.",
    "higherLevels": "O dano do Punho Cerrado aumenta em 2d8 e o dano da Mão Esmagadora aumenta em 2d6 para cada círculo de espaço de magia acima de 5."
  },
  {
    "id": "maos-flamejantes",
    "name": "Mãos Flamejantes",
    "level": 1,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Cone de 4,5 m causa 3d6 Ígneo (SG DES) e incendeia inflamáveis.",
    "description": "Uma fina camada de chamas parte de você. Cada criatura em um Cone de 4,5 metros realiza uma salvaguarda de Destreza, sofrendo 3d6 pontos de dano Ígneo se falhar, ou metade desse dano em caso de sucesso. Objetos inflamáveis no Cone que não estão sendo usados ou carregados entram em combustão.",
    "higherLevels": "O dano aumenta em 1d6 pontos para cada círculo de espaço de magia acima de 1."
  },
  {
    "id": "mao-maga",
    "name": "Mãos Mágicas",
    "level": 0,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "1 minuto",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Cria uma mão espectral flutuante que manipula objetos até 5 kg.",
    "description": "Uma mão espectral flutuante aparece em um ponto que você escolher no alcance da magia. A mão permanece pela duração. A mão desaparece se estiver a mais de 9 metros de você ou se você conjurar esta magia novamente. Ao conjurar a magia, você pode usar a mão para manipular um objeto, abrir uma porta ou um recipiente destrancado, guardar ou recolher itens de recipientes abertos, ou despejar o conteúdo de um frasco. Como uma ação Usar Magia em seus próximos turnos, você pode controlar a mão novamente. Como parte dessa ação, você pode mover a mão até 9 metros. A mão não pode atacar, ativar itens mágicos ou carregar mais de 5 quilos."
  },
  {
    "id": "marca-do-predador",
    "name": "Marca do Predador",
    "level": 1,
    "school": "Adivinhação",
    "castingTime": "Ação Bônus",
    "range": "27 m",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "Concentração, até 1 hora",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "guardiao"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "+1d6 Energético ao acertar o alvo marcado e Vantagem para rastreá-lo.",
    "description": "Você marca magicamente como sua presa uma criatura à sua vista e no alcance da magia. Até que a magia termine, você causa 1d6 pontos de dano Energético adicionais ao alvo sempre que o acertar com uma jogada a de ataque. Você também tem Vantagem em qualquer teste de Sabedoria (Percepção ou Sobrevivência) que realizar para encontrá-lo. Se o alvo é reduzido a 0 Pontos de Vida antes que esta magia termine, você pode executar uma ação Bônus para mover a marca para uma nova criatura à sua vista e no alcance da magia.",
    "higherLevels": "Sua Concentração pode durar mais com um espaço de magia de 3º–4º círculo (em até 8 horas) ou 5º círculo ou superior (em até 24 horas)."
  },
  {
    "id": "mau-olhado",
    "name": "Mau Olhado",
    "level": 6,
    "school": "Necromancia",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "A cada turno olha criatura (18 m, SG SAB): Envenena, Adormece ou Apavora.",
    "description": "Pela duração da magia, seus olhos se tornam um vazio escuro. Uma criatura à sua escolha à sua vista e a até 18 metros de você deve ser bem-sucedida em uma salvaguarda de Sabedoria ou é afetada por um dos seguintes efeitos à sua escolha pela duração da magia. Em cada um dos seus turnos até que a magia termine, você pode executar uma ação Usar Magia para atingir outra criatura, mas não pode atingir uma criatura novamente se ela tiver sido bem-sucedida em uma salvaguarda contra a conjuração desta magia. Adoecer. O alvo tem a condição Envenenado. Adormecer. O alvo tem a condição Inconsciente. Ele acorda se sofrer algum dano ou se outra criatura executar uma ação para sacudi-la. Apavorar. O alvo tem a condição Amedrontado. Em cada um dos turnos dele, o alvo Amedrontado deve executar a ação Correr e se afastar de você pela rota mais segura e curta disponível. Se o alvo se mover para um espaço a pelo menos 18 metros de distância de você onde não possa vê-lo, esse efeito encerra."
  },
  {
    "id": "medo",
    "name": "Medo",
    "level": 3,
    "school": "Ilusão",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "uma pena branca"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Cone de 9 m faz largar itens e fugir Correndo (SG SAB).",
    "description": "Cada criatura em um Cone de 9 metros deve ser bem-sucedida em uma salvaguarda de Sabedoria ou larga o que estiver segurando e tem a condição Amedrontado pela duração da magia. Uma criatura Amedrontada executa a ação Correr e se afasta de você pela rota mais segura em cada um dos turnos dela, a menos que não haja para onde se mover. Se a criatura encerrar o turno dela em um espaço onde não tenha linha de visão para você, a criatura realiza uma salvaguarda de Sabedoria. Em caso de sucesso, a magia encerra naquela criatura."
  },
  {
    "id": "mensageiro-animal",
    "name": "Mensageiro Animal",
    "level": 2,
    "school": "Encantamento",
    "castingTime": "Ação",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um bocado de comida"
    },
    "duration": "24 horas",
    "concentration": false,
    "ritual": true,
    "classIds": [
      "bardo",
      "druida",
      "guardiao"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Fera Minúscula entrega mensagem de até 25 palavras (40–80 km/dia).",
    "description": "Uma Besta Minúscula à sua escolha à sua vista e no alcance da magia deve ser bem-sucedida em uma salvaguarda de Carisma, ou ela tenta entregar uma mensagem por você (se o Nível de Desafio do alvo não for 0, ele é automaticamente bem-sucedido). Você especifica um local que visitou e um destinatário que corresponda a uma descrição geral, como “uma pessoa vestida com o uniforme da guarda da cidade” ou “um anão ruivo usando um chapéu pontudo”. Você também comunica uma mensagem de até vinte e cinco palavras. A Fera viaja pela duração da magia em direção ao local especificado, cobrindo cerca de 40 quilômetros a cada 24 horas ou 80 quilômetros se a Fera puder voar. Quando a Fera chega, ela entrega sua mensagem à criatura que você descreveu, imitando sua comunicação. Se a Fera não chegar ao seu destino antes que a magia termine, a mensagem é perdida e a Besta retorna para onde você conjurou a magia.",
    "higherLevels": "A duração da magia aumenta em 48 horas para cada círculo de espaço de magia acima de 2."
  },
  {
    "id": "mensagem",
    "name": "Mensagem",
    "level": 0,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "36 m",
    "components": {
      "v": false,
      "s": true,
      "m": "um fio de cobre"
    },
    "duration": "1 rodada",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "druida",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Sussurra mensagem secreta e permite resposta curta mesmo atrás de obstáculos.",
    "description": "Você aponta para uma criatura no alcance da magia e sussurra uma mensagem. Somente o alvo ouve a mensagem e pode responder em um sussurro que apenas você consegue ouvir. Você pode conjurar essa magia através de objetos sólidos se estiver familiarizado com o alvo e souber que ele está além da barreira. Silêncio mágico, 30 centímetros de pedra, metal ou madeira, ou uma fina folha de chumbo bloqueiam a magia."
  },
  {
    "id": "mesclar-se-as-rochas",
    "name": "Mesclar-se às Rochas",
    "level": 3,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "8 horas",
    "concentration": false,
    "ritual": true,
    "classIds": [
      "clerigo",
      "druida",
      "guardiao"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Funde-se dentro de pedra por 8 horas (pode conjurar em si mesmo).",
    "description": "Você adentra em um objeto ou superfície rochosa grande o suficiente para caber completamente seu corpo, fundindo a si e seu equipamento com a pedra pela duração. Você deve tocar a pedra para fazer isso.\n\nNada da sua presença permanece visível ou detectável or sentidos não mágicos. Enquanto estiver fundido com a rocha, você não ode ver o que ocorre fora dela, e quaisquer testes e Sabedoria (Percepção) que você realize para ouvir ons fora dela são realizados com Desvantagem. Você ermanece ciente da passagem do tempo e pode onjurar magias em si mesmo enquanto está fundido pedra. Você pode usar 1,5 metro de movimento para air da rocha onde entrou, o que encerra a magia. Caso ontrário, você não pode se mover. Danos físicos menores à rocha não o afetam, mas destruição parcial ou mudança na forma dela (a onto de você não caber mais nela) o expulsa e causa d6 pontos de dano Energético a você. A destruição ompleta da rocha (ou a transmutação dela em outra ubstância) o expulsa e causa 50 pontos de dano nergético. Se expulso, você é movido para o espaço desocupado mais próximo de onde entrou e tem a condição Caído.\n\nMetamorfose º Círculo, Transmutação (Druida, Mago) empo de Conjuração: Ação lcance: Pessoal omponentes: V, S, M (uma argola de jade no valor de 1.500 ou mais PO) uração: Concentração, até 1 hora Você se multimorfa em outra criatura pela duração da magia ou até executar uma ação Usar Magia para se multimorfa em uma criatura diferente. A nova forma eve ser de uma criatura com um Nível de Desafio gual ou inferior ao seu nível ou ao seu Nível de Desao. Você deve ter visto esse tipo de criatura antes, e ela ão pode ser um Constructo ou um Morto-vivo. Ao conjurar esta magia, você recebe um número de ontos de Vida Temporários igual aos Pontos de Vida a primeira forma na qual você se transforma. Esses ontos de Vida Temporários desaparecem, caso ainda estem, quando a magia terminar. As suas estatísticas de jogo são substituídas pelo bloo de estatísticas da nova forma, mas você mantém seu po de criatura, alinhamento, personalidade, valores e Inteligência, Sabedoria e Carisma, Pontos de Vida, Dados de Vida, proficiências e capacidade de comuicação. Se você possuir a característica Conjuração, ambém a mantém. Ao se multimorfar, você decide se seu equipamento ai no chão ou se altera em tamanho e forma para se justar à nova forma enquanto você a mantém.\n\nMiragem Arcana º Círculo, Ilusão (Bardo, Druida, Mago) empo de Conjuração: 10 minutos lcance: À sua vista omponentes: V, S uração: 10 dias Magos rivais usam Metamorfose para se transformar em um Observador e um Beír durante um duelo mágico.\n\nVocê faz com que o terreno em uma área de até 2,5 quilômetros quadrados pareça, soe, cheire e até mesm seja sentido como algum outro tipo de terreno. Campos abertos ou uma estrada podem ser transformado em um pântano, colina, fenda ou qualquer outro tipo de terreno irregular ou intransitável. Um lago pode se formado para parecer um prado gramado, um precipí cio como uma suave encosta ou uma ravina cheia de pedras como uma estrada larga e lisa. Da mesma forma, você pode alterar a aparência de estruturas ou adicioná-las onde não há nenhuma presente. A magia não disfarça, oculta ou adiciona criaturas. A ilusão inclui elementos audíveis, visuais, táteis e o fativos, podendo transformar terreno desimpedido em Terreno Difícil (ou vice-versa) ou, de outra forma, dificultar o movimento pela área. Qualquer parte do ter reno ilusório (como uma pedra ou um galho) que for removida da área da magia desaparece imediatamente Criaturas com Visão Verdadeira podem ver através da ilusão e discernir a verdadeira forma do terreno; n entanto, todos os outros elementos da ilusão perman cem, de modo que, embora a criatura esteja ciente da ilusão, ainda pode interagir fisicamente com ela."
  },
  {
    "id": "metamorfose",
    "name": "Metamorfose",
    "level": 9,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "argola de jade (1.500+ PO)"
    },
    "duration": "Concentração, até 1 hora",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "druida",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Transforma-se em qualquer criatura (não Constructo/Morto-Vivo) de ND ≤ seu nível.",
    "description": "Você se multimorfa em outra criatura pela duração da magia ou até executar uma ação Usar Magia para se multimorfa em uma criatura diferente. A nova forma deve ser de uma criatura com um Nível de Desafio gual ou inferior ao seu nível ou ao seu Nível de Desafio. Você deve ter visto esse tipo de criatura antes, e ela não pode ser um Constructo ou um Morto-vivo. Ao conjurar esta magia, você recebe um número de Pontos de Vida Temporários igual aos Pontos de Vida da primeira forma na qual você se transforma. Esses Pontos de Vida Temporários desaparecem, caso ainda restem, quando a magia terminar. As suas estatísticas de jogo são substituídas pelo bloco de estatísticas da nova forma, mas você mantém seu tipo de criatura, alinhamento, personalidade, valores de Inteligência, Sabedoria e Carisma, Pontos de Vida, Dados de Vida, proficiências e capacidade de comunicação. Se você possuir a característica Conjuração, também a mantém. Ao se multimorfar, você decide se seu equipamento cai no chão ou se altera em tamanho e forma para se ajustar à nova forma enquanto você a mantém."
  },
  {
    "id": "miragem-arcana",
    "name": "Miragem Arcana",
    "level": 7,
    "school": "Ilusão",
    "castingTime": "10 minutos",
    "range": "À sua vista",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "10 dias",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "druida",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Altera aparência, som, cheiro e sensação tátil de 2,5 km² de terreno.",
    "description": "Magos rivais usam Metamorfose para se transformar em um Observador e um Beír durante um duelo mágico.\n\nMICHAEL BROUSSARD Você faz com que o terreno em uma área de até 2,5 quilômetros quadrados pareça, soe, cheire e até mesmo seja sentido como algum outro tipo de terreno. Campos abertos ou uma estrada podem ser transformados em um pântano, colina, fenda ou qualquer outro tipo de terreno irregular ou intransitável. Um lago pode ser formado para parecer um prado gramado, um precipício como uma suave encosta ou uma ravina cheia de pedras como uma estrada larga e lisa. Da mesma forma, você pode alterar a aparência de estruturas ou adicioná-las onde não há nenhuma presente. A magia não disfarça, oculta ou adiciona criaturas. A ilusão inclui elementos audíveis, visuais, táteis e olfativos, podendo transformar terreno desimpedido em Terreno Difícil (ou vice-versa) ou, de outra forma, dificultar o movimento pela área. Qualquer parte do terreno ilusório (como uma pedra ou um galho) que for removida da área da magia desaparece imediatamente. Criaturas com Visão Verdadeira podem ver através da ilusão e discernir a verdadeira forma do terreno; no entanto, todos os outros elementos da ilusão permanecem, de modo que, embora a criatura esteja ciente da ilusão, ainda pode interagir fisicamente com ela."
  },
  {
    "id": "missao",
    "name": "Missão",
    "level": 5,
    "school": "Encantamento",
    "castingTime": "1 minuto",
    "range": "18 m",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "30 dias",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "clerigo",
      "druida",
      "mago",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Obriga criatura a cumprir ordem; desobedecer causa 5d10 Psíquico/dia.",
    "description": "Você dá um comando verbal a uma criatura à sua vista no alcance da magia, ordenando que ela realize algum serviço ou não realize uma ação ou um curso de atividade conforme você decidir. O alvo deve ser bem-sucedido em uma salvaguarda de Sabedoria ou tem a condição Enfeitiçado pela duração da magia. O alvo é bem-sucedido automaticamente se não conseguir entender seu comando. Enquanto Enfeitiçada, a criatura sofre 5d10 pontos de dano Psíquico se agir de maneira diretamente contrária ao seu comando. Ela não sofre esse dano mais do que uma vez por dia. Você pode dar qualquer comando à sua escolha, exceto uma atividade que resultaria em morte certa. Se você der um comando suicida, a magia se encerra. Uma magia Desejo, Remover Maldição ou Restauração Maior encerra esta magia.",
    "higherLevels": "Se você usar um espaço de magia de 7º ou 8º círculo, a duração é de 365 dias. Se você usar um espaço de magia de 9º círculo, a magia dura até que seja encerrada por uma das magias mencionadas acima."
  },
  {
    "id": "misseis-magicos",
    "name": "Mísseis Mágicos",
    "level": 1,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "36 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Cria 3 dardos que acertam automaticamente (1d4 + 1 Energético cada).",
    "description": "Você cria três dardos brilhantes feitos de pura energia mágica. Cada dardo acerta uma criatura à sua escolha, à sua vista e no alcance da magia. Um dardo causa 1d4 + 1 pontos de dano Energético ao alvo. Os dardos acertam ao mesmo tempo, e você pode direcioná-los para uma mesma criatura ou várias.",
    "higherLevels": "A magia cria um dardo adicional para cada círculo de espaço de magia acima de 1."
  },
  {
    "id": "modificar-memoria",
    "name": "Modificar Memória",
    "level": 5,
    "school": "Encantamento",
    "castingTime": "Ação",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Reescreve até 10 min de memória recente do alvo (SG SAB).",
    "description": "e o e AARON J RILEY Você tenta remodelar as memórias de outra criatura. Uma criatura à sua vista e no alcance da magia realiza uma salvaguarda de Sabedoria. Se você estiver lutando contra a criatura, ela tem Vantagem na salvaguarda. Se falhar na salvaguarda, o alvo tem a condição Enfeitiçado pela duração da magia. Enquanto estiver Enfeitiçado desse modo, o alvo também tem a condição Incapacitado e fica sem perceber o que acontece ao seu redor, embora possa ouvir você. Se sofrer qualquer dano ou for alvo de outra magia, a magia se encerra, e nenhuma memória é modificada. Enquanto essa magia durar, você pode manipular a memória do alvo sobre um evento que ele tenha vivenciado nas últimas 24 horas e que tenha durado no máximo 10 minutos. Você pode eliminar permanentemente toda a memória do evento, permitir que o alvo recorde o evento com total clareza, alterar os detalhes da memória do evento ou criar uma memória de outro evento. Você deve falar com o alvo para descrever como as memórias dele serão afetadas, e ele deve conseguir entender seu idioma para as memórias modificadas criarem raízes. A mente do alvo preenche qualquer acuna dos detalhes da sua descrição. Se a magia encerrar antes que você termine de descrever as memórias modificadas, a memória da criatura não é alterada. Caso contrário, as memórias modificadas se consolidam quando a magia termina.\n\nUma memória modificada não afeta necessariamente o comportamento de uma criatura, especialmente se a memória contradiz as inclinações naturais, o alinhamento ou as crenças da criatura. Uma memória modificada ilógica, como uma falsa memória de quanto a criatura gostava de nadar em ácido, é descartada como um pesadelo. O Mestre pode considerar uma memória modificada absurda demais para afetar uma criatura. Uma magia Remover Maldição ou Restauração Maior conjurada sobre o alvo restaura a memória verdadeira da criatura.",
    "higherLevels": "Você pode alterar as memórias do alvo em relação a um evento que ocorreu há até 7 dias (espaço de magia de 6º círculo), 30 dias (espaço de magia de 7º círculo), 365 dias (espaço de magia de 8º círculo) ou em qualquer momento do passado da criatura (espaço de magia de 9º círculo)."
  },
  {
    "id": "moldar-rochas",
    "name": "Moldar Rochas",
    "level": 4,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "argila mole"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "clerigo",
      "druida",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Esculpe pedra (até 1,5 m) em arma, estátua, porta ou passagem.",
    "description": "Você toca um objeto de pedra de tamanho Médio ou menor, ou uma seção de pedra com no máximo 1,5 metro em qualquer dimensão e o molda na forma que desejar. Por exemplo, você pode moldar uma rocha grande em uma arma, estátua ou baú, ou criar uma pequena passagem por uma parede com até 1,5 metro de espessura. Também é possível moldar uma porta de pedra ou seu batente para selar a porta. O objeto criado pode ter até duas dobradiças e uma fechadura, mas detalhes mecânicos mais finos não são possíveis."
  },
  {
    "id": "molestia",
    "name": "Moléstia",
    "level": 6,
    "school": "Necromancia",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "clerigo"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Causa 14d6 Necrótico (SG CON) e reduz PV máximos na mesma quantidade.",
    "description": "Alvo faz salvaguarda de Constituição: se falhar, sofre 14d6 Necrótico e tem PV máximos reduzidos pelo dano sofrido (mínimo 1). Se passar, metade do dano sem redução."
  },
  {
    "id": "montaria-fantasmagorica",
    "name": "Montaria Fantasmagórica",
    "level": 3,
    "school": "Ilusão",
    "castingTime": "1 minuto",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "1 hora",
    "concentration": false,
    "ritual": true,
    "classIds": [
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Cria montaria ilusória rápida (30 m; 20 km/h) por 1 hora.",
    "description": "Uma criatura Grande, quase real e semelhante a um cavalo aparece no chão em um espaço desocupado à sua escolha no alcance da magia. Você decide a aparência da criatura e ela é equipada com uma sela, rédea e freio. Qualquer equipamento criado pela magia desaparece em uma nuvem de fumaça se for carregado a mais de 3 metros de distância da montaria. Pela duração da magia, você ou uma criatura à sua escolha pode usar a montaria. A montaria usa o bloco de estatísticas do Cavalo de Montaria (veja também o apêndice B), exceto que ele tem um Deslocamento de 30 metros e pode viajar 20 quilômetros em uma hora. Quando a magia termina, a montaria desaparece gradualmente, dando ao cavaleiro 1 minuto para desmontar. A magia se encerra se a montaria sofrer algum dano."
  },
  {
    "id": "mover-terra",
    "name": "Mover Terra",
    "level": 6,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "36 m",
    "components": {
      "v": true,
      "s": true,
      "m": "uma pá em miniatura"
    },
    "duration": "Concentração, até 2 horas",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "druida",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Remodela solo, areia ou argila em áreas de 12 m × 12 m.",
    "description": "Escolha uma área de terreno no alcance da magia, com até 12 metros de lados. Você pode remodelar terra, areia ou argila na área da maneira que desejar pela duração. Você pode aumentar ou diminuir a elevação da área, criar ou preencher uma trincheira, erguer ou aplanar uma parede, ou formar um pilar. A extensão dessas mudanças não pode exceder metade da maior dimensão da área. Por exemplo, se você afetar um quadrado de 12 metros, pode criar um pilar de até 6 metros de altura, aumentar ou diminuir a elevação do quadrado em até 6 metros, cavar uma trincheira de até 6 metros de profundidade, e assim por diante. Essas mudanças demoram 10 minutos para serem concluídas. Como a transformação do terreno ocorre lentamente, criaturas na área geralmente não ficam presas ou feridas pelo movimento do solo. Ao final de cada 10 minutos que gastar se concentrando na magia, você pode escolher uma nova área de terreno para afetar. Essa magia não pode manipular pedra natural ou construção de pedra. Rochas e estruturas se ajustam para acomodar o novo terreno. Se a forma que você moldar o terreno tornar uma estrutura instável, ela pode desmoronar. Da mesma forma, essa magia não afeta diretamente o crescimento de plantas. A terra movida carrega qualquer planta junto com ela."
  },
  {
    "id": "movimentacao-livre",
    "name": "Movimentação Livre",
    "level": 4,
    "school": "Abjuração",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "uma alça de couro"
    },
    "duration": "1 hora",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "clerigo",
      "druida",
      "guardiao"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Ignora Terreno Difícil, Contido, Paralisado e dá Natação.",
    "description": "Você toca uma criatura voluntária. Pela duração da magia, o movimento do alvo não é afetado por Terreno Difícil, e magias e outros efeitos mágicos não podem reduzir o Deslocamento do alvo nem fazer com que ele tenha as condições Contido ou Paralisado. O alvo também tem um Deslocamento de Natação igual ao Deslocamento de caminhada. Além disso, o alvo pode gastar 1,5 metro de movimento para escapar automaticamente de restrições não mágicas, como grilhões ou uma criatura impondo a condição Imobilizado.",
    "higherLevels": "Você pode escolher uma criatura adicional para cada círculo de espaço de magia acima de 4."
  },
  {
    "id": "muralha-de-energia",
    "name": "Muralha de Energia",
    "level": 5,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "36 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um caco de vidro"
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Barreira invisível indestrutível (até domo/esfera 3 m ou 10 painéis 3 m).",
    "description": "Uma muralha de energia invisível surge em um ponto à sua escolha no alcance da magia. A muralha aparece em qualquer direção que você escolher, como uma barreira horizontal, vertical ou inclinação. Pode flutuar ivremente ou repousar sobre uma superfície sólida. Você pode moldá-la em um domo hemisférico ou em um globo com um raio de até 3 metros, ou em uma superfície plana composta por dez painéis de 3 metros de lados. Cada painel deve ser contíguo a outro painel. De qualquer forma, a parede tem 6 milímetros de espessura e permanece pela duração da magia. Ao surgir, se a muralha passar por um espaço ocupado por uma criatura, a criatura é empurrada para um dos lados da muralha (à sua escolha). Nada pode passar fisicamente pela muralha. Ela é mune a todo tipo de dano e não pode ser anulada por Dissipar Magia. Entretanto, a magia Desintegrar a destrói nstantaneamente. A muralha também se estende para o Plano Etéreo, e bloqueia viagens etéreas através dela."
  },
  {
    "id": "muralha-de-espinhos",
    "name": "Muralha de Espinhos",
    "level": 6,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "36 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um punhado de espinhos"
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "druida"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Parede de espinhos (18×3×1,5 m) causa 7d8 Perfurante/Cortante.",
    "description": "Você cria uma muralha com um emaranhado de espinhos que parecem agulhas. A muralha aparece em uma superfície sólida, à sua vista e no alcance da magia e permanece pela duração. É possível escolher entre uma muralha de até 18 metros de comprimento, 3 metros de altura e 1,5 metro de espessura ou um círculo que tenha até 6 metros de diâmetro, 6 metros de altura e 1,5 metro de espessura. A muralha bloqueia a linha de visão. Quando a muralha aparece, cada criatura na área dela realiza uma salvaguarda de Destreza, sofrendo 7d8 pontos de dano Perfurante se falhar, ou metade desse dano em caso de sucesso. Uma criatura pode se mover através da parede, embora lenta e dolorosamente. Para cada 1,5 metro que uma criatura atravessa a parede, ela deve gastar 6 metros de movimento. Além disso, a primeira vez que uma criatura entra em um espaço na muralha ou termina o turno dela lá, a criatura realiza uma salvaguarda de Destreza, sofrendo 7d8 pontos de dano Cortante se falhar ou metade desse dano em caso de sucesso. Uma criatura realiza essa salvaguarda apenas uma vez por turno.",
    "higherLevels": "Ambos os tipos de dano aumentam em 1d8 para cada círculo de espaço de magia acima de 6."
  },
  {
    "id": "muralha-de-fogo",
    "name": "Muralha de Fogo",
    "level": 4,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "36 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um pedaço de carvão"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "druida",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Barreira opaca de chamas causa 5d8 Ígneo (SG DES).",
    "description": "Você cria uma muralha de fogo em uma superfície sólida no alcance da magia. Você pode construir uma parede de até 18 metros de comprimento, 6 metros de altura e 30 centímetros de espessura, ou uma parede circular de até 6 metros de diâmetro, 6 metros de altura e 30 metros de espessura. A parede é opaca e permanece pela duração da magia Quando a muralha aparece, cada criatura na área dela realiza uma salvaguarda de Destreza, sofrendo 5d8 pontos de dano Ígneo se falhar, ou metade desse dano em caso de sucesso. Um lado da muralha, escolhido por você quando conjura esta magia, causa 5d8 pontos de dano Ígneo a cada criatura que termina o turno nela até de 3 metros desse lado ou dentro da muralha. Uma criatura sofre o mesmo dano quando entra na muralha pela primeira vez em termina o turno dela lá. O outro lado da parede não causa dano.",
    "higherLevels": "O dano aumenta em 1d8 pontos para cada círculo de espaço de magia acima de 4."
  },
  {
    "id": "muralha-de-gelo",
    "name": "Muralha de Gelo",
    "level": 6,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "36 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um pedaço de quartzo"
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Parede de gelo (CA 12, 30 PV/painel) causa 10d6 Gélido e névoa de 5d6.",
    "description": "Você cria uma muralha de gelo em uma superfície sólida no alcance da magia. Você pode moldá-la em uma cúpula hemisférica, em um globo com um raio de até 3 metros ou em uma superfície plana composta por dez painéis de 3 metros de lados. Cada painel deve ser contíguo a outro painel. De qualquer forma, a parede tem 30 centímetros de espessura e permanece pela duração da magia. Ao surgir, se a muralha ocupar um espaço de uma criatura, a criatura é empurrada para um dos lados e deve realizar uma salvaguarda de Destreza. Se falhar, sofre 10d6 pontos de dano Gélido ou metade desse dano em caso de sucesso. A muralha é um objeto que pode ser danificado e, portanto, rompido. Tem CA 12 e 30 Pontos de Vida por painel, e tem Imunidade dano Gélido, Psíquico e Venenoso e Vulnerabilidade a dano Ígneo. Reduzir uma seção de 3 metros da muralha a 0 Pontos de Vida a e a destrói e deixa para trás uma camada de ar gélido no espaço que a muralha ocupava. Uma criatura que se move através da camada de ar gélido pela primeira vez em um turno realiza uma salvaguarda de Constituição, sofrendo 5d6 pontos de dano Gélido se falhar, ou metade desse dano em caso de sucesso.",
    "higherLevels": "O dano que a muralha causa quando aparece aumenta em 2d6 e o dano ao passar pela camada de ar gélido aumenta em 1d6 para cada círculo de espaço de magia acima de 6."
  },
  {
    "id": "muralha-de-pedra",
    "name": "Muralha de Pedra",
    "level": 5,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "36 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um cubo de granito"
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "druida",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "10 painéis de pedra maciça (permanente se mantida por 10 min).",
    "description": "Uma muralha não-mágica, constituída de pedra maciça, surge em um ponto à sua vista e no alcance da magia. Ela tem 15 centímetros de espessura e é composta de 10 painéis de 3 metros de lados. Cada painel deve ser contíguo ao outro. Se preferir, você pode criar painéis de 3 por 6 metros que têm apenas 7,5 centímetros de espessura. Ao surgir, se a muralha passar por um espaço ocupado por uma criatura, esta última é empurrada para um dos lados da muralha (à sua escolha). Se uma criatura estiver cercada por todos os lados pela muralha (ou pela muralha e outra superfície sólida), essa criatura realiza uma salvaguarda de Destreza. Em caso de sucesso, ela pode usar a Reação dela para mover-se até o máximo do Deslocamento, de modo que não esteja mais cercada pela muralha. A muralha pode ter qualquer forma que você desejar, apesar de não poder ocupar o mesmo espaço que uma criatura ou objeto. Ela não precisa ser vertical ou se apoiar inteiramente em uma fundação sólida. Entretanto, necessita se fundir e ser solidamente suportada por rochas já existentes. Assim, é possível usar esta magia para criar uma ponte sobre um abismo ou criar uma rampa. Se for criado algo de amplitude superior a 6 metros de comprimento, é necessário dividir pela metade o tamanho de cada painel, para criar suportes. É possível fazer com que a muralha tenha, de forma bruta, ameias, parapeitos etc. A muralha é um objeto de pedra que pode ser danificado e rompido. Cada painel tem CA 15 e 30 Pontos de Vida para cada 2,5 centímetros de espessura e tem Imunidade dano Gélido, Psíquico e Venenoso. Reduzir um painel a 0 Ponto de Vida o destrói e pode fazer com que painéis conectados entrem em colapso, a critério do Mestre. Se você mantiver sua Concentração nesta magia por toda a duração, a muralha se torna permanente e não pode ser dissipada. Caso contrário, a muralha desaparece quando a magia termina."
  },
  {
    "id": "muralha-de-vento",
    "name": "Muralha de Vento",
    "level": 3,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "36 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um leque e uma pena"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "druida",
      "guardiao"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "Parede de vento (15×4,5 m) causa 4d8 Contundente e desvia flechas.",
    "description": "Uma muralha de vento forte sobe do chão em um ponto à sua escolha no alcance da magia. Você pode realizar uma parede de até 15 metros de comprimento, 4,5 metros de altura e 30 centímetros de espessura. Você pode moldar a parede da maneira que quiser, desde que ela faça um caminho contínuo ao longo do chão. A muralha permanece pela duração da magia. Quando a muralha surge, cada criatura na área dela realiza uma salvaguarda de Força, sofrendo 4d8 pontos de dano Contundente se falhar, ou metade desse dano em caso de sucesso. O vento forte mantém névoa, fumaça e outros gases afastados. Criaturas ou objetos Pequenos ou menores não podem atravessar a muralha. Materiais soltos e leves que entrem na muralha são lançados para cima. Flechas, virotes e outros projéteis comuns disparados contra alvos atrás da muralha são desviados para cima e erram automaticamente. Pedras arremessadas por Gigantes ou máquinas de cerco, assim como projéteis semelhantes, não são afetados. Criaturas em forma gasosa não conseguem atravessar a muralha."
  },
  {
    "id": "muralha-prismatica",
    "name": "Muralha Prismática",
    "level": 9,
    "school": "Abjuração",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "10 minutos",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 275–310)",
    "sourceStatus": "doc",
    "summary": "7 camadas coloridas mortais (12d6 cada, Petrificação e banimento planar).",
    "description": "Uma superfície cintilante e multicolorida forma uma parede vertical opaca de até 27 metros de comprimento, 9 metros de altura e 2,5 centímetros de espessura centrada em um ponto no alcance da magia. Como alternativa, você molda a parede em um globo de até 9 metros de diâmetro centrado em um ponto no alcance da magia. A parede permanece pela duração. Se você posicionar a parede em um espaço ocupado por uma criatura, a magia encerra instantaneamente sem efeito. A parede emite Luz Plena por 30 metros e Meia-luz por mais 30 metros. Você e as criaturas que você escolher ao conjurar a magia podem passar e ficar perto da muralha sem sofrer dano. Se outra criatura que possa ver a parede se mover a até 6 metros dela ou começar o turno nela, a criatura deve ser bem-sucedida em uma salvaguarda de Constituição ou tem a condição Cego por 1 minuto. A parede possui sete camadas, cada uma de uma cor diferente. Uma criatura que atravessa ou entra na parede passa uma camada por vez e deve realizar uma salvaguarda de Destreza ou é afetada pelas propriedades da camada, conforme descrito na tabela Camadas Prismáticas. A parede tem CA 10 e pode ser destruída uma camada por vez, em ordem do vermelho ao violeta, por meios específicos para cada camada. Se uma camada for destruída, ela desaparece pela duração da magia. Campo Antimagia não tem efeito na parede, e Dissipar Magia pode afetar apenas a camada violeta.\n\nCamadas Prismáticas Ordem Efeitos Vermelho. Se falhar: 12d6 pontos de dano Ígneo. Em caso de sucesso: metade do dano. Efeitos Adicionais: Ataques à distância não mágicos não podem atravessar esta camada, que é destruída se sofrer ao menos 25 pontos de dano Gélido. Laranja. Se falhar: 12d6 pontos de dano Ácido. Em caso de sucesso: metade do dano. Efeitos Adicionais: Ataques mágicos à distância não podem passar por esta camada, que é destruída por um vento forte (como o criado por Lufada de Vento). Amarelo. Se falhar: 12d6 pontos de dano Elétrico. Em caso de sucesso: metade do dano. Efeitos Adicionais: A camada é destruída se sofrer ao menos 60 pontos de dano Energético. Verde. Se falhar: 12d6 pontos de dano Venenoso. Em caso de sucesso: metade do dano. Efeitos Adicionais: Uma magia Criar Passagem ou outra magia de círculo igual ou superior, que possa abrir um portal em uma superfície sólida, destrói esta camada. Azul. Se falhar: 12d6 pontos de dano Gélido. Em caso de sucesso: metade do dano. Efeitos Adicionais: A camada é destruída se sofrer ao menos 25 pontos de dano Ígneo. Anil. Se falhar: O alvo tem a condição Contido e realiza uma salvaguarda de Constituição no final de cada um dos turnos dele. Se bem-sucedido três vezes, a condição encerra. Se falhar três vezes, ele tem a condição Petrificado até ser liberado por um efeito como a magia Restauração Maior. Os sucessos e fracassos não precisam ser consecutivos; acompanhe ambos até que o alvo alcance três de um tipo. Efeitos Adicionais: Magias não podem ser conjuradas através desta camada, que é destruída pela Luz Plena conjurada pela magia Luz do Dia.\n\nOrdem Efeitos Violeta. Se falhar: O alvo tem a condição Cego e realiza uma salvaguarda de Sabedoria no início do seu próximo turno. Em caso de sucesso a condição encerra. Se falhar, a condição encerra e a criatura se teleporta para outro plano de existência (à escolha do Mestre). Efeitos Adicionais: Esta camada é destruída por Dissipar Magia."
  }
];
