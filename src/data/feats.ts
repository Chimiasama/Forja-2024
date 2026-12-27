import { Feat } from '../types/dnd2024';

/**
 * Catálogo completo de Talentos — D&D 2024 Livro do Jogador (Capítulo 5, págs. 199–211).
 * Categorias oficiais: Origem, Geral, Estilo de Luta e Dádiva Épica.
 */
export const FEATS: Feat[] = [
  {
    "id": "alerta",
    "name": "Alerta",
    "category": "Origem",
    "source": "PHB 2024, p. 200",
    "sourceStatus": "doc",
    "summary": "Soma seu Bônus de Proficiência na Iniciativa e permite trocar de Iniciativa com um aliado voluntário.",
    "grantsInitiativeProficiency": true,
    "benefits": [
      "Proficiência em Iniciativa. Quando você joga Iniciativa, pode adicionar seu Bônus de Proficiência à jogada. Troca de Iniciativa. Imediatamente após jogar Iniciativa, você pode trocar sua Iniciativa com a Iniciativa de um aliado voluntário no mesmo combate. Não é possível fazer a troca se você ou o aliado tem a condição Incapacitado."
    ]
  },
  {
    "id": "artifista",
    "name": "Artifista",
    "category": "Origem",
    "source": "PHB 2024, p. 200",
    "sourceStatus": "doc",
    "summary": "Proficiência em 3 Ferramentas de Artesão, 20% de desconto em itens não mágicos e Fabricação Rápida após Descanso Longo.",
    "benefits": [
      "Proficiência com Ferramentas: adquire proficiência com três Ferramentas de Artesão diferentes à sua escolha.",
      "Desconto: sempre que compra um item não mágico, recebe 20% de desconto.",
      "Fabricação Rápida: ao completar um Descanso Longo, fabrica um item da tabela Fabricação Rápida usando suas ferramentas proficientes (Carpinteiro: Escada/Tocha; Coureiro: Algibeira/Estojo; Entalhador: Cajado/Clava/Clava Grande; Ferreiro: Arpéu/Balde/Esferas de Metal/Estrepes/Panela de Ferro; Funileiro: Pederneira/Pá/Sino; Oleiro: Jarro/Lâmpada; Pedreiro: Roldana e Polias; Tecelão: Cesta/Corda/Rede/Tenda). Dura até o próximo Descanso Longo."
    ]
  },
  {
    "id": "atacante-selvagem",
    "name": "Atacante Selvagem",
    "category": "Origem",
    "source": "PHB 2024, p. 201",
    "sourceStatus": "doc",
    "summary": "Uma vez por turno ao acertar com uma arma, joga os dados de dano duas vezes e usa qualquer resultado.",
    "benefits": [
      "Você treinou para causar ataques particularmente nocivos. Uma vez por turno, quando você atinge um alvo com uma arma, pode jogar os dados de dano da arma duas vezes e usar qualquer uma das jogadas contra o alvo."
    ]
  },
  {
    "id": "curandeiro",
    "name": "Curandeiro",
    "category": "Origem",
    "source": "PHB 2024, p. 201",
    "sourceStatus": "doc",
    "summary": "Usa Kit de Curandeiro para gastar Dado de Vida de um aliado e permite re-rolar 1s em dados de cura.",
    "benefits": [
      "Médico de Combate. Caso tenha um Kit de Curandeiro, você pode gastar um uso e cuidar de uma criatura a até 1,5 metro de você como uma ação Usar Objeto. Essa criatura pode gastar um dos Dados de Pontos de Vida dela e você joga esse dado. A criatura recupera um número de Pontos de Vida igual à jogada mais o seu Bônus de Proficiência. Cura Garantida. Sempre que jogar um dado para determinar o número de Pontos de Vida que você recupera com uma magia ou com o benefício do talento Médico de Combate, você pode jogar novamente o dado se o resultado for 1, e você deve usar a nova jogada."
    ]
  },
  {
    "id": "habilidoso",
    "name": "Habilidoso",
    "category": "Origem",
    "source": "PHB 2024, p. 201",
    "sourceStatus": "doc",
    "summary": "Adquire proficiência em qualquer combinação de três perícias ou ferramentas à escolha. Repetível.",
    "repeatable": true,
    "grantsSkillChoiceCount": 3,
    "benefits": [
      "Você adquire proficiência em qualquer combinação de três perícias ou ferramentas à sua escolha.",
      "Repetível: pode ser adquirido mais de uma vez."
    ]
  },
  {
    "id": "iniciado-em-magia-clerigo",
    "name": "Iniciado em Magia (Clérigo)",
    "category": "Origem",
    "source": "PHB 2024, p. 201",
    "sourceStatus": "doc",
    "summary": "Aprende 2 truques e 1 magia de 1º círculo da lista de Clérigo (1 conjuração gratuita por Descanso Longo).",
    "repeatable": true,
    "grantsSpellcastingNote": "2 truques + 1 magia de 1º círculo de Clérigo (INT, SAB ou CAR).",
    "benefits": [
      "Dois Truques. Você aprende dois truques à sua escolha na lista de magias de Clérigo. Inteligência, Sabedoria ou Carisma é seu atributo de conjuração para as magias deste talento (escolha quando selecionar este talento).",
      "Magia de 1º Círculo. Escolha uma magia de 1º círculo da mesma lista que você selecionou para os truques deste talento. Você tem essa magia sempre preparada. Você pode conjurá-la uma vez sem um espaço de magia, e você restaura a capacidade de conjurá-la dessa maneira quando completa um Descanso Longo. Você também pode conjurar a magia usando qualquer espaço de magia que tiver.",
      "Substituição de Magia. Sempre que você alcança um novo nível, pode substituir uma das magias que escolheu para este talento por uma magia diferente do mesmo círculo da lista de magias escolhida.",
      "Repetível. Você pode adquirir este talento mais de uma vez, mas deve escolher uma lista de magias diferente a cada vez."
    ]
  },
  {
    "id": "iniciado-em-magia-druida",
    "name": "Iniciado em Magia (Druida)",
    "category": "Origem",
    "source": "PHB 2024, p. 201",
    "sourceStatus": "doc",
    "summary": "Aprende 2 truques e 1 magia de 1º círculo da lista de Druida (1 conjuração gratuita por Descanso Longo).",
    "repeatable": true,
    "grantsSpellcastingNote": "2 truques + 1 magia de 1º círculo de Druida (INT, SAB ou CAR).",
    "benefits": [
      "Dois Truques. Você aprende dois truques à sua escolha na lista de magias de Druida. Inteligência, Sabedoria ou Carisma é seu atributo de conjuração para as magias deste talento (escolha quando selecionar este talento).",
      "Magia de 1º Círculo. Escolha uma magia de 1º círculo da mesma lista que você selecionou para os truques deste talento. Você tem essa magia sempre preparada. Você pode conjurá-la uma vez sem um espaço de magia, e você restaura a capacidade de conjurá-la dessa maneira quando completa um Descanso Longo. Você também pode conjurar a magia usando qualquer espaço de magia que tiver.",
      "Substituição de Magia. Sempre que você alcança um novo nível, pode substituir uma das magias que escolheu para este talento por uma magia diferente do mesmo círculo da lista de magias escolhida.",
      "Repetível. Você pode adquirir este talento mais de uma vez, mas deve escolher uma lista de magias diferente a cada vez."
    ]
  },
  {
    "id": "iniciado-em-magia-mago",
    "name": "Iniciado em Magia (Mago)",
    "category": "Origem",
    "source": "PHB 2024, p. 201",
    "sourceStatus": "doc",
    "summary": "Aprende 2 truques e 1 magia de 1º círculo da lista de Mago (1 conjuração gratuita por Descanso Longo).",
    "repeatable": true,
    "grantsSpellcastingNote": "2 truques + 1 magia de 1º círculo de Mago (INT, SAB ou CAR).",
    "benefits": [
      "Dois Truques. Você aprende dois truques à sua escolha na lista de magias de Mago. Inteligência, Sabedoria ou Carisma é seu atributo de conjuração para as magias deste talento (escolha quando selecionar este talento).",
      "Magia de 1º Círculo. Escolha uma magia de 1º círculo da mesma lista que você selecionou para os truques deste talento. Você tem essa magia sempre preparada. Você pode conjurá-la uma vez sem um espaço de magia, e você restaura a capacidade de conjurá-la dessa maneira quando completa um Descanso Longo. Você também pode conjurar a magia usando qualquer espaço de magia que tiver.",
      "Substituição de Magia. Sempre que você alcança um novo nível, pode substituir uma das magias que escolheu para este talento por uma magia diferente do mesmo círculo da lista de magias escolhida.",
      "Repetível. Você pode adquirir este talento mais de uma vez, mas deve escolher uma lista de magias diferente a cada vez."
    ]
  },
  {
    "id": "musico",
    "name": "Músico",
    "category": "Origem",
    "source": "PHB 2024, p. 201",
    "sourceStatus": "doc",
    "summary": "Proficiência em 3 Instrumentos Musicais e concede Inspiração Heroica a aliados após descanso.",
    "benefits": [
      "Treinamento em Instrumentos. Você adquire proficiência com três Instrumentos Musicais à sua escolha. Canção Encorajadora. Ao completar um Descanso Curto ou Longo, você pode tocar uma música em um Instrumento Musical com o qual tem proficiência e conceder Inspiração Heroica a aliados que ouvem a música. O número de aliados que você pode afetar desse modo é igual ao seu Bônus de Proficiência."
    ]
  },
  {
    "id": "sortudo",
    "name": "Sortudo",
    "category": "Origem",
    "source": "PHB 2024, p. 201",
    "sourceStatus": "doc",
    "summary": "Ganha Pontos de Sorte iguais ao Bônus de Proficiência para Vantagem ou impor Desvantagem.",
    "benefits": [
      "Pontos de Sorte. Você tem um número de Pontos de Sorte igual ao seu Bônus de Proficiência e pode gastar os pontos nos benefícios abaixo. Você restaura seus Pontos de Sorte gastos quando completa um Descanso Longo. Vantagem. Quando você joga um d20 para um Teste de D20, pode gastar 1 Ponto de Sorte para ter Vantagem na jogada. Desvantagem. Quando uma criatura jogar um d20 para uma jogada de ataque contra você, você pode gastar 1 Ponto de Sorte para impor Desvantagem nessa jogada.",
      "Valentão de Taverna Ataque Desarmado Aprimorado. Quando você atinge com seu Ataque Desarmado e causar dano, pode causar dano Contundente igual a 1d4 pontos mais seu modificador de Força em vez do dano normal de um Ataque Desarmado. Dano Garantido. Sempre que você joga um dado de dano para seu Ataque Desarmado, pode jogar novamente o dado se o resultado for 1, e deve usar a nova jogada. Armamento Improvisado. Você tem proficiência com armas improvisadas. Empurrar. Quando você atinge uma criatura com um Ataque Desarmado como parte da ação Atacar no seu turno, pode causar dano ao alvo e também empurrá-lo 1,5 metro para longe de você. Você pode usar esse benefício apenas uma vez por turno."
    ]
  },
  {
    "id": "valentao-de-taverna",
    "name": "Valentão de Taverna",
    "category": "Origem",
    "source": "PHB 2024, p. 202",
    "sourceStatus": "doc",
    "summary": "Ataque Desarmado 1d4+FOR, re-rola 1s, proficiência com armas improvisadas e empurra 1,5 m.",
    "benefits": [
      "Ataque Desarmado Aprimorado. Quando você atinge com seu Ataque Desarmado e causar dano, pode causar dano Contundente igual a 1d4 pontos mais seu modificador de Força em vez do dano normal de um Ataque Desarmado.",
      "Dano Garantido. Sempre que você joga um dado de dano para seu Ataque Desarmado, pode jogar novamente o dado se o resultado for 1, e deve usar a nova jogada.",
      "Armamento Improvisado. Você tem proficiência com armas improvisadas.",
      "Empurrar. Quando você atinge uma criatura com um Ataque Desarmado como parte da ação Atacar no seu turno, pode causar dano ao alvo e também empurrá-lo 1,5 metro para longe de você. Você pode usar esse benefício apenas uma vez por turno."
    ]
  },
  {
    "id": "vigoroso",
    "name": "Vigoroso",
    "category": "Origem",
    "source": "PHB 2024, p. 202",
    "sourceStatus": "doc",
    "summary": "Aumenta o máximo de Pontos de Vida em +2 por nível de personagem (atual e futuros).",
    "grantsBonusHpPerLevel": 2,
    "benefits": [
      "Seus Pontos de Vida máximos aumentam em um valor igual ao dobro do seu nível de personagem quando você obtém este talento. Sempre que você alcança um nível de personagem depois disso, seus Pontos de Vida máximos aumentam em 2 Pontos de Vida adicionais.",
      "Talentos Gerais Esses talentos estão na categoria Geral."
    ]
  },
  {
    "id": "arquearia",
    "name": "Arquearia",
    "category": "Estilo de Luta",
    "source": "PHB 2024, p. 209",
    "sourceStatus": "doc",
    "summary": "+2 de bônus nas jogadas de ataque com armas à Distância.",
    "prerequisiteText": "Característica de Estilo de Luta",
    "requiresFightingStyleFeature": true,
    "benefits": [
      "Estilo de Luta) Você recebe um bônus de +2 nas jogadas de ataque com armas à Distância."
    ]
  },
  {
    "id": "combate-com-armas-de-arremesso",
    "name": "Combate com Armas de Arremesso",
    "category": "Estilo de Luta",
    "source": "PHB 2024, p. 209",
    "sourceStatus": "doc",
    "summary": "+2 nas jogadas de dano à distância com armas que possuem a propriedade Arremesso.",
    "prerequisiteText": "Característica de Estilo de Luta",
    "requiresFightingStyleFeature": true,
    "benefits": [
      "Estilo de Luta) Quando você atinge com uma jogada de ataque à distância usando uma arma com a propriedade Arremesso, você obtém um bônus de +2 na jogada de dano."
    ]
  },
  {
    "id": "combate-com-armas-grandes",
    "name": "Combate com Armas Grandes",
    "category": "Estilo de Luta",
    "source": "PHB 2024, p. 209",
    "sourceStatus": "doc",
    "summary": "Trata 1 ou 2 como 3 nos dados de dano com armas Duas Mãos ou Versáteis empunhadas com ambas as mãos.",
    "prerequisiteText": "Característica de Estilo de Luta",
    "requiresFightingStyleFeature": true,
    "benefits": [
      "Quando você joga dano para um ataque que realiza com uma arma Corpo a Corpo que está empunhando com as duas mãos, pode tratar qualquer 1 ou 2 em um dado de dano como um 3. A arma deve ter a propriedade Duas Mãos ou Versátil para obter este benefício."
    ]
  },
  {
    "id": "combate-com-duas-armas",
    "name": "Combate com Duas Armas",
    "category": "Estilo de Luta",
    "source": "PHB 2024, p. 209",
    "sourceStatus": "doc",
    "summary": "Soma seu modificador de atributo ao dano do ataque adicional da propriedade Leve.",
    "prerequisiteText": "Característica de Estilo de Luta",
    "requiresFightingStyleFeature": true,
    "benefits": [
      "Estilo de Luta) Quando você realiza um ataque adicional como resultado de usar uma arma com a propriedade Leve, você pode adicionar seu modificador de atributo ao dano desse ataque, se já não estiver adicionando-o ao dano."
    ]
  },
  {
    "id": "combate-desarmado",
    "name": "Combate Desarmado",
    "category": "Estilo de Luta",
    "source": "PHB 2024, p. 209",
    "sourceStatus": "doc",
    "summary": "Ataque Desarmado causa 1d6+FOR (ou 1d8+FOR sem armas/escudo) e 1d4 automático em alvo Imobilizado.",
    "prerequisiteText": "Característica de Estilo de Luta",
    "requiresFightingStyleFeature": true,
    "benefits": [
      "Estilo de Luta) Quando você atinge com seu Ataque Desarmado e causa dano, pode causar dano Contundente igual a 1d6 mais seu modificador de Força em vez do dano normal de um Ataque Desarmado. Se você não estiver segurando nenhuma arma ou Escudo quando realizar a jogada de ataque, o d6 se torna um d8. No início de cada um dos seus turnos, você pode causar 1d4 pontos de dano Contundente a uma criatura Imobilizada por você."
    ]
  },
  {
    "id": "defesa",
    "name": "Defensivo",
    "category": "Estilo de Luta",
    "source": "PHB 2024, p. 209",
    "sourceStatus": "doc",
    "summary": "+1 na Classe de Armadura enquanto vestir armadura Leve, Média ou Pesada.",
    "prerequisiteText": "Característica de Estilo de Luta",
    "requiresFightingStyleFeature": true,
    "grantsDefenseAcBonus": 1,
    "benefits": [
      "Estilo de Luta) Enquanto estiver usando armadura Leve, Média ou Pesada, você recebe um bônus de +1 na Classe de Armadura."
    ]
  },
  {
    "id": "duelismo",
    "name": "Duelismo",
    "category": "Estilo de Luta",
    "source": "PHB 2024, p. 209",
    "sourceStatus": "doc",
    "summary": "+2 nas jogadas de dano com arma Corpo a Corpo em uma mão e nenhuma outra arma.",
    "prerequisiteText": "Característica de Estilo de Luta",
    "requiresFightingStyleFeature": true,
    "grantsDuelingDamageBonus": 2,
    "benefits": [
      "Estilo de Luta) Quando você segura uma arma Corpo a Corpo em uma mão e nenhuma outra arma, você recebe um bônus de +2 nas jogadas de dano desta arma."
    ]
  },
  {
    "id": "interceptacao",
    "name": "Interceptação",
    "category": "Estilo de Luta",
    "source": "PHB 2024, p. 209",
    "sourceStatus": "doc",
    "summary": "Reação para reduzir em 1d10 + Proficiência o dano de um ataque contra aliado a até 1,5 m.",
    "prerequisiteText": "Característica de Estilo de Luta",
    "requiresFightingStyleFeature": true,
    "benefits": [
      "Estilo de Luta) Quando uma criatura à sua vista atinge outra criatura a até 1,5 metro de você com uma jogada de ataque, você pode executar uma Reação para reduzir o dano causado ao alvo em 1d10 mais seu Bônus de Proficiência. Você deve estar segurando um Escudo ou uma arma Simples ou Marcial para executar esta Reação."
    ]
  },
  {
    "id": "luta-as-cegas",
    "name": "Luta às Cegas",
    "category": "Estilo de Luta",
    "source": "PHB 2024, p. 210",
    "sourceStatus": "doc",
    "summary": "Concede Visão às Cegas com alcance de 3 metros.",
    "prerequisiteText": "Característica de Estilo de Luta",
    "requiresFightingStyleFeature": true,
    "benefits": [
      "Estilo de Luta) Você tem Visão às Cegas com um alcance de 3 metros."
    ]
  },
  {
    "id": "protetivo",
    "name": "Protetivo",
    "category": "Estilo de Luta",
    "source": "PHB 2024, p. 210",
    "sourceStatus": "doc",
    "summary": "Reação com Escudo impõe Desvantagem em ataques contra um aliado adjacente até seu próximo turno.",
    "prerequisiteText": "Característica de Estilo de Luta",
    "requiresFightingStyleFeature": true,
    "benefits": [
      "Quando uma criatura à sua vista ataca um alvo que não é você e que está a até 1,5 metro de distância, você pode executar uma Reação para interpor seu Escudo, se o estiver segurando. Isso impõe Desvantagem na jogada de ataque que acionou a reação e em todas as jogadas contra o alvo até o início do seu próximo turno, enquanto você estiver a até 1,5 metro do alvo.",
      "Talentos de Dádiva Épica Esses talentos estão na categoria Dádiva Épica."
    ]
  },
  {
    "id": "adepto-elemental",
    "name": "Adepto Elemental",
    "category": "Geral",
    "source": "PHB 2024, p. 202",
    "sourceStatus": "doc",
    "summary": "+1 INT/SAB/CAR; magias ignoram Resistência a um tipo elemental e tratam 1 como 2 no dano.",
    "prerequisiteText": "Nível 4+, Conjuração ou Magia de Pacto",
    "minLevel": 4,
    "requiresSpellcasting": true,
    "repeatable": true,
    "abilityBonusOptions": [
      "int",
      "wis",
      "cha"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "+1 em Inteligência, Sabedoria ou Carisma (máx. 20).",
      "Domínio Elemental: escolha Ácido, Elétrico, Gélido, Ígneo ou Trovejante. Suas magias ignoram Resistência a esse tipo e tratam 1 como 2 nos dados de dano.",
      "Repetível (escolha um tipo de dano diferente a cada vez)."
    ]
  },
  {
    "id": "agressor",
    "name": "Agressor",
    "category": "Geral",
    "source": "PHB 2024, p. 202",
    "sourceStatus": "doc",
    "summary": "+1 FOR/DES; Correr +3 m; investida de 3 m dá +1d8 de dano ou empurra 3 m.",
    "prerequisiteText": "Nível 4+, FOR ou DES 13+",
    "minLevel": 4,
    "abilityBonusOptions": [
      "str",
      "dex"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "Destreza 13 ou superior) Você adquire os seguintes benefícios. Aumento no Valor de Atributo. Aumente seu valor de Força ou Destreza em 1, até no máximo 20.",
      "Corrida Aprimorada. Quando você executa a ação Correr, seu Deslocamento aumenta em 3 metros para esta ação. Ataque em Investida. Se você se mover pelo menos 3 metros em linha reta em direção a um alvo imediatamente antes de atingi-lo com uma jogada de ataque corpo a corpo como parte da ação Atacar, escolha um dos seguintes efeitos: obter um bônus de +1d8 na jogada de dano do ataque ou empurrar o alvo até 3 metros se ele não for um tamanho maior que você. Você pode usar esse benefício apenas uma vez em cada um dos seus turnos."
    ]
  },
  {
    "id": "analitico",
    "name": "Analítico",
    "category": "Geral",
    "source": "PHB 2024, p. 202",
    "sourceStatus": "doc",
    "summary": "+1 INT/SAB; proficiência ou Especialização em Intuição, Investigação ou Percepção; Procurar como Ação Bônus.",
    "prerequisiteText": "Nível 4+, INT ou SAB 13+",
    "minLevel": 4,
    "abilityBonusOptions": [
      "int",
      "wis"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "Aumento no Valor de Atributo. Aumente seu valor de Inteligência ou Sabedoria em 1, até no máximo 20. Observador Atento. Escolha uma das seguintes perícias: Intuição, Investigação ou Percepção. Se não tiver proficiência na perícia escolhida, você a adquire; se já for proficiente, adquire Especialização. Pesquisa Rápida. Você pode executar a ação Procurar como uma Ação Bônus."
    ]
  },
  {
    "id": "atirador-arcano",
    "name": "Atirador Arcano",
    "category": "Geral",
    "source": "PHB 2024, p. 202",
    "sourceStatus": "doc",
    "summary": "+1 INT/SAB/CAR; ataques mágicos ignoram cobertura, não sofrem desvantagem à queima-roupa e ganham +18 m de alcance.",
    "prerequisiteText": "Nível 4+, Conjuração ou Magia de Pacto",
    "minLevel": 4,
    "requiresSpellcasting": true,
    "abilityBonusOptions": [
      "int",
      "wis",
      "cha"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "Aumento no Valor de Atributo. Aumente seu valor de Inteligência, Sabedoria ou Carisma em 1, até no máximo 20. Ignorar Cobertura. Jogadas de ataque com magias ignoram Cobertura Parcial e Cobertura de Três Quartos. Conjuração à Queima-Roupa. Estar a 1,5 metro de um nimigo não impõe Desvantagem em suas jogadas de ataque com magias. Alcance Aumentado. Ao conjurar uma magia que tem um alcance de pelo menos 3 metros e exija realizar uma jogada de ataque, você pode aumentar o alcance da magia em 18 metros."
    ]
  },
  {
    "id": "atleta",
    "name": "Atleta",
    "category": "Geral",
    "source": "PHB 2024, p. 202",
    "sourceStatus": "doc",
    "summary": "+1 FOR/DES; Escalada igual ao Deslocamento; levanta com 1,5 m; salta correndo com 1,5 m.",
    "prerequisiteText": "Nível 4+, FOR ou DES 13+",
    "minLevel": 4,
    "abilityBonusOptions": [
      "str",
      "dex"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "Destreza 13 ou superior)",
      "Aumento no Valor de Atributo. Aumente seu valor de Força ou Destreza em 1, até no máximo 20. Deslocamento de Escalada. Você adquire Deslocamento de Escalada igual ao seu Deslocamento. Levantar. Quando você tem a condição Caído, pode se reerguer com apenas 1,5 metro de movimento. Saltar. Você pode realizar um Salto em Distância ou Salto em Altura correndo após mover-se apenas 1,5 metro."
    ]
  },
  {
    "id": "ator",
    "name": "Ator",
    "category": "Geral",
    "source": "PHB 2024, p. 203",
    "sourceStatus": "doc",
    "summary": "+1 CAR; Vantagem em Atuação/Enganação disfarçado e imitação de sons e vozes.",
    "prerequisiteText": "Nível 4+, CAR 13+",
    "minLevel": 4,
    "minAbility": {
      "cha": 13
    },
    "abilityBonusOptions": [
      "cha"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "Aumento no Valor de Atributo. Aumente seu valor de Carisma em 1, até no máximo 20. Personificação. Enquanto está disfarçado como uma pessoa real ou fictícia, você tem Vantagem em testes de Carisma (Atuação ou Enganação) para convencer os outros de que você é essa pessoa. Mimetismo. Você pode imitar os sons de outras criaturas, incluindo a fala. Uma criatura que ouve a imitação deve ser bem-sucedida em um teste de Sabedoria (Intuição) para determinar que o efeito é falso (CD 8 mais seu modificador de Carisma e seu Bônus de Proficiência)."
    ]
  },
  {
    "id": "aumento-no-valor-de-atributo",
    "name": "Aumento no Valor de Atributo",
    "category": "Geral",
    "source": "PHB 2024, p. 203",
    "sourceStatus": "doc",
    "summary": "Aumenta um atributo em +2 ou dois atributos diferentes em +1 (máx. 20). Repetível.",
    "prerequisiteText": "Nível 4+",
    "minLevel": 4,
    "repeatable": true,
    "abilityBonusOptions": [
      "str",
      "dex",
      "con",
      "int",
      "wis",
      "cha"
    ],
    "abilityBonusAmount": 2,
    "abilityCap": 20,
    "benefits": [
      "Aumente um valor de atributo à sua escolha em 2, ou aumente dois valores de atributo à sua escolha em 1. Este talento não pode aumentar um valor de atributo acima de 20. Repetível. Você pode adquirir este talento mais de uma vez."
    ]
  },
  {
    "id": "chef",
    "name": "Chef",
    "category": "Geral",
    "source": "PHB 2024, p. 203",
    "sourceStatus": "doc",
    "summary": "+1 CON/SAB; Utensílios de Cozinheiro; +1d8 de cura em descanso curto e guloseimas com PV Temporários.",
    "prerequisiteText": "Nível 4+",
    "minLevel": 4,
    "abilityBonusOptions": [
      "con",
      "wis"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "Aumento no Valor de Atributo. Aumente seu valor de Constituição ou Sabedoria em 1, até no máximo 20. Utensílios de Cozinheiro. Você adquire proficiência com Utensílios de Cozinheiro se ainda não o tiver. Refeição Satisfatória. Como parte de um Descanso Curto, você pode cozinhar alimentos especiais se tiver ingredientes e Utensílios de Cozinheiro à mão. Você pode preparar comida suficiente para um número de criaturas igual a 4 mais seu Bônus de Proficiência. No final do Descanso Curto, qualquer criatura que comer a comida e gastar um ou mais Dados de Vida para recuperar Pontos de Vida recupera 1d8 Pontos de Vida adicionais. Guloseimas Revigorantes. Com 1 hora de trabalho ou quando completar um Descanso Longo, você pode cozinhar um número de guloseimas igual ao seu Bônus de Proficiência se tiver ingredientes e Utensílios de Cozinheiro à mão. Essas guloseimas especiais permanecem por 8 horas após serem feitas. Uma criatura pode executar uma Ação Bônus para comer uma dessas guloseimas e obter um número de Pontos de Vida Temporários igual ao seu Bônus de Proficiência."
    ]
  },
  {
    "id": "combatente-montado",
    "name": "Combatente Montado",
    "category": "Geral",
    "source": "PHB 2024, p. 203",
    "sourceStatus": "doc",
    "summary": "+1 FOR/DES/SAB; Vantagem contra alvos desmontados menores, protege e redireciona ataques contra a montaria.",
    "prerequisiteText": "Nível 4+",
    "minLevel": 4,
    "abilityBonusOptions": [
      "str",
      "dex",
      "wis"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "- Aumento no Valor de Atributo. Aumente seu valor de Força, Destreza ou Sabedoria em 1, até no máximo 20. Golpe Montado. Enquanto estiver montado, você tem Vantagem em jogadas de ataque contra qualquer criatura desmontada a até 1,5 metro de sua montaria que seja pelo menos um tamanho menor que a montaria. Pulo Lateral. Se sua montaria for submetida a um efeito que lhe permita realizar uma salvaguarda de Destreza para sofrer apenas metade do dano, ela não sofre dano em caso de sucesso, e apenas metade do dano se falhar. Para que sua montaria obtenha esse benefício, você deve estar montando-a, e nenhum de vocês pode ter a condição Incapacitado. Redirecionar Ataque. Enquanto estiver montado, você pode forçar um ataque que atinge sua montaria a atingi-lo se você não tem a condição Incapacitado."
    ]
  },
  {
    "id": "conjurador-de-guerra",
    "name": "Conjurador Bélico",
    "category": "Geral",
    "source": "PHB 2024, p. 203",
    "sourceStatus": "doc",
    "summary": "+1 INT/SAB/CAR; Vantagem em Concentração, magias como Reação e somáticos com armas/escudo.",
    "prerequisiteText": "Nível 4+, Conjuração ou Magia de Pacto",
    "minLevel": 4,
    "requiresSpellcasting": true,
    "abilityBonusOptions": [
      "int",
      "wis",
      "cha"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "Aumento no Valor de Atributo. Aumente seu valor de Inteligência, Sabedoria ou Carisma em 1, até no máximo 20. Concentração. Você tem Vantagem em salvaguardas de Constituição que realiza para manter a Concentração. Magia Reativa. Quando uma criatura provocar um Ataque de Oportunidade a você ao sair do seu alcance, você pode executar uma Reação para conjurar uma magia contra a criatura, em vez de realizar o Ataque de Oportunidade. A magia deve ter um tempo de conjuração de uma ação e deve ter como alvo apenas aquela criatura. Componentes Somáticos. Você pode realizar os componentes somáticos de magias mesmo quando estiver com armas ou um Escudo em uma ou ambas as mãos."
    ]
  },
  {
    "id": "conjurador-ritualista",
    "name": "Conjurador Ritualista",
    "category": "Geral",
    "source": "PHB 2024, p. 203",
    "sourceStatus": "doc",
    "summary": "+1 INT/SAB/CAR; prepara magias de 1º círculo com marcador Ritual e conjura 1x rápido por Descanso Longo.",
    "prerequisiteText": "Nível 4+, INT, SAB ou CAR 13+",
    "minLevel": 4,
    "abilityBonusOptions": [
      "int",
      "wis",
      "cha"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "Aumento no Valor de Atributo. Aumente seu valor de Inteligência, Sabedoria ou Carisma em 1, até no máximo 20. Magias Rituais. Escolha um número de magias de 1º círculo igual ao seu Bônus de Proficiência que tem o marcador Ritual. Você tem essas magias sempre preparadas e pode conjurá-las com qualquer espaço de magia que tiver. O atributo de conjuração das magias é o atributo aumentado por este talento. Sempre que seu Bônus de Proficiência aumentar depois disso, você pode adicionar uma magia de 1º círculo com o marcador Ritual às magias sempre preparadas com esta característica. Ritual Rápido. Com este benefício, você pode conjurar uma magia Ritual que tem preparada usando seu tempo de conjuração normal, em vez do tempo prolongado para um Ritual. Realizar isso não requer um espaço de magia. Após conjurar a magia desse modo, você não pode usar esse benefício novamente até completar um Descanso Longo."
    ]
  },
  {
    "id": "duelista-defensivo",
    "name": "Duelista Defensivo",
    "category": "Geral",
    "source": "PHB 2024, p. 204",
    "sourceStatus": "doc",
    "summary": "+1 DES; Reação com arma de Acuidade soma Bônus de Proficiência à CA contra ataques corpo a corpo.",
    "prerequisiteText": "Nível 4+, DES 13+",
    "minLevel": 4,
    "minAbility": {
      "dex": 13
    },
    "abilityBonusOptions": [
      "dex"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "13 ou superior) Você adquire os seguintes benefícios. Aumento no Valor de Atributo. Aumente seu valor de Destreza em 1, até no máximo 20. Aparar. Se estiver segurando uma arma de Acuidade e outra criatura acertar você com um ataque corpo a corpo, você pode executar uma Reação para adicionar seu Bônus de Proficiência à sua Classe de Armadura, potencialmente fazendo com que o ataque erre. Você obtém este bônus na sua CA contra ataques corpo a corpo até o início do seu próximo turno."
    ]
  },
  {
    "id": "envenenador",
    "name": "Envenenador",
    "category": "Geral",
    "source": "PHB 2024, p. 204",
    "sourceStatus": "doc",
    "summary": "+1 DES/INT; ignora Resistência a Venenoso, fabrica veneno potente (2d8 + Envenenado) e aplica como Ação Bônus.",
    "prerequisiteText": "Nível 4+",
    "minLevel": 4,
    "abilityBonusOptions": [
      "dex",
      "int"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "Aumento no Valor de Atributo. Aumente seu valor de Destreza ou Inteligência em 1, até no máximo 20. Veneno Potente. Ao realizar uma jogada de dano que causa dano Venenoso, você ignora Resistência a dano Venenoso. Preparar Veneno. Você adquire proficiência com o Kit de Veneno. Com 1 hora de trabalho usando esse kit e gastando 50 PO em materiais, você pode fabricar um número de doses de veneno igual ao seu Bônus de Proficiência. Como uma Ação Bônus, você pode aplicar uma dose de veneno a uma arma ou peça de munição. Uma vez aplicado, o veneno retém sua potência por 1 minuto ou até você causar dano com o item envenenado, o que for mais curto. Ao sofrer dano do item envenenado, uma criatura deve ser bem-sucedida em uma salvaguarda de Constituição (CD 8 mais o modificador do atributo aumentado por este talento e seu Bônus de Proficiência) ou sofre 2d8 pontos de dano Venenoso e está com a condição Envenenado até o final do seu próximo turno."
    ]
  },
  {
    "id": "esmagador",
    "name": "Esmagador",
    "category": "Geral",
    "source": "PHB 2024, p. 204",
    "sourceStatus": "doc",
    "summary": "+1 FOR/CON; move alvo 1,5 m com dano Contundente e concede Vantagem contra ele em Acerto Crítico.",
    "prerequisiteText": "Nível 4+",
    "minLevel": 4,
    "abilityBonusOptions": [
      "str",
      "con"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "Aumento no Valor de Atributo. Aumente seu valor de Força ou Constituição em 1, até no máximo 20. Empurrar. Uma vez por turno, quando você atinge uma criatura com um ataque que causa dano Contundente, você pode movê-la 1,5 metro para um espaço desocupado se o alvo não for um tamanho maior que você. Crítico Melhorado. Ao obter um Acerto Crítico que causa dano Contundente a uma criatura, jogadas de ataque contra essa criatura tem Vantagem até o início do seu próximo turno."
    ]
  },
  {
    "id": "especialista-ambidestro",
    "name": "Especialista Ambidestro",
    "category": "Geral",
    "source": "PHB 2024, p. 204",
    "sourceStatus": "doc",
    "summary": "+1 FOR/DES; ataque extra de Ação Bônus com arma sem Duas Mãos e saque rápido de duas armas.",
    "prerequisiteText": "Nível 4+, FOR ou DES 13+",
    "minLevel": 4,
    "abilityBonusOptions": [
      "str",
      "dex"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "Destreza 13 ou superior)",
      "Aumento no Valor de Atributo. Aumente seu valor de Força ou Destreza em 1, até no máximo 20. Combate com Duas Armas Aprimorado. Quando você executa a ação Atacar no seu turno com uma arma que tenha a propriedade Leve, pode realizar um ataque adicional como uma Ação Bônus no mesmo turno com uma arma diferente, que deve ser uma arma Corpo a Corpo que não possua a propriedade Duas Mãos. Você não pode adicionar o seu modificador de atributo ao dano do ataque adicional, a menos que o modificador seja negativo. Saque Rápido. Você pode desembainhar ou embainhar duas armas que não possuam a propriedade Duas Mãos quando normalmente poderia desembainhar ou embainhar apenas uma."
    ]
  },
  {
    "id": "especialista-em-armaduras-leves",
    "name": "Especialista em Armaduras Leves",
    "category": "Geral",
    "source": "PHB 2024, p. 204",
    "sourceStatus": "doc",
    "summary": "+1 FOR/DES e treinamento com Armadura Leve e Escudos.",
    "prerequisiteText": "Nível 4+",
    "minLevel": 4,
    "abilityBonusOptions": [
      "str",
      "dex"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "Aumento no Valor de Atributo. Aumente seu valor de Força ou Destreza em 1, até no máximo 20. Treinamento com Armadura. Você obtém treinamento com Armadura Leve e Escudos.",
      "Especialista em Armaduras Médias Aumento no Valor de Atributo. Aumente seu valor de Força ou Destreza em 1, até no máximo 20. Treinamento com Armadura. Você obtém treinamento com Armadura Média."
    ]
  },
  {
    "id": "especialista-em-armaduras-medias",
    "name": "Especialista em Armaduras Médias",
    "category": "Geral",
    "source": "PHB 2024, p. 204",
    "sourceStatus": "doc",
    "summary": "+1 FOR/DES e treinamento com Armadura Média.",
    "prerequisiteText": "Nível 4+, Treinamento com Armadura Leve",
    "minLevel": 4,
    "abilityBonusOptions": [
      "str",
      "dex"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "Aumento no Valor de Atributo. Aumente seu valor de Força ou Destreza em 1, até no máximo 20.",
      "Treinamento com Armadura. Você obtém treinamento com Armadura Média."
    ]
  },
  {
    "id": "especialista-em-armaduras-pesadas",
    "name": "Especialista em Armaduras Pesadas",
    "category": "Geral",
    "source": "PHB 2024, p. 205",
    "sourceStatus": "doc",
    "summary": "+1 CON/FOR e treinamento com Armadura Pesada.",
    "prerequisiteText": "Nível 4+, Treinamento com Armadura Média",
    "minLevel": 4,
    "abilityBonusOptions": [
      "con",
      "str"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "Aumento no Valor de Atributo. Aumente seu valor de Constituição ou Força em 1, até no máximo 20. Treinamento com Armadura. Você adquire treinamento com Armadura Pesada."
    ]
  },
  {
    "id": "especialista-em-besta",
    "name": "Especialista em Besta",
    "category": "Geral",
    "source": "PHB 2024, p. 205",
    "sourceStatus": "doc",
    "summary": "+1 DES; ignora Recarga de bestas, sem desvantagem à queima-roupa e soma modificador no ataque extra com besta Leve.",
    "prerequisiteText": "Nível 4+, DES 13+",
    "minLevel": 4,
    "minAbility": {
      "dex": 13
    },
    "abilityBonusOptions": [
      "dex"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "Aumento no Valor de Atributo. Aumente seu valor de Destreza em 1, até no máximo 20. Ignorar Recarga. Você ignora a propriedade Recarga da Besta de Mão, Besta Leve e Besta Pesada (todas chamadas de bestas em outras partes deste talento). Se estiver segurando uma dessas bestas, você pode carregar uma peça de munição nela mesmo sem ter uma mão livre. Disparo à Queima-Roupa. Estar a 1,5 metro de um inimigo não impõe Desvantagem em suas jogadas de ataque com bestas. Combate com Duas Armas. Ao realizar o ataque adicional da propriedade Leve, você pode adicionar seu modificador de atributo ao dano do ataque adicional se esse ataque for com uma besta que tenha a propriedade Leve e você ainda não estiver adicionando esse modificador ao dano."
    ]
  },
  {
    "id": "especialista-em-pericia",
    "name": "Especialista em Perícia",
    "category": "Geral",
    "source": "PHB 2024, p. 205",
    "sourceStatus": "doc",
    "summary": "+1 em qualquer atributo, proficiência em 1 perícia e Especialização em 1 perícia.",
    "prerequisiteText": "Nível 4+",
    "minLevel": 4,
    "abilityBonusOptions": [
      "str",
      "dex",
      "con",
      "int",
      "wis",
      "cha"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "grantsSkillChoiceCount": 1,
    "benefits": [
      "Aumento no Valor de Atributo. Aumente um valor de atributo à sua escolha em 1, até no máximo 20. Proficiência em Perícia. Você adquire proficiência em uma perícia à sua escolha. Especialização. Escolha uma perícia na qual você tenha proficiência, mas não seja Especialização. Você obtém Especialização nessa perícia."
    ]
  },
  {
    "id": "exterminador-de-conjuradores",
    "name": "Exterminador de Conjuradores",
    "category": "Geral",
    "source": "PHB 2024, p. 205",
    "sourceStatus": "doc",
    "summary": "+1 FOR/DES; impõe Desvantagem em Concentração e 1 sucesso automático em SG mental por descanso.",
    "prerequisiteText": "Nível 4+",
    "minLevel": 4,
    "abilityBonusOptions": [
      "str",
      "dex"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "Aumento no Valor de Atributo. Aumente seu valor de Força ou Destreza em 1, até no máximo 20. Quebrador de Concentração. Quando você causa dano a uma criatura que está se concentrando em uma magia, ela tem Desvantagem na salvaguarda que realiza para manter a Concentração.",
      "Resguardo Mental. Se falhar em uma salvaguarda de Inteligência, Sabedoria ou Carisma, em vez disso você escolhe ser bem-sucedido. Após usar esse benefício, você não pode usá-lo novamente até completar um Descanso Curto ou Longo."
    ]
  },
  {
    "id": "imobilizador",
    "name": "Imobilizador",
    "category": "Geral",
    "source": "PHB 2024, p. 205",
    "sourceStatus": "doc",
    "summary": "+1 FOR/DES; causa dano + Imobiliza no mesmo ataque, Vantagem contra Imobilizado e move sem penalidade.",
    "prerequisiteText": "Nível 4+, FOR ou DES 13+",
    "minLevel": 4,
    "abilityBonusOptions": [
      "str",
      "dex"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "Destreza 13 ou superior) Você adquire os seguintes benefícios. Aumento no Valor de Atributo. Aumente seu valor de Força ou Destreza em 1, até no máximo 20. Socar e Imobilizar. Quando você atinge uma criatura com um Ataque Desarmado como parte da ação Atacar no seu turno, pode usar as opções Dano e Imobilizar apenas uma vez por turno. Vantagem no Ataque. Você tem Vantagem em jogadas de ataque contra uma criatura Imobilizada por você. Imobilizador Veloz. Você não precisa gastar movimento adicional para se mover enquanto estiver imobilizando uma criatura Imobilizada, desde que ela seja do seu tamanho ou menor."
    ]
  },
  {
    "id": "lider-inspirador",
    "name": "Líder Inspirador",
    "category": "Geral",
    "source": "PHB 2024, p. 205",
    "sourceStatus": "doc",
    "summary": "+1 SAB/CAR; após descanso concede PV Temporários (nível + modif.) a até 6 aliados.",
    "prerequisiteText": "Nível 4+, SAB ou CAR 13+",
    "minLevel": 4,
    "abilityBonusOptions": [
      "wis",
      "cha"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "ou Carisma 13 ou superior) Você adquire os seguintes benefícios. Aumento no Valor de Atributo. Aumente seu valor de Sabedoria ou Carisma em 1, até no máximo 20. Atuação Encorajadora. Ao completar um Descanso Curto ou Longo, você pode fazer uma atuação encorajadora: um discurso, música ou dança. Ao realizar isso, escolha até seis aliados (você pode se incluir) a até 9 metros de você que presenciaram a atuação. Criaturas escolhidas recebem Pontos de Vida Temporários iguais ao seu nível de personagem mais o modificador do atributo que você aumentou com este talento."
    ]
  },
  {
    "id": "mente-agucada",
    "name": "Mente Aguçada",
    "category": "Geral",
    "source": "PHB 2024, p. 205",
    "sourceStatus": "doc",
    "summary": "+1 INT; proficiência ou Especialização em perícia de conhecimento e Analisar como Ação Bônus.",
    "prerequisiteText": "Nível 4+, INT 13+",
    "minLevel": 4,
    "minAbility": {
      "int": 13
    },
    "abilityBonusOptions": [
      "int"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "Aumento no Valor de Atributo. Aumente seu valor de Inteligência em 1, até no máximo 20. Conhecimento Vasto. Escolha uma das seguintes perícias: Arcanismo, História, Investigação, Natureza ou Religião. Se não tiver proficiência na perícia escolhida, você a adquire; se já for proficiente, adquire Especialização. Análise Rápida. Você pode executar a ação Analisar como uma Ação Bônus."
    ]
  },
  {
    "id": "mestre-das-armas",
    "name": "Mestre das Armas",
    "category": "Geral",
    "source": "PHB 2024, p. 206",
    "sourceStatus": "doc",
    "summary": "+1 FOR/DES e desbloqueia a propriedade de maestria de 1 tipo de arma proficiente.",
    "prerequisiteText": "Nível 4+",
    "minLevel": 4,
    "abilityBonusOptions": [
      "str",
      "dex"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "Aumento no Valor de Atributo. Aumente seu valor de Força ou Destreza em 1, até no máximo 20. Propriedade de Maestria. Seu treinamento com armas permite que você use a propriedade de maestria de um tipo de arma Simples ou Marcial à sua escolha, desde que você tenha proficiência com ela. Sempre que completar um Descanso Longo, você pode trocar o tipo de arma por outro elegível."
    ]
  },
  {
    "id": "mestre-em-armaduras-medias",
    "name": "Mestre em Armaduras Médias",
    "category": "Geral",
    "source": "PHB 2024, p. 206",
    "sourceStatus": "doc",
    "summary": "+1 FOR/DES; soma até +3 de DES (em vez de +2) na CA de Armaduras Médias com DES 16+.",
    "prerequisiteText": "Nível 4+, Treinamento com Armadura Média",
    "minLevel": 4,
    "abilityBonusOptions": [
      "str",
      "dex"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "Aumento no Valor de Atributo. Aumente seu valor de Força ou Destreza em 1, até no máximo 20. Portador Ágil. Enquanto estiver usando armadura Média, você pode adicionar 3, em vez de 2, à sua CA se tiver um valor de Destreza 16 ou superior.",
      "Aumento no Valor de Atributo. Aumente seu valor de Força ou Constituição em 1, até no máximo 20. Redução de Dano. Quando você é atingido por um ataque enquanto está vestido com uma armadura Pesada, qualquer dano Contundente, Cortante e Perfurante causado a você por esse ataque é reduzido em uma quantidade de pontos igual ao seu Bônus de Proficiência."
    ]
  },
  {
    "id": "mestre-em-armaduras-pesadas",
    "name": "Mestre em Armaduras Pesadas",
    "category": "Geral",
    "source": "PHB 2024, p. 206",
    "sourceStatus": "doc",
    "summary": "+1 FOR/CON; reduz dano físico de ataques em valor igual ao Bônus de Proficiência.",
    "prerequisiteText": "Nível 4+, Treinamento com Armadura Pesada",
    "minLevel": 4,
    "abilityBonusOptions": [
      "str",
      "con"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "Aumento no Valor de Atributo. Aumente seu valor de Força ou Constituição em 1, até no máximo 20.",
      "Redução de Dano. Quando você é atingido por um ataque enquanto está vestido com uma armadura Pesada, qualquer dano Contundente, Cortante e Perfurante causado a você por esse ataque é reduzido em uma quantidade de pontos igual ao seu Bônus de Proficiência."
    ]
  },
  {
    "id": "mestre-em-armas-de-haste",
    "name": "Mestre em Armas de Haste",
    "category": "Geral",
    "source": "PHB 2024, p. 206",
    "sourceStatus": "doc",
    "summary": "+1 FOR/DES; ataque extra de 1d4 como Ação Bônus e Reação quando inimigo entra no alcance.",
    "prerequisiteText": "Nível 4+, FOR ou DES 13+",
    "minLevel": 4,
    "abilityBonusOptions": [
      "str",
      "dex"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "Destreza 13 ou superior)",
      "Aumento no Valor de Atributo. Aumente seu valor de Força ou Destreza em 1, até no máximo 20. Golpe de Haste. Como uma ação, imediatamente após atacar com um Cajado, Lança ou uma arma que tenha a propriedade Extensão e Pesado, você pode executar uma Ação Bônus para realizar um ataque corpo a corpo com a extremidade oposta da arma. A arma causa dano Contundente, e o dado de dano da arma para este ataque é um d4. Golpe Reativo. Ao empunhar um Cajado, Lança ou uma arma que tenha as propriedades Extensão e Pesado, você pode executar uma Reação para realizar um ataque corpo a corpo com essa arma contra uma criatura que entra no seu alcance."
    ]
  },
  {
    "id": "mestre-de-armas-pesadas",
    "name": "Mestre em Armas Grandes",
    "category": "Geral",
    "source": "PHB 2024, p. 206",
    "sourceStatus": "doc",
    "summary": "+1 FOR; soma Proficiência ao dano de armas Pesadas e ataque extra como Ação Bônus em crítico/abate.",
    "prerequisiteText": "Nível 4+, FOR 13+",
    "minLevel": 4,
    "minAbility": {
      "str": 13
    },
    "abilityBonusOptions": [
      "str"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "Aumento no Valor de Atributo. Aumente seu valor de Força em 1, até no máximo 20. Maestria em Armas Pesadas. Quando você atinge uma criatura com uma arma que tem a propriedade Pesada como parte da ação Atacar no seu turno, você pode causar dano adicional ao alvo com a arma. O dano adicional é igual ao seu Bônus de Proficiência. Cortar. Imediatamente após obter um Acerto Crítico ou reduzir uma criatura a 0 Pontos de Vida com uma arma Corpo a Corpo, você pode realizar um ataque com a mesma arma como uma Ação Bônus."
    ]
  },
  {
    "id": "mestre-em-escudos",
    "name": "Mestre em Escudos",
    "category": "Geral",
    "source": "PHB 2024, p. 206",
    "sourceStatus": "doc",
    "summary": "+1 FOR; golpe de Escudo (empurrar/derrubar) e anula dano em sucesso de SG de DES.",
    "prerequisiteText": "Nível 4+, Treinamento com Escudo",
    "minLevel": 4,
    "abilityBonusOptions": [
      "str"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "Aumento no Valor de Atributo. Aumente seu valor de Força em 1, até no máximo 20. Golpe de Escudo. Ao atacar uma criatura a até 1,5 metro de você como parte da ação Atacar e atingir com uma arma Corpo a Corpo, você pode atacar imediatamente o alvo com seu Escudo se ele estiver equipado, forçando o alvo a realizar uma salvaguarda de Força (CD 8 mais seu modificador de Força e seu Bônus de Proficiência). Se falhar, você empurra o alvo a 1,5 metro de você ou impõe a ele a condição Caído (à sua escolha). Você pode usar esse benefício apenas uma vez em cada um dos seus turnos. Interpor Escudo. Se você for submetido a um efeito que lhe permita realizar uma salvaguarda de Destreza para sofrer apenas metade do dano, pode usar uma Reação para não sofrer dano se você for bem-sucedido na salvaguarda e estiver segurando um Escudo."
    ]
  },
  {
    "id": "mestre-atirador",
    "name": "Mestre-Atirador",
    "category": "Geral",
    "source": "PHB 2024, p. 207",
    "sourceStatus": "doc",
    "summary": "+1 DES; ignora cobertura, sem desvantagem à queima-roupa nem no alcance máximo.",
    "prerequisiteText": "Nível 4+, DES 13+",
    "minLevel": 4,
    "minAbility": {
      "dex": 13
    },
    "abilityBonusOptions": [
      "dex"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "13 ou superior) Você adquire os seguintes benefícios. Aumento no Valor de Atributo. Aumente seu valor de Destreza em 1, até no máximo 20. Ignorar Cobertura. Seus ataques à distância com armas ignoram Cobertura Parcial e Cobertura de Três Quartos. Disparo à Queima-Roupa. Estar a 1,5 metro de um inimigo não impõe Desvantagem em suas jogadas de ataque com armas à Distância. Tiro Longo. Atacar com alcance máximo não impõe Desvantagem em suas jogadas de ataque com armas à Distância."
    ]
  },
  {
    "id": "perfurador",
    "name": "Perfurador",
    "category": "Geral",
    "source": "PHB 2024, p. 207",
    "sourceStatus": "doc",
    "summary": "+1 FOR/DES; re-rola 1 dado de dano Perfurante por turno e soma +1 dado extra no Crítico.",
    "prerequisiteText": "Nível 4+",
    "minLevel": 4,
    "abilityBonusOptions": [
      "str",
      "dex"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "Aumento no Valor de Atributo. Aumente seu valor de Força ou Destreza em 1, até no máximo 20. Punção. Uma vez por turno, quando você atinge uma criatura com um ataque que causa dano Perfurante, pode jogar novamente um dos dados de dano do ataque, e você deve usar a nova jogada. Crítico Melhorado. Ao obter um Acerto Crítico que causa dano Perfurante a uma criatura, você pode jogar um dado de dano adicional ao determinar o dano Perfurante adicional que o alvo sofre."
    ]
  },
  {
    "id": "resiliente",
    "name": "Resiliente",
    "category": "Geral",
    "source": "PHB 2024, p. 207",
    "sourceStatus": "doc",
    "summary": "+1 em um atributo sem proficiência em salvaguarda e ganha proficiência na salvaguarda.",
    "prerequisiteText": "Nível 4+",
    "minLevel": 4,
    "abilityBonusOptions": [
      "str",
      "dex",
      "con",
      "int",
      "wis",
      "cha"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "Aumento no Valor de Atributo. Escolha um atributo no qual você não tenha proficiência em salvaguarda. Aumente o valor de atributo escolhido em 1, até no máximo 20.",
      "Proficiência em Salvaguarda. Você adquire proficiência em salvaguardas com o atributo escolhido."
    ]
  },
  {
    "id": "resistente",
    "name": "Resistente",
    "category": "Geral",
    "source": "PHB 2024, p. 207",
    "sourceStatus": "doc",
    "summary": "+1 CON; Vantagem em Salvaguardas Contra Morte e gasta Dado de Vida como Ação Bônus.",
    "prerequisiteText": "Nível 4+",
    "minLevel": 4,
    "abilityBonusOptions": [
      "con"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "Aumento no Valor de Atributo. Aumente seu valor de Constituição em 1, até no máximo 20. Desafie a Morte. Você tem Vantagem em Salvaguardas Contra Morte. Recuperação Rápida. Como uma Ação Bônus, você pode gastar um de seus Dados de Pontos de Vida, jogar o dado e recuperar um número de Pontos de Vida igual ao resultado."
    ]
  },
  {
    "id": "sentinela",
    "name": "Sentinela",
    "category": "Geral",
    "source": "PHB 2024, p. 207",
    "sourceStatus": "doc",
    "summary": "+1 FOR/DES; Ataques de Oportunidade travam Deslocamento em 0 e punem Desengajar.",
    "prerequisiteText": "Nível 4+, FOR ou DES 13+",
    "minLevel": 4,
    "abilityBonusOptions": [
      "str",
      "dex"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "Destreza 13 ou superior)",
      "Aumento no Valor de Atributo. Aumente seu valor de Força ou Destreza em 1, até no máximo 20. Diligente. Imediatamente após uma criatura em até 1,5 metro de você executar a ação Desengajar ou atingir um alvo diferente de você com um ataque, você pode realizar um Ataque de Oportunidade contra essa criatura. Deter. Ao atingir uma criatura com um Ataque de Oportunidade, o Deslocamento da criatura se torna 0 pelo resto do turno atual."
    ]
  },
  {
    "id": "sorrateiro",
    "name": "Sorrateiro",
    "category": "Geral",
    "source": "PHB 2024, p. 207",
    "sourceStatus": "doc",
    "summary": "+1 DES; Visão às Cegas 3 m, Vantagem em Furtividade em combate e errar ataque não revela posição.",
    "prerequisiteText": "Nível 4+, DES 13+",
    "minLevel": 4,
    "minAbility": {
      "dex": 13
    },
    "abilityBonusOptions": [
      "dex"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "Aumento no Valor de Atributo. Aumente seu valor de Destreza em 1, até no máximo 20. Visão às Cegas. Você tem Visão às Cegas com um alcance de 3 metros. Névoa de Guerra. Você explora as distrações da batalha e tem Vantagem em qualquer teste de Destreza (Furtividade) que realiza como parte da ação Esconder durante o combate.",
      "Atirador. Se você realizar uma jogada de ataque enquanto estiver escondido e errar a jogada, realizar a jogada de ataque não revela sua localização."
    ]
  },
  {
    "id": "talhador",
    "name": "Talhador",
    "category": "Geral",
    "source": "PHB 2024, p. 208",
    "sourceStatus": "doc",
    "summary": "+1 FOR/DES; reduz deslocamento em 3 m com dano Cortante e impõe Desvantagem no Crítico.",
    "prerequisiteText": "Nível 4+",
    "minLevel": 4,
    "abilityBonusOptions": [
      "str",
      "dex"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "Aumento no Valor de Atributo. Aumente seu valor de Força ou Destreza em 1, até no máximo 20. Debilitar. Uma vez por turno, quando você atinge uma criatura com um ataque que causa dano Cortante, você pode reduzir o Deslocamento dessa criatura em 3 metros até o início do seu próximo turno. Crítico Melhorado. Ao obter um Acerto Crítico que causa dano Cortante a uma criatura, ela tem Desvantagem nas jogadas de ataque até o início do seu próximo turno."
    ]
  },
  {
    "id": "telecinetico",
    "name": "Telecinético",
    "category": "Geral",
    "source": "PHB 2024, p. 208",
    "sourceStatus": "doc",
    "summary": "+1 INT/SAB/CAR; Mãos Mágicas invisível (+9 m) e empurrão telecinético como Ação Bônus.",
    "prerequisiteText": "Nível 4+",
    "minLevel": 4,
    "abilityBonusOptions": [
      "int",
      "wis",
      "cha"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "Aumento no Valor de Atributo. Aumente seu valor de Inteligência, Sabedoria ou Carisma em 1, até no máximo 20. Telecinese Menor. Você aprende a magia Mãos Mágicas. Você pode conjurá-la sem componentes Verbais ou Somáticos, pode usar a mão espectral Invisível e o alcance dela e a distância que ela pode estar de você aumentam em 9 metros ao conjurá-la. O atributo de conjuração da magia é o atributo aumentado por este talento. Empurrão Telecinético. Como uma Ação Bônus, você pode empurrar telecinéticamente uma criatura à sua vista a até 9 metros de você. Ao realizar isso, o alvo deve ser bem-sucedido em uma salvaguarda de Força (CD 8 mais o modificador de atributo do aumento por este talento e seu Bônus de Proficiência) ou é movido 1,5 metro na sua direção ou para longe de você."
    ]
  },
  {
    "id": "telepatico",
    "name": "Telepático",
    "category": "Geral",
    "source": "PHB 2024, p. 208",
    "sourceStatus": "doc",
    "summary": "+1 INT/SAB/CAR; fala telepaticamente a 18 m e conjura Detectar Pensamentos 1x grátis por dia.",
    "prerequisiteText": "Nível 4+",
    "minLevel": 4,
    "abilityBonusOptions": [
      "int",
      "wis",
      "cha"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "Aumento no Valor de Atributo. Aumente seu valor de Inteligência, Sabedoria ou Carisma em 1, até no máximo 20.",
      "Enunciado Telepático. Você pode falar telepaticamente com qualquer criatura à sua vista a até 18 metros de você. Seus enunciados telepáticos estão em um idioma que você conhece, e a criatura só o entende se souber esse idioma. Sua comunicação não dá à criatura a capacidade de responder a você telepaticamente. Detectar Pensamentos. Você tem a magia Detectar Pensamentos sempre preparada. Você pode conjurá-la sem um espaço de magia ou componentes de magia, não podendo conjurá-la dessa forma novamente antes de completar um Descanso Longo. Além disso, pode conjurá-la gastando o espaço de magia que você tem do círculo apropriado. Seu atributo de conjuração para a magia é o atributo aumentado por este talento."
    ]
  },
  {
    "id": "tocado-pela-sombra",
    "name": "Tocado pela Sombra",
    "aliases": [
      "Tocado pelas Sombras"
    ],
    "category": "Geral",
    "source": "PHB 2024, p. 208",
    "sourceStatus": "doc",
    "summary": "+1 INT/SAB/CAR; aprende Invisibilidade + 1 magia de 1º círculo (Ilusão/Necromancia), 1x grátis cada.",
    "prerequisiteText": "Nível 4+",
    "minLevel": 4,
    "abilityBonusOptions": [
      "int",
      "wis",
      "cha"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "Aumento no Valor de Atributo. Aumente seu valor de Inteligência, Sabedoria ou Carisma em 1, até no máximo 20.",
      "Magia Sombria. Escolha uma magia de 1º círculo da escola de magia Ilusão ou Necromancia. Você tem essa magia e Invisibilidade sempre preparadas, podendo conjurá-las sem gastar espaço de magia. Após usar uma delas desse modo, você não pode conjurá-la assim novamente até completar um Descanso Longo. Também é possível conjurar estas magias utilizando espaços de magia de círculos apropriados. O atributo de conjuração das magias é o aprimorado por este talento."
    ]
  },
  {
    "id": "tocado-pelas-fadas",
    "name": "Tocado pelas Fadas",
    "aliases": [
      "Tocado por Fadas"
    ],
    "category": "Geral",
    "source": "PHB 2024, p. 208",
    "sourceStatus": "doc",
    "summary": "+1 INT/SAB/CAR; aprende Passo Nebuloso + 1 magia de 1º círculo (Adivinhação/Encantamento), 1x grátis cada.",
    "prerequisiteText": "Nível 4+",
    "minLevel": 4,
    "abilityBonusOptions": [
      "int",
      "wis",
      "cha"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "Aumento no Valor de Atributo. Aumente seu valor de Inteligência, Sabedoria ou Carisma em 1, até no máximo 20.",
      "Magia Feérica. Escolha uma magia de 1º círculo da escola de magia Adivinhação ou Encantamento. Você tem sempre essa magia e Passo Nebuloso preparadas, podendo conjurá-las sem gastar espaço de magia. Após usar uma delas desse modo, você não pode conjurá-la assim novamente até completar um Descanso Longo. Também é possível conjurar estas magias utilizando espaços de magia de círculos apropriados. O atributo de conjuração das magias é o aprimorado por este talento."
    ]
  },
  {
    "id": "treinamento-com-armas-marciais",
    "name": "Treinamento com Armas Marciais",
    "category": "Geral",
    "source": "PHB 2024, p. 209",
    "sourceStatus": "doc",
    "summary": "+1 FOR/DES e proficiência com todas as armas Marciais.",
    "prerequisiteText": "Nível 4+",
    "minLevel": 4,
    "abilityBonusOptions": [
      "str",
      "dex"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "Aumento no Valor de Atributo. Aumente seu valor de Força ou Destreza em 1, até no máximo 20. Proficiência com Armas. Você adquire proficiência com armas Marciais."
    ]
  },
  {
    "id": "velocista",
    "name": "Velocista",
    "category": "Geral",
    "source": "PHB 2024, p. 209",
    "sourceStatus": "doc",
    "summary": "+1 DES/CON; +3 m de Deslocamento, ignora Terreno Difícil ao Correr e Desvantagem em Ataques de Oportunidade.",
    "prerequisiteText": "Nível 4+, DES ou CON 13+",
    "minLevel": 4,
    "abilityBonusOptions": [
      "dex",
      "con"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 20,
    "benefits": [
      "ou Constituição 13 ou superior) Você adquire os seguintes benefícios. Aumento no Valor de Atributo. Aumente seu valor de Destreza ou Constituição em 1, até no máximo 20. Aumento de Deslocamento. Seu Deslocamento aumenta em 3 metros. Correr em Terreno Difícil. Ao executar a ação Correr no seu turno, Terreno Difícil não custa movimento adicional pelo resto deste turno. Movimentação Ágil. Ataques de Oportunidade têm Desvantagem contra você.",
      "Talentos de Estilo de Luta Esses talentos estão na categoria Estilo de Luta."
    ]
  },
  {
    "id": "dadiva-da-fortitude",
    "name": "Dádiva da Fortitude",
    "category": "Dádiva Épica",
    "source": "PHB 2024, p. 210",
    "sourceStatus": "doc",
    "summary": "+1 em qualquer atributo (até 30), +40 PV máximos e +CON em curas (1x/turno).",
    "prerequisiteText": "Nível 19+",
    "minLevel": 19,
    "abilityBonusOptions": [
      "str",
      "dex",
      "con",
      "int",
      "wis",
      "cha"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 30,
    "benefits": [
      "Aumento no Valor de Atributo. Aumente um valor de atributo à sua escolha em 1, até no máximo 30.",
      "Saúde Fortalecida. Seus Pontos de Vida máximos aumentam em 40. Além disso, sempre que você recuperar Pontos de Vida, pode recuperar Pontos de Vida adicionais iguais ao seu modificador de Constituição. Após recuperar esses Pontos de Vida adicionais, você não pode fazer isso novamente até o início do seu próximo turno."
    ]
  },
  {
    "id": "dadiva-da-proeza-em-combate",
    "name": "Dádiva da Proeza em Combate",
    "category": "Dádiva Épica",
    "source": "PHB 2024, p. 210",
    "sourceStatus": "doc",
    "summary": "+1 em qualquer atributo (até 30) e transforma um erro de ataque em acerto 1x por turno.",
    "prerequisiteText": "Nível 19+",
    "minLevel": 19,
    "abilityBonusOptions": [
      "str",
      "dex",
      "con",
      "int",
      "wis",
      "cha"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 30,
    "benefits": [
      "superior) Você adquire os seguintes benefícios. Aumento no Valor de Atributo. Aumente um valor de atributo à sua escolha em 1, até no máximo 30. Pontaria Inigualável. Quando você erra uma jogada de ataque, em vez disso você acerta. Após usar este benefício, você não pode utilizá-lo novamente até o início do seu próximo turno."
    ]
  },
  {
    "id": "dadiva-da-proficiencia-em-pericia",
    "name": "Dádiva da Proficiência em Perícia",
    "category": "Dádiva Épica",
    "source": "PHB 2024, p. 210",
    "sourceStatus": "doc",
    "summary": "+1 em qualquer atributo (até 30), proficiência em TODAS as perícias e 1 Especialização.",
    "prerequisiteText": "Nível 19+",
    "minLevel": 19,
    "abilityBonusOptions": [
      "str",
      "dex",
      "con",
      "int",
      "wis",
      "cha"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 30,
    "benefits": [
      "Aumento no Valor de Atributo. Aumente um valor de atributo à sua escolha em 1, até no máximo 30. Assecla Completo. Você adquire proficiência em todas as perícias. Especialização. Escolha uma perícia na qual você tenha proficiência, mas não tenha Especialização. Você obtém Especialização nessa perícia."
    ]
  },
  {
    "id": "dadiva-da-recordacao-de-magia",
    "name": "Dádiva da Recordação de Magia",
    "category": "Dádiva Épica",
    "source": "PHB 2024, p. 210",
    "sourceStatus": "doc",
    "summary": "+1 INT/SAB/CAR (até 30); conjurar magias de 1º a 4º círculo pode não gastar o espaço (1d4).",
    "prerequisiteText": "Nível 19+, Característica de Conjuração",
    "minLevel": 19,
    "requiresSpellcasting": true,
    "abilityBonusOptions": [
      "int",
      "wis",
      "cha"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 30,
    "benefits": [
      "Característica de Conjuração)",
      "Aumento no Valor de Atributo. Aumente seu valor de Inteligência, Sabedoria ou Carisma em 1, até no máximo 30. Conjuração Livre. Sempre que você conjurar uma magia com um espaço de magia de 1º a 4º círculo, jogue 1d4. Se o resultado que você tirar for o mesmo que o círculo do espaço, o espaço não é gasto."
    ]
  },
  {
    "id": "dadiva-da-recuperacao",
    "name": "Dádiva da Recuperação",
    "category": "Dádiva Épica",
    "source": "PHB 2024, p. 210",
    "sourceStatus": "doc",
    "summary": "+1 em qualquer atributo (até 30); sobrevive a 0 PV recuperando metade do máximo e tem reserva de 10d10 de cura.",
    "prerequisiteText": "Nível 19+",
    "minLevel": 19,
    "abilityBonusOptions": [
      "str",
      "dex",
      "con",
      "int",
      "wis",
      "cha"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 30,
    "benefits": [
      "Aumento no Valor de Atributo. Aumente um valor de atributo à sua escolha em 1, até no máximo 30. Até a Morte. Quando você for reduzido a 0 Pontos de Vida, pode escolher ficar com 1 Ponto de Vida e recuperar um número de Pontos de Vida igual à metade dos seus Pontos de Vida máximos. Após usar esse benefício, você não pode usá-lo novamente até completar um Descanso Longo. Recuperar Vitalidade. Você tem uma reserva de dez d10s. Como uma Ação Bônus, você pode gastar dados da reserva, jogá-los e recuperar um número de Pontos de Vida igual ao total do resultado. Você restaura todos os dados gastos quando você completa um Descanso Longo."
    ]
  },
  {
    "id": "dadiva-da-resistencia-a-energia",
    "name": "Dádiva da Resistência à Energia",
    "category": "Dádiva Épica",
    "source": "PHB 2024, p. 211",
    "sourceStatus": "doc",
    "summary": "+1 em qualquer atributo (até 30); Resistência a 2 tipos de energia e redireciona dano (2d12+CON).",
    "prerequisiteText": "Nível 19+",
    "minLevel": 19,
    "abilityBonusOptions": [
      "str",
      "dex",
      "con",
      "int",
      "wis",
      "cha"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 30,
    "benefits": [
      "superior) Você adquire os seguintes benefícios. Aumento no Valor de Atributo. Aumente um valor de atributo à sua escolha em 1, até no máximo 30. Resistências à Energia. Você obtém Resistência a dois dos seguintes tipos de dano à sua escolha: Ácido, Elétrico, Gélido, Ígneo, Necrótico, Psíquico, Radiante, Trovejante ou Venenoso. Sempre que completar um Descanso Longo, você pode mudar suas escolhas. Redirecionamento de Energia. Ao sofrer dano de um dos tipos escolhidos para o benefício Resistências à Energia, você pode executar uma Reação para direcionar o dano do mesmo tipo para outra criatura à sua vista a até 18 metros de você que não esteja sob Cobertura Total. Se você fizer isso, essa criatura deve ser bem-sucedida em uma salvaguarda de Destreza (CD 8 mais seu modificador de Constituição e seu Bônus de Proficiência) ou sofre dano igual a 2d12 mais seu modificador de Constituição."
    ]
  },
  {
    "id": "dadiva-da-velocidade",
    "name": "Dádiva da Velocidade",
    "category": "Dádiva Épica",
    "source": "PHB 2024, p. 211",
    "sourceStatus": "doc",
    "summary": "+1 em qualquer atributo (até 30), +9 m de Deslocamento e Desengajar como Ação Bônus (encerra Imobilizado).",
    "prerequisiteText": "Nível 19+",
    "minLevel": 19,
    "abilityBonusOptions": [
      "str",
      "dex",
      "con",
      "int",
      "wis",
      "cha"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 30,
    "benefits": [
      "superior) Você adquire os seguintes benefícios. Aumento no Valor de Atributo. Aumente um valor de atributo à sua escolha em 1, até no máximo 30. Artista de Fuga. Como uma Ação Bônus, você pode executar a ação Desengajar, que também encerra a condição Imobilizado em você. Agilidade. Seu Deslocamento aumenta em 9 metros."
    ]
  },
  {
    "id": "dadiva-da-viagem-dimensional",
    "name": "Dádiva da Viagem Dimensional",
    "category": "Dádiva Épica",
    "source": "PHB 2024, p. 211",
    "sourceStatus": "doc",
    "summary": "+1 em qualquer atributo (até 30); teleporta até 9 m após Atacar ou Usar Magia.",
    "prerequisiteText": "Nível 19+",
    "minLevel": 19,
    "abilityBonusOptions": [
      "str",
      "dex",
      "con",
      "int",
      "wis",
      "cha"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 30,
    "benefits": [
      "superior) Você adquire os seguintes benefícios. Aumento no Valor de Atributo. Aumente um valor de atributo à sua escolha em 1, até no máximo 30. Passos Fugazes. Imediatamente após executar a ação Atacar ou Usar Magia, você pode se teleportar até 9 metros para um espaço desocupado à sua vista."
    ]
  },
  {
    "id": "dadiva-da-visao-verdadeira",
    "name": "Dádiva da Visão Verdadeira",
    "category": "Dádiva Épica",
    "source": "PHB 2024, p. 211",
    "sourceStatus": "doc",
    "summary": "+1 em qualquer atributo (até 30) e Visão Verdadeira de 18 metros.",
    "prerequisiteText": "Nível 19+",
    "minLevel": 19,
    "abilityBonusOptions": [
      "str",
      "dex",
      "con",
      "int",
      "wis",
      "cha"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 30,
    "benefits": [
      "Aumento no Valor de Atributo. Aumente um valor de atributo à sua escolha em 1, até no máximo 30. Visão Verdadeira. Você tem Visão Verdadeira com um alcance de 18 metros."
    ]
  },
  {
    "id": "dadiva-do-ataque-irresistivel",
    "name": "Dádiva do Ataque Irresistível",
    "category": "Dádiva Épica",
    "source": "PHB 2024, p. 211",
    "sourceStatus": "doc",
    "summary": "+1 FOR/DES (até 30); ignora Resistência a dano físico e soma o valor do atributo no Crítico (20).",
    "prerequisiteText": "Nível 19+",
    "minLevel": 19,
    "abilityBonusOptions": [
      "str",
      "dex"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 30,
    "benefits": [
      "Aumento no Valor de Atributo. Aumente seu valor de Força ou Destreza em 1, até no máximo 30. Superar Defesas. O dano Contundente, Cortante e Perfurante que você causa sempre ignora Resistência. Golpe Devastador. Quando você tira 20 no d20 para uma jogada de ataque, pode causar dano adicional ao alvo igual ao valor do atributo aumentado por este talento. O tipo de dano adicional é o mesmo do ataque."
    ]
  },
  {
    "id": "dadiva-do-destino",
    "name": "Dádiva do Destino",
    "category": "Dádiva Épica",
    "source": "PHB 2024, p. 211",
    "sourceStatus": "doc",
    "summary": "+1 em qualquer atributo (até 30); altera um Teste de D20 em ±2d4 (recarrega na Iniciativa ou descanso).",
    "prerequisiteText": "Nível 19+",
    "minLevel": 19,
    "abilityBonusOptions": [
      "str",
      "dex",
      "con",
      "int",
      "wis",
      "cha"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 30,
    "benefits": [
      "superior) Você adquire os seguintes benefícios. Aumento no Valor de Atributo. Aumente um valor de atributo à sua escolha em 1, até no máximo 30. Aprimorar Destino. Quando você ou outra criatura a até 18 metros de você for bem-sucedida ou falhar em um Teste D20, você pode jogar 2d4 e aplicar os resultados como bônus ou penalidade na jogada de d20. Após usar este benefício, você não pode utilizá-lo novamente até jogar Iniciativa ou completar um Descanso Curto ou Longo."
    ]
  },
  {
    "id": "dadiva-do-espirito-da-noite",
    "name": "Dádiva do Espírito da Noite",
    "category": "Dádiva Épica",
    "source": "PHB 2024, p. 211",
    "sourceStatus": "doc",
    "summary": "+1 em qualquer atributo (até 30); Invisível como Ação Bônus e Resistência a quase todo dano em penumbra/escuridão.",
    "prerequisiteText": "Nível 19+",
    "minLevel": 19,
    "abilityBonusOptions": [
      "str",
      "dex",
      "con",
      "int",
      "wis",
      "cha"
    ],
    "abilityBonusAmount": 1,
    "abilityCap": 30,
    "benefits": [
      "superior) Você adquire os seguintes benefícios. Aumento no Valor de Atributo. Aumente um valor de atributo à sua escolha em 1, até no máximo 30. Fundir-se com Sombras. Enquanto estiver em Meia-luz ou Escuridão, você pode se conceder a condição Invisível como uma Ação Bônus. A condição encerra imediatamente após você executar uma ação, uma Ação Bônus ou uma Reação. Forma Sombria. Enquanto estiver em Meia-luz ou Escuridão, você tem Resistência a todos os danos, exceto Psíquico e Radiante.",
      "Nos os céus de Eberron, a a inventora Vi e seus Quebrareparadores Galhos escapam fogem dodo Senhor Senhor das Lâminas das Lâminas e de umeaeronau deem uma queda navelivre aéreaque emqueima em queda, chamas envolta verdes. em chamas verdes!"
    ]
  }
];
