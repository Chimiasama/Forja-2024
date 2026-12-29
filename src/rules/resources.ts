import { Character, ComputedCharacter } from '../types/dnd2024';
import { getEffectiveClassEntries } from './multiclass';
import {
  getArtificerActiveItemsMaxCount,
  getArtificerBlueprintsMaxCount,
  getArcaneArcherShotsMaxCount,
  getBattleMasterManeuversMaxCount,
  getInvocationsMaxCount,
  getMetamagicMaxCount,
} from './classChoices';
import { computeExtraFeatResources } from './featEffects';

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

  // Helper de Dados de Energia Psiônica (PHB 2024: Combatente Psíquico & Adaga Espiritual)
  const getPsionicDiceMax = (cLvl: number) =>
    cLvl >= 17 ? 12 : cLvl >= 13 ? 10 : cLvl >= 9 ? 8 : cLvl >= 5 ? 6 : 4;
  const getPsionicDieSides = (cLvl: number) =>
    cLvl >= 17 ? 12 : cLvl >= 11 ? 10 : cLvl >= 5 ? 8 : 6;

  // ======================== CLASSES (TODAS AS 13 — 2024 + MULTICLASSE) ========================
  const classEntries = getEffectiveClassEntries(character);
  for (const entry of classEntries) {
    const lvl = entry.level;
    const subId = entry.subclassId;
    switch (entry.classId) {
    case 'artifice': {
      const intUses = Math.max(1, mods.int);
      list.push({
        id: 'artifice-magia-funileiro',
        label: 'Magia do Funileiro',
        group: 'classe',
        max: intUses,
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        note: 'Cria 1 item mundano da lista até o próximo Descanso Longo.',
      });
      if (lvl >= 2) {
        const bpMax = getArtificerBlueprintsMaxCount(lvl);
        const bpChosen = (character.featureChoices?.['artifice_projetos'] ?? []).length;
        const activeMax = getArtificerActiveItemsMaxCount(lvl);
        const activeChosen = (character.featureChoices?.['artifice_itens_ativos'] ?? []).length;
        list.push({
          id: 'artifice-replicar',
          label: 'Replicar Item Mágico',
          group: 'classe',
          max: 0,
          recover: 'passivo',
          recoverLabel: `${activeChosen}/${activeMax} ativos`,
          note: `Projetos conhecidos: ${bpChosen}/${bpMax}${subId === 'efa-armeiro' && lvl >= 9 ? ' (+1 Armadura)' : ''} · Itens ativos simultâneos: ${activeChosen}/${activeMax}.`,
        });
      }
      if (lvl >= 7) {
        list.push({
          id: 'artifice-lampejo-genio',
          label: 'Lampejo de Gênio',
          group: 'classe',
          max: intUses,
          recover: lvl >= 20 ? 'curto' : lvl >= 14 ? 'curto_parcial' : 'longo',
          recoverLabel: lvl >= 20 ? 'Curto ou Longo' : lvl >= 14 ? '+1 Curto · Todas Longo' : 'Descanso Longo',
          note: `Reação: soma +${intUses} (INT) em teste de atributo ou salvaguarda falha a até 9 m.`,
        });
      }
      if (lvl >= 11) {
        list.push({
          id: 'artifice-item-armazenador',
          label: 'Item Armazenador de Magia',
          group: 'classe',
          max: Math.max(2, mods.int * 2),
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          note: 'Armazena magia de Artífice (1º–3º círculo, tempo 1 ação) com 2×INT usos.',
        });
      }
      if (subId === 'efa-alquimista' && lvl >= 3) {
        const elixirs = lvl >= 15 ? 5 : lvl >= 9 ? 4 : lvl >= 5 ? 3 : 2;
        list.push({
          id: 'artifice-elixires',
          label: 'Elixir Experimental',
          group: 'classe',
          max: elixirs,
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          note: 'Cria elixires aleatórios (1d6) em Descanso Longo (gaste espaço para escolher efeito).',
        });
        if (lvl >= 9) {
          list.push({
            id: 'artifice-reagentes-restauradores',
            label: 'Restauração Menor (Reagentes)',
            group: 'classe',
            max: intUses,
            recover: 'longo',
            recoverLabel: 'Descanso Longo',
            note: 'Conjura Restauração Menor sem espaço de magia.',
          });
        }
      }
      if (subId === 'efa-armeiro' && lvl >= 3) {
        const model = character.featureChoices?.['artifice_modelo_armadura']?.[0] ?? 'Não definido';
        list.push({
          id: 'artifice-modelo-armadura',
          label: `Armadura Arcana (${model})`,
          group: 'classe',
          max: 0,
          recover: 'passivo',
          recoverLabel: 'Troca Curto/Longo',
          note: 'Colosso, Guardião ou Infiltrador — trocável com Ferramentas de Ferreiro.',
        });
        if (model === 'Colosso' || lvl >= 15) {
          list.push({
            id: 'artifice-armeiro-especial',
            label: model === 'Guardião' ? 'Reação Protetora (Guardião)' : model === 'Infiltrador' ? 'Voo Bônus (Infiltrador)' : 'Estatura Gigante (Colosso)',
            group: 'classe',
            max: intUses,
            recover: 'longo',
            recoverLabel: 'Descanso Longo',
            note: 'Recurso do modelo de Armadura Arcana selecionado.',
          });
        }
      }
      if (subId === 'efa-artilheiro' && lvl >= 3) {
        list.push({
          id: 'artifice-canhao-mistico',
          label: 'Canhão Místico (grátis)',
          group: 'classe',
          max: 1,
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          note: 'Lança-Chamas, Balista Energética ou Protetor (ou gaste espaço de 1º+).',
        });
      }
      if (subId === 'efa-ferreiro-batalha' && lvl >= 9) {
        const dice = lvl >= 15 ? 4 : 2;
        list.push({
          id: 'artifice-descarga-arcana',
          label: 'Descarga Arcana',
          group: 'classe',
          max: intUses,
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          dieLabel: `${dice}d6`,
          rollDiceCount: dice,
          rollDieSides: 6,
          rollModifier: 0,
          actionKind: 'roll_dmg',
          actionLabel: `Rolar ${dice}d6`,
          note: `Energia Destrutiva (+${dice}d6 dano) ou Energia Restauradora (cura ${dice}d6).`,
        });
      }
      if (subId === 'efa-cartografo' && lvl >= 3) {
        list.push({
          id: 'artifice-fogo-fadas',
          label: 'Fogo das Fadas (Cartográfica)',
          group: 'classe',
          max: intUses,
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          note: 'Conjura Fogo das Fadas sem gastar espaço de magia.',
        });
      }
      break;
    }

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
        if (lvl >= 3) {
          const zealDice = lvl >= 17 ? 7 : lvl >= 12 ? 6 : lvl >= 6 ? 5 : 4;
          list.push({
            id: 'barbaro-campeao-deuses',
            label: 'Campeão dos Deuses (Fanático)',
            group: 'classe',
            max: zealDice,
            recover: 'longo',
            recoverLabel: 'Descanso Longo',
            dieLabel: '1d12',
            rollDiceCount: 1,
            rollDieSides: 12,
            rollModifier: 0,
            actionKind: 'heal_roll',
            actionLabel: 'Curar 1d12',
            note: 'Reserva de d12s para cura como Ação Bônus (exaurir após 1 min sem dano).',
          });
        }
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
      const invChosen = (character.featureChoices?.['bruxo_invocacoes'] ?? []).length;
      const invMax = getInvocationsMaxCount(lvl);
      list.push({
        id: 'bruxo-invocacoes-resumo',
        label: 'Invocações Místicas',
        group: 'classe',
        max: 0,
        recover: 'passivo',
        recoverLabel: `${invChosen}/${invMax} escolhidas`,
        note: 'Gerencie e troque suas Invocações Místicas na aba Magias ou no Planejador.',
      });
      if (subId === 'patrono-arquifada' && lvl >= 3) {
        list.push({
          id: 'bruxo-passos-feericos',
          label: 'Passos Feéricos (grátis)',
          group: 'classe',
          max: Math.max(1, mods.cha),
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          note: 'Passo Nebuloso grátis com efeitos Provocante/Revigorante (Nv. 6: Desvanecedor/Terrível).',
        });
      }
      if (subId === 'patrono-celestial' && lvl >= 3) {
        list.push({
          id: 'bruxo-luz-medicinal',
          label: 'Luz Medicinal (d6s)',
          group: 'classe',
          max: 1 + lvl,
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          dieLabel: '1d6',
          rollDiceCount: 1,
          rollDieSides: 6,
          rollModifier: 0,
          actionKind: 'heal_roll',
          actionLabel: 'Curar 1d6',
          note: `Ação Bônus (18 m): gaste até ${Math.max(1, mods.cha)} d6s por vez para curar PV.`,
        });
      }
      if (subId === 'patrono-infero' && lvl >= 6) {
        list.push({
          id: 'bruxo-sorte-tenebroso',
          label: 'Sorte do Próprio Tenebroso',
          group: 'classe',
          max: Math.max(1, mods.cha),
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          dieLabel: '1d10',
          rollDiceCount: 1,
          rollDieSides: 10,
          rollModifier: 0,
          actionKind: 'roll_die',
          actionLabel: 'Rolar 1d10',
          note: 'Soma +1d10 em um teste de atributo ou salvaguarda.',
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
      if (subId === 'dominio-da-guerra' && lvl >= 3) {
        list.push({
          id: 'clerigo-sacerdote-guerra',
          label: 'Sacerdote da Guerra',
          group: 'classe',
          max: Math.max(1, mods.wis),
          recover: 'curto',
          recoverLabel: 'Curto ou Longo',
          note: 'Ação Bônus: ataque adicional com arma.',
        });
      }
      if (subId === 'dominio-da-luz' && lvl >= 3) {
        list.push({
          id: 'clerigo-labareda-protetora',
          label: 'Labareda Protetora',
          group: 'classe',
          max: Math.max(1, mods.wis),
          recover: lvl >= 6 ? 'curto' : 'longo',
          recoverLabel: lvl >= 6 ? 'Curto ou Longo' : 'Descanso Longo',
          note: 'Reação: impõe Desvantagem em ataque contra você (ou aliado no Nv. 6+).',
        });
      }
      if (lvl >= 7) {
        const strikeChoice = character.featureChoices?.['clerigo_golpes_abencoados']?.[0];
        if (!strikeChoice || strikeChoice === 'Golpe Divino') {
          const dCount = lvl >= 14 ? 2 : 1;
          list.push({
            id: 'clerigo-golpe-divino',
            label: 'Golpe Divino (Golpes Abençoados)',
            group: 'classe',
            max: 0,
            recover: 'passivo',
            recoverLabel: '1×/turno',
            toggleKey: 'golpe-divino',
            toggleLabel: `Golpe Divino (+${dCount}d8)`,
            toggleEffectNote: `+${dCount}d8 Radiante/Necrótico somado automaticamente no dano da arma (1×/turno).`,
            dieLabel: `${dCount}d8`,
            rollDiceCount: dCount,
            rollDieSides: 8,
            rollModifier: 0,
            actionKind: 'roll_dmg',
            actionLabel: `+${dCount}d8 Divino`,
            actionConsumesUse: false,
            note: 'Escolhido em Golpes Abençoados.',
          });
        } else {
          list.push({
            id: 'clerigo-conjuracao-poderosa',
            label: 'Conjuração Poderosa',
            group: 'classe',
            max: 0,
            recover: 'passivo',
            recoverLabel: 'Sempre ativo',
            note: `Soma +${Math.max(1, mods.wis)} (SAB) no dano dos truques de Clérigo${lvl >= 14 ? ' · Nv. 14: PV Temp. = 2×SAB' : ''}.`,
          });
        }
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
      if (subId === 'circulo-das-estrelas' && lvl >= 6) {
        list.push({
          id: 'druida-pressagio-cosmico',
          label: 'Presságio Cósmico',
          group: 'classe',
          max: Math.max(1, mods.wis),
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          note: 'Reação: soma ou subtrai 1d6 em d20 conforme paridade do presságio diário.',
        });
      }
      if (subId === 'circulo-da-lua' && lvl >= 10) {
        list.push({
          id: 'druida-passo-lunar',
          label: 'Passo Lunar',
          group: 'classe',
          max: Math.max(1, mods.wis),
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          note: 'Ação Bônus: teleporte até 9 m e Vantagem no próximo ataque.',
        });
      }
      if (lvl >= 7) {
        const furyChoice = character.featureChoices?.['druida_furia_elemental']?.[0];
        if (!furyChoice || furyChoice === 'Ataque Primal') {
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
            note: 'Escolhido em Fúria Elemental.',
          });
        } else {
          list.push({
            id: 'druida-conjuracao-poderosa',
            label: 'Conjuração Poderosa (Druida)',
            group: 'classe',
            max: 0,
            recover: 'passivo',
            recoverLabel: 'Sempre ativo',
            note: `Soma +${Math.max(1, mods.wis)} (SAB) no dano dos truques de Druida${lvl >= 15 ? ' · Nv. 15: +90 m alcance' : ''}.`,
          });
        }
      }
      break;
    }

    case 'feiticeiro': {
      const maxInn = 2;
      const usedInn = character.innateSorceryUsesUsed ?? 0;
      const pfMax = lvl >= 2 ? lvl : 0;
      const pfAvail = Math.max(0, pfMax - (character.spentSorceryPoints ?? 0));
      const mmMax = getMetamagicMaxCount(lvl);
      const mmChosen = (character.featureChoices?.['feiticeiro_metamagia'] ?? []).length;
      list.push({
        id: 'feiticeiro-resumo',
        label: 'Recursos Arcanos (Feiticeiro)',
        group: 'classe',
        max: 0,
        recover: 'longo',
        recoverLabel: 'Ver aba Magias',
        note: `Feitiçaria Inata: ${Math.max(0, maxInn - usedInn)}/${maxInn}${
          character.innateSorceryActive ? ' (ATIVA)' : ''
        }${pfMax > 0 ? ` · PF: ${pfAvail}/${pfMax} · Metamagias: ${mmChosen}/${mmMax}` : ''}. Controle completo na aba Magias.`,
      });
      if (subId === 'feiticaria-mecanica' && lvl >= 3) {
        list.push({
          id: 'feiticeiro-restaurar-equilibrio',
          label: 'Restaurar Equilíbrio',
          group: 'classe',
          max: Math.max(1, mods.cha),
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          note: 'Reação: anula Vantagem ou Desvantagem em uma rolagem a até 18 m.',
        });
      }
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
        const preyChoice = character.featureChoices?.['guardiao_presa_cacador']?.[0];
        if (!preyChoice || preyChoice === 'Assassino de Colossos') {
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
            note: 'Presa do Caçador: ative quando o alvo estiver abaixo do PV máximo.',
          });
        } else {
          list.push({
            id: 'guardiao-hordas',
            label: 'Destruidor de Hordas',
            group: 'classe',
            max: 0,
            recover: 'passivo',
            recoverLabel: '1×/turno',
            note: 'Presa do Caçador: após atacar, faz ataque extra contra alvo adjacente (1,5 m).',
          });
        }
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
        if (lvl >= 15) {
          list.push({
            id: 'guardiao-andarilho-nebuloso',
            label: 'Passo Nebuloso (Andarilho Feérico)',
            group: 'classe',
            max: Math.max(1, mods.wis),
            recover: 'longo',
            recoverLabel: 'Descanso Longo',
            note: 'Conjura Passo Nebuloso sem espaço (leva 1 aliado voluntário a até 1,5 m).',
          });
        }
      }
      if (lvl >= 10) {
        list.push({
          id: 'guardiao-incansavel',
          label: 'Incansável (PV Temp.)',
          group: 'classe',
          max: Math.max(1, mods.wis),
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          dieLabel: `1d8+${Math.max(1, mods.wis)}`,
          rollDiceCount: 1,
          rollDieSides: 8,
          rollModifier: Math.max(1, mods.wis),
          actionKind: 'roll_die',
          actionLabel: `Rolar 1d8+${Math.max(1, mods.wis)}`,
          note: 'Ação Mágica: concede PV Temporários (também reduz Exaustão em Descanso Curto).',
        });
      }
      if (lvl >= 14) {
        list.push({
          id: 'guardiao-veu-natureza',
          label: 'Véu da Natureza',
          group: 'classe',
          max: Math.max(1, mods.wis),
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          note: 'Ação Bônus: Invisível até o final do seu próximo turno.',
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
        const manChosen = (character.featureChoices?.['guerreiro_manobras'] ?? []).length;
        const manMax = getBattleMasterManeuversMaxCount(lvl);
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
          note: `CD de Manobra: ${8 + pb + Math.max(mods.str, mods.dex)} · Manobras escolhidas: ${manChosen}/${manMax}.`,
        });
      }
      if (subId === 'combatente-psiquico' && lvl >= 3) {
        const pDie = getPsionicDieSides(lvl);
        list.push({
          id: 'guerreiro-energia-psionica',
          label: 'Dados de Energia Psiônica',
          group: 'classe',
          max: getPsionicDiceMax(lvl),
          recover: 'curto_parcial',
          recoverLabel: '+1 Curto · Todos Longo',
          dieLabel: `1d${pDie}`,
          rollDiceCount: 1,
          rollDieSides: pDie,
          rollModifier: mods.int,
          actionKind: 'roll_die',
          actionLabel: `Rolar d${pDie}+INT`,
          note: 'Campo Protetor, Golpe Psiônico e Movimento Telecinético.',
        });
      }
      if (subId === 'au-arqueiro-arcano' && lvl >= 3) {
        const shotDie = lvl >= 18 ? 12 : lvl >= 15 ? 10 : lvl >= 10 ? 8 : 6;
        const shotChosen = (character.featureChoices?.['guerreiro_disparo_arcano'] ?? []).length;
        const shotMax = getArcaneArcherShotsMaxCount(lvl);
        list.push({
          id: 'guerreiro-disparo-arcano',
          label: 'Disparo Arcano',
          group: 'classe',
          max: Math.max(1, mods.int),
          recover: 'curto',
          recoverLabel: 'Curto ou Longo',
          dieLabel: `1d${shotDie}`,
          rollDiceCount: 1,
          rollDieSides: shotDie,
          rollModifier: 0,
          actionKind: 'roll_dmg',
          actionLabel: `Rolar d${shotDie}`,
          note: `CD ${8 + pb + mods.int} · Opções escolhidas: ${shotChosen}/${shotMax}.`,
        });
        if (lvl >= 7) {
          list.push({
            id: 'guerreiro-municao-magica',
            label: 'Munição Mágica (Arqueiro)',
            group: 'classe',
            max: 1,
            recover: 'curto',
            recoverLabel: 'Curto ou Longo',
            note: 'Sombreadora, Destrancadora ou de Vinha (ou gasta 1 Retomar o Fôlego).',
          });
        }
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
      if (subId === 'adaga-espiritual' && lvl >= 3) {
        const pDie = getPsionicDieSides(lvl);
        list.push({
          id: 'ladino-energia-psionica',
          label: 'Dados de Energia Psiônica',
          group: 'classe',
          max: getPsionicDiceMax(lvl),
          recover: 'curto_parcial',
          recoverLabel: '+1 Curto · Todos Longo',
          dieLabel: `1d${pDie}`,
          rollDiceCount: 1,
          rollDieSides: pDie,
          rollModifier: 0,
          actionKind: 'roll_die',
          actionLabel: `Rolar d${pDie}`,
          note: 'Destreza Psiônica e Sussurros Psíquicos.',
        });
      }
      if (subId === 'fr25-herdeiro-tres' && lvl >= 3) {
        list.push({
          id: 'ladino-sede-sangue',
          label: 'Sede de Sangue (Herdeiro dos Três)',
          group: 'classe',
          max: Math.max(1, mods.int),
          recover: lvl >= 17 ? 'curto_parcial' : 'longo',
          recoverLabel: lvl >= 17 ? '+1 Curto · Todas Longo' : 'Descanso Longo',
          note: 'Teleporte e ataque extra como Ação Bônus após reduzir inimigo a 0 PV ou acertar ferido.',
        });
      }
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
      if (subId === 'adivinhador' && lvl >= 3) {
        list.push({
          id: 'mago-prodigio',
          label: 'Prodígio (d20s diários)',
          group: 'classe',
          max: lvl >= 14 ? 3 : 2,
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          note: 'Substitui qualquer Teste de D20 seu ou de criatura visível pelos valores rolados hoje.',
        });
      }
      if (subId === 'fr25-lamina-cantante' && lvl >= 3) {
        list.push({
          id: 'mago-cancao-lamina',
          label: 'Canção da Lâmina',
          group: 'classe',
          max: Math.max(1, mods.int),
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          note: `Ação Bônus (1 min): +${Math.max(1, mods.int)} CA, +3 m desloc. e bônus em Concentração (+1 uso na Recup. Arcana).`,
        });
      }
      if (subId === 'au-conjurador' && lvl >= 3) {
        list.push({
          id: 'mago-transposicao-benigna',
          label: 'Transposição Benigna',
          group: 'classe',
          max: Math.max(1, mods.int),
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          note: 'Ação Bônus/Ação: teleporte até 9 m ou troque de lugar com aliado voluntário.',
        });
      }
      if (subId === 'au-encantador' && lvl >= 3) {
        list.push({
          id: 'mago-presenca-hipnotica',
          label: 'Presença Hipnótica',
          group: 'classe',
          max: Math.max(1, mods.int),
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          note: 'Encanta criatura a 1,5 m (CD de magia de Mago).',
        });
      }
      if (subId === 'au-transmutador' && lvl >= 6) {
        list.push({
          id: 'mago-transmutacao-potencializada',
          label: 'Transmutação Potencializada',
          group: 'classe',
          max: Math.max(1, mods.int),
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          note: 'Aumenta o efeito/eficiência das magias de Transmutação.',
        });
      }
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
      if (subId === 'mao-espalmada' && lvl >= 6) {
        list.push({
          id: 'monge-integridade-corporal',
          label: 'Integridade Corporal',
          group: 'classe',
          max: Math.max(1, mods.wis),
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          dieLabel: `1d${maDie}+${mods.wis}`,
          rollDiceCount: 1,
          rollDieSides: maDie,
          rollModifier: mods.wis,
          actionKind: 'heal_roll',
          actionLabel: `Curar 1d${maDie}+${mods.wis}`,
          note: 'Ação Bônus: recupera 1d(Artes Marciais) + SAB em PV.',
        });
      }
      if (subId === 'misericordia' && lvl >= 11) {
        list.push({
          id: 'monge-torrente-cura-dolo',
          label: 'Torrente de Cura e Dolo',
          group: 'classe',
          max: Math.max(1, mods.wis),
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          note: 'Aplica Mão de Cura ou Mão de Dolo sem gastar Foco na Torrente de Golpes.',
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
      if (subId === 'juramento-gloria' && lvl >= 15) {
        list.push({
          id: 'paladino-defesa-gloriosa',
          label: 'Defesa Gloriosa',
          group: 'classe',
          max: Math.max(1, mods.cha),
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          note: 'Reação: concede +CAR na CA contra um ataque e pode contra-atacar se errar.',
        });
      }
      if (subId === 'fr25-juramento-genios-nobres' && lvl >= 15) {
        list.push({
          id: 'paladino-repreensao-elemental',
          label: 'Repreensão Elemental',
          group: 'classe',
          max: Math.max(1, mods.cha),
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          note: 'Reação ao sofrer dano: reduz dano pela metade e devolve dano elemental (Ácido/Elétrico/Gélido/Ígneo/Trovejante).',
        });
      }
      break;
    }
    }

    // ======================== SUBCLASSES LEGADO & HOMEBREW (SCAG / XGE / TCE / D&DU) ========================
    if (subId === 'xge-guardiao-ancestral' && lvl >= 6) {
      list.push({
        id: 'sub-xge-guardiao-escudo',
        label: 'Escudo Espiritual (Guardião Ancestral)',
        group: 'classe',
        max: 0,
        recover: 'passivo',
        recoverLabel: 'Reação em Fúria',
        dieLabel: lvl >= 14 ? '4d6' : lvl >= 10 ? '3d6' : '2d6',
        rollDiceCount: lvl >= 14 ? 4 : lvl >= 10 ? 3 : 2,
        rollDieSides: 6,
        actionKind: 'roll_die',
        actionLabel: 'Reduzir dano',
        note: 'Reação enquanto em Fúria: reduz dano a aliado a até 9 m.',
      });
    }
    if (subId === 'tce-caminho-fera' && lvl >= 10) {
      list.push({
        id: 'sub-tce-fera-infecciosa',
        label: 'Fúria Infecciosa (Fera)',
        group: 'classe',
        max: pb,
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        note: 'Ao acertar com arma natural em Fúria: reação de ataque ou 2d12 Psíquico.',
      });
      if (lvl >= 14) {
        list.push({
          id: 'sub-tce-fera-chamado',
          label: 'Chamado da Caçada (Fera)',
          group: 'classe',
          max: pb,
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          note: 'Concede +1d6 dano/turno a aliados e +5 PV temp. por aliado.',
        });
      }
    }
    if (subId === 'dndu-traz-tremor' && lvl >= 14) {
      list.push({
        id: 'sub-dndu-traz-tremor-esmagamento',
        label: 'Esmagamento Sísmico (Traz-Tremor)',
        group: 'classe',
        max: 1,
        recover: 'curto',
        recoverLabel: 'Curto ou Longo',
        note: `Onda de choque 9 m: ${lvl}+FOR Contundente e Caído (SG DES).`,
      });
    }
    if (subId === 'dndu-chamador-ceus' && lvl >= 10) {
      list.push({
        id: 'sub-dndu-chamador-clima',
        label: 'Rugido Rompe-Céus (Clima)',
        group: 'classe',
        max: 1,
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        note: 'Altera precipitação/vento por 1 hora.',
      });
      if (lvl >= 14) {
        list.push({
          id: 'sub-dndu-chamador-sopro',
          label: 'Sopro do Céu',
          group: 'classe',
          max: 1,
          recover: 'curto',
          recoverLabel: 'Curto ou Longo',
          note: `Cone 18 m: ${lvl}+CON Trovejante, empurrão 6 m, Caído e Ensurdecido.`,
        });
      }
    }
    if (subId === 'xge-colegio-sussurros' && lvl >= 6) {
      list.push({
        id: 'sub-xge-sussurros-manto',
        label: 'Manto de Sussurros',
        group: 'classe',
        max: 1,
        recover: 'curto',
        recoverLabel: 'Curto ou Longo',
        note: 'Captura a sombra de humanoide morto a 9 m (1 h).',
      });
    }
    if (subId === 'tce-colegio-criacao' && lvl >= 6) {
      list.push({
        id: 'sub-tce-criacao-performance',
        label: 'Performance da Criação',
        group: 'classe',
        max: 1,
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        note: 'Cria item não mágico de até 20 × nível PO (sem limite no Nv 14).',
      });
    }
    if (subId === 'dndu-colegio-jornadas' && lvl >= 6) {
      list.push({
        id: 'sub-dndu-jornadas-daqui',
        label: 'Daqui para Acolá (Jornadas)',
        group: 'classe',
        max: Math.max(1, mods.cha),
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        note: 'Ação Bônus ou Reação: teletransporta criatura voluntária até 9 m.',
      });
      if (lvl >= 14) {
        list.push({
          id: 'sub-dndu-jornadas-danca',
          label: 'A Dança Planar',
          group: 'classe',
          max: 3,
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          note: '1 min: teleporte 3 m no início e fim de cada turno.',
        });
      }
    }
    if (subId === 'xge-dominio-sepultura' && lvl >= 6) {
      list.push({
        id: 'sub-xge-sepultura-sentinela',
        label: 'Sentinela na Porta da Morte',
        group: 'classe',
        max: Math.max(1, mods.wis),
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        note: 'Reação: anula acerto crítico contra criatura a 9 m.',
      });
    }
    if (subId === 'tce-dominio-paz' && lvl >= 3) {
      list.push({
        id: 'sub-tce-paz-vinculo',
        label: 'Vínculo Encorajador (Paz)',
        group: 'classe',
        max: pb,
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        note: 'Une até BP criaturas por 10 min (+1d4 em 1 ataque/teste/SG por turno).',
      });
    }
    if (subId === 'tce-dominio-crepusculo' && lvl >= 3) {
      list.push({
        id: 'sub-tce-crepusculo-olhos',
        label: 'Olhos da Noite (Compartilhar)',
        group: 'classe',
        max: 1,
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        note: 'Concede Visão no Escuro 90 m a aliados por 1 hora.',
      });
      if (lvl >= 6) {
        list.push({
          id: 'sub-tce-crepusculo-passos',
          label: 'Passos da Noite (Voo)',
          group: 'classe',
          max: pb,
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          note: 'Ação Bônus na penumbra/escuridão: Voo = deslocamento por 1 min.',
        });
      }
    }
    if (subId === 'dndu-dominio-montanha' && lvl >= 3) {
      list.push({
        id: 'sub-dndu-montanha-egide',
        label: 'Égide da Terra (Reação)',
        group: 'classe',
        max: Math.max(1, mods.wis),
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        note: `Reduz dano físico/energético/venenoso em ${3 + Math.floor(lvl / 2)}.`,
      });
    }
    if (subId === 'dndu-dominio-mar' && lvl >= 3) {
      list.push({
        id: 'sub-dndu-mar-agua',
        label: 'Água Abençoada (Domínio do Mar)',
        group: 'classe',
        max: Math.max(1, mods.wis),
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        note: 'Cria Elixir Aquático, Água Benta ou Água da Vida.',
      });
    }
    if (subId === 'dndu-dominio-viagem' && lvl >= 3) {
      list.push({
        id: 'sub-dndu-viagem-passos',
        label: 'Passos Abençoados (Viagem)',
        group: 'classe',
        max: Math.max(1, mods.wis),
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        note: 'Ação Bônus: Correr, Desengajar ou escapar de agarrão (ou conceder a aliado).',
      });
    }
    if (subId === 'dndu-dominio-inverno' && lvl >= 3) {
      list.push({
        id: 'sub-dndu-inverno-nevasca',
        label: 'Nevasca Divina (Inverno)',
        group: 'classe',
        max: Math.max(1, mods.wis),
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        note: `Aura gélida 3 m: ${pb} Gélido no fim do turno do inimigo.`,
      });
    }
    if (subId === 'xge-circulo-sonhos' && lvl >= 3) {
      list.push({
        id: 'sub-xge-sonhos-bálsamo',
        label: 'Bálsamo da Corte do Verão',
        group: 'classe',
        max: lvl,
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        dieLabel: 'd6',
        note: 'Ação Bônus (36 m): gasta até ½ nível em d6 (cura + 1 PV temp./dado).',
      });
    }
    if (subId === 'xge-circulo-pastor' && lvl >= 3) {
      list.push({
        id: 'sub-xge-pastor-totem',
        label: 'Totem Espiritual (Pastor)',
        group: 'classe',
        max: 1,
        recover: 'curto',
        recoverLabel: 'Curto ou Longo',
        note: 'Invoca espírito Urso, Falcão ou Unicórnio (aura 9 m, 1 min).',
      });
    }
    if (subId === 'dndu-circulo-sementes' && lvl >= 3) {
      list.push({
        id: 'sub-dndu-sementes-crescimento',
        label: 'Crescimento Desenfreado (Sementes)',
        group: 'classe',
        max: 1,
        recover: 'curto',
        recoverLabel: 'Curto ou Longo',
        note: 'Invoca espírito de Flores, Folhas ou Raízes (aura 9 m, 1 min).',
      });
      if (lvl >= 6) {
        list.push({
          id: 'sub-dndu-sementes-ritual',
          label: 'Sementes Mágicas (Semear Magia)',
          group: 'classe',
          max: Math.max(1, mods.wis),
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          note: 'Planta sementes mágicas que podem brotar como espíritos.',
        });
      }
    }
    if (subId === 'xge-cavaleiro' && lvl >= 3) {
      list.push({
        id: 'sub-xge-cavaleiro-ataque',
        label: 'Ataque Resoluto (Cavaleiro)',
        group: 'classe',
        max: Math.max(1, mods.str),
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        note: `Ação Bônus contra criatura marcada: Vantagem e +${Math.floor(lvl / 2)} dano.`,
      });
      if (lvl >= 7) {
        list.push({
          id: 'sub-xge-cavaleiro-manobra',
          label: 'Manobra Defensiva (Cavaleiro)',
          group: 'classe',
          max: Math.max(1, mods.con),
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          dieLabel: '1d8',
          rollDiceCount: 1,
          rollDieSides: 8,
          actionKind: 'roll_die',
          actionLabel: 'Defesa +1d8 CA',
          note: 'Reação: soma 1d8 à CA de aliado adjacente.',
        });
      }
    }
    if (subId === 'xge-samurai' && lvl >= 3) {
      list.push({
        id: 'sub-xge-samurai-espirito',
        label: 'Espírito de Luta (Samurai)',
        group: 'classe',
        max: 3,
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        actionKind: 'temp_hp',
        tempHpAmount: lvl >= 15 ? 15 : lvl >= 10 ? 10 : 5,
        actionLabel: `+${lvl >= 15 ? 15 : lvl >= 10 ? 10 : 5} PV temp`,
        note: 'Ação Bônus: Vantagem em todos os ataques do turno + PV temporários.',
      });
    }
    if (subId === 'tce-cavaleiro-runico' && lvl >= 3) {
      const selectedRunes = character.featureChoices?.['guerreiro_runico_runas'] ?? [];
      list.push({
        id: 'sub-tce-runico-gigante',
        label: 'Poder do Gigante',
        group: 'classe',
        max: pb,
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        note: `Ação Bônus (1 min): tamanho Grande, Vantagem em FOR e +${lvl >= 10 ? '1d8' : '1d6'} dano/turno.`,
      });
      if (lvl >= 7) {
        list.push({
          id: 'sub-tce-runico-escudo',
          label: 'Escudo Rúnico',
          group: 'classe',
          max: pb,
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          note: 'Reação (18 m): força atacante a rerolar o ataque.',
        });
      }
      for (const r of selectedRunes) {
        const labelMap: Record<string, string> = {
          nuvem: 'Runa da Nuvem',
          fogo: 'Runa do Fogo',
          gelo: 'Runa do Gelo',
          pedra: 'Runa da Pedra',
          colina: 'Runa da Colina',
          tempestade: 'Runa da Tempestade',
        };
        list.push({
          id: `sub-tce-runa-${r}`,
          label: labelMap[r] ?? `Runa (${r})`,
          group: 'classe',
          max: lvl >= 15 ? 2 : 1,
          recover: 'curto',
          recoverLabel: 'Curto ou Longo',
          note: 'Invocação ativa da runa gravada.',
        });
      }
    }
    if (subId === 'dndu-dancarino-chamas' && lvl >= 3) {
      list.push({
        id: 'sub-dndu-dancarino-postura',
        label: 'Postura das Chamas',
        group: 'classe',
        max: lvl >= 18 ? 5 : lvl >= 10 ? 4 : 3,
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        dieLabel: lvl >= 15 ? '1d10' : lvl >= 7 ? '1d8' : '1d6',
        note: '1 min: Resistência Gélido/Ígneo e dano Ígneo extra em ataques.',
      });
      if (lvl >= 15) {
        list.push({
          id: 'sub-dndu-dancarino-ignicao',
          label: 'Golpe de Ignição',
          group: 'classe',
          max: 2,
          recover: 'curto',
          recoverLabel: 'Curto ou Longo',
          note: 'Incendeia o alvo (1d10 Ígneo/turno até apagar).',
        });
      }
    }
    if (subId === 'dndu-cavaleiro-vento' && lvl >= 3) {
      list.push({
        id: 'sub-dndu-vento-dados',
        label: 'Dados de Golpe de Vento',
        group: 'classe',
        max: lvl >= 15 ? 6 : lvl >= 7 ? 5 : 4,
        recover: 'curto',
        recoverLabel: 'Curto ou Longo',
        dieLabel: lvl >= 18 ? '1d12' : lvl >= 10 ? '1d10' : '1d8',
        rollDiceCount: 1,
        rollDieSides: lvl >= 18 ? 12 : lvl >= 10 ? 10 : 8,
        actionKind: 'roll_dmg',
        actionLabel: 'Golpe de Vento',
        note: 'Amplia alcance corpo a corpo ou ignora cobertura/alcance longo.',
      });
    }
    if (subId === 'scag-longa-morte' && lvl >= 11) {
      list.push({
        id: 'sub-scag-longa-morte-maestria',
        label: 'Maestria da Morte',
        group: 'classe',
        max: 0,
        recover: 'passivo',
        recoverLabel: '1 Foco por uso',
        note: 'Ao cair a 0 PV, gasta 1 ponto de Foco para ficar com 1 PV.',
      });
    }
    if (subId === 'xge-matador-monstros' && lvl >= 7) {
      list.push({
        id: 'sub-xge-matador-sentido',
        label: 'Sentido do Caçador',
        group: 'classe',
        max: Math.max(1, mods.wis),
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        note: 'Ação: descobre Imunidades, Resistências e Vulnerabilidades de 1 criatura (18 m).',
      });
    }
    if (subId === 'tce-guardiao-enxame' && lvl >= 7) {
      list.push({
        id: 'sub-tce-enxame-mare',
        label: 'Maré Retorcida (Enxame)',
        group: 'classe',
        max: pb,
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        note: 'Ação Bônus: Voo 3 m + pairar por 1 minuto.',
      });
    }
    if (subId === 'dndu-marinheiro' && lvl >= 3) {
      list.push({
        id: 'sub-dndu-marinheiro-empurrao',
        label: 'Golpe da Maré (Empurrão)',
        group: 'classe',
        max: Math.max(1, mods.wis),
        recover: 'curto',
        recoverLabel: 'Curto ou Longo',
        note: 'SG FOR ou empurra alvo 4,5 m ao acertar.',
      });
    }
    if (subId === 'tce-fantasma' && lvl >= 3) {
      list.push({
        id: 'sub-tce-fantasma-lamentacao',
        label: 'Lamentação dos Mortos',
        group: 'classe',
        max: pb,
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        note: 'Ao usar Ataque Furtivo, causa ½ dos dados como Necrótico em 2ª criatura (9 m).',
      });
    }
    if (subId === 'xge-alma-divina' && lvl >= 3) {
      list.push({
        id: 'sub-xge-alma-divina-favorecido',
        label: 'Favorecido pelos Deuses',
        group: 'classe',
        max: 1,
        recover: 'curto',
        recoverLabel: 'Curto ou Longo',
        dieLabel: '2d4',
        rollDiceCount: 2,
        rollDieSides: 4,
        actionKind: 'roll_die',
        actionLabel: '+2d4 no teste',
        note: 'Soma 2d4 em uma salvaguarda ou ataque que falhou.',
      });
    }
    if (subId === 'dndu-magia-elemental' && lvl >= 6) {
      const bonusSp = lvl >= 18 ? 6 : lvl >= 14 ? 5 : lvl >= 10 ? 4 : 3;
      list.push({
        id: 'sub-dndu-elemental-pf-bonus',
        label: 'PF Bônus — Talento Elemental',
        group: 'classe',
        max: bonusSp,
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        note: 'Pontos exclusivos para Metamagia/habilidades da escola elemental escolhida.',
      });
    }
    if (subId === 'dndu-afinidade-cosmica' && lvl >= 18) {
      list.push({
        id: 'sub-dndu-cosmica-eclipse',
        label: 'Eclipse (Afinidade Cósmica)',
        group: 'classe',
        max: 1,
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        note: '1 min: fases Lunar e Solar simultâneas, Voo e Resistência Radiante.',
      });
    }
    if (subId === 'xge-lamina-amaldicoada' && lvl >= 3) {
      list.push({
        id: 'sub-xge-lamina-maldicao',
        label: 'Maldição da Lâmina',
        group: 'classe',
        max: 1,
        recover: 'curto',
        recoverLabel: 'Curto ou Longo',
        note: `Ação Bônus (9 m, 1 min): +${pb} dano, Crítico em 19–20 e cura ao zerar o alvo.`,
      });
    }
    if (subId === 'tce-insondavel' && lvl >= 3) {
      list.push({
        id: 'sub-tce-insondavel-tentaculo',
        label: 'Tentáculo das Profundezas',
        group: 'classe',
        max: pb,
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        dieLabel: lvl >= 10 ? '2d8' : '1d8',
        rollDiceCount: lvl >= 10 ? 2 : 1,
        rollDieSides: 8,
        actionKind: 'roll_dmg',
        actionLabel: 'Golpe Tentáculo',
        note: 'Ação Bônus: invoca/ataca com tentáculo (Gélido e −3 m deslocamento).',
      });
    }
    if (subId === 'tce-genio' && lvl >= 6) {
      list.push({
        id: 'sub-tce-genio-voo',
        label: 'Presente Elemental (Voo)',
        group: 'classe',
        max: pb,
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        note: 'Ação Bônus: Voo 9 m com pairar por 10 min.',
      });
    }
    if (subId === 'dndu-o-dragao' && lvl >= 3) {
      const poolDice = 1 + Math.floor(lvl / 2);
      const maxPerUse = Math.floor((pb + 1) / 2);
      list.push({
        id: 'sub-dndu-dragao-sopro',
        label: 'Sopro do Verme (Reserva d6)',
        group: 'classe',
        max: poolDice,
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        dieLabel: `até ${maxPerUse}d6/uso`,
        rollDiceCount: maxPerUse,
        rollDieSides: 6,
        actionKind: 'roll_dmg',
        actionLabel: `Sopro ${maxPerUse}d6`,
        note: 'Ação Bônus: gasta até (BP+1)/2 dados d6 da reserva.',
      });
      if (lvl >= 10) {
        list.push({
          id: 'sub-dndu-dragao-escamas',
          label: 'Escamas Eternas',
          group: 'classe',
          max: 1,
          recover: 'curto',
          recoverLabel: 'Curto ou Longo',
          note: 'Reação: Resistência a físico e Imunidade ao dano do patrono até o fim do próximo turno.',
        });
      }
      if (lvl >= 14) {
        list.push({
          id: 'sub-dndu-dragao-asas',
          label: 'Asas do Terror',
          group: 'classe',
          max: 1,
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          note: 'Ação (1 min): Voo = deslocamento, 2d6+CAR em 3 m e medo em 18 m.',
        });
      }
    }
    if (subId === 'tce-cantar-laminas' && lvl >= 3) {
      list.push({
        id: 'sub-tce-cantar-laminas',
        label: 'Canção da Lâmina (Bladesong)',
        group: 'classe',
        max: pb,
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        note: `Ação Bônus (1 min): +${Math.max(1, mods.int)} CA/Concentração e +3 m deslocamento.`,
      });
    }
    if (subId === 'tce-ordem-escribas' && lvl >= 6) {
      list.push({
        id: 'sub-tce-escribas-mente',
        label: 'Mente Desperta (Conjur. remota)',
        group: 'classe',
        max: pb,
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        note: 'Conjura magias usando o espaço ocupado pela Mente Desperta.',
      });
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

    // ── EFA (Eberron: Forge of the Artificer) ──
    case 'efa-khoravar': {
      list.push({
        id: 'especie-khoravar-letargia',
        label: 'Resiliência à Letargia',
        group: 'especie',
        max: 1,
        recover: 'longo',
        recoverLabel: '1d4 Descansos Longos',
        note: 'Converte falha em SG contra Inconsciente em sucesso automático.',
      });
      break;
    }
    case 'efa-transmorfo': {
      const thp = pb + lvl;
      list.push({
        id: 'especie-transmorfo-transformacao',
        label: 'Transformação (Transmorfo)',
        group: 'especie',
        max: pb,
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        toggleKey: 'transmorfo-transformacao',
        toggleLabel: 'Transformado (1 min)',
        actionKind: 'temp_hp',
        tempHpAmount: thp,
        actionLabel: `+${thp} PV temp`,
        toggleEffectNote: `Recebe ${thp} PV temporários e o benefício da linhagem.`,
      });
      break;
    }

    // ── Legado (VGTM / MTOF) ──
    case 'vgtm-firbolg': {
      list.push({
        id: 'especie-firbolg-magia',
        label: 'Magia Firbolg (Detectar/Disfarçar)',
        group: 'especie',
        max: 1,
        recover: 'curto',
        recoverLabel: 'Curto ou Longo',
        note: 'Conjura Detectar Magia ou Disfarçar-se sem gastar espaço.',
      });
      list.push({
        id: 'especie-firbolg-passo',
        label: 'Passo Oculto (Invisibilidade)',
        group: 'especie',
        max: 1,
        recover: 'curto',
        recoverLabel: 'Curto ou Longo',
        note: 'Ação Bônus: invisível até o início do próximo turno.',
      });
      break;
    }
    case 'vgtm-povo-lagarto': {
      list.push({
        id: 'especie-lagarto-mandibulas',
        label: 'Mandíbulas Famintas',
        group: 'especie',
        max: 1,
        recover: 'curto',
        recoverLabel: 'Curto ou Longo',
        actionKind: 'temp_hp',
        tempHpAmount: Math.max(1, mods.con),
        actionLabel: `+${Math.max(1, mods.con)} PV temp`,
        note: 'Ação Bônus: ataque de mordida e PV temporários = CON.',
      });
      break;
    }
    case 'vgtm-tritao': {
      list.push({
        id: 'especie-tritao-magias',
        label: 'Controlar Ar e Água (1×/magia)',
        group: 'especie',
        max: lvl >= 5 ? 3 : lvl >= 3 ? 2 : 1,
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        note: '1 uso gratuito de Névoa Obscurecente, Lufada de Vento (Nv 3) e Muralha de Água (Nv 5).',
      });
      break;
    }
    case 'vgtm-goblin': {
      list.push({
        id: 'especie-goblin-furia',
        label: 'Fúria dos Pequenos',
        group: 'especie',
        max: 1,
        recover: 'curto',
        recoverLabel: 'Curto ou Longo',
        note: `Causa +${lvl} de dano extra contra criatura maior que você.`,
      });
      break;
    }
    case 'vgtm-hobgoblin': {
      list.push({
        id: 'especie-hobgoblin-honra',
        label: 'Salvar a Honra',
        group: 'especie',
        max: 1,
        recover: 'curto',
        recoverLabel: 'Curto ou Longo',
        note: 'Soma até +5 (número de aliados visíveis a 9 m) em teste/ataque/SG que falhou.',
      });
      break;
    }
    case 'vgtm-kobold': {
      list.push({
        id: 'especie-kobold-implorar',
        label: 'Rastejar, Encolher e Implorar',
        group: 'especie',
        max: 1,
        recover: 'curto',
        recoverLabel: 'Curto ou Longo',
        note: 'Ação: aliados têm Vantagem contra inimigos a 3 m até seu próximo turno.',
      });
      break;
    }
    case 'mtof-gith': {
      if (lvl >= 3) {
        list.push({
          id: 'especie-gith-nv3',
          label: `Psiônica Gith (${character.lineageId === 'mtof-githyanki' ? 'Salto' : 'Escudo'})`,
          group: 'especie',
          max: 1,
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          note: '1 conjuração gratuita sem espaço de magia.',
        });
      }
      if (lvl >= 5) {
        list.push({
          id: 'especie-gith-nv5',
          label: `Psiônica Gith (${character.lineageId === 'mtof-githyanki' ? 'Passo Nebuloso' : 'Detectar Pensamentos'})`,
          group: 'especie',
          max: 1,
          recover: 'longo',
          recoverLabel: 'Descanso Longo',
          note: '1 conjuração gratuita sem espaço de magia.',
        });
      }
      break;
    }

    // ── Homebrew (D&DU) ──
    case 'anao': {
      if (character.lineageId === 'dndu-anao-brasas') {
        list.push({
          id: 'especie-anao-brasas-corpo',
          label: 'Corpo Aquecido (Anão das Brasas)',
          group: 'especie',
          max: 1,
          recover: 'curto',
          recoverLabel: 'Curto ou Longo',
          note: `Causa ${pb} dano Ígneo ao iniciar turno agarrando ou agarrado.`,
        });
      }
      break;
    }
    case 'dndu-fairy': {
      if (character.lineageId === 'dndu-sprite') {
        list.push({
          id: 'especie-sprite-visao',
          label: 'Visão do Coração (Sprite)',
          group: 'especie',
          max: 1,
          recover: 'curto',
          recoverLabel: 'Curto ou Longo',
          note: 'Sente estado emocional/alinhamento de criatura tocada.',
        });
      }
      break;
    }
    case 'dndu-genasi': {
      list.push({
        id: 'especie-genasi-detectar',
        label: 'Sintonia Elemental (Detectar Magia)',
        group: 'especie',
        max: 1,
        recover: 'longo',
        recoverLabel: 'Descanso Longo',
        note: '1 conjuração gratuita de Detectar Magia sem espaço.',
      });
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
  for (const r of computeExtraFeatResources(character, computed.activeFeats ?? [], pb)) {
    if (!list.some((existing) => existing.id === r.id)) {
      list.push(r);
    }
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

  // Bruxo recupera todos os espaços de Pacto no Descanso Curto (e todas as classes no Longo).
  // Em multiclasse Bruxo + conjurador padrão, espaços padrão só retornam no Descanso Longo.
  const STANDARD_CASTER_IDS = new Set([
    'artifice',
    'bardo',
    'clerigo',
    'druida',
    'feiticeiro',
    'guardiao',
    'mago',
    'paladino',
  ]);
  const THIRD_CASTER_SUBCLASS_IDS = new Set([
    'cavaleiro-mistico',
    'trapaceiro-arcano',
  ]);
  const entries = getEffectiveClassEntries(character);
  const hasWarlock = entries.some((e) => e.classId === 'bruxo');
  const hasStandardCaster = entries.some(
    (e) =>
      STANDARD_CASTER_IDS.has(e.classId) ||
      (e.subclassId ? THIRD_CASTER_SUBCLASS_IDS.has(e.subclassId) && e.level >= 3 : false)
  );
  const resetSpellSlots = restType === 'longo' || (hasWarlock && !hasStandardCaster);
  if (restType === 'curto' && hasWarlock) {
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

/**
 * Recupera espaços de magia gastos (até o círculo máximo permitido, padrão 5º)
 * usando um orçamento total de círculos (ex.: Recuperação Arcana / Natural = ⌈nível/2⌉).
 * Prioriza os maiores círculos gastos que caibam no orçamento.
 */
export function recoverSpellSlotsByBudget(
  usedSlots: Record<number, number>,
  budget: number,
  maxCircle = 5
): { nextUsedSlots: Record<number, number>; recovered: { circle: number; count: number }[] } {
  const nextUsedSlots: Record<number, number> = { ...usedSlots };
  const recoveredMap = new Map<number, number>();
  let remaining = Math.max(0, Math.floor(budget));

  for (let circle = maxCircle; circle >= 1 && remaining > 0; circle--) {
    const spent = nextUsedSlots[circle] ?? 0;
    if (spent <= 0) continue;
    const canRecover = Math.min(spent, Math.floor(remaining / circle));
    if (canRecover > 0) {
      nextUsedSlots[circle] = spent - canRecover;
      if (nextUsedSlots[circle] === 0) delete nextUsedSlots[circle];
      recoveredMap.set(circle, canRecover);
      remaining -= canRecover * circle;
    }
  }

  const recovered = Array.from(recoveredMap.entries())
    .sort((a, b) => b[0] - a[0])
    .map(([circle, count]) => ({ circle, count }));

  return { nextUsedSlots, recovered };
}
