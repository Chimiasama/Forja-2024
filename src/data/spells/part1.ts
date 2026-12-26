import { Spell } from '../../types/dnd2024';

const SRC = 'PHB 2024 PT-BR';

export const SPELLS_PART_1: Spell[] = [
  {
    "id": "acalmar-emocoes",
    "name": "Acalmar Emoções",
    "level": 2,
    "school": "Encantamento",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "clerigo"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Suprime Amedrontado/Enfeitiçado ou torna Humanoides Indiferentes (SG Carisma).",
    "description": "Cada Humanoide em uma Esfera de 6 metros de raio centrada em um ponto à sua escolha no alcance da magia deve ser bem-sucedido em uma salvaguarda de Carisma ou é afetado por um dos seguintes efeitos (escolha um para cada criatura): A criatura tem Imunidade às condições Amedrontado e Enfeitiçado até que a magia termine. Se a criatura já estiver Amedrontada ou Enfeitiçada, essas condições são suprimidas pela duração da magia. A criatura se torna Indiferente às criaturas à sua escolha em relação às quais é Hostil. Essa indiferença encerra se o alvo sofrer dano ou testemunhar os aliados dela sofrendo dano. Quando a magia termina, a atitude da criatura volta ao normal."
  },
  {
    "id": "acudir-os-moribundos",
    "name": "Acudir os Moribundos",
    "level": 0,
    "school": "Necromancia",
    "castingTime": "Ação",
    "range": "4,5 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "clerigo",
      "druida"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Estabiliza uma criatura com 0 PV no alcance.",
    "description": "Escolha uma criatura no alcance da magia que tenha 0 Pontos de Vida e não esteja morta. A criatura fica Estável.",
    "higherLevels": "O alcance da magia dobra quando você atinge os níveis 5 (9 metros), 11 (18 metros) e 17 (36 metros)."
  },
  {
    "id": "alarme",
    "name": "Alarme",
    "level": 1,
    "school": "Abjuração",
    "castingTime": "1 minuto",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um sino e um fio de prata"
    },
    "duration": "8 horas",
    "concentration": false,
    "ritual": true,
    "classIds": [
      "guardiao",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Protege um Cubo de 6 m com alerta mental ou sonoro contra intrusos.",
    "description": "Você define um alarme contra intrusão. Escolha uma porta, uma janela ou uma área no alcance da magia que não seja maior do que um Cubo de 6 metros de lados. Até que a magia termine, um alarme o avisa sempre que uma criatura tocar ou entrar na área protegida. Ao conjurar a magia, você pode designar criaturas que não disparam o alarme. Você também escolhe se o alarme é audível ou mental: Alarme Mental. Você é alertado por um bipe mental se estiver a menos de 1,5 quilômetro da área protegida. Este bipe o acorda se você estiver dormindo. a a a e o o Alarme Sonoro. O alarme produz o som de uma sineta por 10 segundos a até 18 metros da área protegida."
  },
  {
    "id": "aliado-extraplanar",
    "name": "Aliado Extraplanar",
    "level": 6,
    "school": "Invocação",
    "castingTime": "10 minutos",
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
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Convoca um Celestial, Elemental ou Ínfero leal a uma entidade para negociar serviços.",
    "description": "Você implora pela ajuda de uma entidade sobrenatural. Você deve conhecer o ser: um deus, um príncipe demônio ou algum outro ser de poder cósmico. Essa entidade envia um Celestial, um Elemental ou um Ínfero leal a ela para ajudá-lo, fazendo com que a criatura apareça em um espaço desocupado no alcance da magia. Se você souber o nome de uma criatura específica, você pode proferir esse nome quando conjurar a magia para solicitar essa criatura, embora você possa obter uma criatura diferente de qualquer modo (à escolha do Mestre). Quando a criatura aparece, ela não é obrigada a comportar-se de uma maneira específica. Você pode pedir que ela realize um serviço em troca de pagamento, mas ela não é obrigada a fazê-lo. A tarefa solicitada pode variar de simples (nos levar voando através do abismo ou nos ajudar a lutar em uma batalha) a complexa (espionar nossos inimigos ou nos proteger durante nossa incursão na masmorra). Você deve ser capaz de se comunicar com a criatura para negociar pelos serviços dela. O pagamento pode assumir várias formas. Um Celestial pode exigir uma doação considerável de ouro ou itens mágicos para um templo aliado, enquanto um Ínfero pode exigir um sacrifício vivo ou um presente na forma de um tesouro. Algumas criaturas podem trocar o serviço por uma missão realizada por você. Uma tarefa que pode ser medida em minutos requer um pagamento no valor de 100 PO por minuto. Uma tarefa medida em horas requer 1.000 PO por hora. Já uma tarefa medida em dias (até 10 dias) requer 10.000 PO por dia. O Mestre pode ajustar esses pagamentos com base nas circunstâncias em que você conjurou a magia. Se a tarefa estiver alinhada com os interesses da criatura, o pagamento pode ser reduzido pela metade ou até mesmo dispensado. Tarefas não perigosas normalmente exigem apenas metade do pagamento sugerido, enquanto tarefas especialmente perigosas podem demandar um pagamento maior. Criaturas raramente aceitam tarefas que parecem suicidas. Depois que a criatura conclui a tarefa, ou quando a duração combinada do serviço acaba, a criatura retorna ao seu plano de origem após se reportar a você, se possível. Se você não conseguir chegar a um acordo sobre um preço pelo serviço da criatura, a criatura retorna imediatamente ao seu plano de origem."
  },
  {
    "id": "aljava-veloz",
    "name": "Aljava Veloz",
    "level": 5,
    "school": "Transmutação",
    "castingTime": "Ação Bônus",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "uma Aljava no valor de 1 ou mais PO"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "guardiao"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Permite 2 ataques com arma à distância por Ação Bônus usando munição mágica.",
    "description": "Ao conjurar a magia e como uma Ação Bônus até que ela termine, você pode realizar dois ataques com uma arma que dispara Flechas ou Virotes, como um Arco Longo ou uma Besta Leve. A magia gera magicamente a munição necessária para cada ataque. Cada Flecha ou Virote criado pela magia causa dano equivalente ao de munição não mágica do seu tipo e se desintegra imediatamente após atingir ou errar o alvo."
  },
  {
    "id": "alterar-se",
    "name": "Alterar-se",
    "level": 2,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 1 hora",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Adaptação Aquática, Armas Naturais (1d6 + conjuração) ou Mudar Aparência.",
    "description": "Você altera sua forma física. Escolha uma das seguintes opções. Seus efeitos permanecem pela duração da magia, durante a qual você pode executar uma ação Usar Magia para substituir a opção escolhida por uma diferente. Adaptação Aquática. Você cria guelras e membranas entre os dedos. Você pode respirar debaixo d’água e recebe um Deslocamento de Natação igual ao seu Deslocamento. Armas Naturais. Você cria garras (Cortante), presas (Perfurante), chifres (Perfurante) ou cascos (Contundente). Ao usar seu Ataque Desarmado para causar dano com essa nova forma, ele causa 1d6 pontos de dano do tipo entre parênteses em vez de causar o dano normal para seu Ataque Desarmado, e você usa seu modificador de atributo de conjuração para as jogadas de ataque e dano em vez de usar Força. Mudar Aparência. Você altera sua aparência. Você decide sua aparência, incluindo altura, peso, traços faciais, som da voz, comprimento e cor do cabelo, entre outras características distintivas. Você pode parecer um membro de outra espécie, embora nenhuma de suas estatísticas mude. Você não pode parecer como uma criatura de um tamanho diferente, e sua forma básica permanece a mesma; se você é bípede, não pode usar essa magia para se tornar quadrúpede, por exemplo. Pela duração da magia, você pode executar uma ação Usar Magia para mudar sua aparência dessa maneira novamente.\n\nAmigos ruque de Encantamento (Bardo, Bruxo, Feiticeiro, Mago) empo de Conjuração: Ação lcance: 3 metros omponentes: S, M (um pouco de maquiagem) uração: Concentração, até 1 minuto Você emana magicamente um sentimento de amizade m relação a uma criatura à sua vista e no alcance da magia. O alvo deve ser bem-sucedido em uma salvauarda de Sabedoria ou tem a condição Enfeitiçado ela duração da magia. O alvo é bem-sucedido automacamente se não for um Humanoide, se você estiver utando contra ele ou se tiver conjurado esta magia ele nas últimas 24 horas. A magia encerra se o alvo sofrer dano ou se você ealizar uma jogada de ataque, causar dano ou forçar lguém a realizar uma salvaguarda. Quando a magia ermina, o alvo sabe que foi Enfeitiçado por você.\n\nAmizade Animal º Círculo, Encantamento (Bardo, Druida, Guardião) empo de Conjuração: Ação lcance: 9 metros omponentes: V, S, M (um bocado de comida) uração: 24 horas scolha como alvo uma Fera à sua vista e no alcance a magia. O alvo deve ser bem-sucedido em uma salaguarda de Sabedoria ou tem a condição Enfeitiçado ela duração da magia. Se você ou um de seus aliados ausar dano ao alvo, a magia encerra."
  },
  {
    "id": "amigos",
    "name": "Amigos",
    "level": 0,
    "school": "Encantamento",
    "castingTime": "Ação",
    "range": "3 m",
    "components": {
      "v": false,
      "s": true,
      "m": "um pouco de maquiagem"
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
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Enfeitiça um Humanoide por até 1 minuto (SG Sabedoria).",
    "description": "Você emana magicamente um sentimento de amizade em relação a uma criatura à sua vista e no alcance da magia. O alvo deve ser bem-sucedido em uma salvaguarda de Sabedoria ou tem a condição Enfeitiçado pela duração da magia. O alvo é bem-sucedido automaticamente se não for um Humanoide, se você estiver utando contra ele ou se tiver conjurado esta magia nele nas últimas 24 horas. A magia encerra se o alvo sofrer dano ou se você realizar uma jogada de ataque, causar dano ou forçar alguém a realizar uma salvaguarda. Quando a magia termina, o alvo sabe que foi Enfeitiçado por você."
  },
  {
    "id": "amizade-animal",
    "name": "Amizade Animal",
    "level": 1,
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
    "ritual": false,
    "classIds": [
      "bardo",
      "druida",
      "guardiao"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Enfeitiça uma Fera por 24 horas (SG Sabedoria).",
    "description": "Escolha como alvo uma Fera à sua vista e no alcance da magia. O alvo deve ser bem-sucedido em uma salvaguarda de Sabedoria ou tem a condição Enfeitiçado pela duração da magia. Se você ou um de seus aliados causar dano ao alvo, a magia encerra.",
    "higherLevels": "Você pode escolher uma criatura adicional para cada círculo de espaço de magia acima de 1."
  },
  {
    "id": "ancora-planar",
    "name": "Âncora Planar",
    "level": 5,
    "school": "Abjuração",
    "castingTime": "1 hora",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true,
      "m": "joia no valor de 1.000 ou mais PO (consumida)"
    },
    "duration": "24 horas",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "clerigo",
      "druida",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Vincula um Celestial, Elemental, Feérico ou Ínfero ao seu serviço (SG Carisma).",
    "description": "Você tenta vincular um Celestial, um Elemental, um Feérico ou um Ínfero ao seu serviço. A criatura deve estar no alcance da magia durante todo o período de conuração. Normalmente, a criatura é primeiro invocada para o centro da versão invertida da magia Círculo Mágico para prendê-la enquanto esta magia é conjurada. Ao concluir a conjuração, o alvo deve ser bem-sucedido em uma salvaguarda de Carisma ou é obrigado a atendê-lo pela duração da magia. Se a criatura foi invocada ou criada por outra magia, a duração daquela magia é estendida para corresponder à duração desta magia.\n\nUma criatura vinculada deve obedecer aos seus comandos da melhor forma possível. Você pode ordenar que a criatura o acompanhe em uma aventura, proteja um local ou entregue uma mensagem. Se a criatura for Hostil, ela se esforça para distorcer seus comandos para atingir seus próprios objetivos. Se a criatura realizar completamente seus comandos antes que a magia termine, ela viaja até você para relatar esse fato se você estiver no mesmo plano de existência. Se você estiver em um plano diferente, ele retorna ao lugar onde você a vinculou e permanece lá até que a magia termine.",
    "higherLevels": "A duração aumenta com um espaço de magia 6º círculo (10 dias), 7º círculo (30 dias), 8º círculo (180 dias) e 9º círculo (366 dias)."
  },
  {
    "id": "animar-mortos",
    "name": "Animar Mortos",
    "level": 3,
    "school": "Necromancia",
    "castingTime": "1 minuto",
    "range": "3 m",
    "components": {
      "v": true,
      "s": true,
      "m": "gota de sangue, pedaço de carne e pitada de pó de osso"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "clerigo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Cria um Esqueleto ou Zumbi sob seu controle por 24 horas.",
    "description": "Escolha uma pilha de ossos (Esqueleto) ou cadáver (Zumbi) de Humanoide Médio ou Pequeno no alcance. Comande mentalmente com Ação Bônus até 18 m. Reconjurá-la reafirma controle sobre até 4 criaturas já animadas por mais 24h.",
    "higherLevels": "Anima ou reafirma controle sobre +2 criaturas por círculo acima de 3."
  },
  {
    "id": "animar-objetos",
    "name": "Animar Objetos",
    "level": 5,
    "school": "Transmutação",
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
      "bardo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Anima objetos não mágicos (quantidade = modif. de conjuração) como Constructos.",
    "description": "Objetos são animados ao seu comando. Escolha uma série de objetos não mágicos no alcance da magia que não estejam sendo usados ou carregados, não estejam fixados a uma superfície e não sejam Colossais. O número máximo de objetos é igual ao seu modificador de atributo de conjuração. Para este número, um tamanho Médio ou menor conta como um objeto, um alvo Grande conta como dois e um alvo Enorme conta como três. Cada alvo se anima, faz brotar pernas e se torna um Constructo que usa o bloco de estatísticas do Objeto Animado; esta criatura está sob seu controle até que a magia termine ou até que ela seja reduzida a 0 Pontos de Vida. Cada criatura que você anima com esta magia é uma aliada sua e de seus aliados. Em combate, ela compartilha a contagem de Iniciativa com você e tem o turno dela imediatamente após o seu. Até que a magia encerre, você pode executar uma Ação Bônus para comandar mentalmente qualquer criatura que tenha animado com essa magia se a criatura estiver a até 150 metros de você (se você controlar várias criaturas, pode comandar quaisquer delas ao mesmo tempo, emitindo o mesmo comando para cada uma). Se você não der nenhum comando, a criatura executa a ação Esquivar e se move apenas para evitar danos. Quando a criatura é reduzida a 0 Pontos de Vida, ela reverte para sua forma de objeto, e qualquer dano restante é transferido para essa forma.",
    "higherLevels": "O dano de Pancada da criatura aumenta em 1d4 (Médio ou menor), 1d6 (Grande) ou 1d12 (Enorme) para cada círculo de espaço de magia acima de 5."
  },
  {
    "id": "antipatia-simpatia",
    "name": "Antipatia/Simpatia",
    "level": 8,
    "school": "Encantamento",
    "castingTime": "1 hora",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true,
      "m": "uma mistura de vinagre e mel"
    },
    "duration": "10 dias",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "druida",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Atrai (Simpatia) ou repele (Antipatia) um tipo de criatura a 36 m.",
    "description": "Ao conjurar a magia, decida se ela cria antipatia ou simpatia, e escolha como alvo uma criatura ou objeto que seja Enorme ou menor. Em seguida, especifique um tipo de criatura, como dragões vermelhos, goblins ou vampiros. Uma criatura do tipo escolhido realiza uma salvaguarda de Sabedoria quando estiver a até 36 metros do alvo. Sua escolha entre antipatia ou simpatia determina o que acontece com uma criatura ao falhar nessa salvaguarda: Antipatia: A criatura tem a condição Amedrontado. A criatura Amedrontada deve usar o movimento nos turnos dela para se afastar o máximo possível do alvo, movendo-se pela rota mais segura. Simpatia: A criatura tem a condição Enfeitiçado. A criatura Enfeitiçada deve usar o movimento nos turnos dela para chegar o mais próximo possível do alvo, movendo-se pela rota mais segura. Se a criatura estiver a até 1,5 metro do alvo, a criatura não pode se afastar voluntariamente. Se o alvo causar dano à criatura Enfeitiçada, essa criatura deve realizar uma salvaguarda de Sabedoria para encerrar o efeito, conforme descrito abaixo. Encerrando o Efeito. Se a criatura Amedrontada ou Enfeitiçada terminar o turno a mais de 36 metros de distância do alvo, a criatura realiza uma salvaguarda de Sabedoria. Em caso de sucesso, a criatura não é mais afetada pelo alvo e fica imune a ele por 1 minuto, após o qual pode ser afetada novamente.\n\nAprimorar Atributo º Círculo, Transmutação (Bardo, Clérigo, Druida, Feiticeio, Guardião, Mago) empo de Conjuração: Ação lcance: Toque omponentes: V, S, M (pelo ou uma pena) uração: Concentração, até 1 hora Você toca uma criatura e escolhe Força, Destreza, Integência, Sabedoria ou Carisma. Pela duração da magia, alvo tem Vantagem nos testes de atributo usando o tributo escolhido."
  },
  {
    "id": "aprimorar-atributo",
    "name": "Aprimorar Atributo",
    "level": 2,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "pelo ou uma pena"
    },
    "duration": "Concentração, até 1 hora",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "clerigo",
      "druida",
      "feiticeiro",
      "guardiao",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Concede Vantagem em testes de atributo usando o atributo escolhido.",
    "description": "Você toca uma criatura e escolhe Força, Destreza, Inteigência, Sabedoria ou Carisma. Pela duração da magia, o alvo tem Vantagem nos testes de atributo usando o atributo escolhido.",
    "higherLevels": "Você pode escolher uma criatura adicional para cada círculo de espaço de magia acima de 2. Você pode escoher um atributo diferente para cada alvo."
  },
  {
    "id": "aprisionamento",
    "name": "Aprisionamento",
    "level": 9,
    "school": "Abjuração",
    "castingTime": "1 minuto",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true,
      "m": "estatueta do alvo no valor de 5.000 ou mais PO"
    },
    "duration": "Até ser dissipada",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bruxo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Aprisiona magicamente uma criatura (SG Sabedoria) com condição de libertação.",
    "description": "Você cria uma restrição mágica para conter uma criatura à sua vista e no alcance da magia. O alvo deve realizar uma salvaguarda de Sabedoria. Em caso de sucesso, o alvo não é afetado e fica imune a esta magia pelas próximas 24 horas. Se falhar, o alvo é aprisionado. Enquanto estiver aprisionado, o alvo não precisa respirar, comer ou beber e não envelhece. Magias de Adivinhação não podem localizar ou perceber o alvo, e ele não pode se teleportar. Até que a magia termine, o alvo também é afetado por um dos seguintes efeitos à sua escolha: Acorrentar. Correntes firmemente enraizadas ao chão prendem o alvo no lugar. O alvo tem a condição Contido e não pode ser movido de forma alguma. Contenção Reduzida. O alvo encolhe para 2,5 cm de altura e fica preso dentro de uma pedra preciosa indestrutível ou um objeto semelhante. A luz pode passar pela pedra preciosa (permitindo que o alvo veja o que há fora e outras criaturas de fora possam vê-lo), mas nada mais pode passar por qualquer meio. Enterrar. O alvo é enterrado sob a terra em um globo oco de força mágica que é grande o suficiente para contê-lo. Nada pode passar para dentro ou para fora do globo. Prisão Cercada. O alvo está preso em um semiplano e está protegido contra teleporte e viagens planares. O semiplano pode ser um labirinto, uma gaiola, uma torre ou algo semelhante à sua escolha. Torpor. O alvo está Inconsciente e não pode ser despertado. Encerrando a Magia. Ao conjurar a magia, você define uma situação que a encerrará. Essa situação pode ser tão simples ou elaborada quanto você desejar, mas o Mestre deve concordar que existe uma grande probabilidade de isso ocorrer na próxima década. A situação deve ser uma ação observável, como alguém fazendo uma oferenda específica no templo do seu deus, salvando seu verdadeiro amor ou derrotando um monstro específico. Dissipar Magia só pode encerrar a magia se for conjurada com um espaço de magia de 9º círculo, tendo como alvo a prisão ou o componente usado para criá-la."
  },
  {
    "id": "arca-secreta-de-leomund",
    "name": "Arca Secreta de Leomund",
    "level": 4,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "baú de 5.000+ PO e réplica de 50+ PO"
    },
    "duration": "Até ser dissipada",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Esconde um baú de 340 L no Plano Etéreo, invocável com a réplica.",
    "description": "Você esconde um baú e todo o seu conteúdo no Plano Etéreo. Você deve tocar no baú e na réplica em miniatura que servem como componentes Materiais para a magia. O baú pode armazenar até 340 litros de material não vivo (1 m por 60 cm por 60 cm). Enquanto o baú permanecer no Plano Etéreo, você pode executar uma ação Usar Magia e tocar na réplica para recuperar o baú. Ele aparece em um espaço desocupado no chão a até 1,5 metro de você. Você pode enviar o baú de volta ao Plano Etéreo como uma ação Usar Magia para tocar o baú e a réplica. Após 60 dias, há uma chance cumulativa de 5% no final de cada dia de que a magia encerre. A magia também se encerra se você conjurá-la novamente ou se a réplica Minúscula for destruída. Se a magia encerrar e o baú maior estiver no Plano Etéreo, o baú permanece lá para você ou outra pessoa encontrar."
  },
  {
    "id": "arma-elemental",
    "name": "Arma Elemental",
    "level": 3,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 1 hora",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "druida",
      "guardiao",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Arma não mágica torna-se +1 com +1d4 de dano elemental.",
    "description": "Uma arma não-mágica que você toca se torna uma arma mágica. Escolha um dos seguintes tipos de dano: Ácido, Elétrico, Gélido, Ígneo ou Trovejante. Pela duração da magia, a arma tem um bônus de +1 para jogadas de ataque e causa 1d4 pontos de dano adicional do tipo escolhido quando atinge.",
    "higherLevels": "Círculo 5–6: +2 e +2d4. Círculo 7+: +3 e +3d4."
  },
  {
    "id": "arma-espiritual",
    "name": "Arma Espiritual",
    "level": 2,
    "school": "Evocação",
    "castingTime": "Ação Bônus",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "clerigo"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Energia espectral causa 1d8 + modif. de conjuração de dano Energético.",
    "description": "Você cria uma energia espectral flutuante que se assemelha a uma arma à sua escolha e permanece pela duração da magia. A energia aparece no alcance da magia em um espaço à sua escolha, e você pode realizar imediatamente um ataque mágico corpo a corpo contra uma criatura a até 1,5 metro dela. Em caso de acerto, o alvo sofre 1d8 pontos de dano Energético mais o seu modificador de atributo de conjuração. Como uma Ação Bônus em seus turnos posteriores, você pode mover a energia até 6 metros e repetir o ataque contra uma criatura a até 1,5 metro dela.",
    "higherLevels": "O dano aumenta em 1d8 para cada círculo de espaço de magia acima de 2."
  },
  {
    "id": "arma-magica",
    "name": "Arma Mágica",
    "level": 2,
    "school": "Transmutação",
    "castingTime": "Ação Bônus",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "1 hora",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "feiticeiro",
      "guardiao",
      "mago",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Arma não mágica recebe bônus de +1 em ataque e dano.",
    "description": "Você toca uma arma não-mágica. Até que a magia encerre, essa arma se torna uma arma mágica com bônus de +1 para jogadas de ataque e dano. A magia encerra se você a conjurar novamente.",
    "higherLevels": "O bônus aumenta para +2 com um espaço de magia de 3º–5º círculo. O bônus aumenta para +3 com um espaço de magia de 6º círculo ou superior."
  },
  {
    "id": "armadura-arcana",
    "name": "Armadura Arcana",
    "level": 1,
    "school": "Abjuração",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "um pedaço de couro curtido"
    },
    "duration": "8 horas",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "CA base torna-se 13 + Destreza em alvo sem armadura.",
    "description": "Você toca uma criatura voluntária que não está usando armadura. Até que a magia termine, a CA base do alvo se torna 13 mais o modificador de Destreza dele. A magia se encerra se o alvo vestir uma armadura."
  },
  {
    "id": "armadura-de-agathys",
    "name": "Armadura de Agathys",
    "level": 1,
    "school": "Abjuração",
    "castingTime": "Ação Bônus",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "um caco de vidro azul"
    },
    "duration": "1 hora",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bruxo"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "+5 PV temporários e causa 5 de dano Gélido a atacantes corpo a corpo.",
    "description": "Um frio mágico protetor envolve você. Você recebe 5 Pontos de Vida Temporários. Se uma criatura acertar você com uma jogada de ataque corpo a corpo antes que a magia termine, a criatura sofre 5 pontos de dano Gélido. A magia encerra se você não tiver Pontos de Vida Temporários.",
    "higherLevels": "PV Temporários e dano Gélido aumentam em +5 por círculo acima de 1."
  },
  {
    "id": "arrombar",
    "name": "Arrombar",
    "level": 2,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Destranca uma fechadura ou suprime Tranca Arcana por 10 min (estrondo a 90 m).",
    "description": "Escolha um objeto à sua vista e no alcance da magia. O objeto pode ser uma porta, uma caixa, um baú, um con- Um Golias Clérigo conjura Arma Espiritual em batalha contra um Tríbulo Brutal. unto de grilhões, um cadeado ou outro objeto que conteha um meio mundano ou mágico que impeça o acesso. Um alvo mantido fechado por uma fechadura munana ou que está preso ou barrado fica destrancado, esemperrado ou desobstruído. Se o objeto tiver várias echaduras, apenas uma delas é destrancada. Se o alvo for mantido fechado por Tranca Arcana, ssa magia é suprimida por 10 minutos, durante os uais o alvo pode ser aberto e fechado. Ao conjurar a magia, um estrondo, audível a até 90 metros de distância, emana do alvo.\n\nArte Druídica ruque de Transmutação (Druida) ussurrando para os espíritos da natureza, você cria m dos seguintes efeitos no alcance da magia. Brincar com Fogo. Você acende ou apaga uma vela, ma tocha ou uma fogueira. Efeito Sensorial. Você cria um efeito sensorial inofenvo, como folhas caindo, fadas dançantes espectrais, ma brisa suave, o som de um animal ou o leve odor de ambá. O efeito deve caber em um Cubo de 1,5 metro e lados. empo de Conjuração: Ação lcance: 9 metros omponentes: V, S uração: Instantânea Um sprite conjura Arte Druídica para fazer as flores florescerem.\n\nFlorescimento. Você instantaneamente faz uma flor desabrochar, uma vagem se abrir ou um botão de folh se abrir. Sensor Climático. Você cria um efeito sensorial minú culo e inofensivo que prevê qual será o clima no local onde você está pelas próximas 24 horas. O efeito pode se manifestar como uma esfera dourada para céu claro uma nuvem para chuva, flocos de neve caindo para ne e assim por diante. Esse efeito persiste por 1 rodada."
  },
  {
    "id": "arte-druidica",
    "name": "Arte Druídica",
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
      "druida"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Truque natural: acende/apaga chamas, floresce plantas, efeito sensorial ou prevê clima.",
    "description": "Um sprite conjura Arte Druídica para fazer as flores florescerem.\n\nFlorescimento. Você instantaneamente faz uma flor desabrochar, uma vagem se abrir ou um botão de folha se abrir. Sensor Climático. Você cria um efeito sensorial minúsculo e inofensivo que prevê qual será o clima no local onde você está pelas próximas 24 horas. O efeito pode se manifestar como uma esfera dourada para céu claro, uma nuvem para chuva, flocos de neve caindo para neve e assim por diante. Esse efeito persiste por 1 rodada."
  },
  {
    "id": "assassino-fantasmagorico",
    "name": "Assassino Fantasmagórico",
    "level": 4,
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
      "bardo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "4d10 dano Psíquico e Desvantagem em testes/ataques (SG Sabedoria).",
    "description": "Você entra nos pesadelos de uma criatura à sua vista e no alcance da magia e cria uma ilusão dos medos mais profundos dela, visíveis apenas para essa criatura. O alvo realiza uma salvaguarda de Sabedoria. Se falhar, o alvo sofre 4d10 pontos de dano Psíquico e tem Desvantagem em testes de atributo e jogadas de ataque pela duração da magia. Em caso de sucesso, o alvo sofre metade do dano e a magia encerra. Pela duração da magia, o alvo realiza uma salvaguarda de Sabedoria no final de cada um dos turnos dele. Se falhar, sofre dano Psíquico novamente. Em caso de sucesso, a magia encerra.",
    "higherLevels": "O dano aumenta em 1d10 para cada círculo de espaço de magia acima de 4."
  },
  {
    "id": "augurio",
    "name": "Augúrio",
    "level": 2,
    "school": "Adivinhação",
    "castingTime": "1 minuto",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "varetas, ossos ou cartas marcados (25+ PO)"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": true,
    "classIds": [
      "clerigo",
      "druida",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Recebe presságio sobre o resultado de uma ação nos próximos 30 min.",
    "description": "O Mestre escolhe: Prosperidade (bons), Infortúnio (maus), Prosperidade e Infortúnio (ambos) ou Nada. Conjurar mais de uma vez por Descanso Longo tem 25% cumulativo de não obter resposta."
  },
  {
    "id": "aumentar-reduzir",
    "name": "Aumentar/Reduzir",
    "level": 2,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true,
      "m": "uma pitada de ferro em pó"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "druida",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Aumenta (+1d4 dano, Vantagem FOR) ou reduz (−1d4 dano, Desvantagem FOR) uma categoria.",
    "description": "Pela duração da magia, você amplia ou reduz uma criatura, ou objeto, à sua vista e no alcance da magia (veja o efeito escolhido abaixo). Um objeto à vista não deve ser usado nem transportado. Se o alvo for uma criatura involuntária, ele pode realizar uma salvaguarda de Constituição. Em caso de sucesso, a magia não surte efeito. Tudo o que uma criatura estiver usando e carregando muda de tamanho com ela. Qualquer item que cair retorna ao tamanho normal de uma só vez. Uma arma ou munição arremessada retorna ao tamanho normal imediatamente após atingir ou errar um alvo. Aumentar. O tamanho do alvo aumenta em uma categoria — de Médio para Grande, por exemplo. O alvo também tem Vantagem em testes de Força e salvaguardas de Força. Os ataques do alvo com suas armas ampliadas ou Ataques Desarmados causam 1d4 pontos de dano adicionais em caso de acerto. Reduzir. O tamanho do alvo diminui em uma categoria — de Médio para Pequeno, por exemplo. O alvo também tem Desvantagem em testes de Força e salvaguardas de Força. Os ataques do alvo com suas armas reduzidas ou Ataques Desarmados causam 1d4 pontos de dano a menos em caso de acerto (isso não pode reduzir o dano abaixo de 1)."
  },
  {
    "id": "aura-de-pureza",
    "name": "Aura de Pureza",
    "level": 4,
    "school": "Abjuração",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "clerigo",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Emanação 9 m: Resistência a Venenoso e Vantagem contra diversas condições.",
    "description": "Uma aura irradia de você em uma Emanação de 9 metros pela duração da magia. Enquanto estiver na aura, você e seus aliados têm Resistência a dano Venenoso e Vantagem nas salvaguardas para evitar ou encerrar efeitos que incluem a condição Amedrontado, Atordoado, Cego, Enfeitiçado, Envenenado, Paralisado ou Surdo."
  },
  {
    "id": "aura-de-vida",
    "name": "Aura de Vida",
    "level": 4,
    "school": "Abjuração",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "clerigo",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Emanação 9 m: Resistência Necrótico, PV máx. protegido e recupera 1 PV se caído.",
    "description": "Uma aura irradia de você em uma Emanação de 9 metros pela duração da magia. Enquanto estiver na aura, você e seus aliados têm Resistência a Dano Necrótico, e seus Pontos de Vida máximos não podem ser reduzidos. Se um aliado com 0 Pontos de Vida começar o turno na aura, esse aliado recupera 1 Ponto de Vida."
  },
  {
    "id": "aura-de-vitalidade",
    "name": "Aura de Vitalidade",
    "level": 3,
    "school": "Abjuração",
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
      "clerigo",
      "druida",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Emanação 9 m: cura 2d6 PV em uma criatura por turno.",
    "description": "Uma aura irradia de você em uma Emanação de 9 metros pela duração da magia. Quando você cria a aura e no início de cada um dos seus turnos enquanto ela persiste, você pode restaurar 2d6 Pontos de Vida em uma criatura dentro dela."
  },
  {
    "id": "aura-magica-de-nystul",
    "name": "Aura Mágica de Nystul",
    "level": 2,
    "school": "Ilusão",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "um pequeno quadrado de seda"
    },
    "duration": "24 horas",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Disfarça aura mágica de objeto ou tipo de criatura para detecções.",
    "description": "Com um toque, você coloca uma ilusão em uma criatura voluntária ou em um objeto que não esteja sendo usado ou carregado. Uma criatura adquire o efeito Máscara descrito abaixo, e um objeto adquire o efeito Falsa Aura descrito abaixo. O efeito permanece pela duração da magia. Se você conjurar a magia na mesma criatura ou objeto todos os dias por 30 dias, a ilusão dura até ser dissipada.\n\nFalsa Aura (Objeto). Você muda a forma como o alvo parece para magias e efeitos mágicos que detectam uras mágicas, como Detectar Magia. Você pode realizar m objeto não mágico parecer mágico, realizar um em mágico parecer não mágico ou alterar a aura do bjeto para parecer pertencer a uma escola de magia ue você escolher. Máscara (Criatura). Escolha um tipo de criatura iferente do tipo real do alvo. Magias e outros efeitos mágicos tratam o alvo como se fosse uma criatura do po escolhido.\n\nAura Sagrada º Círculo, Abjuração (Clérigo) empo de Conjuração: Ação lcance: Pessoal omponentes: V, S, M (um relicário no valor de 1.000 ou mais PO) uração: Concentração, até 1 minuto ela duração, você emite uma aura em uma Emanação e 9 metros. Enquanto estão dentro da aura, criaturas sua escolha têm Vantagem em todas as salvaguardas, nquanto as outras têm Desvantagem nas jogadas e ataque contra elas. Além disso, se um Ínfero ou m Morto-Vivo atinge uma criatura afetada em uma ogada de ataque corpo a corpo, o atacante deve ser em-sucedido em uma salvaguarda de Constituição ou ca Cego até o final do próximo turno dele.\n\nAuxílio º Círculo, Abjuração (Bardo, Clérigo, Druida, Guardião, aladino) empo de Conjuração: Ação lcance: 9 metros omponentes: V, S, M (uma tira de pano branco) uração: 8 horas scolha até três criaturas no alcance da magia. Os ontos de Vida máximos e os Pontos de Vida atuais de ada alvo aumentam em 5 pela duração da magia."
  },
  {
    "id": "aura-sagrada",
    "name": "Aura Sagrada",
    "level": 8,
    "school": "Abjuração",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "um relicário no valor de 1.000 ou mais PO"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "clerigo"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Emanação 9 m: Vantagem em todas SG e atacantes têm Desvantagem.",
    "description": "Pela duração, você emite uma aura em uma Emanação de 9 metros. Enquanto estão dentro da aura, criaturas à sua escolha têm Vantagem em todas as salvaguardas, enquanto as outras têm Desvantagem nas jogadas de ataque contra elas. Além disso, se um Ínfero ou um Morto-Vivo atinge uma criatura afetada em uma ogada de ataque corpo a corpo, o atacante deve ser bem-sucedido em uma salvaguarda de Constituição ou fica Cego até o final do próximo turno dele."
  },
  {
    "id": "auxilio",
    "name": "Auxílio",
    "level": 2,
    "school": "Abjuração",
    "castingTime": "Ação",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true,
      "m": "uma tira de pano branco"
    },
    "duration": "8 horas",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "clerigo",
      "druida",
      "guardiao",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Até 3 criaturas ganham +5 em PV máximos e atuais por 8 h.",
    "description": "Escolha até três criaturas no alcance da magia. Os Pontos de Vida máximos e os Pontos de Vida atuais de cada alvo aumentam em 5 pela duração da magia.",
    "higherLevels": "Os Pontos de Vida de cada alvo aumentam em 5 para cada círculo de espaço de magia acima de 2."
  },
  {
    "id": "badalar-funebre",
    "name": "Badalar Fúnebre",
    "level": 0,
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
      "bruxo",
      "clerigo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "SG Sabedoria ou 1d8 dano Necrótico (1d12 se alvo estiver ferido).",
    "description": "Você aponta para uma criatura à sua vista e no alcance da magia, então um único toque de um badalar doloroso é audível a até 3 metros do alvo. O alvo deve ser bem-sucedido em uma salvaguarda de Sabedoria ou sofre 1d8 pontos de dano Necrótico. Caso o alvo tenha perdido algum de seus Pontos de Vida, em vez de 1d8, ele sofre 1d12 pontos de dano Necrótico.",
    "higherLevels": "O dano aumenta em um dado quando você atinge os níveis 5 (2d8 ou 2d12), 11 (3d8 ou 3d12) e 17 (4d8 ou 4d12)."
  },
  {
    "id": "banimento",
    "name": "Banimento",
    "level": 4,
    "school": "Abjuração",
    "castingTime": "Ação",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um pentagrama"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bruxo",
      "clerigo",
      "feiticeiro",
      "mago",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Expulsa uma criatura para um semiplano ou para seu plano de origem (SG Carisma).",
    "description": "Uma criatura à sua vista e no alcance da magia deve ser bem-sucedida em uma salvaguarda de Carisma ou é transportada para um semiplano inofensivo pela duração da magia. Enquanto estiver lá, o alvo tem a condição Incapacitado. Quando a magia encerra, o alvo reaparece no espaço que deixou ou no espaço desocupado mais próximo, se o primeiro espaço estiver ocupado. Se o alvo for uma Aberração, Celestial, Elemental, Feérico ou Ínfero, o alvo não retorna se a magia durar 1 minuto. Em vez disso, o alvo é transportado para um local aleatório em um plano (à escolha do Mestre) associado ao tipo da criatura.",
    "higherLevels": "Você pode escolher uma criatura adicional para cada círculo de espaço de magia acima de 4."
  },
  {
    "id": "banquete-de-herois",
    "name": "Banquete de Heróis",
    "level": 6,
    "school": "Invocação",
    "castingTime": "10 minutos",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "tigela com gemas de 1.000+ PO (consumida)"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "clerigo",
      "druida"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Para até 12 criaturas: +2d10 PV máx., Resist. Venenoso, Imun. Amedrontado/Envenenado.",
    "description": "Você conjura um banquete que aparece em uma superfície em um Cubo desocupado de 3 metros de lado próximo a você. O banquete leva 1 hora para ser consumido e desaparece no final dessa duração, e os efeitos benéficos não aparecem até que essa hora passe. Até doze criaturas podem participar do banquete. Uma criatura que partilha do banquete recebe vários benefícios, que duram 24 horas. A criatura tem Resistência a dano Venenoso e Imunidade às condições Amedrontado e Envenenado. Seus Pontos de Vida máximos também aumentam em 2d10 e recebe o mesmo valor de Pontos de Vida."
  },
  {
    "id": "barreira-de-laminas",
    "name": "Barreira de Lâminas",
    "level": 6,
    "school": "Evocação",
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
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Muralha de lâminas: Cobertura 3/4, Terreno Difícil e 6d10 Energético (SG DES).",
    "description": "Você cria uma barreira de lâminas rodopiantes formadas de energia mágica. A barreira aparece no alcance da magia e permanece pela duração. Você cria uma barreira reta de até 30 metros de comprimento, 6 metros de altura e 1,5 metro de espessura, ou uma barreira circular de até 18 metros de diâmetro, 6 metros de altura e 1,5 metro de espessura. A barreira oferece Cobertura de Três Quartos e seu espaço é considerado Terreno Difícil. Qualquer criatura no espaço da barreira realiza uma salvaguarda de Destreza, sofrendo 6d10 pontos de dano Energético se falhar, ou metade desse dano em caso de sucesso. Uma criatura também realiza essa salvaguarda se entrar no espaço da barreira ou terminar seu turno lá. Uma criatura realiza essa salvaguarda apenas uma vez por turno."
  },
  {
    "id": "bencao",
    "name": "Bênção",
    "level": 1,
    "school": "Encantamento",
    "castingTime": "Ação",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true,
      "m": "Símbolo Sagrado de 5 ou mais PO"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "clerigo",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Até 3 criaturas somam 1d4 em jogadas de ataque e salvaguardas.",
    "description": "Você abençoa até três criaturas no alcance da magia. Sempre que um alvo realiza uma jogada de ataque ou uma salvaguarda antes que a magia termine, o alvo adiciona 1d4 à jogada de ataque ou salvaguarda.",
    "higherLevels": "Você pode escolher uma criatura adicional para cada círculo de espaço de magia acima de 1.\n\nQuando tal circunstância ocorrer, uma boca encantada aparece no objeto e recita a mensagem com a sua voz e no mesmo volume que você falou. Se o objeto escolhido tiver uma boca ou algo que se assemelhe (por exemplo, a boca de uma estátua), a boca encantada se sobrepõe para parecer que as palavras saem da boca do próprio objeto. Ao conjurar a magia, você determina se ela se encerra após entregar a mensagem ou se permanece para repetir o conteúdo sempre que a circunstância de disparo ocorrer. A circunstância de disparo pode ser tão abrangente ou específica quanto você quiser, mas deve ser baseada em condições visuais ou auditivas que ocorram a até 9 metros do objeto. Por exemplo, você pode instruir a boca a falar sempre que uma criatura se aproxime a até 9 metros do objeto, ou quando um sino de prata soar a até 9 metros de distância do objeto."
  },
  {
    "id": "boca-encantada",
    "name": "Boca Encantada",
    "level": 2,
    "school": "Ilusão",
    "castingTime": "1 minuto",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true,
      "m": "poeira de jade de 10+ PO (consumida)"
    },
    "duration": "Até ser dissipada",
    "concentration": false,
    "ritual": true,
    "classIds": [
      "bardo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Implantar mensagem de até 25 palavras acionada por gatilho visual/auditivo.",
    "description": "Você implanta uma mensagem em um objeto que esteja no alcance da magia. Essa mensagem é revelada quando uma circunstância de disparo ocorrer. Escolha um objeto à sua vista e que não esteja sendo usado ou carregado por outra criatura. Fale, então, a mensagem, que deve possuir 25 palavras ou menos, embora ela possa ser emitida ao longo de um período de até 10 minutos. Por fim, determine a circunstância de disparo para magia revelar a mensagem.\n\nQuando tal circunstância ocorrer, uma boca encanada aparece no objeto e recita a mensagem com a sua oz e no mesmo volume que você falou. Se o objeto scolhido tiver uma boca ou algo que se assemelhe (por xemplo, a boca de uma estátua), a boca encantada se obrepõe para parecer que as palavras saem da boca do róprio objeto. Ao conjurar a magia, você determina se la se encerra após entregar a mensagem ou se permaece para repetir o conteúdo sempre que a circunstânia de disparo ocorrer. A circunstância de disparo pode ser tão abrangente u específica quanto você quiser, mas deve ser baseada m condições visuais ou auditivas que ocorram a até metros do objeto. Por exemplo, você pode instruir a oca a falar sempre que uma criatura se aproxime a até metros do objeto, ou quando um sino de prata soar a té 9 metros de distância do objeto.\n\nBola de Fogo º Círculo, Evocação (Feiticeiro, Mago) empo de Conjuração: Ação lcance: 45 metros omponentes: V, S, M (uma bola de guano de morcego e enxofre) uração: Instantânea Uma faixa brilhante emerge de você até um ponto à ua escolha no alcance da magia e, em seguida, desarocha com um estrondo baixo em uma explosão de ogo. Cada criatura em uma Esfera de 6 metros de aio centrada nesse ponto realiza uma salvaguarda de Destreza, sofrendo 8d6 pontos de dano Ígneo se falhar, u metade desse dano em caso de sucesso. Objetos inflamáveis na área que não estão sendo sados ou carregados entram em combustão."
  },
  {
    "id": "bola-de-fogo",
    "name": "Bola de Fogo",
    "level": 3,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "45 m",
    "components": {
      "v": true,
      "s": true,
      "m": "uma bola de guano de morcego e enxofre"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Esfera 6 m: 8d6 dano Ígneo (SG DES metade).",
    "description": "Uma faixa brilhante emerge de você até um ponto à sua escolha no alcance da magia e, em seguida, desabrocha com um estrondo baixo em uma explosão de fogo. Cada criatura em uma Esfera de 6 metros de raio centrada nesse ponto realiza uma salvaguarda de Destreza, sofrendo 8d6 pontos de dano Ígneo se falhar, ou metade desse dano em caso de sucesso. Objetos inflamáveis na área que não estão sendo usados ou carregados entram em combustão.",
    "higherLevels": "O dano aumenta em 1d6 para cada círculo de espaço de magia acima de 3."
  },
  {
    "id": "bola-de-fogo-adiavel",
    "name": "Bola de Fogo Adiável",
    "level": 7,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "45 m",
    "components": {
      "v": true,
      "s": true,
      "m": "uma bola de guano de morcego e enxofre"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Grânulo que acumula dano: base 12d6 + 1d6/turno (Esfera 6 m, SG DES).",
    "description": "Um feixe de luz amarela dispara de você, depois se condensa em um ponto escolhido no alcance da magia como um grânulo brilhante pela duração da magia. Quando a magia termina, o grânulo explode, e cada criatura em uma Esfera de 6 metros de raio centrada nesse ponto realiza uma salvaguarda de Destreza. Se falhar, uma criatura sofre dano Ígneo igual ao dano total acumulado, ou metade desse dano em caso de sucesso. O dano base da magia é 12d6, e o dano aumenta em 1d6 sempre que seu turno termina e a magia não se encerra. resolução de problema da magia Bola de Fogo.\n\nSe uma criatura tocar o grânulo brilhante antes da magia terminar, ela realiza uma salvaguarda de Destreza. Se falhar, a magia se encerra, fazendo com que o grânulo exploda. Em caso de sucesso, a criatura pode arremessar o grânulo até 12 metros. Se o arremesso atingir o espaço de uma criatura ou colidir com um objeto sólido, a magia se encerra e o grânulo explode. Quando o grânulo explode, objetos inflamáveis na explosão que não estão sendo usados ou carregados entram em combustão.",
    "higherLevels": "O dano base aumenta em 1d6 pontos para cada círculo de espaço de magia acima de 7."
  },
  {
    "id": "bolha-acida",
    "name": "Bolha Ácida",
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
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Esfera 1,5 m: SG Destreza ou 1d6 dano Ácido.",
    "description": "Você cria uma bolha ácida em um ponto no alcance da magia, onde ela explode em uma Esfera de 1,5 metro de raio. Cada criatura nessa Esfera deve ser bem-sucedida em uma salvaguarda de Destreza ou sofre 1d6 pontos de dano Ácido.",
    "higherLevels": "O dano aumenta em 1d6 quando você atinge os níveis 5 (2d6), 11 (3d6) e 17 (4d6)."
  },
  {
    "id": "bom-fruto",
    "name": "Bom Fruto",
    "level": 1,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "um ramo de visco"
    },
    "duration": "24 horas",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "druida",
      "guardiao"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Cria 10 frutos mágicos (Ação Bônus: 1 PV + alimento por 1 dia).",
    "description": "Dez frutos aparecem em sua mão e são infundidos magicamente pela duração da magia. Uma criatura pode executar uma Ação Bônus para comer um fruto. Comer um fruto restaura 1 Ponto de Vida e fornece alimento suficiente para sustentar uma criatura por um dia. Frutos não comidos desaparecem quando a magia termina."
  },
  {
    "id": "bordao-mistico",
    "name": "Bordão Místico",
    "level": 0,
    "school": "Transmutação",
    "castingTime": "Ação Bônus",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "um ramo de visco"
    },
    "duration": "1 minuto",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "druida"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Cajado/Clava usa atributo de conjuração e causa d8 Energético ou normal.",
    "description": "Um Cajado ou Clava que você está segurando é imbuído com o poder da natureza. Pela duração da magia, você pode usar seu atributo de conjuração em vez de Força para as jogadas de ataque e dano de ataques corpo a corpo com essa arma, e o dado de dano da arma se torna um d8. Se o ataque causar dano, ele pode ser de dano Energético ou do tipo de dano normal da arma (à sua escolha).\n\nUm Golias Agathys e inimigos d A magia encerra se você a conjurar novamente ou se soltar a arma.",
    "higherLevels": "O dado de dano muda quando você atinge os níveis 5 (1d10), 11 (1d12) e 17 (2d6)."
  },
  {
    "id": "bracos-de-hadar",
    "name": "Braços de Hadar",
    "level": 1,
    "school": "Invocação",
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
      "bruxo"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Emanação 3 m: SG FOR ou 2d6 Necrótico e sem Reações.",
    "description": "Clamando por Hadar, você faz com que tentáculos irrompam em você. Cada criatura em uma Emanação de 3 metros originada em você realiza uma salvaguarda de Força. Se falhar, um alvo sofre 2d6 pontos de dano Necrótico e não pode executar Reações até o início do próximo turno dele. Em caso de sucesso, um alvo sofre apenas metade do dano.",
    "higherLevels": "O dano aumenta em 1d6 pontos para cada círculo de espaço de magia acima de 1."
  },
  {
    "id": "caldeirao-borbulhante-de-tasha",
    "name": "Caldeirão Borbulhante de Tasha",
    "level": 6,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "1,5 m",
    "components": {
      "v": true,
      "s": true,
      "m": "colher dourada de 500+ PO"
    },
    "duration": "10 minutos",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bruxo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Cria um caldeirão que fornece poções Comuns ou Incomuns.",
    "description": "Você conjura um caldeirão com pés de garra cheio de líquido borbulhante. O caldeirão aparece em um espaço desocupado no chão a até 1,5 metro de você e permanece pela duração da magia. O caldeirão não pode ser movido e desaparece quando a magia termina, junto com o líquido borbulhante dentro dele. O líquido no caldeirão copia as propriedades de uma poção Comum ou Incomum à sua escolha (como uma Poção de Cura). Como uma Ação Bônus, você ou um aliado pode alcançar o caldeirão e retirar dele uma poção desse tipo. A poção está contida em um frasco que desaparece quando a poção é consumida. O caldeirão pode produzir um número dessas poções igual ao seu modificador de atributo de conjuração (mínimo 1). Quando a última dessas poções é retirada do caldeirão, o caldeirão desaparece e a magia termina. Poções obtidas do caldeirão que não são consumidas desaparecem quando você conjura esta magia novamente.",
    "higherLevels": "O dado de dano muda quando você atinge os níveis 5 (1d10), 11 (1d12) e 17 (2d6)."
  },
  {
    "id": "caminhar-no-vento",
    "name": "Caminhar no Vento",
    "level": 6,
    "school": "Transmutação",
    "castingTime": "1 minuto",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true,
      "m": "uma vela"
    },
    "duration": "8 horas",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "druida"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Você e até 10 aliados assumem forma de nuvem (Voo 90 m, Resistência física).",
    "description": "Você e até dez criaturas voluntárias à sua escolha no alcance da magia assumem formas gasosas pela duração da magia, aparecendo como fiapos de nuvem Enquanto estiver nesta forma de nuvem, um alvo tem um Deslocamento de Voo de 90 metros e pode pairar tem Imunidade à condição Caído; e tem Resistência a dano Contundente, Cortante e Perfurante. As únicas ações que um alvo pode executar nesta forma são a ação Correr ou Usar Magia para começar a reverter à sua forma normal. Reverter leva 1 minuto, durante o qual o alvo tem a condição Atordoado. Até que a mag termine, o alvo pode voltar à forma de nuvem, o que também requer uma ação Usar Magia seguida de uma transformação de 1 minuto. Se um alvo estiver em forma de nuvem e voando quando o efeito terminar, ele desce 18 metros por rod da por 1 minuto até pousar, o que faz com segurança. Se não conseguir pousar após 1 minuto, ele cai pela distância restante.\n\nA lendária bruxa Tasha usa sua magia, o Caldeirão Borbulhante de Tasha, para produzir uma poção mágica."
  },
  {
    "id": "caminhar-sobre-as-aguas",
    "name": "Caminhar Sobre as Águas",
    "level": 3,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um pedaço de cortiça"
    },
    "duration": "1 hora",
    "concentration": false,
    "ritual": true,
    "classIds": [
      "clerigo",
      "druida",
      "feiticeiro",
      "guardiao"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Até 10 criaturas caminham sobre qualquer superfície líquida.",
    "description": "Esta magia concede a capacidade de se mover através de qualquer superfície líquida — como ácido, água, areia movediça, lama, lava ou neve — como se fosse um solo sólido inofensivo (criaturas que cruzam a lava derretida ainda podem sofrer dano devido ao calor). Até dez criaturas voluntárias à sua escolha no alcance da magia recebem essa habilidade pela duração da magia. Um alvo afetado deve executar uma Ação Bônus para passar da superfície do líquido para dentro dele e vice-versa, mas, se o alvo cair no líquido, ele atravessa a superfície e entra no líquido abaixo."
  },
  {
    "id": "campo-antimagia",
    "name": "Campo Antimagia",
    "level": 8,
    "school": "Abjuração",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "raspas de ferro"
    },
    "duration": "Concentração, até 1 hora",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "clerigo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Emanação 3 m onde magias e itens mágicos ficam suprimidos.",
    "description": "Uma aura de antimagia envolve você em uma Emanação de 3 metros. Ninguém pode conjurar magias, executar a ação Usar Magia ou criar outros efeitos mágicos dentro da aura, e esses efeitos não podem ter como alvo ou afetar qualquer coisa dentro dela. As propriedades mágicas dos itens mágicos não funcionam dentro da aura ou em qualquer coisa dentro dela. Áreas de efeito criadas por magias ou outros efeitos mágicos não podem se estender para dentro da aura, e ninguém pode se teleportar para dentro ou para fora dela ou usar viagens planares para lá. Os portais se fecham temporariamente enquanto estão na aura. Magias em andamento, exceto aquelas conjuradas por um Artefato ou por uma divindade, são suprimidas na área. Enquanto um efeito é suprimido, ele não funciona, mas o tempo que ele gasta suprimido conta para sua duração Dissipar Magia não tem efeito sobre a aura, e as auras criadas por diferentes magias de Campo Antimagia não se anulam."
  },
  {
    "id": "cao-fiel-de-mordenkainen",
    "name": "Cão Fiel de Mordenkainen",
    "level": 4,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um apito de prata"
    },
    "duration": "8 horas",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Cão de guarda invisível (Visão Verdadeira 9 m) que morde por 4d8 Energético.",
    "description": "Você conjura um cão de guarda fantasmagórico em um espaço desocupado à sua vista e no alcance da magia. O cão permanece pela duração magia ou até que vocês dois estejam separados por mais de 90 metros. Ninguém além de você pode ver o cão, e ele é intangível e invulnerável. Quando uma criatura de tamanho Pequeno ou maior se aproxima a 9 metros dele sem antes falar a senha que você especificou ao conjurar essa magia, o cão começa a latir alto. O cão possui Visão Verdadeira com alcance de 9 metros. No início de cada um dos seus turnos, o cão tenta morder um inimigo a até 1,5 metro dele. Esse inimigo deve ser bem-sucedido em uma salvaguarda de Destreza ou sofre 4d8 pontos de dano Energético. Nos seus turnos subsequentes, você pode executar uma ação Usar Magia para mover o cão até 9 metros."
  },
  {
    "id": "carcere-de-energia",
    "name": "Cárcere de Energia",
    "level": 7,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "30 m",
    "components": {
      "v": true,
      "s": true,
      "m": "rubi em pó de 1.500+ PO (consumido)"
    },
    "duration": "Concentração, até 1 hora",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Prisão invisível de força (jaula 6 m ou caixa 3 m), imune a Dissipar Magia.",
    "description": "Uma prisão imóvel, invisível e em forma de Cubo composta de força energética surge em torno de uma área à sua escolha no alcance da magia. A prisão pode ser uma jaula ou uma caixa sólida, à sua escolha.\n\nUma prisão na forma de uma jaula pode ter até 6 meros de lado e é formada com barras de 1,5 centímetro e diâmetro com espaços de 1,5 centímetro entre elas. Uma prisão na forma de caixa pode ter até 3 metros de ado, criando uma barreira sólida que impede que qualuer matéria passe por ela e bloqueia quaisquer magias onjuradas para dentro ou para fora da área. Ao conjurar a magia, qualquer criatura que esteja ompletamente na área da jaula fica presa. Criaturas penas parcialmente dentro da área, ou aquelas granes demais para caber dentro dela, são empurradas ara longe do centro da área até que estejam completamente fora dela. Uma criatura na jaula não pode deixá-la por meios ão mágicos. Se a criatura tentar usar teleporte ou iagem interplanar para sair, ela deve primeiro realizar ma salvaguarda de Carisma. Em caso de sucesso, a riatura pode usar essa magia para sair da jaula. Se alhar, a criatura não sai da jaula e desperdiça a magia u o efeito. A jaula também se estende para o Plano téreo, bloqueando viagens etéreas. Esta magia não pode ser dissipada por Dissipar Magia.\n\nCativar º Círculo, Encantamento (Bardo, Bruxo) empo de Conjuração: Ação lcance: 18 metros omponentes: V, S uração: Concentração, até 1 minuto Você tece uma sequência de palavras perturbadoras, azendo com que criaturas à sua escolha à sua vista no alcance da magia realizem uma salvaguarda de abedoria. Qualquer criatura contra a qual você ou eus companheiros estejam lutando é automaticamente em-sucedida nesta salvaguarda. Se falhar, um alvo tem ma penalidade de −10 nos testes de Sabedoria (Perepção) e Percepção Passiva até que a magia termine.\n\nCegueira/Surdez º Círculo, Transmutação (Bardo, Clérigo, Feiticeiro, Mago) empo de Conjuração: Ação lcance: 36 metros omponentes: V uração: 1 minuto Uma criatura à sua vista e no alcance da magia deve er bem-sucedida em uma salvaguarda de Constituição, u ela tem a condição Cego ou Surdo (à sua escolha) ela duração da magia. O alvo repete a salvaguarda no nal de cada um dos turnos dele, encerrando a magia m caso de sucesso.",
    "higherLevels": "Você pode escolher uma criatura adicional para cada írculo de espaço de magia acima de 2."
  },
  {
    "id": "cativar",
    "name": "Cativar",
    "level": 2,
    "school": "Encantamento",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "SG Sabedoria ou −10 em Percepção e Percepção Passiva.",
    "description": "Você tece uma sequência de palavras perturbadoras, fazendo com que criaturas à sua escolha à sua vista e no alcance da magia realizem uma salvaguarda de Sabedoria. Qualquer criatura contra a qual você ou seus companheiros estejam lutando é automaticamente bem-sucedida nesta salvaguarda. Se falhar, um alvo tem uma penalidade de −10 nos testes de Sabedoria (Percepção) e Percepção Passiva até que a magia termine."
  },
  {
    "id": "cegueira-surdez",
    "name": "Cegueira/Surdez",
    "level": 2,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "36 m",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "1 minuto",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "clerigo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Deixa o alvo Cego ou Surdo (SG CON a cada turno).",
    "description": "Uma criatura à sua vista e no alcance da magia deve ser bem-sucedida em uma salvaguarda de Constituição, ou ela tem a condição Cego ou Surdo (à sua escolha) pela duração da magia. O alvo repete a salvaguarda no final de cada um dos turnos dele, encerrando a magia em caso de sucesso.",
    "higherLevels": "Você pode escolher uma criatura adicional para cada círculo de espaço de magia acima de 2."
  },
  {
    "id": "celeridade",
    "name": "Celeridade",
    "level": 3,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true,
      "m": "uma lasca de raiz de alcaçuz"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Dobra deslocamento, +2 CA, Vantagem DES e +1 ação por turno.",
    "description": "Escolha uma criatura voluntária à sua vista e no alcance da magia. Até que a magia termine, o deslocamento do alvo é dobrado, e ele recebe um bônus de +2 na Classe de Armadura, tem Vantagem em salvaguardas de Destreza e recebe uma ação adicional em cada um de seus turnos. Essa ação pode ser utilizada apenas para executar a ação Atacar (apenas um ataque), Correr, Desengajar, Esconder ou Usar Objeto. Quando a magia termina, o alvo fica Incapacitado e tem Deslocamento 0 até o final do próximo turno dele, quando uma onda de letargia passa por ele."
  },
  {
    "id": "chama-continua",
    "name": "Chama Contínua",
    "level": 2,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "rubi em pó de 50+ PO (consumido)"
    },
    "duration": "Até ser dissipada",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "clerigo",
      "druida",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Chama permanente sem calor que ilumina como tocha (6 m + 6 m).",
    "description": "Uma chama brota de um objeto que você toca. O efeito conjura Luz Plena em um raio de 6 metros e Meia-luz por mais 6 metros. Ela se parece uma chama comum, mas não cria calor e não consome combustível. A chama pode ser coberta ou escondida, mas não abafada ou extinta."
  },
  {
    "id": "chama-sagrada",
    "name": "Chama Sagrada",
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
      "clerigo"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "SG Destreza ou 1d8 dano Radiante (ignora cobertura parcial/3/4).",
    "description": "Um brilho semelhante a uma chama desce sobre uma criatura à sua vista e no alcance da magia. O alvo deve ser bem-sucedido em uma salvaguarda de Destreza ou sofre 1d8 pontos de dano Radiante. O alvo não recebe nenhum benefício de Cobertura Parcial ou Cobertura de Três Quartos para esta salvaguarda.",
    "higherLevels": "O dano aumenta em 1d8 quando você atinge os níveis 5 (2d8), 11 (3d8) e 17 (4d8)."
  },
  {
    "id": "chicote-de-espinhos",
    "name": "Chicote de Espinhos",
    "level": 0,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true,
      "m": "o caule de uma planta espinhosa"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "druida"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Ataque corpo a corpo 9 m: 1d6 Perfurante e puxa Grande ou menor até 3 m.",
    "description": "Você cria um chicote semelhante a uma videira coberto de espinhos que ataca ao seu comando em direção a uma criatura no alcance da magia. Realize um ataque mágico corpo a corpo contra o alvo. Em caso de acerto, o alvo sofre 1d6 pontos de dano Perfurante e, se for Grande ou menor, você pode puxá-lo até 3 metros mais perto de você.",
    "higherLevels": "O dano aumenta em 1d6 quando você atinge os níveis 5 (2d6), 11 (3d6) e 17 (4d6)."
  },
  {
    "id": "chuva-de-meteoros",
    "name": "Chuva de Meteoros",
    "level": 9,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "1,5 km",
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
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "4 Esferas de 12 m: 20d6 Ígneo + 20d6 Contundente (SG DES metade).",
    "description": "Orbes flamejantes caem do céu em quatro pontos distintos à sua vista e no alcance da magia. Cada criatura em uma Esfera de 12 metros de raio centrada em cada um desses pontos realiza uma salvaguarda de Destreza. Uma criatura sofre 20d6 pontos de dano Ígneo e 20d6 pontos de dano Contundente se falhar, ou metade desse dano em caso de sucesso. Uma criatura na área de mais de uma esfera de fogo é afetada apenas uma vez. Um objeto não mágico que não esteja sendo usado ou carregado também sofre o dano se estiver na área da magia, e começa a queimar se for inflamável."
  },
  {
    "id": "circulo-da-morte",
    "name": "Círculo da Morte",
    "level": 6,
    "school": "Necromancia",
    "castingTime": "Ação",
    "range": "45 m",
    "components": {
      "v": true,
      "s": true,
      "m": "pó de pérola negra esmagada de 500+ PO"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Esfera 18 m: 8d8 dano Necrótico (SG CON metade).",
    "description": "Uma Esfera de 18 metros de raio de energia negativa parte de um ponto à sua escolha no alcance da magia. Cada criatura nessa área realiza uma salvaguarda de Constituição, sofrendo 8d8 pontos de dano Necrótico se falhar ou metade desse dano em caso de sucesso.",
    "higherLevels": "O dano aumenta em 2d8 para cada círculo de espaço de magia acima de 6."
  },
  {
    "id": "circulo-de-poder",
    "name": "Círculo de Poder",
    "level": 5,
    "school": "Abjuração",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "clerigo",
      "mago",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Emanação 9 m: Vantagem em SG contra magia e zero dano em sucesso.",
    "description": "Uma aura irradia de você em uma Emanação de 9 metros pela duração da magia. Enquanto estiver na aura, você e seus aliados têm Vantagem em salvaguardas contra magias e outros efeitos mágicos. Quando uma criatura afetada realiza uma salvaguarda contra uma magia ou efeito mágico que permite que sofra apenas metade do dano, ela não sofre dano em caso de sucesso."
  },
  {
    "id": "circulo-de-teleporte",
    "name": "Círculo de Teleporte",
    "level": 5,
    "school": "Invocação",
    "castingTime": "1 minuto",
    "range": "3 m",
    "components": {
      "v": true,
      "s": false,
      "m": "tintas raras de 50+ PO (consumidas)"
    },
    "duration": "1 rodada",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Abre portal para um círculo de teleporte permanente conhecido no mesmo plano.",
    "description": "Ao conjurar a magia, você desenha um círculo de 1,5 metro de raio no chão inscrito com símbolos que ligam sua localização a um círculo de teleporte permanente à sua escolha, cuja sequência de símbolos você conhece e que está no mesmo plano de existência que você. Um portal cintilante se abre dentro do círculo que você desenhou e permanece aberto até o final do seu próximo turno. Qualquer criatura que entre no portal aparece instantaneamente a 1,5 metro do círculo de destino ou no espaço desocupado mais próximo, se esse espaço estiver ocupado. Muitos dos principais templos, guildas e outros lugares importantes têm círculos de teleporte permanentes. Cada círculo inclui uma sequência de símbolos única — uma sequência de runas dispostas em um determinado padrão. Ao adquirir a capacidade de conjurar essa magia pela primeira vez, você aprende as sequências de símbolos para dois destinos no Plano Material, escolhidos pelo Mestre. Durante suas aventuras, é possível aprender sequências adicionais. Você pode memorizar um novo símbolo após estudá-lo por 1 minuto. Você pode criar um círculo de teleporte permanente conjurando essa magia no mesmo local todos os dias por 365 dias."
  },
  {
    "id": "circulo-magico",
    "name": "Círculo Mágico",
    "level": 3,
    "school": "Abjuração",
    "castingTime": "1 minuto",
    "range": "3 m",
    "components": {
      "v": true,
      "s": true,
      "m": "sal e prata em pó de 100+ PO (consumido)"
    },
    "duration": "1 hora",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bruxo",
      "clerigo",
      "mago",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Cilindro de 3 m protege contra (ou prende) Celestiais, Elementais, Feéricos, Ínferos ou Mortos-Vivos.",
    "description": "Você cria um Cilindro de energia mágica com 3 metros de raio e 6 metros de altura, centrado em um ponto visível e ao alcance no chão. Runas brilhantes surgem onde o Cilindro toca o chão ou outra superfície. Escolha um ou mais dos seguintes tipos de criaturas: Celestiais, Elementais, Feéricos, Ínferos ou Mortos-Vivos. O círculo afeta uma criatura do tipo escolhido das seguintes maneiras: A criatura não pode entrar voluntariamente no Cilindro por meios não mágicos. Se a criatura tentar usar teleporte ou viagem interplanar para fazer isso, ela deve primeiro ser bem-sucedida em uma salvaguarda de Carisma. a o o e e A criatura tem Desvantagem nas jogadas de ataque contra alvos dentro do Cilindro. Alvos dentro do Cilindro não podem ser possuídos ou ter a condição Amedrontado ou Enfeitiçado pela criatura. Ao conjurar essa magia, você pode fazer com que ela funcione na direção inversa, impedindo que uma criatura do tipo especificado saia do Cilindro e protegendo alvos fora dele.",
    "higherLevels": "A duração aumenta em 1 hora para cada círculo de espaço de magia acima de 3."
  },
  {
    "id": "clarividencia",
    "name": "Clarividência",
    "level": 3,
    "school": "Adivinhação",
    "castingTime": "10 minutos",
    "range": "1,5 km",
    "components": {
      "v": true,
      "s": true,
      "m": "foco de 100+ PO (chifre ou olho de vidro)"
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "clerigo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Cria sensor invisível para ver ou ouvir a até 1,5 km.",
    "description": "Você cria um sensor Invisível no alcance da magia em um local que lhe seja familiar (um lugar que você já viu ou visitou antes) ou em um local óbvio que não lhe seja familiar (como atrás de uma porta, em uma esquina ou em um bosque). O sensor não pode ser atacado e permanece no lugar pela duração da magia. Ao conjurar a magia, escolha ver ou ouvir. Você pode usar o sentido escolhido através do sensor como se estivesse em seu espaço. Como uma Ação Bônus, você pode alternar entre ver e ouvir. Uma criatura que veja o sensor (como uma criatura que se beneficia de Ver o Invisível ou Visão Verdadeira) enxerga uma esfera luminosa do tamanho do seu punho."
  },
  {
    "id": "clone",
    "name": "Clone",
    "level": 8,
    "school": "Necromancia",
    "castingTime": "1 hora",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "diamante de 1.000+ PO (consumido) e recipiente de 2.000+ PO"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Cultiva uma duplicata inerte em 120 dias que recebe a alma se você morrer.",
    "description": "Você toca uma criatura ou pelo menos 2,5 centímetros cúbicos da carne dela. Uma duplicata inerte dessa criatura se forma dentro do recipiente usado na conuração da magia e termina de crescer após 120 dias; você escolhe se o clone finalizado tem a mesma idade da criatura ou é mais nova. O clone permanece inerte e dura indefinidamente enquanto o recipiente o contém permanecer intacto. Se a criatura original morrer após o clone terminar de se formar, a alma da criatura é transferida para o clone se a alma estiver livre e disposta a retornar. O clone é fisicamente idêntico ao original e tem a mesma personalidade, memórias e habilidades, mas nenhum dos equipamentos do original. Os restos originais da criatura, se houver, tornam-se inertes e não podem ser revividos, uma vez que a alma da criatura está em outro lugar."
  },
  {
    "id": "coluna-de-chamas",
    "name": "Coluna de Chamas",
    "level": 5,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true,
      "m": "uma pitada de enxofre"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "clerigo"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Cilindro 3 m x 12 m: 5d6 Ígneo + 5d6 Radiante (SG DES metade).",
    "description": "Uma coluna vertical de fogo brilhante emerge de cima para baixo. Cada criatura em um Cilindro de 3 metros de raio e 12 metros de altura, centrada em um ponto no alcance da magia, realiza uma salvaguarda de Destreza, sofrendo 5d6 pontos de dano Ígneo e 5d6 pontos de dano Radiante se falhar, ou metade desse dano em caso de sucesso.",
    "higherLevels": "O dano Ígneo e o dano Radiante aumentam em 1d6 para cada círculo de espaço de magia acima de 5."
  },
  {
    "id": "comando",
    "name": "Comando",
    "level": 1,
    "school": "Encantamento",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "clerigo",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Uma palavra ordena o próximo turno do alvo (SG Sabedoria).",
    "description": "Você profere uma palavra única de comando para uma criatura à sua vista e no alcance da magia. O alvo deve ser bem-sucedido em uma salvaguarda de Sabedoria ou segue o comando no próximo turno dele. Escolha o comando a partir destas opções: Abaixar. O alvo tem a condição Caído e, em seguida, termina o turno. Aproximar. O alvo se move em sua direção pela rota mais curta e direta, terminando o turno dele se ele se mover a até 1,5 metro de você. Fugir. O alvo usa o próprio turno se afastando de você pelos meios mais rápidos disponíveis. Largar. O alvo solta o que estiver segurando e, em seguida, termina o turno. Parar. No turno do alvo, ele não se move e não executa nenhuma ação ou Ação Bônus.",
    "higherLevels": "Você pode escolher uma criatura adicional para cada círculo de espaço de magia acima de 1."
  },
  {
    "id": "compreender-idiomas",
    "name": "Compreender Idiomas",
    "level": 1,
    "school": "Adivinhação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "uma pitada de fuligem e sal"
    },
    "duration": "1 hora",
    "concentration": false,
    "ritual": true,
    "classIds": [
      "bardo",
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Entende o significado literal de qualquer idioma falado ou escrito.",
    "description": "a a Pela duração da magia, você entende o significado literal de qualquer idioma que ouça ou veja escrito. Você também entende qualquer escrita que veja, mas deve estar tocando a superfície na qual as palavras estão escritas. Leva cerca de 1 minuto para ler uma página de texto. Esta magia não decodifica símbolos ou mensagens secretas."
  },
  {
    "id": "compulsao",
    "name": "Compulsão",
    "level": 4,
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
      "bardo"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Força criaturas Enfeitiçadas a se moverem na direção designada (SG Sabedoria).",
    "description": "Cada criatura à sua escolha à sua vista e no alcance da magia deve ser bem-sucedida em uma salvaguarda de Sabedoria ou tem a condição Enfeitiçado até que a magia termine. Pela duração da magia, você pode executar uma Ação Bônus para designar uma direção que seja horizontal para você. Cada alvo Enfeitiçado deve usar o máximo possível do movimento dele para se mover nessa direção no turno dele, seguindo o caminho mais seguro. Após se mover desse modo, um alvo repete a salvaguarda, encerrando a magia em caso de sucesso."
  },
  {
    "id": "comunhao",
    "name": "Comunhão",
    "level": 5,
    "school": "Adivinhação",
    "castingTime": "1 minuto",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "incenso"
    },
    "duration": "1 minuto",
    "concentration": false,
    "ritual": true,
    "classIds": [
      "clerigo"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Faz até 3 perguntas de sim/não a uma divindade.",
    "description": "Você entra em contato com uma divindade ou um representante divino e realiza até três perguntas que podem ser respondidas com sim ou não. Você deve realizar suas perguntas antes que a magia termine. Você recebe uma resposta correta para cada pergunta. Os seres divinos não são necessariamente oniscientes, então você pode receber “indeterminado” como resposta se uma pergunta pertencer a informações que estão além do conhecimento da divindade. Em um caso em que uma resposta de uma palavra possa ser enganosa ou contrária aos interesses da divindade, o Mestre pode oferecer uma frase curta como resposta. Se você conjurar a magia mais de uma vez antes de terminar um Descanso Longo, há uma chance cumulativa de 25% para cada conjuração após a primeira de que você não receba resposta."
  },
  {
    "id": "comunhao-com-a-natureza",
    "name": "Comunhão com a Natureza",
    "level": 5,
    "school": "Adivinhação",
    "castingTime": "1 minuto",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": true,
    "classIds": [
      "druida",
      "guardiao"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Descobre 3 fatos sobre uma área de até 5 km (90 m no subsolo).",
    "description": "Você comunga com os espíritos da natureza adquirindo conhecimento da área circundante. Ao ar livre, a magia lhe dá conhecimento da área a até 5 quilômetros de você. Em cavernas e outros ambientes subterrâneos naturais, o raio é limitado a 90 metros. A magia não funciona onde a natureza foi substituída por construções, como em castelos e povoados. Escolha três dos seguintes fatos; você aprende esses fatos no que se refere à área da magia: • Localização de povoados • Localização de portais para outros planos de existência • Localização de uma criatura de Nível de Desafio 10 ou maior (à escolha do Mestre) que seja Celestial, Elemental, Feérico, Ínfero ou Morto-vivo • O tipo mais predominante de planta, mineral ou Fera (você escolhe sobre qual aprender) • Localização de corpos d’água Por exemplo, você pode determinar a localização de um monstro poderoso na área, os locais dos corpos d’água e os locais de quaisquer povoados.\n\nO Mago glacimante Otiluke explode monstros com Cone de Frio.\n\nCone de Frio º Círculo, Evocação (Druida, Feiticeiro, Mago) empo de Conjuração: Ação lcance: Pessoal omponentes: V, S, M (um pequeno cone de cristal ou vidro) uração: Instantânea Você libera uma rajada de ar frio. Cada criatura em m Cone de 18 metros originado em você realiza uma alvaguarda de Constituição, sofrendo 8d8 pontos de ano Gélido se falhar, ou metade desse dano em caso e sucesso. Uma criatura morta por esta magia se tora uma estátua congelada até descongelar."
  },
  {
    "id": "cone-de-frio",
    "name": "Cone de Frio",
    "level": 5,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "um pequeno cone de cristal ou vidro"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "druida",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Cone 18 m: 8d8 dano Gélido (SG CON metade).",
    "description": "Você libera uma rajada de ar frio. Cada criatura em um Cone de 18 metros originado em você realiza uma salvaguarda de Constituição, sofrendo 8d8 pontos de dano Gélido se falhar, ou metade desse dano em caso de sucesso. Uma criatura morta por esta magia se torna uma estátua congelada até descongelar.",
    "higherLevels": "O dano aumenta em 1d8 para cada círculo de espaço de magia acima de 5."
  },
  {
    "id": "confusao",
    "name": "Confusão",
    "level": 4,
    "school": "Encantamento",
    "castingTime": "Ação",
    "range": "27 m",
    "components": {
      "v": true,
      "s": true,
      "m": "três cascas de nozes"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "druida",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Esfera 3 m: comportamento aleatório (1d10) e sem Reações/Ação Bônus (SG SAB).",
    "description": "RANDY VARGAS Você comunga com os espíritos da natureza adquirindo conhecimento da área circundante. Ao ar livre, a magia lhe dá conhecimento da área a até 5 quilômetros de você. Em cavernas e outros ambientes subterrâneos naturais, o raio é limitado a 90 metros. A magia não funciona onde a natureza foi substituída por construções, como em castelos e povoados. Escolha três dos seguintes fatos; você aprende esses fatos no que se refere à área da magia:\n\nCada criatura em uma Esfera de 3 metros de raio centrada em um ponto à sua escolha no alcance da magia deve ser bem-sucedida em uma salvaguarda de Sabedoria, ou esse alvo não pode executar Ações Bônus ou Reações, e deve jogar 1d10 no início de cada um dos turnos dele para determinar o comportamento nesse turno, consultando a tabela abaixo. 1d10 Comportamento para o Turno O alvo não executa uma ação e usa todo o deslocamento para se mover. Jogue 1d4 para a direção: 1, norte; 2, leste; 3, sul; ou 4, oeste.\n\n2-6 O alvo não se move ou executa ações. 7-8 O alvo não se move e executa a ação Atacar para realizar um ataque corpo a corpo contra uma criatura aleatória ao alcance. Se nenhuma estiver ao alcance, o alvo não executa nenhuma ação. 9-10 O alvo escolhe o comportamento dele. Ao final de cada um dos turnos dele, um alvo afetado repete a salvaguarda, encerrando a magia em caso de sucesso.",
    "higherLevels": "O raio da Esfera aumenta em 1,5 metro para cada círculo de espaço de magia acima de 4."
  },
  {
    "id": "consagrar",
    "name": "Consagrar",
    "level": 5,
    "school": "Abjuração",
    "castingTime": "24 horas",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "incenso de 1.000+ PO (consumido)"
    },
    "duration": "Até ser dissipada",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "clerigo"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Infunde área de até 18 m de raio com efeito sagrado/profano permanente.",
    "description": "Você toca um ponto e infunde uma área ao seu redor com poder sagrado ou profano. A área pode ter um raio de até 18 metros, e a magia falha se o raio incluir uma área já sob o efeito de Consagrar. A área afetada tem os seguintes efeitos. Vigília Consagrada. Escolha um tipo de criatura: Aberração, Celestial, Elemental, Feérico, Ínfero ou Morto-Vivo. Criaturas do tipo escolhido não podem entrar voluntariamente na área, e qualquer criatura que esteja possuída por elas, ou tem a condição Amedrontado ou Enfeitiçado por essas criaturas, não será considerada possuída, nem terá as condições Amedrontado ou Enfeitiçado enquanto enquanto estiver na área. Efeito Adicional. Você vincula um efeito adicional à área da lista abaixo: Coragem. Criaturas de qualquer tipo que você escolher não recebem a condição Amedrontado enquanto estiverem na área. Descanso Pacífico. Cadáveres enterrados na área não podem ser transformados em Mortos-vivos. Escuridão. Escuridão preenche a área. A luz normal, bem como a luz mágica criada por magias de um círculo inferior a esta magia, não pode iluminar a área. o a Idiomas. Criaturas de qualquer tipo que você escolher podem se comunicar com qualquer outra criatura na área, mesmo que não compartilhem um idioma em comum. Interferência Extradimensional. Criaturas de qualquer tipo que você escolher não podem entrar ou sair da área usando teleporte ou viagem interplanar. Luz do Dia. Luz Plena preenche a área. Escuridão mágica criada por magias de um círculo inferior a esta magia não pode extinguir a luz. Medo. Criaturas de qualquer tipo que você escolher tem a condição Amedrontado enquanto estiverem na área. Resistência. Criaturas de qualquer tipo que você escolher têm Resistência a um tipo de dano à sua escolha enquanto estiverem na área. Silêncio. Nenhum som pode emanar de dentro da área e nenhum som pode adentrá-la. Vulnerabilidade. Criaturas de qualquer tipo que você escolher têm Vulnerabilidade a um tipo de dano à sua escolha enquanto estiverem na área."
  },
  {
    "id": "contagio",
    "name": "Contágio",
    "level": 5,
    "school": "Necromancia",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "7 dias",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "clerigo",
      "druida"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "11d8 Necrótico, Envenenado e Desvantagem em SG de um atributo (SG CON).",
    "description": "Seu toque inflige um contágio mágico. O alvo deve ser bem-sucedido em uma salvaguarda de Constituição ou sofre 11d8 pontos de dano necrótico e tem a condição Envenenado. Além disso, escolha um atributo ao conjurar a magia. Enquanto estiver envenenado, o alvo tem Desvantagem em salvaguardas realizadas com o atributo escolhido. O alvo deve repetir a salvaguarda no final de cada um dos turnos até obter três sucessos ou fracassos. Se o alvo obtiver três sucessos, a magia encerra para o alvo. Se obter três fracassos, a magia permanece 7 dias sobre ele. Sempre que o alvo Envenenado receber um efeito que encerre a condição Envenenado, ele deve ser bem-sucedido em uma salvaguarda de Constituição, ou a condição Envenenado não encerra nele."
  },
  {
    "id": "contato-extraplanar",
    "name": "Contato Extraplanar",
    "level": 5,
    "school": "Adivinhação",
    "castingTime": "1 minuto",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "1 minuto",
    "concentration": false,
    "ritual": true,
    "classIds": [
      "bruxo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "SG INT CD 15 para fazer até 5 perguntas a entidade extraplanar (6d6 Psíquico se falhar).",
    "description": "Você entra em contato mentalmente com um semideus, com o espírito de um sábio morto há muito tempo ou com alguma outra entidade conhecedora de outro plano. Entrar em contato com essa inteligência sobrenatural pode fragmentar sua mente. Ao conjurar essa magia, realize uma salvaguarda de Inteligência CD 15.\n\nEm caso de sucesso, você pode realizar até cinco perguntas à entidade. Você deve realizar suas perguntas antes que a magia termine. O Mestre responde a cada pergunta com uma palavra, como “sim”, “não”, “talvez”, “nunca”, “irrelevante” ou “indeterminado” (se a entidade não souber a resposta à pergunta). Se a resposta com uma palavra for enganosa, o Mestre pode, em vez disso, oferecer uma frase curta como resposta. Se falhar, você sofre 6d6 pontos de dano Psíquico e tem a condição Incapacitado até completar um Descanso Longo. Uma magia Restauração Maior conjurada em você encerra esse efeito."
  },
  {
    "id": "contingencia",
    "name": "Contingência",
    "level": 6,
    "school": "Abjuração",
    "castingTime": "10 minutos",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "estatueta de si mesmo de 1.500+ PO"
    },
    "duration": "10 dias",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Armazena uma magia de até 5º círculo em você, disparada por gatilho.",
    "description": "Escolha uma magia de 5º círculo ou inferior que você possa conjurar, que tenha um tempo de conjuração de uma ação e que possa ter você como alvo. Você conjura essa magia — chamada de magia contingente — como parte da conjuração de Contingência, gastando espaços de magia para ambas, mas a magia contingente não entra em efeito. Em vez disso, ela é ativada quando ocorre um determinado gatilho. Você descreve esse gatilho quando conjura as duas magias. Por exemplo, uma Contingência conjurada com Respirar na Água pode estipular que Respirar na Água é ativada quando você é envolvido por água ou um líquido semelhante. A magia contingente ativa-se imediatamente após o gatilho ocorrer pela primeira vez, quer você queira ou não, e então a Contingência termina. A magia contingente tem efeito apenas em você, mesmo que normalmente possa ter como alvo outros. Você pode usar apenas uma magia Contingência por vez. Se você conjurar esta magia novamente, o efeito de outra magia Contingência em você encerra. Além disso, a Contingência encerra em você se o componente material da magia não estiver em sua pessoa."
  },
  {
    "id": "contramagia",
    "name": "Contramagia",
    "level": 3,
    "school": "Abjuração",
    "castingTime": "Reação",
    "range": "18 m",
    "components": {
      "v": false,
      "s": true
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Interrompe uma magia no alcance (SG CON do conjurador; não gasta o espaço dele na 2024).",
    "description": "Você tenta interromper uma criatura no processo de onjurar uma magia. A criatura realiza uma salvaguara de Constituição. Se falhar, a magia se dissipa sem feito, e a ação, Ação Bônus ou Reação usada para onjurá-la é desperdiçada. Se a magia do alvo foi conurada com um espaço de magia, o espaço de magia da riatura não é gasto.\n\nControlar Água º Círculo, Transmutação (Clérigo, Druida, Mago) empo de Conjuração: Ação lcance: 90 metros omponentes: V, S, M (uma mistura de água e poeira) uração: Concentração, até 10 minutos Até que a magia termine, você controla qualquer água entro de uma área escolhida em um Cubo de até 30 metros de lado, usando um dos seguintes efeitos. Como ma ação Usar Magia em seus turnos posteriores, você ode repetir o mesmo efeito ou escolher um diferente. Dividir Água. Você divide a água na área e cria uma rincheira. A trincheira se estende pela área da magia, a água separada forma uma parede de cada lado. A rincheira permanece até que a magia termine ou você scolha um efeito diferente. A água então preenche entamente a trincheira ao longo da próxima rodada té que o nível normal de água seja restaurado. Inundação. Você faz com que o nível de toda a água arada na área suba em até 6 metros. Se você escolher ma área em um grande corpo d’água, você cria uma nda de 6 metros de altura que viaja de um lado da rea para o outro e depois quebra. Quaisquer veículos normes ou menores no caminho da onda são carregaos com ela para o outro lado. Qualquer veículo Enorme ou menor atingido pela onda tem 25% de chance de mborcar. O nível da água permanece elevado até que a magia ermine ou você escolha um efeito diferente. Se esse efeito roduziu uma onda, a onda se repete no início do seu próimo turno enquanto o efeito de inundação permanecer. Redemoinho. Você faz com que um redemoinho se orme no centro da área, que deve ser pelo menos uma rea quadrada de 15 metros de lados e 7,5 metros de rofundidade. O redemoinho dura até que você escolha m efeito diferente ou a magia termine. O redemoinho em 1,5 metro de largura na base, até 15 metros de larura no topo e 7,5 metros de altura. Qualquer criatura a água e a até 7,5 metros do redemoinho é puxada a 3 metros em sua direção. Quando uma criatura entra no edemoinho pela primeira vez em um turno ou termina turno lá, ela realiza uma salvaguarda de Força. Se fahar, a criatura sofre 2d8 pontos de dano Contundente. m caso de sucesso, a criatura sofre metade do dano. Uma criatura só pode nadar para longe do redemoinho e primeiro usar uma ação para se afastar e for bem-suedida em um teste de Força (Atletismo) contra a CD ara evitar sua magia. Redirecionar Fluxo. Você faz com que a água corente na área se mova na direção que você escolher, mesmo que a água tenha que fluir sobre obstáculos, paredes ou em outras direções improváveis. A água n área se move à medida que você a direciona, mas uma vez que ela se move além da área da magia, ela retom seu fluxo com base no terreno. A água continua a se mover na direção que você escolheu até que a magia termine ou você escolha um efeito diferente."
  },
  {
    "id": "controlar-agua",
    "name": "Controlar Água",
    "level": 4,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "90 m",
    "components": {
      "v": true,
      "s": true,
      "m": "uma mistura de água e poeira"
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "clerigo",
      "druida",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Controla água em Cubo de 30 m: Dividir, Inundação, Redemoinho (2d8) ou Redirecionar Fluxo.",
    "description": "Até que a magia termine, você controla qualquer água dentro de uma área escolhida em um Cubo de até 30 metros de lado, usando um dos seguintes efeitos. Como uma ação Usar Magia em seus turnos posteriores, você pode repetir o mesmo efeito ou escolher um diferente. Dividir Água. Você divide a água na área e cria uma trincheira. A trincheira se estende pela área da magia, e a água separada forma uma parede de cada lado. A trincheira permanece até que a magia termine ou você escolha um efeito diferente. A água então preenche entamente a trincheira ao longo da próxima rodada até que o nível normal de água seja restaurado. Inundação. Você faz com que o nível de toda a água parada na área suba em até 6 metros. Se você escolher uma área em um grande corpo d’água, você cria uma onda de 6 metros de altura que viaja de um lado da área para o outro e depois quebra. Quaisquer veículos Enormes ou menores no caminho da onda são carregados com ela para o outro lado. Qualquer veículo Enorme ou menor atingido pela onda tem 25% de chance de emborcar. O nível da água permanece elevado até que a magia termine ou você escolha um efeito diferente. Se esse efeito produziu uma onda, a onda se repete no início do seu próximo turno enquanto o efeito de inundação permanecer. Redemoinho. Você faz com que um redemoinho se forme no centro da área, que deve ser pelo menos uma área quadrada de 15 metros de lados e 7,5 metros de profundidade. O redemoinho dura até que você escolha um efeito diferente ou a magia termine. O redemoinho tem 1,5 metro de largura na base, até 15 metros de largura no topo e 7,5 metros de altura. Qualquer criatura na água e a até 7,5 metros do redemoinho é puxada a 3 metros em sua direção. Quando uma criatura entra no redemoinho pela primeira vez em um turno ou termina o turno lá, ela realiza uma salvaguarda de Força. Se fahar, a criatura sofre 2d8 pontos de dano Contundente. Em caso de sucesso, a criatura sofre metade do dano. Uma criatura só pode nadar para longe do redemoinho se primeiro usar uma ação para se afastar e for bem-sucedida em um teste de Força (Atletismo) contra a CD para evitar sua magia. Redirecionar Fluxo. Você faz com que a água corrente na área se mova na direção que você escolher, mesmo que a água tenha que fluir sobre obstáculos, paredes ou em outras direções improváveis. A água na área se move à medida que você a direciona, mas uma vez que ela se move além da área da magia, ela retoma seu fluxo com base no terreno. A água continua a se mover na direção que você escolheu até que a magia termine ou você escolha um efeito diferente."
  },
  {
    "id": "controlar-o-clima",
    "name": "Controlar o Clima",
    "level": 8,
    "school": "Transmutação",
    "castingTime": "10 minutos",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "um incenso aceso"
    },
    "duration": "Concentração, até 8 horas",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "clerigo",
      "druida",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Altera precipitação, temperatura e vento a até 8 km ao ar livre.",
    "description": "Ao ar livre, ajusta precipitação (1–5), temperatura (1–6) e vento (1–5) em um estágio por vez, levando 1d4 x 10 min para mudar."
  },
  {
    "id": "convocar-celestial",
    "name": "Convocar Celestial",
    "level": 5,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "27 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um relicário de 500+ PO"
    },
    "duration": "Concentração, até 1 hora",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "clerigo",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Invoca um Espírito Celestial (Defensor ou Vingador) aliado.",
    "description": "Você invoca um Espírito Celestial. Ele se manifesta em uma forma angelical em um espaço desocupado à sua vista e no alcance da magia e usa o bloco de estatísticas do Espírito Celestial. Ao conjurar a magia, escolha Defensor ou Vingador. Sua escolha determina certos detalhes no bloco de estatísticas da criatura. A criatura desaparece ao ser reduzida a 0 Pontos de Vida ou quando a magia termina. A criatura é uma aliada sua e de seus aliados. Em combate, ela compartilha sua contagem de Iniciativa, mas o turno dela é imediatamente após o seu. Ele obedece aos seus comandos verbais (nenhuma ação é necessária). Se você não emitir nenhum, ela executa a ação Esquivar e usa o movimento dela para evitar o perigo.",
    "higherLevels": "Use o círculo do espaço de magia para o círculo da magia no bloco de estatísticas."
  },
  {
    "id": "convocar-elemental",
    "name": "Convocar Elemental",
    "level": 4,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "27 m",
    "components": {
      "v": true,
      "s": true,
      "m": "ar, pedra, cinzas e água em frasco de 400+ PO"
    },
    "duration": "Concentração, até 1 hora",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "druida",
      "guardiao",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Invoca um Espírito Elemental (Água, Ar, Fogo ou Terra) aliado.",
    "description": "Você invoca um Espírito Elemental. Ele se manifesta em um espaço desocupado à sua vista e no alcance da magia e usa o bloco de estatísticas do Espírito Elemental. Ao conjurar a magia, escolha um elemento: Água, Ar, Fogo ou Terra. A criatura se assemelha a uma forma bípede envolta no elemento escolhido, o que determina certas características no bloco de estatísticas da criatura. A criatura desaparece ao ser reduzida a 0 Pontos de Vida ou quando a magia termina. A criatura é uma aliada sua e de seus aliados. Em combate, ela compartilha sua contagem de Iniciativa, mas o turno dela é imediatamente após o seu. Ela obedece aos seus comandos verbais (nenhuma ação é necessária). Se você não emitir nenhum, ela executa a ação Esquivar e usa o movimento dela para evitar o perigo.",
    "higherLevels": "Use o círculo do espaço de magia para o círculo da magia no bloco de estatísticas.\n\nERIC BELISE MOD SG For 16 Espíritos invocados por Convocar Familiar assumem formas inspiradas pelos magos que os conjuram.\n\nEspírito Elemental Convocar Familiar"
  },
  {
    "id": "convocar-familiar",
    "name": "Convocar Familiar",
    "level": 1,
    "school": "Invocação",
    "castingTime": "1 hora",
    "range": "3 m",
    "components": {
      "v": true,
      "s": true,
      "m": "incenso de 10+ PO (consumido)"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": true,
    "classIds": [
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Obtém um familiar espiritual (Celestial, Feérico ou Ínfero) de forma ND 0.",
    "description": "Você adquire o serviço de um familiar, um espírito que assume uma forma animal que você escolhe: Aranha, Coruja, Corvo, Doninha, Falcão, Gato, Lagarto, Morcego, Polvo, Rato, Sapo ou outra Fera que tenha um Nível de Desafio 0. Aparecendo em um espaço desocupado no alcance da magia, o familiar tem as estatísticas da forma escolhida (veja o apêndice B), embora seja um Celestial, Feérico ou Ínfero (à sua escolha) em vez de uma Fera. Seu familiar age independentemente de você, mas obedece aos seus comandos. Conexão Telepática. Enquanto seu familiar estiver a até 30 metros de você, você pode se comunicar telepaticamente com ele. Além disso, como uma Ação Bônus, você pode ver através dos olhos do familiar e ouvir o que ele ouve até o início do seu próximo turno, obtendo os benefícios de quaisquer sentidos especiais que ele tenha. Por fim, ao conjurar uma magia com um alcance de toque, seu familiar pode entregar o toque. Seu familiar deve estar a até 30 metros de você, e ele deve executar uma Reação para entregar o toque quando você conjurar a magia. Combate. O familiar é um aliado seu e de seus aliados. Ele joga a Iniciativa dele e age no turno dele. Um familiar não pode atacar, mas pode realizar outras ações normalmente. Desaparecimento do Familiar. Quando o familiar é reduzido a 0 Pontos de Vida, ele desaparece. Ele reaparece depois que você conjura esta magia novamente. Como uma ação Usar Magia, você pode descartar temporariamente o familiar para uma mini dimensão. Como alternativa, você pode descartá-lo para sempre. Como uma ação Usar Magia enquanto está temporariamente descartado, você pode fazer com que ele reapareça em um espaço desocupado a até 9 metros de você. Sempre que o familiar é reduzido a 0 Pontos de Vida ou desaparece na mini dimensão, ele deixa para trás no espaço que ocupava qualquer coisa que estivesse vestindo ou carregando. Apenas um Familiar. Você não pode ter mais de um familiar ao mesmo tempo. Ao conjurar esta magia enquanto você tem um familiar, você faz com que ele adote uma nova forma elegível."
  },
  {
    "id": "convocar-feerico",
    "name": "Convocar Feérico",
    "level": 3,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "27 m",
    "components": {
      "v": true,
      "s": true,
      "m": "uma flor dourada de 300+ PO"
    },
    "duration": "Concentração, até 1 hora",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bruxo",
      "druida",
      "guardiao",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Invoca Espírito Feérico (Alegre, Enfurecido ou Malandro) com Passo Feérico.",
    "description": "Você invoca um Espírito Feérico. Ele se manifesta em um espaço desocupado à sua vista e no alcance da magia e usa o bloco de estatísticas do Espírito Feérico. Ao conjurar a magia, escolha um humor: Alegre, Enfurecido ou Malandro. A criatura se assemelha a uma criatura Feérica à sua escolha definida pelo humor escolhido, o que determina certos detalhes no bloco de estatísticas da criatura. A criatura desaparece se reduzida a 0 Pontos de Vida ou quando a magia termina. A criatura é uma aliada sua e de seus aliados. Em combate, ela compartilha sua contagem de Iniciativa, mas o turno dela é imediatamente após o seu. Ela obedece aos seus comandos verbais (nenhuma ação é ne- Um Guardião conjura Convocar Feérico, conjurando um Espírito Feérico enfurecido para enfrentar um Merrow saqueador.\n\nEspírito Feérico eérico Pequeno, Neutro A 12 + o círculo da magia V 30 + 10 para cada círculo de magia acima de 3 eslocamento 9 m, Voo 9 m For 13 +1 +1 Des 16 +3 +3 Con 14 +2 +2 nt 14 +2 +2 Sab 11 +0 +0 Car 16 +3 +3 munidades Enfeitiçado entidos Visão no Escuro 18 m, Percepção Passiva 10 diomas Silvestre, compreende os idiomas que você fala D Nenhum (XP 0; BP é igual ao seu Bônus de Proficiência)\n\nAções taques Múltiplos. O espírito realiza um número de ataques om Lâmina Feérica igual à metade do círculo da magia arredondado para baixo). âmina Feérica. Jogada de Ataque Corpo a Corpo: Bônus é igual o seu modificador de ataque mágico, alcance 1,5 m. Dano: d6 + 3 + o círculo da magia pontos de dano Energético.\n\nAções Bônus legre. Salvaguarda de Sabedoria: CD é igual a CD para evitar sua magia, uma criatura à vista do espírito e a até 3 metros dele. Falha: O alvo fica Enfeitiçado por você e pelo espírito por 1 minuto ou até que o alvo sofra qualquer dano. nfurecido. O espírito tem Vantagem na próxima jogada de ataque que realizar antes do final deste turno. Malandro. O espírito preenche um Cubo de 3 metros de lado a até 1,5 metro dele com Escuridão mágica, que dura até o final do próximo turno dele. asso Feérico. O espírito se teleporta magicamente até 9 metros para um espaço desocupado à vista dele. Em seguida, corre um dos seguintes efeitos, com base no humor scolhido para o espírito: cessária). Se você não emitir nenhum, ela executa a aç Esquivar e usa o movimento dela para evitar o perigo.",
    "higherLevels": "Us o círculo do espaço de magia para o círculo da magia no bloco de estatísticas."
  },
  {
    "id": "convocar-montaria",
    "name": "Convocar Montaria",
    "level": 2,
    "school": "Invocação",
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
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Invoca uma Montaria Sobrenatural (Celestial, Feérico ou Ínfero).",
    "description": "Você convoca um ser sobrenatural que aparece como uma montaria leal em um espaço desocupado à sua escolha no alcance da magia. Essa criatura usa o bloco de estatísticas de Montaria Sobrenatural. Se você já tem uma montaria desta magia, a montaria é substituída pela nova.\n\nMontaria Sobrenatural Celestial Grande, Feérico ou Ínfero (À Sua Escolha), Neutro CA 10 + 1 por círculo de magia PV 5 + 10 por círculo de magia (a montaria tem um número de Dados de Vida [d10s] igual ao círculo da magia) Deslocamento 18 m, Voo 18 m (requer magia de 4º círculo ou superior)\n\nFor 18 Des 12 Con 14 Int 6 Sab 12 Car 8 Sentidos Percepção Passiva 11 Idiomas Telepatia 1,5 km (funciona apenas com você) ND Nenhum (XP 0; BP é igual ao seu Bônus de Proficiência)\n\nTraços Vínculo Vital. Ao recuperar Pontos de Vida de uma magia 1º círculo ou superior, a montaria recupera o mesmo número de Pontos de Vida se você estiver a até 1,5 metro dela.\n\nAções Pancada Sobrenatural. Jogada de Ataque Corpo a Corpo: Bônus é igual ao seu modificador de ataque mágico, alcance 1,5 m. Dano: 1d8 mais o círculo da magia de pontos de dano Radiante (Celestial), Psíquico (Feérico) ou Necrótico (Ínfero).\n\nAções Bônus Derrubar Brilho (Apenas Ínfero; Recarrega após um Descanso Longo). Salvaguarda de Sabedoria: CD é igual a CD para evitar sua magia, uma criatura a até 18 metros à vista da montaria. Falha: O alvo tem a condição Amedrontado até o final do seu próximo turno. Passo Feérico (Apenas Feérico; Recarrega após um Descanso Longo). A montaria se teleporta, junto com seu cavaleiro, para um espaço desocupado à sua escolha a até 18 metros de distância de onde está. Toque Curativo (Apenas Celestial; Recarrega após um Descanso Longo). Uma criatura a até 1,5 metro da montaria recupera um número de Pontos de Vida igual a 2d8 mais o círculo da magia. o A montaria se assemelha a um animal grande e que se pode montar à sua escolha, como um alce, um camelo, um cavalo ou um lobo atroz. Sempre que conjurar a magia, escolha o tipo de criatura da montaria — Celestial, Feérico ou Ínfero — que determina certas características no bloco de estatísticas. Combate. A montaria é um aliado seu e de seus aliados. Em combate, ela compartilha sua contagem de Iniciativa e funciona como uma montaria controlada enquanto você a monta (conforme definido nas regras sobre combate montado). Se você tem a condição Incapacitado, a montaria age no turno dela imediatamente após o seu, de forma independente, concentrando-se em protegê-lo. Desaparecimento da Montaria. A montaria desaparece se é reduzida a 0 Pontos de Vida ou se você morrer. Quando desaparece, deixa para trás qualquer coisa que estivesse vestindo ou carregando. Se você conjurar esta magia novamente, você decide se invoca a montaria que desapareceu ou uma diferente.",
    "higherLevels": "Use o círculo do espaço de magia para o círculo da magia no bloco de estatísticas."
  },
  {
    "id": "convocar-relampagos",
    "name": "Convocar Relâmpagos",
    "level": 3,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "36 m",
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
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Nuvem de tempestade dispara raios de 3d10 Elétrico por turno (SG DES metade).",
    "description": "Uma nuvem de tempestade aparece em um ponto no alcance da magia à sua vista acima de você. A nuvem tem a forma de um Cilindro com 3 metros de altura e um raio de 18 metros. Ao conjurar a magia, escolha um ponto à sua vista sob a nuvem. Um relâmpago é disparado da nuvem até aquele ponto. Cada criatura a até 1,5 metro desse ponto realiza uma salvaguarda de Destreza, sofrendo 3d10 pontos de dano Elétrico se falhar ou metade desse dano em caso de sucesso. Até que a magia termine, você pode executar uma ação Usar Magia para invocar relâmpagos desse modo novamente, escolhendo o mesmo ponto ou um diferente. Se o conjurador estiver ao ar livre durante uma tempestade ao conjurar esta magia, ele passa a controlar a tempestade existente em vez de criar uma nova. Nessas condições, o dano da magia é aumentado em 1d10.",
    "higherLevels": "O dano é aumentado em 1d10 pontos para cada círculo de espaço de magia acima de 3."
  },
  {
    "id": "corda-extradimensional",
    "name": "Corda Extradimensional",
    "level": 2,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "um pedaço de corda"
    },
    "duration": "1 hora",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Abre abrigo extradimensional invisível no topo de uma corda para até 8 Médios.",
    "description": "Você toca uma corda. Uma extremidade dela paira para cima até que a corda fique perpendicular ao chão ou alcance um teto. Na extremidade superior da corda, um portal Invisível de 1 metro por 1,5 metro se abre para um espaço extradimensional que permanece até que a magia termine. Esse espaço pode ser alcançado escalando a corda, que pode ser puxada para dentro ou para fora dele. O espaço pode conter até oito criaturas Médias ou menores. Ataques, magias e outros efeitos não podem passar para dentro ou para fora do espaço, mas as criaturas dentro dele podem ver através do portal. Qualquer coisa dentro do espaço cai quando a magia termina."
  },
  {
    "id": "cordao-de-flechas",
    "name": "Cordão de Flechas",
    "level": 2,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "uma trança ornamental"
    },
    "duration": "8 horas",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "guardiao"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Até 4 munições disparam automaticamente a 9 m (SG DES ou 2d4 Perfurante).",
    "description": "Toque até quatro flechas ou virotes não mágicas e finque-os no chão em seu espaço. Até que a magia termine, a munição não pode ser retirada fisicamente. Sempre que uma criatura que não seja você entrar em um espaço a até 9 metros da munição pela primeira vez ou terminar o turno dela lá, uma das peças de munição voa para atingi-la. A criatura deve ser bem-sucedida em uma salvaguarda de Destreza ou sofre 2d4 pontos de dano Perfurante. A munição é então destruída. A magia termina quando nenhuma munição permanecer fincada no chão. Ao conjurar esta magia, você pode designar quaisquer criaturas que escolher, e a magia as ignora.",
    "higherLevels": "A quantidade de munição que pode ser afetada aumenta em dois para cada círculo de espaço de magia acima de 2."
  },
  {
    "id": "coroa-da-loucura",
    "name": "Coroa da Loucura",
    "level": 2,
    "school": "Encantamento",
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
      "bardo",
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Enfeitiça um Humanoide e força-o a atacar alvos à sua escolha (SG SAB).",
    "description": "Uma criatura à sua vista e no alcance da magia deve ser bem-sucedida em uma salvaguarda de Sabedoria ou tem a condição Enfeitiçado pela duração da magia. A criatura é bem-sucedida automaticamente se não for Humanoide. Uma coroa espectral aparece na cabeça do alvo Enfeitiçado, e ele deve executar uma ação antes de se mover em cada um de seus turnos para realizar um ataque corpo a corpo contra uma criatura diferente dela própria que você escolher mentalmente. O alvo pode agir normalmente no turno dele se você não escolher nenhuma criatura ou se nenhuma criatura estiver ao alcance dele. O alvo repete a salvaguarda no final de ada um dos turnos dele, encerrando a magia em caso e sucesso. Nos seus turnos subsequentes, você deve executar a ção Usar Magia para manter o controle sobre o alvo, u a magia encerra.\n\nCorrente de Relâmpagos º Círculo, Evocação (Feiticeiro, Mago) empo de Conjuração: Ação lcance: 45 metros omponentes: V, S, M (três alfinetes de prata) uração: Instantânea Você lança um relâmpago em direção a um alvo à sua ista e no alcance da magia. Três relâmpagos então salam desse alvo para até três outros alvos à sua escolha, ada um dos quais deve estar a até 9 metros do primeio alvo. Um alvo pode ser uma criatura ou um objeto, e ode ser alvo de apenas um dos relâmpagos. Cada alvo realiza uma salvaguarda de Destreza, ofrendo 10d8 pontos de dano Elétrico se falhar, ou metade desse dano em caso de sucesso."
  },
  {
    "id": "corrente-de-relampagos",
    "name": "Corrente de Relâmpagos",
    "level": 6,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "45 m",
    "components": {
      "v": true,
      "s": true,
      "m": "três alfinetes de prata"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Raio salta para 1 alvo + até 3 outros a 9 m: 10d8 Elétrico (SG DES metade).",
    "description": "Você lança um relâmpago em direção a um alvo à sua vista e no alcance da magia. Três relâmpagos então saltam desse alvo para até três outros alvos à sua escolha, cada um dos quais deve estar a até 9 metros do primeiro alvo. Um alvo pode ser uma criatura ou um objeto, e pode ser alvo de apenas um dos relâmpagos. Cada alvo realiza uma salvaguarda de Destreza, sofrendo 10d8 pontos de dano Elétrico se falhar, ou metade desse dano em caso de sucesso.",
    "higherLevels": "Um raio adicional salta do primeiro alvo para outro alvo para cada círculo de espaço de magia acima de 6."
  },
  {
    "id": "crescer-espinhos",
    "name": "Crescer Espinhos",
    "level": 2,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "45 m",
    "components": {
      "v": true,
      "s": true,
      "m": "sete espinhos"
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "druida",
      "guardiao"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Esfera 6 m camuflada: Terreno Difícil e 2d4 Perfurante por 1,5 m movido.",
    "description": "Do solo, em uma Esfera de 6 metros de raio centrada em um ponto no alcance da magia, brotam estacas e espinhos duros. A área se torna Terreno Difícil pela duração da magia. Quando uma criatura se move para dentro ou na área da magia, ela sofre 2d4 pontos de dano Perfurante por cada 1,5 metro que percorre. A transformação do solo é camuflada para parecer natural. Qualquer criatura que não consiga ver a área quando a magia é conjurada deve executar uma ação Procurar e ser bem-sucedida em um teste de Sabedoria (Percepção ou Sobrevivência) contra a CD para evitar sua magia para reconhecer o terreno como perigoso antes de entrar nele."
  },
  {
    "id": "crescimento-de-plantas",
    "name": "Crescimento de Plantas",
    "level": 3,
    "school": "Transmutação",
    "castingTime": "Ação (Crescimento Excessivo) ou 8 horas (Fertilização)",
    "range": "45 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "druida",
      "guardiao"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Ação: selva densa (4 m/1 m) em 30 m. 8 horas: dobra colheita em 800 m por 1 ano.",
    "description": "Esta magia canaliza vitalidade para as plantas. O tempo de conjuração que você usa determina se a magia tem o efeito Crescimento Excessivo ou Fertilização, apresentados a seguir.\n\nCrescimento Excessivo. Escolha um ponto no alcance da magia. Todas as plantas normais em uma Esfera de 30 metros de raio centrada nesse ponto tornam-se espessas e crescem. Uma criatura que se move por essa área deve gastar 4 metros de deslocamento para cada 1 metro que se move. Você pode anular o efeito em uma ou mais áreas de qualquer tamanho dentro da área da magia. Fertilização. Todas as plantas em um raio de 800 metros centradas em um ponto no alcance da magia ficam fertilizadas por 365 dias. As plantas produzem o dobro da quantidade normal de alimento quando colhidas. Elas podem se beneficiar de apenas um Crescimento de Plantas por ano."
  },
  {
    "id": "criacao",
    "name": "Criação",
    "level": 5,
    "school": "Ilusão",
    "castingTime": "1 minuto",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um pincel"
    },
    "duration": "Especial",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Cria objeto de matéria vegetal ou mineral em Cubo de até 1,5 m.",
    "description": "Duração por material: vegetal (24 h), rocha/cristal (12 h), metais preciosos (1 h), pedras preciosas (10 min), adamantina/mitral (1 min).",
    "higherLevels": "Lado do Cubo aumenta em 1,5 m por círculo acima de 5."
  },
  {
    "id": "criar-chamas",
    "name": "Criar Chamas",
    "level": 0,
    "school": "Invocação",
    "castingTime": "Ação Bônus",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "10 minutos",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "druida"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Chama na mão (Luz Plena 6 m + 6 m) que arremessa por 1d8 Ígneo.",
    "description": "Uma chama bruxuleante surge em sua mão e permanece lá pela duração da magia. Enquanto estiver lá, a chao o ma não emite calor, não queima nada, e emite Luz Plena em um raio de 6 metros e Meia-luz por mais 6 metros. A magia se encerra se você a conjurar novamente. Até que a magia termine, você pode executar uma ação Usar Magia para arremessar a chama em uma criatura ou objeto a até 18 metros de você. Realize um ataque mágico à distância. Em caso de acerto, o alvo sofre 1d8 pontos de dano Ígneo.",
    "higherLevels": "O dano aumenta em 1d8 quando você atinge os níveis 5 (2d8), 11 (3d8) e 17 (4d8)."
  },
  {
    "id": "criar-comida-e-agua",
    "name": "Criar Comida e Água",
    "level": 3,
    "school": "Invocação",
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
      "clerigo",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Cria 20 kg de comida e 120 L de água potável (estraga em 24 h).",
    "description": "Você cria 20 quilos de comida e 120 litros de água potável no chão ou em recipientes no alcance da magia — ambos úteis para afastar os perigos da desnutrição e desidratação. A comida não é temperada, mas nutritiva e se parece com um alimento à sua escolha, e a água é limpa. A comida estraga após 24 horas se não for consumida."
  },
  {
    "id": "criar-mortos-vivos",
    "name": "Criar Mortos-Vivos",
    "level": 6,
    "school": "Necromancia",
    "castingTime": "1 minuto",
    "range": "3 m",
    "components": {
      "v": true,
      "s": true,
      "m": "ônix de 150+ PO por cadáver"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bruxo",
      "clerigo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "À noite, transforma até 3 cadáveres em Carniçais sob seu controle por 24 h.",
    "description": "Você pode conjurar esta magia apenas à noite. Escolha até três cadáveres de Humanoides Médios ou Pequenos no alcance da magia. Cada um se torna um Carniçal sob seu controle (veja também o Livro dos Monstros para o bloco de estatísticas). Como uma Ação Bônus em cada um dos seus turnos, você pode comandar mentalmente qualquer criatura que tenha animado com essa magia se a criatura estiver a até 36 metros de você (se você controlar várias criaturas, pode comandar qualquer uma delas ao mesmo tempo, emitindo o mesmo comando para elas). Você decide qual ação a criatura executa e para onde ela se move no próximo turno dela, ou pode emitir um comando geral, como proteger um determinado lugar. Se você não der nenhum comando, a criatura executa a ação Esquivar e move-se apenas para evitar dano. Uma vez dada uma ordem, a criatura continua a seguir a ordem até que a tarefa seja concluída. A criatura fica sob seu controle por 24 horas, após as quais ela deixa de obedecer a qualquer comando que você tenha dado a ela. Para manter o controle da criatura por mais 24 horas, é necessário conjurar esta magia na criatura antes que o período atual de 24 horas termine. Esse uso da magia reafirma seu controle sobre até três criaturas que você animou com essa magia em vez de animar novas.",
    "higherLevels": "Se você usar um espaço de magia de 7º círculo, você pode animar ou reafirmar o controle sobre quatro Carniçais. Se você usar um espaço de magia de 8º círculo, você pode animar ou reafirmar o controle sobre dois Carneçais ou Inumanos ou cinco Carniçais. Se você usar um espaço de magia de 9º círculo, poderá animar ou reafirmar o controle sobre seis Carniçais, três Carneçais ou Inumanos, ou duas Múmias. Veja também o Livro dos Monstros para esses blocos de estatísticas."
  },
  {
    "id": "criar-ou-destruir-agua",
    "name": "Criar ou Destruir Água",
    "level": 1,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true,
      "m": "uma mistura de água e areia"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "clerigo",
      "druida"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Cria ou destrói 40 L de água (ou apaga chamas / dispersa névoa em Cubo 9 m).",
    "description": "Você faz uma das seguintes coisas: Criar Água. Você cria até 40 litros de água limpa no alcance da magia em um recipiente aberto. Como alternativa, a água cai como chuva em um Cubo de 9 metros de lado no alcance da magia, extinguindo chamas expostas na área. Destruir Água. Você destrói até 40 litros de água em um recipiente aberto no alcance da magia. Como alternativa, você dispersa uma névoa em um Cubo de 9 metros de lado no alcance da magia.",
    "higherLevels": "Você cria ou destrói 40 litros adicionais de água, ou o tamanho do Cubo aumenta em 1,5 metro de lado, para cada círculo de espaço de magia acima de 1."
  },
  {
    "id": "criar-passagem",
    "name": "Criar Passagem",
    "level": 5,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true,
      "m": "uma pitada de sementes de gergelim"
    },
    "duration": "1 hora",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Abre passagem de até 1,5 m x 2,5 m x 6 m em madeira, gesso ou pedra.",
    "description": "Uma passagem aparece em um ponto à sua vista em uma superfície de madeira, gesso ou pedra (como uma parede, teto ou piso) no alcance e pela duração da magia. Você escolhe as dimensões da abertura: até 1,5 metro de largura, 2,5 metros de altura e 6 metros de profundidade. A passagem não cria instabilidade em uma estrutura ao seu redor. Quando a abertura desaparece, qualquer criatura ou objeto ainda na passagem criada pela magia é ejetado com segurança para um espaço desocupado mais próximo da superfície na qual você conjurou a magia."
  },
  {
    "id": "cupula-antivida",
    "name": "Cúpula Antivida",
    "level": 5,
    "school": "Abjuração",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 1 hora",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "druida"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Emanação 3 m bloqueia criaturas vivas (exceto Constructos e Mortos-Vivos).",
    "description": "Uma aura estende-se de você em uma Emanação de metros pela duração da magia. A aura impede que riaturas que não sejam Constructos e Mortos-Vivos assem ou alcancem através dela. Uma criatura afetada ode conjurar magias ou realizar ataques com armas à Distância ou com Extensão através da barreira. Se você se mover de modo que uma criatura afetada eja forçada a atravessar a barreira, a magia encerra.\n\nCura Completa º Círculo, Abjuração (Clérigo, Druida) empo de Conjuração: Ação lcance: 18 metros omponentes: V, S uração: Instantânea scolha uma criatura à sua vista e no alcance da magia. Uma energia positiva flui pelo alvo, restaurando 70 ontos de Vida. Esta magia também remove as condiões Cego, Envenenado e Surdo do alvo."
  },
  {
    "id": "cura-completa",
    "name": "Cura Completa",
    "level": 6,
    "school": "Abjuração",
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
      "clerigo",
      "druida"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Restaura 70 PV e remove Cego, Envenenado e Surdo.",
    "description": "Escolha uma criatura à sua vista e no alcance da magia. Uma energia positiva flui pelo alvo, restaurando 70 Pontos de Vida. Esta magia também remove as condições Cego, Envenenado e Surdo do alvo.",
    "higherLevels": "A cura aumenta em 10 para cada círculo de espaço de magia acima de 6."
  },
  {
    "id": "cura-completa-em-massa",
    "name": "Cura Completa em Massa",
    "level": 9,
    "school": "Abjuração",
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
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Divide 700 PV entre quaisquer criaturas visíveis no alcance e cura Cego/Envenenado/Surdo.",
    "description": "Uma onda de energia curativa flui de você para as criaturas ao seu redor. Você restaura até 700 Pontos de Vida, divididos à sua escolha entre qualquer número de criaturas à sua vista e no alcance da magia. Criaturas curadas por esta magia também têm as condições Cego, Envenenado e Surdo removidas."
  },
  {
    "id": "curar-ferimentos",
    "name": "Curar Ferimentos",
    "level": 1,
    "school": "Abjuração",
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
      "bardo",
      "clerigo",
      "druida",
      "guardiao",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Restaura 2d8 + modif. de conjuração em PV.",
    "description": "Uma criatura que você toca recupera um número de Pontos de Vida igual a 2d8 mais seu modificador de atributo de conjuração.",
    "higherLevels": "A cura aumenta em 2d8 para cada círculo de espaço de magia acima de 1."
  },
  {
    "id": "curar-ferimentos-em-massa",
    "name": "Curar Ferimentos em Massa",
    "level": 5,
    "school": "Abjuração",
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
      "clerigo",
      "druida"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Até 6 criaturas em Esfera 9 m recuperam 5d8 + modif. de conjuração em PV.",
    "description": "Uma onda de energia curativa sai de um ponto à sua vista e no alcance da magia. Escolha até seis criaturas em uma Esfera de 9 metros de raio centrada nesse ponto. Cada alvo recupera Pontos de Vida iguais a 5d8 mais o seu modificador de atributo de conjuração.",
    "higherLevels": "A cura aumenta em 1d8 para cada círculo de espaço de magia acima de 5."
  },
  {
    "id": "danacao",
    "name": "Danação",
    "level": 1,
    "school": "Encantamento",
    "castingTime": "Ação Bônus",
    "range": "27 m",
    "components": {
      "v": true,
      "s": true,
      "m": "o olho petrificado de uma salamandra"
    },
    "duration": "Concentração, até 1 hora",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bruxo"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "+1d6 Necrótico por acerto e Desvantagem em testes de 1 atributo.",
    "description": "Você coloca uma maldição em uma criatura à sua vista e no alcance da magia. Até que a magia termine, você causa 1d6 pontos de dano Necrótico adicional ao alvo sempre que o acertar com uma jogada de ataque. Além disso, escolha um atributo ao conjurar a magia. O alvo tem Desvantagem nos testes de atributo realizados com o atributo escolhido. Se o alvo é reduzido a 0 Pontos de Vida antes que esta magia termine, você pode executar uma ação Bônus em um turno posterior para amaldiçoar uma nova criatura.",
    "higherLevels": "Sua Concentração pode durar mais com um espaço de magia de 2º círculo (em até 4 horas), 3º–4º círculo (em até 8 horas) ou 5º círculo ou superior (em até 24 horas)."
  },
  {
    "id": "danca-irresistivel-de-otto",
    "name": "Dança Irresistível de Otto",
    "level": 6,
    "school": "Encantamento",
    "castingTime": "Ação",
    "range": "9 m",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Força criatura a dançar com Desvantagem em ataques/SG DES (SG SAB).",
    "description": "Uma criatura à sua vista e no alcance da magia deve realizar uma salvaguarda de Sabedoria. Em caso de sucesso, o alvo dança comicamente até o final do próximo turno dele, durante o qual ele deve gastar todo o movimento para dançar no mesmo lugar. Se falhar, o alvo tem a condição Enfeitiçado pela duração da magia. Enquanto Enfeitiçado, o alvo dança comicamente, deve usar todo o seu movimento para dançar no mesmo lugar e tem Desvantagem em salvaguardas de Destreza e jogadas de ataque, e outras a criaturas têm Vantagem em jogadas de ataque contra ele. Em cada um dos turnos do alvo, ele pode executar uma ação para se recompor e repetir a salvaguarda, encerrando a magia em caso de sucesso."
  },
  {
    "id": "de-carne-para-pedra",
    "name": "De Carne para Pedra",
    "level": 6,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true,
      "m": "uma pena de cocatriz"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "druida",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Petrifica uma criatura após 3 falhas de SG CON.",
    "description": "Você tenta transformar uma criatura à sua vista e no alcance da magia em pedra. O alvo realiza uma salvaguarda de Constituição. Se falhar, ele tem a condição Contido pela duração da magia. Em uma salvaguarda bem-sucedida, o Deslocamento dele é 0 até o início do seu próximo turno. Constructos são bem-sucedidos automaticamente na salvaguarda. Um alvo Contido realiza outra salvaguarda de Constituição no final de cada um dos turnos dele. Em caso de sucesso por três vezes contra esta magia, ela se encerra. Se falhar por três vezes, ele é transformado em pedra e tem a condição Petrificado pela duração da magia. Os sucessos e fracassos não precisam ser consecutivos; acompanhe ambos até que o alvo alcance três de um tipo. Se você mantiver sua Concentração nesta magia por toda a duração possível, o alvo tem a condição Petrificado até que a condição seja encerrada por Restauração Maior ou efeito mágico semelhante."
  },
  {
    "id": "dedo-da-morte",
    "name": "Dedo da Morte",
    "level": 7,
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
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "7d8 + 30 dano Necrótico (SG CON metade); Humanoide morto vira Zumbi.",
    "description": "Você libera energia negativa através de uma criatura à sua vista e no alcance da magia. O alvo realiza uma salvaguarda de Constituição, sofrendo 7d8 + 30 pontos de dano Necrótico se falhar ou metade desse dano em caso de sucesso. Um Humanoide morto por esta magia levanta-se no início do seu próximo turno como um Zumbi (veja o apêndice B) que segue suas ordens verbais."
  },
  {
    "id": "defensor-da-fe",
    "name": "Defensor da Fé",
    "level": 4,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "9 m",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "8 horas",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "clerigo"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Defensor espectral causa 20 Radiante a inimigos a 3 m (máx. 60 dano).",
    "description": "Um defensor espectral Grande aparece e paira pela duração da magia em um espaço desocupado à sua vista e no alcance da magia. O defensor ocupa esse espaço e não pode ser atingido, e aparece em uma forma apropriada para sua divindade ou panteão. Qualquer inimigo que se mova para um espaço a até 3 metros do defensor pela primeira vez em um turno ou inicie o turno lá realiza uma salvaguarda de Destreza, sofrendo 20 pontos de dano Radiante se falhar, ou metade desse dano em caso de sucesso. O defensor desaparece quando causa um total de 60 pontos de dano."
  },
  {
    "id": "desejo",
    "name": "Desejo",
    "level": 9,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Duplica qualquer magia de até 8º círculo ou remodela a realidade (com estresse).",
    "description": "Desejo é a magia mais poderosa que um mortal pode conjurar. Ao simplesmente falar em voz alta, você pode alterar a própria realidade. O uso básico dessa magia é duplicar qualquer outra magia de 8º círculo ou inferior. Ao usá-la dessa forma, você não precisa atender a nenhum requisito para conjurar essa magia, incluindo Componentes caros. A magia simplesmente surte efeito. e o a a e o a Como alternativa, você pode criar um dos seguintes efeitos à sua escolha: Aprendizado Repentino. Você substitui um dos seus talentos por outro talento para o qual seja elegível. Você perde todos os benefícios do talento antigo e obtém os benefícios do novo. Não é possível substituir um talento que seja pré-requisito para qualquer um dos seus outros talentos ou características. Criação de Objeto. Você cria um objeto no valor de até 25.000 PO que não seja um item mágico. O objeto pode ter no máximo 90 metros em qualquer dimensão e aparece em um espaço desocupado à sua vista, no chão. Imunidade à Magia. Você concede a até dez criaturas à sua vista imunidade a uma única magia ou outro efeito mágico por 8 horas. Refazer Jogada. Você desfaz um único evento recente, forçando uma nova jogada de qualquer jogada de dado realizada no último turno (incluindo o seu último turno). A realidade se remodela para acomodar o novo resultado. Por exemplo, uma magia Desejo pode desfazer uma falha na salvaguarda de um aliado ou um Acerto Crítico de um inimigo. Você pode forçar refazer a jogada com Vantagem ou Desvantagem, e escolher se usa o novo resultado ou a jogada original. Reformar a Realidade. Você pode expressar um desejo que não se encaixe nos outros efeitos. Para isso, declare seu desejo ao Mestre da maneira mais clara Um pequenino Clérigo conjura o Defensor da Fé para afastar um worg faminto. possível. O Mestre possui total liberdade para decidir o que acontece; quanto maior o desejo, maior a chance de algo dar errado. A magia pode falhar, o efeito desejado pode ser apenas parcialmente alcançado ou você pode enfrentar consequências inesperadas devido à forma como formulou seu desejo. Por exemplo, desejar que um vilão esteja morto pode levá-lo a um futuro em que o vilão já não está vivo, removendo o seu personagem do jogo. Desejar um item mágico Lendário ou um Artefato pode transportá-lo imediatamente ao local do atual proprietário. Se o desejo concedido afetar uma comunidade, região ou o mundo, é provável que você atraia inimigos poderosos. Se o desejo impactar uma divindade, os servos dela podem intervir rapidamente para impedir ou encorajar você a formular o desejo de uma determinada maneira. Se o desejo ameaçar o multiverso, a Cidade de Sigil ou a Senhora da Dor, você terá uma visão dela por um instante; ela balança a cabeça e o desejo falha. Resistência. Você concede a até dez criaturas à sua vista Resistência a um tipo de dano à sua escolha. Essa Resistência é permanente. Saúde Instantânea. Você permite a si mesmo e a até vinte criaturas à sua vista recuperar todos os Pontos de Vida, além de encerrar todos os efeitos sobre elas listados na magia Restauração Maior. O estresse de conjurar Desejo para produzir qualquer efeito além de duplicar outra magia enfraquece você. Após suportar esse estresse, sempre que conjurar uma magia até completar um Descanso Longo, você sofre 1d10 pontos de dano Necrótico por círculo da magia. Esse dano não pode ser reduzido ou evitado de nenhuma maneira. Além disso, seu valor de Força se torna 3 por 2d4 dias. Para cada um desses dias em que você descanse e realize apenas atividades leves, o tempo de recuperação diminui em 2 dias. Por fim, há 33% de chance de que você nunca mais consiga conjurar Desejo se sofrer esse estresse."
  },
  {
    "id": "desintegrar",
    "name": "Desintegrar",
    "level": 6,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true,
      "m": "uma pedra-ímã e poeira"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "SG DES ou 10d6 + 40 Energético; reduz a 0 PV = vira pó cinzento.",
    "description": "Você dispara um raio verde em um alvo à sua vista e no alcance da magia. O alvo pode ser uma criatura, um objeto não mágico ou uma criação de energia mágica, como a muralha criada por Muralha de Energia. Uma criatura alvo desta magia realiza uma salvaguarda de Destreza. Se falhar, o alvo sofre 10d6 + 40 pontos de dano Energético. Se esse dano reduz o alvo a 0 Pontos de Vida, ele e tudo o que não é mágico que está usando e carregando são desintegrados em pó cinza. O alvo só pode ser revivido por uma magia Desejo ou Ressurreição Verdadeira. Esta magia desintegra automaticamente um objeto não mágico Grande ou menor, ou uma criação de a o energia mágica. Se tal alvo for Enorme ou maior, esta magia desintegra uma porção de um Cubo de 3 metros de lado dele.",
    "higherLevels": "O dano aumenta em 3d6 para cada círculo de espaço de magia acima de 6."
  },
  {
    "id": "despedacar",
    "name": "Despedaçar",
    "level": 2,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true,
      "m": "uma lasca de mica"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Esfera 3 m: 3d8 dano Trovejante (SG CON metade; Constructo tem Desvantagem).",
    "description": "Um barulho alto irrompe de um ponto à sua escolha no alcance da magia. Cada criatura em uma esfera com raio de 3 metros centrada nesse ponto realiza uma salvaguarda de Constituição, sofrendo 3d8 pontos de dano Trovejante se falhar, ou metade desse dano em caso de sucesso. Um Constructo tem Desvantagem na salvaguarda. Um objeto não mágico que não esteja sendo usado ou carregado também sofre o dano se estiver na área da magia.",
    "higherLevels": "O dano aumenta em 1d8 para cada círculo de espaço de magia acima de 2."
  },
  {
    "id": "despertar",
    "name": "Despertar",
    "level": 5,
    "school": "Transmutação",
    "castingTime": "8 horas",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "ágata de 1.000+ PO (consumida)"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "druida"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Dá INT 10 e fala a uma Fera (INT ≤ 3) ou Planta; Enfeitiçada por 30 dias.",
    "description": "Você passa o tempo de conjuração traçando caminhos mágicos em uma pedra preciosa e, em seguida, toca o alvo. O alvo deve ser uma criatura do tipo Fera ou Planta com uma Inteligência de 3 ou menos, ou uma planta natural que não seja uma criatura. O alvo obtém um valor de Inteligência de 10 e a capacidade de falar um idioma que você conhece. Se o alvo for uma planta natural, ele se torna uma criatura do tipo Planta e recebe a capacidade de mover seus membros, raízes, videiras, trepadeiras e assim por diante, e obtém sentidos semelhantes aos de um humano. O Mestre escolhe as estatísticas apropriadas para a Planta desperta, como as estatísticas do Arbusto Desperto ou da Árvore Desperta no Livro dos Monstros. O alvo desperto tem a condição Enfeitiçado por 30 dias ou até que você ou seus aliados lhe causem dano. Quando essa condição termina, a criatura despertada decide qual atitude tem em relação a você."
  },
  {
    "id": "despistar",
    "name": "Despistar",
    "level": 5,
    "school": "Ilusão",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": false,
      "s": true
    },
    "duration": "Concentração, até 1 hora",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Fica Invisível enquanto cria cópia ilusória controlável.",
    "description": "Você tem a condição Invisível ao mesmo tempo que uma cópia ilusória sua aparece onde você está. A cópia permanece pela duração da magia, mas a invisibilidade termina imediatamente após você realizar uma jogada de ataque, causar dano ou conjurar uma magia. Com uma ação Usar Magia, você pode mover a cópia ilusória até duas vezes o seu Deslocamento e fazer com que ela gesticule, fale e se comporte da forma que você desejar. Ela é intangível e invulnerável. Você pode ver através dos olhos dela e ouvir pelos ouvidos dela, como se estivesse onde ela está."
  },
  {
    "id": "destruicao-atordoante",
    "name": "Destruição Atordoante",
    "level": 4,
    "school": "Encantamento",
    "castingTime": "Ação Bônus",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "+4d6 Psíquico no acerto e Atordoado (SG SAB).",
    "description": "Ação Bônus imediatamente após acertar com arma Corpo a Corpo ou Ataque Desarmado. +4d6 Psíquico e SG Sabedoria ou Atordoado até fim do próximo turno.",
    "higherLevels": "+1d6 por círculo acima de 4."
  },
  {
    "id": "destruicao-banidora",
    "name": "Destruição Banidora",
    "level": 5,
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
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "+5d10 Energético; se ≤ 50 PV, bane para semiplano (SG CAR).",
    "description": "O alvo atingido pela jogada de ataque sofre um adicional de 5d10 pontos de dano Energético do ataque. Se o ataque reduzir o alvo a 50 Pontos de Vida ou menos, o alvo deve ser bem-sucedido em uma salvaguarda de Carisma ou é transportado para um semiplano inofensivo pela duração da magia. Enquanto estiver lá, o alvo tem a condição Incapacitado. Quando a magia termina, o alvo reaparece no espaço que deixou ou no espaço desocupado mais próximo se esse espaço estiver ocupado.\n\nDestruição Cauterizante º Círculo, Evocação (Paladino) empo de Conjuração: Ação Bônus, que você realiza imediatamente após acertar um alvo com uma arma Corpo a Corpo ou um Ataque Desarmado lcance: Pessoal omponente: V uração: 1 minuto Ao acertar o alvo, o ataque causa 1d6 pontos de dano gneo adicional. No início de cada turno do alvo, até ue a magia termine, ele sofre 1d6 pontos de dano gneo e, então, realiza uma salvaguarda de Constituião. Se falhar, a magia continua; se for bem-sucedido, a magia se encerra."
  },
  {
    "id": "destruicao-cauterizante",
    "name": "Destruição Cauterizante",
    "level": 1,
    "school": "Evocação",
    "castingTime": "Ação Bônus",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "1 minuto",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "+1d6 Ígneo e queima por 1d6/turno (SG CON).",
    "description": "Ao acertar o alvo, o ataque causa 1d6 pontos de dano Ígneo adicional. No início de cada turno do alvo, até que a magia termine, ele sofre 1d6 pontos de dano Ígneo e, então, realiza uma salvaguarda de Constituição. Se falhar, a magia continua; se for bem-sucedido, a magia se encerra.",
    "higherLevels": "Todo dano aumenta em 1d6 para cada círculo de espaço de magia acima de 1."
  },
  {
    "id": "destruicao-cegante",
    "name": "Destruição Cegante",
    "level": 3,
    "school": "Evocação",
    "castingTime": "Ação Bônus",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "1 minuto",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "+3d8 Radiante e Cego (SG CON ao fim dos turnos).",
    "description": "O alvo atingido pelo ataque sofre 3d8 pontos de dano Radiante adicionais e tem a condição Cego até que a magia termine. No final de cada um dos turnos dele, o alvo Cego realiza uma salvaguarda de Constituição, encerrando a magia em caso de sucesso.",
    "higherLevels": "O dano adicional aumenta em 1d8 para cada círculo de espaço de magia acima de 3."
  },
  {
    "id": "destruicao-colerica",
    "name": "Destruição Colérica",
    "level": 1,
    "school": "Necromancia",
    "castingTime": "Ação Bônus",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "1 minuto",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "+1d6 Necrótico e Amedrontado (SG SAB).",
    "description": "O alvo sofre 1d6 pontos de dano Necrótico adicionais do ataque e deve ser bem-sucedido em uma salvaguarda de Sabedoria ou tem a condição Amedrontado até que a magia termine. No final de cada um dos turnos dele, o alvo Amedrontado repete a salvaguarda, encerrando a magia em caso de sucesso.",
    "higherLevels": "O dano aumenta em 1d6 pontos para cada círculo de espaço de magia acima de 1."
  },
  {
    "id": "destruicao-divina",
    "name": "Destruição Divina",
    "level": 1,
    "school": "Evocação",
    "castingTime": "Ação Bônus",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "+2d8 Radiante (+1d8 vs Ínfero ou Morto-Vivo).",
    "description": "O alvo sofre 2d8 pontos de dano Radiante adicionais do ataque. O dano aumenta em 1d8 se o alvo for um Ínfero ou um Morto-vivo.",
    "higherLevels": "O dano aumenta em 1d8 para cada círculo de espaço de magia acima de 1."
  },
  {
    "id": "destruicao-estrondosa",
    "name": "Destruição Estrondosa",
    "level": 1,
    "school": "Evocação",
    "castingTime": "Ação Bônus",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "+2d6 Trovejante e empurra 3 m / Caído (SG FOR).",
    "description": "Seu ataque soa como um trovão audível a até 90 metros de você, e o alvo sofre 2d6 pontos de dano Trovejante adicionais do ataque. Além disso, se o alvo Uma anã Paladina fortalece sua arma com Destruição Divina, desencadeando a ira sagrada em ínferos Mezzoloths. for uma criatura, ele deve ser bem-sucedido em uma salvaguarda de Força ou é empurrado 3 metros para longe de você e tem a condição Caído.",
    "higherLevels": "O dano aumenta em 1d6 pontos para cada círculo de espaço de magia acima de 1."
  },
  {
    "id": "destruicao-radiante",
    "name": "Destruição Radiante",
    "level": 2,
    "school": "Transmutação",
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
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "+2d6 Radiante, brilha e ataques contra alvo têm Vantagem (anula Invisível).",
    "description": "O alvo atingido pelo ataque sofre um adicional de 2d6 pontos de dano Radiante. Até que a magia termine, o alvo emite Luz Plena em um raio de 1,5 metro, e jogadas de ataque contra ele têm Vantagem e ele não pode se beneficiar da condição Invisível.",
    "higherLevels": "O dano aumenta em 1d6 para cada círculo de espaço de magia acima de 2."
  },
  {
    "id": "detectar-magia",
    "name": "Detectar Magia",
    "level": 1,
    "school": "Adivinhação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": true,
    "classIds": [
      "bardo",
      "bruxo",
      "clerigo",
      "druida",
      "feiticeiro",
      "guardiao",
      "mago",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Sente a presença e escola de auras mágicas a até 9 m.",
    "description": "Pela duração da magia, você sente a presença de efeitos mágicos a até 9 metros de você. Se você sentir tais efeitos, pode executar a ação Usar Magia para ver uma aura fraca ao redor de qualquer criatura ou objeto visível na área que contém a magia, e se um efeito foi criado por uma magia, você descobre a escola dessa magia. A magia é bloqueada por 30 centímetros de pedra, terra ou madeira, 2,5 centímetros de metal ou uma folha fina de chumbo."
  },
  {
    "id": "detectar-o-bem-e-o-mal",
    "name": "Detectar o Bem e o Mal",
    "level": 1,
    "school": "Adivinhação",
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
      "clerigo",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Localiza Aberração, Celestial, Elemental, Feérico, Ínfero, Morto-Vivo ou Consagrar a 9 m.",
    "description": "Pela duração da magia, você sente a localização de qualquer Aberração, Celestial, Elemental, Feérico, Ínfero ou Morto-Vivo a até 9 metros de você. Você também sente se a magia Consagrar está ativa lá e, em caso afirmativo, onde. A magia é bloqueada por 30 centímetros de pedra, terra ou madeira, 2,5 centímetros de metal ou uma folha fina de chumbo."
  },
  {
    "id": "detectar-pensamentos",
    "name": "Detectar Pensamentos",
    "level": 2,
    "school": "Adivinhação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "1 Peça de Cobre"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Sente presenças pensantes e lê pensamentos superficiais a 9 m.",
    "description": "Você ativa um dos efeitos abaixo. Até que a magia termine, você pode ativar qualquer um dos efeitos como uma ação Usar Magia em seus turnos posteriores. Sentir Pensamentos. Você sente a presença de pensamentos a até 9 metros de você que pertencem a criaturas que conhecem idiomas ou são telepáticas. Você não lê os pensamentos, mas sabe o que uma criatura presente está pensando. A magia é bloqueada por 30 centímetros de pedra, terra ou madeira, 2,5 centímetros de metal ou uma folha fina de chumbo. Ler Pensamentos. Escolha uma criatura à sua vista a até 9 metros de você ou uma criatura a até 9 metros de você que você tenha detectado com a opção Sentir Pensamentos. Você agora descobre o que mais se destaca o pensamento do alvo. Se o alvo não souber nenhum dioma e não for telepático, você não descobre nada. Como uma ação Usar Magia em seu próximo turno, ocê pode tentar sondar mais profundamente a mente o alvo. Se você investigar mais profundamente, o alvo ealiza uma salvaguarda de Sabedoria. Se falhar, você escobre o raciocínio, as emoções e algo que paira na mente dele (como preocupação, amor ou ódio). Em aso de sucesso, a magia encerra. De qualquer forma, alvo sabe que você está sondando a mente dele e, até ue você desvie sua atenção da mente do alvo, o alvo ode executar uma ação no turno dele para realizar um este de Inteligência (Arcanismo) contra a CD para eviar sua magia, encerrando a magia em caso de sucesso.\n\nDetectar Veneno e Doença º Círculo, Adivinhação (Clérigo, Druida, Guardião, aladino) empo de Conjuração: Ação ou Ritual lcance: Pessoal omponentes: V, S, M (uma folha de teixo) uração: Concentração, até 10 minutos ela duração da magia, você sente a localização de veenos, criaturas venenosas ou peçonhentas e contágios mágicos a até 9 metros de você. Você sente o tipo de eneno, criatura ou contágio em cada caso. A magia é bloqueada por 30 centímetros de pedra, erra ou madeira, 2,5 centímetros de metal ou uma olha fina de chumbo.\n\nDisco Flutuante de Tenser º Círculo, Invocação (Mago) empo de Conjuração: Ação ou Ritual lcance: 9 metros omponentes: V, S, M (uma gota de mercúrio) uração: 1 hora sta magia cria um disco circular horizontal formado e energia com 1 metro de diâmetro e 2,5 centímetros e altura, que flutua a 1 metro do chão em um espaço esocupado à sua escolha, à sua vista e no alcance da magia. O disco permanece pela duração da magia e pode arregar até 225 quilos. Se mais peso for colocado sobre le, a magia se encerra e tudo no disco cai no chão. O disco fica imóvel enquanto você estiver a até 6 metros dele. Se você se mover a mais de 6 metros de istância dele, o disco segue você, permanecendo a até metros de distância. Ele pode atravessar terrenos rregulares, subir ou descer escadas, declives e afins, mas não pode atravessar uma mudança de elevação de metros ou mais. Por exemplo, o disco não pode se mover através de um fosso de 3 metros de profundiade, nem poderia deixar tal fosso se fosse criado no undo dele. Se você se mover a mais de 30 metros do disco (normalmente porque ele não pode se mover em torno de m obstáculo para segui-lo), a magia encerra.\n\nUm Mago Vermelho de Thay ordena que servos esqueléticos empilhem tesouros no disco do Disco Flutuante de Tenser."
  },
  {
    "id": "detectar-veneno-e-doenca",
    "name": "Detectar Veneno e Doença",
    "level": 1,
    "school": "Adivinhação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "uma folha de teixo"
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": true,
    "classIds": [
      "clerigo",
      "druida",
      "guardiao",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Localiza venenos, criaturas peçonhentas e contágios mágicos a 9 m.",
    "description": "Pela duração da magia, você sente a localização de venenos, criaturas venenosas ou peçonhentas e contágios mágicos a até 9 metros de você. Você sente o tipo de veneno, criatura ou contágio em cada caso. A magia é bloqueada por 30 centímetros de pedra, terra ou madeira, 2,5 centímetros de metal ou uma folha fina de chumbo."
  },
  {
    "id": "disco-flutuante-de-tenser",
    "name": "Disco Flutuante de Tenser",
    "level": 1,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true,
      "m": "uma gota de mercúrio"
    },
    "duration": "1 hora",
    "concentration": false,
    "ritual": true,
    "classIds": [
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Disco flutuante de 1 m que segue você carregando até 225 quilos.",
    "description": "Esta magia cria um disco circular horizontal formado de energia com 1 metro de diâmetro e 2,5 centímetros de altura, que flutua a 1 metro do chão em um espaço desocupado à sua escolha, à sua vista e no alcance da magia. O disco permanece pela duração da magia e pode carregar até 225 quilos. Se mais peso for colocado sobre ele, a magia se encerra e tudo no disco cai no chão. O disco fica imóvel enquanto você estiver a até 6 metros dele. Se você se mover a mais de 6 metros de distância dele, o disco segue você, permanecendo a até 6 metros de distância. Ele pode atravessar terrenos rregulares, subir ou descer escadas, declives e afins, mas não pode atravessar uma mudança de elevação de 3 metros ou mais. Por exemplo, o disco não pode se mover através de um fosso de 3 metros de profundidade, nem poderia deixar tal fosso se fosse criado no fundo dele. Se você se mover a mais de 30 metros do disco (normalmente porque ele não pode se mover em torno de um obstáculo para segui-lo), a magia encerra.\n\nUm Mago Vermelho de Thay ordena que servos esqueléticos empilhem tesouros no disco do Disco Flutuante de Tenser."
  },
  {
    "id": "disfarcar-se",
    "name": "Disfarçar-se",
    "level": 1,
    "school": "Ilusão",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "1 hora",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Altera ilusoriamente sua aparência e roupas (±30 cm de altura).",
    "description": "Você faz com que você mesmo — incluindo suas roupas armaduras, armas e outros pertences — pareça diferente até que a magia termine. Você pode parecer 30 centímetros mais baixo ou mais alto e pode parecer mais pesado ou mais leve. Você deve adotar uma forma que tenha a mesma disposição básica de membros que você. Caso contrário, a extensão da ilusão depende de você. As mudanças causadas por esta magia falham em uma inspeção física. Por exemplo, se você usar esta magia para adicionar um chapéu ao seu traje, objetos passarão através do chapéu, e qualquer um que o tocar não sentirá nada. Para descobrir se você está disfarçado, uma criatura deve executar a ação Analisar para inspecionar sua aparência e ser bem-sucedido em um teste de Inteligência (Investigação) contra a CD para evitar sua magia."
  },
  {
    "id": "dissipar-magia",
    "name": "Dissipar Magia",
    "level": 3,
    "school": "Abjuração",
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
      "clerigo",
      "druida",
      "feiticeiro",
      "guardiao",
      "mago",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Encerra magias de até 3º círculo (4º+: teste de atributo CD 10 + círculo).",
    "description": "Escolha uma criatura, objeto ou efeito mágico no alcance da magia. Qualquer magia ativa de 3º círculo ou inferior no alvo é encerrada. Para cada magia ativa de 4º círculo ou superior no alvo, realize um teste de atributo usando seu atributo de conjuração (CD 10 mais o círculo da magia alvo). Se falhar, a magia continua; se for bem-sucedido, a magia se encerra.",
    "higherLevels": "Você encerra automaticamente uma magia no alvo se o círculo da magia for igual ou inferior ao círculo do espaço de magia que você usa."
  },
  {
    "id": "dissipar-o-bem-e-o-mal",
    "name": "Dissipar o Bem e o Mal",
    "level": 5,
    "school": "Abjuração",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "prata e ferro em pó"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "clerigo",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Desvantagem contra você para extraplanares; permite Exorcizar ou Quebrar Encantamento.",
    "description": "Celestiais, Elementais, Feéricos, Ínferos e Mortos-Vivos têm Desvantagem ao atacá-lo. Ação Usar Magia encerra magia para Exorcizar (SG CAR) ou Quebrar Encantamento."
  },
  {
    "id": "dominar-fera",
    "name": "Dominar Fera",
    "level": 4,
    "school": "Encantamento",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "druida",
      "feiticeiro",
      "guardiao"
    ],
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Controla telepaticamente uma Fera Enfeitiçada (SG SAB).",
    "description": "Fera faz SG Sabedoria (Vantagem se em combate contra vocês). Em falha, obedece comandos telepáticos e repete SG ao sofrer dano.",
    "higherLevels": "Duração: 5º (10 min), 6º (1 h), 7º+ (8 h)."
  },
  {
    "id": "dominar-monstro",
    "name": "Dominar Monstro",
    "level": 8,
    "school": "Encantamento",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true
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
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Controla telepaticamente qualquer criatura Enfeitiçada (SG SAB).",
    "description": "Uma criatura à sua vista e no alcance da magia deve ser bem-sucedida em uma salvaguarda de Sabedoria ou tem a condição Enfeitiçado pela duração da magia. O alvo tem Vantagem na salvaguarda se você ou seus aliados estiverem lutando contra ele. Sempre que o alvo sofre dano, ele repete a salvaguarda, encerrando a magia em caso de sucesso. Você tem um vínculo telepático com o alvo Enfeitiçado enquanto vocês dois estão no mesmo plano de existência. No seu turno, você pode usar este vínculo para emitir comandos para o alvo (nenhuma ação é necessária), como “Ataque essa criatura”, “Mova-se para lá” ou “Busque aquele objeto”. O alvo faz o possível para obedecer no turno dele. Se ele concluir um pedido e não receber mais instruções de você, ele age e se move como quiser, concentrando-se em se proteger. Você pode ordenar o alvo a executar uma Reação, mas deve executar sua própria Reação para tanto.",
    "higherLevels": "Sua Concentração pode durar mais com um espaço de magia de 9º círculo (em até 8 horas)."
  },
  {
    "id": "dominar-pessoa",
    "name": "Dominar Pessoa",
    "level": 5,
    "school": "Encantamento",
    "castingTime": "Ação",
    "range": "18 m",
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
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Controla telepaticamente um Humanoide Enfeitiçado (SG SAB).",
    "description": "Um humanoide à sua vista e no alcance da magia dev ser bem-sucedido em uma salvaguarda de Sabedoria ou tem a condição Enfeitiçado pela duração da magia O alvo tem Vantagem na salvaguarda se você ou seus aliados estiverem lutando contra ele. Sempre que o alvo sofre dano, ele repete a salvaguarda, encerrando magia em caso de sucesso. Você tem um vínculo telepático com o alvo Enfeitiç do enquanto vocês dois estão no mesmo plano de exi tência. No seu turno, você pode usar este vínculo par emitir comandos para o alvo (nenhuma ação é necessária), como “Ataque essa criatura”, “Mova-se para lá ou “Busque aquele objeto”. O alvo faz o possível para obedecer no turno dele. Se ele concluir um pedido e não receber mais instruções de você, ele age e se mov como quiser, concentrando-se em se proteger. Você pode ordenar o alvo a executar uma Reação, mas deve executar sua própria Reação para tanto.",
    "higherLevels": "Duração: 6º (10 min), 7º (1 h), 8º+ (8 h)."
  },
  {
    "id": "duelo-compelido",
    "name": "Duelo Compelido",
    "level": 1,
    "school": "Encantamento",
    "castingTime": "Ação Bônus",
    "range": "9 m",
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
    "source": "Livro do Jogador 2024 (págs. 239–275)",
    "sourceStatus": "doc",
    "summary": "Obriga alvo a focar ataques em você e não afastar mais de 9 m (SG SAB).",
    "description": "Você tenta obrigar uma criatura a um duelo. Uma criatura à sua vista e no alcance da magia realiza uma salvaguarda de Sabedoria. Se falhar, o alvo tem Desvantagem nas jogadas de ataque contra criaturas que não sejam você, e não pode se mover voluntariamente para um espaço a mais de 9 metros de você. A magia encerra se você realizar uma jogada de ataque contra uma criatura que não seja o alvo, se você conjurar uma magia em um inimigo que não seja o alvo, se um aliado seu causar dano ao alvo ou se você terminar seu turno a mais de 9 metros de distância do alvo."
  }
];
