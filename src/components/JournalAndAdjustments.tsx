import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Character, JournalEntry, ManualAdjustment, ManualAdjustmentStat } from '../types/dnd2024';

interface JournalAndAdjustmentsProps {
  character: Character;
  onUpdateCharacter: (updater: (c: Character) => Character) => void;
}

const STAT_LABELS: Record<ManualAdjustmentStat, string> = {
  ca: 'CA',
  hpMax: 'PV máximo',
  initiative: 'Iniciativa',
  attackBonus: 'Ataque mágico',
  saveDc: 'CD de magia',
  speedFeet: 'Deslocamento (pés)',
};

export function JournalAndAdjustments({
  character,
  onUpdateCharacter,
}: JournalAndAdjustmentsProps) {
  // Ajustes manuais / Itens mágicos
  const [adjStat, setAdjStat] = useState<ManualAdjustmentStat>('ca');
  const [adjValue, setAdjValue] = useState<string>('1');
  const [adjSource, setAdjSource] = useState<string>('');
  const [adjReason, setAdjReason] = useState<string>('');
  const [adjError, setAdjError] = useState<string | null>(null);

  // Diário de XP e Ouro
  const [entryType, setEntryType] = useState<'xp' | 'gp' | 'nota'>('xp');
  const [entryDelta, setEntryDelta] = useState<string>('100');
  const [entryDesc, setEntryDesc] = useState<string>('');
  const [applyToSheet, setApplyToSheet] = useState<boolean>(true);

  const adjustments = character.manualAdjustments ?? [];
  const journal = character.journal ?? [];

  const handleAddAdjustment = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = Number(adjValue);
    if (!Number.isFinite(numeric) || numeric === 0) {
      setAdjError('Informe um valor numérico diferente de zero (ex.: +1 ou -1).');
      return;
    }
    if (!adjSource.trim()) {
      setAdjError('Informe a origem (ex.: Anel de Proteção).');
      return;
    }
    if (!adjReason.trim()) {
      setAdjError('Informe uma justificativa para manter o histórico claro.');
      return;
    }
    const next: ManualAdjustment = {
      id: `adj-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      stat: adjStat,
      value: Math.round(numeric),
      source: adjSource.trim(),
      reason: adjReason.trim(),
      createdAt: new Date().toISOString(),
    };
    onUpdateCharacter((p) => ({
      ...p,
      manualAdjustments: [next, ...(p.manualAdjustments ?? [])],
    }));
    setAdjSource('');
    setAdjReason('');
    setAdjError(null);
  };

  const handleRemoveAdjustment = (id: string) => {
    onUpdateCharacter((p) => ({
      ...p,
      manualAdjustments: (p.manualAdjustments ?? []).filter((a) => a.id !== id),
    }));
  };

  const handleAddJournal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!entryDesc.trim()) return;
    const delta = entryType === 'nota' ? undefined : Math.round(Number(entryDelta) || 0);
    const item: JournalEntry = {
      id: `jr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      date: new Date().toISOString(),
      type: entryType,
      delta,
      description: entryDesc.trim(),
    };
    onUpdateCharacter((p) => {
      const nextXp =
        applyToSheet && entryType === 'xp' && delta ? Math.max(0, (p.xp ?? 0) + delta) : p.xp;
      const nextGp =
        applyToSheet && entryType === 'gp' && delta
          ? Math.max(0, (p.coins?.gp ?? 0) + delta)
          : p.coins?.gp ?? 0;
      return {
        ...p,
        xp: nextXp,
        coins: { ...p.coins, gp: nextGp },
        journal: [item, ...(p.journal ?? [])],
      };
    });
    setEntryDesc('');
  };

  const handleRemoveJournal = (id: string) => {
    onUpdateCharacter((p) => ({
      ...p,
      journal: (p.journal ?? []).filter((j) => j.id !== id),
    }));
  };

  return (
    <div className="space-y-6 pt-4 border-t border-[#EFEDE7] dark:border-[#232A37]">
      {/* Itens mágicos & Ajustes manuais com justificativa */}
      <section className="space-y-3">
        <div>
          <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
            Bônus mágicos e ajustes manuais (com justificativa)
          </h3>
          <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
            Use para itens mágicos (ex.: Anel de Proteção +1 CA) ou regras da mesa. Todos os bônus
            entram automaticamente no cálculo da ficha.
          </p>
        </div>

        <form
          onSubmit={handleAddAdjustment}
          className="p-3 rounded-lg border border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] grid grid-cols-1 sm:grid-cols-12 gap-2 items-end"
        >
          <label className="sm:col-span-3 block space-y-1 text-[11px]">
            <span className="text-[#57534E] dark:text-[#94A3B8]">Atributo / stat</span>
            <select
              value={adjStat}
              onChange={(e) => setAdjStat(e.target.value as ManualAdjustmentStat)}
              className="w-full px-2 py-1.5 rounded border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#161A22] text-xs"
            >
              {Object.entries(STAT_LABELS).map(([k, label]) => (
                <option key={k} value={k}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label className="sm:col-span-2 block space-y-1 text-[11px]">
            <span className="text-[#57534E] dark:text-[#94A3B8]">Valor</span>
            <input
              type="number"
              value={adjValue}
              onChange={(e) => setAdjValue(e.target.value)}
              className="w-full px-2 py-1.5 rounded border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#161A22] font-mono text-xs"
            />
          </label>
          <label className="sm:col-span-3 block space-y-1 text-[11px]">
            <span className="text-[#57534E] dark:text-[#94A3B8]">Item / Origem</span>
            <input
              type="text"
              value={adjSource}
              onChange={(e) => setAdjSource(e.target.value)}
              placeholder="Ex.: Anel de Proteção"
              className="w-full px-2 py-1.5 rounded border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#161A22] text-xs"
            />
          </label>
          <label className="sm:col-span-3 block space-y-1 text-[11px]">
            <span className="text-[#57534E] dark:text-[#94A3B8]">Justificativa</span>
            <input
              type="text"
              value={adjReason}
              onChange={(e) => setAdjReason(e.target.value)}
              placeholder="Ex.: Sintonizado na sessão 4"
              className="w-full px-2 py-1.5 rounded border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#161A22] text-xs"
            />
          </label>
          <button
            type="submit"
            className="sm:col-span-1 py-1.5 px-2.5 rounded bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer"
            title="Adicionar ajuste"
            aria-label="Adicionar ajuste"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
          {adjError && (
            <p className="sm:col-span-12 text-[11px] text-[#7F1D1D] dark:text-[#FCA5A5]">
              {adjError}
            </p>
          )}
        </form>

        {adjustments.length > 0 && (
          <div className="divide-y divide-[#EFEDE7] dark:divide-[#232A37] border border-[#E5E2DA] dark:border-[#262D3B] rounded-lg overflow-hidden">
            {adjustments.map((adj) => (
              <div
                key={adj.id}
                className="px-3 py-2 bg-white dark:bg-[#161A22] flex items-center justify-between gap-2 text-xs"
              >
                <div className="min-w-0">
                  <p className="font-medium text-[#1C1917] dark:text-[#F1F5F9]">
                    <span className="font-mono text-[#7F1D1D] dark:text-[#F87171] mr-1.5">
                      {adj.value > 0 ? `+${adj.value}` : adj.value}
                    </span>
                    {STAT_LABELS[adj.stat]} · {adj.source}
                  </p>
                  <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8] truncate">
                    {adj.reason}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveAdjustment(adj.id)}
                  aria-label="Remover ajuste"
                  className="p-1.5 text-[#78716C] hover:text-[#DC2626] cursor-pointer shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Diário de XP e Ouro */}
      <section className="space-y-3 pt-4 border-t border-[#EFEDE7] dark:border-[#232A37]">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
            Diário de XP e ouro
          </h3>
          <span className="font-mono text-[11px] text-[#57534E] dark:text-[#94A3B8] tabular-nums">
            XP atual: <strong className="text-[#1C1917] dark:text-white">{character.xp ?? 0}</strong> ·
            Ouro: <strong className="text-[#1C1917] dark:text-white">{character.coins?.gp ?? 0} PO</strong>
          </span>
        </div>

        <form
          onSubmit={handleAddJournal}
          className="p-3 rounded-lg border border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] space-y-2"
        >
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-end">
            <label className="sm:col-span-3 block space-y-1 text-[11px]">
              <span className="text-[#57534E] dark:text-[#94A3B8]">Tipo</span>
              <select
                value={entryType}
                onChange={(e) => setEntryType(e.target.value as 'xp' | 'gp' | 'nota')}
                className="w-full px-2 py-1.5 rounded border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#161A22] text-xs"
              >
                <option value="xp">XP (+ / −)</option>
                <option value="gp">Ouro em PO (+ / −)</option>
                <option value="nota">Nota de sessão</option>
              </select>
            </label>
            {entryType !== 'nota' && (
              <label className="sm:col-span-2 block space-y-1 text-[11px]">
                <span className="text-[#57534E] dark:text-[#94A3B8]">Valor</span>
                <input
                  type="number"
                  value={entryDelta}
                  onChange={(e) => setEntryDelta(e.target.value)}
                  className="w-full px-2 py-1.5 rounded border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#161A22] font-mono text-xs"
                />
              </label>
            )}
            <label
              className={`${
                entryType === 'nota' ? 'sm:col-span-8' : 'sm:col-span-6'
              } block space-y-1 text-[11px]`}
            >
              <span className="text-[#57534E] dark:text-[#94A3B8]">Descrição</span>
              <input
                type="text"
                value={entryDesc}
                onChange={(e) => setEntryDesc(e.target.value)}
                placeholder="Ex.: Derrotamos os goblins na estrada"
                className="w-full px-2 py-1.5 rounded border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#161A22] text-xs"
              />
            </label>
            <button
              type="submit"
              className="sm:col-span-1 py-1.5 px-2.5 rounded bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-semibold flex items-center justify-center cursor-pointer"
              title="Registrar no diário"
              aria-label="Registrar no diário"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
          {entryType !== 'nota' && (
            <label className="inline-flex items-center gap-1.5 text-[11px] text-[#57534E] dark:text-[#94A3B8] cursor-pointer">
              <input
                type="checkbox"
                checked={applyToSheet}
                onChange={(e) => setApplyToSheet(e.target.checked)}
                className="accent-[#7F1D1D]"
              />
              Somar automaticamente em {entryType === 'xp' ? 'XP' : 'Ouro (PO)'} da ficha
            </label>
          )}
        </form>

        {journal.length > 0 && (
          <div className="divide-y divide-[#EFEDE7] dark:divide-[#232A37] border border-[#E5E2DA] dark:border-[#262D3B] rounded-lg overflow-hidden max-h-64 overflow-y-auto slim-scroll">
            {journal.map((item) => (
              <div
                key={item.id}
                className="px-3 py-2 bg-white dark:bg-[#161A22] flex items-center justify-between gap-2 text-xs"
              >
                <div className="min-w-0">
                  <p className="text-[#1C1917] dark:text-[#F1F5F9]">
                    {item.type === 'xp' && item.delta !== undefined && (
                      <span className="font-mono font-semibold text-[#15803D] dark:text-[#4ADE80] mr-1.5">
                        {item.delta > 0 ? `+${item.delta}` : item.delta} XP
                      </span>
                    )}
                    {item.type === 'gp' && item.delta !== undefined && (
                      <span className="font-mono font-semibold text-[#B45309] dark:text-[#FBBF24] mr-1.5">
                        {item.delta > 0 ? `+${item.delta}` : item.delta} PO
                      </span>
                    )}
                    {item.description}
                  </p>
                  <p className="text-[10px] text-[#78716C] dark:text-[#64748B] tabular-nums">
                    {new Date(item.date).toLocaleDateString('pt-BR')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveJournal(item.id)}
                  aria-label="Remover registro"
                  className="p-1.5 text-[#78716C] hover:text-[#DC2626] cursor-pointer shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
