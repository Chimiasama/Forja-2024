/**
 * Apêndice C — Glossário de Regras (D&D 2024 PT-BR, pp. 360–377).
 * Estruturado para consulta rápida dentro do app.
 */

export type GlossaryCategory =
  | 'Ação'
  | 'Área de Efeito'
  | 'Atitude'
  | 'Combate'
  | 'Risco'
  | 'Exploração'
  | 'Regra';

export interface GlossaryEntry {
  id: string;
  term: string;
  category: GlossaryCategory;
  summary: string;
  details: string[];
}

export const GLOSSARY_ABBREVIATIONS: { abbr: string; meaning: string }[] = [
  { abbr: 'BP', meaning: 'Bônus de Proficiência' },
  { abbr: 'C', meaning: 'Concentração' },
  { abbr: 'CA', meaning: 'Classe de Armadura' },
  { abbr: 'CD', meaning: 'Classe de Dificuldade' },
  { abbr: 'DM', meaning: 'Dungeon Master (Mestre ou Narrador)' },
  { abbr: 'FOR / DES / CON', meaning: 'Força / Destreza / Constituição' },
  { abbr: 'INT / SAB / CAR', meaning: 'Inteligência / Sabedoria / Carisma' },
  { abbr: 'M / S / V', meaning: 'Componente Material / Somático / Verbal' },
  { abbr: 'ND', meaning: 'Nível de Desafio' },
  { abbr: 'PC / PP / PE / PO / PL', meaning: 'Peça de Cobre / Prata / Electro / Ouro / Platina' },
  { abbr: 'PNJ', meaning: 'Personagem Não Jogador' },
  { abbr: 'PV', meaning: 'Pontos de Vida' },
  { abbr: 'R', meaning: 'Ritual' },
  { abbr: 'SG', meaning: 'Salvaguarda' },
  { abbr: 'XP', meaning: 'Pontos de Experiência' },
];

export const KNOWLEDGE_AREAS_TABLE: { skill: string; areas: string }[] = [
  { skill: 'Arcanismo', areas: 'Itens mágicos, magias, planos, símbolos arcanos, Aberrações, Constructos, Elementais, Feéricos e Monstruosidades' },
  { skill: 'História', areas: 'Eventos, pessoas históricas, civilizações antigas, guerras, Gigantes e Humanoides' },
  { skill: 'Investigação', areas: 'Armadilhas, códigos, dispositivos e enigmas' },
  { skill: 'Natureza', areas: 'Clima, flora, terreno, Dragões, Feras, Gosmas e Plantas' },
  { skill: 'Religião', areas: 'Cultos, deidades, hierarquias, ritos, símbolos sagrados, Celestiais, Ínferos e Mortos-Vivos' },
];

export const INFLUENCE_TESTS_TABLE: { test: string; interaction: string }[] = [
  { test: 'Carisma (Atuação)', interaction: 'Entreter um monstro' },
  { test: 'Carisma (Enganação)', interaction: 'Enganar um monstro que entende você' },
  { test: 'Carisma (Intimidação)', interaction: 'Intimidar um monstro' },
  { test: 'Carisma (Persuasão)', interaction: 'Persuadir um monstro que entende você' },
  { test: 'Sabedoria (Lidar com Animais)', interaction: 'Convencer com gentileza uma Fera ou Monstruosidade' },
];

export const SEARCH_SKILLS_TABLE: { skill: string; detect: string }[] = [
  { skill: 'Intuição', detect: 'Estado mental de uma criatura' },
  { skill: 'Medicina', detect: 'Enfermidade de uma criatura ou causa da morte' },
  { skill: 'Percepção', detect: 'Criatura ou objeto oculto' },
  { skill: 'Sobrevivência', detect: 'Comida ou rastros' },
];

export const CARRY_CAPACITY_TABLE: { size: string; carry: string; drag: string }[] = [
  { size: 'Minúsculo', carry: 'FOR × 3,5 kg', drag: 'FOR × 7 kg' },
  { size: 'Pequeno', carry: 'FOR × 7 kg', drag: 'FOR × 13,5 kg' },
  { size: 'Médio', carry: 'FOR × 7 kg', drag: 'FOR × 13,5 kg' },
  { size: 'Grande', carry: 'FOR × 13,5 kg', drag: 'FOR × 27 kg' },
  { size: 'Enorme', carry: 'FOR × 27 kg', drag: 'FOR × 54,5 kg' },
  { size: 'Colossal', carry: 'FOR × 54,5 kg', drag: 'FOR × 109 kg' },
];

export const OBJECT_AC_TABLE: { material: string; ac: number }[] = [
  { material: 'Corda, papel, tecido', ac: 11 },
  { material: 'Cristal, gelo, vidro', ac: 13 },
  { material: 'Madeira', ac: 15 },
  { material: 'Pedra', ac: 17 },
  { material: 'Aço, ferro', ac: 19 },
  { material: 'Mitral', ac: 21 },
  { material: 'Adamantina', ac: 23 },
];

export const OBJECT_HP_TABLE: { size: string; fragile: string; resilient: string }[] = [
  { size: 'Minúsculo (garrafa, fechadura)', fragile: '2 (1d4)', resilient: '5 (2d4)' },
  { size: 'Pequeno (alaúde, baú)', fragile: '3 (1d6)', resilient: '10 (3d6)' },
  { size: 'Médio (barril, lustre)', fragile: '4 (1d8)', resilient: '18 (4d8)' },
  { size: 'Grande (carroça, mesa)', fragile: '5 (1d10)', resilient: '27 (5d10)' },
];

export const DAILY_NEEDS_TABLE: { size: string; water: string; food: string }[] = [
  { size: 'Minúsculo', water: '1,25 L', food: '125 g' },
  { size: 'Pequeno', water: '4 L', food: '0,5 kg' },
  { size: 'Médio', water: '4 L', food: '0,5 kg' },
  { size: 'Grande', water: '16 L', food: '2 kg' },
  { size: 'Enorme', water: '60 L', food: '8 kg' },
  { size: 'Colossal', water: '240 L', food: '32 kg' },
];

export const DAMAGE_TYPES_TABLE: { type: string; examples: string }[] = [
  { type: 'Ácido', examples: 'Líquidos corrosivos, enzimas digestivas' },
  { type: 'Contundente', examples: 'Objetos contundentes, constrição, queda' },
  { type: 'Cortante', examples: 'Garras, objetos cortantes' },
  { type: 'Elétrico', examples: 'Eletricidade' },
  { type: 'Energético', examples: 'Energia mágica pura' },
  { type: 'Gélido', examples: 'Água gelada, explosões de gelo' },
  { type: 'Ígneo', examples: 'Chamas, calor insuportável' },
  { type: 'Necrótico', examples: 'Energia que consome a vida' },
  { type: 'Perfurante', examples: 'Presas, objetos perfurantes' },
  { type: 'Psíquico', examples: 'Energia dilacerante para a mente' },
  { type: 'Radiante', examples: 'Energia sagrada, radiação abrasadora' },
  { type: 'Trovejante', examples: 'Som contundente' },
  { type: 'Venenoso', examples: 'Gás tóxico, veneno' },
];

export const RULES_GLOSSARY: GlossaryEntry[] = [
  // AÇÕES
  {
    id: 'ajudar',
    term: 'Ajudar',
    category: 'Ação',
    summary: 'Concede Vantagem a um aliado em um teste de atributo/ferramenta ou na próxima jogada de ataque contra um inimigo a até 1,5 m.',
    details: [
      'Teste de Atributo: Escolha uma perícia/ferramenta na qual seja proficiente. Um aliado próximo recebe Vantagem no próximo teste com ela até o início do seu próximo turno.',
      'Jogada de Ataque: Distrai um inimigo a até 1,5 m de você; o próximo ataque de um aliado contra ele tem Vantagem até o início do seu próximo turno.',
    ],
  },
  {
    id: 'analisar',
    term: 'Analisar',
    category: 'Ação',
    summary: 'Teste de Inteligência para examinar memória, livro, pista ou fonte de conhecimento (veja tabela Áreas de Conhecimento).',
    details: [
      'Perícias típicas: Arcanismo, História, Investigação, Natureza ou Religião.',
    ],
  },
  {
    id: 'atacar',
    term: 'Atacar',
    category: 'Ação',
    summary: 'Realiza um ataque com arma ou Ataque Desarmado. Pode equipar/desequipar uma arma antes ou depois do ataque.',
    details: [
      'Equipar/Desequipar: Como parte de cada ataque da ação Atacar, pode sacar ou guardar uma arma.',
      'Movendo-se entre Ataques: Se tiver Ataque Extra, pode dividir seu movimento entre os ataques.',
    ],
  },
  {
    id: 'correr',
    term: 'Correr',
    category: 'Ação',
    summary: 'Recebe movimento adicional igual ao seu Deslocamento atual (após modificadores) neste turno.',
    details: [
      'Deslocamento especial (Voo/Natação) também pode ser usado em vez da caminhada.',
    ],
  },
  {
    id: 'desengajar',
    term: 'Desengajar',
    category: 'Ação',
    summary: 'Seu movimento não provoca Ataques de Oportunidade pelo restante do turno atual.',
    details: [],
  },
  {
    id: 'esconder',
    term: 'Esconder',
    category: 'Ação',
    summary: 'Teste de Destreza (Furtividade) CD 15 estando Totalmente Obscurecido ou atrás de Cobertura 3/4 ou Total, fora da linha de visão.',
    details: [
      'Sucesso: Você fica Invisível enquanto escondido. O total do teste é a CD para um inimigo encontrá-lo com Sabedoria (Percepção).',
      'Encerrado se: emitir som mais alto que sussurro, for encontrado, atacar ou conjurar magia com componente Verbal.',
    ],
  },
  {
    id: 'esquivar',
    term: 'Esquivar',
    category: 'Ação',
    summary: 'Até o início do próximo turno: ataques contra você têm Desvantagem (se você vir o atacante) e SG de Destreza têm Vantagem.',
    details: [
      'Perde os benefícios se ficar Incapacitado ou tiver Deslocamento 0.',
    ],
  },
  {
    id: 'influenciar',
    term: 'Influenciar',
    category: 'Ação',
    summary: 'Convence um monstro (Amigável, Indiferente ou Hostil) usando Carisma ou Lidar com Animais. CD padrão: 15 ou valor de INT do monstro (o maior).',
    details: [
      'Voluntário: Sem teste; atende. Involuntário: Sem teste; recusa.',
      'Hesitante: Faz teste de atributo adequado (Atuação, Enganação, Intimidação, Persuasão ou Lidar com Animais). Se falhar, aguarde 24h.',
    ],
  },
  {
    id: 'preparar',
    term: 'Preparar',
    category: 'Ação',
    summary: 'Define um gatilho perceptível e uma ação (ou movimento) para executar como Reação antes do início do próximo turno.',
    details: [
      'Preparar magia: Requer tempo de conjuração de 1 ação, gasta o espaço imediatamente e exige Concentração até o gatilho ocorrer.',
    ],
  },
  {
    id: 'procurar',
    term: 'Procurar',
    category: 'Ação',
    summary: 'Realiza um teste de Sabedoria (Intuição, Medicina, Percepção ou Sobrevivência) para notar algo não evidente.',
    details: [],
  },
  {
    id: 'usar-magia',
    term: 'Usar Magia',
    category: 'Ação',
    summary: 'Conjura uma magia com tempo de 1 ação ou utiliza característica/item mágico que exija esta ação.',
    details: [
      'Magias de 1 minuto ou mais exigem a ação Usar Magia em todos os turnos e Concentração; se interrompida, a magia falha sem gastar o espaço.',
    ],
  },
  {
    id: 'usar-objeto',
    term: 'Usar Objeto',
    category: 'Ação',
    summary: 'Interage com objetos que exigem ação (alavanca complexa, item de equipamento, ferramenta, etc.).',
    details: [],
  },

  // COMBATE
  {
    id: 'acerto-critico',
    term: 'Acerto Crítico',
    category: 'Combate',
    summary: 'Tirar 20 no d20 de ataque acerta automaticamente e dobra todos os dados de dano (some modificadores depois).',
    details: [],
  },
  {
    id: 'ataque-desarmado',
    term: 'Ataque Desarmado',
    category: 'Combate',
    summary: 'Corpo a corpo (1,5 m): escolha Dano (1 + FOR contundente), Empurrar (1,5 m ou Caído) ou Imobilizar (CD = 8 + FOR + BP).',
    details: [
      'Empurrar/Imobilizar: Alvo faz SG de FOR ou DES (à escolha) contra CD 8 + FOR + BP. Alvo não pode ser mais de um tamanho maior que você.',
      'Imobilizar também requer uma mão livre.',
    ],
  },
  {
    id: 'ataque-oportunidade',
    term: 'Ataques de Oportunidade',
    category: 'Combate',
    summary: 'Reação para realizar 1 ataque corpo a corpo (arma ou desarmado) quando uma criatura visível deixa seu alcance.',
    details: [
      'Teleporte e movimento forçado não provocam Ataques de Oportunidade.',
    ],
  },
  {
    id: 'arma-improvisada',
    term: 'Armas Improvisadas',
    category: 'Combate',
    summary: 'Objeto improvisado causa 1d4 de dano (sem somar BP no ataque); arremesso tem alcance 6/18 m.',
    details: [
      'Se lembrar uma arma real (ex.: perna de mesa como clava), o Mestre pode tratá-la como aquela arma.',
    ],
  },
  {
    id: 'cobertura',
    term: 'Cobertura',
    category: 'Combate',
    summary: 'Parcial (+2 CA e SG DES), Três Quartos (+5 CA e SG DES) ou Total (não pode ser alvo direto).',
    details: [
      'Aplica-se apenas o maior grau de cobertura disponível.',
    ],
  },
  {
    id: 'concentracao',
    term: 'Concentração',
    category: 'Combate',
    summary: 'Manter uma magia ativa. Sofreu dano? SG de Constituição com CD = 10 ou metade do dano (o maior, máx. 30).',
    details: [
      'Também termina se ficar Incapacitado, morrer ou começar outro efeito de Concentração.',
    ],
  },
  {
    id: 'imobilizando',
    term: 'Imobilizando',
    category: 'Combate',
    summary: 'Requer 1 mão livre por alvo. Alvo escapa com Ação usando FOR (Atletismo) ou DES (Acrobacia) contra a CD.',
    details: [
      'Encerra também se o imobilizador ficar Incapacitado ou se a distância exceder o alcance.',
    ],
  },
  {
    id: 'iniciativa',
    term: 'Iniciativa',
    category: 'Combate',
    summary: 'Ordem dos turnos (d20 + DES). Iniciativa passiva opcional: 10 + DES (+5 Vantagem, −5 Desvantagem).',
    details: [],
  },
  {
    id: 'nocauteando',
    term: 'Nocauteando uma Criatura',
    category: 'Combate',
    summary: 'Ao zerar PV com ataque corpo a corpo, pode deixar o alvo com 1 PV, Inconsciente e iniciando Descanso Curto.',
    details: [],
  },
  {
    id: 'resistencia-vulnerabilidade',
    term: 'Resistência e Vulnerabilidade',
    category: 'Combate',
    summary: 'Resistência reduz dano pela metade (arredonda para baixo). Vulnerabilidade dobra. Aplicadas apenas 1x por instância.',
    details: [],
  },
  {
    id: 'salvaguarda-morte',
    term: 'Salvaguarda Contra Morte',
    category: 'Combate',
    summary: 'Com 0 PV, role d20 no início do turno: 10+ sucesso, 9− falha. 3 sucessos estabilizam; 3 falhas matam.',
    details: [
      'Tirar 20 no d20 recupera 1 PV. Tirar 1 conta como 2 falhas.',
    ],
  },
  {
    id: 'sangrando',
    term: 'Sangrando',
    category: 'Combate',
    summary: 'Uma criatura está Sangrando enquanto tiver metade ou menos de seus Pontos de Vida restantes.',
    details: [],
  },
  {
    id: 'surpresa',
    term: 'Surpresa',
    category: 'Combate',
    summary: 'Regra 2024: criatura pega desprevenida sofre Desvantagem na jogada de Iniciativa.',
    details: [],
  },

  // RISCOS
  {
    id: 'asfixia',
    term: 'Asfixia',
    category: 'Risco',
    summary: 'Prende o fôlego por 1 + mod. CON minutos (mín. 30 s). Sem ar: +1 Exaustão no fim de cada turno.',
    details: [
      'Voltar a respirar remove todos os níveis de Exaustão adquiridos por asfixia.',
    ],
  },
  {
    id: 'combustao',
    term: 'Combustão',
    category: 'Risco',
    summary: 'Sofre 1d4 de dano Ígneo no início de cada turno. Apaga usando 1 ação (caindo e rolando), submerso ou abafado.',
    details: [],
  },
  {
    id: 'desidratacao',
    term: 'Desidratação',
    category: 'Risco',
    summary: 'Beber menos água que o necessário (4 L/dia para Médio) causa +1 Exaustão ao fim do dia.',
    details: [
      'Exaustão de desidratação não sai até beber o total diário necessário.',
    ],
  },
  {
    id: 'desnutricao',
    term: 'Desnutrição',
    category: 'Risco',
    summary: 'Comer menos da metade necessária (0,5 kg/dia para Médio): SG CON CD 10 ou +1 Exaustão. 5 dias sem comer: +1 automático/dia.',
    details: [],
  },
  {
    id: 'queda',
    term: 'Queda',
    category: 'Risco',
    summary: '1d6 de dano Contundente por 3 m de queda (máx. 20d6). Termina Caído se sofrer dano.',
    details: [
      'Cair na água: Reação com FOR (Atletismo) ou DES (Acrobacia) CD 15 para reduzir dano pela metade.',
    ],
  },

  // ATITUDES
  {
    id: 'amigavel',
    term: 'Amigável',
    category: 'Atitude',
    summary: 'Vê você de forma favorável; Vantagem em testes para Influenciá-la.',
    details: [],
  },
  {
    id: 'indiferente',
    term: 'Indiferente',
    category: 'Atitude',
    summary: 'Atitude padrão de monstros: sem desejo especial de ajudar ou atrapalhar.',
    details: [],
  },
  {
    id: 'hostil',
    term: 'Hostil',
    category: 'Atitude',
    summary: 'Vê você de forma desfavorável; Desvantagem em testes para Influenciá-la.',
    details: [],
  },

  // ÁREAS DE EFEITO
  {
    id: 'cilindro',
    term: 'Cilindro',
    category: 'Área de Efeito',
    summary: 'Estende-se a partir do centro da base superior ou inferior. Ponto de origem incluído.',
    details: [],
  },
  {
    id: 'cone',
    term: 'Cone',
    category: 'Área de Efeito',
    summary: 'Largura igual à distância desde a origem (ex.: 4,5 m de largura a 4,5 m). Origem excluída (salvo escolha).',
    details: [],
  },
  {
    id: 'cubo',
    term: 'Cubo',
    category: 'Área de Efeito',
    summary: 'Origem em qualquer face/lado do cubo. Origem excluída (salvo escolha).',
    details: [],
  },
  {
    id: 'emanacao',
    term: 'Emanação',
    category: 'Área de Efeito',
    summary: 'Move-se junto com a criatura/objeto de origem em todas as direções. Origem excluída (salvo escolha).',
    details: [],
  },
  {
    id: 'esfera',
    term: 'Esfera',
    category: 'Área de Efeito',
    summary: 'Raio uniforme em todas as direções a partir da origem. Origem incluída.',
    details: [],
  },
  {
    id: 'linha',
    term: 'Linha',
    category: 'Área de Efeito',
    summary: 'Trajetória reta com comprimento e largura definidos. Origem excluída (salvo escolha).',
    details: [],
  },

  // EXPLORAÇÃO & REGRAS GERAIS
  {
    id: 'descanso-curto',
    term: 'Descanso Curto',
    category: 'Exploração',
    summary: '1 hora de atividade leve (requer ≥1 PV). Gasta Dados de Vida (+CON cada, mín. 1 PV).',
    details: [
      'Interrompido por: jogar Iniciativa, conjurar magia (não truque) ou sofrer dano.',
    ],
  },
  {
    id: 'descanso-longo',
    term: 'Descanso Longo',
    category: 'Exploração',
    summary: '8h (mín. 6h de sono; Elfo: 4h de Transe). Recupera todos os PV, todos os DV gastos, espaços e reduz 1 nível de Exaustão.',
    details: [
      'Precisa aguardar 16h para iniciar outro Descanso Longo. Interrupções adicionam +1h por interrupção.',
    ],
  },
  {
    id: 'escalar-natar-rastejar',
    term: 'Escalar, Nadar e Rastejar',
    category: 'Exploração',
    summary: 'Sem deslocamento especial, cada metro custa +1 m adicional (+2 m em Terreno Difícil).',
    details: [
      'Escalada/natação difícil pode exigir FOR (Atletismo) CD 15.',
    ],
  },
  {
    id: 'saltos',
    term: 'Salto em Altura e Distância',
    category: 'Exploração',
    summary: 'Com 3 m de corrida: Distância = 30 cm × FOR; Altura = 1 m + 30 cm × mod. FOR (mín. 0). Parado: metade.',
    details: [
      'Cada metro saltado custa 1 m de deslocamento.',
    ],
  },
  {
    id: 'terreno-dificil',
    term: 'Terreno Difícil',
    category: 'Exploração',
    summary: 'Cada 1,5 m custa 3 m de deslocamento. Não é cumulativo.',
    details: [],
  },
  {
    id: 'obscurecido-visao',
    term: 'Visão, Luz e Obscurecimento',
    category: 'Exploração',
    summary: 'Meia-luz = Parcialmente Obscurecido (Desvantagem em Percepção visual). Escuridão = Totalmente Obscurecido (Cego).',
    details: [
      'Visão no Escuro: Meia-luz vira Luz Plena; Escuridão vira Meia-luz (tons de cinza).',
      'Visão às Cegas: Enxerga mesmo Cego/Escuridão e percebe Invisíveis no alcance.',
      'Visão Verdadeira: Penetra escuridão mágica, invisibilidade, ilusões, transformações e Plano Etéreo.',
      'Sismiconsciência: Detecta movimento pela mesma superfície sólida/líquida (não detecta no ar).',
    ],
  },
  {
    id: 'arredondar',
    term: 'Arredondar para Baixo',
    category: 'Regra',
    summary: 'Frações são sempre arredondadas para baixo em D&D 2024, salvo indicação explícita.',
    details: [],
  },
  {
    id: 'vantagem-desvantagem',
    term: 'Vantagem e Desvantagem',
    category: 'Regra',
    summary: 'Role 2d20 e use o maior (Vantagem) ou menor (Desvantagem). Não acumulam e se anulam mutuamente.',
    details: [],
  },
  {
    id: 'inspiracao-heroica',
    term: 'Inspiração Heroica',
    category: 'Regra',
    summary: 'Regra 2024: gaste para rolar novamente qualquer dado (d20 ou dano) imediatamente após rolá-lo; use o novo resultado.',
    details: [
      'Não pode ter mais de 1; se ganhar outra, pode passá-la a um aliado que não tenha.',
    ],
  },
  {
    id: 'efeitos-simultaneos',
    term: 'Efeitos Simultâneos',
    category: 'Regra',
    summary: 'Se dois efeitos ocorrem ao mesmo tempo, quem está no turno decide a ordem.',
    details: [],
  },
  {
    id: 'sintonizacao',
    term: 'Sintonização',
    category: 'Regra',
    summary: 'Máximo de 3 itens mágicos sintonizados por vez. Sintonizar exige 1 Descanso Curto focado no item.',
    details: [],
  },
  {
    id: 'treinamento-armadura',
    term: 'Treinamento com Armadura',
    category: 'Regra',
    summary: 'Usar armadura sem treinamento impõe Desvantagem em Testes de D20 de FOR/DES e impede conjurar magias.',
    details: [
      'Escudo sem treinamento não concede o bônus de +2 na CA.',
    ],
  },
  {
    id: 'especializacao',
    term: 'Especialização',
    category: 'Regra',
    summary: 'Dobra o Bônus de Proficiência em uma perícia já proficiente (apenas uma vez por perícia).',
    details: [],
  },
  {
    id: 'limiar-dano',
    term: 'Limiar de Dano',
    category: 'Regra',
    summary: 'Imunidade a todo dano abaixo do valor do limiar; se atingir ou superar, sofre o dano integral.',
    details: [],
  },
  {
    id: 'percepcao-passiva',
    term: 'Percepção Passiva',
    category: 'Regra',
    summary: '10 + modificador de Sabedoria (Percepção). Vantagem: +5; Desvantagem: −5.',
    details: [],
  },
];
