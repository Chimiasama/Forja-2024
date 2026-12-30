import { GlossaryEntry } from '../glossary';

/**
 * Conteúdo de referência traduzido integralmente para PT-BR de:
 * Forgotten Realms: Adventures in Faerûn (2025) [FR 25].
 * Nota: Subclasses, antecedentes, talentos e magias de jogador de Faerûn pertencem
 * ao livro complementar "Forgotten Realms: Heroes of Faerûn".
 */
export const FR_2025_GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    id: 'fr25-destinos-epicos',
    term: 'Destinos Épicos (FR 25)',
    category: 'Regra',
    summary:
      'Arcos narrativos planejados entre jogador e Mestre com marcos por nível (talentos, dádivas sobrenaturais, itens mágicos ou benefícios de campanha).',
    details: [
      'Como Funciona: Trabalhe com o Mestre para definir marcos ligados a níveis específicos de personagem (ex.: patamares de jogo). Ao atingir cada marco, o destino se manifesta por meio de talentos, dádivas sobrenaturais, itens mágicos ou recompensas especiais.',
      'Um destino épico nunca é imutável: o personagem pode tentar rejeitá-lo, ou o jogador e o Mestre podem alterá-lo ao longo da campanha. Caso concedam poder acima da média, recomenda-se distribuir benefícios equivalentes ao restante do grupo.',
      'Exemplo — Herdeiro do Trono: Antecedente Nobre no nv. 1; treinamento intensivo no nv. 4 (talento Especialista em Perícia); ascensão ao trono no nv. 11 (item mágico Lendário); visão do futuro no nv. 17 (Amuleto que permite conjurar Sexto Sentido uma vez em si mesmo).',
      'Exemplo — Pupilo do Arquimago: Antecedente Sábio no nv. 1; desaparecimento do mestre no nv. 5 (herda o grimório do arquimago); resgate/retorno no nv. 12 (talento como Tocado pelas Fadas ou Tocado pelas Sombras); herança da torre no nv. 17 (adiciona a instalação especial Semiplano ao Bastião).',
    ],
  },
  {
    id: 'fr25-cristal-calimemnon',
    term: 'Cristal de Calimemnon (FR 25)',
    category: 'Regra',
    summary:
      'Item Maravilhoso, Artefato (requer sintonização). Diamante de 60 faces que aprisiona os senhores gênios Calim e Memnon; concede voo, aura gélida e 6 raios de dano/cura.',
    details: [
      'Foco Arcano: Pode ser usado como Foco Arcano. Voo: Deslocamento de Voo de 9 m (pairar).',
      'Magias (CD 18): Criar ou Destruir Água, Aumentar/Reduzir, Invisibilidade (apenas em si) e Imagem Maior.',
      'Aura de Frio: Emanação de 6 m centrada no cristal. Criaturas que entram ou terminam o turno lá sofrem 2d6 de dano Gélido (1×/turno). Você é imune enquanto sintonizado e pode ativar/desativar com ação de Magia.',
      'Raios de Cura/Dano: Como ação de Magia, dispara 6 raios em alvos a até 18 m. Raio de Dano: salvaguarda de Destreza CD 18 (6d6 + 6 Radiante, metade em sucesso). Raio de Cura: recupera 2d6 + 2 PV.',
      'Propriedades Aleatórias: 1 benéfica menor, 1 benéfica maior, 1 prejudicial menor e 1 prejudicial maior.',
    ],
  },
  {
    id: 'fr25-coroa-chifres',
    term: 'Coroa de Chifres (FR 25)',
    category: 'Regra',
    summary:
      'Item Maravilhoso, Artefato (requer sintonização). Artefato senciente e amaldiçoado de Myrkul; concede imunidade Necrótica, aura de medo, Cone de Mortos-Vivos e Palavra de Poder: Matar.',
    details: [
      'Maldição: Remover apenas com Desejo ou vontade de Myrkul. Vinculada (não remove voluntariamente), tendência muda para Neutro e Mau, e transformação lenta em Lich em 365 dias (10% cumulativo por uso de Cone ou Mão de Myrkul).',
      'Cone de Mortos-Vivos: Ação de Magia, Cone de 18 m, salvaguarda de Constituição CD 18, 4d8 Necrótico (metade em sucesso). Humanoides mortos erguem-se como Espectro no início do próximo turno.',
      'Imunidade e Aura: Imunidade a dano Necrótico. Aura de Medo em Emanação de 18 m (CD 16 Sabedoria ou Amedrontado; foge pelo caminho seguro; desativável como Ação Bônus).',
      'Mão de Myrkul e Teleporte: Conjura Palavra de Poder: Matar 1×/aurora (Humanoides mortos viram Aparição/Wraith) e Teleporte 1× a cada 7 dias.',
      'Senciência e Destruição: Neutro e Mau, Int 10, Sab 16, Car 19, Visão no Escuro 36 m. Destruída se usada por Kelemvor sentado no trono do Castelo dos Ossos.',
    ],
  },
  {
    id: 'fr25-broche-harpista',
    term: 'Broche dos Harpistas (FR 25)',
    category: 'Regra',
    summary:
      'Item Maravilhoso, Incomum (Prata) ou Raro (Ouro) (requer sintonização). Mascara tendência, tipo de criatura e localização sob uma persona Harpista.',
    details: [
      'Persona: Ao sintonizar, escolha uma persona Harpista (tendência e tipo de criatura). Magias que detectam tipo, tendência ou localização registram a persona escolhida.',
      'Broche de Prata (Incomum): Define uma linha de pensamento geral de até 25 palavras; leituras mentais detectam essa linha (ação Estudar, Investigação CD 13 para perceber que é pré-programada).',
      'Broche de Ouro (Raro): Permite conjurar Indetectável em si mesmo com duração permanente até desativar (sem ação), remover ou encerrar a sintonização.',
    ],
  },
  {
    id: 'fr25-maravilha-mecanica',
    term: 'Maravilha Mecânica (FR 25)',
    category: 'Regra',
    summary:
      'Item Maravilhoso, Raridade Variada. Constructo semiautônomo movido a corda (1 min com ação Utilizar): Doméstica, Voadora, Girocóptero ou de Mobilidade.',
    details: [
      'Doméstica (Incomum): Opera por 10 dias. Constructo Médio, CA 9, PV 5 (1d8+1), Deslocamento 9 m, Imune a Veneno/Exaustão/Envenenado. Determinação Mecânica (salva CON CD 5+dano para cair a 1 PV).',
      'Voadora (Comum): Opera por 24 horas. Constructo Miúdo, CA 12, PV 2 (1d4), Deslocamento 1,5 m / Voo 9 m. Ação Bônus Carrilhão: aliado a até 18 m tem Vantagem no próximo teste com Instrumento Musical ou Ferramentas de Funileiro.',
      'Girocóptero (Raro): Opera por 8 horas. Veículo Enorme (225 kg), CA 14, PV 50, Deslocamento 1,5 m / Voo 6 m, carga máx. 900 kg. 8 cordas espectrais permitem planar (1,5 m horizontal por 0,3 m de queda; alcance máx. 150 m).',
      'Mobilidade (Comum): Opera por 24 horas. Casco metálico pessoal que eleva seu Deslocamento para 9 m e não pode ser removido contra sua vontade.',
    ],
  },
  {
    id: 'fr25-orbe-damara',
    term: 'Orbe de Damara (FR 25)',
    category: 'Regra',
    summary:
      'Item Maravilhoso, Artefato (requer sintonização). Orbe de obsidiana iridescente ligado a Tiamat; concede Sopro Dracônico, Aura de Medo, Voo e 6 cargas de magia.',
    details: [
      'Sopro do Dragão: Ação de Magia, Cone de 4,5 m (Ácido, Gélido, Ígneo, Elétrico ou Venenoso), salvaguarda de Destreza CD 18, 6d6 de dano (metade em sucesso).',
      'Aura de Medo: Emanação de 6 m (inimigos que iniciam o turno lá fazem salvaguarda de Sabedoria CD 18 ou ficam Amedrontados até o início do próximo turno; sucesso dá imunidade por 24 h).',
      'Voo: Deslocamento de Voo de 18 m (pairar).',
      'Conjuração (6 cargas, recupera 1d4+2/aurora, ataque +10, CD 18): Disfarçar-se (0), Imobilizar Pessoa (1), Ver o Invisível (1), Escudo Ardente (2) e Convocar Dragão nv. 9 (4).',
      'Transformação e Destruição: Engolir o orbe transforma permanentemente em dragão cromático adulto (sob controle do Mestre). Destruído se um Dragão Dourado Ancião o engolir voluntariamente.',
    ],
  },
  {
    id: 'fr25-tomo-dragao',
    term: 'Tomo do Dragão (FR 25)',
    category: 'Regra',
    summary:
      'Item Maravilhoso, Lendário. Grimório em couro de dragão do Culto do Dragão contendo o ritual secreto para criar um Dracolich.',
    details: [
      'Requisitos: Ser conjurador com pelo menos dois espaços de magia de 5º círculo ou ser um Dragão. Assistentes também devem atender aos requisitos.',
      'Ritual: Corpo de dragão adulto ou ancião (vivo ou morto), 80.000 PO em suprimentos (incluindo a gema-âncora) e 180 dias divididos pelo número de participantes (custo e tempo pela metade se você for um Dragão).',
      'Conclusão: Explode causando 12d6 de dano Necrótico (mortos viram Zumbi) e transforma o alvo em Dracolich, sem obrigação de obedecer aos criadores.',
    ],
  },
  {
    id: 'fr25-esquife-vento',
    term: 'Esquife de Vento (FR 25)',
    category: 'Regra',
    summary:
      'Item Maravilhoso, Raro. Joia com 3 cargas que se transforma em um veículo pessoal voador à vela por 1 hora, capaz de planar e anular dano de queda.',
    details: [
      'Cargas: 3 cargas (recupera todas diariamente ao amanhecer). Ação de Magia gasta 1 carga para transformar em veículo do tamanho de uma porta com vela de 3 m por 1 hora.',
      'Estatísticas: Objeto Médio, CA 12, PV 30, Deslocamento 12 m. Flutua alguns centímetros acima da superfície, plana 1,5 m horizontalmente para cada 0,3 m que desce, e tanto o esquife quanto seus ocupantes não sofrem dano de queda.',
    ],
  },
  {
    id: 'fr25-sobrevivencia-artica',
    term: 'Sobrevivência Ártica — Icewind Dale (FR 25)',
    category: 'Regra',
    summary:
      'Efeitos ambientais e perigos regionais de Icewind Dale: Tempestade de Granizo, Vento Uivante, Campo Psiônico, Líquen de Bílis e Chardalyn Zlânica.',
    details: [
      'Tempestade de Granizo: Criaturas expostas fazem salvaguarda de Constituição ao final de cada hora (CD 5 + 1 por hora adicional) ou ganham 1 nível de Exaustão. Armadura Média ou Pesada concede Vantagem.',
      'Vento Uivante: Ventos ensurdecedores ao ar livre impõem a condição Ensurdecido.',
      'Campo Psiônico (Subterrâneo): Salvaguarda de Inteligência ao final de cada hora (CD 5 + 1 por hora adicional) ou 1 nível de Exaustão. Descanso Longo dentro do campo causa sonhos perturbadores e condição Amedrontado por 1d10 minutos (fonte: primeira criatura vista).',
      'Líquen de Bílis (Perigo Mortal, nv. 1–4): Mancha de 1,5 m. Ao ser tocado, libera esporos em cubo de 3 m (dissipa em 1d4 horas). Entrar ou iniciar turno lá exige salvaguarda de Constituição CD 14: 11 (2d10) dano Venenoso e contrai Praga do Líquen em falha (metade do dano em sucesso).',
      'Chardalyn Zlânica (Perigo Incômodo, nv. 11–16): Tocar exige salvaguarda de Carisma CD 12 ou sofre por 1 minuto após soltar: Amedrontado, Atordoado ou Enfeitiçado por Zlan (vê como inimigo quem tentar separá-lo da pedra).',
    ],
  },
  {
    id: 'fr25-sobrevivencia-deserto',
    term: 'Sobrevivência no Deserto — Calimshan (FR 25)',
    category: 'Regra',
    summary:
      'Clima extremo, viagem noturna, forrageio de água e Tempestade de Areia do Deserto de Calim (excedendo 38–49 °C).',
    details: [
      'Clima do Deserto de Calim (role 3× 1d20 por etapa): Temperatura diurna: 1–5 (27–38 °C), 6–15 (38–49 °C), 16–20 (acima de 49 °C). Vento: 1–10 nenhum, 11–15 leve, 16–19 forte, 20 Tempestade de Areia (com chuva pesada).',
      'Viagem e Forrageio: Viajantes experientes cruzam o deserto à noite e dormem de dia para evitar calor extremo. Sucesso em forragear água rende 1 + modificador de Sabedoria galões (aprox. 3,8 L cada).',
      'Tempestade de Areia de Calim: Pelo menos 90 m de diâmetro, dura 1d6 horas. Área Fortemente Obscurecida e chamas abertas se apagam. Salvaguarda de Constituição CD 10 ao final de cada hora ou ganha 1 nível de Exaustão.',
      'Prever Tempestade de Relâmpagos: Teste de Inteligência (Natureza) ou Sabedoria (Sobrevivência) CD 10 prevê a tempestade 1d4 horas antes de se formar.',
    ],
  },
  {
    id: 'fr25-navegacao-moonshae',
    term: 'Navegação e Embarcações — Ilhas Moonshae (FR 25)',
    category: 'Regra',
    summary:
      'Embarcações regionais usadas entre as Ilhas Moonshae: Veleiro Ffolk, Dracar Norlander, Casco Enferrujado e Baleeira.',
    details: [
      'Veleiro Ffolk: Velocidade 3,2 km/h (2 mph), 20 tripulantes, 20 passageiros, 100 ton de carga, CA 15, PV 400, Limiar de Dano 20, Custo 20.000 PO.',
      'Dracar Norlander: Velocidade 9,6 km/h (6 mph), 50 tripulantes, 100 passageiros, 10 ton de carga, CA 17, PV 300, Limiar de Dano 15, Custo 20.000 PO. Frequentemente carrega até três Baleeiras.',
      'Casco Enferrujado (Rusted Hulk): Velocidade 3,2 km/h (2 mph), 60 tripulantes, 90 passageiros, 250 ton de carga (navio de guerra reforçado da Rainha Forfallen).',
      'Baleeira: Embarcação leve especializada com 6 remadores e 1 arpoador.',
    ],
  },
  {
    id: 'fr25-herdeiro-tres-mortos',
    term: 'Herdeiro dos Três Mortos — Bestiário (FR 25)',
    category: 'Regra',
    summary:
      'Humanoide Médio ou Pequeno, Neutro e Mau · ND 16 (15.000 XP, BP +5). CA 17 · PV 221 · Deslocamento 9 m · Iniciativa +7 (17).',
    details: [
      'Atributos: FOR 20 (+5), DES 14 (+2), CON 19 (+4 / salv. +9), INT 18 (+4), SAB 21 (+5 / salv. +10), CAR 24 (+7). Perícias: Arcanismo +9, Intimidação +12, Furtividade +7.',
      'Imunidades: Necrótico; Enfeitiçado, Amedrontado. Sentidos: Visão Verdadeira 36 m, Percepção Passiva 15. Idiomas: Comum.',
      'Aura de Abate: Emanação de 9 m no fim do turno — criaturas Ensanguentadas fazem salvaguarda de CON CD 20 ou não podem recuperar PV até o início do próximo turno.',
      'Traços: Resistência Lendária (3/dia), Resistência Mágica.',
      'Ações: Ataque Múltiplo (2× Toque da Morte +12, 1,5 m, 4d8+7 Necrótico; ou Raio Destroça-Mente +12, 36 m, 6d6 Psíquico + Envenenado até início do próximo turno). Conjuração (CAR, CD 20): À vontade (Detectar Pensamentos, Dissipar Magia); 2/dia (Porta Dimensional, Invisibilidade, Vidência); 1/dia (Círculo da Morte, Criar Mortos-Vivos).',
      'Ações Lendárias (3): Ataque (Toque da Morte ou Raio Destroça-Mente) ou Comando (2º círculo).',
    ],
  },
  {
    id: 'fr25-manshoon',
    term: 'Manshoon — Bestiário (FR 25)',
    category: 'Regra',
    summary:
      'Humanoide Médio (Humano, Mago), Leal e Mau · ND 13. CA 15 · PV 214 (33d8+66) · Deslocamento 9 m · Iniciativa +7 (17).',
    details: [
      'Atributos: FOR 10 (+0), DES 14 (+2), CON 14 (+2), INT 23 (+6 / salv. +11), SAB 14 (+2 / salv. +7), CAR 16 (+3).',
      'História: Mago fundador dos Zhentarim; o Manshoon atual é um clone mágico com prótese mecânica no braço esquerdo (perdido para Halaster Blackcloak). Mantém múltiplos clones e simulacros para manipular inimigos e aliados.',
      'Ações: Ataque Múltiplo (3× Rajada Arcana; pode substituir dois ataques por um uso de Conjuração).',
    ],
  },
  {
    id: 'fr25-fera-malar',
    term: 'Fera de Malar — Bestiário (FR 25)',
    category: 'Regra',
    summary:
      'Monstruosidade Média, Caótico e Mau. CA 17 · PV 168 (16d8+96) · Deslocamento 15 m, Escavar 12 m (terrestre), Voar 18 m (aérea), Nadar 12 m (marinha) · Iniciativa +7 (17).',
    details: [
      'Atributos: FOR 21 (+5 / salv. +9), DES 16 (+3), CON 23 (+6), INT 10 (+0).',
      'Traços: Resistência Mágica (Vantagem em salvaguardas contra magias e efeitos mágicos).',
      'Formas: Predador metamorfo criado por Malar com três formas (terrestre, marinha e aérea), de pelagem negra brilhante com marcas vermelhas nas mandíbulas e garras.',
    ],
  },
  {
    id: 'fr25-dragoes-profundezas',
    term: 'Dragões das Profundezas — Bestiário (FR 25)',
    category: 'Regra',
    summary:
      'Dragões subterrâneos furtivos do Subterrâneo, cultuadores de fungos e colecionadores de tomos perdidos e mapas.',
    details: [
      'Habitat: Subterrâneo (cercanias úmidas e sem luz); Tesouro: Arcano.',
      'Comportamento: Excelentes nadadores, disputam tributos com sociedades aquáticas como kuo-toa e saqueiam coleções de drow e duergar.',
      'Característica: Com a idade, seus corpos serpentinos acumulam fungos que imbuem seu sopro com esporos indutores de terror.',
    ],
  },
  {
    id: 'fr25-nimblewrights',
    term: 'Autômatos Ágeis (Nimblewrights) — Bestiário (FR 25)',
    category: 'Regra',
    summary:
      'Construtos de madeira e engrenagens mágicas comuns em Calimshan, usados como guardas, batedores ou assassinos.',
    details: [
      'Variantes de Calimshan: Corcel Nimblewright (ND 2), Guarda Nimblewright (ND 3 — Construto Médio Neutro, CA 16, PV 67, Deslocamento 18 m, FOR 12, DES 18 / salv. +6, CON 16), Colosso Nimblewright (ND 7).',
      'Tarefas típicas (d6): 1. Guarda-costas de dignitário; 2. Batedor para assassinato; 3. Caçando ladrão de engrenagem; 4–6. Sentinelas e patrulhas urbanas.',
    ],
  },
  {
    id: 'fr25-conjuracao-circulo',
    term: 'Conjuração em Círculo — Magia de Faerûn (FR 25)',
    category: 'Regra',
    summary:
      'Permite que múltiplos conjuradores cooperem em uma magia para ampliar alcance, área, duração, segurança, custo material ou Concentração.',
    details: [
      'Conjuradores Secundários: Qualquer criatura com Conjuração ou Magia de Pacto a até 9 m do conjurador principal pode contribuir usando a Ação Mágica antes do início do próximo turno do principal (ou a cada turno, mantendo Concentração, em magias de 1 min+). Se falhar, nada ocorre e o espaço/componente não é gasto.',
      'Ampliar (Augment): Para magias com alcance mínimo de 1,5 m, aumenta o alcance em +300 m por conjurador secundário (máximo +1,5 km).',
      'Distribuir (Distribute): Divide a Concentração entre o conjurador principal e todos os secundários — a magia permanece ativa enquanto pelo menos um mantiver Concentração.',
      'Expandir (Expand): Aumenta uma dimensão da área de efeito em +3 m por conjurador secundário (cada secundário gasta um espaço de magia).',
      'Prolongar (Prolong): Para magias de 1 minuto ou mais, aumenta a duração conforme secundários (cada um gasta espaço de círculo igual ou superior): 1–3 = 1 h | 4–6 = 8 h | 7+ = 24 h.',
      'Proteger (Safeguard): Cria uma zona segura dentro da área (Cubos de 1,5 m contíguos iguais ao mod. de conjuração + secundários, mín. 1) imune aos efeitos da magia.',
      'Suplantar (Supplant): Reduz o custo mínimo de um componente material consumido em 50 PO por conjurador secundário (cada um gasta espaço de círculo ≥ magia).',
    ],
  },
];
