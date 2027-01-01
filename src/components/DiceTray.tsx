import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Dices, Trash2, X } from 'lucide-react';
import { RollLogEntry } from '../types/dnd2024';
import { rollDice } from '../rules/calculator';

interface DiceTrayProps {
  logs: RollLogEntry[];
  onAddRoll: (entry: RollLogEntry) => void;
  onClearLogs: () => void;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const DICE_TYPES = [4, 6, 8, 10, 12, 20, 100];

export function DiceTray({ logs, onAddRoll, onClearLogs, open: controlledOpen, onOpenChange }: DiceTrayProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [modifier, setModifier] = useState(0);
  const [desktopPos, setDesktopPos] = useState<{ top: number; right: number } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : internalOpen;
  const setOpen = (next: boolean) => {
    if (!isControlled) setInternalOpen(next);
    onOpenChange?.(next);
  };

  const visibleLogs = logs.slice(0, 10);
  const lastRoll = visibleLogs[0];

  const updateDesktopPosition = useCallback(() => {
    if (!buttonRef.current || typeof window === 'undefined') return;
    if (window.innerWidth < 640) {
      setDesktopPos(null);
      return;
    }
    const rect = buttonRef.current.getBoundingClientRect();
    setDesktopPos({
      top: Math.min(rect.bottom + 8, window.innerHeight - 160),
      right: Math.max(12, window.innerWidth - rect.right),
    });
  }, []);

  useEffect(() => {
    if (!open) return;
    updateDesktopPosition();
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (
        containerRef.current?.contains(target) ||
        panelRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', updateDesktopPosition);
    window.addEventListener('scroll', updateDesktopPosition, true);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', updateDesktopPosition);
      window.removeEventListener('scroll', updateDesktopPosition, true);
    };
  }, [open, updateDesktopPosition]);

  return (
    <div ref={containerRef} className="relative no-print">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Fechar rolador de dados' : 'Abrir rolador de dados e histórico'}
        aria-expanded={open}
        title="Rolador de dados livre e histórico da sessão"
        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
          open
            ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#7F1D1D]/10 dark:bg-[#B8322E]/25 text-[#7F1D1D] dark:text-[#FCA5A5]'
            : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#FAF9F6] dark:hover:bg-[#232A37]'
        }`}
      >
        <Dices className="w-3.5 h-3.5 text-[#7F1D1D] dark:text-[#F87171]" />
        <span>Dados</span>
        {lastRoll && (
          <span className="ml-0.5 px-1.5 py-0.2 rounded bg-[#7F1D1D]/10 dark:bg-[#DC4C46]/20 font-mono text-[11px] font-bold text-[#7F1D1D] dark:text-[#FCA5A5] tabular-nums">
            {lastRoll.total}
          </span>
        )}
      </button>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <>
            {/* Backdrop leve apenas em telas pequenas para facilitar fechar */}
            <div
              aria-hidden="true"
              onClick={() => setOpen(false)}
              className="sm:hidden fixed inset-0 z-[70] bg-black/50 backdrop-blur-[1px] no-print"
            />
            <div
              ref={panelRef}
              style={
                desktopPos
                  ? { top: desktopPos.top, right: desktopPos.right }
                  : undefined
              }
              className="fixed z-[80] no-print left-1/2 -translate-x-1/2 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] sm:bottom-auto sm:left-auto sm:translate-x-0 w-[min(320px,calc(100vw-1.5rem))] max-h-[calc(100dvh-6rem)] flex flex-col bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#2B3342] rounded-xl shadow-2xl overflow-hidden"
            >
              <div className="shrink-0 px-4 py-3 border-b border-[#E2DED5] dark:border-[#262D3B] flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                    Rolador de dados
                  </h3>
                  <p className="text-[10px] text-[#57534E] dark:text-[#94A3B8]">
                    Histórico da sessão ({visibleLogs.length}/10)
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  {visibleLogs.length > 0 && (
                    <button
                      type="button"
                      onClick={onClearLogs}
                      aria-label="Limpar histórico"
                      title="Limpar histórico"
                      className="p-1.5 rounded-lg text-[#57534E] dark:text-[#94A3B8] hover:text-[#DC2626] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Fechar rolador"
                    title="Fechar rolador"
                    className="p-1.5 rounded-lg text-[#57534E] dark:text-[#94A3B8] hover:text-[#1C1917] dark:hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="shrink-0 p-4 space-y-3 border-b border-[#EFEDE7] dark:border-[#232A37] bg-[#FAF9F6] dark:bg-[#12161D]">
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

              <div className="flex-1 min-h-0 max-h-60 overflow-y-auto slim-scroll divide-y divide-[#EFEDE7] dark:divide-[#1F2632]">
                {visibleLogs.length === 0 ? (
                  <p className="p-5 text-center text-xs text-[#57534E] dark:text-[#94A3B8]">
                    Toque diretamente em qualquer atributo, perícia, salvaguarda ou ataque da ficha para rolar.
                  </p>
                ) : (
                  visibleLogs.map((entry) => (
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
          </>,
          document.body
        )}
    </div>
  );
}
