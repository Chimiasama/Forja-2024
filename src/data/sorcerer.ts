/**
 * Tabelas oficiais de Feiticeiro — Livro do Jogador 2024 (págs. 102–115).
 */

export interface MetamagicOption {
  id: string;
  name: string;
  cost: number;
  summary: string;
  description: string;
}

export const METAMAGIA_OPCOES: MetamagicOption[] = [
  {
    id: 'magia-acelerada',
    name: 'Magia Acelerada',
    cost: 2,
    summary: 'Muda conjuração de Ação para Ação Bônus.',
    description:
      'Ao conjurar uma magia com tempo de Ação, gaste 2 Pontos de Feitiçaria para conjurá-la como Ação Bônus. Não pode conjurar outra magia de 1º círculo ou superior no mesmo turno.',
  },
  {
    id: 'magia-agravada',
    name: 'Magia Agravada',
    cost: 2,
    summary: 'Impõe Desvantagem nas salvaguardas de 1 alvo.',
    description:
      'Ao conjurar uma magia que força uma criatura a realizar uma salvaguarda, gaste 2 Pontos de Feitiçaria para conceder a um alvo Desvantagem nas salvaguardas contra a magia.',
  },
  {
    id: 'magia-buscadora',
    name: 'Magia Buscadora',
    cost: 1,
    summary: 'Re-rola o d20 de um ataque mágico errado (acumula com outra Metamagia).',
    description:
      'Ao errar uma jogada de ataque com magia, gaste 1 Ponto de Feitiçaria para jogar novamente o d20 e usar o novo resultado. Pode ser combinada com outra opção de Metamagia.',
  },
  {
    id: 'magia-cautelosa',
    name: 'Magia Cautelosa',
    cost: 1,
    summary: 'Protege até CAR criaturas (mín. 1) — sucesso automático e 0 dano.',
    description:
      'Ao conjurar magia que força salvaguarda, gaste 1 Ponto de Feitiçaria e escolha até seu modificador de Carisma criaturas (mín. 1): elas passam automaticamente e não sofrem dano.',
  },
  {
    id: 'magia-distante',
    name: 'Magia Distante',
    cost: 1,
    summary: 'Dobra o alcance (mín. 1,5 m) ou transforma Toque em 9 m.',
    description:
      'Ao conjurar magia com alcance de pelo menos 1,5 m, gaste 1 Ponto de Feitiçaria para dobrar o alcance. Magias de Toque passam a ter alcance de 9 metros.',
  },
  {
    id: 'magia-duplicada',
    name: 'Magia Duplicada',
    cost: 1,
    summary: 'Aumenta em +1 o círculo efetivo de magias que ganham alvo extra.',
    description:
      'Ao conjurar uma magia (ex.: Enfeitiçar Pessoa) que pode usar espaço superior para atingir uma criatura adicional, gaste 1 Ponto de Feitiçaria para aumentar o círculo efetivo em 1.',
  },
  {
    id: 'magia-persistente',
    name: 'Magia Persistente',
    cost: 1,
    summary: 'Dobra duração (máx. 24 h) e dá Vantagem em Concentração.',
    description:
      'Ao conjurar magia com duração de 1 minuto ou mais, gaste 1 Ponto de Feitiçaria para dobrar a duração (máx. 24 horas). Se exigir Concentração, você tem Vantagem para mantê-la.',
  },
  {
    id: 'magia-potencializada',
    name: 'Magia Potencializada',
    cost: 1,
    summary: 'Re-rola até CAR dados de dano (mín. 1; acumula com outra Metamagia).',
    description:
      'Ao jogar dano de uma magia, gaste 1 Ponto de Feitiçaria para jogar novamente até seu modificador de Carisma dados de dano (mín. 1) e usar os novos resultados. Pode combinar com outra Metamagia.',
  },
  {
    id: 'magia-sutil',
    name: 'Magia Sutil',
    cost: 1,
    summary: 'Remove componentes Verbais, Somáticos e Materiais sem custo.',
    description:
      'Gaste 1 Ponto de Feitiçaria para conjurar sem componentes V, S ou M (exceto Materiais consumidos ou com custo especificado).',
  },
  {
    id: 'magia-transmutada',
    name: 'Magia Transmutada',
    cost: 1,
    summary: 'Troca dano entre Ácido, Elétrico, Gélido, Ígneo, Trovejante e Venenoso.',
    description:
      'Ao conjurar magia com dano de um dos tipos Ácido, Elétrico, Gélido, Ígneo, Trovejante ou Venenoso, gaste 1 Ponto de Feitiçaria para alterá-lo para outro tipo dessa lista.',
  },
];

export const CRIANDO_ESPACOS_FEITICEIRO = [
  { circle: 1, cost: 2, minLevel: 2 },
  { circle: 2, cost: 3, minLevel: 3 },
  { circle: 3, cost: 5, minLevel: 5 },
  { circle: 4, cost: 6, minLevel: 7 },
  { circle: 5, cost: 7, minLevel: 9 },
];

export const MANIFESTACOES_DA_ORDEM = [
  { roll: 1, text: 'Engrenagens espectrais pairam atrás de você.' },
  { roll: 2, text: 'Os ponteiros de um relógio giram em seus olhos.' },
  { roll: 3, text: 'Sua pele brilha com um reflexo acobreado.' },
  { roll: 4, text: 'Equações flutuantes e objetos geométricos se sobrepõem ao seu corpo.' },
  { roll: 5, text: 'Seu Foco de Conjuração assume temporariamente a forma de um mecanismo de relógio Minúsculo.' },
  { roll: 6, text: 'O tique-taque das engrenagens ou o toque de um relógio podem ser ouvidos por você e pelos afetados por sua magia.' },
];

export interface WildMagicSurgeEntry {
  range: string;
  min: number;
  max: number;
  effect: string;
}

export const SURTO_MAGIA_SELVAGEM: WildMagicSurgeEntry[] = [
  { range: '01–04', min: 1, max: 4, effect: 'Jogue nesta tabela no início de cada um dos seus turnos pelo próximo minuto, ignorando este resultado.' },
  { range: '05–08', min: 5, max: 8, effect: 'Criatura Amigável surge em espaço desocupado a até 18 m por 1 min (1d4: 1 Modron Duodrone, 2 Flunf, 3 Modron Monodrone, 4 Unicórnio).' },
  { range: '09–12', min: 9, max: 12, effect: 'Pelo próximo minuto, você recupera 5 Pontos de Vida no início de cada um dos seus turnos.' },
  { range: '13–16', min: 13, max: 16, effect: 'Criaturas têm Desvantagem em salvaguardas contra a próxima magia que você conjurar no minuto seguinte.' },
  { range: '17–20', min: 17, max: 20, effect: 'Efeito por 1 min (1d8): 1 música etérea; 2 aumenta tamanho; 3 barba de plumas; 4 grita ao falar; 5 borboletas ilusórias; 6 3º olho (Vantagem Percepção); 7 bolhas rosas; 8 pele azul vibrante por 24 h.' },
  { range: '21–24', min: 21, max: 24, effect: 'Pelo próximo minuto, todas as suas magias com tempo de Ação passam a ser Ação Bônus.' },
  { range: '25–28', min: 25, max: 28, effect: 'Você é transportado para o Plano Astral até o final do seu próximo turno e depois retorna.' },
  { range: '29–32', min: 29, max: 32, effect: 'Na próxima magia de dano que conjurar no minuto seguinte, todos os dados de dano causam o valor máximo.' },
  { range: '33–36', min: 33, max: 36, effect: 'Você tem Resistência a todos os tipos de dano pelo próximo minuto.' },
  { range: '37–40', min: 37, max: 40, effect: 'Você vira um vaso de plantas (Incapacitado, Vulnerável a tudo) até o início do próximo turno.' },
  { range: '41–44', min: 41, max: 44, effect: 'Pelo próximo minuto, pode se teleportar até 6 m como Ação Bônus em cada turno.' },
  { range: '45–48', min: 45, max: 48, effect: 'Você e até 3 criaturas à escolha a até 9 m ficam Invisíveis por 1 minuto (encerra ao atacar/causar dano/conjurar).' },
  { range: '49–52', min: 49, max: 52, effect: 'Um escudo espectral paira por 1 min concedendo +2 na CA e imunidade a Mísseis Mágicos.' },
  { range: '53–56', min: 53, max: 56, effect: 'Você pode executar uma ação adicional neste turno.' },
  { range: '57–60', min: 57, max: 60, effect: 'Conjura magia aleatória sem Concentração (1d10: 1 Confusão, 2 Bola de Fogo, 3 Névoa Obscurecente, 4 Voo, 5 Graxa, 6 Levitação, 7 Mísseis Mágicos 5º, 8 Reflexos, 9 Polimorfia→Cabra, 10 Ver o Invisível).' },
  { range: '61–64', min: 61, max: 64, effect: 'Por 1 min, objetos inflamáveis não carregados que tocar pegam fogo (1d4 Ígneo).' },
  { range: '65–68', min: 65, max: 68, effect: 'Se morrer na próxima hora, revive imediatamente como pela magia Reencarnar.' },
  { range: '69–72', min: 69, max: 72, effect: 'Você fica Amedrontado até o final do próximo turno (Mestre define a fonte).' },
  { range: '73–76', min: 73, max: 76, effect: 'Você se teleporta até 18 m para um espaço desocupado à sua vista.' },
  { range: '77–80', min: 77, max: 80, effect: 'Uma criatura aleatória a até 18 m fica Envenenada por 1d4 horas.' },
  { range: '81–84', min: 81, max: 84, effect: 'Você irradia Luz Plena em 9 m por 1 min; quem terminar turno a até 1,5 m fica Cego até o fim do próximo turno.' },
  { range: '85–88', min: 85, max: 88, effect: 'Até 3 criaturas à vista a até 9 m sofrem 1d10 Necrótico; você cura PV iguais ao total.' },
  { range: '89–92', min: 89, max: 92, effect: 'Até 3 criaturas à vista a até 9 m sofrem 4d10 Elétrico.' },
  { range: '93–96', min: 93, max: 96, effect: 'Você e todas as criaturas a até 9 m têm Vulnerabilidade a dano Perfurante por 1 minuto.' },
  { range: '97–00', min: 97, max: 100, effect: 'Role 1d6: 1 cura 2d10 PV; 2 aliado cura 2d10 PV; 3 recupera menor espaço; 4 aliado recupera menor espaço; 5 restaura todos Pontos de Feitiçaria; 6 todos os efeitos de 17–20.' },
];

export const FEITICEIRO_SUBCLASS_SPELLS: Record<string, { level: number; spells: string[] }[]> = {
  'feiticaria-aberrante': [
    { level: 3, spells: ['Acalmar Emoções', 'Braços de Hadar', 'Detectar Pensamentos', 'Sussurros Dissonantes', 'Talho Mental'] },
    { level: 5, spells: ['Fome de Hadar', 'Remeter'] },
    { level: 7, spells: ['Convocar Aberração', 'Tentáculos Negros de Evard'] },
    { level: 9, spells: ['Ligação Telepática de Rary', 'Telecinese'] },
  ],
  'feiticaria-draconica': [
    { level: 3, spells: ['Alterar-se', 'Comando', 'Orbe Cromático', 'Sopro de Dragão'] },
    { level: 5, spells: ['Medo', 'Voo'] },
    { level: 7, spells: ['Enfeitiçar Monstro', 'Olho Arcano'] },
    { level: 9, spells: ['Convocar Dragão', 'Lendas e Histórias'] },
  ],
  'feiticaria-mecanica': [
    { level: 3, spells: ['Alarme', 'Auxílio', 'Proteção Contra o Bem e o Mal', 'Restauração Menor'] },
    { level: 5, spells: ['Dissipar Magia', 'Proteção Contra Energia'] },
    { level: 7, spells: ['Convocar Constructo', 'Movimentação Livre'] },
    { level: 9, spells: ['Muralha de Energia', 'Restauração Maior'] },
  ],
};
