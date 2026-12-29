import { AbilityKey, Character, Feat } from '../types/dnd2024';
import type { CharacterResource } from './resources';
import { getEffectiveClassEntries } from './multiclass';
import { COMPENDIUM } from '../data';

export interface FeatPrerequisiteRule {
  speciesIds?: string[];
  speciesLabel?: string;
  requiredFeatIds?: string[];
  requiredFeatLabel?: string;
  requiresAnyOfFeatIds?: string[];
}

/**
 * Pré-requisitos estruturados de espécie, talento prévio e facção para talentos
 * de suplementos/legado (XGE raciais, EFA Marcas do Dragão Maiores, FR 2025).
 */
export const FEAT_PREREQUISITES: Record<string, FeatPrerequisiteRule> = {
  // === XGE — Talentos Raciais ===
  'xge-sorte-abundante': { speciesIds: ['pequenino'], speciesLabel: 'Pequenino' },
  'xge-agilidade-atarracada': { speciesIds: ['anao', 'pequenino', 'gnomo'], speciesLabel: 'Anão, Pequenino ou Gnomo' },
  'xge-fortitude-ana': { speciesIds: ['anao'], speciesLabel: 'Anão' },
  'xge-temor-draconico': { speciesIds: ['draconato'], speciesLabel: 'Draconato' },
  'xge-couro-draconico': { speciesIds: ['draconato'], speciesLabel: 'Draconato' },
  'xge-alta-magia-drow': { speciesIds: ['elfo'], speciesLabel: 'Elfo (Drow)' },
  'xge-precisao-elfica': { speciesIds: ['elfo', 'efa-khoravar'], speciesLabel: 'Elfo ou Khoravar' },
  'xge-magia-elfo-silvestre': { speciesIds: ['elfo'], speciesLabel: 'Elfo (Silvestre)' },
  'xge-teleporte-feerico': { speciesIds: ['elfo'], speciesLabel: 'Elfo (Alto Elfo)' },
  'xge-desvanecer': { speciesIds: ['gnomo'], speciesLabel: 'Gnomo' },
  'xge-chamas-flegetonte': { speciesIds: ['tiferino'], speciesLabel: 'Tiferino' },
  'xge-constituicao-infernal': { speciesIds: ['tiferino'], speciesLabel: 'Tiferino' },
  'xge-furia-orc': { speciesIds: ['orc'], speciesLabel: 'Orc' },
  'xge-prodigio': { speciesIds: ['humano', 'efa-khoravar'], speciesLabel: 'Humano ou Khoravar' },
  'xge-segunda-chance': { speciesIds: ['pequenino'], speciesLabel: 'Pequenino' },

  // === EFA — Marcas do Dragão Maiores exigem a Marca correspondente ===
  'efa-marca-maior-aberrante': { requiredFeatIds: ['efa-marca-aberrante'], requiredFeatLabel: 'Marca do Dragão Aberrante' },
  'efa-marca-maior-deteccao': { requiredFeatIds: ['efa-marca-deteccao'], requiredFeatLabel: 'Marca da Detecção' },
  'efa-marca-maior-encontrar': { requiredFeatIds: ['efa-marca-encontrar'], requiredFeatLabel: 'Marca de Encontrar' },
  'efa-marca-maior-manejo': { requiredFeatIds: ['efa-marca-manejo'], requiredFeatLabel: 'Marca do Manejo' },
  'efa-marca-maior-cura': { requiredFeatIds: ['efa-marca-cura'], requiredFeatLabel: 'Marca da Cura' },
  'efa-marca-maior-hospitalidade': { requiredFeatIds: ['efa-marca-hospitalidade'], requiredFeatLabel: 'Marca da Hospitalidade' },
  'efa-marca-maior-criacao': { requiredFeatIds: ['efa-marca-criacao'], requiredFeatLabel: 'Marca da Criação' },
  'efa-marca-maior-passagem': { requiredFeatIds: ['efa-marca-passagem'], requiredFeatLabel: 'Marca da Passagem' },
  'efa-marca-maior-escrita': { requiredFeatIds: ['efa-marca-escrita'], requiredFeatLabel: 'Marca da Escrita' },
  'efa-marca-maior-sentinela': { requiredFeatIds: ['efa-marca-sentinela'], requiredFeatLabel: 'Marca da Sentinela' },
  'efa-marca-maior-sombra': { requiredFeatIds: ['efa-marca-sombra'], requiredFeatLabel: 'Marca da Sombra' },
  'efa-marca-maior-tempestade': { requiredFeatIds: ['efa-marca-tempestade'], requiredFeatLabel: 'Marca da Tempestade' },
  'efa-marca-maior-protecao': { requiredFeatIds: ['efa-marca-protecao'], requiredFeatLabel: 'Marca da Proteção' },
  'efa-marca-potente': {
    requiresAnyOfFeatIds: [
      'efa-marca-aberrante',
      'efa-marca-deteccao',
      'efa-marca-encontrar',
      'efa-marca-manejo',
      'efa-marca-cura',
      'efa-marca-hospitalidade',
      'efa-marca-criacao',
      'efa-marca-passagem',
      'efa-marca-escrita',
      'efa-marca-sentinela',
      'efa-marca-sombra',
      'efa-marca-tempestade',
      'efa-marca-protecao',
    ],
    requiredFeatLabel: 'qualquer talento Marca do Dragão',
  },

  // === FR 2025 — Facções exigem o talento de Origem correspondente ===
  'fr25-magia-enclave': { requiredFeatIds: ['fr25-novico-enclave-esmeralda'], requiredFeatLabel: 'Noviço do Enclave Esmeralda' },
  'fr25-trabalho-equipe-harpista': { requiredFeatIds: ['fr25-agente-harpista'], requiredFeatLabel: 'Agente Harpista' },
  'fr25-resolucao-senhorial': { requiredFeatIds: ['fr25-agente-alianca-lordes'], requiredFeatLabel: 'Agente da Aliança dos Lordes' },
  'fr25-comandante-dragao-purpura': { requiredFeatIds: ['fr25-recruta-dragao-purpura'], requiredFeatLabel: 'Recruta do Dragão Púrpura' },
  'fr25-adepto-fogo-magico': { requiredFeatIds: ['fr25-faisca-fogo-magico'], requiredFeatLabel: 'Faísca de Fogo Mágico' },
  'fr25-resiliencia-ordem': { requiredFeatIds: ['fr25-novico-manopla'], requiredFeatLabel: 'Noviço da Manopla' },
  'fr25-taticas-zhentarim': { requiredFeatIds: ['fr25-rufiao-zhentarim'], requiredFeatLabel: 'Rufião Zhentarim' },
};

export interface FeatMechanicalEffects {
  resistances: string[];
  extraLanguages: string[];
  extraTools: string[];
  extraArmorTraining: string[];
  extraWeaponProficiencies: string[];
  extraNaturalAcFormulas: { base: number; label: string }[];
  extraAcBonuses: { value: number; label: string }[];
  bonusSpeedFeet: number;
  bonusDarkvisionFeet: number;
  extraInitiativeBonuses: { ability?: AbilityKey; usePb?: boolean; flat?: number; label: string }[];
  extraSorceryPoints: number;
  extraWeaponMasteries: number;
}

const DAMAGE_TYPE_LABELS: Record<string, string> = {
  acido: 'Ácido',
  gelido: 'Gélido',
  igneo: 'Ígneo',
  eletrico: 'Elétrico',
  trovejante: 'Trovejante',
  radiante: 'Radiante',
  necrotico: 'Necrótico',
  psiquico: 'Psíquico',
  venenoso: 'Venenoso',
  energia: 'Energia',
};

export function getDamageTypeLabel(id?: string): string | undefined {
  if (!id) return undefined;
  return DAMAGE_TYPE_LABELS[id.toLowerCase()] ?? id;
}

/**
 * Calcula modificadores passivos e efeitos vindos dos talentos ativos
 * (e suas escolhas em `character.featureChoices`).
 */
export function getFeatMechanicalEffects(
  character: Character,
  activeFeats: Feat[]
): FeatMechanicalEffects {
  const effects: FeatMechanicalEffects = {
    resistances: [],
    extraLanguages: [],
    extraTools: [],
    extraArmorTraining: [],
    extraWeaponProficiencies: [],
    extraNaturalAcFormulas: [],
    extraAcBonuses: [],
    bonusSpeedFeet: 0,
    bonusDarkvisionFeet: 0,
    extraInitiativeBonuses: [],
    extraSorceryPoints: 0,
    extraWeaponMasteries: 0,
  };

  const featIds = new Set(activeFeats.map((f) => f.id));
  const choices = character.featureChoices ?? {};
  const addRes = (label?: string) => {
    if (label && !effects.resistances.includes(label)) effects.resistances.push(label);
  };
  const addLang = (lang?: string) => {
    if (lang && !effects.extraLanguages.includes(lang)) effects.extraLanguages.push(lang);
  };

  // PHB 2024
  if (featIds.has('velocista') || featIds.has('atleta')) {
    if (featIds.has('velocista')) effects.bonusSpeedFeet += 10;
  }
  if (featIds.has('dadiva-da-velocidade')) {
    effects.bonusSpeedFeet += 30;
  }
  if (featIds.has('mestre-das-armas')) {
    effects.extraWeaponMasteries += 1;
  }
  if (featIds.has('dadiva-da-resistencia-a-energia')) {
    const picked = choices['talento_resistencia_energia'] ?? [];
    for (const p of picked.slice(0, 2)) {
      addRes(getDamageTypeLabel(p));
    }
  }
  if (featIds.has('dadiva-do-espirito-da-noite')) {
    effects.bonusDarkvisionFeet = Math.max(effects.bonusDarkvisionFeet, 60);
  }
  if (featIds.has('treinamento-com-armas-marciais')) {
    effects.extraWeaponProficiencies.push('Armas Marciais');
  }

  // Legado XGE / TCE
  if (featIds.has('tce-adepto-metamagia')) {
    effects.extraSorceryPoints += 2;
  }
  if (featIds.has('xge-couro-draconico')) {
    effects.extraNaturalAcFormulas.push({ base: 13, label: 'Couro Dracônico (XGE)' });
  }
  if (featIds.has('xge-constituicao-infernal')) {
    addRes('Gélido');
    addRes('Venenoso');
  }
  if (featIds.has('xge-teleporte-feerico')) {
    addLang('Silvestre');
  }
  if (featIds.has('xge-prodigio')) {
    for (const l of choices['talento_prodigio_idioma'] ?? []) addLang(l);
  }
  if (featIds.has('tce-iniciado-artifice')) {
    for (const t of choices['talento_artifice_ferramenta'] ?? []) effects.extraTools.push(t);
  }
  if (featIds.has('xge-agilidade-atarracada')) {
    effects.bonusSpeedFeet += 5;
  }

  // EFA — Marcas do Dragão
  if (featIds.has('efa-marca-escrita') || featIds.has('efa-marca-maior-escrita')) {
    addLang('Gnômico');
  }
  if (featIds.has('efa-marca-tempestade')) {
    addRes('Elétrico');
  }
  if (featIds.has('efa-marca-passagem')) {
    effects.bonusSpeedFeet += 5;
  }
  if (featIds.has('efa-marca-hospitalidade')) {
    effects.extraTools.push('Utensílios de Cozinheiro');
  }
  if (featIds.has('efa-marca-criacao')) {
    effects.extraTools.push('Ferramentas de Artesão (Marca da Criação)');
  }
  if (featIds.has('efa-marca-protecao')) {
    effects.extraTools.push('Ferramentas de Ladrão');
  }

  // FR 2025
  if (featIds.has('fr25-iniciado-culto-dragao')) {
    addLang('Dracônico');
  }
  if (featIds.has('fr25-cicatrizado-dragao')) {
    const picked = choices['talento_cicatrizado_dragao']?.[0];
    addRes(getDamageTypeLabel(picked));
  }
  if (featIds.has('fr25-adepto-fogo-magico')) {
    addRes('Ígneo');
  }
  if (featIds.has('fr25-dadiva-tempestade-furiosa')) {
    addRes('Elétrico');
    addRes('Trovejante');
  }
  if (featIds.has('fr25-dadiva-maestria-venenos')) {
    addRes('Venenoso');
  }
  if (featIds.has('fr25-dadiva-radiancia-eximia')) {
    addRes('Radiante');
  }
  if (featIds.has('fr25-dadiva-bebedor-almas')) {
    addRes('Necrótico');
  }

  // D&DU
  if (featIds.has('dndu-resiliencia-celestial')) {
    addRes('Radiante');
    addRes('Necrótico');
  }
  if (featIds.has('dndu-escuridao-profundezas')) {
    addRes('Gélido');
    effects.bonusDarkvisionFeet = Math.max(effects.bonusDarkvisionFeet, 120);
  }
  if (featIds.has('dndu-piromante')) {
    addRes('Ígneo');
  }
  if (featIds.has('dndu-elementalista')) {
    const picked = choices['talento_dndu_elementalista']?.[0];
    addRes(getDamageTypeLabel(picked));
  }

  // AU 2026
  if (featIds.has('au-resistente-magias')) {
    addRes('Dano de Magias (AU)');
  }
  if (featIds.has('au-familiar-belico')) {
    effects.extraAcBonuses.push({ value: 1, label: 'Familiar Bélico' });
  }

  return effects;
}

/**
 * Mapeamento declarativo de magias concedidas por talentos de suplementos/legado/homebrew
 * (complementa `spellAccess.ts` e `autoSpells.ts`).
 */
export const FEAT_AUTO_SPELLS: Record<string, { label: string; spells: { level: number; name: string }[] }> = {
  // XGE / TCE
  'xge-alta-magia-drow': {
    label: 'Alta Magia Drow (XGE)',
    spells: [
      { level: 1, name: 'Detectar Magia' },
      { level: 1, name: 'Levitação' },
      { level: 1, name: 'Dissipar Magia' },
    ],
  },
  'xge-teleporte-feerico': {
    label: 'Teleporte Feérico (XGE)',
    spells: [{ level: 1, name: 'Passo Nebuloso' }],
  },
  'xge-magia-elfo-silvestre': {
    label: 'Magia do Elfo Silvestre (XGE)',
    spells: [
      { level: 1, name: 'Passos Largos' },
      { level: 1, name: 'Passo Sem Rastro' },
    ],
  },

  // EFA — Marcas do Dragão (magia assinatura garantida)
  'efa-marca-deteccao': {
    label: 'Marca da Detecção',
    spells: [{ level: 1, name: 'Detectar Magia' }],
  },
  'efa-marca-encontrar': {
    label: 'Marca de Encontrar',
    spells: [{ level: 1, name: 'Marca do Predador' }],
  },
  'efa-marca-cura': {
    label: 'Marca da Cura',
    spells: [{ level: 1, name: 'Curar Ferimentos' }],
  },
  'efa-marca-hospitalidade': {
    label: 'Marca da Hospitalidade',
    spells: [{ level: 1, name: 'Purificar Alimentos e Bebidas' }],
  },
  'efa-marca-criacao': {
    label: 'Marca da Criação',
    spells: [{ level: 1, name: 'Reparar' }],
  },
  'efa-marca-passagem': {
    label: 'Marca da Passagem',
    spells: [{ level: 1, name: 'Passo Nebuloso' }],
  },
  'efa-marca-escrita': {
    label: 'Marca da Escrita',
    spells: [{ level: 1, name: 'Mensagem' }],
  },
  'efa-marca-sentinela': {
    label: 'Marca da Sentinela',
    spells: [{ level: 1, name: 'Escudo Arcano' }],
  },
  'efa-marca-sombra': {
    label: 'Marca da Sombra',
    spells: [{ level: 1, name: 'Ilusão Menor' }],
  },
  'efa-marca-tempestade': {
    label: 'Marca da Tempestade',
    spells: [{ level: 1, name: 'Lufada' }],
  },
  'efa-marca-protecao': {
    label: 'Marca da Proteção',
    spells: [{ level: 1, name: 'Alarme' }],
  },

  // FR 2025
  'fr25-conjurador-frio': {
    label: 'Conjurador do Frio (FR 25)',
    spells: [{ level: 1, name: 'Raio de Gelo' }],
  },
  'fr25-faisca-fogo-magico': {
    label: 'Faísca de Fogo Mágico (FR 25)',
    spells: [{ level: 1, name: 'Chama Sagrada' }],
  },
};

/**
 * Gera pools de recursos recuperáveis para talentos (PHB 2024 + Suplementos + Legado + D&DU).
 * Complementa `talento-sortudo` já existente em `resources.ts`.
 */
export function computeExtraFeatResources(
  character: Character,
  activeFeats: Feat[],
  pb: number
): CharacterResource[] {
  const list: CharacterResource[] = [];
  const has = (id: string) => activeFeats.some((f) => f.id === id);
  const lvl = character.level;
  const entries = getEffectiveClassEntries(character);
  const isSpellcaster = entries.some((e) => e.level >= 1);

  if (has('chef')) {
    list.push({
      id: 'talento-chef-guloseimas',
      label: 'Guloseimas do Chef',
      group: 'talento',
      max: pb,
      recover: 'longo',
      recoverLabel: 'Descanso Longo',
      note: `Prepare ${pb} guloseimas (1 Ação Bônus: +${pb} PV temp).`,
    });
  }
  if (has('envenenador')) {
    list.push({
      id: 'talento-envenenador-doses',
      label: 'Doses de Veneno Potente',
      group: 'talento',
      max: pb,
      recover: 'longo',
      recoverLabel: 'Descanso Longo',
      note: 'Aplique como Ação Bônus; ignora resistência a Veneno.',
    });
  }
  if (has('lider-inspirador')) {
    list.push({
      id: 'talento-lider-inspirador',
      label: 'Líder Inspirador',
      group: 'talento',
      max: 1,
      recover: 'curto',
      recoverLabel: 'Descanso Curto/Longo',
      note: `Até 6 aliados ganham ${lvl} + mod. SAB/CAR em PV temporários.`,
    });
  }
  if (has('exterminador-de-conjuradores')) {
    list.push({
      id: 'talento-exterminador-sg',
      label: 'Mente Protegida (Exterminador)',
      group: 'talento',
      max: 1,
      recover: 'curto',
      recoverLabel: 'Descanso Curto/Longo',
      note: 'Transforma uma falha em SG de INT, SAB ou CAR em sucesso.',
    });
  }
  if (has('conjurador-ritualista') && isSpellcaster) {
    list.push({
      id: 'talento-ritualista-rapido',
      label: 'Ritual Rápido',
      group: 'talento',
      max: 1,
      recover: 'longo',
      recoverLabel: 'Descanso Longo',
      note: 'Conjura 1 magia ritual preparada com tempo normal sem gastar espaço.',
    });
  }
  if (has('tocado-pelas-fadas')) {
    list.push({
      id: 'talento-tocado-fadas',
      label: 'Tocado pelas Fadas (Passo Nebuloso + Magia)',
      group: 'talento',
      max: 1,
      recover: 'longo',
      recoverLabel: 'Descanso Longo',
      note: '1 conjuração gratuita de cada magia concedida pelo talento.',
    });
  }
  if (has('tocado-pela-sombra')) {
    list.push({
      id: 'talento-tocado-sombra',
      label: 'Tocado pela Sombra (Invisibilidade + Magia)',
      group: 'talento',
      max: 1,
      recover: 'longo',
      recoverLabel: 'Descanso Longo',
      note: '1 conjuração gratuita de cada magia concedida pelo talento.',
    });
  }
  if (has('dadiva-da-recuperacao')) {
    list.push({
      id: 'talento-dadiva-recuperacao',
      label: 'Dádiva da Recuperação (10d10 PV)',
      group: 'talento',
      max: 1,
      recover: 'longo',
      recoverLabel: 'Descanso Longo',
      note: 'Reserva de 10d10 para recuperar PV com Ação Bônus (divisível).',
    });
  }
  if (has('dadiva-do-destino')) {
    list.push({
      id: 'talento-dadiva-destino',
      label: 'Dádiva do Destino (±2d4)',
      group: 'talento',
      max: 1,
      recover: 'curto',
      recoverLabel: 'Iniciativa / Descanso Curto',
      note: 'Soma ou subtrai 2d4 em um Teste de D20 de criatura a até 18 m.',
    });
  }
  if (has('dadiva-da-viagem-dimensional')) {
    list.push({
      id: 'talento-dadiva-viagem',
      label: 'Teleporte Imediato (9 m)',
      group: 'talento',
      max: 1,
      recover: 'longo',
      recoverLabel: 'Por Ataque / Magia',
      note: 'Teleporta-se até 9 m após usar ação Atacar ou Usar Magia.',
    });
  }
  if (has('tce-adepto-metamagia')) {
    list.push({
      id: 'talento-adepto-metamagia-pf',
      label: 'Pontos de Feitiçaria (Adepto)',
      group: 'talento',
      max: 2,
      recover: 'longo',
      recoverLabel: 'Descanso Longo',
      note: 'Pool dedicado de 2 PF para suas Metamagias (soma-se ao Feiticeiro).',
    });
  }
  if (has('tce-iniciado-artifice')) {
    list.push({
      id: 'talento-iniciado-artifice-magia',
      label: 'Magia de Iniciado em Artífice',
      group: 'talento',
      max: 1,
      recover: 'longo',
      recoverLabel: 'Descanso Longo',
      note: '1 conjuração gratuita da magia de 1º círculo escolhida.',
    });
  }
  if (has('xge-alta-magia-drow')) {
    list.push({
      id: 'talento-alta-magia-drow',
      label: 'Alta Magia Drow (Levitação / Dissipar)',
      group: 'talento',
      max: 1,
      recover: 'longo',
      recoverLabel: 'Descanso Longo',
      note: '1 conjuração gratuita de Levitação e 1 de Dissipar Magia por DL.',
    });
  }
  if (has('xge-teleporte-feerico')) {
    list.push({
      id: 'talento-teleporte-feerico',
      label: 'Passo Nebuloso (Teleporte Feérico)',
      group: 'talento',
      max: 1,
      recover: 'curto',
      recoverLabel: 'Descanso Curto/Longo',
      note: '1 conjuração gratuita de Passo Nebuloso.',
    });
  }
  if (has('xge-furia-orc')) {
    list.push({
      id: 'talento-furia-orc',
      label: 'Fúria Órquica (+1 dado de dano)',
      group: 'talento',
      max: 1,
      recover: 'curto',
      recoverLabel: 'Descanso Curto/Longo',
      note: 'Soma 1 dado de dano extra no ataque ou ataca como Reação ao cair a 0 PV.',
    });
  }
  if (has('xge-segunda-chance')) {
    list.push({
      id: 'talento-segunda-chance',
      label: 'Segunda Chance (Forçar Rerrolagem)',
      group: 'talento',
      max: 1,
      recover: 'curto',
      recoverLabel: 'Iniciativa / Descanso Curto',
      note: 'Reação para obrigar atacante a rerrolar acerto contra você.',
    });
  }

  // Marcas do Dragão (EFA) — pool de uso gratuito diário
  for (const f of activeFeats) {
    if (f.id.startsWith('efa-marca-') && !f.id.startsWith('efa-marca-maior-') && f.id !== 'efa-marca-potente') {
      list.push({
        id: `talento-${f.id}`,
        label: f.name,
        group: 'talento',
        max: 1,
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        note: '1 conjuração gratuita da magia assinatura da Marca por Descanso Longo.',
      });
    } else if (f.id.startsWith('efa-marca-maior-')) {
      list.push({
        id: `talento-${f.id}`,
        label: f.name,
        group: 'talento',
        max: 1,
        recover: 'curto',
        recoverLabel: 'Descanso Curto/Longo',
        note: 'Recurso aprimorado da Marca do Dragão Maior.',
      });
    }
  }

  // FR 2025 / AU 2026 / D&DU pools genéricos para talentos com recarga declarada
  const autoPoolIds = [
    'fr25-iniciado-culto-dragao',
    'fr25-recruta-dragao-purpura',
    'fr25-faisca-fogo-magico',
    'fr25-magia-enclave',
    'fr25-trapaceiro-feerico',
    'fr25-magia-genios',
    'fr25-resolucao-senhorial',
    'fr25-tocado-mythal',
    'fr25-comandante-dragao-purpura',
    'fr25-taticas-zhentarim',
    'fr25-dadiva-favor-fortuna',
    'au-conhecedor-magia',
    'au-resistente-magias',
    'au-subterfugio-arcano',
    'au-dadiva-poder-irruptivo',
    'au-dadiva-maestria-escola',
    'dndu-escuridao-profundezas',
    'dndu-magia-driades',
    'dndu-combatente-agil',
    'dndu-talento-pixie',
  ];
  for (const id of autoPoolIds) {
    const feat = activeFeats.find((f) => f.id === id);
    if (!feat) continue;
    list.push({
      id: `talento-${feat.id}`,
      label: feat.name,
      group: 'talento',
      max: 1,
      recover: 'longo',
      recoverLabel: 'Descanso Longo',
      note: 'Usos ativos do talento (ajuste ou marque ao usar na mesa).',
    });
  }

  return list;
}

export const ALL_DAMAGE_TYPE_OPTIONS = [
  { id: 'acido', label: 'Ácido' },
  { id: 'gelido', label: 'Gélido' },
  { id: 'igneo', label: 'Ígneo' },
  { id: 'eletrico', label: 'Elétrico' },
  { id: 'trovejante', label: 'Trovejante' },
  { id: 'radiante', label: 'Radiante' },
  { id: 'necrotico', label: 'Necrótico' },
  { id: 'psiquico', label: 'Psíquico' },
  { id: 'venenoso', label: 'Venenoso' },
  { id: 'energia', label: 'Energia' },
];

export const ELEMENTAL_DAMAGE_TYPE_OPTIONS = ALL_DAMAGE_TYPE_OPTIONS.slice(0, 5);

export const ARTIFICER_WILDCARD_IDS = new Set([
  'item-magico-comum',
  'item-maravilhoso-incomum',
  'item-maravilhoso-raro',
]);

export interface ActiveArtificerItemEffects {
  acBonuses: { value: number; label: string }[];
  saveBonus: number;
  saveLabel?: string;
  weaponBonus: number;
  unarmedBonus: number;
  resistances: string[];
  notes: string[];
}

/**
 * Calcula os bônus numéricos e resistências dos projetos de *Replicar Item Mágico*
 * que estão marcados como **ativos** (`artifice_itens_ativos`).
 */
export function getActiveArtificerItemEffects(character: Character): ActiveArtificerItemEffects {
  const out: ActiveArtificerItemEffects = {
    acBonuses: [],
    saveBonus: 0,
    weaponBonus: 0,
    unarmedBonus: 0,
    resistances: [],
    notes: [],
  };
  const artEntry = getEffectiveClassEntries(character).find((e) => e.classId === 'artifice');
  if (!artEntry || artEntry.level < 2) return out;
  const activeIds = character.featureChoices?.['artifice_itens_ativos'] ?? [];
  if (activeIds.length === 0) return out;
  const details = character.artificeItemDetails ?? {};

  const has = (id: string) => activeIds.includes(id);

  // CA (escudos / armaduras replicadas)
  if (has('escudo-mais-2') && character.hasShield) {
    out.acBonuses.push({ value: 2, label: 'Escudo +2 (Replicar)' });
  } else if (has('escudo-mais-1') && character.hasShield) {
    out.acBonuses.push({ value: 1, label: 'Escudo +1 (Replicar)' });
  } else if (has('escudo-repulsao') && character.hasShield) {
    out.acBonuses.push({ value: 1, label: 'Escudo da Repulsão (Replicar)' });
  }

  if (character.equippedArmorId) {
    if (has('armadura-mais-2')) {
      out.acBonuses.push({ value: 2, label: 'Armadura +2 (Replicar)' });
    } else if (has('armadura-mais-1')) {
      out.acBonuses.push({ value: 1, label: 'Armadura +1 (Replicar)' });
    } else if (has('cota-elfica')) {
      out.acBonuses.push({ value: 1, label: 'Cota Élfica (Replicar)' });
    }
  }

  if (has('anel-protecao')) {
    out.acBonuses.push({ value: 1, label: 'Anel de Proteção' });
    out.saveBonus += 1;
    out.saveLabel = 'Anel de Proteção (+1)';
  }

  // Armas e ataques desarmados (aplica o maior bônus ativo)
  if (has('arma-mais-2')) {
    out.weaponBonus = Math.max(out.weaponBonus, 2);
  }
  if (has('arma-mais-1') || has('tiro-repetido') || has('arma-retornavel') || has('arma-deslumbrante')) {
    out.weaponBonus = Math.max(out.weaponBonus, 1);
  }
  if (has('faixas-poder-desarmado-2')) {
    out.unarmedBonus = Math.max(out.unarmedBonus, 2);
  } else if (has('faixas-poder-desarmado-1')) {
    out.unarmedBonus = Math.max(out.unarmedBonus, 1);
  }

  // Armadura de Resistência (com escolha de tipo de dano)
  if (has('armadura-resistencia')) {
    const dt = details['armadura-resistencia']?.damageType;
    if (dt) {
      const lbl = getDamageTypeLabel(dt);
      if (lbl && !out.resistances.includes(lbl)) out.resistances.push(lbl);
    } else {
      out.notes.push('Armadura de Resistência ativa: escolha o tipo de dano.');
    }
  }

  return out;
}

export interface FeatChoiceDef {
  key: string;
  featId: string;
  label: string;
  swapRule: 'fixed' | 'level' | 'rest_long';
  swapNote: string;
  maxCount: number;
  options: { id: string; label: string }[];
}

/**
 * Escolhas internas de talentos específicos que podem ser ajustadas diretamente
 * na ficha ou no painel unificado de trocas (Descanso Longo / Subida de Nível / Fixa).
 */
export function getActiveFeatChoiceDefs(
  character: Character,
  activeFeats: Feat[]
): FeatChoiceDef[] {
  const defs: FeatChoiceDef[] = [];
  const has = (id: string) => activeFeats.some((f) => f.id === id);

  if (has('adepto-elemental')) {
    defs.push({
      key: 'talento_adepto_elemental',
      featId: 'adepto-elemental',
      label: 'Adepto Elemental — Tipo de Dano',
      swapRule: 'fixed',
      swapNote: 'Fixo (pode repetir o talento para outro elemento)',
      maxCount: 1,
      options: ELEMENTAL_DAMAGE_TYPE_OPTIONS,
    });
  }
  if (has('dadiva-da-resistencia-a-energia')) {
    defs.push({
      key: 'talento_resistencia_energia',
      featId: 'dadiva-da-resistencia-a-energia',
      label: 'Dádiva da Resistência a Energia (2 tipos)',
      swapRule: 'rest_long',
      swapNote: 'Trocável em Descanso Longo',
      maxCount: 2,
      options: ALL_DAMAGE_TYPE_OPTIONS,
    });
  }
  if (has('mestre-das-armas')) {
    defs.push({
      key: 'talento_mestre_armas',
      featId: 'mestre-das-armas',
      label: 'Mestre das Armas — Maestria Extra',
      swapRule: 'rest_long',
      swapNote: 'Trocável em Descanso Longo',
      maxCount: 1,
      options: COMPENDIUM.weapons.map((w) => ({ id: w.id, label: `${w.name} (${w.mastery})` })),
    });
  }
  if (has('tce-adepto-mistico')) {
    defs.push({
      key: 'talento_adepto_mistico_invocacao',
      featId: 'tce-adepto-mistico',
      label: 'Adepto Místico — Invocação Mística',
      swapRule: 'level',
      swapNote: 'Trocável ao ganhar nível',
      maxCount: 1,
      options: COMPENDIUM.invocacoes.map((inv) => ({ id: inv.id, label: inv.name })),
    });
  }
  if (has('tce-iniciado-combate')) {
    defs.push({
      key: 'talento_iniciado_combate_estilo',
      featId: 'tce-iniciado-combate',
      label: 'Iniciado em Combate — Estilo de Luta',
      swapRule: 'level',
      swapNote: 'Trocável ao ganhar nível / ASI',
      maxCount: 1,
      options: COMPENDIUM.feats
        .filter((f) => f.category === 'Estilo de Luta')
        .map((f) => ({ id: f.id, label: f.name })),
    });
  }
  if (has('tce-iniciado-artifice')) {
    defs.push({
      key: 'talento_artifice_ferramenta',
      featId: 'tce-iniciado-artifice',
      label: 'Iniciado em Artífice — Ferramenta de Artesão',
      swapRule: 'fixed',
      swapNote: 'Escolha fixa',
      maxCount: 1,
      options: COMPENDIUM.gearCatalog
        .filter((g) => g.category === 'Ferramenta')
        .map((g) => ({ id: g.name, label: g.name })),
    });
  }
  if (has('fr25-cicatrizado-dragao')) {
    defs.push({
      key: 'talento_cicatrizado_dragao',
      featId: 'fr25-cicatrizado-dragao',
      label: 'Cicatrizado pelo Dragão — Resistência',
      swapRule: 'fixed',
      swapNote: 'Escolha fixa',
      maxCount: 1,
      options: ELEMENTAL_DAMAGE_TYPE_OPTIONS,
    });
  }
  if (has('fr25-magia-genios')) {
    defs.push({
      key: 'talento_magia_genios',
      featId: 'fr25-magia-genios',
      label: 'Magia dos Gênios — Linhagem/Elemento',
      swapRule: 'fixed',
      swapNote: 'Escolha fixa',
      maxCount: 1,
      options: [
        { id: 'dao', label: 'Dao (Terra · Concussão)' },
        { id: 'djinni', label: 'Djinni (Ar · Trovejante)' },
        { id: 'efreeti', label: 'Efreeti (Fogo · Ígneo)' },
        { id: 'marid', label: 'Marid (Água · Gélido)' },
      ],
    });
  }
  if (has('dndu-elementalista')) {
    defs.push({
      key: 'talento_dndu_elementalista',
      featId: 'dndu-elementalista',
      label: 'Elementalista — Elemento',
      swapRule: 'fixed',
      swapNote: 'Escolha fixa',
      maxCount: 1,
      options: ELEMENTAL_DAMAGE_TYPE_OPTIONS,
    });
  }
  if (has('xge-prodigio')) {
    defs.push({
      key: 'talento_prodigio_idioma',
      featId: 'xge-prodigio',
      label: 'Prodígio — Idioma Adicional',
      swapRule: 'fixed',
      swapNote: 'Escolha fixa',
      maxCount: 1,
      options: COMPENDIUM.languages.map((l) => ({ id: l, label: l })),
    });
  }
  if (has('au-dadiva-maestria-escola')) {
    defs.push({
      key: 'talento_maestria_escola',
      featId: 'au-dadiva-maestria-escola',
      label: 'Dádiva da Maestria de Escola',
      swapRule: 'fixed',
      swapNote: 'Escolha fixa',
      maxCount: 1,
      options: (COMPENDIUM.spellRules.schools as unknown as string[]).map((sc) => ({
        id: sc,
        label: sc,
      })),
    });
  }
  // Evita warning de unused caso character venha a ser filtrado no futuro
  void character;
  return defs;
}
