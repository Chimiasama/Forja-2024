import { useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  Backpack,
  ChevronDown,
  ChevronRight,
  Coins as CoinsIcon,
  Pencil,
  Plus,
  Search,
  Shield,
  Trash2,
  X,
} from 'lucide-react';
import {
  Character,
  CoinKey,
  ComputedCharacter,
  InventoryItem,
  InventoryItemCategory,
} from '../types/dnd2024';
import { COMPENDIUM } from '../data';
import {
  COIN_META,
  COIN_ORDER,
  applyCoinTransaction,
  consolidateCoins,
  formatGp,
  formatKg,
  roundKg,
} from '../rules/calculator';
import { ChoiceModal, ChoiceOptionItem } from './ChoiceModal';
import { matchesSearch } from '../utils/search';
import {
  ensureArmorInInventory,
  ensureShieldInInventory,
  getArmorGroup,
  getGearFamily,
  getOwnedArmors,
  getWeaponFamily,
  groupByKey,
  hasOwnedShield,
} from '../utils/equipmentGroups';

interface EquipmentTabProps {
  character: Character;
  computed: ComputedCharacter;
  onUpdateCharacter: (updater: (c: Character) => Character) => void;
  onOpenEquipWeapons: () => void;
}

const ITEM_CATEGORIES: InventoryItemCategory[] = [
  'Equipamento',
  'Consumível',
  'Ferramenta',
  'Arma',
  'Armadura',
  'Escudo',
  'Mágico',
  'Tesouro',
];

const STATUS_META = {
  normal: {
    label: 'Carga normal',
    textClass: 'text-[#15803D] dark:text-[#4ADE80]',
    barClass: 'bg-[#16A34A]',
  },
  sobrecarregado: {
    label: 'Sobrecargado (−3 m desloc.)',
    textClass: 'text-[#B45309] dark:text-[#FBBF24]',
    barClass: 'bg-[#D97706]',
  },
  muito_sobrecarregado: {
    label: 'Muito sobrecargado (−6 m, Desv. físico)',
    textClass: 'text-[#C2410C] dark:text-[#FB923C]',
    barClass: 'bg-[#EA580C]',
  },
  excesso: {
    label: 'Excesso de carga (desloc. 1,5 m)',
    textClass: 'text-[#B91C1C] dark:text-[#F87171]',
    barClass: 'bg-[#DC2626]',
  },
} as const;

export function EquipmentTab({
  character,
  computed,
  onUpdateCharacter,
  onOpenEquipWeapons,
}: EquipmentTabProps) {
  const enc = computed.encumbrance;
  const statusInfo = STATUS_META[enc.status];
  const armor = COMPENDIUM.armors.find((a) => a.id === character.equippedArmorId);

  const [containerFilter, setContainerFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [catalogInitialFilter, setCatalogInitialFilter] = useState<'all' | 'armor' | 'shield'>('all');
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});

  const ownedArmors = useMemo(() => getOwnedArmors(character), [character]);
  const ownsShield = useMemo(() => hasOwnedShield(character), [character]);
  const equippedArmorOwned = Boolean(armor && ownedArmors.some((a) => a.id === armor.id));
  const isMonk =
    character.classId === 'monge' ||
    (character.multiclass ?? []).some((e) => e.classId === 'monge' && e.level > 0);
  const isBarbarian =
    character.classId === 'barbaro' ||
    (character.multiclass ?? []).some((e) => e.classId === 'barbaro' && e.level > 0);

  // Transações de moedas
  const [txAmount, setTxAmount] = useState<string>('10');
  const [txCoin, setTxCoin] = useState<CoinKey>('gp');
  const [txMessage, setTxMessage] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  // Novo recipiente
  const [addingContainer, setAddingContainer] = useState(false);
  const [newContainerName, setNewContainerName] = useState('');

  // Modal de item personalizado / edição
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);
  const [isNewItem, setIsNewItem] = useState(false);

  const catalogItems: ChoiceOptionItem[] = useMemo(() => {
    const armorEntries: ChoiceOptionItem[] = COMPENDIUM.armors.map((a) => ({
      id: `armor:${a.id}`,
      title: a.name,
      subtitle: `Armadura ${a.category} (CA ${a.baseAc}) · ${formatKg(a.weightKg)}`,
      metaRight: formatGp(a.costGp),
      group: `Armaduras ${getArmorGroup(a)}`,
      searchTerms: a.aliases,
      description: `${a.stealthDisadvantage ? 'Impõe Desvantagem em Furtividade. ' : ''}${
        a.minStrength ? `Requer Força ${a.minStrength}+ para não reduzir deslocamento.` : 'Sem requisito de Força.'
      }`,
    }));
    const weaponEntries: ChoiceOptionItem[] = COMPENDIUM.weapons.map((w) => ({
      id: `weapon:${w.id}`,
      title: w.name,
      subtitle: `${w.category} (${w.damageDice} ${w.damageType}) · ${formatKg(w.weightKg)}`,
      metaRight: formatGp(w.costGp),
      group: getWeaponFamily(w),
      description: `Maestria: ${w.mastery}. ${w.properties.join(', ') || 'Sem propriedades especiais.'}`,
    }));
    const gearEntries: ChoiceOptionItem[] = COMPENDIUM.gearCatalog.map((g) => ({
      id: `gear:${g.id}`,
      title: g.name,
      subtitle: `${g.category} · ${formatKg(g.weightKg)}`,
      metaRight: formatGp(g.costGp),
      group: getGearFamily(g),
      searchTerms: g.aliases,
      description: g.description,
    }));
    const all = [...armorEntries, ...weaponEntries, ...gearEntries];
    if (catalogInitialFilter === 'armor') {
      return all.filter((it) => it.id.startsWith('armor:'));
    }
    if (catalogInitialFilter === 'shield') {
      return all.filter((it) => it.group === 'Escudos');
    }
    return all;
  }, [catalogInitialFilter]);

  const handleAddFromCatalog = (selectedIds: string[]) => {
    if (selectedIds.length === 0) return;
    const defaultContainer =
      containerFilter !== 'all'
        ? containerFilter
        : character.containers.find((c) => c.id === 'mochila')?.id ??
          character.containers[0]?.id ??
          'mochila';

    onUpdateCharacter((prev) => {
      const nextItems = [...prev.inventoryItems];
      for (const composite of selectedIds) {
        const [kind, refId] = composite.split(':');
        if (kind === 'gear') {
          const g = COMPENDIUM.gearCatalog.find((x) => x.id === refId);
          if (!g) continue;
          const existing = nextItems.find(
            (it) => it.catalogRefId === g.id && it.containerId === defaultContainer
          );
          if (existing) {
            existing.quantity += 1;
          } else {
            nextItems.push({
              id: `inv-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              name: g.name,
              category: g.category,
              quantity: g.defaultQuantity ?? 1,
              weightKg: g.weightKg,
              valueGp: g.costGp,
              containerId: defaultContainer,
              catalogRefId: g.id,
            });
          }
        } else if (kind === 'weapon') {
          const w = COMPENDIUM.weapons.find((x) => x.id === refId);
          if (!w) continue;
          nextItems.push({
            id: `inv-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            name: w.name,
            category: 'Arma',
            quantity: 1,
            weightKg: w.weightKg,
            valueGp: w.costGp,
            containerId: defaultContainer,
            catalogRefId: w.id,
            notes: `${w.damageDice} ${w.damageType} · ${w.mastery}`,
          });
        } else if (kind === 'armor') {
          const a = COMPENDIUM.armors.find((x) => x.id === refId);
          if (!a) continue;
          nextItems.push({
            id: `inv-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            name: a.name,
            category: 'Armadura',
            quantity: 1,
            weightKg: a.weightKg,
            valueGp: a.costGp,
            containerId: defaultContainer,
            catalogRefId: a.id,
            notes: `CA ${a.baseAc} (${a.category})`,
          });
        }
      }
      return { ...prev, inventoryItems: nextItems };
    });
  };

  const handleCoinTx = (sign: 1 | -1) => {
    const qty = Math.abs(Math.floor(Number(txAmount) || 0));
    if (qty <= 0) return;
    const res = applyCoinTransaction(character.coins, txCoin, sign * qty, true);
    if (!res.ok) {
      setTxMessage({ kind: 'err', text: res.error ?? 'Erro na transação.' });
      return;
    }
    onUpdateCharacter((p) => ({ ...p, coins: res.coins }));
    setTxMessage({
      kind: 'ok',
      text: `${sign > 0 ? 'Recebido' : 'Gasto'}: ${qty} ${COIN_META[txCoin].short}.`,
    });
  };

  const handleConsolidate = (includePlatinum: boolean) => {
    onUpdateCharacter((p) => ({
      ...p,
      coins: consolidateCoins(p.coins, includePlatinum),
    }));
    setTxMessage({
      kind: 'ok',
      text: includePlatinum
        ? 'Moedas consolidadas incluindo Platina (PL).'
        : 'Moedas consolidadas em PO, PP e PC.',
    });
  };

  const openNewItemModal = () => {
    setIsNewItem(true);
    setEditingItem({
      id: `inv-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: '',
      category: 'Equipamento',
      quantity: 1,
      weightKg: 0.5,
      valueGp: 1,
      containerId:
        containerFilter !== 'all'
          ? containerFilter
          : character.containers[1]?.id ?? character.containers[0]?.id ?? 'mochila',
      attuned: false,
      notes: '',
    });
  };

  const saveEditingItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !editingItem.name.trim()) return;
    onUpdateCharacter((prev) => ({
      ...prev,
      inventoryItems: isNewItem
        ? [...prev.inventoryItems, editingItem]
        : prev.inventoryItems.map((it) => (it.id === editingItem.id ? editingItem : it)),
    }));
    setEditingItem(null);
  };

  const containerWeightMap = useMemo(() => {
    const map: Record<string, number> = {};
    for (const c of character.containers) map[c.id] = 0;
    for (const item of character.inventoryItems) {
      map[item.containerId] = (map[item.containerId] ?? 0) + item.weightKg * item.quantity;
    }
    return map;
  }, [character.containers, character.inventoryItems]);

  const filteredItems = useMemo(() => {
    const q = search.trim();
    return character.inventoryItems.filter((it) => {
      if (containerFilter !== 'all' && it.containerId !== containerFilter) return false;
      if (categoryFilter !== 'all' && it.category !== categoryFilter) return false;
      if (q && !matchesSearch(q, it.name, it.notes, it.category)) {
        return false;
      }
      return true;
    });
  }, [character.inventoryItems, containerFilter, categoryFilter, search]);

  const groupedOwnedItems = useMemo(() => {
    return groupByKey(filteredItems, (it) => getGearFamily(it), [
      'Armaduras',
      'Escudos',
      'Armas',
      'Itens Mágicos',
      'Consumíveis',
      'Ferramentas',
      'Recipientes',
      'Pacotes e Kits',
      'Pacotes e Geral',
      'Tesouros',
    ]);
  }, [filteredItems]);

  const capacityPct =
    enc.carryingCapacityKg > 0
      ? Math.min(100, (enc.totalCarriedKg / enc.carryingCapacityKg) * 100)
      : 0;
  const encThresholdPct =
    enc.carryingCapacityKg > 0
      ? (enc.encumberedThresholdKg / enc.carryingCapacityKg) * 100
      : 33.3;
  const heavyThresholdPct =
    enc.carryingCapacityKg > 0
      ? (enc.heavilyEncumberedThresholdKg / enc.carryingCapacityKg) * 100
      : 66.6;

  return (
    <div className="space-y-5">
      {/* 1. PAINEL DE CARGA & CAPACIDADE (D&D 2024) */}
      <div className="p-4 rounded-xl border border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
              Peso de carga carregado
            </p>
            <p className={`text-[11px] font-medium mt-0.5 ${statusInfo.textClass}`}>
              {statusInfo.label}
              {enc.disadvantageOnPhysical ? ' · Desvantagem em FOR/DES/CON' : ''}
            </p>
          </div>
          <div className="text-right tabular-nums">
            <span className="font-mono text-lg font-bold text-[#1C1917] dark:text-white">
              {formatKg(enc.totalCarriedKg)}
            </span>
            <span className="font-mono text-xs text-[#57534E] dark:text-[#94A3B8]">
              {' '}
              / {formatKg(enc.carryingCapacityKg)}
            </span>
          </div>
        </div>

        {/* Barra de capacidade com marcadores da regra variante */}
        <div className="relative h-2.5 rounded-full bg-[#E5E2DA] dark:bg-[#232A37] overflow-hidden">
          <div
            className={`h-full transition-all duration-200 ${statusInfo.barClass}`}
            style={{ width: `${capacityPct}%` }}
          />
          {character.encumbranceSettings.useVariantEncumbrance && (
            <>
              <div
                className="absolute top-0 bottom-0 w-px bg-[#1C1917]/40 dark:bg-white/40"
                style={{ left: `${encThresholdPct}%` }}
                title={`Sobrecargado: ${formatKg(enc.encumberedThresholdKg)}`}
              />
              <div
                className="absolute top-0 bottom-0 w-px bg-[#1C1917]/60 dark:bg-white/60"
                style={{ left: `${heavyThresholdPct}%` }}
                title={`Muito sobrecargado: ${formatKg(enc.heavilyEncumberedThresholdKg)}`}
              />
            </>
          )}
        </div>

        {/* Discriminação numérica + toggles */}
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-[11px] text-[#57534E] dark:text-[#94A3B8] tabular-nums">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>Equip.: <strong className="font-mono text-[#1C1917] dark:text-[#E2E8F0]">{formatKg(enc.equippedGearWeightKg)}</strong></span>
            <span>Mochila/Itens: <strong className="font-mono text-[#1C1917] dark:text-[#E2E8F0]">{formatKg(enc.inventoryWeightKg)}</strong></span>
            <span>Moedas: <strong className="font-mono text-[#1C1917] dark:text-[#E2E8F0]">{formatKg(enc.coinWeightKg)}</strong></span>
            {enc.totalStoredKg > 0 && (
              <span>Guardado: <strong className="font-mono">{formatKg(enc.totalStoredKg)}</strong></span>
            )}
            <span>Arrastar/Erguer: <strong className="font-mono text-[#1C1917] dark:text-[#E2E8F0]">{formatKg(enc.dragLiftPushKg)}</strong></span>
            <span
              className={
                enc.attunedCount > enc.attunedMax
                  ? 'text-[#B91C1C] dark:text-[#F87171] font-semibold'
                  : ''
              }
            >
              Sintonizados: <strong className="font-mono">{enc.attunedCount}/{enc.attunedMax}</strong>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[#1C1917] dark:text-[#CBD5E1]">
            <label className="inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap">
              <input
                type="checkbox"
                checked={character.encumbranceSettings.countCoinWeight}
                onChange={(e) =>
                  onUpdateCharacter((p) => ({
                    ...p,
                    encumbranceSettings: {
                      ...p.encumbranceSettings,
                      countCoinWeight: e.target.checked,
                    },
                  }))
                }
                className="accent-[#9B2C2C]"
              />
              Peso moedas
            </label>
            <label className="inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap">
              <input
                type="checkbox"
                checked={character.encumbranceSettings.useVariantEncumbrance}
                onChange={(e) =>
                  onUpdateCharacter((p) => ({
                    ...p,
                    encumbranceSettings: {
                      ...p.encumbranceSettings,
                      useVariantEncumbrance: e.target.checked,
                    },
                  }))
                }
                className="accent-[#9B2C2C]"
              />
              Sobrecarga variante
            </label>
          </div>
        </div>
      </div>

      {/* 2. MOEDAS & PATRIMÔNIO */}
      <div className="p-4 rounded-xl border border-[#E5E2DA] dark:border-[#262D3B] bg-white dark:bg-[#161A22] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <CoinsIcon className="w-4 h-4 text-[#B45309] dark:text-[#FBBF24]" />
            <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
              Moedas e patrimônio
            </h3>
            <span className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
              · {enc.totalCoinCount} moedas ({formatKg(enc.totalCoinCount * 0.01)})
            </span>
          </div>
          <div className="text-right text-[11px] text-[#57534E] dark:text-[#94A3B8] tabular-nums">
            Moedas: <strong className="font-mono text-[#1C1917] dark:text-white">{formatGp(enc.totalCoinsGp)}</strong>
            <span aria-hidden="true"> · </span>
            Total c/ itens: <strong className="font-mono text-[#7F1D1D] dark:text-[#F87171]">{formatGp(enc.totalWealthGp)}</strong>
          </div>
        </div>

        {/* 5 Denominações */}
        <div className="grid grid-cols-5 gap-2 tabular-nums">
          {COIN_ORDER.map((coin) => {
            const meta = COIN_META[coin];
            return (
              <label
                key={coin}
                className="block p-2 rounded-lg border border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] text-center space-y-1"
              >
                <span className="block text-[10px] font-semibold text-[#57534E] dark:text-[#94A3B8]">
                  {meta.short} · {meta.label}
                </span>
                <input
                  type="number"
                  min={0}
                  value={character.coins[coin] ?? 0}
                  onChange={(e) =>
                    onUpdateCharacter((p) => ({
                      ...p,
                      coins: {
                        ...p.coins,
                        [coin]: Math.max(0, Math.floor(Number(e.target.value) || 0)),
                      },
                    }))
                  }
                  className="w-full bg-transparent text-center font-mono text-base font-bold text-[#1C1917] dark:text-white focus:outline-none"
                />
              </label>
            );
          })}
        </div>

        {/* Transação rápida + Conversão */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#EFEDE7] dark:border-[#232A37]">
          <div className="flex flex-wrap items-center gap-1.5">
            <input
              type="number"
              min={1}
              value={txAmount}
              onChange={(e) => setTxAmount(e.target.value)}
              aria-label="Quantidade para transação"
              className="w-16 px-2 py-1.5 rounded border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] font-mono text-xs text-center"
            />
            <select
              value={txCoin}
              onChange={(e) => setTxCoin(e.target.value as CoinKey)}
              aria-label="Tipo de moeda"
              className="px-2 py-1.5 rounded border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-xs"
            >
              {COIN_ORDER.map((c) => (
                <option key={c} value={c}>
                  {COIN_META[c].short}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => handleCoinTx(1)}
              className="px-2.5 py-1.5 rounded bg-[#166534] dark:bg-[#15803D] text-white text-xs font-medium cursor-pointer"
            >
              + Receber
            </button>
            <button
              type="button"
              onClick={() => handleCoinTx(-1)}
              className="px-2.5 py-1.5 rounded bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-medium cursor-pointer"
            >
              − Gastar
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleConsolidate(false)}
              title="Converter cobre, prata e electrum em ouro"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-[#DCD7CD] dark:border-[#2B3342] text-xs text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632] cursor-pointer"
            >
              <ArrowLeftRight className="w-3 h-3" />
              Consolidar PO
            </button>
            <button
              type="button"
              onClick={() => handleConsolidate(true)}
              title="Converter tudo para Platina, Ouro, Prata e Cobre"
              className="px-2.5 py-1.5 rounded border border-[#DCD7CD] dark:border-[#2B3342] text-xs text-[#57534E] dark:text-[#94A3B8] hover:text-[#1C1917] dark:hover:text-white cursor-pointer"
            >
              c/ PL
            </button>
          </div>
        </div>

        {txMessage && (
          <p
            className={`text-xs ${
              txMessage.kind === 'err'
                ? 'text-[#B91C1C] dark:text-[#F87171]'
                : 'text-[#15803D] dark:text-[#4ADE80]'
            }`}
          >
            {txMessage.text}
          </p>
        )}
      </div>

      {/* 3. EQUIPADO EM USO (BASEADO NO INVENTÁRIO DO PERSONAGEM) */}
      <section className="p-4 rounded-xl border border-[#E5E2DA] dark:border-[#262D3B] bg-white dark:bg-[#161A22] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
              Equipado em uso
            </h3>
            <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
              Lista apenas armaduras e escudos presentes no seu inventário.
            </p>
          </div>
          <span className="font-mono text-xs font-bold text-[#7F1D1D] dark:text-[#F87171] tabular-nums">
            CA atual: {computed.armorClass}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
          <div className="sm:col-span-6 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-[#1C1917] dark:text-[#E2E8F0]">
                Armadura vestida {armor ? `(${formatKg(armor.weightKg)})` : ''}
              </span>
              <button
                type="button"
                onClick={() => {
                  setCatalogInitialFilter('armor');
                  setCatalogOpen(true);
                }}
                className="text-[11px] font-medium text-[#7F1D1D] dark:text-[#F87171] hover:underline cursor-pointer"
              >
                + Adicionar do catálogo
              </button>
            </div>
            <select
              value={character.equippedArmorId ?? ''}
              aria-label="Armadura vestida"
              onChange={(e) =>
                onUpdateCharacter((p) => ({ ...p, equippedArmorId: e.target.value || undefined }))
              }
              className="w-full px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-xs"
            >
              <option value="">Sem armadura (Defesa base / sem armadura)</option>
              {ownedArmors.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name} — {a.category} (CA {a.baseAc}, {formatKg(a.weightKg)})
                </option>
              ))}
              {armor && !equippedArmorOwned && (
                <option value={armor.id}>
                  {armor.name} — fora do inventário (CA {armor.baseAc})
                </option>
              )}
            </select>
            {armor && !equippedArmorOwned && (
              <button
                type="button"
                onClick={() =>
                  onUpdateCharacter((p) => ({
                    ...p,
                    inventoryItems: ensureArmorInInventory(p, armor.id),
                  }))
                }
                className="text-[11px] font-medium text-[#B45309] dark:text-[#FBBF24] hover:underline cursor-pointer"
              >
                Registrar {armor.name} no inventário
              </button>
            )}
          </div>

          <div className="sm:col-span-3 space-y-1">
            <span className="block text-xs font-medium text-[#1C1917] dark:text-[#E2E8F0]">
              Escudo (+2 CA)
            </span>
            <button
              type="button"
              onClick={() =>
                onUpdateCharacter((p) => ({
                  ...p,
                  hasShield: !p.hasShield,
                }))
              }
              aria-pressed={character.hasShield}
              className={`w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                character.hasShield
                  ? 'bg-[#7F1D1D] dark:bg-[#B8322E] text-white border-transparent'
                  : 'border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-[#1C1917] dark:text-[#E2E8F0] hover:border-[#9B2C2C]'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              {character.hasShield ? 'Com escudo' : 'Sem escudo'}
            </button>
            {character.hasShield && !ownsShield ? (
              <button
                type="button"
                onClick={() =>
                  onUpdateCharacter((p) => ({
                    ...p,
                    inventoryItems: ensureShieldInInventory(p),
                  }))
                }
                className="text-[11px] font-medium text-[#B45309] dark:text-[#FBBF24] hover:underline cursor-pointer"
              >
                Adicionar ao inventário
              </button>
            ) : !ownsShield ? (
              <button
                type="button"
                onClick={() => {
                  setCatalogInitialFilter('shield');
                  setCatalogOpen(true);
                }}
                className="text-[11px] font-medium text-[#57534E] dark:text-[#94A3B8] hover:text-[#7F1D1D] dark:hover:text-[#F87171] hover:underline cursor-pointer"
              >
                Comprar escudo no catálogo
              </button>
            ) : (
              <span className="block text-[10px] text-[#57534E] dark:text-[#94A3B8]">
                Escudo no inventário
              </span>
            )}
          </div>

          <div className="sm:col-span-3 space-y-1">
            <span className="block text-xs font-medium text-[#1C1917] dark:text-[#E2E8F0]">
              Armas em mãos
            </span>
            <button
              type="button"
              onClick={onOpenEquipWeapons}
              className="w-full px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-xs font-medium text-[#1C1917] dark:text-[#E2E8F0] hover:border-[#9B2C2C] cursor-pointer whitespace-nowrap"
            >
              Armas ({character.equippedWeaponIds.length})
            </button>
          </div>
        </div>

        {(computed.armorStrengthPenaltyFeet > 0 ||
          computed.armorStealthDisadvantage ||
          computed.armorProficiencyMissing ||
          computed.shieldProficiencyMissing ||
          (isMonk && (Boolean(armor) || character.hasShield)) ||
          (isBarbarian && Boolean(armor))) && (
          <div className="pt-2 border-t border-[#EFEDE7] dark:border-[#232A37] flex flex-col gap-1 text-[11px]">
            {computed.armorProficiencyMissing && (
              <span className="text-[#B91C1C] dark:text-[#F87171] font-medium">
                Sem treinamento nesta armadura: Desvantagem em Testes D20 de FOR/DES e sem conjurar magias.
              </span>
            )}
            {computed.shieldProficiencyMissing && (
              <span className="text-[#B91C1C] dark:text-[#F87171] font-medium">
                Sem treinamento com Escudo: bônus de +2 na CA não aplicado.
              </span>
            )}
            {isMonk && (Boolean(armor) || character.hasShield) && (
              <span className="text-[#B45309] dark:text-[#FBBF24]">
                Monge com {armor && character.hasShield ? 'armadura e escudo' : armor ? 'armadura' : 'escudo'}: Defesa sem Armadura e bônus de movimento sem armadura ficam desativados.
              </span>
            )}
            {isBarbarian && Boolean(armor) && (
              <span className="text-[#B45309] dark:text-[#FBBF24]">
                Bárbaro vestindo armadura: Defesa sem Armadura (10 + DES + CON) não é aplicada enquanto houver armadura vestida.
              </span>
            )}
            {computed.armorStrengthPenaltyFeet > 0 && (
              <span className="text-[#B91C1C] dark:text-[#F87171]">
                Força abaixo do mínimo ({armor?.minStrength}): −3 m no deslocamento aplicado.
              </span>
            )}
            {computed.armorStealthDisadvantage && (
              <span className="text-[#B45309] dark:text-[#FBBF24]">
                Armadura impõe Desvantagem em testes de Furtividade.
              </span>
            )}
          </div>
        )}
      </section>

      {/* 4. RECIPIENTES (LARGAR MOCHILA NO COMBATE!) */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={() => setContainerFilter('all')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer border ${
                containerFilter === 'all'
                  ? 'bg-[#1C1917] dark:bg-[#B8322E] text-white border-transparent'
                  : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#94A3B8]'
              }`}
            >
              Todos ({character.inventoryItems.length})
            </button>
            {character.containers.map((c) => {
              const w = containerWeightMap[c.id] ?? 0;
              const active = containerFilter === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setContainerFilter(c.id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs cursor-pointer border ${
                    active
                      ? 'bg-[#1C1917] dark:bg-[#B8322E] text-white border-transparent font-medium'
                      : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#94A3B8]'
                  } ${c.dropped ? 'line-through decoration-1 opacity-75' : ''}`}
                >
                  <Backpack className="w-3 h-3" />
                  <span>{c.name}</span>
                  <span className="font-mono text-[10px] opacity-80">{formatKg(w)}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setAddingContainer((v) => !v)}
              className="px-2 py-1 rounded-md border border-dashed border-[#C9C3B6] dark:border-[#3B4559] text-xs text-[#57534E] dark:text-[#94A3B8] hover:text-[#1C1917] dark:hover:text-white cursor-pointer"
            >
              + Recipiente
            </button>
          </div>
        </div>

        {/* Toggle rápido para largar/ignorar recipiente selecionado */}
        {containerFilter !== 'all' && (() => {
          const cur = character.containers.find((c) => c.id === containerFilter);
          if (!cur) return null;
          return (
            <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] text-xs">
              <span>
                <strong>{cur.name}</strong> — {formatKg(containerWeightMap[cur.id] ?? 0)}
                {cur.maxWeightKg ? ` / máx. ${formatKg(cur.maxWeightKg)}` : ''}
              </span>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(cur.dropped)}
                  onChange={(e) =>
                    onUpdateCharacter((p) => ({
                      ...p,
                      containers: p.containers.map((c) =>
                        c.id === cur.id ? { ...c, dropped: e.target.checked } : c
                      ),
                    }))
                  }
                  className="accent-[#9B2C2C]"
                />
                Largar / ignorar na carga
              </label>
            </div>
          );
        })()}

        {addingContainer && (
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (!newContainerName.trim()) return;
              const id = `cont-${Date.now()}`;
              onUpdateCharacter((p) => ({
                ...p,
                containers: [
                  ...p.containers,
                  { id, name: newContainerName.trim(), dropped: false },
                ],
              }));
              setNewContainerName('');
              setAddingContainer(false);
              setContainerFilter(id);
            }}
          >
            <input
              type="text"
              value={newContainerName}
              onChange={(e) => setNewContainerName(e.target.value)}
              placeholder="Ex.: Alforje do cavalo, Bolsa Dimensional..."
              className="flex-1 px-3 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-xs"
            />
            <button
              type="submit"
              className="px-3 py-1.5 rounded-lg bg-[#1C1917] dark:bg-[#B8322E] text-white text-xs font-medium cursor-pointer"
            >
              Criar
            </button>
          </form>
        )}
      </div>

      {/* 5. ITENS DO PERSONAGEM (POSSUÍDOS) */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFEDE7] dark:border-[#232A37] pb-2">
          <div>
            <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
              Itens do personagem ({character.inventoryItems.length})
            </h3>
            <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
              Organizados por categoria. Use o catálogo para comprar ou adicionar novos itens.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setCatalogInitialFilter('all');
                setCatalogOpen(true);
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-medium hover:bg-[#651717] dark:hover:bg-[#9E2824] cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              Catálogo completo
            </button>
            <button
              type="button"
              onClick={openNewItemModal}
              className="px-3 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632] cursor-pointer whitespace-nowrap"
            >
              + Personalizado
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[180px] max-w-xs">
            <Search className="w-3.5 h-3.5 text-[#78716C] absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar nos itens possuídos..."
              className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-xs"
            />
          </div>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            aria-label="Filtrar por categoria"
            className="px-2.5 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-xs"
          >
            <option value="all">Todas categorias</option>
            {ITEM_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Lista Agrupada e Colapsável */}
        <div className="space-y-2.5">
          {filteredItems.length === 0 ? (
            <div className="border border-[#E5E2DA] dark:border-[#262D3B] rounded-xl p-8 text-center text-xs text-[#57534E] dark:text-[#94A3B8]">
              Nenhum item encontrado. Adicione pelo catálogo ou crie um item personalizado.
            </div>
          ) : (
            groupedOwnedItems.map(({ key: groupName, items: groupItems }) => {
              const isCollapsed = Boolean(collapsedGroups[groupName]) && search.trim().length === 0;
              return (
                <div
                  key={groupName}
                  className="border border-[#E5E2DA] dark:border-[#262D3B] rounded-xl overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setCollapsedGroups((prev) => ({ ...prev, [groupName]: !prev[groupName] }))
                    }
                    className="w-full px-3.5 py-2 bg-[#FAF9F6] dark:bg-[#12161D] flex items-center justify-between gap-2 text-left text-xs font-semibold text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#EFEDE7] dark:hover:bg-[#1C212C] cursor-pointer"
                  >
                    <span className="flex items-center gap-1.5">
                      {isCollapsed ? (
                        <ChevronRight className="w-3.5 h-3.5 text-[#57534E]" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5 text-[#57534E]" />
                      )}
                      {groupName}{' '}
                      <span className="font-mono text-[11px] font-normal text-[#78716C] dark:text-[#94A3B8]">
                        ({groupItems.length})
                      </span>
                    </span>
                    <span className="font-mono text-[10px] font-normal text-[#57534E] dark:text-[#94A3B8] tabular-nums">
                      {formatKg(groupItems.reduce((s, it) => s + it.weightKg * it.quantity, 0))}
                    </span>
                  </button>
                  {!isCollapsed && (
                    <div className="divide-y divide-[#EFEDE7] dark:divide-[#1F2632]">
                      {groupItems.map((item) => {
              const totalW = roundKg(item.weightKg * item.quantity);
              const totalVal = item.valueGp * item.quantity;
              const cont = character.containers.find((c) => c.id === item.containerId);

              return (
                <div
                  key={item.id}
                  className="px-3.5 py-2.5 bg-white dark:bg-[#161A22] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 hover:bg-[#FAF9F6] dark:hover:bg-[#1C212C] transition-colors"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <span className="text-xs font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                        {item.name}
                      </span>
                      <span className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                        {item.category}
                        {cont?.dropped ? ' · Guardado' : ''}
                      </span>
                    </div>
                    {item.notes && (
                      <p className="text-[11px] text-[#78716C] dark:text-[#64748B] truncate">
                        {item.notes}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0 tabular-nums">
                    {/* Mover recipiente */}
                    <select
                      value={item.containerId}
                      aria-label={`Recipiente de ${item.name}`}
                      onChange={(e) =>
                        onUpdateCharacter((p) => ({
                          ...p,
                          inventoryItems: p.inventoryItems.map((it) =>
                            it.id === item.id ? { ...it, containerId: e.target.value } : it
                          ),
                        }))
                      }
                      className="px-1.5 py-1 rounded border border-[#E5E2DA] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-[11px] max-w-[120px]"
                    >
                      {character.containers.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>

                    {/* Quantidade */}
                    <div className="inline-flex items-center border border-[#DCD7CD] dark:border-[#2B3342] rounded bg-[#FAF9F6] dark:bg-[#12161D]">
                      <button
                        type="button"
                        aria-label="Diminuir quantidade"
                        onClick={() =>
                          onUpdateCharacter((p) => ({
                            ...p,
                            inventoryItems: p.inventoryItems
                              .map((it) =>
                                it.id === item.id
                                  ? { ...it, quantity: Math.max(0, it.quantity - 1) }
                                  : it
                              )
                              .filter((it) => it.quantity > 0),
                          }))
                        }
                        className="w-6 h-6 text-xs hover:bg-[#EFEDE7] dark:hover:bg-[#232A37] cursor-pointer"
                      >
                        −
                      </button>
                      <span className="font-mono text-xs w-7 text-center">{item.quantity}</span>
                      <button
                        type="button"
                        aria-label="Aumentar quantidade"
                        onClick={() =>
                          onUpdateCharacter((p) => ({
                            ...p,
                            inventoryItems: p.inventoryItems.map((it) =>
                              it.id === item.id ? { ...it, quantity: it.quantity + 1 } : it
                            ),
                          }))
                        }
                        className="w-6 h-6 text-xs hover:bg-[#EFEDE7] dark:hover:bg-[#232A37] cursor-pointer"
                      >
                        +
                      </button>
                    </div>

                    {/* Peso e Valor */}
                    <span className="font-mono text-[11px] text-[#1C1917] dark:text-[#E2E8F0] w-14 text-right">
                      {formatKg(totalW)}
                    </span>
                    <span className="font-mono text-[11px] text-[#57534E] dark:text-[#94A3B8] w-16 text-right">
                      {formatGp(totalVal)}
                    </span>

                    {/* Sintonização para itens mágicos */}
                    {item.category === 'Mágico' && (
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateCharacter((p) => ({
                            ...p,
                            inventoryItems: p.inventoryItems.map((it) =>
                              it.id === item.id ? { ...it, attuned: !it.attuned } : it
                            ),
                          }))
                        }
                        className={`px-2 py-1 rounded text-[10px] font-medium border cursor-pointer ${
                          item.attuned
                            ? 'bg-[#7F1D1D] dark:bg-[#B8322E] text-white border-transparent'
                            : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#94A3B8]'
                        }`}
                      >
                        {item.attuned ? 'Sintonizado' : 'Sintonizar'}
                      </button>
                    )}

                    <button
                      type="button"
                      aria-label={`Editar ${item.name}`}
                      onClick={() => {
                        setIsNewItem(false);
                        setEditingItem({ ...item });
                      }}
                      className="p-1 text-[#57534E] dark:text-[#94A3B8] hover:text-[#1C1917] dark:hover:text-white cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Remover ${item.name}`}
                      onClick={() =>
                        onUpdateCharacter((p) => ({
                          ...p,
                          inventoryItems: p.inventoryItems.filter((it) => it.id !== item.id),
                        }))
                      }
                      className="p-1 text-[#57534E] dark:text-[#94A3B8] hover:text-[#DC2626] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                    </div>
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

      {/* Modal do Catálogo de Equipamentos */}
      <ChoiceModal
        open={catalogOpen}
        title={
          catalogInitialFilter === 'armor'
            ? 'Adicionar armadura do catálogo'
            : catalogInitialFilter === 'shield'
              ? 'Adicionar escudo do catálogo'
              : 'Catálogo completo de equipamentos'
        }
        subtitle="Filtre por família ou pesquise pelo nome para adicionar itens ao inventário."
        items={catalogItems}
        selectedIds={[]}
        multiSelect
        onClose={() => {
          setCatalogOpen(false);
          setCatalogInitialFilter('all');
        }}
        onConfirm={handleAddFromCatalog}
      />

      {/* Modal de Item Personalizado / Edição */}
      {editingItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditingItem(null);
          }}
        >
          <form
            onSubmit={saveEditingItem}
            className="w-full max-w-md bg-white dark:bg-[#161A22] border border-[#D8D3C8] dark:border-[#2B3342] rounded-xl shadow-2xl overflow-hidden"
          >
            <div className="px-5 py-3.5 border-b border-[#E5E2DA] dark:border-[#262D3B] flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                {isNewItem ? 'Novo item personalizado' : 'Editar item'}
              </h3>
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="p-1 text-[#57534E] dark:text-[#94A3B8] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-3 text-xs">
              <label className="block space-y-1">
                <span className="text-[#57534E] dark:text-[#94A3B8]">Nome do item</span>
                <input
                  type="text"
                  required
                  value={editingItem.name}
                  onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                  placeholder="Ex.: Relíquia ancestral, Poção Maior..."
                  className="w-full px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-sm"
                />
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-[#57534E] dark:text-[#94A3B8]">Categoria</span>
                  <select
                    value={editingItem.category}
                    onChange={(e) =>
                      setEditingItem({
                        ...editingItem,
                        category: e.target.value as InventoryItemCategory,
                      })
                    }
                    className="w-full px-2.5 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D]"
                  >
                    {ITEM_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-[#57534E] dark:text-[#94A3B8]">Recipiente</span>
                  <select
                    value={editingItem.containerId}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, containerId: e.target.value })
                    }
                    className="w-full px-2.5 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D]"
                  >
                    {character.containers.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <label className="block space-y-1">
                  <span className="text-[#57534E] dark:text-[#94A3B8]">Qtd.</span>
                  <input
                    type="number"
                    min={1}
                    value={editingItem.quantity}
                    onChange={(e) =>
                      setEditingItem({
                        ...editingItem,
                        quantity: Math.max(1, Math.floor(Number(e.target.value) || 1)),
                      })
                    }
                    className="w-full px-2.5 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] font-mono"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-[#57534E] dark:text-[#94A3B8]">Peso un. (kg)</span>
                  <input
                    type="number"
                    min={0}
                    step={0.05}
                    value={editingItem.weightKg}
                    onChange={(e) =>
                      setEditingItem({
                        ...editingItem,
                        weightKg: Math.max(0, Number(e.target.value) || 0),
                      })
                    }
                    className="w-full px-2.5 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] font-mono"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-[#57534E] dark:text-[#94A3B8]">Valor un. (PO)</span>
                  <input
                    type="number"
                    min={0}
                    step={0.01}
                    value={editingItem.valueGp}
                    onChange={(e) =>
                      setEditingItem({
                        ...editingItem,
                        valueGp: Math.max(0, Number(e.target.value) || 0),
                      })
                    }
                    className="w-full px-2.5 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] font-mono"
                  />
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-[#57534E] dark:text-[#94A3B8]">Notas</span>
                <input
                  type="text"
                  value={editingItem.notes ?? ''}
                  onChange={(e) => setEditingItem({ ...editingItem, notes: e.target.value })}
                  placeholder="Efeito, cargas, origem..."
                  className="w-full px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D]"
                />
              </label>

              {editingItem.category === 'Mágico' && (
                <label className="flex items-center gap-2 pt-1 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(editingItem.attuned)}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, attuned: e.target.checked })
                    }
                    className="accent-[#9B2C2C]"
                  />
                  <span>Item sintonizado (limite oficial: 3)</span>
                </label>
              )}
            </div>

            <div className="px-5 py-3.5 border-t border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="px-4 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-medium cursor-pointer"
              >
                Salvar item
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
