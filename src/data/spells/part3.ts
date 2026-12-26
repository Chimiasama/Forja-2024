import { Spell } from '../../types/dnd2024';

const SRC = 'PHB 2024 PT-BR';

export const SPELLS_PART_3: Spell[] = [
  {
    "id": "nevasca",
    "name": "Nevasca",
    "level": 3,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "45 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um guarda-chuva em miniatura"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "druida",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Cilindro de granizo (6 m raio) obscuro, difícil, derruba e quebra Concentração.",
    "description": "Até que a magia termine, granizo cai em um Cilindro de 12 metros de altura e 6 metros de raio centrado em um ponto à sua escolha no alcance da magia. A área está Totalmente Obscurecida e as chamas expostas na área são apagadas. O Solo no Cilindro é Terreno Difícil. Quando uma criatura entra no Cilindro pela primeira vez em um turno ou começa o turno dela nele, deve ser bem-sucedida em uma salvaguarda de Destreza ou está Caída e perde a Concentração."
  },
  {
    "id": "nevoa-mortal",
    "name": "Névoa Mortal",
    "level": 5,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "36 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Esfera de 6 m venenosa móvel causa 5d8 Venenoso (SG CON).",
    "description": "Você cria uma Esfera de 6 metros de raio constituída de uma névoa amarelo esverdeada centrada em um ponto no alcance da magia. A névoa permanece pela duração da magia ou até que um vento forte (como o criado pela magia Lufada de Vento) a disperse, encerrando a magia. A área da névoa é Totalmente Obscurecida. Cada criatura na Esfera realiza uma salvaguarda de Constituição, sofrendo 5d8 pontos de dano Venenoso se falhar, ou metade desse dano em caso de sucesso. Uma criatura deve realizar essa salvaguarda quando a Esfera se mover para seu espaço e quando entrar na Esfera ou terminar o turno dela nela. Uma criatura realiza essa salvaguarda apenas uma vez por turno. A Esfera se afasta 3 metros de você no início de cada um dos seus turnos.",
    "higherLevels": "O dano aumenta em 1d8 para cada círculo de espaço de magia acima de 5."
  },
  {
    "id": "nevoa-obscurecente",
    "name": "Névoa Obscurecente",
    "level": 1,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "36 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 1 hora",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "druida",
      "feiticeiro",
      "guardiao",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Cria Esfera de névoa de 6 m Totalmente Obscurecida.",
    "description": "Você cria uma Esfera de névoa de 6 metros de raio centrada em um ponto no alcance da magia. A Esfera é Totalmente Obscurecida. Ela permanece pela duração da magia ou até que um vento forte (como um criado por Lufada de Vento) a disperse.",
    "higherLevels": "O raio da névoa aumenta em 6 metros para cada círculo de espaço de magia acima de 1."
  },
  {
    "id": "nuvem-de-adagas",
    "name": "Nuvem de Adagas",
    "level": 2,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um caco de vidro"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Cubo de 1,5 m causa 4d4 Cortante (sem SG) e pode teleportar até 9 m.",
    "description": "Você conjura adagas rodopiantes em um Cubo de 1,5 metro de lado centrado em um ponto no alcance da magia. Cada criatura nessa área sofre 4d4 pontos de dano Cortante. Uma criatura também sofre esse dano se entrar no Cubo, terminar o turno nele ou se o Cubo se mover para o espaço dela. Uma criatura sofre esse dano apenas uma vez por turno. Nos seus turnos subsequentes, você pode executar uma ação Usar Magia para teleportar o Cubo até 9 metros.",
    "higherLevels": "O dano aumenta em 2d4 para cada círculo de espaço de magia acima de 2."
  },
  {
    "id": "nuvem-fetida",
    "name": "Nuvem Fétida",
    "level": 3,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "27 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um ovo podre"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Esfera de 6 m (SG CON) deixa Envenenado e sem ação/Ação Bônus.",
    "description": "Você cria uma Esfera de 6 metros de raio de gás amarelo nauseante centrada em um ponto no alcance da magia. A nuvem é Totalmente Obscurecida. A nuvem permanece no ar pela duração da magia ou até que um vento forte (como o criado por Lufada de Vento) a disperse. Cada criatura que começa seu turno na Esfera deve ser bem-sucedida em uma salvaguarda de Constituição ou tem a condição Envenenado até o final do turno atual. Enquanto Envenenada desse modo, a criatura não pode executar uma ação ou uma Ação Bônus."
  },
  {
    "id": "nuvem-incendiaria",
    "name": "Nuvem Incendiária",
    "level": 8,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "45 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "druida",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Esfera móvel de 6 m causa 10d8 Ígneo (SG DES).",
    "description": "Uma nuvem rodopiante de brasas e fumaça preenche uma Esfera de 6 metros de raio centrada em um ponto no alcance da magia. A área da nuvem é Totalmente Obscurecida. Ela permanece pela duração ou até que um vento forte (como o criado pela Lufada de Vento) a disperse. Quando a nuvem aparece, cada criatura dentro dela realiza uma salvaguarda de Destreza e, se falhar, sofre 10d8 pontos de dano Ígneo, ou metade desse dano em caso de sucesso. Uma criatura também deve realizar essa salvaguarda quando a Esfera se mover para seu espaço e quando terminar seu turno nela. Uma criatura realiza essa salvaguarda apenas uma vez por turno. A nuvem se afasta 3 metros de você na direção que você escolher no início de cada um dos seus turnos."
  },
  {
    "id": "olho-arcano",
    "name": "Olho Arcano",
    "level": 4,
    "school": "Adivinhação",
    "castingTime": "Ação",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um pouco de pele de morcego"
    },
    "duration": "Concentração, até 1 hora",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Olho invisível com Visão no Escuro 9 m (move 9 m com Ação Bônus).",
    "description": "Você cria um olho invisível e invulnerável no alcance da magia que fica pairando pela duração. Você recebe mentalmente do olho informações visuais, que pode ver em todas as direções. Ele também tem Visão no Escuro com um alcance de 9 metros. Como uma Ação Bônus, você pode mover o olho até 9 metros em qualquer direção. Uma barreira sólida bloqueia o movimento do olho, mas o olho pode passar por uma abertura de até 2,5 centímetros de diâmetro."
  },
  {
    "id": "onda-destrutiva",
    "name": "Onda Destrutiva",
    "level": 5,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Emanação de 9 m causa 5d6 Trovejante + 5d6 Radiante/Necrótico e derruba.",
    "description": "Uma energia destrutiva ondula a partir de você em uma Emanação de 9 metros. Cada criatura à sua escolha na Emanação realiza uma salvaguarda de Constituição. Se falhar, um alvo sofre 5d6 pontos de dano Trovejante e 5d6 pontos de dano Necrótico ou Radiante (à sua escolha) e tem a condição Caído. Em caso de sucesso, um alvo recebe apenas metade do dano.\n\nOnda Trovejante º Círculo, Evocação (Bardo, Druida, Feiticeiro, Mago) empo de Conjuração: Ação lcance: Pessoal omponentes: V, S uração: Instantânea Você libera uma onda de energia estrondosa. Cada riatura em um Cubo de 4,5 metros originado em você ealiza uma salvaguarda de Constituição. Se falhar, ma criatura sofre 2d8 pontos de dano Trovejante e é mpurrada a 3 metros de distância de você. Em caso de ucesso, uma criatura sofre apenas metade do dano. Além disso, objetos soltos que estão totalmente dentro o Cubo são empurrados 3 metros para longe de você, e m estrondo trovejante é audível a até 90 metros."
  },
  {
    "id": "onda-trovejante",
    "name": "Onda Trovejante",
    "level": 1,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "druida",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Cubo de 4,5 m causa 2d8 Trovejante e empurra 3 m (SG CON).",
    "description": "Você libera uma onda de energia estrondosa. Cada criatura em um Cubo de 4,5 metros originado em você realiza uma salvaguarda de Constituição. Se falhar, uma criatura sofre 2d8 pontos de dano Trovejante e é empurrada a 3 metros de distância de você. Em caso de sucesso, uma criatura sofre apenas metade do dano. Além disso, objetos soltos que estão totalmente dentro do Cubo são empurrados 3 metros para longe de você, e um estrondo trovejante é audível a até 90 metros.",
    "higherLevels": "O dano aumenta em 1d8 para cada círculo de espaço de magia acima de 1."
  },
  {
    "id": "oracao-de-cura",
    "name": "Oração de Cura",
    "level": 2,
    "school": "Abjuração",
    "castingTime": "10 minutos",
    "range": "9 m",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "clerigo",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Concede benefícios de Descanso Curto + 2d8 PV a até 5 aliados (1×/Descanso Longo).",
    "description": "Até cinco criaturas à sua escolha que permanecerem no alcance da magia por toda a conjuração obtêm os benefícios de um Descanso Curto e recuperam 2d8 Pontos de Vida. Uma criatura não pode ser afetada por esta magia novamente até ela completar um Descanso Longo.",
    "higherLevels": "A cura aumenta em 1d8 para cada círculo de espaço de magia acima de 2."
  },
  {
    "id": "orbe-cromatico",
    "name": "Orbe Cromático",
    "level": 1,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "27 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um diamante no valor de 50+ PO"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Ataque 3d8 elemental que salta para novo alvo se rolar d8s iguais!",
    "description": "Você arremessa um orbe de energia em um alvo no alcance da magia. Escolha Ácido, Elétrico, Gélido, Ígneo, Trovejante ou Venenoso para o tipo de orbe que você criar e, em seguida, realize um ataque mágico à distância contra o alvo. Em caso de acerto, o alvo sofre 3d8 pontos de dano do tipo escolhido. Se você jogar o mesmo número em dois ou mais dos dados d8, o orbe salta para outro alvo à sua escolha dentro de 9 metros do alvo. Realize uma jogada de ataque contra o novo alvo e realize uma nova jogada de dano. A esfera não pode saltar novamente, a menos que você conjure a magia usando um espaço de magia de 2º círculo ou superior.\n\nUm humano Feiticeiro repreende carniçais com a energia imprevisível do Orbe Cromático.",
    "higherLevels": "O dano aumenta em 1d8 para cada círculo de espaço de magia acima de 1. O orbe pode saltar um número máximo de vezes igual ao círculo do espaço de magia utilizado, e uma criatura pode ser atingida apenas uma vez por cada conjuração desta magia."
  },
  {
    "id": "orientacao",
    "name": "Orientação",
    "level": 0,
    "school": "Adivinhação",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "clerigo",
      "druida"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Soma +1d4 em todos os testes de uma perícia escolhida.",
    "description": "Você toca uma criatura voluntária e escolhe uma perícia. Pela duração da magia, ela adiciona 1d4 a qualquer teste de atributo usando a perícia escolhida."
  },
  {
    "id": "padrao-hipnotico",
    "name": "Padrão Hipnótico",
    "level": 3,
    "school": "Ilusão",
    "castingTime": "Ação",
    "range": "36 m",
    "components": {
      "v": false,
      "s": true,
      "m": "uma pitada de confete"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Cubo de 9 m deixa Enfeitiçado, Incapacitado e Deslocamento 0 (SG SAB).",
    "description": "Criaturas no Cubo de 9 m que virem o padrão fazem salvaguarda de Sabedoria ou ficam Enfeitiçadas, Incapacitadas e com Deslocamento 0. Encerra ao sofrer dano ou ser sacudido (ação)."
  },
  {
    "id": "palavra-curativa",
    "name": "Palavra Curativa",
    "level": 1,
    "school": "Abjuração",
    "castingTime": "Ação Bônus",
    "range": "18 m",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "clerigo",
      "druida"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Cura à distância (Ação Bônus) 2d4 + modificador de conjuração PV.",
    "description": "Uma criatura à sua escolha, à sua vista e no alcance da magia recupera Pontos de Vida iguais a 2d4 mais seu modificador de atributo de conjuração.",
    "higherLevels": "A cura aumenta em 2d4 para cada círculo de espaço de magia acima de 1."
  },
  {
    "id": "palavra-curativa-em-massa",
    "name": "Palavra Curativa em Massa",
    "level": 3,
    "school": "Abjuração",
    "castingTime": "Ação Bônus",
    "range": "18 m",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "clerigo"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Cura até 6 criaturas à vista em 2d4 + modif. PV (Ação Bônus).",
    "description": "Até seis criaturas à sua escolha à vista no alcance recuperam 2d4 + seu modificador de atributo de conjuração em PV.",
    "higherLevels": "A cura aumenta em 1d4 para cada círculo acima do 3º."
  },
  {
    "id": "palavra-de-poder-atordoar",
    "name": "Palavra de Poder: Atordoar",
    "level": 8,
    "school": "Encantamento",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Atordoa criatura com ≤ 150 PV (sem SG inicial) ou Desloc. 0.",
    "description": "Você domina a mente de uma criatura à sua vista e no alcance da magia. Se o alvo tiver 150 Pontos de Vida ou menos, ele tem a condição Atordoado. Caso contrário, o Deslocamento dele é 0 até o início do seu próximo turno. O alvo Atordoado realiza uma salvaguarda de Constituição no final de cada um dos turnos dele, encerrando a condição em caso de sucesso."
  },
  {
    "id": "palavra-de-poder-fortificar",
    "name": "Palavra de Poder: Fortificar",
    "level": 7,
    "school": "Encantamento",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "clerigo"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Divide 120 Pontos de Vida Temporários entre até 6 criaturas.",
    "description": "Você fortalece até seis criaturas à sua vista e no alcance da magia. A magia concede 120 Pontos de Vida Temporários, que você divide entre os alvos da magia."
  },
  {
    "id": "palavra-de-poder-matar",
    "name": "Palavra de Poder: Matar",
    "level": 9,
    "school": "Encantamento",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Mata instantaneamente alvo com ≤ 100 PV (ou 12d12 Psíquico).",
    "description": "Você obriga uma criatura à sua vista e no alcance da magia a morrer. Se o alvo tiver 100 Pontos de Vida ou menos, ele morre. Caso contrário, sofre 12d12 pontos de dano Psíquico.\n\nPalavra de Poder: Salvar º Círculo, Encantamento (Bardo, Clérigo) empo de Conjuração: Ação lcance: 18 metros omponente: V uração: Instantânea Uma onda de energia curativa percorre uma criatura sua vista e no alcance da magia. O alvo recupera odos os Pontos de Vida. Se a criatura tem a condição Amedrontado, Atordoado, Enfeitiçado, Envenenado ou aralisado, a condição encerra. Se a criatura tem a conição Caído, ela pode usar sua Reação para se levantar.\n\nPalavra de Radiância ruque de Evocação (Clérigo) empo de Conjuração: Ação lcance: Pessoal omponentes: V, M (um símbolo com um raio de sol) uração: Instantânea Uma radiância ardente irrompe de você em uma Emaação de 1,5 metro. Cada criatura à sua escolha à sua ista nela deve ser bem-sucedida em uma salvaguarda e Constituição ou sofre 1d6 pontos de dano Radiante."
  },
  {
    "id": "palavra-de-poder-salvar",
    "name": "Palavra de Poder: Salvar",
    "level": 9,
    "school": "Encantamento",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "clerigo"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Restaura TODOS os PV de um alvo e remove condições graves.",
    "description": "Uma onda de energia curativa percorre uma criatura à sua vista e no alcance da magia. O alvo recupera todos os Pontos de Vida. Se a criatura tem a condição Amedrontado, Atordoado, Enfeitiçado, Envenenado ou Paralisado, a condição encerra. Se a criatura tem a condição Caído, ela pode usar sua Reação para se levantar."
  },
  {
    "id": "palavra-de-radiancia",
    "name": "Palavra de Radiância",
    "level": 0,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": false,
      "m": "símbolo com raio de sol"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "clerigo"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Emanação de 1,5 m causa 1d6 Radiante em inimigos escolhidos (SG CON).",
    "description": "Uma radiância ardente irrompe de você em uma Emanação de 1,5 metro. Cada criatura à sua escolha à sua vista nela deve ser bem-sucedida em uma salvaguarda de Constituição ou sofre 1d6 pontos de dano Radiante.",
    "higherLevels": "O dano aumenta em 1d6 quando você atinge os níveis 5 (2d6), 11 (3d6) e 17 (4d6)."
  },
  {
    "id": "palavra-de-regresso",
    "name": "Palavra de Regresso",
    "level": 6,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "1,5 m",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "clerigo"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Teleporta você e até 5 aliados para santuário previamente preparado.",
    "description": "Você e até cinco criaturas voluntárias a até 1,5 metro de você se teleportam instantaneamente para um santuário previamente designado. Você e quaisquer criaturas que se teleportem com você aparecem no espaço desocupado mais próximo do local designado quando você preparou seu santuário (veja abaixo). Se você conjurar esta magia sem primeiro preparar um santuário, a magia não tem efeito. Você deve designar um local, como um templo, como um santuário, conjurando esta magia lá."
  },
  {
    "id": "palavra-sagrada",
    "name": "Palavra Sagrada",
    "level": 7,
    "school": "Evocação",
    "castingTime": "Ação Bônus",
    "range": "9 m",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "clerigo"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Efeito escalonado por PV (≤ 50) e bane extraplanares (SG CAR).",
    "description": "Você pronuncia uma palavra imbuída de poder dos Planos Superiores. Cada criatura à sua escolha no alcance da magia realiza uma salvaguarda de Carisma.\n\nSe falhar, um alvo com 50 Pontos de Vida ou menos sofre um efeito com base nos Pontos de Vida atuais dele, conforme mostrado na tabela Efeitos de Palavra Sagrada. Independentemente dos Pontos de Vida, um alvo Celestial, Elemental, Feérico ou Ínfero que falhar na salvaguarda é forçado a voltar ao seu plano de origem (se ainda não estiver lá) e não pode retornar ao plano atual por 24 horas por qualquer meio que não seja uma magia Desejo.\n\nEfeitos de Palavra Sagrada Pontos de Vida Efeito 0–20 O alvo morre.\n\n21–30 O alvo está com as condições Atordoado, 31–40 O alvo está com as condições Cego e Surdo 41–50 O alvo tem a condição Surdo por 1 minuto.\n\nCego e Surdo por 1 hora. por 10 minutos."
  },
  {
    "id": "paralisar-monstro",
    "name": "Paralisar Monstro",
    "level": 5,
    "school": "Encantamento",
    "castingTime": "Ação",
    "range": "27 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um pedaço reto de ferro"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Paralisa qualquer criatura no alcance (SG SAB; repete por turno).",
    "description": "Escolha uma criatura à sua vista e no alcance da magia O alvo deve ser bem-sucedido em uma salvaguarda de Sabedoria ou tem a condição Paralisado pela duração da magia. No final de cada um dos turnos do alvo, ele realiza uma nova salvaguarda, encerrando a magia em caso de sucesso.",
    "higherLevels": "Você pode escolher uma criatura adicional para cada círculo de espaço de magia acima de 5."
  },
  {
    "id": "paralisar-pessoa",
    "name": "Paralisar Pessoa",
    "level": 2,
    "school": "Encantamento",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um pedaço reto de ferro"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "clerigo",
      "druida",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Paralisa um Humanoide no alcance (SG SAB; repete por turno).",
    "description": "Escolha um Humanoide à sua vista e no alcance da magia. O alvo deve ser bem-sucedido em uma salvaguarda de Sabedoria ou tem a condição Paralisado pela duração da magia. No final de cada um dos turnos dele o alvo realiza uma nova salvaguarda, encerrando a magia em caso de sucesso.",
    "higherLevels": "Você pode escolher um Humanoide adicional para cada círculo de espaço de magia acima de 2."
  },
  {
    "id": "parar-o-tempo",
    "name": "Parar o Tempo",
    "level": 9,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Ganha 1d4 + 1 turnos consecutivos enquanto o mundo congela.",
    "description": "Você interrompe brevemente o fluxo do tempo para todos, menos para si. O tempo não passa para outras criaturas, enquanto você faz 1d4 +1 turnos consecutivos, durante os quais você pode usar ações e se mover normalmente. Esta magia encerra se uma das ações que você usar durante este período, ou quaisquer efeitos que você criar durante ela, afetar uma criatura que não seja você ou um objeto que esteja sendo usado ou carregado por alguém que não seja você. Além disso, a magia encerra se você se mover para um lugar a mais de 300 metros do local onde a conjurou."
  },
  {
    "id": "passo-arboreo",
    "name": "Passo Arbóreo",
    "level": 5,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "druida",
      "guardiao"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Teleporta-se entre árvores da mesma espécie a até 150 m (1×/turno).",
    "description": "Você adquire a capacidade de entrar em uma árvore e se mover de dentro dela para dentro de outra árvore do mesmo tipo a até 150 metros. Ambas as árvores devem ser vivas e pelo menos do mesmo tamanho que você. Você deve usar 1,5 metro de movimento para entrar em uma árvore. Você sabe instantaneamente a localização de todas as outras árvores do mesmo tipo a até 150 metros e, como parte do movimento usado para entrar na árvore, pode tanto passar por uma dessas árvores quanto sair da árvore em que você está. Você aparece em um local à sua escolha a até 1,5 metro da árvore-destino, usando outro 1,5 metro de movimento. Se você não tiver mais nenhum movimento, aparece a menos de 1,5 metro da árvore em que entrou. Você pode usar essa habilidade de transporte apenas uma vez em cada um dos seus turnos. Você deve terminar cada turno fora de uma árvore."
  },
  {
    "id": "passo-nebuloso",
    "name": "Passo Nebuloso",
    "level": 2,
    "school": "Invocação",
    "castingTime": "Ação Bônus",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Teleporta-se até 9 m para um espaço desocupado à vista.",
    "description": "Brevemente cercado por uma névoa prateada, você se teleporta até 9 metros para um espaço desocupado à sua vista."
  },
  {
    "id": "passo-sem-rastro",
    "name": "Passo Sem Rastro",
    "level": 2,
    "school": "Abjuração",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "cinzas de ramo de visco queimado"
    },
    "duration": "Concentração, até 1 hora",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "druida",
      "guardiao"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Emanação de 9 m concede +10 em Furtividade e oculta rastros.",
    "description": "Você irradia uma aura de ocultação em uma Emanação de 9 metros pela duração da magia. Enquanto estiver na aura, você e cada criatura escolhida têm um bônus de +10 em testes de Destreza (Furtividade) e não deixam rastros."
  },
  {
    "id": "passos-largos",
    "name": "Passos Largos",
    "level": 1,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "uma pitada de poeira"
    },
    "duration": "1 hora",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "druida",
      "guardiao",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Aumenta o Deslocamento do alvo em +3 m (10 pés) por 1 hora.",
    "description": "Você toca uma criatura. O Deslocamento do alvo aumenta em 3 metros até que a magia termine.",
    "higherLevels": "Você pode escolher uma criatura adicional para cada círculo de espaço de magia acima de 1."
  },
  {
    "id": "pele-casca",
    "name": "Pele-Casca",
    "level": 2,
    "school": "Transmutação",
    "castingTime": "Ação Bônus",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "punhado de casca de árvore"
    },
    "duration": "1 hora",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "druida",
      "guardiao"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Define a CA mínima do alvo como 17 (Ação Bônus, sem Concentração!).",
    "description": "Você toca uma criatura voluntária. Até que a magia termine, a pele do alvo assume uma aparência de casca de árvore, e o alvo tem uma Classe de Armadura de 17 se sua CA for menor que isso."
  },
  {
    "id": "pele-rocha",
    "name": "Pele-Rocha",
    "level": 4,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "poeira de diamante 100+ PO (consumida)"
    },
    "duration": "Concentração, até 1 hora",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "druida",
      "feiticeiro",
      "guardiao",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Resistência a dano Contundente, Cortante e Perfurante.",
    "description": "Até que a magia termine, uma criatura voluntária que você toque tem Resistência a dano Contundente, Cortante e Perfurante."
  },
  {
    "id": "pequeno-refugio-de-leomund",
    "name": "Pequeno Refúgio de Leomund",
    "level": 3,
    "school": "Evocação",
    "castingTime": "1 minuto",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "uma conta de cristal"
    },
    "duration": "8 horas",
    "concentration": false,
    "ritual": true,
    "classIds": [
      "bardo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Domo protetor imóvel de 3 m de raio que bloqueia magias de até 3º círculo.",
    "description": "Uma Emanação de 3 metros surge ao seu redor e ermanece estacionária pela duração. A magia falha uando você a conjura se a Emanação não for grande o uficiente para envolver totalmente todas as criaturas m sua área. Criaturas e objetos dentro da Emanação quando ocê conjura a magia podem se mover livremente atraés dela. Todas as outras criaturas e objetos são impeidos de atravessá-la. Magias de 3º círculo ou inferior ão podem ser conjuradas através dela, e os efeitos essas magias não podem se estender para dentro dela. A atmosfera no interior da Emanação é confortável seca, independentemente do clima externo. Até que a magia termine, você pode determinar se no interior há Meia-luz ou Escuridão (nenhuma ação é necessária). A manação é opaca por fora e de qualquer cor que você scolher, mas é transparente por dentro. A magia encerra se você sair da Emanação ou se a onjurar novamente.\n\nPerdição º Círculo, Encantamento (Bardo, Bruxo, Clérigo) empo de Conjuração: Ação lcance: 9 metros omponentes: V, S, M (uma gota de sangue) uração: Concentração, até 1 minuto Até três criaturas à sua escolha à sua vista e no alcance a magia devem realizar uma salvaguarda de Carisma. empre que um alvo que falhar nesta salvaguarda realiar uma jogada de ataque ou uma salvaguarda antes da magia terminar, o alvo deve subtrair 1d4 da jogada de taque ou salvaguarda."
  },
  {
    "id": "perdicao",
    "name": "Perdição",
    "level": 1,
    "school": "Encantamento",
    "castingTime": "Ação",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true,
      "m": "uma gota de sangue"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "clerigo"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Até 3 alvos subtraem 1d4 de ataques e salvaguardas (SG CAR).",
    "description": "Até três criaturas à sua escolha à sua vista e no alcance da magia devem realizar uma salvaguarda de Carisma. Sempre que um alvo que falhar nesta salvaguarda realizar uma jogada de ataque ou uma salvaguarda antes da magia terminar, o alvo deve subtrair 1d4 da jogada de ataque ou salvaguarda.",
    "higherLevels": "Você pode escolher uma criatura adicional para cada círculo de espaço de magia acima de 1."
  },
  {
    "id": "piscar",
    "name": "Piscar",
    "level": 3,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "1 minuto",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Role d6 ao fim do turno: 4–6 desaparece para o Plano Etéreo até o próximo turno.",
    "description": "Jogue 1d6 no final de cada um dos seus turnos pela duração da magia. Em um resultado de 4−6, você desaparece do seu plano de existência atual e aparece no Plano Etéreo (a magia termina instantaneamente se você já estiver nesse plano). Enquanto estiver no Plano Etéreo, você pode ver o plano que você deixou, que aparece em tons de cinza, mas você não pode ver nada nele a mais de 18 metros de distância. Você só pode afetar e ser afetado por criaturas que estejam no Plano Etéreo, e criaturas no outro plano não podem percebê-lo, a menos que tenham uma habilidade específica que hes permita perceber coisas no Plano Etéreo. Você retorna ao outro plano no início do seu próximo turno e quando a magia termina se você estiver no Plano Etéreo. Você retorna a um espaço desocupado à sua escolha à sua vista e a até 3 metros do espaço que deixou. Se nenhum espaço desocupado estiver disponível dentro desse intervalo, você aparece no espaço desocupado mais próximo."
  },
  {
    "id": "polimorfia",
    "name": "Polimorfia",
    "level": 4,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um casulo de lagarta"
    },
    "duration": "Concentração, até 1 hora",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "druida",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Transforma criatura em Fera (ND ≤ nível/ND) com PV Temporários.",
    "description": "Você tenta transformar uma criatura à sua vista e no alcance da magia em uma Fera. O alvo deve ser bem-sucedido em uma salvaguarda de Sabedoria ou se multimorfa em uma Fera pela duração da magia. Essa forma pode ser qualquer Fera com Nível de Desafio igual ou menor que o do alvo (ou igual ao seu nível se não tiver Nível de Desafio). As estatísticas do alvo são substituídas pelas da Fera escolhida, mas o alvo mantém seu alinhamento, personalidade, tipo de criatura, Pontos de Vida e Dados de Pontos de Vida. Veja também o apêndice B para amostras dos blocos de estatísticas das Feras. O alvo recebe um número de Pontos de Vida Temporários igual aos Pontos de Vida da forma de Fera. A magia se encerra no alvo se ele não tiver Pontos de Vida Temporários restantes. Esses Pontos de Vida Temporários desaparecem, caso ainda restem, quando a magia terminar. O alvo é limitado às ações que pode realizar pela anatomia de sua nova forma, e não pode falar ou conjurar magias. O equipamento do alvo se funde com a nova forma. A criatura não pode usar ou se beneficiar de nenhum desses equipamentos."
  },
  {
    "id": "polimorfia-total",
    "name": "Polimorfia Total",
    "level": 9,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true,
      "m": "mercúrio, goma arábica e fumaça"
    },
    "duration": "Concentração, até 1 hora",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Transforma criatura↔criatura, objeto→criatura ou criatura→objeto (permanente!).",
    "description": "Escolha uma criatura ou objeto não mágico à sua vista e no alcance da magia. A criatura se multimorfa para uma criatura diferente, um objeto não mágico, ou o objeto se multimorfa para uma criatura (o objeto não pode estar sendo usado nem carregado). A transformação permanece pela duração da magia ou até que o alvo morra ou seja destruído, mas se você mantiver a Concentração nesta magia pela duração completa, a magia permanece até ser dissipada. Uma criatura involuntária pode realizar uma salvaguarda de Sabedoria e, se for bem-sucedida, não é afetada por esta magia. e e Criatura em Criatura. Se você transformar uma criatura em outro tipo de criatura, a nova forma pode ser qualquer tipo que você escolher que tenha um Nível de Desafio igual ou menor do que o Nível de Desafio ou nível do alvo. As estatísticas de jogo do alvo são substituídas pelo bloco de estatísticas da nova forma, mas ele mantém seus Pontos de Vida, Dados de Pontos de Vida e alinhamento. O alvo recebe um número de Pontos de Vida Temporários igual aos Pontos de Vida da nova forma. Esses Pontos de Vida Temporários desaparecem, caso ainda restem, quando a magia terminar. O alvo é limitado às ações que pode realizar pela anatomia de sua nova forma, e não pode falar ou conjurar magias. O equipamento do alvo se funde com a nova forma. A criatura não pode usar ou se beneficiar de nenhum desses equipamentos. Objeto em Criatura. Você pode transformar um objeto em qualquer tipo de criatura, desde que o tamanho da criatura não seja maior que o tamanho do objeto e a criatura tenha um Nível de Desafio de 9 ou menor. A criatura é Amigável a você e seus aliados. Em combate, ela age imediatamente após o seu turno e obedece aos seus comandos. Se a magia durar mais de uma hora, você não controla mais a criatura. Ela pode permanecer Amigável a você, dependendo de como você a tratou. Criatura em Objeto. Se você transformar uma criatura em um objeto, ela se transforma junto com o que quer que esteja vestindo e carregando nessa forma, desde que o tamanho do objeto não seja maior do que o tamanho da criatura. As estatísticas da criatura se tornam as do objeto, ela não tem memórias do período que passou em forma de objeto e volta ao normal após a magia terminar."
  },
  {
    "id": "porta-dimensional",
    "name": "Porta Dimensional",
    "level": 4,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "150 m",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Teleporta você (+1 aliado voluntário) até 150 m sem precisar ver o destino.",
    "description": "Você se teleporta para um local no alcance da magia. Você chega exatamente ao local desejado. Pode ser um lugar que você pode ver, um que você pode visualizar ou um que você pode descrever indicando distância e direção, como “60 metros para baixo” ou “90 metros para cima em direção ao noroeste em um ângulo de 45 graus”. Você também pode teleportar uma criatura voluntária. A criatura deve estar a até 1,5 metro de você quando você se teleporta, e ela se teleporta para um espaço a até 1,5 metro do seu espaço de destino. Se você, a outra criatura ou ambas chegarem a um espaço ocupado por uma criatura, ou completamente preenchido por um ou mais objetos, você e qualquer criatura viajando com você sofre 4d6 pontos de dano Energético, e o teleporte falha.\n\nOtto, o Bardo, conjura Portal para abrir um portal para as Terras Além."
  },
  {
    "id": "portais-arcanos",
    "name": "Portais Arcanos",
    "level": 6,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "150 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Abre dois anéis de teleporte vinculados (mude o lado com Ação Bônus).",
    "description": "Você cria portais de teleporte vinculados. Escolha dois espaços grandes e desocupados no chão à sua vista, um espaço no alcance da magia e o outro a até 3 metros de você. Um portal circular se abre em cada um desses espaços e permanece pela duração da magia. Os portais são anéis brilhantes bidimensionais cheios de névoa que bloqueiam a visão. Eles pairam a centímetros do chão e são perpendiculares a ele. Um portal fica aberto apenas de um lado (à sua escolha). Qualquer coisa que entre no lado aberto de um portal sai do lado aberto do outro portal como se os dois fossem adjacentes um ao outro. Como uma Ação Bônus, você pode alterar a face dos lados abertos.\n\nPortal º Círculo, Invocação (Bruxo, Clérigo, Feiticeiro, Mago)\n\nVocê conjura um portal que liga um espaço desoupado à sua vista e no alcance da magia a um local reciso em um plano de existência diferente. O portal uma abertura circular, que você pode criar com 1,5 6 metros de diâmetro. Você pode orientar o portal m qualquer direção que escolher. O portal permanece ela duração da magia e o destino para o qual ele leva é isível através dele. O portal tem uma frente e um verso em cada plano nde aparece. Se deslocar pelo portal só é possível movendo-se pela frente. Qualquer coisa que o faça é nstantaneamente transportada para o outro plano, apaecendo no espaço desocupado mais próximo do portal. Divindades e outros governantes dos planos podem imedir que portais criados por esta magia se abram em sua resença ou em qualquer lugar dentro de seus domínios. Ao conjurar esta magia, você pode proferir o nome e uma criatura específica (não funciona com um seudônimo, título ou apelido). Se essa criatura estiver empo de Conjuração: Ação lcance: 18 metros omponentes: V, S, M (um diamante no valor de 5.000 ou mais PO) uração: Concentração, até 1 minuto em um plano diferente daquele em que você está, o portal se abre ao lado da criatura nomeada e a transporta para o espaço desocupado mais próximo do seu lado do portal. Você não recebe nenhum poder especial sobre a criatura, e ela é livre para agir conforme o Mestre julgar apropriado. Ela pode ir embora, atacar você ou ajudá-lo."
  },
  {
    "id": "portal",
    "name": "Portal",
    "level": 9,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true,
      "m": "diamante no valor de 5.000+ PO"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bruxo",
      "clerigo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Abre portal interplanar (ou puxa criatura nomeada de outro plano).",
    "description": "em um plano diferente daquele em que você está, o portal se abre ao lado da criatura nomeada e a transporta para o espaço desocupado mais próximo do seu lado do portal. Você não recebe nenhum poder especial sobre a criatura, e ela é livre para agir conforme o Mestre julgar apropriado. Ela pode ir embora, atacar você ou ajudá-lo."
  },
  {
    "id": "praga-de-insetos",
    "name": "Praga de Insetos",
    "level": 5,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "90 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um gafanhoto"
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "clerigo",
      "druida",
      "feiticeiro"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Esfera de 6 m (Terreno Difícil) causa 4d10 Perfurante (SG CON).",
    "description": "Um enxame de gafanhotos preenche uma Esfera de 6 metros de raio centrada em um ponto à sua escolha no alcance da magia. A Esfera permanece pela duração, e sua área é Parcialmente Obscurecida e Terreno Difícil. Quando o enxame aparece, cada criatura dentro dele realiza uma salvaguarda de Constituição, sofrendo 4d10 pontos de dano Perfurante se falhar, ou metade desse dano em caso de sucesso. Uma criatura também realiza essa salvaguarda quando entra na área da magia pela primeira vez em um turno ou encerra o turno nela. Uma criatura realiza essa salvaguarda apenas uma vez por turno.",
    "higherLevels": "O dano aumenta em 1d10 para cada círculo de espaço de magia acima de 5."
  },
  {
    "id": "presenca-regia-de-yolande",
    "name": "Presença Régia de Yolande",
    "level": 5,
    "school": "Encantamento",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "uma tiara em miniatura"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Emanação de 3 m causa 4d6 Psíquico, derruba e empurra 3 m (SG SAB).",
    "description": "Você se envolve com uma majestade sobrenatural em uma Emanação de 3 metros. Sempre que a Emanação entra no espaço de uma criatura à sua vista, ou quando uma criatura à sua vista entra na Emanação ou termina seu turno nela, você pode forçar essa criatura a realizar uma salvaguarda de Sabedoria. Se falhar, o alvo sofre 4d6 pontos de dano Psíquico e tem a condição Caído, e você pode empurrá-lo até 3 metros para longe de você. Em caso de sucesso, o alvo sofre apenas metade do dano. Uma criatura realiza essa salvaguarda apenas uma vez por turno."
  },
  {
    "id": "pressagio",
    "name": "Presságio",
    "level": 4,
    "school": "Adivinhação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "incenso 25+ PO (consumido)"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": true,
    "classIds": [
      "clerigo",
      "druida",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Pergunta verdadeira sobre evento nos próximos 7 dias.",
    "description": "o e a Esta magia coloca você em contato com um deus ou com os servos de um deus. Você faz uma pergunta sobre um objetivo, evento ou atividade específica que ocorrerá em até 7 dias. O Mestre oferece uma resposta verdadeira, que pode ser uma frase curta ou uma rima enigmática. A magia não leva em conta circunstâncias que podem alterar a resposta, como a conjuração de outras magias. Se você conjurar a magia mais de uma vez antes de completar um Descanso Longo, há uma chance cumulativa de 25% para cada conjuração após a primeira de que você não receba resposta."
  },
  {
    "id": "prestidigitacao-arcana",
    "name": "Prestidigitação Arcana",
    "level": 0,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "3 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Até 1 hora",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Truques menores: fogo, bugiganga, som/odor, limpar/sujar, marca ou sabor.",
    "description": "Você cria um efeito mágico no alcance da magia. Escolha o efeito entre as opções abaixo. Se conjurar esta magia várias vezes, você pode ter até três de seus efeitos não instantâneos ativos ao mesmo tempo. Brincar com Fogo. Você instantaneamente acende ou apaga uma vela, uma tocha ou uma pequena fogueira. Criação Menor. Você cria uma bugiganga não mágica, sem valor monetário e incapaz de causar dano, ou uma imagem ilusória, sendo que ambas devem caber na sua mão. Ela dura até o final do seu próximo turno. Efeito Sensorial. Você cria um efeito sensorial instantâneo e inofensivo, como uma chuva de faíscas, um sopro de vento, notas musicais suaves ou um odor estranho. Limpar ou Sujar. Você limpa ou suja instantaneamente um objeto com menos de 30 centímetros cúbicos. Marca Mágica. Você faz aparecer uma cor, uma pequena marca ou um símbolo em um objeto ou superfície por 1 hora. Sensação Ideal. Você esfria, aquece ou dá sabor a um material não vivo com menos de 30 centímetros cúbicos por 1 hora."
  },
  {
    "id": "proibicao",
    "name": "Proibição",
    "level": 6,
    "school": "Abjuração",
    "castingTime": "10 minutos",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "rubi em pó 1.000+ PO (consumido)"
    },
    "duration": "1 dia",
    "concentration": false,
    "ritual": true,
    "classIds": [
      "clerigo"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Bloqueia teleporte/viagem planar e causa 5d10 em extraplanares em 3.700 m².",
    "description": "Você cria uma proteção contra viagens mágicas que protege até 3.700 metros quadrados de espaço a uma altura de 9 metros acima do chão. Pela duração da magia, as criaturas não podem se teleportar para a área ou usar portais, como aqueles criados pela magia Portal, para entrar na área. A magia bloqueia a área contra viagens planares e, portanto, impede que criaturas acessem a área pelo Plano Astral, Plano Etéreo, Faéria, Sombral ou pela magia Transição Planar.\n\nAlém disso, a magia causa dano aos tipos de criaturas, entre um ou mais, que você escolhe ao conjurá-la: Aberrações, Celestiais, Elementais, Feéricos, Ínferos e Mortos-Vivos. Quando uma criatura de um dos tipos escolhidos entra pela primeira vez na área da magia ou termina seu turno nela, sofre 5d10 pontos de dano Necrótico ou Radiante (à sua escolha ao conjurar esta magia). Você pode definir uma senha ao conjurar a magia. Uma criatura que profere a senha ao entrar na área não sofre dano da magia. A área da magia não pode se sobrepor à área de outra magia Proibição. Se você conjurar Proibição todos os dias por 30 dias no mesmo local, a magia permanece até ser dissipada e os componentes Materiais são consumidos na última conjuração."
  },
  {
    "id": "projecao-astral",
    "name": "Projeção Astral",
    "level": 9,
    "school": "Necromancia",
    "castingTime": "1 hora",
    "range": "3 m",
    "components": {
      "v": true,
      "s": true,
      "m": "zircão 1.000+ PO e barra prata 100+ PO/alvo (consumidos)"
    },
    "duration": "Até ser dissipada",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bruxo",
      "clerigo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Projeta você e até 8 aliados em corpos astrais no Plano Astral.",
    "description": "Você e até oito criaturas voluntárias no alcance da magia projetam seus corpos astrais no Plano Astral (a magia se encerra instantaneamente se você já estiver nesse plano). O corpo de cada alvo é deixado para trás em um estado de animação suspensa; ele tem a condição Inconsciente, não precisa comer ou respirar e não envelhece. A forma astral de um alvo se assemelha ao seu corpo em quase todos os aspectos, replicando suas estatísticas de jogo e pertences. A principal diferença é a adição de um cordão prateado que se arrasta entre as omoplatas da forma astral. O cordão desaparece de vista após 30 centímetros. Se o cordão for cortado — algo que só pode acontecer quando um efeito especificamente declarar isto — tanto o corpo quanto a forma astral do alvo morrem. A forma astral de um alvo pode viajar pelo Plano Astral. No momento em que uma forma astral deixa aquele plano, o corpo e os pertences do alvo viajam ao longo do cordão prateado, fazendo com que o alvo reentre em seu corpo no novo plano. Qualquer dano ou efeito aplicável a uma forma astral não afeta o corpo do alvo e vice-versa. Se o corpo ou a forma astral de um alvo for reduzido a 0 Pontos de Vida, a magia se encerra para esse alvo. A magia se encerra para todos os alvos se você executar uma ação Usar Magia para descartá-la. Quando a magia termina para um alvo que não está morto, o alvo reaparece em seu corpo e sai do estado de animação suspensa.\n\nProjetar Imagem º Círculo, Ilusão (Bardo, Mago) empo de Conjuração: Ação lcance: 800 quilômetros omponentes: V, S, M (uma estatueta de si mesmo no valor de 5 ou mais PO) uração: Concentração, até 1 dia Você cria uma cópia ilusória de si mesmo que dura nquanto a magia estiver ativa. A cópia pode surgir em ualquer lugar que você já tenha visto e que esteja no lcance da magia, ignorando obstáculos. A ilusão se paece e soa como você, mas é intangível. Se a ilusão sofrer ualquer dano, ela desaparece e a magia se encerra. Você pode ver através dos olhos da ilusão e ouvir través dos ouvidos dela, como se você estivesse no spaço dela. Com uma ação Usar Magia, você pode moê-la até 18 metros e fazer com que ela gesticule, fale se comporte da maneira que desejar. Ela imita seus maneirismos perfeitamente. Interação física com a imagem revela sua natureza usória, já que objetos podem atravessá-la. Uma criatua que executa a ação Analisar para examinar a imagem ode determinar que se trata de uma ilusão com um este bem-sucedido de Inteligência (Investigação) conra a CD para evitar sua magia. Se uma criatura perceer a ilusão, ela pode ver através da imagem, e qualquer om que a ilusão emita parece vago para essa criatura.\n\nProteção Contra a Morte º Círculo, Abjuração (Clérigo, Paladino) empo de Conjuração: Ação lcance: Toque omponentes: V, S uração: 8 horas Você toca uma criatura e concede a ela uma medida de roteção contra a morte. Na primeira vez que o alvo é eduzido a 0 Pontos de Vida antes que a magia termie, em vez disso o alvo fica com 1 Ponto de Vida e a magia termina. Se a magia ainda estiver ativa quando o alvo for ubmetido a um efeito que o mate instantaneamente em causar dano, esse efeito é negado contra o alvo e a magia se encerra.\n\nProteção Contra Energia º Círculo, Abjuração (Clérigo, Druida, Feiticeiro, Guardião, Mago) empo de Conjuração: Ação lcance: Toque omponentes: V, S uração: Concentração, até 1 hora ela duração da magia, a criatura voluntária que você ocar tem Resistência a um tipo de dano à sua escolha: Ácido, Elétrico, Gélido, Ígneo ou Trovejante."
  },
  {
    "id": "projetar-imagem",
    "name": "Projetar Imagem",
    "level": 7,
    "school": "Ilusão",
    "castingTime": "Ação",
    "range": "800 km",
    "components": {
      "v": true,
      "s": true,
      "m": "estatueta de si mesmo (5+ PO)"
    },
    "duration": "Concentração, até 1 dia",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Projeta cópia ilusória com seus sentidos a até 800 km.",
    "description": "Você cria uma cópia ilusória de si mesmo que dura enquanto a magia estiver ativa. A cópia pode surgir em qualquer lugar que você já tenha visto e que esteja no alcance da magia, ignorando obstáculos. A ilusão se parece e soa como você, mas é intangível. Se a ilusão sofrer qualquer dano, ela desaparece e a magia se encerra. Você pode ver através dos olhos da ilusão e ouvir através dos ouvidos dela, como se você estivesse no espaço dela. Com uma ação Usar Magia, você pode movê-la até 18 metros e fazer com que ela gesticule, fale e se comporte da maneira que desejar. Ela imita seus maneirismos perfeitamente. Interação física com a imagem revela sua natureza lusória, já que objetos podem atravessá-la. Uma criatura que executa a ação Analisar para examinar a imagem pode determinar que se trata de uma ilusão com um teste bem-sucedido de Inteligência (Investigação) contra a CD para evitar sua magia. Se uma criatura perceber a ilusão, ela pode ver através da imagem, e qualquer som que a ilusão emita parece vago para essa criatura."
  },
  {
    "id": "protecao-contra-a-morte",
    "name": "Proteção Contra a Morte",
    "level": 4,
    "school": "Abjuração",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "8 horas",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "clerigo",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Impede 1 vez de cair a 0 PV (fica com 1 PV) ou morte instantânea.",
    "description": "Você toca uma criatura e concede a ela uma medida de proteção contra a morte. Na primeira vez que o alvo é reduzido a 0 Pontos de Vida antes que a magia termine, em vez disso o alvo fica com 1 Ponto de Vida e a magia termina. Se a magia ainda estiver ativa quando o alvo for submetido a um efeito que o mate instantaneamente sem causar dano, esse efeito é negado contra o alvo e a magia se encerra."
  },
  {
    "id": "protecao-contra-energia",
    "name": "Proteção Contra Energia",
    "level": 3,
    "school": "Abjuração",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 1 hora",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "clerigo",
      "druida",
      "feiticeiro",
      "guardiao",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Concede Resistência a Ácido, Elétrico, Gélido, Ígneo ou Trovejante.",
    "description": "Pela duração da magia, a criatura voluntária que você tocar tem Resistência a um tipo de dano à sua escolha: Ácido, Elétrico, Gélido, Ígneo ou Trovejante."
  },
  {
    "id": "protecao-contra-laminas",
    "name": "Proteção Contra Lâminas",
    "level": 0,
    "school": "Abjuração",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Atacantes subtraem 1d4 das jogadas de ataque contra você.",
    "description": "Sempre que uma criatura realizar uma jogada de ataque contra você antes que a magia termine, o atacante subtrai 1d4 da jogada de ataque."
  },
  {
    "id": "protecao-contra-o-bem-e-o-mal",
    "name": "Proteção Contra o Bem e o Mal",
    "level": 1,
    "school": "Abjuração",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "Água Benta 25+ PO (consumida)"
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bruxo",
      "clerigo",
      "druida",
      "mago",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Desvantagem em ataques e imunidade a possessão/medo/charme de extraplanares.",
    "description": "Até que a magia termine, uma criatura voluntária que você tocar está protegida contra criaturas que são Aberrações, Celestiais, Elementais, Feéricos, Ínferos ou Mortos-Vivos. A proteção concede vários benefícios. Criaturas desses tipos têm Desvantagem em jogadas de ataque contra o alvo. O alvo também não pode ser possuído por essas criaturas nem adquirir as condições de Amedrontado ou Enfeitiçado por elas. Se o alvo já estiver possuído, Amedrontado ou Enfeitiçado por uma dessas criaturas, ele tem Vantagem em qualquer nova salvaguarda contra o efeito relevante."
  },
  {
    "id": "protecao-contra-veneno",
    "name": "Proteção Contra Veneno",
    "level": 2,
    "school": "Abjuração",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "1 hora",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "clerigo",
      "druida",
      "guardiao",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Remove Envenenado, dá Vantagem em SG e Resistência a Venenoso.",
    "description": "Você toca uma criatura e encerra nela a condição Envenenado. Pela duração da magia, o alvo tem Vantagem nas salvaguardas para evitar ou encerrar a condição Envenenado e tem Resiste a dano Venenoso."
  },
  {
    "id": "proteger-fortaleza",
    "name": "Proteger Fortaleza",
    "level": 6,
    "school": "Abjuração",
    "castingTime": "1 hora",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "cetro de prata (10+ PO)"
    },
    "duration": "24 horas",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Protege 225 m² com névoa, teias, portas trancadas e efeito mágico extra.",
    "description": "Preenche corredores com névoa confusa, escadas com teias, tranca portas (como Tranca Arcana) e adiciona 1 efeito extra (Luzes, Boca Encantada, Nuvem Fétida, Lufada ou Sugestão). Permanente após 365 dias."
  },
  {
    "id": "purificar-alimentos-e-bebidas",
    "name": "Purificar Alimentos e Bebidas",
    "level": 1,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "3 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": true,
    "classIds": [
      "clerigo",
      "druida",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Remove veneno e podridão de comida/bebida em Esfera de 1,5 m.",
    "description": "Você remove veneno e podridão de alimentos e bebidas não mágicos em uma Esfera de 1,5 metro de raio centrada em um ponto no alcance da magia.\n\nUm pequenino Bruxo atinge um zumbi com o arco elétrico do Raio de Bruxa."
  },
  {
    "id": "queda-suave",
    "name": "Queda Suave",
    "level": 1,
    "school": "Transmutação",
    "castingTime": "Reação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": false,
      "m": "uma pequena pena ou penugem"
    },
    "duration": "1 minuto",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Desacelera queda de até 5 criaturas (18 m/rodada, sem dano ao pousar).",
    "description": "Escolha até cinco criaturas em queda no alcance da magia. A taxa de queda de cada uma diminui para 18 metros por rodada até que a magia termine. Se uma criatura pousar antes do fim da magia, não sofre dano da queda e a magia se encerra para ela."
  },
  {
    "id": "raio-ardente",
    "name": "Raio Ardente",
    "level": 2,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "36 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Dispara 3 raios de fogo (ataque 2d6 Ígneo cada).",
    "description": "Você dispara três raios flamejantes. Você pode dispará-los em um ou vários alvos no alcance da magia. Realize um ataque mágico à distância para cada raio. Em caso de acerto, o alvo sofre 2d6 pontos de dano Ígneo.",
    "higherLevels": "Você cria um raio adicional para cada círculo de espaço de magia acima de 2."
  },
  {
    "id": "raio-de-bruxa",
    "name": "Raio de Bruxa",
    "level": 1,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um galho atingido por um raio"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Ataque 2d12 Elétrico + 1d12 automático com Ação Bônus (mesmo se errar!).",
    "description": "Ataque mágico à distância causa 2d12 Elétrico. Nos turnos seguintes, use Ação Bônus para causar 1d12 Elétrico automático no alvo (mesmo se o ataque inicial falhou).",
    "higherLevels": "O dano inicial aumenta em 1d12 para cada círculo acima do 1º."
  },
  {
    "id": "raio-de-fogo",
    "name": "Raio de Fogo",
    "level": 0,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "36 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Ataque mágico à distância causa 1d10 Ígneo e incendeia inflamáveis.",
    "description": "Você arremessa uma partícula de fogo em uma criatura ou objeto no alcance da magia. Realize um ataque mágico à distância contra o alvo. Em caso de acerto, o alvo sofre 1d10 pontos de dano Ígneo. Um objeto inflamável atingido por esta magia entra em combustão se não estiver sendo usado ou carregado.",
    "higherLevels": "O dano aumenta em 1d10 quando você atinge os níveis 5 (2d10), 11 (3d10) e 17 (4d10)."
  },
  {
    "id": "raio-de-gelo",
    "name": "Raio de Gelo",
    "level": 0,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Ataque 1d8 Gélido que reduz o Deslocamento em 3 m.",
    "description": "Um feixe congelante de luz azul-esbranquiçada parte em direção a uma criatura no alcance da magia. Realize um ataque mágico à distância contra o alvo. Se acertar, a criatura sofre 1d8 pontos de dano Gélido e seu Deslocamento é reduzido em 3 metros até o início do seu próximo turno.",
    "higherLevels": "O dano aumenta em 1d8 quando você atinge os níveis 5 (2d8), 11 (3d8) e 17 (4d8)."
  },
  {
    "id": "raio-do-enfraquecimento",
    "name": "Raio do Enfraquecimento",
    "level": 2,
    "school": "Necromancia",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bruxo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Alvo faz SG CON: falha impõe Desvantagem em FOR e −1d8 no dano.",
    "description": "Um feixe de energia enfraquecedora parte de você em direção a uma criatura no alcance da magia. A criatura deve realizar uma salvaguarda de Constituição. Em caso de sucesso, a criatura tem Desvantagem na próxima jogada de ataque que realizar até o início do seu próximo turno. Se falhar, a criatura tem Desvantagem em Testes de D20 baseados em Força pela duração da magia. Nesse período, ela também subtrai 1d8 de todas as jogadas d dano que fizer. A criatura repete a salvaguarda no fin de cada um dos turnos dela, encerrando a magia sobr si em caso de sucesso."
  },
  {
    "id": "raio-guia",
    "name": "Raio Guia",
    "level": 1,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "36 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "1 rodada",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "clerigo"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Ataque 4d6 Radiante e dá Vantagem no próximo ataque contra o alvo.",
    "description": "Você lança um raio de luz em direção a uma criatura no alcance da magia. Realize um ataque mágico à distância contra o alvo. Em caso de acerto, ele sofre 4d6 pontos de dano Radiante, e a próxima jogada de ataque realizado contra ele antes do final do seu próximo turno tem Vantagem.",
    "higherLevels": "O dano aumenta em 1d6 pontos para cada círculo de espaço de magia acima de 1."
  },
  {
    "id": "raio-lunar",
    "name": "Raio Lunar",
    "level": 2,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "36 m",
    "components": {
      "v": true,
      "s": true,
      "m": "uma folha de dama-da-noite"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "druida"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Cilindro móvel (1,5 m raio × 12 m) causa 2d10 Radiante e reverte metamorfos.",
    "description": "Um feixe prateado de luz pálida brilha em um Cilindro com 1,5 metro de raio e 12 metros de altura, centrado em um ponto no alcance da magia. Até que a magia termine, Meia-luz preenche o Cilindro, e você pode executar uma ação Usar Magia nos turnos subsequentes para mover o Cilindro até 18 metros. Quando o Cilindro surge, cada criatura em seu interior deve realizar uma salvaguarda de Constituição. Em caso de falha, a criatura sofre 2d10 pontos de dano Radiante e, se estiver multimorfada (como resultado da magia Polimorfia, por exemplo), reverte-se à sua forma verdadeira e não pode se multimorfar novamente até sair do Cilindro. Em caso de sucesso, a criatura recebe apenas metade do dano. Uma criatura também realiza essa salvaguarda quando a área da magia se move para o espaço dela, quando ela entra na área da magia ou quando encerra o próprio turno nela. A criatura realiza essa salvaguarda apenas uma vez por turno.",
    "higherLevels": "O dano aumenta em 1d10 para cada círculo de espaço de magia acima de 2."
  },
  {
    "id": "raio-mistico",
    "name": "Raio Místico",
    "level": 0,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "36 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bruxo"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Ataque mágico à distância causa 1d10 Energético (+ feixes nos níveis 5/11/17).",
    "description": "Você emite um feixe de energia crepitante. Realize um ataque mágico à distância contra uma criatura ou objeto no alcance da magia. Em caso de acerto, o alvo sofre 1d10 pontos de dano Energético.",
    "higherLevels": "A magia cria dois feixes no nível 5, três feixes no nível 11 e quatro feixes no nível 17. Você pode direcionar os feixes para o mesmo alvo ou para alvos diferentes. Realize uma jogada de ataque separada para cada feixe."
  },
  {
    "id": "raio-nauseante",
    "name": "Raio Nauseante",
    "level": 1,
    "school": "Necromancia",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Ataque 2d8 Venenoso e aplica Envenenado até o próximo turno.",
    "description": "Você dispara um raio esverdeado em uma criatura no alcance da magia. Realize um ataque mágico à distância contra o alvo. Em caso de acerto, o alvo sofre 2d8 pontos de dano Venenoso e tem a condição Envenenado até o final do seu próximo turno.",
    "higherLevels": "O dano aumenta em 1d8 para cada círculo acima do 1º."
  },
  {
    "id": "raio-solar",
    "name": "Raio Solar",
    "level": 6,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "uma lupa"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "clerigo",
      "druida",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Linha de 18 m × 1,5 m (1×/turno) causa 6d8 Radiante e Cega (SG CON).",
    "description": "Você lança um feixe de luz em uma linha de 1,5 metro de largura e 18 metros de comprimento. Cada criatura na Linha realiza uma salvaguarda de Constituição. Se falhar, uma criatura sofre 6d8 pontos de dano Radiante e tem a condição Cego até o início do seu próximo turno. Em caso de sucesso, ela sofre apenas metade do dano. Até que a magia termine, você pode executar uma ação Usar Magia para criar uma nova Linha de radiância. Pela duração da magia, uma fagulha de radiância brilha acima de você. Ela emite Luz Plena em um raio de 9 metros e Meia-luz por mais 9 metros. Essa luz é a luz do sol."
  },
  {
    "id": "rajada-de-veneno",
    "name": "Rajada de Veneno",
    "level": 0,
    "school": "Necromancia",
    "castingTime": "Ação",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bruxo",
      "druida",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Ataque mágico à distância causa 1d12 de dano Venenoso.",
    "description": "Você projeta uma névoa tóxica em uma criatura no alcance da magia. Realize um ataque mágico à distância contra o alvo. Em caso de acerto, o alvo sofre 1d12 pontos de dano Venenoso.",
    "higherLevels": "O dano aumenta em 1d12 quando você atinge os níveis 5 (2d12), 11 (3d12) e 17 (4d12)."
  },
  {
    "id": "rajada-prismatica",
    "name": "Rajada Prismática",
    "level": 7,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Cone de 18 m dispara raios aleatórios (1d8: 12d6 elemental, Petrifica ou bane).",
    "description": "Oito raios luminosos partem de você em um Cone de 18 metros. Cada criatura no Cone realiza uma salvaguarda de Destreza. Para cada alvo, jogue 1d8 para determinar qual raio colorido o afeta, consultando a tabela Raios Prismáticos.\n\nRaios Prismáticos 1d8 Raio Vermelho. Se falhar: 12d6 pontos de dano Ígneo. Em caso de sucesso: metade do dano.\n\nLaranja. Se falhar: 12d6 pontos de dano Ácido. Em caso de sucesso: metade do dano.\n\nAmarelo. Se falhar: 12d6 pontos de dano Elétrico. Em caso de sucesso: metade do dano.\n\nVerde. Se falhar: 12d6 pontos de dano Venenoso. Em caso de sucesso: metade do dano.\n\nAzul. Se falhar: 12d6 pontos de dano Gélido. Em caso de sucesso: metade do dano.\n\nAnil. Se falhar: O alvo tem a condição Contido e realiza uma salvaguarda de Constituição no final de cada um dos turnos dele. Se bem-sucedido três vezes, a condição encerra. Se falhar três vezes, ele tem a condição Petrificado até ser liberado por um efeito como a magia Restauração Maior. Os sucessos e fracassos não precisam ser consecutivos; acompanhe ambos até que o alvo alcance três de um tipo. Violeta. Se falhar: O alvo tem a condição Cego e realiza uma salvaguarda de Sabedoria no início do seu próximo turno. Em uma salvaguarda bem-sucedida, a condição encerra. Se falhar, a condição encerra e a criatura se teleporta para outro plano de existência (à escolha do Mestre). Especial. O alvo é atingido por dois raios. Jogue duas vezes, jogando novamente quaisquer 8.\n\nUm anão teve um encontro infeliz com o raio anil da Rajada Prismática."
  },
  {
    "id": "receptaculo-arcano",
    "name": "Receptáculo Arcano",
    "level": 6,
    "school": "Necromancia",
    "castingTime": "1 minuto",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "gema, cristal ou relicário (500+ PO)"
    },
    "duration": "Até ser dissipada",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Guarda sua alma em recipiente para possuir Humanoides (SG CAR).",
    "description": "Seu corpo entra em um estado catatônico enquanto sua alma se desprende dele e adentra o receptáculo que você utilizou como componente Material da magia. Enquanto sua alma habita o receptáculo, você percebe os arredores como se estivesse no espaço ocupado por ele. Você não pode se mover ou usar Reações. A única ação que pode realizar é projetar sua alma a até 30 metros do receptáculo, seja retornando ao seu corpo vivo (e encerrando a magia) ou tentando possuir um corpo Humanoide. Você pode tentar possuir qualquer criatura Humanoide a até 30 metros do seu alcance e que esteja à sua vista (criaturas protegidas pela magia Círculo Mágico ou Proteção contra o Bem e o Mal não podem ser possuídas) O alvo deve realizar uma salvaguarda de Carisma. Se falhar, a sua alma projeta-se do receptáculo para dentro do corpo do alvo, expulsando a alma dele, que agora fica aprisionada no receptáculo. Em caso de sucesso, o alvo resiste aos seus esforços para possuí-lo, e você não pode tentar novamente por 24 horas. Uma vez que possua o corpo de uma criatura, você a controla. Seus Pontos de Vida, Dados de Vida, Força, Destreza, Constituição, Deslocamento e sentidos são substituídos pelos da criatura. Por outro lado, você mantém suas estatísticas de jogo. e a Enquanto isso, a alma da criatura possuída pode perceber a partir do receptáculo usando seus próprios sentidos, mas ela não pode se mover e está Incapacitada. Enquanto estiver possuindo um corpo, você pode usar uma de suas ações para retornar do corpo do hospedeiro para o receptáculo, desde que este esteja a até 30 metros de distância, devolvendo a alma do hospedeiro ao corpo dela. Se o corpo do hospedeiro morrer enquanto você estiver nele, a criatura morre e você deve realizar uma salvaguarda de Carisma contra a CD do seu próprio atributo de conjuração. Em caso de sucesso, e se o receptáculo estiver a até 30 metros de distância, sua alma retorna a ele. Caso contrário, você morre. Se o receptáculo for destruído ou a magia terminar, sua alma retorna imediatamente ao seu corpo. Se o seu corpo estiver a mais de 30 metros de distância ou se ele estiver morto quando sua alma tentar retornar, você morre. Se a alma de outra criatura estiver no receptáculo quando ele for destruído, ela retorna ao corpo dela se este estiver vivo e a até 30 metros de distância. Caso contrário, a criatura morre. Quando a magia termina, o receptáculo é destruído."
  },
  {
    "id": "reencarnar",
    "name": "Reencarnar",
    "level": 5,
    "school": "Necromancia",
    "castingTime": "1 hora",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "óleos raros 1.000+ PO (consumidos)"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "druida"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Revive Humanoide morto há ≤ 10 dias em novo corpo de espécie aleatória (1d10).",
    "description": "Você toca um Humanoide morto ou parte dele. Se a criatura estiver morta há, no máximo, 10 dias, a magia cria um novo corpo para ela e chama a alma para habitar esse corpo. Jogue 1d10 e consulte a tabela abaixo para determinar a espécie do novo corpo ou o Mestre escolhe outra espécie jogável. 1d10 Espécies 1d10 Espécies Aasimar Golias Draconato Pequenino Anão Humano Elfo Orc Gnomo Tiferino A criatura reencarnada faz quaisquer escolhas que a descrição de sua nova espécie oferece e mantém as memórias de sua vida anterior. Ela conserva as capacidades que possuía em sua forma original, mas perde os traços da espécie anterior e adquire os traços da nova espécie."
  },
  {
    "id": "reflexos",
    "name": "Reflexos",
    "level": 2,
    "school": "Ilusão",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "1 minuto",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "3 cópias ilusórias interceptam ataques (d6: 3+ destrói uma cópia).",
    "description": "Três cópias ilusórias suas aparecem em seu espaço. Até que a magia termine, as cópias se movem com você e imitam suas ações, mudando de posição de forma que seja impossível rastrear qual imagem é a verdadeira. Cada vez que uma criatura atinge você com uma jogada de ataque pela duração da magia, jogue um d6 para cada uma das cópias restantes. Se qualquer um dos d6s resultar em 3 ou mais, uma das cópias é atingida em seu lugar e é destruída. As cópias ignoram todos os outros danos e efeitos. A magia se encerra quando as três cópias são destruídas. Uma criatura não é afetada por esta magia se tem a condição Cego, ou se possuir Visão às Cegas ou Visão Verdadeira."
  },
  {
    "id": "refugiar",
    "name": "Refugiar",
    "level": 7,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "poeira de pedra preciosa 5.000+ PO (consumida)"
    },
    "duration": "Até ser dissipada",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Oculta criatura em animação suspensa ou objeto até uma condição escolhida.",
    "description": "Com um toque, você magicamente oculta um objeto ou uma criatura voluntária. Pela duração da magia, o alvo tem a condição Invisível, não pode ser alvo de magias de Adivinhação, detectado por magia ou observado remotamente por meios mágicos. Se o alvo for uma criatura, ela entra em um estado de animação suspensa, tem a condição Inconsciente, não envelhece e não necessita de alimento, água ou ar. Você pode definir uma condição para que a magia encerre previamente. A condição pode ser qualquer coisa à sua escolha, mas deve ocorrer ou ser visível em um raio de 1,5 quilômetro do alvo. Exemplos incluem “após 1.000 anos” ou “quando o tarrasque despertar”. A magia também encerra se o alvo sofrer qualquer dano.\n\nUm relâmpago formando uma Linha de 30 metros de comprimento e 1,5 metro de largura dispara a partir de você em uma direção à sua escolha. Cada criatura na Linha realiza uma salvaguarda de Destreza, sofrendo 8d6 pontos de dano Elétrico se falhar ou metade desse dano em caso de sucesso.",
    "higherLevels": "O dano aumenta em 1d6 para cada círculo de espaço de magia acima de 3."
  },
  {
    "id": "regeneracao",
    "name": "Regeneração",
    "level": 7,
    "school": "Transmutação",
    "castingTime": "1 minuto",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "uma conta de oração"
    },
    "duration": "1 hora",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "clerigo",
      "druida"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Cura 4d8 + 15 PV, +1 PV/turno e regenera membros amputados.",
    "description": "Uma criatura que você toca recupera 4d8 + 15 Pontos de Vida. Pela duração da magia, o alvo recupera 1 Ponto de Vida no início de cada um dos turnos dele, e quaisquer partes do corpo cortadas voltam a crescer após 2 minutos."
  },
  {
    "id": "relampago",
    "name": "Relâmpago",
    "level": 3,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "pelo e cajado de cristal"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Linha de 30 m × 1,5 m causa 8d6 Elétrico (SG DES).",
    "description": "a Um relâmpago formando uma Linha de 30 metros de comprimento e 1,5 metro de largura dispara a partir de você em uma direção à sua escolha. Cada criatura na Linha realiza uma salvaguarda de Destreza, sofrendo 8d6 pontos de dano Elétrico se falhar ou metade desse dano em caso de sucesso.",
    "higherLevels": "O dano aumenta em 1d6 para cada círculo de espaço de magia acima de 3."
  },
  {
    "id": "remeter",
    "name": "Remeter",
    "level": 3,
    "school": "Adivinhação",
    "castingTime": "Ação",
    "range": "Ilimitado",
    "components": {
      "v": true,
      "s": true,
      "m": "um fio de cobre"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "clerigo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Envia mensagem mental de 25 palavras com resposta (mesmo interplanar).",
    "description": "Você envia uma mensagem curta de 25 palavras ou menos para uma criatura que você já encontrou ou que foi descrita a você por alguém que a tenha conhecido. O alvo ouve a mensagem na mente, reconhece você como remetente se o conhecer e pode responder da mesma forma imediatamente. A magia permite que o alvo compreenda o significado da sua mensagem. Você pode enviar a mensagem através de qualquer distância e até para outros planos de existência, mas se o alvo estiver em um plano diferente do seu, há uma chance de 5% de que a mensagem não chegue. Você sabe se a entrega falha. Ao receber sua mensagem, a criatura pode bloquear sua capacidade de contactá-la novamente com essa magia por 8 horas. Se você tentar enviar outra mensagem durante esse período, descobre que está bloqueado e a magia falha."
  },
  {
    "id": "remover-maldicao",
    "name": "Remover Maldição",
    "level": 3,
    "school": "Abjuração",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bruxo",
      "clerigo",
      "mago",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Encerra maldições em criatura ou quebra sintonização com item amaldiçoado.",
    "description": "Ao seu toque, todas as maldições que afetam uma criatura ou objeto se encerram. Se o objeto for um tem mágico amaldiçoado, a maldição permanece, mas a magia quebra a Sintonização do dono com o objeto, permitindo que ele seja removido ou descartado."
  },
  {
    "id": "repouso-tranquilo",
    "name": "Repouso Tranquilo",
    "level": 2,
    "school": "Necromancia",
    "castingTime": "Ação ou Ritual",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "2 Peças de Cobre, que a magia consome"
    },
    "duration": "10 dias",
    "concentration": false,
    "ritual": true,
    "classIds": [
      "clerigo",
      "mago",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Protege cadáver da decomposição, impede virar Morto-Vivo e pausa limite de ressurreição por 10 dias.",
    "description": "Você toca um cadáver ou outros restos mortais. Pela duração da magia, o alvo é protegido da decomposição e não pode se tornar um Morto-Vivo. A magia também estende efetivamente o limite de tempo para ressuscitar o alvo dos mortos, uma vez que os dias passados sob a influência desta magia não contam contra o limite de tempo de magias como Reviver os Mortos.\n\nVocê toca uma criatura voluntária e escolhe um tipo de dano: Ácido, Contundente, Cortante, Elétrico, Gélido, Ígneo, Necrótico, Perfurante, Radiante, Trovejante ou Venenoso. Quando a criatura sofre dano do tipo escolhido antes que a magia termine, a criatura reduz o dano total sofrido em 1d4 pontos. Uma criatura pode se beneficiar desta magia apenas uma vez por turno."
  },
  {
    "id": "reparar",
    "name": "Reparar",
    "level": 0,
    "school": "Transmutação",
    "castingTime": "1 minuto",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "duas pedras-ímã"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "clerigo",
      "druida",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Conserta uma única ruptura ou rasgo de até 30 cm em um objeto.",
    "description": "Magias como Caminhar Sobre as Águas e Respirar na Água auxiliam viagens a reinos aquáticos.\n\nEssa magia repara uma única ruptura ou rasgo em um objeto que você tocar, como um elo de corrente quebrado, partes de uma chave partida, uma capa rasgada ou um odre furado. Se a ruptura ou rasgo não ultrapassar 30 centímetros em qualquer dimensão, ela é reparada sem deixar vestígios do dano anterior. Essa magia pode reparar fisicamente um item mágico, mas não pode restaurar a magia de tal objeto."
  },
  {
    "id": "repreensao-diabolica",
    "name": "Repreensão Diabólica",
    "level": 1,
    "school": "Evocação",
    "castingTime": "Reação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bruxo"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Reação ao sofrer dano causa 2d10 Ígneo no atacante (SG DES).",
    "description": "A criatura que lhe causou dano é momentaneamente cercada por chamas verdes. Ela realiza uma salvaguarda de Destreza, sofrendo 2d10 pontos de dano Ígneo se falhar, ou metade desse dano em caso de sucesso.",
    "higherLevels": "O dano aumenta em 1d10 para cada círculo de espaço de magia acima de 1."
  },
  {
    "id": "resistencia",
    "name": "Resistência",
    "level": 0,
    "school": "Abjuração",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "clerigo",
      "druida"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Reduz em 1d4 o dano sofrido de um tipo escolhido (1×/turno).",
    "description": "Você toca uma criatura voluntária e escolhe um tipo de dano: Ácido, Contundente, Cortante, Elétrico, Gélido, Ígneo, Necrótico, Perfurante, Radiante, Trovejante ou Venenoso. Quando a criatura sofre dano do tipo escolhido antes que a magia termine, a criatura reduz o dano total sofrido em 1d4 pontos. Uma criatura pode se beneficiar desta magia apenas uma vez por turno."
  },
  {
    "id": "respirar-na-agua",
    "name": "Respirar na Água",
    "level": 3,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um pedaço de junco"
    },
    "duration": "24 horas",
    "concentration": false,
    "ritual": true,
    "classIds": [
      "druida",
      "feiticeiro",
      "guardiao",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Até 10 criaturas respiram embaixo d’água por 24 horas.",
    "description": "Esta magia concede a até dez criaturas voluntárias à sua escolha no alcance da magia a capacidade de respirar debaixo d’água até que a magia termine. As criaturas afetadas também mantêm seu modo normal de respiração."
  },
  {
    "id": "ressurreicao",
    "name": "Ressurreição",
    "level": 7,
    "school": "Necromancia",
    "castingTime": "1 hora",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "diamante 1.000+ PO (consumido)"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "clerigo"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Revive criatura morta há até 100 anos com PV máximos e membros restaurados.",
    "description": "Com um toque, você revive uma criatura morta há no máximo um século, que não faleceu de velhice nem era um Morto-Vivo.\n\nA criatura retorna à vida com todos os seus Pontos de Vida, e a magia neutraliza quaisquer venenos que a afetavam na hora da morte, fecha feridas letais e restaura partes do corpo ausentes. Voltar à vida é um processo difícil. O alvo sofre uma penalidade de −4 em Testes de D20. Sempre que o alvo completar um Descanso Longo, a penalidade é reduzida em 1 até se tornar 0. Conjurar essa magia para reviver uma criatura morta há 365 dias ou mais sobrecarrega você. Até completar um Descanso Longo, você não pode conjurar magias novamente e tem Desvantagem nos Testes de D20."
  },
  {
    "id": "ressurreicao-verdadeira",
    "name": "Ressurreição Verdadeira",
    "level": 9,
    "school": "Necromancia",
    "castingTime": "1 hora",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "diamantes 25.000+ PO (consumidos)"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "clerigo",
      "druida"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Revive morto há até 200 anos (mesmo sem corpo!).",
    "description": "Você toca uma criatura morta há no máximo 200 anos e que morreu por qualquer motivo, exceto velhice. A criatura retorna à vida com todos os seus Pontos de Vida. Esta magia fecha todas as feridas, neutraliza qualquer veneno, cura todos os contágios mágicos e elimina quaisquer maldições afetando a criatura quando ela morreu. A magia substitui órgãos e membros danifiados ou ausentes. Se a criatura era Morto-Vivo, ela é estaurada à sua forma não Morta-Viva. A magia pode criar um novo corpo se o original não xistir mais; nesse caso, você deve pronunciar o nome a criatura. A criatura então aparece em um espaço esocupado à sua escolha, a até 3 metros de você.\n\nRestauração Maior º Círculo, Abjuração (Bardo, Clérigo, Druida, Guardião, aladino) empo de Conjuração: Ação lcance: Toque omponentes: V, S, M (poeira de diamante no valor de 100 ou mais PO, que a magia consome) uração: Instantânea Você toca uma criatura e magicamente remove um dos eguintes efeitos: 1 nível de Exaustão A condição Enfeitiçado ou Petrificado Uma maldição, incluindo a Sintonização do alvo com um item mágico amaldiçoado Qualquer redução em um dos valores de atributo do alvo Qualquer redução nos Pontos de Vida máximos do alvo Um Druida humano conjura Restauração Menor para aliviar o sofrimento de um amigo que foi envenenado em batalha."
  },
  {
    "id": "restauracao-maior",
    "name": "Restauração Maior",
    "level": 5,
    "school": "Abjuração",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "poeira de diamante 100+ PO (consumida)"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "clerigo",
      "druida",
      "guardiao",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Remove Exaustão, Enfeitiçado, Petrificado, maldição ou redução de atributo/PV máx.",
    "description": "Você toca uma criatura e magicamente remove um dos seguintes efeitos:\n\n• 1 nível de Exaustão • A condição Enfeitiçado ou Petrificado • Uma maldição, incluindo a Sintonização do alvo com um item mágico amaldiçoado • Qualquer redução em um dos valores de atributo do alvo • Qualquer redução nos Pontos de Vida máximos do alvo Um Druida humano conjura Restauração Menor para aliviar o sofrimento de um amigo que foi envenenado em batalha."
  },
  {
    "id": "restauracao-menor",
    "name": "Restauração Menor",
    "level": 2,
    "school": "Abjuração",
    "castingTime": "Ação Bônus",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "clerigo",
      "druida",
      "guardiao",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Ação Bônus remove Cego, Envenenado, Paralisado ou Surdo.",
    "description": "Você toca uma criatura e remove uma condição: Cego, Envenenado, Paralisado ou Surdo."
  },
  {
    "id": "retirada-acelerada",
    "name": "Retirada Acelerada",
    "level": 1,
    "school": "Transmutação",
    "castingTime": "Ação Bônus",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Usa a ação Correr como Ação Bônus agora e nos turnos seguintes.",
    "description": "Você executa a ação Correr e, até que a magia termine, pode executar essa ação novamente como uma Ação Bônus.\n\nUm Clérigo humano conjura Reviver os Mortos para trazer um camarada caído de volta à vida."
  },
  {
    "id": "reviver-os-mortos",
    "name": "Reviver os Mortos",
    "level": 5,
    "school": "Necromancia",
    "castingTime": "1 hora",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "diamante 500+ PO (consumido)"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "clerigo",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Revive criatura morta há até 10 dias com 1 PV.",
    "description": "Com um toque, você revive uma criatura morta, se tiver falecido há no máximo 10 dias e não era um Morto-Vivo quando morreu. A criatura retorna à vida com 1 Ponto de Vida. Esta magia também neutraliza quaisquer venenos que afetavam a criatura no momento da morte. Esta magia fecha todas as feridas fatais, mas não restaura membros ou partes do corpo faltantes. Se a criatura estiver sem partes do corpo ou órgãos essenciais para sua sobrevivência — como a cabeça, por exemplo — a magia falha automaticamente. Voltar à vida é um processo difícil. O alvo sofre uma penalidade de −4 em Testes de D20. Sempre que o alvo completar um Descanso Longo, a penalidade é reduzida em 1 até se tornar 0."
  },
  {
    "id": "revivificar",
    "name": "Revivificar",
    "level": 3,
    "school": "Necromancia",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "diamante 300+ PO (consumido)"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "clerigo",
      "druida",
      "guardiao",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Revive criatura morta no último minuto com 1 PV.",
    "description": "Você toca uma criatura que morreu no último minuto. Essa criatura revive com 1 Ponto de Vida. Esta magia não pode reviver uma criatura que morreu de velhice, nem restaura partes do corpo ausentes."
  },
  {
    "id": "rogar-maldicao",
    "name": "Rogar Maldição",
    "level": 3,
    "school": "Necromancia",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "clerigo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Amaldiçoa alvo (SG SAB): Desvantagem em atributo/ataques, perde turno ou +1d8 Necrótico.",
    "description": "Você toca uma criatura, que deve ser bem-sucedida em uma salvaguarda de Sabedoria ou fica amaldiçoada pela duração da magia. Até que a maldição termine, o alvo sofre um dos seguintes efeitos à sua escolha: • Escolha um atributo. O alvo tem Desvantagem em testes de atributo e salvaguardas realizadas com esse atributo. • O alvo tem Desvantagem em jogadas de ataque contra você. • Em combate, o alvo deve ser bem-sucedido em uma salvaguarda de Sabedoria no início de cada um dos turnos dele ou ele é forçado a executar a ação Esquivar neste turno. • Se você causar dano ao alvo com uma jogada de ataque ou uma magia, o alvo sofre 1d8 pontos de dano Necrótico adicionais.",
    "higherLevels": "Se você conjurar esta magia usando um espaço de magia de 4º círculo, você pode manter a Concentração nela por até 10 minutos. Se você usar um espaço de magia de 5º círculo ou superior, a magia não requer Concentração, e a duração se torna 8 horas (espaço de 5º e 6º círculo) ou 24 horas (espaço de 7º ou 8º círculo). Se você usar um espaço de magia de 9º círculo, a magia permanece até ser dissipada."
  },
  {
    "id": "salto",
    "name": "Salto",
    "level": 1,
    "school": "Transmutação",
    "castingTime": "Ação Bônus",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "perna traseira de um gafanhoto"
    },
    "duration": "1 minuto",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "druida",
      "feiticeiro",
      "guardiao",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Permite saltar até 9 m gastando apenas 3 m de movimento (1×/turno).",
    "description": "Você toca uma criatura voluntária. Uma vez em cada um dos turnos dela até que a magia encerre, essa criatura pode saltar até 9 metros gastando 3 metros de movimento.",
    "higherLevels": "Você pode escolher uma criatura adicional para cada círculo de espaço de magia acima de 1."
  },
  {
    "id": "santuario",
    "name": "Santuário",
    "level": 1,
    "school": "Abjuração",
    "castingTime": "Ação Bônus",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um caco de espelho"
    },
    "duration": "1 minuto",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "clerigo"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Atacantes devem passar em SG SAB para atingir o protegido.",
    "description": "Você protege uma criatura no alcance da magia. Até que a magia termine, qualquer criatura que tenha como alvo a criatura protegida com uma jogada de ataque ou uma magia que cause dano deve ser bem-sucedida em uma salvaguarda de Sabedoria, ou deve escolher um novo alvo ou perder o ataque ou a magia. Esta magia não protege contra áreas de efeito. A magia se encerra se a criatura protegida realizar uma jogada de ataque, conjurar uma magia ou causar dano."
  },
  {
    "id": "santuario-particular-de-mordenkainen",
    "name": "Santuário Particular de Mordenkainen",
    "level": 4,
    "school": "Abjuração",
    "castingTime": "10 minutos",
    "range": "36 m",
    "components": {
      "v": true,
      "s": true,
      "m": "folha fina de chumbo"
    },
    "duration": "24 horas",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Cubo de 1,5–30 m bloqueia som, visão, Adivinhação e teleporte.",
    "description": "Você torna uma área no alcance da magia magicamente segura. A área é um Cubo que pode ter de 1,5 metro a 30 metros de lado. A magia permanece pela duração. Ao conjurar a magia, você determina o tipo de proteção que a magia oferece, escolhendo qualquer uma das seguintes propriedades:\n\n• O som não pode atravessar a barreira na borda da área protegida. • A barreira da área protegida aparece escura e enevoada, impedindo a visão (incluindo Visão no Escuro) através dela. • Sensores criados por magias de Adivinhação não podem aparecer dentro da área protegida nem atravessar a barreira em seu perímetro. • Criaturas na área não podem ser alvo de magias de Adivinhação. • Nada pode se teleportar para dentro ou fora da área protegida. • Viagens planares são bloqueadas dentro da área protegida.\n\nConjurar essa magia no mesmo local todos os dias por 365 dias faz com que a magia dure até ser dissipada.",
    "higherLevels": "Você pode aumentar o tamanho do Cubo em 30 metros para cada círculo de espaço de magia acima de 4."
  },
  {
    "id": "saraivada-de-espinhos",
    "name": "Saraivada de Espinhos",
    "level": 1,
    "school": "Invocação",
    "castingTime": "Ação Bônus",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "guardiao"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Chuva de espinhos causa 1d10 Perfurante no alvo e em 1,5 m (SG DES).",
    "description": "Ao atingir uma criatura, essa magia faz surgir uma chuva de espinhos a partir da sua arma à distância ou munição. O alvo e cada criatura em um raio de 1,5 metro devem realizar uma salvaguarda de Destreza, sofrendo 1d10 pontos de dano perfurante se falharem ou metade desse dano em caso de sucesso.",
    "higherLevels": "O dano aumenta em 1d10 para cada círculo de espaço de magia acima de 1."
  },
  {
    "id": "semiplano",
    "name": "Semiplano",
    "level": 8,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": false,
      "s": true
    },
    "duration": "1 hora",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Cria porta para sala extradimensional de 9×9×9 m (ou reconecta a anterior).",
    "description": "Você cria uma porta Média de sombras em uma superfície sólida e plana à sua vista e no alcance da magia. Essa porta pode ser aberta e fechada, levando a uma sala vazia de 9 metros em cada dimensão, feita de madeira ou pedra à sua escolha, em semiplano. Quando a magia termina, a porta desaparece e os objetos dentro do semiplano permanecem nele. Qualquer criatura dentro dele também permanece nele, a menos que escolha passar pela porta enquanto ela desaparece, saindo com a condição Caído e nos espaços desocupados mais próximos do espaço que a porta ocupava anteriormente. Ao conjurar esta magia, você pode criar um novo semiplano ou conectar a porta de sombras a um semiplano que você criou em uma conjuração anterior desta magia Além disso, se souber a natureza e o conteúdo de um semiplano criado por outra criatura com esta magia, você pode conectar a porta de sombras a esse semiplano."
  },
  {
    "id": "sentido-feral",
    "name": "Sentido Feral",
    "level": 2,
    "school": "Adivinhação",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": false,
      "s": true
    },
    "duration": "Concentração, até 1 hora",
    "concentration": true,
    "ritual": true,
    "classIds": [
      "druida",
      "guardiao"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Percebe pelos sentidos de uma Fera voluntária tocada.",
    "description": "Você toca uma Fera voluntária. Pela duração da magia, você pode perceber através dos sentidos da Fera, bem como dos seus próprios. Ao perceber através dos sentidos da Fera, você se beneficia de quaisquer sentidos especiais que ela tenha."
  },
  {
    "id": "servo-invisivel",
    "name": "Servo Invisível",
    "level": 1,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true,
      "m": "pedaço de barbante e madeira"
    },
    "duration": "1 hora",
    "concentration": false,
    "ritual": true,
    "classIds": [
      "bardo",
      "bruxo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Força invisível (CA 10, 1 PV, FOR 2) realiza tarefas simples.",
    "description": "Esta magia cria uma força Invisível, sem mente, disforme e Média que executa tarefas simples ao seu comando até que a magia termine. O servo nasce em um espaço desocupado no chão no alcance da magia. Ele tem CA 10, 1 Ponto de Vida e Força 2, e não pode atacar. Se ele é reduzido a 0 Pontos de Vida, a magia encerra. Uma vez em cada um de seus turnos como uma Ação Bônus, você pode comandar mentalmente o servo a se mover até 4,5 metros e interagir com um objeto. O servo pode realizar tarefas simples que um humano poderia fazer, como buscar coisas, limpar, consertar, dobrar roupas, acender fogueiras, servir comida e bebidas. Depois de dar o comando, o servo executa a tarefa da melhor forma possível até que conclua a tarefa e, em seguida, aguarda seu próximo comando. Ao ordenar ao servo que realize uma tarefa que o mova a mais de 18 metros de distância de você, a magia se encerra."
  },
  {
    "id": "sexto-sentido",
    "name": "Sexto Sentido",
    "level": 9,
    "school": "Adivinhação",
    "castingTime": "1 minuto",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "uma pena de beija-flor"
    },
    "duration": "8 horas",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "druida",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Vantagem em TODOS os Testes de D20 e inimigos têm Desvantagem contra o alvo.",
    "description": "Você toca uma criatura voluntária e concede a ela a capacidade de ver o futuro imediato. Pela duração da magia, o alvo tem Vantagem em Testes de D20, enquanto outras criaturas têm Desvantagem em jogadas de ataque contra ele. A magia se encerra se você a conjurar novamente."
  },
  {
    "id": "silencio",
    "name": "Silêncio",
    "level": 2,
    "school": "Ilusão",
    "castingTime": "Ação",
    "range": "36 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": true,
    "classIds": [
      "bardo",
      "clerigo",
      "guardiao"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Esfera de 6 m bloqueia som, dano Trovejante e magias Verbais.",
    "description": "Pela duração da magia, nenhum som pode ser criado dentro ou passar através de uma esfera com raio de 6 metros centrada em um ponto à sua escolha no alcance da magia. Qualquer criatura ou objeto totalmente dentro da esfera é imune a dano Trovejante, e as criaturas têm a condição Surdo enquanto estiverem totalmente dentro dela. É impossível conjurar uma magia que incluia um componente Verbal neste local."
  },
  {
    "id": "simbolo",
    "name": "Símbolo",
    "level": 7,
    "school": "Abjuração",
    "castingTime": "1 minuto",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "diamante em pó 1.000+ PO (consumido)"
    },
    "duration": "Até ser dissipada ou acionada",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "clerigo",
      "druida",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Glifo mortal em Esfera 18 m: Atordoamento, Discórdia, Dor, Medo, Morte (10d10) ou Sono.",
    "description": "Você inscreve um glifo prejudicial em uma superfície (como uma seção do chão ou parede) ou dentro de um objeto que pode ser fechado (como um livro ou baú). O glifo pode cobrir uma área não superior a 3 metros de diâmetro. Se você escolher um objeto, ele deve permanecer no lugar; se for movido a mais de 3 metros de onde você conjurou esta magia, o glifo é quebrado e a magia se encerra sem ser acionada. O glifo é quase imperceptível e requer um teste bem-sucedido de Sabedoria (Percepção) contra a CD para evitar sua magia para ser notado. Quando inscreve o glifo, você define seu gatilho e escolhe qual efeito o símbolo possui: Atordoamento, Discórdia, Dor, Medo, Morte ou Sono. Cada um é explicado abaixo. Defina o Gatilho. Você decide o que aciona o glifo quando conjura a magia. Para glifos inscritos em uma superfície, os gatilhos comuns incluem tocar ou ficar em pé sobre o glifo, remover outro objeto que o cubra, aproximar-se a uma certa distância ou manipular o objeto que o contém. Para glifos inscritos em um objeto, os gatilhos comuns incluem abrir esse objeto ou ver o glifo. Você pode ajustar o gatilho para que apenas criaturas de certos tipos o ativem (por exemplo, o glifo pode ser definido para afetar Aberrações). Você também pode definir condições para criaturas que não acionam o glifo, como aquelas que dizem uma determinada senha. Uma vez acionado, o glifo brilha, preenchendo uma Esfera de 18 metros de raio com Meia-Luz por 10 minutos, após os quais a magia termina. Cada criatura na Esfera quando o glifo é ativado é alvo de seu efeito, assim como uma criatura que entra na Esfera pela primeira vez em um turno ou termina o turno nela. Uma criatura é atingida apenas uma vez por turno. Atordoamento. Cada alvo deve ser bem-sucedido em uma salvaguarda de Sabedoria ou tem a condição Atordoado por 1 minuto. Discórdia. Cada alvo realiza uma salvaguarda de Sabedoria. Se falhar, um alvo discute com outras criaturas por 1 minuto. Durante esse tempo, é incapaz de se comunicar efetivamente e tem Desvantagem em jogadas de ataque e testes de atributo. Dor. Cada alvo deve ser bem-sucedido em uma salvaguarda de Constituição ou tem a condição Incapacitado por 1 minuto. Medo. Cada alvo deve ser bem-sucedido em uma salvaguarda de Sabedoria ou tem a condição Amedrontado por 1 minuto. Enquanto Amedrontado, o alvo deve e mover pelo menos 9 metros para longe do glifo em ada um dos turnos dele, se possível. Morte. Cada alvo realiza uma salvaguarda de Constuição, sofrendo 10d10 pontos de dano Necrótico se alhar, ou metade desse dano em caso de sucesso. Sono. Cada alvo deve ser bem-sucedido em uma salaguarda de Sabedoria ou tem a condição Inconsciente or 10 minutos. Uma criatura desperta se sofrer dano u se alguém executar uma ação para sacudi-la. imilaridade º Círculo, Ilusão (Bardo, Feiticeiro, Mago) empo de Conjuração: Ação lcance: 9 metros omponentes: V, S uração: 8 horas Você dá uma aparência ilusória a cada criatura à sua scolha à sua vista e no alcance da magia. Um alvo nvoluntário pode realizar uma salvaguarda de Carisma , se for bem-sucedido, não é afetado por esta magia. Você pode dar a mesma aparência ou aparências iferentes aos alvos. A magia pode alterar a aparência os corpos e equipamentos dos alvos, fazendo com que ada criatura pareça até 30 centímetros mais alta ou mais baixa e mais pesada ou mais leve. A nova apaência deve manter os aspectos básicos de membros o corpo do alvo, mas o restante da ilusão fica a seu ritério. Os efeitos permanecem pela duração da magia. As mudanças causadas por esta magia falham meiante uma inspeção física. Por exemplo, se você usar magia para adicionar um chapéu ao traje de uma riatura, objetos passam através do chapéu. Uma criatura que executa a ação Analisar para examiar um alvo pode realizar um teste de Inteligência (Inestigação) contra a CD para evitar sua magia. Em caso e sucesso, a criatura percebe que o alvo está disfarçado. imulacro º Círculo, Ilusão (Mago) empo de Conjuração: 12 horas lcance: Toque omponentes: V, S, M (rubi em pó no valor de 1.500 ou mais PO, que a magia consome) uração: Até ser dissipada Você cria uma duplicata ilusória de uma Fera ou Humanoide que esteja a até 3 metros de você durante oda a conjuração da magia. Você encerra a conjuração ocando tanto a criatura quanto uma pilha de gelo ou eve do mesmo tamanho da criatura, e a pilha se transorma na duplicata, que é uma criatura. A duplicata tiliza as estatísticas da criatura original no momento a conjuração, exceto que ela é um Constructo, seus ontos de Vida máximos são reduzidos pela metade e la não pode conjurar esta magia. A duplicata é Amigável a você e às criaturas que você scolher. Ele obedece aos seus comandos e age no seu turno durante o combate e não pode adquirir níveis, nem realizar Descansos Curtos ou Longos. Se a duplicata sofrer dano, a única forma de restaur seus Pontos de Vida é repará-la durante um Descanso Longo, no qual você deve gastar componentes no valo de 100 PO por Ponto de Vida restaurado e deve perm necer a até 1,5 metro de você para ser reparada. A duplicata dura até ser reduzida a 0 Pontos de Vid momento em que ela retorna a ser neve e derrete. Se você conjurar esta magia novamente, qualquer duplicata criada anteriormente por esta magia é destruída instantaneamente."
  },
  {
    "id": "similaridade",
    "name": "Similaridade",
    "level": 5,
    "school": "Ilusão",
    "castingTime": "Ação",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "8 horas",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Disfarça ilusoriamente qualquer número de criaturas no alcance por 8 h.",
    "description": "Você dá uma aparência ilusória a cada criatura à sua escolha à sua vista e no alcance da magia. Um alvo nvoluntário pode realizar uma salvaguarda de Carisma e, se for bem-sucedido, não é afetado por esta magia. Você pode dar a mesma aparência ou aparências diferentes aos alvos. A magia pode alterar a aparência dos corpos e equipamentos dos alvos, fazendo com que cada criatura pareça até 30 centímetros mais alta ou mais baixa e mais pesada ou mais leve. A nova aparência deve manter os aspectos básicos de membros do corpo do alvo, mas o restante da ilusão fica a seu critério. Os efeitos permanecem pela duração da magia. As mudanças causadas por esta magia falham mediante uma inspeção física. Por exemplo, se você usar a magia para adicionar um chapéu ao traje de uma criatura, objetos passam através do chapéu. Uma criatura que executa a ação Analisar para examinar um alvo pode realizar um teste de Inteligência (Investigação) contra a CD para evitar sua magia. Em caso de sucesso, a criatura percebe que o alvo está disfarçado."
  },
  {
    "id": "simulacro",
    "name": "Simulacro",
    "level": 7,
    "school": "Ilusão",
    "castingTime": "12 horas",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "rubi em pó 1.500+ PO (consumido)"
    },
    "duration": "Até ser dissipada",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Cria duplicata de neve/gelo (Constructo, metade dos PV, não conjura Simulacro).",
    "description": "Você cria uma duplicata ilusória de uma Fera ou Humanoide que esteja a até 3 metros de você durante toda a conjuração da magia. Você encerra a conjuração tocando tanto a criatura quanto uma pilha de gelo ou neve do mesmo tamanho da criatura, e a pilha se transforma na duplicata, que é uma criatura. A duplicata utiliza as estatísticas da criatura original no momento da conjuração, exceto que ela é um Constructo, seus Pontos de Vida máximos são reduzidos pela metade e ela não pode conjurar esta magia. A duplicata é Amigável a você e às criaturas que você escolher. Ele obedece aos seus comandos e age no seu turno durante o combate e não pode adquirir níveis, nem realizar Descansos Curtos ou Longos. Se a duplicata sofrer dano, a única forma de restaurar seus Pontos de Vida é repará-la durante um Descanso Longo, no qual você deve gastar componentes no valor de 100 PO por Ponto de Vida restaurado e deve permanecer a até 1,5 metro de você para ser reparada. A duplicata dura até ser reduzida a 0 Pontos de Vida momento em que ela retorna a ser neve e derrete. Se você conjurar esta magia novamente, qualquer duplicata criada anteriormente por esta magia é destruída instantaneamente."
  },
  {
    "id": "simular-morte",
    "name": "Simular Morte",
    "level": 3,
    "school": "Necromancia",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "uma pitada de terra de cemitério"
    },
    "duration": "1 hora",
    "concentration": false,
    "ritual": true,
    "classIds": [
      "bardo",
      "clerigo",
      "druida",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Alvo voluntário parece morto, com Resistência a quase todos os danos.",
    "description": "Você toca uma criatura voluntária e a coloca em um estado cataléptico que é indistinguível da morte. Pela duração da magia, o alvo parece morto em uma inspeção externa e para magias usadas para determinar a situação do alvo. O alvo está com as condições Cego e Incapacitado, e o Deslocamento dele é 0. O alvo também tem Resistência a todos os tipos de dano, exceto dano Psíquico, e tem Imunidade à condição Envenenado."
  },
  {
    "id": "sinal-de-esperanca",
    "name": "Sinal de Esperança",
    "level": 3,
    "school": "Abjuração",
    "castingTime": "Ação",
    "range": "9 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "clerigo"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Vantagem em SG SAB/Morte e qualquer cura aplicada é sempre máxima.",
    "description": "Escolha qualquer número de criaturas no alcance da magia. Pela duração da magia, cada alvo tem Vantagem em salvaguardas de Sabedoria e Salvaguarda contra Morte e recupera o número de Pontos de Vida máximos possíveis de qualquer cura."
  },
  {
    "id": "sonho",
    "name": "Sonho",
    "level": 5,
    "school": "Ilusão",
    "castingTime": "1 minuto",
    "range": "Especial",
    "components": {
      "v": true,
      "s": true,
      "m": "um punhado de areia"
    },
    "duration": "8 horas",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Entra nos sonhos de alguém no mesmo plano (pode dar pesadelo 3d6 Psíquico).",
    "description": "Você tem como alvo uma criatura que você conhece no mesmo plano de existência. Você ou uma criatura voluntária que você toca entra em um estado de transe para agir como um mensageiro dos sonhos. Enquanto estiver em transe, o mensageiro está Incapacitado e tem Deslocamento 0. e Se o alvo estiver dormindo, o mensageiro aparece nos sonhos do alvo e pode conversar com ele enquanto ele permanecer dormindo, pela duração da magia. O mensageiro também pode moldar o ambiente do sonho, criando paisagens, objetos e outras imagens. O mensageiro pode emergir do transe a qualquer momento, encerrando a magia. O alvo se lembra do sonho perfeitamente ao acordar. Se o alvo estiver acordado quando você conjurar a magia, o mensageiro sabe disso e pode encerrar o transe (e a magia) ou esperar que o alvo durma, momento em que o mensageiro entra nos sonhos do alvo. Você pode tornar o mensageiro aterrorizante para o alvo. Se você fizer isso, o mensageiro pode entregar uma mensagem de no máximo dez palavras e, em seguida, o alvo realiza uma salvaguarda de Sabedoria. Se falhar, o alvo não recebe nenhum benefício do descanso e sofre 3d6 pontos de dano Psíquico quando acordar."
  },
  {
    "id": "sono",
    "name": "Sono",
    "level": 1,
    "school": "Encantamento",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true,
      "m": "uma pitada de areia ou pétalas de rosa"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Esfera de 1,5 m Incapacita e depois adormece (SG SAB 2×; elfos imunes).",
    "description": "Cada criatura à sua escolha em uma Esfera de 1,5 metro de raio centrada em um ponto no alcance da magia deve ser bem-sucedida em uma salvaguarda de Sabedoria ou tem a condição Incapacitado até o final do próximo turno dela, quando deve repetir a salvaguarda. Se o alvo falhar na segunda salvaguarda, ele tem a condição Inconsciente pela duração da magia. A magia encerra em um alvo se ele sofrer dano ou se alguém a até 1,5 metro dele executar uma ação para sacudi-lo, liberando-o do efeito da magia. Criaturas que não dormem, como elfos, ou que têm Imunidade à condição Exaustão, são automaticamente bem-sucedidas nas salvaguardas contra esta magia."
  },
  {
    "id": "sopro-de-dragao",
    "name": "Sopro de Dragão",
    "level": 2,
    "school": "Transmutação",
    "castingTime": "Ação Bônus",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "uma pimenta"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Concede sopro em Cone 4,5 m (3d6 elemental, SG DES) usando Usar Magia.",
    "description": "Você toca uma criatura voluntária e escolhe Ácido, Elétrico, Gélido, Ígneo ou Venenoso. Até que a magia termine, o alvo pode executar uma ação Usar Magia para exalar um Cone de 4,5 metros. Cada criatura nessa área realiza uma salvaguarda de Destreza, sofrendo 3d6 pontos de dano do tipo escolhido se falhar, ou metade desse dano em caso de sucesso.",
    "higherLevels": "O dano aumenta em 1d6 para cada círculo de espaço de magia acima de 2."
  },
  {
    "id": "sugestao",
    "name": "Sugestão",
    "level": 2,
    "school": "Encantamento",
    "castingTime": "Ação",
    "range": "9 m",
    "components": {
      "v": true,
      "s": false,
      "m": "uma gota de mel"
    },
    "duration": "Concentração, até 8 horas",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Sugere curso de ação razoável (≤ 25 palavras, SG SAB).",
    "description": "Você sugere um curso de ação — descrito em no máximo 25 palavras — para uma criatura à sua vista e no alcance da magia e que possa ouvi-lo e entendê-lo. A sugestão deve parecer razoável e não envolver nada que obviamente cause dano ao alvo ou aos aliados dele. Por exemplo, você poderia dizer: “Pegue a chave do cofre do tesouro do culto e a traga para mim” ou “Pare de lutar, saia desta biblioteca em paz e não volte”. O alvo deve ser bem-sucedido em uma salvaguarda de Sabedoria ou tem a condição Enfeitiçado pela duração da magia ou até que você ou seus aliados causem dano a ele. O alvo Enfeitiçado executa a sugestão da melhor forma possível. A atividade sugerida pode durar enquanto a magia estiver ativa, mas se puder ser concluída mais rapidamente, a magia se encerra ao finalizá-la."
  },
  {
    "id": "sugestao-em-massa",
    "name": "Sugestão em Massa",
    "level": 6,
    "school": "Encantamento",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": false,
      "m": "a língua de uma cobra"
    },
    "duration": "24 horas",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Sugere ação razoável para até 12 criaturas por 24 horas (sem Concentração!).",
    "description": "Você sugere um curso de ação — descrito em não mais de 25 palavras — para até doze criaturas à sua vista e no alcance da magia que possam ouvi-lo e entendê-lo. A sugestão deve parecer acessível e não envolver nada que obviamente cause dano a qualquer um dos alvos ou seus aliados. Por exemplo, você poderia dizer: “Caminhe até a aldeia por essa estrada e auxilie os aldeões a realizar a colheita até o pôr do sol” ou dizer: “Agora não é hora para violência. Larguem as armas e dancem! Parem em uma hora”. Cada alvo deve ser bem-sucedido em uma salvaguarda de Sabedoria ou tem a condição Enfeitiçado pela duração da magia ou até que você ou seus aliados causem dano ao alvo. Cada alvo Enfeitiçado cumpre a sugestão com o melhor de sua capacidade. A atividade sugerida pode continuar por toda a duração da magia, mas se a atividade sugerida puder ser concluída em um tempo mais curto, a magia encerra para um alvo que a complete.",
    "higherLevels": "A duração é maior com um espaço de magia 7º círculo (10 dias), 8º círculo (30 dias) ou 9º círculo (366 dias)."
  },
  {
    "id": "suplicio",
    "name": "Suplício",
    "level": 8,
    "school": "Encantamento",
    "castingTime": "Ação",
    "range": "45 m",
    "components": {
      "v": true,
      "s": true,
      "m": "chaveiro sem chaves"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "druida",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Causa 10d12 Psíquico e impede conjuração/Usar Magia (SG INT).",
    "description": "Você sobrecarrega a mente de uma criatura à sua vista e no alcance da magia. O alvo realiza uma salvaguarda de Inteligência. Se falhar, o alvo sofre 10d12 pontos de dano Psíquico e não pode conjurar magias ou executar a ação Usar Magia. Ao final de cada 30 dias, o alvo repete a salvaguarda, encerrando o efeito em caso de sucesso. O efeito também pode ser encerrado pela magia Cura Completa, Desejo ou Restauração Maior. Em uma salvaguarda bem-sucedida, o alvo recebe apenas metade do dano."
  },
  {
    "id": "sussurros-dissonantes",
    "name": "Sussurros Dissonantes",
    "level": 1,
    "school": "Encantamento",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Causa 3d6 Psíquico e força o alvo a fugir usando Reação (SG SAB).",
    "description": "Uma criatura à sua escolha à sua vista no alcance da magia escuta uma melodia dissonante na mente. O alvo deve realizar uma salvaguarda de Sabedoria. Se falhar, sofre 3d6 pontos de dano Psíquico e deve usar imediatamente a Reação, se disponível, para se mover o mais onge possível de você, usando a rota mais segura. Em caso de sucesso, o alvo sofre apenas metade do dano.",
    "higherLevels": "O dano aumenta em 1d6 pontos para cada círculo de espaço de magia acima de 1."
  },
  {
    "id": "talho-mental",
    "name": "Talho Mental",
    "level": 0,
    "school": "Encantamento",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "1 rodada",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "1d6 Psíquico e −1d4 na próxima salvaguarda do alvo (SG INT).",
    "description": "Você tenta fragmentar temporariamente a mente de uma criatura à sua vista e no alcance da magia. O alvo deve ser bem-sucedido em uma salvaguarda de Inteligência ou sofre 1d6 pontos de dano Psíquico e subtrai 1d4 da próxima salvaguarda que realizar antes do final do seu próximo turno.",
    "higherLevels": "O dano aumenta em 1d6 quando você atinge os níveis 5 (2d6), 11 (3d6) e 17 (4d6)."
  },
  {
    "id": "taumaturgia",
    "name": "Taumaturgia",
    "level": 0,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "9 m",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "Até 1 minuto",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "clerigo"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Pequenas maravilhas (voz 3× + Vantagem Intimidação, chamas, portas, tremores).",
    "description": "Você conjura uma pequena maravilha mágica no alcance da magia, criando um dos efeitos abaixo. Se usar esta magia várias vezes, pode ter até três efeitos de 1 minuto ativos simultaneamente. Manipular Fogo. Você faz com que as chamas pisquem iluminem, escureçam ou mudem de cor por 1 minuto. Mão Invisível. Você faz instantaneamente com que uma porta ou janela destrancada se abra ou se feche. Olhos Alterados. Você altera a aparência dos seus olhos por 1 minuto. Som Fantasmagórico. Você cria um som instantâneo que se origina em um ponto à sua escolha no alcance da magia, como um estrondo de trovão, o grito de um corvo ou sussurros sinistros. Voz Retumbante. Sua voz aumenta até três vezes mais do que o normal por 1 minuto. Pela duração da magia, você tem Vantagem em testes de Carisma (Intimidação). Tremores. Você causa tremores inofensivos no chão por 1 minuto."
  },
  {
    "id": "teia",
    "name": "Teia",
    "level": 2,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um pouco de teia de aranha"
    },
    "duration": "Concentração, até 1 hora",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Cubo de 6 m de teias inflamáveis (Terreno Difícil; SG DES ou Contido).",
    "description": "Você conjura uma massa de teias pegajosas em um ponto no alcance da magia. As teias enchem um Cubo de 6 metros de lado pela duração da magia, são Terreno Difícil e a área dentro delas é Parcialmente Obscurecida. Se as teias não estiverem sustentadas entre duas massas sólidas (como paredes ou árvores) ou em camadas no chão, parede ou teto, a teia colapsa sobre si mesma e a magia se encerra no início do seu próximo turno. As teias em camadas sobre uma superfície plan têm uma profundidade de 1,5 metro. A primeira vez que uma criatura entra nas teias em um turno ou começa o turno nelas, deve ser bem-suc dida em uma salvaguarda de Destreza ou tem a condi ção Contido enquanto está nas teias ou até se libertar Uma criatura Contida pelas teias pode executar um ação para realizar um teste de Força (Atletismo) cont a CD para evitar sua magia. Em caso de sucesso, a cri tura não está mais Contida. As teias são inflamáveis. Qualquer Cubo de 1,5 metro de lado com teias expostas ao fogo queima em rodada, causando 2d4 pontos de dano Ígneo a qualqu criatura que inicie seu turno no fogo."
  },
  {
    "id": "telecinese",
    "name": "Telecinese",
    "level": 5,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Move criatura (Contida) ou objeto Enorme até 9 m com a mente.",
    "description": "Você adquire a capacidade de mover ou manipular criaturas ou objetos através do pensamento. Ao conjurar a magia e como uma ação Usar Magia em seus turnos posteriores antes que a magia termine, você pode exercer sua vontade sobre uma criatura ou objeto à sua vista e no alcance da magia, causando o efeito apropriado abaixo. Você pode afetar o mesmo alvo rodada após rodada ou escolher um novo a qualquer momento. Se você trocar de alvo, o alvo anterior não é mais afetado pela magia. Criatura. Você pode tentar mover uma criatura Enorme ou menor. O alvo deve ser bem-sucedido em uma salvaguarda de Força, ou você move o alvo até 9 metros em qualquer direção no alcance da magia. Até o final do seu próximo turno, a criatura tem a condição Contido e, se você a levantar no ar, ela fica suspensa, entra em queda no final do seu próximo turno, a menos que você use essa opção novamente e ela falhe na salvaguarda. Objeto. Você pode tentar mover um objeto Enorme ou menor. Se o objeto não estiver sendo usado ou carregado, você o move automaticamente até 9 metros em qualquer direção no alcance da magia. Se o objeto estiver sendo usado ou carregado por uma criatura, essa criatura deve ser bem-sucedida em uma salvaguarda de Força, ou você empurra o objeto para longe e o move até 9 metros em qualquer direção no alcance da magia. Você pode exercer um controle preciso sobre objetos com sua pegada telecinética, como manipular uma ferramenta simples, abrir uma porta ou um recipiente, guardar ou retirar um item de um recipiente aberto, ou despejar o conteúdo de um frasco."
  },
  {
    "id": "telepatia",
    "name": "Telepatia",
    "level": 8,
    "school": "Adivinhação",
    "castingTime": "Ação",
    "range": "Ilimitado",
    "components": {
      "v": true,
      "s": true,
      "m": "par de anéis de prata interligados"
    },
    "duration": "24 horas",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Compartilha palavras, imagens e sensações no mesmo plano por 24 h.",
    "description": "Você cria um elo telepático entre você e uma criatura voluntária com a qual está familiarizado. A criatura pode estar em qualquer lugar no mesmo plano de existência que você. A magia encerra se você ou o alvo não estiverem mais no mesmo plano. Até que a magia termine, você e o alvo podem compartilhar instantaneamente palavras, imagens, sons e outras mensagens sensoriais entre si através do elo, e o alvo o reconhece como a criatura com a qual está se comunicando. A magia permite que uma criatura compreenda o significado de suas palavras e quaisquer mensagens sensoriais que você enviar a ela."
  },
  {
    "id": "teleporte",
    "name": "Teleporte",
    "level": 7,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "3 m",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Teleporta você e até 8 aliados para destino no mesmo plano (1d100 precisão).",
    "description": "Esta magia transporta instantaneamente você e até oito criaturas voluntárias ou um único objeto à sua vista e no alcance da magia, para um destino à sua escolha. Se você escolher um objeto, ele deve ser Grande ou menor e não pode estar sendo segurado ou carregado por uma criatura involuntária. O destino que você escolheu deve ser de seu conhecimento e deve estar no mesmo plano de existência que você. Sua familiaridade com o destino determina se você chega lá com sucesso. O Mestre joga 1d100 e consulta a tabela Resultado do Teleporte e as explicações posteriores.\n\nResultado do Teleporte Área Fora No Familiaridade Azar Similar do Alvo Alvo Círculo permanente — — — 01–100 Objeto associado — — — 01–100 Muito familiar 01–05 06–13 14–24 25–100 Visto casualmente 01–33 34–43 44–53 54–100 Visto uma vez ou 01–43 44–53 54–73 74–100 01–50 51–100 — — descrito Destino falso Familiaridade. Aqui estão os significados dos termos na coluna Familiaridade da tabela: • “Círculo permanente” significa um círculo de teleporte permanente cuja sequência de símbolos você conhece. • “Objeto associado” significa que você possui um objeto retirado do destino desejado nos últimos seis meses, como um livro da biblioteca de um mago. • “Muito familiar” é um lugar que você visitou com frequência, um lugar que você estudou cuidadosamente ou um lugar à sua vista ao conjurar a magia. • “Visto casualmente” é um lugar que você já viu mais de uma vez, mas com o qual não está muito familiarizado. • “Visto uma vez ou descrito” é um lugar que você já viu uma vez, possivelmente usando magia, ou um lugar que você conhece através da descrição de outra pessoa, talvez através de um mapa. • “Destino falso” é um lugar que não existe. Talvez você tenha tentado visualizar o santuário de um inimigo, mas em vez disso viu uma ilusão, ou está tentando se teleportar para um local que não existe mais. Azar. A natureza imprevisível da magia resulta em uma jornada difícil. Cada criatura se teleportando (ou o objeto alvo) sofre 3d10 pontos de dano Energético, e Mestre joga novamente a tabela para ver onde você arou (mais de um azar pode acontecer, causando ano a cada vez). Área Similar. Você e seu grupo (ou o objeto de desno) aparecem em uma área diferente que é visual ou ematicamente semelhante à área de destino. Você apaece no lugar semelhante mais próximo. Se você estiver ndo para seu laboratório, por exemplo, pode aparecer o laboratório de outra pessoa na mesma cidade. Fora do Alvo. Você e seu grupo (ou o objeto alvo) parecem a 2d12 x 1,5 quilômetros da distância do estino em uma direção aleatória. Jogue 1d8 para a ireção: 1, leste; 2, sudeste; 3, sul; 4, sudoeste; 5, oeste; , noroeste; 7, norte; ou 8, nordeste. No Alvo. Você e seu grupo (ou o objeto alvo) apareem onde você pretendia.\n\nTempestade da Vingança º Círculo, Invocação (Druida) empo de Conjuração: Ação lcance: 1,5 km omponentes: V, S uração: Concentração, até 1 minuto Uma nuvem de tempestade agitada se forma, centrada ela duração em um ponto no alcance da magia, se spalhando para um raio de 90 metros. Cada criatura ob a nuvem quando ela aparecer deve ser bem-sucedia em uma salvaguarda de Constituição ou sofre 2d6 ontos de dano Trovejante e tem a condição Surdo ela duração da magia. No início de cada um dos seus turnos posteriores, a empestade produz efeitos diferentes, conforme detahado abaixo: Turno 2: Chuva ácida cai. Cada criatura e objeto sob nuvem sofre 4d6 pontos de dano Ácido. Turno 3: Você convoca seis relâmpagos da nuvem ara atingir seis criaturas ou objetos diferentes abaixo ela. Cada alvo realiza uma salvaguarda de Destreza, ofrendo 10d6 pontos de dano Elétrico se falhar ou metade desse dano em caso de sucesso. Turno 4: Chuva de pedras de granizo. Cada criatura ob a nuvem sofre 2d6 pontos de dano Contundente. Turnos 5-10: Rajadas de vento e chuva gelada surgem ob a nuvem. Cada criatura na área sofre 1d6 pontos de ano Gélido. Até que a magia termine, a área é Terreno Difícil e está Totalmente Obscurecida, ataques à disância com armas são impossíveis nela e ventos fortes opram por toda a área.\n\nTempestade de Fogo º Círculo, Evocação (Clérigo, Druida, Feiticeiro) empo de Conjuração: Ação lcance: 45 metros omponentes: V, S uração: Instantânea Uma tempestade de fogo aparece no alcance da magia A área da tempestade consiste em até dez cubos de 3 metros, que você organiza como preferir. Cada Cubo deve ser contíguo a pelo menos um outro Cubo. Cada criatura na área realiza uma salvaguarda de Destreza sofrendo 7d10 pontos de dano Ígneo se falhar, ou me tade desse dano em caso de sucesso. Objetos inflamáveis na área que não estão sendo usados ou carregados entram em combustão."
  },
  {
    "id": "tempestade-da-vinganca",
    "name": "Tempestade da Vingança",
    "level": 9,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "1,5 km",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "druida"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Nuvem de 90 m de raio: trovão, chuva ácida, 6 relâmpagos (10d6), granizo e ventania.",
    "description": "Uma nuvem de tempestade agitada se forma, centrada pela duração em um ponto no alcance da magia, se espalhando para um raio de 90 metros. Cada criatura sob a nuvem quando ela aparecer deve ser bem-sucedida em uma salvaguarda de Constituição ou sofre 2d6 pontos de dano Trovejante e tem a condição Surdo pela duração da magia. No início de cada um dos seus turnos posteriores, a tempestade produz efeitos diferentes, conforme detahado abaixo: Turno 2: Chuva ácida cai. Cada criatura e objeto sob a nuvem sofre 4d6 pontos de dano Ácido. Turno 3: Você convoca seis relâmpagos da nuvem para atingir seis criaturas ou objetos diferentes abaixo dela. Cada alvo realiza uma salvaguarda de Destreza, sofrendo 10d6 pontos de dano Elétrico se falhar ou metade desse dano em caso de sucesso. Turno 4: Chuva de pedras de granizo. Cada criatura sob a nuvem sofre 2d6 pontos de dano Contundente. Turnos 5-10: Rajadas de vento e chuva gelada surgem sob a nuvem. Cada criatura na área sofre 1d6 pontos de dano Gélido. Até que a magia termine, a área é Terreno Difícil e está Totalmente Obscurecida, ataques à distância com armas são impossíveis nela e ventos fortes sopram por toda a área."
  },
  {
    "id": "tempestade-de-fogo",
    "name": "Tempestade de Fogo",
    "level": 7,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "45 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "clerigo",
      "druida",
      "feiticeiro"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Até 10 cubos contíguos de 3 m causam 7d10 Ígneo (SG DES).",
    "description": "Uma tempestade de fogo aparece no alcance da magia. A área da tempestade consiste em até dez cubos de 3 metros, que você organiza como preferir. Cada Cubo deve ser contíguo a pelo menos um outro Cubo. Cada criatura na área realiza uma salvaguarda de Destreza, sofrendo 7d10 pontos de dano Ígneo se falhar, ou metade desse dano em caso de sucesso. Objetos inflamáveis na área que não estão sendo usados ou carregados entram em combustão."
  },
  {
    "id": "tempestade-glacial",
    "name": "Tempestade Glacial",
    "level": 4,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "90 m",
    "components": {
      "v": true,
      "s": true,
      "m": "uma luva"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "druida",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Cilindro de 6 m raio × 12 m causa 2d10 Contundente + 4d6 Gélido.",
    "description": "Granizo cai em um Cilindro de 6 metros de raio e 12 metros de altura, centrado em um ponto no alcance da magia. Cada criatura no Cilindro realiza uma salvaguarda de Destreza. Se falhar, uma criatura sofre 2d10 pontos de dano Contundente e 4d6 pontos de dano Gélido, ou metade desse dano em caso de sucesso. Pedras de granizo transformam o solo no Cilindro em Terreno Difícil até o final do seu próximo turno.",
    "higherLevels": "O dano Contundente aumenta em 1d10 para cada círculo de espaço de magia acima de 4. a Com sua magia Tempestade Radiante de Jallarzi, a Bruxa Jallarzi faz vrocks se arrependerem de deixar o Abismo."
  },
  {
    "id": "tempestade-radiante-de-jallarzi",
    "name": "Tempestade Radiante de Jallarzi",
    "level": 5,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "36 m",
    "components": {
      "v": true,
      "s": true,
      "m": "uma pitada de fósforo"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bruxo",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Cilindro de 3 m raio Cega, Ensurdece (bloqueia magias V) e causa 2d10+2d10.",
    "description": "Você desencadeia uma tempestade de luz intermitente e trovões furiosos em um Cilindro de 3 metros de raio e 12 metros de altura centrado em um ponto à sua vista e no alcance da magia. Enquanto estiverem nesta área, criaturas têm as condições Cego e Surdo, e não podem conjurar magias com um componente Verbal. Quando a tempestade aparece, cada criatura dentro dela realiza uma salvaguarda de Constituição, sofrendo 2d10 pontos de dano Radiante e 2d10 pontos de dano Trovejante se falhar, ou metade desse dano em caso de sucesso. Uma criatura também realiza essa salvaguarda quando entra na área da magia pela primeira vez em um turno ou termina o turno dela nela. Uma criatura realiza essa salvaguarda apenas uma vez por turno.",
    "higherLevels": "O dano Radiante e Trovejante aumentam em 1d10 para cada círculo de espaço de magia acima de 5.\n\nO Mago Evard invoca sua infame magia, os Tentáculos Negros de Evard, para ensinar uma lição aos bandidos imprudentes."
  },
  {
    "id": "tentaculos-negros-de-evard",
    "name": "Tentáculos Negros de Evard",
    "level": 4,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "27 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um tentáculo"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Quadrado de 6 m (Terreno Difícil) causa 3d6 Contundente e prende (Contido).",
    "description": "Tentáculos pretos contorcendo-se enchem um quadrado de 6 metros de lados no chão à sua vista e no alcance da magia. Pela duração da magia, esses tentáculos transformam o terreno nessa área em Terreno Difícil. Cada criatura nessa área realiza uma salvaguarda de Força. Se falhar, ela sofre 3d6 pontos de dano Contundente e tem a condição Contido até que a magia termine. Uma criatura também realiza essa salvaguarda se entrar na área ou terminar o turno nela. Uma criatura realiza essa salvaguarda apenas uma vez por turno. Uma criatura Contida pode executar uma ação para realizar um teste de Força (Atletismo) contra a CD para evitar sua magia, encerrando a condição em si mesma em caso de sucesso."
  },
  {
    "id": "terremoto",
    "name": "Terremoto",
    "level": 8,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "150 m",
    "components": {
      "v": true,
      "s": true,
      "m": "uma rocha rachada"
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "clerigo",
      "druida",
      "feiticeiro"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Círculo de 30 m de raio: derruba, quebra Concentração, abre fissuras e desaba prédios.",
    "description": "o e e e e CRAIG J SPEARING Escolha um ponto no chão à sua vista e no alcance da magia. Pela duração da magia, um tremor intenso rasga o chão em um círculo de 30 metros de raio centrado neste ponto. O terreno é Terreno Difícil. Ao conjurar esta magia e no final de cada um dos seus turnos pela duração da magia, cada criatura no chão na área realiza uma salvaguarda de Destreza. Se falhar, uma criatura tem a condição Caído e a Concentração dela é quebrada. Você também pode causar os efeitos abaixo. Estruturas. O tremor causa 50 pontos de dano Contundente em qualquer estrutura em contato com o chão na área quando você conjura a magia e no final de cada um dos seus turnos até que a magia termine. Se uma estrutura é reduzida a 0 Pontos de Vida, ela desaba. Uma criatura a uma distância de uma estrutura desabando igual à metade da altura da estrutura realiza uma salvaguarda de Destreza. Se falhar, a criatura sofre 12d6 pontos de dano Contundente, tem a condição Caído e é soterrada pelos escombros, exigindo um teste de Força (Atletismo) CD 20 como uma ação para escapar. Em caso de sucesso, a criatura recebe apenas metade do dano. Fissuras. Um total de 1d6 fissuras se abrem na área da magia ao final do turno que você a conjura. Você escolhe os locais das fissuras, que não podem estar sob estruturas. Cada fissura tem 1d10 × 3 metros de profundidade e 3 metros de largura, e se estende de uma borda da área da magia para outra borda. Uma criatura no mesmo espaço que uma fissura deve ser bem-sucedida em uma salvaguarda de Destreza ou cai na fissura. Uma criatura bem-sucedida se move com a borda da fissura à medida que ela se abre."
  },
  {
    "id": "terreno-alucinatorio",
    "name": "Terreno Alucinatório",
    "level": 4,
    "school": "Ilusão",
    "castingTime": "10 minutos",
    "range": "90 m",
    "components": {
      "v": true,
      "s": true,
      "m": "um cogumelo"
    },
    "duration": "24 horas",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "druida",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Disfarça ilusoriamente terreno natural em Cubo de 45 m por 24 horas.",
    "description": "Você cria um terreno natural em um cubo de 45 metros de comprimento que possui a aparência, o som e o cheiro de outro tipo de terreno natural. Assim, campos abertos ou uma estrada podem ser moldados para se assemelhar a um pântano, colina, fenda ou algum outro terreno difícil ou intransitável. Uma lagoa pode ser formada para parecer um prado verdejante, um precipício como uma encosta suave ou um barranco pedregoso como uma estrada larga e plana. Criaturas, estruturas e equipamentos manufaturados dentro da área não são alterados. As características táteis do terreno permanecem inalteradas, portanto, é provável que as criaturas que entram na área percebam a ilusão. Se a diferença não for evidente ao toque, uma criatura que examina a ilusão pode executar a ação Analisar para realizar um teste de Inteligência (Investigação) contra a CD para evitar sua magia, a fim de não acreditar nela. Se uma criatura perceber que o terreno é ilusório, ela vê uma imagem vaga sobreposta ao terreno real."
  },
  {
    "id": "toque-chocante",
    "name": "Toque Chocante",
    "level": 0,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Ataque corpo a corpo 1d8 Elétrico e impede Ataques de Oportunidade.",
    "description": "Raios saltam de você em direção a uma criatura que você tenta tocar. Realize uma jogada de ataque mágico corpo a corpo contra o alvo. Em caso de acerto, o alvo sofre 1d8 pontos de dano Elétrico e não pode realizar Ataques de Oportunidade até o início do próximo turno dele.",
    "higherLevels": "O dano aumenta em 1d8 quando você atinge os níveis 5 (2d8), 11 (3d8) e 17 (4d8)"
  },
  {
    "id": "toque-necrotico",
    "name": "Toque Necrótico",
    "level": 0,
    "school": "Necromancia",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Ataque corpo a corpo 1d10 Necrótico que bloqueia recuperação de PV.",
    "description": "Canalizando o frio da sepultura, realize um ataque mágico corpo a corpo contra um alvo no alcance da magia. Em caso de acerto, o alvo sofre 1d10 pontos de dano Necrótico e não pode recuperar Pontos de Vida até o final do seu próximo turno.",
    "higherLevels": "O dano aumenta em 1d10 quando você atinge os níveis 5 (2d10), 11 (3d10) e 17 (4d10)."
  },
  {
    "id": "toque-vampirico",
    "name": "Toque Vampírico",
    "level": 3,
    "school": "Necromancia",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Ataque 3d6 Necrótico que cura você em metade do dano causado.",
    "description": "O toque da sua mão envolta em sombras pode sugar a força vital dos outros para curar suas feridas. Realize um ataque mágico corpo a corpo contra uma criatura no alcance da magia. Em caso de acerto, o alvo sofre 3d6 pontos de dano Necrótico e você recupera Pontos de Vida iguais à metade da quantidade do dano Necrótico causado. Até que a magia termine, você pode realizar o ataque novamente em cada um dos seus turnos como uma ação Usar Magia, atingindo a mesma criatura ou uma diferente.",
    "higherLevels": "O dano aumenta em 1d6 para cada círculo de espaço de magia acima de 3."
  },
  {
    "id": "tranca-arcana",
    "name": "Tranca Arcana",
    "level": 2,
    "school": "Abjuração",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "pó de ouro 25+ PO (consumido)"
    },
    "duration": "Até ser dissipada",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Tranca magicamente porta, janela ou baú com senha opcional.",
    "description": "Você toca uma porta, janela, portão, contêiner ou escotilha fechada e a tranca magicamente pela duração da magia. Esta fechadura não pode ser destrancada por nenhum meio não mágico. Você e quaisquer criaturas que você designar ao conjurar a magia podem abrir e fechar o objeto apesar da tranca. Você também pode definir uma senha que, quando proferida a até 1,5 metro do objeto, o destranca por 1 minuto."
  },
  {
    "id": "transicao-planar",
    "name": "Transição Planar",
    "level": 7,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "haste de metal bifurcada (250+ PO) sintonizada"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bruxo",
      "clerigo",
      "druida",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Teleporta você e até 8 aliados voluntários para outro plano de existência.",
    "description": "Você e até oito criaturas voluntárias que dão as mãos em um círculo são transportadas para um plano de existência diferente. Você pode especificar um destino-alvo em termos gerais, como a Cidade de Latão no Plano Elemental do Fogo ou o palácio de Dispater no segundo nível dos Nove Infernos, e você aparece dentro ou perto desse destino, conforme determinado pelo Mestre.\n\nO Transporte via Plantas e Passo Arbóreo transformam as árvores em uma rede de transporte.\n\nComo alternativa, se você souber a sequência de símbolos de um círculo de teleporte em outro plano de existência, esta magia pode levá-lo a esse círculo. Se o círculo de teleporte for pequeno demais para caber todas as criaturas que você transportou, elas aparecem nos espaços desocupados mais próximos ao círculo."
  },
  {
    "id": "transporte-via-plantas",
    "name": "Transporte via Plantas",
    "level": 6,
    "school": "Invocação",
    "castingTime": "Ação",
    "range": "3 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "1 minuto",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "druida"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Liga duas plantas Grandes no mesmo plano como portal por 1 minuto.",
    "description": "Esta magia cria um elo mágico entre uma planta inanimada Grande ou maior no alcance da magia e outra planta, a qualquer distância, no mesmo plano de existência. Você deve ter visto ou tocado na planta-alvo pelo menos uma vez antes. Pela duração da magia, qualquer criatura pode entrar na planta-alvo e sair da planta-destino usando 1,5 metro de movimento."
  },
  {
    "id": "trovao",
    "name": "Trovão",
    "level": 0,
    "school": "Evocação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": false,
      "s": true
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "druida",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Emanação de 1,5 m causa 1d6 Trovejante (SG CON; audível a 30 m).",
    "description": "Cada criatura em uma Emanação de 1,5 metro originada em você deve ser bem-sucedida em uma salvaguarda de Constituição ou sofre 1d6 pontos de dano Trovejante. O som estrondoso da magia pode ser ouvido a até 30 metros de distância.",
    "higherLevels": "O dano aumenta em 1d6 quando você atinge os níveis 5 (2d6), 11 (3d6) e 17 (4d6)."
  },
  {
    "id": "tsunami",
    "name": "Tsunami",
    "level": 8,
    "school": "Invocação",
    "castingTime": "1 minuto",
    "range": "1,5 km",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 6 rodadas",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "druida"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Muralha d’água de 90×90 m causa 6d10 e avança 15 m/rodada.",
    "description": "Uma muralha de água surge em um ponto à sua escolha no alcance da magia. Você pode fazer a muralha com até 90 metros de comprimento, 90 metros de altura e 15 metros de espessura. A muralha permanece pela duração da magia. Quando a muralha aparece, cada criatura na área realiza uma salvaguarda de Força, sofrendo 6d10 pontos de dano Contundente se falhar, ou metade desse dano em caso de sucesso. No início de cada um dos seus turnos após o aparecimento da muralha, ela se move 15 metros para longe de você, juntamente com quaisquer criaturas que estejam dentro dela. Qualquer criatura de tamanho Enorme ou menor dentro da muralha, ou cujo espaço a muralha adentre ao se mover, deve ser bem-sucedida em uma salvaguarda de Força ou sofre 5d10 pontos de dano Contundente. Uma criatura pode sofrer esse dano apenas uma vez por rodada. No final de cada turno, a altura da muralha é reduzida em 15 metros, e o dano que a muralha causa nas rodadas subsequentes é reduzido em 1d10. Quando a muralha atinge 0 metros de altura, a magia termina. Uma criatura apanhada pela muralha pode se mover nadando. No entanto, devido à força da onda, a criatura deve ser bem-sucedida em um teste de Força (Atletismo) contra a CD para evitar sua magia para se mover. Se falhar no teste, ela não pode se mover. Uma criatura que sair da muralha cai no chão.\n\nCRAIG J SPEARING Como alternativa, se você souber a sequência de símbolos de um círculo de teleporte em outro plano de existência, esta magia pode levá-lo a esse círculo. Se o círculo de teleporte for pequeno demais para caber todas as criaturas que você transportou, elas aparecem nos espaços desocupados mais próximos ao círculo.\n\nA magia Vidência ajuda um gnomo Bardo a manter contato com amigos e familiares em todo o mundo."
  },
  {
    "id": "turvar",
    "name": "Turvar",
    "level": 2,
    "school": "Ilusão",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Atacantes têm Desvantagem contra você (ignorado por Visão às Cegas/Verdadeira).",
    "description": "Seu corpo fica desfocado. Pela duração da magia, qualquer criatura tem Desvantagem em jogadas de ataque contra você. Um atacante é imune a esse efeito se perceber você com Visão às Cegas ou Visão Verdadeira."
  },
  {
    "id": "ver-o-invisivel",
    "name": "Ver o Invisível",
    "level": 2,
    "school": "Adivinhação",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "uma pitada de talco"
    },
    "duration": "1 hora",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Enxerga criaturas/objetos Invisíveis e o Plano Etéreo por 1 hora.",
    "description": "Pela duração da magia, você vê criaturas e objetos que têm a condição Invisível como se estivessem visíveis e pode ver o Plano Etéreo. Criaturas e objetos nele tem aparência fantasmagórica.\n\nA magia Vidência ajuda um gnomo Bardo a manter contato com amigos e familiares em todo o mundo."
  },
  {
    "id": "videncia",
    "name": "Vidência",
    "level": 5,
    "school": "Adivinhação",
    "castingTime": "10 minutos",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "foco de espelho/bola de cristal (1.000+ PO)"
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "clerigo",
      "druida",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Observa e ouve criatura/local no mesmo plano (SG SAB modificada).",
    "description": "Você pode ver e ouvir uma criatura que você escolheu e que está no mesmo plano de existência que você. O alvo realiza uma salvaguarda de Sabedoria, que é modificada (veja as tabelas abaixo) por quão bem você conhece o alvo e o tipo de conexão física que você tem com ele. O alvo não sabe contra o que está realizando a salvaguarda, apenas que se sente desconfortável. Seu Conhecimento do Alvo É...\n\nModificador De segunda mão (ouviu falar do alvo)\n\nDe primeira mão (conhece o alvo)\n\nAmplo (conhece bem o alvo)\n\nVocê Possui Algo do Alvo… Modificador Retrato ou outra imagem Roupa ou outra posse Parte do corpo, mecha de cabelo ou –10 pedaço de unha Em caso de sucesso, o alvo não é afetado e você não pode usar esta magia nele novamente por 24 horas. Se falhar, a magia cria um sensor Invisível e intangível a até 3 metros do alvo. Você pode ver e ouvir através do sensor como se estivesse lá. O sensor se move com o alvo, permanecendo a 3 metros dele pela duração da magia. Se algo puder ver o sensor, ele aparece como uma esfera luminosa do tamanho do seu punho. Em vez de uma criatura, você pode escolher um local que viu. Ao fazer isso, o sensor aparece nesse local e não se move."
  },
  {
    "id": "vigor-arcano",
    "name": "Vigor Arcano",
    "level": 2,
    "school": "Abjuração",
    "castingTime": "Ação Bônus",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Gasta 1 ou 2 Dados de Vida para se curar (+ modif. de conjuração) como Ação Bônus.",
    "description": "a a Você usa sua energia vital para se curar. Jogue um ou dois de seus Dados de Pontos de Vida não gastos e recupera um número de Pontos de Vida igual ao total do teste mais seu modificador de atributo de conjuração. Esses dados são, então, gastos.",
    "higherLevels": "O número de Dados de Vida não gastos que você pode jogar aumenta em um para cada círculo de espaço de magia acima de 2."
  },
  {
    "id": "vinculo-de-protecao",
    "name": "Vínculo de Proteção",
    "level": 2,
    "school": "Abjuração",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "par de anéis de platina (50+ PO cada)"
    },
    "duration": "1 hora",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "clerigo",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Aliado a até 18 m recebe +1 CA/SG e Resistência a tudo (você divide o dano).",
    "description": "Você toca outra criatura voluntária e cria uma conexão mística entre você e o alvo até que a magia termine. Enquanto o alvo estiver a até 18 metros de você, ele obtém um bônus de +1 na CA e nas salvaguardas e tem Resistência a todos os tipos de dano. Além disso, cada vez que ele sofrer dano, você sofre a mesma quantidade de dano. A magia se encerra se você for reduzido a 0 Pontos de Vida, se você e o alvo ficarem a mais de 18 metros de distância ou se for conjurada novamente em qualquer uma das criaturas conectadas."
  },
  {
    "id": "vinha-agarradora",
    "name": "Vinha Agarradora",
    "level": 4,
    "school": "Invocação",
    "castingTime": "Ação Bônus",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "Concentração, até 1 minuto",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "druida",
      "guardiao"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Ação Bônus ataca a até 9 m: 4d8 Contundente, puxa 9 m e Imobiliza.",
    "description": "Você conjura uma vinha que brota de uma superfície em um espaço desocupado à sua vista e no alcance da magia. A vinha permanece pela duração da magia. Realize um ataque mágico corpo a corpo contra uma criatura a até 9 metros da vinha. Em caso de acerto, o alvo sofre 4d8 pontos de dano Contundente e é puxado até 9 metros em direção à vinha; se o alvo for Enorme ou menor, ele tem a condição Imobilizado (CD para escapar é igual à sua CD para evitar sua magia). A vinha pode imobilizar apenas uma criatura de cada vez, e você pode fazer com que a vinha libere uma criatura Imobilizada (nenhuma ação é necessária). Como uma Ação Bônus em seus turnos posteriores, você pode repetir o ataque contra uma criatura a até 9 metros da vinha.",
    "higherLevels": "O número de criaturas que a vinha pode imobilizar aumenta em um para cada círculo de espaço de magia acima de 4."
  },
  {
    "id": "visao-da-verdade",
    "name": "Visão da Verdade",
    "level": 6,
    "school": "Adivinhação",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "cogumelo em pó 25+ PO (consumido)"
    },
    "duration": "1 hora",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "bruxo",
      "clerigo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Concede Visão Verdadeira com alcance de 36 m por 1 hora.",
    "description": "Você toca uma criatura voluntária que recebe Visão Verdadeira com um alcance de 36 metros pela duração da magia."
  },
  {
    "id": "visao-no-escuro",
    "name": "Visão no Escuro",
    "level": 2,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "uma cenoura seca"
    },
    "duration": "8 horas",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "druida",
      "feiticeiro",
      "guardiao",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Concede Visão no Escuro de 45 m por 8 horas.",
    "description": "Pela duração da magia, uma criatura voluntária que você tocar tem Visão no Escuro com um alcance de 45 metros."
  },
  {
    "id": "vitalidade-vazia",
    "name": "Vitalidade Vazia",
    "level": 1,
    "school": "Necromancia",
    "castingTime": "Ação",
    "range": "Pessoal",
    "components": {
      "v": true,
      "s": true,
      "m": "uma gota de álcool"
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Concede 2d4 + 4 Pontos de Vida Temporários.",
    "description": "Você obtém 2d4 + 4 Pontos de Vida Temporários.",
    "higherLevels": "Você obtém 5 Pontos de Vida Temporários adicionais para cada círculo de espaço de magia acima de 1.\n\nUm gnomo Bardo conjura Zombaria Perversa para aborrecer um kobold com insultos mágicos."
  },
  {
    "id": "voo",
    "name": "Voo",
    "level": 3,
    "school": "Transmutação",
    "castingTime": "Ação",
    "range": "Toque",
    "components": {
      "v": true,
      "s": true,
      "m": "uma pena"
    },
    "duration": "Concentração, até 10 minutos",
    "concentration": true,
    "ritual": false,
    "classIds": [
      "bruxo",
      "feiticeiro",
      "mago"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Concede Deslocamento de Voo de 18 m (pairar) por 10 minutos.",
    "description": "Você toca uma criatura voluntária. Pela duração da magia, o alvo ganha um Deslocamento de Voo de 18 metros e pode pairar. Quando a magia termina, o alvo entra em queda se ainda estiver no alto, a menos que possa impedir a queda.",
    "higherLevels": "Você pode escolher uma criatura adicional para cada círculo de espaço de magia acima de 3."
  },
  {
    "id": "zombaria-perversa",
    "name": "Zombaria Perversa",
    "level": 0,
    "school": "Encantamento",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": false
    },
    "duration": "Instantânea",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "1d6 Psíquico e Desvantagem no próximo ataque do alvo (SG SAB).",
    "description": "Você libera uma série de insultos carregados com encantamentos sutis em uma criatura que pode ouvir você e que esteja à sua vista e no alcance da magia. O alvo deve ser bem-sucedido em uma salvaguarda de Sabedoria ou sofre 1d6 pontos de dano Psíquico e tem Desvantagem na próxima jogada de ataque que realizar antes do final do próximo turno dele.",
    "higherLevels": "O dano aumenta em 1d6 quando você atinge os níveis 5 (2d6), 11 (3d6) e 17 (4d6)."
  },
  {
    "id": "zona-da-verdade",
    "name": "Zona da Verdade",
    "level": 2,
    "school": "Encantamento",
    "castingTime": "Ação",
    "range": "18 m",
    "components": {
      "v": true,
      "s": true
    },
    "duration": "10 minutos",
    "concentration": false,
    "ritual": false,
    "classIds": [
      "bardo",
      "clerigo",
      "paladino"
    ],
    "source": "Livro do Jogador 2024 (págs. 311–343)",
    "sourceStatus": "doc",
    "summary": "Esfera de 4,5 m impede mentiras deliberadas (SG CAR).",
    "description": "Criaturas que entrarem ou começarem o turno na Esfera de 4,5 m fazem salvaguarda de Carisma ou não podem mentir deliberadamente. Você sabe se cada alvo passou ou falhou."
  }
];
