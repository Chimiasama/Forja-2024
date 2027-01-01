import { RefObject, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  FileDown,
  FileJson,
  ImagePlus,
  Moon,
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
  /** Em telas pequenas, recolhe o banner grande de PV/CA/Morte para liberar espaço às abas secundárias. */
  compactOnMobile?: boolean;
  /** Quando definido e maior que character.level, indica que a ficha está exibindo um nível menor que o planejado. */
  plannedLevel?: number;
  /** Altera o nível em uso sem apagar escolhas planejadas. */
  onSetPlayLevel?: (nextLevel: number) => void;
}

function DeathSaveSuccessGlyph({ palette, active }: { palette: string; active: boolean }) {
  if (palette === 'elfico') {
    return (
      <svg viewBox="0 0 20 20" className="w-5 h-5" aria-hidden="true">
        {active ? (
          <>
            <path d="M4.2 15.8C4.8 8.6 9.8 4.1 16.4 3.6c-.4 6.7-4.9 11.7-12.2 12.2Z" fill="#7EA84D" stroke="#3F5624" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M4.5 15.5c3.4-3.3 6.7-6.6 10.6-10.3M7.5 12.4l.1-3.2M10.4 9.7l3 .2" stroke="#3F5624" strokeWidth="1.15" strokeLinecap="round" fill="none" />
          </>
        ) : (
          <rect x="3.5" y="3.5" width="13" height="13" rx="2.2" fill="rgba(255,253,246,0.65)" stroke="#7A6648" strokeWidth="1.4" />
        )}
      </svg>
    );
  }
  if (palette === 'gelo') {
    return (
      <svg viewBox="0 0 20 20" className="w-5 h-5" aria-hidden="true">
        {active ? (
          <g stroke="#0369A1" strokeWidth="1.6" strokeLinecap="round">
            <line x1="10" y1="2.5" x2="10" y2="17.5" />
            <line x1="3.5" y1="6.2" x2="16.5" y2="13.8" />
            <line x1="16.5" y1="6.2" x2="3.5" y2="13.8" />
            <circle cx="10" cy="10" r="2.7" fill="#38BDF8" />
          </g>
        ) : (
          <rect x="3.5" y="3.5" width="13" height="13" rx="2.2" fill="rgba(240,249,255,0.65)" stroke="#5A8FB8" strokeWidth="1.4" />
        )}
      </svg>
    );
  }
  if (palette === 'fogo' || palette === 'dragao') {
    return (
      <svg viewBox="0 0 20 20" className="w-5 h-5" aria-hidden="true">
        {active ? (
          <path d="M10 2.5c2.2 3.1 5.2 5.4 5.2 9.1A5.2 5.2 0 0 1 4.8 11.6c0-2.4 1.4-4.2 2.7-5.5-.1 1.4.4 2.3 1.2 2.7-.2-2.4.3-4.6 1.3-6.3Z" fill="#EA580C" stroke="#7C2D12" strokeWidth="1.3" strokeLinejoin="round" />
        ) : (
          <rect x="3.5" y="3.5" width="13" height="13" rx="2.2" fill="rgba(255,247,237,0.6)" stroke="#B45309" strokeWidth="1.4" />
        )}
      </svg>
    );
  }
  if (palette === 'fadas') {
    return (
      <svg viewBox="0 0 20 20" className="w-5 h-5" aria-hidden="true">
        {active ? (
          <>
            <path d="M10 3.2c1.8 0 2.6 2.1 2.2 3.7 1.6-.6 3.7.4 3.7 2.2s-2.1 2.6-3.7 2.2c.6 1.6-.4 3.7-2.2 3.7s-2.6-2.1-2.2-3.7c-1.6.6-3.7-.4-3.7-2.2s2.1-2.6 3.7-2.2c-.6-1.6.4-3.7 2.2-3.7Z" fill="#F472B6" stroke="#9D174D" strokeWidth="1.2" />
            <circle cx="10" cy="9.1" r="1.8" fill="#FEF3C7" />
          </>
        ) : (
          <rect x="3.5" y="3.5" width="13" height="13" rx="2.2" fill="rgba(255,245,250,0.65)" stroke="#B56D8F" strokeWidth="1.4" />
        )}
      </svg>
    );
  }
  if (palette === 'arcano' || palette === 'multidimensional' || palette === 'celestial') {
    const fill = palette === 'celestial' ? '#EAB308' : palette === 'multidimensional' ? '#8B5CF6' : '#6366F1';
    const stroke = palette === 'celestial' ? '#854D0E' : palette === 'multidimensional' ? '#4C1D95' : '#312E81';
    return (
      <svg viewBox="0 0 20 20" className="w-5 h-5" aria-hidden="true">
        {active ? (
          <path d="M10 2.4l2.1 5.5 5.5 2.1-5.5 2.1L10 17.6l-2.1-5.5-5.5-2.1 5.5-2.1L10 2.4Z" fill={fill} stroke={stroke} strokeWidth="1.2" strokeLinejoin="round" />
        ) : (
          <rect x="3.5" y="3.5" width="13" height="13" rx="2.2" fill="rgba(250,250,255,0.65)" stroke={stroke} strokeOpacity="0.6" strokeWidth="1.4" />
        )}
      </svg>
    );
  }
  if (palette === 'forja' || palette === 'pergaminho') {
    const fill = palette === 'pergaminho' ? '#D97706' : '#B45309';
    const stroke = palette === 'pergaminho' ? '#78350F' : '#451A03';
    return (
      <svg viewBox="0 0 20 20" className="w-5 h-5" aria-hidden="true">
        {active ? (
          <path d="M10 3l6.5 7L10 17 3.5 10 10 3Z" fill={fill} stroke={stroke} strokeWidth="1.35" strokeLinejoin="round" />
        ) : (
          <rect x="3.5" y="3.5" width="13" height="13" rx="2.2" fill="rgba(252,247,234,0.65)" stroke={stroke} strokeOpacity="0.55" strokeWidth="1.4" />
        )}
      </svg>
    );
  }
  // sombra, aberracao, horror
  const fill = palette === 'horror' ? '#BE123C' : palette === 'aberracao' ? '#0D9488' : '#475569';
  const stroke = palette === 'horror' ? '#4C0519' : palette === 'aberracao' ? '#134E4A' : '#0F172A';
  return (
    <svg viewBox="0 0 20 20" className="w-5 h-5" aria-hidden="true">
      {active ? (
        <path d="M10 3l6.2 7L10 17 3.8 10 10 3Z" fill={fill} stroke={stroke} strokeWidth="1.3" strokeLinejoin="round" />
      ) : (
        <rect x="3.5" y="3.5" width="13" height="13" rx="2.2" fill="rgba(241,245,249,0.55)" stroke={stroke} strokeOpacity="0.55" strokeWidth="1.4" />
      )}
    </svg>
  );
}

function DeathSaveFailureGlyph({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 20 20" className="w-5 h-5" aria-hidden="true">
      {active ? (
        <>
          <circle cx="10" cy="10" r="6.2" fill="rgba(185,28,28,0.14)" stroke="#8C4B32" strokeWidth="1.4" />
          <path d="M4.2 4.2l11.6 11.6M15.8 4.2L4.2 15.8" stroke="#991B1B" strokeWidth="1.7" strokeLinecap="round" />
        </>
      ) : (
        <rect x="3.5" y="3.5" width="13" height="13" rx="2.2" fill="rgba(255,253,246,0.65)" stroke="#8A6E56" strokeWidth="1.4" />
      )}
    </svg>
  );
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
  compactOnMobile = false,
  plannedLevel,
  onSetPlayLevel,
}: SheetHeaderRibbonProps) {
  const [optionsMenuOpen, setOptionsMenuOpen] = useState(false);
  const [restMenuOpen, setRestMenuOpen] = useState(false);
  const [quickRulesOpen, setQuickRulesOpen] = useState(false);
  const [portraitCropOpen, setPortraitCropOpen] = useState(false);
  const [portraitLightboxOpen, setPortraitLightboxOpen] = useState(false);
  const [nameModalOpen, setNameModalOpen] = useState(false);
  const [draftName, setDraftName] = useState(character.name);
  const optionsMenuRef = useRef<HTMLDivElement>(null);
  const restMenuRef = useRef<HTMLDivElement>(null);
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
    if (!optionsMenuOpen && !restMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (optionsMenuRef.current && !optionsMenuRef.current.contains(e.target as Node)) {
        setOptionsMenuOpen(false);
      }
      if (restMenuRef.current && !restMenuRef.current.contains(e.target as Node)) {
        setRestMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [optionsMenuOpen, restMenuOpen]);

  return (
    <section
      className={`theme-hero-card ${themeSkin?.cardFrame ? 'theme-card-framed-hero' : ''} relative overflow-visible bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl p-4 space-y-3`}
    >
      {themeSkin?.cornerTl && (
        <img
          src={themeSkin.cornerTl}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="no-print pointer-events-none select-none absolute -top-5 -left-2.5 sm:-top-7 sm:-left-5 w-16 sm:w-24 z-10 drop-shadow-sm"
        />
      )}
      {themeSkin?.cornerTr && (
        <img
          src={themeSkin.cornerTr}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="no-print pointer-events-none select-none absolute -top-5 -right-2.5 sm:-top-7 sm:-right-5 w-16 sm:w-24 z-10 drop-shadow-sm"
        />
      )}
      <div className="relative z-20 space-y-2.5">
        {/* Linha Principal de Identidade e Controles */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Foto + Nome */}
          <div className="flex items-center gap-3 min-w-0">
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

            <div className="flex items-center gap-2 min-w-0 flex-1">
              <h1 className="font-display text-xl sm:text-2xl font-bold text-[#1C1917] dark:text-[#F8FAFC] leading-snug break-words min-w-0">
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
          </div>

          {/* Grupo de Controles: Nível + Descanso + Dados */}
          <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-[#EFEDE7] dark:border-[#232A37]">
            {/* Seletor de Nível (exibe Nv. em uso / planejado quando em modo Pathbuilder) */}
            {plannedLevel && plannedLevel > character.level && onSetPlayLevel ? (
              <div
                className="inline-flex items-center gap-1 rounded-lg bg-[#FEF3C7]/75 dark:bg-[#2E2514] border border-[#B45309]/35 p-1 no-print shrink-0"
                title={`Exibindo Nível ${character.level} (planejado até Nível ${plannedLevel}). As escolhas futuras ficam salvas.`}
              >
                <span className="text-[11px] font-semibold text-[#92400E] dark:text-[#FCD34D] pl-2 pr-0.5">
                  Nv.
                </span>
                <button
                  type="button"
                  disabled={character.level <= 1}
                  onClick={() => onSetPlayLevel(character.level - 1)}
                  title="Voltar 1 nível em uso (não apaga nada)"
                  aria-label="Reduzir nível em uso"
                  className="w-6 h-6 rounded text-xs font-mono hover:bg-white/80 dark:hover:bg-[#3A2F19] disabled:opacity-40 cursor-pointer"
                >
                  −
                </button>
                <span className="font-mono text-sm font-bold text-[#7F1D1D] dark:text-[#FDE68A] w-6 text-center tabular-nums">
                  {character.level}
                </span>
                <span className="font-mono text-[10px] font-semibold text-[#92400E]/85 dark:text-[#FCD34D]/85 pr-0.5 tabular-nums">
                  /{plannedLevel}
                </span>
                <button
                  type="button"
                  disabled={character.level >= plannedLevel}
                  onClick={() => onSetPlayLevel(character.level + 1)}
                  title={`Avançar instantaneamente para o Nível ${character.level + 1} (escolhas já prontas)`}
                  className="px-2 h-6 rounded text-[11px] font-semibold bg-[#7F1D1D] dark:bg-[#B8322E] text-white hover:bg-[#651717] dark:hover:bg-[#9E2824] disabled:opacity-40 cursor-pointer inline-flex items-center gap-1 shrink-0"
                >
                  <TrendingUp className="w-3 h-3" />
                  +{1}
                </button>
              </div>
            ) : (
              <div className="inline-flex items-center gap-1 rounded-lg bg-[#EFEDE7] dark:bg-[#11151C] p-1 no-print shrink-0">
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
                  className="px-2 h-6 rounded text-[11px] font-semibold bg-[#7F1D1D] dark:bg-[#B8322E] text-white hover:bg-[#651717] dark:hover:bg-[#9E2824] disabled:opacity-40 cursor-pointer inline-flex items-center gap-1 shrink-0"
                >
                  <TrendingUp className="w-3 h-3" />
                  Subir
                </button>
              </div>
            )}

            {/* Ações de Mesa: Descanso e Dados */}
            <div className="flex items-center gap-1.5 no-print shrink-0">
              {/* Menu de Descanso */}
              <div ref={restMenuRef} className="relative">
                <button
                  type="button"
                  onClick={() => setRestMenuOpen((o) => !o)}
                  aria-expanded={restMenuOpen}
                  title="Realizar descanso curto ou longo"
                  className="inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-[11px] sm:text-xs font-medium text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#FAF9F6] dark:hover:bg-[#232A37] cursor-pointer whitespace-nowrap"
                >
                  <Moon className="w-3.5 h-3.5 text-[#7F1D1D] dark:text-[#F87171]" />
                  Descanso
                </button>
                {restMenuOpen && (
                  <div className="absolute right-0 mt-1.5 w-56 bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#2B3342] rounded-xl shadow-xl py-1 z-40 text-xs space-y-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        onShortRest();
                        setRestMenuOpen(false);
                      }}
                      className="w-full px-3 py-2 flex flex-col text-left hover:bg-[#FAF9F6] dark:hover:bg-[#232A37] cursor-pointer"
                    >
                      <span className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">Descanso Curto (1h)</span>
                      <span className="text-[10px] text-[#57534E] dark:text-[#94A3B8]">Gastar DVs de vida e renovar recursos</span>
                    </button>
                    <div className="border-t border-[#E5E2DA] dark:border-[#262D3B]" />
                    <button
                      type="button"
                      onClick={() => {
                        onLongRest();
                        setRestMenuOpen(false);
                      }}
                      className="w-full px-3 py-2 flex flex-col text-left hover:bg-[#FAF9F6] dark:hover:bg-[#232A37] cursor-pointer"
                    >
                      <span className="font-bold text-[#7F1D1D] dark:text-[#F87171]">Descanso Longo (8h)</span>
                      <span className="text-[10px] text-[#57534E] dark:text-[#94A3B8]">Recuperar todos PVs, magias e metade dos DVs</span>
                    </button>
                  </div>
                )}
              </div>

              <DiceTray
                logs={rollLogs}
                onAddRoll={onRoll}
                onClearLogs={onClearRolls}
                open={diceTrayOpen}
                onOpenChange={onDiceTrayOpenChange}
              />
            </div>
          </div>
        </div>

        {/* Subtítulo: Espécie · Classe · Antecedente · DV */}
        <div className="text-xs text-[#57534E] dark:text-[#CBD5E1] font-medium leading-relaxed break-words">
          {species?.name ?? '—'} · {classSummaryText} · {background?.name ?? '—'} · DV: {hitDicePoolText}
        </div>
      </div>

      {/* Faixa compacta mobile quando em abas secundárias (libera tela para o conteúdo da aba) */}
      {compactOnMobile && (
        <div className="lg:hidden pt-2 border-t border-[#EFEDE7] dark:border-[#232A37] flex items-center justify-between gap-2 text-xs tabular-nums">
          <button
            type="button"
            onClick={onOpenHpModal}
            title="Toque para ajustar PV, Temporários ou Exaustão"
            className="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E2DED5] dark:border-[#262D3B] font-mono font-bold text-[#1C1917] dark:text-[#F1F5F9] cursor-pointer"
          >
            <span className="text-[10px] font-sans uppercase text-[#57534E] dark:text-[#94A3B8]">PV</span>
            <span>{character.currentHp}/{computed.maxHp}</span>
            {character.tempHp > 0 && (
              <span className="text-[10px] text-[#15803D] dark:text-[#4ADE80]">+{character.tempHp}</span>
            )}
          </button>
          <div className="inline-flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E2DED5] dark:border-[#262D3B] font-mono font-bold text-[#1C1917] dark:text-[#F1F5F9]">
              <span className="text-[10px] font-sans uppercase text-[#57534E] dark:text-[#94A3B8]">CA</span>
              <span>{computed.armorClass}</span>
            </span>
            <button
              type="button"
              onClick={onOpenCombatMode}
              title="Modo Combate em tela cheia"
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-[#7F1D1D]/40 dark:border-[#B8322E]/60 bg-[#7F1D1D]/10 dark:bg-[#B8322E]/20 text-[11px] font-bold text-[#7F1D1D] dark:text-[#FCA5A5] cursor-pointer"
            >
              <Swords className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* KPIs de Combate Sempre Visíveis (recolhidos no mobile em abas secundárias) */}
      <div className={compactOnMobile ? 'hidden lg:block' : 'block'}>
      {themeSkin?.acShield && themePalette !== 'limpo' ? (
        <div className="pt-3 border-t border-[#EFEDE7] dark:border-[#232A37] space-y-3 tabular-nums">
          {/* Banner horizontal estilo mockup: PV · Escudo de CA centralizado · Dados de Vida | Testes contra a Morte */}
          <div className="theme-vitals-banner theme-card-framed-panel rounded-xl px-3.5 py-3 sm:px-5 sm:py-3 md:my-2">
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#EFEDE7]/60 dark:border-[#232A37]/60">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
                Status Vital & Combate
              </span>
              <button
                type="button"
                onClick={onOpenCombatMode}
                title="Abrir Modo Combate em tela cheia (PV, CA, ataques, condições e espaços)"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#7F1D1D]/40 dark:border-[#B8322E]/60 bg-[#7F1D1D]/10 dark:bg-[#B8322E]/20 text-[11px] font-bold text-[#7F1D1D] dark:text-[#FCA5A5] hover:bg-[#7F1D1D]/20 cursor-pointer shadow-xs transition-colors"
              >
                <Swords className="w-3.5 h-3.5" />
                Modo Combate (Tela Cheia)
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.25fr)] gap-3.5 md:gap-5 items-center">
              {/* Mobile topo: PV + Escudo lado a lado; Desktop: coluna esquerda PV */}
              <div className="flex items-center justify-between gap-3 md:block">
                <button
                  type="button"
                  onClick={onOpenHpModal}
                  title="Toque para aplicar Dano, Cura, PV Temporário ou Exaustão"
                  className="flex-1 min-w-0 w-full text-left rounded-lg px-1.5 py-1 -mx-1.5 -my-1 hover:bg-black/[0.03] dark:hover:bg-white/[0.04] transition-colors cursor-pointer group"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[11px] font-display sm:font-sans font-bold uppercase tracking-wider text-[#1C1917] dark:text-[#F8FAFC] group-hover:text-[#7F1D1D] dark:group-hover:text-[#F87171]">
                      Pontos de Vida
                    </span>
                    <span className="text-[10px] font-mono text-[#57534E] dark:text-[#94A3B8] opacity-75">
                      ajustar
                    </span>
                  </div>
                  <div className="space-y-1 text-xs">
                    <div className="flex items-baseline gap-2">
                      <span className="w-14 shrink-0 text-[11px] font-medium text-[#57534E] dark:text-[#94A3B8]">
                        PV Atual
                      </span>
                      <span className="theme-vitals-line flex-1 font-mono text-lg font-extrabold leading-tight text-[#1C1917] dark:text-white pb-0.5">
                        {character.currentHp}
                      </span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="w-14 shrink-0 text-[11px] font-medium text-[#57534E] dark:text-[#94A3B8]">
                        Máx.
                      </span>
                      <span className="theme-vitals-line flex-1 font-mono text-sm font-bold leading-tight text-[#44403C] dark:text-[#CBD5E1] pb-0.5">
                        {computed.maxHp}
                      </span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="w-14 shrink-0 text-[11px] font-medium text-[#57534E] dark:text-[#94A3B8]">
                        PV Temp
                      </span>
                      <span className={`theme-vitals-line flex-1 font-mono text-sm font-bold leading-tight pb-0.5 ${character.tempHp > 0 ? 'text-[#15803D] dark:text-[#4ADE80]' : 'text-[#78716C] dark:text-[#64748B]'}`}>
                        {character.tempHp > 0 ? `+${character.tempHp}` : '—'}
                      </span>
                    </div>
                  </div>
                  {character.exhaustionLevel > 0 && (
                    <span className="inline-block mt-1.5 font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#991B1B]/15 text-[#991B1B] dark:bg-[#DC4C46]/25 dark:text-[#FCA5A5]">
                      Exaustão {character.exhaustionLevel} (−{character.exhaustionLevel * 2})
                    </span>
                  )}
                </button>

                {/* Escudo no mobile (ao lado do PV) */}
                <div className="md:hidden shrink-0 flex justify-center">
                  <div className="theme-ac-shield-img theme-ac-shield-hero" aria-label={`Classe de Armadura ${computed.armorClass}`}>
                    <img src={themeSkin.acShield} alt="" aria-hidden="true" referrerPolicy="no-referrer" />
                    <span className="shield-label relative z-10 text-[10px] font-extrabold uppercase tracking-wider leading-none mb-0.5">
                      CA
                    </span>
                    <span className="shield-plaque">
                      <span className="shield-value font-mono text-[1.45rem] font-extrabold leading-none tabular-nums">
                        {computed.armorClass}
                      </span>
                    </span>
                    <span className="shield-sublabel relative z-10 text-[7px] font-bold uppercase tracking-tight leading-[1.08] text-center mt-1 max-w-[4.4rem]">
                      Classe de Armadura
                    </span>
                  </div>
                </div>
              </div>

              {/* Escudo escultórico central no desktop (sobrepõe levemente topo e base da moldura) */}
              <div className="hidden md:flex justify-center md:-my-7 relative z-20">
                <div className="theme-ac-shield-img theme-ac-shield-hero" aria-label={`Classe de Armadura ${computed.armorClass}`}>
                  <img src={themeSkin.acShield} alt="" aria-hidden="true" referrerPolicy="no-referrer" />
                  <span className="shield-label relative z-10 text-[11px] font-extrabold uppercase tracking-wider leading-none mb-0.5">
                    CA
                  </span>
                  <span className="shield-plaque">
                    <span className="shield-value font-mono text-[1.7rem] font-extrabold leading-none tabular-nums">
                      {computed.armorClass}
                    </span>
                  </span>
                  <span className="shield-sublabel relative z-10 text-[7.5px] font-bold uppercase tracking-tight leading-[1.1] text-center mt-1 max-w-[5rem]">
                    Classe de Armadura
                  </span>
                </div>
              </div>

              {/* Coluna direita: Dados de Vida | Testes contra a Morte */}
              <div className="grid grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] gap-3 pt-2.5 border-t md:border-t-0 md:pt-0 theme-vitals-divider items-center">
                <div className="text-center space-y-2 pr-1">
                  <span className="block text-[11px] font-bold uppercase tracking-wider leading-tight text-[#1C1917] dark:text-[#F8FAFC]">
                    Dados de Vida
                  </span>
                  <span className="theme-vitals-line block mx-auto max-w-[5.5rem] font-mono text-sm font-bold text-[#1C1917] dark:text-white pb-1">
                    {hitDicePoolText}
                  </span>
                </div>

                <div className="border-l theme-vitals-divider pl-3 space-y-1.5">
                  <span className="block text-[11px] font-bold uppercase tracking-wider leading-tight text-center text-[#1C1917] dark:text-[#F8FAFC]">
                    Testes contra a Morte
                  </span>
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium text-[#44403C] dark:text-[#CBD5E1]">
                        Sucessos
                      </span>
                      <div className="flex items-center gap-1.5">
                        {[1, 2, 3].map((n) => {
                          const active = character.deathSaves.successes >= n;
                          return (
                            <button
                              key={`ds-ok-${n}`}
                              type="button"
                              aria-label={`Sucesso contra a morte ${n}`}
                              aria-pressed={active}
                              onClick={() =>
                                onUpdateCharacter((p) => ({
                                  ...p,
                                  deathSaves: {
                                    ...p.deathSaves,
                                    successes: p.deathSaves.successes === n ? n - 1 : n,
                                  },
                                }))
                              }
                              className="w-6 h-6 flex items-center justify-center rounded hover:bg-black/5 dark:hover:bg-white/10 transition-transform active:scale-90 cursor-pointer"
                            >
                              <DeathSaveSuccessGlyph palette={themePalette} active={active} />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium text-[#44403C] dark:text-[#CBD5E1]">
                        Falhas
                      </span>
                      <div className="flex items-center gap-1.5">
                        {[1, 2, 3].map((n) => {
                          const active = character.deathSaves.failures >= n;
                          return (
                            <button
                              key={`ds-fail-${n}`}
                              type="button"
                              aria-label={`Falha contra a morte ${n}`}
                              aria-pressed={active}
                              onClick={() =>
                                onUpdateCharacter((p) => ({
                                  ...p,
                                  deathSaves: {
                                    ...p.deathSaves,
                                    failures: p.deathSaves.failures === n ? n - 1 : n,
                                  },
                                }))
                              }
                              className="w-6 h-6 flex items-center justify-center rounded hover:bg-black/5 dark:hover:bg-white/10 transition-transform active:scale-90 cursor-pointer"
                            >
                              <DeathSaveFailureGlyph active={active} />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Linha secundária compacta: Iniciativa, Desloc., Prof., Percep. Pas., Inspiração e Conc. */}
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 items-center px-1 pt-0.5">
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

            <div className="col-span-2 sm:col-span-1 flex sm:flex-col gap-3 sm:gap-1.5">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={character.heroicInspiration}
                  onChange={(e) =>
                    onUpdateCharacter((p) => ({ ...p, heroicInspiration: e.target.checked }))
                  }
                  className="theme-checkbox w-4 h-4 accent-[#9B2C2C]"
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
                  className="theme-checkbox w-4 h-4 accent-[#B45309]"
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
        </div>
      ) : (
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
          <div>
            <span className="block text-[10px] uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
              CA
            </span>
            <span className="font-mono text-xl font-bold text-[#1C1917] dark:text-white">
              {computed.armorClass}
            </span>
          </div>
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
              className="theme-checkbox w-4 h-4 accent-[#9B2C2C]"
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
              className="theme-checkbox w-4 h-4 accent-[#B45309]"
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
      )}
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
