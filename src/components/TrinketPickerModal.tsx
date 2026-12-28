import { useMemo } from 'react';
import { COMPENDIUM } from '../data';
import { ChoiceModal, ChoiceOptionItem } from './ChoiceModal';

interface TrinketPickerModalProps {
  open: boolean;
  currentRoll?: number;
  onClose: () => void;
  onSelect: (roll: number) => void;
  onClear?: () => void;
}

const TRINKET_CHOICE_ITEMS: ChoiceOptionItem[] = COMPENDIUM.trinkets100.map((text, idx) => {
  const roll = idx + 1;
  const groupStart = Math.floor(idx / 20) * 20 + 1;
  const groupEnd = Math.min(groupStart + 19, COMPENDIUM.trinkets100.length);
  return {
    id: String(roll),
    title: `#${roll} · ${text}`,
    subtitle: 'Bugiganga inicial (d100)',
    description: text,
    metaRight: `d100: ${roll}`,
    group: `Bugigangas ${String(groupStart).padStart(2, '0')}–${String(groupEnd).padStart(2, '0')}`,
    searchTerms: [String(roll), `#${roll}`, text],
  };
});

export function TrinketPickerModal({
  open,
  currentRoll,
  onClose,
  onSelect,
  onClear,
}: TrinketPickerModalProps) {
  const selectedIds = useMemo(
    () => (currentRoll && currentRoll >= 1 && currentRoll <= TRINKET_CHOICE_ITEMS.length ? [String(currentRoll)] : []),
    [currentRoll]
  );

  return (
    <ChoiceModal
      open={open}
      title="Escolher Bugiganga (d100)"
      subtitle={`Tabela oficial com ${TRINKET_CHOICE_ITEMS.length} bugigangas — pesquise por palavra ou número, ou navegue pelos grupos.`}
      items={TRINKET_CHOICE_ITEMS}
      selectedIds={selectedIds}
      allowClear={Boolean(onClear && selectedIds.length > 0)}
      onClose={onClose}
      onConfirm={(ids) => {
        if (ids.length === 0) {
          onClear?.();
        } else {
          const picked = Number(ids[0]);
          if (Number.isFinite(picked) && picked >= 1 && picked <= TRINKET_CHOICE_ITEMS.length) {
            onSelect(picked);
          }
        }
        onClose();
      }}
    />
  );
}
