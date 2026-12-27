import { Subclass } from '../../types/dnd2024';

/**
 * As 8 Subclasses oficiais de Forgotten Realms: Heroes of Faerûn (2025, D&D 2024 — badge `FR 25`).
 * Transpostas e traduzidas integralmente para PT-BR (sem omissões ou resumos, medidas no sistema métrico).
 */
export const FR_2025_SUBCLASSES_BY_CLASS: Record<string, Subclass[]> = {
  bardo: [
    {
      id: 'fr25-colegio-lua',
      name: 'Colégio da Lua',
      source: 'fr-2025',
      summary:
        'Bardo treinado pelos druidas das Ilhas Moonshae que canaliza a magia feérica e dos poços lunares para curar e se teleportar.',
      features: [
        {
          id: 'fr25-bar-lua-3-insp',
          level: 3,
          name: 'Inspiração da Lua',
          description:
            'O poder primordial e mutável da lua flui por você, concedendo os seguintes benefícios:\n\n• Eclipse Inspirado: Ao usar uma Ação Bônus para conceder um dado de Inspiração Bárdica a uma criatura, você pode ficar Invisível e se teleportar até 9 m para um espaço desocupado que possa ver como parte dessa Ação Bônus. A invisibilidade dura até o início do seu próximo turno e termina antecipadamente se você fizer uma jogada de ataque, causar dano ou conjurar uma magia.\n• Vitalidade Lunar: Uma vez por turno, ao restaurar Pontos de Vida de uma criatura com uma magia, você pode gastar um dado de Inspiração Bárdica e aumentar a cura em um valor igual à rolagem desse dado. O deslocamento da criatura também aumenta em 3 m até o fim do próximo turno dela.',
        },
        {
          id: 'fr25-bar-lua-3-lore',
          level: 3,
          name: 'Conhecimento Primordial',
          description:
            'Você aprende o idioma Druídico e um truque à sua escolha da lista de magias de Druida. Ele conta como magia de Bardo para você, mas não entra no limite de truques conhecidos. Sempre que ganhar um nível de Bardo, pode trocar esse truque por outro truque de Druida.\n\nAlém disso, escolha uma das seguintes perícias para receber proficiência: Adestrar Animais, Intuição, Medicina, Natureza, Percepção ou Sobrevivência.',
        },
        {
          id: 'fr25-bar-lua-6',
          level: 6,
          name: 'Bênção do Luar',
          description:
            'Você tem sempre a magia Raio Lunar preparada. Ao conjurar Raio Lunar, pode modificá-la para brilhar suavemente enquanto durar: você emite Meia-Luz em 1,5 m e, sempre que uma criatura falhar na salvaguarda contra esse Raio Lunar, outra criatura à sua escolha visível a até 18 m de você recupera 2d4 Pontos de Vida.\n\nDepois de usar esta característica para modificar um Raio Lunar, não pode usá-la novamente até terminar um Descanso Longo.',
        },
        {
          id: 'fr25-bar-lua-14',
          level: 14,
          name: 'Esplendor do Crepúsculo',
          description:
            'Você é infundido pelo poder da lua, aprimorando sua Inspiração da Lua das seguintes formas:\n\n• Sombra da Lua Nova: Ao usar Eclipse Inspirado, a criatura que recebeu o dado de Inspiração Bárdica também pode ficar Invisível e usar imediatamente uma Reação para se teleportar até 9 m para um espaço desocupado visível. Ela permanece Invisível até o início do próximo turno dela.\n• Vibrância da Lua Cheia: Ao usar Vitalidade Lunar, você pode rolar 1d6 e usar o resultado no lugar de gastar um dado de Inspiração Bárdica.',
        },
      ],
    },
  ],
  clerigo: [
    {
      id: 'fr25-dominio-conhecimento',
      name: 'Domínio do Conhecimento',
      source: 'fr-2025',
      summary:
        'Clérigo dedicado a Oghma, Mystra, Gond ou Selûne que conjura magias de Adivinhação via Canalizar Divindade e alcança onisciência.',
      features: [
        {
          id: 'fr25-cle-con-3-bencao',
          level: 3,
          name: 'Bênçãos do Conhecimento',
          description:
            'Você recebe proficiência em um tipo de Ferramenta de Artesão à sua escolha e em duas das seguintes perícias: Arcanismo, História, Natureza ou Religião. Você tem Especialização nessas duas perícias.',
        },
        {
          id: 'fr25-cle-con-3-spells',
          level: 3,
          name: 'Magias do Domínio do Conhecimento',
          description:
            'Você tem sempre preparadas as seguintes magias ao atingir os níveis de Clérigo indicados (asterisco indica escola de Adivinhação):\n\n• Nível 3: Comando, Compreender Idiomas*, Detectar Magia*, Detectar Pensamentos*, Identificação*, Espigão Mental*\n• Nível 5: Dissipar Magia, Dificultar Detecção, Idiomas*\n• Nível 7: Olho Arcano*, Banimento, Confusão\n• Nível 9: Conhecimento Lendário*, Vidência*, Estática Sináptica',
        },
        {
          id: 'fr25-cle-con-3-mente',
          level: 3,
          name: 'Magia Mental',
          description:
            'Como uma Ação, você pode gastar um uso de Canalizar Divindade para manifestar seu conhecimento mágico. Escolha uma magia da escola de Adivinhação da tabela de Magias do Domínio do Conhecimento que tenha preparada. Como parte dessa ação, você a conjura sem gastar espaço de magia nem precisar de componentes materiais.',
        },
        {
          id: 'fr25-cle-con-6',
          level: 6,
          name: 'Mente Desimpedida',
          description:
            'Você recebe telepatia com alcance de 18 m. Ao usá-la, pode contatar simultaneamente um número de criaturas igual ao seu modificador de Sabedoria (mínimo 1).\n\nAlém disso, você recebe proficiência em salvaguardas de Inteligência. Se já tiver essa proficiência, escolhe outra salvaguarda na qual ainda não seja proficiente.',
        },
        {
          id: 'fr25-cle-con-17',
          level: 17,
          name: 'Presciência Divina',
          description:
            'Como uma Ação Bônus, você expande magicamente sua mente para o futuro. Por 1 hora, tem Vantagem em todos os Testes de D20.\n\nDepois de usar esta característica, não pode usá-la novamente até terminar um Descanso Longo, a menos que gaste um espaço de magia de 6º círculo ou superior para restaurá-la (nenhuma ação necessária).',
        },
      ],
    },
  ],
  guerreiro: [
    {
      id: 'fr25-banneret',
      name: 'Estandarte (Banneret)',
      source: 'fr-2025',
      summary:
        'Guerreiro cavaleiro e líder inspirador que cura, concede vantagem e coordena reações de aliados no campo de batalha.',
      features: [
        {
          id: 'fr25-gue-ban-3-env',
          level: 3,
          name: 'Enviado Cavalheiresco',
          description:
            'Você sabe se portar com graça como um nobre embaixador e recebe os seguintes benefícios:\n\n• Compreensão: Você pode conjurar Compreender Idiomas, mas apenas como Ritual. Carisma é seu atributo de conjuração.\n• Poliglota: Você aprende um idioma adicional (das tabelas do Livro do Jogador ou de Faerûn). Ao terminar um Descanso Longo, pode trocá-lo por outro idioma que tenha ouvido, visto em sinais ou lido nas últimas 24 horas.\n• Eloquência: Você recebe proficiência em uma das seguintes perícias: Intuição, Intimidação, Atuação ou Persuasão.',
        },
        {
          id: 'fr25-gue-ban-3-rec',
          level: 3,
          name: 'Recuperação em Grupo',
          description:
            'Ao usar seu Retomar o Fôlego para recuperar Pontos de Vida, você pode escolher um número de aliados em uma Emanação de 9 m originada em você, até o seu modificador de Carisma (mínimo 1). Cada aliado escolhido recupera Pontos de Vida iguais a 1d4 + seu nível de Guerreiro.\n\nDepois de usar esta habilidade, não pode usá-la novamente até terminar um Descanso Curto ou Longo.',
        },
        {
          id: 'fr25-gue-ban-7',
          level: 7,
          name: 'Táticas de Equipe',
          description:
            'Quando você usa Recuperação em Grupo, cada aliado escolhido tem Vantagem em Testes de D20 até o início do próximo turno dele.',
        },
        {
          id: 'fr25-gue-ban-10',
          level: 10,
          name: 'Surto Inspirador',
          description:
            'Quando você usa Surto de Ação, pode escolher aliados em uma Emanação de 9 m originada em você, até o seu modificador de Carisma (mínimo 1). Cada um desses aliados pode imediatamente usar uma Reação para escolher uma das opções:\n\n• Atacar: O aliado faz um ataque com uma arma ou um Ataque Desarmado.\n• Mover: O aliado se move até metade do seu Deslocamento sem provocar Ataques de Oportunidade.',
        },
        {
          id: 'fr25-gue-ban-15',
          level: 15,
          name: 'Resiliência Compartilhada',
          description:
            'Quando um aliado visível a até 18 m de você falhar em uma salvaguarda, você pode usar uma Reação para gastar um uso de Indomável. O aliado repete imediatamente a salvaguarda com um bônus igual ao seu nível de Guerreiro e deve usar o novo resultado.',
        },
        {
          id: 'fr25-gue-ban-18',
          level: 18,
          name: 'Comandante Inspirador',
          description:
            'Você recebe os seguintes benefícios:\n\n• Mobilização Reforçada: A área de efeito de Recuperação em Grupo e de Surto Inspirador passa a ser uma Emanação de 18 m.\n• Bravura Inabalável: Você tem Imunidade às condições Enfeitiçado e Amedrontado.',
        },
      ],
    },
  ],
  paladino: [
    {
      id: 'fr25-juramento-genios-nobres',
      name: 'Juramento dos Gênios Nobres',
      source: 'fr-2025',
      summary:
        'Paladino dos Planos Elementais que invoca o poder de dao, djinn, efreet e marids junto à Punição Divina e defesa sem armadura.',
      features: [
        {
          id: 'fr25-pal-gen-3-smite',
          level: 3,
          name: 'Punição Elemental',
          description:
            'Imediatamente após conjurar Punição Divina, você pode gastar um uso de Canalizar Divindade e invocar um dos seguintes efeitos:\n\n• Esmagamento do Dao: Terra se ergue ao redor do alvo da sua Punição Divina. O alvo fica Agarrado (CD de escape igual à sua CD de magia) e, enquanto Agarrado dessa forma, também fica Contido.\n• Fuga do Djinni: Você se teleporta para um espaço desocupado visível a até 9 m e assume uma forma semi-incorpórea até o fim do seu próximo turno. Nessa forma, tem Resistência a dano Contundente, Perfurante e Cortante, e Imunidade às condições Agarrado, Caído e Contido.\n• Fúria do Efreeti: O alvo da Punição Divina sofre 2d4 de dano de Fogo extra, e o fogo salta para outra criatura visível a até 9 m de você, causando 2d4 de dano de Fogo nela também.\n• Onda do Marid: O alvo da Punição Divina e cada criatura à sua escolha em uma Emanação de 3 m originada em você fazem salvaguarda de Força contra sua CD de magia. Em falha, são empurrados 4,5 m em linha reta para longe de você e caem Caídos.',
        },
        {
          id: 'fr25-pal-gen-3-spells',
          level: 3,
          name: 'Magias dos Gênios',
          description:
            'Você tem sempre preparadas as seguintes magias ao atingir os níveis de Paladino indicados:\n\n• Nível 3: Orbe Cromático, Elementalismo, Punição Trovejante\n• Nível 5: Reflexos, Força Fantasmagórica\n• Nível 9: Voar, Forma Gasosa\n• Nível 13: Conjurar Elementais Menores, Invocar Elemental\n• Nível 17: Punição Banidora, Contato Extraplanar',
        },
        {
          id: 'fr25-pal-gen-3-splendor',
          level: 3,
          name: 'Esplendor do Gênio',
          description:
            'Enquanto não estiver vestindo armadura, sua Classe de Armadura base é igual a 10 + modificador de Destreza + modificador de Carisma (pode usar Escudo normalmente).\n\nAlém disso, você recebe proficiência em uma das seguintes perícias: Acrobacia, Intimidação, Atuação ou Persuasão.',
        },
        {
          id: 'fr25-pal-gen-7',
          level: 7,
          name: 'Aura de Proteção Elemental',
          description:
            'Escolha um dos seguintes tipos de dano: Ácido, Gélido, Fogo, Elétrico ou Trovejante. Você e seus aliados têm Resistência a esse tipo de dano enquanto estiverem dentro da sua Aura de Proteção.\n\nNo início de cada um dos seus turnos, você pode trocar o tipo de dano afetado para outra das opções listadas (sem ação).',
        },
        {
          id: 'fr25-pal-gen-15',
          level: 15,
          name: 'Repreensão Elemental',
          description:
            'Quando for atingido por uma jogada de ataque, você pode usar uma Reação para reduzir o dano do ataque pela metade (arredondado para baixo) e forçar o atacante a fazer salvaguarda de Destreza contra sua CD de magia. Em falha, o atacante sofre dano igual a 2d10 + seu modificador de Carisma de um tipo à sua escolha entre Ácido, Gélido, Fogo, Elétrico ou Trovejante (metade em sucesso).\n\nVocê pode usar esta característica um número de vezes igual ao seu modificador de Carisma (mínimo 1), recuperando todos os usos em um Descanso Longo.',
        },
        {
          id: 'fr25-pal-gen-20',
          level: 20,
          name: 'Herdeiro Nobre',
          description:
            'Como uma Ação Bônus, você recebe os benefícios abaixo por 10 minutos (ou até encerrá-los sem ação):\n\n• Voo: Você tem Deslocamento de Voo de 18 m e pode pairar.\n• Desejo Menor: Quando você ou um aliado em sua Aura de Proteção falhar em um Teste de D20, pode usar uma Reação para transformar o resultado em sucesso.\n\nDepois de usar esta característica, não pode usá-la novamente até terminar um Descanso Longo, a menos que gaste um espaço de magia de 5º círculo (sem ação) para restaurá-la.',
        },
      ],
    },
  ],
  guardiao: [
    {
      id: 'fr25-andarilho-inverno',
      name: 'Andarilho do Inverno',
      source: 'fr-2025',
      summary:
        'Guardião implacável das terras geladas de Icewind Dale que ignora resistência a Gélido, congela presas e assume forma espectral de neve.',
      features: [
        {
          id: 'fr25-gua-inv-3-exp',
          level: 3,
          name: 'Explorador Gélido',
          description:
            'Você recebe os seguintes benefícios:\n\n• Frio Cortante: O dano de seus ataques com arma, magias de Guardião e características de Guardião ignora Resistência a dano Gélido.\n• Resistência à Geada: Você tem Resistência a dano Gélido.\n• Golpes Polares: Ao acertar uma criatura com ataque usando arma, você pode causar 1d4 de dano Gélido extra (uma vez por turno por alvo). No nível 11 de Guardião, esse dano extra aumenta para 1d6.',
        },
        {
          id: 'fr25-gua-inv-3-rime',
          level: 3,
          name: 'Geada do Caçador',
          description:
            'Ao conjurar Marca do Caçador, você recebe Pontos de Vida Temporários iguais a 1d10 + seu nível de Guardião.\n\nAlém disso, enquanto uma criatura estiver marcada pela sua Marca do Caçador, ela não pode usar a ação Desengajar.',
        },
        {
          id: 'fr25-gua-inv-3-spells',
          level: 3,
          name: 'Magias do Andarilho do Inverno',
          description:
            'Você tem sempre preparadas as seguintes magias ao atingir os níveis de Guardião indicados:\n\n• Nível 3: Faca de Gelo\n• Nível 5: Imobilizar Pessoa\n• Nível 9: Remover Maldição\n• Nível 13: Tempestade de Gelo\n• Nível 17: Cone de Frio',
        },
        {
          id: 'fr25-gua-inv-7',
          level: 7,
          name: 'Alma Fortalecedora',
          description:
            'Como uma Ação Mágica, escolha um número de criaturas visíveis igual ao seu modificador de Sabedoria (mínimo 1). Cada criatura escolhida recupera Pontos de Vida iguais a 1d10 + seu nível de Guardião e tem Vantagem em salvaguardas para evitar ou encerrar a condição Amedrontado por 1 hora.\n\nDepois de usar esta característica, não pode usá-la novamente até terminar um Descanso Longo.',
        },
        {
          id: 'fr25-gua-inv-11',
          level: 11,
          name: 'Retribuição Gelada',
          description:
            'Quando uma criatura acertá-lo com uma jogada de ataque, você pode usar uma Reação para forçá-la a fazer salvaguarda de Sabedoria contra sua CD de magia. Em falha, o alvo fica Atordoado até o fim do seu próximo turno e seu Deslocamento é reduzido a 0.\n\nVocê pode usar esta característica um número de vezes igual ao seu modificador de Sabedoria (mínimo 1), recuperando todos os usos em um Descanso Longo.',
        },
        {
          id: 'fr25-gua-inv-15',
          level: 15,
          name: 'Assombração Congelada',
          description:
            'Ao conjurar Marca do Caçador, você pode adotar uma forma fantasmagórica de neve enquanto a magia durar:\n\n• Alma Gelada: Você tem Imunidade a dano Gélido. Ao assumir a forma e no início de cada turno seguinte, cada criatura à sua escolha em uma Emanação de 4,5 m originada em você sofre 2d4 de dano Gélido.\n• Incorpóreo: Você tem Imunidade às condições Agarrado, Caído e Contido. Pode atravessar criaturas e objetos como terreno difícil, mas sofre 1d10 de dano Energético se terminar o turno dentro de um (ou é expelido se a forma acabar).\n\nUsável uma vez por Descanso Longo, a menos que gaste um espaço de magia de 4º círculo ou superior (sem ação) para restaurar.',
        },
      ],
    },
  ],
  ladino: [
    {
      id: 'fr25-herdeiro-tres',
      name: 'Herdeiro dos Três',
      source: 'fr-2025',
      summary:
        'Ladino vinculado aos Três Mortos (Bane, Bhaal ou Myrkul) que salta sobre inimigos feridos e aterroriza com Ataque Furtivo.',
      features: [
        {
          id: 'fr25-lad-tre-3-blood',
          level: 3,
          name: 'Sede de Sangue',
          description:
            'Quando um inimigo visível a até 9 m de você sofrer dano e não for morto instantaneamente, você pode usar uma Reação para se teleportar para um espaço desocupado visível a até 1,5 m dele e fazer um ataque corpo a corpo.\n\nVocê pode usar esta característica um número de vezes igual ao seu modificador de Inteligência (mínimo 1), recuperando todos os usos em um Descanso Longo.',
        },
        {
          id: 'fr25-lad-tre-3-all',
          level: 3,
          name: 'Lealdade Terrível',
          description:
            'Escolha um dos Três Mortos — você recebe Resistência ao tipo de dano indicado e um truque (Inteligência é o atributo de conjuração). Você pode trocar a escolha ao terminar um Descanso Longo:\n\n• Bane: Resistência a Psíquico | Truque: Ilusão Menor\n• Bhaal: Resistência a Veneno | Truque: Proteção contra Lâminas\n• Myrkul: Resistência a Necrótico | Truque: Toque Arrepiante',
        },
        {
          id: 'fr25-lad-tre-9',
          level: 9,
          name: 'Golpe Aterrorizante',
          description:
            'Você recebe a seguinte opção de Golpe Astuto:\n\n• Aterrorizar (Custo: 1d6): O alvo deve passar em salvaguarda de Sabedoria ou fica Amedrontado por 1 minuto. Enquanto estiver Amedrontado dessa forma, você tem Vantagem em jogadas de ataque contra ele. O alvo repete a salvaguarda no fim de cada turno.',
        },
        {
          id: 'fr25-lad-tre-13',
          level: 13,
          name: 'Aura de Malevolência',
          description:
            'Quando você usar o teleporte de Sede de Sangue, cada criatura à sua escolha a até 3 m do espaço de partida OU do espaço de destino sofre dano igual ao seu modificador de Inteligência. O tipo de dano é o mesmo da Resistência concedida pela sua Lealdade Terrível, e esse dano ignora Resistência.',
        },
        {
          id: 'fr25-lad-tre-17',
          level: 17,
          name: 'Terror Encarnado',
          description:
            'Você recebe os seguintes benefícios:\n\n• Degolador: Você recupera um uso gasto de Sede de Sangue ao terminar um Descanso Curto.\n• Intenção Assassina: Ao rolar os dados do seu Ataque Furtivo, você pode tratar qualquer resultado 1 ou 2 no dado como se fosse 3.',
        },
      ],
    },
  ],
  feiticeiro: [
    {
      id: 'fr25-feiticaria-fogo-magico',
      name: 'Feitiçaria de Fogo Mágico',
      source: 'fr-2025',
      summary:
        'Feiticeiro ligado diretamente à Trama que libera explosões de fogo mágico, absorve contramagias e voa com a Coroa de Fogo Mágico.',
      features: [
        {
          id: 'fr25-fei-fm-3-burst',
          level: 3,
          name: 'Explosão de Fogo Mágico',
          description:
            'Quando você gastar pelo menos 1 Ponto de Feitiçaria como parte de uma Ação Mágica ou Ação Bônus no seu turno, pode liberar um dos seguintes efeitos (apenas uma vez por turno):\n\n• Chamas Fortalecedoras: Você ou uma criatura visível a até 9 m recebe Pontos de Vida Temporários iguais a 1d4 + seu modificador de Carisma.\n• Fogo Radiante: Uma criatura visível a até 9 m sofre 1d4 de dano de Fogo ou Radiante (à sua escolha).',
        },
        {
          id: 'fr25-fei-fm-3-spells',
          level: 3,
          name: 'Magias de Fogo Mágico',
          description:
            'Você tem sempre preparadas as seguintes magias ao atingir os níveis de Feiticeiro indicados:\n\n• Nível 3: Curar Ferimentos, Raio Guiador, Restauração Menor, Raio Ardente\n• Nível 5: Aura de Vitalidade, Dissipar Magia\n• Nível 7: Escudo de Fogo, Muralha de Fogo\n• Nível 9: Restauração Maior, Golpe Flamejante',
        },
        {
          id: 'fr25-fei-fm-6',
          level: 6,
          name: 'Absorver Magias',
          description:
            'Você tem sempre a magia Contramagia preparada.\n\nAlém disso, sempre que um alvo falhar na salvaguarda contra uma Contramagia conjurada por você, você recupera 1d4 Pontos de Feitiçaria.',
        },
        {
          id: 'fr25-fei-fm-14',
          level: 14,
          name: 'Fogo Mágico Aprimorado',
          description:
            'Sua Explosão de Fogo Mágico melhora: adicione seu nível de Feiticeiro aos Pontos de Vida Temporários concedidos por Chamas Fortalecedoras, e o dano de Fogo Radiante aumenta para 1d8.',
        },
        {
          id: 'fr25-fei-fm-18',
          level: 18,
          name: 'Coroa de Fogo Mágico',
          description:
            'Ao usar Feitiçaria Inata, você pode alterá-la para se infundir de fogo mágico enquanto ela durar (usável uma vez por Descanso Longo, ou gastando 5 Pontos de Feitiçaria sem ação para restaurar):\n\n• Força Vital Ardente: Uma vez por turno, ao ser atingido por um ataque, pode gastar um número de Dados de Vida até o seu modificador de Carisma (mínimo 1), rolá-los e reduzir o dano recebido pelo total.\n• Voo: Você recebe Deslocamento de Voo de 18 m e pode pairar.\n• Evasão de Magias: Quando submetido a magia ou efeito mágico com salvaguarda para metade do dano, você não sofre dano em sucesso e apenas metade em falha (não funciona se estiver Incapacitado).',
        },
      ],
    },
  ],
  mago: [
    {
      id: 'fr25-lamina-cantante',
      name: 'Lâmina Cantante',
      source: 'fr-2025',
      summary:
        'Mago espadachim élfico que ativa a Canção da Lâmina, ataca com Inteligência, mistura truques com ataques e reduz dano com magia.',
      features: [
        {
          id: 'fr25-mag-lc-3-song',
          level: 3,
          name: 'Canção da Lâmina',
          description:
            'Como uma Ação Bônus (se não estiver vestindo armadura nem usando Escudo), você invoca a magia élfica Canção da Lâmina por 1 minuto (termina se ficar Incapacitado, vestir armadura/Escudo ou atacar com uma arma usando duas mãos; pode encerrar sem ação).\n\nUsável um número de vezes igual ao seu modificador de Inteligência (mínimo 1), recuperando todos os usos em um Descanso Longo e 1 uso ao usar Recuperação Arcana. Enquanto ativa:\n\n• Agilidade: Bônus na CA igual ao seu modificador de Inteligência (mínimo +1), deslocamento +3 m e Vantagem em testes de Destreza (Acrobacia).\n• Trabalho de Lâmina: Ao atacar com uma arma com a qual tenha proficiência, pode usar seu modificador de Inteligência em vez de Força ou Destreza nas jogadas de ataque e dano.\n• Foco: Ao fazer salvaguarda de Constituição para manter Concentração, some seu modificador de Inteligência ao total.',
        },
        {
          id: 'fr25-mag-lc-3-train',
          level: 3,
          name: 'Treino em Guerra e Canção',
          description:
            'Você recebe proficiência em todas as armas marciais corpo a corpo que não tenham as propriedades Duas Mãos ou Pesada. Você pode usar uma arma corpo a corpo com a qual tenha proficiência como Foco de Conjuração para suas magias de Mago.\n\nAlém disso, você recebe proficiência em uma das seguintes perícias: Acrobacia, Atletismo, Atuação ou Persuasão.',
        },
        {
          id: 'fr25-mag-lc-6',
          level: 6,
          name: 'Ataque Extra',
          description:
            'Você pode atacar duas vezes, em vez de uma, ao usar a ação Atacar no seu turno. Além disso, pode conjurar um dos seus truques de Mago com tempo de conjuração de 1 Ação no lugar de um desses ataques.',
        },
        {
          id: 'fr25-mag-lc-10',
          level: 10,
          name: 'Canção da Defesa',
          description:
            'Ao sofrer dano enquanto sua Canção da Lâmina estiver ativa, você pode usar uma Reação para gastar um espaço de magia e reduzir o dano recebido em um valor igual a 5 × o círculo do espaço gasto.',
        },
        {
          id: 'fr25-mag-lc-14',
          level: 14,
          name: 'Canção da Vitória',
          description:
            'Depois de conjurar uma magia com tempo de conjuração de 1 Ação, você pode fazer um ataque com arma como Ação Bônus.',
        },
      ],
    },
  ],
};
