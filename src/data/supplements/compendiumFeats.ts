import { Feat } from '../../types/dnd2024';

/**
 * Talentos extras legados (TCE e XGE) do Character Creation Compendium (2024+).
 * Tradução integral para PT-BR, medidas em metros e compatíveis com o filtro opcional de fontes legadas.
 */
export const COMPENDIUM_EXTRA_FEATS: Feat[] = [
  // === Tasha's Cauldron of Everything (TCE) ===
  {
    id: 'tce-iniciado-artifice',
    name: 'Iniciado em Artífice',
    category: 'Geral',
    source: 'tce',
    sourceStatus: 'doc',
    summary:
      'Aprende 1 truque e 1 magia de 1º círculo de Artífice (Inteligência, 1× grátis/Descanso Longo) e ganha proficiência em uma Ferramenta de Artesão que serve como foco de conjuração.',
    benefits: [
      'Você aprende um truque à sua escolha da lista de magias de Artífice e aprende uma magia de 1º círculo à sua escolha dessa lista. Inteligência é seu atributo de conjuração para essas magias.',
      'Você pode conjurar a magia de 1º círculo deste talento sem gastar um espaço de magia e deve terminar um Descanso Longo antes de poder conjurá-la dessa forma novamente. Você também pode conjurar essa magia usando quaisquer espaços de magia que possua.',
      'Você ganha proficiência com um tipo de Ferramenta de Artesão à sua escolha e pode usar esse tipo de ferramenta como Foco de Conjuração para qualquer magia que conjurar usando Inteligência como atributo de conjuração.',
    ],
  },
  {
    id: 'tce-adepto-mistico',
    name: 'Adepto Místico',
    category: 'Geral',
    source: 'tce',
    sourceStatus: 'doc',
    prerequisiteText: 'Característica Conjuração ou Magia de Pacto',
    summary:
      'Aprende uma Invocação Mística da classe Bruxo (substituível ao subir de nível).',
    benefits: [
      'Estudando sabedoria oculta, você desbloqueou poder místico em si mesmo: você aprende uma opção de Invocação Mística à sua escolha da classe Bruxo.',
      'Se a invocação possuir qualquer pré-requisito, você só pode escolhê-la se for um Bruxo que cumpra esse pré-requisito.',
      'Sempre que ganhar um nível, você pode substituir essa invocação por outra da classe Bruxo.',
    ],
  },
  {
    id: 'tce-iniciado-combate',
    name: 'Iniciado em Combate',
    category: 'Geral',
    source: 'tce',
    sourceStatus: 'doc',
    prerequisiteText: 'Proficiência com uma arma marcial',
    summary:
      'Aprende uma opção de Estilo de Luta da classe Guerreiro (diferente das que já possui, substituível em níveis de Aumento no Valor de Atributo).',
    benefits: [
      'Seu treinamento marcial o ajudou a desenvolver um estilo de luta específico. Como resultado, você aprende uma opção de Estilo de Luta à sua escolha da classe Guerreiro. Se você já possuir um estilo, o escolhido deve ser diferente.',
      'Sempre que atingir um nível que conceda a característica Aumento no Valor de Atributo, você pode substituir o Estilo de Luta deste talento por outro da classe Guerreiro que ainda não possua.',
    ],
  },
  {
    id: 'tce-atirador-fogo',
    name: 'Atirador de Fogo',
    category: 'Geral',
    source: 'tce',
    sourceStatus: 'doc',
    summary:
      '+1 em Destreza (máx. 20), proficiência com armas de fogo, ignora a propriedade Recarga e não tem Desvantagem à distância a 1,5 m de inimigos.',
    benefits: [
      'Aumente seu valor de Destreza em 1, até o máximo de 20.',
      'Você ganha proficiência com armas de fogo.',
      'Você ignora a propriedade Recarga de armas de fogo.',
      'Estar a até 1,5 m de uma criatura hostil não impõe Desvantagem nas suas jogadas de ataque à distância.',
    ],
  },
  {
    id: 'tce-adepto-metamagia',
    name: 'Adepto em Metamagia',
    category: 'Geral',
    source: 'tce',
    sourceStatus: 'doc',
    prerequisiteText: 'Característica Conjuração ou Magia de Pacto',
    summary:
      'Aprende 2 opções de Metamagia de Feiticeiro e ganha 2 Pontos de Feitiçaria exclusivos para Metamagia (Descanso Longo).',
    benefits: [
      'Você aprende duas opções de Metamagia à sua escolha da classe Feiticeiro. Você pode usar apenas uma opção de Metamagia em uma magia quando a conjurar, a menos que a opção diga o contrário. Sempre que atingir um nível que conceda a característica Aumento no Valor de Atributo, você pode substituir uma dessas opções de Metamagia por outra da classe Feiticeiro.',
      'Você ganha 2 Pontos de Feitiçaria para gastar em Metamagia (esses pontos se somam a quaisquer Pontos de Feitiçaria que você possua de outra fonte, mas só podem ser gastos em Metamagia). Você recupera todos os Pontos de Feitiçaria gastos ao terminar um Descanso Longo.',
    ],
  },

  // === Xanathar's Guide to Everything (XGE) — Talentos Raciais ===
  {
    id: 'xge-sorte-abundante',
    name: 'Sorte Abundante',
    category: 'Geral',
    source: 'xge',
    sourceStatus: 'doc',
    prerequisiteText: 'Pequenino (Halfling)',
    summary:
      'Como Reação, permite que um aliado a até 9 m que tirou 1 no d20 role novamente o dado (bloqueia seu traço Sorte até o fim do próximo turno).',
    benefits: [
      'Quando um aliado que você possa ver a até 9 m rolar um 1 no d20 em uma jogada de ataque, teste de atributo ou salvaguarda, você pode usar sua Reação para permitir que o aliado role o dado novamente. O aliado deve usar a nova rolagem.',
      'Quando você usar esta habilidade, não pode usar seu traço de espécie Sorte até o final do seu próximo turno.',
    ],
  },
  {
    id: 'xge-temor-draconico',
    name: 'Temor Dracônico',
    category: 'Geral',
    source: 'xge',
    sourceStatus: 'doc',
    prerequisiteText: 'Draconato',
    summary:
      '+1 em Força, Constituição ou Carisma (máx. 20) e pode gastar um uso de Arma de Sopro para rugir e amedrontar inimigos a até 9 m.',
    benefits: [
      'Aumente seu valor de Força, Constituição ou Carisma em 1, até o máximo de 20.',
      'Em vez de exalar energia destrutiva, você pode gastar um uso do seu traço Arma de Sopro para rugir, forçando cada criatura à sua escolha a até 9 m de você a fazer uma salvaguarda de Sabedoria (CD 8 + seu Bônus de Proficiência + seu modificador de Carisma). Um alvo passa automaticamente se não puder ouvi-lo ou vê-lo. Em caso de falha, o alvo fica Amedrontado por 1 minuto. Se o alvo Amedrontado sofrer qualquer dano, pode repetir a salvaguarda, encerrando o efeito sobre si em caso de sucesso.',
    ],
  },
  {
    id: 'xge-couro-draconico',
    name: 'Couro Dracônico',
    category: 'Geral',
    source: 'xge',
    sourceStatus: 'doc',
    prerequisiteText: 'Draconato',
    summary:
      '+1 em Força, Constituição ou Carisma (máx. 20), CA 13 + Destreza sem armadura (permite escudo) e garras retráteis de 1d4 + Força Cortante.',
    benefits: [
      'Aumente seu valor de Força, Constituição ou Carisma em 1, até o máximo de 20.',
      'Suas escamas se endurecem. Enquanto não estiver vestindo armadura, você pode calcular sua CA como 13 + seu modificador de Destreza. Você pode usar um escudo e ainda receber este benefício.',
      'Você desenvolve garras retráteis na ponta dos dedos (estender ou retrair não exige ação). As garras são armas naturais que você pode usar para realizar Ataques Desarmados. Se acertar, elas causam dano Cortante igual a 1d4 + seu modificador de Força, em vez do dano Contundente normal.',
    ],
  },
  {
    id: 'xge-alta-magia-drow',
    name: 'Alta Magia Drow',
    category: 'Geral',
    source: 'xge',
    sourceStatus: 'doc',
    prerequisiteText: 'Elfo (Drow)',
    summary:
      'Aprende Detectar Magia (à vontade), Levitação e Dissipar Magia (1× grátis cada/Descanso Longo) usando Carisma.',
    benefits: [
      'Você aprende a magia Detectar Magia e pode conjurá-la à vontade, sem gastar um espaço de magia.',
      'Você também aprende Levitação e Dissipar Magia, podendo conjurar cada uma uma vez sem gastar um espaço de magia. Você recupera a capacidade de conjurar essas duas magias dessa forma ao terminar um Descanso Longo.',
      'Carisma é seu atributo de conjuração para todas as três magias.',
    ],
  },
  {
    id: 'xge-fortitude-ana',
    name: 'Fortitude Anã',
    category: 'Geral',
    source: 'xge',
    sourceStatus: 'doc',
    prerequisiteText: 'Anão',
    summary:
      '+1 em Constituição (máx. 20) e, ao usar a ação Esquivar em combate, pode gastar 1 Dado de Vida para se curar.',
    benefits: [
      'Aumente seu valor de Constituição em 1, até o máximo de 20.',
      'Sempre que realizar a ação Esquivar em combate, você pode gastar um Dado de Vida para se curar. Role o dado, adicione seu modificador de Constituição e recupere Pontos de Vida iguais ao total (mínimo de 1).',
    ],
  },
  {
    id: 'xge-precisao-elfica',
    name: 'Precisão Élfica',
    category: 'Geral',
    source: 'xge',
    sourceStatus: 'doc',
    prerequisiteText: 'Elfo (ou Meio-Elfo legado)',
    summary:
      '+1 em Destreza, Inteligência, Sabedoria ou Carisma (máx. 20) e permite rerrolar 1 dos dados quando tiver Vantagem com esses atributos.',
    benefits: [
      'Aumente seu valor de Destreza, Inteligência, Sabedoria ou Carisma em 1, até o máximo de 20.',
      'Sempre que você tiver Vantagem em uma jogada de ataque usando Destreza, Inteligência, Sabedoria ou Carisma, você pode rolar novamente um dos dados uma vez.',
    ],
  },
  {
    id: 'xge-desvanecer',
    name: 'Desvanecer',
    category: 'Geral',
    source: 'xge',
    sourceStatus: 'doc',
    prerequisiteText: 'Gnomo',
    summary:
      '+1 em Destreza ou Inteligência (máx. 20) e, ao sofrer dano, pode usar Reação para ficar Invisível até o fim do próximo turno (Descanso Curto ou Longo).',
    benefits: [
      'Aumente seu valor de Destreza ou Inteligência em 1, até o máximo de 20.',
      'Imediatamente após sofrer dano, você pode usar uma Reação para ficar magicamente Invisível até o final do seu próximo turno ou até atacar, causar dano ou forçar alguém a fazer uma salvaguarda. Depois de usar esta habilidade, não pode usá-la novamente até terminar um Descanso Curto ou Longo.',
    ],
  },
  {
    id: 'xge-teleporte-feerico',
    name: 'Teleporte Feérico',
    category: 'Geral',
    source: 'xge',
    sourceStatus: 'doc',
    prerequisiteText: 'Alto Elfo',
    summary:
      '+1 em Inteligência ou Carisma (máx. 20), aprende idioma Silvestre e Passo Nebuloso (1× grátis/Descanso Curto ou Longo, Inteligência).',
    benefits: [
      'Aumente seu valor de Inteligência ou Carisma em 1, até o máximo de 20.',
      'Você aprende a falar, ler e escrever Silvestre.',
      'Você aprende a magia Passo Nebuloso e pode conjurá-la uma vez sem gastar um espaço de magia. Você recupera a capacidade de conjurá-la dessa forma ao terminar um Descanso Curto ou Longo. Inteligência é seu atributo de conjuração para esta magia.',
    ],
  },
  {
    id: 'xge-chamas-flegetonte',
    name: 'Chamas de Flegetonte',
    category: 'Geral',
    source: 'xge',
    sourceStatus: 'doc',
    prerequisiteText: 'Tiferino',
    summary:
      '+1 em Inteligência ou Carisma (máx. 20), rerrola resultados 1 em dano Ígneo de magias e envolve-se em chamas protetoras (1d4 Ígneo a atacantes corpo a corpo).',
    benefits: [
      'Aumente seu valor de Inteligência ou Carisma em 1, até o máximo de 20.',
      'Quando rolar dano Ígneo para uma magia que conjurar, você pode rolar novamente qualquer resultado 1 nos dados de dano Ígneo, mas deve usar a nova rolagem, mesmo que seja outro 1.',
      'Sempre que conjurar uma magia que cause dano Ígneo, você pode fazer com que chamas o envolvam até o final do seu próximo turno. As chamas não ferem você nem seus pertences e emitem Luz Plena em 9 m e Meia-Luz por mais 9 m. Enquanto as chamas estiverem presentes, qualquer criatura a até 1,5 m de você que o acerte com um ataque corpo a corpo sofre 1d4 de dano Ígneo.',
    ],
  },
  {
    id: 'xge-constituicao-infernal',
    name: 'Constituição Infernal',
    category: 'Geral',
    source: 'xge',
    sourceStatus: 'doc',
    prerequisiteText: 'Tiferino',
    summary:
      '+1 em Constituição (máx. 20), Resistência a dano Gélido e Venenoso e Vantagem em salvaguardas contra Venenoso/Envenenado.',
    benefits: [
      'Aumente seu valor de Constituição em 1, até o máximo de 20.',
      'Você tem Resistência a dano Gélido e a dano Venenoso.',
      'Você tem Vantagem em salvaguardas contra ficar Envenenado.',
    ],
  },
  {
    id: 'xge-furia-orc',
    name: 'Fúria Órquica',
    category: 'Geral',
    source: 'xge',
    sourceStatus: 'doc',
    prerequisiteText: 'Orc (ou Meio-Orc legado)',
    summary:
      '+1 em Força ou Constituição (máx. 20), adiciona 1 dado extra de dano da arma (Descanso Curto ou Longo) e faz 1 ataque de arma como Reação ao ativar Resistência Implacável.',
    benefits: [
      'Aumente seu valor de Força ou Constituição em 1, até o máximo de 20.',
      'Quando acertar um ataque usando uma arma simples ou marcial, você pode rolar um dos dados de dano da arma uma vez adicional e somá-lo como dano extra do tipo da arma. Depois de usar esta habilidade, não pode usá-la novamente até terminar um Descanso Curto ou Longo.',
      'Imediatamente após usar seu traço Resistência Implacável, você pode usar sua Reação para realizar um ataque com arma.',
    ],
  },
  {
    id: 'xge-prodigio',
    name: 'Prodígio',
    category: 'Geral',
    source: 'xge',
    sourceStatus: 'doc',
    prerequisiteText: 'Humano (ou Meio-Elfo / Meio-Orc legado)',
    summary:
      'Ganha 1 proficiência em perícia, 1 em ferramenta, 1 idioma e Especialização em 1 perícia na qual já seja proficiente.',
    benefits: [
      'Você ganha proficiência em uma perícia à sua escolha, proficiência em uma ferramenta à sua escolha e fluência em um idioma à sua escolha.',
      'Escolha uma perícia na qual você tenha proficiência. Você ganha Especialização nessa perícia, o que significa que seu Bônus de Proficiência é dobrado para qualquer teste de atributo feito com ela. A perícia escolhida não pode já estar se beneficiando de outra característica que dobre seu Bônus de Proficiência.',
    ],
  },
  {
    id: 'xge-segunda-chance',
    name: 'Segunda Chance',
    category: 'Geral',
    source: 'xge',
    sourceStatus: 'doc',
    prerequisiteText: 'Pequenino (Halfling)',
    summary:
      '+1 em Destreza, Constituição ou Carisma (máx. 20) e, como Reação ao ser atingido, força o atacante a rerrolar o ataque (1× por combate ou Descanso Curto/Longo).',
    benefits: [
      'Aumente seu valor de Destreza, Constituição ou Carisma em 1, até o máximo de 20.',
      'Quando uma criatura que você possa ver o acertar com uma jogada de ataque, você pode usar sua Reação para forçá-la a rolar novamente. Depois de usar esta habilidade, não pode usá-la novamente até rolar Iniciativa no início de um combate ou terminar um Descanso Curto ou Longo.',
    ],
  },
  {
    id: 'xge-agilidade-atarracada',
    name: 'Agilidade Atarracada',
    category: 'Geral',
    source: 'xge',
    sourceStatus: 'doc',
    prerequisiteText: 'Anão ou espécie de tamanho Pequeno',
    summary:
      '+1 em Força ou Destreza (máx. 20), +1,5 m de deslocamento, proficiência em Acrobacia ou Atletismo e Vantagem para escapar de agarrões.',
    benefits: [
      'Aumente seu valor de Força ou Destreza em 1, até o máximo de 20.',
      'Seu deslocamento de caminhada aumenta em 1,5 m.',
      'Você ganha proficiência na perícia Acrobacia ou Atletismo (à sua escolha).',
      'Você tem Vantagem em qualquer teste de Força (Atletismo) ou Destreza (Acrobacia) feito para escapar da condição Agarrado.',
    ],
  },
  {
    id: 'xge-magia-elfo-silvestre',
    name: 'Magia do Elfo Silvestre',
    category: 'Geral',
    source: 'xge',
    sourceStatus: 'doc',
    prerequisiteText: 'Elfo da Floresta',
    summary:
      'Aprende 1 truque de Druida, Passos Longos e Passo Sem Rastro (1× grátis cada/Descanso Longo) usando Sabedoria.',
    benefits: [
      'Você aprende um truque de Druida à sua escolha.',
      'Você também aprende as magias Passos Longos e Passo Sem Rastro, podendo conjurar cada uma uma vez sem gastar um espaço de magia. Você recupera a capacidade de conjurar essas duas magias dessa forma ao terminar um Descanso Longo.',
      'Sabedoria é seu atributo de conjuração para todas as três magias.',
    ],
  },
];
