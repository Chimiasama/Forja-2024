import { RefObject, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  FileDown,
  FileJson,
  ImagePlus,
  MoreVertical,
  Pencil,
  SlidersHorizontal,
  Swords,
  TrendingUp,
  Undo2,
  X,
} from 'lucide-react';
import {
  Background,
  Character,
  ComputedCharacter,
  RollLogEntry,
  Species,
  ValidationIssue,
} from '../../types/dnd2024';
import { COMPENDIUM } from '../../data';
import { formatModifier, getConditionRollModifiers } from '../../rules/calculator';
import { useThemePalette, useThemeSkin } from '../../utils/themeSkins';
import { NameGeneratorButton } from '../NameGeneratorButton';
import { DiceTray } from '../DiceTray';
import { QuickRulesDrawer } from '../QuickRulesDrawer';
import { ImageLightbox } from '../ImageLightbox';
import { PortraitCropModal } from '../PortraitCropModal';

export interface SheetHeaderRibbonProps {
  character: Character;
  computed: ComputedCharacter;
  species: Species | undefined;
  background: Background | undefined;
  classSummaryText: string;
  hitDicePoolText: string;
  rollLogs: RollLogEntry[];
  diceTrayOpen?: boolean;
  onDiceTrayOpenChange?: (open: boolean) => void;
  prereqWarnings: ValidationIssue[];
  cleanupNotice: string[] | null;
  restNotice: string | null;
  nameInputRef: RefObject<HTMLInputElement | null>;
  onUpdateCharacter: (updater: (c: Character) => Character) => void;
  onRoll: (entry: RollLogEntry) => void;
  onClearRolls: () => void;
  rollD20WithRules: (
    label: string,
    modifier: number,
    options?: {
      advReasons?: string[];
      disReasons?: string[];
      autoFailReason?: string;
      situationalNote?: string;
    }
  ) => RollLogEntry;
  onExportJson?: () => void;
  onOpenLevelDown: () => void;
  onLevelUp: () => void;
  onUndoLevelUp: () => void;
  onOpenCombatMode: () => void;
  onOpenEditWizard?: () => void;
  onShortRest: () => void;
  onLongRest: () => void;
  onOpenPdfModal: () => void;
  onOpenHpModal: () => void;
  onDismissCleanupNotice: () => void;
  onDismissRestNotice: () => void;
}

export function SheetHeaderRibbon({
  character,
  computed,
  species,
  background,
  classSummaryText,
  hitDicePoolText,
  rollLogs,
  diceTrayOpen,
  onDiceTrayOpenChange,
  prereqWarnings,
  cleanupNotice,
  restNotice,
  nameInputRef,
  onUpdateCharacter,
  onRoll,
  onClearRolls,
  rollD20WithRules,
  onExportJson,
  onOpenLevelDown,
  onLevelUp,
  onUndoLevelUp,
  onOpenCombatMode,
  onOpenEditWizard,
  onShortRest,
  onLongRest,
  onOpenPdfModal,
  onOpenHpModal,
  onDismissCleanupNotice,
  onDismissRestNotice,
}: SheetHeaderRibbonProps) {
  const [optionsMenuOpen, setOptionsMenuOpen] = useState(false);
  const [quickRulesOpen, setQuickRulesOpen] = useState(false);
  const [portraitCropOpen, setPortraitCropOpen] = useState(false);
  const [portraitLightboxOpen, setPortraitLightboxOpen] = useState(false);
  const [nameModalOpen, setNameModalOpen] = useState(false);
  const [draftName, setDraftName] = useState(character.name);
  const optionsMenuRef = useRef<HTMLDivElement>(null);
  const themePalette = useThemePalette();
  const themeSkin = useThemeSkin();

  const openNameModal = () => {
    setDraftName(character.name);
    setNameModalOpen(true);
  };

  const saveDraftName = () => {
    const trimmed = draftName.trim();
    if (trimmed) {
      onUpdateCharacter((p) => ({ ...p, name: trimmed }));
    }
    setNameModalOpen(false);
  };

  useEffect(() => {
    if (!optionsMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (optionsMenuRef.current && !optionsMenuRef.current.contains(e.target as Node)) {
        setOptionsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [optionsMenuOpen]);

  return (
    <section className="theme-hero-card relative overflow-visible bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl p-4 space-y-3">
      {themeSkin?.cornerTl && (
        <img
          src={themeSkin.cornerTl}
          alt=""
          aria-hidden="true"
          className="no-print pointer-events-none select-none absolute -top-5 -left-3 sm:-top-7 sm:-left-5 w-16 sm:w-24 z-10 drop-shadow-sm"
        />
      )}
      {themeSkin?.cornerTr && (
        <img
          src={themeSkin.cornerTr}
          alt=""
          aria-hidden="true"
          className="no-print pointer-events-none select-none absolute -top-5 -right-3 sm:-top-7 sm:-right-5 w-16 sm:w-24 z-10 drop-shadow-sm"
        />
      )}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-4">
        {/* Identidade + Nível */}
        <div className="flex flex-wrap items-center gap-3 min-w-0 flex-1">
          {character.portraitDataUrl ? (
            <button
              type="button"
              onClick={() => setPortraitLightboxOpen(true)}
              title="Ver retrato (ou ajustar/trocar)"
              aria-label="Ver retrato do personagem"
              className="w-12 h-16 sm:w-14 sm:h-[4.65rem] rounded-lg overflow-hidden shrink-0 ring-1 ring-black/15 dark:ring-white/15 hover:ring-[#7F1D1D] dark:hover:ring-[#DC4C46] transition-all cursor-zoom-in"
            >
              <img
                src={character.portraitDataUrl}
                alt={`Retrato de ${character.name || 'personagem'}`}
                className="w-full h-full object-cover"
              />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setPortraitCropOpen(true)}
              title="Adicionar retrato do personagem"
              aria-label="Adicionar retrato do personagem"
              className="no-print w-12 h-16 sm:w-14 sm:h-[4.65rem] rounded-lg border border-dashed border-[#C9C3B6] dark:border-[#333C4F] bg-[#FAF9F6] dark:bg-[#12161D] hover:border-[#7F1D1D] dark:hover:border-[#DC4C46] text-[#78716C] dark:text-[#94A3B8] hover:text-[#7F1D1D] dark:hover:text-[#F87171] flex flex-col items-center justify-center gap-0.5 shrink-0 transition-colors cursor-pointer"
            >
              <ImagePlus className="w-4 h-4" />
              <span className="text-[9px] font-medium">Foto</span>
            </button>
          )}
          <div className="flex items-center gap-2 min-w-0 flex-1 w-full sm:w-auto sm:min-w-[14rem] sm:max-w-md">
            <h1 className="font-display text-xl sm:text-3xl leading-snug font-bold text-[#1C1917] dark:text-[#F8FAFC] truncate min-w-0">
              {character.name || 'Sem nome'}
            </h1>
            <button
              type="button"
              onClick={openNameModal}
              title="Editar nome do personagem"
              aria-label="Editar nome do personagem"
              className="no-print shrink-0 p-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#94A3B8] hover:text-[#7F1D1D] dark:hover:text-[#FCA5A5] hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632] cursor-pointer transition-colors"
            >
              <Pencil className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="inline-flex items-center gap-1 rounded-lg bg-[#EFEDE7] dark:bg-[#11151C] p-1 no-print">
            <span className="text-[11px] font-medium text-[#57534E] dark:text-[#94A3B8] pl-2 pr-1">
              Nível
            </span>
            <button
              type="button"
              disabled={character.level <= 1}
              onClick={onOpenLevelDown}
              title="Reduzir nível (exige confirmação)"
              aria-label="Reduzir nível"
              className="w-6 h-6 rounded text-xs font-mono hover:bg-white dark:hover:bg-[#232A37] disabled:opacity-40 cursor-pointer"
            >
              −
            </button>
            <span className="font-mono text-sm font-bold text-[#7F1D1D] dark:text-[#F87171] w-6 text-center tabular-nums">
              {character.level}
            </span>
            <button
              type="button"
              disabled={character.level >= 20}
              onClick={onLevelUp}
              title="Subir para o próximo nível (guiado / multiclasse)"
              className="px-2 h-6 rounded text-[11px] font-semibold bg-[#7F1D1D] dark:bg-[#B8322E] text-white hover:bg-[#651717] dark:hover:bg-[#9E2824] disabled:opacity-40 cursor-pointer inline-flex items-center gap-1"
            >
              <TrendingUp className="w-3 h-3" />
              Subir
            </button>
          </div>

          <span className="text-xs text-[#57534E] dark:text-[#94A3B8] truncate">
            {species?.name ?? '—'} · {classSummaryText} · {background?.name ?? '—'} · DV: {hitDicePoolText}
          </span>
        </div>

        {/* Ações Rápidas */}
        <div className="flex flex-wrap items-center gap-1.5 no-print">
          <button
            type="button"
            onClick={onOpenCombatMode}
            title="Abrir Modo Combate em tela cheia (PV, CA, ataques, condições e espaços)"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#7F1D1D]/40 dark:border-[#B8322E]/60 bg-[#7F1D1D]/5 dark:bg-[#B8322E]/15 text-xs font-semibold text-[#7F1D1D] dark:text-[#FCA5A5] hover:bg-[#7F1D1D]/10 dark:hover:bg-[#B8322E]/25 cursor-pointer whitespace-nowrap"
          >
            <Swords className="w-3.5 h-3.5" />
            Combate
          </button>
          {onOpenEditWizard && (
            <button
              type="button"
              onClick={onOpenEditWizard}
              title="Reabrir o assistente para editar atributos, classe, espécie, antecedente e perícias (preserva nível e inventário)"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#FAF9F6] dark:hover:bg-[#232A37] cursor-pointer whitespace-nowrap"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#7F1D1D] dark:text-[#F87171]" />
              Editar
            </button>
          )}
          <button
            type="button"
            onClick={() => setQuickRulesOpen(true)}
            title="Consulta rápida de condições, ações, maestrias e glossário"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#FAF9F6] dark:hover:bg-[#232A37] cursor-pointer whitespace-nowrap"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#7F1D1D] dark:text-[#F87171]" />
            Regras
          </button>
          <button
            type="button"
            onClick={onShortRest}
            className="px-2.5 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#FAF9F6] dark:hover:bg-[#232A37] cursor-pointer whitespace-nowrap"
          >
            Descanso curto
          </button>
          <button
            type="button"
            onClick={onLongRest}
            className="px-2.5 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#FAF9F6] dark:hover:bg-[#232A37] cursor-pointer whitespace-nowrap"
          >
            Descanso longo
          </button>
          <DiceTray
            logs={rollLogs}
            onAddRoll={onRoll}
            onClearLogs={onClearRolls}
            open={diceTrayOpen}
            onOpenChange={onDiceTrayOpenChange}
          />
          <button
            type="button"
            onClick={onOpenPdfModal}
            aria-label="Exportar ficha em PDF"
            title="Exportar ficha em PDF (múltiplos modelos e Grimório)"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-semibold hover:bg-[#651717] dark:hover:bg-[#9E2824] cursor-pointer whitespace-nowrap"
          >
            <FileDown className="w-3.5 h-3.5" />
            PDF
          </button>
          {onExportJson && (
            <button
              type="button"
              onClick={onExportJson}
              aria-label="Exportar ficha em JSON"
              title="Exportar ficha em JSON (backup offline)"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#FAF9F6] dark:hover:bg-[#232A37] cursor-pointer whitespace-nowrap"
            >
              <FileJson className="w-3.5 h-3.5 text-[#7F1D1D] dark:text-[#F87171]" />
              JSON
            </button>
          )}
          {(character.levelUpHistory?.length ?? 0) > 0 && (
            <div ref={optionsMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setOptionsMenuOpen((o) => !o)}
                aria-label="Mais opções"
                aria-expanded={optionsMenuOpen}
                title="Mais opções (desfazer subida de nível)"
                className="p-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#CBD5E1] hover:bg-[#FAF9F6] dark:hover:bg-[#232A37] cursor-pointer"
              >
                <MoreVertical className="w-4 h-4" />
              </button>
              {optionsMenuOpen && (
                <div className="absolute right-0 mt-1.5 w-52 bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#2B3342] rounded-xl shadow-lg py-1 z-40 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      onUndoLevelUp();
                      setOptionsMenuOpen(false);
                    }}
                    className="w-full px-3.5 py-2 flex items-center gap-2 text-left text-[#B45309] dark:text-[#FBBF24] hover:bg-[#FAF9F6] dark:hover:bg-[#232A37] cursor-pointer"
                  >
                    <Undo2 className="w-3.5 h-3.5" />
                    Desfazer subida (Nv. {character.levelUpHistory![0].fromLevel})
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* KPIs de Combate Sempre Visíveis */}
      <div className="pt-3 border-t border-[#EFEDE7] dark:border-[#232A37] grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-8 gap-3 items-center tabular-nums">
        <button
          type="button"
          onClick={onOpenHpModal}
          title="Toque para aplicar Dano, Cura, PV Temporário ou Exaustão"
          className="col-span-2 sm:col-span-2 text-left rounded-lg px-2 py-1 -mx-2 -my-1 hover:bg-[#FAF9F6] dark:hover:bg-[#1C212C] transition-colors cursor-pointer group"
        >
          <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8] group-hover:text-[#7F1D1D] dark:group-hover:text-[#F87171]">
            <span>Pontos de Vida</span>
            <span className="text-[9px] font-mono lowercase opacity-70">ajustar</span>
          </span>
          <div className="flex items-baseline gap-1.5 flex-wrap">
            <span className="font-mono text-xl font-bold text-[#1C1917] dark:text-white">
              {character.currentHp}
            </span>
            <span className="font-mono text-sm text-[#57534E] dark:text-[#94A3B8]">
              / {computed.maxHp}
            </span>
            {character.tempHp > 0 && (
              <span className="font-mono text-xs text-[#15803D] dark:text-[#4ADE80]">
                +{character.tempHp} tmp
              </span>
            )}
            {character.exhaustionLevel > 0 && (
              <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#991B1B]/15 text-[#991B1B] dark:bg-[#DC4C46]/25 dark:text-[#FCA5A5]">
                Exaustão {character.exhaustionLevel} (−{character.exhaustionLevel * 2})
              </span>
            )}
          </div>
        </button>

        <div className="flex justify-center">
          {themePalette !== 'limpo' ? (
            <div className="theme-ac-shield" aria-label={`Classe de Armadura ${computed.armorClass}`}>
              <span className="relative z-10 text-[9px] font-bold uppercase tracking-wider leading-none opacity-90">
                CA
              </span>
              <span className="relative z-10 font-mono text-xl font-bold leading-tight">
                {computed.armorClass}
              </span>
            </div>
          ) : (
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
                CA
              </span>
              <span className="font-mono text-xl font-bold text-[#1C1917] dark:text-white">
                {computed.armorClass}
              </span>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            const cond = getConditionRollModifiers(computed, 'initiative');
            rollD20WithRules('Iniciativa', computed.initiative, {
              advReasons: cond.advReasons,
              disReasons: cond.disReasons,
              autoFailReason: cond.autoFailReason,
            });
          }}
          className="text-left group cursor-pointer"
        >
          <span className="block text-[10px] uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8] group-hover:text-[#9B2C2C] dark:group-hover:text-[#F87171]">
            Iniciativa
          </span>
          <span className="font-mono text-xl font-bold text-[#7F1D1D] dark:text-[#F87171]">
            {formatModifier(computed.initiative)}
          </span>
        </button>

        <div>
          <span className="block text-[10px] uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
            Desloc.
          </span>
          <span className="font-mono text-xl font-bold text-[#1C1917] dark:text-white">
            {Math.round(computed.effectiveSpeedFeet * 0.3 * 10) / 10}m
          </span>
        </div>

        <div>
          <span className="block text-[10px] uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
            Prof.
          </span>
          <span className="font-mono text-xl font-bold text-[#1C1917] dark:text-white">
            {formatModifier(computed.proficiencyBonus)}
          </span>
        </div>

        <div>
          <span className="block text-[10px] uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
            Percep. Pas.
          </span>
          <span className="font-mono text-xl font-bold text-[#1C1917] dark:text-white">
            {computed.passivePerception}
          </span>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={character.heroicInspiration}
              onChange={(e) =>
                onUpdateCharacter((p) => ({ ...p, heroicInspiration: e.target.checked }))
              }
              className="w-4 h-4 accent-[#9B2C2C]"
            />
            <span className="text-[11px] font-medium text-[#1C1917] dark:text-[#CBD5E1] leading-tight">
              Inspiração
            </span>
          </label>
          <label
            className="flex items-center gap-2 cursor-pointer"
            title={
              character.concentratingSpell
                ? `Concentrando em: ${character.concentratingSpell}`
                : 'Marcar Concentração ativa'
            }
          >
            <input
              type="checkbox"
              checked={Boolean(character.concentratingSpell)}
              onChange={(e) =>
                onUpdateCharacter((p) => ({
                  ...p,
                  concentratingSpell: e.target.checked ? 'Magia ativa' : undefined,
                }))
              }
              className="w-4 h-4 accent-[#B45309]"
            />
            <span
              className={`text-[11px] leading-tight truncate max-w-[110px] ${
                character.concentratingSpell
                  ? 'font-bold text-[#B45309] dark:text-[#FBBF24]'
                  : 'font-medium text-[#1C1917] dark:text-[#CBD5E1]'
              }`}
            >
              {character.concentratingSpell && character.concentratingSpell !== 'Magia ativa'
                ? `Conc.: ${character.concentratingSpell}`
                : 'Conc.'}
            </span>
          </label>
        </div>
      </div>

      {computed.conditionEffects.alerts.length > 0 && (
        <div className="px-3 py-2 rounded-lg bg-[#FEF2F2] dark:bg-[#2A1518] border border-[#FECACA] dark:border-[#5C2428] text-xs space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold text-[#991B1B] dark:text-[#FCA5A5]">
              Condições ativas ({computed.conditionEffects.activeIds.length}):{' '}
              {computed.conditionEffects.activeIds
                .map((id) => COMPENDIUM.conditions.find((c) => c.id === id)?.name ?? id)
                .join(', ')}
            </span>
            <button
              type="button"
              onClick={() =>
                onUpdateCharacter((p) => ({ ...p, conditions: [], exhaustionLevel: 0 }))
              }
              className="text-[11px] underline text-[#991B1B] dark:text-[#FCA5A5] cursor-pointer"
            >
              Limpar todas
            </button>
          </div>
          <p className="text-[11px] text-[#7F1D1D] dark:text-[#FECACA]">
            {computed.conditionEffects.alerts.join(' · ')}
          </p>
        </div>
      )}

      {computed.darkvisionFeet > 0 && (
        <div className="text-[11px] text-[#57534E] dark:text-[#94A3B8] font-mono tabular-nums">
          Visão no Escuro: {Math.round(computed.darkvisionFeet * 0.3 * 10) / 10} m ({computed.darkvisionFeet} pés)
          {species?.id === 'elfo' ? ' · Transe (4 h)' : ''}
        </div>
      )}

      {prereqWarnings.length > 0 && (
        <div className="px-3.5 py-2.5 rounded-lg border border-[#B45309]/40 bg-[#FEF3C7]/70 dark:bg-[#2E2514] text-xs text-[#92400E] dark:text-[#FCD34D] flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <p className="font-semibold">
              Avisos de pré-requisito ({prereqWarnings.length}):
            </p>
            {prereqWarnings.map((w) => (
              <p key={w.id}>{w.message}</p>
            ))}
          </div>
        </div>
      )}
      {cleanupNotice && cleanupNotice.length > 0 && (
        <div className="px-3.5 py-2.5 rounded-lg border border-[#B45309]/40 bg-[#FEF3C7]/70 dark:bg-[#2E2514] text-xs text-[#92400E] dark:text-[#FCD34D] flex items-start justify-between gap-3">
          <div className="space-y-0.5">
            <p className="font-semibold">Escolhas dependentes atualizadas automaticamente:</p>
            {cleanupNotice.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
          <button
            type="button"
            onClick={onDismissCleanupNotice}
            aria-label="Fechar aviso"
            className="p-0.5 hover:opacity-75 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
      {restNotice && (
        <div className="no-print px-3 py-1.5 rounded-lg bg-[#FAF5F5] dark:bg-[#2A191B] text-xs text-[#7F1D1D] dark:text-[#FCA5A5] flex items-center justify-between">
          <span>{restNotice}</span>
          <button
            type="button"
            onClick={onDismissRestNotice}
            className="underline cursor-pointer"
          >
            OK
          </button>
        </div>
      )}
      <QuickRulesDrawer open={quickRulesOpen} onClose={() => setQuickRulesOpen(false)} />
      <ImageLightbox
        open={portraitLightboxOpen}
        src={character.portraitDataUrl}
        title={character.name || 'Personagem'}
        subtitle={`${species?.name ?? '—'} · ${classSummaryText}`}
        onClose={() => setPortraitLightboxOpen(false)}
        onEdit={() => setPortraitCropOpen(true)}
      />
      <PortraitCropModal
        open={portraitCropOpen}
        initialSrc={character.portraitDataUrl}
        characterName={character.name}
        onClose={() => setPortraitCropOpen(false)}
        onSave={(dataUrl) => onUpdateCharacter((p) => ({ ...p, portraitDataUrl: dataUrl }))}
        onRemove={() => onUpdateCharacter((p) => ({ ...p, portraitDataUrl: undefined }))}
      />
      {nameModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-[2px] no-print"
          role="dialog"
          aria-modal="true"
          aria-label="Editar nome do personagem"
          onClick={(e) => {
            if (e.target === e.currentTarget) setNameModalOpen(false);
          }}
        >
          <div className="w-full max-w-md bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#2B3342] rounded-xl shadow-2xl p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                Editar nome do personagem
              </h2>
              <button
                type="button"
                onClick={() => setNameModalOpen(false)}
                aria-label="Fechar"
                className="p-1 rounded-md text-[#57534E] dark:text-[#94A3B8] hover:bg-[#EFEDE7] dark:hover:bg-[#232A37] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center gap-2">
              <input
                ref={nameInputRef}
                type="text"
                autoFocus
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') saveDraftName();
                  if (e.key === 'Escape') setNameModalOpen(false);
                }}
                placeholder="Nome do personagem..."
                aria-label="Novo nome do personagem"
                className="flex-1 min-w-0 px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-sm text-[#1C1917] dark:text-[#F8FAFC] focus:outline-none focus:border-[#7F1D1D] dark:focus:border-[#DC4C46]"
              />
              <NameGeneratorButton
                compact
                defaultSpeciesId={character.speciesId}
                onSelectName={(name) => setDraftName(name)}
              />
            </div>
            <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
              O gerador altera apenas o campo acima até você clicar em <strong>Salvar</strong>.
            </p>
            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setNameModalOpen(false)}
                className="px-3.5 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632] cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={saveDraftName}
                disabled={!draftName.trim()}
                className="px-4 py-1.5 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-bold hover:bg-[#651717] dark:hover:bg-[#9E2824] disabled:opacity-50 cursor-pointer"
              >
                Salvar
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
