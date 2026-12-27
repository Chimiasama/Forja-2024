import { Subclass } from '../../types/dnd2024';

/**
 * Subclasses adicionais do Character Creation Compendium (XGE, TCE, SCAG, MToF, VGtM, WGtE).
 * Transpostas e traduzidas integralmente para PT-BR (sem omissões ou resumos, medidas no sistema métrico).
 */
export const COMPENDIUM_SUBCLASSES_BY_CLASS: Record<string, Subclass[]> = {
  barbaro: [
    {
      id: 'scag-furioso-batalha',
      name: 'Caminho do Furioso de Batalha',
      source: 'scag',
      summary:
        'Anões seguidores dos deuses da guerra que vestem armaduras pesadas de espinhos e se lançam em combate usando o próprio corpo como arma.',
      features: [
        {
          id: 'bar-fb-3',
          level: 3,
          name: 'Armadura de Furioso de Batalha',
          description:
            'Restrição: Apenas Anões (opcional a critério do Mestre fora dos Reinos Esquecidos).\n\nVocê ganha a habilidade de usar armadura de espinhos (veja abaixo) como uma arma. Enquanto estiver vestindo armadura de espinhos e em Fúria, pode usar uma Ação Bônus para fazer um ataque corpo a corpo com arma com os espinhos da sua armadura contra um alvo a até 1,5 m de você. Se o ataque acertar, os espinhos causam 1d4 pontos de dano Perfurante. Você usa seu modificador de Força nas jogadas de ataque e dano.\n\nAlém disso, quando você usa a ação Atacar para agarrar uma criatura, o alvo sofre 3 pontos de dano Perfurante se o seu teste de agarrão for bem-sucedido.\n\nArmadura de Espinhos (Armadura Média rara feita por anões): Custo: 75 po · CA: 14 + modificador de Destreza (máx. 2) · Furtividade: Desvantagem · Peso: 20 kg.',
        },
        {
          id: 'bar-fb-6',
          level: 6,
          name: 'Abandono Imprudente',
          description:
            'Quando você usa Ataque Descuidado enquanto está em Fúria, também recebe Pontos de Vida Temporários iguais ao seu modificador de Constituição (mínimo de 1). Eles desaparecem se ainda restar algum quando sua Fúria terminar.',
        },
        {
          id: 'bar-fb-10',
          level: 10,
          name: 'Investida do Furioso de Batalha',
          description:
            'Você pode executar a ação Correr como uma Ação Bônus enquanto estiver em Fúria.',
        },
        {
          id: 'bar-fb-14',
          level: 14,
          name: 'Retribuição Espinhosa',
          description:
            'Quando uma criatura a até 1,5 m de você o acerta com um ataque corpo a corpo, o atacante sofre 3 pontos de dano Perfurante se você estiver em Fúria, não estiver Incapacitado e estiver vestindo armadura de espinhos.',
        },
      ],
    },
    {
      id: 'xge-guardiao-ancestral',
      name: 'Caminho do Guardião Ancestral',
      source: 'xge',
      summary:
        'Invoca guerreiros espectrais de seus antepassados durante a Fúria para atrapalhar inimigos e proteger aliados.',
      features: [
        {
          id: 'bar-ga-3',
          level: 3,
          name: 'Protetores Ancestrais',
          description:
            'Guerreiros espectrais surgem quando você entra em Fúria. Enquanto você estiver em Fúria, a primeira criatura que você atingir com um ataque no seu turno se torna o alvo dos guerreiros, que atrapalham os ataques dela. Até o início do seu próximo turno, esse alvo tem Desvantagem em qualquer jogada de ataque que não seja contra você e, quando o alvo atingir uma criatura diferente de você com um ataque, essa criatura tem Resistência ao dano causado pelo ataque. O efeito sobre o alvo termina antecipadamente se sua Fúria terminar.',
        },
        {
          id: 'bar-ga-6',
          level: 6,
          name: 'Escudo Espiritual',
          description:
            'Os espíritos guardiões que o auxiliam podem fornecer proteção sobrenatural àqueles que você defende. Se você estiver em Fúria e outra criatura que você possa ver a até 9 m sofrer dano, pode usar sua Reação para reduzir esse dano em 2d6.\n\nA redução aumenta quando você atinge certos níveis nesta classe: 3d6 no nível 10 e 4d6 no nível 14.',
        },
        {
          id: 'bar-ga-10',
          level: 10,
          name: 'Consultar os Espíritos',
          description:
            'Você adquire a habilidade de consultar seus espíritos ancestrais. Ao fazê-lo, você conjura a magia Augúrio ou Clarividência sem gastar um espaço de magia nem componentes Materiais. Em vez de criar um sensor esférico, esse uso de Clarividência invoca invisivelmente um dos seus espíritos ancestrais no local escolhido. Sabedoria é seu atributo de conjuração para essas magias.\n\nDepois de conjurar qualquer uma das magias desta forma, você não pode usar esta característica novamente até completar um Descanso Curto ou Longo.',
        },
        {
          id: 'bar-ga-14',
          level: 14,
          name: 'Ancestrais Vingativos',
          description:
            'Seus espíritos ancestrais tornam-se poderosos o bastante para retaliar. Quando você usa seu Escudo Espiritual para reduzir o dano de um ataque, o atacante sofre uma quantidade de dano Energético igual ao dano que seu Escudo Espiritual impediu.',
        },
      ],
    },
    {
      id: 'xge-arauto-tempestade',
      name: 'Caminho do Arauto da Tempestade',
      source: 'xge',
      summary:
        'Transforma sua Fúria em um manto de magia elemental do Deserto, do Mar ou da Tundra que emana ao redor.',
      features: [
        {
          id: 'bar-at-3',
          level: 3,
          name: 'Aura da Tempestade',
          description:
            'Você emana uma aura tempestuosa e mágica enquanto está em Fúria. A aura se estende a até 3 m de você em todas as direções, mas não através de cobertura total.\n\nSua aura possui um efeito que é ativado quando você entra em Fúria, e você pode ativar o efeito novamente em cada um dos seus turnos como uma Ação Bônus. Escolha Deserto, Mar ou Tundra. O efeito depende do ambiente escolhido, e você pode trocar sua escolha sempre que ganhar um nível nesta classe. Se exigir uma salvaguarda, a CD é 8 + seu Bônus de Proficiência + seu modificador de Constituição.\n\n• Deserto: Todas as outras criaturas na sua aura sofrem 2 pontos de dano Ígneo cada. O dano aumenta nos níveis 5 (3), 10 (4), 15 (5) e 20 (6).\n• Mar: Escolha outra criatura que você possa ver na sua aura. O alvo deve fazer uma salvaguarda de Destreza, sofrendo 1d6 pontos de dano Elétrico em caso de falha ou metade em caso de sucesso. O dano aumenta nos níveis 10 (2d6), 15 (3d6) e 20 (4d6).\n• Tundra: Cada criatura à sua escolha na sua aura recebe 2 Pontos de Vida Temporários. Os PV Temporários aumentam nos níveis 5 (3), 10 (4), 15 (5) e 20 (6).',
        },
        {
          id: 'bar-at-6',
          level: 6,
          name: 'Alma da Tempestade',
          description:
            'A tempestade lhe concede benefícios mesmo quando sua aura não está ativa, com base no ambiente escolhido para sua Aura da Tempestade:\n\n• Deserto: Você recebe Resistência a dano Ígneo e não sofre os efeitos de calor extremo. Além disso, como uma ação, pode tocar um objeto inflamável que não esteja sendo vestido ou carregado por outra pessoa e incendiá-lo.\n• Mar: Você recebe Resistência a dano Elétrico e pode respirar debaixo d’água. Você também recebe um Deslocamento de Natação de 9 m.\n• Tundra: Você recebe Resistência a dano Gélido e não sofre os efeitos de frio extremo. Além disso, como uma ação, pode tocar água e transformar um cubo de 1,5 m dela em gelo, que derrete após 1 minuto. Essa ação falha se houver uma criatura no cubo.',
        },
        {
          id: 'bar-at-10',
          level: 10,
          name: 'Tempestade Protetora',
          description:
            'Você aprende a usar seu domínio da tempestade para proteger os outros. Cada criatura à sua escolha recebe a Resistência ao tipo de dano que você adquiriu com a característica Alma da Tempestade enquanto estiver na sua Aura da Tempestade.',
        },
        {
          id: 'bar-at-14',
          level: 14,
          name: 'Tempestade Furiosa',
          description:
            'O poder da tempestade que você canaliza se fortalece, atacando seus inimigos conforme o ambiente escolhido:\n\n• Deserto: Imediatamente após uma criatura na sua aura o atingir com um ataque, você pode usar sua Reação para forçá-la a fazer uma salvaguarda de Destreza. Em caso de falha, a criatura sofre dano Ígneo igual à metade do seu nível de Bárbaro.\n• Mar: Quando você atinge uma criatura na sua aura com um ataque, pode usar sua Reação para forçá-la a fazer uma salvaguarda de Força. Em caso de falha, a criatura fica Caída, como se atingida por uma onda.\n• Tundra: Sempre que o efeito da sua Aura da Tempestade for ativado, você pode escolher uma criatura que possa ver na aura. Ela deve passar em uma salvaguarda de Força ou seu Deslocamento é reduzido a 0 até o início do seu próximo turno, coberta por geada mágica.',
        },
      ],
    },
    {
      id: 'tce-caminho-fera',
      name: 'Caminho da Fera',
      source: 'tce',
      summary:
        'Extrai fúria de uma centelha bestial na alma, manifestando mordida, garras ou cauda durante a Fúria.',
      features: [
        {
          id: 'bar-fe-3',
          level: 3,
          name: 'Forma da Fera',
          description:
            'Quando você entra em Fúria, pode se transformar, revelando o poder bestial dentro de si. Até a Fúria terminar, você manifesta uma arma natural (que conta como uma arma Simples Corpo a Corpo, usando seu modificador de Força nas jogadas de ataque e dano). Escolha a forma da arma a cada vez que entrar em Fúria:\n\n• Mordida: Sua boca se transforma em um focinho bestial ou grandes mandíbulas, causando 1d8 pontos de dano Perfurante em um acerto. Uma vez em cada um dos seus turnos ao causar dano a uma criatura com esta mordida, você recupera Pontos de Vida iguais ao seu Bônus de Proficiência, desde que tenha menos da metade dos seus Pontos de Vida no momento do acerto.\n• Garras: Cada uma das suas mãos se transforma em uma garra (usável como arma se estiver vazia), causando 1d6 pontos de dano Cortante em um acerto. Uma vez em cada um dos seus turnos ao atacar com uma garra usando a ação Atacar, você pode fazer um ataque adicional de garra como parte da mesma ação.\n• Cauda: Você desenvolve uma cauda espinhosa e açoiteadora que causa 1d8 pontos de dano Perfurante em um acerto e possui a propriedade Alcance. Se uma criatura que você possa ver a até 3 m o atingir com uma jogada de ataque, você pode usar sua Reação para golpear com a cauda e rolar 1d8, somando o resultado à sua CA contra aquele ataque, podendo fazê-lo errar.',
        },
        {
          id: 'bar-fe-6',
          level: 6,
          name: 'Alma Bestial',
          description:
            'As armas naturais da sua Forma da Fera contam como mágicas para superar resistência e imunidade a ataques e danos não mágicos.\n\nAlém disso, ao completar um Descanso Curto ou Longo, escolha um dos benefícios abaixo, que dura até o próximo Descanso Curto ou Longo:\n• Você recebe um Deslocamento de Natação igual ao seu Deslocamento de caminhada e pode respirar debaixo d’água.\n• Você recebe um Deslocamento de Escalada igual ao seu Deslocamento de caminhada e pode escalar superfícies difíceis, incluindo tetos de cabeça para baixo, sem precisar fazer um teste de atributo.\n• Quando você salta, pode fazer um teste de Força (Atletismo) e estender seu salto em um número de metros equivalente ao total do teste dividido por 3,28 (ou aprox. 30 cm por ponto). Você pode fazer esse teste especial apenas uma vez por turno.',
        },
        {
          id: 'bar-fe-10',
          level: 10,
          name: 'Fúria Infecciosa',
          description:
            'Quando você atinge uma criatura com suas armas naturais enquanto está em Fúria, pode amaldiçoar o alvo com fúria raivosa. O alvo deve passar em uma salvaguarda de Sabedoria (CD 8 + modificador de Constituição + Bônus de Proficiência) ou sofrer um dos efeitos à sua escolha:\n• O alvo deve usar a Reação dele para fazer um ataque corpo a corpo contra outra criatura à sua escolha que você possa ver.\n• O alvo sofre 2d12 pontos de dano Psíquico.\n\nVocê pode usar esta característica um número de vezes igual ao seu Bônus de Proficiência e recupera todos os usos gastos ao completar um Descanso Longo.',
        },
        {
          id: 'bar-fe-14',
          level: 14,
          name: 'Chamado da Caçada',
          description:
            'Quando você entra em Fúria, pode escolher um número de outras criaturas voluntárias que possa ver a até 9 m igual ao seu modificador de Constituição (mínimo de uma criatura). Você recebe 5 Pontos de Vida Temporários para cada criatura que aceitar. Até a Fúria terminar, cada criatura escolhida pode usar o seguinte benefício uma vez em cada um dos turnos dela: ao atingir um alvo com uma jogada de ataque e causar dano, ela pode rolar 1d6 e adicionar o resultado como bônus ao dano.\n\nVocê pode usar esta característica um número de vezes igual ao seu Bônus de Proficiência e recupera todos os usos gastos ao completar um Descanso Longo.',
        },
      ],
    },
    {
      id: 'tce-magia-selvagem',
      name: 'Caminho da Magia Selvagem',
      source: 'tce',
      summary:
        'Bárbaro impregnado de magia indomada que irrompe em efeitos aleatórios (1d8) durante a Fúria.',
      features: [
        {
          id: 'bar-ms-3-sense',
          level: 3,
          name: 'Percepção Mágica',
          description:
            'Como uma ação, você pode abrir sua percepção à presença de magia concentrada. Até o final do seu próximo turno, você sabe a localização de qualquer magia ou item mágico a até 18 m de você que não esteja atrás de cobertura total. Quando sente uma magia, aprende a qual escola de magia ela pertence.\n\nVocê pode usar esta característica um número de vezes igual ao seu Bônus de Proficiência e recupera todos os usos gastos ao completar um Descanso Longo.',
        },
        {
          id: 'bar-ms-3-surge',
          level: 3,
          name: 'Surto Selvagem',
          description:
            'A energia mágica que ferve dentro de você às vezes irrompe. Quando você entra em Fúria, role na tabela Magia Selvagem (1d8) para determinar o efeito mágico produzido. Se exigir uma salvaguarda, a CD é 8 + seu Bônus de Proficiência + seu modificador de Constituição:\n\n• 1: Tentáculos sombrios açoitam ao seu redor. Cada criatura à sua escolha que você possa ver a até 9 m deve passar em uma salvaguarda de Constituição ou sofrer 1d12 pontos de dano Necrótico. Você também recebe 1d12 Pontos de Vida Temporários.\n• 2: Você se teleporta até 9 m para um espaço desocupado que possa ver. Até a Fúria terminar, pode usar este efeito novamente em cada turno como Ação Bônus.\n• 3: Um espírito intangível (semelhante a um flumph ou pixie, à sua escolha) surge a até 1,5 m de uma criatura que você possa ver a até 9 m. No final do turno atual, ele explode e cada criatura a até 1,5 m dele deve passar em uma salvaguarda de Destreza ou sofrer 1d6 pontos de dano Energético. Repetível em cada turno como Ação Bônus até a Fúria terminar.\n• 4: Magia infunde uma arma à sua escolha que você esteja segurando. Até a Fúria terminar, o tipo de dano dela muda para Energético, e ela recebe as propriedades Leve e Arremesso (alcance 6/18 m). Se deixar sua mão, ela reaparece nela no final do turno atual.\n• 5: Sempre que uma criatura o atingir com uma jogada de ataque antes da Fúria terminar, ela sofre 1d6 pontos de dano Energético em retaliação mágica.\n• 6: Luzes protetoras multicoloridas o cercam até a Fúria terminar; você recebe +1 de bônus na CA e seus aliados a até 3 m recebem o mesmo bônus.\n• 7: Flores e vinhas crescem temporariamente ao seu redor; até a Fúria terminar, o solo a até 4,5 m de você é terreno difícil para seus inimigos.\n• 8: Um raio de luz dispara do seu peito. Outra criatura que você possa ver a até 9 m deve passar em uma salvaguarda de Constituição ou sofrer 1d6 pontos de dano Radiante e ficar Cega até o início do seu próximo turno. Repetível em cada turno como Ação Bônus até a Fúria terminar.',
        },
        {
          id: 'bar-ms-6',
          level: 6,
          name: 'Magia Fortalecedora',
          description:
            'Você pode canalizar sua magia selvagem para fortalecer a si mesmo ou a um companheiro. Como uma ação, toque uma criatura (pode ser você mesmo) e confira um dos seguintes benefícios à sua escolha:\n• Por 10 minutos, a criatura pode rolar 1d3 sempre que fizer uma jogada de ataque ou teste de atributo e somar o resultado à rolagem do d20.\n• Role 1d3. A criatura recupera um espaço de magia gasto cujo círculo seja igual ou inferior ao número rolado (à escolha dela). Uma criatura não pode receber este benefício novamente até completar um Descanso Longo.\n\nVocê pode usar esta ação um número de vezes igual ao seu Bônus de Proficiência e recupera todos os usos gastos ao completar um Descanso Longo.',
        },
        {
          id: 'bar-ms-10',
          level: 10,
          name: 'Reação Instável',
          description:
            'Quando você corre perigo durante sua Fúria, a magia dentro de você pode reagir. Imediatamente após você sofrer dano ou falhar em uma salvaguarda enquanto está em Fúria, pode usar sua Reação para rolar na tabela Magia Selvagem e produzir imediatamente o efeito rolado. Esse efeito substitui seu efeito atual de Magia Selvagem.',
        },
        {
          id: 'bar-ms-14',
          level: 14,
          name: 'Surto Controlado',
          description:
            'Sempre que você rolar na tabela Magia Selvagem, pode rolar o dado duas vezes e escolher qual dos dois efeitos liberar. Se rolar o mesmo número em ambos os dados, pode ignorar o resultado e escolher qualquer efeito da tabela.',
        },
      ],
    },
  ],
  bardo: [
    {
      id: 'xge-colegio-espadas',
      name: 'Colégio das Espadas',
      source: 'xge',
      summary:
        'Chamados de lâminas, estes bardos entrelaçam acrobacias letais, Estilos de Luta e Floreios de Lâmina com sua magia.',
      features: [
        {
          id: 'brd-es-3-prof',
          level: 3,
          name: 'Proficiências Bônus',
          description:
            'Você adquire proficiência com armaduras Médias e com a cimitarra. Se for proficiente com uma arma Simples ou Marcial Corpo a Corpo, pode usá-la como Foco de Conjuração para suas magias de Bardo.',
        },
        {
          id: 'brd-es-3-style',
          level: 3,
          name: 'Estilo de Luta',
          description:
            'Você adota um estilo de luta como sua especialidade (não pode escolher o mesmo Estilo de Luta mais de uma vez):\n\n• Duelismo: Quando empunha uma arma corpo a corpo em uma mão e nenhuma outra arma, recebe +2 de bônus nas rolagens de dano com essa arma.\n• Combate com Duas Armas: Quando combate com duas armas, pode adicionar seu modificador de atributo ao dano do segundo ataque.',
        },
        {
          id: 'brd-es-3-flourish',
          level: 3,
          name: 'Floreio de Lâmina',
          description:
            'Sempre que executar a ação Atacar no seu turno, seu Deslocamento de caminhada aumenta em 3 m até o final do turno e, se um ataque com arma feito como parte dessa ação atingir uma criatura, você pode usar uma das opções de Floreio de Lâmina abaixo (apenas uma por turno):\n\n• Floreio Defensivo: Gaste um uso de Inspiração de Bardo para causar dano extra igual ao número rolado no dado de Inspiração de Bardo. Você também adiciona o número rolado à sua CA até o início do seu próximo turno.\n• Floreio Cortante: Gaste um uso de Inspiração de Bardo para causar dano extra ao alvo atingido e a qualquer outra criatura à sua escolha que você possa ver a até 1,5 m de você. O dano é igual ao número rolado no dado de Inspiração de Bardo.\n• Floreio Móvel: Gaste um uso de Inspiração de Bardo para causar dano extra igual ao número rolado no dado. Você também pode empurrar o alvo até 1,5 m para longe, mais 0,3 m por ponto rolado (aprox. 1,5 m + resultado em pés). Em seguida, pode usar imediatamente sua Reação para se mover até seu Deslocamento de caminhada para um espaço desocupado a até 1,5 m do alvo.',
        },
        {
          id: 'brd-es-6',
          level: 6,
          name: 'Ataque Extra',
          description:
            'Você pode atacar duas vezes em vez de uma sempre que executar a ação Atacar no seu turno.',
        },
        {
          id: 'brd-es-14',
          level: 14,
          name: 'Floreio do Mestre',
          description:
            'Sempre que usar uma opção de Floreio de Lâmina, você pode rolar 1d6 e usá-lo em vez de gastar um dado de Inspiração de Bardo.',
        },
      ],
    },
    {
      id: 'xge-colegio-sussurros',
      name: 'Colégio dos Sussurros',
      source: 'xge',
      summary:
        'Lobos em pele de cordeiro que usam segredos, extorsão e magia psíquica sombria para manipular cortes e inimigos.',
      features: [
        {
          id: 'brd-su-3-blades',
          level: 3,
          name: 'Lâminas Psíquicas',
          description:
            'Quando você atinge uma criatura com um ataque com arma, pode gastar um uso de Inspiração de Bardo para causar 2d6 pontos de dano Psíquico extra a esse alvo. Você pode fazer isso apenas uma vez por rodada no seu turno.\n\nO dano Psíquico aumenta nos níveis 5 (3d6), 10 (5d6) e 15 (8d6) de Bardo.',
        },
        {
          id: 'brd-su-3-terror',
          level: 3,
          name: 'Palavras de Terror',
          description:
            'Se você conversar sozinho com um humanoide por pelo menos 1 minuto, pode tentar semear paranoia na mente dele. Ao final da conversa, o alvo deve passar em uma salvaguarda de Sabedoria contra sua CD de magia ou ficará Amedrontado de você ou de outra criatura à sua escolha por 1 hora, ou até ser atacado/sofrer dano ou testemunhar aliados sendo atacados/feridos.\n\nSe o alvo passar na salvaguarda, não tem indício de que você tentou assustá-lo. Depois de usar esta característica, não pode usá-la novamente até completar um Descanso Curto ou Longo.',
        },
        {
          id: 'brd-su-6',
          level: 6,
          name: 'Manto dos Sussurros',
          description:
            'Quando um humanoide morre a até 9 m de você, você pode capturar magicamente a sombra dele usando sua Reação. Você retém a sombra até usá-la ou completar um Descanso Longo.\n\nComo uma ação, você usa a sombra para criar um disfarce que o faz parecer a pessoa morta, saudável e viva, por 1 hora (ou até encerrar como Ação Bônus). Enquanto disfarçado, tem acesso às informações que o humanoide compartilharia livremente com um conhecido casual (sem segredos profundos). Outra criatura pode ver através do disfarce vencendo um teste de Sabedoria (Intuição) disputado contra seu Carisma (Enganação) com +5 de bônus.\n\nApós capturar uma sombra, não pode capturar outra até completar um Descanso Curto ou Longo.',
        },
        {
          id: 'brd-su-14',
          level: 14,
          name: 'Conhecimento Sombrio',
          description:
            'Como uma ação, você sussurra magicamente uma frase que apenas uma criatura à sua escolha a até 9 m pode ouvir. O alvo deve fazer uma salvaguarda de Sabedoria contra sua CD de magia (passa automaticamente se não compartilhar idioma ou não puder ouvi-lo). Em caso de sucesso, ouve apenas murmúrios ininteligíveis.\n\nEm caso de falha, o alvo fica Enfeitiçado por você pelas próximas 8 horas (ou até você ou aliados atacarem-no, causarem dano ou forçarem uma salvaguarda). Ele interpreta o sussurro como seu segredo mais humilhante (embora você não descubra qual é) e obedece às suas ordens por medo de que você o revele, sem arriscar a vida nem lutar por você a menos que já estivesse inclinado a isso. Ao fim do efeito, não compreende por que teve tanto medo. Recuperável após Descanso Longo.',
        },
      ],
    },
    {
      id: 'tce-colegio-criacao',
      name: 'Colégio da Criação',
      source: 'tce',
      summary:
        'Canaliza a Canção da Criação para materializar objetos não mágicos, potencializar inspirações e animar itens dançantes.',
      features: [
        {
          id: 'brd-cr-3-perf',
          level: 3,
          name: 'Performance da Criação',
          description:
            'Como uma ação, você canaliza a magia da Canção da Criação para criar um item não mágico à sua escolha em um espaço desocupado a até 3 m (sobre uma superfície ou líquido capaz de suportá-lo). O valor do item em po não pode ultrapassar 20 vezes seu nível de Bardo, e ele deve ser Médio ou menor. O item brilha suavemente e emite música tênue ao toque, desaparecendo após um número de horas igual ao seu Bônus de Proficiência.\n\nVocê só pode manter um item por vez e não pode usar esta característica novamente até completar um Descanso Longo, a menos que gaste um espaço de magia de 2º círculo ou superior. O tamanho máximo aumenta para Grande no nível 6 e Enorme no nível 14.',
        },
        {
          id: 'brd-cr-3-mote',
          level: 3,
          name: 'Centelha de Potencial',
          description:
            'Sempre que conceder um dado de Inspiração de Bardo a uma criatura, você cria uma Centelha de Potencial Minúscula (intangible e invulnerável) que orbita a até 1,5 m dela até o dado ser perdido. Quando a criatura usa o dado:\n\n• Teste de Atributo: Ela pode rolar o dado de Inspiração de Bardo novamente e escolher qual resultado usar.\n• Jogada de Ataque: O alvo e cada criatura à sua escolha que você possa ver a até 1,5 m dele devem passar em uma salvaguarda de Constituição contra sua CD de magia ou sofrer dano Trovejante igual ao resultado do dado.\n• Salvaguarda: A criatura recebe Pontos de Vida Temporários iguais ao resultado do dado mais seu modificador de Carisma (mínimo de 1).',
        },
        {
          id: 'brd-cr-6',
          level: 6,
          name: 'Performance Animadora',
          description:
            'Como uma ação, escolha um item não mágico Grande ou menor que você possa ver a até 9 m e anime-o por 1 hora (ou até cair a 0 PV ou você morrer). Ele é amigável, obedece às suas ordens, compartilha sua Iniciativa (agindo logo após você) e realiza apenas Esquivar a menos que você use uma Ação Bônus (que pode ser combinada com Inspiração de Bardo) para comandá-lo. Recuperável após Descanso Longo ou gastando um espaço de magia de 3º círculo ou superior.\n\nItem Dançante (Construto Grande ou menor)\n• CA: 16 (armadura natural) | PV: 10 + 5× nível de Bardo | Deslocamento: 9 m, Voo 9 m (pairar)\n• Atributos: FOR 18 (+4), DES 14 (+2), CON 16 (+3), INT 4 (-3), SAB 10 (+0), CAR 6 (-2)\n• Imunidades: Veneno, Psíquico; Enfeitiçado, Exaustão, Envenenado, Amedrontado\n• Sentidos: Visão no Escuro 18 m, Percepção Passiva 10 | BP = seu Bônus de Proficiência\n• Forma Imutável: Imune a efeitos que alterem sua forma.\n• Dança Irresistível: Quando uma criatura começa o turno a até 3 m do item, ele pode aumentar ou reduzir o deslocamento dela em 3 m até o fim do turno.\n• Ação — Pancada Energética: Ataque Corpo a Corpo com seu modificador de ataque mágico, alcance 1,5 m. Acerto: 1d10 + BP de dano Energético.',
        },
        {
          id: 'brd-cr-14',
          level: 14,
          name: 'Crescendo Criativo',
          description:
            'Ao usar Performance da Criação, você pode criar múltiplos itens simultaneamente, em número igual ao seu modificador de Carisma (mínimo de dois itens). Apenas um deles pode ter o tamanho máximo permitido; os demais devem ser Pequenos ou Minúsculos. Além disso, você não está mais limitado pelo valor em po ao criar itens.',
        },
      ],
    },
    {
      id: 'tce-colegio-eloquencia',
      name: 'Colégio da Eloquência',
      source: 'tce',
      summary:
        'Mestres da oratória capazes de dobrar céticos, abalar salvaguardas e falar com qualquer criatura.',
      features: [
        {
          id: 'brd-el-3-silver',
          level: 3,
          name: 'Língua de Prata',
          description:
            'Quando você realiza um teste de Carisma (Persuasão) ou Carisma (Enganação), pode tratar um resultado de 9 ou menor no d20 como um 10.',
        },
        {
          id: 'brd-el-3-unsettling',
          level: 3,
          name: 'Palavras Perturbadoras',
          description:
            'Como uma Ação Bônus, você pode gastar um uso de Inspiração de Bardo e escolher uma criatura que possa ver a até 18 m. Role o dado de Inspiração de Bardo; a criatura deve subtrair o número rolado da próxima salvaguarda que fizer antes do início do seu próximo turno.',
        },
        {
          id: 'brd-el-6-unfailing',
          level: 6,
          name: 'Inspiração Infalível',
          description:
            'Quando uma criatura adiciona um dos seus dados de Inspiração de Bardo a um teste de atributo, jogada de ataque ou salvaguarda e falha, ela pode manter o dado de Inspiração de Bardo.',
        },
        {
          id: 'brd-el-6-speech',
          level: 6,
          name: 'Discurso Universal',
          description:
            'Como uma ação, escolha uma ou mais criaturas a até 18 m, até um número igual ao seu modificador de Carisma (mínimo de uma criatura). As criaturas escolhidas podem entendê-lo magicamente, independentemente do idioma falado, por 1 hora.\n\nDepois de usar esta característica, não pode usá-la novamente até completar um Descanso Longo, a menos que gaste um espaço de magia de qualquer círculo.',
        },
        {
          id: 'brd-el-14',
          level: 14,
          name: 'Inspiração Infecciosa',
          description:
            'Quando uma criatura a até 18 m adiciona um dos seus dados de Inspiração de Bardo a um teste de atributo, jogada de ataque ou salvaguarda e obtém sucesso, você pode usar sua Reação para encorajar outra criatura diferente (que não seja você) que possa ouvi-lo a até 18 m, concedendo-lhe um dado de Inspiração de Bardo sem gastar seus usos.\n\nVocê pode usar esta Reação um número de vezes igual ao seu modificador de Carisma (mínimo de uma vez) e recupera todos os usos gastos ao completar um Descanso Longo.',
        },
      ],
    },
  ],
};
