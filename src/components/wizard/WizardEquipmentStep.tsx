import { useState } from 'react';
import { ChevronDown, ChevronRight, Dices, List, Search, Shield, X } from 'lucide-react';
import {
  Background,
  Character,
  CharacterClass,
  ClassProgressionRow,
  ComputedCharacter,
  Weapon,
} from '../../types/dnd2024';
import { COMPENDIUM } from '../../data';
import {
  WEAPON_MASTERY_DESCRIPTIONS,
  formatGp,
  formatKg,
} from '../../rules/calculator';
import {
  WEAPON_FAMILY_ORDER,
  ensureArmorInInventory,
  ensureShieldInInventory,
  getWeaponComplexity,
} from '../../utils/equipmentGroups';
import {
  applyBackgroundStartingEquipment,
  applyClassStartingEquipment,
} from '../../rules/startingEquipment';
import { getOwnedArmorIds, hasOwnedShield } from '../../rules/economy';
import { getBackgroundToolChoiceSpec } from '../../rules/backgroundChoices';
import { TrinketPickerModal } from '../TrinketPickerModal';

interface WizardEquipmentStepProps {
  character: Character;
  computed: ComputedCharacter;
  cls?: CharacterClass;
  background?: Background;
  progRow1?: ClassProgressionRow;
  weaponSearch: string;
  onWeaponSearchChange: (val: string) => void;
  weaponFilter: string;
  onWeaponFilterChange: (val: string) => void;
  groupedWeapons: { key: string; items: Weapon[] }[];
  collapsedWeaponGroups: Record<string, boolean>;
  onToggleWeaponGroup: (family: string) => void;
  onToggleWeapon: (weaponId: string) => void;
  onToggleMastery: (weaponId: string) => void;
  rolledTrinket: { roll: number; text: string } | null;
  onRollTrinket: () => void;
  onSelectTrinket: (roll: number) => void;
  onRemoveTrinket: () => void;
  onUpdateCharacter: (updater: (c: Character) => Character) => void;
}

export function WizardEquipmentStep({
  character,
  computed,
  cls,
  background,
  progRow1,
  weaponSearch,
  onWeaponSearchChange,
  weaponFilter,
  onWeaponFilterChange,
  groupedWeapons,
  collapsedWeaponGroups,
  onToggleWeaponGroup,
  onToggleWeapon,
  onToggleMastery,
  rolledTrinket,
  onRollTrinket,
  onSelectTrinket,
  onRemoveTrinket,
  onUpdateCharacter,
}: WizardEquipmentStepProps) {
  const [trinketPickerOpen, setTrinketPickerOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] tabular-nums">
        <div>
          <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
            Carga inicial calculada automaticamente
          </p>
          <p className="font-mono text-base font-bold text-[#1C1917] dark:text-white">
            {formatKg(computed.encumbrance.totalCarriedKg)} / {formatKg(computed.encumbrance.carryingCapacityKg)}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">CA atual / Ouro</p>
          <p className="font-mono text-base font-bold text-[#7F1D1D] dark:text-[#F87171]">
            CA {computed.armorClass} · {formatGp(computed.encumbrance.totalCoinsGp)}
          </p>
        </div>
      </div>

      {/* Pacote Inicial Oficial da Classe (Opção A / Opção B) */}
      {cls && cls.startingEquipmentOptions.length > 0 && (
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
              Equipamento inicial de {cls.name} (Opção A ou B)
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {cls.startingEquipmentOptions.map((opt) => {
              const selected = character.startingEquipmentOptionId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    onUpdateCharacter((p) =>
                      applyClassStartingEquipment(p, cls, opt.id, background)
                    );
                  }}
                  className={`p-3.5 rounded-xl border text-left text-xs space-y-1.5 cursor-pointer transition-colors ${
                    selected
                      ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#F9F0F0] dark:bg-[#2A191B]'
                      : 'border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] hover:border-[#B9B2A4] dark:hover:border-[#3B4559]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                      {opt.label}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[#7F1D1D] dark:text-[#F87171]">
                      {opt.gold} PO
                    </span>
                  </div>
                  {opt.items.length > 0 ? (
                    <p className="text-[11px] text-[#57534E] dark:text-[#CBD5E1]">
                      {opt.items.join(', ')}
                    </p>
                  ) : (
                    <p className="text-[11px] text-[#57534E] dark:text-[#CBD5E1]">
                      Apenas ouro inicial para comprar equipamento livremente.
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Pacote Inicial do Antecedente (Opção A / Opção B: 50 PO) */}
      {background && (
        <div className="space-y-2.5">
          <span className="block text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
            Equipamento inicial de {background.name} (Opção A ou B)
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {(['A', 'B'] as const).map((mode) => {
              const selected = character.backgroundEquipmentOption === mode;
              const optGold = mode === 'B' ? 50 : background.startingGold;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => {
                    onUpdateCharacter((p) =>
                      applyBackgroundStartingEquipment(p, background, mode, cls)
                    );
                  }}
                  className={`p-3.5 rounded-xl border text-left text-xs space-y-1.5 cursor-pointer transition-colors ${
                    selected
                      ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#F9F0F0] dark:bg-[#2A191B]'
                      : 'border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] hover:border-[#B9B2A4] dark:hover:border-[#3B4559]'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                      {mode === 'A' ? 'Opção A (Pacote do Antecedente)' : 'Opção B (Apenas Ouro)'}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[#7F1D1D] dark:text-[#F87171]">
                      {optGold} PO
                    </span>
                  </div>
                  <p className="text-[11px] text-[#57534E] dark:text-[#CBD5E1]">
                    {mode === 'A'
                      ? background.startingEquipment.join(', ')
                      : 'Recebe 50 PO em vez do pacote inicial do antecedente.'}
                  </p>
                </button>
              );
            })}
          </div>
          {character.backgroundEquipmentOption === 'A' && (() => {
            const toolSpec = getBackgroundToolChoiceSpec(background);
            if (!toolSpec) return null;
            return (
              <label className="block space-y-1 p-3 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B]">
                <span className="text-[11px] font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                  Item concreto da Opção A ({toolSpec.label})
                </span>
                <select
                  value={character.backgroundToolChoice ?? ''}
                  onChange={(e) => {
                    const nextTool = e.target.value || undefined;
                    onUpdateCharacter((p) => {
                      const updated = { ...p, backgroundToolChoice: nextTool };
                      return applyBackgroundStartingEquipment(updated, background, 'A', cls);
                    });
                  }}
                  className="w-full sm:max-w-sm px-3 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] text-xs text-[#1C1917] dark:text-[#F1F5F9]"
                >
                  <option value="">— Manter entrada genérica ({toolSpec.label}) —</option>
                  {toolSpec.options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>
            );
          })()}
        </div>
      )}

      {/* Armadura & Escudo (somente itens presentes no inventário) */}
      {(() => {
        const ownedArmorIds = getOwnedArmorIds(character.inventoryItems);
        const ownedArmors = COMPENDIUM.armors.filter((a) => ownedArmorIds.has(a.id));
        const ownsShield = hasOwnedShield(character.inventoryItems);
        const equippedArmorOwned = Boolean(
          character.equippedArmorId && ownedArmorIds.has(character.equippedArmorId)
        );
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                Armadura equipada (do inventário)
              </span>
              <select
                value={equippedArmorOwned ? (character.equippedArmorId ?? '') : ''}
                onChange={(e) => {
                  const nextArmorId = e.target.value || undefined;
                  onUpdateCharacter((p) => ({
                    ...p,
                    equippedArmorId: nextArmorId,
                    inventoryItems: nextArmorId
                      ? ensureArmorInInventory(p, nextArmorId)
                      : p.inventoryItems,
                  }));
                }}
                className="w-full px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-xs"
              >
                <option value="">Sem armadura (Defesa base / sem armadura)</option>
                {ownedArmors.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name} ({a.category}, CA {a.baseAc}, {formatKg(a.weightKg)})
                  </option>
                ))}
              </select>
              {ownedArmors.length === 0 && (
                <span className="block text-[10px] text-[#78716C] dark:text-[#64748B]">
                  O pacote atual não inclui armadura. Você pode comprar ou adicionar mais armaduras depois na aba Equipamento.
                </span>
              )}
            </label>

            <div className="space-y-1.5">
              <span className="block text-xs font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                Escudo (+2 CA · 3 kg)
              </span>
              <button
                type="button"
                disabled={!ownsShield && !character.hasShield}
                aria-pressed={character.hasShield}
                onClick={() => {
                  if (!ownsShield && !character.hasShield) return;
                  onUpdateCharacter((p) => {
                    const nextShield = !p.hasShield;
                    return {
                      ...p,
                      hasShield: nextShield,
                      inventoryItems: nextShield
                        ? ensureShieldInInventory(p)
                        : p.inventoryItems,
                    };
                  });
                }}
                className={`w-full inline-flex items-center justify-center gap-2 p-2 rounded-lg border text-xs font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                  character.hasShield
                    ? 'bg-[#7F1D1D] dark:bg-[#B8322E] border-transparent text-white cursor-pointer'
                    : 'border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-[#1C1917] dark:text-[#E2E8F0] hover:border-[#9B2C2C] cursor-pointer'
                }`}
              >
                <Shield className="w-3.5 h-3.5" />
                {character.hasShield
                  ? 'Com escudo'
                  : ownsShield
                    ? 'Equipar escudo'
                    : 'Sem escudo no inventário'}
              </button>
            </div>
          </div>
        );
      })()}

      {/* Armas iniciais */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-xs font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
            Armas iniciais ({character.equippedWeaponIds.length} selecionadas)
          </span>
          <span className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
            Filtre por família ou busque pelo nome
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1 max-w-xs">
            <Search className="w-3.5 h-3.5 text-[#78716C] absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={weaponSearch}
              onChange={(e) => onWeaponSearchChange(e.target.value)}
              placeholder="Buscar arma, dano ou maestria..."
              className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-xs"
            />
          </div>
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-0.5">
            {(['all', 'Simples', 'Marcial', ...WEAPON_FAMILY_ORDER.slice(0, 5)] as string[]).map(
              (f) => {
                const active = weaponFilter === f;
                const label =
                  f === 'all'
                    ? 'Todas'
                    : f === 'À Distância e Armas de Fogo'
                      ? 'À Distância'
                      : f;
                return (
                  <button
                    key={f}
                    type="button"
                    onClick={() => onWeaponFilterChange(f)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                      active
                        ? 'bg-[#7F1D1D] dark:bg-[#B8322E] text-white border-transparent'
                        : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#94A3B8]'
                    }`}
                  >
                    {label}
                  </button>
                );
              }
            )}
          </div>
        </div>

        <div className="space-y-2">
          {groupedWeapons.length === 0 ? (
            <p className="text-xs text-[#57534E] dark:text-[#94A3B8] py-4 text-center border border-dashed border-[#DCD7CD] dark:border-[#2B3342] rounded-lg">
              Nenhuma arma encontrada para este filtro.
            </p>
          ) : (
            groupedWeapons.map(({ key: family, items: familyWeapons }) => {
              const hasSelectedInFamily = familyWeapons.some((w) =>
                character.equippedWeaponIds.includes(w.id)
              );
              const isOpen =
                weaponSearch.trim().length > 0 ||
                weaponFilter !== 'all' ||
                hasSelectedInFamily ||
                !collapsedWeaponGroups[family];
              return (
                <div
                  key={family}
                  className="border border-[#E5E2DA] dark:border-[#262D3B] rounded-xl overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => onToggleWeaponGroup(family)}
                    className="w-full px-3.5 py-2 bg-[#FAF9F6] dark:bg-[#12161D] flex items-center justify-between text-xs font-semibold text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#EFEDE7] dark:hover:bg-[#1C212C] cursor-pointer"
                  >
                    <span className="flex items-center gap-1.5">
                      {isOpen ? (
                        <ChevronDown className="w-3.5 h-3.5 text-[#57534E]" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5 text-[#57534E]" />
                      )}
                      {family}{' '}
                      <span className="font-mono text-[11px] font-normal text-[#78716C] dark:text-[#94A3B8]">
                        ({familyWeapons.length})
                      </span>
                    </span>
                    {hasSelectedInFamily && (
                      <span className="font-mono text-[10px] text-[#7F1D1D] dark:text-[#FCA5A5]">
                        {familyWeapons.filter((w) => character.equippedWeaponIds.includes(w.id)).length} selec.
                      </span>
                    )}
                  </button>
                  {isOpen && (
                    <div className="p-2.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                      {familyWeapons.map((w) => {
                        const selected = character.equippedWeaponIds.includes(w.id);
                        return (
                          <button
                            key={w.id}
                            type="button"
                            onClick={() => onToggleWeapon(w.id)}
                            className={`px-3 py-2 rounded-lg border text-left text-xs cursor-pointer transition-colors ${
                              selected
                                ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#F9F0F0] dark:bg-[#2A191B]'
                                : 'border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D]'
                            }`}
                          >
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                                {w.name}
                              </span>
                              <span className="font-mono text-[11px] text-[#7F1D1D] dark:text-[#F87171]">
                                {w.damageDice}
                              </span>
                            </div>
                            <span className="block text-[10px] text-[#57534E] dark:text-[#94A3B8] mt-0.5">
                              {getWeaponComplexity(w)} · {w.damageType} · {w.mastery} · {formatKg(w.weightKg)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Maestrias de arma */}
      {progRow1?.weaponMasteries ? (
        <div className="space-y-2 pt-3 border-t border-[#E5E2DA] dark:border-[#262D3B]">
          <span className="block text-xs font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
            Maestrias de arma ({character.masteryWeaponIds.length}/{progRow1.weaponMasteries})
          </span>
          <div className="flex flex-wrap gap-2">
            {character.equippedWeaponIds.map((wId) => {
              const w = COMPENDIUM.weapons.find((x) => x.id === wId);
              if (!w) return null;
              const active = character.masteryWeaponIds.includes(wId);
              return (
                <button
                  key={wId}
                  type="button"
                  title={WEAPON_MASTERY_DESCRIPTIONS[w.mastery]}
                  onClick={() => onToggleMastery(wId)}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer ${
                    active
                      ? 'bg-[#7F1D1D] dark:bg-[#B8322E] border-[#7F1D1D] dark:border-[#B8322E] text-white'
                      : 'border-[#DCD7CD] dark:border-[#2B3342]'
                  }`}
                >
                  {w.name} ({w.mastery})
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* Bugiganga inicial (d100) */}
      <div className="pt-4 border-t border-[#E5E2DA] dark:border-[#262D3B] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="block text-xs font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
              Bugiganga inicial (opcional · d100)
            </span>
            <span className="block text-[11px] text-[#57534E] dark:text-[#94A3B8]">
              Role aleatoriamente ou abra a lista completa com as 100 bugigangas oficiais.
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onRollTrinket}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-medium hover:bg-[#651717] dark:hover:bg-[#9E2824] cursor-pointer"
            >
              <Dices className="w-3.5 h-3.5" />
              {rolledTrinket ? 'Rolar outra' : 'Rolar Bugiganga (d100)'}
            </button>
            <button
              type="button"
              onClick={() => setTrinketPickerOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#161A22] text-xs font-medium text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632] cursor-pointer"
            >
              <List className="w-3.5 h-3.5" />
              Escolher na lista
            </button>
            {rolledTrinket && (
              <button
                type="button"
                onClick={onRemoveTrinket}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs text-[#57534E] dark:text-[#94A3B8] hover:text-[#DC2626] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                Remover
              </button>
            )}
          </div>
        </div>

        {rolledTrinket && (
          <div className="px-4 py-3 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] flex items-center gap-3 text-xs">
            <span className="font-mono text-sm font-bold text-[#7F1D1D] dark:text-[#F87171] tabular-nums shrink-0">
              {rolledTrinket.roll > 0 ? `d100: ${rolledTrinket.roll}` : 'Bugiganga'}
            </span>
            <span className="text-[#1C1917] dark:text-[#E2E8F0]">
              {rolledTrinket.text}
            </span>
          </div>
        )}
      </div>

      <p className="text-xs text-[#57534E] dark:text-[#94A3B8]">
        Mochila, rações e itens pessoais completos podem ser gerenciados depois na aba <strong>Equipamento</strong> da ficha.
      </p>

      <TrinketPickerModal
        open={trinketPickerOpen}
        currentRoll={rolledTrinket?.roll || undefined}
        onClose={() => setTrinketPickerOpen(false)}
        onSelect={onSelectTrinket}
        onClear={onRemoveTrinket}
      />
    </div>
  );
}
