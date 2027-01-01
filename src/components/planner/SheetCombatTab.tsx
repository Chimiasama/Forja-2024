import { useState } from 'react';
import { Dices, Plus, Swords, X } from 'lucide-react';
import {
  AbilityKey,
  Character,
  CharacterClass,
  ComputedCharacter,
  RollLogEntry,
  Subclass,
} from '../../types/dnd2024';
import { COMPENDIUM } from '../../data';
import {
  formatDamageFormula,
  formatModifier,
  getConcentrationDc,
  getConditionRollModifiers,
  rollWeaponDamageWithExtras,
} from '../../rules/calculator';
import { getEffectiveClassEntries } from '../../rules/multiclass';
import { CharacterResource, getMartialArtsDieSides } from '../../rules/resources';
import { applyEquipmentLoadout, unequipWeaponId } from '../../rules/economy';
import {
  getArcaneArcherShotsMaxCount,
  getArtificerActiveItemsMaxCount,
  getArtificerBlueprintsMaxCount,
  getBattleMasterManeuversMaxCount,
} from '../../rules/classChoices';
import {
  ARQUEIRO_ARCANO_DISPAROS,
  ARTIFICE_PROJETOS_ITEM_MAGICO,
  GOLPE_ASTUTO_OPCOES,
  GOLPE_BRUTAL_OPCOES,
} from '../../data/classChoices';
import { ALL_DAMAGE_TYPE_OPTIONS, ARTIFICER_WILDCARD_IDS } from '../../rules/featEffects';

export interface SheetCombatTabProps {
  character: Character;
  computed: ComputedCharacter;
  cls: CharacterClass | undefined;
  subclass: Subclass | undefined;
  remainingHitDice: number;
  liveResources: CharacterResource[];
  hasDurable: boolean;
  hasWarCaster: boolean;
  poolHealAmount: string;
  setPoolHealAmount: (val: string) => void;
  onUpdateCharacter: (updater: (c: Character) => Character) => void;
  onRoll: (entry: RollLogEntry) => void;
  rollD20WithRules: (
    label: string,
    modifier: number,
    options?: {
      advReasons?: string[];
      disReasons?: string[];
      autoFailReason?: string;
      situationalNote?: string;
      action?: RollLogEntry['action'];
    }
  ) => RollLogEntry;
  applyHpChange: (delta: number) => void;
  setExhaustion: (lvl: number) => void;
  handleRollDeathSave: () => void;
  adjustResourceUse: (resId: string, max: number, deltaSpent: number) => void;
  handleResourceAction: (res: CharacterResource) => void;
  toggleCondition: (condId: string) => void;
  setRestNotice: (msg: string | null) => void;
  onOpenEquipWeapons: () => void;
  onOpenClassChoice?: (choiceKey: string) => void;
  onOpenCombatMode?: () => void;
}

export function SheetCombatTab({
  character,
  computed,
  cls,
  subclass,
  remainingHitDice,
  liveResources,
  hasDurable,
  hasWarCaster,
  poolHealAmount,
  setPoolHealAmount,
  onUpdateCharacter,
  onRoll,
  rollD20WithRules,
  applyHpChange,
  setExhaustion,
  handleRollDeathSave,
  adjustResourceUse,
  handleResourceAction,
  toggleCondition,
  setRestNotice,
  onOpenEquipWeapons,
  onOpenClassChoice,
  onOpenCombatMode,
}: SheetCombatTabProps) {
  const [hpDelta, setHpDelta] = useState<string>('1');
  const [concDamage, setConcDamage] = useState<string>('10');
  const [showCombatConditionPicker, setShowCombatConditionPicker] = useState(false);
  const [showAllManeuvers, setShowAllManeuvers] = useState(false);

  return (
    <div className="space-y-6">
      {/* Banner de atalho para Modo Combate em Tela Cheia */}
      {onOpenCombatMode && (
        <div className="p-3.5 rounded-xl border border-[#7F1D1D]/35 dark:border-[#B8322E]/45 bg-[#7F1D1D]/5 dark:bg-[#B8322E]/15 flex flex-wrap items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-[#7F1D1D]/15 dark:bg-[#B8322E]/30 flex items-center justify-center shrink-0">
              <Swords className="w-4 h-4 text-[#7F1D1D] dark:text-[#FCA5A5]" />
            </div>
            <div className="min-w-0">
              <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                Modo Combate em Tela Cheia
              </h3>
              <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8] truncate">
                Visão focada com controle rápido de PV, CA, ataques e espaços de magia
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenCombatMode}
            className="px-3 py-1.5 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-bold hover:bg-[#651717] dark:hover:bg-[#9E2824] cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5 shadow-sm transition-colors"
          >
            <Swords className="w-3.5 h-3.5" />
            Abrir Tela Cheia
          </button>
        </div>
      )}
      {/* Transparência de CA sem Armadura concorrente (multiclasse / talentos / espécies) */}
      {computed.armorClassAlternatives && computed.armorClassAlternatives.length > 0 && (
        <div className="p-3 rounded-lg border border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] text-[11px] space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
              CA sem Armadura — Fórmula ativa (não acumulativa)
            </span>
            <span className="font-mono font-bold text-[#7F1D1D] dark:text-[#FCA5A5]">
              CA {computed.armorClass}
            </span>
          </div>
          <p className="text-[#15803D] dark:text-[#4ADE80] font-medium">
            Vencedora: {computed.unarmoredAcWinner ?? computed.armorClassFormula}
          </p>
          <p className="text-[#57534E] dark:text-[#94A3B8]">
            Descartadas:{' '}
            {computed.armorClassAlternatives
              .map((alt) => `${alt.formula} (= ${alt.ac})`)
              .join(' · ')}
          </p>
        </div>
      )}

      {/* Magias e efeitos temporários ativos na CA (D&D 2024) */}
      <div className="p-3 rounded-lg border border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] space-y-2 text-[11px]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
            Efeitos mágicos ativos na CA
          </span>
          <span className="font-mono text-[#57534E] dark:text-[#94A3B8]">
            {computed.armorClassFormula}
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              {
                key: 'ca-armadura-arcana',
                label: 'Armadura Arcana (13+DES)',
                title: 'Apenas sem armadura. Substitui a fórmula base (não acumula com outra base).',
                disabled: Boolean(character.equippedArmorId),
              },
              {
                key: 'ca-escudo-da-fe',
                label: 'Escudo da Fé (+2)',
                title: 'Bônus cumulativo de +2 na CA (Concentração).',
                disabled: false,
              },
              {
                key: 'ca-escudo-arcano',
                label: 'Égide (+5)',
                title: 'Reação: +5 na CA até o início do próximo turno.',
                disabled: false,
              },
              {
                key: 'ca-pele-de-arvore',
                label: 'Pele de Árvore (mín. 17)',
                title: 'D&D 2024: sua CA não pode ser menor que 17, mesmo com armadura.',
                disabled: false,
              },
              {
                key: 'ca-velocidade',
                label: 'Velocidade (+2)',
                title: 'Bônus cumulativo de +2 na CA (Concentração).',
                disabled: false,
              },
              {
                key: 'ca-cobertura-parcial',
                label: 'Cobertura Parcial (+2)',
                title: 'Cobertura Parcial: +2 na CA (não acumula com Cobertura 3/4).',
                disabled: false,
              },
              {
                key: 'ca-cobertura-34',
                label: 'Cobertura 3/4 (+5)',
                title: 'Cobertura de Três Quartos: +5 na CA (substitui Cobertura Parcial).',
                disabled: false,
              },
            ] as const
          ).map((eff) => {
            const active = Boolean(character.activeToggles?.[eff.key]);
            return (
              <button
                key={eff.key}
                type="button"
                disabled={eff.disabled && !active}
                title={
                  eff.disabled && !active
                    ? 'Exige estar sem armadura vestida.'
                    : eff.title
                }
                aria-pressed={active}
                onClick={() =>
                  onUpdateCharacter((p) => {
                    const nextToggles = {
                      ...(p.activeToggles ?? {}),
                      [eff.key]: !active,
                    };
                    if (!active && eff.key === 'ca-cobertura-34') {
                      nextToggles['ca-cobertura-parcial'] = false;
                    } else if (!active && eff.key === 'ca-cobertura-parcial') {
                      nextToggles['ca-cobertura-34'] = false;
                    }
                    return { ...p, activeToggles: nextToggles };
                  })
                }
                className={`px-2.5 py-1 rounded-full border text-[11px] font-medium transition-colors disabled:opacity-45 disabled:cursor-not-allowed ${
                  active
                    ? 'bg-[#7F1D1D] dark:bg-[#B8322E] border-[#7F1D1D] dark:border-[#B8322E] text-white cursor-pointer'
                    : 'border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#161A22] text-[#44403C] dark:text-[#CBD5E1] hover:border-[#7F1D1D]/50 cursor-pointer'
                }`}
              >
                {eff.label}
              </button>
            );
          })}
        </div>
        {character.activeToggles?.['ca-escudo-da-fe'] &&
          character.activeToggles?.['ca-velocidade'] && (
            <p className="text-[11px] font-medium text-[#B45309] dark:text-[#FBBF24]">
              Atenção: Escudo da Fé e Velocidade exigem Concentração — em D&amp;D 2024 você só pode manter 1 magia de Concentração por vez.
            </p>
          )}
      </div>

      {/* Ajuste rápido de PV + Exaustão + Morte */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 rounded-lg border border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] space-y-3">
          <div className="flex items-baseline justify-between">
            <span className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
              Controle de PV
            </span>
            <span className="font-mono text-[11px] text-[#57534E] dark:text-[#94A3B8] tabular-nums">
              DV: {remainingHitDice}/{character.level} d{computed.hitDie}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="number"
              min={1}
              value={hpDelta}
              onChange={(e) => setHpDelta(e.target.value)}
              aria-label="Valor de dano ou cura"
              className="w-16 px-2 py-1.5 rounded border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] font-mono text-sm text-center"
            />
            <button
              type="button"
              onClick={() => applyHpChange(-(Number(hpDelta) || 1))}
              className="flex-1 px-3 py-1.5 rounded bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-medium cursor-pointer"
            >
              Dano
            </button>
            <button
              type="button"
              title="Aplica metade do dano (arredondado para baixo) — útil para resistências ou salvaguarda bem-sucedida"
              onClick={() => applyHpChange(-Math.floor((Number(hpDelta) || 1) / 2))}
              className="px-2.5 py-1.5 rounded border border-[#7F1D1D]/40 dark:border-[#DC4C46]/50 text-[#7F1D1D] dark:text-[#FCA5A5] text-xs font-medium cursor-pointer"
            >
              ½ dano
            </button>
            <button
              type="button"
              onClick={() => applyHpChange(Number(hpDelta) || 1)}
              className="flex-1 px-3 py-1.5 rounded bg-[#166534] dark:bg-[#15803D] text-white text-xs font-medium cursor-pointer"
            >
              Curar
            </button>
          </div>
          <label className="flex items-center justify-between text-xs text-[#57534E] dark:text-[#94A3B8]">
            <span>PV temporários</span>
            <input
              type="number"
              min={0}
              value={character.tempHp}
              onChange={(e) =>
                onUpdateCharacter((p) => ({
                  ...p,
                  tempHp: Math.max(0, Number(e.target.value) || 0),
                }))
              }
              className="w-16 px-2 py-1 rounded border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] font-mono text-xs text-right"
            />
          </label>
        </div>

        <div className="p-4 rounded-lg border border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                Exaustão 2024
              </p>
              <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                {character.exhaustionLevel === 0
                  ? 'Sem penalidades'
                  : `−${computed.exhaustionPenalty} em Testes D20`}
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setExhaustion(character.exhaustionLevel - 1)}
                className="w-7 h-7 rounded border border-[#DCD7CD] dark:border-[#2B3342] font-mono text-sm cursor-pointer"
              >
                −
              </button>
              <span className="font-mono text-base font-bold w-5 text-center text-[#7F1D1D] dark:text-[#F87171]">
                {character.exhaustionLevel}
              </span>
              <button
                type="button"
                onClick={() => setExhaustion(character.exhaustionLevel + 1)}
                className="w-7 h-7 rounded border border-[#DCD7CD] dark:border-[#2B3342] font-mono text-sm cursor-pointer"
              >
                +
              </button>
            </div>
          </div>

          <div className="pt-2 border-t border-[#E5E2DA] dark:border-[#262D3B] space-y-2 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span className="text-[#57534E] dark:text-[#94A3B8]">Salva:</span>
                {[1, 2, 3].map((n) => (
                  <button
                    key={n}
                    type="button"
                    aria-label={`Sucesso ${n}`}
                    onClick={() =>
                      onUpdateCharacter((p) => ({
                        ...p,
                        deathSaves: {
                          ...p.deathSaves,
                          successes: p.deathSaves.successes === n ? n - 1 : n,
                        },
                      }))
                    }
                    className={`w-3.5 h-3.5 rounded-full border cursor-pointer ${
                      character.deathSaves.successes >= n
                        ? 'bg-[#16A34A] border-[#16A34A]'
                        : 'border-[#94A3B8]'
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[#57534E] dark:text-[#94A3B8]">Falha:</span>
                {[1, 2, 3].map((n) => (
                  <button
                    key={n}
                    type="button"
                    aria-label={`Falha ${n}`}
                    onClick={() =>
                      onUpdateCharacter((p) => ({
                        ...p,
                        deathSaves: {
                          ...p.deathSaves,
                          failures: p.deathSaves.failures === n ? n - 1 : n,
                        },
                      }))
                    }
                    className={`w-3.5 h-3.5 rounded-full border cursor-pointer ${
                      character.deathSaves.failures >= n
                        ? 'bg-[#DC2626] border-[#DC2626]'
                        : 'border-[#94A3B8]'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={handleRollDeathSave}
                title={
                  hasDurable
                    ? 'Resistente: Vantagem em Salvaguarda contra Morte'
                    : 'Rolar d20 (1 = 2 falhas, 20 = +1 PV)'
                }
                className="inline-flex items-center gap-1 px-2 py-1 rounded border border-[#DCD7CD] dark:border-[#2B3342] text-[10px] font-semibold hover:border-[#9B2C2C] cursor-pointer"
              >
                <Dices className="w-3 h-3" />
                Rolar Morte
              </button>
            </div>

            {/* Concentração (Apêndice C p. 364–365) */}
            <div className="pt-2 border-t border-[#E5E2DA] dark:border-[#262D3B] flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                Concentração (dano):
              </span>
              <div className="flex items-center gap-1.5">
                <input
                  type="number"
                  min={1}
                  placeholder="0"
                  value={concDamage}
                  onChange={(e) => setConcDamage(e.target.value)}
                  aria-label="Dano sofrido para teste de Concentração"
                  title="Digite o dano sofrido para calcular a CD (máx. 10 ou metade do dano, até 30)"
                  className="w-16 px-2 py-1 rounded border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] text-[#1C1917] dark:text-[#F1F5F9] font-mono text-xs text-center tabular-nums"
                />
                <button
                  type="button"
                  onClick={() => {
                    const dmg = Math.max(0, Number(concDamage) || 0);
                    const dc = getConcentrationDc(dmg);
                    const cond = getConditionRollModifiers(computed, 'concentration');
                    const r = rollD20WithRules(
                      `Concentração (CD ${dc})`,
                      computed.savingThrows.con.modifier,
                      {
                        autoFailReason: cond.autoFailReason,
                        advReasons: [
                          ...cond.advReasons,
                          ...(hasWarCaster ? ['Conjurador Bélico'] : []),
                        ],
                        disReasons: cond.disReasons,
                      }
                    );
                    setRestNotice(
                      cond.autoFailReason
                        ? `Concentração (CD ${dc}): ${cond.autoFailReason}`
                        : `Concentração (CD ${dc}): resultado ${r.total} — ${
                            r.total >= dc ? 'Manteve!' : 'Perdeu!'
                          }`
                    );
                  }}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#FAF5F5] dark:bg-[#2A191B] text-[#7F1D1D] dark:text-[#FCA5A5] font-mono text-[10px] font-semibold cursor-pointer"
                >
                  <Dices className="w-3 h-3" />
                  CD {getConcentrationDc(Number(concDamage) || 0)}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Resistências ativas derivadas de escolhas de classe/subclasse */}
      {computed.resistances && computed.resistances.length > 0 && (
        <div className="px-3 py-2 rounded-lg border border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] flex flex-wrap items-center gap-2 text-xs">
          <span className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">Resistências:</span>
          <span className="text-[#57534E] dark:text-[#CBD5E1]">
            {computed.resistances.join(' · ')}
          </span>
        </div>
      )}

      {/* Recursos da Classe, Espécie e Talentos (Todas as 12 Classes + 10 Espécies) */}
      {liveResources.length > 0 && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between border-b border-[#EFEDE7] dark:border-[#232A37] pb-1.5">
            <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
              Recursos de Classe, Espécie e Talentos
            </h3>
            <span className="text-[10px] text-[#57534E] dark:text-[#94A3B8]">
              Recuperação automática nos descansos
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {liveResources.map((res) => {
              const spent = character.resourceUses?.[res.id] ?? 0;
              const avail = res.max > 0 ? Math.max(0, res.max - spent) : 0;
              const toggleActive = res.toggleKey
                ? Boolean(character.activeToggles?.[res.toggleKey])
                : false;
              return (
                <div
                  key={res.id}
                  className="p-3 rounded-lg border border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] space-y-2 text-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-bold text-[#1C1917] dark:text-[#F1F5F9] truncate">
                        {res.label}
                      </p>
                      <span className="text-[10px] text-[#78716C] dark:text-[#94A3B8]">
                        {res.group === 'classe'
                          ? 'Classe'
                          : res.group === 'especie'
                            ? 'Espécie'
                            : 'Talento'}{' '}
                        · {res.recoverLabel}
                      </span>
                    </div>
                    {res.max > 0 && (
                      <div className="flex items-center gap-1 shrink-0 tabular-nums">
                        <button
                          type="button"
                          disabled={avail <= 0}
                          onClick={() => adjustResourceUse(res.id, res.max, 1)}
                          className="w-6 h-6 rounded border border-[#DCD7CD] dark:border-[#2B3342] font-mono text-xs cursor-pointer disabled:opacity-35"
                        >
                          −
                        </button>
                        <span className="font-mono text-xs font-bold text-[#7F1D1D] dark:text-[#F87171] min-w-[38px] text-center">
                          {avail}/{res.max}
                        </span>
                        <button
                          type="button"
                          disabled={spent <= 0}
                          onClick={() => adjustResourceUse(res.id, res.max, -1)}
                          className="w-6 h-6 rounded border border-[#DCD7CD] dark:border-[#2B3342] font-mono text-xs cursor-pointer disabled:opacity-35"
                        >
                          +
                        </button>
                      </div>
                    )}
                  </div>

                  {res.note && (
                    <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8] leading-snug">
                      {res.note}
                    </p>
                  )}

                  {toggleActive && res.toggleEffectNote && (
                    <p className="text-[11px] text-[#15803D] dark:text-[#4ADE80] font-medium">
                      Ativo: {res.toggleEffectNote}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-1.5">
                    {res.toggleKey && (
                      <button
                        type="button"
                        onClick={() => {
                          if (toggleActive) {
                            onUpdateCharacter((p) => ({
                              ...p,
                              activeToggles: {
                                ...(p.activeToggles ?? {}),
                                [res.toggleKey!]: false,
                              },
                            }));
                          } else {
                            if (res.max > 0 && avail <= 0) return;
                            onUpdateCharacter((p) => ({
                              ...p,
                              activeToggles: {
                                ...(p.activeToggles ?? {}),
                                [res.toggleKey!]: true,
                              },
                              resourceUses:
                                res.max > 0
                                  ? {
                                      ...(p.resourceUses ?? {}),
                                      [res.id]: spent + 1,
                                    }
                                  : p.resourceUses,
                            }));
                          }
                        }}
                        disabled={!toggleActive && res.max > 0 && avail <= 0}
                        className={`px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                          toggleActive
                            ? 'bg-[#166534] dark:bg-[#15803D] text-white'
                            : 'bg-[#7F1D1D] dark:bg-[#B8322E] text-white'
                        }`}
                      >
                        {toggleActive ? 'Encerrar' : `Ativar ${res.toggleLabel ?? ''}`}
                      </button>
                    )}

                    {res.actionKind === 'pool_heal' ? (
                      <>
                        <input
                          type="number"
                          min={1}
                          max={Math.max(1, avail)}
                          value={poolHealAmount}
                          onChange={(e) => setPoolHealAmount(e.target.value)}
                          aria-label="Pontos de Imposição das Mãos"
                          className="w-12 px-1.5 py-1 rounded border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] font-mono text-[11px] text-center"
                        />
                        <button
                          type="button"
                          disabled={avail <= 0}
                          onClick={() => handleResourceAction(res)}
                          className="px-2.5 py-1 rounded bg-[#166534] dark:bg-[#15803D] text-white text-[11px] font-semibold cursor-pointer disabled:opacity-40"
                        >
                          {res.actionLabel}
                        </button>
                      </>
                    ) : res.actionLabel ? (
                      <button
                        type="button"
                        disabled={res.max > 0 && avail <= 0 && !res.toggleKey}
                        onClick={() => handleResourceAction(res)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] text-[11px] font-semibold text-[#7F1D1D] dark:text-[#FCA5A5] hover:border-[#9B2C2C] cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        <Dices className="w-3 h-3" />
                        {res.actionLabel}
                      </button>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Ataques */}
      <div className="space-y-2">
        <div className="flex items-center justify-between border-b border-[#EFEDE7] dark:border-[#232A37] pb-2">
          <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
            Ataques e Maestrias de Arma
          </h3>
          <button
            type="button"
            onClick={onOpenEquipWeapons}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#7F1D1D] dark:text-[#F87171] hover:underline cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Equipar armas
          </button>
        </div>

        {(character.loadouts ?? []).length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pb-2 border-b border-[#EFEDE7] dark:border-[#232A37]">
            <span className="text-[10px] font-semibold uppercase tracking-wide text-[#57534E] dark:text-[#94A3B8] mr-1">
              Grupos:
            </span>
            {(character.loadouts ?? []).map((lo) => {
              const isActive = character.activeLoadoutId === lo.id;
              return (
                <button
                  key={lo.id}
                  type="button"
                  onClick={() => onUpdateCharacter((p) => applyEquipmentLoadout(p, lo))}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-medium border cursor-pointer transition-colors ${
                    isActive
                      ? 'bg-[#7F1D1D] dark:bg-[#B8322E] text-white border-transparent'
                      : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#1C1917] dark:text-[#E2E8F0] hover:border-[#9B2C2C]'
                  }`}
                >
                  {lo.name}
                </button>
              );
            })}
          </div>
        )}

        {/* Alternadores rápidos de modificadores de dano (todas as classes/espécies) */}
        {(() => {
          const combatToggles = liveResources.filter(
            (r) => r.toggleKey && r.toggleKey !== 'forma-grande'
          );
          if (combatToggles.length === 0) return null;
          return (
            <div className="flex flex-wrap items-center gap-1.5 pb-2 border-b border-[#EFEDE7] dark:border-[#232A37]">
              <span className="text-[10px] font-semibold uppercase tracking-wide text-[#57534E] dark:text-[#94A3B8] mr-1">
                Ativos no dano:
              </span>
              {combatToggles.map((res) => {
                const key = res.toggleKey!;
                const isOn = Boolean(character.activeToggles?.[key]);
                const spent = character.resourceUses?.[res.id] ?? 0;
                const avail = res.max > 0 ? Math.max(0, res.max - spent) : 0;
                const lockedOut = !isOn && res.max > 0 && avail <= 0;
                return (
                  <button
                    key={res.id}
                    type="button"
                    disabled={lockedOut}
                    title={res.toggleEffectNote ?? res.note}
                    onClick={() => {
                      if (isOn) {
                        onUpdateCharacter((p) => ({
                          ...p,
                          activeToggles: { ...(p.activeToggles ?? {}), [key]: false },
                        }));
                      } else {
                        if (lockedOut) return;
                        onUpdateCharacter((p) => ({
                          ...p,
                          activeToggles: { ...(p.activeToggles ?? {}), [key]: true },
                          resourceUses:
                            res.max > 0
                              ? { ...(p.resourceUses ?? {}), [res.id]: spent + 1 }
                              : p.resourceUses,
                        }));
                      }
                    }}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-medium border cursor-pointer transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${
                      isOn
                        ? 'bg-[#166534] dark:bg-[#15803D] text-white border-transparent'
                        : 'border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#161A22] text-[#1C1917] dark:text-[#E2E8F0] hover:border-[#9B2C2C]'
                    }`}
                  >
                    {isOn ? '✓ ' : ''}
                    {res.toggleLabel ?? res.label}
                    {res.max > 0 ? ` (${avail}/${res.max})` : ''}
                  </button>
                );
              })}
            </div>
          );
        })()}

        {computed.weaponAttacks.length === 0 ? (
          <p className="text-xs text-[#57534E] dark:text-[#94A3B8] py-4">
            Nenhuma arma equipada. Clique em "Equipar armas" acima.
          </p>
        ) : (
          <div className="divide-y divide-[#EFEDE7] dark:divide-[#232A37]">
            {computed.weaponAttacks.map((atk) => (
              <div key={atk.weapon.id} className="py-3 space-y-1">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center flex-wrap gap-1.5">
                      <p className="text-sm font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                        {atk.weapon.name}
                      </p>
                      {atk.loadoutRole && (
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-[#EFEDE7] dark:bg-[#232A37] text-[#57534E] dark:text-[#CBD5E1]">
                          {atk.loadoutRole === 'secondary' ? 'Ação Bônus' : 'Principal'}
                        </span>
                      )}
                      {atk.weapon.properties.some((p) => p.toLowerCase().startsWith('versátil')) && (
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateCharacter((p) => ({
                              ...p,
                              versatileTwoHanded: {
                                ...(p.versatileTwoHanded ?? {}),
                                [atk.weapon.id]: !p.versatileTwoHanded?.[atk.weapon.id],
                              },
                            }))
                          }
                          className={`px-1.5 py-0.5 rounded border text-[10px] font-mono font-semibold cursor-pointer ${
                            character.versatileTwoHanded?.[atk.weapon.id]
                              ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                              : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#CBD5E1]'
                          }`}
                          title="Alternar empunhadura Versátil (1 mão × 2 mãos)"
                        >
                          {character.versatileTwoHanded?.[atk.weapon.id] ? '2M' : '1M'}
                        </button>
                      )}
                    </div>
                    <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                      {atk.damageType}
                      {atk.weapon.properties.length > 0
                        ? ` · ${atk.weapon.properties.join(', ')}`
                        : ''}
                    </p>
                    {atk.fightingStyleTags && atk.fightingStyleTags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-1">
                        {atk.fightingStyleTags.map((tag) => (
                          <span
                            key={tag}
                            className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-[#ECFDF5] dark:bg-[#0F2A1E] text-[#15803D] dark:text-[#4ADE80]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                    {character.versatileTwoHanded?.[atk.weapon.id] && character.hasShield && (
                      <p className="text-[10px] font-medium text-[#B45309] dark:text-[#FCD34D] mt-1">
                        Empunhadura em 2 mãos incompatível com Escudo equipado (+2 CA).
                      </p>
                    )}
                    {(() => {
                      const ammoProp = atk.weapon.properties.find((p) =>
                        p.toLowerCase().includes('munição')
                      );
                      if (!ammoProp) return null;
                      const matchAmmo = (name: string) => {
                        const n = name.toLowerCase();
                        const wName = atk.weapon.name.toLowerCase();
                        if (wName.includes('arco')) return n.includes('flecha');
                        if (wName.includes('besta')) return n.includes('virote');
                        if (wName.includes('funda')) return n.includes('pedra') || n.includes('bala');
                        if (wName.includes('zarabatana')) return n.includes('dardo') || n.includes('agulha');
                        if (wName.includes('pistola') || wName.includes('mosquete')) return n.includes('bala');
                        return n.includes('flecha') || n.includes('virote') || n.includes('bala');
                      };
                      const ammoItem = character.inventoryItems.find((it) => matchAmmo(it.name));
                      if (!ammoItem) {
                        return (
                          <p className="text-[10px] text-[#78716C] dark:text-[#94A3B8] mt-1">
                            Munição não encontrada no inventário.
                          </p>
                        );
                      }
                      const adjustAmmo = (delta: number) => {
                        onUpdateCharacter((p) => ({
                          ...p,
                          inventoryItems: p.inventoryItems.map((it) =>
                            it.id === ammoItem.id
                              ? { ...it, quantity: Math.max(0, it.quantity + delta) }
                              : it
                          ),
                        }));
                      };
                      return (
                        <div className="inline-flex items-center gap-1.5 mt-1 text-[10px] font-mono">
                          <span className="text-[#57534E] dark:text-[#94A3B8]">
                            {ammoItem.name}:
                          </span>
                          <button
                            type="button"
                            disabled={ammoItem.quantity <= 0}
                            onClick={() => adjustAmmo(-1)}
                            className="px-1.5 py-0.5 rounded border border-[#DCD7CD] dark:border-[#2B3342] hover:border-[#7F1D1D] disabled:opacity-35 cursor-pointer"
                            title="Gastar 1 munição"
                          >
                            −1
                          </button>
                          <strong
                            className={
                              ammoItem.quantity === 0
                                ? 'text-[#DC2626] dark:text-[#F87171]'
                                : 'text-[#1C1917] dark:text-[#F1F5F9]'
                            }
                          >
                            {ammoItem.quantity}
                          </strong>
                          <button
                            type="button"
                            onClick={() => adjustAmmo(1)}
                            className="px-1.5 py-0.5 rounded border border-[#DCD7CD] dark:border-[#2B3342] hover:border-[#15803D] cursor-pointer"
                            title="Recuperar 1 munição"
                          >
                            +1
                          </button>
                        </div>
                      );
                    })()}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        const cond = getConditionRollModifiers(computed, 'attack', {
                          ability: atk.abilityUsed,
                          heavyWeaponDisadvantage: atk.heavyWeaponDisadvantage,
                        });
                        const vexActive = Boolean(character.activeToggles?.['combate-vex-vantagem']);
                        if (vexActive) {
                          cond.advReasons.push('Afligir');
                          onUpdateCharacter((p) => ({
                            ...p,
                            activeToggles: { ...(p.activeToggles ?? {}), 'combate-vex-vantagem': false },
                          }));
                        }
                        const extraNotes = cond.notes.filter((n) => !n.startsWith('Exaustão '));
                        rollD20WithRules(`Ataque: ${atk.weapon.name}`, atk.attackBonus, {
                          advReasons: cond.advReasons,
                          disReasons: cond.disReasons,
                          autoFailReason: cond.autoFailReason,
                          situationalNote: extraNotes.length > 0 ? extraNotes.join(' · ') : undefined,
                          action:
                            atk.weapon.mastery === 'Afligir'
                              ? {
                                  label: 'Acertou → Afligir (Vantagem no próximo)',
                                  toggleKey: 'combate-vex-vantagem',
                                  value: true,
                                }
                              : undefined,
                        });
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-[#DCD7CD] dark:border-[#2B3342] font-mono text-xs font-bold hover:border-[#9B2C2C] cursor-pointer tabular-nums"
                    >
                      <Dices className="w-3 h-3" />
                      {formatModifier(atk.attackBonus)}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onRoll(
                          rollWeaponDamageWithExtras(
                            `Dano: ${atk.weapon.name}`,
                            atk.damageDice,
                            atk.damageBonus,
                            atk.extraDamageDice,
                            atk.damageType
                          )
                        )
                      }
                      className="px-2.5 py-1.5 rounded bg-[#FAF5F5] dark:bg-[#2A191B] font-mono text-xs font-bold text-[#7F1D1D] dark:text-[#FCA5A5] cursor-pointer tabular-nums"
                    >
                      {formatDamageFormula(atk.damageDice, atk.damageBonus, atk.extraDamageDice)}
                    </button>
                    <button
                      type="button"
                      title="Rolar dano de Acerto Crítico (dobra todos os dados, não os bônus fixos)"
                      onClick={() =>
                        onRoll(
                          rollWeaponDamageWithExtras(
                            `Dano: ${atk.weapon.name}`,
                            atk.damageDice,
                            atk.damageBonus,
                            atk.extraDamageDice,
                            atk.damageType,
                            true
                          )
                        )
                      }
                      className="px-2 py-1.5 rounded border border-[#FECACA] dark:border-[#5C2428] bg-[#FEF2F2] dark:bg-[#2A1518] font-mono text-[10px] font-bold text-[#991B1B] dark:text-[#FCA5A5] hover:bg-[#FEE2E2] dark:hover:bg-[#3B1D21] cursor-pointer"
                    >
                      ×2
                    </button>
                    <button
                      type="button"
                      title={`Desequipar ${atk.weapon.name}`}
                      aria-label={`Desequipar ${atk.weapon.name}`}
                      onClick={() => onUpdateCharacter((p) => unequipWeaponId(p, atk.weapon.id))}
                      className="p-1.5 rounded border border-[#E5E2DA] dark:border-[#2B3342] text-[#78716C] dark:text-[#94A3B8] hover:text-[#DC2626] dark:hover:text-[#FCA5A5] hover:border-[#FECACA] dark:hover:border-[#5C2428] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                {atk.heavyWeaponDisadvantage && (
                  <p className="text-[11px] text-[#B45309] dark:text-[#FBBF24]">
                    Arma Pesada: Desvantagem no ataque ({atk.weapon.ranged ? 'DES' : 'FOR'} abaixo de 13).
                  </p>
                )}
                {atk.rageBonusApplied && (
                  <p className="text-[11px] text-[#15803D] dark:text-[#4ADE80]">
                    Fúria aplicada: +{atk.rageBonusApplied} no dano corpo a corpo.
                  </p>
                )}
                {atk.extraDamageDice && atk.extraDamageDice.length > 0 && (
                  <div className="flex flex-wrap gap-1 pt-0.5">
                    {atk.extraDamageDice.map((ex) => {
                      const flatPart =
                        ex.flatBonus && ex.flatBonus !== 0
                          ? `${ex.flatBonus > 0 ? '+' : ''}${ex.flatBonus}`
                          : '';
                      const diePart = ex.diceExpr ? `+${ex.diceExpr}` : '';
                      return (
                        <span
                          key={ex.id}
                          className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-[#ECFDF5] dark:bg-[#0F2A1E] text-[#15803D] dark:text-[#4ADE80]"
                        >
                          {ex.label} ({diePart}
                          {flatPart}
                          {ex.damageType ? ` ${ex.damageType}` : ''})
                        </span>
                      );
                    })}
                  </div>
                )}
                {atk.isMastered && (
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[11px] text-[#7F1D1D] dark:text-[#FCA5A5]">
                      <strong>Maestria ({atk.weapon.mastery}):</strong> {atk.masteryDescription}
                    </p>
                    {atk.weapon.mastery === 'Afligir' && (
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateCharacter((p) => ({
                            ...p,
                            activeToggles: {
                              ...(p.activeToggles ?? {}),
                              'combate-vex-vantagem': !p.activeToggles?.['combate-vex-vantagem'],
                            },
                          }))
                        }
                        className={`px-2 py-0.5 rounded-full border text-[10px] font-semibold cursor-pointer ${
                          character.activeToggles?.['combate-vex-vantagem']
                            ? 'bg-[#15803D] border-[#15803D] text-white'
                            : 'border-[#15803D]/50 text-[#15803D] dark:text-[#4ADE80] hover:bg-[#15803D]/10'
                        }`}
                      >
                        {character.activeToggles?.['combate-vex-vantagem']
                          ? 'Vantagem (Afligir) ativa ✓'
                          : 'Acertou (Afligir → Vantagem)'}
                      </button>
                    )}
                    {atk.weapon.mastery === 'Entalhar' && (
                      <span className="px-2 py-0.5 rounded-full bg-[#1D4ED8]/10 text-[#1D4ED8] dark:text-[#93C5FD] text-[10px] font-semibold">
                        Entalhar: ataque extra na mesma Ação (não gasta Ação Bônus)
                      </span>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Ataque Desarmado (Apêndice C p. 362 + Monge + Valentão de Taverna + Combate Desarmado) */}
        {(() => {
          const entries = getEffectiveClassEntries(character);
          const monkEntry = entries.find((e) => e.classId === 'monge');
          const rangerEntry = entries.find((e) => e.classId === 'guardiao');
          const paladinEntry = entries.find((e) => e.classId === 'paladino');
          const barbEntry = entries.find((e) => e.classId === 'barbaro');
          const isMonk = Boolean(monkEntry);
          const hasTavernBrawler = computed.activeFeats.some((f) => f.id === 'valentao-de-taverna');
          const hasUnarmedStyle = computed.activeFeats.some((f) => f.id === 'combate-desarmado');
          const unarmedMagicBonus = computed.artificerUnarmedBonus ?? 0;
          const unarmedAb: AbilityKey =
            isMonk && computed.abilityModifiers.dex >= computed.abilityModifiers.str
              ? 'dex'
              : 'str';
          const unarmedAtk =
            computed.abilityModifiers[unarmedAb] +
            computed.proficiencyBonus +
            unarmedMagicBonus -
            computed.exhaustionPenalty;
          const unarmedDmgBonus =
            computed.abilityModifiers[unarmedAb] +
            (unarmedAb === 'str' ? computed.rageDamageBonus : 0) +
            unarmedMagicBonus;
          const noGear = character.equippedWeaponIds.length === 0 && !character.hasShield;
          const unarmedDieExpr = isMonk
            ? `1d${getMartialArtsDieSides(monkEntry?.level ?? character.level)}`
            : hasUnarmedStyle
              ? noGear
                ? '1d8'
                : '1d6'
              : hasTavernBrawler
                ? '1d4'
                : null;
          const shoveDc = 8 + computed.abilityModifiers.str + computed.proficiencyBonus;
          const unarmedExtras = [
            ...(character.activeToggles?.['marca-cacador']
              ? [
                  {
                    label: 'Marca do Predador',
                    diceExpr: (rangerEntry?.level ?? 0) >= 20 ? '1d10' : '1d6',
                    damageType: 'Energético',
                  },
                ]
              : []),
            ...((paladinEntry?.level ?? 0) >= 11
              ? [
                  {
                    label: 'Golpes Radiantes',
                    diceExpr: '1d8',
                    damageType: 'Radiante',
                  },
                ]
              : []),
            ...(character.activeToggles?.['furia'] &&
            barbEntry &&
            barbEntry.level >= 3 &&
            barbEntry.subclassId === 'trilha-fanatico' &&
            character.activeToggles?.['furia-divina']
              ? [
                  {
                    label: 'Fúria Divina',
                    diceExpr: '1d6',
                    flatBonus: Math.floor(barbEntry.level / 2),
                    damageType: 'Necrótico/Radiante',
                  },
                ]
              : []),
            ...(character.speciesId === 'aasimar' &&
            character.level >= 3 &&
            character.activeToggles?.['revelacao-celestial']
              ? [
                  {
                    label: 'Revelação Celestial',
                    diceExpr: '',
                    flatBonus: computed.proficiencyBonus,
                    damageType: 'Radiante/Necrótico',
                  },
                ]
              : []),
          ];

          return (
            <div className="pt-2 border-t border-[#EFEDE7] dark:border-[#232A37] flex flex-wrap items-center justify-between gap-2 text-xs">
              <div>
                <p className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                  Ataque Desarmado
                </p>
                <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                  Contundente · Empurrar/Imobilizar CD {shoveDc} (8 + FOR + BP)
                  {isMonk ? ' · Artes Marciais' : hasUnarmedStyle ? ' · Estilo Combate Desarmado' : hasTavernBrawler ? ' · Valentão de Taverna' : ''}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const cond = getConditionRollModifiers(computed, 'attack', {
                      ability:
                        isMonk && computed.abilityModifiers.dex > computed.abilityModifiers.str
                          ? 'dex'
                          : 'str',
                    });
                    const extraNotes = cond.notes.filter((n) => !n.startsWith('Exaustão '));
                    rollD20WithRules('Ataque Desarmado', unarmedAtk, {
                      advReasons: cond.advReasons,
                      disReasons: cond.disReasons,
                      autoFailReason: cond.autoFailReason,
                      situationalNote: extraNotes.length > 0 ? extraNotes.join(' · ') : undefined,
                    });
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-[#DCD7CD] dark:border-[#2B3342] font-mono text-xs font-bold hover:border-[#9B2C2C] cursor-pointer tabular-nums"
                >
                  <Dices className="w-3 h-3" />
                  {formatModifier(unarmedAtk)}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (unarmedDieExpr) {
                      onRoll(
                        rollWeaponDamageWithExtras(
                          'Dano: Ataque Desarmado',
                          unarmedDieExpr,
                          unarmedDmgBonus,
                          unarmedExtras,
                          'Contundente'
                        )
                      );
                    } else if (unarmedExtras.length > 0) {
                      onRoll(
                        rollWeaponDamageWithExtras(
                          'Dano: Ataque Desarmado',
                          '',
                          1 + unarmedDmgBonus,
                          unarmedExtras,
                          'Contundente'
                        )
                      );
                    } else {
                      onRoll({
                        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                        timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
                        label: 'Dano: Ataque Desarmado',
                        formula: `1+${unarmedDmgBonus}`,
                        rolls: [],
                        modifier: unarmedDmgBonus,
                        total: Math.max(0, 1 + unarmedDmgBonus),
                        detail: 'Dano Contundente fixo (1 + modif. FOR)',
                      });
                    }
                  }}
                  className="px-2.5 py-1.5 rounded bg-[#FAF5F5] dark:bg-[#2A191B] font-mono text-xs font-bold text-[#7F1D1D] dark:text-[#FCA5A5] cursor-pointer tabular-nums"
                >
                  {unarmedDieExpr
                    ? formatDamageFormula(unarmedDieExpr, unarmedDmgBonus, unarmedExtras)
                    : unarmedExtras.length > 0
                      ? formatDamageFormula(`${Math.max(0, 1 + unarmedDmgBonus)}`, 0, unarmedExtras)
                      : `${Math.max(0, 1 + unarmedDmgBonus)} fixo`}
                </button>
                {unarmedDieExpr && (
                  <button
                    type="button"
                    onClick={() =>
                      onRoll(
                        rollWeaponDamageWithExtras(
                          'Dano: Ataque Desarmado',
                          unarmedDieExpr,
                          unarmedDmgBonus,
                          unarmedExtras,
                          'Contundente',
                          true
                        )
                      )
                    }
                    className="px-2 py-1.5 rounded border border-[#FECACA] dark:border-[#5C2428] bg-[#FEF2F2] dark:bg-[#2A1518] font-mono text-[10px] font-bold text-[#991B1B] dark:text-[#FCA5A5] cursor-pointer"
                  >
                    ×2
                  </button>
                )}
              </div>
            </div>
          );
        })()}
      </div>

      {/* Condições rápidas em Combate (somente ativas + botão + Condição) */}
      <div className="space-y-2">
        <div className="flex items-center justify-between border-b border-[#EFEDE7] dark:border-[#232A37] pb-1.5">
          <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
            Condições em combate
          </h3>
          <button
            type="button"
            onClick={() => setShowCombatConditionPicker((v) => !v)}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-[#7F1D1D] dark:text-[#F87171] hover:underline cursor-pointer"
          >
            <Plus className="w-3 h-3" />
            {showCombatConditionPicker ? 'Fechar' : 'Condição'}
          </button>
        </div>
        {(() => {
          const activeConds = COMPENDIUM.conditions.filter(
            (cond) =>
              character.conditions.includes(cond.id) ||
              (cond.isExhaustion && character.exhaustionLevel > 0)
          );
          const inactiveConds = COMPENDIUM.conditions.filter(
            (cond) =>
              !character.conditions.includes(cond.id) &&
              !(cond.isExhaustion && character.exhaustionLevel > 0)
          );
          return (
            <>
              {activeConds.length === 0 ? (
                <p className="text-[11px] text-[#78716C] dark:text-[#64748B]">
                  Nenhuma condição ativa no momento.
                </p>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {activeConds.map((cond) => (
                    <button
                      key={cond.id}
                      type="button"
                      title={cond.summary}
                      onClick={() => toggleCondition(cond.id)}
                      className="px-2 py-1 rounded bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-[11px] cursor-pointer"
                    >
                      {cond.name}
                      {cond.isExhaustion && character.exhaustionLevel > 0
                        ? ` (${character.exhaustionLevel})`
                        : ''}{' '}
                      ×
                    </button>
                  ))}
                </div>
              )}
              {showCombatConditionPicker && (
                <div className="p-2 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] flex flex-wrap gap-1.5">
                  {inactiveConds.map((cond) => (
                    <button
                      key={cond.id}
                      type="button"
                      title={cond.summary}
                      onClick={() => toggleCondition(cond.id)}
                      className="px-2 py-1 rounded border text-[11px] bg-white dark:bg-[#161A22] text-[#57534E] dark:text-[#CBD5E1] border-[#E5E2DA] dark:border-[#262D3B] hover:border-[#9B2C2C] cursor-pointer"
                    >
                      + {cond.name}
                    </button>
                  ))}
                </div>
              )}
            </>
          );
        })()}
      </div>

      {/* Manobras — Mestre de Batalha (interativo + suporte a multiclasse) */}
      {(() => {
        const fighterEntry = getEffectiveClassEntries(character).find((e) => e.classId === 'guerreiro');
        const fighterLvl = fighterEntry?.level ?? (cls?.id === 'guerreiro' ? character.level : 0);
        const fighterSub = fighterEntry?.subclassId ?? (cls?.id === 'guerreiro' ? subclass?.id : undefined);
        const sections = [];

        if (fighterSub === 'mestre-de-batalha' && fighterLvl >= 3) {
          const maxMan = getBattleMasterManeuversMaxCount(fighterLvl);
          const chosenIds = character.featureChoices?.['guerreiro_manobras'] ?? [];
          const chosen = COMPENDIUM.manobras.filter((m) => chosenIds.includes(m.id));
          const others = COMPENDIUM.manobras.filter((m) => !chosenIds.includes(m.id));
          sections.push(
            <div key="bm-maneuvers" className="space-y-2 pt-2 border-t border-[#EFEDE7] dark:border-[#232A37]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                    Manobras de Mestre de Batalha ({chosenIds.length}/{maxMan})
                  </h3>
                  {chosenIds.length < maxMan && (
                    <span className="text-[10px] font-semibold text-[#9A3412] dark:text-[#FBBF24]">
                      Pendente: faltam {maxMan - chosenIds.length}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {onOpenClassChoice && (
                    <button
                      type="button"
                      onClick={() => onOpenClassChoice('guerreiro_manobras')}
                      className="px-2.5 py-1 rounded bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-[11px] font-medium hover:bg-[#651717] cursor-pointer"
                    >
                      {chosenIds.length === 0 ? 'Escolher Manobras' : 'Editar'}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setShowAllManeuvers((v) => !v)}
                    className="px-2 py-1 rounded border border-[#D6D3CD] dark:border-[#333C4D] text-[11px] text-[#57534E] dark:text-[#CBD5E1] hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
                  >
                    {showAllManeuvers ? 'Ocultar catálogo' : `Ver todas (${COMPENDIUM.manobras.length})`}
                  </button>
                </div>
              </div>
              {chosen.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                  {chosen.map((m) => (
                    <div
                      key={m.id}
                      className="p-2.5 rounded-lg bg-[#FBF3F3] dark:bg-[#24181A] border border-[#D4A4A4] dark:border-[#7F1D1D]"
                    >
                      <strong className="text-[#1C1917] dark:text-[#F1F5F9]">{m.name}:</strong>{' '}
                      <span className="text-[#44403C] dark:text-[#CBD5E1]">{m.summary}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-[11px] text-[#78716C] dark:text-[#94A3B8] italic">
                  Nenhuma manobra escolhida ainda. Selecione suas {maxMan} manobras conhecidas.
                </p>
              )}
              {showAllManeuvers && others.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] pt-1">
                  {others.map((m) => (
                    <div
                      key={m.id}
                      className="p-2 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] opacity-80"
                    >
                      <strong className="text-[#1C1917] dark:text-[#F1F5F9]">{m.name}:</strong>{' '}
                      <span className="text-[#57534E] dark:text-[#94A3B8]">{m.summary}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        }

        if (fighterSub === 'au-arqueiro-arcano' && fighterLvl >= 3) {
          const maxShots = getArcaneArcherShotsMaxCount(fighterLvl);
          const chosenIds = character.featureChoices?.['guerreiro_disparo_arcano'] ?? [];
          const chosen = ARQUEIRO_ARCANO_DISPAROS.filter((s) => chosenIds.includes(s.id));
          sections.push(
            <div key="aa-shots" className="space-y-2 pt-2 border-t border-[#EFEDE7] dark:border-[#232A37]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                    Disparos Arcanos ({chosenIds.length}/{maxShots})
                  </h3>
                  {chosenIds.length < maxShots && (
                    <span className="text-[10px] font-semibold text-[#9A3412] dark:text-[#FBBF24]">
                      Pendente: faltam {maxShots - chosenIds.length}
                    </span>
                  )}
                </div>
                {onOpenClassChoice && (
                  <button
                    type="button"
                    onClick={() => onOpenClassChoice('guerreiro_disparo_arcano')}
                    className="px-2.5 py-1 rounded bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-[11px] font-medium hover:bg-[#651717] cursor-pointer"
                  >
                    {chosenIds.length === 0 ? 'Escolher Disparos' : 'Editar'}
                  </button>
                )}
              </div>
              {chosen.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                  {chosen.map((s) => (
                    <div
                      key={s.id}
                      className="p-2.5 rounded-lg bg-[#FBF3F3] dark:bg-[#24181A] border border-[#D4A4A4] dark:border-[#7F1D1D]"
                    >
                      <strong className="text-[#1C1917] dark:text-[#F1F5F9]">{s.name}:</strong>{' '}
                      <span className="text-[#44403C] dark:text-[#CBD5E1]">{s.summary}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-[11px] text-[#78716C] dark:text-[#94A3B8] italic">
                  Nenhum Disparo Arcano escolhido ainda.
                </p>
              )}
            </div>
          );
        }

        const artEntry = getEffectiveClassEntries(character).find((e) => e.classId === 'artifice');
        if (artEntry && artEntry.level >= 2) {
          const maxBp = getArtificerBlueprintsMaxCount(artEntry.level);
          const maxAct = getArtificerActiveItemsMaxCount(artEntry.level);
          const bpIds = character.featureChoices?.['artifice_projetos'] ?? [];
          const actIds = character.featureChoices?.['artifice_itens_ativos'] ?? [];
          const armorModel = character.featureChoices?.['artifice_modelo_armadura']?.[0];
          const armorerBonus = artEntry.subclassId === 'efa-armeiro' && artEntry.level >= 9;
          const resolveArtItem = (id: string) =>
            ARTIFICE_PROJETOS_ITEM_MAGICO.find((p) => p.id === id);

          sections.push(
            <div key="artificer-replicate" className="space-y-2.5 pt-2 border-t border-[#EFEDE7] dark:border-[#232A37]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                  Artífice · Replicar Item Mágico
                </h3>
                <div className="flex flex-wrap gap-1.5 text-[11px]">
                  {onOpenClassChoice && (
                    <>
                      <button
                        type="button"
                        onClick={() => onOpenClassChoice('artifice_projetos')}
                        className="px-2.5 py-1 rounded bg-[#7F1D1D] dark:bg-[#B8322E] text-white font-medium hover:bg-[#651717] cursor-pointer"
                      >
                        Projetos ({bpIds.length}/{maxBp})
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenClassChoice('artifice_itens_ativos')}
                        className="px-2.5 py-1 rounded border border-[#D6D3CD] dark:border-[#333C4D] text-[#1C1917] dark:text-[#F1F5F9] hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
                      >
                        Ativos ({actIds.length}/{maxAct})
                      </button>
                      {armorerBonus && (
                        <button
                          type="button"
                          onClick={() => onOpenClassChoice('artifice_armeiro_armadura')}
                          className="px-2.5 py-1 rounded border border-[#D6D3CD] dark:border-[#333C4D] text-[#1C1917] dark:text-[#F1F5F9] hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
                        >
                          Armadura Extra (Nv. 9)
                        </button>
                      )}
                      {artEntry.subclassId === 'efa-armeiro' && artEntry.level >= 3 && (
                        <button
                          type="button"
                          onClick={() => onOpenClassChoice('artifice_modelo_armadura')}
                          className="px-2.5 py-1 rounded border border-[#D4A4A4] dark:border-[#7F1D1D] bg-[#FBF3F3] dark:bg-[#24181A] text-[#1C1917] dark:text-[#F1F5F9] cursor-pointer"
                        >
                          Modelo: <strong>{armorModel ?? 'Escolher'}</strong>
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
              {bpIds.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                  {bpIds.map((id) => {
                    const item = resolveArtItem(id);
                    const isActive = actIds.includes(id);
                    const detail = character.artificeItemDetails?.[id];
                    const isWildcard = ARTIFICER_WILDCARD_IDS.has(id);
                    const isResistanceArmor = id === 'armadura-resistencia';
                    const toggleActive = () => {
                      onUpdateCharacter((p) => {
                        const cur = p.featureChoices?.['artifice_itens_ativos'] ?? [];
                        const next = cur.includes(id)
                          ? cur.filter((x) => x !== id)
                          : cur.length < maxAct
                            ? [...cur, id]
                            : cur;
                        return {
                          ...p,
                          featureChoices: {
                            ...p.featureChoices,
                            artifice_itens_ativos: next,
                          },
                        };
                      });
                    };
                    return (
                      <div
                        key={id}
                        className={`p-2.5 rounded-lg border space-y-1.5 ${
                          isActive
                            ? 'bg-[#FBF3F3] dark:bg-[#24181A] border-[#D4A4A4] dark:border-[#7F1D1D]'
                            : 'bg-[#FAF9F6] dark:bg-[#12161D] border-[#E5E2DA] dark:border-[#262D3B]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <strong className="text-[#1C1917] dark:text-[#F1F5F9]">
                            {detail?.customName ? `${detail.customName} (${item?.name ?? id})` : item?.name ?? id}
                          </strong>
                          <button
                            type="button"
                            disabled={!isActive && actIds.length >= maxAct}
                            onClick={toggleActive}
                            className={`px-2 py-0.5 rounded border text-[10px] font-semibold cursor-pointer disabled:opacity-40 ${
                              isActive
                                ? 'border-[#7F1D1D] bg-[#7F1D1D] text-white'
                                : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#CBD5E1]'
                            }`}
                          >
                            {isActive ? 'Ativo' : 'Ativar'}
                          </button>
                        </div>
                        {item && (
                          <p className="text-[#57534E] dark:text-[#94A3B8]">{item.summary}</p>
                        )}
                        {isWildcard && (
                          <input
                            type="text"
                            value={detail?.customName ?? ''}
                            placeholder="Nome do item mágico escolhido..."
                            onChange={(e) =>
                              onUpdateCharacter((p) => ({
                                ...p,
                                artificeItemDetails: {
                                  ...(p.artificeItemDetails ?? {}),
                                  [id]: { ...(p.artificeItemDetails?.[id] ?? {}), customName: e.target.value },
                                },
                              }))
                            }
                            className="w-full px-2 py-1 rounded border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] text-[10px] text-[#1C1917] dark:text-[#F1F5F9]"
                          />
                        )}
                        {isResistanceArmor && (
                          <select
                            value={detail?.damageType ?? ''}
                            onChange={(e) =>
                              onUpdateCharacter((p) => ({
                                ...p,
                                artificeItemDetails: {
                                  ...(p.artificeItemDetails ?? {}),
                                  [id]: {
                                    ...(p.artificeItemDetails?.[id] ?? {}),
                                    damageType: e.target.value || undefined,
                                  },
                                },
                              }))
                            }
                            className="w-full px-2 py-1 rounded border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] text-[10px] text-[#1C1917] dark:text-[#F1F5F9]"
                          >
                            <option value="">— Escolher resistência elemental —</option>
                            {ALL_DAMAGE_TYPE_OPTIONS.map((dt) => (
                              <option key={dt.id} value={dt.id}>
                                {dt.label}
                              </option>
                            ))}
                          </select>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        }

        const rogueEntry = getEffectiveClassEntries(character).find((e) => e.classId === 'ladino');
        if (rogueEntry && rogueEntry.level >= 5) {
          const unlocked = GOLPE_ASTUTO_OPCOES.filter(
            (o) =>
              o.minLevel <= rogueEntry.level &&
              (!o.subclassId || o.subclassId === rogueEntry.subclassId)
          );
          sections.push(
            <div key="rogue-cunning-strike" className="space-y-2 pt-2 border-t border-[#EFEDE7] dark:border-[#232A37]">
              <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                Golpe Astuto (Custo em dados de Ataque Furtivo)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                {unlocked.map((o) => (
                  <div
                    key={o.id}
                    className="p-2 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B]"
                  >
                    <div className="flex justify-between font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                      <span>{o.name}</span>
                      <span className="font-mono text-[#7F1D1D] dark:text-[#F87171]">
                        −{o.costDice}d6
                      </span>
                    </div>
                    <p className="text-[#57534E] dark:text-[#94A3B8] mt-0.5">{o.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        }

        const barbEntry = getEffectiveClassEntries(character).find((e) => e.classId === 'barbaro');
        if (barbEntry && barbEntry.level >= 9) {
          const unlocked = GOLPE_BRUTAL_OPCOES.filter((o) => o.minLevel <= barbEntry.level);
          sections.push(
            <div key="barb-brutal-strike" className="space-y-2 pt-2 border-t border-[#EFEDE7] dark:border-[#232A37]">
              <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                Golpe Brutal (+1d10{barbEntry.level >= 17 ? ' → +2d10' : ''}, sem Vantagem)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                {unlocked.map((o) => (
                  <div
                    key={o.id}
                    className="p-2 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B]"
                  >
                    <strong className="text-[#1C1917] dark:text-[#F1F5F9]">{o.name}:</strong>{' '}
                    <span className="text-[#57534E] dark:text-[#94A3B8]">{o.summary}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        }

        return sections;
      })()}
    </div>
  );
}
