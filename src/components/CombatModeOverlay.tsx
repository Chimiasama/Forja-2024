import { useState } from 'react';
import { useBackHandler } from '../hooks/useBackButton';
import { BookOpen, Dices, Plus, Shield, Swords, X } from 'lucide-react';
import {
  Character,
  ComputedCharacter,
  ExtraDamageDice,
} from '../types/dnd2024';
import { COMPENDIUM } from '../data';
import {
  formatDamageFormula,
  formatModifier,
  getConcentrationDc,
  getConditionRollModifiers,
} from '../rules/calculator';
import { CharacterResource } from '../rules/resources';
import { useThemeSkin } from '../utils/themeSkins';
import { QuickRulesDrawer } from './QuickRulesDrawer';

interface CombatModeOverlayProps {
  open: boolean;
  character: Character;
  computed: ComputedCharacter;
  resources: CharacterResource[];
  onClose: () => void;
  onUpdateCharacter: (updater: (c: Character) => Character) => void;
  onRollD20: (
    label: string,
    modifier: number,
    options?: {
      advReasons?: string[];
      disReasons?: string[];
      autoFailReason?: string;
      situationalNote?: string;
    }
  ) => void;
  onRollDamage: (
    label: string,
    expr: string,
    bonus: number,
    extraDice?: ExtraDamageDice[],
    baseDamageType?: string
  ) => void;
  onToggleCondition: (condId: string) => void;
  onToggleSpellSlot: (circle: number, index: number) => void;
  onTogglePactSlot: (circle: number, index: number) => void;
  onAdjustResource: (resourceId: string, delta: number, max: number) => void;
}

export function CombatModeOverlay({
  open,
  character,
  computed,
  resources,
  onClose,
  onUpdateCharacter,
  onRollD20,
  onRollDamage,
  onToggleCondition,
  onToggleSpellSlot,
  onTogglePactSlot,
  onAdjustResource,
}: CombatModeOverlayProps) {
  const themeSkin = useThemeSkin();
  const [hpInput, setHpInput] = useState('5');
  const [concDmg, setConcDmg] = useState('10');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [rulesOpen, setRulesOpen] = useState(false);
  const [round, setRound] = useState(1);
  const [turnActions, setTurnActions] = useState({
    action: false,
    bonus: false,
    reaction: false,
    movement: false,
  });
  const [concAlertDmg, setConcAlertDmg] = useState<number | null>(null);
  useBackHandler(open, () => {
    if (rulesOpen) {
      setRulesOpen(false);
      return;
    }
    if (pickerOpen) {
      setPickerOpen(false);
      return;
    }
    onClose();
  });

  if (!open) return null;

  const toggleTurnAction = (key: keyof typeof turnActions) =>
    setTurnActions((prev) => ({ ...prev, [key]: !prev[key] }));

  const nextTurn = () => {
    setRound((r) => r + 1);
    setTurnActions({ action: false, bonus: false, reaction: false, movement: false });
  };

  const resetCombat = () => {
    setRound(1);
    setTurnActions({ action: false, bonus: false, reaction: false, movement: false });
    setConcAlertDmg(null);
  };

  const applyDamage = (amount: number) => {
    const val = Math.max(0, Math.floor(amount));
    if (val === 0) return;
    if (character.concentratingSpell) {
      setConcDmg(String(val));
      setConcAlertDmg(val);
    }
    onUpdateCharacter((p) => {
      const fromTemp = Math.min(p.tempHp, val);
      const rest = val - fromTemp;
      const nextHp = Math.max(0, p.currentHp - rest);
      return {
        ...p,
        tempHp: p.tempHp - fromTemp,
        currentHp: nextHp,
      };
    });
  };

  const applyHeal = (amount: number) => {
    const val = Math.max(0, Math.floor(amount));
    if (val === 0) return;
    onUpdateCharacter((p) => ({
      ...p,
      currentHp: Math.min(computed.maxHp, p.currentHp + val),
      deathSaves:
        p.currentHp === 0 && val > 0 ? { successes: 0, failures: 0 } : p.deathSaves,
    }));
  };

  const activeConds = COMPENDIUM.conditions.filter(
    (c) => character.conditions.includes(c.id) || (c.isExhaustion && character.exhaustionLevel > 0)
  );
  const inactiveConds = COMPENDIUM.conditions.filter(
    (c) => !character.conditions.includes(c.id) && !(c.isExhaustion && character.exhaustionLevel > 0)
  );

  const concDc = getConcentrationDc(Number(concDmg) || 0);
  const slotEntries = Object.entries(computed.spellcasting.slots)
    .filter(([, max]) => max > 0)
    .sort(([a], [b]) => Number(a) - Number(b));
  const pactEntries = Object.entries(computed.spellcasting.pactSlots ?? {})
    .filter(([, max]) => max > 0)
    .sort(([a], [b]) => Number(a) - Number(b));

  const parsedAmount = Math.max(0, Math.floor(Number(hpInput) || 0));
  const hpPercent = Math.max(0, Math.min(100, (character.currentHp / Math.max(1, computed.maxHp)) * 100));

  return (
    <div
      className="fixed inset-0 z-50 bg-[#F4F3EF] dark:bg-[#0F1115] overflow-y-auto no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Modo Combate"
    >
      <div className="max-w-4xl mx-auto px-3.5 sm:px-6 py-4 space-y-4 pb-24">
        {/* Topo */}
        <header className="flex items-center justify-between gap-3 border-b border-[#E2DED5] dark:border-[#262D3B] pb-3 sticky top-0 bg-[#F4F3EF]/95 dark:bg-[#0F1115]/95 backdrop-blur-sm z-10 pt-1">
          <div className="min-w-0">
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1C1917] dark:text-[#F8FAFC] flex items-center gap-2 truncate">
              <Swords className="w-5 h-5 text-[#7F1D1D] dark:text-[#F87171] shrink-0" />
              Modo Combate
            </h1>
            <p className="text-xs text-[#57534E] dark:text-[#94A3B8] truncate">
              {character.name || 'Personagem'} · Nível {character.level}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setRulesOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#161A22] text-xs font-medium text-[#1C1917] dark:text-[#E2E8F0] hover:border-[#9B2C2C] cursor-pointer whitespace-nowrap"
            >
              <BookOpen className="w-4 h-4 text-[#7F1D1D] dark:text-[#F87171]" />
              Regras
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#161A22] text-xs font-medium text-[#1C1917] dark:text-[#E2E8F0] cursor-pointer whitespace-nowrap"
            >
              <X className="w-4 h-4" />
              Sair
            </button>
          </div>
        </header>

        {/* KPIs grandes */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 tabular-nums">
          <div className="theme-card-framed bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl p-3.5 space-y-1.5 col-span-2 sm:col-span-1">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
              Pontos de Vida
            </span>
            <div className="flex items-baseline gap-1 font-mono">
              <span className="text-3xl font-bold text-[#1C1917] dark:text-white">
                {character.currentHp}
              </span>
              <span className="text-sm text-[#57534E] dark:text-[#94A3B8]">/{computed.maxHp}</span>
              {character.tempHp > 0 && (
                <span className="text-xs font-semibold text-[#15803D] dark:text-[#4ADE80] ml-1">
                  +{character.tempHp}
                </span>
              )}
            </div>
            <div className="h-1.5 w-full rounded-full bg-[#EFEDE7] dark:bg-[#232A37] overflow-hidden">
              <div
                className="h-full bg-[#7F1D1D] dark:bg-[#DC4C46] transition-all"
                style={{ width: `${hpPercent}%` }}
              />
            </div>
          </div>

          <div className="theme-card-framed bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl p-3 flex flex-col items-center justify-center">
            {themeSkin?.acShield ? (
              <div className="theme-ac-shield-img !w-[4.75rem] !h-[5.25rem]" aria-label={`Classe de Armadura ${computed.armorClass}`}>
                <img src={themeSkin.acShield} alt="" aria-hidden="true" referrerPolicy="no-referrer" />
                <span className="shield-label relative z-10 text-[8.5px] font-extrabold uppercase tracking-wider leading-none mb-0.5">
                  CA
                </span>
                <span className="shield-plaque !min-w-[2.15rem] !px-1.5 !py-0">
                  <span className="shield-value font-mono text-lg font-extrabold leading-tight tabular-nums">
                    {computed.armorClass}
                  </span>
                </span>
              </div>
            ) : (
              <div className="w-full flex flex-col justify-between h-full">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8] flex items-center gap-1">
                  <Shield className="w-3 h-3" /> CA
                </span>
                <span className="font-mono text-3xl font-bold text-[#1C1917] dark:text-white">
                  {computed.armorClass}
                </span>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              const cond = getConditionRollModifiers(computed, 'initiative');
              onRollD20('Iniciativa', computed.initiative, cond);
            }}
            className="theme-card-framed bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] hover:border-[#7F1D1D] dark:hover:border-[#DC4C46] rounded-xl p-3.5 flex flex-col justify-between text-left cursor-pointer"
          >
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#7F1D1D] dark:text-[#F87171] flex items-center gap-1">
              <Dices className="w-3 h-3" /> Iniciativa
            </span>
            <span className="font-mono text-3xl font-bold text-[#7F1D1D] dark:text-[#F87171]">
              {formatModifier(computed.initiative)}
            </span>
          </button>

          <div className="theme-card-framed bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl p-3.5 flex flex-col justify-between">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
              Deslocamento
            </span>
            <span className="font-mono text-3xl font-bold text-[#1C1917] dark:text-white">
              {Math.round(computed.effectiveSpeedFeet * 0.3 * 10) / 10}m
            </span>
          </div>
        </section>

        {/* Dano / Cura rápido */}
        <section className="theme-card-framed-panel bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl p-4 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="number"
              min={0}
              value={hpInput}
              onChange={(e) => setHpInput(e.target.value)}
              aria-label="Quantidade de dano ou cura"
              className="w-20 px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] font-mono text-sm font-bold text-center tabular-nums"
            />
            <button
              type="button"
              onClick={() => applyDamage(parsedAmount)}
              className="flex-1 min-w-[90px] py-2 px-3 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-bold cursor-pointer"
            >
              Dano (−{parsedAmount})
            </button>
            <button
              type="button"
              onClick={() => applyHeal(parsedAmount)}
              className="flex-1 min-w-[90px] py-2 px-3 rounded-lg bg-[#15803D] text-white text-xs font-bold cursor-pointer"
            >
              Cura (+{parsedAmount})
            </button>
            <button
              type="button"
              onClick={() =>
                onUpdateCharacter((p) => ({
                  ...p,
                  tempHp: Math.max(p.tempHp, parsedAmount),
                }))
              }
              className="py-2 px-3 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium cursor-pointer"
            >
              +{parsedAmount} Tmp
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5 text-xs font-mono">
            {[1, 5, 10].map((v) => (
              <button
                key={`dmg-${v}`}
                type="button"
                onClick={() => applyDamage(v)}
                className="px-2.5 py-1 rounded border border-[#FECACA] dark:border-[#5C2428] text-[#991B1B] dark:text-[#FCA5A5] cursor-pointer"
              >
                −{v}
              </button>
            ))}
            {[1, 5, 10].map((v) => (
              <button
                key={`heal-${v}`}
                type="button"
                onClick={() => applyHeal(v)}
                className="px-2.5 py-1 rounded border border-[#BBF7D0] dark:border-[#1E4631] text-[#15803D] dark:text-[#4ADE80] cursor-pointer"
              >
                +{v}
              </button>
            ))}
          </div>

          {concAlertDmg !== null && character.concentratingSpell && (() => {
            const alertDc = getConcentrationDc(concAlertDmg);
            return (
              <div
                role="alert"
                className="p-2.5 rounded-lg border border-[#F59E0B] bg-[#FEF3C7] dark:bg-[#2E2514] flex flex-wrap items-center justify-between gap-2 text-xs"
              >
                <span className="font-semibold text-[#92400E] dark:text-[#FCD34D]">
                  Concentração ({character.concentratingSpell}): sofreu {concAlertDmg} de dano → CD {alertDc}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      const cond = getConditionRollModifiers(computed, 'concentration');
                      onRollD20(`Concentração (CD ${alertDc})`, computed.savingThrows.con.modifier, {
                        ...cond,
                        situationalNote: `Dano ${concAlertDmg} → CD ${alertDc}`,
                      });
                      setConcAlertDmg(null);
                    }}
                    className="px-2.5 py-1 rounded-md bg-[#B45309] text-white font-semibold cursor-pointer"
                  >
                    Rolar SG CON
                  </button>
                  <button
                    type="button"
                    onClick={() => setConcAlertDmg(null)}
                    className="px-2 py-1 rounded-md border border-[#D97706]/50 text-[#92400E] dark:text-[#FCD34D] cursor-pointer"
                  >
                    OK
                  </button>
                </div>
              </div>
            );
          })()}

          {character.currentHp === 0 && (
            <div className="pt-3 border-t border-[#EFEDE7] dark:border-[#232A37] flex flex-wrap items-center justify-between gap-3 text-xs">
              <strong className="text-[#991B1B] dark:text-[#FCA5A5]">
                Salvaguardas contra Morte
              </strong>
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-1.5">
                  <span>Sucessos:</span>
                  {[1, 2, 3].map((n) => (
                    <input
                      key={`ds-s-${n}`}
                      type="checkbox"
                      checked={character.deathSaves.successes >= n}
                      onChange={() =>
                        onUpdateCharacter((p) => ({
                          ...p,
                          deathSaves: {
                            ...p.deathSaves,
                            successes: p.deathSaves.successes === n ? n - 1 : n,
                          },
                        }))
                      }
                      className="w-4 h-4 accent-[#15803D]"
                    />
                  ))}
                </label>
                <label className="flex items-center gap-1.5">
                  <span>Falhas:</span>
                  {[1, 2, 3].map((n) => (
                    <input
                      key={`ds-f-${n}`}
                      type="checkbox"
                      checked={character.deathSaves.failures >= n}
                      onChange={() =>
                        onUpdateCharacter((p) => ({
                          ...p,
                          deathSaves: {
                            ...p.deathSaves,
                            failures: p.deathSaves.failures === n ? n - 1 : n,
                          },
                        }))
                      }
                      className="w-4 h-4 accent-[#991B1B]"
                    />
                  ))}
                </label>
              </div>
            </div>
          )}
        </section>

        {/* Controle de Turno / Economia de Ações */}
        <section className="theme-card-framed-panel bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl p-3.5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <h2 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                Economia do Turno
              </h2>
              <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-[#EFEDE7] dark:bg-[#232A37] text-[#7F1D1D] dark:text-[#F87171]">
                Rodada {round}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={nextTurn}
                className="px-2.5 py-1 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-[11px] font-semibold cursor-pointer"
              >
                Próximo turno
              </button>
              <button
                type="button"
                onClick={resetCombat}
                className="px-2 py-1 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-[11px] text-[#57534E] dark:text-[#94A3B8] cursor-pointer"
              >
                Zerar
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            {(
              [
                ['action', 'Ação'],
                ['bonus', 'Ação Bônus'],
                ['reaction', 'Reação'],
                ['movement', 'Movimento'],
              ] as const
            ).map(([key, label]) => {
              const used = turnActions[key];
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={used}
                  onClick={() => toggleTurnAction(key)}
                  className={`py-2 px-2.5 rounded-lg border font-semibold transition-colors cursor-pointer ${
                    used
                      ? 'border-[#DCD7CD] dark:border-[#2B3342] bg-[#EFEDE7] dark:bg-[#12161D] text-[#78716C] dark:text-[#64748B] line-through'
                      : 'border-[#166534]/40 dark:border-[#22C55E]/40 bg-[#F0FDF4] dark:bg-[#0F2418] text-[#166534] dark:text-[#86EFAC]'
                  }`}
                >
                  {used ? `✓ ${label}` : label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Condições e Concentração */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div className="bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">Condições</h2>
              <button
                type="button"
                onClick={() => setPickerOpen((v) => !v)}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-[#7F1D1D] dark:text-[#F87171] cursor-pointer"
              >
                <Plus className="w-3 h-3" /> {pickerOpen ? 'Fechar' : 'Condição'}
              </button>
            </div>
            {activeConds.length === 0 ? (
              <p className="text-xs text-[#78716C] dark:text-[#64748B]">Nenhuma condição ativa.</p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {activeConds.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => onToggleCondition(c.id)}
                    className="px-2.5 py-1 rounded bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs cursor-pointer"
                  >
                    {c.name}
                    {c.isExhaustion && character.exhaustionLevel > 0
                      ? ` (${character.exhaustionLevel})`
                      : ''}{' '}
                    ×
                  </button>
                ))}
              </div>
            )}
            {pickerOpen && (
              <div className="pt-2 border-t border-[#EFEDE7] dark:border-[#232A37] flex flex-wrap gap-1.5">
                {inactiveConds.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => onToggleCondition(c.id)}
                    className="px-2 py-1 rounded border text-[11px] border-[#E5E2DA] dark:border-[#262D3B] hover:border-[#9B2C2C] cursor-pointer"
                  >
                    + {c.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <label className="flex items-center gap-2 text-xs font-bold cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(character.concentratingSpell)}
                  onChange={(e) =>
                    onUpdateCharacter((p) => ({
                      ...p,
                      concentratingSpell: e.target.checked ? 'Magia ativa' : '',
                    }))
                  }
                  className="w-4 h-4 accent-[#B45309]"
                />
                Concentração
              </label>
              <span className="font-mono text-xs text-[#B45309] dark:text-[#FBBF24]">
                CD {concDc}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min={0}
                value={concDmg}
                onChange={(e) => setConcDmg(e.target.value)}
                aria-label="Dano recebido para concentração"
                className="w-20 px-2.5 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] font-mono text-xs"
              />
              <button
                type="button"
                onClick={() => {
                  const cond = getConditionRollModifiers(computed, 'concentration');
                  onRollD20(`Concentração (CD ${concDc})`, computed.savingThrows.con.modifier, {
                    ...cond,
                    situationalNote: `Dano ${concDmg || 0} → CD ${concDc}`,
                  });
                }}
                className="flex-1 py-1.5 px-3 rounded-lg bg-[#1C1917] dark:bg-[#232A37] text-white text-xs font-medium cursor-pointer"
              >
                Rolar SG CON (CD {concDc})
              </button>
            </div>
          </div>
        </section>

        {/* Ataques */}
        <section className="theme-card-framed-panel bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl p-4 space-y-2.5">
          <h2 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">Ataques</h2>
          {(() => {
            const combatToggles = resources.filter(
              (r) => r.toggleKey && r.toggleKey !== 'forma-grande'
            );
            if (combatToggles.length === 0) return null;
            return (
              <div className="flex flex-wrap items-center gap-1.5 pb-2 border-b border-[#EFEDE7] dark:border-[#232A37]">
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
                      onClick={() => {
                        if (isOn) {
                          onUpdateCharacter((p) => ({
                            ...p,
                            activeToggles: { ...(p.activeToggles ?? {}), [key]: false },
                          }));
                        } else if (!lockedOut) {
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
                      className={`px-2.5 py-1 rounded-full text-[11px] font-medium border cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                        isOn
                          ? 'bg-[#166534] dark:bg-[#15803D] text-white border-transparent'
                          : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#1C1917] dark:text-[#E2E8F0]'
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
          <div className="divide-y divide-[#EFEDE7] dark:divide-[#232A37]">
            {computed.weaponAttacks.map((atk) => {
              const dmgLabel = formatDamageFormula(
                atk.damageDice,
                atk.damageBonus,
                atk.extraDamageDice
              );
              return (
                <div
                  key={atk.weapon.id}
                  className="py-2.5 flex flex-wrap items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                      {atk.weapon.name}
                      {atk.isMastered ? ` · ${atk.weapon.mastery}` : ''}
                    </p>
                    <p className="text-xs text-[#57534E] dark:text-[#94A3B8]">
                      {dmgLabel} {atk.damageType}
                    </p>
                    {atk.extraDamageDice && atk.extraDamageDice.length > 0 && (
                      <p className="text-[10px] text-[#15803D] dark:text-[#4ADE80] font-medium mt-0.5">
                        Inclui: {atk.extraDamageDice.map((e) => e.label).join(' · ')}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        const cond = getConditionRollModifiers(computed, 'attack', {
                          heavyWeaponDisadvantage: atk.heavyWeaponDisadvantage,
                        });
                        onRollD20(`Ataque: ${atk.weapon.name}`, atk.attackBonus, cond);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white font-mono text-xs font-bold cursor-pointer"
                    >
                      {formatModifier(atk.attackBonus)}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onRollDamage(
                          `Dano: ${atk.weapon.name}`,
                          atk.damageDice,
                          atk.damageBonus,
                          atk.extraDamageDice,
                          atk.damageType
                        )
                      }
                      className="px-3 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] font-mono text-xs font-semibold cursor-pointer tabular-nums"
                    >
                      {dmgLabel}
                    </button>
                  </div>
                </div>
              );
            })}
            {computed.weaponAttacks.length === 0 && (
              <p className="py-3 text-xs text-[#78716C] dark:text-[#64748B]">
                Nenhuma arma equipada na aba Equipamento.
              </p>
            )}
          </div>
        </section>

        {/* Recursos de Classe & Espaços de Magia */}
        {(resources.some((r) => r.max > 0) || slotEntries.length > 0 || pactEntries.length > 0) && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {resources.some((r) => r.max > 0) && (
              <div className="bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl p-4 space-y-2.5">
                <h2 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">Recursos</h2>
                <div className="space-y-2">
                  {resources
                    .filter((res) => res.max > 0)
                    .map((res) => {
                      const used = character.resourceUses?.[res.id] ?? 0;
                      const left = Math.max(0, res.max - used);
                      return (
                        <div key={res.id} className="flex items-center justify-between gap-2 text-xs">
                          <span className="truncate font-medium">{res.label}</span>
                        <div className="flex items-center gap-1.5 font-mono shrink-0">
                          <button
                            type="button"
                            onClick={() => onAdjustResource(res.id, 1, res.max)}
                            disabled={left <= 0}
                            className="w-7 h-7 rounded border border-[#DCD7CD] dark:border-[#2B3342] disabled:opacity-40 cursor-pointer"
                          >
                            −
                          </button>
                          <span className="w-10 text-center tabular-nums">
                            {left}/{res.max}
                          </span>
                          <button
                            type="button"
                            onClick={() => onAdjustResource(res.id, -1, res.max)}
                            disabled={used <= 0}
                            className="w-7 h-7 rounded border border-[#DCD7CD] dark:border-[#2B3342] disabled:opacity-40 cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {(slotEntries.length > 0 || pactEntries.length > 0) && (
              <div className="bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl p-4 space-y-2.5">
                <h2 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                  Espaços de Magia
                </h2>
                <div className="space-y-2">
                  {slotEntries.map(([circleStr, max]) => {
                    const circle = Number(circleStr);
                    const used = character.usedSpellSlots[circle] ?? 0;
                    return (
                      <div key={`slot-${circle}`} className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-medium">{circle}º círculo</span>
                        <div className="flex items-center gap-1">
                          {Array.from({ length: max }).map((_, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => onToggleSpellSlot(circle, idx)}
                              aria-label={`${circle}º círculo espaço ${idx + 1}`}
                              className={`w-6 h-6 rounded border text-[10px] font-mono cursor-pointer ${
                                idx < used
                                  ? 'bg-[#E5E2DA] dark:bg-[#232A37] border-[#D6D1C7] dark:border-[#394356] opacity-50'
                                  : 'bg-[#7F1D1D] dark:bg-[#B8322E] border-[#7F1D1D] dark:border-[#B8322E] text-white'
                              }`}
                            >
                              {idx < used ? '' : '●'}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                  {pactEntries.map(([circleStr, max]) => {
                    const circle = Number(circleStr);
                    const used = character.usedPactSpellSlots?.[circle] ?? 0;
                    return (
                      <div key={`pact-${circle}`} className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-medium text-[#7F1D1D] dark:text-[#FCA5A5]">
                          Pacto ({circle}º)
                        </span>
                        <div className="flex items-center gap-1">
                          {Array.from({ length: max }).map((_, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => onTogglePactSlot(circle, idx)}
                              aria-label={`Pacto ${circle}º espaço ${idx + 1}`}
                              className={`w-6 h-6 rounded border text-[10px] font-mono cursor-pointer ${
                                idx < used
                                  ? 'bg-[#E5E2DA] dark:bg-[#232A37] border-[#D6D1C7] dark:border-[#394356] opacity-50'
                                  : 'bg-[#B45309] border-[#B45309] text-white'
                              }`}
                            >
                              {idx < used ? '' : '◆'}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </section>
        )}
      </div>
      <QuickRulesDrawer open={rulesOpen} onClose={() => setRulesOpen(false)} />
    </div>
  );
}
