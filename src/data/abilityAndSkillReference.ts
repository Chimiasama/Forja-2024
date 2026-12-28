import { AbilityKey, SkillKey } from '../types/dnd2024';

export interface AbilityReferenceInfo {
  title: string;
  short: string;
  summary: string;
  checkDescription: string;
  saveDescription: string;
  examples: string[];
}

export interface SkillReferenceInfo {
  title: string;
  ability: AbilityKey;
  summary: string;
  uses: string[];
  note?: string;
}

export const ABILITY_REFERENCE: Record<AbilityKey, AbilityReferenceInfo> = {
  str: {
    title: 'Força',
    short: 'FOR',
    summary: 'Mede potência física, atletismo bruto e a força que você consegue exercer com o próprio corpo.',
    checkDescription:
      'Testes de Força cobrem esforços físicos diretos como forçar portas, empurrar obstáculos, quebrar correntes e erguer cargas pesadas.',
    saveDescription:
      'Salvaguardas de Força resistem a efeitos que tentam empurrá-lo, derrubá-lo, imobilizá-lo ou esmagá-lo fisicamente.',
    examples: [
      'Arrombar uma porta trancada ou entortar grades de ferro.',
      'Manter-se firme diante de uma onda forte ou empurrão mágico.',
      'Arrastar ou erguer um objeto ou aliado pesado.',
    ],
  },
  dex: {
    title: 'Destreza',
    short: 'DES',
    summary: 'Mede agilidade, reflexos, equilíbrio e coordenação motora fina.',
    checkDescription:
      'Testes de Destreza cobrem movimentos ágeis, equilíbrio, discrição e tarefas manuais precisas. Também define sua Iniciativa e ataques com armas à distância ou com Acuidade.',
    saveDescription:
      'Salvaguardas de Destreza evitam explosões, armadilhas, sopros de dragão e outros perigos que podem ser esquivados com rapidez.',
    examples: [
      'Esgueirar-se sem fazer barulho ou abrir uma fechadura com ferramentas de ladrão.',
      'Manter o equilíbrio em uma corda bamba ou superfície escorregadia.',
      'Desviar de uma Bola de Fogo ou armadilha de dardos.',
    ],
  },
  con: {
    title: 'Constituição',
    short: 'CON',
    summary: 'Mede vigor físico, fôlego, saúde e resistência do organismo.',
    checkDescription:
      'Testes de Constituição são usados para sustentar esforço prolongado, prender a respiração, suportar fome/sede ou resistir a ambientes extremos.',
    saveDescription:
      'Salvaguardas de Constituição resistem a venenos, doenças, frio/calor extremos e são usadas para manter a Concentração em magias ao sofrer dano.',
    examples: [
      'Manter a Concentração em uma magia após receber um ataque.',
      'Resistir ao efeito de veneno ou doença.',
      'Correr por horas, marchar forçadamente ou segurar o fôlego debaixo d’água.',
    ],
  },
  int: {
    title: 'Inteligência',
    short: 'INT',
    summary: 'Mede raciocínio lógico, memória, dedução e conhecimento acadêmico ou arcano.',
    checkDescription:
      'Testes de Inteligência cobrem recordar fatos, decifrar códigos, analisar pistas e compreender mecanismos, magias ou história.',
    saveDescription:
      'Salvaguardas de Inteligência protegem sua mente contra ataques psíquicos, confusão mental aguda e efeitos que tentam reescrever sua razão ou memória.',
    examples: [
      'Usar a ação Analisar para recordar informações arcanas, históricas ou religiosas.',
      'Identificar uma armadilha, mecanismo oculto ou pista lógica.',
      'Resistir a certas magias psíquicas e ilusões mentais.',
    ],
  },
  wis: {
    title: 'Sabedoria',
    short: 'SAB',
    summary: 'Mede percepção sensorial, intuição, bom senso e sintonia com o mundo ao redor.',
    checkDescription:
      'Testes de Sabedoria cobrem notar detalhes no ambiente, ler intenções, cuidar de ferimentos, seguir rastros e lidar com animais.',
    saveDescription:
      'Salvaguardas de Sabedoria resistem a magias e efeitos que tentam controlar sua vontade, enfeitiçá-lo, amedrontá-lo ou paralisar sua mente.',
    examples: [
      'Usar a ação Procurar para detectar inimigos escondidos ou rastros.',
      'Perceber se alguém está mentindo ou escondendo suas intenções.',
      'Resistir às condições Amedrontado e Enfeitiçado.',
    ],
  },
  cha: {
    title: 'Carisma',
    short: 'CAR',
    summary: 'Mede presença, confiança, eloquência e capacidade de influenciar ou liderar outras criaturas.',
    checkDescription:
      'Testes de Carisma cobrem negociação, persuasão, engano, intimidação e apresentações artísticas.',
    saveDescription:
      'Salvaguardas de Carisma resistem a efeitos que ameaçam sua identidade, posse espiritual ou tentam bani-lo para outro plano de existência.',
    examples: [
      'Usar a ação Influenciar para negociar, intimidar ou convencer um PNJ.',
      'Manter um disfarce convincente ou atuar para uma plateia.',
      'Resistir a possessão ou magias de banimento.',
    ],
  },
};

export const SKILL_REFERENCE: Record<SkillKey, SkillReferenceInfo> = {
  acrobatics: {
    title: 'Acrobacia',
    ability: 'dex',
    summary: 'Cobre equilíbrio, agilidade corporal e manobras acrobáticas em situações difíceis.',
    uses: [
      'Manter-se em pé sobre gelo, corda bamba ou superfície instável.',
      'Realizar rolamentos, piruetas ou quedas controladas.',
      'Escapar de um agarrão (Imobilizado) com agilidade em vez de força bruta.',
    ],
  },
  arcana: {
    title: 'Arcanismo',
    ability: 'int',
    summary: 'Mede conhecimento sobre magia, símbolos arcanos, itens mágicos e planos de existência.',
    uses: [
      'Recordar informações sobre magias, tradições mágicas e itens arcanos.',
      'Identificar runas, portais e propriedades dos planos de existência.',
      'Reconhecer Aberrações, Construtos, Elementais, Feéricos e Monstruosidades.',
    ],
    note: 'Frequentemente usada com a ação Analisar.',
  },
  athletics: {
    title: 'Atletismo',
    ability: 'str',
    summary: 'Cobre feitos de força e vigor ao escalar, nadar, saltar ou resistir a obstáculos físicos.',
    uses: [
      'Escalar um penhasco escorregadio ou parede com poucos apoios.',
      'Nadar em corredeiras fortes ou mares agitados.',
      'Realizar saltos extraordinários ou escapar de agarrões usando força bruta.',
    ],
  },
  performance: {
    title: 'Atuação',
    ability: 'cha',
    summary: 'Mede sua habilidade para entreter uma plateia com música, dança, teatro ou narrativa.',
    uses: [
      'Tocar um instrumento, cantar, dançar ou contar uma história cativante.',
      'Distrair uma multidão ou conquistar simpatia por meio de espetáculo.',
      'Entreter uma criatura como parte da ação Influenciar.',
    ],
  },
  deception: {
    title: 'Enganação',
    ability: 'cha',
    summary: 'Mede sua capacidade de ocultar a verdade com palavras, expressões ou disfarces.',
    uses: [
      'Contar uma mentira convincente ou blefar em uma negociação.',
      'Sustentar um disfarce ou identidade falsa diante de suspeitas.',
      'Enganar uma criatura que compreenda você usando a ação Influenciar.',
    ],
  },
  stealth: {
    title: 'Furtividade',
    ability: 'dex',
    summary: 'Cobre mover-se sem ser visto ou ouvido e esconder-se de observadores.',
    uses: [
      'Executar a ação Esconder (CD 15 quando suficientemente oculto ou coberto).',
      'Passar silenciosamente por guardas ou criaturas adormecidas.',
      'Aproximar-se sem alertar o alvo antes de um ataque ou emboscada.',
    ],
    note: 'Armaduras pesadas e médias volumosas podem impor Desvantagem em Furtividade.',
  },
  history: {
    title: 'História',
    ability: 'int',
    summary: 'Mede seu conhecimento sobre eventos passados, povos, guerras e civilizações antigas.',
    uses: [
      'Recordar linhagens reais, tratados, batalhas e lendas lendárias.',
      'Reconhecer brasões, monumentos e costumes de reinos antigos.',
      'Identificar informações sobre Gigantes e Humanoides.',
    ],
    note: 'Frequentemente usada com a ação Analisar.',
  },
  intimidation: {
    title: 'Intimidação',
    ability: 'cha',
    summary: 'Cobre influenciar alguém por meio de ameaças, postura hostil ou demonstração de poder.',
    uses: [
      'Extrair informações ou forçar recuo com uma ameaça convincente.',
      'Assustar guardas, bandidos ou rivais em um confronto social.',
      'Intimidar uma criatura usando a ação Influenciar.',
    ],
  },
  insight: {
    title: 'Intuição',
    ability: 'wis',
    summary: 'Mede sua capacidade de ler expressões, tom de voz e perceber as verdadeiras intenções de alguém.',
    uses: [
      'Detectar se uma criatura está mentindo, nervosa ou ocultando algo.',
      'Avaliar o estado mental ou emocional de um interlocutor.',
      'Prever o próximo passo social de alguém durante uma conversa tensa.',
    ],
    note: 'Frequentemente usada com a ação Procurar.',
  },
  investigation: {
    title: 'Investigação',
    ability: 'int',
    summary: 'Cobre examinar pistas de perto e fazer deduções lógicas sobre o que realmente aconteceu.',
    uses: [
      'Descobrir armadilhas, compartimentos secretos e mecanismos ocultos.',
      'Decifrar códigos, documentos falsificados ou enigmas.',
      'Reconstruir a cena de um crime ou deduzir a fraqueza de um dispositivo.',
    ],
    note: 'Frequentemente usada com a ação Analisar.',
  },
  animal_handling: {
    title: 'Lidar com Animais',
    ability: 'wis',
    summary: 'Mede sua capacidade de acalmar, guiar ou interpretar o comportamento de animais.',
    uses: [
      'Acalmar uma montaria assustada ou evitar que um animal ataque.',
      'Perceber as intenções e o humor de uma Fera.',
      'Conduzir uma carroça ou realizar manobras arriscadas montado.',
    ],
    note: 'Usada na ação Influenciar para convencer Feras e Monstruosidades com gentileza.',
  },
  medicine: {
    title: 'Medicina',
    ability: 'wis',
    summary: 'Cobre primeiros socorros, diagnóstico de doenças e compreensão da saúde corporal.',
    uses: [
      'Estabilizar um aliado moribundo com 0 Pontos de Vida (CD 10).',
      'Diagnosticar uma doença, veneno ou causa da morte.',
      'Avaliar a gravidade de ferimentos durante a ação Procurar.',
    ],
  },
  nature: {
    title: 'Natureza',
    ability: 'int',
    summary: 'Mede conhecimento sobre clima, flora, fauna, terreno e fenômenos naturais.',
    uses: [
      'Identificar plantas medicinais, venenos naturais e padrões climáticos.',
      'Reconhecer ecossistemas, solos e rotas seguras em ambientes selvagens.',
      'Identificar informações sobre Dragões, Feras, Gosmas e Plantas.',
    ],
    note: 'Frequentemente usada com a ação Analisar.',
  },
  perception: {
    title: 'Percepção',
    ability: 'wis',
    summary: 'Cobre notar detalhes do ambiente por meio da visão, audição e demais sentidos.',
    uses: [
      'Localizar criaturas ou objetos escondidos usando a ação Procurar.',
      'Ouvir uma conversa através de uma porta ou passos se aproximando.',
      'Avistar armadilhas visíveis, emboscadas ou pistas discretas no terreno.',
    ],
    note: 'Sua Percepção Passiva é igual a 10 + modificador de Percepção.',
  },
  persuasion: {
    title: 'Persuasão',
    ability: 'cha',
    summary: 'Mede sua capacidade de influenciar com diplomacia, argumentos sinceros, tato e boa-fé.',
    uses: [
      'Convencer um nobre, guarda ou mercador a cooperar.',
      'Negociar preços, tréguas, recompensas ou acordos diplomáticos.',
      'Inspirar confiança em estranhos durante a ação Influenciar.',
    ],
  },
  sleight_of_hand: {
    title: 'Prestidigitação',
    ability: 'dex',
    summary: 'Cobre destreza manual fina para truques sutis, esconder objetos e furtos discretos.',
    uses: [
      'Plantar ou retirar um objeto pequeno sem que o alvo perceba.',
      'Esconder uma arma leve ou item pequeno na roupa ou palma da mão.',
      'Executar pequenos truques de mágica manual ou desatar nós complexos.',
    ],
  },
  religion: {
    title: 'Religião',
    ability: 'int',
    summary: 'Mede conhecimento sobre divindades, ritos, hierarquias e tradições sagradas ou profanas.',
    uses: [
      'Reconhecer símbolos sagrados, cultos secretos e preces antigas.',
      'Recordar mitos, dogmas e práticas de ordens religiosas.',
      'Identificar informações sobre Celestiais, Ínferos e Mortos-Vivos.',
    ],
    note: 'Frequentemente usada com a ação Analisar.',
  },
  survival: {
    title: 'Sobrevivência',
    ability: 'wis',
    summary: 'Cobre orientar-se nos ermos, rastrear presas e encontrar abrigo ou alimento.',
    uses: [
      'Seguir rastros e estimar quantas criaturas passaram e há quanto tempo.',
      'Caçar, encontrar água potável e evitar perigos naturais na mata.',
      'Orientar o grupo em terrenos desconhecidos sem se perder.',
    ],
    note: 'Frequentemente usada com a ação Procurar.',
  },
};
