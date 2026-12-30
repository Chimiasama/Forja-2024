import { Character, Spell } from '../types/dnd2024';
import { FEITICEIRO_SUBCLASS_SPELLS } from '../data/sorcerer';
import { getEffectiveClassEntries } from './multiclass';
import { FEAT_AUTO_SPELLS } from './featEffects';

export interface AutoSpellGrant {
  level: number;
  name: string;
  sourceLabel: string;
}

export type LandTerrainId =
  | 'arido'
  | 'polar'
  | 'temperado'
  | 'tropical'
  | 'selva'
  | 'ceu'
  | 'subaquatico'
  | 'vulcanico';

export const LAND_TERRAINS: {
  id: LandTerrainId;
  label: string;
  resistance: string;
  source?: string;
  byLevel: { level: number; spells: string[] }[];
}[] = [
  {
    id: 'arido',
    label: 'Árido',
    resistance: 'Ígneo',
    byLevel: [
      { level: 3, spells: ['Mãos Flamejantes', 'Raio de Fogo', 'Turvar'] },
      { level: 5, spells: ['Bola de Fogo'] },
      { level: 7, spells: ['Malogro'] },
      { level: 9, spells: ['Muralha de Pedra'] },
    ],
  },
  {
    id: 'polar',
    label: 'Polar',
    resistance: 'Gélido',
    byLevel: [
      { level: 3, spells: ['Névoa Obscurecente', 'Imobilizar Pessoa', 'Raio de Gelo'] },
      { level: 5, spells: ['Nevasca'] },
      { level: 7, spells: ['Tempestade Glacial'] },
      { level: 9, spells: ['Cone de Frio'] },
    ],
  },
  {
    id: 'temperado',
    label: 'Temperado',
    resistance: 'Elétrico',
    byLevel: [
      { level: 3, spells: ['Passo Nebuloso', 'Sono', 'Toque Chocante'] },
      { level: 5, spells: ['Relâmpago'] },
      { level: 7, spells: ['Movimentação Livre'] },
      { level: 9, spells: ['Passo Arbóreo'] },
    ],
  },
  {
    id: 'tropical',
    label: 'Tropical',
    resistance: 'Venenoso',
    byLevel: [
      { level: 3, spells: ['Bolha Ácida', 'Raio Nauseante', 'Teia'] },
      { level: 5, spells: ['Nuvem Fétida'] },
      { level: 7, spells: ['Polimorfia'] },
      { level: 9, spells: ['Praga de Insetos'] },
    ],
  },
  // ── Terrenos opcionais de D&D Unleashed (D&DU) ──
  {
    id: 'selva',
    label: 'Selva (D&DU)',
    resistance: 'Venenoso',
    source: 'dndu-eab',
    byLevel: [
      { level: 3, spells: ['Restauração Menor', 'Teia'] },
      { level: 5, spells: ['Indetectável', 'Nuvem Fétida'] },
      { level: 7, spells: ['Arma Envenenada', 'Inseto Gigante'] },
      { level: 9, spells: ['Contágio', 'Praga de Insetos'] },
    ],
  },
  {
    id: 'ceu',
    label: 'Céu (D&DU)',
    resistance: 'Elétrico',
    source: 'dndu-eab',
    byLevel: [
      { level: 3, spells: ['Lufada de Vento', 'Levitação'] },
      { level: 5, spells: ['Voo', 'Muralha de Vento'] },
      { level: 7, spells: ['Ciclone', 'Funil de Vento'] },
      { level: 9, spells: ['Controlar Ventos', 'Planear'] },
    ],
  },
  {
    id: 'subaquatico',
    label: 'Subaquático (D&DU)',
    resistance: 'Gélido',
    source: 'dndu-eab',
    byLevel: [
      { level: 3, spells: ['Escuridão', 'Afogar'] },
      { level: 5, spells: ['Onda de Maré', 'Respirar na Água'] },
      { level: 7, spells: ['Controlar Água', 'Tentáculos Negros de Evard'] },
      { level: 9, spells: ['Imobilizar Monstro', 'Voragem'] },
    ],
  },
  {
    id: 'vulcanico',
    label: 'Vulcânico (D&DU)',
    resistance: 'Ígneo',
    source: 'dndu-eab',
    byLevel: [
      { level: 3, spells: ['Esquentar Metal', 'Pirotecnia'] },
      { level: 5, spells: ['Terra em Erupção', 'Nuvem Fétida'] },
      { level: 7, spells: ['Escudo Ardente', 'Muralha de Fogo'] },
      { level: 9, spells: ['Imolação', 'Convulsão Fundida'] },
    ],
  },
];

/**
 * Tabelas oficiais de magias sempre preparadas por subclasse (D&D 2024 PT-BR).
 * Não consomem o limite de magias preparadas da classe.
 */
export const SUBCLASS_ALWAYS_PREPARED_SPELLS: Record<
  string,
  { sourceLabel: string; byLevel: { level: number; spells: string[] }[] }
> = {
  // === Feiticeiro (reaproveita tabela de src/data/sorcerer.ts) ===
  'feiticaria-aberrante': {
    sourceLabel: 'Feitiçaria Aberrante',
    byLevel: FEITICEIRO_SUBCLASS_SPELLS['feiticaria-aberrante'],
  },
  'feiticaria-draconica': {
    sourceLabel: 'Feitiçaria Dracônica',
    byLevel: FEITICEIRO_SUBCLASS_SPELLS['feiticaria-draconica'],
  },
  'feiticaria-mecanica': {
    sourceLabel: 'Feitiçaria Mecânica',
    byLevel: FEITICEIRO_SUBCLASS_SPELLS['feiticaria-mecanica'],
  },

  // === Clérigo ===
  'dominio-da-guerra': {
    sourceLabel: 'Domínio da Guerra',
    byLevel: [
      { level: 3, spells: ['Arma Espiritual', 'Arma Mágica', 'Escudo da Fé', 'Raio Guia'] },
      { level: 5, spells: ['Guardiões Espirituais', 'Manto do Cruzado'] },
      { level: 7, spells: ['Escudo Ardente', 'Movimentação Livre'] },
      { level: 9, spells: ['Golpe de Aço', 'Imobilizar Monstro'] },
    ],
  },
  'dominio-da-luz': {
    sourceLabel: 'Domínio da Luz',
    byLevel: [
      { level: 3, spells: ['Fogo das Fadas', 'Mãos Flamejantes', 'Raio Ardente', 'Ver o Invisível'] },
      { level: 5, spells: ['Bola de Fogo', 'Luz do Dia'] },
      { level: 7, spells: ['Muralha de Fogo', 'Olho Arcano'] },
      { level: 9, spells: ['Coluna de Chamas', 'Vidência'] },
    ],
  },
  'dominio-da-trapaca': {
    sourceLabel: 'Domínio da Trapaça',
    byLevel: [
      { level: 3, spells: ['Disfarçar-se', 'Enfeitiçar Pessoa', 'Invisibilidade', 'Passo Sem Rastro'] },
      { level: 5, spells: ['Indetectável', 'Padrão Hipnótico'] },
      { level: 7, spells: ['Confusão', 'Porta Dimensional'] },
      { level: 9, spells: ['Dominar Pessoa', 'Modificar Memória'] },
    ],
  },
  'dominio-da-vida': {
    sourceLabel: 'Domínio da Vida',
    byLevel: [
      { level: 3, spells: ['Auxílio', 'Bênção', 'Curar Ferimentos', 'Restauração Menor'] },
      { level: 5, spells: ['Palavra Curativa em Massa', 'Revivificar'] },
      { level: 7, spells: ['Aura de Vida', 'Proteção Contra a Morte'] },
      { level: 9, spells: ['Curar Ferimentos em Massa', 'Restauração Maior'] },
    ],
  },
  'au-dominio-arcano': {
    sourceLabel: 'Domínio Arcano (AU 26)',
    byLevel: [
      { level: 3, spells: ['Detectar Magia', 'Mísseis Mágicos', 'Arma Mágica', 'Aura Mágica de Nystul'] },
      { level: 5, spells: ['Contramagia', 'Dissipar Magia'] },
      { level: 7, spells: ['Olho Arcano', 'Arca Secreta de Leomund'] },
      { level: 9, spells: ['Mão de Bigby', 'Círculo de Teleporte'] },
    ],
  },

  // === Druida ===
  'circulo-das-estrelas': {
    sourceLabel: 'Círculo das Estrelas',
    byLevel: [
      { level: 3, spells: ['Orientação', 'Raio Guia'] },
    ],
  },
  'circulo-da-lua': {
    sourceLabel: 'Círculo da Lua',
    byLevel: [
      { level: 3, spells: ['Curar Ferimentos', 'Brilho Estrelado', 'Raio Lunar'] },
      { level: 5, spells: ['Invocar Animais'] },
      { level: 7, spells: ['Fonte de Luar'] },
      { level: 9, spells: ['Curar Ferimentos em Massa'] },
    ],
  },
  'circulo-do-mar': {
    sourceLabel: 'Círculo do Mar',
    byLevel: [
      { level: 3, spells: ['Despedaçar', 'Lufada de Vento', 'Névoa Obscurecente', 'Onda Trovejante', 'Raio de Gelo'] },
      { level: 5, spells: ['Relâmpago', 'Respirar na Água'] },
      { level: 7, spells: ['Controlar Água', 'Tempestade Glacial'] },
      { level: 9, spells: ['Invocar Elemental', 'Imobilizar Monstro'] },
    ],
  },

  // === Guardião ===
  'andarilho-feerico': {
    sourceLabel: 'Andarilho Feérico',
    byLevel: [
      { level: 3, spells: ['Enfeitiçar Pessoa'] },
      { level: 5, spells: ['Passo Nebuloso'] },
      { level: 9, spells: ['Convocar Feérico'] },
      { level: 13, spells: ['Porta Dimensional'] },
      { level: 17, spells: ['Despistar'] },
    ],
  },
  'vigilante-das-sombras': {
    sourceLabel: 'Vigilante das Sombras',
    byLevel: [
      { level: 3, spells: ['Disfarçar-se'] },
      { level: 5, spells: ['Corda Extradimensional'] },
      { level: 9, spells: ['Medo'] },
      { level: 13, spells: ['Invisibilidade Maior'] },
      { level: 17, spells: ['Similaridade'] },
    ],
  },

  // === Paladino ===
  'juramento-devocao': {
    sourceLabel: 'Juramento de Devoção',
    byLevel: [
      { level: 3, spells: ['Escudo da Fé', 'Proteção Contra o Bem e o Mal'] },
      { level: 5, spells: ['Auxílio', 'Zona da Verdade'] },
      { level: 9, spells: ['Dissipar Magia', 'Sinal de Esperança'] },
      { level: 13, spells: ['Defensor da Fé', 'Movimentação Livre'] },
      { level: 17, spells: ['Coluna de Chamas', 'Comunhão'] },
    ],
  },
  'juramento-gloria': {
    sourceLabel: 'Juramento da Glória',
    byLevel: [
      { level: 3, spells: ['Heroísmo', 'Raio Guia'] },
      { level: 5, spells: ['Aprimorar Atributo', 'Arma Mágica'] },
      { level: 9, spells: ['Celeridade', 'Proteção Contra Energia'] },
      { level: 13, spells: ['Compulsão', 'Movimentação Livre'] },
      { level: 17, spells: ['Lendas e Histórias', 'Presença Imponente de Yolande'] },
    ],
  },
  'juramento-vinganca': {
    sourceLabel: 'Juramento de Vingança',
    byLevel: [
      { level: 3, spells: ['Marca do Predador', 'Perdição'] },
      { level: 5, spells: ['Imobilizar Pessoa', 'Passo Nebuloso'] },
      { level: 9, spells: ['Celeridade', 'Proteção Contra Energia'] },
      { level: 13, spells: ['Banimento', 'Porta Dimensional'] },
      { level: 17, spells: ['Imobilizar Monstro', 'Vidência'] },
    ],
  },
  'juramento-ancioes': {
    sourceLabel: 'Juramento dos Anciões',
    byLevel: [
      { level: 3, spells: ['Falar com Animais', 'Golpe Constritor'] },
      { level: 5, spells: ['Passo Nebuloso', 'Raio Lunar'] },
      { level: 9, spells: ['Crescimento de Plantas', 'Proteção Contra Energia'] },
      { level: 13, spells: ['Pele-Rocha', 'Tempestade Glacial'] },
      { level: 17, spells: ['Comunhão com a Natureza', 'Passo Arbóreo'] },
    ],
  },

  // === Bruxo ===
  'patrono-arquifada': {
    sourceLabel: 'Patrono Arquifada',
    byLevel: [
      { level: 3, spells: ['Acalmar Emoções', 'Fogo das Fadas', 'Força Espectral', 'Passo Nebuloso', 'Sono'] },
      { level: 5, spells: ['Crescimento de Plantas', 'Piscar'] },
      { level: 7, spells: ['Dominar Fera', 'Invisibilidade Maior'] },
      { level: 9, spells: ['Dominar Pessoa', 'Similaridade'] },
    ],
  },
  'patrono-celestial': {
    sourceLabel: 'Patrono Celestial',
    byLevel: [
      { level: 3, spells: ['Auxílio', 'Chama Sagrada', 'Curar Ferimentos', 'Luz', 'Raio Guia', 'Restauração Menor'] },
      { level: 5, spells: ['Luz do Dia', 'Revivificar'] },
      { level: 7, spells: ['Defensor da Fé', 'Muralha de Fogo'] },
      { level: 9, spells: ['Convocar Celestial', 'Restauração Maior'] },
    ],
  },
  'patrono-grande-antigo': {
    sourceLabel: 'Grande Antigo',
    byLevel: [
      { level: 3, spells: ['Detectar Pensamentos', 'Força Espectral', 'Gargalhada Nefasta de Tasha', 'Sussurros Dissonantes'] },
      { level: 5, spells: ['Clarividência', 'Fome de Hadar'] },
      { level: 7, spells: ['Confusão', 'Convocar Aberração'] },
      { level: 9, spells: ['Modificar Memória', 'Telecinese'] },
    ],
  },
  'patrono-infero': {
    sourceLabel: 'Patrono Ínfero',
    byLevel: [
      { level: 3, spells: ['Comando', 'Mãos Flamejantes', 'Raio Ardente', 'Sugestão'] },
      { level: 5, spells: ['Bola de Fogo', 'Nuvem Fétida'] },
      { level: 7, spells: ['Escudo Ardente', 'Muralha de Fogo'] },
      { level: 9, spells: ['Missão', 'Praga de Insetos'] },
    ],
  },

  // === Bardo ===
  'colegio-glamour': {
    sourceLabel: 'Colégio do Glamour',
    byLevel: [
      { level: 3, spells: ['Enfeitiçar Pessoa', 'Reflexos'] },
      { level: 6, spells: ['Comando'] },
    ],
  },

  // === Artífice (EFA) ===
  'efa-alquimista': {
    sourceLabel: 'Alquimista (EFA)',
    byLevel: [
      { level: 3, spells: ['Palavra Curativa', 'Raio Nauseante'] },
      { level: 5, spells: ['Esfera Flamejante', 'Flecha Ácida de Melf'] },
      { level: 9, spells: ['Forma Gasosa', 'Palavra Curativa em Massa'] },
      { level: 13, spells: ['Proteção Contra a Morte', 'Esfera Vitriólica'] },
      { level: 17, spells: ['Névoa Mortal', 'Reviver os Mortos'] },
    ],
  },
  'efa-armeiro': {
    sourceLabel: 'Armeiro (EFA)',
    byLevel: [
      { level: 3, spells: ['Mísseis Mágicos', 'Onda Trovejante'] },
      { level: 5, spells: ['Reflexos', 'Despedaçar'] },
      { level: 9, spells: ['Padrão Hipnótico', 'Relâmpago'] },
      { level: 13, spells: ['Escudo Ardente', 'Invisibilidade Maior'] },
      { level: 17, spells: ['Criar Passagem', 'Muralha de Energia'] },
    ],
  },
  'efa-artilheiro': {
    sourceLabel: 'Artilheiro (EFA)',
    byLevel: [
      { level: 3, spells: ['Escudo Arcano', 'Onda Trovejante'] },
      { level: 5, spells: ['Raio Ardente', 'Despedaçar'] },
      { level: 9, spells: ['Bola de Fogo', 'Muralha de Vento'] },
      { level: 13, spells: ['Tempestade Glacial', 'Muralha de Fogo'] },
      { level: 17, spells: ['Cone de Frio', 'Muralha de Energia'] },
    ],
  },
  'efa-ferreiro-batalha': {
    sourceLabel: 'Ferreiro de Batalha (EFA)',
    byLevel: [
      { level: 3, spells: ['Heroísmo', 'Escudo Arcano'] },
      { level: 5, spells: ['Destruição Radiante', 'Vínculo de Proteção'] },
      { level: 9, spells: ['Aura de Vitalidade', 'Invocar Saraivada'] },
      { level: 13, spells: ['Aura de Pureza', 'Escudo Ardente'] },
      { level: 17, spells: ['Destruição Banidora', 'Curar Ferimentos em Massa'] },
    ],
  },
  'efa-cartografo': {
    sourceLabel: 'Cartógrafo (EFA)',
    byLevel: [
      { level: 3, spells: ['Fogo das Fadas', 'Raio Guia', 'Palavra Curativa'] },
      { level: 5, spells: ['Localizar Objeto', 'Espinho Mental'] },
      { level: 9, spells: ['Convocar Relâmpagos', 'Clarividência'] },
      { level: 13, spells: ['Banimento', 'Localizar Criatura'] },
      { level: 17, spells: ['Vidência', 'Círculo de Teleporte'] },
    ],
  },

  // === Clérigo (XGE / TCE) ===
  'xge-dominio-forja': {
    sourceLabel: 'Domínio da Forja (XGE)',
    byLevel: [
      { level: 3, spells: ['Identificar', 'Destruição Cauterizante', 'Esquentar Metal', 'Arma Mágica'] },
      { level: 5, spells: ['Arma Elemental', 'Proteção Contra Energia'] },
      { level: 7, spells: ['Fabricar', 'Muralha de Fogo'] },
      { level: 9, spells: ['Animar Objetos', 'Criação'] },
    ],
  },
  'xge-dominio-sepultura': {
    sourceLabel: 'Domínio da Sepultura (XGE)',
    byLevel: [
      { level: 3, spells: ['Acudir os Moribundos', 'Perdição', 'Vitalidade Vazia', 'Repouso Tranquilo', 'Raio do Enfraquecimento'] },
      { level: 5, spells: ['Revivificar', 'Toque Vampírico'] },
      { level: 7, spells: ['Malogro', 'Proteção Contra a Morte'] },
      { level: 9, spells: ['Cúpula Antivida', 'Reviver os Mortos'] },
    ],
  },
  'tce-dominio-ordem': {
    sourceLabel: 'Domínio da Ordem (TCE)',
    byLevel: [
      { level: 3, spells: ['Comando', 'Heroísmo', 'Imobilizar Pessoa', 'Zona da Verdade'] },
      { level: 5, spells: ['Palavra Curativa em Massa', 'Lentidão'] },
      { level: 7, spells: ['Compulsão', 'Localizar Criatura'] },
      { level: 9, spells: ['Comunhão', 'Dominar Pessoa'] },
    ],
  },
  'tce-dominio-paz': {
    sourceLabel: 'Domínio da Paz (TCE)',
    byLevel: [
      { level: 3, spells: ['Heroísmo', 'Santuário', 'Auxílio', 'Vínculo de Proteção'] },
      { level: 5, spells: ['Sinal de Esperança', 'Remeter'] },
      { level: 7, spells: ['Aura de Pureza', 'Esfera Resiliente de Otiluke'] },
      { level: 9, spells: ['Restauração Maior', 'Ligação Telepática de Rary'] },
    ],
  },
  'tce-dominio-crepusculo': {
    sourceLabel: 'Domínio do Crepúsculo (TCE)',
    byLevel: [
      { level: 3, spells: ['Fogo das Fadas', 'Sono', 'Raio Lunar', 'Ver o Invisível'] },
      { level: 5, spells: ['Aura de Vitalidade', 'Pequeno Refúgio de Leomund'] },
      { level: 7, spells: ['Aura de Vida', 'Invisibilidade Maior'] },
      { level: 9, spells: ['Círculo de Poder', 'Despistar'] },
    ],
  },

  // === Druida (TCE) ===
  'tce-circulo-esporos': {
    sourceLabel: 'Círculo dos Esporos (TCE)',
    byLevel: [
      { level: 3, spells: ['Toque Necrótico', 'Cegueira/Surdez', 'Repouso Tranquilo'] },
      { level: 5, spells: ['Animar Mortos', 'Forma Gasosa'] },
      { level: 7, spells: ['Malogro', 'Confusão'] },
      { level: 9, spells: ['Névoa Mortal', 'Contágio'] },
    ],
  },
  'tce-circulo-fogo-selvagem': {
    sourceLabel: 'Círculo do Fogo Selvagem (TCE)',
    byLevel: [
      { level: 3, spells: ['Mãos Flamejantes', 'Curar Ferimentos', 'Esfera Flamejante', 'Raio Ardente'] },
      { level: 5, spells: ['Crescimento de Plantas', 'Revivificar'] },
      { level: 7, spells: ['Aura de Vida', 'Escudo Ardente'] },
      { level: 9, spells: ['Coluna de Chamas', 'Curar Ferimentos em Massa'] },
    ],
  },

  // === Paladino (SCAG / XGE / TCE) ===
  'scag-juramento-coroa': {
    sourceLabel: 'Juramento da Coroa (SCAG)',
    byLevel: [
      { level: 3, spells: ['Comando', 'Duelo Compelido'] },
      { level: 5, spells: ['Vínculo de Proteção', 'Zona da Verdade'] },
      { level: 9, spells: ['Aura de Vitalidade', 'Guardiões Espirituais'] },
      { level: 13, spells: ['Banimento', 'Defensor da Fé'] },
      { level: 17, spells: ['Círculo de Poder', 'Missão'] },
    ],
  },
  'xge-juramento-conquista': {
    sourceLabel: 'Juramento da Conquista (XGE)',
    byLevel: [
      { level: 3, spells: ['Armadura de Agathys', 'Comando'] },
      { level: 5, spells: ['Imobilizar Pessoa', 'Arma Espiritual'] },
      { level: 9, spells: ['Rogar Maldição', 'Medo'] },
      { level: 13, spells: ['Dominar Fera', 'Pele-Rocha'] },
      { level: 17, spells: ['Névoa Mortal', 'Dominar Pessoa'] },
    ],
  },
  'xge-juramento-redencao': {
    sourceLabel: 'Juramento da Redenção (XGE)',
    byLevel: [
      { level: 3, spells: ['Santuário', 'Sono'] },
      { level: 5, spells: ['Acalmar Emoções', 'Imobilizar Pessoa'] },
      { level: 9, spells: ['Contramagia', 'Padrão Hipnótico'] },
      { level: 13, spells: ['Esfera Resiliente de Otiluke', 'Pele-Rocha'] },
      { level: 17, spells: ['Imobilizar Monstro', 'Muralha de Energia'] },
    ],
  },
  'tce-juramento-sentinelas': {
    sourceLabel: 'Juramento das Sentinelas (TCE)',
    byLevel: [
      { level: 3, spells: ['Alarme', 'Detectar Magia'] },
      { level: 5, spells: ['Raio Lunar', 'Ver o Invisível'] },
      { level: 9, spells: ['Contramagia', 'Indetectável'] },
      { level: 13, spells: ['Aura de Pureza', 'Banimento'] },
      { level: 17, spells: ['Imobilizar Monstro', 'Vidência'] },
    ],
  },

  // === Guardião (XGE / TCE) ===
  'xge-andarilho-horizonte': {
    sourceLabel: 'Andarilho do Horizonte (XGE)',
    byLevel: [
      { level: 3, spells: ['Proteção Contra o Bem e o Mal'] },
      { level: 5, spells: ['Passo Nebuloso'] },
      { level: 9, spells: ['Celeridade'] },
      { level: 13, spells: ['Banimento'] },
      { level: 17, spells: ['Círculo de Teleporte'] },
    ],
  },
  'xge-matador-monstros': {
    sourceLabel: 'Matador de Monstros (XGE)',
    byLevel: [
      { level: 3, spells: ['Proteção Contra o Bem e o Mal'] },
      { level: 5, spells: ['Zona da Verdade'] },
      { level: 9, spells: ['Círculo Mágico'] },
      { level: 13, spells: ['Banimento'] },
      { level: 17, spells: ['Imobilizar Monstro'] },
    ],
  },
  'tce-guardiao-enxame': {
    sourceLabel: 'Guardião do Enxame (TCE)',
    byLevel: [
      { level: 3, spells: ['Mãos Mágicas', 'Fogo das Fadas'] },
      { level: 5, spells: ['Teia'] },
      { level: 9, spells: ['Forma Gasosa'] },
      { level: 13, spells: ['Olho Arcano'] },
      { level: 17, spells: ['Praga de Insetos'] },
    ],
  },

  // === Feiticeiro (XGE) ===
  'xge-magia-sombras': {
    sourceLabel: 'Magia das Sombras (XGE)',
    byLevel: [
      { level: 3, spells: ['Escuridão'] },
    ],
  },

  // === Bruxo (SCAG / TCE) ===
  'scag-imortal': {
    sourceLabel: 'O Imortal (SCAG)',
    byLevel: [
      { level: 3, spells: ['Acudir os Moribundos'] },
    ],
  },
  'tce-insondavel': {
    sourceLabel: 'O Insondável (TCE)',
    byLevel: [
      { level: 10, spells: ['Tentáculos Negros de Evard'] },
    ],
  },
  'xge-lamina-amaldicoada': {
    sourceLabel: 'Lâmina Amaldiçoada (XGE)',
    byLevel: [
      { level: 3, spells: ['Escudo Arcano', 'Destruição Colérica', 'Turvar', 'Destruição Radiante'] },
      { level: 5, spells: ['Piscar', 'Arma Elemental'] },
      { level: 7, spells: ['Assassino Fantasmagórico', 'Destruição Atordoante'] },
      { level: 9, spells: ['Destruição Banidora', 'Cone de Frio'] },
    ],
  },

  // === D&D Unleashed: Elementos e Além (D&DU) ===
  'dndu-dominio-montanha': {
    sourceLabel: 'Domínio da Montanha (D&DU)',
    byLevel: [
      { level: 3, spells: ['Tremor de Terra', 'Escudo da Fé', 'Prender à Terra', 'Escalada de Aranha'] },
      { level: 5, spells: ['Mesclar-se às Rochas', 'Caminhar no Tremor'] },
      { level: 7, spells: ['Moldar Rochas', 'Pele-Rocha'] },
      { level: 9, spells: ['Criar Passagem', 'Muralha de Pedra'] },
    ],
  },
  'dndu-dominio-mar': {
    sourceLabel: 'Domínio do Mar (D&DU)',
    byLevel: [
      { level: 3, spells: ['Moldar Água', 'Jato d’Água', 'Criar ou Destruir Água', 'Névoa Obscurecente', 'Mergulhar', 'Afogar'] },
      { level: 5, spells: ['Onda de Maré', 'Respirar na Água'] },
      { level: 7, spells: ['Controlar Água', 'Esfera Aquosa'] },
      { level: 9, spells: ['Voragem', 'Água em Ácido'] },
    ],
  },
  'dndu-dominio-viagem': {
    sourceLabel: 'Domínio da Viagem (D&DU)',
    byLevel: [
      { level: 3, spells: ['Mensagem', 'Compreender Idiomas', 'Passos Largos', 'Localizar Objeto', 'Passo Nebuloso'] },
      { level: 5, spells: ['Voo', 'Celeridade'] },
      { level: 7, spells: ['Movimentação Livre', 'Localizar Criatura'] },
      { level: 9, spells: ['Passo Distante', 'Planar'] },
    ],
  },
  'dndu-dominio-inverno': {
    sourceLabel: 'Domínio do Inverno (D&DU)',
    byLevel: [
      { level: 3, spells: ['Armadura de Agathys', 'Faca de Gelo', 'Imobilizar Pessoa', 'Escultura de Gelo'] },
      { level: 5, spells: ['Frente Fria', 'Nevasca'] },
      { level: 7, spells: ['Armadura de Geada', 'Tempestade Glacial'] },
      { level: 9, spells: ['Cone de Frio', 'Imobilizar Monstro'] },
    ],
  },
  'dndu-circulo-sementes': {
    sourceLabel: 'Círculo das Sementes (D&DU)',
    byLevel: [
      { level: 3, spells: ['Chicote de Espinhos', 'Pele-Casca', 'Crescer Espinhos'] },
      { level: 5, spells: ['Crescimento de Plantas', 'Revivificar'] },
      { level: 7, spells: ['Aura de Vida', 'Brotos de Paliçada'] },
      { level: 9, spells: ['Girassol Solar', 'Passo Arbóreo'] },
    ],
  },
  'dndu-circulo-tempestades': {
    sourceLabel: 'Círculo das Tempestades (D&DU)',
    byLevel: [
      { level: 3, spells: ['Toque Chocante', 'Lufada de Vento', 'Descarga de Dor'] },
      { level: 5, spells: ['Voo', 'Relâmpago'] },
      { level: 7, spells: ['Ciclone', 'Esfera de Tempestade'] },
      { level: 9, spells: ['Dedos de Relâmpago', 'Planar'] },
    ],
  },
  'dndu-juramento-dinamismo': {
    sourceLabel: 'Juramento do Dinamismo (D&DU)',
    byLevel: [
      { level: 3, spells: ['Faísca Súbita de Radic', 'Onda Trovejante'] },
      { level: 5, spells: ['Destruição Radiante', 'Descarga de Dor'] },
      { level: 9, spells: ['Flecha Relâmpago', 'Relâmpago'] },
      { level: 13, spells: ['Clarão Sagrado', 'Radiação Nauseante'] },
      { level: 17, spells: ['Onda Destrutiva', 'Dedos de Relâmpago'] },
    ],
  },
  'dndu-juramento-purificacao': {
    sourceLabel: 'Juramento da Purificação (D&DU)',
    byLevel: [
      { level: 3, spells: ['Mãos Flamejantes', 'Destruição Cauterizante'] },
      { level: 5, spells: ['Chama Contínua', 'Esquentar Metal'] },
      { level: 9, spells: ['Luz do Dia', 'Meteoros Diminutos de Melf'] },
      { level: 13, spells: ['Escudo Ardente', 'Muralha de Fogo'] },
      { level: 17, spells: ['Coluna de Chamas', 'Restauração Maior'] },
    ],
  },
  'dndu-afinidade-cosmica': {
    sourceLabel: 'Afinidade Cósmica (D&DU)',
    byLevel: [
      { level: 3, spells: ['Luz', 'Raio Guia', 'Raio Lunar'] },
      { level: 5, spells: ['Luz do Dia'] },
      { level: 7, spells: ['Clarão Sagrado'] },
      { level: 9, spells: ['Aurora'] },
    ],
  },
  'dndu-dedo-verde': {
    sourceLabel: 'Dedo Verde (D&DU)',
    byLevel: [
      { level: 3, spells: ['Emaranhar', 'Escudo de Folhas', 'Pele-Casca', 'Crescer Espinhos'] },
      { level: 5, spells: ['Crescimento de Plantas', 'Falar com Plantas'] },
      { level: 7, spells: ['Vinha Agarradora', 'Brotos de Paliçada'] },
      { level: 9, spells: ['Despertar', 'Passo Arbóreo'] },
    ],
  },
  'dndu-o-dragao': {
    sourceLabel: 'O Dragão (D&DU)',
    byLevel: [
      { level: 3, spells: ['Orbe Cromático', 'Sopro de Dragão'] },
      { level: 5, spells: ['Proteção Contra Energia'] },
      { level: 7, spells: ['Pele-Rocha'] },
      { level: 9, spells: ['Mão de Bigby'] },
    ],
  },

  // === Forgotten Realms: Heroes of Faerûn (FR 25) ===
  'fr25-colegio-lua': {
    sourceLabel: 'Colégio da Lua (FR 25)',
    byLevel: [
      { level: 6, spells: ['Raio Lunar'] },
    ],
  },
  'fr25-dominio-conhecimento': {
    sourceLabel: 'Domínio do Conhecimento (FR 25)',
    byLevel: [
      { level: 3, spells: ['Comando', 'Compreender Idiomas', 'Detectar Magia', 'Detectar Pensamentos', 'Identificar', 'Espinho Mental'] },
      { level: 5, spells: ['Dissipar Magia', 'Indetectável', 'Línguas'] },
      { level: 7, spells: ['Olho Arcano', 'Banimento', 'Confusão'] },
      { level: 9, spells: ['Lendas e Histórias', 'Vidência', 'Estática Sináptica'] },
    ],
  },
  'fr25-juramento-genios-nobres': {
    sourceLabel: 'Juramento dos Gênios Nobres (FR 25)',
    byLevel: [
      { level: 3, spells: ['Orbe Cromático', 'Elementalismo', 'Destruição Estrondosa'] },
      { level: 5, spells: ['Reflexos', 'Força Espectral'] },
      { level: 9, spells: ['Voo', 'Forma Gasosa'] },
      { level: 13, spells: ['Invocar Elementais Menores', 'Invocar Elemental'] },
      { level: 17, spells: ['Destruição Banidora', 'Contato Extraplanar'] },
    ],
  },
  'fr25-andarilho-inverno': {
    sourceLabel: 'Andarilho do Inverno (FR 25)',
    byLevel: [
      { level: 3, spells: ['Faca de Gelo'] },
      { level: 5, spells: ['Imobilizar Pessoa'] },
      { level: 9, spells: ['Remover Maldição'] },
      { level: 13, spells: ['Tempestade Glacial'] },
      { level: 17, spells: ['Cone de Frio'] },
    ],
  },
  'fr25-feiticaria-fogo-magico': {
    sourceLabel: 'Feitiçaria de Fogo Mágico (FR 25)',
    byLevel: [
      { level: 3, spells: ['Curar Ferimentos', 'Raio Guia', 'Restauração Menor', 'Raio Ardente'] },
      { level: 5, spells: ['Aura de Vitalidade', 'Dissipar Magia'] },
      { level: 6, spells: ['Contramagia'] },
      { level: 7, spells: ['Escudo Ardente', 'Muralha de Fogo'] },
      { level: 9, spells: ['Restauração Maior', 'Coluna de Chamas'] },
    ],
  },
};

export interface ResolvedAutoSpell {
  spell: Spell;
  sourceLabel: string;
}

/**
 * Retorna todas as magias concedidas automaticamente por características de classe
 * (ex.: Inimigo Favorito do Guardião, Paladino Fiel), espécies sem linhagem (Aasimar: Luz)
 * e subclasses (Feitiçaria Dracônica, Domínios de Clérigo, Círculos de Druida, Juramentos, Patronos etc.)
 * que já estão desbloqueadas no nível atual do personagem.
 */
export function getAutoGrantedClassAndSubclassSpells(
  character: Character,
  catalog: Spell[]
): ResolvedAutoSpell[] {
  const grants: AutoSpellGrant[] = [];
  const entries = getEffectiveClassEntries(character);

  // Espécie Aasimar garante o truque Luz mesmo sem linhagem selecionada
  if (character.speciesId === 'aasimar') {
    grants.push({
      level: 1,
      name: 'Luz',
      sourceLabel: 'Aasimar · Portador da Luz',
    });
  }
  if (character.speciesId === 'vgtm-firbolg') {
    grants.push(
      { level: 1, name: 'Detectar Magia', sourceLabel: 'Firbolg · Magia Firbolg' },
      { level: 1, name: 'Disfarçar-se', sourceLabel: 'Firbolg · Magia Firbolg' }
    );
  }
  if (character.speciesId === 'vgtm-tritao') {
    grants.push({ level: 1, name: 'Névoa Obscurecente', sourceLabel: 'Tritão · Controlar Ar e Água' });
    if (character.level >= 3) {
      grants.push({ level: 3, name: 'Lufada de Vento', sourceLabel: 'Tritão · Controlar Ar e Água' });
    }
    if (character.level >= 5) {
      grants.push({ level: 5, name: 'Muralha de Água', sourceLabel: 'Tritão · Controlar Ar e Água' });
    }
  }
  if (character.speciesId === 'dndu-genasi') {
    grants.push({ level: 1, name: 'Detectar Magia', sourceLabel: 'Genasi · Sintonia Elemental' });
  }

  for (const entry of entries) {
    // Guardião: Inimigo Favorito (Nv. 1+)
    if (entry.classId === 'guardiao' && entry.level >= 1) {
      grants.push({
        level: 1,
        name: 'Marca do Predador',
        sourceLabel: 'Inimigo Favorito',
      });
    }

    // Paladino: Paladino Fiel (Nv. 5+) — Convocar Montaria sempre preparada (1× grátis/Descanso Longo)
    if (entry.classId === 'paladino' && entry.level >= 5) {
      grants.push({
        level: 5,
        name: 'Convocar Montaria',
        sourceLabel: 'Paladino Fiel',
      });
    }

    // Druida: Círculo da Terra — escolha diária após Descanso Longo (pré-definido em Árido)
    if (entry.subclassId === 'circulo-da-terra') {
      const terrainId = character.landTerrain ?? 'arido';
      const terrain = LAND_TERRAINS.find((t) => t.id === terrainId) ?? LAND_TERRAINS[0];
      for (const row of terrain.byLevel) {
        if (entry.level >= row.level) {
          for (const spellName of row.spells) {
            grants.push({
              level: row.level,
              name: spellName,
              sourceLabel: `Círculo da Terra · ${terrain.label}`,
            });
          }
        }
      }
    }

    // Dinâmicas por escolha de subclasse (Alma Divina, Gênio, Magia Elemental, Inverno, Guardião do Fogo, Marinheiro)
    if (entry.subclassId === 'xge-alma-divina' && entry.level >= 3) {
      const aff = character.featureChoices?.['feiticeiro_alma_divina_afinidade']?.[0];
      const mapAff: Record<string, string> = {
        bem: 'Curar Ferimentos',
        mal: 'Infligir Ferimentos',
        ordem: 'Bênção',
        caos: 'Perdição',
        neutralidade: 'Proteção Contra o Bem e o Mal',
      };
      if (aff && mapAff[aff]) {
        grants.push({ level: 3, name: mapAff[aff], sourceLabel: `Alma Divina · ${aff}` });
      }
    }
    if (entry.subclassId === 'tce-genio' && entry.level >= 3) {
      const genie = character.featureChoices?.['bruxo_genio_patrono']?.[0];
      const genieTables: Record<string, { level: number; spells: string[] }[]> = {
        dao: [
          { level: 3, spells: ['Santuário', 'Crescer Espinhos'] },
          { level: 5, spells: ['Mesclar-se às Rochas'] },
          { level: 7, spells: ['Moldar Rochas'] },
          { level: 9, spells: ['Muralha de Pedra'] },
        ],
        djinni: [
          { level: 3, spells: ['Onda Trovejante', 'Lufada de Vento'] },
          { level: 5, spells: ['Muralha de Vento'] },
          { level: 7, spells: ['Invisibilidade Maior'] },
          { level: 9, spells: ['Aparência'] },
        ],
        efreeti: [
          { level: 3, spells: ['Mãos Flamejantes', 'Raio Ardente'] },
          { level: 5, spells: ['Bola de Fogo'] },
          { level: 7, spells: ['Escudo Ardente'] },
          { level: 9, spells: ['Coluna de Chamas'] },
        ],
        marid: [
          { level: 3, spells: ['Névoa Obscurecente', 'Turvar'] },
          { level: 5, spells: ['Nevasca'] },
          { level: 7, spells: ['Controlar Água'] },
          { level: 9, spells: ['Cone de Frio'] },
        ],
      };
      grants.push({ level: 3, name: 'Detectar o Bem e o Mal', sourceLabel: 'O Gênio (TCE)' });
      if (entry.level >= 5) grants.push({ level: 5, name: 'Força Espectral', sourceLabel: 'O Gênio (TCE)' });
      if (entry.level >= 7) grants.push({ level: 7, name: 'Criação', sourceLabel: 'O Gênio (TCE)' });
      if (entry.level >= 9) grants.push({ level: 9, name: 'Desejo', sourceLabel: 'O Gênio (TCE)' });
      if (genie && genieTables[genie]) {
        for (const row of genieTables[genie]) {
          if (entry.level >= row.level) {
            for (const spName of row.spells) {
              grants.push({ level: row.level, name: spName, sourceLabel: `O Gênio · ${genie}` });
            }
          }
        }
      }
    }
    if (entry.subclassId === 'dndu-dominio-inverno' && entry.level >= 3) {
      const cantrip = character.featureChoices?.['clerigo_inverno_truque']?.[0];
      if (cantrip) grants.push({ level: 3, name: cantrip, sourceLabel: 'Domínio do Inverno' });
    }
    if (entry.subclassId === 'dndu-magia-elemental' && entry.level >= 3) {
      const spec = character.featureChoices?.['feiticeiro_elemental_especialidade']?.[0];
      const elemTables: Record<string, { level: number; spells: string[] }[]> = {
        ar: [
          { level: 3, spells: ['Onda Trovejante', 'Lufada de Vento'] },
          { level: 5, spells: ['Voo'] },
          { level: 7, spells: ['Ciclone'] },
          { level: 9, spells: ['Controlar Ventos'] },
        ],
        terra: [
          { level: 3, spells: ['Escudo da Fé', 'Espigão de Terra'] },
          { level: 5, spells: ['Petrificar'] },
          { level: 7, spells: ['Moldar Rochas'] },
          { level: 9, spells: ['Muralha de Pedra'] },
        ],
        fogo: [
          { level: 3, spells: ['Repreensão Infernal', 'Esquentar Metal'] },
          { level: 5, spells: ['Bola de Fogo'] },
          { level: 7, spells: ['Muralha de Fogo'] },
          { level: 9, spells: ['Imolação'] },
        ],
        agua: [
          { level: 3, spells: ['Criar ou Destruir Água', 'Afogar'] },
          { level: 5, spells: ['Onda de Maré'] },
          { level: 7, spells: ['Controlar Água'] },
          { level: 9, spells: ['Voragem'] },
        ],
      };
      if (spec && elemTables[spec]) {
        for (const row of elemTables[spec]) {
          if (entry.level >= row.level) {
            for (const spName of row.spells) {
              grants.push({ level: row.level, name: spName, sourceLabel: `Magia Elemental · ${spec}` });
            }
          }
        }
      }
      const cantripMap: Record<string, string> = {
        'controlar-chamas': 'Controlar Chamas',
        lufada: 'Lufada',
        'moldar-terra': 'Moldar Terra',
        'moldar-agua': 'Moldar Água',
      };
      for (const cid of character.featureChoices?.['feiticeiro_elemental_maestria'] ?? []) {
        if (cantripMap[cid]) {
          grants.push({ level: 6, name: cantripMap[cid], sourceLabel: 'Maestria Elemental' });
        }
      }
      if (entry.level >= 14) {
        grants.push(
          { level: 14, name: 'Invocar Elementais Menores', sourceLabel: 'Emissário Primordial' },
          { level: 14, name: 'Invocar Elemental', sourceLabel: 'Emissário Primordial' }
        );
      }
    }
    if (entry.subclassId === 'dndu-guardiao-fogo') {
      const s3 = character.featureChoices?.['guardiao_fogo_magia_3']?.[0];
      if (entry.level >= 3 && s3) grants.push({ level: 3, name: s3, sourceLabel: 'Guardião do Fogo' });
      if (entry.level >= 5) grants.push({ level: 5, name: 'Pirotecnia', sourceLabel: 'Guardião do Fogo' });
      const s9 = character.featureChoices?.['guardiao_fogo_magia_9']?.[0];
      if (entry.level >= 9 && s9) grants.push({ level: 9, name: s9, sourceLabel: 'Guardião do Fogo' });
      if (entry.level >= 13) grants.push({ level: 13, name: 'Escudo Ardente', sourceLabel: 'Guardião do Fogo' });
      const s17 = character.featureChoices?.['guardiao_fogo_magia_17']?.[0];
      if (entry.level >= 17 && s17) grants.push({ level: 17, name: s17, sourceLabel: 'Guardião do Fogo' });
    }
    if (entry.subclassId === 'dndu-marinheiro') {
      const s3 = character.featureChoices?.['guardiao_marinheiro_magia_3']?.[0];
      if (entry.level >= 3 && s3) grants.push({ level: 3, name: s3, sourceLabel: 'Marinheiro' });
      if (entry.level >= 5) grants.push({ level: 5, name: 'Afogar', sourceLabel: 'Marinheiro' });
      const s9 = character.featureChoices?.['guardiao_marinheiro_magia_9']?.[0];
      if (entry.level >= 9 && s9) grants.push({ level: 9, name: s9, sourceLabel: 'Marinheiro' });
      if (entry.level >= 13) grants.push({ level: 13, name: 'Controlar Água', sourceLabel: 'Marinheiro' });
      const s17 = character.featureChoices?.['guardiao_marinheiro_magia_17']?.[0];
      if (entry.level >= 17 && s17) grants.push({ level: 17, name: s17, sourceLabel: 'Marinheiro' });
    }

    // Subclasses com tabela de magias sempre preparadas
    if (entry.subclassId) {
      const subTable = SUBCLASS_ALWAYS_PREPARED_SPELLS[entry.subclassId];
      if (subTable) {
        for (const row of subTable.byLevel) {
          if (entry.level >= row.level) {
            for (const spellName of row.spells) {
              grants.push({
                level: row.level,
                name: spellName,
                sourceLabel: subTable.sourceLabel,
              });
            }
          }
        }
      }
    }
  }

  // Talentos com magias assinatura (EFA Marcas do Dragão, XGE, FR 2025)
  for (const sel of character.featSelections ?? []) {
    if (sel.isAsi || !sel.featId) continue;
    const fSpec = FEAT_AUTO_SPELLS[sel.featId];
    if (!fSpec) continue;
    for (const sp of fSpec.spells) {
      grants.push({
        level: sp.level,
        name: sp.name,
        sourceLabel: fSpec.label,
      });
    }
  }

  // Deduplica por spell.id preservando ordem de nível
  const seenIds = new Set<string>();
  const resolved: ResolvedAutoSpell[] = [];
  for (const g of grants) {
    const sp = catalog.find((s) => s.name.toLowerCase() === g.name.toLowerCase());
    if (!sp || seenIds.has(sp.id)) continue;
    seenIds.add(sp.id);
    resolved.push({ spell: sp, sourceLabel: g.sourceLabel });
  }

  return resolved.sort(
    (a, b) => a.spell.level - b.spell.level || a.spell.name.localeCompare(b.spell.name, 'pt-BR')
  );
}
