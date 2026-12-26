import { Character } from '../../types/dnd2024';
import { COMPENDIUM } from '../../data';
import { JournalAndAdjustments } from '../JournalAndAdjustments';

interface SheetNotesTabProps {
  character: Character;
  onUpdateCharacter: (updater: (c: Character) => Character) => void;
}

export function SheetNotesTab({ character, onUpdateCharacter }: SheetNotesTabProps) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <label className="block space-y-1">
          <span className="text-xs text-[#57534E] dark:text-[#94A3B8]">Jogador</span>
          <input
            type="text"
            value={character.playerName}
            onChange={(e) => onUpdateCharacter((p) => ({ ...p, playerName: e.target.value }))}
            className="w-full px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-xs"
          />
        </label>
        <label className="block space-y-1">
          <span className="text-xs text-[#57534E] dark:text-[#94A3B8]">Tendência</span>
          <select
            value={character.alignment}
            onChange={(e) => onUpdateCharacter((p) => ({ ...p, alignment: e.target.value }))}
            className="w-full px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-xs"
          >
            {COMPENDIUM.alignments.map((al) => (
              <option key={al} value={al}>
                {al}
              </option>
            ))}
          </select>
        </label>
        <label className="block space-y-1">
          <span className="text-xs text-[#57534E] dark:text-[#94A3B8]">Modo de PV</span>
          <select
            value={character.hpMode}
            onChange={(e) =>
              onUpdateCharacter((p) => ({ ...p, hpMode: e.target.value as 'average' | 'manual' }))
            }
            className="w-full px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-xs"
          >
            <option value="average">Fixo médio</option>
            <option value="manual">Manual</option>
          </select>
        </label>
      </div>

      <label className="block space-y-1">
        <span className="text-xs text-[#57534E] dark:text-[#94A3B8]">História</span>
        <textarea
          rows={4}
          value={character.backstory}
          onChange={(e) => onUpdateCharacter((p) => ({ ...p, backstory: e.target.value }))}
          className="w-full px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-xs resize-y"
        />
      </label>

      <label className="block space-y-1">
        <span className="text-xs text-[#57534E] dark:text-[#94A3B8]">Anotações da sessão</span>
        <textarea
          rows={5}
          value={character.notes}
          onChange={(e) => onUpdateCharacter((p) => ({ ...p, notes: e.target.value }))}
          className="w-full px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-xs resize-y"
        />
      </label>

      <JournalAndAdjustments character={character} onUpdateCharacter={onUpdateCharacter} />
    </div>
  );
}
