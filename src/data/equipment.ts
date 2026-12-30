import { Armor, GearCatalogItem, InventoryContainer, Weapon } from '../types/dnd2024';

/**
 * Catálogo completo de Armas, Armaduras, Escudos, Ferramentas e Equipamentos de Aventura
 * — D&D 2024 Livro do Jogador (Capítulo 6, págs. 213–233).
 * IDs legados preservados para compatibilidade com fichas salvas.
 */
export const WEAPONS: Weapon[] = [
  // ── Armas Simples Corpo a Corpo (10) ──────────────────────────────────────
  { id: 'adaga', name: 'Adaga', category: 'Simples Corpo a Corpo', damageDice: '1d4', damageType: 'Perfurante', properties: ['Acuidade', 'Arremesso (6/18 m)', 'Leve'], mastery: 'Entalhar', range: '6/18 m', weightKg: 0.5, costGp: 2, finesse: true, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },
  { id: 'azagaia', name: 'Azagaia', category: 'Simples Corpo a Corpo', damageDice: '1d6', damageType: 'Perfurante', properties: ['Arremesso (9/36 m)'], mastery: 'Desacelerar', range: '9/36 m', weightKg: 1, costGp: 0.5, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },
  { id: 'bordao', name: 'Bastão', category: 'Simples Corpo a Corpo', damageDice: '1d6', damageType: 'Contundente', properties: ['Versátil (1d8)'], mastery: 'Derrubar', weightKg: 2, costGp: 0.2, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },
  { id: 'clava', name: 'Clava', category: 'Simples Corpo a Corpo', damageDice: '1d4', damageType: 'Contundente', properties: ['Leve'], mastery: 'Desacelerar', weightKg: 1, costGp: 0.1, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },
  { id: 'clava-grande', name: 'Clava Grande', category: 'Simples Corpo a Corpo', damageDice: '1d8', damageType: 'Contundente', properties: ['Duas Mãos'], mastery: 'Empurrar', weightKg: 5, costGp: 0.2, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },
  { id: 'foice', name: 'Foice', category: 'Simples Corpo a Corpo', damageDice: '1d4', damageType: 'Cortante', properties: ['Leve'], mastery: 'Entalhar', weightKg: 1, costGp: 1, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },
  { id: 'lanca', name: 'Lança', category: 'Simples Corpo a Corpo', damageDice: '1d6', damageType: 'Perfurante', properties: ['Arremesso (6/18 m)', 'Versátil (1d8)'], mastery: 'Minar', range: '6/18 m', weightKg: 1.5, costGp: 1, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },
  { id: 'maca', name: 'Maça', category: 'Simples Corpo a Corpo', damageDice: '1d6', damageType: 'Contundente', properties: [], mastery: 'Minar', weightKg: 2, costGp: 5, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },
  { id: 'machadinha', name: 'Machadinha', category: 'Simples Corpo a Corpo', damageDice: '1d6', damageType: 'Cortante', properties: ['Arremesso (6/18 m)', 'Leve'], mastery: 'Afligir', range: '6/18 m', weightKg: 1, costGp: 5, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },
  { id: 'martelo-leve', name: 'Martelo Leve', category: 'Simples Corpo a Corpo', damageDice: '1d4', damageType: 'Contundente', properties: ['Arremesso (6/18 m)', 'Leve'], mastery: 'Entalhar', range: '6/18 m', weightKg: 1, costGp: 2, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },

  // ── Armas Simples à Distância (4) ─────────────────────────────────────────
  { id: 'arco-curto', name: 'Arco Curto', category: 'Simples à Distância', damageDice: '1d6', damageType: 'Perfurante', properties: ['Duas Mãos', 'Munição (24/96 m; Flecha)'], mastery: 'Afligir', range: '24/96 m', weightKg: 1, costGp: 25, ranged: true, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },
  { id: 'besta-leve', name: 'Besta Leve', category: 'Simples à Distância', damageDice: '1d8', damageType: 'Perfurante', properties: ['Duas Mãos', 'Munição (24/96 m; Virote)', 'Recarga'], mastery: 'Desacelerar', range: '24/96 m', weightKg: 2.5, costGp: 25, ranged: true, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },
  { id: 'dardo', name: 'Dardo', category: 'Simples à Distância', damageDice: '1d4', damageType: 'Perfurante', properties: ['Acuidade', 'Arremesso (6/18 m)'], mastery: 'Afligir', range: '6/18 m', weightKg: 0.15, costGp: 0.05, finesse: true, ranged: true, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },
  { id: 'funda', name: 'Funda', category: 'Simples à Distância', damageDice: '1d4', damageType: 'Contundente', properties: ['Munição (9/36 m; Bala)'], mastery: 'Desacelerar', range: '9/36 m', weightKg: 0, costGp: 0.1, ranged: true, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },

  // ── Armas Marciais Corpo a Corpo (18) ─────────────────────────────────────
  { id: 'alabarda', name: 'Alabarda', category: 'Marcial Corpo a Corpo', damageDice: '1d10', damageType: 'Cortante', properties: ['Alcance', 'Duas Mãos', 'Pesada'], mastery: 'Fender', weightKg: 3, costGp: 20, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },
  { id: 'chicote', name: 'Chicote', category: 'Marcial Corpo a Corpo', damageDice: '1d4', damageType: 'Cortante', properties: ['Acuidade', 'Alcance'], mastery: 'Desacelerar', weightKg: 1.5, costGp: 2, finesse: true, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },
  { id: 'cimitarra', name: 'Cimitarra', category: 'Marcial Corpo a Corpo', damageDice: '1d6', damageType: 'Cortante', properties: ['Acuidade', 'Leve'], mastery: 'Entalhar', weightKg: 1.5, costGp: 25, finesse: true, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },
  { id: 'espada-curta', name: 'Espada Curta', category: 'Marcial Corpo a Corpo', damageDice: '1d6', damageType: 'Perfurante', properties: ['Acuidade', 'Leve'], mastery: 'Afligir', weightKg: 1, costGp: 10, finesse: true, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },
  { id: 'espada-grande', name: 'Espada Grande', category: 'Marcial Corpo a Corpo', damageDice: '2d6', damageType: 'Cortante', properties: ['Duas Mãos', 'Pesada'], mastery: 'Esfolar', weightKg: 3, costGp: 50, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },
  { id: 'espada-longa', name: 'Espada Longa', category: 'Marcial Corpo a Corpo', damageDice: '1d8', damageType: 'Cortante', properties: ['Versátil (1d10)'], mastery: 'Minar', weightKg: 1.5, costGp: 15, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },
  { id: 'glaive', name: 'Glaive', category: 'Marcial Corpo a Corpo', damageDice: '1d10', damageType: 'Cortante', properties: ['Alcance', 'Duas Mãos', 'Pesada'], mastery: 'Esfolar', weightKg: 3, costGp: 20, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },
  { id: 'lanca-de-montaria', name: 'Lança de Montaria', category: 'Marcial Corpo a Corpo', damageDice: '1d10', damageType: 'Perfurante', properties: ['Alcance', 'Duas Mãos (exceto montado)', 'Pesada'], mastery: 'Derrubar', weightKg: 3, costGp: 10, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },
  { id: 'lanca-longa', name: 'Lança Longa', category: 'Marcial Corpo a Corpo', damageDice: '1d10', damageType: 'Perfurante', properties: ['Alcance', 'Duas Mãos', 'Pesada'], mastery: 'Empurrar', weightKg: 9, costGp: 5, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },
  { id: 'maca-estrela', name: 'Maça Estrela', category: 'Marcial Corpo a Corpo', damageDice: '1d8', damageType: 'Perfurante', properties: [], mastery: 'Minar', weightKg: 2, costGp: 15, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },
  { id: 'machado-de-batalha', name: 'Machado de Batalha', category: 'Marcial Corpo a Corpo', damageDice: '1d8', damageType: 'Cortante', properties: ['Versátil (1d10)'], mastery: 'Derrubar', weightKg: 2, costGp: 10, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },
  { id: 'machado-grande', name: 'Machado Grande', category: 'Marcial Corpo a Corpo', damageDice: '1d12', damageType: 'Cortante', properties: ['Duas Mãos', 'Pesada'], mastery: 'Fender', weightKg: 3.5, costGp: 30, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },
  { id: 'malho', name: 'Malho', category: 'Marcial Corpo a Corpo', damageDice: '2d6', damageType: 'Contundente', properties: ['Duas Mãos', 'Pesada'], mastery: 'Derrubar', weightKg: 5, costGp: 10, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },
  { id: 'mangual', name: 'Mangual', category: 'Marcial Corpo a Corpo', damageDice: '1d8', damageType: 'Contundente', properties: [], mastery: 'Minar', weightKg: 1, costGp: 10, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },
  { id: 'martelo-de-guerra', name: 'Martelo de Guerra', category: 'Marcial Corpo a Corpo', damageDice: '1d8', damageType: 'Contundente', properties: ['Versátil (1d10)'], mastery: 'Empurrar', weightKg: 2.5, costGp: 15, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },
  { id: 'picareta-de-guerra', name: 'Picareta de Guerra', category: 'Marcial Corpo a Corpo', damageDice: '1d8', damageType: 'Perfurante', properties: ['Versátil (1d10)'], mastery: 'Minar', weightKg: 1, costGp: 5, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },
  { id: 'rapieira', name: 'Rapieira', category: 'Marcial Corpo a Corpo', damageDice: '1d8', damageType: 'Perfurante', properties: ['Acuidade'], mastery: 'Afligir', weightKg: 1, costGp: 25, finesse: true, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },
  { id: 'tridente', name: 'Tridente', category: 'Marcial Corpo a Corpo', damageDice: '1d8', damageType: 'Perfurante', properties: ['Arremesso (6/18 m)', 'Versátil (1d10)'], mastery: 'Derrubar', range: '6/18 m', weightKg: 2, costGp: 5, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },

  // ── Armas Marciais à Distância (6) ────────────────────────────────────────
  { id: 'arco-longo', name: 'Arco Longo', category: 'Marcial à Distância', damageDice: '1d8', damageType: 'Perfurante', properties: ['Duas Mãos', 'Munição (45/180 m; Flecha)', 'Pesada'], mastery: 'Desacelerar', range: '45/180 m', weightKg: 1, costGp: 50, ranged: true, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },
  { id: 'besta-de-mao', name: 'Besta de Mão', category: 'Marcial à Distância', damageDice: '1d6', damageType: 'Perfurante', properties: ['Leve', 'Munição (9/36 m; Virote)', 'Recarga'], mastery: 'Afligir', range: '9/36 m', weightKg: 1.5, costGp: 75, ranged: true, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },
  { id: 'besta-pesada', name: 'Besta Pesada', category: 'Marcial à Distância', damageDice: '1d10', damageType: 'Perfurante', properties: ['Duas Mãos', 'Munição (30/120 m; Virote)', 'Pesada', 'Recarga'], mastery: 'Empurrar', range: '30/120 m', weightKg: 9, costGp: 50, ranged: true, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },
  { id: 'mosquete', name: 'Mosquete', category: 'Marcial à Distância', damageDice: '1d12', damageType: 'Perfurante', properties: ['Duas Mãos', 'Munição (12/36 m; Bala)', 'Recarga'], mastery: 'Desacelerar', range: '12/36 m', weightKg: 5, costGp: 500, ranged: true, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },
  { id: 'pistola', name: 'Pistola', category: 'Marcial à Distância', damageDice: '1d10', damageType: 'Perfurante', properties: ['Munição (9/27 m; Bala)', 'Recarga'], mastery: 'Afligir', range: '9/27 m', weightKg: 1.5, costGp: 250, ranged: true, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },
  { id: 'zarabatana', name: 'Zarabatana', category: 'Marcial à Distância', damageDice: '1', damageType: 'Perfurante', properties: ['Munição (7/30 m; Agulha)', 'Recarga'], mastery: 'Afligir', range: '7/30 m', weightKg: 0.5, costGp: 10, ranged: true, source: 'PHB 2024, p. 215', sourceStatus: 'doc' },
];

export const ARMORS: Armor[] = [
  // Leves (1 minuto para vestir ou despir)
  { id: 'acolchoada', name: 'Armadura Acolchoada', aliases: ['Acolchoada'], category: 'Leve', baseAc: 11, addDex: true, stealthDisadvantage: true, weightKg: 4, costGp: 5, source: 'PHB 2024, p. 219', sourceStatus: 'doc' },
  { id: 'couro', name: 'Armadura de Couro', aliases: ['Couro'], category: 'Leve', baseAc: 11, addDex: true, stealthDisadvantage: false, weightKg: 5, costGp: 10, source: 'PHB 2024, p. 219', sourceStatus: 'doc' },
  { id: 'couro-batido', name: 'Armadura de Couro Batido', aliases: ['Couro Batido'], category: 'Leve', baseAc: 12, addDex: true, stealthDisadvantage: false, weightKg: 6.5, costGp: 45, source: 'PHB 2024, p. 219', sourceStatus: 'doc' },

  // Médias (5 minutos para vestir, 1 minuto para despir)
  { id: 'gibao-de-peles', name: 'Gibão de Peles', aliases: ['Gibão de Pele'], category: 'Média', baseAc: 12, addDex: true, dexCap: 2, stealthDisadvantage: false, weightKg: 6, costGp: 10, source: 'PHB 2024, p. 219', sourceStatus: 'doc' },
  { id: 'camisao-de-malha', name: 'Cota de Malha Parcial', category: 'Média', baseAc: 13, addDex: true, dexCap: 2, stealthDisadvantage: false, weightKg: 10, costGp: 50, source: 'PHB 2024, p. 219', sourceStatus: 'doc' },
  { id: 'brunea', name: 'Loriga de Escamas', category: 'Média', baseAc: 14, addDex: true, dexCap: 2, stealthDisadvantage: true, weightKg: 22.5, costGp: 50, source: 'PHB 2024, p. 219', sourceStatus: 'doc' },
  { id: 'peitoral', name: 'Couraça Peitoral', category: 'Média', baseAc: 14, addDex: true, dexCap: 2, stealthDisadvantage: false, weightKg: 10, costGp: 400, source: 'PHB 2024, p. 219', sourceStatus: 'doc' },
  { id: 'placas-parcial', name: 'Armadura de Placas Parcial', aliases: ['Placas Parcial'], category: 'Média', baseAc: 15, addDex: true, dexCap: 2, stealthDisadvantage: true, weightKg: 20, costGp: 750, source: 'PHB 2024, p. 219', sourceStatus: 'doc' },

  // Pesadas (10 minutos para vestir, 5 minutos para despir)
  { id: 'cota-de-aneis', name: 'Cota de Anéis', category: 'Pesada', baseAc: 14, addDex: false, stealthDisadvantage: true, weightKg: 20, costGp: 30, source: 'PHB 2024, p. 219', sourceStatus: 'doc' },
  { id: 'cota-de-malha', name: 'Cota de Malha', category: 'Pesada', baseAc: 16, addDex: false, minStrength: 13, stealthDisadvantage: true, weightKg: 27.5, costGp: 75, source: 'PHB 2024, p. 219', sourceStatus: 'doc' },
  { id: 'armadura-de-talas', name: 'Cota de Talas', aliases: ['Armadura de Tala', 'Armadura de Talas'], category: 'Pesada', baseAc: 17, addDex: false, minStrength: 15, stealthDisadvantage: true, weightKg: 30, costGp: 200, source: 'PHB 2024, p. 219', sourceStatus: 'doc' },
  { id: 'armadura-de-placas', name: 'Armadura de Placas', aliases: ['Placas'], category: 'Pesada', baseAc: 18, addDex: false, minStrength: 15, stealthDisadvantage: true, weightKg: 32.5, costGp: 1500, source: 'PHB 2024, p. 219', sourceStatus: 'doc' },
];

export const SHIELD_STATS = {
  id: 'escudo',
  name: 'Escudo',
  acBonus: 2,
  weightKg: 3,
  costGp: 10,
};

export const DEFAULT_CONTAINERS: InventoryContainer[] = [
  { id: 'corpo', name: 'Equipado / No corpo', dropped: false },
  { id: 'mochila', name: 'Mochila', dropped: false, maxWeightKg: 15 },
  { id: 'cintura', name: 'Algibeira / Cinto', dropped: false, maxWeightKg: 3 },
  { id: 'acampamento', name: 'Baú / Acampamento', dropped: true },
];

export const GEAR_CATALOG: GearCatalogItem[] = [
  // Escudo & Equipamento de Aventura (p. 222)
  { id: 'escudo', name: 'Escudo', category: 'Escudo', weightKg: 3, costGp: 10, description: 'Concede +2 na CA quando empunhado (Ação Usar Objeto para equipar/desequipar).' },
  { id: 'acido', name: 'Ácido', category: 'Consumível', weightKg: 0.5, costGp: 25, description: 'Substitui 1 ataque (6 m): SG DES ou 2d6 de dano Ácido.' },
  { id: 'agua-benta', name: 'Água Benta', category: 'Consumível', weightKg: 0.5, costGp: 25, description: 'Substitui 1 ataque (6 m): SG DES ou 2d8 Radiante em Ínferos e Mortos-vivos.' },
  { id: 'algibeira', name: 'Algibeira', category: 'Equipamento', weightKg: 0.5, costGp: 0.5, description: 'Comporta até 3 kg em 6 litros.' },
  { id: 'aljava', name: 'Aljava', category: 'Equipamento', weightKg: 0.5, costGp: 1, description: 'Armazena até 20 Flechas.' },
  { id: 'antitoxina', name: 'Antitoxina', category: 'Consumível', weightKg: 0, costGp: 50, description: 'Ação Bônus: Vantagem em SG contra Envenenado por 1 hora.' },
  { id: 'apito-sinalizador', name: 'Apito Sinalizador', category: 'Equipamento', weightKg: 0, costGp: 0.05, description: 'Ouvido a até 180 metros.' },
  { id: 'ariete-portatil', name: 'Aríete Portátil', aliases: ['Aríete Portável'], category: 'Equipamento', weightKg: 17.5, costGp: 4, description: '+4 em testes de Força para arrombar portas (aliado pode ajudar para Vantagem).' },
  { id: 'armadilha-caca', name: 'Armadilha de Caça', category: 'Equipamento', weightKg: 12.5, costGp: 5, description: 'SG DES 13 ou 1d4 Perfurante e Deslocamento 0.' },
  { id: 'arpeu', name: 'Arpéu', category: 'Equipamento', weightKg: 2, costGp: 2, description: 'Gancho de escalada (Acrobacia CD 13 até 15 m).' },
  { id: 'balde', name: 'Balde', category: 'Equipamento', weightKg: 1, costGp: 0.05, description: 'Comporta até 15 cm³ de conteúdo.' },
  { id: 'baliza', name: 'Haste (3 m)', aliases: ['Baliza', 'Baliza (3 m)'], category: 'Equipamento', weightKg: 3.5, costGp: 0.05, description: 'Toca objetos a 3 m; Vantagem em saltos com vara.' },
  { id: 'barril', name: 'Barril', category: 'Equipamento', weightKg: 35, costGp: 2, description: 'Comporta até 150 litros de líquido.' },
  { id: 'bau', name: 'Baú', category: 'Equipamento', weightKg: 12.5, costGp: 5, description: 'Comporta um cubo de 70 cm de lado de conteúdo.' },
  { id: 'bolsa-componentes', name: 'Bolsa de Componentes', category: 'Equipamento', weightKg: 1, costGp: 25, description: 'À prova d’água; contém componentes materiais sem custo.' },
  { id: 'cadeado', name: 'Cadeado', category: 'Equipamento', weightKg: 0.5, costGp: 10, description: 'Abrir sem chave: Ferramentas de Ladrão CD 15.' },
  { id: 'caixa-fogo', name: 'Caixa para Fogo', category: 'Equipamento', weightKg: 0.5, costGp: 0.5, description: 'Acende luzes como Ação Bônus.' },
  { id: 'caneta-tinteiro', name: 'Caneta Tinteiro', category: 'Equipamento', weightKg: 0, costGp: 0.02, description: 'Usada com Tinta para escrever ou desenhar.' },
  { id: 'cantil', name: 'Cantil (cheio)', category: 'Equipamento', weightKg: 2.5, costGp: 0.2, description: 'Comporta até 2 litros de água.' },
  { id: 'cesta', name: 'Cesta', category: 'Equipamento', weightKg: 1, costGp: 0.4, description: 'Armazena até 20 kg.' },
  { id: 'cobertor', name: 'Cobertor', category: 'Equipamento', weightKg: 1.5, costGp: 0.5, description: 'Vantagem em SG contra frio extremo.' },
  { id: 'corda-canhamo', name: 'Corda (15 m)', category: 'Equipamento', weightKg: 2.5, costGp: 1, description: 'Corda resistente de cânhamo (CD 20 para romper).' },
  { id: 'cordao', name: 'Fio (3 m)', aliases: ['Cordão', 'Cordão (3 m)'], category: 'Equipamento', weightKg: 0, costGp: 0.1, description: 'Fio de 3 metros de comprimento (dar nó: ação Usar).' },
  { id: 'corrente', name: 'Corrente', category: 'Equipamento', weightKg: 5, costGp: 5, description: 'Imobiliza criatura (Atletismo CD 13 / escapar CD 18 / romper CD 20).' },
  { id: 'escada', name: 'Escada (3 m)', category: 'Equipamento', weightKg: 12.5, costGp: 0.1, description: 'Escada portátil de 3 metros.' },
  { id: 'esferas-metal', name: 'Esferas de Metal (saco)', category: 'Equipamento', weightKg: 1, costGp: 1, description: 'Cobre 3x3 m; SG DES 10 ou Caído.' },
  { id: 'espelho', name: 'Espelho', category: 'Equipamento', weightKg: 0.25, costGp: 5, description: 'Espelho de aço portátil.' },
  { id: 'estacas-ferro', name: 'Estacas de Ferro (10)', category: 'Equipamento', weightKg: 2.5, costGp: 1, description: 'Pacote com dez estacas.' },
  { id: 'estojo-mapa', name: 'Estojo (Mapa ou Pergaminho)', category: 'Equipamento', weightKg: 0.5, costGp: 1, description: 'Armazena até 10 folhas de papel ou 5 de pergaminho.' },
  { id: 'estojo-virote', name: 'Estojo (Virote de Besta)', category: 'Equipamento', weightKg: 0.5, costGp: 1, description: 'Armazena até 20 virotes.' },
  { id: 'estrepes', name: 'Estrepes (saco)', category: 'Equipamento', weightKg: 1, costGp: 1, description: 'Cobre 1,5x1,5 m; SG DES 15 ou 1 Perfurante e Desl. 0.' },
  { id: 'fogo-alquimico', name: 'Fogo Alquímico', category: 'Consumível', weightKg: 0.5, costGp: 50, description: 'Substitui 1 ataque (6 m): SG DES ou 1d4 Ígneo e começa a queimar.' },
  { id: 'frasco', name: 'Frasco (120 ml)', aliases: ['Frasco (150 ml)'], category: 'Equipamento', weightKg: 0, costGp: 1, description: 'Um frasco carrega até 120 mililitros.' },
  { id: 'garrafa-vidro', name: 'Garrafa de Vidro (850 ml)', aliases: ['Garrafa de Vidro (1 L)'], category: 'Equipamento', weightKg: 1, costGp: 2, description: 'Armazena até 850 ml.' },
  { id: 'grilhoes', name: 'Algemas', aliases: ['Grilhões'], category: 'Equipamento', weightKg: 3, costGp: 2, description: 'Prende criatura Pequena/Média (CD 13 / abrir CD 15 / escapar CD 20 / estourar CD 25).' },
  { id: 'jarro', name: 'Jarro (4 L)', category: 'Equipamento', weightKg: 2, costGp: 0.02, description: 'Armazena até 4 litros.' },
  { id: 'kit-curandeiro', name: 'Kit de Curandeiro (10 usos)', category: 'Consumível', weightKg: 1.5, costGp: 5, description: 'Estabiliza criatura Inconsciente a 0 PV sem teste de Medicina.' },
  { id: 'kit-escalada', name: 'Kit de Alpinista', aliases: ['Kit de Escalada'], category: 'Equipamento', weightKg: 6, costGp: 25, description: 'Arnês, luvas e pitões; impede quedas maiores que 7,5 m.' },
  { id: 'lampada', name: 'Lamparina', aliases: ['Lâmpada'], category: 'Equipamento', weightKg: 0.5, costGp: 0.5, description: 'Luz Plena 4,5 m + Meia-luz 9 m (6 h por Óleo).' },
  { id: 'lanterna-coberta', name: 'Lanterna Coberta', category: 'Equipamento', weightKg: 1, costGp: 5, description: 'Luz Plena 9 m + Meia-luz 9 m.' },
  { id: 'lanterna-foca-facho', name: 'Lanterna de Foco', aliases: ['Lanterna Foca-facho'], category: 'Equipamento', weightKg: 1, costGp: 10, description: 'Cone de 18 m Luz Plena + 18 m Meia-luz.' },
  { id: 'livro', name: 'Livro', category: 'Equipamento', weightKg: 2.5, costGp: 25, description: 'Não-ficção especializada dá +5 em testes de INT sobre o tema.' },
  { id: 'grimorio', name: 'Grimório (Livro de Magias)', category: 'Equipamento', weightKg: 1.5, costGp: 50, description: '100 páginas para registrar magias de Mago.' },
  { id: 'luneta', name: 'Luneta', category: 'Equipamento', weightKg: 0.5, costGp: 1000, description: 'Amplia objetos vistos para o dobro do seu tamanho.' },
  { id: 'lupa', name: 'Lupa', category: 'Equipamento', weightKg: 0, costGp: 100, description: 'Vantagem em inspecionar itens detalhados.' },
  { id: 'mapa', name: 'Mapa', category: 'Equipamento', weightKg: 0, costGp: 1, description: '+5 em testes de Sobrevivência para encontrar um caminho.' },
  { id: 'mochila', name: 'Mochila', category: 'Equipamento', weightKg: 2.5, costGp: 2, description: 'Armazena até 15 kg (pode ser largada em combate).' },
  { id: 'oleo', name: 'Óleo (pote)', category: 'Consumível', weightKg: 0.5, costGp: 0.1, description: 'Queima por 6 h em lamparina/lanterna ou causa 5 de dano Ígneo.' },
  { id: 'pa', name: 'Pá', category: 'Equipamento', weightKg: 2.5, costGp: 2, description: 'Escava um buraco de 1,5 m de cada lado por hora.' },
  { id: 'papel', name: 'Papel (folha)', category: 'Equipamento', weightKg: 0, costGp: 0.2, description: 'Uma folha comporta cerca de 250 palavras escritas à mão.' },
  { id: 'pe-de-cabra', name: 'Pé de Cabra', category: 'Equipamento', weightKg: 2.5, costGp: 2, description: 'Vantagem em testes de Força onde couber alavanca.' },
  { id: 'perfume', name: 'Perfume', category: 'Consumível', weightKg: 0, costGp: 5, description: 'Vantagem em Persuasão com Humanoide Indiferente por 1 h.' },
  { id: 'pergaminho', name: 'Pergaminho (folha)', category: 'Equipamento', weightKg: 0, costGp: 0.1, description: 'Comporta cerca de 250 palavras.' },
  { id: 'pergaminho-truque', name: 'Pergaminho de Magia (Truque)', aliases: ['Pergaminho Mágico (Truque)'], category: 'Mágico', weightKg: 0, costGp: 30, description: 'Conjura o truque inscrito (CD 13 / ataque +5).' },
  { id: 'pergaminho-1', name: 'Pergaminho de Magia (1º Círculo)', aliases: ['Pergaminho Mágico (1º Círculo)'], category: 'Mágico', weightKg: 0, costGp: 50, description: 'Conjura a magia de 1º círculo inscrita (CD 13 / ataque +5).' },
  { id: 'pocao-cura', name: 'Poção de Cura', category: 'Consumível', weightKg: 0.25, costGp: 50, description: 'Ação Bônus: recupera 2d4 + 2 Pontos de Vida.' },
  { id: 'pote', name: 'Frasco (500 ml)', aliases: ['Pote'], category: 'Equipamento', weightKg: 0.5, costGp: 0.02, description: 'Comporta até 500 mililitros.' },
  { id: 'pote-ferro', name: 'Panela de Ferro', aliases: ['Pote de Ferro'], category: 'Equipamento', weightKg: 5, costGp: 2, description: 'Comporta até 4 litros.' },
  { id: 'racoes', name: 'Rações (1 dia)', category: 'Consumível', weightKg: 1, costGp: 0.5, description: 'Alimento seco para um dia de viagem.' },
  { id: 'rede', name: 'Rede', category: 'Equipamento', weightKg: 1.5, costGp: 1, description: 'Substitui 1 ataque (4,5 m): SG DES ou Contido.' },
  { id: 'roldana-polias', name: 'Roldana e Polias', category: 'Equipamento', weightKg: 2.5, costGp: 1, description: 'Permite içar até 4× o peso normal.' },
  { id: 'roupas-fantasia', name: 'Fantasia', aliases: ['Roupas, Fantasia'], category: 'Equipamento', weightKg: 2, costGp: 5, description: 'Vantagem em testes para se passar pela pessoa ou tipo representado.' },
  { id: 'roupas-finas', name: 'Roupas, Finas', category: 'Equipamento', weightKg: 3, costGp: 15, description: 'Trajes nobres para eventos formais.' },
  { id: 'roupas-viagem', name: 'Traje, Viajante', aliases: ['Roupas, Viagem'], category: 'Equipamento', weightKg: 2, costGp: 2, description: 'Roupas resistentes para estrada.' },
  { id: 'saca', name: 'Saca', category: 'Equipamento', weightKg: 0.25, costGp: 0.01, description: 'Armazena até 15 kg.' },
  { id: 'saco-de-dormir', name: 'Saco de Dormir', category: 'Equipamento', weightKg: 3.5, costGp: 1, description: 'Sucesso automático em SG contra frio extremo.' },
  { id: 'sino', name: 'Sino', category: 'Equipamento', weightKg: 0, costGp: 1, description: 'Ouvido a até 18 metros.' },
  { id: 'tenda', name: 'Tenda', category: 'Equipamento', weightKg: 10, costGp: 2, description: 'Acomoda até duas criaturas Pequenas ou Médias.' },
  { id: 'tinta', name: 'Tinta (30 ml)', category: 'Equipamento', weightKg: 0, costGp: 10, description: 'Suficiente para cerca de 500 páginas.' },
  { id: 'tocha', name: 'Tocha', category: 'Equipamento', weightKg: 0.5, costGp: 0.01, description: '1 h; Luz Plena 6 m + Meia-luz 6 m (1 Ígneo como arma).' },
  { id: 'tunica', name: 'Túnica', category: 'Equipamento', weightKg: 2, costGp: 1, description: 'Traje vocacional ou cerimonial.' },
  { id: 'vela', name: 'Vela', category: 'Equipamento', weightKg: 0, costGp: 0.01, description: '1 h; Luz Plena 1,5 m + Meia-luz 1,5 m.' },
  { id: 'veneno-basico', name: 'Veneno Básico', category: 'Consumível', weightKg: 0, costGp: 100, description: 'Ação Bônus: reveste arma/3 munições por +1d4 Venenoso.' },

  // Kits de Aventura (p. 222 / 226)
  { id: 'kit-artista', name: 'Kit de Artista', category: 'Equipamento', weightKg: 29.5, costGp: 40, description: 'Caixa p/ Fogo, Cantil, Espelho, 3 Fantasias, Lanterna de Foco, Mochila, 8 Óleos, 9 Rações, Saco de Dormir, Sino.' },
  { id: 'kit-assaltante', name: 'Kit de Assaltante', category: 'Equipamento', weightKg: 21, costGp: 16, description: 'Caixa p/ Fogo, Cantil, Corda, Esferas, Lanterna Coberta, Mochila, 7 Óleos, Pé de Cabra, 5 Rações, Sino, 10 Velas.' },
  { id: 'kit-aventureiro', name: 'Kit de Aventureiro', category: 'Equipamento', weightKg: 27.5, costGp: 12, description: 'Caixa p/ Fogo, Cantil, Corda, Estrepes, Mochila, 2 Óleos, Pé de Cabra, 10 Rações, 10 Tochas.' },
  { id: 'kit-diplomata', name: 'Kit de Diplomata', category: 'Equipamento', weightKg: 19.5, costGp: 39, description: 'Baú, Caixa p/ Fogo, 5 Canetas, 2 Estojos, Lamparina, 4 Óleos, Perfume, Papel/Pergaminho, Roupas Finas, Tinta.' },
  { id: 'kit-erudito', name: 'Kit de Erudito', category: 'Equipamento', weightKg: 11, costGp: 40, description: 'Caixa p/ Fogo, Caneta, Lamparina, Livro, Mochila, 10 Óleos, 10 Pergaminhos, Tinta.' },
  { id: 'kit-explorador', name: 'Kit de Explorador', aliases: ['Kit de Explorador de Masmorras'], category: 'Equipamento', weightKg: 27.5, costGp: 10, description: 'Caixa p/ Fogo, Cantil, Corda, Mochila, 2 Óleos, 10 Rações, Saco de Dormir, 10 Tochas.' },
  { id: 'kit-sacerdote', name: 'Kit de Sacerdote', category: 'Equipamento', weightKg: 14.5, costGp: 33, description: 'Água Benta, Caixa p/ Fogo, Cobertor, Lamparina, Mochila, 7 Rações, Túnica.' },

  // Munição (p. 227)
  { id: 'agulhas-50', name: 'Agulhas (50)', category: 'Consumível', weightKg: 0.5, costGp: 1, description: 'Munição para Zarabatana.' },
  { id: 'balas-fogo-10', name: 'Balas, Arma de Fogo (10)', category: 'Consumível', weightKg: 1, costGp: 3, description: 'Munição para Mosquete e Pistola.' },
  { id: 'balas-funda-20', name: 'Balas, Funda (20)', category: 'Consumível', weightKg: 0.75, costGp: 0.04, description: 'Munição para Funda.' },
  { id: 'flechas-20', name: 'Flechas (20)', category: 'Consumível', weightKg: 0.5, costGp: 1, description: 'Munição para Arcos Curtos e Longos.' },
  { id: 'virotes-20', name: 'Virotes (20)', category: 'Consumível', weightKg: 0.75, costGp: 1, description: 'Munição para Bestas.' },

  // Focos Arcanos, Druídicos e Símbolos Sagrados (pp. 225, 228)
  { id: 'foco-arcano-cajado', name: 'Foco Arcano (Cajado)', category: 'Equipamento', weightKg: 2, costGp: 5, description: 'Também é um Bastão (Bruxo/Feiticeiro/Mago).' },
  { id: 'foco-arcano-cetro', name: 'Foco Arcano (Cetro)', category: 'Equipamento', weightKg: 1, costGp: 10, description: 'Foco para Bruxo, Feiticeiro e Mago.' },
  { id: 'foco-arcano-cristal', name: 'Foco Arcano (Cristal)', category: 'Equipamento', weightKg: 0.5, costGp: 10, description: 'Foco para Bruxo, Feiticeiro e Mago.' },
  { id: 'foco-arcano-orbe', name: 'Foco Arcano (Orbe)', category: 'Equipamento', weightKg: 1.5, costGp: 20, description: 'Foco para Bruxo, Feiticeiro e Mago.' },
  { id: 'foco-arcano-varinha', name: 'Foco Arcano (Varinha)', category: 'Equipamento', weightKg: 0.5, costGp: 10, description: 'Foco para Bruxo, Feiticeiro e Mago.' },
  { id: 'foco-druidico-cajado', name: 'Foco Druídico (Cajado de Madeira)', category: 'Equipamento', weightKg: 2, costGp: 5, description: 'Também é um Bastão (Druida e Guardião).' },
  { id: 'foco-druidico-visco', name: 'Foco Druídico (Ramo de Visco)', category: 'Equipamento', weightKg: 0, costGp: 1, description: 'Foco para Druida e Guardião.' },
  { id: 'foco-druidico-varinha', name: 'Foco Druídico (Varinha de Teixo)', category: 'Equipamento', weightKg: 0.5, costGp: 10, description: 'Foco para Druida e Guardião.' },
  { id: 'simbolo-sagrado', name: 'Símbolo Sagrado (Amuleto)', category: 'Equipamento', weightKg: 0.5, costGp: 5, description: 'Foco divino para Clérigos e Paladinos.' },
  { id: 'simbolo-sagrado-emblema', name: 'Símbolo Sagrado (Emblema)', category: 'Equipamento', weightKg: 0, costGp: 5, description: 'Exibido em tecido ou Escudo.' },
  { id: 'simbolo-sagrado-relicario', name: 'Símbolo Sagrado (Relicário)', category: 'Equipamento', weightKg: 1, costGp: 5, description: 'Segurado para conjurar magias divinas.' },

  // Ferramentas de Artesão & Outras Ferramentas (pp. 220–221)
  { id: 'ferramentas-carpinteiro', name: 'Ferramentas de Carpinteiro', category: 'Ferramenta', weightKg: 3, costGp: 8, description: 'FOR • Selar/abrir portas (CD 20); fabrica escada, tocha, baú, etc.' },
  { id: 'ferramentas-cartografo', name: 'Ferramentas de Cartógrafo', category: 'Ferramenta', weightKg: 3, costGp: 15, description: 'SAB • Elaborar mapa de área pequena (CD 15).' },
  { id: 'ferramentas-coureiro', name: 'Ferramentas de Coureiro', category: 'Ferramenta', weightKg: 2.5, costGp: 5, description: 'DES • Fabrica mochila, aljava, armadura de couro, etc.' },
  { id: 'ferramentas-entalhador', name: 'Ferramentas de Entalhador', category: 'Ferramenta', weightKg: 2.5, costGp: 1, description: 'DES • Fabrica flechas, virotes, bastões e focos.' },
  { id: 'ferramentas-ferreiro', name: 'Ferramentas de Ferreiro', category: 'Ferramenta', weightKg: 4, costGp: 20, description: 'FOR • Arrombar porta/recipiente (CD 20); fabrica armas corpo a corpo, armaduras Médias e Pesadas.' },
  { id: 'ferramentas-funileiro', name: 'Ferramentas de Funileiro', category: 'Ferramenta', weightKg: 5, costGp: 50, description: 'DES • Fabrica lanternas, cadeados, algemas e armas de fogo.' },
  { id: 'ferramentas-joalheiro', name: 'Ferramentas de Joalheiro', category: 'Ferramenta', weightKg: 1, costGp: 25, description: 'INT • Avaliar gemas (CD 15); fabrica focos e símbolos.' },
  { id: 'ferramentas-ladrao', name: 'Ferramentas de Ladrão', category: 'Ferramenta', weightKg: 0.5, costGp: 25, description: 'DES • Abrir fechaduras e desarmar armadilhas (CD 15).' },
  { id: 'ferramentas-navegador', name: 'Ferramentas de Navegador', category: 'Ferramenta', weightKg: 1, costGp: 25, description: 'SAB • Traçar rota (CD 10) ou navegar pelas estrelas (CD 15).' },
  { id: 'ferramentas-oleiro', name: 'Ferramentas de Oleiro', category: 'Ferramenta', weightKg: 1.5, costGp: 10, description: 'INT • Fabrica jarro e lamparina.' },
  { id: 'ferramentas-pedreiro', name: 'Ferramentas de Pedreiro', category: 'Ferramenta', weightKg: 4, costGp: 10, description: 'FOR • Esculpir símbolo/buraco em pedra (CD 10); fabrica roldana e polias.' },
  { id: 'ferramentas-sapateiro', name: 'Ferramentas de Sapateiro', category: 'Ferramenta', weightKg: 2.5, costGp: 5, description: 'DES • Vantagem em Acrobacia modificando calçado (CD 10).' },
  { id: 'ferramentas-tecelao', name: 'Ferramentas de Tecelão', category: 'Ferramenta', weightKg: 2.5, costGp: 1, description: 'DES • Fabrica roupas, corda, rede, tenda e saco de dormir.' },
  { id: 'ferramentas-vidreiro', name: 'Ferramentas de Soprador de Vidro', aliases: ['Ferramentas de Vidreiro'], category: 'Ferramenta', weightKg: 2.5, costGp: 30, description: 'INT • Fabrica frasco, garrafa de vidro, luneta e lupa.' },
  { id: 'suprimentos-alquimista', name: 'Suprimentos de Alquimista', category: 'Ferramenta', weightKg: 4, costGp: 50, description: 'INT • Fabrica ácido, fogo alquímico, óleo e perfume.' },
  { id: 'suprimentos-caligrafo', name: 'Suprimentos de Calígrafo', category: 'Ferramenta', weightKg: 2.5, costGp: 10, description: 'DES • Escreve Pergaminho de Magia e tinta.' },
  { id: 'suprimentos-cervejeiro', name: 'Suprimentos de Cervejeiro', category: 'Ferramenta', weightKg: 4.5, costGp: 20, description: 'INT • Detecta bebida envenenada (CD 15); fabrica antitoxina.' },
  { id: 'suprimentos-pintor', name: 'Suprimentos de Pintor', category: 'Ferramenta', weightKg: 2.5, costGp: 10, description: 'SAB • Fabrica foco druídico e símbolo sagrado.' },
  { id: 'utensilios-cozinheiro', name: 'Utensílios de Cozinheiro', category: 'Ferramenta', weightKg: 4, costGp: 1, description: 'SAB • Detecta comida estragada/envenenada (CD 15); fabrica rações.' },
  { id: 'kit-disfarce', name: 'Kit de Disfarce', category: 'Ferramenta', weightKg: 1.5, costGp: 25, description: 'CAR • Maquiagem e disfarces; fabrica fantasia.' },
  { id: 'kit-falsificacao', name: 'Kit de Falsificação', category: 'Ferramenta', weightKg: 2.5, costGp: 15, description: 'DES • Imita caligrafia (CD 15) e selo de cera (CD 20).' },
  { id: 'kit-herbalismo', name: 'Kit de Herbalismo', category: 'Ferramenta', weightKg: 1.5, costGp: 5, description: 'INT • Fabrica Antitoxina, Kit de Curandeiro, Poção de Cura e Vela.' },
  { id: 'kit-veneno', name: 'Kit de Venefício', aliases: ['Kit de Veneno'], category: 'Ferramenta', weightKg: 1, costGp: 50, description: 'INT • Detecta objeto envenenado (CD 10); fabrica Veneno Básico.' },

  // Instrumentos Musicais (10 variantes, p. 221)
  { id: 'instrumento-alaude', name: 'Alaúde', aliases: ['Instrumento Musical'], category: 'Ferramenta', weightKg: 1, costGp: 35, description: 'CAR • Instrumento Musical: tocar canção conhecida (CD 10) ou improvisar (CD 15).' },
  { id: 'instrumento-flauta', name: 'Flauta', aliases: ['Instrumento Musical'], category: 'Ferramenta', weightKg: 0.5, costGp: 2, description: 'CAR • Instrumento Musical: tocar canção conhecida (CD 10) ou improvisar (CD 15).' },
  { id: 'instrumento-flauta-pan', name: 'Flauta de Pan', aliases: ['Instrumento Musical'], category: 'Ferramenta', weightKg: 1, costGp: 12, description: 'CAR • Instrumento Musical: tocar canção conhecida (CD 10) ou improvisar (CD 15).' },
  { id: 'instrumento-gaita-foles', name: 'Gaita de Foles', aliases: ['Instrumento Musical'], category: 'Ferramenta', weightKg: 3, costGp: 30, description: 'CAR • Instrumento Musical: tocar canção conhecida (CD 10) ou improvisar (CD 15).' },
  { id: 'instrumento-lira', name: 'Lira', aliases: ['Instrumento Musical'], category: 'Ferramenta', weightKg: 1, costGp: 30, description: 'CAR • Instrumento Musical: tocar canção conhecida (CD 10) ou improvisar (CD 15).' },
  { id: 'instrumento-oboe', name: 'Charamela', aliases: ['Oboé', 'Instrumento Musical'], category: 'Ferramenta', weightKg: 0.5, costGp: 2, description: 'CAR • Instrumento Musical: tocar canção conhecida (CD 10) ou improvisar (CD 15).' },
  { id: 'instrumento-tambor', name: 'Tambor', aliases: ['Instrumento Musical'], category: 'Ferramenta', weightKg: 1.5, costGp: 6, description: 'CAR • Instrumento Musical: tocar canção conhecida (CD 10) ou improvisar (CD 15).' },
  { id: 'instrumento-trombeta', name: 'Trombeta', aliases: ['Instrumento Musical'], category: 'Ferramenta', weightKg: 1, costGp: 3, description: 'CAR • Instrumento Musical: tocar canção conhecida (CD 10) ou improvisar (CD 15).' },
  { id: 'instrumento-violino', name: 'Viola', aliases: ['Violino', 'Instrumento Musical'], category: 'Ferramenta', weightKg: 0.5, costGp: 30, description: 'CAR • Instrumento Musical: tocar canção conhecida (CD 10) ou improvisar (CD 15).' },
  { id: 'instrumento-xilofone', name: 'Saltério', aliases: ['Xilofone', 'Instrumento Musical'], category: 'Ferramenta', weightKg: 5, costGp: 25, description: 'CAR • Instrumento Musical: tocar canção conhecida (CD 10) ou improvisar (CD 15).' },

  // Kits de Jogos (4 variantes, p. 221)
  { id: 'jogo-dados', name: 'Kit de Jogos: Dados', aliases: ['Dados'], category: 'Ferramenta', weightKg: 0, costGp: 0.1, description: 'SAB • Kit de Jogos: discernir trapaça (CD 10) ou ganhar o jogo (CD 20).' },
  { id: 'jogo-xadrez-dragao', name: 'Kit de Jogos: Xadrez-do-Dragão', aliases: ['Xadrez-do-Dragão'], category: 'Ferramenta', weightKg: 0, costGp: 1, description: 'SAB • Kit de Jogos: discernir trapaça (CD 10) ou ganhar o jogo (CD 20).' },
  { id: 'jogo-baralho', name: 'Kit de Jogos: Baralho', aliases: ['Baralho'], category: 'Ferramenta', weightKg: 0, costGp: 0.5, description: 'SAB • Kit de Jogos: discernir trapaça (CD 10) ou ganhar o jogo (CD 20).' },
  { id: 'jogo-tres-dragoes', name: 'Kit de Jogos: Jogo dos Três Dragões', aliases: ['Conjunto do Jogo dos Três Dragões'], category: 'Ferramenta', weightKg: 0, costGp: 1, description: 'SAB • Kit de Jogos: discernir trapaça (CD 10) ou ganhar o jogo (CD 20).' },

  // Selas (p. 229)
  { id: 'sela-viagem', name: 'Sela de Viagem', category: 'Equipamento', weightKg: 12.5, costGp: 10, description: 'Vem com bridão, freio e rédea para montaria terrestre.' },
  { id: 'sela-militar', name: 'Sela Militar', category: 'Equipamento', weightKg: 15, costGp: 20, description: 'Concede Vantagem em testes de atributo para permanecer montado.' },
  { id: 'sela-exotica', name: 'Sela Exótica', category: 'Equipamento', weightKg: 20, costGp: 60, description: 'Necessária para montar uma criatura aquática ou voadora.' },
];

export const SCROLL_CRAFTING_COSTS = [
  { circle: 'Truque', time: '1 dia', cost: '15 PO' },
  { circle: '1º', time: '1 dia', cost: '25 PO' },
  { circle: '2º', time: '3 dias', cost: '100 PO' },
  { circle: '3º', time: '5 dias', cost: '150 PO' },
  { circle: '4º', time: '10 dias', cost: '1.000 PO' },
  { circle: '5º', time: '25 dias', cost: '1.500 PO' },
  { circle: '6º', time: '40 dias', cost: '10.000 PO' },
  { circle: '7º', time: '50 dias', cost: '12.500 PO' },
  { circle: '8º', time: '60 dias', cost: '15.000 PO' },
  { circle: '9º', time: '120 dias', cost: '50.000 PO' },
];

export const MOUNTS_TABLE = [
  { name: 'Camelo', capacity: '225 kg', cost: '50 PO' },
  { name: 'Cavalo de Carga', capacity: '270 kg', cost: '50 PO' },
  { name: 'Cavalo de Guerra', capacity: '270 kg', cost: '400 PO' },
  { name: 'Cavalo de Montaria', capacity: '240 kg', cost: '75 PO' },
  { name: 'Elefante', capacity: '660 kg', cost: '200 PO' },
  { name: 'Mastim', capacity: '97,5 kg', cost: '25 PO' },
  { name: 'Mula', capacity: '210 kg', cost: '8 PO' },
  { name: 'Pônei', capacity: '112,5 kg', cost: '30 PO' },
];

export const TACK_AND_DRAWN_VEHICLES = [
  { name: 'Alimentação por dia', weight: '5 kg', cost: '5 PC' },
  { name: 'Carroça', weight: '100 kg', cost: '15 PO' },
  { name: 'Carroção', weight: '200 kg', cost: '35 PO' },
  { name: 'Carruagem', weight: '300 kg', cost: '100 PO' },
  { name: 'Charrete', weight: '50 kg', cost: '250 PO' },
  { name: 'Estábulo por dia', weight: '—', cost: '5 PP' },
  { name: 'Sela Exótica', weight: '20 kg', cost: '60 PO' },
  { name: 'Sela Militar', weight: '15 kg', cost: '20 PO' },
  { name: 'Sela (Montado)', weight: '12,5 kg', cost: '10 PO' },
  { name: 'Trenó', weight: '150 kg', cost: '20 PO' },
];

export const AIR_AND_WATER_VEHICLES = [
  { name: 'Aeronave', speed: '12 km/h', crew: '10', passengers: '20', cargoTon: '1', ac: 13, hp: 300, damageThreshold: '—', cost: '40.000 PO' },
  { name: 'Barco a Remo', speed: '2,5 km/h', crew: '1', passengers: '3', cargoTon: '—', ac: 11, hp: 50, damageThreshold: '—', cost: '50 PO' },
  { name: 'Barco de Quilha', speed: '1,5 km/h', crew: '1', passengers: '6', cargoTon: '0,5', ac: 15, hp: 100, damageThreshold: '10', cost: '3.000 PO' },
  { name: 'Dracar', speed: '5 km/h', crew: '40', passengers: '150', cargoTon: '10', ac: 15, hp: 300, damageThreshold: '15', cost: '10.000 PO' },
  { name: 'Galé', speed: '6 km/h', crew: '80', passengers: '—', cargoTon: '150', ac: 15, hp: 500, damageThreshold: '20', cost: '30.000 PO' },
  { name: 'Navio de Guerra', speed: '4 km/h', crew: '60', passengers: '60', cargoTon: '200', ac: 15, hp: 500, damageThreshold: '20', cost: '25.000 PO' },
  { name: 'Veleiro', speed: '3 km/h', crew: '20', passengers: '20', cargoTon: '100', ac: 15, hp: 300, damageThreshold: '15', cost: '10.000 PO' },
];

export const LIFESTYLE_EXPENSES = [
  { name: 'Miserável', cost: 'Grátis', note: 'Sobrevive por acaso e caridade; exposto a perigos ao ar livre.' },
  { name: 'Desvalido', cost: '1 PP/dia', note: 'Mínimo necessário; exposto a condições insalubres.' },
  { name: 'Pobre', cost: '2 PP/dia', note: 'Gastos cautelosos para necessidades básicas.' },
  { name: 'Modesto', cost: '1 PO/dia', note: 'Sustento em nível médio.' },
  { name: 'Confortável', cost: '2 PO/dia', note: 'Gastos modestos com alguns luxos.' },
  { name: 'Abastado', cost: '4 PO/dia', note: 'Coisas boas da vida; pode manter servos.' },
  { name: 'Aristocrático', cost: '10 PO/dia', note: 'O melhor disponível; equipe de apoio.' },
];

export const TRAVEL_AND_HIRELING_SERVICES = [
  { service: 'Corrida de carruagem dentro de uma cidade', cost: '1 PC/km' },
  { service: 'Viagem de carruagem entre vilas', cost: '2 PC/km' },
  { service: 'Passagem de navio', cost: '6 PC/km' },
  { service: 'Pedágio (de estrada ou portão)', cost: '1 PC' },
  { service: 'Mensageiro', cost: '2 PC/km' },
  { service: 'Contratado inexperiente', cost: '2 PP/dia' },
  { service: 'Contratado habilidoso', cost: '2 PO/dia' },
];

export const SPELLCASTING_SERVICES = [
  { circle: 'Truque', availability: 'Aldeia, vila ou cidade', cost: '30 PO' },
  { circle: '1º', availability: 'Aldeia, vila ou cidade', cost: '50 PO' },
  { circle: '2º', availability: 'Aldeia, vila ou cidade', cost: '200 PO' },
  { circle: '3º', availability: 'Apenas vila ou cidade', cost: '300 PO' },
  { circle: '4º–5º', availability: 'Apenas vila ou cidade', cost: '2.000 PO' },
  { circle: '6º–8º', availability: 'Apenas cidade', cost: '20.000 PO' },
  { circle: '9º', availability: 'Apenas cidade', cost: '100.000 PO' },
];
