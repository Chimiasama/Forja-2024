import { ChevronRight, Lock } from 'lucide-react';

export interface SlotRowProps {
  label: string;
  value?: string | null;
  subValue?: string;
  pending?: boolean;
  locked?: boolean;
  onClick: () => void;
}

export function SlotRow({ label, value, subValue, pending, locked, onClick }: SlotRowProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full px-4 py-2.5 flex items-center justify-between gap-3 text-left hover:bg-[#FAF9F6] dark:hover:bg-[#1C212C] transition-colors cursor-pointer group"
    >
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-[11px] font-medium text-[#57534E] dark:text-[#94A3B8] shrink-0">
            {label}
          </span>
          <span
            className={`text-xs font-semibold truncate text-right inline-flex items-center gap-1 ${
              locked
                ? 'text-[#78716C] dark:text-[#64748B] font-normal'
                : pending
                  ? 'text-[#B45309] dark:text-[#FBBF24]'
                  : value
                    ? 'text-[#1C1917] dark:text-[#F1F5F9]'
                    : 'text-[#78716C] dark:text-[#64748B]'
            }`}
          >
            {locked ? (
              <>
                <Lock className="w-3 h-3 shrink-0" />
                Consultar
              </>
            ) : (
              value || 'Escolher...'
            )}
          </span>
        </div>
        {subValue && (
          <p className="font-mono text-[10px] text-[#78716C] dark:text-[#64748B] truncate mt-0.5 tabular-nums">
            {subValue}
          </p>
        )}
      </div>
      <ChevronRight className="w-3.5 h-3.5 text-[#A8A29E] dark:text-[#64748B] group-hover:text-[#7F1D1D] dark:group-hover:text-[#F87171] shrink-0" />
    </button>
  );
}
