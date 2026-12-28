import { CharacterClass } from '../../types/dnd2024';

/**
 * Classe Artífice (Eberron: Forge of the Artificer — EFA, D&D 2024).
 * Transposta e traduzida integralmente para PT-BR (sem omissões ou resumos, medidas no sistema métrico).
 */
export const ARTIFICER_CLASS: CharacterClass = {
  id: 'artifice',
  name: 'Artífice',
  source: 'eb-forge',
  sourceStatus: 'doc',
  summary:
    'Mestre da invenção que canaliza magia por meio de objetos e ferramentas, criando itens mágicos replicados e escolhendo entre Alquimista, Armeiro, Artilheiro, Ferreiro de Batalha ou Cartógrafo.',
  hitDie: 8,
  primaryAbilities: ['int'],
  savingThrowProficiencies: ['con', 'int'],
  armorTraining: ['Leves', 'Médias', 'Escudos'],
  weaponProficiencies: ['Armas Simples'],
  toolProficiencies: [
    'Ferramentas de Ladrão',
    'Ferramentas de Funileiro',
    '1 Ferramenta de Artesão à escolha',
  ],
  skillChoiceCount: 2,
  skillOptions: [
    'arcana',
    'history',
    'investigation',
    'medicine',
    'nature',
    'perception',
    'sleight_of_hand',
  ],
  startingEquipmentOptions: [
    {
      id: 'artifice-a',
      label: 'Opção A — Inventor equipado',
      items: [
        'Armadura de Couro Batido',
        'Adaga',
        'Ferramentas de Ladrão',
        'Ferramentas de Funileiro',
        'Pacote de Explorador de Masmorra',
      ],
      gold: 16,
    },
    {
      id: 'artifice-b',
      label: 'Opção B — Ouro inicial',
      items: [],
      gold: 150,
    },
  ],
  spellcasting: {
    ability: 'int',
    casterType: 'half',
    spellListId: 'artifice',
    preparesSpells: true,
    focus: 'Ferramentas de Ladrão, Ferramentas de Funileiro ou Ferramenta de Artesão com proficiência',
  },
  subclassUnlockLevel: 3,
  subclasses: [
    {
      id: 'efa-alquimista',
      name: 'Alquimista',
      source: 'eb-forge',
      summary:
        'Especialista em combinar reagentes para criar elixires experimentais e poções mágicas que concedem vida ou a drenam.',
      features: [
        {
          id: 'art-alq-3-tools',
          level: 3,
          name: 'Ferramentas do Ofício',
          description:
            'Você recebe os seguintes benefícios.\n\nProficiência em Ferramentas. Você adquire proficiência em Suprimentos de Alquimista e Kit de Herbalismo. Se já possuir uma dessas proficiências, adquire proficiência em outro tipo de Ferramenta de Artesão à sua escolha (ou em dois outros tipos se já possuir ambas).\n\nFabricação de Poções. Quando você prepara uma poção usando as regras de fabricação do Guia do Mestre, o tempo necessário para fabricá-la é reduzido pela metade.',
        },
        {
          id: 'art-alq-3-spells',
          level: 3,
          name: 'Magias de Alquimista',
          description:
            'Quando você atinge um nível de Artífice especificado na tabela Magias de Alquimista, você passa a ter sempre preparadas as magias listadas (elas não contam no seu limite de magias preparadas, mas contam como magias de Artífice para você).\n\n• Nível 3: Palavra Curativa, Raio Nauseante\n• Nível 5: Esfera Flamejante, Flecha Ácida de Melf\n• Nível 9: Forma Gasosa, Palavra Curativa em Massa\n• Nível 13: Proteção Contra a Morte, Esfera Vitriólica\n• Nível 17: Nuvem Mortal, Reviver os Mortos',
        },
        {
          id: 'art-alq-3-elixir',
          level: 3,
          name: 'Elixir Experimental',
          description:
            'Sempre que você completar um Descanso Longo segurando Suprimentos de Alquimista, pode usar essa ferramenta para produzir magicamente dois elixires. Para cada elixir, role na tabela Elixir Experimental para determinar o efeito, que é ativado quando alguém bebe o elixir. O elixir surge em um frasco, e o frasco desaparece quando o elixir é bebido ou derramado. Se restar algum elixir quando você completar um Descanso Longo, o elixir e seu frasco desaparecem.\n\nTabela Elixir Experimental (1d6):\n• 1 — Celeridade: O Deslocamento de quem bebe aumenta em 3 m por 1 hora. Esse bônus aumenta quando você atinge os níveis 9 (4,5 m) e 15 (6 m) de Artífice.\n• 2 — Resiliência: Quem bebe recebe +1 de bônus na CA por 10 minutos. A duração aumenta quando você atinge os níveis 9 (1 hora) e 15 (8 horas) de Artífice.\n• 3 — Ousadia: Quem bebe pode rolar 1d4 e adicionar o resultado a todas as jogadas de ataque e salvaguardas que fizer durante o próximo minuto. A duração aumenta nos níveis 9 (10 minutos) e 15 (1 hora) de Artífice.\n• 4 — Voo: Quem bebe recebe um Deslocamento de Voo de 3 m por 10 minutos. O Deslocamento de Voo aumenta nos níveis 9 (6 m) e 15 (9 m) de Artífice.\n• 5 — Escolha: Você determina o efeito do elixir escolhendo uma das outras linhas desta tabela.\n• 6 — Cura: Quem bebe recupera uma quantidade de Pontos de Vida igual a 2d8 mais seu modificador de Inteligência. Os Pontos de Vida restaurados aumentam em 1d8 nos níveis 9 (3d8) e 15 (4d8) de Artífice.\n\nBebendo um Elixir. Como uma Ação Bônus, uma criatura pode beber o elixir ou administrá-lo a outra criatura a até 1,5 m de si.\n\nCriando Elixires Adicionais. Como uma ação Usar Magia segurando Suprimentos de Alquimista, você pode gastar um espaço de magia para criar outro elixir. Ao fazer isso, você escolhe o efeito dele na tabela Elixir Experimental em vez de rolar.\n\nAo atingir certos níveis de Artífice, você pode criar elixires adicionais ao final de cada Descanso Longo: um total de três no nível 5, quatro no nível 9 e cinco no nível 15.',
        },
        {
          id: 'art-alq-5-savant',
          level: 5,
          name: 'Sábio Alquímico',
          description:
            'Sempre que você conjurar uma magia usando seus Suprimentos de Alquimista como Foco de Conjuração, você recebe um bônus em uma rolagem da magia. Essa rolagem deve restaurar Pontos de Vida ou ser uma rolagem de dano que cause dano Ácido, Ígneo ou Venenoso. O bônus é igual ao seu modificador de Inteligência (bônus mínimo de +1).',
        },
        {
          id: 'art-alq-9-reagents',
          level: 9,
          name: 'Reagentes Restauradores',
          description:
            'Você pode conjurar Restauração Menor sem gastar um espaço de magia e sem preparar a magia, desde que use Suprimentos de Alquimista como Foco de Conjuração. Você pode fazer isso um número de vezes igual ao seu modificador de Inteligência (mínimo de uma vez) e recupera todos os usos gastos quando completa um Descanso Longo.',
        },
        {
          id: 'art-alq-15-mastery',
          level: 15,
          name: 'Maestria Química',
          description:
            'Você recebe os seguintes benefícios.\n\nErupção Alquímica. Quando você conjura uma magia de Artífice que cause dano Ácido, Ígneo ou Venenoso a um alvo, você também pode causar 2d8 pontos de dano Energético a esse alvo. Você pode usar este benefício apenas uma vez em cada um dos seus turnos.\n\nResistência Química. Você adquire Resistência a dano Ácido e dano Venenoso. Você também adquire Imunidade à condição Envenenado.\n\nCaldeirão Conjurado. Você pode conjurar Caldeirão Borbulhante de Tasha sem gastar um espaço de magia, sem preparar a magia e sem componentes Materiais, desde que use Suprimentos de Alquimista como Foco de Conjuração. Uma vez que use esta característica, você não pode usá-la novamente até completar um Descanso Longo.',
        },
      ],
    },
    {
      id: 'efa-armeiro',
      name: 'Armeiro',
      source: 'eb-forge',
      summary:
        'Modifica armaduras para funcionarem como uma segunda pele, aprimorando magia, desferindo ataques potentes e formando uma defesa formidável.',
      features: [
        {
          id: 'art-arm-3-tools',
          level: 3,
          name: 'Ferramentas do Ofício',
          description:
            'Você recebe os seguintes benefícios.\n\nTreinamento com Armadura. Você adquire treinamento com armaduras Pesadas.\n\nProficiência em Ferramentas. Você adquire proficiência em Ferramentas de Ferreiro. Se já possuir esta proficiência, adquire proficiência em outro tipo de Ferramenta de Artesão à sua escolha.\n\nFabricação de Armaduras. Quando você fabrica uma armadura não mágica ou mágica, o tempo necessário para fabricá-la é reduzido pela metade.',
        },
        {
          id: 'art-arm-3-spells',
          level: 3,
          name: 'Magias de Armeiro',
          description:
            'Quando você atinge um nível de Artífice especificado na tabela Magias de Armeiro, você passa a ter sempre preparadas as magias listadas (elas não contam no seu limite de magias preparadas, mas contam como magias de Artífice para você).\n\n• Nível 3: Mísseis Mágicos, Onda Trovejante\n• Nível 5: Reflexos, Despedaçar\n• Nível 9: Padrão Hipnótico, Relâmpago\n• Nível 13: Escudo Ardente, Invisibilidade Maior\n• Nível 17: Criar Passagem, Muralha de Energia',
        },
        {
          id: 'art-arm-3-arcane',
          level: 3,
          name: 'Armadura Arcana',
          description:
            'Como uma ação Usar Magia enquanto tiver Ferramentas de Ferreiro em mãos, você pode transformar um conjunto de armadura que esteja vestindo em uma Armadura Arcana. A armadura continua sendo uma Armadura Arcana até você vestir outro conjunto de armadura ou morrer.\n\nVocê recebe os seguintes benefícios enquanto estiver vestindo sua Armadura Arcana.\n\nSem Requisito de Força. Se a armadura normalmente possuir um requisito de Força, a Armadura Arcana não possui esse requisito para você.\n\nVestir e Remover Rápido. Você pode vestir ou remover a armadura como uma ação Usar Objeto. A armadura não pode ser removida contra a sua vontade.\n\nFoco de Conjuração. Você pode usar a Armadura Arcana como Foco de Conjuração para suas magias de Artífice.',
        },
        {
          id: 'art-arm-3-model',
          level: 3,
          name: 'Modelo de Armadura',
          description:
            'Você pode personalizar sua Armadura Arcana. Ao fazê-lo, escolha um dos seguintes modelos de armadura: Colosso (Dreadnaught), Guardião ou Infiltrador. O modelo escolhido concede benefícios especiais enquanto você o vestir.\n\nCada modelo inclui uma arma especial. Quando você ataca com essa arma, pode adicionar seu modificador de Inteligência, em vez do seu modificador de Força ou Destreza, às jogadas de ataque e dano.\n\nVocê pode mudar o modelo da armadura sempre que completar um Descanso Curto ou Longo, se tiver Ferramentas de Ferreiro em mãos.\n\nColosso. Você projeta sua armadura para se tornar um titã imponente em batalha:\n• Demolidor Energético. Uma bola de demolição ou marreta arcana se projeta da sua armadura. O demolidor conta como uma arma Simples Corpo a Corpo com a propriedade Alcance e causa 1d10 pontos de dano Energético em um acerto. Se você atingir uma criatura que seja pelo menos um tamanho menor que você com o demolidor, pode empurrá-la até 3 m em linha reta para longe de você ou puxá-la até 3 m em sua direção.\n• Estatura Gigante. Como uma Ação Bônus, você transforma e aumenta sua armadura por 1 minuto. Pela duração, seu alcance aumenta em 1,5 m e, se você for menor que Grande, torna-se Grande, junto com tudo o que estiver vestindo. Se não houver espaço suficiente para aumentar seu tamanho, ele não muda. Você pode usar esta Ação Bônus um número de vezes igual ao seu modificador de Inteligência (mínimo de uma vez) e recupera todos os usos gastos quando completa um Descanso Longo.\n\nGuardião. Você projeta sua armadura para estar na linha de frente do conflito:\n• Pulso Trovejante. Você pode descarregar explosões concussivas com golpes da sua armadura. O pulso conta como uma arma Simples Corpo a Corpo e causa 1d8 pontos de dano Trovejante em um acerto. Uma criatura atingida pelo pulso tem Desvantagem em jogadas de ataque contra alvos que não sejam você até o início do seu próximo turno.\n• Campo Defensivo. Enquanto estiver Ensanguentado (com metade ou menos dos Pontos de Vida máximos), você pode usar uma Ação Bônus para receber Pontos de Vida Temporários iguais ao seu nível de Artífice. Você perde esses Pontos de Vida Temporários se remover a armadura.\n\nInfiltrador. Você personaliza sua armadura para empreitadas mais sutis:\n• Lançador de Relâmpagos. Um nó semelhante a uma gema aparece na sua armadura, do qual você pode disparar raios. O lançador conta como uma arma Simples à Distância com alcance normal de 27 m e alcance longo de 90 m, e causa 1d6 pontos de dano Elétrico em um acerto. Uma vez em cada um dos seus turnos, ao atingir uma criatura com o lançador, você pode causar 1d6 pontos de dano Elétrico extra a esse alvo.\n• Passos Potencializados. Seu Deslocamento aumenta em 1,5 m.\n• Campo Amortecedor. Você tem Vantagem em testes de Destreza (Furtividade). Se a armadura impuser Desvantagem nesses testes, a Vantagem e a Desvantagem se cancelam normalmente.',
        },
        {
          id: 'art-arm-5-extra',
          level: 5,
          name: 'Ataque Extra',
          description:
            'Você pode atacar duas vezes em vez de uma sempre que executar a ação Atacar no seu turno.',
        },
        {
          id: 'art-arm-9-improved',
          level: 9,
          name: 'Armeiro Aprimorado',
          description:
            'Você recebe os seguintes benefícios.\n\nReplicação de Armadura. Você aprende um projeto adicional para sua característica Replicar Item Mágico, e ele deve pertencer à categoria Armadura. Se você substituir esse projeto, deve substituí-lo por outro projeto de Armadura. Além disso, você pode criar um item adicional com essa característica, e o item também deve pertencer à categoria Armadura.\n\nArsenal Aprimorado. Você recebe +1 de bônus nas jogadas de ataque e dano feitas com a arma especial do modelo da sua Armadura Arcana.',
        },
        {
          id: 'art-arm-15-perfected',
          level: 15,
          name: 'Armadura Aperfeiçoada',
          description:
            'Sua Armadura Arcana recebe benefícios adicionais com base no seu modelo, conforme detalhado abaixo.\n\nColosso. O dado de dano do seu Demolidor Energético aumenta para 2d6 de dano Energético. Além disso, quando você usa Estatura Gigante, seu alcance aumenta em 3 m, seu tamanho pode aumentar para Grande ou Enorme (à sua escolha) e você tem Vantagem em testes de Força e salvaguardas de Força pela duração.\n\nGuardião. O dado de dano do seu Pulso Trovejante aumenta para 1d10 de dano Trovejante. Além disso, quando uma criatura Enorme ou menor que você pode ver termina o turno a até 9 m de você, você pode usar uma Reação para forçá-la magicamente a realizar uma salvaguarda de Força contra sua CD de magia. Em caso de falha, você puxa a criatura até 7,5 m diretamente em sua direção para um espaço desocupado. Se puxar o alvo para um espaço a até 1,5 m de você, pode fazer um ataque corpo a corpo com arma contra ele como parte desta Reação.\n\nVocê pode usar esta Reação um número de vezes igual ao seu modificador de Inteligência (mínimo de uma vez) e recupera todos os usos gastos quando completa um Descanso Longo.\n\nInfiltrador. O dado de dano do seu Lançador de Relâmpagos aumenta para 2d6 de dano Elétrico. Qualquer criatura que sofrer dano Elétrico do seu Lançador de Relâmpagos brilha com luz mágica até o início do seu próximo turno. O brilho emite Meia-Luz em um raio de 1,5 m, e a criatura tem Desvantagem em jogadas de ataque contra você, pois a luz lhe dá um choque se ela atacá-lo.\n\nAlém disso, como uma Ação Bônus, você pode receber um Deslocamento de Voo igual ao dobro do seu Deslocamento até o final do turno atual. Você pode usar esta Ação Bônus um número de vezes igual ao seu modificador de Inteligência (mínimo de uma vez) e recupera todos os usos gastos quando completa um Descanso Longo.',
        },
      ],
    },
    {
      id: 'efa-artilheiro',
      name: 'Artilheiro',
      source: 'eb-forge',
      summary:
        'Especializa-se em canalizar magia para lançar energia, projéteis e explosões no campo de batalha com seu Canhão Místico e Arma de Fogo Arcana.',
      features: [
        {
          id: 'art-atl-3-tools',
          level: 3,
          name: 'Ferramentas do Ofício',
          description:
            'Você recebe os seguintes benefícios.\n\nArmamento à Distância. Você adquire proficiência com armas Marciais à Distância.\n\nProficiência em Ferramentas. Você adquire proficiência em Ferramentas de Entalhador. Se já possuir esta proficiência, adquire proficiência em outro tipo de Ferramenta de Artesão à sua escolha.\n\nFabricação de Varinhas. Quando você fabrica uma Varinha mágica, o tempo necessário para fabricá-la é reduzido pela metade.',
        },
        {
          id: 'art-atl-3-spells',
          level: 3,
          name: 'Magias de Artilheiro',
          description:
            'Quando você atinge um nível de Artífice especificado na tabela Magias de Artilheiro, você passa a ter sempre preparadas as magias listadas (elas não contam no seu limite de magias preparadas, mas contam como magias de Artífice para você).\n\n• Nível 3: Escudo Arcano, Onda Trovejante\n• Nível 5: Raio Ardente, Despedaçar\n• Nível 9: Bola de Fogo, Muralha de Vento\n• Nível 13: Tempestade Glacial, Muralha de Fogo\n• Nível 17: Cone de Frio, Muralha de Energia',
        },
        {
          id: 'art-atl-3-cannon',
          level: 3,
          name: 'Canhão Místico',
          description:
            'Usando Ferramentas de Ferreiro ou Ferramentas de Entalhador, você pode executar uma ação Usar Magia para criar um Canhão Místico Pequeno ou Minúsculo em um espaço desocupado em uma superfície horizontal a até 1,5 m de você. As estatísticas de jogo do canhão aparecem abaixo. Você determina sua aparência, incluindo se o carrega ou não (e a escolha entre pernas ou rodas, no segundo caso). Ele desaparece se for reduzido a 0 Pontos de Vida ou após 1 hora. Você pode dispensá-lo antecipadamente como uma ação Usar Magia.\n\nDepois de criar um canhão, você não pode fazê-lo novamente até completar um Descanso Longo ou gastar um espaço de magia para criar um. Você pode ter apenas um canhão por vez e não pode criar outro enquanto já possuir um.\n\nCanhão Místico (Objeto Pequeno ou Minúsculo)\n• Classe de Armadura: 18 | Pontos de Vida: 5 × seu nível de Artífice (conjurar Consertar no canhão restaura 2d6 Pontos de Vida a ele)\n• Imunidades: Veneno, Psíquico\n• Ativar Canhão (exige estar a até 18 m do canhão): Como uma Ação Bônus, você ordena que o canhão use a opção Lança-Chamas, Balista Energética ou Protetor abaixo; você pode instruir o canhão a se mover até 4,5 m antes ou depois dessa opção:\n  – Lança-Chamas: O canhão expele fogo em um Cone de 4,5 m. Cada criatura na área faz uma salvaguarda de Destreza contra sua CD de magia, sofrendo 2d8 pontos de dano Ígneo em caso de falha ou metade em caso de sucesso. Objetos inflamáveis no Cone que não estejam sendo vestidos ou carregados entram em chamas.\n  – Balista Energética: Faça um ataque mágico à distância originado do canhão contra uma criatura ou objeto a até 36 m dele. Em um acerto, o alvo sofre 2d8 pontos de dano Energético e, se for uma criatura, é empurrado até 1,5 m para longe do canhão.\n  – Protetor: O canhão emite uma explosão de energia positiva que concede a si mesmo e a cada criatura à sua escolha a até 3 m do canhão uma quantidade de Pontos de Vida Temporários igual a 1d8 mais seu modificador de Inteligência (mínimo de +1).',
        },
        {
          id: 'art-atl-5-firearm',
          level: 5,
          name: 'Arma de Fogo Arcana',
          description:
            'Quando você completa um Descanso Longo, pode usar Ferramentas de Entalhador para esculpir sigilos especiais em um Bastão, Cajado, Varinha ou arma Marcial à Distância, transformando-o em sua Arma de Fogo Arcana. Os sigilos desaparecem do objeto se você posteriormente esculpi-los em um item diferente; caso contrário, duram indefinidamente.\n\nVocê pode usar sua Arma de Fogo Arcana como Foco de Conjuração para suas magias de Artífice. Quando conjura uma magia de Artífice através da arma de fogo, role 1d8 e adicione o resultado como bônus a uma das rolagens de dano da magia.',
        },
        {
          id: 'art-atl-9-explosive',
          level: 9,
          name: 'Canhão Explosivo',
          description:
            'Todo Canhão Místico que você cria agora é mais destrutivo. Você recebe os seguintes benefícios.\n\nDetonar. Quando seu canhão sofre dano, você pode usar uma Reação para ordená-lo a detonar se estiver a até 18 m dele. Fazer isso destrói o canhão e força cada criatura a até 6 m dele a realizar uma salvaguarda de Destreza contra sua CD de magia, sofrendo 3d10 pontos de dano Energético em caso de falha ou metade em caso de sucesso.\n\nPoder de Fogo. As rolagens de dano do canhão e a quantidade de Pontos de Vida Temporários concedidos pelo Protetor aumentam em 1d8.',
        },
        {
          id: 'art-atl-15-fortified',
          level: 15,
          name: 'Posição Fortificada',
          description:
            'Você é um mestre em formar posições bem defendidas usando seu Canhão Místico. Você recebe os seguintes benefícios.\n\nPoder de Fogo Duplo. Agora você pode ter dois canhões ao mesmo tempo e pode criar dois com a mesma ação Usar Magia (se gastar um espaço de magia para criar o primeiro canhão, deve gastar outro espaço de magia para criar o segundo). Você pode ativar ambos com a mesma Ação Bônus, ordenando que usem a mesma opção de ativação ou opções diferentes. Você não pode criar um terceiro canhão enquanto já possuir dois.\n\nProjeção de Campo Cintilante. Você e seus aliados têm Meia Cobertura enquanto estiverem a até 3 m do seu Canhão Místico.',
        },
      ],
    },
    {
      id: 'efa-ferreiro-batalha',
      name: 'Ferreiro de Batalha',
      source: 'eb-forge',
      summary:
        'Combinação de protetor e médico, especialista em defender aliados e reparar material e pessoal com seu companheiro Defensor de Aço.',
      features: [
        {
          id: 'art-fb-3-tools',
          level: 3,
          name: 'Ferramentas do Ofício',
          description:
            'Você recebe os seguintes benefícios.\n\nProficiência em Ferramentas. Você adquire proficiência em Ferramentas de Ferreiro. Se já possuir esta proficiência, adquire proficiência em outro tipo de Ferramenta de Artesão à sua escolha.\n\nFabricação de Armas. Quando você fabrica uma arma não mágica ou mágica, o tempo necessário para fabricá-la é reduzido pela metade.',
        },
        {
          id: 'art-fb-3-spells',
          level: 3,
          name: 'Magias de Ferreiro de Batalha',
          description:
            'Quando você atinge um nível de Artífice especificado na tabela Magias de Ferreiro de Batalha, você passa a ter sempre preparadas as magias listadas (elas não contam no seu limite de magias preparadas, mas contam como magias de Artífice para você).\n\n• Nível 3: Heroísmo, Escudo Arcano\n• Nível 5: Destruição Radiante, Vínculo de Proteção\n• Nível 9: Aura de Vitalidade, Invocar Saraivada\n• Nível 13: Aura de Pureza, Escudo Ardente\n• Nível 17: Destruição Banidora, Curar Ferimentos em Massa',
        },
        {
          id: 'art-fb-3-ready',
          level: 3,
          name: 'Pronto para a Batalha',
          description:
            'Seu treinamento de combate e seus experimentos com magia renderam frutos de duas maneiras.\n\nEmpoderamento Arcano. Quando você ataca com uma arma mágica, pode usar seu modificador de Inteligência, em vez de Força ou Destreza, nas jogadas de ataque e dano.\n\nConhecimento de Armas. Você adquire proficiência com armas Marciais. Você pode usar uma arma com a qual tenha proficiência como Foco de Conjuração para suas magias de Artífice.',
        },
        {
          id: 'art-fb-3-defender',
          level: 3,
          name: 'Defensor de Aço',
          description:
            'Sua engenhosidade lhe rendeu um companheiro, um Defensor de Aço (veja o bloco de estatísticas abaixo). Você determina a aparência do defensor e se ele tem duas ou quatro pernas; suas escolhas não afetam as estatísticas de jogo.\n\nO defensor é Amigável a você e aos seus aliados e obedece às suas ordens. Ele desaparece se você morrer.\n\nO Defensor em Combate. Em combate, o defensor age durante o seu turno. Ele pode se mover e usar sua Reação por conta própria, mas a única ação que ele realiza é Esquivar, a menos que você use uma Ação Bônus para comandá-lo a executar outra ação. Se você tiver a condição Incapacitado, o defensor age por conta própria e não fica limitado à ação Esquivar.\n\nRestaurando ou Substituindo o Defensor. Se o defensor tiver morrido na última hora, você pode executar uma ação Usar Magia para tocá-lo e gastar um espaço de magia. O defensor retorna à vida após 1 minuto com todos os seus Pontos de Vida restaurados. Sempre que você completar um Descanso Longo, pode criar um novo defensor se tiver Ferramentas de Ferreiro em mãos. Se já tiver um defensor desta característica, o primeiro desaparece.\n\nDefensor de Aço (Construto Médio, Neutro)\n• CA: 12 + seu modificador de Inteligência\n• PV: 5 + cinco vezes seu nível de Artífice (possui Dados de Vida [d8] iguais ao seu nível de Artífice)\n• Deslocamento: 12 m\n• Atributos (Mod / Salvaguarda): FOR 14 (+2 / +2), DES 12 (+1 / +1), CON 14 (+2 / +2), INT 4 (-3 / -3), SAB 10 (+0 / +0), CAR 6 (-2 / -2)\n• Imunidades: Veneno; Enfeitiçado, Exaustão, Envenenado\n• Sentidos: Visão no Escuro 18 m; Percepção Passiva 10\n• Idiomas: Compreende os idiomas que você conhece\n• ND: Nenhum (XP 0; BP igual ao seu Bônus de Proficiência)\n• Traço — Vínculo de Aço: Adicione seu Bônus de Proficiência a qualquer teste de atributo ou salvaguarda que o defensor fizer.\n• Ação — Rasgo Energético: Jogada de Ataque Corpo a Corpo: bônus igual ao seu modificador de ataque mágico, alcance 1,5 m. Acerto: 1d8 + 2 mais seu modificador de Inteligência de dano Energético.\n• Ação — Reparar (3/Dia): O defensor, ou um Construto ou objeto que ele possa ver a até 1,5 m, recupera Pontos de Vida iguais a 2d8 mais seu modificador de Inteligência.\n• Reação — Desviar Ataque: Gatilho: Uma criatura que o defensor possa ver a até 1,5 m faz uma jogada de ataque contra uma criatura que não seja o defensor. Resposta: A criatura desencadeadora faz a jogada de ataque com Desvantagem.',
        },
        {
          id: 'art-fb-5-extra',
          level: 5,
          name: 'Ataque Extra',
          description:
            'Você pode atacar duas vezes em vez de uma sempre que executar a ação Atacar no seu turno. Você pode abrir mão de um dos seus ataques ao executar a ação Atacar para comandar seu Defensor de Aço a usar a ação Rasgo Energético.',
        },
        {
          id: 'art-fb-9-jolt',
          level: 9,
          name: 'Descarga Arcana',
          description:
            'Você aprende novas maneiras de canalizar energia arcana para ferir ou curar. Quando você atinge um alvo com um ataque de arma mágica ou quando seu Defensor de Aço acerta um alvo, pode canalizar energia mágica através do golpe para criar um dos seguintes efeitos:\n\n• Energia Destrutiva: O alvo sofre 2d6 pontos de dano Energético adicional.\n• Energia Restauradora: Escolha uma criatura ou objeto que você possa ver a até 9 m do alvo. Energia curativa flui para o destinatário escolhido, restaurando 2d6 Pontos de Vida.\n\nVocê pode usar essa energia um número de vezes igual ao seu modificador de Inteligência (mínimo de uma vez), mas no máximo uma vez por turno. Você recupera todos os usos gastos quando completa um Descanso Longo.',
        },
        {
          id: 'art-fb-15-improved',
          level: 15,
          name: 'Defensor Aprimorado',
          description:
            'Sua Descarga Arcana e seu Defensor de Aço se tornam mais poderosos, concedendo os seguintes benefícios.\n\nDeflexão Aprimorada. Sempre que seu Defensor de Aço usar Desviar Ataque, o atacante sofre dano Energético igual a 1d4 mais seu modificador de Inteligência.\n\nDescarga Aprimorada. O dano extra e a cura da sua Descarga Arcana aumentam para 4d6.',
        },
      ],
    },
    {
      id: 'efa-cartografo',
      name: 'Cartógrafo',
      source: 'eb-forge',
      summary:
        'Navegador e agente de reconhecimento supremo que destaca ameaças, protege aliados e abre portais para locais distantes com mapas mágicos.',
      features: [
        {
          id: 'art-car-3-tools',
          level: 3,
          name: 'Ferramentas do Ofício',
          description:
            'Você recebe os seguintes benefícios.\n\nProficiência em Ferramentas. Você adquire proficiência em Suprimentos de Calígrafo e Ferramentas de Cartógrafo. Se já possuir uma dessas proficiências, adquire proficiência em outro tipo de Ferramenta de Artesão à sua escolha (ou em dois outros tipos se já possuir ambas).\n\nConfecção de Pergaminhos. Quando você escreve um Pergaminho Mágico usando as regras de fabricação do Livro do Jogador, o tempo necessário para fabricá-lo é reduzido pela metade.',
        },
        {
          id: 'art-car-3-spells',
          level: 3,
          name: 'Magias de Cartógrafo',
          description:
            'Quando você atinge um nível de Artífice especificado na tabela Magias de Cartógrafo, você passa a ter sempre preparadas as magias listadas (elas não contam no seu limite de magias preparadas, mas contam como magias de Artífice para você).\n\n• Nível 3: Fogo das Fadas, Raio Guia, Palavra Curativa\n• Nível 5: Localizar Objeto, Espinho Mental\n• Nível 9: Convocar Relâmpagos, Clarividência\n• Nível 13: Banimento, Localizar Criatura\n• Nível 17: Vidência, Círculo de Teleporte',
        },
        {
          id: 'art-car-3-atlas',
          level: 3,
          name: 'Atlas do Aventureiro',
          description:
            'Sempre que você completar um Descanso Longo segurando Ferramentas de Cartógrafo, pode usar essa ferramenta para criar um conjunto de mapas mágicos tocando pelo menos duas criaturas (uma das quais pode ser você mesmo), até um número máximo de criaturas igual a 1 mais seu modificador de Inteligência (mínimo de duas criaturas). Cada alvo recebe um mapa mágico, que se atualiza constantemente para mostrar a posição relativa de todos os portadores de mapa, mas é ilegível para todos os outros. Os mapas duram até você morrer ou até você usar esta característica novamente, momento em que quaisquer mapas existentes criados por ela desaparecem imediatamente.\n\nEnquanto carrega o mapa, um alvo recebe os seguintes benefícios:\n\n• Consciência: O alvo adiciona 1d4 às suas jogadas de Iniciativa.\n• Posicionamento: O alvo sabe a localização de todos os outros portadores de mapa que estejam no mesmo plano de existência. Ao conjurar uma magia ou criar outro efeito que exija ser capaz de ver o alvo do efeito, um portador de mapa pode visar outro portador de mapa independentemente de linha de visão ou cobertura, desde que o outro portador esteja dentro do alcance do efeito.',
        },
        {
          id: 'art-car-3-mapping',
          level: 3,
          name: 'Magia Cartográfica',
          description:
            'Você recebe os seguintes benefícios.\n\nCartografia Iluminada. Você pode conjurar Fogo das Fadas sem gastar um espaço de magia, contornando as criaturas afetadas como se fossem traçadas a tinta. Você pode fazer isso um número de vezes igual ao seu modificador de Inteligência (mínimo de uma vez) e recupera todos os usos gastos quando completa um Descanso Longo.\n\nSalto de Portal. No seu turno, você pode gastar uma quantidade de movimento igual à metade do seu Deslocamento (arredondado para baixo) para se teleportar para um espaço desocupado que você possa ver a até 3 m de si ou a até 1,5 m de uma criatura que esteja a até 9 m de você e portando um dos seus mapas do Atlas do Aventureiro. Você não pode usar este benefício se seu Deslocamento for 0.',
        },
        {
          id: 'art-car-5-precision',
          level: 5,
          name: 'Precisão Guiada',
          description:
            'Uma vez por turno, sempre que você conjurar uma magia da sua lista de Magias de Cartógrafo ou atingir uma criatura afetada pelo seu Fogo das Fadas com uma jogada de ataque, você pode adicionar seu modificador de Inteligência a uma rolagem de dano da magia ou do ataque.\n\nAlém disso, sofrer dano não pode fazer você perder a Concentração em Fogo das Fadas.',
        },
        {
          id: 'art-car-9-movement',
          level: 9,
          name: 'Movimento Engenhoso',
          description:
            'Quando você usa seu Lampejo de Gênio, você ou uma criatura voluntária à sua escolha que você possa ver a até 9 m de si pode se teleportar até 9 m para um espaço desocupado que você possa ver como parte dessa mesma Reação.',
        },
        {
          id: 'art-car-15-atlas',
          level: 15,
          name: 'Atlas Superior',
          description:
            'Seu Atlas do Aventureiro se aprimora, recebendo os seguintes benefícios.\n\nPorto Seguro. Quando um portador de mapa seria reduzido a 0 Pontos de Vida, mas não morto instantaneamente, essa criatura pode destruir seu mapa. Os Pontos de Vida da criatura passam a ser iguais ao dobro do seu nível de Artífice, e ela é teleportada para um espaço desocupado a até 1,5 m de você ou de outro portador de mapa à escolha dela.\n\nCaminho Infalível. Se você for um dos portadores de mapa do seu Atlas do Aventureiro, pode conjurar Encontrar o Caminho sem gastar um espaço de magia, sem preparar a magia e sem precisar de componentes mágicos. Uma vez que use este benefício, você não pode usá-lo novamente até completar um Descanso Longo.',
        },
      ],
    },
  ],
  features: [
    {
      id: 'art-1-conj',
      level: 1,
      name: 'Conjuração',
      description:
        'Você aprendeu a canalizar energia mágica por meio de objetos. Veja o Livro do Jogador para as regras de conjuração. As informações abaixo detalham como você usa essas regras com as magias de Artífice.\n\nFerramentas Necessárias. Você produz suas magias de Artífice por meio de ferramentas. Você pode usar Ferramentas de Ladrão, Ferramentas de Funileiro ou outro tipo de Ferramenta de Artesão com a qual tenha proficiência como Foco de Conjuração, e precisa ter um desses focos em mãos ao conjurar uma magia de Artífice (o que significa que a magia possui um componente M quando você a conjura).\n\nTruques. Você conhece dois truques de Artífice à sua escolha (Salva de Ácido e Prestidigitação são recomendados). Sempre que completar um Descanso Longo, você pode substituir um dos seus truques desta característica por outro truque de Artífice à sua escolha. Quando atinge os níveis 10 e 14 de Artífice, aprende outro truque de Artífice à sua escolha.\n\nEspaços de Magia. A tabela de progressão do Artífice mostra quantos espaços de magia você tem para conjurar suas magias de 1º círculo ou superior. Você recupera todos os espaços gastos quando completa um Descanso Longo.\n\nMagias Preparadas de 1º Círculo ou Superior. Para começar, escolha duas magias de Artífice de 1º círculo (Curar Ferimentos e Área Escorregadia são recomendadas). O número de magias na sua lista aumenta à medida que você ganha níveis de Artífice, conforme a coluna Magias Preparadas. Sempre que esse número aumentar, escolha magias de Artífice adicionais até que o total corresponda à tabela. As magias devem ser de um círculo para o qual você possua espaços de magia. Se outra característica de Artífice conceder magias sempre preparadas, elas não contam contra o número de magias que você pode preparar, mas contam como magias de Artífice para você.\n\nAlterando Suas Magias Preparadas. Sempre que completar um Descanso Longo, você pode alterar sua lista de magias preparadas, substituindo qualquer magia por outra magia de Artífice para a qual possua espaços de magia.\n\nAtributo de Conjuração. Inteligência é o seu atributo de conjuração para suas magias de Artífice.',
    },
    {
      id: 'art-1-tinker',
      level: 1,
      name: 'Magia do Funileiro',
      description:
        'Você conhece o truque Consertar.\n\nComo uma ação Usar Magia segurando Ferramentas de Funileiro, você pode criar um item em um espaço desocupado a até 1,5 m de você, escolhendo-o na lista a seguir: Esferas de Metal, Cesta, Saco de Dormir, Sino, Cobertor, Roldana e Polia, Garrafa de Vidro, Estrepes, Vela, Pé-de-Cabra, Frasco, Gancho de Escalada, Armadilha de Caça, Jarro, Lampião, Algemas, Rede, Papel, Pergaminho, Vara, Algibeira, Corda, Saco, Pá, Cravos de Ferro, Barbante, Caixa de Fogo, Tocha ou Frasco Pequeno (consulte as regras de cada item no Livro do Jogador).\n\nO item dura até você completar um Descanso Longo, quando então desaparece.\n\nVocê pode usar esta característica um número de vezes igual ao seu modificador de Inteligência (mínimo de uma vez) e recupera todos os usos gastos quando completa um Descanso Longo.',
    },
    {
      id: 'art-2-replicate',
      level: 2,
      name: 'Replicar Item Mágico',
      description:
        'Você aprendeu projetos arcanos que usa para fabricar itens mágicos.\n\nProjetos Conhecidos. Quando você ganha esta característica, escolhe quatro projetos da tabela Projetos de Itens Mágicos (Artífice Nível 2+). Bolsa de Armazenamento, Chapéu de Respirar na Água, Pedras Mensageiras e Varinha do Mago de Guerra são recomendados. Sempre que você ganhar um nível de Artífice, pode substituir um projeto que conhece por um novo projeto para o qual se qualifique. Você aprende mais projetos conforme a coluna Projetos Conhecidos da tabela de progressão.\n\nCriando um Item. Ao completar um Descanso Longo, você pode criar um ou dois itens mágicos diferentes se tiver Ferramentas de Funileiro em mãos, cada um baseado em um projeto que você conhece. Se o item exigir Sintonia, você pode sintonizar-se com ele no instante em que o cria. O número máximo de itens ativos simultaneamente corresponde à coluna Itens Mágicos da tabela (2 no nível 2, 3 no nível 6, 4 no nível 10, 5 no nível 14 e 6 no nível 18). Se tentar exceder esse limite, o item mais antigo desaparece antes do novo aparecer.\n\nDuração. O item mágico funciona como o item normal, exceto que sua magia não é permanente; se você morrer, o item desaparece após 1d4 dias. Se substituir um projeto, qualquer item criado com ele desaparece imediatamente. Se for um recipiente (como Bolsa de Armazenamento), seu conteúdo aparece inofensivamente ao redor do espaço.\n\nFoco de Conjuração. Você pode usar qualquer Varinha ou Arma criada por esta característica como Foco de Conjuração em vez de Ferramentas de Artesão.\n\n• Projetos (Nível 2+): Jarro de Alquimia (Sem sintonia), Bolsa de Armazenamento (Sem sintonia), Chapéu de Respirar na Água (Sem sintonia), Item Mágico Comum que não seja Poção, Pergaminho ou amaldiçoado* (Varia), Óculos da Noite (Sem sintonia), Ferramenta Multifuncional (Sim), Tiro Repetido (Sim), Arma Retornável (Sem sintonia), Corda de Escalada (Sem sintonia), Pedras Mensageiras (Sem sintonia), Escudo +1 (Sem sintonia), Varinha de Detecção de Magia (Sem sintonia), Varinha de Segredos (Sem sintonia), Varinha do Mago de Guerra +1 (Sim), Arma +1 (Sem sintonia), Faixas de Poder Desarmado +1 (Sem sintonia).\n• Projetos (Nível 6+): Armadura +1 (Sem sintonia), Botas Élficas (Sem sintonia), Botas do Caminho Sinuoso (Sim), Manto Élfico (Sim), Manto da Arraia-Manta (Sim), Arma Deslumbrante (Sim), Olhos Encantadores (Sim), Olhos de Visão Minuciosa (Sim), Luvas do Ladino (Sim), Elmo da Prontidão (Sim), Lanterna Reveladora (Sem sintonia), Aguçador Mental (Sim), Colar de Adaptação (Sim), Flautas Assombrosas (Sem sintonia), Escudo da Repulsão (Sem sintonia), Anel de Natação (Sem sintonia), Anel de Caminhar na Água (Sem sintonia), Escudo Sentinela (Sem sintonia), Anel Recarregador de Magias (Sim), Varinha de Mísseis Mágicos (Sem sintonia), Varinha de Teia (Sim), Arma de Alerta (Sim).\n• Projetos (Nível 10+): Armadura de Resistência (Sim), Adaga do Veneno (Sem sintonia), Cota Élfica (Sem sintonia), Anel de Queda Suave (Sim), Anel do Salto (Sim), Anel de Proteção Mental (Sim), Escudo +2 (Sem sintonia), Item Maravilhoso Incomum que não seja amaldiçoado* (Varia), Varinha do Mago de Guerra +2 (Sim), Arma +2 (Sem sintonia), Faixas de Poder Desarmado +2 (Sem sintonia).\n• Projetos (Nível 14+): Armadura +2 (Sem sintonia), Escudo Apanhador de Flechas (Sim), Língua de Fogo (Sim), Item Maravilhoso Raro que não seja amaldiçoado* (Varia), Anel de Ação Livre (Sim), Anel de Proteção (Sim), Anel do Aríete (Sim).\n\n(*Você pode aprender esta opção múltiplas vezes escolhendo um item diferente a cada vez.)',
    },
    {
      id: 'art-3-subclass',
      level: 3,
      name: 'Subclasse de Artífice',
      description:
        'Você escolhe uma subclasse de Artífice (Alquimista, Armeiro, Artilheiro, Ferreiro de Batalha ou Cartógrafo). Uma subclasse concede características nos níveis 3, 5, 9 e 15.',
    },
    {
      id: 'art-4-asi',
      level: 4,
      name: 'Aumento no Valor de Atributo',
      description:
        'Você recebe o talento Aumento no Valor de Atributo ou outro talento de sua escolha para o qual se qualifique. Você recebe esta característica novamente nos níveis 8, 12 e 16 de Artífice.',
    },
    {
      id: 'art-6-item-tinker',
      level: 6,
      name: 'Funileiro de Itens Mágicos',
      description:
        'Sua característica Replicar Item Mágico ganha as opções abaixo.\n\nRecarregar Item Mágico. Como uma Ação Bônus, você pode tocar um item mágico a até 1,5 m criado com Replicar Item Mágico que use cargas. Você gasta um espaço de magia de 1º círculo ou superior e recarrega o item em um número de cargas igual ao círculo do espaço gasto.\n\nDrenar Item Mágico. Como uma Ação Bônus, você pode tocar um item mágico a até 1,5 m criado com Replicar Item Mágico e fazê-lo desaparecer, convertendo sua energia mágica em um espaço de magia. O espaço é de 1º círculo se o item for Comum, ou de 2º círculo se for Incomum ou Raro. Após usar esta opção, não pode usá-la novamente até completar um Descanso Longo. Qualquer espaço criado desaparece ao completar um Descanso Longo.\n\nTransmutar Item Mágico. Como uma ação Usar Magia, você pode tocar um item mágico a até 1,5 m criado com Replicar Item Mágico e transformá-lo em outro item mágico baseado em um projeto que você conheça. Após usar esta opção, não pode usá-la novamente até completar um Descanso Longo.',
    },
    {
      id: 'art-7-flash',
      level: 7,
      name: 'Lampejo de Gênio',
      description:
        'Quando você ou uma criatura que você pode ver a até 9 m falha em um teste de atributo ou salvaguarda, você pode usar uma Reação para adicionar um bônus à rolagem, podendo transformá-la em sucesso. O bônus é igual ao seu modificador de Inteligência (mínimo de +1).\n\nVocê pode usar esta Reação um número de vezes igual ao seu modificador de Inteligência (mínimo de uma vez) e recupera todos os usos gastos quando completa um Descanso Longo.',
    },
    {
      id: 'art-10-adept',
      level: 10,
      name: 'Adepto em Itens Mágicos',
      description:
        'Você pode se sintonizar com até quatro itens mágicos ao mesmo tempo. Além disso, aprende um projeto adicional para Replicar Item Mágico (totalizando 6 projetos conhecidos e 4 itens simultâneos) e um truque adicional de Artífice.',
    },
    {
      id: 'art-11-spell-storing',
      level: 11,
      name: 'Item Armazenador de Magia',
      description:
        'Sempre que você completar um Descanso Longo, pode tocar uma arma Simples ou Marcial, ou um item que possa usar como Foco de Conjuração, e armazenar nele uma magia de Artífice de 1º, 2º ou 3º círculo que tenha tempo de conjuração de uma ação e não exija um componente Material consumido (você não precisa ter a magia preparada).\n\nEnquanto segurar o objeto, uma criatura pode executar uma ação Usar Magia para produzir o efeito da magia a partir dele, usando seu modificador de atributo de conjuração. Se a magia exigir Concentração, a criatura deve se concentrar. Uma vez usado dessa forma, o objeto não pode ser usado novamente até o início do próximo turno da criatura.\n\nA magia permanece no objeto até ser usada um número de vezes igual ao dobro do seu modificador de Inteligência (mínimo de duas vezes) ou até você usar esta característica novamente para armazenar uma magia em um objeto.',
    },
    {
      id: 'art-14-advanced',
      level: 14,
      name: 'Artifício Avançado',
      description:
        'Você recebe os seguintes benefícios.\n\nSábio em Itens Mágicos. Agora você pode se sintonizar com até cinco itens mágicos ao mesmo tempo.\n\nGenialidade Renovada. Quando você completa um Descanso Curto, recupera um uso gasto da sua característica Lampejo de Gênio.',
    },
    {
      id: 'art-18-master',
      level: 18,
      name: 'Mestre em Itens Mágicos',
      description:
        'Agora você pode se sintonizar com até seis itens mágicos ao mesmo tempo.',
    },
    {
      id: 'art-19-boon',
      level: 19,
      name: 'Dádiva Épica',
      description:
        'Você recebe um talento de Dádiva Épica ou outro talento à sua escolha para o qual se qualifique. Dádiva da Resistência Energética é recomendada.',
    },
    {
      id: 'art-20-soul',
      level: 20,
      name: 'Alma do Artifício',
      description:
        'Você desenvolveu uma conexão mística com seus itens mágicos, dos quais pode extrair auxílio. Você recebe os seguintes benefícios.\n\nEnganar a Morte. Se você for reduzido a 0 Pontos de Vida, mas não morto instantaneamente, pode desintegrar qualquer número de itens mágicos Incomuns ou Raros criados pela sua característica Replicar Item Mágico. Se fizer isso, seus Pontos de Vida mudam para um número igual a 20 vezes o número de itens mágicos desintegrados.\n\nOrientação Mágica. Quando você completa um Descanso Curto, recupera todos os usos gastos do seu Lampejo de Gênio se estiver sintonizado com pelo menos um item mágico.',
    },
  ],
  progression: [
    { level: 1, features: ['Conjuração', 'Magia do Funileiro'], cantripsKnown: 2, preparedSpells: 2 },
    { level: 2, features: ['Replicar Item Mágico'], cantripsKnown: 2, preparedSpells: 3, extraNotes: '4 projetos · 2 itens' },
    { level: 3, features: ['Subclasse de Artífice'], cantripsKnown: 2, preparedSpells: 4, subclassChoice: true, extraNotes: '4 projetos · 2 itens' },
    { level: 4, features: ['Aumento no Valor de Atributo'], cantripsKnown: 2, preparedSpells: 5, asiOrFeat: true, extraNotes: '4 projetos · 2 itens' },
    { level: 5, features: ['Característica de Subclasse'], cantripsKnown: 2, preparedSpells: 6, extraNotes: '4 projetos · 2 itens' },
    { level: 6, features: ['Funileiro de Itens Mágicos'], cantripsKnown: 2, preparedSpells: 6, extraNotes: '5 projetos · 3 itens' },
    { level: 7, features: ['Lampejo de Gênio'], cantripsKnown: 2, preparedSpells: 7, extraNotes: '5 projetos · 3 itens' },
    { level: 8, features: ['Aumento no Valor de Atributo'], cantripsKnown: 2, preparedSpells: 7, asiOrFeat: true, extraNotes: '5 projetos · 3 itens' },
    { level: 9, features: ['Característica de Subclasse'], cantripsKnown: 2, preparedSpells: 9, extraNotes: '5 projetos · 3 itens' },
    { level: 10, features: ['Adepto em Itens Mágicos'], cantripsKnown: 3, preparedSpells: 9, extraNotes: '6 projetos · 4 itens' },
    { level: 11, features: ['Item Armazenador de Magia'], cantripsKnown: 3, preparedSpells: 10, extraNotes: '6 projetos · 4 itens' },
    { level: 12, features: ['Aumento no Valor de Atributo'], cantripsKnown: 3, preparedSpells: 10, asiOrFeat: true, extraNotes: '6 projetos · 4 itens' },
    { level: 13, features: ['—'], cantripsKnown: 3, preparedSpells: 11, extraNotes: '6 projetos · 4 itens' },
    { level: 14, features: ['Artifício Avançado'], cantripsKnown: 4, preparedSpells: 11, extraNotes: '7 projetos · 5 itens' },
    { level: 15, features: ['Característica de Subclasse'], cantripsKnown: 4, preparedSpells: 12, extraNotes: '7 projetos · 5 itens' },
    { level: 16, features: ['Aumento no Valor de Atributo'], cantripsKnown: 4, preparedSpells: 12, asiOrFeat: true, extraNotes: '7 projetos · 5 itens' },
    { level: 17, features: ['—'], cantripsKnown: 4, preparedSpells: 14, extraNotes: '7 projetos · 5 itens' },
    { level: 18, features: ['Mestre em Itens Mágicos'], cantripsKnown: 4, preparedSpells: 14, extraNotes: '8 projetos · 6 itens' },
    { level: 19, features: ['Dádiva Épica'], cantripsKnown: 4, preparedSpells: 15, epicBoonChoice: true, extraNotes: '8 projetos · 6 itens' },
    { level: 20, features: ['Alma do Artifício'], cantripsKnown: 4, preparedSpells: 15, extraNotes: '8 projetos · 6 itens' },
  ],
};
