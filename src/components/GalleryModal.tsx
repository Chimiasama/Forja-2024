import { useEffect, useMemo, useState } from 'react';
import { Images, Search, X, ZoomIn } from 'lucide-react';
import { COMPENDIUM } from '../data';
import { THEME_PALETTES } from '../data/themes';
import { CLASS_PORTRAITS } from '../utils/classPortraits';
import { SUBCLASS_ART } from '../utils/subclassArt';
import { SPECIES_PORTRAITS } from '../utils/speciesPortraits';
import { BACKGROUND_ART } from '../utils/backgroundArt';
import { CREATURE_ART } from '../utils/creatureArt';
import { SCHOOL_ART } from '../utils/schoolArt';
import { THEME_SKINS } from '../utils/themeSkins';
import { matchesSearch } from '../utils/search';
import { useBackHandler } from '../hooks/useBackButton';
import { ImageLightbox } from './ImageLightbox';
import { StyledSelect } from './StyledSelect';

export type GalleryCategory =
  | 'todas'
  | 'classes'
  | 'subclasses'
  | 'especies'
  | 'antecedentes'
  | 'criaturas'
  | 'escolas'
  | 'temas';

interface GalleryItem {
  id: string;
  src: string;
  category: Exclude<GalleryCategory, 'todas'>;
  categoryLabel: string;
  title: string;
  subtitle: string;
  classId?: string;
  aspect: 'portrait' | 'landscape' | 'square';
}

const CATEGORY_TABS: { id: GalleryCategory; label: string }[] = [
  { id: 'todas', label: 'Todas' },
  { id: 'classes', label: 'Classes' },
  { id: 'subclasses', label: 'Subclasses' },
  { id: 'especies', label: 'Espécies' },
  { id: 'antecedentes', label: 'Antecedentes' },
  { id: 'criaturas', label: 'Criaturas' },
  { id: 'escolas', label: 'Escolas' },
  { id: 'temas', label: 'Temas' },
];

interface GalleryModalProps {
  open: boolean;
  onClose: () => void;
}

export function GalleryModal({ open, onClose }: GalleryModalProps) {
  const [category, setCategory] = useState<GalleryCategory>('todas');
  const [classFilter, setClassFilter] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  useBackHandler(open && !lightboxItem, onClose);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !lightboxItem) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, lightboxItem, onClose]);

  const allItems = useMemo<GalleryItem[]>(() => {
    const items: GalleryItem[] = [];

    // Classes
    for (const cls of COMPENDIUM.classes) {
      const src = CLASS_PORTRAITS[cls.id];
      if (!src) continue;
      items.push({
        id: `cls-${cls.id}`,
        src,
        category: 'classes',
        categoryLabel: 'Classe',
        title: cls.name,
        subtitle: `Classe · d${cls.hitDie}${cls.source ? ` · ${cls.source}` : ''}`,
        classId: cls.id,
        aspect: 'portrait',
      });
    }

    // Subclasses
    for (const cls of COMPENDIUM.classes) {
      for (const sc of cls.subclasses) {
        const src = SUBCLASS_ART[sc.id];
        if (!src) continue;
        items.push({
          id: `sc-${sc.id}`,
          src,
          category: 'subclasses',
          categoryLabel: 'Subclasse',
          title: sc.name,
          subtitle: `Subclasse de ${cls.name}${sc.source ? ` · ${sc.source}` : ''}`,
          classId: cls.id,
          aspect: 'portrait',
        });
      }
    }

    // Espécies
    for (const sp of COMPENDIUM.species) {
      const src = SPECIES_PORTRAITS[sp.id];
      if (!src) continue;
      items.push({
        id: `sp-${sp.id}`,
        src,
        category: 'especies',
        categoryLabel: 'Espécie',
        title: sp.name,
        subtitle: `Espécie · ${sp.creatureType}${sp.source ? ` · ${sp.source}` : ''}`,
        aspect: 'portrait',
      });
    }

    // Antecedentes
    for (const bg of COMPENDIUM.backgrounds) {
      const src = BACKGROUND_ART[bg.id];
      if (!src) continue;
      items.push({
        id: `bg-${bg.id}`,
        src,
        category: 'antecedentes',
        categoryLabel: 'Antecedente',
        title: bg.name,
        subtitle: `Antecedente${bg.source ? ` · ${bg.source}` : ''}`,
        aspect: 'landscape',
      });
    }

    // Criaturas
    for (const cr of COMPENDIUM.creatures) {
      const src = CREATURE_ART[cr.id];
      if (!src) continue;
      items.push({
        id: `cr-${cr.id}`,
        src,
        category: 'criaturas',
        categoryLabel: 'Criatura',
        title: cr.name,
        subtitle: `Criatura · ${cr.creatureType} · ND ${cr.cr}`,
        aspect: 'square',
      });
    }

    // Escolas de Magia
    for (const [school, src] of Object.entries(SCHOOL_ART)) {
      if (!src) continue;
      items.push({
        id: `sch-${school}`,
        src,
        category: 'escolas',
        categoryLabel: 'Escola de Magia',
        title: school,
        subtitle: 'Escola de Magia · D&D 2024',
        aspect: 'square',
      });
    }

    // Temas Visuais
    for (const meta of THEME_PALETTES) {
      const skin = THEME_SKINS[meta.id];
      if (!skin?.pageBg) continue;
      items.push({
        id: `thm-${meta.id}`,
        src: skin.pageBg,
        category: 'temas',
        categoryLabel: 'Tema',
        title: meta.label,
        subtitle: `Tema (${meta.group}) · ${meta.desc}`,
        aspect: 'portrait',
      });
    }

    return items;
  }, []);

  const counts = useMemo(() => {
    const map: Record<GalleryCategory, number> = {
      todas: allItems.length,
      classes: 0,
      subclasses: 0,
      especies: 0,
      antecedentes: 0,
      criaturas: 0,
      escolas: 0,
      temas: 0,
    };
    for (const item of allItems) {
      map[item.category] += 1;
    }
    return map;
  }, [allItems]);

  const filteredItems = useMemo(() => {
    const q = query.trim();
    return allItems.filter((item) => {
      if (category !== 'todas' && item.category !== category) return false;
      if (classFilter !== 'all') {
        if (item.classId !== classFilter) return false;
      }
      if (q && !matchesSearch(q, item.title, item.subtitle, item.categoryLabel)) {
        return false;
      }
      return true;
    });
  }, [allItems, category, classFilter, query]);

  if (!open) return null;

  const showClassFilter = category === 'todas' || category === 'classes' || category === 'subclasses';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-black/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Galeria de artes do Forja 2024"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full sm:max-w-6xl h-[92vh] sm:h-[88vh] bg-white dark:bg-[#161A22] border border-[#D8D3C8] dark:border-[#2B3342] rounded-t-2xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Cabeçalho */}
        <div className="px-4 sm:px-5 py-3.5 border-b border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-[#7F1D1D]/10 dark:bg-[#DC4C46]/20 flex items-center justify-center shrink-0">
              <Images className="w-5 h-5 text-[#7F1D1D] dark:text-[#F87171]" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-2xl font-bold text-[#1C1917] dark:text-[#F8FAFC] leading-none">
                Galeria de Artes
              </h2>
              <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8] mt-0.5 tabular-nums">
                {filteredItems.length} de {allItems.length} ilustrações · toque em qualquer imagem para ampliar
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar galeria"
            className="p-2 rounded-lg text-[#57534E] dark:text-[#94A3B8] hover:bg-[#EFEDE7] dark:hover:bg-[#232A37] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Barra de Filtros */}
        <div className="px-4 sm:px-5 py-3 border-b border-[#E5E2DA] dark:border-[#262D3B] space-y-2.5 shrink-0 bg-white dark:bg-[#161A22]">
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar por classe, subclasse, espécie, antecedente, criatura..."
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-xs sm:text-sm"
              />
            </div>
            {showClassFilter && (
              <StyledSelect
                value={classFilter}
                onChange={setClassFilter}
                ariaLabel="Filtrar por classe"
                compact
                className="sm:w-56 shrink-0"
                options={[
                  { value: 'all', label: 'Todas as classes' },
                  ...COMPENDIUM.classes.map((c) => ({
                    value: c.id,
                    label: c.name,
                  })),
                ]}
              />
            )}
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {CATEGORY_TABS.map((tab) => {
              const count = counts[tab.id];
              if (tab.id !== 'todas' && count === 0) return null;
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setCategory(tab.id);
                    if (tab.id !== 'todas' && tab.id !== 'classes' && tab.id !== 'subclasses') {
                      setClassFilter('all');
                    }
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                    active
                      ? 'bg-[#7F1D1D] dark:bg-[#B8322E] text-white border-[#7F1D1D] dark:border-[#DC4C46]'
                      : 'bg-[#FAF9F6] dark:bg-[#12161D] border-[#E2DED5] dark:border-[#262D3B] text-[#57534E] dark:text-[#CBD5E1] hover:border-[#B9B2A4]'
                  }`}
                >
                  {tab.label} <span className="font-mono text-[10px] opacity-80">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Grade de Imagens */}
        <div className="flex-1 overflow-y-auto slim-scroll p-4 sm:p-5">
          {filteredItems.length === 0 ? (
            <div className="py-16 text-center text-sm text-[#57534E] dark:text-[#94A3B8]">
              Nenhuma ilustração encontrada para esse filtro.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {filteredItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="group rounded-xl border border-[#E2DED5] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] overflow-hidden text-left hover:border-[#7F1D1D] dark:hover:border-[#DC4C46] transition-all cursor-pointer flex flex-col"
                >
                  <div
                    className={`relative w-full overflow-hidden bg-[#161A22]/10 dark:bg-black/30 ${
                      item.aspect === 'landscape'
                        ? 'aspect-[4/3]'
                        : item.aspect === 'square'
                          ? 'aspect-square'
                          : 'aspect-[3/4]'
                    }`}
                  >
                    <img
                      src={item.src}
                      alt={`${item.categoryLabel}: ${item.title}`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/65 text-white text-[9px] font-bold uppercase tracking-wider">
                      {item.categoryLabel}
                    </span>
                    <span className="absolute bottom-1.5 right-1.5 p-1 rounded-md bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <div className="p-2.5 min-w-0 space-y-0.5">
                    <span className="block text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9] truncate">
                      {item.title}
                    </span>
                    <span className="block text-[10px] text-[#57534E] dark:text-[#94A3B8] truncate">
                      {item.subtitle}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <ImageLightbox
        open={Boolean(lightboxItem)}
        src={lightboxItem?.src}
        title={lightboxItem?.title ?? ''}
        subtitle={lightboxItem?.subtitle}
        onClose={() => setLightboxItem(null)}
      />
    </div>
  );
}
