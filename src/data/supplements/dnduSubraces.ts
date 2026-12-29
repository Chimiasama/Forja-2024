import { Species, SpeciesLineage } from '../../types/dnd2024';

/**
 * 3 conjuntos de sub-raças extras (8 linhagens injetadas em Anão, Elfo e Pequenino)
 * + espécie Genasi com 4 linhagens (12 linhagens D&DU no total) de D&D Unleashed: The Elements and Beyond.
 * Tradução integral para PT-BR, com medidas em metros.
 */
export const DNDU_EXTRA_LINEAGES: Record<string, SpeciesLineage[]> = {
  anao: [
    {
      id: 'dndu-anao-brasas',
      name: 'Anão das Brasas',
      source: 'dndu-eab',
      description:
        'Ligado ao fogo e à terra: Híbrido Elemental (Fogo), Resistência Ígnea, Corpo Aquecido (dano Ígneo = BP ao agarrar) e deslocamento 9 m.',
      overrideSpeedFeet: 30,
      extraTraits: [
        'Híbrido Elemental: Dois tipos de criatura — Humanoide (Anão) e Elemental (Fogo).',
        'Resistência Ígnea: Resistência a dano Ígneo.',
        'Corpo Aquecido: Quando uma criatura iniciar o turno agarrando você ou sendo agarrada por você, pode causar dano Ígneo igual ao seu Bônus de Proficiência (1×/Descanso Curto ou Longo).',
        'Pés Quentes: Seu deslocamento base aumenta para 9 m.',
      ],
    },
    {
      id: 'dndu-anao-pedra',
      name: 'Anão de Pedra',
      source: 'dndu-eab',
      description:
        'Feito de pedra viva: Híbrido Elemental (Terra), CA natural 13 + DES, imunidade a veneno/Envenenado e petrificação, sem sangue.',
      extraTraits: [
        'Híbrido Elemental: Dois tipos de criatura — Humanoide (Anão) e Elemental (Terra).',
        'Corpo de Pedra: Sem armadura, sua CA é 13 + modificador de Destreza (escudos se aplicam normalmente).',
        'Metabolismo Terroso: Imunidade a dano Venenoso e condição Envenenado; não possui sangue; não pode ser Petrificado; Vantagem em salvaguardas contra doenças.',
      ],
    },
    {
      id: 'dndu-anao-tundra',
      name: 'Anão da Tundra',
      source: 'dndu-eab',
      description:
        'Forjado nos ermos gelados: Resistência Gélida, Conhecimento do Gelo e ignora terreno difícil de neve ou gelo.',
      extraTraits: [
        'Resistência Gélida: Resistência a dano Gélido.',
        'Conhecimento do Gelo: Seu traço de pedra aplica-se também a esculturas de gelo.',
        'Caminhante da Neve: Move-se por terreno difícil de gelo ou neve sem gastar deslocamento extra e tem Vantagem em salvaguardas contra perigos de solo congelado (como cair Caído).',
      ],
    },
  ],
  elfo: [
    {
      id: 'dndu-elfo-luminoso',
      name: 'Elfo Luminoso',
      source: 'dndu-eab',
      description:
        'Imbuído de luz celestial: escolhe 1 truque luminoso (Luzes Dançantes, Luz ou Taumaturgia), Resistência Radiante e Híbrido Celestial.',
      extraTraits: [
        'Magia Antiga: Aprende um truque à escolha entre Luzes Dançantes, Luz ou Taumaturgia (Carisma).',
        'Povo Luminoso: Resistência a dano Radiante e Vantagem em salvaguardas contra ficar Cego por efeitos de luz ou dano Radiante.',
        'Híbrido Celestial: Dois tipos de criatura — Celestial e Humanoide (Elfo).',
      ],
    },
    {
      id: 'dndu-elfo-verde',
      name: 'Elfo Verde',
      source: 'dndu-eab',
      description:
        'Parte viva da floresta: comunica-se com plantas, truque Cuidar de Plantas, ignora terreno vegetal, Fotossíntese e Híbrido Planta.',
      extraTraits: [
        'Emissário Arbóreo: Comunica-se de forma limitada com plantas (elas entendem você) e tem Vantagem em testes de Carisma para influenciá-las.',
        'Cultivador: Aprende o truque Cuidar de Plantas (Carisma) e move-se por terreno difícil de plantas/fungos sem gastar deslocamento extra.',
        'Fotossíntese: Alimenta-se pelo dia passando 1 hora sob luz solar e água limpa.',
        'Híbrido Planta: Dois tipos de criatura — Humanoide (Elfo) e Planta.',
      ],
    },
    {
      id: 'dndu-elfo-dedal',
      name: 'Elfo Dedal',
      source: 'dndu-eab',
      description:
        'Elfo minúsculo e ágil: escalada 6 m, salto dobrado, Furtividade + 1 Ferramenta de Artesão, Fuga Ágil e Corpo Frágil.',
      overrideSpeedFeet: 25,
      extraTraits: [
        'Agilidade Insetoide: Deslocamento de Escalada de 6 m e distância de salto dobrada.',
        'Artesão Oculto: Proficiência em Furtividade e em uma Ferramenta de Artesão à escolha.',
        'Fuga Ágil: Pode realizar Desengajar ou Esconder como Ação Bônus em cada turno.',
        'Tamanho Reduzido e Corpo Frágil: Miúdo (15–25 cm), deslocamento base 7,5 m; não empunha armas Pesadas, Desvantagem em testes de Força e metade do dano físico (Contundente, Perfurante, Cortante) em ataques com arma.',
      ],
    },
  ],
  halfling: [
    {
      id: 'dndu-halfling-selva',
      name: 'Pequenino da Selva',
      source: 'dndu-eab',
      description:
        'Caçador arbóreo: escalada 9 m, proficiência com zarabatana, rede, lança e chicote, adaptado a climas quentes.',
      extraTraits: [
        'Braquiador: Deslocamento de Escalada de 9 m.',
        'Treino de Caçador: Proficiência com zarabatana, rede, lança e chicote.',
        'Resiliência Tropical: Naturalmente adaptado a climas quentes.',
      ],
    },
    {
      id: 'dndu-halfling-rio',
      name: 'Pequenino do Rio',
      source: 'dndu-eab',
      description:
        'Navegador fluvial: natação 9 m, prende a respiração pelo dobro do tempo, veículos aquáticos e treino com lança, rede e tridente.',
      extraTraits: [
        'Treino de Pescador: Proficiência com lança de montaria, rede, lança e tridente.',
        'Viajante do Rio: Proficiência com veículos aquáticos e Vantagem em testes para forragear ou navegar perto de água natural.',
        'Nascido na Água: Deslocamento de Natação de 9 m e prende a respiração pelo dobro do tempo normal.',
      ],
    },
  ],
};

/**
 * Genasi (D&DU) — nova entrada de espécie com as 4 linhagens duais (Cinzas, Gelo, Lodo e Tempestade)
 * e as revisões elementais opcionais de Ar e Terra.
 */
export const DNDU_GENASI_SPECIES: Species = {
  id: 'dndu-genasi',
  name: 'Genasi',
  source: 'dndu-eab',
  sourceStatus: 'doc',
  creatureType: 'Humanoide',
  baseSpeed: 30,
  sizes: ['Médio'],
  heightNote: 'Médio (aprox. 1,5–1,95 m, variando conforme a linhagem elemental).',
  summary:
    'Descendentes dos gênios ligados a elementos duais — Cinzas (fogo/terra), Gelo (ar/água), Lodo (terra/água) e Tempestade (ar/fogo) — usando Constituição como atributo de conjuração.',
  traits: [
    {
      id: 'gen-resiliencia',
      level: 1,
      name: 'Robustez Elemental (Revisão D&DU)',
      description:
        'Você aguenta o dobro do tempo sem comida ou água antes de sofrer Exaustão, conclui um Descanso Longo em 6 horas e tem Vantagem em salvaguardas contra doenças e efeitos de calor ou frio extremo.',
    },
    {
      id: 'gen-sentido',
      level: 1,
      name: 'Sentido Elemental',
      description:
        'Você pode conjurar Detectar Magia 1×/Descanso Longo usando Constituição como atributo de conjuração.',
    },
    {
      id: 'gen-hibrido',
      level: 1,
      name: 'Híbrido Elemental',
      description:
        'Você possui dois tipos de criatura — Humanoide e Elemental (subtipo conforme sua linhagem).',
    },
  ],
  lineages: [
    {
      id: 'dndu-genasi-cinzas',
      name: 'Genasi das Cinzas',
      source: 'dndu-eab',
      description:
        'Fogo e terra: Resistência Ígnea e Necrótica, truque Controlar Chamas (apagar/moldar) e Névoa Obscurecente (1×/Descanso Longo, CON).',
      spellsByLevel: [
        { level: 1, name: 'Controlar Chamas' },
        { level: 1, name: 'Névoa Obscurecente' },
      ],
      extraTraits: [
        'Resistência das Cinzas: Resistência a dano Ígneo e Necrótico.',
        'Despertar as Cinzas: Conhece Controlar Chamas (apenas extinguir chamas e formas simples) e conjura Névoa Obscurecente 1×/Descanso Longo (Constituição).',
      ],
    },
    {
      id: 'dndu-genasi-gelo',
      name: 'Genasi do Gelo',
      source: 'dndu-eab',
      description:
        'Ar e água: adaptado a climas quentes, Resistência Gélida (imune a lentidão por frio) e Armadura de Agathys / Escultura de Gelo / Nevasca (CON).',
      spellsByLevel: [
        { level: 1, name: 'Armadura de Agathys' },
        { level: 3, name: 'Escultura de Gelo' },
        { level: 5, name: 'Nevasca' },
      ],
      extraTraits: [
        'Sempre Frio: Naturalmente adaptado a climas quentes.',
        'Resiliência Gélida: Resistência a dano Gélido e seu deslocamento não pode ser reduzido por efeitos de dano Gélido (salvo condições que zeram deslocamento).',
        'Invocação do Gelo: Conjura Armadura de Agathys (nv. 1), Escultura de Gelo (nv. 3) e Nevasca (nv. 5) 1×/Descanso Longo cada (Constituição).',
      ],
    },
    {
      id: 'dndu-genasi-lodo',
      name: 'Genasi do Lodo',
      source: 'dndu-eab',
      description:
        'Terra e água: Resistência Ácida e Venenosa, truque Selvageria Primal (ou Espirro Ácido) e Vantagem para escapar de agarrões e frestas.',
      spellsByLevel: [
        { level: 1, name: 'Selvageria Primal' },
      ],
      extraTraits: [
        'Resistência Alquímica: Resistência a dano Ácido e Venenoso.',
        'Toque Cáustico: Conhece o truque Selvageria Primal ou Espirro Ácido (Constituição).',
        'Lodoso: Vantagem em testes para escapar de Agarrado, Contido ou espremer-se em espaço apertado, sem gastar deslocamento extra ao se espremer.',
      ],
    },
    {
      id: 'dndu-genasi-tempestade',
      name: 'Genasi da Tempestade',
      source: 'dndu-eab',
      description:
        'Ar e fogo: Resistência Elétrica e Trovejante, truque Toque Chocante, Centelha Súbita de Radic (nv. 3) e Lufada de Vento (nv. 5, CON).',
      spellsByLevel: [
        { level: 1, name: 'Toque Chocante' },
        { level: 3, name: 'Centelha Súbita de Radic' },
        { level: 5, name: 'Lufada de Vento' },
      ],
      extraTraits: [
        'Resistência da Tempestade: Resistência a dano Elétrico e Trovejante.',
        'Chamar a Tempestade: Conhece Toque Chocante; conjura Centelha Súbita de Radic (nv. 3) e Lufada de Vento (nv. 5) 1×/Descanso Longo cada (Constituição).',
      ],
    },
  ],
};
