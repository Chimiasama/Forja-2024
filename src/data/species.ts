import { Species } from '../types/dnd2024';

const SRC_CAP4 = 'PHB 2024 PT-BR, Cap. 4';

/**
 * Catálogo das 10 Espécies oficiais do Livro do Jogador D&D 2024.
 */
export const SPECIES: Species[] = [
  {
    "id": "aasimar",
    "name": "Aasimar",
    "source": "Livro do Jogador 2024 (págs. 186–197), pág. 186",
    "sourceStatus": "doc",
    "summary": "Mortais com uma centelha dos Planos Superiores, com Resistência Celestial, Mãos Curativas, truque Luz e Revelação Celestial (nível 3).",
    "lore": [
      "Aasimar (pronuncia-se AH-sih-mar) são mortais que carregam uma centelha dos Planos Superiores dentro de suas almas. Sejam descendentes de um ser angelical ou infundidos com poder celestial, eles podem impulsionar essa centelha para trazer luz, cura e fúria celestial.",
      "Um aasimar pode surgir entre qualquer população de mortais. Eles se parecem com seus pais, mas vivem até 160 anos e têm características que sugerem sua herança celestial, como sardas metálicas, olhos luminosos, uma auréola ou a cor da pele de um anjo."
    ],
    "heightNote": "Médio (1,20–2,10 m) ou Pequeno (0,60–1,20 m)",
    "lifespanNote": "Até 160 anos",
    "creatureType": "Humanoide",
    "baseSpeed": 30,
    "sizes": [
      "Médio",
      "Pequeno"
    ],
    "darkvision": 60,
    "traits": [
      {
        "id": "aasimar-resistencia",
        "name": "Resistência Celestial",
        "description": "Você tem Resistência a dano Necrótico e Radiante."
      },
      {
        "id": "aasimar-visao",
        "name": "Visão no Escuro",
        "description": "Você tem Visão no Escuro com um alcance de 18 metros."
      },
      {
        "id": "aasimar-maos",
        "name": "Mãos Curativas",
        "description": "Você executa uma ação Usar Magia, toca uma criatura e joga um número de d4s igual ao seu Bônus de Proficiência. A criatura restaura número de Pontos de Vida igual ao total jogado. Após usar esse traço, você não pode usá-lo novamente até completar um Descanso Longo."
      },
      {
        "id": "aasimar-luz",
        "name": "Portador da Luz",
        "description": "Você conhece o truque Luz. Carisma é seu atributo de conjuração para isso."
      },
      {
        "id": "aasimar-revelacao",
        "name": "Revelação Celestial",
        "level": 3,
        "description": "Ação Bônus (1×/Descanso Longo, 1 min; escolha a opção cada vez que se transformar): Asas Celestiais (Voo = deslocamento, +BP Radiante 1×/turno), Manto Necrótico (criaturas não aliadas a até 3 m fazem SG CAR ou ficam Amedrontadas até o fim do seu próximo turno, +BP Necrótico 1×/turno) ou Transfiguração Radiante (Luz Plena 3 m/Meia-luz +3 m, causa BP Radiante em 3 m no fim do turno e +BP Radiante 1×/turno)."
      }
    ],
    "lineages": [
      {
        "id": "aasimar-luz-celestial",
        "name": "Revelação: Asas Celestiais",
        "description": "Recebe Deslocamento de Voo igual ao seu Deslocamento e +BP de dano Radiante (1×/turno).",
        "spellsByLevel": [
          {
            "level": 1,
            "name": "Luz",
            "note": "Truque (Carisma)."
          }
        ]
      },
      {
        "id": "aasimar-manto-necrotico",
        "name": "Revelação: Manto Necrótico",
        "description": "Criaturas a até 3 m (SG CAR) ficam Amedrontadas e +BP de dano Necrótico (1×/turno).",
        "spellsByLevel": [
          {
            "level": 1,
            "name": "Luz",
            "note": "Truque (Carisma)."
          }
        ]
      },
      {
        "id": "aasimar-transfiguracao",
        "name": "Revelação: Transfiguração Radiante",
        "description": "Causa BP Radiante em 3 m no fim do turno e +BP Radiante em um ataque/magia (1×/turno).",
        "spellsByLevel": [
          {
            "level": 1,
            "name": "Luz",
            "note": "Truque (Carisma)."
          }
        ]
      }
    ]
  },
  {
    "id": "anao",
    "name": "Anão",
    "source": "Livro do Jogador 2024 (págs. 186–197), pág. 187",
    "sourceStatus": "doc",
    "summary": "Povo vigoroso forjado da terra com Visão no Escuro 36 m, Resistência a Toxinas, Tenacidade Anã (+1 PV/nível) e Conhecimento de Pedras (Sismiconsciência).",
    "lore": [
      "Anões foram criados da terra nos tempos antigos por uma divindade da forja, conhecida por diversos nomes como Moradin e Reorx. Esse deus conferiu aos anões uma afinidade por pedra, metal e pela vida subterrânea, além de torná-los resilientes como as montanhas, com expectativa de vida de cerca de 350 anos.",
      "Baixos e frequentemente barbudos, os anões originais esculpiram cidades e fortalezas nas montanhas e sob a terra."
    ],
    "heightNote": "Cerca de 1,20–1,50 metro de altura",
    "lifespanNote": "Cerca de 350 anos",
    "creatureType": "Humanoide",
    "baseSpeed": 30,
    "sizes": [
      "Médio"
    ],
    "darkvision": 120,
    "bonusHpPerLevel": 1,
    "traits": [
      {
        "id": "anao-visao",
        "name": "Visão no Escuro",
        "description": "Você tem Visão no Escuro com um alcance de 36 metros."
      },
      {
        "id": "anao-resiliencia",
        "name": "Resistência a Toxinas",
        "description": "Você tem Resistência a Dano Venenoso. Você também tem Vantagem nas salvaguardas que realizar para evitar ou encerrar a condição Envenenado."
      },
      {
        "id": "anao-tenacidade",
        "name": "Tenacidade Anã",
        "description": "Seus Pontos de Vida máximos aumentam em 1, e novamente em 1, sempre que você atinge um nível de personagem."
      },
      {
        "id": "anao-sismico",
        "name": "Conhecimento de Pedras",
        "description": "Como uma Ação Bônus, você adquire Sismiconsciência com um alcance de 18 metros por 10 minutos. Você deve estar em, ou tocar, uma superfície de pedra para usar a Sismiconsciência. A pedra pode ser natural ou trabalhada. Você pode usar essa Ação Bônus um número de vezes igual ao seu Bônus de Proficiência, e você restaura todos os usos gastos quando completa um Descanso Longo."
      }
    ]
  },
  {
    "id": "draconato",
    "name": "Draconato",
    "source": "Livro do Jogador 2024 (págs. 186–197), pág. 188",
    "sourceStatus": "doc",
    "summary": "Descendentes de dragões cromáticos e metálicos com Herança Dracônica, Ataque de Sopro (d10 escalável), Resistência a dano e Voo Dracônico (nível 5).",
    "lore": [
      "Os ancestrais dos draconatos nasceram dos ovos de dragões cromáticos e metálicos. Os draconatos parecem dragões bípedes sem asas — escamosos, de olhos brilhantes, com ossos grossos e chifres na cabeça."
    ],
    "heightNote": "Cerca de 1,50–2,10 metros de altura",
    "creatureType": "Humanoide",
    "baseSpeed": 30,
    "sizes": [
      "Médio"
    ],
    "darkvision": 60,
    "traits": [
      {
        "id": "drac-heranca",
        "name": "Herança Dracônica",
        "description": "Sua linhagem deriva de um progenitor dracônico. Escolha o tipo de dragão da tabela Herança Dracônica. Sua escolha afeta suas características de Ataque de Sopro e Resistência a Dano, bem como sua aparência."
      },
      {
        "id": "drac-sopro",
        "name": "Ataque de Sopro",
        "description": "Ao executar a ação Atacar no seu turno, você pode substituir um de seus ataques por uma emissão de energia mágica em um Cone de 4,5 metros ou em uma Linha de 9 metros de comprimento e 1,5 metros de largura (escolha a forma a cada vez). Cada criatura nessa área deve realizar uma salvaguarda de Destreza (CD 8 + seu modificador de Constituição e seu Bônus de Proficiência). Se falhar, uma criatura sofre 1d10 pontos de dano do tipo determinado por seu traço Herança Dracônica. Em caso de sucesso, uma criatura sofre metade do dano. Esse dano aumenta em 1d10 quando você atinge os níveis de personagem 5 (2d10), 11 (3d10) e 17 (4d10).\n\nVocê pode usar esse Ataque de Sopro um número de vezes igual ao seu Bônus de Proficiência, e você restaura todos os usos gastos quando completa um Descanso Longo."
      },
      {
        "id": "drac-resistencia",
        "name": "Resistência a Dano",
        "description": "Você tem Resistência ao tipo de dano determinado por seu traço Herança Dracônica."
      },
      {
        "id": "drac-visao",
        "name": "Visão no Escuro",
        "description": "Você tem Visão no Escuro com um alcance de 18 metros."
      },
      {
        "id": "drac-voo",
        "name": "Voo Dracônico",
        "level": 5,
        "description": "No nível 5 do personagem, você pode canalizar magia dracônica para beneficiar de um voo temporário. Como uma Ação Bônus, você cria asas espectrais nas costas que duram 10 minutos ou até que você as retraia (nenhuma ação é necessária) ou tem a condição Incapacitado. Pela duração, você tem um Deslocamento de Voo igual ao seu Deslocamento. Suas asas parecem feitas da mesma energia que o seu Ataque de Sopro. Após usar esse traço, você não pode usá-lo novamente até completar um Descanso Longo."
      }
    ],
    "lineages": [
      {
        "id": "drac-azul",
        "name": "Azul (Elétrico)",
        "description": "Sopro e Resistência a dano Elétrico."
      },
      {
        "id": "drac-branco",
        "name": "Branco (Gélido)",
        "description": "Sopro e Resistência a dano Gélido."
      },
      {
        "id": "drac-bronze",
        "name": "Bronze (Elétrico)",
        "description": "Sopro e Resistência a dano Elétrico."
      },
      {
        "id": "drac-cobre",
        "name": "Cobre (Ácido)",
        "description": "Sopro e Resistência a dano Ácido."
      },
      {
        "id": "drac-latao",
        "name": "Latão (Ígneo)",
        "description": "Sopro e Resistência a dano Ígneo."
      },
      {
        "id": "drac-negro",
        "name": "Negro (Ácido)",
        "description": "Sopro e Resistência a dano Ácido."
      },
      {
        "id": "drac-ouro",
        "name": "Ouro (Ígneo)",
        "description": "Sopro e Resistência a dano Ígneo."
      },
      {
        "id": "drac-prata",
        "name": "Prata (Gélido)",
        "description": "Sopro e Resistência a dano Gélido."
      },
      {
        "id": "drac-verde",
        "name": "Verde (Venenoso)",
        "description": "Sopro e Resistência a dano Venenoso."
      },
      {
        "id": "drac-vermelho",
        "name": "Vermelho (Ígneo)",
        "description": "Sopro e Resistência a dano Ígneo."
      }
    ]
  },
  {
    "id": "elfo",
    "name": "Elfo",
    "source": "Livro do Jogador 2024 (págs. 186–197), págs. 189–190",
    "sourceStatus": "doc",
    "summary": "Seres feéricos de orelhas pontudas e cerca de 750 anos de vida, com Visão no Escuro, Linhagem Élfica mágica (Alto Elfo, Drow ou Elfo Silvestre), Ancestralidade Feérica, Sentidos Aguçados e Transe.",
    "lore": [
      "Criados por Corellon, os primeiros elfos podiam mudar de forma à vontade. Essa habilidade foi perdida quando Corellon os amaldiçoou por conspirarem com Lolth, que falhou em usurpar seu domínio. Após a queda de Lolth no Abismo, a maioria dos elfos a renunciou e recebeu o perdão de Corellon, mas o que ele havia tomado deles se perdeu para sempre.",
      "Impossibilitados de mudar de forma à vontade, os elfos recuaram para Faéria, onde sua tristeza aumentou sob a influência daquele plano. Com o tempo, a curiosidade levou muitos a explorar outros planos de existência, incluindo mundos do Plano Material.",
      "Elfos possuem orelhas pontudas e não têm pelos faciais ou corporais. Vivem cerca de 750 anos e não dormem, mas entram em transe para descansar, mantendo a consciência do ambiente enquanto revisitam memórias e meditações.",
      "Um ambiente transforma sutilmente os elfos depois que eles o habitam por um milênio ou mais, e lhes concede certos tipos de magia. Altos elfos, drow e elfos silvestres são exemplos de elfos transformados assim."
    ],
    "heightNote": "Cerca de 1,50–1,80 metro de altura",
    "lifespanNote": "Cerca de 750 anos",
    "creatureType": "Humanoide",
    "baseSpeed": 30,
    "sizes": [
      "Médio"
    ],
    "darkvision": 60,
    "extraSkillChoiceCount": 1,
    "extraSkillChoiceLabel": "Sentidos Aguçados",
    "extraSkillOptions": [
      "insight",
      "perception",
      "survival"
    ],
    "traits": [
      {
        "id": "elfo-visao",
        "name": "Visão no Escuro",
        "description": "Você tem Visão no Escuro com um alcance de 18 metros (Drow aumenta para 36 metros)."
      },
      {
        "id": "elfo-linhagem",
        "name": "Linhagem Élfica",
        "description": "Você é de uma linhagem que lhe concede habilidades sobrenaturais. Escolha uma linhagem da tabela Linhagem Élfica. Você adquire o benefício de nível 1 dessa linhagem.\n\nAo atingir os níveis 3 e 5, você aprende uma magia de círculo superior, conforme indicado na tabela. Essa magia está sempre preparada e pode ser conjurada uma vez sem usar um espaço de magia, restaurando essa capacidade ao completar um Descanso Longo.\n\nAlém disso, você pode conjurá-la usando qualquer espaço de magia apropriado que possua. Inteligência, Sabedoria ou Carisma é seu atributo de conjuração para as magias que você conjura com este traço (escolha o atributo quando selecionar a linhagem)."
      },
      {
        "id": "elfo-ancestralidade",
        "name": "Ancestralidade Feérica",
        "description": "Você tem Vantagem ao realizar salvaguardas para evitar ou encerrar a condição Enfeitiçado."
      },
      {
        "id": "elfo-sentidos",
        "name": "Sentidos Aguçados",
        "description": "Você tem proficiência na perícia Intuição, Percepção ou Sobrevivência."
      },
      {
        "id": "elfo-transe",
        "name": "Transe",
        "description": "Você pode completar um Descanso Longo em 4 horas ao meditar, sem a necessidade de dormir, mantendo a consciência, e magia não pode forçá-lo a dormir."
      }
    ],
    "lineages": [
      {
        "id": "alto-elfo",
        "name": "Alto Elfo",
        "lore": "Altos elfos receberam magia das encruzilhadas entre Faéria e o Plano Material. Em alguns mundos, esses elfos são conhecidos por outros nomes, como elfos solares ou lunares em Reinos Esquecidos, Silvanesti e Qualinesti em Dragonlance, e Aereni em Eberron.",
        "description": "Você conhece o truque Prestidigitação Arcana. Sempre que completar um Descanso Longo, você pode substituir este truque por um truque diferente da lista de magias de Mago.",
        "allowsSpellcastingAbilityChoice": true,
        "spellcastingNote": "INT, SAB ou CAR (escolhido ao selecionar a linhagem). Magias de 3º e 5º nível sempre preparadas (1×/Descanso Longo sem espaço).",
        "extraTraits": [
          "Nível 1: Truque Prestidigitação Arcana (trocável após Descanso Longo por outro truque de Mago)",
          "Nível 3: Detectar Magia",
          "Nível 5: Passo Nebuloso"
        ],
        "spellsByLevel": [
          {
            "level": 1,
            "name": "Prestidigitação Arcana",
            "note": "Truque. Pode ser substituído ao completar um Descanso Longo por outro truque da lista de Mago."
          },
          {
            "level": 3,
            "name": "Detectar Magia",
            "note": "Sempre preparada; 1× sem espaço por Descanso Longo."
          },
          {
            "level": 5,
            "name": "Passo Nebuloso",
            "note": "Sempre preparada; 1× sem espaço por Descanso Longo."
          }
        ]
      },
      {
        "id": "drow",
        "name": "Drow",
        "lore": "Os drow normalmente residem em Umbraeterna, que os moldou. Embora alguns indivíduos e sociedades drow evitem essa região, eles ainda carregam sua magia. No cenário de Eberron, os drow habitam florestas tropicais e ruínas ciclópicas no continente de Xen'drik.",
        "description": "O alcance da sua Visão no Escuro aumenta para 36 metros. Você também conhece o truque Luzes Dançantes.",
        "overrideDarkvisionFeet": 120,
        "allowsSpellcastingAbilityChoice": true,
        "spellcastingNote": "INT, SAB ou CAR (escolhido ao selecionar a linhagem). Magias de 3º e 5º nível sempre preparadas (1×/Descanso Longo sem espaço).",
        "extraTraits": [
          "Nível 1: Visão no Escuro aumenta para 36 metros · Truque Luzes Dançantes",
          "Nível 3: Fogo das Fadas",
          "Nível 5: Escuridão"
        ],
        "spellsByLevel": [
          {
            "level": 1,
            "name": "Luzes Dançantes",
            "note": "Truque."
          },
          {
            "level": 3,
            "name": "Fogo das Fadas",
            "note": "Sempre preparada; 1× sem espaço por Descanso Longo."
          },
          {
            "level": 5,
            "name": "Escuridão",
            "note": "Sempre preparada; 1× sem espaço por Descanso Longo."
          }
        ]
      },
      {
        "id": "elfo-silvestre",
        "name": "Elfo Silvestre",
        "lore": "Elfos silvestres, também conhecidos como elfos selvagens, elfos verdes e elfos dos bosques, carregam a magia das florestas primitivas. Grugach são elfos silvestres reclusos de Greyhawk, enquanto Kagonesti e Tairnadal são elfos silvestres de Dragonlance e Eberron, respectivamente.",
        "description": "Seu Deslocamento aumenta para 10,5 metros. Você também conhece o truque Arte Druídica.",
        "overrideSpeedFeet": 35,
        "allowsSpellcastingAbilityChoice": true,
        "spellcastingNote": "INT, SAB ou CAR (escolhido ao selecionar a linhagem). Magias de 3º e 5º nível sempre preparadas (1×/Descanso Longo sem espaço).",
        "extraTraits": [
          "Nível 1: Deslocamento aumenta para 10,5 metros · Truque Arte Druídica",
          "Nível 3: Passos Largos",
          "Nível 5: Passo Sem Rastro"
        ],
        "spellsByLevel": [
          {
            "level": 1,
            "name": "Arte Druídica",
            "note": "Truque."
          },
          {
            "level": 3,
            "name": "Passos Largos",
            "note": "Sempre preparada; 1× sem espaço por Descanso Longo."
          },
          {
            "level": 5,
            "name": "Passo Sem Rastro",
            "note": "Sempre preparada; 1× sem espaço por Descanso Longo."
          }
        ]
      }
    ]
  },
  {
    "id": "gnomo",
    "name": "Gnomo",
    "source": "Livro do Jogador 2024 (págs. 186–197), pág. 191",
    "sourceStatus": "doc",
    "summary": "Pequenos inventores e ilusionistas que vivem cerca de 425 anos, com Astúcia de Gnomo (Vantagem em SG INT/SAB/CAR) e Linhagem Gnômica (Rochas ou Bosque).",
    "lore": [
      "Gnomos são seres mágicos criados por deuses da invenção, ilusões e vida subterrânea. São um povo pequeno com olhos grandes e orelhas pontudas, que vivem cerca de 425 anos."
    ],
    "heightNote": "Cerca de 0,90–1,20 metro de altura",
    "lifespanNote": "Cerca de 425 anos",
    "creatureType": "Humanoide",
    "baseSpeed": 30,
    "sizes": [
      "Pequeno"
    ],
    "darkvision": 60,
    "traits": [
      {
        "id": "gnomo-visao",
        "name": "Visão no Escuro",
        "description": "Você tem Visão no Escuro com um alcance de 18 metros."
      },
      {
        "id": "gnomo-astucia",
        "name": "Astúcia de Gnomo",
        "description": "Você tem Vantagem em salvaguardas de Inteligência, Sabedoria e Carisma."
      },
      {
        "id": "gnomo-linhagem",
        "name": "Linhagem Gnômica",
        "description": "Você pertence a uma linhagem que lhe confere habilidades sobrenaturais. Escolha uma das seguintes opções; sua escolha determina se Inteligência, Sabedoria ou Carisma é seu atributo de conjuração para as magias desse traço (escolha o atributo quando selecionar a linhagem): Gnomo das Rochas (Prestidigitação Arcana e Reparar, mais até 3 dispositivos mecânicos minúsculos de CA 5, 1 PV) ou Gnomo do Bosque (Ilusão Menor e Falar com Animais sempre preparada, usos grátis = Bônus de Proficiência por Descanso Longo)."
      }
    ],
    "lineages": [
      {
        "id": "gnomo-rochas",
        "name": "Gnomo das Rochas",
        "description": "Conhece os truques Prestidigitação Arcana e Reparar (grafado Consertar na pág. 191). Pode gastar 10 minutos para criar até 3 dispositivos mecânicos minúsculos (CA 5, 1 PV) que duram 8 h e ativam um efeito de Prestidigitação Arcana como Ação Bônus.",
        "allowsSpellcastingAbilityChoice": true,
        "spellsByLevel": [
          {
            "level": 1,
            "name": "Prestidigitação Arcana",
            "note": "Truque."
          },
          {
            "level": 1,
            "name": "Reparar",
            "note": "Truque."
          }
        ]
      },
      {
        "id": "gnomo-bosque",
        "name": "Gnomo do Bosque",
        "description": "Conhece o truque Ilusão Menor e tem Falar com Animais sempre preparada (conjurável sem espaço um número de vezes igual ao BP/Descanso Longo).",
        "allowsSpellcastingAbilityChoice": true,
        "spellsByLevel": [
          {
            "level": 1,
            "name": "Ilusão Menor",
            "note": "Truque."
          },
          {
            "level": 1,
            "name": "Falar com Animais",
            "note": "Sempre preparada; BP× sem espaço por Descanso Longo."
          }
        ]
      }
    ]
  },
  {
    "id": "golias",
    "name": "Golias",
    "source": "Livro do Jogador 2024 (págs. 186–197), pág. 192",
    "sourceStatus": "doc",
    "summary": "Descendentes de gigantes com Deslocamento 10,5 m, Ancestralidade Gigante (6 dons), Forma Grande (nível 5) e Porte Poderoso (capacidade de carga dobrada).",
    "lore": [
      "Os golias, que se destacam pela altura, são descendentes distantes de gigantes. Cada um possui bênçãos sobrenaturais como crescimento rápido e capacidade de alcançar temporariamente a estatura de seus parentes gigantes."
    ],
    "heightNote": "Cerca de 2,10–2,40 metros de altura",
    "creatureType": "Humanoide",
    "baseSpeed": 35,
    "sizes": [
      "Médio"
    ],
    "traits": [
      {
        "id": "golias-ancestralidade",
        "name": "Ancestralidade Gigante",
        "description": "Escolha um benefício de gigante abaixo (usos = BP, recarrega em Descanso Longo)."
      },
      {
        "id": "golias-forma",
        "name": "Forma Grande",
        "level": 5,
        "description": "A partir do nível 5 de personagem, você pode alterar seu tamanho para Grande como uma Ação Bônus se estiver em um espaço grande o suficiente. Essa transformação se mantém por 10 minutos ou até que você a encerrar (nenhuma ação é necessária). Pela duração, você tem Vantagem em testes de Força, e seu Deslocamento aumenta em 3 metros. Após usar este traço, você não pode utilizá-lo novamente até completar um Descanso Longo."
      },
      {
        "id": "golias-porte",
        "name": "Porte Poderoso",
        "description": "Vantagem em testes de atributo para encerrar a condição Imobilizado. Conta como um tamanho maior ao determinar sua capacidade de carga."
      }
    ],
    "lineages": [
      {
        "id": "gigante-gelo",
        "name": "Arrepio do Gelo (Gigante do Gelo)",
        "description": "Ao causar dano em ataque: +1d6 Gélido e −3 m de Deslocamento no alvo até o início do seu próximo turno."
      },
      {
        "id": "gigante-fogo",
        "name": "Queimadura de Fogo (Gigante de Fogo)",
        "description": "Ao causar dano em ataque: +1d10 Ígneo no alvo."
      },
      {
        "id": "gigante-pedra",
        "name": "Resistência da Pedra (Gigante da Pedra)",
        "description": "Reação ao sofrer dano: reduz em 1d12 + CON."
      },
      {
        "id": "gigante-nuvens",
        "name": "Salto da Nuvem (Gigante das Nuvens)",
        "description": "Ação Bônus: teleporta-se magicamente até 9 metros para espaço desocupado à vista."
      },
      {
        "id": "gigante-colina",
        "name": "Tombo da Colina (Gigante da Colina)",
        "description": "Ao causar dano em ataque a criatura Grande ou menor: deixa-a Caída."
      },
      {
        "id": "gigante-tempestade",
        "name": "Trovão da Tempestade (Gigante da Tempestade)",
        "description": "Reação ao sofrer dano de criatura a até 18 m: causa 1d8 Trovejante a ela."
      }
    ]
  },
  {
    "id": "humano",
    "name": "Humano",
    "source": "Livro do Jogador 2024 (págs. 186–197), pág. 193",
    "sourceStatus": "doc",
    "summary": "Versáteis e ambiciosos, começam com Inspiração Heroica após Descanso Longo (Eficiente), uma perícia extra (Hábil) e um Talento de Origem adicional (Versátil).",
    "lore": [
      "Presentes em todo o multiverso, os humanos são variados e numerosos, buscando alcançar o máximo em seus anos de vida. Acredita-se que uma das primeiras reuniões humanas ocorreu em Sigil, onde nasceu o idioma Comum."
    ],
    "heightNote": "Médio (1,20–2,10 m) ou Pequeno (0,60–1,20 m)",
    "creatureType": "Humanoide",
    "baseSpeed": 30,
    "sizes": [
      "Médio",
      "Pequeno"
    ],
    "extraOriginFeatCount": 1,
    "extraSkillChoiceCount": 1,
    "extraSkillChoiceLabel": "Hábil",
    "traits": [
      {
        "id": "humano-eficiente",
        "name": "Eficiente",
        "description": "Você adquire Inspiração Heroica sempre que completar um Descanso Longo."
      },
      {
        "id": "humano-habil",
        "name": "Hábil",
        "description": "Você adquire proficiência em uma perícia à sua escolha."
      },
      {
        "id": "humano-versatil",
        "name": "Versátil",
        "description": "Você adquire um talento de Origem à sua escolha (veja o capítulo 5). Habilidoso é recomendado."
      }
    ]
  },
  {
    "id": "orc",
    "name": "Orc",
    "source": "Livro do Jogador 2024 (págs. 186–197), pág. 194",
    "sourceStatus": "doc",
    "summary": "Fortes e determinados, com Pico de Adrenalina (Correr Bônus + PV Temporários), Visão no Escuro 36 m e Vigor Implacável (fica com 1 PV).",
    "lore": [
      "Os orcs atribuem sua origem a Gruumsh, que dotou seus filhos com resistência, determinação e a habilidade de enxergar na escuridão."
    ],
    "heightNote": "Cerca de 1,80–2,10 metros de altura",
    "creatureType": "Humanoide",
    "baseSpeed": 30,
    "sizes": [
      "Médio"
    ],
    "darkvision": 120,
    "traits": [
      {
        "id": "orc-adrenalina",
        "name": "Pico de Adrenalina",
        "description": "Você pode executar a ação Correr como uma Ação Bônus. Ao executar isso, você adquire um número de Pontos de Vida Temporários igual ao seu Bônus de Proficiência. Você pode usar este traço um número de vezes igual ao seu Bônus de Proficiência, e você restaura todos os usos gastos quando completa um Descanso Curto ou Longo."
      },
      {
        "id": "orc-visao",
        "name": "Visão no Escuro",
        "description": "Você tem Visão no Escuro com um alcance de 36 metros."
      },
      {
        "id": "orc-vigor",
        "name": "Vigor Implacável",
        "description": "Ao ser reduzido a 0 Pontos de Vida, mas não morto imediatamente, você fica com 1 Ponto de Vida. Após usar este traço, você não pode fazê-lo novamente até completar um Descanso Longo."
      }
    ]
  },
  {
    "id": "halfling",
    "name": "Pequenino",
    "source": "Livro do Jogador 2024 (págs. 186–197), pág. 195",
    "sourceStatus": "doc",
    "summary": "Ágeis e afortunados (vivem ~150 anos), com Corajoso, Agilidade Pequenina, Sorte (re-rola 1 no d20) e Furtividade Natural.",
    "lore": [
      "Guiados por deuses que valorizam a vida, o lar e a lareira, os pequeninos buscam paraísos bucólicos, mas muitos embarcam em jornadas graças à lendária \"sorte dos pequeninos\"."
    ],
    "heightNote": "Cerca de 0,60–0,90 metro de altura",
    "lifespanNote": "Cerca de 150 anos",
    "creatureType": "Humanoide",
    "baseSpeed": 30,
    "sizes": [
      "Pequeno"
    ],
    "traits": [
      {
        "id": "peq-corajoso",
        "name": "Corajoso",
        "description": "Você tem Vantagem nas salvaguardas que realizar para evitar ou encerrar a condição Amedrontado."
      },
      {
        "id": "peq-agilidade",
        "name": "Agilidade Pequenina",
        "description": "Você pode se mover pelo espaço de qualquer criatura que seja um tamanho maior que você, mas você não pode parar no mesmo espaço."
      },
      {
        "id": "peq-sorte",
        "name": "Sorte",
        "description": "Ao tirar 1 no D20 de um Teste de D20, você pode jogar novamente o dado e deve usar a nova jogada."
      },
      {
        "id": "peq-furtividade",
        "name": "Furtividade Natural",
        "description": "Pode executar Esconder mesmo encoberto apenas por uma criatura ao menos um tamanho maior."
      }
    ]
  },
  {
    "id": "tiferino",
    "name": "Tiferino",
    "source": "Livro do Jogador 2024 (págs. 186–197), págs. 196–197",
    "sourceStatus": "doc",
    "summary": "Portadores de herança dos Planos Inferiores com Visão no Escuro 18 m, Legado Ínfero (Abissal, Ctônico ou Infernal) e truque Taumaturgia.",
    "lore": [
      "Os tiferinos nascem nos Planos Inferiores ou têm ancestrais que se originaram lá. Sua conexão representa o legado ínfero do tiferino, prometendo poder sem influenciar sua perspectiva moral."
    ],
    "heightNote": "Médio (1,20–2,10 m) ou Pequeno (0,90–1,20 m)",
    "creatureType": "Humanoide",
    "baseSpeed": 30,
    "sizes": [
      "Médio",
      "Pequeno"
    ],
    "darkvision": 60,
    "traits": [
      {
        "id": "tif-visao",
        "name": "Visão no Escuro",
        "description": "Você tem Visão no Escuro com um alcance de 18 metros."
      },
      {
        "id": "tif-legado",
        "name": "Legado Ínfero",
        "description": "Você é o portador de um legado que lhe confere poderes sobrenaturais. Escolha um legado da tabela Legados Ínferos. Você adquire o benefício de nível 1 do legado escolhido.\n\nAo atingir os níveis de personagem 3 e 5, você aprende magias de círculo superior, conforme indicado na tabela. Essas magias estão sempre preparadas e podem ser conjuradas uma vez sem usar um espaço de magia, sendo restauradas quando completa um Descanso Longo.\n\nAlém disso, você pode conjurá-las utilizando qualquer espaço de magia que possua do círculo correspondente. Atributos como Inteligência, Sabedoria ou Carisma servem como seu atributo de conjuração para essas magias (escolha um atributo ao selecionar o legado)."
      },
      {
        "id": "tif-presenca",
        "name": "Presença Sobrenatural",
        "description": "Você conhece o truque Taumaturgia. Ao conjurar com este traço, a magia usa o mesmo atributo de conjuração que você usa para sua Característica Legado Ínfero. Legados Ínferos Legado Nível 1 Nível 3 Nível 5 Abissal Você tem Resistência a dano Venenoso. Você também Raio Nauseante Paralisar Pessoa Vitalidade Vazia Raio do Enfraquecimento Repreensão Diabólica Escuridão conhece o truque Rajada de Veneno. Ctônico Você tem Resistência a dano Necrótico. Você também conhece o truque Toque Necrótico. Infernal Você tem Resistência a dano Ígneo. Você também conhece o truque Raio de Fogo. As Gêmeas Weathermay-Foxgrove, Gennifer e Laurie, junto com os detetives Alanik Ray e Arthur Sedgwick, As gêmeas Gennifer juntamente lutam paraWeathermay-Foxgrove, escapar dos horrores do Casteloe Laurie, Ravenloft. com os investigadores Alanik Ray e Arthur Sedgwick, lutam para escapar dos horrores do Castelo Ravenloft."
      }
    ],
    "lineages": [
      {
        "id": "tiferino-abissal",
        "name": "Abissal",
        "lore": "A entropia do Abismo, o caos do Pandemônio e o desespero do Cárceri atraem os tiferinos com legado abissal.",
        "description": "Resistência a dano Venenoso. Conhece o truque Rajada de Veneno.",
        "allowsSpellcastingAbilityChoice": true,
        "spellcastingNote": "INT, SAB ou CAR (compartilhado com Taumaturgia).",
        "extraTraits": [
          "Nível 1: Resistência Venenoso · Rajada de Veneno",
          "Nível 3: Raio Nauseante",
          "Nível 5: Paralisar Pessoa"
        ],
        "spellsByLevel": [
          {
            "level": 1,
            "name": "Rajada de Veneno",
            "note": "Truque."
          },
          {
            "level": 1,
            "name": "Taumaturgia",
            "note": "Truque (Presença Sobrenatural)."
          },
          {
            "level": 3,
            "name": "Raio Nauseante",
            "note": "Sempre preparada; 1× sem espaço por Descanso Longo."
          },
          {
            "level": 5,
            "name": "Paralisar Pessoa",
            "note": "Sempre preparada; 1× sem espaço por Descanso Longo."
          }
        ]
      },
      {
        "id": "tiferino-ctonico",
        "name": "Ctônico",
        "lore": "Os tiferinos com legado ctônico sentem o puxão de Cárceri, a ganância de Gehenna e a escuridão de Hades.",
        "description": "Resistência a dano Necrótico. Conhece o truque Toque Necrótico.",
        "allowsSpellcastingAbilityChoice": true,
        "spellcastingNote": "INT, SAB ou CAR (compartilhado com Taumaturgia).",
        "extraTraits": [
          "Nível 1: Resistência Necrótico · Toque Necrótico",
          "Nível 3: Vitalidade Vazia",
          "Nível 5: Raio do Enfraquecimento"
        ],
        "spellsByLevel": [
          {
            "level": 1,
            "name": "Toque Necrótico",
            "note": "Truque."
          },
          {
            "level": 1,
            "name": "Taumaturgia",
            "note": "Truque (Presença Sobrenatural)."
          },
          {
            "level": 3,
            "name": "Vitalidade Vazia",
            "note": "Sempre preparada; 1× sem espaço por Descanso Longo."
          },
          {
            "level": 5,
            "name": "Raio do Enfraquecimento",
            "note": "Sempre preparada; 1× sem espaço por Descanso Longo."
          }
        ]
      },
      {
        "id": "tiferino-infernal",
        "name": "Infernal",
        "lore": "O legado infernal liga os tiferinos aos Nove Infernos, Gehenna e aos campos de batalha de Aqueronte.",
        "description": "Resistência a dano Ígneo. Conhece o truque Raio de Fogo.",
        "allowsSpellcastingAbilityChoice": true,
        "spellcastingNote": "INT, SAB ou CAR (compartilhado com Taumaturgia).",
        "extraTraits": [
          "Nível 1: Resistência Ígneo · Raio de Fogo",
          "Nível 3: Repreensão Diabólica",
          "Nível 5: Escuridão"
        ],
        "spellsByLevel": [
          {
            "level": 1,
            "name": "Raio de Fogo",
            "note": "Truque."
          },
          {
            "level": 1,
            "name": "Taumaturgia",
            "note": "Truque (Presença Sobrenatural)."
          },
          {
            "level": 3,
            "name": "Repreensão Diabólica",
            "note": "Sempre preparada; 1× sem espaço por Descanso Longo."
          },
          {
            "level": 5,
            "name": "Escuridão",
            "note": "Sempre preparada; 1× sem espaço por Descanso Longo."
          }
        ]
      }
    ]
  }
];
