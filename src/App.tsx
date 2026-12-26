import { useEffect, useState } from 'react';
import { Maximize2, Minimize2 } from 'lucide-react';
import { Character, RollLogEntry } from './types/dnd2024';
import { createBlankCharacter, createSeedCharacters, normalizeCharacter } from './rules/calculator';
import { RosterView } from './components/RosterView';
import { PlannerWorkspace } from './components/PlannerWorkspace';
import { NewCharacterWizard } from './components/NewCharacterWizard';
import { FeatsBrowser, SpellsBrowser } from './components/CompendiumBrowsers';
import { RulesGlossaryBrowser } from './components/RulesGlossaryBrowser';
import { CompendiumLibrary } from './components/CompendiumLibrary';
import { DiceTray } from './components/DiceTray';

type ViewId = 'roster' | 'wizard' | 'planner' | 'compendium' | 'spells' | 'feats' | 'rules';

const STORAGE_KEY = 'forja2024_characters_v1';
const THEME_KEY = 'forja2024_theme_v1';

function loadInitialCharacters(): Character[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((c) => normalizeCharacter(c as Character));
      }
    }
  } catch {
    // Fallback silencioso
  }
  return createSeedCharacters();
}

const NAV_ITEMS: { id: ViewId; label: string }[] = [
  { id: 'roster', label: 'Início' },
  { id: 'planner', label: 'Ficha / Níveis' },
  { id: 'compendium', label: 'Classes' },
  { id: 'spells', label: 'Magias' },
  { id: 'feats', label: 'Talentos' },
  { id: 'rules', label: 'Regras' },
];

export default function App() {
  const [characters, setCharacters] = useState<Character[]>(loadInitialCharacters);
  const [activeId, setActiveId] = useState<string>(() => loadInitialCharacters()[0]?.id ?? '');
  const [view, setView] = useState<ViewId>('roster');
  const [rollLogs, setRollLogs] = useState<RollLogEntry[]>([]);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // default dark (Pathbuilder 2e style)
    }
    return 'dark';
  });

  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const handleToggleFullscreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    } else {
      document.documentElement.requestFullscreen?.().catch(() => {});
    }
  };

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(characters));
    } catch {
      // ignore
    }
  }, [characters]);

  const activeCharacter = characters.find((c) => c.id === activeId) ?? characters[0];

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
    const next = createBlankCharacter();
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
      const remaining = prev.filter((c) => c.id !== id);
      if (activeId === id) {
        setActiveId(remaining[0]?.id ?? '');
      }
      return remaining;
    });
  };

  const handleImportJson = (imported: Character) => {
    const normalized = normalizeCharacter(imported);
    setCharacters((prev) => [normalized, ...prev]);
    setActiveId(normalized.id);
    setView('planner');
  };

  const handleExportActiveJson = () => {
    if (!activeCharacter) return;
    const blob = new Blob([JSON.stringify(activeCharacter, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const safeName = (activeCharacter.name || 'personagem-dnd2024')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    a.href = url;
    a.download = `${safeName || 'personagem'}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleAddRoll = (entry: RollLogEntry) => {
    setRollLogs((prev) => [entry, ...prev].slice(0, 25));
  };

  return (
    <div className="min-h-screen bg-[#F4F3EF] dark:bg-[#0F1115] text-[#1C1917] dark:text-[#ECEEF2] flex flex-col">
      {/* Top Bar — 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-[#F4F3EF]/95 dark:bg-[#0F1115]/95 backdrop-blur-sm border-b border-[#E2DED5] dark:border-[#232A37] no-print">
        <div className="w-full px-4 lg:px-6 h-14 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setView('roster')}
            className="font-display text-2xl font-bold tracking-tight text-[#1C1917] dark:text-[#F8FAFC] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Forja 2024
          </button>

          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E] dark:text-[#94A3B8]"
            aria-label="Navegação principal"
          >
            {NAV_ITEMS.map((item) => {
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setView(item.id)}
                  className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                    active
                      ? 'text-[#7F1D1D] dark:text-[#F87171] border-[#7F1D1D] dark:border-[#DC4C46]'
                      : 'border-transparent hover:text-[#1C1917] dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="shrink-0 flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggleFullscreen}
              title={isFullscreen ? 'Sair da tela cheia' : 'Tela cheia'}
              aria-label={isFullscreen ? 'Sair da tela cheia' : 'Tela cheia'}
              className="p-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#94A3B8] hover:text-[#1C1917] dark:hover:text-white hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632] transition-colors cursor-pointer"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              type="button"
              disabled={!activeCharacter}
              onClick={handleExportActiveJson}
              className="px-4 py-1.5 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-medium hover:bg-[#651717] dark:hover:bg-[#9E2824] transition-colors disabled:opacity-40 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Exportar JSON
            </button>
          </div>
        </div>

        <nav
          className="md:hidden flex items-center gap-5 px-5 py-2 border-t border-[#E5E2DA] dark:border-[#1D2330] overflow-x-auto text-xs font-medium text-[#57534E] dark:text-[#94A3B8]"
          aria-label="Navegação móvel"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setView(item.id)}
              className={`whitespace-nowrap shrink-0 cursor-pointer ${
                view === item.id ? 'text-[#7F1D1D] dark:text-[#F87171] font-semibold' : ''
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="flex-1 w-full px-4 lg:px-6 py-4">
        {view === 'wizard' && activeCharacter && (
          <NewCharacterWizard
            character={activeCharacter}
            onUpdateCharacter={handleUpdateActive}
            onFinish={() => setView('planner')}
            onCancel={() => setView('roster')}
          />
        )}

        {view === 'planner' && activeCharacter && (
          <PlannerWorkspace
            character={activeCharacter}
            theme={theme}
            onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            onUpdateCharacter={handleUpdateActive}
            onRoll={handleAddRoll}
          />
        )}

        {view === 'roster' && (
          <RosterView
            characters={characters}
            activeCharacterId={activeCharacter?.id ?? ''}
            onOpenCharacter={(id) => {
              setActiveId(id);
              setView('planner');
            }}
            onCreateCharacter={handleCreateCharacter}
            onDuplicateCharacter={handleDuplicateCharacter}
            onDeleteCharacter={handleDeleteCharacter}
            onImportJson={handleImportJson}
          />
        )}

        {view === 'compendium' && (
          <CompendiumLibrary initialClassId={activeCharacter?.classId} />
        )}

        {view === 'spells' && activeCharacter && (
          <SpellsBrowser
            character={activeCharacter}
            onUpdateCharacter={handleUpdateActive}
          />
        )}

        {view === 'feats' && activeCharacter && (
          <FeatsBrowser character={activeCharacter} />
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
      </main>

      <footer className="border-t border-[#E2DED5] dark:border-[#232A37] no-print">
        <div className="w-full px-4 lg:px-6 py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#57534E] dark:text-[#64748B]">
          <span>Forja 2024 · Planejador e ficha automatizada D&amp;D 2024</span>
          <span>Dados salvos localmente</span>
        </div>
      </footer>

      {view === 'planner' && (
        <DiceTray
          logs={rollLogs}
          onAddRoll={handleAddRoll}
          onClearLogs={() => setRollLogs([])}
        />
      )}
    </div>
  );
}
