import { Background } from '../types/dnd2024';

/**
 * Estrutura base de Antecedentes (D&D 2024).
 * Na edição 2024, o antecedente define os 3 atributos (+2/+1 ou +1/+1/+1),
 * 2 perícias, 1 ferramenta e 1 Talento de Origem.
 */
export const BACKGROUNDS: Background[] = [
  {
    id: 'soldado',
    name: 'Soldado',
    source: 'PHB 2024 (esqueleto)',
    sourceStatus: 'exemplo',
    summary: 'Treinado em disciplina militar, combate em formação e sobrevivência de campanha.',
    allowedAbilities: ['str', 'dex', 'con'],
    originFeatId: 'atacante-selvagem',
    skillProficiencies: ['athletics', 'intimidation'],
    toolProficiency: 'Conjunto de Jogos (à escolha)',
    startingEquipment: ['Lança', 'Arco Curto', '20 flechas', 'Conjunto de Jogos', 'Kit de Curandeiro', 'Aljava', 'Roupas de viagem', '14 PO'],
    startingGold: 14,
  },
  {
    id: 'sabio',
    name: 'Sábio',
    source: 'PHB 2024 (esqueleto)',
    sourceStatus: 'exemplo',
    summary: 'Pesquisador de bibliotecas e academias arcanas, dedicado ao conhecimento histórico e místico.',
    allowedAbilities: ['con', 'int', 'wis'],
    originFeatId: 'iniciado-em-magia-mago',
    skillProficiencies: ['arcana', 'history'],
    toolProficiency: 'Suprimentos de Calígrafo',
    startingEquipment: ['Bordão', 'Suprimentos de Calígrafo', 'Livro de História', 'Pergaminho (8 folhas)', 'Manto', '8 PO'],
    startingGold: 8,
  },
  {
    id: 'acolito',
    name: 'Acólito',
    source: 'PHB 2024 (esqueleto)',
    sourceStatus: 'exemplo',
    summary: 'Servil devoto de um templo ou ordem sagrada, versado em rituais e cuidados.',
    allowedAbilities: ['int', 'wis', 'cha'],
    originFeatId: 'iniciado-em-magia-clerigo',
    skillProficiencies: ['insight', 'religion'],
    toolProficiency: 'Suprimentos de Calígrafo',
    startingEquipment: ['Suprimentos de Calígrafo', 'Livro de Orações', 'Símbolo Sagrado', 'Pergaminho (10 folhas)', 'Manto', '8 PO'],
    startingGold: 8,
  },
  {
    id: 'criminoso',
    name: 'Criminoso',
    source: 'PHB 2024 (esqueleto)',
    sourceStatus: 'exemplo',
    summary: 'Sobrevivente das vielas urbanas, perito em furtividade, fechaduras e reação rápida.',
    allowedAbilities: ['dex', 'con', 'int'],
    originFeatId: 'alerta',
    skillProficiencies: ['sleight_of_hand', 'stealth'],
    toolProficiency: 'Ferramentas de Ladrão',
    startingEquipment: ['2 Adagas', 'Ferramentas de Ladrão', 'Pé de cabra', '2 Bolsas', 'Roupas de viagem', '16 PO'],
    startingGold: 16,
  },
];
