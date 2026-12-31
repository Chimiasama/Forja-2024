import { useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CopyPlus,
  Database,
  FileDown,
  FileUp,
  Plus,
  Trash2,
} from 'lucide-react';
import { Character } from '../types/dnd2024';
import { COMPENDIUM } from '../data';
import { computeCharacter, formatModifier } from '../rules/calculator';
import { AppBackupSettings, CURRENT_SCHEMA_VERSION, validateAndParseBackup } from '../utils/storage';
import { getClassPortrait } from '../utils/classPortraits';
import { useThemeSkin } from '../utils/themeSkins';
import { ImageLightbox } from './ImageLightbox';

interface RosterViewProps {
  characters: Character[];
  activeCharacterId: string;
  lastBackupAt?: string | null;
  storageEngine?: 'indexeddb' | 'localstorage';
  migratedNotice?: boolean;
  onOpenCharacter: (id: string, targetIssueId?: string) => void;
  onCreateCharacter: () => void;
  onDuplicateCharacter: (id: string) => void;
  onDeleteCharacter: (id: string) => void;
  onExportCharacterJson: (id: string) => void;
  onExportFullBackup: () => void;
  onImportBackup: (
    characters: Character[],
    kind: 'character' | 'roster',
    settings?: AppBackupSettings
  ) => void;
  onPrefetchView?: (view: 'planner' | 'wizard') => void;
}

function formatBackupDate(iso?: string | null): string {
  if (!iso) return 'Nenhum backup realizado ainda';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return 'Data indisponível';
  return date.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function RosterView({
  characters,
  activeCharacterId,
  lastBackupAt,
  storageEngine = 'indexeddb',
  migratedNotice = false,
  onOpenCharacter,
  onCreateCharacter,
  onDuplicateCharacter,
  onDeleteCharacter,
  onExportCharacterJson,
  onExportFullBackup,
  onImportBackup,
  onPrefetchView,
}: RosterViewProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importFeedback, setImportFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<{ src: string; title: string; subtitle?: string } | null>(null);
  const themeSkin = useThemeSkin();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportFeedback(null);
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const raw = JSON.parse(String(reader.result));
        const validation = validateAndParseBackup(raw);
        if (!validation.ok) {
          setImportFeedback({
            kind: 'err',
            text: validation.error,
          });
          return;
        }
        const parsed = validation.result;
        onImportBackup(parsed.characters, parsed.kind, parsed.settings);
        const dateSuffix = parsed.exportedAt
          ? ` · exportado em ${formatBackupDate(parsed.exportedAt)}`
          : '';
        setImportFeedback({
          kind: 'ok',
          text:
            parsed.kind === 'roster'
              ? `Backup importado (${parsed.characters.length} ${parsed.characters.length === 1 ? 'ficha' : 'fichas'}, formato v${parsed.schemaVersion}${dateSuffix}).`
              : `Ficha importada com sucesso (formato v${parsed.schemaVersion}${dateSuffix}).`,
        });
      } catch {
        setImportFeedback({
          kind: 'err',
          text: 'Não foi possível ler o arquivo JSON. Verifique se não está corrompido.',
        });
      }
    };
    reader.onerror = () => {
      setImportFeedback({
        kind: 'err',
        text: 'Falha ao abrir o arquivo selecionado no dispositivo.',
      });
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-6">
      {/* Cabeçalho compacto focado nos personagens */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2DED5] dark:border-[#262D3B] pb-3">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold leading-none text-[#1C1917] dark:text-[#F8FAFC]">
            Meus personagens
          </h1>
          <p className="text-xs text-[#57534E] dark:text-[#94A3B8] mt-1 tabular-nums">
            D&amp;D 2024 · {characters.length}{' '}
            {characters.length === 1 ? 'ficha salva' : 'fichas salvas'}
          </p>
        </div>

        <button
          type="button"
          onClick={onCreateCharacter}
          onPointerEnter={() => onPrefetchView?.('wizard')}
          onFocus={() => onPrefetchView?.('wizard')}
          onTouchStart={() => onPrefetchView?.('wizard')}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs sm:text-sm font-medium hover:bg-[#651717] dark:hover:bg-[#9E2824] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" />
          Novo (Nv. 1)
        </button>
      </header>

      {/* Lista de Personagens — prioridade na tela */}
      <section aria-label="Lista de personagens salvos">
        {characters.length === 0 ? (
          <div className="theme-card-framed-panel bg-white/95 dark:bg-[#161A22]/90 border border-[#E2DED5] dark:border-[#262D3B] rounded-xl p-8 text-center space-y-3">
            <p className="text-sm text-[#57534E] dark:text-[#94A3B8]">
              Nenhum personagem salvo ainda.
            </p>
            <button
              type="button"
              onClick={onCreateCharacter}
              onPointerEnter={() => onPrefetchView?.('wizard')}
              onFocus={() => onPrefetchView?.('wizard')}
              onTouchStart={() => onPrefetchView?.('wizard')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-medium cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Criar primeiro personagem
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {characters.map((char) => {
              const computed = computeCharacter(char);
              const species = COMPENDIUM.species.find((s) => s.id === char.speciesId);
              const cls = COMPENDIUM.classes.find((c) => c.id === char.classId);
              const subclass = cls?.subclasses.find((sc) => sc.id === char.subclassId);
              const isActive = char.id === activeCharacterId;
              const pendingIssues = computed.issues.filter((i) => i.severity === 'pendente');
              const firstPending = pendingIssues[0];

              return (
                <article
                  key={char.id}
                  className={`theme-card-framed-panel ${
                    isActive ? 'theme-card-active border-[#7F1D1D] dark:border-[#DC4C46]' : 'border-[#E2DED5] dark:border-[#262D3B] hover:border-[#B9B2A4] dark:hover:border-[#3B4559]'
                  } bg-white/95 dark:bg-[#161A22]/92 border rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-4 transition-colors`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3 min-w-0">
                        {(() => {
                          const avatarSrc = char.portraitDataUrl || getClassPortrait(char.classId);
                          if (!avatarSrc) return null;
                          return (
                            <button
                              type="button"
                              onClick={() =>
                                setLightbox({
                                  src: avatarSrc,
                                  title: char.name.trim() || 'Personagem sem nome',
                                  subtitle: `${species?.name ?? '—'} · ${cls?.name ?? '—'} · Nível ${char.level}`,
                                })
                              }
                              aria-label={`Ver retrato de ${char.name.trim() || 'personagem'}`}
                              className="w-12 h-16 rounded-lg overflow-hidden shrink-0 ring-1 ring-black/15 dark:ring-white/15 cursor-zoom-in"
                            >
                              <img
                                src={avatarSrc}
                                alt={char.name.trim() || 'Retrato'}
                                className="w-full h-full object-cover object-top"
                              />
                            </button>
                          );
                        })()}
                        <div className="min-w-0">
                          <h2 className="font-display text-2xl font-bold text-[#1C1917] dark:text-[#F8FAFC] leading-tight truncate">
                            {char.name.trim() || 'Personagem sem nome'}
                          </h2>
                          <p className="text-xs text-[#57534E] dark:text-[#94A3B8] mt-0.5 truncate">
                            {species?.name ?? '—'} · {cls?.name ?? '—'}
                            {subclass ? ` (${subclass.name})` : ''} · Nível {char.level}
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1 shrink-0">
                        {char.isDraft && (
                          <span className="inline-flex items-center px-1.5 py-0.5 rounded-md border border-amber-500/40 bg-amber-500/10 text-[10px] font-semibold text-amber-800 dark:text-amber-300">
                            Em construção
                          </span>
                        )}
                        {isActive && (
                          <span className="text-[11px] font-medium text-[#7F1D1D] dark:text-[#F87171]">
                            Ativo
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-4 gap-2.5 pt-2.5 border-t border-[#EFEDE7] dark:border-[#232A37] tabular-nums">
                      <div>
                        <span className="block text-[10px] text-[#57534E] dark:text-[#94A3B8]">PV</span>
                        <span className="font-mono text-sm font-bold text-[#1C1917] dark:text-white">
                          {char.currentHp}/{computed.maxHp}
                        </span>
                      </div>
                      <div className="flex items-center">
                        {themeSkin?.acShield ? (
                          <div className="theme-ac-shield-img !w-12 !h-13 shrink-0 -my-2" aria-label={`CA ${computed.armorClass}`}>
                            <img src={themeSkin.acShield} alt="" aria-hidden="true" referrerPolicy="no-referrer" />
                            <span className="shield-label relative z-10 text-[7px] font-bold uppercase leading-none">CA</span>
                            <span className="shield-value relative z-10 font-mono text-sm font-extrabold leading-tight tabular-nums">
                              {computed.armorClass}
                            </span>
                          </div>
                        ) : (
                          <div>
                            <span className="block text-[10px] text-[#57534E] dark:text-[#94A3B8]">CA</span>
                            <span className="font-mono text-sm font-bold text-[#1C1917] dark:text-white">
                              {computed.armorClass}
                            </span>
                          </div>
                        )}
                      </div>
                      <div>
                        <span className="block text-[10px] text-[#57534E] dark:text-[#94A3B8]">Init</span>
                        <span className="font-mono text-sm font-bold text-[#1C1917] dark:text-white">
                          {formatModifier(computed.initiative)}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] text-[#57534E] dark:text-[#94A3B8]">Prof.</span>
                        <span className="font-mono text-sm font-bold text-[#1C1917] dark:text-white">
                          {formatModifier(computed.proficiencyBonus)}
                        </span>
                      </div>
                    </div>

                    {firstPending && (
                      <button
                        type="button"
                        onClick={() => onOpenCharacter(char.id, firstPending.id)}
                        onPointerEnter={() => onPrefetchView?.(char.isDraft ? 'wizard' : 'planner')}
                        onFocus={() => onPrefetchView?.(char.isDraft ? 'wizard' : 'planner')}
                        onTouchStart={() => onPrefetchView?.(char.isDraft ? 'wizard' : 'planner')}
                        className="w-full text-left flex items-start justify-between gap-2 px-2.5 py-2 rounded-lg border border-[#B45309]/30 bg-[#FEF3C7]/45 dark:bg-[#2E2514]/50 text-xs text-[#92400E] dark:text-[#FCD34D] hover:bg-[#FEF3C7]/75 dark:hover:bg-[#2E2514]/80 transition-colors cursor-pointer"
                      >
                        <span className="flex items-start gap-1.5 min-w-0">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                          <span className="min-w-0">
                            <span className="font-semibold">Pendente:</span> {firstPending.message}
                            {pendingIssues.length > 1
                              ? ` (+${pendingIssues.length - 1})`
                              : ''}
                          </span>
                        </span>
                        <span className="text-[11px] font-semibold whitespace-nowrap shrink-0 underline underline-offset-2">
                          Corrigir
                        </span>
                      </button>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-[#EFEDE7] dark:border-[#232A37]">
                    <button
                      type="button"
                      onClick={() => onOpenCharacter(char.id)}
                      onPointerEnter={() => onPrefetchView?.(char.isDraft ? 'wizard' : 'planner')}
                      onFocus={() => onPrefetchView?.(char.isDraft ? 'wizard' : 'planner')}
                      onTouchStart={() => onPrefetchView?.(char.isDraft ? 'wizard' : 'planner')}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1C1917] dark:bg-[#B8322E] text-white text-xs font-medium hover:bg-[#33302D] dark:hover:bg-[#9E2824] cursor-pointer whitespace-nowrap"
                    >
                      {char.isDraft ? 'Continuar criação' : 'Abrir ficha'}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center gap-0.5">
                      <button
                        type="button"
                        onClick={() => onExportCharacterJson(char.id)}
                        aria-label="Exportar ficha JSON"
                        title="Exportar esta ficha (JSON)"
                        className="p-2 rounded-lg text-[#57534E] dark:text-[#94A3B8] hover:text-[#1C1917] dark:hover:text-white hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632] cursor-pointer"
                      >
                        <FileDown className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDuplicateCharacter(char.id)}
                        aria-label="Duplicar personagem"
                        title="Duplicar personagem"
                        className="p-2 rounded-lg text-[#57534E] dark:text-[#94A3B8] hover:text-[#1C1917] dark:hover:text-white hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632] cursor-pointer"
                      >
                        <CopyPlus className="w-4 h-4" />
                      </button>
                      {confirmDeleteId === char.id ? (
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-2 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#CBD5E1] text-[11px] font-medium cursor-pointer"
                          >
                            Não
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteCharacter(char.id);
                              setConfirmDeleteId(null);
                            }}
                            className="px-2.5 py-1.5 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-[11px] font-medium cursor-pointer"
                          >
                            Excluir
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(char.id)}
                          aria-label="Excluir personagem"
                          title="Excluir personagem"
                          className="p-2 rounded-lg text-[#57534E] dark:text-[#94A3B8] hover:text-[#DC2626] hover:bg-[#FAF5F5] dark:hover:bg-[#2A191B] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Painel compacto de Backup e Dados Locais */}
      <section className="theme-card-framed-panel bg-white/95 dark:bg-[#161A22]/90 border border-[#E2DED5] dark:border-[#262D3B] rounded-xl p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5 text-xs text-[#57534E] dark:text-[#94A3B8] tabular-nums">
            <p className="inline-flex items-center gap-1.5 font-medium text-[#1C1917] dark:text-[#E2E8F0]">
              <Database className="w-3.5 h-3.5" />
              Backup e dados offline ({storageEngine === 'indexeddb' ? 'IndexedDB' : 'localStorage'} · v{CURRENT_SCHEMA_VERSION})
            </p>
            <p>
              Último backup:{' '}
              <strong className="font-medium text-[#1C1917] dark:text-[#E2E8F0]">
                {formatBackupDate(lastBackupAt)}
              </strong>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-[#1C1917] dark:text-[#E2E8F0] text-xs font-medium hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632] transition-colors cursor-pointer whitespace-nowrap"
            >
              <FileUp className="w-3.5 h-3.5" />
              Importar JSON
            </button>
            <button
              type="button"
              disabled={characters.length === 0}
              onClick={onExportFullBackup}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-[#1C1917] dark:text-[#E2E8F0] text-xs font-medium hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632] disabled:opacity-40 transition-colors cursor-pointer whitespace-nowrap"
            >
              <FileDown className="w-3.5 h-3.5" />
              Backup completo
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              className="hidden"
              onChange={handleFileChange}
            />
          </div>
        </div>

        {migratedNotice && (
          <p className="text-xs text-[#15803D] dark:text-[#4ADE80]">
            Suas fichas antigas do localStorage foram migradas automaticamente para o IndexedDB sem perdas.
          </p>
        )}

        {importFeedback && (
          <p
            className={`text-xs ${
              importFeedback.kind === 'ok'
                ? 'text-[#15803D] dark:text-[#4ADE80]'
                : 'text-[#7F1D1D] dark:text-[#FCA5A5]'
            }`}
          >
            {importFeedback.text}
          </p>
        )}
      </section>
      <ImageLightbox
        open={Boolean(lightbox)}
        src={lightbox?.src}
        title={lightbox?.title}
        subtitle={lightbox?.subtitle}
        onClose={() => setLightbox(null)}
      />
    </div>
  );
}
