import { ComputedCharacter } from '../../types/dnd2024';

interface SheetFeatsTabProps {
  computed: ComputedCharacter;
}

export function SheetFeatsTab({ computed }: SheetFeatsTabProps) {
  return (
    <div className="space-y-5">
      {computed.activeFeats.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9] border-b border-[#EFEDE7] dark:border-[#232A37] pb-1.5">
            Talentos ativos
          </h3>
          {computed.activeFeats.map((feat) => (
            <div key={feat.id} className="space-y-1">
              <p className="text-sm font-semibold text-[#7F1D1D] dark:text-[#F87171]">
                {feat.name}{' '}
                <span className="font-normal text-xs text-[#57534E] dark:text-[#94A3B8]">
                  ({feat.category})
                </span>
              </p>
              <p className="text-xs text-[#57534E] dark:text-[#CBD5E1] leading-relaxed">
                {feat.summary}
              </p>
            </div>
          ))}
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
            <p className="text-xs text-[#57534E] dark:text-[#94A3B8] leading-relaxed">
              {f.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
