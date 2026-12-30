import { Subclass } from '../../types/dnd2024';

/**
 * Subclasses de D&D Unleashed: Elementos e Além (D&DU).
 * Transpostas e traduzidas integralmente para PT-BR (sem omissões ou resumos, medidas no sistema métrico).
 */
export const DNDU_SUBCLASSES_BY_CLASS: Record<string, Subclass[]> = {
  barbaro: [
    {
      id: 'dndu-traz-tremor',
      name: 'Caminho do Traz-Tremor',
      source: 'dndu-eab',
      summary:
        'Canaliza o poder elemental da terra durante a Fúria para endurecer o corpo em pedra e causar ondas sísmicas.',
      features: [
        {
          id: 'dndu-bar-tt-3',
          level: 3,
          name: 'Fúria de Pedra',
          description:
            'No nível 3, sua Fúria o reveste com pedra retumbante. Você recebe os seguintes benefícios enquanto estiver em Fúria:\n\n• No início de cada um dos seus turnos e quando você entra em Fúria, você recebe Pontos de Vida Temporários iguais a 2 + metade do seu nível de Bárbaro, que duram até sua Fúria terminar.\n• Sua pele pétrea lhe concede um bônus de +1 na CA enquanto você não estiver vestindo nenhuma armadura. Você pode usar um escudo e ainda receber este benefício.\n• Você pode usar uma Ação Bônus para sacudir o chão a até 1,5 m de você. Ele se torna terreno difícil para outras criaturas até o início do seu próximo turno.\n• Você não pode ser Petrificado e, quando for empurrado ou puxado, pode reduzir a distância do movimento em até 1,5 m. Seu peso é multiplicado por cinco.',
        },
        {
          id: 'dndu-bar-tt-6',
          level: 6,
          name: 'Demolidor',
          description:
            'No nível 6, seu poder elemental se concentra em golpes poderosos que despedaçam até pedra. Você causa o dobro de dano com ataques corpo a corpo com arma contra objetos e estruturas.\n\nQuando você atinge um alvo composto de terra (solo, cristal, pedra, metal etc.) com um ataque corpo a corpo com arma, sua arma é tratada como se fosse mágica para o propósito de superar resistência e, se o alvo for um objeto ou estrutura, você também adiciona metade do seu nível de Bárbaro à jogada de dano.\n\nAlém disso, você tem Vantagem em testes de Força feitos para cavar, demolir ou escavar usando uma ferramenta ou objeto.',
        },
        {
          id: 'dndu-bar-tt-10',
          level: 10,
          name: 'Corrida em Penhascos',
          description:
            'A partir do nível 10, você possui um Deslocamento de Escalada igual ao seu Deslocamento de caminhada. Você não precisa de mãos livres para usar esse deslocamento, a menos que esteja escalando uma superfície que não seja feita de algum tipo de terra.\n\nAlém disso, quando você salta de uma superfície feita de terra, extrai poder dela para impulsionar seu salto, aumentando a altura do seu salto em distância/altura em um número de metros proporcional ao seu modificador de Constituição (mínimo +0,3 m / +1 pé) e a distância do seu salto em distância no dobro desse valor.\n\nPor fim, você possui Sentido Sísmico (tremorsense) que se estende por um raio de 18 m enquanto estiver em Fúria, permitindo sentir através da terra.',
        },
        {
          id: 'dndu-bar-tt-14',
          level: 14,
          name: 'Esmagamento Sísmico',
          description:
            'Ao atingir o nível 14, você adquire a habilidade de golpear o próprio chão e criar uma grande onda de choque sísmica.\n\nComo uma ação enquanto estiver em Fúria e empunhando uma arma corpo a corpo, você pode golpear o solo com esse poder. Cada outra criatura no chão a até 9 m de você deve fazer uma salvaguarda de Destreza (CD 8 + seu Bônus de Proficiência + seu modificador de Força). Você pode escolher usar um raio menor, se desejar. Em caso de falha, o alvo sofre dano Contundente igual ao seu nível de Bárbaro + seu modificador de Força e fica Caído. Em caso de sucesso, sofre metade do dano e não fica Caído.\n\nSe o solo na área for terra solta ou pedra, ele se torna terreno difícil até ser limpo. Cada porção de 1,5 m de raio requer pelo menos 1 minuto para ser limpa manualmente. Ao usar esta habilidade, você pode escolher danificar o solo na área, estruturas em contato com o solo na área, ambos ou nenhum deles. Esta habilidade causa o dobro de dano a esses objetos.\n\nDepois de usar esta característica, você não pode usá-la novamente até completar um Descanso Curto ou Longo.',
        },
      ],
    },
    {
      id: 'dndu-chamador-ceus',
      name: 'Caminho do Chamador dos Céus',
      source: 'dndu-eab',
      summary:
        'Conecta-se à voz do céu, dos ventos e das nuvens, soltando gritos trovejantes durante a Fúria.',
      features: [
        {
          id: 'dndu-bar-cc-3',
          level: 3,
          name: 'Orador das Nuvens',
          description:
            'No nível 3, ao adotar este caminho, você aprende o idioma do céu, um passo necessário para qualquer chamador dos céus. Você pode falar e compreender Aurano. Esta característica não lhe concede a habilidade de ler ou escrever Aurano.\n\nAlém disso, você pode falar com as nuvens, que transmitem suas mensagens por você. Você pode conjurar a magia Escrita no Céu (skywrite), mas apenas como um ritual.',
        },
        {
          id: 'dndu-bar-cc-3b',
          level: 3,
          name: 'Grito dos Céus',
          description:
            'A partir do nível 3, quando você entra em Fúria ou como uma Ação Bônus no seu turno enquanto estiver em Fúria, se puder falar, pode gritar com a força trovejante do céu contra uma criatura a até 9 m de você.\n\nO alvo deve fazer uma salvaguarda de Constituição (CD 8 + seu modificador de Constituição + seu Bônus de Proficiência). Em caso de falha, sofre dano Trovejante igual a 1d4 + metade do seu nível de Bárbaro, e você escolhe derrubá-lo (Caído) ou empurrá-lo 3 m para longe de você. Em caso de sucesso, sofre metade do dano e não é empurrado nem derrubado.\n\nQuando você atinge o nível 6, o alcance desta característica aumenta de 9 m para 18 m.',
        },
        {
          id: 'dndu-bar-cc-6',
          level: 6,
          name: 'Recipiente de Ressonância',
          description:
            'No nível 6, sua conexão com a grande voz do céu preenche seu corpo com uma voz mágica latente e o transforma em um recipiente para esse som poderoso. Você tem Resistência a dano Trovejante, não pode ficar Ensurdecido e magia não pode impedi-lo de falar.\n\nAlém disso, ao falar, você pode escolher amplificar sua voz. Cada criatura que você possa ver dentro de um raio à sua escolha (máximo de 1,6 km) consegue ouvir sua voz com tanta clareza e nitidez quanto se estivesse a até 3 m de você.',
        },
        {
          id: 'dndu-bar-cc-10',
          level: 10,
          name: 'Rugido Rompe-Céus',
          description:
            'A partir do nível 10, quando você mira em uma criatura voadora com sua característica Grito dos Céus, o alcance é de 45 m e o alvo tem Desvantagem na salvaguarda.\n\nAlém disso, você pode usar uma ação no seu turno para rugir para o céu acima, alterando o clima com o poder da sua voz. Você muda o clima usando as mesmas regras da magia Controlar o Clima, exceto que só pode fazê-lo uma vez e não pode afetar a temperatura. Você pode alterar a precipitação e o vento em até dois estágios para cima ou para baixo, mas não pode aumentar a precipitação acima do estágio 4 nem o vento acima do estágio 3. Essas mudanças duram apenas 1 hora.\n\nDepois de alterar o clima desta forma, você não pode fazê-lo novamente até completar um Descanso Longo.',
        },
        {
          id: 'dndu-bar-cc-14',
          level: 14,
          name: 'Sopro do Céu',
          description:
            'Ao atingir o nível 14, você se torna capaz de canalizar todo o poder da verdadeira voz do céu. Como uma ação no seu turno enquanto estiver em Fúria, você pode liberar um poderoso grito estrondoso em um cone de 18 m.\n\nCada criatura na área deve fazer uma salvaguarda de Constituição (mesma CD do seu Grito dos Céus). Em caso de falha, sofre dano Trovejante igual ao seu nível de Bárbaro + seu modificador de Constituição, fica Caída, é empurrada 6 m para longe de você e fica Ensurdecida até o final do seu próximo turno. Em caso de sucesso, sofre metade do dano e não é empurrada, derrubada nem ensurdecida.\n\nAlém disso, objetos soltos completamente dentro da área de efeito são empurrados automaticamente 6 m para longe de você, e o som do seu rugido é audível até 300 m.\n\nDepois de usar esta característica, você não pode usá-la novamente até completar um Descanso Curto ou Longo.',
        },
      ],
    },
    {
      id: 'dndu-guardiao-verde',
      name: 'Caminho do Guardião Verdejante',
      source: 'dndu-eab',
      summary:
        'Invoca espíritos primordiais da floresta para se transformar em um avatar arbóreo durante a Fúria.',
      features: [
        {
          id: 'dndu-bar-gv-3',
          level: 3,
          name: 'Avatar Silvestre',
          description:
            'A partir do nível 3, sua Fúria o transforma em um avatar da floresta. Sua pele endurece em casca grossa, seus cabelos tornam-se folhas ou grama e seus passos agitam a vegetação natural ao redor.\n\nEnquanto estiver em Fúria, você recebe +1 de bônus na CA, tem Resistência a dano Radiante e conta como uma Planta além de seus outros tipos de criatura. Além disso, cada vez que entra em Fúria, você escolhe uma das seguintes opções para aprimorar sua forma até a Fúria terminar:\n\n• Galhos: Seus membros tornam-se como os longos galhos oscilantes de um carvalho antigo. Seu alcance com ataques corpo a corpo e efeitos de toque aumenta em 1,5 m, e seu Deslocamento de caminhada aumenta em 3 m.\n• Raízes: Suas pernas criam raízes pelo chão para impedir seus inimigos. Você não pode ficar Caído, inimigos tratam o solo a até 4,5 m de você como terreno difícil e, quando for empurrado ou puxado, pode reduzir a distância movida em até 3 m.\n• Vinhas: Sua pele brota vinhas fortes por todo o corpo. Criaturas têm Desvantagem em testes de atributo para escapar de seus agarrões, você não pode ser desarmado e possui um Deslocamento de Escalada igual ao seu Deslocamento de caminhada que não precisa de mãos livres para usar.',
        },
        {
          id: 'dndu-bar-gv-6',
          level: 6,
          name: 'Falar pelas Árvores',
          description:
            'No nível 6, você conquista o respeito da flora da floresta. A magia desse vínculo primordial concede os seguintes benefícios:\n\n• Como a floresta teme a chama, você se torna um símbolo de extinção do fogo. Você e objetos que carrega não podem pegar fogo (exceto por fogo mágico como a magia Imolação) e ambos têm Resistência a dano Ígneo.\n• Como a floresta precisa do sol, você aprende a absorver sua energia. Se passar toda a duração de um Descanso Curto sob luz solar direta, pode escolher recuperar Pontos de Vida iguais ao seu nível de Bárbaro ao final do descanso (uma vez por Descanso Longo).\n• Como a floresta é uma comunidade, você pode falar com plantas. Elas compreendem o significado de suas palavras, embora você não tenha habilidade especial para compreendê-las em retorno. Você também tem Vantagem em todos os testes de Carisma para influenciá-las ou interagir com elas.',
        },
        {
          id: 'dndu-bar-gv-10',
          level: 10,
          name: 'Viajante das Copas',
          description:
            'No nível 10, você se sintoniza com as florestas e selvas. Você ignora terreno difícil causado por folhagem (plantas ou fungos) e possui Deslocamento de Escalada igual ao seu Deslocamento de caminhada ao escalar árvores ou outra flora.\n\nVocê também pode usar uma Ação Bônus ou uma ação no seu turno para criar uma extensão de vinha. Escolha criá-la na sua mão ou em um ponto visível a até 9 m em uma superfície plana e estável.\n\n• Da mão: produz 18 m de vinha solta que age como uma corda resistente.\n• De um ponto: produz 9 m de vinha que se estende em sua direção enquanto permanece firmemente presa à superfície.\n\nA vinha suporta até 450 kg, tem CA 16, PV iguais a 10 + o dobro do seu nível de Bárbaro e é vulnerável a dano Cortante. Ela se desfaz em polpa após 10 minutos, quando você cria outra vinha ou ao destruí-la com uma Ação Bônus.',
        },
        {
          id: 'dndu-bar-gv-14',
          level: 14,
          name: 'Recrescimento Selvagem',
          description:
            'No nível 14, você atrai a energia da natureza em momentos de perigo. Quando começa seu turno em Fúria e possui metade ou menos dos seus Pontos de Vida máximos, você recupera Pontos de Vida iguais a 2 + seu modificador de Constituição (mínimo 1 PV), mais 3 Pontos de Vida adicionais se estiver sob luz solar direta.',
        },
      ],
    },
  ],
  bardo: [
    {
      id: 'dndu-colegio-jornadas',
      name: 'Colégio das Jornadas',
      source: 'dndu-eab',
      summary:
        'Versado em magia de movimento e teletransporte, inspira aliados a cruzarem o campo de batalha com agilidade.',
      features: [
        {
          id: 'dndu-brd-cj-3',
          level: 3,
          name: 'Proficiências Bônus',
          description:
            'No nível 3, você recebe proficiência com uma ferramenta à sua escolha entre: ferramentas de navegador, veículos terrestres ou veículos aquáticos. Se já for proficiente em todas, recebe proficiência com uma ferramenta à sua escolha.\n\nAlém disso, seu Deslocamento aumenta em 1,5 m. Quando você atinge o nível 14, esse bônus aumenta para 3 m.',
        },
        {
          id: 'dndu-brd-cj-3b',
          level: 3,
          name: 'Conhecimento do Viajante',
          description:
            'No nível 3, você ampliou seus horizontes e apressou o passo. Você nunca precisa reduzir seu próprio ritmo devido a carga ou terreno enquanto viaja e, se passar o tempo de viagem tocando um instrumento em vez de vigiar perigos, concede às outras criaturas viajando com você Vantagem em testes de atributo para forragear, navegar ou rastrear.\n\nAlém disso, quando sua característica Conjuração permite aprender uma magia de Bardo de 1º círculo ou superior, você pode escolher da lista abaixo (que conta como magia de Bardo para você):\n\n• 1º círculo: Salto, Rasante (swoop — D&DU)\n• 2º círculo: Passo Nebuloso\n• 3º círculo: Piscar, Voar\n• 4º círculo: Santuário Particular de Mordenkainen\n• 5º círculo: Passo Distante, Criar Passagem\n• 6º círculo: Portal Arcano, Palavra de Recordação*\n• 7º círculo: Viagem Planar\n\n*Para conjuradores arcanos, Palavra de Recordação usa um local que seja um lar de conforto e abrigo para você em vez de um templo divino.',
        },
        {
          id: 'dndu-brd-cj-3c',
          level: 3,
          name: 'Inspirar Urgência',
          description:
            'Também no nível 3, você aprende a inspirar seus aliados a feitos de grande velocidade, agilidade e ímpeto.\n\nUma criatura que possua um dado de Inspiração de Bardo seu pode usar uma Ação Bônus no turno dela para rolar esse dado, Correr e Desengajar. Na próxima vez que essa criatura acertar um ataque antes do final daquele turno, o ataque causa dano extra igual ao número rolado no dado de Inspiração de Bardo.',
        },
        {
          id: 'dndu-brd-cj-6',
          level: 6,
          name: 'Daqui para Acolá',
          description:
            'A partir do nível 6, você pode usar uma Ação Bônus no seu turno para transportar a si mesmo ou a uma criatura voluntária que possa ver a até 9 m. Você teletransporta o alvo em até 9 m para um espaço desocupado que possa ver, e o alvo pode usar sua Reação para fazer um ataque de oportunidade contra uma criatura ao alcance dele.\n\nAlém disso, quando uma criatura voluntária que você possa ver a até 9 m é atingida por um ataque corpo a corpo com arma, você pode usar sua Reação para teletransportá-la em até 9 m para um espaço desocupado que possa ver, forçando o atacante a rolar o ataque novamente e usar o novo resultado.\n\nVocê pode usar esta característica um número de vezes igual ao seu modificador de Carisma (mínimo 1) e recupera todos os usos gastos ao completar um Descanso Longo.',
        },
        {
          id: 'dndu-brd-cj-14',
          level: 14,
          name: 'A Dança Planar',
          description:
            'Ao atingir o nível 14, você aprende a dançar ao som de uma melodia mágica que o teletransporta continuamente. Você pode usar uma Ação Bônus no seu turno para ativar esta habilidade.\n\nPor 1 minuto, no início e no final de cada um dos seus turnos, você pode escolher se teletransportar instantaneamente em até 3 m para um espaço desocupado que possa ver. Você pode levar objetos cujo peso não exceda sua capacidade de carga.\n\nVocê também pode levar uma criatura voluntária do seu tamanho ou menor carregando equipamento até sua capacidade de carga. A criatura deve estar a até 1,5 m de você quando se teletransportar e deve chegar a um espaço desocupado a até 1,5 m do seu destino.\n\nVocê pode usar esta característica até três vezes e recupera todos os usos gastos ao completar um Descanso Longo.',
        },
      ],
    },
  ],
  clerigo: [
    {
      id: 'dndu-dominio-montanha',
      name: 'Domínio da Montanha',
      source: 'dndu-eab',
      summary:
        'Poderoso e resoluto como a própria montanha, suporta danos pesados e derruba inimigos com tremores.',
      features: [
        {
          id: 'dndu-cle-mo-3',
          level: 3,
          name: 'Magias de Domínio da Montanha',
          description:
            'Você sempre tem preparadas as magias listadas abaixo ao atingir os níveis de Clérigo correspondentes:\n\n• Nível 3: Tremor de Terra (earth tremor), Escudo da Fé, Prender à Terra (earthbind), Patas de Aranha\n• Nível 5: Mesclar-se às Rochas, Caminhar no Tremor (quake walk — D&DU)\n• Nível 7: Moldar Rochas, Pele de Pedra\n• Nível 9: Criar Passagem, Muralha de Pedra',
        },
        {
          id: 'dndu-cle-mo-3b',
          level: 3,
          name: 'Égide da Terra',
          description:
            'Você recebe proficiência com armaduras pesadas.\n\nAlém disso, quando sofre dano Contundente, Perfurante, Cortante, Energético ou Venenoso, pode usar sua Reação para reduzir o dano recebido em 3 + metade do seu nível de Clérigo.\n\nVocê pode usar esta Reação um número de vezes igual ao seu modificador de Sabedoria (mínimo 1) e recupera todos os usos gastos ao completar um Descanso Longo.',
        },
        {
          id: 'dndu-cle-mo-3c',
          level: 3,
          name: 'Escalador de Montanhas',
          description:
            'Você tem Vantagem em salvaguardas e testes de atributo feitos para escalar ou manter o equilíbrio sobre terra ou pedra (como escalar paredes de desfiladeiro, saltar pedras instáveis ou caminhar em cornijas estreitas).',
        },
        {
          id: 'dndu-cle-mo-3d',
          level: 3,
          name: 'Canalizar Divindade: Voz da Montanha',
          description:
            'Como uma ação, você apresenta seu símbolo sagrado e o solo em um cubo de 9 m a até 18 m de você treme com poder divino. Cada criatura no chão na área deve fazer uma salvaguarda de Destreza. Em caso de falha, sofre dano Trovejante igual a 2d6 + seu nível de Clérigo e fica Caída. Em caso de sucesso, sofre metade do dano e não fica Caída. Até o final do seu próximo turno, o solo na área é terreno difícil enquanto continua a tremer.',
        },
        {
          id: 'dndu-cle-mo-6',
          level: 6,
          name: 'Poder da Pedra Antiga',
          description:
            'No nível 6, você se torna tão resistente e obstinado quanto a própria terra e as montanhas, recebendo proficiência em salvaguardas de Constituição. Se já possuir essa proficiência, recebe proficiência em salvaguardas de Força ou Carisma (à sua escolha).',
        },
        {
          id: 'dndu-cle-mo-8',
          level: 8,
          name: 'Golpe Divino',
          description:
            'No nível 8, você adquire a habilidade de infundir seus golpes de arma com energia divina. Uma vez em cada um dos seus turnos, quando você atinge uma criatura com um ataque com arma, pode fazer o ataque causar 1d8 pontos de dano Trovejante extra ao alvo. Quando atinge o nível 14, o dano extra aumenta para 2d8.',
        },
        {
          id: 'dndu-cle-mo-17',
          level: 17,
          name: 'A Montanha Assoma',
          description:
            'A partir do nível 17, a terra e aqueles sobre ela tremem sob sua presença imponente. O solo a até 3 m de você é sempre terreno difícil e, se já fosse terreno difícil, custa 0,3 m extra para cada 0,3 m movido (custo triplicado). Além disso, criaturas Caídas no chão a até 3 m de você não conseguem se levantar.\n\nEste efeito ocorre apenas enquanto você estiver tocando o solo. Você pode escolher excluir qualquer número de criaturas deste efeito a qualquer momento.',
        },
      ],
    },
    {
      id: 'dndu-dominio-mar',
      name: 'Domínio do Mar',
      source: 'dndu-eab',
      summary:
        'Comanda as ondas e marés, abençoa água sagrada e protege aliados em jornadas aquáticas.',
      features: [
        {
          id: 'dndu-cle-mr-3',
          level: 3,
          name: 'Magias de Domínio do Mar',
          description:
            'Você sempre tem preparadas as magias listadas abaixo ao atingir os níveis de Clérigo correspondentes:\n\n• Nível 3: Criar ou Destruir Água, Névoa Obscurecente, Mergulhar (dive — D&DU), Afogar (drown — D&DU)\n• Nível 5: Onda de Maré (tidal wave), Respirar na Água\n• Nível 7: Controlar Água, Esfera Aquosa (watery sphere)\n• Nível 9: Voragem (maelstrom), Água em Ácido (water to acid — D&DU)',
        },
        {
          id: 'dndu-cle-mr-3b',
          level: 3,
          name: 'Escolhido do Mar',
          description:
            'Você recebe proficiência com o tridente e pode respirar debaixo d’água. Também tem Vantagem em testes de atributo relacionados a corpos d’água ou veículos aquáticos.\n\nAlém disso, você aprende o truque Moldar Água (shape water) e o truque Jato d’Água (water spout — D&DU). Eles contam como truques de Clérigo e não contam contra o número de truques que você pode conhecer.',
        },
        {
          id: 'dndu-cle-mr-3c',
          level: 3,
          name: 'Água Abençoada',
          description:
            'Você pode passar 1 minuto orando sobre pelo menos 0,5 L de água para criar água pura abençoada que dura até 8 horas ou até você completar um Descanso Longo. Você pode usar esta característica um número de vezes igual ao seu modificador de Sabedoria (mínimo 1) e recupera todos os usos ao completar um Descanso Longo. Escolha uma opção cada vez:\n\n• Elixir Aquático: Uma criatura que consumir a água pode respirar debaixo d’água por um número de horas igual à metade do seu nível de Clérigo (mínimo 1 hora). A partir do nível 6, uma criatura pode se encharcar na água em vez de bebê-la, recebendo Deslocamento de Natação igual ao seu Deslocamento por 10 × seu nível de Clérigo minutos.\n• Água Benta: Funciona como água benta pela duração, mas causa dano Radiante bônus igual à metade do seu nível de Clérigo. Você pode gastar 25 po de prata em pó ao criá-la para transformá-la em um frasco permanente de água benta com os mesmos efeitos.\n• Água da Vida: Uma criatura pode usar uma ação para tocar uma criatura ferida e espalhar a água sobre ela, fazendo-a recuperar PV iguais a 3 + metade do seu nível de Clérigo.',
        },
        {
          id: 'dndu-cle-mr-3d',
          level: 3,
          name: 'Canalizar Divindade: Surto de Maré',
          description:
            'Como uma ação, você apresenta seu símbolo sagrado e cada criatura à sua escolha a até 4,5 m de você deve fazer uma salvaguarda de Força. Em caso de falha, sofre dano Contundente igual a 2d6 + seu nível de Clérigo e é empurrada 3 m para longe de você ou puxada até 3 m em sua direção (você escolhe cada vez). Em caso de sucesso, sofre metade do dano e não é movida.',
        },
        {
          id: 'dndu-cle-mr-6',
          level: 6,
          name: 'Ondas Quebrantes',
          description:
            'A partir do nível 6, sempre que uma das suas magias de Clérigo empurrar ou puxar uma criatura, você pode movê-la 1,5 m a mais. Além disso, sempre que uma de suas magias de Clérigo ou características de classe Impedir/Contiver uma criatura, empurrá-la ou puxá-la contra um objeto sólido pelo menos um tamanho maior que ela (parede, árvore ou rocha), ou deixá-la Caída, você pode aplicar um dos seguintes efeitos:\n\n• Ela não pode usar Reações até o final do próximo turno dela.\n• O Deslocamento dela é reduzido à metade até o final do próximo turno dela.\n• Ela deve fazer uma salvaguarda de Constituição contra sua CD de magia de Clérigo; em caso de falha, larga tudo o que estiver segurando e perde a Concentração.',
        },
        {
          id: 'dndu-cle-mr-8',
          level: 8,
          name: 'Conjuração Poderosa',
          description:
            'A partir do nível 8, você adiciona seu modificador de Sabedoria ao dano causado por qualquer truque de Clérigo.',
        },
        {
          id: 'dndu-cle-mr-17',
          level: 17,
          name: 'Ciclo das Marés',
          description:
            'A partir do nível 17, quando você usa seu Canalizar Divindade: Surto de Maré, ele causa 2d6 de dano bônus, e tanto o alcance quanto a distância de empurrão/puxão são dobrados. No final do seu próximo turno, outra onda de água se forma ao seu redor e você repete o efeito sem gastar outro uso de Canalizar Divindade (podendo escolher novos alvos e se empurra ou puxa).',
        },
      ],
    },
    {
      id: 'dndu-dominio-viagem',
      name: 'Domínio da Viagem',
      source: 'dndu-eab',
      summary:
        'Percorre estradas perigosas como mensageiro divino, concedendo liberdade de movimento e presteza aos aliados.',
      features: [
        {
          id: 'dndu-cle-vi-3',
          level: 3,
          name: 'Magias de Domínio da Viagem',
          description:
            'Você sempre tem preparadas as magias listadas abaixo ao atingir os níveis de Clérigo correspondentes:\n\n• Nível 3: Compreender Idiomas, Passos Longos, Localizar Objeto, Passo Nebuloso\n• Nível 5: Voar, Velocidade\n• Nível 7: Movimentação Livre, Localizar Criatura\n• Nível 9: Passo Distante (far step), Planear/Alçar Voo (soar — D&DU)',
        },
        {
          id: 'dndu-cle-vi-3b',
          level: 3,
          name: 'Proficiência Bônus',
          description:
            'Você aprende o truque Mensagem, que conta como truque de Clérigo e não conta contra seu limite de truques conhecidos. Você também recebe proficiência em uma ferramenta à sua escolha: ferramentas de navegador, veículos terrestres ou veículos aquáticos.',
        },
        {
          id: 'dndu-cle-vi-3c',
          level: 3,
          name: 'Passos Abençoados',
          description:
            'Você pode usar uma Ação Bônus no seu turno para Desengajar, Correr ou tentar escapar de um agarrão.\n\nVocê também pode usar uma Ação Bônus para tocar outra criatura voluntária e conceder sua bênção. No início do próximo turno dela, ela pode Correr, Desengajar ou tentar escapar de um agarrão sem gastar uma ação.\n\nVocê pode usar esta característica um número de vezes igual ao seu modificador de Sabedoria (mínimo 1) e recupera todos os usos ao completar um Descanso Longo.',
        },
        {
          id: 'dndu-cle-vi-3d',
          level: 3,
          name: 'Canalizar Divindade: Passagem Segura',
          description:
            'Como uma ação, você apresenta seu símbolo sagrado e teletransporta uma criatura voluntária que possa ver a até 9 m de você em até 18 m para um espaço desocupado que possa ver. Até o final do seu próximo turno, jogadas de ataque contra ela são feitas com Desvantagem e ela tem Resistência a dano Contundente, Perfurante e Cortante de armas não mágicas. Se o alvo fizer um ataque, conjurar uma magia que afete um inimigo ou causar dano a outra criatura, o efeito termina imediatamente.',
        },
        {
          id: 'dndu-cle-vi-6',
          level: 6,
          name: 'Mensageiro dos Deuses',
          description:
            'No nível 6, o espírito da viagem o preenche. Você está sempre sob o efeito da magia Passos Longos e tem Vantagem em todos os testes de atributo e salvaguardas para escapar de agarrões.\n\nAlém disso, ao final de cada um dos seus turnos, se estiver a pelo menos 9 m de distância de onde começou o turno, você recebe +1 de bônus na CA e em salvaguardas de Destreza até o final do seu próximo turno.',
        },
        {
          id: 'dndu-cle-vi-8',
          level: 8,
          name: 'Conjuração Poderosa',
          description:
            'A partir do nível 8, você adiciona seu modificador de Sabedoria ao dano causado por qualquer truque de Clérigo.',
        },
        {
          id: 'dndu-cle-vi-17',
          level: 17,
          name: 'Liberdade Radical',
          description:
            'A partir do nível 17, você tem Vantagem em salvaguardas contra ficar Enfeitiçado, e seu Deslocamento aumenta em 3 m.\n\nAlém disso, você está sempre sob os efeitos de Movimentação Livre. Você pode suprimir temporariamente esse efeito para conjurar Movimentação Livre sem gastar espaço de magia nem componentes, a menos que já esteja suprimido. Pode usar uma Ação Bônus para encerrar a magia antes do tempo; o efeito permanece suprimido até a magia terminar.',
        },
      ],
    },
    {
      id: 'dndu-dominio-inverno',
      name: 'Domínio do Inverno',
      source: 'dndu-eab',
      summary:
        'Canaliza o poder gélido e a nevasca divina protegido por armaduras pesadas e geada implacável.',
      features: [
        {
          id: 'dndu-cle-in-3',
          level: 3,
          name: 'Magias de Domínio do Inverno',
          description:
            'Você sempre tem preparadas as magias listadas abaixo ao atingir os níveis de Clérigo correspondentes:\n\n• Nível 3: Armadura de Agathys, Faca de Gelo (ice knife), Imobilizar Pessoa, Escultura de Gelo (ice sculpture — D&DU)\n• Nível 5: Frente Fria (cold snap — D&DU), Tempestade de Granizo\n• Nível 7: Armadura de Geada (frost armor — D&DU), Tempestade de Gelo\n• Nível 9: Cone de Frio, Imobilizar Monstro',
        },
        {
          id: 'dndu-cle-in-3b',
          level: 3,
          name: 'Arauto do Inverno',
          description:
            'Você recebe proficiência com armaduras pesadas e aprende à sua escolha o truque Queimadura de Frio (frostbite) ou Raio de Gelo. Esse truque conta como magia de Clérigo e não conta contra seu limite de truques conhecidos.\n\nAlém disso, você não sofre os efeitos de frio extremo.',
        },
        {
          id: 'dndu-cle-in-3c',
          level: 3,
          name: 'Nevasca Divina',
          description:
            'Como uma Ação Bônus, você se envolve em vento gelado e magia congelante. Até o final do seu próximo turno, a área a até 3 m de você fica levemente obscurecida por neve e névoa, e quando uma criatura termina o turno dela a até 3 m de você, você pode escolher causar-lhe dano Gélido igual ao seu Bônus de Proficiência.\n\nVocê pode usar esta característica um número de vezes igual ao seu modificador de Sabedoria (mínimo 1) e recupera todos os usos ao completar um Descanso Longo.',
        },
        {
          id: 'dndu-cle-in-3d',
          level: 3,
          name: 'Canalizar Divindade: Abraço Gélido',
          description:
            'Quando você causa dano Gélido a uma criatura com uma magia de Clérigo ou característica de classe, pode usar seu Canalizar Divindade para congelá-la com vontade divina. A criatura deve fazer uma salvaguarda de Constituição. Em caso de falha, fica Contida por 1 minuto, repetindo a salvaguarda ao final de cada turno dela para encerrar o efeito em caso de sucesso.',
        },
        {
          id: 'dndu-cle-in-6',
          level: 6,
          name: 'Entorpecimento Gélido',
          description:
            'No nível 6, você recebe Resistência a dano Gélido e tem Vantagem em salvaguardas para manter a Concentração ao sofrer dano ou para resistir a efeitos de dor mágica (como Palavra de Poder: Dor).',
        },
        {
          id: 'dndu-cle-in-8',
          level: 8,
          name: 'Conjuração Poderosa',
          description:
            'A partir do nível 8, você adiciona seu modificador de Sabedoria ao dano causado por qualquer truque de Clérigo.',
        },
        {
          id: 'dndu-cle-in-17',
          level: 17,
          name: 'Inverno Implacável',
          description:
            'Ao atingir o nível 17, você recebe Imunidade a dano Gélido e ignora todos os efeitos de Exaustão exceto a morte.\n\nAlém disso, você está sempre coberto por geada protetora. Sempre que for atingido por um ataque corpo a corpo de um atacante a até 1,5 m de você, se o atacante não tiver Resistência ou Imunidade a dano Gélido, o Deslocamento dele é reduzido em 4,5 m e ele tem Desvantagem em jogadas de ataque com arma até o final do próximo turno dele.',
        },
      ],
    },
  ],
  druida: [
    {
      id: 'dndu-circulo-sementes',
      name: 'Círculo das Sementes',
      source: 'dndu-eab',
      summary:
        'Venera as plantas e o início da vida, invocando espíritos vegetais para curar aliados e aprisionar inimigos.',
      features: [
        {
          id: 'dndu-dru-cs-3',
          level: 3,
          name: 'Magias de Círculo (Sementes)',
          description:
            'Você aprende o truque Chicote de Espinhos (thorn whip), que não pode ser substituído ao subir de nível nesta classe. Nos níveis 3, 5, 7 e 9, você sempre tem preparadas as magias abaixo (que contam como magias de Druida para você):\n\n• Nível 3: Pele de Árvore, Crescer Espinhos\n• Nível 5: Crescimento Vegetal, Revivificar\n• Nível 7: Aura de Devoção, Brotos de Paliçada (stockade sprouts — D&DU)\n• Nível 9: Flor Solar (sun flower — D&DU), Caminhar em Árvores',
        },
        {
          id: 'dndu-dru-cs-3b',
          level: 3,
          name: 'Conhecimento Botânico',
          description:
            'Você compreende a fala das plantas independentemente do idioma, e qualquer planta que conheça pelo menos um idioma compreende sua fala. Você também tem Vantagem em testes de atributo feitos para conhecimento sobre plantas ou para influenciá-las socialmente.\n\nAlém disso, suas magias de Druida que normalmente só podem ter Feras como alvo também podem ter Plantas como alvo.',
        },
        {
          id: 'dndu-dru-cs-3c',
          level: 3,
          name: 'Crescimento Desenfreado',
          description:
            'Como uma Ação Bônus, você pode invocar magicamente um espírito incorpóreo associado a plantas em um ponto visível a até 18 m de você. O espírito cria uma aura em um raio de 9 m ao redor desse ponto e não conta como criatura nem objeto. Como Ação Bônus, você pode movê-lo até 4,5 m para um ponto visível. Ele persiste por 1 minuto ou até você ficar Incapacitado. Recupera o uso ao completar um Descanso Curto ou Longo.\n\nEscolha o tipo de espírito (usa sua CD de magia de Druida):\n\n• Flores: Solta pólen e brota frutos curativos. Você e aliados podem colher e comer um fruto como Ação Bônus a até 1,5 m do espírito (ou ação para alimentar outra criatura). Quem consumir recupera PV iguais ao seu Bônus de Proficiência + metade do seu nível de Druida. Cada espírito cura cada criatura apenas uma vez (máx. 2 espíritos por Descanso Longo). Inimigos que terminam o turno na aura e estiverem se Concentrando (se puderem ser Envenenados) devem passar em salvaguarda de Constituição ou perdem a Concentração.\n• Folhas: Lança folhas e espinhos tóxicos. Escolha dano Perfurante ou Cortante. Inimigos que terminam o turno na aura sofrem dano do tipo escolhido igual a 2 + metade do seu nível de Druida e devem passar em salvaguarda de Constituição ou ficam Envenenados até o final do próximo turno deles (após passar uma vez, o espírito não pode mais envenená-los).\n• Raízes: Vinhas e raízes agarram inimigos. Cada inimigo que termina o turno na aura deve passar em salvaguarda de Destreza ou fica Agarrado pelo espírito enquanto permanecer na aura (CD de fuga = sua CD de magia). O solo na aura é terreno difícil para inimigos (você e aliados ignoram).',
        },
        {
          id: 'dndu-dru-cs-6',
          level: 6,
          name: 'Semear Magia',
          description:
            'No nível 6, ao usar Crescimento Desenfreado, você pode posicionar o espírito em qualquer superfície (paredes, tetos) ou na água (sem precisar de superfície).\n\nAlém disso, pode gastar 1 minuto plantando uma semente mágica no solo com um ritual druídico. Como Ação Bônus, pode fazer uma semente plantada a até 9 m brotar em um espírito de planta à sua escolha (como em Crescimento Desenfreado). Você não pode mover um espírito invocado assim e não pode ter mais de um espírito do mesmo tipo ativo. Uma semente não germinada desaparece após 1 hora. Você possui um número de sementes igual ao seu modificador de Sabedoria (mínimo 1) e recupera ao completar um Descanso Longo. Depois de germinar uma semente desta forma, não pode fazê-lo novamente até completar um Descanso Longo.',
        },
        {
          id: 'dndu-dru-cs-10',
          level: 10,
          name: 'Forma Vegetal',
          description:
            'No nível 10, como uma ação, você pode gastar um uso de Forma Selvagem para transformar seu corpo em uma planta humanoide semelhante a uma dríade e receber Pontos de Vida Temporários iguais ao seu nível de Druida. Enquanto ativa, você ganha:\n\n• Seu tipo muda para Planta e você tem Vantagem em salvaguardas contra veneno.\n• Você fica coberto de espinhos. No início de cada um dos seus turnos, causa 1d6 de dano Perfurante a qualquer criatura que o esteja agarrando.\n• Você tem Resistência a dano Radiante.\n\nDura 10 minutos ou até você usar Forma Selvagem novamente.',
        },
        {
          id: 'dndu-dru-cs-14',
          level: 14,
          name: 'Mestre Verdejante',
          description:
            'No nível 14, você pode conjurar Falar com Plantas à vontade, sem gastar espaço de magia (dura pela duração normal ou até conjurar novamente por esta característica).\n\nAlém disso, quando conjurar Despertar tendo uma planta como alvo, os componentes materiais precisam valer apenas 50 po.',
        },
      ],
    },
    {
      id: 'dndu-circulo-tempestades',
      name: 'Círculo das Tempestades',
      source: 'dndu-eab',
      summary:
        'Comunga com os quatro ventos e a tempestade primordial, flutuando sobre o campo e disparando relâmpagos.',
      features: [
        {
          id: 'dndu-dru-ct-3',
          level: 3,
          name: 'Magias de Círculo (Tempestades)',
          description:
            'Você aprende o truque Toque Chocante (shocking grasp), que conta como truque de Druida e não pode ser substituído. Nos níveis 3, 5, 7 e 9, você sempre tem preparadas as magias abaixo:\n\n• Nível 3: Lufada de Vento, Descarga de Dor (jolt of pain — D&DU)\n• Nível 5: Voar, Relâmpago\n• Nível 7: Ciclone (cyclone — D&DU), Esfera de Tempestade (storm sphere)\n• Nível 9: Dedos de Relâmpago (fingers of lightning — D&DU), Planear/Alçar Voo (soar — D&DU)',
        },
        {
          id: 'dndu-dru-ct-3b',
          level: 3,
          name: 'Chamar o Vento',
          description:
            'Você pode usar uma Ação Bônus no seu turno para golpear um alvo visível a até 18 m de você com vento. O alvo deve passar em uma salvaguarda de Força contra sua CD de magia de Druida ou é empurrado 1,5 m em uma direção à sua escolha. Objetos soltos Médios ou menores são empurrados automaticamente. Se você não estiver no subsolo nem em ambiente fechado, empurra o alvo o dobro da distância.',
        },
        {
          id: 'dndu-dru-ct-3c',
          level: 3,
          name: 'Ascensão da Tempestade',
          description:
            'Como uma ação, você pode gastar um uso de Forma Selvagem para imbuir seu corpo com magia de tempestade em vez de assumir a forma de fera, recebendo 4 Pontos de Vida Temporários por nível nesta classe. Enquanto ativa, você recebe:\n\n• Quando um alvo falha na salvaguarda contra Chamar o Vento, sofre 1d6 de dano Trovejante (aumenta para 1d8 no nível 6, 1d10 no nível 10 e 1d12 no nível 14).\n• Seus ataques corpo a corpo causam 1d6 de dano Elétrico bônus ao acertar.\n• Você tem Deslocamento de Voo igual ao seu Deslocamento de caminhada e pode pairar, mas não pode voar mais de 0,3 m (1 pé) acima do solo (água conta como solo para este limite).\n\nDura até 10 minutos, até você perder esses PV Temporários ou usar Forma Selvagem novamente.',
        },
        {
          id: 'dndu-dru-ct-6',
          level: 6,
          name: 'Tempestade Interior',
          description:
            'A partir do nível 6, sempre que você conjurar uma magia de 1º círculo ou superior que cause dano Elétrico ou Trovejante enquanto Ascensão da Tempestade estiver ativa, role 1d6 e adicione o resultado como bônus a uma jogada de dano da magia. Além disso, você tem Resistência a dano Elétrico enquanto Ascensão da Tempestade estiver ativa.',
        },
        {
          id: 'dndu-dru-ct-10',
          level: 10,
          name: 'Arauto dos Quatro Ventos',
          description:
            'No nível 10, enquanto Ascensão da Tempestade estiver ativa, você pode conjurar Lufada de Vento sem gastar espaço de magia (inclusive como parte da ação usada para ativar Ascensão da Tempestade). A magia termina imediatamente se a característica terminar.',
        },
        {
          id: 'dndu-dru-ct-14',
          level: 14,
          name: 'Corrente Ascendente',
          description:
            'A partir do nível 14, enquanto Ascensão da Tempestade estiver ativa, você pode voar até 6 m acima do solo (em vez de 0,3 m). No nível 18, isso aumenta para 18 m e seu Deslocamento de Voo concedido pela característica também é dobrado.',
        },
      ],
    },
    {
      id: 'dndu-circulo-terra-opcoes',
      name: 'Círculo da Terra (Terrenos D&DU)',
      source: 'dndu-eab',
      summary:
        'Novas opções elementais de terreno (Selva, Céu, Subaquático e Vulcânico) para o Círculo da Terra do Livro do Jogador.',
      features: [
        {
          id: 'dndu-dru-ct-selva',
          level: 3,
          name: 'Terreno Opcional: Selva',
          description:
            'Magias de Círculo adicionadas ao escolher Selva:\n• Nível 3: Restauração Menor, Teia\n• Nível 5: Dificultar Detecção, Névoa Fétida\n• Nível 7: Arma Envenenada (envenomed weapon — D&DU), Inseto Gigante\n• Nível 9: Praga, Praga de Insetos',
        },
        {
          id: 'dndu-dru-ct-ceu',
          level: 3,
          name: 'Terreno Opcional: Céu',
          description:
            'Magias de Círculo adicionadas ao escolher Céu:\n• Nível 3: Lufada de Vento, Levitação\n• Nível 5: Voar, Muralha de Vento\n• Nível 7: Ciclone (cyclone — D&DU), Funil de Vento (wind funnel — D&DU)\n• Nível 9: Controlar Ventos (control winds), Planear/Alçar Voo (soar — D&DU)',
        },
        {
          id: 'dndu-dru-ct-sub',
          level: 3,
          name: 'Terreno Opcional: Subaquático',
          description:
            'Magias de Círculo adicionadas ao escolher Subaquático:\n• Nível 3: Escuridão, Afogar (drown — D&DU)\n• Nível 5: Onda de Maré (tidal wave), Respirar na Água\n• Nível 7: Controlar Água, Tentáculos Negros de Evard\n• Nível 9: Imobilizar Monstro, Voragem (maelstrom)',
        },
        {
          id: 'dndu-dru-ct-vulc',
          level: 3,
          name: 'Terreno Opcional: Vulcânico',
          description:
            'Magias de Círculo adicionadas ao escolher Vulcânico:\n• Nível 3: Esquentar Metal, Pirotecnia (pyrotechnics)\n• Nível 5: Terra em Erupção (erupting earth), Névoa Fétida\n• Nível 7: Escudo de Fogo, Muralha de Fogo\n• Nível 9: Imolação (immolation), Convulsão Fundida (molten upheaval — D&DU)',
        },
      ],
    },
  ],
  guerreiro: [
    {
      id: 'dndu-dancarino-chamas',
      name: 'Dançarino das Chamas',
      source: 'dndu-eab',
      summary:
        'Envolve corpo, armadura e armas em chamas mágicas para queimar inimigos de perto e cuspir fogo em batalha.',
      features: [
        {
          id: 'dndu-gue-dc-3',
          level: 3,
          name: 'Postura das Chamas',
          description:
            'No nível 3, você pode envolver seu corpo, armadura e armas em chamas mágicas. Como uma Ação Bônus no seu turno, entra na postura das chamas e irrompe em fogo por 1 minuto. As chamas não ferem você nem nada que esteja segurando ou carregando, e não podem ser extintas.\n\nEnquanto estiver nesta postura:\n• Você emite luz plena em um raio de 4,5 m e penumbra por mais 4,5 m.\n• Você tem Resistência a dano Gélido e a dano Ígneo.\n• Quando você atinge um alvo com um ataque corpo a corpo com arma ou com um ataque à distância usando arma de arremesso, o ataque causa 1d6 de dano Ígneo bônus. Se empunhar a arma com duas mãos, role o dano Ígneo duas vezes e use o maior resultado (máximo uma vez por turno por criatura).\n• No início de cada um dos seus turnos, você causa 1d6 de dano Ígneo a qualquer criatura cujo espaço você esteja completamente dentro, a qualquer criatura que você esteja agarrando e a qualquer criatura que o esteja agarrando. Se estiver completamente dentro do espaço dela e um dos dois estiver agarrando o outro, causa o dano Ígneo máximo em vez de rolar.\n\nVocê pode usar esta habilidade até três vezes por Descanso Longo (4 no nível 10 e 5 no nível 18). Os dados de dano aumentam para d8 no nível 7 e d10 no nível 15.',
        },
        {
          id: 'dndu-gue-dc-7',
          level: 7,
          name: 'Resplendor de Chama',
          description:
            'No nível 7, você aprende um truque para brilhar com o fulgor da chama, chamando a atenção dos outros. Como uma ação, você brilha em chamas por 1 minuto, emitindo luz plena em um raio de 3 m e penumbra por mais 3 m. Você tem Vantagem em testes de Carisma (Intimidação), Carisma (Atuação) e Destreza (Prestidigitação) para influenciar quem possa vê-lo, mas sofre Desvantagem em testes de Destreza (Furtividade).\n\nVocê pode usar esta habilidade um número de vezes igual ao seu modificador de Constituição (mínimo 1) e recupera todos os usos ao completar um Descanso Longo.',
        },
        {
          id: 'dndu-gue-dc-10',
          level: 10,
          name: 'Sopro de Fogo',
          description:
            'No nível 10, você aprende a transformar seu hálito em fogo ao exalar. Você pode conjurar o truque Produzir Chamas à vontade, exigindo apenas componentes Verbais.\n\nVocê também pode conjurar Mãos Flamejantes em um círculo igual ao seu nível de Guerreiro dividido por 3 (arredondado para baixo), sem gastar espaço de magia e exigindo apenas componentes Verbais. Recupera o uso ao completar um Descanso Curto ou Longo.\n\nSeu bônus de ataque com essas magias é modificador de Constituição + Bônus de Proficiência, e sua CD é 8 + modificador de Constituição + Bônus de Proficiência.',
        },
        {
          id: 'dndu-gue-dc-15',
          level: 15,
          name: 'Golpe de Ignição',
          description:
            'A partir do nível 15, quando você atinge uma criatura com um ataque corpo a corpo com arma ou causa dano Ígneo a ela, pode escolher incendiá-la. Até que uma criatura gaste uma ação para apagar o fogo, o alvo sofre 1d10 de dano Ígneo no início de cada um dos turnos dele.\n\nVocê pode usar esta habilidade duas vezes e recupera ambos os usos ao completar um Descanso Curto ou Longo.',
        },
        {
          id: 'dndu-gue-dc-18',
          level: 18,
          name: 'Mestre da Ignição',
          description:
            'A partir do nível 18, se você rolar Iniciativa e não tiver usos restantes de Golpe de Ignição, recupera um uso. Além disso, suas características de classe de Guerreiro que causam dano Ígneo ignoram Resistência a dano Ígneo.',
        },
        {
          id: 'dndu-gue-dc-18b',
          level: 18,
          name: 'Grande Combustão',
          description:
            'No nível 18, você adquire a habilidade de incendiar ar vivo e transmutar o poder interior em calor. Quando rolar dano Ígneo, se um dos alvos for um Elemental do ar, você pode escolher antes de rolar maximizar até um número de dados de dano igual ao seu modificador de Constituição (mínimo 1).',
        },
      ],
    },
    {
      id: 'dndu-cavaleiro-vento',
      name: 'Cavaleiro do Vento',
      source: 'dndu-eab',
      summary:
        'Transforma golpes corpo a corpo em lâminas de pressão de ar e curva projéteis com força ciclônica.',
      features: [
        {
          id: 'dndu-gue-cv-3',
          level: 3,
          name: 'Técnica do Golpe de Vento',
          description:
            'No nível 3, você pode golpear com tanta precisão que canaliza o ar a seu favor. Você possui quatro dados de golpe de vento (d8). Antes de fazer um ataque com arma no seu turno (se não estiver em líquido ou vácuo), pode gastar um dado de golpe de vento para aprimorá-lo:\n\n• Ataque corpo a corpo: o alcance aumenta em 3 m. Se feito fora do alcance normal da arma, conta tanto como ataque corpo a corpo com arma quanto como ataque mágico à distância, tratando líquidos e vácuo como cobertura total.\n• Ataque à distância: ignora Desvantagem por alcance longo ou vento, e armas com a propriedade Arremesso retornam a uma das suas mãos livres ao final do turno.\n\nSe o ataque acertar ou causar qualquer dano, role o dado de golpe de vento e some ao dano, gastando o dado. Você recupera todos os dados ao completar um Descanso Curto ou Longo. Você ganha +1 dado nos níveis 7 e 15. O bônus de alcance aumenta em +1,5 m nos níveis 7, 10 e 15.',
        },
        {
          id: 'dndu-gue-cv-3b',
          level: 3,
          name: 'Proficiência Bônus',
          description:
            'No nível 3, seu estudo do ar, vento e som concede proficiência com um instrumento musical à sua escolha ou o aprendizado de um idioma à sua escolha.',
        },
        {
          id: 'dndu-gue-cv-7',
          level: 7,
          name: 'Audição Apurada',
          description:
            'No nível 7, sua consciência das correntes de ar aguça sua audição. Se não estiver Ensurdecido, você tem Vantagem em testes de Sabedoria (Percepção) e Inteligência (Investigação) que dependam da audição, e em testes de Sabedoria (Intuição) para detectar mentiras se quem fala estiver a até 9 m de você.',
        },
        {
          id: 'dndu-gue-cv-7b',
          level: 7,
          name: 'Dobrador de Ondas',
          description:
            'A partir do nível 7, seu Golpe de Vento não trata mais líquidos como cobertura total nem é limitado por líquidos, e ataques aprimorados não sofrem Desvantagem debaixo d’água.\n\nAlém disso, ao aprimorar um ataque à distância com um dado de golpe de vento, ele ignora até 1 ponto de bônus na CA concedido por cobertura ao alvo (2 no nível 10 e 3 no nível 15).',
        },
        {
          id: 'dndu-gue-cv-10',
          level: 10,
          name: 'Golpe de Vento Aprimorado',
          description:
            'No nível 10, seus dados de golpe de vento tornam-se d10. No nível 18, tornam-se d12.',
        },
        {
          id: 'dndu-gue-cv-15',
          level: 15,
          name: 'Estilo Ciclone',
          description:
            'A partir do nível 15, quando você rola Iniciativa e não tem dados de golpe de vento restantes, recupera 1 dado de golpe de vento.',
        },
        {
          id: 'dndu-gue-cv-18',
          level: 18,
          name: 'Mestre do Golpe de Vento',
          description:
            'No nível 18, quando você faz um ataque corpo a corpo com arma no seu turno sem gastar dado de golpe de vento, o alcance ainda aumenta em 3 m. Em ataques à distância no seu turno, você sempre ignora Desvantagem por alcance longo, estar debaixo d’água ou vento, e armas de arremesso retornam a uma mão livre ao final do turno. Além disso, seu Golpe de Vento ignora vácuos.',
        },
      ],
    },
  ],
  monge: [
    {
      id: 'dndu-punho-voador',
      name: 'Caminho do Punho Voador',
      source: 'dndu-eab',
      summary:
        'Domina o ar e escapa da gravidade, convertendo saltos acrobáticos impulsionados por Foco em golpes devastadores.',
      features: [
        {
          id: 'dndu-mon-pv-3',
          level: 3,
          name: 'Golpe Saltador',
          description:
            'A partir do nível 3, quando você gasta 1 ponto de Foco (ki) para usar Passo do Vento, sua distância de salto é triplicada em vez de dobrada.\n\nQuando usar Passo do Vento e saltar ou voar pelo menos 3 m na direção de um alvo, você pode transformar o primeiro ataque que fizer contra ele ao final do movimento em um golpe saltador (uma vez por turno, apenas com arma de Monge ou ataque desarmado). Ao acertar, causa dano bônus igual a dois dos seus dados de Artes Marciais + o dobro do seu modificador de Destreza, e você pode gastar 1 ponto de Foco extra para forçar o alvo a fazer uma salvaguarda de Força ou ficar Caído.',
        },
        {
          id: 'dndu-mon-pv-3b',
          level: 3,
          name: 'Carregando o Time',
          description:
            'Também no nível 3, você pode agarrar uma criatura voluntária sem fazer um ataque, teste de atributo ou gastar uma ação. Quando gasta 1 ponto de Foco para usar Passo do Vento, pode carregar uma criatura que esteja agarrando usando todo o seu Deslocamento em vez da metade.',
        },
        {
          id: 'dndu-mon-pv-6',
          level: 6,
          name: 'Interceptação',
          description:
            'A partir do nível 6, quando uma criatura se move a até 4,5 m de você, pode gastar 1 ponto de Foco e usar sua Reação para saltar (ou voar, se possuir Deslocamento de Voo) até 4,5 m para um espaço adjacente a ela e fazer um ataque desarmado imediatamente. Se acertar, o Deslocamento da criatura torna-se 0 pelo restante do turno.',
        },
        {
          id: 'dndu-mon-pv-11',
          level: 11,
          name: 'Pés Ligeiros',
          description:
            'A partir do nível 11, você tem Vantagem em salvaguardas e testes de atributo para evitar ou escapar de agarrões ou evitar ficar Contido, e nunca precisa de mais de 1,5 m de movimento para se levantar quando Caído.\n\nTerreno difícil nunca custa mais de 0,6 m de movimento para cada 0,3 m (custo máximo dobrado), e ao gastar 1 ponto de Foco em Passo do Vento você ignora terreno difícil até o final do seu turno.\n\nPor fim, você pode atravessar espaços de inimigos em qualquer turno em que tenha usado Correr, Esquivar ou Desengajar (mas não pode terminar seu turno neles).',
        },
        {
          id: 'dndu-mon-pv-17',
          level: 17,
          name: 'Esvaziar-se e Tornar-se Vento',
          description:
            'A partir do nível 17, você dominou a arte suprema do Punho Voador: tornar-se leve e caminhar sobre o próprio ar. Você possui um Deslocamento de Voo base de 18 m e pode pairar. O dano bônus do seu Golpe Saltador aumenta para quatro dos seus dados de Artes Marciais + o dobro do seu modificador de Destreza.',
        },
      ],
    },
  ],
  paladino: [
    {
      id: 'dndu-juramento-dinamismo',
      name: 'Juramento do Dinamismo',
      source: 'dndu-eab',
      summary:
        'Converte eletricidade divina em magnetismo, movimento rápido e ataques voltaicos que ignoram resistências de corruptores e mortos-vivos.',
      features: [
        {
          id: 'dndu-pal-jd-3',
          level: 3,
          name: 'Magias do Juramento do Dinamismo',
          description:
            'Você sempre tem preparadas as magias abaixo nos níveis indicados:\n\n• Nível 3: Faísca Súbita de Radic (Radic’s sudden spark — D&DU), Onda Trovejante\n• Nível 5: Punição Ardente/Luminosa (branding smite), Descarga de Dor (jolt of pain — D&DU)\n• Nível 9: Flecha Elétrica (lightning arrow), Relâmpago\n• Nível 13: Clarão Sagrado (holy glare — D&DU), Radiância Doentia (sickening radiance)\n• Nível 17: Onda Destrutiva, Dedos de Relâmpago (fingers of lightning — D&DU)',
        },
        {
          id: 'dndu-pal-jd-3b',
          level: 3,
          name: 'Condutor Divino',
          description:
            'A partir do nível 3, sua Punição Divina causa dano Elétrico em vez de Radiante, e quaisquer magias de Paladino que você conjurar causam dano Elétrico em vez de Radiante ou Necrótico. Quando sua Punição Divina ou magia de Paladino causa dano Elétrico a um Corruptor ou Morto-Vivo, ignora Resistência a dano Elétrico.\n\nAlém disso, quando você arremessa uma arma metálica como parte de um ataque, pode puxá-la magneticamente de volta à mão usada após acertar ou errar.',
        },
        {
          id: 'dndu-pal-jd-3c',
          level: 3,
          name: 'Canalizar Divindade',
          description:
            'No nível 3, você adquire duas opções de Canalizar Divindade:\n\n• Converter Energia: Quando uma criatura ou objeto a até 18 m de você sofre dano Elétrico, Radiante ou Trovejante, você pode usar sua Reação para absorver a energia, reduzindo o dano em 5 × seu nível de Paladino (mínimo 0) e concedendo ao alvo Resistência a dano Elétrico, Radiante ou Trovejante (à sua escolha) até o final do seu próximo turno. Na primeira vez que você acertar um ataque corpo a corpo com arma ou rolar dano Trovejante ou Elétrico em uma magia antes do final do seu próximo turno, causa dano Elétrico extra a um alvo igual ao seu nível de Paladino.\n• Ímpeto Magnético: Como Ação Bônus no seu turno, você dispara uma onda magnetizada de trovão contra uma criatura visível a até 9 m. Ela deve fazer uma salvaguarda de Constituição. Em caso de falha, sofre dano Trovejante igual a 1d4 + seu nível de Paladino e é empurrada até 6 m para longe de você; em caso de sucesso, sofre metade e não é empurrada. Elementais da terra, construtos metálicos e criaturas usando armadura metálica têm Desvantagem e são empurrados 3 m adicionais. Se você estiver vestindo armadura metálica e mirar em si mesmo, falha automaticamente, não sofre dano e pode se empurrar até o dobro da distância em qualquer direção.',
        },
        {
          id: 'dndu-pal-jd-7',
          level: 7,
          name: 'Aura de Indução',
          description:
            'No nível 7, você e criaturas aliadas a até 3 m de você (9 m no nível 18) enquanto você estiver consciente têm Resistência a dano Elétrico. Além disso, sempre que uma criatura afetada acertar um ataque com arma, você pode fazê-lo causar dano Elétrico bônus igual ao seu nível de Paladino dividido por 3 (arredondado para baixo), uma vez por rodada até o início do seu próximo turno.',
        },
        {
          id: 'dndu-pal-jd-15',
          level: 15,
          name: 'Carga Estática',
          description:
            'A partir do nível 15, quando você conjura uma magia que causa dano Elétrico ou Trovejante, pode somar seu modificador de Carisma a uma jogada de dano dela. Além disso, sempre que gastar um espaço de magia para usar Punição Divina, causa 2d8 de dano Elétrico a cada criatura que o esteja agarrando, e seu próximo acerto com ataque com arma antes do final do seu próximo turno causa dano Elétrico bônus igual ao seu modificador de Carisma (mínimo +1).',
        },
        {
          id: 'dndu-pal-jd-20',
          level: 20,
          name: 'Campo Magnético',
          description:
            'No nível 20, como uma ação, você se envolve em uma barreira de força magnética de 9 m de raio por 1 minuto (1× por Descanso Longo):\n\n• Ataques com armas metálicas ou munição metálica têm Desvantagem se atravessarem a área ou mirarem dentro dela.\n• Elementais da terra, construtos metálicos e inimigos usando armadura metálica gastam 0,9 m de movimento para cada 0,3 m percorrido (custo triplicado).\n• Você tem Deslocamento de Voo de 9 m enquanto vestir armadura metálica.\n• Como Ação Bônus (podendo combinar com Ímpeto Magnético), força uma criatura visível na área a fazer uma salvaguarda de Força (Desvantagem se vestir armadura metálica ou for elemental da terra/construto metálico). Em falha, fica Caída e é empurrada até 3 m em qualquer direção.',
        },
      ],
    },
    {
      id: 'dndu-juramento-purificacao',
      name: 'Juramento da Purificação',
      source: 'dndu-eab',
      summary:
        'Empunha chamas sagradas para erradicar a corrupção, queimar o mal até as cinzas e purificar aliados.',
      features: [
        {
          id: 'dndu-pal-jp-3',
          level: 3,
          name: 'Magias do Juramento da Purificação',
          description:
            'Você sempre tem preparadas as magias abaixo nos níveis indicados:\n\n• Nível 3: Mãos Flamejantes, Punição Incandescente\n• Nível 5: Chama Contínua, Esquentar Metal\n• Nível 9: Luz do Dia, Meteoros Diminutos de Melf (Melf’s minute meteors)\n• Nível 13: Escudo de Fogo, Muralha de Fogo\n• Nível 17: Coluna de Chamas, Restauração Maior',
        },
        {
          id: 'dndu-pal-jp-3b',
          level: 3,
          name: 'Canalizar Divindade',
          description:
            'No nível 3, você recebe duas opções de Canalizar Divindade:\n\n• Envolto em Fogo: Como uma ação, chamas douradas envolvem você sem feri-lo nem ao seu equipamento. Cada inimigo a até 3 m deve fazer salvaguarda de Destreza, sofrendo 2d6 + metade do seu nível de Paladino de dano Ígneo em falha (metade em sucesso). Até o início do seu próximo turno, as chamas emitem luz plena por 6 m e penumbra por mais 6 m, e cada inimigo que terminar o turno a até 3 m sofre 2d6 + metade do seu nível de Paladino de dano Ígneo.\n• Chamas Purificadoras: Como uma ação, preenche uma criatura visível a até 18 m com fogo divino que não a queima. Criaturas dentro do corpo dela ou possuindo-a sofrem dano Ígneo igual ao dobro do seu nível de Paladino. Você pode curar uma doença no alvo ou encerrar um efeito que o deixe Cego, Enfeitiçado, Ensurdecido, Paralisado ou Envenenado. O alvo também tem Vantagem em salvaguardas de Constituição até o final do seu próximo turno, e o próximo ataque com arma que acertar nesse período causa dano Ígneo bônus igual ao seu nível de Paladino + seu modificador de Carisma (mínimo +1).',
        },
        {
          id: 'dndu-pal-jp-7',
          level: 7,
          name: 'Aura do Calor',
          description:
            'No nível 7, enquanto você estiver consciente, você e criaturas aliadas a até 3 m de você (9 m no nível 18) têm Resistência a dano Gélido, Ígneo e Venenoso.',
        },
        {
          id: 'dndu-pal-jp-15',
          level: 15,
          name: 'Expurgo pelo Fogo',
          description:
            'A partir do nível 15, quando você causa dano Ígneo com uma magia ou característica de classe de Paladino a uma criatura visível a até 36 m, pode conjurar Dissipar Magia nela sem gastar ação, espaço de magia nem componentes, mesmo sem tê-la preparada. Recupera o uso ao completar um Descanso Curto ou Longo.',
        },
        {
          id: 'dndu-pal-jp-20',
          level: 20,
          name: 'Chama Erradicadora',
          description:
            'No nível 20, como uma ação, você incendeia uma arma que esteja segurando com chama divina dourada por 10 minutos (1× por Descanso Longo). Ela é mágica, emite luz plena em 6 m e penumbra por mais 6 m, não pode ser apagada por meios normais e não fere você. Seus ataques corpo a corpo com ela têm Vantagem e causam 1d10 de dano Ígneo e 1d10 de dano Radiante extras; alvos inflamáveis ou criaturas pegam fogo (1d10 de dano Ígneo no início de cada turno até alguém apagar com uma ação). Se o ataque ou o fogo matar o alvo, ele é reduzido a cinzas.',
        },
      ],
    },
  ],
  guardiao: [
    {
      id: 'dndu-guardiao-fogo',
      name: 'Guardião do Fogo',
      source: 'dndu-eab',
      summary:
        'Controla chamas para conter incêndios descontrolados, respirar fumaça tóxica e punir incendiários.',
      features: [
        {
          id: 'dndu-grd-gf-3',
          level: 3,
          name: 'Magia do Guardião do Fogo',
          description:
            'A partir do nível 3, você aprende uma magia adicional (se houver mais de uma no nível, escolhe uma; pode trocar uma escolha ao subir de nível). Ela conta como magia de Guardião e não conta no limite conhecido:\n\n• Nível 3: Mãos Flamejantes, Conflagração (conflagration — D&DU) ou Criar ou Destruir Água\n• Nível 5: Pirotecnia (pyrotechnics)\n• Nível 9: Flechas Flamejantes (flame arrows) ou Névoa Fétida\n• Nível 13: Escudo de Fogo\n• Nível 17: Golpe Trovejante Flamejante (blazing thunderbolt strike — D&DU) ou Imolação (immolation)',
        },
        {
          id: 'dndu-grd-gf-3b',
          level: 3,
          name: 'Chama Extinguidora',
          description:
            'Como uma Ação Bônus, você imbui uma ou duas armas que esteja segurando com chamas por 1 minuto (ou até soltá-las). Na primeira vez em cada turno que acertar um alvo com uma arma imbuída, causa 1d6 de dano Ígneo extra. Se o alvo for Imune a dano Ígneo e possuir corpo ou aura que cause dano Ígneo ao ser atingido (como elementais do fogo, balors ou azers), causa 1d8 de dano Gélido extra em vez disso.',
        },
        {
          id: 'dndu-grd-gf-3c',
          level: 3,
          name: 'Queima Controlada',
          description:
            'Você e objetos que veste ou carrega não podem pegar fogo (exceto por fogo mágico como Imolação), a menos que você permita ou esteja Incapacitado. Você pode respirar cinzas, fumaça e a magia Névoa Fétida sem efeitos negativos. Além disso, ao conjurar uma magia que incendeia objetos inflamáveis, pode impedir que ela o faça.',
        },
        {
          id: 'dndu-grd-gf-7',
          level: 7,
          name: 'Através do Fogo e da Fumaça',
          description:
            'No nível 7, você recebe Resistência a dano Ígneo, Vantagem em salvaguardas contra veneno e não sofre Desvantagem em jogadas de ataque por o alvo estar fortemente obscurecido.\n\nAlém disso, pode usar uma ação ou Ação Bônus para extinguir quaisquer chamas não mágicas em um cubo de 3 m visível a até 9 m.',
        },
        {
          id: 'dndu-grd-gf-11',
          level: 11,
          name: 'Espalhar a Labareda',
          description:
            'A partir do nível 11, uma vez por rodada (até o início do seu próximo turno), quando você causa dano Ígneo a um alvo com uma magia ou característica de classe, pode causar 1d6 de dano Ígneo a cada outra criatura à sua escolha a até 3 m do alvo. Além disso, ao causar dano Gélido com Chama Extinguidora, pode causar 1d8 de dano Gélido adicional ao alvo.',
        },
        {
          id: 'dndu-grd-gf-15',
          level: 15,
          name: 'Guardião das Chamas',
          description:
            'No nível 15, quando uma criatura visível a até 1,5 m o atinge com um ataque corpo a corpo, você pode usar sua Reação para lançar faíscas nela. Ela deve passar em salvaguarda de Constituição contra sua CD de magia de Guardião ou pega fogo (1d10 de dano Ígneo no início de cada turno até alguém apagar com uma ação).\n\nAlém disso, criaturas em chamas ou com corpo/aura que cause dano Ígneo ao serem atingidas corpo a corpo têm Desvantagem em ataques corpo a corpo contra você enquanto você não estiver Incapacitado.',
        },
      ],
    },
    {
      id: 'dndu-marinheiro',
      name: 'Marinheiro',
      source: 'dndu-eab',
      summary:
        'Caça ameaças aquáticas com magia da água, ecolocalização, combate com tridente e comunicação com a vida marinha.',
      features: [
        {
          id: 'dndu-grd-ma-3',
          level: 3,
          name: 'Magia do Marinheiro',
          description:
            'A partir do nível 3, você aprende uma magia adicional (se houver mais de uma no nível, escolhe uma; pode trocar uma escolha ao subir de nível). Ela conta como magia de Guardião e não conta no limite conhecido:\n\n• Nível 3: Criar ou Destruir Água ou Névoa Obscurecente\n• Nível 5: Afogar (drown — D&DU)\n• Nível 9: Onda de Maré (tidal wave) ou Muralha de Água (wall of water)\n• Nível 13: Controlar Água\n• Nível 17: Voragem (maelstrom) ou Água em Ácido (water to acid — D&DU)',
        },
        {
          id: 'dndu-grd-ma-3b',
          level: 3,
          name: 'Golpe da Maré',
          description:
            'Uma vez em cada um dos seus turnos, quando acerta um ataque com arma, pode envolver o golpe em uma onda d’água. O ataque causa 1d6 de dano Contundente extra (1d10 no nível 11) e, se escolher, o alvo deve fazer uma salvaguarda de Força ou é empurrado 4,5 m para longe de você. Você pode empurrar alvos um número de vezes igual ao seu modificador de Sabedoria (mínimo 1) por Descanso Curto ou Longo.',
        },
        {
          id: 'dndu-grd-ma-3c',
          level: 3,
          name: 'Caçador Aquático',
          description:
            'Você recebe Deslocamento de Natação de 18 m, pode respirar água e não sofre Desvantagem em ataques à distância com arma debaixo d’água. Ao atacar corpo a corpo com um tridente, o dado de dano sobe para d8 (ou d10 com duas mãos). Além disso, você tem Vantagem em ataques com arma contra criaturas nadando que não possuam Deslocamento de Natação nem possam respirar água.\n\nNo nível 7, você também pode saltar para fora da água enquanto nada, aumentando a distância do salto em 0,6 m (2 pés) × seu modificador de Sabedoria (mínimo 0,6 m).',
        },
        {
          id: 'dndu-grd-ma-7',
          level: 7,
          name: 'Domador dos Mares',
          description:
            'No nível 7, você recebe Resistência a dano Gélido e adquire Percepção às Cegas (blindsight) por ecolocalização com alcance de 9 m (18 m debaixo d’água), inutilizável enquanto Ensurdecido.\n\nAlém disso, você pode compreender e falar com Feras, Elementais, Fadas e Monstruosidades que respirem água naturalmente ou possuam Deslocamento de Natação natural, como na magia Falar com Animais.',
        },
        {
          id: 'dndu-grd-ma-11',
          level: 11,
          name: 'Chamado do Senhor dos Oceanos',
          description:
            'No nível 11, você pode se comunicar telepaticamente com qualquer criatura abrangida por Domador dos Mares que possa ver ou que esteja a até 18 m.\n\nAlém disso, uma vez por Descanso Longo, você pode conjurar Invocar Criaturas Pequenas (conjure critters — D&DU) no 3º círculo sem gastar espaço, componentes nem Concentração. As feras invocadas devem ter Deslocamento de Natação ou respirar água (sem voo ou escavação); você pode escolher 1 fera ND 1/2 em vez de 2 ND 1/4. Elas surgem ao final do seu próximo turno e não são consideradas Fadas.',
        },
        {
          id: 'dndu-grd-ma-15',
          level: 15,
          name: 'Manto do Mar',
          description:
            'A partir do nível 15, sempre que uma criatura fizer uma jogada de ataque contra você, pode usar sua Reação (antes da rolagem) para se envolver em névoa oceânica ou tinta de lula, ficando fortemente obscurecido para aquele ataque.',
        },
      ],
    },
  ],
  ladino: [
    {
      id: 'dndu-acrobata-aereo',
      name: 'Acrobata Aéreo',
      source: 'dndu-eab',
      summary:
        'Realiza saltos acrobáticos e manobras aéreas para desferir Ataques Furtivos mortais vindos de cima.',
      features: [
        {
          id: 'dndu-lad-aa-3',
          level: 3,
          name: 'Acrobata Natural',
          description:
            'No nível 3, você recebe proficiência em Acrobacia (se já tiver, recebe proficiência em uma ferramenta ou idioma à sua escolha). Além disso, seu Bônus de Proficiência é dobrado para qualquer teste de atributo usando Acrobacia.',
        },
        {
          id: 'dndu-lad-aa-3b',
          level: 3,
          name: 'Agilidade Aérea',
          description:
            'Você possui Deslocamento de Voo igual à metade do seu Deslocamento de caminhada em cada um dos seus turnos (não pode vestir armadura média ou pesada). Se terminar seu turno voando com este deslocamento, você cai, a menos que possa impedir a queda. Além disso, pode calcular sua distância de salto usando Destreza em vez de Força.',
        },
        {
          id: 'dndu-lad-aa-3c',
          level: 3,
          name: 'Vantagem de Altura',
          description:
            'Você não precisa de Vantagem na jogada de ataque para usar Ataque Furtivo contra uma criatura se a base do seu espaço estiver verticalmente acima do topo do espaço do alvo em pelo menos 0,3 m (1 pé) para cada 0,9 m (3 pés) de distância horizontal entre vocês (em combate corpo a corpo adjacente, basta a base do seu espaço estar acima do topo do espaço do alvo). Todas as demais regras de Ataque Furtivo continuam valendo.',
        },
        {
          id: 'dndu-lad-aa-9',
          level: 9,
          name: 'Levantar Ágil',
          description:
            'No nível 9, você gasta apenas 1,5 m de movimento para se levantar quando Caído. Além disso, quando for derrubado (Caído), pode usar sua Reação para se levantar imediatamente e se mover até 1,5 m para um espaço desocupado sem provocar ataques de oportunidade.',
        },
        {
          id: 'dndu-lad-aa-13',
          level: 13,
          name: 'Cravar a Aterrissagem',
          description:
            'No nível 13, a altura do seu salto vertical é dobrada. Quando cair, pode usar sua Reação para fazer um teste de Destreza (Acrobacia) e reduzir o dano de queda recebido pelo resultado. Além disso, o Deslocamento de Voo concedido por Agilidade Aérea aumenta em 1,5 m.',
        },
        {
          id: 'dndu-lad-aa-17',
          level: 17,
          name: 'Esquiva Acrobática',
          description:
            'No nível 17, quando você usa Esquiva Sobrenatural, faz um teste de Destreza (Acrobacia) e também reduz o dano recebido do ataque (após ser reduzido à metade) pelo resultado. Não pode fazer este teste se estiver Caído, incapaz de se mover ou com o Deslocamento reduzido.',
        },
      ],
    },
  ],
  feiticeiro: [
    {
      id: 'dndu-afinidade-cosmica',
      name: 'Afinidade Cósmica',
      source: 'dndu-eab',
      summary:
        'Sua magia inata alterna entre fases lunares de névoa gélida e fases solares de radiância e chamas estelares.',
      features: [
        {
          id: 'dndu-fei-ac-3',
          level: 3,
          name: 'Magia Cósmica',
          description:
            'Você aprende o truque Luz e sempre tem preparadas as magias abaixo nos níveis de Feiticeiro correspondentes (não contam contra seu limite conhecido e não podem ser substituídas):\n\n• Nível 3: Raio Guiador, Raio Lunar\n• Nível 5: Luz do Dia\n• Nível 7: Clarão Sagrado (holy glare — D&DU)\n• Nível 9: Aurora (dawn)',
        },
        {
          id: 'dndu-fei-ac-3b',
          level: 3,
          name: 'Fases Astrais',
          description:
            'Você incorpora o poder do sol ou da lua, um por vez. Escolha a fase Lunar ou Solar ao adquirir esta subclasse. Após conjurar uma magia que cause dano Radiante, você troca de fase automaticamente no início do seu próximo turno. Você também pode trocar ao completar um Descanso Curto ou Longo, após conjurar uma magia de Feiticeiro de 1º círculo ou superior que não cause dano Radiante, ou como Ação Bônus gastando 1 ponto de Feitiçaria (máximo uma troca por turno).\n\n• Lunar: Ao entrar na fase lunar, pode emitir uma nuvem de poeira gélida a até 3 m (levemente obscurecida) até mudar de fase ou encerrar com Ação Bônus. Após conjurar uma magia de Feiticeiro de 1º círculo ou superior que cause dano Gélido ou Radiante nesta fase, recebe uma proteção lunar orbitante por 1 minuto (ou até mudar de fase): quando atacado, rola 1d4 e aplica como penalidade ao ataque, e a proteção desaparece (máx. 1 ativa).\n• Solar: Ao entrar na fase solar, pode emitir luz plena em 4,5 m e penumbra por mais 4,5 m até mudar de fase ou encerrar com Ação Bônus. Após conjurar uma magia de Feiticeiro de 1º círculo ou superior que cause dano Ígneo ou Radiante nesta fase, pode emitir um clarão solar causando 2 de dano Ígneo a uma criatura visível a até 4,5 m (3 no nível 5, 4 no nível 10, 5 no nível 15 e 6 no nível 20).',
        },
        {
          id: 'dndu-fei-ac-6',
          level: 6,
          name: 'Fortalecimento Cósmico',
          description:
            'No nível 6, você recebe benefícios conforme sua fase astral atual:\n\n• Lunar: Resistência a dano Gélido e soma seu modificador de Carisma a uma jogada de dano de magias de 1º círculo ou superior que causem dano Gélido ou Radiante.\n• Solar: Resistência a dano Ígneo e soma seu modificador de Carisma a uma jogada de dano de magias de 1º círculo ou superior que causem dano Ígneo ou Radiante.',
        },
        {
          id: 'dndu-fei-ac-14',
          level: 14,
          name: 'Nova Estelar',
          description:
            'A partir do nível 14, quando você muda de fase astral, pode gastar 3 pontos de Feitiçaria para irromper em poder cósmico (CD = sua CD de magia de Feiticeiro):\n\n• Lunar: Cada outra criatura a até 4,5 m deve passar em salvaguarda de Constituição ou fica Contida até o final do seu próximo turno. Se escolher, o solo a até 4,5 m congela (terreno difícil para outras criaturas por 1 minuto ou até mudar de fase/encerrar com Ação Bônus).\n• Solar: Cada outra criatura a até 4,5 m deve passar em salvaguarda de Constituição ou fica Cega até o final do seu próximo turno. Se escolher, o solo a até 4,5 m queima em chamas douradas de 1,5 m por 1 minuto (ou até mudar de fase/encerrar com Ação Bônus): outras criaturas que terminam o turno na área sofrem dano Ígneo igual ao seu modificador de Carisma (mínimo 1).',
        },
        {
          id: 'dndu-fei-ac-18',
          level: 18,
          name: 'Eclipse',
          description:
            'No nível 18, como Ação Bônus, entra em estado de eclipse por 1 minuto (1× por Descanso Longo):\n\n• Recebe os benefícios das fases Lunar e Solar de Fases Astrais e Fortalecimento Cósmico simultaneamente (o bônus de dano em magias Radiantes não se acumula).\n• A proteção lunar afeta os próximos dois ataques, e o alcance do clarão solar sobe para 9 m.\n• Você tem Deslocamento de Voo igual ao seu Deslocamento de caminhada.\n• Você tem Resistência a dano Radiante.\n• Inimigos têm Desvantagem contra sua Nova Estelar, que custa apenas 2 pontos de Feitiçaria em vez de 3.',
        },
      ],
    },
    {
      id: 'dndu-magia-elemental',
      name: 'Magia Elemental',
      source: 'dndu-eab',
      summary:
        'Especializa-se em Ar, Terra, Fogo ou Água, ganhando armadura elemental, resistências e transmutação em elemental.',
      features: [
        {
          id: 'dndu-fei-me-3',
          level: 3,
          name: 'Especialidade Elemental',
          description:
            'Escolha um elemento principal entre Ar, Terra, Fogo ou Água. Você recebe os benefícios abaixo e sempre tem preparadas as magias listadas para seu elemento (não contam contra seu limite conhecido e não podem ser substituídas):\n\n• Ar: Prende a respiração indefinidamente enquanto não estiver Incapacitado e pode falar até duas vezes mais alto. Magias: Onda Trovejante (nv. 3), Lufada de Vento (nv. 3), Voar (nv. 5), Ciclone (nv. 7 — D&DU), Controlar Ventos (nv. 9).\n• Terra: Soma seu modificador de Carisma (mínimo +1) a salvaguardas contra doenças, petrificação ou Exaustão não mágica. Magias: Escudo da Fé (nv. 3), Espigão de Terra (nv. 3 — D&DU), Petrificar (nv. 5 — D&DU), Moldar Rochas (nv. 7), Muralha de Pedra (nv. 9).\n• Fogo: Não sofre efeitos de calor ou frio extremos e, como uma ação, pode incendiar um objeto inflamável que não esteja sendo vestido ou carregado. Magias: Repreensão Infernal (nv. 3), Esquentar Metal (nv. 3), Bola de Fogo (nv. 5), Muralha de Fogo (nv. 7), Imolação (nv. 9).\n• Água: Pode respirar debaixo d’água e tem Deslocamento de Natação igual ao seu Deslocamento de caminhada enquanto se concentrar nisso (como em uma magia). Magias: Criar ou Destruir Água (nv. 3), Afogar (nv. 3 — D&DU), Onda de Maré (nv. 5), Controlar Água (nv. 7), Voragem (nv. 9).',
        },
        {
          id: 'dndu-fei-me-3b',
          level: 3,
          name: 'Protegido pelos Elementos',
          description:
            'Conforme sua Especialidade Elemental:\n\n• Ar ou Fogo: No início de cada um dos seus turnos, pode causar dano igual a 2 + metade do seu nível de Feiticeiro a cada criatura que o esteja agarrando. Quem acertar um acerto crítico corpo a corpo contra você a até 1,5 m também sofre esse dano (Trovejante para Ar, Ígneo para Fogo).\n• Terra ou Água: Enquanto não vestir armadura, sua CA é igual a 13 + seu modificador de Destreza (revestido por pedra/couro/metal ou névoa/coral/escamas/gelo, à sua escolha).',
        },
        {
          id: 'dndu-fei-me-6',
          level: 6,
          name: 'Maestria Elemental',
          description:
            'A partir do nível 6, você pode gastar 1 ponto de Feitiçaria como ação para ganhar Resistência por 1 hora conforme seu elemento: Trovejante (Ar), Venenoso (Terra), Ígneo (Fogo) ou Gélido (Água).\n\nAlém disso, você escolhe um truque entre Controlar Chamas, Lufada, Moldar Terra ou Moldar Água. Se não o conhecer, aprende-o sem contar no limite (e não pode ser substituído). Se já o conhecer, o alcance dele aumenta em 9 m. Você escolhe novamente nos níveis 10 e 14 (aumentos de alcance acumulam; escolhendo o mesmo 3 vezes, as distâncias na descrição também triplicam). Ao subir de nível de Feiticeiro, pode alterar até uma dessas escolhas.',
        },
        {
          id: 'dndu-fei-me-6b',
          level: 6,
          name: 'Talento Elemental',
          description:
            'Também no nível 6, você recebe 3 pontos de Feitiçaria bônus (que não podem ser convertidos em espaços de magia e só podem ser usados em Metamagia ou características desta subclasse). Você recebe +1 ponto bônus nos níveis 10, 14 e 18 e recupera ao completar um Descanso Longo.\n\nEscolha uma especialização que define quais magias de 1º círculo ou superior podem receber Metamagia com esses pontos: Aeromancia, Geomancia, Hidromancia, Piromancia ou Elemancia (magias de elemancia ou qualquer uma das 4 escolas, desde que diferente da especialização da última magia conjurada, dentro do ritmo mágico até o fim do próximo turno).',
        },
        {
          id: 'dndu-fei-me-14',
          level: 14,
          name: 'Emissário Primordial',
          description:
            'A partir do nível 14, você conhece Invocar Elemental e Invocar Elementais Menores como magias de Feiticeiro (sem contar no limite). Como ação, pode gastar 4 pontos de Feitiçaria para conjurar Invocar Elementais Menores ou 5 para Invocar Elemental sem espaço de magia. Pode conjurar Invocar Elementais Menores 1× por Descanso Longo sem gastar espaço nem pontos.\n\nVocê soma seu modificador de Carisma (mínimo +1) em salvaguardas de Constituição para manter Concentração em magias que invocam ou criam elementais. Além disso, fala, lê e escreve Primordial (Aquano, Aurano, Ígneo e Terrano) e dobra seu Bônus de Proficiência em testes de Carisma com elementais.',
        },
        {
          id: 'dndu-fei-me-18',
          level: 18,
          name: 'Transmutar Corpo',
          description:
            'No nível 18, escolha um elemental (do ar, da terra, do fogo ou da água). Como ação, pode gastar 4 pontos de Feitiçaria para se transformar nesse elemental por 1 minuto (1× por Descanso Curto ou Longo). Suas estatísticas de jogo são substituídas pelas do elemental, mantendo seu tamanho, PV, tendência, personalidade, Inteligência, Sabedoria, Carisma, CA (se maior), proficiências em perícias/salvaguardas e características de classe/raça. Você ainda fala, usa as mãos, conjura magias e seu equipamento não sofre dano.',
        },
      ],
    },
    {
      id: 'dndu-dedo-verde',
      name: 'Dedo Verde',
      source: 'dndu-eab',
      summary:
        'Carrega magia inata da flora, fortalecendo truques botânicos e plantando sementes de magia nas feridas dos inimigos.',
      features: [
        {
          id: 'dndu-fei-dv-3',
          level: 3,
          name: 'Magia das Plantas',
          description:
            'Você adiciona os truques Folha Navalha (razor leaf — D&DU) e Chicote de Espinhos à lista de Feiticeiro e sempre tem preparadas as magias abaixo (não contam contra seu limite conhecido e não podem ser substituídas):\n\n• Nível 3: Constrição, Escudo de Folhas (leaf shield — D&DU), Pele de Árvore, Crescer Espinhos\n• Nível 5: Crescimento Vegetal, Falar com Plantas\n• Nível 7: Vinha Agarradora, Brotos de Paliçada (stockade sprouts — D&DU)\n• Nível 9: Despertar, Caminhar em Árvores',
        },
        {
          id: 'dndu-fei-dv-3b',
          level: 3,
          name: 'Vitalidade Florescente',
          description:
            'Sempre que você completar um Descanso Longo, recebe Pontos de Vida Temporários iguais à metade do seu nível de Feiticeiro (mínimo 1).',
        },
        {
          id: 'dndu-fei-dv-3c',
          level: 3,
          name: 'Maestria Botânica',
          description:
            'Quando você conjura Chicote de Espinhos ou Folha Navalha (razor leaf), rola d10 em vez de d6 para os dados de dano.\n\nQuando conjura Escudo de Folhas (leaf shield), você é considerado proficiente com o escudo criado enquanto o empunha sem usar as mãos.\n\nPor fim, você tem Vantagem em testes de atributo para cultivar/cuidar de plantas ou interagir socialmente com criaturas Planta.',
        },
        {
          id: 'dndu-fei-dv-6',
          level: 6,
          name: 'Sementes de Magia',
          description:
            'No nível 6, quando você causa dano Energético, Necrótico, Perfurante, Venenoso ou Cortante a uma criatura usando uma magia de Feiticeiro, pode gastar 1 ponto de Feitiçaria para plantar uma semente mágica oculta nela (dura até o final do próximo Descanso Longo; máx. 1 semente sua por criatura).\n\nComo uma ação, pode fazer a semente brotar no corpo dela e conjurar uma magia com tempo de conjuração de 1 ação ou Ação Bônus a partir da localização da semente (gastando espaços e componentes normalmente). A magia deve incluir a criatura com semente como alvo ou local, ignora a necessidade de ver o alvo e ataques mágicos contra ela ignoram bônus de CA de escudos/cobertura e não sofrem Desvantagem por proximidade. Se o alvo estiver sob luz solar, soma seu modificador de Carisma a uma jogada de dano da magia.',
        },
        {
          id: 'dndu-fei-dv-14',
          level: 14,
          name: 'Alma Verdejante',
          description:
            'A partir do nível 14, enquanto estiver sob luz solar plena ou em um corpo d’água limpo, pode usar uma Ação Bônus e gastar de 1 a 5 pontos de Feitiçaria para recuperar 3d6 PV por ponto gasto.\n\nAlém disso, ao fazer um Descanso Curto nesse local, pode recuperar PV iguais ao seu nível de Feiticeiro + seu modificador de Carisma (1× por Descanso Longo). Por fim, permanecer sob luz solar e água limpa simultaneamente por 1 hora alimenta você por um dia inteiro.',
        },
        {
          id: 'dndu-fei-dv-18',
          level: 18,
          name: 'Árvore de Magia',
          description:
            'No nível 18, como ação, você planta uma árvore mágica de 0,9 m de diâmetro e até 6 m de altura em um espaço desocupado a até 1,5 m. Ela é imune a dano, tangível e oferece cobertura. Ao surgir, você pode imbuí-la com uma magia de Feiticeiro conhecida de 5º círculo ou inferior (alvo único, sem alcance Pessoal e não truque) gastando pontos de Feitiçaria iguais ao círculo.\n\nA árvore dura 1 minuto (requer Concentração):\n• Emite luz plena em 9 m e penumbra por mais 9 m.\n• Criaturas à sua escolha a até 9 m têm Vantagem em salvaguardas contra magias e em ataques mágicos feitos com truques.\n• Se imbuída, cada criatura à sua escolha que entra na área de 9 m pela primeira vez no turno ou começa lá é afetada pela magia imbuída sem exigir Concentração (termina ao sair do raio de 9 m).\n\n1× por Descanso Longo, ou gastando 5 pontos de Feitiçaria para usar novamente.',
        },
      ],
    },
  ],
  bruxo: [
    {
      id: 'dndu-o-dragao',
      name: 'O Dragão',
      source: 'dndu-eab',
      summary:
        'Firma um pacto com um dragão antigo conjurador (cromático ou metálico), herdando escamas, sopro elemental e presença aterradora.',
      features: [
        {
          id: 'dndu-bru-dr-3',
          level: 3,
          name: 'Tipo de Dragão e Magias Expandidas',
          description:
            'Escolha a linhagem do seu patrono dragão (cromático ou metálico), que define o tipo de dano e a área do Sopro do Verme (e adiciona magias à sua lista de Bruxo):\n\n• Negro (Ácido, linha 1,5 × 9 m) / Cobre (Ácido, linha 1,5 × 9 m)\n• Azul (Elétrico, linha 1,5 × 9 m) / Bronze (Elétrico, linha 1,5 × 9 m)\n• Latão (Ígneo, linha 1,5 × 9 m) / Ouro e Vermelho (Ígneo, cone 4,5 m)\n• Verde (Venenoso, cone 4,5 m)\n• Prata e Branco (Gélido, cone 4,5 m)\n\nMagias base de Dragão: Orbe Cromático (nv. 3), Sopro do Dragão (nv. 3), Proteção contra Energia (nv. 5), Pele de Pedra — escamas (nv. 7), Mão de Bigby — garra dracônica (nv. 9), Metamorfose Verdadeira — apenas dragões (nv. 17 / 9º círculo).',
        },
        {
          id: 'dndu-bru-dr-3b',
          level: 3,
          name: 'Armadura do Verme',
          description:
            'Partes da sua pele são cobertas por uma fina camada de escamas dracônicas. Quando não estiver vestindo armadura, sua CA é igual a 13 + seu modificador de Destreza.',
        },
        {
          id: 'dndu-bru-dr-3c',
          level: 3,
          name: 'Sopro do Verme',
          description:
            'Você possui uma reserva de dados d6 igual a 1 + metade do seu nível de Bruxo (recuperada ao completar um Descanso Longo). Como uma Ação Bônus, você exala o sopro do seu patrono, gastando até (Bônus de Proficiência + 1) / 2 dados da reserva (arredondado para baixo). Role os dados gastos e cause esse total de dano (do tipo do seu patrono) a cada criatura na área.\n\nNo nível 6, a área de cones aumenta em +1,5 m e o comprimento de linhas aumenta em +3 m; eles aumentam novamente nos níveis 10 e 14.',
        },
        {
          id: 'dndu-bru-dr-6',
          level: 6,
          name: 'Essência Dracônica',
          description:
            'A partir do nível 6, você tem Resistência ao tipo de dano do seu Sopro do Verme. Quando uma das suas magias ou características de classe causa dano desse tipo a uma criatura, você pode submetê-la à presença aterradora do seu patrono: ela deve passar em salvaguarda de Sabedoria contra sua CD de magia de Bruxo ou fica Amedrontada por 1 minuto (repete a salvaguarda ao final de cada turno dela). Recupera o uso ao completar um Descanso Curto ou Longo.',
        },
        {
          id: 'dndu-bru-dr-10',
          level: 10,
          name: 'Escamas Eternas',
          description:
            'No nível 10, antes de sofrer dano, você pode usar sua Reação para endurecer suas escamas. Até o final do seu próximo turno, recebe Resistência a dano Contundente, Perfurante e Cortante, e Imunidade ao tipo de dano do seu Sopro do Verme. Recupera o uso ao completar um Descanso Curto ou Longo.',
        },
        {
          id: 'dndu-bru-dr-14',
          level: 14,
          name: 'Asas do Terror',
          description:
            'A partir do nível 14, como uma ação (1× por Descanso Longo), você manifesta asas dracônicas espectrais por 1 minuto, ganhando Deslocamento de Voo igual ao seu Deslocamento de caminhada.\n\nAo surgirem, você pode bater as asas, derrubando (Caída) cada criatura a até 3 m, causando 2d6 + seu modificador de Carisma (mínimo +1) de dano do tipo do seu Sopro do Verme, e voando até metade do seu deslocamento para um espaço desocupado. Em seguida, cada criatura à sua escolha a até 18 m que esteja ciente de você deve passar em salvaguarda de Sabedoria contra sua CD de magia de Bruxo ou fica Amedrontada por 1 minuto (repete ao final de cada turno dela).',
        },
      ],
    },
  ],
};
