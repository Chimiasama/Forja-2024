import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  Database,
  Download,
  FileDown,
  FileJson,
  FileUp,
  Images,
  Moon,
  Palette,
  Search,
  SlidersHorizontal,
  Sun,
  Undo2,
} from 'lucide-react';
import { Character, RollLogEntry } from './types/dnd2024';
import {
  computeCharacter,
  createEmptyDraftCharacter,
  createSeedCharacters,
  normalizeCharacter,
} from './rules/calculator';
import {
  AppBackupSettings,
  CURRENT_SCHEMA_VERSION,
  buildCharacterBackup,
  buildRosterBackup,
  downloadJsonBackup,
  slugifyFilename,
  validateAndParseBackup,
} from './utils/storage';
import {
  AccessibilitySettings,
  applyAccessibilitySettings,
  loadAccessibilitySettings,
  saveAccessibilitySettings,
} from './utils/accessibility';
import {
  loadRosterFromStorage,
  saveActiveCharacterId,
  saveCharactersToStorage,
  saveLastBackupTimestamp,
} from './utils/idb';
import { RosterView } from './components/RosterView';
import { OfflineIndicator, PWAInstallButton } from './components/PWAControls';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { ImageLightbox } from './components/ImageLightbox';
import { SOURCE_BOOK_LIST, SourceBookId } from './data/sources';
import {
  THEME_PALETTES,
  type ThemeGroup,
  type ThemePalette,
  applyThemePaletteVars,
  isValidThemePalette,
} from './data/themes';
import { ThemeBackdrop } from './components/ThemeBackdrop';
import { ThemePaletteContext } from './utils/themeSkins';
import { loadSpells } from './data/spellsLoader';
import { exitAppNative, useBackFallback, useBackHandler } from './hooks/useBackButton';

const COMPENDIUM_SOURCES_KEY = 'forja2024_compendium_sources';
const ALL_SOURCE_IDS: SourceBookId[] = SOURCE_BOOK_LIST.map((b) => b.id);

// Loaders reaproveitados por React.lazy, pré-carregamento ocioso e prefetch ao passar o mouse/tocar
const loadPlannerWorkspace = () => import('./components/PlannerWorkspace');
const loadPdfExportModal = () => import('./components/PdfExportModal');
const PdfExportModal = lazy(() =>
  loadPdfExportModal().then((m) => ({ default: m.PdfExportModal }))
);
const loadNewCharacterWizard = () => import('./components/NewCharacterWizard');
const loadCompendiumBrowsers = () => import('./components/CompendiumBrowsers');
const loadRulesGlossaryBrowser = () => import('./components/RulesGlossaryBrowser');
const loadCompendiumLibrary = () => import('./components/CompendiumLibrary');
const GalleryModal = lazy(() =>
  import('./components/GalleryModal').then((m) => ({ default: m.GalleryModal }))
);

const PlannerWorkspace = lazy(() =>
  loadPlannerWorkspace().then((m) => ({ default: m.PlannerWorkspace }))
);
const NewCharacterWizard = lazy(() =>
  loadNewCharacterWizard().then((m) => ({ default: m.NewCharacterWizard }))
);
const SpellsBrowser = lazy(() =>
  loadCompendiumBrowsers().then((m) => ({ default: m.SpellsBrowser }))
);
const FeatsBrowser = lazy(() =>
  loadCompendiumBrowsers().then((m) => ({ default: m.FeatsBrowser }))
);
const RulesGlossaryBrowser = lazy(() =>
  loadRulesGlossaryBrowser().then((m) => ({ default: m.RulesGlossaryBrowser }))
);
const CompendiumLibrary = lazy(() =>
  loadCompendiumLibrary().then((m) => ({ default: m.CompendiumLibrary }))
);

function prefetchView(viewId: ViewId) {
  switch (viewId) {
    case 'planner':
      void loadPlannerWorkspace().catch(() => {});
      void loadSpells().catch(() => {});
      break;
    case 'wizard':
      void loadNewCharacterWizard().catch(() => {});
      break;
    case 'compendium':
    case 'species':
    case 'backgrounds':
    case 'creatures':
      void loadCompendiumLibrary().catch(() => {});
      break;
    case 'spells':
      void loadCompendiumBrowsers().catch(() => {});
      void loadSpells().catch(() => {});
      break;
    case 'feats':
      void loadCompendiumBrowsers().catch(() => {});
      break;
    case 'rules':
      void loadRulesGlossaryBrowser().catch(() => {});
      break;
    default:
      break;
  }
}

type ViewId =
  | 'roster'
  | 'wizard'
  | 'planner'
  | 'compendium'
  | 'species'
  | 'backgrounds'
  | 'creatures'
  | 'spells'
  | 'feats'
  | 'rules';

const THEME_KEY = 'forja2024_theme_v1';

function getSystemTheme(): 'dark' | 'light' {
  if (typeof window === 'undefined' || !window.matchMedia) return 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
const PALETTE_KEY = 'forja2024_palette_v1';

const THEME_GROUPS: ThemeGroup[] = [
  'Padrão',
  'Elementais',
  'Natureza & Feérico',
  'Classes & Poder',
  'Sombrio & Cósmico',
];

const NAV_ITEMS: { id: ViewId; label: string }[] = [
  { id: 'roster', label: 'Início' },
  { id: 'planner', label: 'Ficha / Níveis' },
  { id: 'compendium', label: 'Classes' },
  { id: 'species', label: 'Espécies' },
  { id: 'backgrounds', label: 'Antecedentes' },
  { id: 'creatures', label: 'Criaturas' },
  { id: 'spells', label: 'Magias' },
  { id: 'feats', label: 'Talentos' },
  { id: 'rules', label: 'Regras' },
];

function ViewFallback() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setVisible(true), 180);
    return () => window.clearTimeout(t);
  }, []);
  if (!visible) {
    return <div className="min-h-[12rem]" aria-hidden="true" />;
  }
  return (
    <div className="bg-white/90 dark:bg-[#161A22]/90 border border-[#E2DED5] dark:border-[#262D3B] rounded-xl p-10 text-center text-sm text-[#57534E] dark:text-[#94A3B8]">
      Carregando módulo...
    </div>
  );
}

export default function App() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [activeId, setActiveId] = useState<string>('');
  const [storageReady, setStorageReady] = useState(false);
  const [storageEngine, setStorageEngine] = useState<'indexeddb' | 'localstorage'>('indexeddb');
  const [lastBackupAt, setLastBackupAt] = useState<string | null>(null);
  const [migratedNotice, setMigratedNotice] = useState(false);
  const [view, setView] = useState<ViewId>('roster');
  const [initialIssueId, setInitialIssueId] = useState<string | null>(null);
  const [globalSearchOpen, setGlobalSearchOpen] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [iconLightboxOpen, setIconLightboxOpen] = useState(false);
  const [exitConfirmOpen, setExitConfirmOpen] = useState(false);
  const [compendiumSources, setCompendiumSources] = useState<SourceBookId[]>(() => {
    try {
      const saved = localStorage.getItem(COMPENDIUM_SOURCES_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const valid = parsed.filter((id): id is SourceBookId =>
            ALL_SOURCE_IDS.includes(id as SourceBookId)
          );
          return Array.from(new Set<SourceBookId>(['phb-2024', ...valid]));
        }
      }
    } catch {
      // fallback padrão: todos os livros visíveis na consulta
    }
    return ALL_SOURCE_IDS;
  });
  const [deletedToast, setDeletedToast] = useState<{ character: Character; index: number } | null>(
    null
  );
  // Histórico mantido apenas em memória da sessão
  const [rollLogs, setRollLogs] = useState<RollLogEntry[]>([]);
  const [themePref, setThemePref] = useState<'system' | 'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // default system
    }
    return 'system';
  });
  const [systemTheme, setSystemTheme] = useState<'dark' | 'light'>(getSystemTheme);
  const theme: 'dark' | 'light' = themePref === 'system' ? systemTheme : themePref;
  const [palette, setPalette] = useState<ThemePalette>(() => {
    try {
      const saved = localStorage.getItem(PALETTE_KEY);
      if (isValidThemePalette(saved)) {
        return saved;
      }
    } catch {
      // default limpo
    }
    return 'limpo';
  });
  const [paletteMenuOpen, setPaletteMenuOpen] = useState(false);
  const paletteMenuRef = useRef<HTMLDivElement>(null);
  const [exportMenuOpen, setExportMenuOpen] = useState(false);
  const exportMenuRef = useRef<HTMLDivElement>(null);
  const backupFileInputRef = useRef<HTMLInputElement>(null);
  const [importFeedback, setImportFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [pdfRequestId, setPdfRequestId] = useState(0);
  const [rosterPdfCharId, setRosterPdfCharId] = useState<string | null>(null);
  const [undoLevelUpRequestId, setUndoLevelUpRequestId] = useState(0);
  const [a11y, setA11y] = useState<AccessibilitySettings>(() => {
    const initial = loadAccessibilitySettings();
    applyAccessibilitySettings(initial);
    return initial;
  });

  useEffect(() => {
    saveAccessibilitySettings(a11y);
  }, [a11y]);

  useEffect(() => {
    try {
      localStorage.setItem(COMPENDIUM_SOURCES_KEY, JSON.stringify(compendiumSources));
    } catch {
      // ignora em modo privado
    }
  }, [compendiumSources]);

  const [rollToast, setRollToast] = useState<RollLogEntry | null>(null);
  const [diceTrayOpen, setDiceTrayOpen] = useState(false);

  // Botão Voltar do celular: fecha menus/painéis, volta para Início ou pede confirmação antes de sair
  useBackHandler(paletteMenuOpen, () => setPaletteMenuOpen(false));
  useBackHandler(exportMenuOpen, () => setExportMenuOpen(false));
  useBackHandler(diceTrayOpen, () => setDiceTrayOpen(false));
  useBackHandler(exitConfirmOpen, () => setExitConfirmOpen(false));
  useBackFallback(() => {
    if (view === 'wizard' && activeCharacter && !activeCharacter.isDraft) {
      setView('planner');
      return;
    }
    if (view !== 'roster') {
      setView('roster');
      return;
    }
    setExitConfirmOpen(true);
  });

  // Carrega elenco do IndexedDB (migrando do localStorage legado sem perda se necessário)
  useEffect(() => {
    let cancelled = false;
    void loadRosterFromStorage(createSeedCharacters).then((state) => {
      if (cancelled) return;
      setCharacters(state.characters);
      setActiveId(state.activeCharacterId);
      setLastBackupAt(state.lastBackupAt);
      setStorageEngine(state.storageEngine);
      setMigratedNotice(state.migratedFromLocalStorage);
      setStorageReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Pré-carrega os módulos das demais abas e o catálogo de magias em segundo plano
  // assim que o app fica interativo, eliminando a espera na primeira troca de aba.
  useEffect(() => {
    if (!storageReady) return;
    let cancelled = false;
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const schedule = (fn: () => void, delayMs: number): (() => void) => {
      let idleId: number | undefined;
      const timerId = window.setTimeout(() => {
        if (cancelled) return;
        if (win.requestIdleCallback) {
          idleId = win.requestIdleCallback(() => {
            if (!cancelled) fn();
          }, { timeout: 1200 });
        } else {
          fn();
        }
      }, delayMs);
      return () => {
        window.clearTimeout(timerId);
        if (idleId !== undefined && win.cancelIdleCallback) {
          win.cancelIdleCallback(idleId);
        }
      };
    };

    const cancelWave1 = schedule(() => {
      void loadPlannerWorkspace().catch(() => {});
      void loadNewCharacterWizard().catch(() => {});
    }, 180);
    const cancelWave2 = schedule(() => {
      void loadCompendiumLibrary().catch(() => {});
      void loadCompendiumBrowsers().catch(() => {});
      void loadRulesGlossaryBrowser().catch(() => {});
    }, 650);
    const cancelWave3 = schedule(() => {
      void loadSpells().catch(() => {});
    }, 1150);

    return () => {
      cancelled = true;
      cancelWave1();
      cancelWave2();
      cancelWave3();
    };
  }, [storageReady]);

  useEffect(() => {
    if (!deletedToast) return;
    const timer = window.setTimeout(() => setDeletedToast(null), 8000);
    return () => window.clearTimeout(timer);
  }, [deletedToast]);

  useEffect(() => {
    if (!rollToast) return;
    const timer = window.setTimeout(() => setRollToast(null), 4500);
    return () => window.clearTimeout(timer);
  }, [rollToast]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setGlobalSearchOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Na versão web/PWA, tenta entrar em tela cheia automaticamente na primeira interação (no APK já é nativo imersivo)
  useEffect(() => {
    const isCapacitorNative = Boolean(
      (window as Window & { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor?.isNativePlatform?.()
    );
    if (isCapacitorNative) return;
    const docAny = document as Document & { webkitFullscreenElement?: Element | null };
    const elAny = document.documentElement as HTMLElement & {
      webkitRequestFullscreen?: (options?: FullscreenOptions) => Promise<void>;
    };
    const tryEnterFullscreen = () => {
      if (document.fullscreenElement || docAny.webkitFullscreenElement) return;
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen({ navigationUI: 'hide' }).catch(() => {
          document.documentElement.requestFullscreen?.().catch(() => {});
        });
      } else {
        elAny.webkitRequestFullscreen?.({ navigationUI: 'hide' })?.catch?.(() => {});
      }
    };
    document.addEventListener('pointerdown', tryEnterFullscreen, { once: true, passive: true });
    return () => {
      document.removeEventListener('pointerdown', tryEnterFullscreen);
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e: MediaQueryListEvent) => setSystemTheme(e.matches ? 'dark' : 'light');
    if (mq.addEventListener) {
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    }
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, []);

  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', isDark ? '#0F1115' : '#F4F3EF');
    }
  }, [theme]);

  useEffect(() => {
    try {
      if (themePref === 'system') {
        localStorage.removeItem(THEME_KEY);
      } else {
        localStorage.setItem(THEME_KEY, themePref);
      }
    } catch {
      // ignore
    }
  }, [themePref]);

  useEffect(() => {
    try {
      localStorage.setItem(PALETTE_KEY, palette);
    } catch {
      // ignore
    }
  }, [palette]);

  useEffect(() => {
    if (!paletteMenuOpen && !exportMenuOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (paletteMenuRef.current && !paletteMenuRef.current.contains(e.target as Node)) {
        setPaletteMenuOpen(false);
      }
      if (exportMenuRef.current && !exportMenuRef.current.contains(e.target as Node)) {
        setExportMenuOpen(false);
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [paletteMenuOpen, exportMenuOpen]);

  useEffect(() => {
    if (!storageReady) return;
    void saveCharactersToStorage(characters);
  }, [characters, storageReady]);

  useEffect(() => {
    if (!storageReady || !activeId) return;
    void saveActiveCharacterId(activeId);
  }, [activeId, storageReady]);

  const activeCharacter = characters.find((c) => c.id === activeId) ?? characters[0];

  const effectivePalette: ThemePalette =
    view === 'planner' && activeCharacter && isValidThemePalette(activeCharacter.sheetTheme)
      ? activeCharacter.sheetTheme
      : palette;

  useEffect(() => {
    applyThemePaletteVars(effectivePalette);
  }, [effectivePalette]);

  const handleUpdateActive = (updater: (c: Character) => Character) => {
    if (!activeCharacter) return;
    setCharacters((prev) =>
      prev.map((c) =>
        c.id === activeCharacter.id
          ? { ...updater(c), updatedAt: new Date().toISOString() }
          : c
      )
    );
  };

  const handleCreateCharacter = () => {
    const next: Character = {
      ...createEmptyDraftCharacter(),
      isDraft: true,
      wizardStep: 0,
    };
    setCharacters((prev) => [next, ...prev]);
    setActiveId(next.id);
    setView('wizard');
  };

  const handleDuplicateCharacter = (id: string) => {
    const source = characters.find((c) => c.id === id);
    if (!source) return;
    const copy: Character = {
      ...source,
      id: `char-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: `${source.name || 'Personagem'} (cópia)`,
      updatedAt: new Date().toISOString(),
    };
    setCharacters((prev) => [copy, ...prev]);
    setActiveId(copy.id);
  };

  const handleDeleteCharacter = (id: string) => {
    setCharacters((prev) => {
      const idx = prev.findIndex((c) => c.id === id);
      if (idx === -1) return prev;
      const target = prev[idx];
      const remaining = prev.filter((c) => c.id !== id);
      if (activeId === id) {
        setActiveId(remaining[0]?.id ?? '');
      }
      setDeletedToast({ character: target, index: idx });
      return remaining;
    });
  };

  const handleUndoDelete = () => {
    if (!deletedToast) return;
    const { character: restored, index } = deletedToast;
    setCharacters((prev) => {
      if (prev.some((c) => c.id === restored.id)) return prev;
      const next = [...prev];
      const insertAt = Math.max(0, Math.min(index, next.length));
      next.splice(insertAt, 0, restored);
      return next;
    });
    setActiveId(restored.id);
    setDeletedToast(null);
  };

  const handleImportCharacters = (
    imported: Character[],
    kind: 'character' | 'roster',
    settings?: AppBackupSettings
  ): { addedCount: number; updatedCount: number; activeIdToSet: string } => {
    let addedCount = 0;
    let updatedCount = 0;
    let activeIdToSet = '';

    const normalizedList = imported.map((item) => normalizeCharacter(item));
    activeIdToSet = normalizedList[0]?.id ?? '';

    setCharacters((prev) => {
      const nextMap = new Map<string, Character>();
      for (const c of prev) {
        nextMap.set(c.id, c);
      }

      for (const normChar of normalizedList) {
        if (nextMap.has(normChar.id)) {
          nextMap.set(normChar.id, normChar);
          updatedCount++;
        } else {
          nextMap.set(normChar.id, normChar);
          addedCount++;
        }
      }

      return Array.from(nextMap.values());
    });

    if (activeIdToSet) {
      setActiveId(activeIdToSet);
    }

    if (kind === 'roster' && settings) {
      if (
        settings.theme === 'system' ||
        settings.theme === 'light' ||
        settings.theme === 'dark'
      ) {
        setThemePref(settings.theme);
      }
      if (isValidThemePalette(settings.palette)) {
        setPalette(settings.palette);
      }
      if (Array.isArray(settings.compendiumSources)) {
        const valid = settings.compendiumSources.filter((id): id is SourceBookId =>
          ALL_SOURCE_IDS.includes(id as SourceBookId)
        );
        setCompendiumSources(Array.from(new Set<SourceBookId>(['phb-2024', ...valid])));
      }
      if (settings.accessibility) {
        setA11y({
          textScale:
            settings.accessibility.textScale === 'large' ||
            settings.accessibility.textScale === 'xlarge'
              ? settings.accessibility.textScale
              : 'normal',
          highContrast: Boolean(settings.accessibility.highContrast),
          reduceMotion: Boolean(settings.accessibility.reduceMotion),
          easyRead: Boolean(settings.accessibility.easyRead),
          colorBlindSafe: Boolean(settings.accessibility.colorBlindSafe),
        });
      }
    } else if (kind === 'character') {
      setView('planner');
    }

    return { addedCount, updatedCount, activeIdToSet };
  };

  const handleExportSingleJson = (id: string) => {
    const target = characters.find((c) => c.id === id);
    if (!target) return;
    const payload = buildCharacterBackup(target);
    const filename = `${slugifyFilename(target.name, 'personagem')}.json`;
    void downloadJsonBackup(payload, filename);
  };

  const handleExportFullBackup = () => {
    const payload = buildRosterBackup(characters, {
      theme: themePref,
      palette,
      activeCharacterId: activeId,
      accessibility: a11y,
      compendiumSources,
    });
    const dateTag = payload.exportedAt.slice(0, 10);
    setLastBackupAt(payload.exportedAt);
    void saveLastBackupTimestamp(payload.exportedAt);
    void downloadJsonBackup(payload, `forja2024-backup-${dateTag}.json`);
  };

  const formatBackupDate = (iso?: string | null): string => {
    if (!iso) return 'Nenhum backup ainda';
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return 'Data indisponível';
    return date.toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleBackupFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportFeedback(null);

    if (file.size === 0) {
      setImportFeedback({
        kind: 'err',
        text: 'O arquivo selecionado está vazio (0 bytes).',
      });
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const textStr = String(reader.result ?? '').trim();
        if (!textStr) {
          setImportFeedback({
            kind: 'err',
            text: 'O arquivo selecionado não contém texto válido.',
          });
          return;
        }
        const raw = JSON.parse(textStr);
        const validation = validateAndParseBackup(raw);
        if (!validation.ok) {
          setImportFeedback({ kind: 'err', text: validation.error });
          return;
        }
        const parsed = validation.result;
        const { addedCount, updatedCount } = handleImportCharacters(
          parsed.characters,
          parsed.kind,
          parsed.settings
        );

        const dateSuffix = parsed.exportedAt
          ? ` · exportado em ${formatBackupDate(parsed.exportedAt)}`
          : '';
        const totalCount = addedCount + updatedCount;
        const countSummary =
          parsed.kind === 'roster'
            ? `${totalCount} ${totalCount === 1 ? 'ficha' : 'fichas'}${
                updatedCount > 0 ? ` (${updatedCount} atualizada${updatedCount > 1 ? 's' : ''})` : ''
              }`
            : `Ficha '${parsed.characters[0]?.name || 'personagem'}'`;

        setImportFeedback({
          kind: 'ok',
          text:
            parsed.kind === 'roster'
              ? `Backup importado (${countSummary}, v${parsed.schemaVersion}${dateSuffix}).`
              : `${countSummary} ${updatedCount > 0 ? 'atualizada' : 'importada'} com sucesso (v${parsed.schemaVersion}${dateSuffix}).`,
        });
      } catch {
        setImportFeedback({
          kind: 'err',
          text: 'Não foi possível ler o arquivo JSON. O arquivo pode estar corrompido ou incompleto.',
        });
      }
    };
    reader.onerror = () => {
      setImportFeedback({
        kind: 'err',
        text: 'Falha ao abrir o arquivo no dispositivo. Tente novamente.',
      });
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleAddRoll = (entry: RollLogEntry) => {
    setRollLogs((prev) => [entry, ...prev].slice(0, 10));
    setRollToast(entry);
  };

  return (
    <ThemePaletteContext.Provider value={effectivePalette}>
    <div className="min-h-dvh w-full max-w-full overflow-x-clip relative forja-app-canvas bg-[#F4F3EF] dark:bg-[#0F1115] text-[#1C1917] dark:text-[#ECEEF2] flex flex-col">
      {/* Decoração vetorial integrada do tema ativo (sem interação e oculta na impressão) */}
      <ThemeBackdrop palette={effectivePalette} showCorners={view !== 'planner'} />
      {/* Conteúdo principal */}
      <div className="relative z-10 flex-1 flex flex-col min-w-0 w-full max-w-full">
        {/* Top Bar limpo (estende o fundo por baixo do relógio/notch em modo fullscreen) */}
        <header className="sticky top-0 z-50 forja-app-header backdrop-blur-sm border-b border-[#E2DED5] dark:border-[#232A37] pt-[env(safe-area-inset-top)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] no-print">
          <div className="w-full px-4 lg:px-6 h-13 sm:h-14 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setIconLightboxOpen(true)}
              title="Toque para ampliar o ícone do Forja 2024"
              aria-label="Ampliar ícone do Forja 2024"
              className="flex items-center gap-2 font-display text-2xl font-bold tracking-tight text-[#1C1917] dark:text-[#F8FAFC] whitespace-nowrap shrink-0 cursor-zoom-in"
            >
              <img
                src="./pwa-192x192.png"
                alt="Ícone do Forja 2024"
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg shadow-sm ring-1 ring-black/10 dark:ring-white/10"
              />
              <span>Forja 2024</span>
            </button>

            <nav
              className="hidden md:flex items-center gap-4 lg:gap-5 text-sm font-medium text-[#57534E] dark:text-[#94A3B8] overflow-x-auto no-scrollbar min-w-0"
              aria-label="Navegação principal"
            >
              {NAV_ITEMS.map((item) => {
                const targetView =
                  item.id === 'planner' && activeCharacter?.isDraft ? 'wizard' : item.id;
                const active =
                  view === targetView ||
                  (item.id === 'planner' && view === 'wizard' && !activeCharacter?.isDraft);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setView(targetView)}
                    onPointerEnter={() => prefetchView(targetView)}
                    onFocus={() => prefetchView(targetView)}
                    onTouchStart={() => prefetchView(targetView)}
                    className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                      active
                        ? 'text-[#7F1D1D] dark:text-[#F87171] border-[#7F1D1D] dark:border-[#DC4C46]'
                        : 'border-transparent hover:text-[#1C1917] dark:hover:text-white'
                    }`}
                  >
                    {item.id === 'planner' && activeCharacter?.isDraft
                      ? 'Continuar criação'
                      : item.label}
                  </button>
                );
              })}
            </nav>

            <div className="shrink-0 flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => setGlobalSearchOpen(true)}
                onPointerEnter={() => void loadSpells().catch(() => {})}
                onFocus={() => void loadSpells().catch(() => {})}
                onTouchStart={() => void loadSpells().catch(() => {})}
                title="Busca global (Ctrl+K)"
                aria-label="Busca global"
                className="theme-icon-btn p-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#94A3B8] hover:text-[#1C1917] dark:hover:text-white hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632] transition-colors cursor-pointer"
              >
                <Search className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setPaletteMenuOpen(false);
                  setExportMenuOpen(false);
                  setGalleryOpen(true);
                }}
                title="Galeria de artes"
                aria-label="Galeria de artes"
                className="theme-icon-btn p-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#94A3B8] hover:text-[#1C1917] dark:hover:text-white hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632] transition-colors cursor-pointer"
              >
                <Images className="w-4 h-4" />
              </button>
              <div ref={exportMenuRef} className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setPaletteMenuOpen(false);
                    setExportMenuOpen((o) => !o);
                  }}
                  title="Exportar ficha, PDF e backup"
                  aria-label="Exportar e backup"
                  aria-expanded={exportMenuOpen}
                  className="theme-icon-btn p-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#94A3B8] hover:text-[#1C1917] dark:hover:text-white hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632] transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                </button>
                {exportMenuOpen && (
                  <div className="absolute right-0 mt-2 w-72 max-h-[75vh] overflow-y-auto slim-scroll bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#2B3342] rounded-xl shadow-2xl p-2 z-50 space-y-2 text-xs">
                    {view === 'planner' && activeCharacter && (
                      <div className="space-y-1">
                        <div className="px-2 pt-1 text-[10px] font-bold uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
                          Ficha atual ({activeCharacter.name || 'Sem nome'})
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setPdfRequestId((n) => n + 1);
                            setExportMenuOpen(false);
                          }}
                          className="w-full px-2.5 py-2 rounded-lg flex items-center gap-2.5 text-left bg-[#7F1D1D] dark:bg-[#B8322E] text-white font-semibold hover:opacity-95 cursor-pointer"
                        >
                          <FileDown className="w-4 h-4 shrink-0" />
                          <span>Exportar PDF / Grimório</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            handleExportSingleJson(activeCharacter.id);
                            setExportMenuOpen(false);
                          }}
                          className="w-full px-2.5 py-2 rounded-lg flex items-center gap-2.5 text-left text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632] cursor-pointer"
                        >
                          <FileJson className="w-4 h-4 text-[#7F1D1D] dark:text-[#F87171] shrink-0" />
                          <span>Exportar esta ficha (JSON)</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setView('wizard');
                            setExportMenuOpen(false);
                          }}
                          className="w-full px-2.5 py-2 rounded-lg flex items-center gap-2.5 text-left text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632] cursor-pointer"
                        >
                          <SlidersHorizontal className="w-4 h-4 text-[#7F1D1D] dark:text-[#F87171] shrink-0" />
                          <span>Editar no assistente</span>
                        </button>
                        {(activeCharacter.levelUpHistory?.length ?? 0) > 0 && (
                          <button
                            type="button"
                            onClick={() => {
                              setUndoLevelUpRequestId((n) => n + 1);
                              setExportMenuOpen(false);
                            }}
                            className="w-full px-2.5 py-2 rounded-lg flex items-center gap-2.5 text-left text-[#B45309] dark:text-[#FBBF24] hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632] cursor-pointer"
                          >
                            <Undo2 className="w-4 h-4 shrink-0" />
                            <span>
                              Desfazer subida (Nv. {activeCharacter.levelUpHistory![0].fromLevel})
                            </span>
                          </button>
                        )}
                        <div className="border-t border-[#E5E2DA] dark:border-[#262D3B] my-1" />
                      </div>
                    )}

                    <div className="space-y-1">
                      <div className="px-2 pt-0.5 text-[10px] font-bold uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
                        Backup geral (elenco)
                      </div>
                      <button
                        type="button"
                        disabled={characters.length === 0}
                        onClick={() => {
                          handleExportFullBackup();
                          setExportMenuOpen(false);
                        }}
                        className="w-full px-2.5 py-2 rounded-lg flex items-center gap-2.5 text-left text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632] disabled:opacity-40 cursor-pointer"
                      >
                        <Database className="w-4 h-4 text-[#7F1D1D] dark:text-[#F87171] shrink-0" />
                        <span>Backup completo (JSON)</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => backupFileInputRef.current?.click()}
                        className="w-full px-2.5 py-2 rounded-lg flex items-center gap-2.5 text-left text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632] cursor-pointer"
                      >
                        <FileUp className="w-4 h-4 text-[#7F1D1D] dark:text-[#F87171] shrink-0" />
                        <span>Importar JSON (ficha / backup)</span>
                      </button>
                      <input
                        ref={backupFileInputRef}
                        type="file"
                        accept=".json,application/json,text/plain,application/octet-stream,*/*"
                        className="hidden"
                        onChange={handleBackupFileChange}
                      />
                    </div>

                    <div className="px-2 pt-1.5 pb-0.5 border-t border-[#E5E2DA] dark:border-[#262D3B] text-[10px] text-[#78716C] dark:text-[#94A3B8] space-y-0.5 tabular-nums">
                      <p>
                        Armazenamento: {storageEngine === 'indexeddb' ? 'IndexedDB' : 'localStorage'} · v{CURRENT_SCHEMA_VERSION}
                      </p>
                      <p>Último backup: {formatBackupDate(lastBackupAt)}</p>
                    </div>

                    {importFeedback && (
                      <p
                        className={`px-2 py-1.5 rounded-lg text-[11px] ${
                          importFeedback.kind === 'ok'
                            ? 'bg-emerald-500/10 text-[#15803D] dark:text-[#4ADE80]'
                            : 'bg-red-500/10 text-[#7F1D1D] dark:text-[#FCA5A5]'
                        }`}
                      >
                        {importFeedback.text}
                      </p>
                    )}
                  </div>
                )}
              </div>
              <div ref={paletteMenuRef} className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setExportMenuOpen(false);
                    setPaletteMenuOpen((o) => !o);
                  }}
                  title="Tema visual D&D"
                  aria-label="Escolher tema visual"
                  aria-expanded={paletteMenuOpen}
                  className="theme-icon-btn p-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#94A3B8] hover:text-[#1C1917] dark:hover:text-white hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632] transition-colors cursor-pointer"
                >
                  <Palette className="w-4 h-4" />
                </button>
                {paletteMenuOpen && (
                  <div className="absolute right-0 mt-2 w-72 max-h-[72vh] overflow-y-auto slim-scroll bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#2B3342] rounded-xl shadow-2xl p-2 z-50 space-y-2">
                    <div className="px-2 pt-1 text-[10px] font-bold uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
                      Tema do aplicativo (14 opções)
                    </div>

                    {view === 'planner' && activeCharacter && (
                      <div className="mx-1 p-2 rounded-lg border border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] space-y-1">
                        <label
                          htmlFor="active-sheet-theme-select"
                          className="block text-[10px] font-bold uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]"
                        >
                          Tema desta ficha
                        </label>
                        <select
                          id="active-sheet-theme-select"
                          value={
                            isValidThemePalette(activeCharacter.sheetTheme)
                              ? activeCharacter.sheetTheme
                              : ''
                          }
                          onChange={(e) => {
                            const next = e.target.value;
                            handleUpdateActive((c) => ({
                              ...c,
                              sheetTheme: isValidThemePalette(next) ? next : undefined,
                            }));
                          }}
                          className="w-full px-2 py-1.5 rounded-md border border-[#DCD7CD] dark:border-[#333D4F] bg-white dark:bg-[#161A22] text-xs font-medium text-[#1C1917] dark:text-[#F1F5F9] cursor-pointer"
                        >
                          <option value="">Seguir tema do app</option>
                          {THEME_PALETTES.map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.label}
                            </option>
                          ))}
                        </select>
                        <p className="text-[10px] text-[#78716C] dark:text-[#64748B] leading-snug">
                          Escolha um tema só para esta ficha (ou “Padrão Limpo”).
                        </p>
                      </div>
                    )}

                    <div className="space-y-2">
                      {THEME_GROUPS.map((group) => {
                        const groupItems = THEME_PALETTES.filter((p) => p.group === group);
                        if (groupItems.length === 0) return null;
                        return (
                          <div key={group} className="space-y-0.5">
                            <div className="px-2 py-0.5 text-[10px] font-semibold text-[#78716C] dark:text-[#64748B]">
                              {group}
                            </div>
                            {groupItems.map((p) => {
                              const active = palette === p.id;
                              return (
                                <button
                                  key={p.id}
                                  type="button"
                                  onClick={() => {
                                    setPalette(p.id);
                                    setPaletteMenuOpen(false);
                                  }}
                                  className={`w-full px-2 py-1.5 rounded-lg flex items-center gap-2.5 text-left transition-colors cursor-pointer ${
                                    active
                                      ? 'bg-[#EFEDE7] dark:bg-[#232A37] font-semibold text-[#1C1917] dark:text-white'
                                      : 'hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632] text-[#57534E] dark:text-[#CBD5E1]'
                                  }`}
                                >
                                  <span
                                    className="w-5 h-5 rounded-full shrink-0 ring-2 ring-black/10 dark:ring-white/15"
                                    style={{
                                      background: `linear-gradient(135deg, ${p.swatch} 50%, ${p.swatchSecondary} 50%)`,
                                    }}
                                  />
                                  <span className="min-w-0 flex-1">
                                    <span className="block text-xs leading-tight">{p.label}</span>
                                    <span className="block text-[10px] opacity-75 truncate">{p.desc}</span>
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        );
                      })}
                    </div>
                    <div className="pt-1 mt-1 border-t border-[#E5E2DA] dark:border-[#262D3B]">
                      <button
                        type="button"
                        onClick={() => setThemePref(theme === 'dark' ? 'light' : 'dark')}
                        className="w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2 text-xs text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632] cursor-pointer"
                      >
                        {theme === 'dark' ? (
                          <Sun className="w-3.5 h-3.5" />
                        ) : (
                          <Moon className="w-3.5 h-3.5" />
                        )}
                        {theme === 'dark' ? 'Modo claro' : 'Modo escuro'}
                      </button>
                      {themePref !== 'system' && (
                        <button
                          type="button"
                          onClick={() => setThemePref('system')}
                          className="w-full px-2.5 py-1 rounded-lg flex items-center justify-between text-[11px] text-[#57534E] dark:text-[#94A3B8] hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632] cursor-pointer"
                        >
                          <span>Seguir tema do sistema</span>
                          <span className="text-[10px] opacity-80">
                            ({systemTheme === 'dark' ? 'escuro' : 'claro'})
                          </span>
                        </button>
                      )}
                    </div>
                    <div className="pt-2 mt-1 border-t border-[#E5E2DA] dark:border-[#262D3B] space-y-1.5 px-1.5 pb-1">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
                        Acessibilidade
                      </div>
                      <div className="grid grid-cols-3 gap-1 text-[11px]">
                        {(
                          [
                            ['normal', 'A'],
                            ['large', 'A+'],
                            ['xlarge', 'A++'],
                          ] as const
                        ).map(([scale, label]) => (
                          <button
                            key={scale}
                            type="button"
                            onClick={() => setA11y((prev) => ({ ...prev, textScale: scale }))}
                            aria-pressed={a11y.textScale === scale}
                            className={`py-1 rounded-md font-bold cursor-pointer border ${
                              a11y.textScale === scale
                                ? 'bg-[#7F1D1D] dark:bg-[#B8322E] text-white border-[#7F1D1D] dark:border-[#DC4C46]'
                                : 'border-[#E5E2DA] dark:border-[#2B3342] text-[#57534E] dark:text-[#CBD5E1]'
                            }`}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                      <label className="flex items-center justify-between gap-2 text-xs text-[#1C1917] dark:text-[#E2E8F0] cursor-pointer py-0.5">
                        <span>Alto contraste</span>
                        <input
                          type="checkbox"
                          checked={a11y.highContrast}
                          onChange={(e) => setA11y((prev) => ({ ...prev, highContrast: e.target.checked }))}
                          className="accent-[#7F1D1D] dark:accent-[#DC4C46]"
                        />
                      </label>
                      <label className="flex items-center justify-between gap-2 text-xs text-[#1C1917] dark:text-[#E2E8F0] cursor-pointer py-0.5">
                        <span>Leitura fácil</span>
                        <input
                          type="checkbox"
                          checked={a11y.easyRead}
                          onChange={(e) => setA11y((prev) => ({ ...prev, easyRead: e.target.checked }))}
                          className="accent-[#7F1D1D] dark:accent-[#DC4C46]"
                        />
                      </label>
                      <label className="flex items-center justify-between gap-2 text-xs text-[#1C1917] dark:text-[#E2E8F0] cursor-pointer py-0.5">
                        <span>Reduzir movimento</span>
                        <input
                          type="checkbox"
                          checked={a11y.reduceMotion}
                          onChange={(e) => setA11y((prev) => ({ ...prev, reduceMotion: e.target.checked }))}
                          className="accent-[#7F1D1D] dark:accent-[#DC4C46]"
                        />
                      </label>
                      <label className="flex items-center justify-between gap-2 text-xs text-[#1C1917] dark:text-[#E2E8F0] cursor-pointer py-0.5">
                        <span>Realce foco/cores</span>
                        <input
                          type="checkbox"
                          checked={a11y.colorBlindSafe}
                          onChange={(e) => setA11y((prev) => ({ ...prev, colorBlindSafe: e.target.checked }))}
                          className="accent-[#7F1D1D] dark:accent-[#DC4C46]"
                        />
                      </label>
                    </div>
                  </div>
                )}
              </div>
              <PWAInstallButton />
            </div>
          </div>

          <nav
            className="md:hidden flex items-center gap-4 px-3.5 pr-5 py-2 border-t border-[#E5E2DA] dark:border-[#1D2330] overflow-x-auto no-scrollbar text-[12px] font-medium text-[#57534E] dark:text-[#94A3B8]"
            aria-label="Navegação móvel"
          >
            {NAV_ITEMS.map((item) => {
              const targetView =
                item.id === 'planner' && activeCharacter?.isDraft ? 'wizard' : item.id;
              const active =
                view === targetView ||
                (item.id === 'planner' && view === 'wizard' && !activeCharacter?.isDraft);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setView(targetView)}
                  onPointerEnter={() => prefetchView(targetView)}
                  onFocus={() => prefetchView(targetView)}
                  onTouchStart={() => prefetchView(targetView)}
                  className={`whitespace-nowrap shrink-0 py-0.5 border-b-2 cursor-pointer transition-colors ${
                    active
                      ? 'text-[#7F1D1D] dark:text-[#F87171] border-[#7F1D1D] dark:border-[#DC4C46] font-semibold'
                      : 'border-transparent'
                  }`}
                >
                  {item.id === 'planner'
                    ? activeCharacter?.isDraft
                      ? 'Criação'
                      : 'Ficha'
                    : item.label}
                </button>
              );
            })}
          </nav>
        </header>

        <main className="flex-1 w-full px-3.5 sm:px-4 lg:px-6 py-4">
          {storageReady &&
            activeCharacter?.isDraft &&
            view !== 'wizard' &&
            view !== 'roster' && (
              <div className="mb-3 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-900 dark:text-amber-200">
                <span>
                  Você está criando{' '}
                  <strong>{activeCharacter.name.trim() || 'um novo personagem'}</strong>. Ele
                  continua salvo em construção.
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setView('wizard')}
                    className="px-3 py-1 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white font-semibold hover:opacity-90 cursor-pointer"
                  >
                    Voltar à criação
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      handleDeleteCharacter(activeCharacter.id);
                      setView('roster');
                    }}
                    className="px-2.5 py-1 rounded-lg border border-amber-600/40 dark:border-amber-400/30 font-medium hover:bg-amber-500/15 cursor-pointer"
                  >
                    Excluir rascunho
                  </button>
                </div>
              </div>
            )}

          {!storageReady ? (
            <ViewFallback />
          ) : (
            <Suspense fallback={<ViewFallback />}>
              {view === 'wizard' && activeCharacter && (
                <NewCharacterWizard
                  key={`${activeCharacter.id}-${activeCharacter.isDraft ? 'create' : 'edit'}`}
                  character={activeCharacter}
                  mode={activeCharacter.isDraft ? 'create' : 'edit'}
                  onUpdateCharacter={handleUpdateActive}
                  onFinish={() => {
                    if (activeCharacter.isDraft) {
                      handleUpdateActive((c) => ({
                        ...c,
                        isDraft: false,
                        wizardStep: undefined,
                      }));
                    }
                    setView('planner');
                  }}
                  onCancel={() =>
                    setView(activeCharacter.isDraft ? 'roster' : 'planner')
                  }
                  onDiscard={
                    activeCharacter.isDraft
                      ? () => {
                          handleDeleteCharacter(activeCharacter.id);
                          setView('roster');
                        }
                      : undefined
                  }
                />
              )}

              {view === 'planner' && activeCharacter && (
                <PlannerWorkspace
                  key={activeCharacter.id}
                  character={activeCharacter}
                  theme={theme}
                  initialIssueId={initialIssueId}
                  onClearInitialIssue={() => setInitialIssueId(null)}
                  onToggleTheme={() => setThemePref(theme === 'dark' ? 'light' : 'dark')}
                  onUpdateCharacter={handleUpdateActive}
                  onRoll={handleAddRoll}
                  rollLogs={rollLogs}
                  onClearRolls={() => setRollLogs([])}
                  diceTrayOpen={diceTrayOpen}
                  onDiceTrayOpenChange={setDiceTrayOpen}
                  onExportJson={() => handleExportSingleJson(activeCharacter.id)}
                  onOpenEditWizard={() => setView('wizard')}
                  enabledSources={compendiumSources}
                  pdfRequestId={pdfRequestId}
                  undoLevelUpRequestId={undoLevelUpRequestId}
                />
              )}

              {view === 'roster' && (
                <RosterView
                  characters={characters}
                  activeCharacterId={activeCharacter?.id ?? ''}
                  migratedNotice={migratedNotice}
                  onOpenCharacter={(id, targetIssueId) => {
                    const target = characters.find((c) => c.id === id);
                    setActiveId(id);
                    setInitialIssueId(targetIssueId ?? null);
                    setView(target?.isDraft ? 'wizard' : 'planner');
                  }}
                  onCreateCharacter={handleCreateCharacter}
                  onDuplicateCharacter={handleDuplicateCharacter}
                  onDeleteCharacter={handleDeleteCharacter}
                  onExportCharacterJson={handleExportSingleJson}
                  onExportCharacterPdf={(id) => {
                    void loadSpells().catch(() => {});
                    setRosterPdfCharId(id);
                  }}
                  onPrefetchView={(v) => prefetchView(v)}
                />
              )}

              {(view === 'compendium' ||
                view === 'species' ||
                view === 'backgrounds' ||
                view === 'creatures') && (
                <CompendiumLibrary
                  initialClassId={activeCharacter?.classId}
                  activeTab={
                    view === 'species'
                      ? 'especies'
                      : view === 'backgrounds'
                        ? 'antecedentes'
                        : view === 'creatures'
                          ? 'criaturas'
                          : 'classes'
                  }
                  character={activeCharacter}
                  enabledSources={compendiumSources}
                  onChangeSources={setCompendiumSources}
                />
              )}

              {view === 'spells' && activeCharacter && (
                <SpellsBrowser
                  character={activeCharacter}
                  onUpdateCharacter={handleUpdateActive}
                  enabledSources={compendiumSources}
                  onChangeSources={setCompendiumSources}
                />
              )}

              {view === 'feats' && activeCharacter && (
                <FeatsBrowser
                  character={activeCharacter}
                  enabledSources={compendiumSources}
                  onChangeSources={setCompendiumSources}
                />
              )}

              {view === 'rules' && activeCharacter && (
                <RulesGlossaryBrowser
                  character={activeCharacter}
                  onUpdateCharacter={handleUpdateActive}
                />
              )}

              {!activeCharacter && view !== 'roster' && (
                <div className="bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl p-12 text-center space-y-4">
                  <h2 className="font-display text-3xl font-bold">Nenhum personagem ativo</h2>
                  <button
                    type="button"
                    onClick={handleCreateCharacter}
                    className="px-5 py-2.5 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-sm font-medium cursor-pointer"
                  >
                    Criar personagem
                  </button>
                </div>
              )}
            </Suspense>
          )}
        </main>
      </div>

      {rosterPdfCharId && (() => {
        const target = characters.find((c) => c.id === rosterPdfCharId);
        if (!target) return null;
        return (
          <Suspense fallback={null}>
            <PdfExportModal
              open={true}
              character={target}
              computed={computeCharacter(target)}
              onClose={() => setRosterPdfCharId(null)}
            />
          </Suspense>
        );
      })()}

      {deletedToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 no-print w-[calc(100vw-2rem)] max-w-md bg-[#1C1917] dark:bg-[#232A37] text-white border border-[#3B3632] dark:border-[#394356] rounded-xl px-4 py-3 shadow-xl flex items-center justify-between gap-3 text-xs"
        >
          <span className="truncate">
            <strong>{deletedToast.character.name.trim() || 'Personagem'}</strong> excluído.
          </span>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleUndoDelete}
              className="px-2.5 py-1 rounded-md bg-[#B8322E] hover:bg-[#9E2824] text-white font-semibold cursor-pointer"
            >
              Desfazer
            </button>
            <button
              type="button"
              onClick={() => setDeletedToast(null)}
              aria-label="Fechar aviso"
              className="text-white/70 hover:text-white cursor-pointer px-1"
            >
              ×
            </button>
          </div>
        </div>
      )}

      <GlobalSearchModal
        open={globalSearchOpen}
        onClose={() => setGlobalSearchOpen(false)}
        onNavigate={(targetView) => setView(targetView)}
      />

      {galleryOpen && (
        <Suspense fallback={null}>
          <GalleryModal open={galleryOpen} onClose={() => setGalleryOpen(false)} />
        </Suspense>
      )}

      <ImageLightbox
        open={iconLightboxOpen}
        src="./pwa-512x512.png"
        title="Forja 2024"
        subtitle="Ícone oficial do aplicativo"
        onClose={() => setIconLightboxOpen(false)}
      />

      {exitConfirmOpen && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center p-4 bg-black/70 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Confirmar saída do aplicativo"
          onClick={(e) => {
            if (e.target === e.currentTarget) setExitConfirmOpen(false);
          }}
        >
          <div className="w-full max-w-sm rounded-2xl border border-[#D8D3C8] dark:border-[#2B3342] bg-white dark:bg-[#161A22] shadow-2xl p-5 space-y-4">
            <div className="space-y-1">
              <h2 className="text-base font-bold text-[#1C1917] dark:text-[#F8FAFC]">
                Deseja fechar o Forja 2024?
              </h2>
              <p className="text-xs text-[#57534E] dark:text-[#94A3B8] leading-relaxed">
                Suas fichas e escolhas estão salvas offline neste aparelho.
              </p>
            </div>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setExitConfirmOpen(false)}
                className="px-4 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#EFEDE7] dark:hover:bg-[#1F2632] cursor-pointer"
              >
                Continuar no app
              </button>
              <button
                type="button"
                onClick={() => {
                  const closed = exitAppNative();
                  if (!closed) {
                    setExitConfirmOpen(false);
                  }
                }}
                className="px-4 py-2 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-semibold hover:bg-[#651717] dark:hover:bg-[#9E2824] cursor-pointer"
              >
                Fechar app
              </button>
            </div>
          </div>
        </div>
      )}

      <OfflineIndicator />

      {rollToast && view === 'planner' && !diceTrayOpen && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-[4.75rem] lg:bottom-5 left-1/2 -translate-x-1/2 z-40 no-print w-[calc(100vw-1.5rem)] max-w-sm"
        >
          <div className="bg-[#1C1917]/95 dark:bg-[#161A22]/95 text-white border border-[#3B3632] dark:border-[#394356] rounded-xl px-3.5 py-2.5 shadow-2xl backdrop-blur-sm space-y-2">
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setRollToast(null);
                  setDiceTrayOpen(true);
                }}
                className="min-w-0 flex-1 text-left cursor-pointer"
                title="Toque para abrir o histórico de rolagens"
              >
                <p className="text-xs font-semibold truncate text-white">{rollToast.label}</p>
                <p className="font-mono text-[11px] text-white/70 truncate">
                  {rollToast.detail ?? `${rollToast.formula} [${rollToast.rolls.join(', ')}]`}
                </p>
              </button>
              <div className="flex items-center gap-2 shrink-0">
                <span className="font-mono text-2xl font-bold text-[#FCA5A5] tabular-nums">
                  {rollToast.total}
                </span>
                <button
                  type="button"
                  onClick={() => setRollToast(null)}
                  aria-label="Fechar resultado"
                  className="text-white/60 hover:text-white cursor-pointer px-1 text-sm"
                >
                  ×
                </button>
              </div>
            </div>
            {rollToast.action && activeCharacter && (
              <div className="flex justify-end pt-1 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    const act = rollToast.action!;
                    handleUpdateActive((p) => ({
                      ...p,
                      activeToggles: {
                        ...(p.activeToggles ?? {}),
                        [act.toggleKey]: act.value,
                      },
                    }));
                    setRollToast(null);
                  }}
                  className="px-2.5 py-1 rounded-full bg-[#15803D] hover:bg-[#166534] text-white text-[11px] font-semibold cursor-pointer"
                >
                  {rollToast.action.label}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
    </ThemePaletteContext.Provider>
  );
}
