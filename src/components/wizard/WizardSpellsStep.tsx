import { useState } from 'react';
import { BookOpen, Lock, Sparkles, X } from 'lucide-react';
import {
  Character,
  CharacterClass,
  ComputedCharacter,
  Spell,
} from '../../types/dnd2024';
import { SourceBadge } from '../SourceBadge';
import { SourceBookId, isSourceEnabled } from '../../data/sources';
import { COMPENDIUM } from '../../data';

interface WizardSpellsStepProps {
  character: Character;
  computed: ComputedCharacter;
  cls?: CharacterClass;
  isSpellcaster: boolean;
  spellsCatalog: Spell[] | null;
  enabledSources: SourceBookId[];
  onToggleCantrip: (spellId: string) => void;
  onTogglePreparedSpell: (spellId: string) => void;
  onOpenSpellPreview: () => void;
}

const MAGIC_INITIATE_MAP: Record<string, { classId: string; label: string }> = {
  'iniciado-em-magia-clerigo': { classId: 'clerigo', label: 'Clérigo' },
  'iniciado-em-magia-druida': { classId: 'druida', label: 'Druida' },
  'iniciado-em-magia-mago': { classId: 'mago', label: 'Mago' },
};

export function WizardSpellsStep({
  character,
  computed,
  cls,
  isSpellcaster,
  spellsCatalog,
  enabledSources,
  onToggleCantrip,
  onTogglePreparedSpell,
  onOpenSpellPreview,
}: WizardSpellsStepProps) {
  const [detailSpell, setDetailSpell] = useState<Spell | null>(null);

  const magicInitiateGrants = computed.activeFeats
    .map((f) => MAGIC_INITIATE_MAP[f.id])
    .filter((entry): entry is { classId: string; label: string } => Boolean(entry));
  const hasMagicInitiate = magicInitiateGrants.length > 0;
  const canPickSpells = isSpellcaster || hasMagicInitiate;

  const allowedClassIds = new Set<string>();
  if (isSpellcaster && character.classId) allowedClassIds.add(character.classId);
  for (const grant of magicInitiateGrants) allowedClassIds.add(grant.classId);

  const getFeatSourceTag = (spell: Spell): string | null => {
    if (isSpellcaster && spell.classIds.includes(character.classId)) return null;
    const match = magicInitiateGrants.find((g) => spell.classIds.includes(g.classId));
    return match ? `Iniciado: ${match.label}` : null;
  };

  const cantripOptions = (spellsCatalog ?? []).filter(
    (s) =>
      s.level === 0 &&
      s.classIds.some((cid) => allowedClassIds.has(cid)) &&
      (character.selectedCantripIds.includes(s.id) || isSourceEnabled(s.source, enabledSources))
  );
  const firstCircleOptions = (spellsCatalog ?? []).filter(
    (s) =>
      s.level === 1 &&
      s.classIds.some((cid) => allowedClassIds.has(cid)) &&
      (character.preparedSpellIds.includes(s.id) || isSourceEnabled(s.source, enabledSources))
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-[#57534E] dark:text-[#CBD5E1]">
          {isSpellcaster
            ? `Escolha seus truques e magias de 1º círculo como ${cls?.name}. Magias de círculos superiores podem ser consultadas abaixo, mas só desbloqueiam ao subir de nível.`
            : hasMagicInitiate
              ? `${cls?.name ?? 'Esta classe'} não possui conjuração no nível 1, mas seu talento Iniciado em Magia libera escolhas abaixo.`
              : `${cls?.name ?? 'Esta classe'} não possui magias no nível 1. Você ainda pode consultar a lista de magias futuras para planejar.`}
        </p>
        <button
          type="button"
          onClick={onOpenSpellPreview}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium text-[#92400E] dark:text-[#FCD34D] hover:bg-[#FEF3C7]/40 dark:hover:bg-[#2E2514] cursor-pointer"
        >
          <Lock className="w-3.5 h-3.5" />
          Consultar magias de círculos futuros
        </button>
      </div>

      {/* Bônus de escolha vindos de Iniciado em Magia */}
      {hasMagicInitiate && (
        <div className="p-3 rounded-lg border border-[#92400E]/30 dark:border-[#FCD34D]/30 bg-[#FEF3C7]/40 dark:bg-[#2E2514]/60 space-y-1 text-xs">
          <div className="font-bold text-[#92400E] dark:text-[#FCD34D]">
            Slots extras de Iniciado em Magia já somados abaixo
          </div>
          <p className="text-[11px] text-[#57534E] dark:text-[#E2E8F0]">
            {magicInitiateGrants.map((g) => `Iniciado em Magia (${g.label})`).join(' · ')} —{' '}
            <strong>+{magicInitiateGrants.length * 2} truques</strong> e{' '}
            <strong>+{magicInitiateGrants.length} magia de 1º círculo</strong> (conjurável 1× grátis por Descanso Longo).
          </p>
        </div>
      )}

      {/* Magias concedidas automaticamente (Inimigo Favorito do Guardião + Linhagem/Espécie) */}
      {(character.classId === 'guardiao' || computed.lineageSpells.some((ls) => ls.unlocked)) && (
        <div className="p-3 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] space-y-1.5 text-xs">
          <div className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
            Já incluídas automaticamente (não ocupam seus slots de escolha)
          </div>
          <div className="flex flex-wrap gap-1.5">
            {character.classId === 'guardiao' && (
              <span className="px-2 py-0.5 rounded-full bg-[#166534]/12 text-[#166534] dark:bg-[#22C55E]/20 dark:text-[#86EFAC] text-[11px] font-medium">
                Marca do Predador · Inimigo Favorito
              </span>
            )}
            {computed.lineageSpells
              .filter((ls) => ls.unlocked)
              .map((ls) => (
                <span
                  key={`${ls.level}-${ls.name}`}
                  className="px-2 py-0.5 rounded-full bg-[#7F1D1D]/10 text-[#7F1D1D] dark:bg-[#7F1D1D]/30 dark:text-[#FCA5A5] text-[11px] font-medium"
                >
                  {ls.name} · Linhagem
                </span>
              ))}
          </div>
        </div>
      )}

      {canPickSpells ? (
        <div className="space-y-6">
          {/* Truques */}
          <div className="space-y-2">
            <div className="flex items-baseline justify-between border-b border-[#EFEDE7] dark:border-[#232A37] pb-1.5 text-xs">
              <span className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                Truques disponíveis (Nível 1)
              </span>
              <span className="font-mono text-[#57534E] dark:text-[#94A3B8]">
                {character.selectedCantripIds.length} / {computed.spellcasting.maxCantrips}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {cantripOptions.map((sp) => {
                const selected = character.selectedCantripIds.includes(sp.id);
                const featTag = getFeatSourceTag(sp);
                return (
                  <div
                    key={sp.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => onToggleCantrip(sp.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onToggleCantrip(sp.id);
                      }
                    }}
                    className={`p-3 rounded-lg border text-left cursor-pointer transition-colors ${
                      selected
                        ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#F9F0F0] dark:bg-[#2A191B]'
                        : 'border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 min-w-0">
                        <span className="font-bold text-[#1C1917] dark:text-[#F1F5F9] truncate">
                          {sp.name}
                        </span>
                        <SourceBadge source={sp.source} hideCore />
                      </span>
                      <span className="text-[10px] text-[#57534E] dark:text-[#94A3B8] shrink-0">
                        {featTag ? `${featTag} · ` : ''}
                        {sp.school}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8] mt-1">
                      {sp.summary}
                    </p>
                    <div className="mt-2 flex items-center justify-end">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setDetailSpell(sp);
                        }}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-[#DCD7CD] dark:border-[#333C4F] text-[10px] font-medium text-[#7F1D1D] dark:text-[#FCA5A5] hover:bg-white dark:hover:bg-[#1B2230] cursor-pointer"
                      >
                        <BookOpen className="w-3 h-3" />
                        Ver mais informações
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 1º círculo */}
          <div className="space-y-2">
            <div className="flex items-baseline justify-between border-b border-[#EFEDE7] dark:border-[#232A37] pb-1.5 text-xs">
              <span className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                Magias de 1º círculo (preparadas)
              </span>
              <span className="font-mono text-[#57534E] dark:text-[#94A3B8]">
                {character.preparedSpellIds.length} / {computed.spellcasting.maxPreparedSpells}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {firstCircleOptions.map((sp) => {
                const selected = character.preparedSpellIds.includes(sp.id);
                const featTag = getFeatSourceTag(sp);
                return (
                  <div
                    key={sp.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => onTogglePreparedSpell(sp.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onTogglePreparedSpell(sp.id);
                      }
                    }}
                    className={`p-3 rounded-lg border text-left cursor-pointer transition-colors ${
                      selected
                        ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#F9F0F0] dark:bg-[#2A191B]'
                        : 'border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 min-w-0">
                        <span className="font-bold text-[#1C1917] dark:text-[#F1F5F9] truncate">
                          {sp.name}
                        </span>
                        <SourceBadge source={sp.source} hideCore />
                      </span>
                      <span className="text-[10px] text-[#57534E] dark:text-[#94A3B8] shrink-0">
                        {featTag ? `${featTag} · ` : ''}
                        {sp.school} · {sp.castingTime}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8] mt-1">
                      {sp.summary}
                    </p>
                    <div className="mt-2 flex items-center justify-end">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setDetailSpell(sp);
                        }}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-[#DCD7CD] dark:border-[#333C4F] text-[10px] font-medium text-[#7F1D1D] dark:text-[#FCA5A5] hover:bg-white dark:hover:bg-[#1B2230] cursor-pointer"
                      >
                        <BookOpen className="w-3 h-3" />
                        Ver mais informações
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="py-10 text-center space-y-2 border border-dashed border-[#DCD7CD] dark:border-[#2B3342] rounded-xl">
          <Sparkles className="w-6 h-6 mx-auto text-[#78716C] dark:text-[#64748B]" />
          <p className="text-sm font-medium text-[#1C1917] dark:text-[#E2E8F0]">
            Sem conjuração no nível 1
          </p>
          <p className="text-xs text-[#57534E] dark:text-[#94A3B8]">
            Você pode avançar diretamente para o nome e resumo do personagem.
          </p>
        </div>
      )}

      {/* Modal com texto completo e bloco estatístico oficial da magia */}
      {detailSpell && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="wizard-spell-detail-title"
          onClick={() => setDetailSpell(null)}
        >
          <div
            className="w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-2xl border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#161A22] shadow-2xl p-5 space-y-4 text-xs text-[#1C1917] dark:text-[#CBD5E1]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3
                    id="wizard-spell-detail-title"
                    className="font-serif text-xl font-bold text-[#1C1917] dark:text-[#F8FAFC]"
                  >
                    {detailSpell.name}
                  </h3>
                  <SourceBadge source={detailSpell.source} hideCore />
                </div>
                <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
                  {detailSpell.level === 0 ? 'Truque' : `${detailSpell.level}º círculo`} · {detailSpell.school}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDetailSpell(null)}
                aria-label="Fechar detalhes da magia"
                className="p-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#CBD5E1] hover:bg-white dark:hover:bg-[#1E2532] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-lg border border-[#E5E2DA] dark:border-[#262D3B] bg-white dark:bg-[#12161D] p-3 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
              <div>
                <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">Tempo de Conjuração:</span>{' '}
                <span className="text-[#57534E] dark:text-[#CBD5E1]">
                  {detailSpell.castingTime}
                  {detailSpell.ritual ? ' (Ritual)' : ''}
                </span>
              </div>
              <div>
                <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">Alcance:</span>{' '}
                <span className="text-[#57534E] dark:text-[#CBD5E1]">{detailSpell.range}</span>
              </div>
              <div className="sm:col-span-2">
                <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">Duração:</span>{' '}
                <span className="text-[#57534E] dark:text-[#CBD5E1]">
                  {detailSpell.concentration && !detailSpell.duration.toLowerCase().includes('concentra')
                    ? `Concentração, ${detailSpell.duration}`
                    : detailSpell.duration}
                </span>
              </div>
              <div className="sm:col-span-2">
                <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">Componentes:</span>{' '}
                <span className="text-[#57534E] dark:text-[#CBD5E1]">
                  {[
                    detailSpell.components.v ? 'V' : null,
                    detailSpell.components.s ? 'S' : null,
                    detailSpell.components.m ? `M (${detailSpell.components.m})` : null,
                  ]
                    .filter(Boolean)
                    .join(', ') || 'Nenhum'}
                </span>
              </div>
              {detailSpell.classIds.length > 0 && (
                <div className="sm:col-span-2">
                  <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">Classes:</span>{' '}
                  <span className="text-[#57534E] dark:text-[#CBD5E1]">
                    {detailSpell.classIds
                      .map((cid) => COMPENDIUM.classes.find((c) => c.id === cid)?.name ?? cid)
                      .join(', ')}
                  </span>
                </div>
              )}
            </div>

            <p className="text-sm leading-relaxed whitespace-pre-line">{detailSpell.description}</p>

            {detailSpell.higherLevels && (
              <p className="text-xs leading-relaxed text-[#57534E] dark:text-[#CBD5E1] pt-2 border-t border-[#EFEDE7] dark:border-[#232A37]">
                <strong className="text-[#1C1917] dark:text-[#F1F5F9]">
                  Usando um Espaço de Magia de Círculo Superior:
                </strong>{' '}
                {detailSpell.higherLevels}
              </p>
            )}

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#EFEDE7] dark:border-[#232A37]">
              <button
                type="button"
                onClick={() => setDetailSpell(null)}
                className="px-3 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium text-[#57534E] dark:text-[#CBD5E1] cursor-pointer"
              >
                Fechar
              </button>
              <button
                type="button"
                onClick={() => {
                  if (detailSpell.level === 0) onToggleCantrip(detailSpell.id);
                  else onTogglePreparedSpell(detailSpell.id);
                  setDetailSpell(null);
                }}
                className="px-3 py-1.5 rounded-lg bg-[#7F1D1D] dark:bg-[#DC4C46] text-white text-xs font-semibold cursor-pointer"
              >
                {(detailSpell.level === 0
                  ? character.selectedCantripIds.includes(detailSpell.id)
                  : character.preparedSpellIds.includes(detailSpell.id))
                  ? 'Remover seleção'
                  : 'Selecionar magia'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
