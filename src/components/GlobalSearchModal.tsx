import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  PawPrint,
  ScrollText,
  Search,
  Shield,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { Spell } from '../types/dnd2024';
import { COMPENDIUM } from '../data';
import { loadSpells } from '../data/spellsLoader';
import { matchesSearch } from '../utils/search';

export type GlobalSearchTargetView = 'compendium' | 'spells' | 'feats' | 'rules';

interface SearchResultItem {
  id: string;
  group: string;
  title: string;
  subtitle: string;
  view: GlobalSearchTargetView;
}

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (view: GlobalSearchTargetView) => void;
}

const GROUP_ICONS: Record<string, typeof Search> = {
  Classes: Shield,
  Subclasses: Shield,
  Espécies: User,
  Antecedentes: User,
  Magias: BookOpen,
  Talentos: Sparkles,
  Criaturas: PawPrint,
  Condições: ScrollText,
  Regras: ScrollText,
};

export function GlobalSearchModal({ open, onClose, onNavigate }: GlobalSearchModalProps) {
  const [query, setQuery] = useState('');
  const [spells, setSpells] = useState<Spell[] | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    if (!spells) {
      void loadSpells().then((loaded) => setSpells(loaded));
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose, spells]);

  const results = useMemo<SearchResultItem[]>(() => {
    const q = query.trim();
    if (q.length < 2) return [];
    const items: SearchResultItem[] = [];

    for (const c of COMPENDIUM.classes) {
      if (matchesSearch(q, c.name, c.summary, c.aliases)) {
        items.push({
          id: `cls-${c.id}`,
          group: 'Classes',
          title: c.name,
          subtitle: `Dado d${c.hitDie} · ${c.summary}`,
          view: 'compendium',
        });
      }
      for (const sc of c.subclasses) {
        if (matchesSearch(q, sc.name, sc.summary)) {
          items.push({
            id: `sub-${c.id}-${sc.id}`,
            group: 'Subclasses',
            title: sc.name,
            subtitle: `${c.name} · ${sc.summary}`,
            view: 'compendium',
          });
        }
      }
    }

    for (const sp of COMPENDIUM.species) {
      if (matchesSearch(q, sp.name, sp.summary, ...sp.traits.map((t) => t.name))) {
        items.push({
          id: `sp-${sp.id}`,
          group: 'Espécies',
          title: sp.name,
          subtitle: sp.summary,
          view: 'compendium',
        });
      }
    }

    for (const bg of COMPENDIUM.backgrounds) {
      if (matchesSearch(q, bg.name, bg.summary, bg.toolProficiency)) {
        items.push({
          id: `bg-${bg.id}`,
          group: 'Antecedentes',
          title: bg.name,
          subtitle: bg.summary,
          view: 'compendium',
        });
      }
    }

    if (spells) {
      for (const s of spells) {
        if (matchesSearch(q, s.name, s.summary, s.aliases)) {
          items.push({
            id: `spell-${s.id}`,
            group: 'Magias',
            title: s.name,
            subtitle: `${s.level === 0 ? 'Truque' : `${s.level}º círculo`} · ${s.school} · ${s.summary}`,
            view: 'spells',
          });
        }
      }
    }

    for (const f of COMPENDIUM.feats) {
      if (matchesSearch(q, f.name, f.summary, f.aliases)) {
        items.push({
          id: `feat-${f.id}`,
          group: 'Talentos',
          title: f.name,
          subtitle: `${f.category} · ${f.summary}`,
          view: 'feats',
        });
      }
    }

    for (const cr of COMPENDIUM.creatures) {
      if (matchesSearch(q, cr.name, cr.creatureType)) {
        items.push({
          id: `cr-${cr.id}`,
          group: 'Criaturas',
          title: cr.name,
          subtitle: `${cr.size} · ${cr.creatureType} · ND ${cr.cr}`,
          view: 'compendium',
        });
      }
    }

    for (const cond of COMPENDIUM.conditions) {
      if (matchesSearch(q, cond.name, cond.summary)) {
        items.push({
          id: `cond-${cond.id}`,
          group: 'Condições',
          title: cond.name,
          subtitle: cond.summary,
          view: 'rules',
        });
      }
    }

    for (const entry of COMPENDIUM.glossary.entries) {
      if (matchesSearch(q, entry.term, entry.summary, entry.category)) {
        items.push({
          id: `gl-${entry.id}`,
          group: 'Regras',
          title: entry.term,
          subtitle: `${entry.category} · ${entry.summary}`,
          view: 'rules',
        });
      }
    }

    return items.slice(0, 35);
  }, [query, spells]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[8vh] sm:pt-[12vh] px-3 sm:px-4 bg-black/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Busca global no compêndio"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl bg-white dark:bg-[#161A22] border border-[#D8D3C8] dark:border-[#2B3342] rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[75vh]">
        <div className="px-4 py-3 border-b border-[#E5E2DA] dark:border-[#262D3B] flex items-center gap-3">
          <Search className="w-4 h-4 text-[#78716C] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar magia, talento, classe, criatura, condição ou regra..."
            className="flex-1 min-w-0 bg-transparent text-sm text-[#1C1917] dark:text-[#F1F5F9] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar busca"
            className="p-1 rounded-lg text-[#57534E] dark:text-[#94A3B8] hover:bg-[#EFEDE7] dark:hover:bg-[#232A37] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto slim-scroll flex-1 divide-y divide-[#EFEDE7] dark:divide-[#232A37]">
          {query.trim().length < 2 ? (
            <div className="p-8 text-center text-xs text-[#57534E] dark:text-[#94A3B8] space-y-1">
              <p>Digite pelo menos 2 letras para pesquisar em todo o livro offline.</p>
              <p className="text-[11px] opacity-75">
                Classes · Espécies · Antecedentes · Magias · Talentos · Criaturas · Condições · Regras
              </p>
            </div>
          ) : results.length === 0 ? (
            <div className="p-8 text-center text-xs text-[#57534E] dark:text-[#94A3B8]">
              Nenhum resultado encontrado para &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((item) => {
              const Icon = GROUP_ICONS[item.group] ?? Search;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onNavigate(item.view);
                    onClose();
                  }}
                  className="w-full px-4 py-2.5 flex items-start gap-3 text-left hover:bg-[#FAF9F6] dark:hover:bg-[#1C212C] transition-colors cursor-pointer"
                >
                  <Icon className="w-4 h-4 text-[#7F1D1D] dark:text-[#F87171] shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-[#1C1917] dark:text-[#F1F5F9] truncate">
                        {item.title}
                      </span>
                      <span className="text-[10px] font-medium text-[#78716C] dark:text-[#94A3B8] shrink-0">
                        {item.group}
                      </span>
                    </div>
                    <p className="text-xs text-[#57534E] dark:text-[#94A3B8] truncate mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2 border-t border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] flex items-center justify-between text-[11px] text-[#78716C] dark:text-[#94A3B8]">
          <span>100% offline{results.length > 0 ? ` · ${results.length} resultado(s)` : ''}</span>
          <span className="hidden sm:inline font-mono">Esc para fechar · Ctrl+K para abrir</span>
        </div>
      </div>
    </div>
  );
}
