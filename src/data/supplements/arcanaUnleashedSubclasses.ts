import { Subclass } from '../../types/dnd2024';

/**
 * Suplemento: Arcana Unleashed (2026) — 8 Subclasses completas traduzidas integralmente para PT-BR.
 * Todos os itens carregam `source: 'au-2026'` para exibição sutil do selo `AU 26`.
 */
export const AU_2026_SUBCLASSES_BY_CLASS: Record<string, Subclass[]> = {
  clerigo: [
    {
      id: 'au-dominio-arcano',
      name: 'Domínio Arcano',
      source: 'au-2026',
      summary:
        'Domínio divino que une a fé à Trama arcana, concedendo magias arcanas preparadas, alteração de magias via Canalizar Divindade e maestria em magias de Mago.',
      features: [
        {
          id: 'au-da-magias',
          name: 'Magias do Domínio Arcano',
          level: 3,
          description:
            'Sua conexão com este domínio divino garante que você tenha certas magias sempre prontas. Ao atingir um nível de Clérigo especificado abaixo, você passa a ter sempre preparadas as magias listadas. Nível 3: Detectar Magia, Mísseis Mágicos, Arma Mágica, Aura Mágica de Nystul. Nível 5: Contramagia, Dissipar Magia. Nível 7: Olho Arcano, Arca Secreta de Leomund. Nível 9: Mão de Bigby, Círculo de Teleporte.',
        },
        {
          id: 'au-da-modificar-magia',
          name: 'Modificar Magia',
          level: 3,
          description:
            'Você pode usar seu Canalizar Divindade para alterar suas magias enquanto as conjura. Ao conjurar uma magia, você pode gastar um uso do seu Canalizar Divindade e alterar a magia de uma das seguintes maneiras (sem precisar de ação). Magia Fortalecedora: um alvo da magia recebe um número de Pontos de Vida Temporários igual a 2d8 mais seu nível de Clérigo. Magia Tenaz: quando você conjura uma magia que obriga uma criatura a fazer uma salvaguarda e uma criatura que você possa ver obtém sucesso nessa salvaguarda, role 1d6 e subtraia o resultado da primeira salvaguarda do alvo contra o efeito da magia.',
        },
        {
          id: 'au-da-estudante-arcano',
          name: 'Estudante do Arcano',
          level: 3,
          description:
            'Você recebe os seguintes benefícios. Conhecimento Mágico: você ganha proficiência na perícia Arcanismo ou em uma perícia à sua escolha dentre as disponíveis para Clérigos no nível 1. Truques: você aprende dois truques de Mago à sua escolha. Sempre que ganhar um nível de Clérigo, você pode substituir um desses truques por outro truque de Mago.',
        },
        {
          id: 'au-da-recuperacao-dissipadora',
          name: 'Recuperação Dissipadora',
          level: 6,
          description:
            'Imediatamente após conjurar uma magia com um espaço de magia que restaure Pontos de Vida a uma criatura ou encerre uma condição em uma criatura, você pode conjurar Dissipar Magia como parte dessa ação, Ação Bônus ou Reação, e sem gastar um espaço de magia. Depois de usar esta característica, você não pode usá-la novamente até terminar um Descanso Curto ou Longo. Você também restaura seu uso desta característica gastando um uso de Canalizar Divindade (sem precisar de ação).',
        },
        {
          id: 'au-da-maestria-magica',
          name: 'Maestria Mágica',
          level: 17,
          description:
            'Você aprende quatro magias de Mago, uma de cada círculo: 6º, 7º, 8º e 9º. Você passa a ter essas magias sempre preparadas. Sempre que ganhar um nível de Clérigo, você pode substituir uma dessas magias por outra magia de Mago do mesmo círculo.',
        },
      ],
    },
  ],
  guerreiro: [
    {
      id: 'au-arqueiro-arcano',
      name: 'Arqueiro Arcano',
      source: 'au-2026',
      summary:
        'Aplica um método élfico único de arquearia que tece magia em munições encantadas para liberar efeitos sobrenaturais em combate e exploração.',
      features: [
        {
          id: 'au-aa-erudicao',
          name: 'Erudição do Arqueiro Arcano',
          level: 3,
          description:
            'Você aprende teoria mágica e segredos da natureza, recebendo os seguintes benefícios. Truque: você conhece o truque Druidismo ou Prestidigitação Arcana; Inteligência é seu atributo de conjuração para ele. Perícias: você ganha proficiência nas perícias Arcanismo e Natureza. Se já possuir uma dessas proficiências, você ganha proficiência em outra perícia à sua escolha dentre as disponíveis para Guerreiros no nível 1 (ou em duas perícias disponíveis para Guerreiros no nível 1 se já possuir ambas).',
        },
        {
          id: 'au-aa-disparo-arcano',
          name: 'Disparo Arcano',
          level: 3,
          description:
            'Você aprende a liberar efeitos mágicos especiais com seus disparos. Opções de Disparo Arcano: você aprende duas opções de Disparo Arcano à sua escolha dentre a lista desta subclasse. Você aprende uma opção adicional ao atingir os níveis de Guerreiro 7, 10, 15 e 18. Sempre que aprender uma nova opção, pode substituir uma opção que já conhece por outra. Usando o Disparo Arcano: uma vez por turno, ao fazer um ataque à distância usando uma arma com a propriedade Munição, você pode aplicar uma de suas opções de Disparo Arcano a esse ataque. Você decide usar a opção ao acertar uma criatura e causar dano a ela, salvo quando a opção não envolver jogada de ataque.\n\nVocê pode usar esta característica um número de vezes igual ao seu modificador de Inteligência (mínimo de uma vez) e recupera todos os usos gastos ao terminar um Descanso Curto ou Longo. Dado de Disparo Arcano: as opções se referem ao seu Dado de Disparo Arcano, que é um d6. Ele se torna d8 no nível 10, d10 no nível 15 e d12 no nível 18. Salvaguardas: se uma opção exigir salvaguarda, a CD é igual a 8 + seu modificador de Inteligência + seu Bônus de Proficiência.',
        },
        {
          id: 'au-aa-opcoes-disparo',
          name: 'Opções de Disparo Arcano',
          level: 3,
          description:
            'Disparo Banidor: sua munição confina temporariamente o alvo em um semiplano inofensivo. A criatura atingida sofre dano Psíquico adicional igual a uma rolagem do Dado de Disparo Arcano e deve passar em uma salvaguarda de Carisma ou é banida (condição Incapacitado e Deslocamento 0). Ao final do próximo turno dela, o alvo reaparece no espaço que deixou ou no espaço desocupado mais próximo. Disparo Cativante: a criatura atingida sofre dano Psíquico adicional igual a duas rolagens do Dado de Disparo Arcano e deve passar em uma salvaguarda de Sabedoria ou fica Enfeitiçada até o início do seu próximo turno, tratando você ou um aliado seu a até 9 m do alvo (à sua escolha) como encantador (termina se o encantador atacar, causar dano ou forçar salvaguarda). Disparo Explosivo: imediatamente após causar dano à criatura, o alvo e cada criatura em uma Emanação de 3 m originada no alvo sofrem dano de Energia igual a duas rolagens do Dado de Disparo Arcano. Disparo Enfraquecedor: a criatura atingida sofre dano Necrótico adicional igual a duas rolagens do Dado de Disparo Arcano e deve passar em uma salvaguarda de Constituição ou fica Envenenada até o final do próximo turno dela; enquanto Envenenada dessa forma, ao acertar um ataque, subtrai uma rolagem do Dado de Disparo Arcano do dano total. Disparo Agarrador: cria espinhos emaranhados; o alvo sofre dano Cortante adicional igual a uma rolagem do Dado de Disparo Arcano e deve passar em uma salvaguarda de Força ou fica Contido por 1 minuto ou até você usar esta opção novamente (ação de Força/Atletismo contra sua CD liberta o alvo). Disparo Perfurante: você não faz jogada de ataque; a munição dispara em uma Linha de 9 m de comprimento por 30 cm de largura originada em você, ignorando cobertura e atravessando objetos sólidos. Cada criatura na Linha faz uma salvaguarda de Destreza, sofrendo dano normal do ataque mais dano Perfurante adicional igual a duas rolagens do Dado de Disparo Arcano em caso de falha, ou metade do dano em caso de sucesso. Disparo Teleguiado: você não faz jogada de ataque; escolha uma criatura vista no último minuto. A munição contorna esquinas e ignora Meia Cobertura e Cobertura Três-Quartos. Se o alvo estiver dentro do alcance longo da arma, ele faz uma salvaguarda de Destreza: sofre dano como se atingido mais dano de Energia adicional igual a duas rolagens do Dado de Disparo Arcano e você descobre a localização atual dele em caso de falha, ou metade do dano apenas em caso de sucesso. Disparo Sombrio: a criatura atingida sofre dano Psíquico adicional igual a uma rolagem do Dado de Disparo Arcano e deve passar em uma salvaguarda de Sabedoria ou fica Cega até o final do próximo turno dela.',
        },
        {
          id: 'au-aa-tiro-curvo',
          name: 'Tiro Curvo',
          level: 7,
          description:
            'Você aprende a redirecionar um disparo errado para um novo alvo. Se você fizer uma jogada de ataque à distância com uma arma com a propriedade Munição e errar, pode fazer o disparo ricochetear em direção a um novo alvo como Ação Bônus imediatamente após errar. O novo alvo deve ser uma criatura que você possa ver dentro do alcance da arma e a até 18 m do alvo original do ataque. Faça uma jogada de ataque contra o novo alvo.',
        },
        {
          id: 'au-aa-municao-magica',
          name: 'Munição Mágica',
          level: 7,
          description:
            'Você aprende a imbuir sua munição com propriedades mágicas. Como uma ação Mágica, você pode imbuir uma munição não mágica com uma das propriedades abaixo e dispará-la contra uma superfície sólida visível dentro do alcance da arma. Quando atinge a superfície, o efeito se ativa e a munição fica presa durante a duração; você pode removê-la como ação Mágica para encerrar o efeito cedo. Quando o efeito termina, a munição é destruída. Depois de usar esta característica, não pode usá-la novamente até terminar um Descanso Curto ou Longo, ou gastar um uso de Retomar Fôlego (sem ação) para restaurar o uso. Munição Sombreadora: sombras mágicas preenchem uma Emanação de 4,5 m originada na munição por 1 minuto; chamas não mágicas se apagam e criaturas na Emanação sofrem penalidade de -5 em testes de Sabedoria (Percepção) e na Percepção Passiva. Munição Destrancadora: uma explosão mágica preenche uma Emanação de 4,5 m e emite uma batida audível a até 90 m; qualquer objeto na Emanação mantido fechado por fechadura não mágica, emperrado ou trancado se destranca (apenas uma fechadura se houver várias). Munição de Vinha: uma vinha de 36 m cresce da munição, permitindo que você e outras criaturas a escalem; ela murcha após 10 minutos.',
        },
        {
          id: 'au-aa-tiro-sempre-pronto',
          name: 'Disparo Sempre Pronto',
          level: 10,
          description:
            'Quando você rola Iniciativa, pode recuperar um uso gasto de Disparo Arcano.',
        },
        {
          id: 'au-aa-teletransporte-indomavel',
          name: 'Teletransporte Indomável',
          level: 15,
          description:
            'Sua maestria mágica permite escapar de situações perigosas. Quando você usa sua característica Indomável e obtém sucesso na salvaguarda, pode se teletransportar até 18 m para um espaço desocupado que possa ver.',
        },
        {
          id: 'au-aa-disparos-magistrais',
          name: 'Disparos Magistrais',
          level: 18,
          description:
            'Você emprega agilidade em sua pontaria. Quando uma criatura que você possa ver erra uma jogada de ataque contra você, você pode usar uma Reação para se mover até metade do seu Deslocamento para longe do atacante sem provocar Ataques de Oportunidade. Você pode então fazer uma jogada de ataque à distância contra o atacante como parte desta Reação se ele estiver dentro do alcance da arma.',
        },
      ],
    },
  ],
  monge: [
    {
      id: 'au-guerreiro-artes-misticas',
      name: 'Guerreiro das Artes Místicas',
      source: 'au-2026',
      summary:
        'Terço-conjurador de Monge que entrelaça magia de Feiticeiro (usando Sabedoria) com artes marciais e converte livremente Pontos de Foco e espaços de magia.',
      features: [
        {
          id: 'au-gam-conjuracao',
          name: 'Conjuração',
          level: 3,
          description:
            'Você aprende a conjurar magias usando a lista de Feiticeiro. Truques: você conhece dois truques de Feiticeiro à escolha (Proteção contra Lâminas e Trovoada recomendados); no nível 10 aprende um terceiro truque. Sempre que ganhar um nível de Monge, pode trocar um truque. Magias Preparadas de 1º+ círculo: começa escolhendo 3 magias de 1º círculo de Feiticeiro (Salto, Mísseis Mágicos e Escudo recomendadas) e pode trocar 1 magia sempre que ganhar nível de Monge. Tabela de progressão (Nível: Preparadas / Espaços 1º, 2º, 3º, 4º): Nv 3: 3 (2/—/—/—); Nv 4: 4 (3/—/—/—); Nv 5–6: 4 (3/—/—/—); Nv 7: 5 (4/2/—/—); Nv 8–9: 6 (4/2/—/—); Nv 10: 7 (4/3/—/—); Nv 11–12: 8 (4/3/—/—); Nv 13: 9 (4/3/2/—); Nv 14–15: 10 (4/3/2/—); Nv 16–18: 11 (4/3/3/—); Nv 19: 12 (4/3/3/1); Nv 20: 13 (4/3/3/1). Atributo de Conjuração: Sabedoria. Foco de Conjuração: Foco Arcano. Multiclasse: adicione um terço dos seus níveis de Monge (arredondado para baixo) para determinar espaços de magia disponíveis.',
        },
        {
          id: 'au-gam-estilo-mistico',
          name: 'Estilo de Luta Místico',
          level: 6,
          description:
            'Quando você realiza a ação Atacar no seu turno, pode substituir um Ataque Desarmado pela conjuração de um dos seus truques de Feiticeiro que tenha tempo de conjuração de uma ação.',
        },
        {
          id: 'au-gam-foco-mistico',
          name: 'Foco Místico',
          level: 6,
          description:
            'Você mantém seu poder mágico e foco marcial em equilíbrio perfeito. Convertendo Espaços de Magia em Pontos de Foco: você pode gastar um espaço de magia para recuperar um número de Pontos de Foco gastos igual ao nível do espaço (sem ação). Recuperando Espaços de Magia: ao terminar um Descanso Curto ou usar Metabolismo Estranho, você pode converter Pontos de Foco não gastos para recuperar um espaço de magia gasto (máximo 4º círculo): 1º círculo = 2 pontos (Nv. mín. 6); 2º círculo = 3 pontos (Nv. mín. 7); 3º círculo = 5 pontos (Nv. mín. 13); 4º círculo = 6 pontos (Nv. mín. 19).',
        },
        {
          id: 'au-gam-ataque-focado',
          name: 'Ataque Focado',
          level: 11,
          description:
            'Quando você usa seu Ataque Atordoante, independentemente de o alvo ter sucesso ou falhar na salvaguarda, ele tem Desvantagem em salvaguardas contra suas magias até o início do seu próximo turno.',
        },
        {
          id: 'au-gam-estilo-aprimorado',
          name: 'Estilo de Luta Místico Aprimorado',
          level: 17,
          description:
            'Quando você usa Rajada de Golpes, pode substituir dois dos Ataques Desarmados pela conjuração de uma de suas magias de Feiticeiro de 1º ou 2º círculo que tenha tempo de conjuração de uma ação, conjurando-a como parte da mesma Ação Bônus usada para ativar a Rajada de Golpes.',
        },
      ],
    },
  ],
  bruxo: [
    {
      id: 'au-patrono-vestigio',
      name: 'Patrono Vestígio',
      source: 'au-2026',
      summary:
        'Pacto com o remanescente de um deus esquecido, manifestado como um Companheiro Vestígio (Celestial, Ínfero ou Morto-Vivo) e concedendo magias de um domínio clerical.',
      features: [
        {
          id: 'au-pv-companheiro',
          name: 'Companheiro Vestígio',
          level: 3,
          description:
            'O vestígio se manifesta extraindo força do seu pacto. Ele usa o bloco de estatísticas do Companheiro Vestígio e é Celestial, Ínfero ou Morto-Vivo (escolha ao receber esta característica; pode mudar forma e tipo após cada Descanso Longo). Você define sua aparência sobrenatural. Ele é Amigável a você e seus aliados e desaparece se você morrer. Em combate, age durante seu turno: move-se e usa Reação por conta própria, mas só realiza a ação Esquivar a menos que você use uma Ação Bônus para comandá-lo (ou sacrifique um ataque na ação Atacar para comandá-lo a usar Golpe do Vestígio).\n\nSe você estiver Incapacitado, ele age por conta própria. Quando cai a 0 PV, desaparece; você pode gastar 1 minuto realizando uma cerimônia mágica para manifestá-lo novamente com PV máximos a até 1,5 m de você. Como ação Mágica, pode dispensá-lo temporariamente para uma dimensão de bolso ou trazê-lo de volta a até 9 m.',
        },
        {
          id: 'au-pv-bloco-companheiro',
          name: 'Bloco de Estatísticas: Companheiro Vestígio',
          level: 3,
          description:
            'Celestial, Ínfero ou Morto-Vivo Pequeno; Neutro. CA 13 + modificador de Carisma. Iniciativa +2 (12). PV 4 + 4 × seu nível de Bruxo (possui Dados de Vida [d6] iguais ao seu nível de Bruxo). Deslocamento 1,5 m, Voo 9 m (pairar). Atributos: FOR 1 (-5), DES 14 (+2), CON 10 (+0), INT 15 (+2), SAB 15 (+2), CAR 16 (+3). Resistências: Fogo (apenas Ínfero), Necrótico (apenas Morto-Vivo), Radiante (apenas Celestial). Imunidades: Enfeitiçado, Amedrontado, Caído. Sentidos: Percepção Passiva 12. Idiomas: fala os idiomas que você conhece. Vínculo do Pacto: adicione seu Bônus de Proficiência a qualquer teste de atributo ou salvaguarda do vestígio. Ação — Golpe do Vestígio: ataque corpo a corpo ou à distância (bônus igual ao seu modificador de ataque mágico), alcance 1,5 m ou 18 m. Acerto: 1d6 + 3 + seu modificador de Carisma de dano de Fogo (Ínfero), Necrótico (Morto-Vivo) ou Radiante (Celestial). Ação Bônus — Poder Divino (1/Dia): Invocação Amaldiçoada (Morto-Vivo): amaldiçoa uma criatura visível a até 9 m do vestígio por 1 minuto, dando Desvantagem em ataques contra você e o vestígio. Troca Infernal (Ínfero): se você e o vestígio estiverem a até 18 m um do outro, ambos se teletransportam trocando de lugar. Toque Curativo (Celestial): toca outra criatura, restaurando PV iguais a 2d8 + seu modificador de Carisma e encerrando uma condição (Cego, Surdo ou Envenenado).',
        },
        {
          id: 'au-pv-magias',
          name: 'Magias do Vestígio',
          level: 3,
          description:
            'A magia do seu Companheiro Vestígio garante que você sempre tenha certas magias prontas. Escolha um dos seguintes domínios de Clérigo: Vida, Luz, Enganação ou Guerra. As Magias de Domínio do domínio escolhido são magias de Bruxo para você e passam a ficar sempre preparadas ao atingir o nível de Bruxo correspondente na tabela do domínio.',
        },
        {
          id: 'au-pv-poder',
          name: 'Poder do Vestígio',
          level: 6,
          description:
            'Seu Companheiro Vestígio agora recupera o uso de Poder Divino sempre que você termina um Descanso Curto ou Longo ou quando usa sua característica Astúcia Mágica. Além disso, enquanto estiver a até 9 m do seu Companheiro Vestígio, você tem Resistência aos mesmos tipos de dano que o vestígio.',
        },
        {
          id: 'au-pv-recuperacao',
          name: 'Recuperação do Vestígio',
          level: 10,
          description:
            'Quando seu Companheiro Vestígio for reduzido a 0 Pontos de Vida, você pode usar uma Reação e gastar um espaço de magia de Magia de Pacto para, em vez disso, restaurar os Pontos de Vida dele para o máximo. O vestígio então se teletransporta para um espaço desocupado que você possa ver a até 9 m dele. Depois de usar esta característica, você não pode fazê-lo novamente até terminar um Descanso Longo.',
        },
        {
          id: 'au-pv-semblante-vida',
          name: 'Semblante de Vida',
          level: 14,
          description:
            'Dependendo do tipo do vestígio, você pode usar uma ação Mágica enquanto ele estiver a até 27 m de você para transformá-lo por 1 hora em um Espírito Celestial (Invocar Celestial), Espírito Ínfero (Convocar Ínfero) ou Espírito Morto-Vivo (Convocar Mortos-Vivos). As estatísticas dele são substituídas pelo bloco da magia conjurada em círculo igual à metade do seu nível de Bruxo (arredondado para baixo, máximo 9º), mas ele mantém sua personalidade, a Ação Bônus Poder Divino, seus PV e seus Dados de Vida. O vestígio ganha PV Temporários iguais aos PV da forma espiritual; eles desaparecem após 1 hora e a transformação termina cedo se não restarem PV Temporários. Uso: 1×/Descanso Longo.',
        },
      ],
    },
  ],
  mago: [
    {
      id: 'au-conjurador',
      name: 'Conjurador',
      source: 'au-2026',
      summary:
        'Especialista em magia de Invocação (Conjuração) que dobra o espaço com teletransportes táticos e fortalece ou duplica criaturas invocadas.',
      features: [
        {
          id: 'au-conj-transposicao-benigna',
          name: 'Transposição Benigna',
          level: 3,
          description:
            'Como Ação Bônus, você se teletransporta até 9 m para um espaço desocupado que possa ver. Alternativamente, pode escolher um espaço dentro do alcance ocupado por uma criatura Média ou menor; se ela for voluntária, ambos se teletransportam trocando de lugar. Você pode usar esta característica um número de vezes igual ao seu modificador de Inteligência (mínimo de uma vez), recuperando todos os usos gastos ao terminar um Descanso Longo.',
        },
        {
          id: 'au-conj-erudito',
          name: 'Erudito da Invocação',
          level: 3,
          description:
            'Escolha duas magias de Mago da escola de Invocação, cada uma de círculo não superior ao 2º, e adicione-as ao seu grimório gratuitamente. Além disso, sempre que ganhar acesso a um novo nível de espaços de magia nesta classe, você pode adicionar uma magia de Mago da escola de Invocação (de círculo que você tenha espaços) ao seu grimório gratuitamente.',
        },
        {
          id: 'au-conj-transposicao-distante',
          name: 'Transposição Distante',
          level: 6,
          description:
            'O alcance de sua Transposição Benigna aumenta para 18 m. Além disso, você pode restaurar um uso dela gastando um espaço de magia de 3º círculo ou superior (sem precisar de ação).',
        },
        {
          id: 'au-conj-invocacoes-duraveis',
          name: 'Invocações Duráveis',
          level: 6,
          description:
            'Quando você conjura uma magia de Invocação para invocar ou criar uma criatura usando um espaço de magia, essa criatura ganha Pontos de Vida Temporários iguais ao dobro do seu nível de Mago ao surgir. Enquanto possuir esses Pontos de Vida Temporários, a criatura tem Resistência a todos os tipos de dano exceto Energia, Necrótico, Psíquico e Radiante.',
        },
        {
          id: 'au-conj-invocacao-focada',
          name: 'Invocação Focada',
          level: 10,
          description:
            'Sofrer dano não pode quebrar sua Concentração em magias de Invocação.',
        },
        {
          id: 'au-conj-invocacoes-fragmentadas',
          name: 'Invocações Fragmentadas',
          level: 14,
          description:
            'Ao usar um espaço de magia para conjurar uma magia de Invocação que invoca um espírito cujo bloco de estatísticas consta na descrição da magia (como Convocar Aberração), você pode modificar a magia para invocar duas criaturas em vez de uma. Cada criatura é do mesmo tipo, usa o bloco e as regras da magia e surge em um espaço desocupado diferente dentro do alcance, mas os PV máximos e atuais das criaturas invocadas são reduzidos pela metade.\n\nSe você perder a Concentração, ambas desaparecem. Depois de usar esta característica, precisa terminar um Descanso Longo para usá-la novamente, ou gastar um espaço de magia de 5º círculo ou superior (sem ação) para restaurar o uso.',
        },
      ],
    },
    {
      id: 'au-encantador',
      name: 'Encantador',
      source: 'au-2026',
      summary:
        'Mestre da escola de Encantamento que cativa mentes, amplia alvos de suas magias, redireciona ataques e altera memórias.',
      features: [
        {
          id: 'au-enc-conversador',
          name: 'Conversador Encantador',
          level: 3,
          description:
            'Você ganha proficiência em uma das seguintes perícias à escolha: Enganação, Intimidação ou Persuasão. Além disso, ao realizar um teste de atributo com a perícia escolhida, você recebe um bônus no teste igual ao seu modificador de Inteligência (mínimo de +1).',
        },
        {
          id: 'au-enc-erudito',
          name: 'Erudito do Encantamento',
          level: 3,
          description:
            'Escolha duas magias de Mago da escola de Encantamento, cada uma de círculo não superior ao 2º, e adicione-as ao seu grimório gratuitamente. Além disso, sempre que ganhar acesso a um novo nível de espaços de magia nesta classe, você pode adicionar uma magia de Mago da escola de Encantamento (de círculo que você tenha espaços) ao seu grimório gratuitamente.',
        },
        {
          id: 'au-enc-presenca-hipnotica',
          name: 'Presença Hipnótica',
          level: 3,
          description:
            'Como ação Mágica, escolha uma criatura visível a até 3 m de você. Se o alvo puder vê-lo ou ouvi-lo, ele deve passar em uma salvaguarda de Sabedoria contra sua CD de magia ou fica Enfeitiçado por 1 minuto ou até ficar a mais de 3 m de você, não puder vê-lo nem ouvi-lo, ou sofrer dano. Enquanto Enfeitiçado, o alvo tem a condição Incapacitado e Deslocamento 0. Usos iguais ao modificador de Inteligência (mínimo 1) por Descanso Longo.',
        },
        {
          id: 'au-enc-dividir-encantamento',
          name: 'Dividir Encantamento',
          level: 6,
          description:
            'Quando você usa um espaço de magia para conjurar uma magia de Encantamento (como Enfeitiçar Pessoa) que pode ser conjurada em círculo superior para afetar uma criatura adicional, você pode aumentar o nível efetivo da magia em 1. Você pode usar esta característica um número de vezes igual ao seu modificador de Inteligência, recuperando todos os usos gastos ao terminar um Descanso Longo.',
        },
        {
          id: 'au-enc-charme-instintivo',
          name: 'Charme Instintivo',
          level: 10,
          description:
            'Quando uma criatura visível a até 9 m o acerta com uma jogada de ataque, você pode usar uma Reação para forçar o atacante a fazer uma salvaguarda de Sabedoria contra sua CD de magia. Em caso de falha, o ataque erra e, se houver outra criatura dentro do alcance do ataque além do atacante, o atacante passa a mirar essa criatura com o mesmo ataque (você escolhe qual se houver várias). Depois de usar esta Reação, não pode usá-la novamente até terminar um Descanso Longo, ou até conjurar uma magia de Encantamento usando um espaço de magia.',
        },
        {
          id: 'au-enc-alterar-memorias',
          name: 'Alterar Memórias',
          level: 14,
          description:
            'Quando você conjura uma magia de Encantamento que impõe a condição Enfeitiçado usando um espaço de magia, pode escolher uma criatura afetada pela magia: ela permanece inconsciente de que foi Enfeitiçada por você.\n\nAlém disso, uma vez antes de a magia terminar, você pode usar uma ação Mágica para forçar essa criatura a fazer uma salvaguarda de Inteligência contra sua CD de magia. Em caso de falha, ela perde um número de horas de memória igual a 1 + seu modificador de Inteligência (mínimo de 1 hora, limitado à duração da magia).',
        },
      ],
    },
    {
      id: 'au-necromante',
      name: 'Necromante',
      source: 'au-2026',
      summary:
        'Comanda as forças da vida, da morte e dos mortos-vivos, invocando familiares esqueletos/zumbis, fortalecendo lacaios e detonando energia necrótica.',
      features: [
        {
          id: 'au-nec-erudito',
          name: 'Erudito da Necromancia',
          level: 3,
          description:
            'Escolha duas magias de Mago da escola de Necromancia, cada uma de círculo não superior ao 2º, e adicione-as ao seu grimório gratuitamente. Além disso, sempre que ganhar acesso a um novo nível de espaços de magia nesta classe, você pode adicionar uma magia de Mago da escola de Necromancia (de círculo que você tenha espaços) ao seu grimório gratuitamente.',
        },
        {
          id: 'au-nec-grimorio',
          name: 'Grimório da Necromancia',
          level: 3,
          description:
            'Você recebe os seguintes benefícios. Resistência Necrótica: você tem Resistência a dano Necrótico. Familiar Morto-Vivo: a magia Encontrar Familiar aparece em seu grimório; ao conjurá-la, pode escolher uma forma normal (opcionalmente com tipo Morto-Vivo) ou Esqueleto ou Zumbi.\n\nAlém disso, ao realizar a ação Atacar, pode abrir mão de um dos seus ataques para permitir que seu familiar faça um ataque com sua Reação. Vitalidade Morta-Viva: ao conjurar uma magia de Necromancia com um espaço de magia, escolha um Morto-Vivo visível a até 18 m para recuperar PV iguais ao círculo do espaço gasto mais seu nível de Mago.',
        },
        {
          id: 'au-nec-poder-sepultura',
          name: 'Poder da Sepultura',
          level: 6,
          description:
            'Enquanto segura seu grimório, você recebe os seguintes benefícios. Resiliência da Sepultura: ao usar Recuperação Arcana, seu nível de Exaustão (se houver) diminui em 1. Necrose Avassaladora: o dano das suas magias e características de Mago ignora Resistência a dano Necrótico.',
        },
        {
          id: 'au-nec-lacaios',
          name: 'Lacaios Mortos-Vivos',
          level: 6,
          description:
            'Você sempre tem Animar Mortos preparada e pode conjurá-la sem gastar espaço de magia (1×/Descanso Longo). Sempre que começar a conjurá-la, pode aumentar o círculo efetivo da magia em 1.\n\nAlém disso, enquanto segura seu grimório: Fortitude Morta-Viva: sempre que conjurar uma magia de Necromancia que crie ou invoque um Morto-Vivo, os PV máximos e atuais dele aumentam em seu modificador de Inteligência mais metade do seu nível de Mago (arredondado para baixo). Golpe Definhante: sempre que um Morto-Vivo sob seu controle a até 18 m acertar um ataque, ele causa dano Necrótico adicional igual ao seu modificador de Inteligência (mínimo 1).',
        },
        {
          id: 'au-nec-colheita',
          name: 'Colheita Morta-Viva',
          level: 10,
          description:
            'Imediatamente após ficar Ensanguentado (sem ser reduzido a 0 PV) ao sofrer dano, você pode usar uma Reação para reduzir a 0 PV um Morto-Vivo sob seu controle que possa ver. Você então recupera imediatamente um número de Pontos de Vida igual ao seu nível de Mago.',
        },
        {
          id: 'au-nec-mestre-morte',
          name: 'Mestre da Morte',
          level: 14,
          description:
            'Enquanto segura seu grimório, você recebe os seguintes benefícios. Fortalecer Mortos-Vivos: como Ação Bônus (1×/Descanso Longo), escolha qualquer número de Mortos-Vivos criados ou invocados por você com magia de Necromancia a até 18 m; cada um recebe PV Temporários iguais ao seu nível de Mago. Extinguir Morto-Vivo: quando um Morto-Vivo que você possa ver cair a 0 PV, pode fazê-lo explodir em energia necrótica. Role uma quantidade de d6 igual à metade dos Dados de Vida não gastos da criatura (arredondado para cima, mínimo 1d6). Cada criatura em uma Emanação de 3 m faz uma salvaguarda de Destreza, sofrendo esse dano Necrótico e ficando impedida de usar Reações até o início do próximo turno dela em caso de falha, ou metade do dano apenas em caso de sucesso.\n\nSe você não controlar o Morto-Vivo, precisa usar uma Reação e gastar um espaço de magia de 5º círculo ou superior.',
        },
      ],
    },
    {
      id: 'au-transmutador',
      name: 'Transmutador',
      source: 'au-2026',
      summary:
        'Alquimista arcano que molda matéria e energia por meio da Pedra do Transmutador, metamorfose aprimorada e grandes transmutações físicas.',
      features: [
        {
          id: 'au-tr-erudito',
          name: 'Erudito da Transmutação',
          level: 3,
          description:
            'Escolha duas magias de Mago da escola de Transmutação, cada uma de círculo não superior ao 2º, e adicione-as ao seu grimório gratuitamente. Além disso, sempre que ganhar acesso a um novo nível de espaços de magia nesta classe, você pode adicionar uma magia de Mago da escola de Transmutação (de círculo que você tenha espaços) ao seu grimório gratuitamente.',
        },
        {
          id: 'au-tr-pedra',
          name: 'Pedra do Transmutador',
          level: 3,
          description:
            'Ao terminar um Descanso Longo, você pode criar uma pedra mágica (objeto Miúdo, utilizável como Foco de Conjuração de Mago) que dura até você usar esta característica novamente. Uma criatura com a pedra em sua posse ganha proficiência em salvaguardas de Constituição e um dos benefícios abaixo (que pode ser trocado sempre que você conjurar uma magia de Transmutação com um espaço de magia). Visão no Escuro: concede Visão no Escuro de 18 m ou aumenta o alcance existente em 18 m. Resistência: Resistência a dano de Ácido, Frio, Fogo, Eletricidade, Veneno ou Trovão (à escolha). Deslocamento: aumenta o Deslocamento do portador em 3 m.',
        },
        {
          id: 'au-tr-alteracao-maravilhosa',
          name: 'Alteração Maravilhosa',
          level: 3,
          description:
            'Você sempre tem Alterar-se preparada e pode conjurá-la uma vez sem gastar espaço de magia (1×/Descanso Longo). Enquanto sob efeito de Alterar-se, ganha um benefício adicional para cada opção. Adaptação Aquática: submerso, pode usar a ação Disparada como Ação Bônus. Mudar Aparência: Vantagem em testes de Carisma (Enganação). Armas Naturais: o dano aumenta para 2d6 do tipo correspondente e você ganha Vantagem em salvaguardas de Constituição para manter Concentração.',
        },
        {
          id: 'au-tr-potencializada',
          name: 'Transmutação Potencializada',
          level: 6,
          description:
            'Ao usar um espaço de magia para conjurar uma magia de Transmutação que não envolva jogada de ataque nem salvaguarda (como Voo ou Arma Mágica), você pode aumentar o nível efetivo da magia em 1. Usos iguais ao seu modificador de Inteligência (mínimo 1) por Descanso Longo.',
        },
        {
          id: 'au-tr-pedra-potente',
          name: 'Pedra Potente',
          level: 10,
          description:
            'Ao criar sua Pedra do Transmutador, você pode escolher até dois benefícios (cada opção além de Resistência pode ser escolhida apenas uma vez; se escolher Resistência duas vezes, devem ser tipos de dano diferentes). Você pode alterar um ou ambos ao conjurar uma magia de Transmutação com espaço de magia. Novas opções disponíveis: Porte Poderoso (Vantagem em salvaguardas de Força e conta como um tamanho maior para capacidade de carga) e Sentido Sísmico (alcance de 9 m).',
        },
        {
          id: 'au-tr-metamorfo',
          name: 'Metamorfo',
          level: 10,
          description:
            'Você sempre tem Metamorfose preparada e pode conjurá-la uma vez sem gastar espaço de magia (1×/Descanso Longo). Ao usá-la em si mesmo, pode modificá-la (1×/Descanso Longo) para ganhar dois benefícios. Estatísticas de Jogo: mantém memórias, capacidade de comunicação, valores de Inteligência, Sabedoria e Carisma, proficiências, características de classe e talentos. Magias de Transmutação: enquanto transformado, pode conjurar magias de Transmutação que não exijam componente Material com custo especificado ou consumido.',
        },
        {
          id: 'au-tr-mestre',
          name: 'Mestre Transmutador',
          level: 14,
          description:
            'Enquanto carrega sua Pedra do Transmutador, você pode usar uma ação Mágica para consumir a reserva mágica dela e escolher um benefício abaixo; a pedra então se desfaz em pó (você pode impedir que ela se desfaça gastando um espaço de magia de 7º círculo ou superior como parte da ação). Transformação Maior: transmuta um objeto não mágico (até um Cubo de 3 m ou oito Cubos de 1,5 m conectados) em outro objeto não mágico de tamanho, massa e valor iguais ou menores (10 minutos manuseando o objeto). Panaceia: toca uma criatura, restaurando PV iguais à metade do máximo dela (arredondado para baixo), curando todos os contágios mágicos, removendo maldições (incluindo sintonização a itens amaldiçoados) e encerrando Envenenado ou Petrificado. Restaurar Vida: conjura Reviver os Mortos sem espaço de magia, usando a pedra no lugar dos componentes Materiais. Restaurar Juventude: toca uma criatura voluntária, reduzindo sua Exaustão a 0 e fazendo-a parecer permanentemente 3d10 anos mais jovem (mínimo de jovem adulto).',
        },
      ],
    },
  ],
};
