import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export interface StyledSelectOption {
  value: string;
  label: string;
  hint?: string;
}

interface StyledSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: StyledSelectOption[];
  ariaLabel?: string;
  className?: string;
  compact?: boolean;
}

/**
 * Dropdown estilizado reutilizável (substitui <select> nativo feio no celular/Android).
 * Fecha ao selecionar, ao clicar fora ou ao pressionar Escape.
 */
export function StyledSelect({
  value,
  onChange,
  options,
  ariaLabel,
  className = '',
  compact = false,
}: StyledSelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const current = options.find((o) => o.value === value) ?? options[0];

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`w-full flex items-center justify-between gap-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-[#1C1917] dark:text-[#F1F5F9] hover:border-[#B9B2A4] dark:hover:border-[#3B4559] transition-colors cursor-pointer text-left ${
          compact ? 'px-2.5 py-1.5 text-xs font-medium' : 'px-3 py-2 text-xs sm:text-sm font-medium'
        }`}
      >
        <span className="truncate">{current?.label ?? '—'}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#7F1D1D] dark:text-[#F87171] shrink-0 transition-transform ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={ariaLabel}
          className="absolute left-0 right-0 min-w-[11rem] mt-1.5 max-h-64 overflow-y-auto slim-scroll bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#2B3342] rounded-xl shadow-2xl p-1 z-50 space-y-0.5"
        >
          {options.map((opt) => {
            const active = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`w-full px-2.5 py-2 rounded-lg flex items-center justify-between gap-2 text-left text-xs transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#F9F0F0] dark:bg-[#2A191B] text-[#7F1D1D] dark:text-[#FCA5A5] font-semibold'
                    : 'text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632]'
                }`}
              >
                <span className="min-w-0 truncate">{opt.label}</span>
                <span className="flex items-center gap-1.5 shrink-0">
                  {opt.hint && (
                    <span className="font-mono text-[10px] opacity-70">{opt.hint}</span>
                  )}
                  {active && <Check className="w-3.5 h-3.5 text-[#7F1D1D] dark:text-[#F87171]" />}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
