import { Character, ComputedCharacter } from '../types/dnd2024';
import { getEffectiveClassEntries } from './multiclass';

export type ResourceRecovery = 'curto' | 'longo' | 'curto_parcial' | 'manual' | 'passivo';

export type ResourceActionKind =
  | 'heal_roll'
  | 'roll_dmg'
  | 'roll_die'
  | 'temp_hp'
  | 'pool_heal'
  | 'restore_pact'
  | 'arcane_recovery'
  | 'monk_metabolism';

export interface CharacterResource {
  id: string;
  label: string;
  group: 'classe' | 'especie' | 'talento';
  max: number; // 0 para recursos passivos/escaláveis sem limite de usos
  recover: ResourceRecovery;
  recoverLabel: string;
  note?: string;
  dieLabel?: string; // ex.: "1d10+3", "3d6", "d8"
  rollDiceCount?: number;
  rollDieSides?: number;
  rollModifier?: number;
  actionKind?: ResourceActionKind;
  actionLabel?: string;
  /** Quando false, clicar no botão de ação/rolagem não gasta um uso do recurso (útil quando o uso é controlado pelo toggle). */
  actionConsumesUse?: boolean;
  toggleKey?: string;
  toggleLabel?: string;
  toggleEffectNote?: string;
  tempHpAmount?: number;
}

export function getRageMaxUses(level: number): number {
  if (level >= 17) return 6;
  if (level >= 12) return 5;
  if (level >= 6) return 4;
  if (level >= 3) return 3;
  return 2;
}

export function getRageDamageBonus(level: number): number {
  if (level >= 16) return 4;
  if (level >= 9) return 3;
  return 2;
}

export function getBardicDieSides(level: number): number {
  if (level >= 15) return 12;
  if (level >= 10) return 10;
  if (level >= 5) return 8;
  return 6;
}

export function getMartialArtsDieSides(level: number): number {
  if (level >= 17) return 12;
  if (level >= 11) return 10;
  if (level >= 5) return 8;
  return 6;
}

export function getSecondWindMaxUses(level: number): number {
  if (level >= 10) return 4;
  if (level >= 4) return 3;
  return 2;
}

export function getBreathWeaponDiceCount(level: number): number {
  if (level >= 17) return 4;
  if (level >= 11) return 3;
  if (level >= 5) return 2;
  return 1;
}

export function computeCharacterResources(
  character: Character,
  computed: ComputedCharacter
): CharacterResource[] {
  const list: CharacterResource[] = [];
  const lvl = character.level;
  const pb = computed.proficiencyBonus;
  const mods = computed.abilityModifiers;
  const hasFeat = (id: string) => computed.activeFeats.some((f) => f.id === id);

  // ======================== CLASSES (TODAS AS 12 — PHB 2024 + MULTICLASSE) ========================
  const classEntries = getEffectiveClassEntries(character);
  for (const entry of classEntries) {
    const lvl = entry.level;
    const subId = entry.subclassId;
    switch (entry.classId) {
    case 'barbaro': {
      const rageDmg = getRageDamageBonus(lvl);
      list.push({
        id: 'barbaro-furia',
        label: 'Fúrias',
        group: 'classe',
        max: getRageMaxUses(lvl),
        recover: 'curto_parcial',
        recoverLabel: '+1 Curto · Todas Longo',
        toggleKey: 'furia',
        toggleLabel: 'Fúria ativa',
        toggleEffectNote: `+${rageDmg} dano corpo a corpo (FOR), Vant. em testes/SG de FOR, Resist. Cont./Cort./Perf.`,
        note: 'Ação Bônus (sem armadura Pesada).',
      });
      if (subId === 'trilha-berserker' && lvl >= 3) {
        list.push({
          id: 'barbaro-frenesi',
          label: 'Frenesi',
          group: 'classe',
          max: 0,
          recover: 'passivo',
          recoverLabel: '1×/turno · c/ Fúria',
          toggleKey: 'frenesi',
          toggleLabel: `Ataque Imprudente (+${rageDmg}d6)`,
          toggleEffectNote: `+${rageDmg}d6 no primeiro acerto com FOR (requer Fúria ativa).`,
          dieLabel: `${rageDmg}d6`,
          rollDiceCount: rageDmg,
          rollDieSides: 6,
          rollModifier: 0,
          actionKind: 'roll_dmg',
          actionLabel: `+${rageDmg}d6 Frenesi`,
          actionConsumesUse: false,
          note: 'Berserker: ao usar Ataque Imprudente durante Fúria, soma no primeiro acerto com FOR.',
        });
      }
      if (subId === 'trilha-fanatico' && lvl >= 3) {
        const zealFlat = Math.floor(lvl / 2);
        list.push({
          id: 'barbaro-furia-divina',
          label: 'Fúria Divina',
          group: 'classe',
          max: 0,
          recover: 'passivo',
          recoverLabel: '1×/turno · c/ Fúria',
          toggleKey: 'furia-divina',
          toggleLabel: `1º acerto (+1d6+${zealFlat})`,
          toggleEffectNote: `+1d6+${zealFlat} Necrótico/Radiante no primeiro acerto (requer Fúria ativa).`,
          dieLabel: `1d6+${zealFlat}`,
          rollDiceCount: 1,
          rollDieSides: 6,
          rollModifier: zealFlat,
          actionKind: 'roll_dmg',
          actionLabel: `+1d6+${zealFlat} Divino`,
          actionConsumesUse: false,
          note: 'Fanático: durante Fúria, primeiro acerto de arma ou desarmado soma 1d6 + ⌊Nv/2⌋.',
        });
      }
      if (lvl >= 9) {
        list.push({
          id: 'barbaro-golpe-brutal',
          label: 'Golpe Brutal',
          group: 'classe',
          max: 0,
          recover: 'passivo',
          recoverLabel: '1×/turno',
          toggleKey: 'golpe-brutal',
          toggleLabel: 'Golpe Brutal (+1d10)',
          toggleEffectNote: '+1d10 no dano da arma com FOR (abre mão da Vantagem do Imprudente).',
          dieLabel: '1d10',
          rollDiceCount: 1,
          rollDieSides: 10,
          rollModifier: 0,
          actionKind: 'roll_dmg',
          actionLabel: '+1d10 Brutal',
          actionConsumesUse: false,
          note: 'Renuncie à Vantagem de um ataque com FOR (sem Desvantagem) para somar +1d10.',
        });
      }
      break;
    }

    case 'bardo': {
      const die = getBardicDieSides(lvl);
      list.push({
        id: 'bardo-inspiracao',
        label: 'Inspiração Bárdica',
        group: 'classe',
        max: Math.max(1, mods.cha),
        recover: lvl >= 5 ? 'curto' : 'longo',
        recoverLabel: lvl >= 5 ? 'Curto ou Longo' : 'Descanso Longo',
        dieLabel: `1d${die}`,
        rollDiceCount: 1,
        rollDieSides: die,
        rollModifier: 0,
        actionKind: 'roll_die',
        actionLabel: `Rolar d${die}`,
        note: lvl >= 5 ? 'Fonte de Inspiração ativa (recarga em Curto).' : 'No nv. 5+, recarrega também em Descanso Curto.',
      });
      break;
    }

    case 'bruxo': {
      const maxPactSlots = Object.values(computed.spellcasting.baseSlots).reduce((s, v) => s + v, 0);
      if (lvl >= 2 && maxPactSlots > 0) {
        const recoverAmt = Math.ceil(maxPactSlots / 2);
        list.push({
          id: 'bruxo-astucia-magica',
          label: 'Astúcia Mágica',
          group: 'classe',
          max: 1,
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          actionKind: 'restore_pact',
          actionLabel: `Recuperar ${recoverAmt} ${recoverAmt === 1 ? 'espaço' : 'espaços'}`,
          note: 'Rito de 1 min: recupera metade dos espaços de pacto (arred. p/ cima).',
        });
      } else {
        list.push({
          id: 'bruxo-pacto-info',
          label: 'Magia de Pacto',
          group: 'classe',
          max: 0,
          recover: 'curto',
          recoverLabel: 'Curto ou Longo',
          note: 'Todos os espaços de magia do Bruxo se recuperam automaticamente no Descanso Curto.',
        });
      }
      break;
    }

    case 'clerigo': {
      if (lvl >= 2) {
        const max = lvl >= 18 ? 4 : lvl >= 6 ? 3 : 2;
        list.push({
          id: 'clerigo-canalizar',
          label: 'Canalizar Divindade',
          group: 'classe',
          max,
          recover: 'curto_parcial',
          recoverLabel: '+1 Curto · Todas Longo',
          note: 'Centelha Divina (1d8+SAB cura/dano), Expulsar Mortos-Vivos ou opção de Domínio.',
        });
      }
      if (lvl >= 7) {
        list.push({
          id: 'clerigo-golpe-divino',
          label: 'Golpe Divino (Golpes Abençoados)',
          group: 'classe',
          max: 0,
          recover: 'passivo',
          recoverLabel: '1×/turno',
          toggleKey: 'golpe-divino',
          toggleLabel: 'Golpe Divino (+1d8)',
          toggleEffectNote: '+1d8 Radiante/Necrótico somado automaticamente no dano da arma (1×/turno).',
          dieLabel: '1d8',
          rollDiceCount: 1,
          rollDieSides: 8,
          rollModifier: 0,
          actionKind: 'roll_dmg',
          actionLabel: '+1d8 Divino',
          actionConsumesUse: false,
          note: 'Ative se escolheu Golpe Divino em Golpes Abençoados (no lugar de Conjuração Poderosa).',
        });
      }
      if (lvl >= 10) {
        list.push({
          id: 'clerigo-intervencao',
          label: 'Intervenção Divina',
          group: 'classe',
          max: 1,
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          note: lvl >= 20 ? 'Nv. 20: inclui Desejo (recarga 2d4 descansos).' : 'Conjura magia de Clérigo até 5º círculo sem espaço nem componente material.',
        });
      }
      break;
    }

    case 'druida': {
      if (lvl >= 2) {
        const max = lvl >= 17 ? 4 : lvl >= 6 ? 3 : 2;
        const maxNd = lvl >= 8 ? 'ND 1 (c/ voo)' : lvl >= 4 ? 'ND 1/2 (sem voo)' : 'ND 1/4 (sem voo)';
        list.push({
          id: 'druida-forma-selvagem',
          label: 'Forma Selvagem',
          group: 'classe',
          max,
          recover: 'curto_parcial',
          recoverLabel: '+1 Curto · Todas Longo',
          note: subId === 'circulo-da-lua'
            ? `Círculo da Lua: ND máx. até ${Math.max(1, Math.floor(lvl / 3))} (Ação Bônus).`
            : `Ação Bônus: Fera ${maxNd}.`,
        });
      }
      if (lvl >= 5) {
        list.push({
          id: 'druida-ressurgimento',
          label: 'Ressurgimento Selvagem',
          group: 'classe',
          max: 1,
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          note: 'Converte 1 espaço de magia em 1 uso de Forma Selvagem (ou vice-versa para 1º círculo).',
        });
      }
      if (lvl >= 7) {
        const primalCount = lvl >= 15 ? 2 : 1;
        list.push({
          id: 'druida-ataque-primal',
          label: 'Ataque Primal (Fúria Elemental)',
          group: 'classe',
          max: 0,
          recover: 'passivo',
          recoverLabel: '1×/turno',
          toggleKey: 'ataque-primal',
          toggleLabel: `Ataque Primal (+${primalCount}d8)`,
          toggleEffectNote: `+${primalCount}d8 Elétrico/Gélido/Ígneo/Trovejante somado automaticamente na arma (1×/turno).`,
          dieLabel: `${primalCount}d8`,
          rollDiceCount: primalCount,
          rollDieSides: 8,
          rollModifier: 0,
          actionKind: 'roll_dmg',
          actionLabel: `+${primalCount}d8 Primal`,
          actionConsumesUse: false,
          note: 'Ative se escolheu Ataque Primal em Fúria Elemental.',
        });
      }
      break;
    }

    case 'feiticeiro': {
      const maxInn = 2;
      const usedInn = character.innateSorceryUsesUsed ?? 0;
      const pfMax = lvl >= 2 ? lvl : 0;
      const pfAvail = Math.max(0, pfMax - (character.spentSorceryPoints ?? 0));
      list.push({
        id: 'feiticeiro-resumo',
        label: 'Recursos Arcanos (Feiticeiro)',
        group: 'classe',
        max: 0,
        recover: 'longo',
        recoverLabel: 'Ver aba Magias',
        note: `Feitiçaria Inata: ${Math.max(0, maxInn - usedInn)}/${maxInn}${
          character.innateSorceryActive ? ' (ATIVA)' : ''
        }${pfMax > 0 ? ` · PF: ${pfAvail}/${pfMax}` : ''}. Controle completo na aba Magias.`,
      });
      break;
    }

    case 'guardiao': {
      const maxHm = lvl >= 17 ? 6 : lvl >= 13 ? 5 : lvl >= 9 ? 4 : lvl >= 5 ? 3 : 2;
      const hmDie = lvl >= 20 ? 10 : 6;
      list.push({
        id: 'guardiao-marca',
        label: 'Marca do Predador (grátis)',
        group: 'classe',
        max: maxHm,
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        toggleKey: 'marca-cacador',
        toggleLabel: `Marca (+1d${hmDie})`,
        toggleEffectNote: `+1d${hmDie} de dano Energético somado automaticamente em cada acerto.`,
        dieLabel: `1d${hmDie}`,
        rollDiceCount: 1,
        rollDieSides: hmDie,
        rollModifier: 0,
        actionKind: 'roll_dmg',
        actionLabel: `+1d${hmDie} Marca`,
        actionConsumesUse: false,
        note: 'Inimigo Favorito: conjura sem gastar espaço. O botão +1d6 apenas rola o dado extra (não gasta uso).',
      });
      if (subId === 'cacador' && lvl >= 3) {
        list.push({
          id: 'guardiao-colosso',
          label: 'Assassino de Colossos',
          group: 'classe',
          max: 0,
          recover: 'passivo',
          recoverLabel: '1×/turno',
          toggleKey: 'assassino-colossos',
          toggleLabel: 'Alvo ferido (+1d8)',
          toggleEffectNote: '+1d8 de dano extra somado automaticamente no dano da arma (1×/turno).',
          dieLabel: '1d8',
          rollDiceCount: 1,
          rollDieSides: 8,
          rollModifier: 0,
          actionKind: 'roll_dmg',
          actionLabel: '+1d8 Colosso',
          actionConsumesUse: false,
          note: 'Presa do Caçador: ative quando o alvo estiver abaixo do PV máximo para somar +1d8 automático.',
        });
      }
      if (subId === 'andarilho-feerico' && lvl >= 3) {
        const dreadDie = lvl >= 11 ? 6 : 4;
        list.push({
          id: 'guardiao-golpes-terriveis',
          label: 'Golpes Terríveis',
          group: 'classe',
          max: 0,
          recover: 'passivo',
          recoverLabel: '1×/turno',
          toggleKey: 'golpes-terriveis',
          toggleLabel: `Psíquico (+1d${dreadDie})`,
          toggleEffectNote: `+1d${dreadDie} Psíquico somado automaticamente no dano da arma (1×/turno).`,
          dieLabel: `1d${dreadDie}`,
          rollDiceCount: 1,
          rollDieSides: dreadDie,
          rollModifier: 0,
          actionKind: 'roll_dmg',
          actionLabel: `+1d${dreadDie} Psíquico`,
          actionConsumesUse: false,
          note: 'Andarilho Feérico: ative para somar o dano Psíquico extra no acerto (1×/turno por alvo).',
        });
      }
      break;
    }

    case 'guerreiro': {
      list.push({
        id: 'guerreiro-folego',
        label: 'Retomar o Fôlego',
        group: 'classe',
        max: getSecondWindMaxUses(lvl),
        recover: 'curto_parcial',
        recoverLabel: '+1 Curto · Todas Longo',
        dieLabel: `1d10+${lvl}`,
        rollDiceCount: 1,
        rollDieSides: 10,
        rollModifier: lvl,
        actionKind: 'heal_roll',
        actionLabel: `Curar 1d10+${lvl}`,
        note: 'Ação Bônus: recupera 1d10 + nível de Guerreiro em PV.',
      });
      if (lvl >= 2) {
        list.push({
          id: 'guerreiro-surto',
          label: 'Surto de Ação',
          group: 'classe',
          max: lvl >= 17 ? 2 : 1,
          recover: 'curto',
          recoverLabel: 'Curto ou Longo',
          note: 'Concede 1 ação adicional neste turno (exceto Usar Magia).',
        });
      }
      if (lvl >= 9) {
        list.push({
          id: 'guerreiro-indomavel',
          label: 'Indomável',
          group: 'classe',
          max: lvl >= 17 ? 3 : lvl >= 13 ? 2 : 1,
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          note: `Rerrola salvaguarda falha com bônus de +${lvl}.`,
        });
      }
      if (subId === 'mestre-de-batalha' && lvl >= 3) {
        const supDie = lvl >= 18 ? 12 : lvl >= 10 ? 10 : 8;
        const supMax = lvl >= 15 ? 6 : lvl >= 7 ? 5 : 4;
        list.push({
          id: 'guerreiro-superioridade',
          label: 'Dados de Superioridade',
          group: 'classe',
          max: supMax,
          recover: 'curto',
          recoverLabel: 'Curto ou Longo',
          dieLabel: `1d${supDie}`,
          rollDiceCount: 1,
          rollDieSides: supDie,
          rollModifier: 0,
          actionKind: 'roll_die',
          actionLabel: `Rolar d${supDie}`,
          note: `CD de Manobra: ${8 + pb + Math.max(mods.str, mods.dex)}.`,
        });
      }
      break;
    }

    case 'ladino': {
      const sneakCount = Math.ceil(lvl / 2);
      list.push({
        id: 'ladino-ataque-furtivo',
        label: 'Ataque Furtivo',
        group: 'classe',
        max: 0,
        recover: 'passivo',
        recoverLabel: '1×/turno',
        toggleKey: 'ataque-furtivo',
        toggleLabel: `Furtivo (+${sneakCount}d6)`,
        toggleEffectNote: `+${sneakCount}d6 somado automaticamente em armas com Acuidade ou à Distância (1×/turno).`,
        dieLabel: `${sneakCount}d6`,
        rollDiceCount: sneakCount,
        rollDieSides: 6,
        rollModifier: 0,
        actionKind: 'roll_dmg',
        actionLabel: `Rolar ${sneakCount}d6`,
        actionConsumesUse: false,
        note: 'Ative quando tiver Vantagem ou aliado a 1,5 m do alvo (Acuidade ou à Distância).',
      });
      break;
    }

    case 'mago': {
      const maxRec = Math.ceil(lvl / 2);
      list.push({
        id: 'mago-recuperacao-arcana',
        label: 'Recuperação Arcana',
        group: 'classe',
        max: 1,
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        actionKind: 'arcane_recovery',
        actionLabel: `Até ${maxRec} ${maxRec === 1 ? 'círculo' : 'círculos'}`,
        note: `No Descanso Curto: recupere espaços somando até ${maxRec} ${maxRec === 1 ? 'círculo' : 'círculos'} (nenhum de 6º+).`,
      });
      break;
    }

    case 'monge': {
      const maDie = getMartialArtsDieSides(lvl);
      if (lvl >= 2) {
        list.push({
          id: 'monge-foco',
          label: 'Pontos de Foco',
          group: 'classe',
          max: lvl,
          recover: 'curto',
          recoverLabel: 'Curto ou Longo',
          note: `Rajada de Golpes, Defesa Paciente, Passo do Vento (CD ${8 + pb + mods.wis}).`,
        });
        list.push({
          id: 'monge-metabolismo',
          label: 'Metabolismo Sobrenatural',
          group: 'classe',
          max: 1,
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          dieLabel: `1d${maDie}+${lvl}`,
          rollDiceCount: 1,
          rollDieSides: maDie,
          rollModifier: lvl,
          actionKind: 'monk_metabolism',
          actionLabel: `Foco + 1d${maDie}+${lvl}`,
          note: 'Ao rolar Iniciativa: recupera todo Foco e cura 1d(Artes Marciais) + nível.',
        });
      } else {
        list.push({
          id: 'monge-artes-marciais',
          label: 'Artes Marciais',
          group: 'classe',
          max: 0,
          recover: 'passivo',
          recoverLabel: 'Ativo',
          dieLabel: `1d${maDie}`,
          rollDiceCount: 1,
          rollDieSides: maDie,
          rollModifier: Math.max(mods.str, mods.dex),
          actionKind: 'roll_dmg',
          actionLabel: `Golpe 1d${maDie}`,
          note: 'Ataque Desarmado usa DES ou FOR e libera golpe bônus sem arma/armadura.',
        });
      }
      break;
    }

    case 'paladino': {
      list.push({
        id: 'paladino-imposicao',
        label: 'Imposição das Mãos',
        group: 'classe',
        max: lvl * 5,
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        actionKind: 'pool_heal',
        actionLabel: 'Curar PV',
        note: 'Ação Bônus: gaste pontos da reserva para curar PV (ou 5 pts para encerrar Envenenado).',
      });
      if (lvl >= 3) {
        const maxCd = lvl >= 11 ? 3 : 2;
        list.push({
          id: 'paladino-canalizar',
          label: 'Canalizar Divindade',
          group: 'classe',
          max: maxCd,
          recover: 'curto_parcial',
          recoverLabel: '+1 Curto · Todas Longo',
          note: 'Efeitos do Juramento Sagrado e Sentido Divino.',
        });
      }
      if (lvl >= 11) {
        list.push({
          id: 'paladino-golpes-radiantes',
          label: 'Golpes Radiantes',
          group: 'classe',
          max: 0,
          recover: 'passivo',
          recoverLabel: 'Sempre ativo',
          note: '+1d8 Radiante somado automaticamente em todos os ataques corpo a corpo e desarmados.',
        });
      }
      break;
    }
    }
  }

  // ======================== ESPÉCIES (TODAS AS 10 — PHB 2024 pp. 186–197) ========================
  switch (character.speciesId) {
    case 'aasimar': {
      list.push({
        id: 'especie-aasimar-maos',
        label: 'Mãos Curativas (Aasimar)',
        group: 'especie',
        max: 1,
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        dieLabel: `${pb}d4`,
        rollDiceCount: pb,
        rollDieSides: 4,
        rollModifier: 0,
        actionKind: 'heal_roll',
        actionLabel: `Curar ${pb}d4`,
        note: 'Ação Usar Magia: toca uma criatura e restaura BP × d4 PV.',
      });
      if (lvl >= 3) {
        list.push({
          id: 'especie-aasimar-revelacao',
          label: 'Revelação Celestial',
          group: 'especie',
          max: 1,
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          toggleKey: 'revelacao-celestial',
          toggleLabel: 'Ativa (1 min)',
          toggleEffectNote: `+${pb} dano Radiante/Necrótico (1×/turno) · escolha Asas, Manto ou Transfiguração.`,
        });
      }
      break;
    }

    case 'anao': {
      list.push({
        id: 'especie-anao-sismico',
        label: 'Conhecimento de Pedras',
        group: 'especie',
        max: pb,
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        note: 'Ação Bônus: Sismiconsciência de 18 m por 10 min em contato com pedra.',
      });
      break;
    }

    case 'draconato': {
      const diceCount = getBreathWeaponDiceCount(lvl);
      const saveDc = 8 + mods.con + pb;
      list.push({
        id: 'especie-draconato-sopro',
        label: 'Ataque de Sopro',
        group: 'especie',
        max: pb,
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        dieLabel: `${diceCount}d10`,
        rollDiceCount: diceCount,
        rollDieSides: 10,
        rollModifier: 0,
        actionKind: 'roll_dmg',
        actionLabel: `Sopro ${diceCount}d10`,
        note: `Cone 4,5 m ou Linha 9 m · SG de DES CD ${saveDc} (metade no sucesso).`,
      });
      if (lvl >= 5) {
        list.push({
          id: 'especie-draconato-voo',
          label: 'Voo Dracônico',
          group: 'especie',
          max: 1,
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          note: 'Ação Bônus: asas espectrais por 10 min (Voo = Deslocamento).',
        });
      }
      break;
    }

    case 'elfo': {
      if (lvl >= 3) {
        list.push({
          id: 'especie-elfo-magia-nv3',
          label: 'Magia de Linhagem Élfica (Nv. 3)',
          group: 'especie',
          max: 1,
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          note: '1 conjuração gratuita sem espaço de magia.',
        });
      }
      if (lvl >= 5) {
        list.push({
          id: 'especie-elfo-magia-nv5',
          label: 'Magia de Linhagem Élfica (Nv. 5)',
          group: 'especie',
          max: 1,
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          note: '1 conjuração gratuita sem espaço de magia.',
        });
      }
      break;
    }

    case 'gnomo': {
      if (character.lineageId === 'gnomo-bosque') {
        list.push({
          id: 'especie-gnomo-falar-animais',
          label: 'Falar com Animais (Bosque)',
          group: 'especie',
          max: pb,
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          note: 'Conjura Falar com Animais sem gastar espaço de magia.',
        });
      }
      break;
    }

    case 'golias': {
      const lin = character.lineageId ?? '';
      let rollCfg: Partial<CharacterResource> = {
        note: 'Benefício sobrenatural da Ancestralidade Gigante.',
      };
      if (lin.includes('gelo')) {
        rollCfg = {
          dieLabel: '1d6',
          rollDiceCount: 1,
          rollDieSides: 6,
          rollModifier: 0,
          actionKind: 'roll_dmg',
          actionLabel: 'Gelo 1d6',
          note: 'Ao acertar: +1d6 Gélido e −3 m de deslocamento do alvo.',
        };
      } else if (lin.includes('fogo')) {
        rollCfg = {
          dieLabel: '1d10',
          rollDiceCount: 1,
          rollDieSides: 10,
          rollModifier: 0,
          actionKind: 'roll_dmg',
          actionLabel: 'Fogo 1d10',
          note: 'Ao acertar: +1d10 Ígneo.',
        };
      } else if (lin.includes('pedra')) {
        rollCfg = {
          dieLabel: `1d12+${mods.con}`,
          rollDiceCount: 1,
          rollDieSides: 12,
          rollModifier: mods.con,
          actionKind: 'roll_die',
          actionLabel: `Reduzir 1d12+${mods.con}`,
          note: 'Reação ao sofrer dano: reduz o dano total.',
        };
      } else if (lin.includes('tempestade')) {
        rollCfg = {
          dieLabel: '1d8',
          rollDiceCount: 1,
          rollDieSides: 8,
          rollModifier: 0,
          actionKind: 'roll_dmg',
          actionLabel: 'Trovão 1d8',
          note: 'Reação ao sofrer dano (18 m): causa 1d8 Trovejante.',
        };
      }
      list.push({
        id: 'especie-golias-ancestralidade',
        label: 'Ancestralidade Gigante',
        group: 'especie',
        max: pb,
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        ...rollCfg,
      });
      if (lvl >= 5) {
        list.push({
          id: 'especie-golias-forma',
          label: 'Forma Grande',
          group: 'especie',
          max: 1,
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          toggleKey: 'forma-grande',
          toggleLabel: 'Grande (10 min)',
          toggleEffectNote: 'Tamanho Grande, Vantagem em testes de FOR e +3 m de deslocamento.',
        });
      }
      break;
    }

    case 'orc': {
      list.push({
        id: 'especie-orc-adrenalina',
        label: 'Pico de Adrenalina',
        group: 'especie',
        max: pb,
        recover: 'curto',
        recoverLabel: 'Curto ou Longo',
        actionKind: 'temp_hp',
        tempHpAmount: pb,
        actionLabel: `+${pb} PV temp`,
        note: `Ação Bônus: Correr e ganhar ${pb} PV temporários.`,
      });
      list.push({
        id: 'especie-orc-vigor',
        label: 'Vigor Implacável',
        group: 'especie',
        max: 1,
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        note: 'Ao cair a 0 PV sem morrer instantaneamente, fica com 1 PV.',
      });
      break;
    }

    case 'tiferino': {
      if (lvl >= 3) {
        list.push({
          id: 'especie-tiferino-magia-nv3',
          label: 'Magia de Legado Ínfero (Nv. 3)',
          group: 'especie',
          max: 1,
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          note: '1 conjuração gratuita sem espaço de magia.',
        });
      }
      if (lvl >= 5) {
        list.push({
          id: 'especie-tiferino-magia-nv5',
          label: 'Magia de Legado Ínfero (Nv. 5)',
          group: 'especie',
          max: 1,
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          note: '1 conjuração gratuita sem espaço de magia.',
        });
      }
      break;
    }
  }

  // ======================== TALENTOS (CAP. 5 — PHB 2024) ========================
  if (hasFeat('sortudo')) {
    list.push({
      id: 'talento-sortudo',
      label: 'Pontos de Sorte',
      group: 'talento',
      max: pb,
      recover: 'longo',
      recoverLabel: 'Descanso Longo',
      note: 'Gaste 1 ponto p/ Vantagem em um Teste de D20 seu ou Desvantagem em ataque contra você.',
    });
  }

  return list;
}

export function applyRestToResources(
  character: Character,
  computed: ComputedCharacter,
  restType: 'curto' | 'longo'
): {
  resourceUses: Record<string, number>;
  activeToggles: Record<string, boolean>;
  resetSpellSlots: boolean;
  summaryNotes: string[];
} {
  const resources = computeCharacterResources(character, computed);
  const nextUses: Record<string, number> = { ...(character.resourceUses ?? {}) };
  const nextToggles: Record<string, boolean> = { ...(character.activeToggles ?? {}) };
  const summaryNotes: string[] = [];

  // Bruxo recupera todos os espaços de pacto no Descanso Curto (e todas as classes no Longo)
  const resetSpellSlots = restType === 'longo' || character.classId === 'bruxo';
  if (restType === 'curto' && character.classId === 'bruxo') {
    summaryNotes.push('Espaços de Magia de Pacto restaurados');
  }

  for (const res of resources) {
    if (restType === 'longo' && res.toggleKey) {
      nextToggles[res.toggleKey] = false;
    }
    if (res.max <= 0) continue;
    const spent = nextUses[res.id] ?? 0;

    if (restType === 'longo') {
      if (spent > 0) summaryNotes.push(`${res.label} restaurado`);
      nextUses[res.id] = 0;
    } else if (restType === 'curto') {
      if (res.recover === 'curto' && spent > 0) {
        nextUses[res.id] = 0;
        summaryNotes.push(`${res.label} restaurado`);
      } else if (res.recover === 'curto_parcial' && spent > 0) {
        nextUses[res.id] = Math.max(0, spent - 1);
        summaryNotes.push(`+1 ${res.label}`);
      }
    }
  }

  if (restType === 'curto' && computed.activeFeats.some((f) => f.id === 'musico')) {
    summaryNotes.push(`Músico: pode conceder Inspiração Heroica a até ${computed.proficiencyBonus} ${computed.proficiencyBonus === 1 ? 'aliado' : 'aliados'}`);
  }

  return {
    resourceUses: nextUses,
    activeToggles: nextToggles,
    resetSpellSlots,
    summaryNotes,
  };
}
