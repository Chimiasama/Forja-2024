import { ConditionDefinition, SkillDefinition } from '../types/dnd2024';

export const SKILLS: SkillDefinition[] = [
  { key: 'acrobatics', label: 'Acrobacia', ability: 'dex' },
  { key: 'arcana', label: 'Arcanismo', ability: 'int' },
  { key: 'athletics', label: 'Atletismo', ability: 'str' },
  { key: 'performance', label: 'Atuação', ability: 'cha' },
  { key: 'deception', label: 'Enganação', ability: 'cha' },
  { key: 'stealth', label: 'Furtividade', ability: 'dex' },
  { key: 'history', label: 'História', ability: 'int' },
  { key: 'intimidation', label: 'Intimidação', ability: 'cha' },
  { key: 'insight', label: 'Intuição', ability: 'wis' },
  { key: 'investigation', label: 'Investigação', ability: 'int' },
  { key: 'animal_handling', label: 'Lidar com Animais', ability: 'wis' },
  { key: 'medicine', label: 'Medicina', ability: 'wis' },
  { key: 'nature', label: 'Natureza', ability: 'int' },
  { key: 'perception', label: 'Percepção', ability: 'wis' },
  { key: 'persuasion', label: 'Persuasão', ability: 'cha' },
  { key: 'sleight_of_hand', label: 'Prestidigitação', ability: 'dex' },
  { key: 'religion', label: 'Religião', ability: 'int' },
  { key: 'survival', label: 'Sobrevivência', ability: 'wis' },
];

export const COMMON_LANGUAGES: { roll: string; name: string; origin: string }[] = [
  { roll: '—', name: 'Comum', origin: 'Sigil' },
  { roll: '1', name: 'Linguagem de Sinais Comum', origin: 'Sigil' },
  { roll: '2', name: 'Dracônico', origin: 'Dragões' },
  { roll: '3–4', name: 'Anão', origin: 'Anões' },
  { roll: '5–6', name: 'Élfico', origin: 'Elfos' },
  { roll: '7', name: 'Gigante', origin: 'Gigantes' },
  { roll: '8', name: 'Gnômico', origin: 'Gnomos' },
  { roll: '9', name: 'Goblin', origin: 'Goblinoides' },
  { roll: '10–11', name: 'Pequenino', origin: 'Pequeninos' },
  { roll: '12', name: 'Orc', origin: 'Orcs' },
];

export const RARE_LANGUAGES: { name: string; origin: string }[] = [
  { name: 'Abissal', origin: 'Demônios do Abismo' },
  { name: 'Celestial', origin: 'Celestiais' },
  { name: 'Dialeto Obscuro', origin: 'Aberrações' },
  { name: 'Druídico', origin: 'Círculos druídicos' },
  { name: 'Gíria dos Ladrões', origin: 'Guildas criminosas' },
  { name: 'Infernal', origin: 'Diabos dos Nove Infernos' },
  { name: 'Primordial', origin: 'Elementais (Aquan, Auran, Ignan, Terran)' },
  { name: 'Silvestre', origin: 'A Faéria' },
  { name: 'Subcomum', origin: 'A Umbraeterna' },
];

export const STANDARD_LANGUAGES: string[] = [
  ...COMMON_LANGUAGES.map((l) => l.name),
  ...RARE_LANGUAGES.map((l) => l.name),
];

export const ALIGNMENTS: string[] = [
  'Ordeiro e Bom',
  'Neutro e Bom',
  'Caótico e Bom',
  'Ordeiro e Neutro',
  'Neutro',
  'Caótico e Neutro',
  'Ordeiro e Mau',
  'Neutro e Mau',
  'Caótico e Mau',
];

export const CONDITIONS: ConditionDefinition[] = [
  {
    id: 'amedrontado',
    name: 'Amedrontado',
    summary: 'Desvantagem em testes de atributo e ataques enquanto a fonte estiver visível; não pode se aproximar dela.',
    bullets: [
      'Testes de Atributo e Ataques Afetados: Desvantagem em testes de atributo e jogadas de ataque enquanto a fonte do medo estiver dentro da linha de visão.',
      'Não Pode Se Aproximar: Você não pode se aproximar voluntariamente da fonte do medo.',
    ],
    disadvantageAttacks: true,
    disadvantageAbilityChecks: true,
  },
  {
    id: 'atordoado',
    name: 'Atordoado',
    summary: 'Incapacitado; falha automática em salvaguardas de FOR e DES; ataques contra você têm Vantagem.',
    bullets: [
      'Incapacitado: Você tem a condição Incapacitado.',
      'Salvaguardas Afetadas: Falha automaticamente em salvaguardas de Força e Destreza.',
      'Ataques Afetados: Jogadas de ataque contra você têm Vantagem.',
    ],
    incapacitated: true,
    autoFailStrDexSaves: true,
    advantageAttacksAgainst: true,
  },
  {
    id: 'caido',
    name: 'Caído',
    summary: 'Levantar custa metade do deslocamento; Desvantagem nos seus ataques; ataques a até 1,5 m têm Vantagem (além disso, Desvantagem).',
    bullets: [
      'Movimento Restrito: Suas únicas opções de movimento são rastejar ou gastar metade do Deslocamento (arredondado para baixo) para se levantar e encerrar a condição. Se o Deslocamento for 0, não consegue se levantar.',
      'Ataques Afetados: Desvantagem em jogadas de ataque. Ataques contra você têm Vantagem se o atacante estiver a até 1,5 m; caso contrário, têm Desvantagem.',
    ],
    disadvantageAttacks: true,
  },
  {
    id: 'cego',
    name: 'Cego',
    summary: 'Não enxerga; falha automática em testes de visão; Desvantagem nos seus ataques e Vantagem contra você.',
    bullets: [
      'Não Pode Ver: Você não consegue ver e falha automaticamente em qualquer teste de atributo que dependa da visão.',
      'Ataques Afetados: Jogadas de ataque contra você têm Vantagem, enquanto suas jogadas de ataque têm Desvantagem.',
    ],
    disadvantageAttacks: true,
    advantageAttacksAgainst: true,
  },
  {
    id: 'contido',
    name: 'Contido',
    summary: 'Deslocamento 0; Desvantagem em ataques e SG de DES; ataques contra você têm Vantagem.',
    bullets: [
      'Deslocamento 0: Seu Deslocamento é 0 e não pode aumentar.',
      'Ataques Afetados: Jogadas de ataque contra você têm Vantagem e suas jogadas de ataque têm Desvantagem.',
      'Salvaguardas Afetadas: Você tem Desvantagem em salvaguardas de Destreza.',
    ],
    setsSpeedZero: true,
    disadvantageAttacks: true,
    advantageAttacksAgainst: true,
    disadvantageDexSaves: true,
  },
  {
    id: 'enfeiticado',
    name: 'Enfeitiçado',
    summary: 'Não pode atacar quem o enfeitiçou; fonte tem Vantagem em testes sociais contra você.',
    bullets: [
      'Não Pode Atacar Quem o Enfeitiçou: Você não pode atacar quem o enfeitiçou nem o ter como alvo de ataques que utilizem atributos ou efeitos mágicos.',
      'Vantagem Social: Quem o enfeitiçou tem Vantagem em qualquer teste de atributo para interações sociais com você.',
    ],
  },
  {
    id: 'envenenado',
    name: 'Envenenado',
    summary: 'Desvantagem em jogadas de ataque e testes de atributo.',
    bullets: [
      'Testes de Atributo e Ataques Afetados: Você tem Desvantagem em jogadas de ataque e testes de atributo.',
    ],
    disadvantageAttacks: true,
    disadvantageAbilityChecks: true,
  },
  {
    id: 'exaustao',
    name: 'Exaustão',
    summary: '2024: −2 em todos os Testes de D20 e −1,5 m de Deslocamento por nível (morte no nível 6).',
    bullets: [
      'Níveis de Exaustão: Condição acumulativa (1 a 6). Você morre se atingir o nível 6.',
      'Testes de D20 Afetados: Reduz em 2 × nível de Exaustão o resultado de qualquer Teste de D20 (ataques, testes de atributo e salvaguardas).',
      'Deslocamento Reduzido: Reduz seu Deslocamento em 1,5 m (5 pés) × nível de Exaustão.',
      'Remoção: Completar um Descanso Longo remove 1 nível de Exaustão.',
    ],
    isExhaustion: true,
  },
  {
    id: 'imobilizado',
    name: 'Imobilizado',
    summary: 'Deslocamento 0; Desvantagem em ataques contra qualquer alvo que não seja o imobilizador.',
    bullets: [
      'Deslocamento 0: Seu Deslocamento é 0 e não pode aumentar.',
      'Ataques Afetados: Desvantagem em jogadas de ataque contra qualquer alvo que não seja o imobilizador.',
      'Móvel: O imobilizador pode arrastá-lo ou carregá-lo (custa 1 m adicional por metro, exceto se você for Minúsculo ou 2+ tamanhos menor).',
    ],
    setsSpeedZero: true,
  },
  {
    id: 'incapacitado',
    name: 'Incapacitado',
    summary: 'Não realiza ações, ações bônus ou reações; perde Concentração; sem fala; Desvantagem em Iniciativa.',
    bullets: [
      'Inativo: Você não pode executar nenhuma ação, Ação Bônus ou Reação.',
      'Sem Concentração: Sua Concentração é imediatamente interrompida.',
      'Sem Fala: Você não pode falar.',
      'Surpresa: Se estiver Incapacitado ao jogar Iniciativa, tem Desvantagem na jogada.',
    ],
    incapacitated: true,
  },
  {
    id: 'inconsciente',
    name: 'Inconsciente',
    summary: 'Incapacitado e Caído; Deslocamento 0; falha em FOR/DES; acertos a até 1,5 m são Críticos automáticos.',
    bullets: [
      'Inerte: Você tem as condições Caído e Incapacitado e solta tudo o que estiver segurando. Ao encerrar, continua Caído.',
      'Deslocamento 0: Seu Deslocamento é 0 e não pode ser aumentado.',
      'Ataques Afetados: Jogadas de ataque contra você têm Vantagem.',
      'Salvaguardas Afetadas: Falha automaticamente em salvaguardas de Força e Destreza.',
      'Acertos Críticos Automáticos: Qualquer ataque que o atinja a até 1,5 m é um Acerto Crítico.',
      'Alheio: Você não está ciente do que está ao seu redor.',
    ],
    setsSpeedZero: true,
    incapacitated: true,
    advantageAttacksAgainst: true,
    autoFailStrDexSaves: true,
    autoCritWithin1_5m: true,
  },
  {
    id: 'invisivel',
    name: 'Invisível',
    summary: 'Vantagem em Iniciativa e ataques; oculto; ataques contra você têm Desvantagem.',
    bullets: [
      'Surpresa: Se estiver Invisível ao jogar Iniciativa, tem Vantagem na jogada.',
      'Oculto: Não é afetado por efeitos que exijam visão (a menos que o criador consiga vê-lo). Seu equipamento também fica oculto.',
      'Ataques Afetados: Jogadas de ataque contra você têm Desvantagem e suas jogadas de ataque têm Vantagem (exceto contra quem pode vê-lo).',
    ],
  },
  {
    id: 'paralisado',
    name: 'Paralisado',
    summary: 'Incapacitado; Deslocamento 0; falha em FOR/DES; acertos a até 1,5 m são Críticos automáticos.',
    bullets: [
      'Incapacitado: Você adquire a condição Incapacitado.',
      'Deslocamento 0: Seu Deslocamento é 0 e não pode aumentar.',
      'Ataques Afetados: Jogadas de ataque contra você têm Vantagem.',
      'Acertos Críticos Automáticos: Qualquer ataque que o atinja a até 1,5 m é um Acerto Crítico.',
      'Salvaguardas Afetadas: Falha automaticamente em salvaguardas de Força e Destreza.',
    ],
    setsSpeedZero: true,
    incapacitated: true,
    advantageAttacksAgainst: true,
    autoFailStrDexSaves: true,
    autoCritWithin1_5m: true,
  },
  {
    id: 'petrificado',
    name: 'Petrificado',
    summary: 'Transformado em pedra; peso ×10; Incapacitado; Deslocamento 0; Resistência a todo dano; imune a Venenoso.',
    bullets: [
      'Transformado em Substância Inanimada: Você e seus objetos não mágicos viram pedra; peso ×10 e para de envelhecer.',
      'Incapacitado e Deslocamento 0: Você está Incapacitado e seu Deslocamento é 0.',
      'Ataques e Salvaguardas: Ataques contra você têm Vantagem; falha automaticamente em salvaguardas de FOR e DES.',
      'Resistência e Imunidade: Resistência a todos os danos e Imunidade à condição Envenenado.',
    ],
    setsSpeedZero: true,
    incapacitated: true,
    advantageAttacksAgainst: true,
    autoFailStrDexSaves: true,
  },
  {
    id: 'surdo',
    name: 'Surdo',
    summary: 'Não ouve e falha automaticamente em testes que dependem de audição.',
    bullets: [
      'Não Pode Ouvir: Você não pode ouvir e falha automaticamente em qualquer teste de atributo que dependa da audição.',
    ],
  },
];
