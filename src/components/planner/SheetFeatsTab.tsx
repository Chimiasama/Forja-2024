import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { ComputedCharacter } from '../../types/dnd2024';

interface SheetFeatsTabProps {
  computed: ComputedCharacter;
}

export function SheetFeatsTab({ computed }: SheetFeatsTabProps) {
  const [expandedFeats, setExpandedFeats] = useState<Record<string, boolean>>({});

  const toggleFeat = (id: string) => {
    setExpandedFeats((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-5">
      {computed.activeFeats.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9] border-b border-[#EFEDE7] dark:border-[#232A37] pb-1.5">
            Talentos ativos
          </h3>
          {computed.activeFeats.map((feat) => {
            const isExpanded = Boolean(expandedFeats[feat.id]);
            const hasBenefits = feat.benefits && feat.benefits.length > 0;
            return (
              <div key={feat.id} className="space-y-1">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold text-[#7F1D1D] dark:text-[#F87171]">
                    {feat.name}{' '}
                    <span className="font-normal text-xs text-[#57534E] dark:text-[#94A3B8]">
                      ({feat.category})
                    </span>
                  </p>
                  {hasBenefits && (
                    <button
                      type="button"
                      onClick={() => toggleFeat(feat.id)}
                      className="inline-flex items-center gap-0.5 text-[11px] font-medium text-[#7F1D1D] dark:text-[#F87171] hover:underline shrink-0 cursor-pointer"
                    >
                      {isExpanded ? (
                        <>
                          <ChevronDown className="w-3.5 h-3.5" />
                          Ocultar
                        </>
                      ) : (
                        <>
                          <ChevronRight className="w-3.5 h-3.5" />
                          Texto completo
                        </>
                      )}
                    </button>
                  )}
                </div>
                <p className="text-xs text-[#57534E] dark:text-[#CBD5E1] leading-relaxed">
                  {feat.summary}
                </p>
                {hasBenefits && isExpanded && (
                  <ul className="space-y-1.5 pl-3 border-l-2 border-[#E5E2DA] dark:border-[#2B3342] pt-1 text-xs text-[#1C1917] dark:text-[#CBD5E1] leading-relaxed">
                    {feat.benefits.map((b, i) => (
                      <li key={i} className="whitespace-pre-line">
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      )}

      <div className="space-y-3">
        <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9] border-b border-[#EFEDE7] dark:border-[#232A37] pb-1.5">
          Características de espécie, classe e subclasse
        </h3>
        {computed.activeFeatures.map((f) => (
          <div key={f.id} className="space-y-0.5">
            <p className="text-xs font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
              {f.name}
              {f.level ? ` (Nível ${f.level})` : ''}
            </p>
            <p className="text-xs text-[#57534E] dark:text-[#94A3B8] leading-relaxed whitespace-pre-line">
              {f.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
