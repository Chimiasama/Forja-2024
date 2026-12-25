import { useState } from 'react';
import { Dices, Trash2, X } from 'lucide-react';
import { RollLogEntry } from '../types/dnd2024';
import { rollDice } from '../rules/calculator';

interface DiceTrayProps {
  logs: RollLogEntry[];
  onAddRoll: (entry: RollLogEntry) => void;
  onClearLogs: () => void;
}

const DICE_TYPES = [4, 6, 8, 10, 12, 20, 100];

export function DiceTray({ logs, onAddRoll, onClearLogs }: DiceTrayProps) {
  const [open, setOpen] = useState(false);
  const [modifier, setModifier] = useState(0);
  const latest = logs[0];

  return (
    <div className="fixed bottom-5 right-5 z-40 no-print flex flex-col items-end gap-3">
      {open && (
        <div className="w-[320px] max-w-[calc(100vw-2.5rem)] bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#2B3342] rounded-xl shadow-2xl overflow-hidden">
          <div className="px-4 py-3 border-b border-[#E2DED5] dark:border-[#262D3B] flex items-center justify-between">
            <h3 className="text-sm font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
              Rolador de dados
            </h3>
            <div className="flex items-center gap-1">
              {logs.length > 0 && (
                <button
                  type="button"
                  onClick={onClearLogs}
                  aria-label="Limpar histórico"
                  className="p-1.5 rounded-lg text-[#57534E] dark:text-[#94A3B8] hover:text-[#DC2626] cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Fechar rolador"
                className="p-1.5 rounded-lg text-[#57534E] dark:text-[#94A3B8] hover:text-[#1C1917] dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="p-4 space-y-3 border-b border-[#EFEDE7] dark:border-[#232A37] bg-[#FAF9F6] dark:bg-[#12161D]">
            <div className="flex flex-wrap gap-1.5">
              {DICE_TYPES.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => onAddRoll(rollDice(`Rolagem livre (d${d})`, 1, d, modifier, 'normal'))}
                  className="px-2.5 py-1.5 rounded-md border border-[#E2DED5] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] font-mono text-xs font-medium text-[#1C1917] dark:text-[#F1F5F9] hover:border-[#9B2C2C] dark:hover:border-[#DC4C46] transition-colors cursor-pointer"
                >
                  d{d}
                </button>
              ))}
            </div>
            <label className="flex items-center justify-between text-xs text-[#57534E] dark:text-[#94A3B8]">
              <span>Modificador fixo</span>
              <input
                type="number"
                value={modifier}
                onChange={(e) => setModifier(Number(e.target.value) || 0)}
                className="w-16 px-2 py-1 text-right font-mono text-xs rounded-md border border-[#E2DED5] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] text-[#1C1917] dark:text-white"
              />
            </label>
          </div>

          <div className="max-h-64 overflow-y-auto slim-scroll divide-y divide-[#EFEDE7] dark:divide-[#1F2632]">
            {logs.length === 0 ? (
              <p className="p-6 text-center text-xs text-[#57534E] dark:text-[#94A3B8]">
                Clique em qualquer dado ou teste da ficha para rolar.
              </p>
            ) : (
              logs.map((entry) => (
                <div key={entry.id} className="px-4 py-2.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#1C1917] dark:text-[#F1F5F9] truncate">
                      {entry.label}
                    </p>
                    <p className="font-mono text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                      {entry.detail ?? `${entry.formula} [${entry.rolls.join(', ')}]`}
                    </p>
                  </div>
                  <span className="font-mono text-xl font-bold text-[#7F1D1D] dark:text-[#F87171] tabular-nums shrink-0">
                    {entry.total}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#1C1917] dark:bg-[#B8322E] text-white text-sm font-medium shadow-lg hover:bg-[#33302D] dark:hover:bg-[#9E2824] transition-colors cursor-pointer"
      >
        <Dices className="w-4 h-4" />
        <span className="whitespace-nowrap">
          {latest ? `Último: ${latest.total}` : 'Rolar dados'}
        </span>
      </button>
    </div>
  );
}
