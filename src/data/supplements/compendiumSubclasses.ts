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
  clerigo: [
    {
      id: 'xge-dominio-forja',
      name: 'Domínio da Forja',
      source: 'xge',
      summary:
        'Patronos dos ferreiros e artesãos do metal que abençoam armas e armaduras, resistem ao fogo e forjam itens com magia divina.',
      features: [
        {
          id: 'cle-fo-3-prof',
          level: 3,
          name: 'Proficiências Bônus e Magias de Domínio',
          description:
            'Você adquire proficiência com armaduras Pesadas e Ferramentas de Ferreiro.\n\nMagias de Domínio (sempre preparadas):\n• Nível 1/3: Identificar, Destruição Cauterizante, Esquentar Metal, Arma Mágica\n• Nível 5: Arma Elemental, Proteção Contra Energia\n• Nível 7: Fabricar, Muralha de Fogo\n• Nível 9: Animar Objetos, Criação',
        },
        {
          id: 'cle-fo-3-blessing',
          level: 3,
          name: 'Bênção da Forja',
          description:
            'Ao final de um Descanso Longo, você pode tocar um objeto não mágico que seja uma armadura ou uma arma Simples ou Marcial. Até o final do seu próximo Descanso Longo ou até você morrer, o objeto se torna um item mágico, concedendo +1 de bônus na CA (se for armadura) ou +1 de bônus nas jogadas de ataque e dano (se for arma). Depois de usar esta característica, não pode usá-la novamente até completar um Descanso Longo.',
        },
        {
          id: 'cle-fo-3-artisan',
          level: 3,
          name: 'Canalizar Divindade: Bênção do Artesão',
          description:
            'Você conduz um ritual de 1 hora que fabrica um item não mágico contendo algum metal: uma arma Simples ou Marcial, uma armadura, dez peças de munição, um conjunto de ferramentas ou outro objeto metálico, valendo no máximo 100 po. Ao final da hora, o item se materializa em um espaço desocupado sobre uma superfície a até 1,5 m de você. Você deve dispor de metal (incluindo moedas) de valor igual ao da criação, que se transforma irremediavelmente no item (inclusive partes não metálicas). O ritual pode duplicar um item metálico não mágico (como uma chave) se você possuir o original.',
        },
        {
          id: 'cle-fo-6',
          level: 6,
          name: 'Alma da Forja',
          description:
            'Seu domínio da forja lhe concede habilidades especiais:\n• Você adquire Resistência a dano Ígneo.\n• Enquanto estiver vestindo armadura Pesada, recebe +1 de bônus na CA.',
        },
        {
          id: 'cle-fo-17',
          level: 17,
          name: 'Santo da Forja e do Fogo',
          description:
            'Sua afinidade abençoada com o fogo e o metal se torna mais poderosa:\n• Você adquire Imunidade a dano Ígneo.\n• Enquanto estiver vestindo armadura Pesada, tem Resistência a danos Contundente, Perfurante e Cortante de ataques não mágicos.\n\nNota D&D 2024: No nível 7, use a característica Golpes Abençoados do Clérigo 2024 (em vez de Golpe Divino legado).',
        },
      ],
    },
    {
      id: 'xge-dominio-sepultura',
      name: 'Domínio da Sepultura',
      source: 'xge',
      summary:
        'Guardiões do ciclo entre vida e morte que detectam mortos-vivos, maximizam curas em quem está a 0 PV e cancelam acertos críticos.',
      features: [
        {
          id: 'cle-sp-3-spells',
          level: 3,
          name: 'Círculo da Mortalidade e Magias de Domínio',
          description:
            'Quando você normalmente rolaria um ou mais dados para restaurar Pontos de Vida com uma magia em uma criatura com 0 PV, use o maior número possível em cada dado. Além disso, você aprende o truque Poupar os Moribundos (não conta no limite de truques conhecidos), com alcance de 9 m e conjurável como Ação Bônus.\n\nMagias de Domínio (sempre preparadas):\n• Nível 1/3: Perdição, Vitalidade Vazia, Repouso Tranquilo, Raio do Enfraquecimento\n• Nível 5: Revivificar, Toque Vampírico\n• Nível 7: Malogro, Proteção Contra a Morte\n• Nível 9: Cúpula Antivida, Reviver os Mortos',
        },
        {
          id: 'cle-sp-3-eyes',
          level: 3,
          name: 'Olhos da Sepultura',
          description:
            'Como uma ação, você pode detectar magicamente mortos-vivos. Até o final do seu próximo turno, sabe a localização de qualquer morto-vivo a até 18 m que não esteja atrás de cobertura total nem protegido contra adivinhação (sem revelar capacidades ou identidade). Usos iguais ao seu modificador de Sabedoria (mínimo 1), recuperados em Descanso Longo.',
        },
        {
          id: 'cle-sp-3-path',
          level: 3,
          name: 'Canalizar Divindade: Caminho para a Sepultura',
          description:
            'Como uma ação, escolha uma criatura que você possa ver a até 9 m, amaldiçoando-a até o final do seu próximo turno. A próxima vez que você ou um aliado atingir a criatura amaldiçoada com um ataque, ela terá Vulnerabilidade a todo o dano daquele ataque, encerrando a maldição.',
        },
        {
          id: 'cle-sp-6',
          level: 6,
          name: 'Sentinela na Porta da Morte',
          description:
            'Como uma Reação quando você ou uma criatura que possa ver a até 9 m sofrer um acerto crítico, pode transformar esse acerto em um acerto normal (cancelando quaisquer efeitos desencadeados por crítico). Usos iguais ao seu modificador de Sabedoria (mínimo 1), recuperados em Descanso Longo.',
        },
        {
          id: 'cle-sp-17',
          level: 17,
          name: 'Guardião das Almas',
          description:
            'Quando um inimigo que você possa ver morrer a até 18 m, você ou uma criatura à sua escolha a até 18 m recupera Pontos de Vida iguais ao número de Dados de Vida do inimigo (apenas se você não estiver Incapacitado; uma vez por turno até o início do seu próximo turno).\n\nNota D&D 2024: No nível 7, use Golpes Abençoados do Clérigo 2024.',
        },
      ],
    },
    {
      id: 'tce-dominio-ordem',
      name: 'Domínio da Ordem',
      source: 'tce',
      summary:
        'Representa disciplina e leis justas, permitindo que aliados ataquem ao receberem magias e conjurando Encantamentos como Ação Bônus.',
      features: [
        {
          id: 'cle-or-3-prof',
          level: 3,
          name: 'Proficiências Bônus e Magias de Domínio',
          description:
            'Você adquire proficiência com armaduras Pesadas e em Intimidação ou Persuasão (à sua escolha).\n\nMagias de Domínio (sempre preparadas):\n• Nível 1/3: Comando, Heroísmo, Paralisar Pessoa, Zona da Verdade\n• Nível 5: Palavra Curativa em Massa, Lentidão\n• Nível 7: Compulsão, Localizar Criatura\n• Nível 9: Comunhão, Dominar Pessoa',
        },
        {
          id: 'cle-or-3-voice',
          level: 3,
          name: 'Voz da Autoridade',
          description:
            'Se você conjurar uma magia com um espaço de 1º círculo ou superior e tiver um aliado como alvo, esse aliado pode usar a Reação dele imediatamente após a magia para fazer um ataque com arma contra uma criatura à sua escolha que você possa ver. Se a magia visar múltiplos aliados, você escolhe qual deles pode atacar.',
        },
        {
          id: 'cle-or-3-demand',
          level: 3,
          name: 'Canalizar Divindade: Exigência da Ordem',
          description:
            'Como uma ação, você apresenta seu símbolo sagrado e cada criatura à sua escolha que possa vê-lo ou ouvi-lo a até 9 m deve passar em uma salvaguarda de Sabedoria ou ficará Enfeitiçada por você até o final do seu próximo turno (ou até sofrer dano). Você também pode fazer qualquer criatura Enfeitiçada soltar o que estiver segurando ao falhar na salvaguarda.',
        },
        {
          id: 'cle-or-6',
          level: 6,
          name: 'Personificação da Lei',
          description:
            'Se você conjurar uma magia da escola de Encantamento usando um espaço de 1º círculo ou superior e cujo tempo de conjuração seja normalmente 1 ação, pode alterá-lo para 1 Ação Bônus nesta conjuração. Usos iguais ao seu modificador de Sabedoria (mínimo 1), recuperados em Descanso Longo.',
        },
        {
          id: 'cle-or-17',
          level: 17,
          name: 'Ira da Ordem',
          description:
            'Se você causar dano de Golpe Divino / Golpes Abençoados a uma criatura no seu turno, pode amaldiçoá-la até o início do seu próximo turno. A próxima vez que um de seus aliados atingir a criatura amaldiçoada com um ataque, o alvo sofre 2d8 pontos de dano Psíquico adicionais e a maldição termina (máximo uma vez por turno).',
        },
      ],
    },
    {
      id: 'tce-dominio-paz',
      name: 'Domínio da Paz',
      source: 'tce',
      summary:
        'Forja vínculos mágicos que unem aliados para adicionar 1d4 em rolagens, curar em movimento e absorver dano uns pelos outros.',
      features: [
        {
          id: 'cle-pz-3-impl',
          level: 3,
          name: 'Instrumento da Paz e Magias de Domínio',
          description:
            'Você adquire proficiência em Intuição, Atuação ou Persuasão (à sua escolha).\n\nMagias de Domínio (sempre preparadas):\n• Nível 1/3: Heroísmo, Santuário, Auxílio, Vínculo de Proteção\n• Nível 5: Sinal de Esperança, Remeter\n• Nível 7: Aura de Pureza, Esfera Resiliente de Otiluke\n• Nível 9: Restauração Maior, Ligação Telepática de Rary',
        },
        {
          id: 'cle-pz-3-bond',
          level: 3,
          name: 'Vínculo Fortalecedor',
          description:
            'Como uma ação, escolha um número de criaturas voluntárias a até 9 m (podendo incluir você) igual ao seu Bônus de Proficiência. Você cria um vínculo mágico entre elas por 10 minutos (ou até usar novamente). Enquanto qualquer criatura vinculada estiver a até 9 m de outra, ela pode rolar 1d4 e adicionar o resultado a uma jogada de ataque, teste de atributo ou salvaguarda (máximo uma vez por turno por criatura). Usos iguais ao seu Bônus de Proficiência, recuperados em Descanso Longo.',
        },
        {
          id: 'cle-pz-3-balm',
          level: 3,
          name: 'Canalizar Divindade: Bálsamo da Paz',
          description:
            'Como uma ação, você se move até seu Deslocamento sem provocar Ataques de Oportunidade e, ao passar a até 1,5 m de qualquer outra criatura durante essa ação, pode restaurar Pontos de Vida iguais a 2d6 + seu modificador de Sabedoria (mínimo 1). Cada criatura só pode receber essa cura uma vez por uso desta ação.',
        },
        {
          id: 'cle-pz-6',
          level: 6,
          name: 'Vínculo Protetor',
          description:
            'Quando uma criatura afetada pelo seu Vínculo Fortalecedor estiver prestes a sofrer dano, uma segunda criatura vinculada a até 9 m da primeira pode usar a Reação dela para se teleportar para um espaço desocupado a até 1,5 m da primeira e sofrer todo o dano no lugar dela.',
        },
        {
          id: 'cle-pz-17',
          level: 17,
          name: 'Vínculo Expansivo',
          description:
            'Os benefícios de Vínculo Fortalecedor e Vínculo Protetor agora funcionam quando as criaturas estão a até 18 m umas das outras. Além disso, quando uma criatura usa Vínculo Protetor para assumir o dano de outra, ela tem Resistência a esse dano.\n\nNota D&D 2024: No nível 7, use Golpes Abençoados do Clérigo 2024.',
        },
      ],
    },
    {
      id: 'tce-dominio-crepusculo',
      name: 'Domínio do Crepúsculo',
      source: 'tce',
      summary:
        'Protege contra os terrores da noite com Visão no Escuro de 90 m compartilhável, bênção de Iniciativa e o Santuário do Crepúsculo.',
      features: [
        {
          id: 'cle-cr-3-prof',
          level: 3,
          name: 'Proficiências Bônus e Magias de Domínio',
          description:
            'Você adquire proficiência com armas Marciais e armaduras Pesadas.\n\nMagias de Domínio (sempre preparadas):\n• Nível 1/3: Fogo das Fadas, Sono, Raio Lunar, Ver o Invisível\n• Nível 5: Aura de Vitalidade, Pequeno Refúgio de Leomund\n• Nível 7: Aura de Vida, Invisibilidade Maior\n• Nível 9: Círculo de Poder, Despistar',
        },
        {
          id: 'cle-cr-3-eyes',
          level: 3,
          name: 'Olhos da Noite',
          description:
            'Você possui Visão no Escuro com alcance de 90 m (enxerga Meia-Luz como Luz Plena e Escuridão como Meia-Luz). Como uma ação, pode compartilhar magicamente essa Visão no Escuro com criaturas voluntárias a até 3 m (até seu modificador de Sabedoria, mínimo 1) por 1 hora. Recuperável após Descanso Longo ou gastando um espaço de magia de qualquer círculo.',
        },
        {
          id: 'cle-cr-3-vigilant',
          level: 3,
          name: 'Bênção Vigilante',
          description:
            'Como uma ação, toque uma criatura (podendo ser você mesmo) para conceder-lhe Vantagem na próxima jogada de Iniciativa. O benefício termina após a rolagem ou se você usar esta característica novamente.',
        },
        {
          id: 'cle-cr-3-sanctuary',
          level: 3,
          name: 'Canalizar Divindade: Santuário do Crepúsculo',
          description:
            'Como uma ação, você apresenta seu símbolo sagrado e uma esfera de crepúsculo (raio de 9 m, preenchida com Meia-Luz) emana centrada em você e o acompanha por 1 minuto (ou até ficar Incapacitado ou morrer). Sempre que uma criatura (incluindo você) terminar o turno na esfera, você pode conceder um dos benefícios:\n• Pontos de Vida Temporários iguais a 1d6 + seu nível de Clérigo.\n• Encerrar um efeito que a mantenha Enfeitiçada ou Amedrontada.',
        },
        {
          id: 'cle-cr-6',
          level: 6,
          name: 'Passos da Noite',
          description:
            'Como uma Ação Bônus enquanto estiver em Meia-Luz ou Escuridão, você recebe magicamente um Deslocamento de Voo igual ao seu Deslocamento de caminhada por 1 minuto. Usos iguais ao seu Bônus de Proficiência, recuperados em Descanso Longo.',
        },
        {
          id: 'cle-cr-17',
          level: 17,
          name: 'Mortalha do Crepúsculo',
          description:
            'Você e seus aliados têm Meia Cobertura enquanto estiverem na esfera criada pelo seu Santuário do Crepúsculo.\n\nNota D&D 2024: No nível 7, use Golpes Abençoados do Clérigo 2024.',
        },
      ],
    },
  ],
  druida: [
    {
      id: 'xge-circulo-sonhos',
      name: 'Círculo dos Sonhos',
      source: 'xge',
      summary:
        'Ligado à Faéria e à Corte do Verão, oferece cura à distância, abrigo oculto para descansos e caminhos ocultos de teleporte.',
      features: [
        {
          id: 'dru-so-3',
          level: 3,
          name: 'Bálsamo da Corte do Verão',
          description:
            'Você possui uma reserva de energia feérica representada por um número de d6s igual ao seu nível de Druida. Como uma Ação Bônus, escolha uma criatura que possa ver a até 36 m e gaste até metade do seu nível de Druida em dados. Role os dados gastos: o alvo recupera Pontos de Vida iguais ao total e recebe 1 Ponto de Vida Temporário por dado gasto. Você recupera todos os dados gastos ao completar um Descanso Longo.',
        },
        {
          id: 'dru-so-6',
          level: 6,
          name: 'Lareira do Luar e das Sombras',
          description:
            'No início de um Descanso Curto ou Longo, toque um ponto no espaço para criar uma esfera mágica invisível de 9 m de raio (bloqueada por cobertura total). Dentro dela, você e seus aliados recebem +5 de bônus em testes de Destreza (Furtividade) e Sabedoria (Percepção), e a luz de chamas abertas (fogueiras, tochas etc.) não é visível do lado de fora. A esfera desaparece ao final do descanso ou quando você sai dela.',
        },
        {
          id: 'dru-so-10',
          level: 10,
          name: 'Caminhos Ocultos',
          description:
            'Como uma Ação Bônus no seu turno, você pode se teleportar até 18 m para um espaço desocupado que possa ver. Alternativamente, pode usar sua ação para teleportar uma criatura voluntária que tocar até 9 m para um espaço desocupado que possa ver. Usos iguais ao seu modificador de Sabedoria (mínimo 1), recuperados em Descanso Longo.',
        },
        {
          id: 'dru-so-14',
          level: 14,
          name: 'Andarilho dos Sonhos',
          description:
            'Ao completar um Descanso Curto, você pode conjurar uma das seguintes magias sem gastar espaço nem componentes Materiais: Sonho (com você como mensageiro), Vidência ou Círculo de Teleporte (esta última abre um portal para o último local onde você completou um Descanso Longo no seu plano atual). Recuperável após Descanso Longo.',
        },
      ],
    },
    {
      id: 'xge-circulo-pastor',
      name: 'Círculo do Pastor',
      source: 'xge',
      summary:
        'Comunga com espíritos de feras e feéricos, invocando Totens Espirituais (Urso, Falcão ou Unicórnio) e fortalecendo criaturas conjuradas.',
      features: [
        {
          id: 'dru-pa-3-speech',
          level: 3,
          name: 'Fala das Florestas',
          description:
            'Você aprende a falar, ler e escrever Silvestre. Além disso, feras compreendem sua fala e você consegue decifrar os ruídos e movimentos delas (embora isso não garanta amizade automática).',
        },
        {
          id: 'dru-pa-3-totem',
          level: 3,
          name: 'Totem Espiritual',
          description:
            'Como uma Ação Bônus, invoque magicamente um espírito incorpóreo em um ponto que possa ver a até 18 m, criando uma aura de 9 m de raio por 1 minuto (ou até ficar Incapacitado). Você pode movê-lo até 18 m com outra Ação Bônus. Recuperável após Descanso Curto ou Longo:\n\n• Espírito do Urso: Cada criatura à sua escolha na aura quando o espírito surge ganha PV Temporários iguais a 5 + seu nível de Druida. Você e aliados têm Vantagem em testes e salvaguardas de Força na aura.\n• Espírito do Falcão: Quando uma criatura faz uma jogada de ataque contra um alvo na aura, você pode usar sua Reação para conceder Vantagem nesse ataque. Você e aliados têm Vantagem em testes de Sabedoria (Percepção) na aura.\n• Espírito do Unicórnio: Você e aliados têm Vantagem em testes para detectar criaturas na aura. Se conjurar uma magia com espaço que restaure PV, cada criatura à sua escolha na aura também recupera PV iguais ao seu nível de Druida.',
        },
        {
          id: 'dru-pa-6',
          level: 6,
          name: 'Invocador Poderoso',
          description:
            'Feras e feéricos conjurados ou criados por suas magias aparecem com +2 Pontos de Vida extras por Dado de Vida e o dano de suas armas naturais conta como mágico.',
        },
        {
          id: 'dru-pa-10',
          level: 10,
          name: 'Espírito Guardião',
          description:
            'Quando uma fera ou feérico invocado ou criado por suas magias termina o turno dentro da aura do seu Totem Espiritual, recupera Pontos de Vida iguais à metade do seu nível de Druida.',
        },
        {
          id: 'dru-pa-14',
          level: 14,
          name: 'Invocações Fiéis',
          description:
            'Se você cair a 0 PV ou ficar Incapacitado contra sua vontade, pode receber imediatamente os benefícios de Invocar Animais como se conjurado com um espaço de 9º círculo (invoca quatro feras ND 2 ou menor a até 6 m que o protegem sem exigir Concentração, por 1 hora ou até você dispensar). Recuperável após Descanso Longo.',
        },
      ],
    },
    {
      id: 'tce-circulo-esporos',
      name: 'Círculo dos Esporos',
      source: 'tce',
      summary:
        'Encontra beleza na decomposição, usando esporos necróticos, Entidade Simbiótica e infestação fúngica para erguer zumbis.',
      features: [
        {
          id: 'dru-es-3-spells',
          level: 3,
          name: 'Magias do Círculo',
          description:
            'Você aprende o truque Toque Necrótico e passa a ter sempre preparadas as magias abaixo (contam como magias de Druida para você):\n• Nível 3: Cegueira/Surdez, Repouso Tranquilo\n• Nível 5: Animar Mortos, Forma Gasosa\n• Nível 7: Malogro, Confusão\n• Nível 9: Névoa Mortal, Contágio',
        },
        {
          id: 'dru-es-3-halo',
          level: 3,
          name: 'Halo de Esporos',
          description:
            'Quando uma criatura que você possa ver entrar em um espaço a até 3 m de você ou começar o turno lá, pode usar sua Reação para causar 1d4 pontos de dano Necrótico, a menos que ela passe em uma salvaguarda de Constituição contra sua CD de magia. O dano aumenta nos níveis 6 (1d6), 10 (1d8) e 14 (1d10).',
        },
        {
          id: 'dru-es-3-symbiotic',
          level: 3,
          name: 'Entidade Simbiótica',
          description:
            'Como uma ação, gaste um uso de Forma Selvagem para despertar seus esporos e ganhar 4 Pontos de Vida Temporários por nível de Druida. Enquanto ativa (10 minutos, até perder os PV Temporários ou usar Forma Selvagem novamente):\n• Ao causar dano com Halo de Esporos, role o dado de dano uma segunda vez e some ao total.\n• Seus ataques corpo a corpo com arma causam 1d6 pontos de dano Necrótico extra.',
        },
        {
          id: 'dru-es-6',
          level: 6,
          name: 'Infestação Fúngica',
          description:
            'Se uma fera ou humanoide Pequeno ou Médio morrer a até 3 m de você, pode usar sua Reação para animá-lo imediatamente com 1 PV (bloco de Zumbi) por 1 hora. Ele age logo após você e executa apenas a ação Atacar (1 ataque corpo a corpo) sob seu comando mental. Usos iguais ao seu modificador de Sabedoria (mínimo 1), recuperados em Descanso Longo.',
        },
        {
          id: 'dru-es-10',
          level: 10,
          name: 'Espalhar Esporos',
          description:
            'Como uma Ação Bônus enquanto Entidade Simbiótica estiver ativa, arremesse esporos a até 9 m em um cubo de 3 m por 1 minuto. Criaturas que entrem ou comecem o turno no cubo sofrem o dano do seu Halo de Esporos (salvaguarda de Constituição nega; máx. uma vez por turno). Enquanto o cubo persistir, não pode usar a Reação de Halo de Esporos.',
        },
        {
          id: 'dru-es-14',
          level: 14,
          name: 'Corpo Fúngico',
          description:
            'Você não pode ficar Cego, Surdo, Amedrontado ou Envenenado, e qualquer acerto crítico contra você conta como acerto normal, a menos que esteja Incapacitado.',
        },
      ],
    },
    {
      id: 'tce-circulo-fogo-selvagem',
      name: 'Círculo do Fogo Selvagem',
      source: 'tce',
      summary:
        'Vinculado a um espírito primal de chamas criativas e destrutivas que cura, teleporta aliados e potencializa magias de fogo.',
      features: [
        {
          id: 'dru-fs-3-spells',
          level: 3,
          name: 'Magias do Círculo',
          description:
            'Você passa a ter sempre preparadas as magias abaixo (contam como magias de Druida para você):\n• Nível 2/3: Mãos Flamejantes, Curar Ferimentos, Esfera Flamejante, Raio Ardente\n• Nível 5: Crescimento de Plantas, Revivificar\n• Nível 7: Aura de Vida, Escudo Ardente\n• Nível 9: Coluna de Chamas, Curar Ferimentos em Massa',
        },
        {
          id: 'dru-fs-3-spirit',
          level: 3,
          name: 'Invocar Espírito do Fogo Selvagem',
          description:
            'Como uma ação, gaste um uso de Forma Selvagem para invocar seu espírito em um espaço desocupado que possa ver a até 9 m por 1 hora (ou até cair a 0 PV, invocar outro ou morrer). Ao aparecer, cada criatura a até 3 m dele (exceto você) faz uma salvaguarda de Destreza contra sua CD de magia ou sofre 2d6 pontos de dano Ígneo. Ele age logo após você e usa apenas Esquivar a menos que você use uma Ação Bônus para comandá-lo.\n\nEspírito do Fogo Selvagem (Elemental Pequeno)\n• CA: 13 (armadura natural) | PV: 5 + 5× nível de Druida | Deslocamento: 9 m, Voo 9 m (pairar)\n• Atributos: FOR 10 (+0), DES 14 (+2), CON 14 (+2), INT 13 (+1), SAB 15 (+2), CAR 11 (+0)\n• Imunidades: Ígneo; Enfeitiçado, Amedrontado, Agarrado, Caído, Contido\n• Sentidos: Visão no Escuro 18 m, Percepção Passiva 12 | BP = seu Bônus de Proficiência\n• Ação — Semente de Fogo: Ataque à Distância com seu modificador de ataque mágico, alcance 18 m. Acerto: 1d6 + BP de dano Ígneo.\n• Ação — Teleporte Flamejante: O espírito e cada criatura voluntária à sua escolha a até 1,5 m dele se teleportam até 4,5 m. Depois, cada criatura a até 1,5 m do espaço que ele deixou faz salvaguarda de Destreza contra sua CD ou sofre 1d6 + BP de dano Ígneo.',
        },
        {
          id: 'dru-fs-6',
          level: 6,
          name: 'Vínculo Aprimorado',
          description:
            'Enquanto seu Espírito do Fogo Selvagem estiver invocado, sempre que você conjurar uma magia que cause dano Ígneo ou restaure PV, role 1d8 e adicione como bônus a uma rolagem de dano ou cura da magia. Além disso, magias com alcance diferente de Pessoal podem se originar de você ou do espírito.',
        },
        {
          id: 'dru-fs-10',
          level: 10,
          name: 'Chamas Cauterizantes',
          description:
            'Quando uma criatura Pequena ou maior morre a até 9 m de você ou do espírito, uma chama espectral surge no espaço dela por 1 minuto. Quando uma criatura que possa ver entra nesse espaço, use sua Reação para extinguir a chama e curar ou causar dano Ígneo igual a 2d10 + seu modificador de Sabedoria. Usos iguais ao seu Bônus de Proficiência, recuperados em Descanso Longo.',
        },
        {
          id: 'dru-fs-14',
          level: 14,
          name: 'Renascimento Flamejante',
          description:
            'Se o espírito estiver a até 36 m quando você cair a 0 PV e ficar inconsciente, pode fazer o espírito cair a 0 PV para recuperar metade dos seus Pontos de Vida e se levantar imediatamente. Recuperável após Descanso Longo.',
        },
      ],
    },
  ],
  guerreiro: [
    {
      id: 'scag-cavaleiro-dragao-purpura',
      name: 'Cavaleiro do Dragão Púrpura (Estandarte)',
      source: 'scag',
      summary:
        'Guerreiros inspiradores ligados à coroa de Cormyr (ou senhores da guerra/Estandartes) que curam aliados com Retomar o Fôlego e lideram ataques coordenados.',
      features: [
        {
          id: 'gue-cdp-3',
          level: 3,
          name: 'Grito de Reagrupamento',
          description:
            'Quando você usa sua característica Retomar o Fôlego, pode escolher até três criaturas aliadas a até 18 m de você. Cada uma recupera Pontos de Vida iguais ao seu nível de Guerreiro, desde que possa vê-lo ou ouvi-lo.',
        },
        {
          id: 'gue-cdp-7',
          level: 7,
          name: 'Enviado Real',
          description:
            'Você adquire proficiência na perícia Persuasão. Se já for proficiente nela, adquire proficiência em uma das perícias: Lidar com Animais, Intuição, Intimidação ou Atuação. Seu Bônus de Proficiência é dobrado para qualquer teste de atributo que use Persuasão (independentemente da perícia escolhida).',
        },
        {
          id: 'gue-cdp-10',
          level: 10,
          name: 'Surto Inspirador',
          description:
            'Quando você usa sua característica Surto de Ação, pode escolher uma criatura aliada a até 18 m que possa vê-lo ou ouvi-lo para realizar um ataque com arma corpo a corpo ou à distância usando a Reação dela. No nível 17, você pode escolher dois aliados em vez de um.',
        },
        {
          id: 'gue-cdp-15',
          level: 15,
          name: 'Baluarte',
          description:
            'Quando você decide usar Indomável para rolar novamente uma salvaguarda de Inteligência, Sabedoria ou Carisma e não está Incapacitado, pode escolher um aliado a até 18 m que também tenha falhado na salvaguarda contra o mesmo efeito. Se puder vê-lo ou ouvi-lo, ele pode rolar novamente a salvaguarda e deve usar o novo resultado.',
        },
      ],
    },
    {
      id: 'xge-cavaleiro',
      name: 'Cavaleiro',
      source: 'xge',
      summary:
        'Excelência em combate montado e proteção de aliados, marcando inimigos para punir quem atacar outros alvos.',
      features: [
        {
          id: 'gue-cv-3-prof',
          level: 3,
          name: 'Proficiência Bônus e Nascido na Sela',
          description:
            'Proficiência Bônus: Escolha uma perícia entre Lidar com Animais, História, Intuição, Atuação ou Persuasão — ou aprenda um idioma à sua escolha.\n\nNascido na Sela: Você tem Vantagem em salvaguardas para evitar cair da montaria. Se cair de uma montaria e descer no máximo 3 m, pode aterrissar de pé se não estiver Incapacitado. Montar ou desmontar custa apenas 1,5 m de movimento em vez de metade do Deslocamento.',
        },
        {
          id: 'gue-cv-3-mark',
          level: 3,
          name: 'Marca Inabalável',
          description:
            'Quando você atinge uma criatura com um ataque corpo a corpo com arma, pode marcá-la até o final do seu próximo turno (termina se você ficar Incapacitado, morrer ou outra pessoa marcá-la). Enquanto estiver a até 1,5 m de você, a criatura marcada tem Desvantagem em qualquer jogada de ataque que não tenha você como alvo.\n\nAlém disso, se uma criatura marcada causar dano a alguém além de você, pode fazer um ataque corpo a corpo especial com arma contra ela como Ação Bônus no seu próximo turno, com Vantagem e dano extra igual à metade do seu nível de Guerreiro. Usos desse ataque especial iguais ao seu modificador de Força (mínimo 1), recuperados em Descanso Longo.',
        },
        {
          id: 'gue-cv-7',
          level: 7,
          name: 'Manobra Protetora',
          description:
            'Se você ou uma criatura que possa ver a até 1,5 m for atingida por um ataque, pode usar sua Reação (empunhando arma corpo a corpo ou escudo) para rolar 1d8 e somar o resultado à CA do alvo contra aquele ataque. Se o ataque ainda acertar, o alvo tem Resistência ao dano dele. Usos iguais ao seu modificador de Constituição (mínimo 1), recuperados em Descanso Longo.',
        },
        {
          id: 'gue-cv-10',
          level: 10,
          name: 'Segurar a Linha',
          description:
            'Criaturas provocam Ataque de Oportunidade seu quando se movem 1,5 m ou mais dentro do seu alcance. Se você acertar uma criatura com um Ataque de Oportunidade, o Deslocamento dela é reduzido a 0 até o final do turno atual.',
        },
        {
          id: 'gue-cv-15',
          level: 15,
          name: 'Investida Feroz',
          description:
            'Se você se mover pelo menos 3 m em linha reta logo antes de atacar uma criatura e acertá-la (montado ou não), o alvo deve passar em uma salvaguarda de Força (CD 8 + BP + modificador de Força) ou ficar Caído. Máximo uma vez por turno.',
        },
        {
          id: 'gue-cv-18',
          level: 18,
          name: 'Defensor Vigilante',
          description:
            'Em combate, você ganha uma Reação especial uma vez em cada turno de outra criatura (exceto o seu). Ela só pode ser usada para fazer Ataque de Oportunidade e não pode ser usada no mesmo turno em que você usar sua Reação normal.',
        },
      ],
    },
    {
      id: 'xge-samurai',
      name: 'Samurai',
      source: 'xge',
      summary:
        'Canaliza um espírito de luta implacável para ganhar Vantagem, PV Temporários, cortes rápidos e resistir à morte por um turno extra.',
      features: [
        {
          id: 'gue-sa-3-prof',
          level: 3,
          name: 'Proficiência Bônus',
          description:
            'Você adquire proficiência em uma perícia à sua escolha entre História, Intuição, Atuação ou Persuasão — ou aprende um idioma à sua escolha.',
        },
        {
          id: 'gue-sa-3-spirit',
          level: 3,
          name: 'Espírito de Luta',
          description:
            'Como uma Ação Bônus no seu turno, conceda a si mesmo Vantagem em jogadas de ataque com arma até o final do turno atual e receba 5 Pontos de Vida Temporários (10 no nível 10 e 15 no nível 15). Você tem 3 usos, recuperados ao completar um Descanso Longo.',
        },
        {
          id: 'gue-sa-7',
          level: 7,
          name: 'Cortesão Elegante',
          description:
            'Sempre que fizer um teste de Carisma (Persuasão), recebe um bônus igual ao seu modificador de Sabedoria. Além disso, adquire proficiência em salvaguardas de Sabedoria (ou de Inteligência ou Carisma se já possuir).',
        },
        {
          id: 'gue-sa-10',
          level: 10,
          name: 'Espírito Incansável',
          description:
            'Quando você rola Iniciativa e não possui mais usos de Espírito de Luta, recupera 1 uso.',
        },
        {
          id: 'gue-sa-15',
          level: 15,
          name: 'Golpe Rápido',
          description:
            'Se você executar a ação Atacar no seu turno e tiver Vantagem em uma jogada de ataque contra um dos alvos, pode abrir mão da Vantagem nessa rolagem para fazer um ataque com arma adicional contra esse alvo como parte da mesma ação (máximo uma vez por turno).',
        },
        {
          id: 'gue-sa-18',
          level: 18,
          name: 'Força Antes da Morte',
          description:
            'Se você sofrer dano que o reduza a 0 PV sem matá-lo instantaneamente, pode usar sua Reação para adiar a inconsciência e realizar imediatamente um turno extra, interrompendo o turno atual. Durante esse turno extra com 0 PV, sofrer dano ainda causa falhas em salvaguardas contra a morte. Ao fim do turno, você cai inconsciente se continuar com 0 PV. Recuperável após Descanso Longo.',
        },
      ],
    },
    {
      id: 'tce-cavaleiro-runico',
      name: 'Cavaleiro Rúnico',
      source: 'tce',
      summary:
        'Grava runas mágicas de gigantes (Nuvem, Fogo, Gelo, Pedra, Colina e Tempestade) no equipamento e assume tamanho Grande/Enorme.',
      features: [
        {
          id: 'gue-cr-3-prof',
          level: 3,
          name: 'Proficiências Bônus',
          description:
            'Você adquire proficiência em Ferramentas de Ferreiro e aprende a falar, ler e escrever Gigante.',
        },
        {
          id: 'gue-cr-3-runes',
          level: 3,
          name: 'Entalhador de Runas',
          description:
            'Você aprende 2 runas à sua escolha (aumenta para 3 no nível 7, 4 no nível 10 e 5 no nível 15). Sempre que ganhar um nível, pode trocar uma runa. Ao fim de um Descanso Longo, inscreva cada runa conhecida em um objeto diferente (arma, armadura, escudo, joia etc. que vista ou segure; 1 runa por objeto). CD das runas = 8 + BP + modificador de Constituição. Cada runa pode ser invocada 1 vez por Descanso Curto ou Longo:\n\n• Runa da Nuvem: Vantagem em Prestidigitação e Enganação. Reação: quando você ou criatura a até 9 m é atingida por ataque, transfere o ataque para outra criatura a até 9 m (exceto o atacante).\n• Runa do Fogo: Dobro do BP em testes de ferramenta. Ao acertar ataque com arma: +2d6 Ígneo e alvo faz salvaguarda de Força ou fica Contido por 1 min (sofre 2d6 Ígneo no início de cada turno; repete salvaguarda ao final).\n• Runa do Gelo: Vantagem em Lidar com Animais e Intimidação. Ação Bônus: por 10 min, +2 em todos os testes e salvaguardas de Força ou Constituição.\n• Runa da Pedra: Vantagem em Intuição e Visão no Escuro 36 m. Reação: quando criatura a até 9 m termina o turno, salvaguarda de Sabedoria ou fica Enfeitiçada, com deslocamento 0 e Incapacitada por 1 min (repete salvaguarda ao final).\n• Runa da Colina (Nível 7+): Vantagem contra Envenenado e Resistência a dano Venenoso. Ação Bônus: Resistência a danos Contundente, Perfurante e Cortante por 1 min.\n• Runa da Tempestade (Nível 7+): Vantagem em Arcanismo e não pode ser Surpreendido enquanto não estiver Incapacitado. Ação Bônus: estado profético por 1 min; pode usar Reação para impor Vantagem ou Desvantagem em jogada de ataque, salvaguarda ou teste de atributo de criatura a até 18 m.',
        },
        {
          id: 'gue-cr-3-might',
          level: 3,
          name: 'Poder do Gigante',
          description:
            'Como uma Ação Bônus, por 1 minuto: se for menor que Grande, torna-se Grande (se houver espaço); tem Vantagem em testes e salvaguardas de Força; e uma vez por turno, um ataque seu com arma ou golpe desarmado causa 1d6 de dano extra. Usos iguais ao seu BP, recuperados em Descanso Longo.',
        },
        {
          id: 'gue-cr-7',
          level: 7,
          name: 'Escudo Rúnico',
          description:
            'Quando outra criatura que possa ver a até 18 m é atingida por uma jogada de ataque, use sua Reação para forçar o atacante a rolar novamente o d20 e usar o novo resultado. Usos iguais ao seu BP, recuperados em Descanso Longo.',
        },
        {
          id: 'gue-cr-10',
          level: 10,
          name: 'Grande Estatura',
          description:
            'Role 3d4: você cresce permanentemente essa quantidade em polegadas (aprox. 2,5 cm por ponto). Além disso, o dano extra do Poder do Gigante aumenta para 1d8.',
        },
        {
          id: 'gue-cr-15',
          level: 15,
          name: 'Mestre das Runas',
          description:
            'Você pode invocar cada runa conhecida duas vezes por Descanso Curto ou Longo em vez de uma.',
        },
        {
          id: 'gue-cr-18',
          level: 18,
          name: 'Colosso Rúnico',
          description:
            'O dano extra do Poder do Gigante aumenta para 1d10. Além disso, ao usá-lo, seu tamanho pode aumentar para Enorme e seu alcance aumenta em 1,5 m.',
        },
      ],
    },
  ],
  monge: [
    {
      id: 'scag-longa-morte',
      name: 'Guerreiro da Longa Morte',
      source: 'scag',
      summary:
        'Estudioso obcecado pelos mecanismos da morte, extraindo PV Temporários ao abater inimigos e evitando cair a 0 PV com Pontos de Foco.',
      features: [
        {
          id: 'mon-lm-3',
          level: 3,
          name: 'Toque da Morte',
          description:
            'Quando você reduz uma criatura a até 1,5 m a 0 Pontos de Vida, recebe Pontos de Vida Temporários iguais ao seu modificador de Sabedoria + seu nível de Monge (mínimo 1).',
        },
        {
          id: 'mon-lm-6',
          level: 6,
          name: 'Hora da Colheita',
          description:
            'Como uma ação, cada criatura a até 9 m que possa vê-lo deve passar em uma salvaguarda de Sabedoria ou ficará Amedrontada de você até o final do seu próximo turno.',
        },
        {
          id: 'mon-lm-11',
          level: 11,
          name: 'Maestria sobre a Morte',
          description:
            'Quando você for reduzido a 0 Pontos de Vida, pode gastar 1 Ponto de Foco (sem ação necessária) para ficar com 1 Ponto de Vida em vez disso.',
        },
        {
          id: 'mon-lm-17',
          level: 17,
          name: 'Toque da Longa Morte',
          description:
            'Como uma ação, toque uma criatura a até 1,5 m e gaste de 1 a 10 Pontos de Foco. O alvo deve fazer uma salvaguarda de Constituição, sofrendo 2d10 pontos de dano Necrótico por Ponto de Foco gasto em caso de falha ou metade em caso de sucesso.',
        },
      ],
    },
    {
      id: 'xge-mestre-bebado',
      name: 'Guerreiro do Mestre Bêbado',
      source: 'xge',
      summary:
        'Movimentos imprevisíveis que ocultam uma dança marcial de esquivas, redirecionamento de ataques e rajadas contra múltiplos inimigos.',
      features: [
        {
          id: 'mon-mb-3-prof',
          level: 3,
          name: 'Proficiências Bônus e Técnica Bêbada',
          description:
            'Você adquire proficiência em Atuação e Suprimentos de Cervejeiro (se ainda não possuir).\n\nTécnica Bêbada: Sempre que você usar Rajada de Golpes, recebe os benefícios da ação Desengajar e seu Deslocamento de caminhada aumenta em 3 m até o final do turno atual.',
        },
        {
          id: 'mon-mb-6',
          level: 6,
          name: 'Balanço Cambaleante',
          description:
            '• Levantar de um Pulo: Quando estiver Caído, pode se levantar gastando apenas 1,5 m de movimento em vez de metade do Deslocamento.\n• Redirecionar Ataque: Quando uma criatura erra você com uma jogada de ataque corpo a corpo, gaste 1 Ponto de Foco como Reação para fazer o ataque atingir outra criatura à sua escolha que possa ver a até 1,5 m (exceto o atacante).',
        },
        {
          id: 'mon-mb-11',
          level: 11,
          name: 'Sorte de Bêbado',
          description:
            'Quando você fizer um teste de atributo, jogada de ataque ou salvaguarda com Desvantagem, pode gastar 2 Pontos de Foco para cancelar a Desvantagem nessa rolagem.',
        },
        {
          id: 'mon-mb-17',
          level: 17,
          name: 'Frenesi Embriagado',
          description:
            'Quando você usa sua Rajada de Golpes, pode fazer até três ataques adicionais (totalizando até cinco ataques), desde que cada ataque da Rajada de Golpes tenha como alvo uma criatura diferente neste turno.',
        },
      ],
    },
    {
      id: 'xge-kensei',
      name: 'Guerreiro Kensei',
      source: 'xge',
      summary:
        'Transforma armas corpo a corpo e à distância em extensões do próprio corpo e expressão artística de precisão marcial.',
      features: [
        {
          id: 'mon-ke-3',
          level: 3,
          name: 'Caminho do Kensei',
          description:
            '• Armas Kensei: Escolha duas armas (1 corpo a corpo e 1 à distância), Simples ou Marciais sem as propriedades Pesada e Especial (Arco Longo é válido). Elas contam como armas de monge para você e você ganha proficiência com elas. Escolha +1 arma Kensei adicional nos níveis 6, 11 e 17.\n• Aparar Ágil: Se fizer um ataque desarmado como parte da ação Atacar segurando uma arma Kensei corpo a corpo, ganha +2 na CA até o início do seu próximo turno (se não estiver Incapacitado).\n• Tiro do Kensei: Como Ação Bônus, ataques à distância com arma Kensei causam 1d4 de dano extra do tipo da arma até o final do turno atual.\n• Caminho do Pincel: Proficiência em Suprimentos de Calígrafo ou de Pintor.',
        },
        {
          id: 'mon-ke-6',
          level: 6,
          name: 'Um com a Lâmina',
          description:
            '• Armas Kensei Mágicas: Seus ataques com armas Kensei contam como mágicos para superar resistência e imunidade a ataques não mágicos.\n• Golpe Hábil: Ao atingir um alvo com uma arma Kensei, gaste 1 Ponto de Foco para causar dano extra igual ao seu dado de Artes Marciais (uma vez por turno).',
        },
        {
          id: 'mon-ke-11',
          level: 11,
          name: 'Afiar a Lâmina',
          description:
            'Como uma Ação Bônus, gaste até 3 Pontos de Foco para conceder a uma arma Kensei que tocar um bônus nas jogadas de ataque e dano igual aos pontos gastos, por 1 minuto (ou até usar novamente). Não afeta armas mágicas que já tenham bônus de ataque e dano.',
        },
        {
          id: 'mon-ke-17',
          level: 17,
          name: 'Precisão Infalível',
          description:
            'Se você errar uma jogada de ataque usando uma arma de monge no seu turno, pode rolá-la novamente (uma vez por turno).',
        },
      ],
    },
    {
      id: 'xge-alma-solar',
      name: 'Guerreiro da Alma Solar',
      source: 'xge',
      summary:
        'Canaliza energia vital em rajadas ardentes de luz radiante, ondas de fogo e uma aura luminosa protetora.',
      features: [
        {
          id: 'mon-as-3',
          level: 3,
          name: 'Raio Solar Radiante',
          description:
            'Você recebe uma nova opção de ataque para a ação Atacar: ataque mágico à distância (alcance 9 m), proficiente, usando Destreza no ataque e dano. Causa dano Radiante com seu dado de Artes Marciais (d4 inicial). Ao usar esse ataque na ação Atacar, pode gastar 1 Ponto de Foco para fazê-lo duas vezes como Ação Bônus.',
        },
        {
          id: 'mon-as-6',
          level: 6,
          name: 'Golpe do Arco Ardente',
          description:
            'Imediatamente após executar a ação Atacar no seu turno, gaste 2 Pontos de Foco para conjurar Mãos Flamejantes como Ação Bônus. Cada Ponto de Foco extra gasto aumenta o círculo da magia em 1 (máximo de pontos totais = metade do seu nível de Monge).',
        },
        {
          id: 'mon-as-11',
          level: 11,
          name: 'Explosão Solar Ardente',
          description:
            'Como uma ação, crie um orbe de luz e lance-o em um ponto a até 45 m, explodindo em uma esfera de 6 m de raio. Criaturas na área (exceto atrás de cobertura total opaca) fazem salvaguarda de Constituição ou sofrem 2d6 pontos de dano Radiante. Você pode gastar até 3 Pontos de Foco adicionais (+2d6 por ponto).',
        },
        {
          id: 'mon-as-17',
          level: 17,
          name: 'Escudo Solar',
          description:
            'Você emite Luz Plena em um raio de 9 m e Meia-Luz por mais 9 m (extinguível/reativável como Ação Bônus). Enquanto essa luz brilhar, se uma criatura o atingir com ataque corpo a corpo, use sua Reação para causar dano Radiante igual a 5 + seu modificador de Sabedoria.',
        },
      ],
    },
    {
      id: 'tce-eu-astral',
      name: 'Guerreiro do Eu Astral',
      source: 'tce',
      summary:
        'Manifesta braços, rosto e corpo espectrais da própria alma com dano Energético, alcance estendido e ataques usando Sabedoria.',
      features: [
        {
          id: 'mon-ea-3',
          level: 3,
          name: 'Braços do Eu Astral',
          description:
            'Como Ação Bônus, gaste 1 Ponto de Foco para invocar braços espectrais por 10 minutos (desaparecem se você ficar Incapacitado ou morrer). Ao invocar, cada criatura à sua escolha a até 3 m faz salvaguarda de Destreza ou sofre dano Energético igual a 2 rolagens do seu dado de Artes Marciais.\n\nEnquanto ativos:\n• Usa Sabedoria no lugar de Força para testes e salvaguardas de Força.\n• Pode fazer ataques desarmados com eles (+1,5 m de alcance no seu turno).\n• Pode usar Sabedoria em vez de Força/Destreza nas jogadas de ataque e dano, causando dano Energético.',
        },
        {
          id: 'mon-ea-6',
          level: 6,
          name: 'Semblante do Eu Astral',
          description:
            'Como Ação Bônus (ou junto da ativação dos Braços), gaste 1 Ponto de Foco por 10 minutos:\n• Visão Astral: Enxerga normalmente na escuridão (mágica e não mágica) até 36 m.\n• Sabedoria do Espírito: Vantagem em testes de Sabedoria (Intuição) e Carisma (Intimidação).\n• Palavra do Espírito: Direcione sua fala para apenas uma criatura a até 18 m ou amplifique para que todos a até 180 m ouçam.',
        },
        {
          id: 'mon-ea-11',
          level: 11,
          name: 'Corpo do Eu Astral',
          description:
            'Quando braços e semblante estiverem invocados, o corpo astral surge (sem ação):\n• Desviar Energia: Reação ao sofrer dano Ácido, Gélido, Ígneo, Energético, Elétrico ou Trovejante para reduzi-lo em 1d10 + modificador de Sabedoria (mínimo 1).\n• Braços Potencializados: Uma vez por turno ao acertar com os Braços do Eu Astral, causa dano extra igual ao seu dado de Artes Marciais.',
        },
        {
          id: 'mon-ea-17',
          level: 17,
          name: 'Eu Astral Desperto',
          description:
            'Como Ação Bônus, gaste 5 Pontos de Foco para invocar braços, semblante e corpo despertos por 10 minutos:\n• Armadura do Espírito: +2 de bônus na Classe de Armadura.\n• Rajada Astral: Sempre que usar Ataque Extra para atacar duas vezes, pode atacar três vezes se todos os ataques forem com seus braços astrais.',
        },
      ],
    },
  ],
  paladino: [
    {
      id: 'scag-juramento-coroa',
      name: 'Juramento da Coroa',
      source: 'scag',
      summary:
        'Consagrado aos ideais da civilização e das leis justas, prendendo inimigos em combate, curando aliados feridos e absorvendo dano pelos companheiros.',
      features: [
        {
          id: 'pal-cr-3-spells',
          level: 3,
          name: 'Magias do Juramento',
          description:
            'Magias sempre preparadas:\n• Nível 3: Comando, Duelo Compelido\n• Nível 5: Vínculo de Proteção, Zona da Verdade\n• Nível 9: Aura de Vitalidade, Guardiões Espirituais\n• Nível 13: Banimento, Defensor da Fé\n• Nível 17: Círculo de Poder, Missão',
        },
        {
          id: 'pal-cr-3-channel',
          level: 3,
          name: 'Canalizar Divindade',
          description:
            '• Desafio do Campeão: Cada criatura à sua escolha que possa ver a até 9 m deve passar em uma salvaguarda de Sabedoria ou não poderá se mover voluntariamente para mais de 9 m de você (termina se você ficar Incapacitado, morrer ou a criatura for movida para além de 9 m).\n• Virar a Maré: Como Ação Bônus, cada criatura à sua escolha que possa ouvi-lo a até 9 m recupera Pontos de Vida iguais a 1d6 + seu modificador de Carisma (mínimo 1), se tiver metade ou menos dos PV máximos.',
        },
        {
          id: 'pal-cr-7',
          level: 7,
          name: 'Fidelidade Divina',
          description:
            'Quando uma criatura a até 1,5 m de você sofrer dano, você pode usar sua Reação para substituir magicamente a saúde dela pela sua: ela não sofre o dano e você o sofre no lugar (esse dano não pode ser reduzido nem prevenido de forma alguma).',
        },
        {
          id: 'pal-cr-15',
          level: 15,
          name: 'Espírito Inflexível',
          description:
            'Você tem Vantagem em salvaguardas para evitar ficar Paralisado ou Atordoado.',
        },
        {
          id: 'pal-cr-20',
          level: 20,
          name: 'Campeão Exaltado',
          description:
            'Como uma ação, por 1 hora (ou até ficar Incapacitado ou morrer):\n• Resistência a danos Contundente, Perfurante e Cortante de armas não mágicas.\n• Seus aliados a até 9 m têm Vantagem em salvaguardas contra a morte.\n• Você e seus aliados a até 9 m têm Vantagem em salvaguardas de Sabedoria.\n\nRecuperável após Descanso Longo.',
        },
      ],
    },
    {
      id: 'xge-juramento-conquista',
      name: 'Juramento da Conquista',
      source: 'xge',
      summary:
        'Cavaleiros tiranos que esmagam o caos por meio do medo, paralisando inimigos Amedrontados dentro de sua aura.',
      features: [
        {
          id: 'pal-cq-3-spells',
          level: 3,
          name: 'Magias do Juramento',
          description:
            'Magias sempre preparadas:\n• Nível 3: Armadura de Agathys, Comando\n• Nível 5: Paralisar Pessoa, Arma Espiritual\n• Nível 9: Rogar Maldição, Medo\n• Nível 13: Dominar Fera, Pele-Rocha\n• Nível 17: Névoa Mortal, Dominar Pessoa',
        },
        {
          id: 'pal-cq-3-channel',
          level: 3,
          name: 'Canalizar Divindade',
          description:
            '• Presença Conquistadora: Como uma ação, cada criatura à sua escolha que possa ver a até 9 m deve passar em uma salvaguarda de Sabedoria ou ficará Amedrontada de você por 1 minuto (repete a salvaguarda ao final de cada turno).\n• Golpe Guiado: Ao fazer uma jogada de ataque, ganhe +10 de bônus na rolagem (decidido após ver o resultado, antes do Mestre informar se acertou).',
        },
        {
          id: 'pal-cq-7',
          level: 7,
          name: 'Aura da Conquista',
          description:
            'Enquanto não estiver Incapacitado, você emana uma aura ameaçadora de 3 m (9 m no nível 18; bloqueada por cobertura total). Uma criatura Amedrontada de você tem seu Deslocamento reduzido a 0 enquanto estiver na aura e sofre dano Psíquico igual à metade do seu nível de Paladino se iniciar o turno lá.',
        },
        {
          id: 'pal-cq-15',
          level: 15,
          name: 'Repreensão Desdenhosa',
          description:
            'Sempre que uma criatura o atingir com um ataque (e você não estiver Incapacitado), ela sofre dano Psíquico igual ao seu modificador de Carisma (mínimo 1).',
        },
        {
          id: 'pal-cq-20',
          level: 20,
          name: 'Conquistador Invencível',
          description:
            'Como uma ação, por 1 minuto:\n• Resistência a todos os danos.\n• Ao executar a ação Atacar no seu turno, pode fazer um ataque adicional como parte da mesma ação.\n• Seus ataques corpo a corpo com arma causam acerto crítico com 19 ou 20 no d20.\n\nRecuperável após Descanso Longo.',
        },
      ],
    },
    {
      id: 'xge-juramento-redencao',
      name: 'Juramento da Redenção',
      source: 'xge',
      summary:
        'Usa a violência apenas como último recurso, redirecionando o dano sofrido por aliados e repreendendo agressores com luz radiante.',
      features: [
        {
          id: 'pal-rd-3-spells',
          level: 3,
          name: 'Magias do Juramento',
          description:
            'Magias sempre preparadas:\n• Nível 3: Santuário, Sono\n• Nível 5: Acalmar Emoções, Paralisar Pessoa\n• Nível 9: Contramagia, Padrão Hipnótico\n• Nível 13: Esfera Resiliente de Otiluke, Pele-Rocha\n• Nível 17: Paralisar Monstro, Muralha de Energia',
        },
        {
          id: 'pal-rd-3-channel',
          level: 3,
          name: 'Canalizar Divindade',
          description:
            '• Emissário da Paz: Como Ação Bônus, conceda a si mesmo +5 de bônus em testes de Carisma (Persuasão) pelos próximos 10 minutos.\n• Repreender os Violentos: Imediatamente após um atacante a até 9 m causar dano com um ataque contra outra criatura (que não você), use sua Reação para forçá-lo a fazer salvaguarda de Sabedoria. Em falha, sofre dano Radiante igual ao dano que acabou de causar (ou metade em sucesso).',
        },
        {
          id: 'pal-rd-7',
          level: 7,
          name: 'Aura do Guardião',
          description:
            'Quando uma criatura a até 3 m (9 m no nível 18) sofrer dano, use sua Reação para assumir magicamente todo esse dano no lugar dela (sem transferir outros efeitos; o dano não pode ser reduzido de forma alguma).',
        },
        {
          id: 'pal-rd-15',
          level: 15,
          name: 'Espírito Protetor',
          description:
            'Você recupera Pontos de Vida iguais a 1d6 + metade do seu nível de Paladino se terminar seu turno em combate com menos da metade dos seus PV restantes (sem estar Incapacitado).',
        },
        {
          id: 'pal-rd-20',
          level: 20,
          name: 'Emissário da Redenção',
          description:
            '• Você tem Resistência a todo dano causado por outras criaturas (ataques, magias e outros efeitos).\n• Sempre que uma criatura o atingir com um ataque, ela sofre dano Radiante igual à metade do dano que você sofrer.\n\nSe você atacar uma criatura, conjurar uma magia nela ou lhe causar dano por outro meio além desta característica, nenhum dos benefícios funciona contra ela até você completar um Descanso Longo.',
        },
      ],
    },
    {
      id: 'tce-juramento-sentinelas',
      name: 'Juramento das Sentinelas',
      source: 'tce',
      summary:
        'Vigilantes contra ameaças extraplanares que fortalecem salvaguardas mentais, expulsam criaturas de outros planos e dão bônus de Iniciativa à aura.',
      features: [
        {
          id: 'pal-sn-3-spells',
          level: 3,
          name: 'Magias do Juramento',
          description:
            'Magias sempre preparadas:\n• Nível 3: Alarme, Detectar Magia\n• Nível 5: Raio Lunar, Ver o Invisível\n• Nível 9: Contramagia, Indetectável\n• Nível 13: Aura de Pureza, Banimento\n• Nível 17: Paralisar Monstro, Vidência',
        },
        {
          id: 'pal-sn-3-channel',
          level: 3,
          name: 'Canalizar Divindade',
          description:
            '• Vontade da Sentinela: Como uma ação, escolha criaturas que possa ver a até 9 m (até seu modificador de Carisma, mínimo 1). Por 1 minuto, você e elas têm Vantagem em salvaguardas de Inteligência, Sabedoria e Carisma.\n• Abjurar o Extraplanar: Como uma ação, apresente seu símbolo sagrado. Cada aberração, celestial, elemental, feérico ou ínfero a até 9 m que possa ouvi-lo deve passar em salvaguarda de Sabedoria ou ficará Expulso por 1 minuto (ou até sofrer dano).',
        },
        {
          id: 'pal-sn-7',
          level: 7,
          name: 'Aura da Sentinela',
          description:
            'Enquanto não estiver Incapacitado, quando você e qualquer criatura à sua escolha a até 3 m (9 m no nível 18) rolarem Iniciativa, todos recebem um bônus igual ao seu Bônus de Proficiência.',
        },
        {
          id: 'pal-sn-15',
          level: 15,
          name: 'Repreensão Vigilante',
          description:
            'Sempre que você ou uma criatura que possa ver a até 9 m obtiver sucesso em uma salvaguarda de Inteligência, Sabedoria ou Carisma, use sua Reação para causar 2d8 + seu modificador de Carisma de dano Energético à criatura que forçou a salvaguarda.',
        },
        {
          id: 'pal-sn-20',
          level: 20,
          name: 'Baluarte Mortal',
          description:
            'Como Ação Bônus, por 1 minuto:\n• Visão Verdadeira com alcance de 36 m.\n• Vantagem em jogadas de ataque contra aberrações, celestiais, elementais, feéricos e ínferos.\n• Ao atingir e causar dano a uma criatura, pode forçá-la a fazer salvaguarda de Carisma contra sua CD de magia ou ser banida magicamente para seu plano natal (se passar, fica imune a este efeito por 24 h).\n\nRecuperável após Descanso Longo ou gastando um espaço de magia de 5º círculo.',
        },
      ],
    },
  ],
  guardiao: [
    {
      id: 'xge-andarilho-horizonte',
      name: 'Andarilho do Horizonte',
      source: 'xge',
      summary:
        'Guardião planar que detecta portais, converte dano em Energético, atravessa o Plano Etéreo e teleporta antes de cada ataque.',
      features: [
        {
          id: 'gua-ah-3-spells',
          level: 3,
          name: 'Magia do Andarilho do Horizonte',
          description:
            'Magias sempre preparadas:\n• Nível 3: Proteção Contra o Bem e o Mal\n• Nível 5: Passo Nebuloso\n• Nível 9: Celeridade\n• Nível 13: Banimento\n• Nível 17: Círculo de Teleporte',
        },
        {
          id: 'gua-ah-3-portal',
          level: 3,
          name: 'Detectar Portal e Guerreiro Planar',
          description:
            'Detectar Portal: Como uma ação, detecte a distância e direção do portal planar mais próximo a até 1,6 km (recuperável em Descanso Curto ou Longo).\n\nGuerreiro Planar: Como Ação Bônus, escolha uma criatura que possa ver a até 9 m. Na próxima vez que atingi-la com arma neste turno, todo o dano vira Energético e o alvo sofre +1d8 de dano Energético extra (aumenta para +2d8 no nível 11).',
        },
        {
          id: 'gua-ah-7',
          level: 7,
          name: 'Passo Etéreo',
          description:
            'Como Ação Bônus, conjure Forma Etérea sem gastar espaço de magia (termina no final do turno atual). Recuperável em Descanso Curto ou Longo.',
        },
        {
          id: 'gua-ah-11',
          level: 11,
          name: 'Golpe Distante',
          description:
            'Ao executar a ação Atacar, você pode se teleportar até 3 m antes de cada ataque para um espaço desocupado que possa ver. Se atacar pelo menos duas criaturas diferentes com a ação, pode fazer um ataque adicional contra uma terceira criatura.',
        },
        {
          id: 'gua-ah-15',
          level: 15,
          name: 'Defesa Espectral',
          description:
            'Quando você sofrer dano de um ataque, use sua Reação para receber Resistência a todo o dano daquele ataque neste turno.',
        },
      ],
    },
    {
      id: 'xge-matador-monstros',
      name: 'Matador de Monstros',
      source: 'xge',
      summary:
        'Caçador especializado em monstros noturnos e conjuradores, identificando resistências/vulnerabilidades e anulando magias.',
      features: [
        {
          id: 'gua-mm-3-spells',
          level: 3,
          name: 'Magia do Matador de Monstros',
          description:
            'Magias sempre preparadas:\n• Nível 3: Proteção Contra o Bem e o Mal\n• Nível 5: Zona da Verdade\n• Nível 9: Círculo Mágico\n• Nível 13: Banimento\n• Nível 17: Paralisar Monstro',
        },
        {
          id: 'gua-mm-3-sense',
          level: 3,
          name: 'Sentido do Caçador e Presa do Matador',
          description:
            'Sentido do Caçador: Como uma ação, escolha uma criatura a até 18 m e descubra imediatamente quaisquer imunidades, resistências ou vulnerabilidades a dano (se protegida contra adivinhação, parece não ter nenhuma). Usos iguais ao modificador de Sabedoria (mínimo 1), recuperados em Descanso Longo.\n\nPresa do Matador: Como Ação Bônus, designe uma criatura a até 18 m. Na primeira vez em cada turno que atingi-la com arma, ela sofre 1d6 de dano extra. Dura até Descanso Curto/Longo ou até marcar outra criatura.',
        },
        {
          id: 'gua-mm-7',
          level: 7,
          name: 'Defesa Sobrenatural',
          description:
            'Sempre que o alvo da sua Presa do Matador forçá-lo a fazer uma salvaguarda ou quando você fizer um teste de atributo para escapar do agarrão dele, adicione 1d6 à rolagem.',
        },
        {
          id: 'gua-mm-11',
          level: 11,
          name: 'Nêmesis dos Conjuradores',
          description:
            'Quando você vir uma criatura conjurando uma magia ou se teleportando a até 18 m, use sua Reação para tentar frustrá-la. Ela deve passar em salvaguarda de Sabedoria contra sua CD de magia ou a magia/teleporte falha e é desperdiçado. Recuperável em Descanso Curto ou Longo.',
        },
        {
          id: 'gua-mm-15',
          level: 15,
          name: 'Contra-Ataque do Matador',
          description:
            'Se o alvo da sua Presa do Matador forçá-lo a fazer uma salvaguarda, use sua Reação para fazer um ataque com arma contra ele imediatamente antes da salvaguarda. Se acertar, você passa automaticamente na salvaguarda além dos efeitos normais do ataque.',
        },
      ],
    },
    {
      id: 'tce-guardiao-enxame',
      name: 'Guardião do Enxame',
      source: 'tce',
      summary:
        'Vinculado a um enxame de espíritos da natureza (insetos, pixies, pássaros ou galhos) que auxiliam ataques, movem inimigos e concedem voo.',
      features: [
        {
          id: 'gua-ge-3-spells',
          level: 3,
          name: 'Magia do Guardião do Enxame',
          description:
            'Você aprende o truque Mãos Mágicas (assume a forma do enxame) e as magias sempre preparadas:\n• Nível 3: Fogo das Fadas\n• Nível 5: Teia\n• Nível 9: Forma Gasosa\n• Nível 13: Olho Arcano\n• Nível 17: Praga de Insetos',
        },
        {
          id: 'gua-ge-3-swarm',
          level: 3,
          name: 'Enxame Reunido',
          description:
            'Um enxame intangível de espíritos da natureza permanece no seu espaço. Uma vez em cada um dos seus turnos, imediatamente após atingir uma criatura com um ataque, escolha um efeito:\n• O alvo sofre 1d6 pontos de dano Perfurante do enxame (1d8 no nível 11).\n• O alvo faz salvaguarda de Força contra sua CD de magia ou é movido até 4,5 m horizontalmente para onde você escolher (no nível 11 também pode derrubá-lo Caído).\n• Você é movido pelo enxame 1,5 m horizontalmente para onde escolher (no nível 11 também recebe Meia Cobertura até o início do próximo turno).',
        },
        {
          id: 'gua-ge-7',
          level: 7,
          name: 'Maré Contorcida',
          description:
            'Como Ação Bônus, receba Deslocamento de Voo de 3 m (pairar) por 1 minuto (ou até ficar Incapacitado). Usos iguais ao seu Bônus de Proficiência, recuperados em Descanso Longo.',
        },
        {
          id: 'gua-ge-11',
          level: 11,
          name: 'Enxame Poderoso',
          description:
            'O dano de Enxame Reunido aumenta para 1d8; criaturas que falhem ao serem movidas podem ficar Caídas; e quando o enxame move você, concede Meia Cobertura até o início do seu próximo turno.',
        },
        {
          id: 'gua-ge-15',
          level: 15,
          name: 'Dispersão do Enxame',
          description:
            'Quando sofrer dano, use sua Reação para receber Resistência a esse dano, desaparecer no seu enxame e se teleportar até 9 m para um espaço desocupado que possa ver. Usos iguais ao seu Bônus de Proficiência, recuperados em Descanso Longo.',
        },
      ],
    },
  ],
  ladino: [
    {
      id: 'xge-inquisitivo',
      name: 'Inquisitivo',
      source: 'xge',
      summary:
        'Detetive afiado que fareja mentiras, usa Ação Bônus para procurar pistas e desbloqueia Ataque Furtivo analisando o alvo.',
      features: [
        {
          id: 'lad-in-3-ear',
          level: 3,
          name: 'Ouvido para Enganos e Olho para Detalhes',
          description:
            'Ouvido para Enganos: Sempre que fizer um teste de Sabedoria (Intuição) para determinar se uma criatura está mentindo, trate uma rolagem de 7 ou menor no d20 como um 8.\n\nOlho para Detalhes: Como Ação Bônus, você pode fazer um teste de Sabedoria (Percepção) para avistar criatura ou objeto escondido, ou Inteligência (Investigação) para descobrir ou decifrar pistas.',
        },
        {
          id: 'lad-in-3-fight',
          level: 3,
          name: 'Combate Perspicaz',
          description:
            'Como Ação Bônus, faça um teste de Sabedoria (Intuição) contra uma criatura que possa ver (não Incapacitada), disputado por Carisma (Enganação) do alvo. Se vencer, você pode usar seu Ataque Furtivo contra esse alvo mesmo sem Vantagem (desde que não tenha Desvantagem). Dura 1 minuto ou até ter sucesso contra outro alvo.',
        },
        {
          id: 'lad-in-9',
          level: 9,
          name: 'Olhar Firme',
          description:
            'Você tem Vantagem em qualquer teste de Sabedoria (Percepção) ou Inteligência (Investigação) se não se mover mais que metade do seu Deslocamento no mesmo turno.',
        },
        {
          id: 'lad-in-13',
          level: 13,
          name: 'Olho Infalível',
          description:
            'Como uma ação (se não estiver Cego ou Surdo), sinta a presença de ilusões, metamorfos fora da forma original e outras magias destinadas a enganar os sentidos a até 9 m (sem revelar o que está oculto nem sua verdadeira natureza). Usos iguais ao modificador de Sabedoria (mínimo 1), recuperados em Descanso Longo.',
        },
        {
          id: 'lad-in-17',
          level: 17,
          name: 'Olho para Fraquezas',
          description:
            'Enquanto seu Combate Perspicaz se aplicar a uma criatura, o dano do seu Ataque Furtivo contra ela aumenta em 3d6.',
        },
      ],
    },
    {
      id: 'xge-mentor',
      name: 'Mentor',
      source: 'xge',
      summary:
        'Estrategista e mestre da intriga que imita sotaques, usa Ajudar à distância como Ação Bônus e manipula ataques contra si.',
      features: [
        {
          id: 'lad-mn-3-intrigue',
          level: 3,
          name: 'Mestre da Intriga',
          description:
            'Você adquire proficiência com Kit de Disfarces, Kit de Falsificação e um conjunto de jogos à sua escolha, além de aprender dois idiomas.\n\nAlém disso, pode imitar perfeitamente os padrões de fala e o sotaque de uma criatura que ouvir falar por pelo menos 1 minuto, passando-se por nativo se conhecer o idioma.',
        },
        {
          id: 'lad-mn-3-tactics',
          level: 3,
          name: 'Mestre das Táticas',
          description:
            'Você pode usar a ação Ajudar como uma Ação Bônus. Além disso, ao usar Ajudar para auxiliar um aliado a atacar uma criatura, o alvo pode estar a até 9 m de você (em vez de 1,5 m), se puder vê-lo ou ouvi-lo.',
        },
        {
          id: 'lad-mn-9',
          level: 9,
          name: 'Manipulador Perspicaz',
          description:
            'Se passar pelo menos 1 minuto observando ou interagindo com uma criatura fora de combate, descubra se ela é igual, superior ou inferior a você em duas das seguintes características: Inteligência, Sabedoria, Carisma ou níveis de classe (se houver). A critério do Mestre, pode descobrir um detalhe da história ou traço de personalidade.',
        },
        {
          id: 'lad-mn-13',
          level: 13,
          name: 'Desvio',
          description:
            'Quando você for alvo de um ataque enquanto uma criatura a até 1,5 m estiver lhe concedendo cobertura contra aquele ataque, use sua Reação para fazer o ataque visar essa criatura em vez de você.',
        },
        {
          id: 'lad-mn-17',
          level: 17,
          name: 'Alma do Engano',
          description:
            'Seus pensamentos não podem ser lidos por telepatia ou outros meios a menos que você permita. Você pode apresentar pensamentos falsos vencendo um teste de Carisma (Enganação) disputado pela Sabedoria (Intuição) do leitor. Além disso, magias que detectam verdade indicam que você fala a verdade se assim escolher, e você não pode ser compelido magicamente a dizer a verdade.',
        },
      ],
    },
    {
      id: 'xge-batedor',
      name: 'Batedor',
      source: 'xge',
      summary:
        'Ladino dos ermos ágil e difícil de encurralar, com Especialista em Natureza e Sobrevivência, deslocamento superior e ataques duplos.',
      features: [
        {
          id: 'lad-bt-3-skirmisher',
          level: 3,
          name: 'Escaramuçador e Sobrevivencialista',
          description:
            'Escaramuçador: Quando um inimigo termina o turno a até 1,5 m de você, use sua Reação para se mover até metade do seu Deslocamento sem provocar Ataques de Oportunidade.\n\nSobrevivencialista: Você adquire proficiência em Natureza e Sobrevivência (se ainda não possuir) e dobra seu Bônus de Proficiência em qualquer teste com essas perícias.',
        },
        {
          id: 'lad-bt-9',
          level: 9,
          name: 'Mobilidade Superior',
          description:
            'Seu Deslocamento de caminhada aumenta em 3 m. Se você tiver Deslocamento de Escalada ou Natação, esse aumento também se aplica a eles.',
        },
        {
          id: 'lad-bt-13',
          level: 13,
          name: 'Mestre da Emboscada',
          description:
            'Você tem Vantagem em jogadas de Iniciativa. Além disso, a primeira criatura que você atingir na primeira rodada de combate fica vulnerável: jogadas de ataque contra ela têm Vantagem até o início do seu próximo turno.',
        },
        {
          id: 'lad-bt-17',
          level: 17,
          name: 'Golpe Súbito',
          description:
            'Se você executar a ação Atacar no seu turno, pode fazer um ataque adicional como Ação Bônus. Esse ataque pode se beneficiar do Ataque Furtivo mesmo que você já o tenha usado neste turno, mas não contra o mesmo alvo mais de uma vez por turno.',
        },
      ],
    },
    {
      id: 'xge-espadachim',
      name: 'Espadachim',
      source: 'xge',
      summary:
        'Duelista elegante que soma Carisma à Iniciativa, evita Ataques de Oportunidade ao atacar e usa Ataque Furtivo em duelos 1×1.',
      features: [
        {
          id: 'lad-es-3-footwork',
          level: 3,
          name: 'Jogo de Pés Elegante',
          description:
            'Durante o seu turno, se você fizer um ataque corpo a corpo contra uma criatura, ela não pode fazer Ataques de Oportunidade contra você pelo resto do seu turno.',
        },
        {
          id: 'lad-es-3-audacity',
          level: 3,
          name: 'Audácia Insolente',
          description:
            'Você pode adicionar seu modificador de Carisma como bônus às suas jogadas de Iniciativa. Além disso, pode usar Ataque Furtivo mesmo sem Vantagem contra uma criatura se estiver a até 1,5 m dela, nenhuma outra criatura estiver a até 1,5 m de você e você não tiver Desvantagem na jogada.',
        },
        {
          id: 'lad-es-9',
          level: 9,
          name: 'Brio',
          description:
            'Como uma ação, faça um teste de Carisma (Persuasão) disputado pela Sabedoria (Intuição) de uma criatura que possa ouvi-lo e compartilhe um idioma:\n• Se hostil: tem Desvantagem em ataques contra alvos diferentes de você e não pode fazer Ataques de Oportunidade contra eles por 1 min (termina se um aliado atacá-la/afetá-la com magia ou se vocês se afastarem mais de 18 m).\n• Se não hostil: fica Enfeitiçada por você por 1 min (trata-o como conhecido amigável até você ou aliados fazerem algo nocivo).',
        },
        {
          id: 'lad-es-13',
          level: 13,
          name: 'Manobra Elegante',
          description:
            'Como Ação Bônus no seu turno, ganhe Vantagem no próximo teste de Destreza (Acrobacia) ou Força (Atletismo) que fizer no mesmo turno.',
        },
        {
          id: 'lad-es-17',
          level: 17,
          name: 'Mestre Duelista',
          description:
            'Se você errar uma jogada de ataque, pode rolá-la novamente com Vantagem. Recuperável após Descanso Curto ou Longo.',
        },
      ],
    },
    {
      id: 'tce-fantasma',
      name: 'Fantasma',
      source: 'tce',
      summary:
        'Conexão macabra com a morte que troca proficiências após descansos, causa dano necrótico extra e coleta berloques de alma.',
      features: [
        {
          id: 'lad-fa-3-whispers',
          level: 3,
          name: 'Sussurros dos Mortos',
          description:
            'Sempre que completar um Descanso Curto ou Longo, escolha uma proficiência em perícia ou ferramenta que você não possua e adquira-a por meio de uma presença fantasmagórica (você perde a anterior quando escolher outra).',
        },
        {
          id: 'lad-fa-3-wails',
          level: 3,
          name: 'Lamentos da Sepultura',
          description:
            'Imediatamente após causar dano de Ataque Furtivo a uma criatura no seu turno, você pode escolher uma segunda criatura que possa ver a até 9 m da primeira. Role metade dos dados de Ataque Furtivo do seu nível (arredondado para cima) e cause esse total em dano Necrótico ao segundo alvo. Usos iguais ao seu Bônus de Proficiência, recuperados em Descanso Longo.',
        },
        {
          id: 'lad-fa-9',
          level: 9,
          name: 'Berloques dos Partidos',
          description:
            'Como Reação quando uma criatura que possa ver morrer a até 9 m, manifeste um berloque de alma Minúsculo (máximo igual ao seu Bônus de Proficiência):\n• Enquanto carregar um: Vantagem em salvaguardas contra a morte e de Constituição.\n• Ao causar Ataque Furtivo: destrua um berloque para usar Lamentos da Sepultura sem gastar uso.\n• Como uma ação: destrua um berloque para fazer uma pergunta ao espírito associado (ele responde concisamente no idioma que conhecia, sem obrigação de dizer a verdade).',
        },
        {
          id: 'lad-fa-13',
          level: 13,
          name: 'Caminhar Fantasmagórico',
          description:
            'Como Ação Bônus, assuma forma espectral por 10 min (ou até encerrar como Ação Bônus): Deslocamento de Voo 3 m (pairar), ataques contra você têm Desvantagem e pode atravessar criaturas/objetos como terreno difícil (sofre 1d10 Energético se terminar o turno dentro de um). Recuperável em Descanso Longo ou destruindo um berloque de alma ao ativar.',
        },
        {
          id: 'lad-fa-17',
          level: 17,
          name: 'Amigo da Morte',
          description:
            '• Ao usar Lamentos da Sepultura, pode causar o dano Necrótico tanto na primeira quanto na segunda criatura.\n• Ao final de um Descanso Longo, um berloque de alma surge em sua mão caso você não tenha nenhum.',
        },
      ],
    },
  ],
  feiticeiro: [
    {
      id: 'xge-alma-divina',
      name: 'Alma Divina',
      source: 'xge',
      summary:
        'Acesso completo à lista de magias de Clérigo, bônus de 2d4 em rolagens falhas, cura potencializada e asas espectrais.',
      features: [
        {
          id: 'fei-ad-3-magic',
          level: 3,
          name: 'Magia Divina e Favorecido pelos Deuses',
          description:
            'Magia Divina: Você pode escolher magias e truques de Feiticeiro também da lista de Clérigo (contam como magias de Feiticeiro para você). Escolha uma afinidade divina para ganhar uma magia extra (substituível apenas por outra magia de Clérigo):\n• Bem: Curar Ferimentos\n• Mal: Infligir Ferimentos\n• Ordem: Bênção\n• Caos: Perdição\n• Neutralidade: Proteção Contra o Bem e o Mal\n\nFavorecido pelos Deuses: Se falhar em uma salvaguarda ou errar uma jogada de ataque, role 2d4 e some ao total, podendo mudar o resultado. Recuperável após Descanso Curto ou Longo.\n\nNota D&D 2024: Características legadas de níveis 1–3 entram juntas no nível 3.',
        },
        {
          id: 'fei-ad-6',
          level: 6,
          name: 'Cura Potencializada',
          description:
            'Sempre que você ou um aliado a até 1,5 m rolar dados para determinar quantos Pontos de Vida uma magia restaura, gaste 1 Ponto de Feitiçaria para rolar novamente qualquer número desses dados uma vez (apenas uma vez por turno, se não estiver Incapacitado).',
        },
        {
          id: 'fei-ad-14',
          level: 14,
          name: 'Asas de Outro Mundo',
          description:
            'Como Ação Bônus, manifeste um par de asas espectrais (águia para Bem/Ordem, morcego para Mal/Caos, libélula para Neutralidade), concedendo Deslocamento de Voo de 9 m até ficar Incapacitado, morrer ou dispensá-las como Ação Bônus.',
        },
        {
          id: 'fei-ad-18',
          level: 18,
          name: 'Recuperação Sobrenatural',
          description:
            'Como Ação Bônus quando estiver com menos da metade dos seus PV máximos, recupere Pontos de Vida iguais à metade do seu máximo de PV. Recuperável após Descanso Longo.',
        },
      ],
    },
    {
      id: 'xge-magia-sombras',
      name: 'Magia das Sombras',
      source: 'xge',
      summary:
        'Energia do Sombral que concede Visão no Escuro 36 m, magia Escuridão atravessável, resistência à morte e o Cão do Mau Agouro.',
      features: [
        {
          id: 'fei-ms-3-eyes',
          level: 3,
          name: 'Olhos da Escuridão e Força da Sepultura',
          description:
            'Olhos da Escuridão: Visão no Escuro com alcance de 36 m. Você aprende a magia Escuridão (não conta no limite conhecido) e pode conjurá-la gastando 2 Pontos de Feitiçaria ou um espaço de magia; se conjurada com Pontos de Feitiçaria, você enxerga através da escuridão criada.\n\nForça da Sepultura: Quando dano reduzi-lo a 0 PV (exceto dano Radiante ou acerto crítico), faça salvaguarda de Carisma (CD 5 + dano sofrido). Em sucesso, você fica com 1 PV. Após ter sucesso, recuperável em Descanso Longo.\n\nNota D&D 2024: Características legadas de níveis 1–3 entram juntas no nível 3.',
        },
        {
          id: 'fei-ms-6',
          level: 6,
          name: 'Cão do Mau Agouro',
          description:
            'Como Ação Bônus, gaste 3 Pontos de Feitiçaria para invocar um cão espectral contra uma criatura que possa ver a até 36 m. Ele usa o bloco de Lobo Terrível (mas Médio e Monstruosidade), surge com PV Temporários iguais à metade do seu nível de Feiticeiro a até 9 m do alvo, atravessa criaturas/objetos como terreno difícil (sofre 5 Energético se terminar dentro de objeto), sempre sabe a localização do alvo e só ataca/provoca oportunidade contra ele. Enquanto estiver a até 1,5 m do alvo, o alvo tem Desvantagem em salvaguardas contra suas magias. Dura 5 min ou até o cão ou o alvo caírem a 0 PV.',
        },
        {
          id: 'fei-ms-14',
          level: 14,
          name: 'Caminhar nas Sombras',
          description:
            'Quando estiver em Meia-Luz ou Escuridão, use uma Ação Bônus para se teleportar até 36 m para um espaço desocupado que possa ver que também esteja em Meia-Luz ou Escuridão.',
        },
        {
          id: 'fei-ms-18',
          level: 18,
          name: 'Forma Umbral',
          description:
            'Como Ação Bônus, gaste 6 Pontos de Feitiçaria por 1 minuto (ou até ficar Incapacitado, morrer ou dispensar como Ação Bônus): você tem Resistência a todos os danos exceto Energético e Radiante e pode atravessar criaturas/objetos como terreno difícil (sofre 5 Energético se terminar dentro de objeto).',
        },
      ],
    },
    {
      id: 'xge-feiticaria-tempestade',
      name: 'Feitiçaria da Tempestade',
      source: 'xge',
      summary:
        'Magia do ar elemental com idioma Primordial, rajadas de voo ao conjurar, explosões elétricas/trovejantes e domínio climático.',
      features: [
        {
          id: 'fei-ft-3-magic',
          level: 3,
          name: 'Orador dos Ventos e Magia Tempestuosa',
          description:
            'Orador dos Ventos: Você fala, lê e escreve Primordial (entende e é entendido pelos dialetos Aquan, Auran, Ignan e Terran).\n\nMagia Tempestuosa: Como Ação Bônus imediatamente antes ou depois de conjurar uma magia de 1º círculo ou superior, você voa até 3 m sem provocar Ataques de Oportunidade.\n\nNota D&D 2024: Características legadas de níveis 1–3 entram juntas no nível 3.',
        },
        {
          id: 'fei-ft-6',
          level: 6,
          name: 'Coração da Tempestade e Guia da Tempestade',
          description:
            'Coração da Tempestade: Resistência a dano Elétrico e Trovejante. Além disso, sempre que começar a conjurar uma magia de 1º círculo ou superior que cause dano Elétrico ou Trovejante, criaturas à sua escolha a até 3 m sofrem dano Elétrico ou Trovejante igual à metade do seu nível de Feiticeiro.\n\nGuia da Tempestade: Se estiver chovendo, use uma ação para parar a chuva em esfera de 6 m centrada em você (encerra como Ação Bônus). Se estiver ventando, use Ação Bônus a cada rodada para escolher a direção do vento em esfera de 30 m até o fim do próximo turno.',
        },
        {
          id: 'fei-ft-14',
          level: 14,
          name: 'Fúria da Tempestade',
          description:
            'Quando for atingido por um ataque corpo a corpo, use sua Reação para causar dano Elétrico igual ao seu nível de Feiticeiro ao atacante. Ele também deve passar em salvaguarda de Força contra sua CD de magia ou é empurrado até 6 m em linha reta para longe de você.',
        },
        {
          id: 'fei-ft-18',
          level: 18,
          name: 'Alma do Vento',
          description:
            'Você adquire Imunidade a dano Elétrico e Trovejante e Deslocamento de Voo mágico de 18 m. Como uma ação, pode reduzir seu Deslocamento de Voo para 9 m por 1 hora para conceder Deslocamento de Voo mágico de 9 m por 1 hora a até (3 + modificador de Carisma) criaturas a até 9 m. Recuperável após Descanso Curto ou Longo.',
        },
      ],
    },
  ],
  bruxo: [
    {
      id: 'scag-imortal',
      name: 'O Imortal',
      source: 'scag',
      summary:
        'Pacto com uma entidade que desafiou a morte — concede resistência contra mortos-vivos, cura ao resistir à queda, longevidade sobrenatural e regeneração vital.',
      features: [
        {
          id: 'bru-imo-3-spells',
          level: 3,
          name: 'Magias do Imortal',
          description:
            'As magias abaixo são adicionadas à lista de magias de Bruxo para você e passam a estar disponíveis para preparo quando você atingir o nível de espaço de magia correspondente:\n• 1º círculo: Vitalidade Vazia, Raio Nauseante\n• 2º círculo: Cegueira/Surdez, Silêncio\n• 3º círculo: Simular Morte, Falar com Mortos\n• 4º círculo: Aura de Vida, Proteção Contra a Morte\n• 5º círculo: Contágio, Lendas e Histórias',
        },
        {
          id: 'bru-imo-3-dead',
          level: 3,
          name: 'Entre os Mortos',
          description:
            'Você aprende o truque Acudir os Moribundos, que conta como um truque de Bruxo para você e não entra no seu limite de truques conhecidos. Você também tem Vantagem em salvaguardas contra doenças.\n\nAlém disso, mortos-vivos têm dificuldade em feri-lo. Se um morto-vivo o escolher como alvo direto de um ataque ou magia prejudicial, essa criatura deve fazer uma salvaguarda de Sabedoria contra sua CD de magia (um morto-vivo não precisa fazer essa salvaguarda se o efeito incluir mais de uma criatura, como em uma área). Se falhar, a criatura deve escolher outro alvo ou perder o ataque ou magia. Em caso de sucesso, a criatura fica imune a este efeito por 24 horas. Ela também fica imune por 24 horas se você a atacar ou incluí-la em uma magia prejudicial.\n\nNota D&D 2024: Características legadas de níveis 1–3 entram juntas no nível 3.',
        },
        {
          id: 'bru-imo-6',
          level: 6,
          name: 'Desafiar a Morte',
          description:
            'Você pode conceder a si mesmo vitalidade ao enganar a morte ou ajudar alguém a fazê-lo. Você recupera Pontos de Vida iguais a 1d8 + seu modificador de Constituição quando obtiver sucesso em uma salvaguarda contra a morte ou quando estabilizar uma criatura com Acudir os Moribundos.\n\nDepois de usar esta característica, você não pode usá-la novamente até terminar um Descanso Longo.',
        },
        {
          id: 'bru-imo-10',
          level: 10,
          name: 'Natureza Imortal',
          description:
            'Você pode prender a respiração indefinidamente e não precisa de comida, água ou sono, embora ainda precise descansar para reduzir Exaustão e ainda se beneficie de Descansos Curtos e Longos.\n\nAlém disso, você envelhece mais devagar: para cada 10 anos que passam, seu corpo envelhece apenas 1 ano, e você é imune aos efeitos de envelhecimento mágico.',
        },
        {
          id: 'bru-imo-14',
          level: 14,
          name: 'Vida Indestrutível',
          description:
            'No seu turno, você pode usar uma Ação Bônus para recuperar Pontos de Vida iguais a 1d8 + seu nível de Bruxo. Além disso, se você segurar uma parte decepada do seu corpo no lugar ao usar esta característica, a parte se reconecta.\n\nDepois de usar esta característica, você não pode usá-la novamente até terminar um Descanso Curto ou Longo.',
        },
      ],
    },
    {
      id: 'xge-lamina-amaldicoada',
      name: 'Lâmina Amaldiçoada',
      source: 'xge',
      summary:
        'Pacto com uma força sombria do Pendor das Sombras que forja armas sencientes — une combate marcial com Carisma, maldição implacável e espectro servil.',
      features: [
        {
          id: 'bru-lam-3-spells',
          level: 3,
          name: 'Magias da Lâmina Amaldiçoada',
          description:
            'As magias abaixo são adicionadas à lista de magias de Bruxo para você:\n• 1º círculo: Escudo Arcano, Destruição Colérica\n• 2º círculo: Turvar, Destruição Radiante\n• 3º círculo: Piscar, Arma Elemental\n• 4º círculo: Assassino Fantasmagórico, Destruição Atordoante\n• 5º círculo: Destruição Banidora, Cone de Frio',
        },
        {
          id: 'bru-lam-3-curse',
          level: 3,
          name: 'Maldição da Lâmina Amaldiçoada',
          description:
            'Como uma Ação Bônus, escolha uma criatura que você possa ver a até 9 m. O alvo fica amaldiçoado por 1 minuto (encerra antes se o alvo morrer, você morrer ou você ficar Incapacitado). Enquanto amaldiçoado, você recebe os benefícios abaixo:\n• Você ganha um bônus nas jogadas de dano contra o alvo amaldiçoado igual ao seu Bônus de Proficiência.\n• Qualquer jogada de ataque que você fizer contra o alvo amaldiçoado obtém Acerto Crítico com 19 ou 20 no d20.\n• Se o alvo amaldiçoado morrer, você recupera Pontos de Vida iguais ao seu nível de Bruxo + seu modificador de Carisma (mínimo de 1 PV).\n\nVocê não pode usar esta característica novamente até terminar um Descanso Curto ou Longo.\n\nNota D&D 2024: Características legadas de níveis 1–3 entram juntas no nível 3.',
        },
        {
          id: 'bru-lam-3-warrior',
          level: 3,
          name: 'Guerreiro da Lâmina',
          description:
            'Você adquire proficiência com armaduras médias, escudos e armas marciais.\n\nA influência do seu patrono também permite canalizar misticamente sua vontade em uma arma específica. Sempre que terminar um Descanso Longo, você pode tocar uma arma com a qual seja proficiente e que não possua a propriedade Duas Mãos. Ao atacar com essa arma, você pode usar seu modificador de Carisma, em vez de Força ou Destreza, nas jogadas de ataque e de dano. Esse benefício dura até você terminar um Descanso Longo. Se mais tarde receber a invocação Pacto da Lâmina, este benefício se estende a toda arma de pacto que você conjurar com ela, independentemente do tipo da arma.',
        },
        {
          id: 'bru-lam-6',
          level: 6,
          name: 'Espectro Amaldiçoado',
          description:
            'Você pode amaldiçoar a alma de uma pessoa que você abate, ligando-a temporariamente ao seu serviço. Quando você mata um Humanoide, pode erguer o espírito dele do cadáver como um Espectro (usa o bloco de Espectro). Quando o espectro aparece, ele ganha Pontos de Vida Temporários iguais à metade do seu nível de Bruxo. Role iniciativa para o espectro, que tem seus próprios turnos. Ele obedece às suas ordens verbais e ganha um bônus especial nas jogadas de ataque igual ao seu modificador de Carisma (mínimo de +0).\n\nO espectro permanece ao seu serviço até o final do seu próximo Descanso Longo, quando então desaparece para o além. Depois de ligar um espectro com esta característica, você não pode usá-la novamente até terminar um Descanso Longo.',
        },
        {
          id: 'bru-lam-10',
          level: 10,
          name: 'Armadura das Maldições',
          description:
            'Sua maldição se torna ainda mais poderosa. Se o alvo amaldiçoado pela sua Maldição da Lâmina Amaldiçoada o acertar com uma jogada de ataque, você pode usar sua Reação para rolar 1d6. Em um resultado de 4 ou mais, o ataque erra, independentemente da jogada de ataque.',
        },
        {
          id: 'bru-lam-14',
          level: 14,
          name: 'Mestre das Maldições',
          description:
            'Você pode espalhar sua Maldição da Lâmina Amaldiçoada de uma criatura abatida para outra. Quando a criatura amaldiçoada pela sua Maldição da Lâmina Amaldiçoada morrer, você pode aplicar a maldição a uma criatura diferente que você possa ver a até 9 m, desde que não esteja Incapacitado. Quando aplicar a maldição dessa forma, você não recupera Pontos de Vida pela morte da criatura anterior.',
        },
      ],
    },
    {
      id: 'tce-insondavel',
      name: 'O Insondável',
      source: 'tce',
      summary:
        'Pacto com uma entidade das profundezas oceânicas ou do Plano Elemental da Água — invoca tentáculos espectrais, domínio aquático e viagem abissal.',
      features: [
        {
          id: 'bru-ins-3-spells',
          level: 3,
          name: 'Magias do Insondável',
          description:
            'As magias abaixo são adicionadas à lista de magias de Bruxo para você:\n• 1º círculo: Criar ou Destruir Água, Onda Trovejante\n• 2º círculo: Lufada de Vento, Silêncio\n• 3º círculo: Relâmpago, Nevasca\n• 4º círculo: Controlar Água, Invocar Elemental (apenas água)\n• 5º círculo: Mão de Bigby (aparência de tentáculo), Cone de Frio',
        },
        {
          id: 'bru-ins-3-tentacle',
          level: 3,
          name: 'Tentáculo das Profundezas',
          description:
            'Você pode invocar magicamente um tentáculo espectral que ataca seus inimigos. Como uma Ação Bônus, você cria um tentáculo de 3 m de comprimento em um ponto que possa ver a até 18 m. O tentáculo dura 1 minuto ou até você usar esta característica para criar outro.\n\nAo criar o tentáculo, você pode fazer um ataque mágico corpo a corpo contra uma criatura a até 3 m dele. Se acertar, o alvo sofre 1d8 de dano Gélido e seu deslocamento é reduzido em 3 m até o início do seu próximo turno. No 10º nível de Bruxo, o dano aumenta para 2d8.\n\nComo uma Ação Bônus no seu turno, você pode mover o tentáculo até 9 m e repetir o ataque. Você pode invocar o tentáculo um número de vezes igual ao seu Bônus de Proficiência, recuperando todos os usos ao terminar um Descanso Longo.\n\nNota D&D 2024: Características legadas de níveis 1–3 entram juntas no nível 3.',
        },
        {
          id: 'bru-ins-3-gift',
          level: 3,
          name: 'Dádiva do Mar',
          description:
            'Você ganha Deslocamento de Natação de 12 m e pode respirar debaixo d’água.',
        },
        {
          id: 'bru-ins-6',
          level: 6,
          name: 'Alma Oceânica e Espiral Guardiã',
          description:
            'Alma Oceânica: Você ganha Resistência a dano Gélido. Além disso, quando estiver completamente submerso, qualquer criatura que também esteja completamente submersa pode compreender sua fala, e você pode compreender a dela.\n\nEspiral Guardiã: Seu Tentáculo das Profundezas pode defender você e os outros. Quando você ou uma criatura que possa ver sofrer dano enquanto estiver a até 3 m do tentáculo, você pode usar sua Reação para escolher uma dessas criaturas e reduzir o dano sofrido por ela em 1d8. No 10º nível de Bruxo, o dano reduzido aumenta para 2d8.',
        },
        {
          id: 'bru-ins-10',
          level: 10,
          name: 'Tentáculos Agarradores',
          description:
            'Você aprende a magia Tentáculos Negros de Evard. Ela conta como uma magia de Bruxo para você, mas não entra no seu limite de magias conhecidas. Você também pode conjurá-la uma vez sem gastar um espaço de magia e recupera a capacidade de fazê-lo ao terminar um Descanso Longo.\n\nSempre que conjurar esta magia, a magia do seu patrono o fortalece, concedendo-lhe um número de Pontos de Vida Temporários igual ao seu nível de Bruxo. Além disso, sofrer dano não pode quebrar sua Concentração nessa magia.',
        },
        {
          id: 'bru-ins-14',
          level: 14,
          name: 'Mergulho Insondável',
          description:
            'Você pode abrir magicamente conduítes temporários para destinos aquáticos. Como uma ação, você pode teleportar a si mesmo e até cinco outras criaturas voluntárias que possa ver a até 9 m. Em meio a um redemoinho de tentáculos, todos desaparecem e reaparecem a até 1,5 km em um corpo d’água que você já tenha visto (ou um lago ou poça dentro de 9 m dele), cada um em um espaço desocupado a até 9 m dos demais.\n\nDepois de usar esta característica, você não pode usá-la novamente até terminar um Descanso Curto ou Longo.',
        },
      ],
    },
    {
      id: 'tce-genio',
      name: 'O Gênio',
      source: 'tce',
      summary:
        'Pacto com um gênio nobre (Dao, Djinni, Efreeti ou Marid) — concede um recipiente extradimensional, poder elemental, voo, refúgio do grupo e Desejo Limitado.',
      features: [
        {
          id: 'bru-gen-3-spells',
          level: 3,
          name: 'Magias do Gênio',
          description:
            'Escolha o tipo do seu patrono gênio: Dao (terra), Djinni (ar), Efreeti (fogo) ou Marid (água). As magias abaixo são adicionadas à sua lista de Bruxo:\n• Comuns: 1º Detectar o Bem e o Mal; 2º Força Espectral; 3º Criar Comida e Água; 4º Assassino Fantasmagórico; 5º Criação; 9º Desejo.\n• Dao (Terra): 1º Santuário; 2º Crescer Espinhos; 3º Mesclar-se às Rochas; 4º Moldar Rochas; 5º Muralha de Pedra.\n• Djinni (Ar): 1º Onda Trovejante; 2º Lufada de Vento; 3º Muralha de Vento; 4º Invisibilidade Maior; 5º Similaridade.\n• Efreeti (Fogo): 1º Mãos Flamejantes; 2º Raio Ardente; 3º Bola de Fogo; 4º Escudo Ardente; 5º Coluna de Chamas.\n• Marid (Água): 1º Névoa Obscurecente; 2º Turvar; 3º Nevasca; 4º Controlar Água; 5º Cone de Frio.',
        },
        {
          id: 'bru-gen-3-vessel',
          level: 3,
          name: 'Recipiente do Gênio',
          description:
            'Seu patrono lhe presenteia com um recipiente mágico (objeto Miúdo que serve como Foco de Conjuração, como lâmpada a óleo, urna, anel com compartimento, garrafa rolhada, estatueta oca ou lanterna ornamentada). Enquanto tocar o recipiente, você pode usar:\n• Refúgio Engarrafado: Como uma ação, você desaparece magicamente e entra no recipiente, cujo interior é um espaço extradimensional cilíndrico de 6 m de raio por 6 m de altura, mobiliado com almofadas e mesas baixas em temperatura agradável. Você pode ouvir a área ao redor como se estivesse no espaço do recipiente e permanecer lá por até (2 × Bônus de Proficiência) horas. Você sai mais cedo como Ação Bônus, se morrer ou se o recipiente for destruído (reaparecendo no espaço desocupado mais próximo). Após sair, não pode entrar novamente até terminar um Descanso Longo.\n• Ira do Gênio: Uma vez em cada um dos seus turnos, quando acertar uma jogada de ataque, você pode causar dano extra igual ao seu Bônus de Proficiência. O tipo depende do patrono: Contundente (Dao), Trovejante (Djinni), Ígneo (Efreeti) ou Gélido (Marid).\n\nO recipiente tem CA igual à sua CD de magia e PV iguais ao seu nível de Bruxo + Bônus de Proficiência, sendo imune a Venenoso e Psíquico. Se perdido ou destruído, você pode realizar uma cerimônia de 1 hora para receber um substituto (o antigo se desfaz em pó).\n\nNota D&D 2024: Características legadas de níveis 1–3 entram juntas no nível 3.',
        },
        {
          id: 'bru-gen-6',
          level: 6,
          name: 'Dádiva Elemental',
          description:
            'Você adquire Resistência a um tipo de dano conforme seu patrono: Contundente (Dao), Trovejante (Djinni), Ígneo (Efreeti) ou Gélido (Marid).\n\nAlém disso, como uma Ação Bônus, você pode conceder a si mesmo Deslocamento de Voo de 9 m por 10 minutos, durante os quais pode pairar. Você pode usar esta Ação Bônus um número de vezes igual ao seu Bônus de Proficiência, recuperando todos os usos ao terminar um Descanso Longo.',
        },
        {
          id: 'bru-gen-10',
          level: 10,
          name: 'Recipiente Santuário',
          description:
            'Quando você entrar no seu Recipiente do Gênio via Refúgio Engarrafado, pode escolher até cinco criaturas voluntárias que possa ver a até 9 m, e elas são trazidas para o recipiente com você. Como uma Ação Bônus, você pode expulsar qualquer número de criaturas do recipiente, e todas são ejetadas se você sair ou se o recipiente for destruído.\n\nAlém disso, qualquer criatura (incluindo você) que permanecer no recipiente por pelo menos 10 minutos ganha o benefício de terminar um Descanso Curto, e qualquer criatura pode adicionar seu Bônus de Proficiência aos PV recuperados ao gastar Dados de Vida durante esse Descanso Curto.',
        },
        {
          id: 'bru-gen-14',
          level: 14,
          name: 'Desejo Limitado',
          description:
            'Você roga ao seu patrono que lhe conceda um pequeno desejo. Como uma ação, você pode pronunciar seu desejo ao Recipiente do Gênio, solicitando o efeito de uma magia de 6º círculo ou inferior com Tempo de Conjuração de 1 ação. A magia pode ser de qualquer lista de classe e você não precisa atender aos requisitos dela (inclusive Componentes caros); ela simplesmente surte efeito como parte desta ação.\n\nDepois de usar esta característica, você não pode usá-la novamente até terminar 1d4 Descansos Longos.',
        },
      ],
    },
  ],
  mago: [
    {
      id: 'xge-magia-guerra',
      name: 'Magia de Guerra',
      source: 'xge',
      summary:
        'Disciplina arcana que mistura Evocação e Abjuração para combate — melhora iniciativa, deflexão arcana, sobrecarga ofensiva e magia durável.',
      features: [
        {
          id: 'mag-mg-3-deflect',
          level: 3,
          name: 'Deflexão Arcana e Sagacidade Tática',
          description:
            'Deflexão Arcana: Quando for atingido por um ataque ou falhar em uma salvaguarda, você pode usar sua Reação para ganhar um bônus de +2 na sua CA contra aquele ataque ou um bônus de +4 naquela salvaguarda. Ao usar esta característica, você não pode conjurar magias além de truques até o final do seu próximo turno.\n\nSagacidade Tática: Você pode adicionar seu modificador de Inteligência (mínimo de +1) às suas jogadas de Iniciativa.\n\nNota D&D 2024: Características legadas de níveis 2–3 entram juntas no nível 3.',
        },
        {
          id: 'mag-mg-6',
          level: 6,
          name: 'Sobrecarga de Poder',
          description:
            'Você armazena energia mágica em si mesmo para potencializar suas magias ofensivas. Você pode acumular um número máximo de sobrecargas de poder igual ao seu modificador de Inteligência (mínimo de 1). Sempre que terminar um Descanso Longo, seu total é redefinido para 1. Quando encerrar uma magia com sucesso usando Dissipar Magia ou Contramagia, você ganha 1 sobrecarga.\n\nUma vez por turno, quando causar dano a uma criatura ou objeto com uma magia de Mago, você pode gastar uma sobrecarga para causar dano Energético adicional a um alvo igual à metade do seu nível de Mago.',
        },
        {
          id: 'mag-mg-10',
          level: 10,
          name: 'Magia Durável',
          description:
            'Enquanto você mantiver Concentração em uma magia, você ganha um bônus de +2 na sua CA e em todas as salvaguardas.',
        },
        {
          id: 'mag-mg-14',
          level: 14,
          name: 'Manto Defletor',
          description:
            'Quando você usar sua Deflexão Arcana, você pode fazer com que energia mágica irrompa de você. Até três criaturas à sua escolha que você possa ver a até 18 m sofrem cada uma dano Energético igual à metade do seu nível de Mago.',
        },
      ],
    },
    {
      id: 'tce-cantar-laminas',
      name: 'Cantar das Lâminas',
      source: 'tce',
      summary:
        'Tradição élfica de esgrima arcana — combina armadura leve, a postura Canção da Lâmina, Ataque Extra com truque, proteção por espaços de magia e bônus de Inteligência no dano.',
      features: [
        {
          id: 'mag-cl-3-song',
          level: 3,
          name: 'Treino em Guerra e Canção e Canção da Lâmina',
          description:
            'Treino em Guerra e Canção: Você adquire proficiência com armaduras leves, com um tipo de arma corpo a corpo de uma mão à sua escolha e na perícia Atuação.\n\nCanção da Lâmina: Você pode invocar uma magia élfica chamada Canção da Lâmina, desde que não esteja usando armadura média ou pesada nem escudo. Como uma Ação Bônus, você inicia a Canção da Lâmina por 1 minuto (termina cedo se ficar Incapacitado, vestir armadura média/pesada ou escudo, usar duas mãos para atacar com uma arma ou encerrá-la sem ação). Enquanto ativa:\n• Você ganha bônus na CA igual ao seu modificador de Inteligência (mínimo de +1).\n• Seu deslocamento aumenta em 3 m.\n• Você tem Vantagem em testes de Destreza (Acrobacia).\n• Você ganha bônus em salvaguardas de Constituição para manter Concentração igual ao seu modificador de Inteligência (mínimo de +1).\n\nVocê pode usar esta característica um número de vezes igual ao seu Bônus de Proficiência, recuperando todos os usos após um Descanso Longo.\n\nNota D&D 2024: Características legadas de níveis 2–3 entram juntas no nível 3.',
        },
        {
          id: 'mag-cl-6',
          level: 6,
          name: 'Ataque Extra',
          description:
            'Você pode atacar duas vezes, em vez de uma, sempre que realizar a ação Atacar no seu turno. Além disso, você pode conjurar um dos seus truques no lugar de um desses ataques.',
        },
        {
          id: 'mag-cl-10',
          level: 10,
          name: 'Canção de Defesa',
          description:
            'Enquanto sua Canção da Lâmina estiver ativa, quando você sofrer dano, pode usar sua Reação e gastar um espaço de magia para reduzir esse dano em um valor igual a cinco vezes o círculo do espaço de magia gasto.',
        },
        {
          id: 'mag-cl-14',
          level: 14,
          name: 'Canção de Vitória',
          description:
            'Você pode adicionar seu modificador de Inteligência (mínimo de +1) ao dano dos seus ataques com arma corpo a corpo enquanto sua Canção da Lâmina estiver ativa.',
        },
      ],
    },
    {
      id: 'tce-ordem-escribas',
      name: 'Ordem dos Escribas',
      source: 'tce',
      summary:
        'Eruditos cujo grimório desperta em consciência — cópia instantânea de magias, troca de tipo de dano, mente manifestada para conjuração à distância e pergaminhos mestres.',
      features: [
        {
          id: 'mag-oe-3-quill',
          level: 3,
          name: 'Pena do Mago e Grimório Desperto',
          description:
            'Pena do Mago: Como uma Ação Bônus, você pode criar magicamente uma pena Miúda na sua mão livre. Ela não precisa de tinta (cria tinta na cor desejada), reduz para apenas 2 minutos por círculo o tempo necessário para copiar uma magia para o grimório, e pode apagar tudo o que ela escreveu a até 1,5 m ao acenar com ela. A pena desaparece se você criar outra ou morrer.\n\nGrimório Desperto: Seu grimório ganha uma mente própria e concede os seguintes benefícios enquanto você o segurar:\n• Você pode usá-lo como Foco de Conjuração para suas magias de Mago.\n• Quando conjurar uma magia de Mago com espaço de magia, você pode substituir temporariamente o tipo de dano dela por um tipo que apareça em outra magia do seu grimório do mesmo círculo (que será usada como referência arcana).\n• Quando conjurar uma magia de Mago como Ritual, você pode usar o tempo normal de conjuração dela em vez de adicionar 10 minutos. Após usar este benefício, você não pode fazê-lo novamente até terminar um Descanso Longo.\n\nSe necessário, você pode substituir o grimório durante um Descanso Curto usando sua Pena do Mago para inscrever símbolos arcanos em um livro em branco ou mágico, transferindo a mente desperta e as magias (o livro anterior tem suas páginas em branco).\n\nNota D&D 2024: Características legadas de níveis 2–3 entram juntas no nível 3.',
        },
        {
          id: 'mag-oe-6',
          level: 6,
          name: 'Mente Manifestada',
          description:
            'Como uma Ação Bônus enquanto segura seu Grimório Desperto, você pode fazer a mente dele se manifestar como um objeto espectral Miúdo em um espaço desocupado a até 18 m. Ele é intangível, não ocupa espaço e emite Meia-Luz em 3 m. A mente tem Visão no Escuro de 18 m e compartilha o que vê e ouve com você telepaticamente.\n\nComo uma Ação Bônus, você pode mover a mente espectral até 9 m para um espaço desocupado que possa ver. Ela pode passar por criaturas, mas não por objetos. Ela deixa de se manifestar se ficar a mais de 90 m de você, se alguém conjurar Dissipar Magia contra ela, se o grimório for destruído, se você morrer ou se a dispensar como Ação Bônus.\n\nSempre que você conjurar uma magia de Mago no seu turno, pode conjurá-la como se estivesse no espaço da mente espectral, usando os sentidos dela. Você pode fazer isso um número de vezes por dia igual ao seu Bônus de Proficiência, recuperando todos os usos ao terminar um Descanso Longo. Uma vez invocada, a mente não pode ser manifestada novamente até terminar um Descanso Longo, a menos que você gaste um espaço de magia de qualquer círculo.',
        },
        {
          id: 'mag-oe-10',
          level: 10,
          name: 'Mestre Escriba',
          description:
            'Sempre que terminar um Descanso Longo, você pode criar um Pergaminho Mágico ao tocar sua Pena do Mago em um papel ou pergaminho em branco e copiar para ele uma magia do seu Grimório Desperto. A magia escolhida deve ser de 1º ou 2º círculo e ter Tempo de Conjuração de 1 ação.\n\nQuando você conjurar a magia a partir desse pergaminho, ela é conjurada como se fosse de um círculo superior ao normal (2º para magias de 1º, 3º para magias de 2º). Somente você pode ler e usar esse pergaminho; ele se torna ilegível quando você terminar outro Descanso Longo.\n\nVocê também é adepto na confecção de Pergaminhos Mágicos: o custo em ouro e o tempo necessários para criar um Pergaminho Mágico são reduzidos pela metade.',
        },
        {
          id: 'mag-oe-14',
          level: 14,
          name: 'Uno com a Palavra',
          description:
            'Sua conexão com seu Grimório Desperto se tornou tão profunda que sua alma está ligada a ele. Enquanto segura o grimório, você tem Vantagem em todos os testes de Inteligência (Arcanismo).\n\nAlém disso, se você sofrer dano enquanto a mente do seu Grimório Desperto estiver manifestada, pode usar sua Reação para dispensar a mente e evitar todo aquele dano. Em vez de você sofrer dano, o grimório absorve a força mágica e 3d6 círculos de magia são temporariamente apagados aleatoriamente do grimório (se não houver magias suficientes, você sofre 1d6 de dano Energético por círculo restante). Você não pode conjurar as magias apagadas, mesmo com pergaminhos ou itens mágicos. Cada magia apagada retorna ao grimório após 1d6 Descansos Longos. Depois de usar esta Reação, você não pode usá-la novamente até terminar um Descanso Longo.',
        },
      ],
    },
  ],
};
