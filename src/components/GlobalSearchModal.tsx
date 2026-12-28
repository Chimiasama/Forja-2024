import { useEffect, useMemo, useRef, useState } from 'react';
import { useBackHandler } from '../hooks/useBackButton';
import {
  Backpack,
  BookOpen,
  PawPrint,
  ScrollText,
  Search,
  Shield,
  Sparkles,
  Swords,
  User,
  X,
} from 'lucide-react';
import { Spell } from '../types/dnd2024';
import { COMPENDIUM } from '../data';
import { loadSpells } from '../data/spellsLoader';
import { WEAPON_MASTERY_DESCRIPTIONS } from '../rules/calculator';
import { matchesSearch } from '../utils/search';

export type GlobalSearchTargetView =
  | 'compendium'
  | 'species'
  | 'backgrounds'
  | 'creatures'
  | 'spells'
  | 'feats'
  | 'rules';

type FilterChipId = 'all' | 'magias' | 'talentos' | 'classes' | 'itens' | 'regras' | 'criaturas';

interface SearchResultItem {
  id: string;
  group: string;
  chip: Exclude<FilterChipId, 'all'>;
  title: string;
  subtitle: string;
  view: GlobalSearchTargetView;
  detail?: string;
}

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (view: GlobalSearchTargetView) => void;
}

const FILTER_CHIPS: { id: FilterChipId; label: string }[] = [
  { id: 'all', label: 'Tudo' },
  { id: 'magias', label: 'Magias' },
  { id: 'talentos', label: 'Talentos' },
  { id: 'classes', label: 'Classes & Origens' },
  { id: 'itens', label: 'Itens & Armas' },
  { id: 'regras', label: 'Regras' },
  { id: 'criaturas', label: 'Criaturas' },
];

const GROUP_ICONS: Record<string, typeof Search> = {
  Classes: Shield,
  Subclasses: Shield,
  Espécies: User,
  Antecedentes: User,
  Magias: BookOpen,
  Talentos: Sparkles,
  Armas: Swords,
  Armaduras: Shield,
  Equipamentos: Backpack,
  Maestrias: Swords,
  Criaturas: PawPrint,
  Condições: ScrollText,
  Regras: ScrollText,
};

export function GlobalSearchModal({ open, onClose, onNavigate }: GlobalSearchModalProps) {
  const [query, setQuery] = useState('');
  const [chip, setChip] = useState<FilterChipId>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [previewItem, setPreviewItem] = useState<SearchResultItem | null>(null);
  const [spells, setSpells] = useState<Spell[] | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  useBackHandler(open, onClose);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setChip('all');
    setActiveIndex(0);
    setPreviewItem(null);
    if (!spells) {
      void loadSpells().then((loaded) => setSpells(loaded));
    }
  }, [open, spells]);

  const results = useMemo<SearchResultItem[]>(() => {
    const q = query.trim();
    if (q.length < 2) return [];
    const items: SearchResultItem[] = [];

    if (chip === 'all' || chip === 'classes') {
      for (const c of COMPENDIUM.classes) {
        if (matchesSearch(q, c.name, c.summary, c.aliases)) {
          items.push({
            id: `cls-${c.id}`,
            group: 'Classes',
            chip: 'classes',
            title: c.name,
            subtitle: `Dado d${c.hitDie} · ${c.summary}`,
            view: 'compendium',
            detail: c.summary,
          });
        }
        for (const sc of c.subclasses) {
          if (matchesSearch(q, sc.name, sc.summary)) {
            items.push({
              id: `sub-${c.id}-${sc.id}`,
              group: 'Subclasses',
              chip: 'classes',
              title: sc.name,
              subtitle: `${c.name} · ${sc.summary}`,
              view: 'compendium',
              detail: sc.summary,
            });
          }
        }
      }

      for (const sp of COMPENDIUM.species) {
        if (matchesSearch(q, sp.name, sp.summary, ...sp.traits.map((t) => t.name))) {
          items.push({
            id: `sp-${sp.id}`,
            group: 'Espécies',
            chip: 'classes',
            title: sp.name,
            subtitle: sp.summary,
            view: 'species',
            detail: sp.traits.map((t) => `${t.name}: ${t.description}`).join('\n'),
          });
        }
      }

      for (const bg of COMPENDIUM.backgrounds) {
        if (matchesSearch(q, bg.name, bg.summary, bg.toolProficiency)) {
          items.push({
            id: `bg-${bg.id}`,
            group: 'Antecedentes',
            chip: 'classes',
            title: bg.name,
            subtitle: bg.summary,
            view: 'backgrounds',
            detail: `${bg.summary}\nFerramenta: ${bg.toolProficiency}`,
          });
        }
      }
    }

    if ((chip === 'all' || chip === 'magias') && spells) {
      for (const s of spells) {
        if (matchesSearch(q, s.name, s.summary, s.school, s.castingTime, s.aliases)) {
          items.push({
            id: `spell-${s.id}`,
            group: 'Magias',
            chip: 'magias',
            title: s.name,
            subtitle: `${s.level === 0 ? 'Truque' : `${s.level}º círculo`} · ${s.school} · ${s.castingTime}`,
            view: 'spells',
            detail: `${s.summary}\nAlcance: ${s.range} · Duração: ${s.duration}${s.concentration ? ' (Concentração)' : ''}${s.ritual ? ' · Ritual' : ''}`,
          });
        }
      }
    }

    if (chip === 'all' || chip === 'talentos') {
      for (const f of COMPENDIUM.feats) {
        if (matchesSearch(q, f.name, f.summary, f.aliases)) {
          items.push({
            id: `feat-${f.id}`,
            group: 'Talentos',
            chip: 'talentos',
            title: f.name,
            subtitle: `${f.category} · ${f.summary}`,
            view: 'feats',
            detail: [f.summary, ...f.benefits.map((b) => `• ${b}`)].join('\n'),
          });
        }
      }
    }

    if (chip === 'all' || chip === 'itens') {
      for (const w of COMPENDIUM.weapons) {
        if (matchesSearch(q, w.name, w.category, w.mastery, w.damageType, ...w.properties)) {
          items.push({
            id: `wp-${w.id}`,
            group: 'Armas',
            chip: 'itens',
            title: w.name,
            subtitle: `${w.damageDice} ${w.damageType} · ${w.category} · Maestria: ${w.mastery}`,
            view: 'rules',
            detail: `Propriedades: ${w.properties.join(', ') || '—'}\nMaestria (${w.mastery}): ${WEAPON_MASTERY_DESCRIPTIONS[w.mastery] ?? ''}`,
          });
        }
      }

      for (const a of COMPENDIUM.armors) {
        if (matchesSearch(q, a.name, a.category)) {
          items.push({
            id: `arm-${a.id}`,
            group: 'Armaduras',
            chip: 'itens',
            title: a.name,
            subtitle: `${a.category} · CA ${a.baseAc}${a.addDex ? (a.dexCap !== undefined ? ` + DES (máx. +${a.dexCap})` : ' + DES') : ''}`,
            view: 'rules',
            detail: `${a.stealthDisadvantage ? 'Desvantagem em Furtividade · ' : ''}${a.minStrength ? `Requer FOR ${a.minStrength}` : 'Sem requisito de Força'}`,
          });
        }
      }

      for (const g of COMPENDIUM.gearCatalog) {
        if (matchesSearch(q, g.name, g.category)) {
          items.push({
            id: `gear-${g.id}`,
            group: 'Equipamentos',
            chip: 'itens',
            title: g.name,
            subtitle: `${g.category} · ${g.costGp} PO · ${g.weightKg} kg`,
            view: 'rules',
            detail: `${g.category} — Custo: ${g.costGp} PO · Peso: ${g.weightKg} kg`,
          });
        }
      }
    }

    if (chip === 'all' || chip === 'criaturas') {
      for (const cr of COMPENDIUM.creatures) {
        if (matchesSearch(q, cr.name, cr.creatureType)) {
          items.push({
            id: `cr-${cr.id}`,
            group: 'Criaturas',
            chip: 'criaturas',
            title: cr.name,
            subtitle: `${cr.size} · ${cr.creatureType} · ND ${cr.cr}`,
            view: 'creatures',
            detail: `${cr.size} · ${cr.creatureType} · ND ${cr.cr} · CA ${cr.ac} · PV ${cr.hp}`,
          });
        }
      }
    }

    if (chip === 'all' || chip === 'regras') {
      for (const [name, desc] of Object.entries(WEAPON_MASTERY_DESCRIPTIONS)) {
        if (matchesSearch(q, name, desc)) {
          items.push({
            id: `mastery-${name}`,
            group: 'Maestrias',
            chip: 'regras',
            title: `Maestria: ${name}`,
            subtitle: desc,
            view: 'rules',
            detail: desc,
          });
        }
      }

      for (const cond of COMPENDIUM.conditions) {
        if (matchesSearch(q, cond.name, cond.summary)) {
          items.push({
            id: `cond-${cond.id}`,
            group: 'Condições',
            chip: 'regras',
            title: cond.name,
            subtitle: cond.summary,
            view: 'rules',
            detail: [cond.summary, ...(cond.bullets ?? []).map((b) => `• ${b}`)].join('\n'),
          });
        }
      }

      for (const entry of COMPENDIUM.glossary.entries) {
        if (matchesSearch(q, entry.term, entry.summary, entry.category)) {
          items.push({
            id: `gl-${entry.id}`,
            group: 'Regras',
            chip: 'regras',
            title: entry.term,
            subtitle: `${entry.category} · ${entry.summary}`,
            view: 'rules',
            detail: entry.summary,
          });
        }
      }
    }

    return items.slice(0, 40);
  }, [query, chip, spells]);

  useEffect(() => {
    setActiveIndex(0);
    setPreviewItem(null);
  }, [query, chip]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown' && results.length > 0) {
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % results.length);
      } else if (e.key === 'ArrowUp' && results.length > 0) {
        e.preventDefault();
        setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
      } else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault();
        const item = results[activeIndex];
        if (previewItem?.id === item.id) {
          onNavigate(item.view);
          onClose();
        } else {
          setPreviewItem(item);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose, onNavigate, results, activeIndex, previewItem]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[6vh] sm:pt-[10vh] px-3 sm:px-4 bg-black/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Busca global no compêndio"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl bg-white dark:bg-[#161A22] border border-[#D8D3C8] dark:border-[#2B3342] rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        <div className="px-4 py-3 border-b border-[#E5E2DA] dark:border-[#262D3B] flex items-center gap-3">
          <Search className="w-4 h-4 text-[#78716C] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar magia, talento, arma, item, classe, condição ou regra..."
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

        {/* Filtros rápidos por categoria */}
        <div className="px-3 py-2 border-b border-[#EFEDE7] dark:border-[#232A37] bg-[#FAF9F6] dark:bg-[#12161D] flex items-center gap-1.5 overflow-x-auto slim-scroll">
          {FILTER_CHIPS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setChip(c.id)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap cursor-pointer transition-colors ${
                chip === c.id
                  ? 'bg-[#7F1D1D] dark:bg-[#B8322E] text-white'
                  : 'bg-white dark:bg-[#1A1F29] border border-[#E5E2DA] dark:border-[#2B3342] text-[#57534E] dark:text-[#CBD5E1] hover:border-[#9B2C2C]'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="overflow-y-auto slim-scroll flex-1 divide-y divide-[#EFEDE7] dark:divide-[#232A37]">
          {query.trim().length < 2 ? (
            <div className="p-8 text-center text-xs text-[#57534E] dark:text-[#94A3B8] space-y-1">
              <p>Digite pelo menos 2 letras para pesquisar em todo o livro offline.</p>
              <p className="text-[11px] opacity-75">
                Classes · Espécies · Antecedentes · Magias · Talentos · Armas · Itens · Maestrias · Criaturas · Regras
              </p>
            </div>
          ) : results.length === 0 ? (
            <div className="p-8 text-center text-xs text-[#57534E] dark:text-[#94A3B8]">
              Nenhum resultado encontrado para &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((item, idx) => {
              const Icon = GROUP_ICONS[item.group] ?? Search;
              const isSelected = idx === activeIndex;
              const isPreview = previewItem?.id === item.id;
              return (
                <div
                  key={item.id}
                  className={isSelected ? 'bg-[#FAF5F5] dark:bg-[#231B1E]' : ''}
                >
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => {
                      if (isPreview) {
                        onNavigate(item.view);
                        onClose();
                      } else {
                        setPreviewItem(item);
                        setActiveIndex(idx);
                      }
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
                  {isPreview && (
                    <div className="px-4 pb-3 pt-1 pl-11 space-y-2 text-xs text-[#57534E] dark:text-[#CBD5E1] bg-[#FAF9F6]/70 dark:bg-[#12161D]/60">
                      <p className="whitespace-pre-line leading-relaxed">{item.detail ?? item.subtitle}</p>
                      <button
                        type="button"
                        onClick={() => {
                          onNavigate(item.view);
                          onClose();
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-[11px] font-semibold cursor-pointer"
                      >
                        Abrir na seção {item.group}
                      </button>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        <div className="px-4 py-2 border-t border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] flex items-center justify-between text-[11px] text-[#78716C] dark:text-[#94A3B8]">
          <span>100% offline{results.length > 0 ? ` · ${results.length} resultado(s)` : ''}</span>
          <span className="hidden sm:inline font-mono">↑↓ navegar · Enter prévia/abrir · Esc fechar</span>
        </div>
      </div>
    </div>
  );
}
