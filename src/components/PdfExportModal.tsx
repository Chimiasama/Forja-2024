import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Check, ChevronDown, Download, ExternalLink, FileText, Share2, X } from 'lucide-react';
import { Character, ComputedCharacter, Spell } from '../types/dnd2024';
import { loadSpells } from '../data/spellsLoader';
import {
  PDF_TEMPLATES,
  PdfPaperTheme,
  PdfTemplateId,
  SpellCardSize,
  buildGrimoireGroups,
  generateCharacterPdf,
  preloadPdfEngine,
} from '../utils/pdfSheetGenerator';
import { saveFileOffline } from '../utils/storage';
import { blobToBase64, getForjaNative, hasNativeFileBridge, parseBridgeResult } from '../utils/nativeBridge';
import { useBackHandler } from '../hooks/useBackButton';
import {
  THEME_PALETTES,
  THEME_PALETTE_MAP,
  type ThemePalette,
  isValidThemePalette,
} from '../data/themes';
import { computeCharacter } from '../rules/calculator';
import {
  getDisplayCharacter,
  getEffectivePlayLevel,
  isPlayingBelowPlannedLevel,
} from '../rules/levelProjection';

interface PdfExportModalProps {
  open: boolean;
  character: Character;
  computed: ComputedCharacter;
  onClose: () => void;
  onExported?: (message: string) => void;
}

export function PdfExportModal({
  open,
  character,
  computed,
  onClose,
  onExported,
}: PdfExportModalProps) {
  const [template, setTemplate] = useState<PdfTemplateId>('completa-grimorio');
  const [paperTheme, setPaperTheme] = useState<PdfPaperTheme>('classic');
  const [accentTheme, setAccentTheme] = useState<ThemePalette>(() =>
    isValidThemePalette(character.sheetTheme) ? character.sheetTheme : 'limpo'
  );
  const [includeGrimoire, setIncludeGrimoire] = useState(true);
  const [includeSpellCards, setIncludeSpellCards] = useState(false);
  const [includeSpellCardBacks, setIncludeSpellCardBacks] = useState(false);
  const [spellCardSize, setSpellCardSize] = useState<SpellCardSize>('mtg');
  const [includeLineageSpells, setIncludeLineageSpells] = useState(true);
  const [includeCombatReferencePage, setIncludeCombatReferencePage] = useState(false);
  const [includeBlankNotesPage, setIncludeBlankNotesPage] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [readyPdf, setReadyPdf] = useState<{
    filename: string;
    pageCount: number;
    blob: Blob;
    url: string;
  } | null>(null);
  const [downloadHint, setDownloadHint] = useState<string | null>(null);
  const [actionBusy, setActionBusy] = useState<'save' | 'share' | 'open' | null>(null);
  const [loadedSpells, setLoadedSpells] = useState<Spell[] | undefined>(undefined);
  const [exportLevelMode, setExportLevelMode] = useState<'play' | 'planned'>('play');
  useBackHandler(open, onClose);

  const hasPlannedAhead = isPlayingBelowPlannedLevel(character);
  const playLevel = getEffectivePlayLevel(character);
  const activeChar = useMemo(
    () =>
      hasPlannedAhead && exportLevelMode === 'play'
        ? getDisplayCharacter(character, loadedSpells)
        : character,
    [hasPlannedAhead, exportLevelMode, character, loadedSpells]
  );
  const activeComp = useMemo(
    () => (activeChar === character ? computed : computeCharacter(activeChar)),
    [activeChar, character, computed]
  );

  useEffect(() => {
    if (!open) {
      setErrorMsg(null);
      setReadyPdf((prev) => {
        if (prev) URL.revokeObjectURL(prev.url);
        return null;
      });
      return;
    }
    let cancelled = false;
    preloadPdfEngine();
    void loadSpells().then((list) => {
      if (!cancelled) setLoadedSpells(list);
    });
    setExportLevelMode('play');
    setIncludeGrimoire(computed.spellcasting.hasSpellcasting);
    setAccentTheme(isValidThemePalette(character.sheetTheme) ? character.sheetTheme : 'limpo');
    const hasCombatRefs =
      computed.weaponAttacks.some((atk) => atk.isMastered) ||
      computed.activeFeats.some((f) => f.category === 'Estilo de Luta');
    setIncludeCombatReferencePage(hasCombatRefs);
    return () => {
      cancelled = true;
    };
  }, [open, character.sheetTheme, computed.spellcasting.hasSpellcasting, computed.weaponAttacks, computed.activeFeats]);

  useEffect(() => {
    setReadyPdf((prev) => {
      if (prev) URL.revokeObjectURL(prev.url);
      return null;
    });
    setDownloadHint(null);
  }, [template, paperTheme, accentTheme, exportLevelMode, includeGrimoire, includeSpellCards, includeSpellCardBacks, spellCardSize, includeLineageSpells, includeCombatReferencePage, includeBlankNotesPage]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const grimoireGroups = useMemo(
    () => buildGrimoireGroups(activeChar, activeComp, includeLineageSpells, loadedSpells),
    [activeChar, activeComp, includeLineageSpells, loadedSpells]
  );
  const totalGrimoireSpells = useMemo(
    () => grimoireGroups.reduce((sum, g) => sum + g.spells.length, 0),
    [grimoireGroups]
  );

  // Estrutura resumida das páginas que serão geradas
  const pageOutline = useMemo(() => {
    const pages: string[] = [];
    const showGrim =
      template === 'grimorio-bolso' ||
      (includeGrimoire && activeComp.spellcasting.hasSpellcasting);

    if (template === 'ilustrada') {
      const hasCustom = accentTheme === 'elfico' || accentTheme === 'gelo';
      pages.push(
        hasCustom
          ? `Pág. 1 — Ficha ilustrada integrada (${THEME_PALETTE_MAP[accentTheme].label}): dados dentro dos quadros pintados, escudo de CA e perícias`
          : 'Pág. 1–2 — Tema ainda sem folha integrada própria: usa a edição Oficial D&D 2024 emoldurada na arte do tema'
      );
    } else if (template === 'oficial-2024') {
      pages.push('Pág. 1 — Atributos e perícias agrupadas, combate, armas/maestrias, treinamento e recursos');
      pages.push('Pág. 2 — Espaços de magia, lista compacta, sintonização, moedas, equipamento e notas');
    } else if (template === 'completa-grimorio') {
      pages.push('Pág. 1 — Atributos, Perícias Agrupadas, Salvaguardas & Combate');
      pages.push('Pág. 2+ — Vantagens, Características de Classe/Espécie & Talentos completos');
      pages.push('Pág. 3+ — Equipamento por recipiente, Carga, Moedas, Sintonização & História');
    } else if (template === 'tatica-pf2e') {
      pages.push('Pág. 1 — Combate Tático, Economia de Ações, Perícias (T/E) & Recursos de Classe');
      pages.push('Pág. 2+ — Características de Classe/Espécie & Talentos completos');
    }

    if (showGrim) {
      if (totalGrimoireSpells > 0) {
        const orderDesc = grimoireGroups
          .map((g) => `${g.circle === 0 ? 'Truques' : `${g.circle}º`} (${g.spells.length})`)
          .join(' → ');
        pages.push(`Grimório — Descrições completas em ordem alfabética: ${orderDesc}`);
      } else if (template === 'grimorio-bolso') {
        pages.push('Grimório — Capa de conjuração (nenhuma magia selecionada ainda)');
      }
    }

    if (includeSpellCards && computed.spellcasting.hasSpellcasting && totalGrimoireSpells > 0) {
      const perPage = spellCardSize === 'tarot' ? 4 : 9;
      const sizeLabel = spellCardSize === 'tarot' ? 'Tarô (70×120 mm)' : 'Magic/MTG (63×88 mm)';
      const cardPages = Math.ceil(totalGrimoireSpells / perPage);
      const totalSheets = includeSpellCardBacks ? cardPages * 2 : cardPages;
      pages.push(
        includeSpellCardBacks
          ? `Cartas de magia ${sizeLabel} — ${totalGrimoireSpells} cartas (${totalSheets} pág.: ${cardPages} frente + ${cardPages} verso espelhado)`
          : `Cartas de magia ${sizeLabel} — ${totalGrimoireSpells} cartas recortáveis (${cardPages} pág., ${perPage} por folha)`
      );
    }

    if (includeCombatReferencePage) {
      pages.push('Referência de Combate — Maestrias em Arma (resumo ativo + guia das 8) & Estilos de Luta');
    }

    if (includeBlankNotesPage) {
      pages.push('Folha pautada — Notas, NPCs & Diário de Sessão');
    }
    return pages;
  }, [
    template,
    includeGrimoire,
    includeSpellCards,
    includeSpellCardBacks,
    spellCardSize,
    includeCombatReferencePage,
    includeBlankNotesPage,
    activeComp.spellcasting.hasSpellcasting,
    grimoireGroups,
    totalGrimoireSpells,
  ]);

  const nativeBridgeActive = hasNativeFileBridge();
  const canShareFiles = useMemo(() => {
    if (nativeBridgeActive) return true;
    if (!readyPdf || typeof navigator === 'undefined' || typeof navigator.canShare !== 'function') {
      return false;
    }
    try {
      const file = new File([readyPdf.blob], readyPdf.filename, { type: 'application/pdf' });
      return Boolean(navigator.canShare({ files: [file] }));
    } catch {
      return false;
    }
  }, [readyPdf, nativeBridgeActive]);

  if (!open) return null;

  const selectedTemplate = PDF_TEMPLATES.find((tpl) => tpl.id === template) ?? PDF_TEMPLATES[0];

  const handleGenerate = async () => {
    setGenerating(true);
    setErrorMsg(null);
    setDownloadHint(null);
    try {
      const result = await generateCharacterPdf(
        activeChar,
        activeComp,
        {
          template,
          paperTheme,
          accentTheme,
          includeGrimoire,
          includeSpellCards,
          includeSpellCardBacks: includeSpellCards && includeSpellCardBacks,
          spellCardSize,
          includeCombatReferencePage,
          includeBlankNotesPage,
          includeLineageSpellsInGrimoire: includeLineageSpells,
        },
        { autoDownload: false }
      );
      const blobUrl = URL.createObjectURL(result.blob);
      setReadyPdf((prev) => {
        if (prev) URL.revokeObjectURL(prev.url);
        return {
          filename: result.filename,
          pageCount: result.pageCount,
          blob: result.blob,
          url: blobUrl,
        };
      });
      // No APK nativo, salva direto em Downloads; no navegador, tenta download automático
      try {
        const mode = await saveFileOffline(result.blob, result.filename);
        if (mode === 'saved-native') {
          setDownloadHint(`PDF salvo direto na pasta Downloads do celular (${result.filename})! Use "Abrir PDF" ou "Salvar / Compartilhar" abaixo.`);
        } else if (mode === 'download') {
          setDownloadHint('Download iniciado. Se não aparecer no seu aparelho, use "Baixar PDF", "Salvar / Compartilhar" ou "Abrir PDF" abaixo.');
        }
      } catch (saveErr) {
        const msg = saveErr instanceof Error ? saveErr.message : '';
        setDownloadHint(
          msg
            ? `PDF gerado, mas o salvamento automático falhou (${msg}). Tente "Salvar / Compartilhar" ou "Abrir PDF" abaixo.`
            : 'Toque em "Baixar PDF" ou "Salvar / Compartilhar" abaixo para concluir no seu aparelho.'
        );
      }
      onExported?.(`PDF pronto: ${result.filename} (${result.pageCount} pág.)`);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro desconhecido ao gerar o PDF.';
      setErrorMsg(`Não foi possível gerar o PDF: ${message}`);
    } finally {
      setGenerating(false);
    }
  };

  const handleDirectDownload = async () => {
    if (!readyPdf) return;
    setActionBusy('save');
    setErrorMsg(null);
    try {
      const mode = await saveFileOffline(readyPdf.blob, readyPdf.filename);
      if (mode === 'saved-native') {
        setDownloadHint(`Arquivo salvo na pasta Downloads do celular: ${readyPdf.filename}`);
      } else if (mode === 'share') {
        setDownloadHint('Menu de compartilhamento aberto para salvar o arquivo.');
      } else {
        setDownloadHint('Download iniciado pelo navegador. Se não aparecer na barra de notificações, use "Salvar / Compartilhar" ou "Abrir PDF".');
      }
    } catch (err) {
      const detail = err instanceof Error ? ` (${err.message})` : '';
      setErrorMsg(`Não foi possível salvar automaticamente${detail}. Use "Salvar / Compartilhar" ou "Abrir PDF".`);
    } finally {
      setActionBusy(null);
    }
  };

  const handleSharePdf = async () => {
    if (!readyPdf) return;
    setActionBusy('share');
    setErrorMsg(null);
    try {
      const native = getForjaNative();
      if (native && typeof native.shareFile === 'function') {
        const base64 = await blobToBase64(readyPdf.blob);
        const res = parseBridgeResult(native.shareFile(base64, readyPdf.filename, 'application/pdf'));
        if (!res.ok) {
          setErrorMsg(`Não foi possível compartilhar o PDF: ${res.value}`);
        } else {
          setDownloadHint('Menu nativo de compartilhamento aberto.');
        }
        return;
      }

      const file = new File([readyPdf.blob], readyPdf.filename, { type: 'application/pdf' });
      if (typeof navigator !== 'undefined' && navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: readyPdf.filename,
        });
      } else {
        setDownloadHint('Compartilhamento direto indisponível neste navegador. Use "Baixar PDF" ou "Abrir PDF".');
      }
    } catch (err) {
      if ((err as { name?: string })?.name !== 'AbortError') {
        setErrorMsg('Não foi possível abrir o menu de compartilhamento. Use "Baixar PDF" ou "Abrir PDF".');
      }
    } finally {
      setActionBusy(null);
    }
  };

  const handleOpenPdf = async () => {
    if (!readyPdf) return;
    setActionBusy('open');
    setErrorMsg(null);
    try {
      const native = getForjaNative();
      if (native && typeof native.openFile === 'function') {
        const base64 = await blobToBase64(readyPdf.blob);
        const res = parseBridgeResult(native.openFile(base64, readyPdf.filename, 'application/pdf'));
        if (!res.ok) {
          setErrorMsg(`Não foi possível abrir o PDF: ${res.value}`);
        } else {
          setDownloadHint('Abrindo no leitor de PDF do celular...');
        }
        return;
      }
    } catch (err) {
      const detail = err instanceof Error ? ` (${err.message})` : '';
      setErrorMsg(`Não foi possível abrir o PDF${detail}. Use "Salvar / Compartilhar" ou "Baixar PDF".`);
    } finally {
      setActionBusy(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-black/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Exportar ficha em PDF"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full sm:max-w-3xl max-h-[92vh] bg-white dark:bg-[#161A22] border border-[#D8D3C8] dark:border-[#2B3342] rounded-t-2xl sm:rounded-xl shadow-2xl flex flex-col overflow-hidden">
        {/* Cabeçalho */}
        <div className="px-5 py-4 border-b border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-[#7F1D1D]/10 dark:bg-[#DC4C46]/20 flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5 text-[#7F1D1D] dark:text-[#F87171]" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                Exportar Ficha em PDF
              </h2>
              <p className="text-xs text-[#57534E] dark:text-[#94A3B8] truncate">
                {activeChar.name || 'Personagem'} · Nível {activeChar.level}
                {hasPlannedAhead && exportLevelMode === 'play' ? ` (plan. ${character.level})` : ''} · Formato A4 pronto para celular ou impressão
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="p-2 rounded-lg text-[#57534E] dark:text-[#94A3B8] hover:bg-[#EFEDE7] dark:hover:bg-[#232A37] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        {hasPlannedAhead && (
          <div className="px-5 py-2.5 border-b border-[#E5E2DA] dark:border-[#262D3B] bg-[#FEF3C7]/55 dark:bg-[#2E2514] flex flex-wrap items-center justify-between gap-2 text-xs shrink-0">
            <span className="font-semibold text-[#78350F] dark:text-[#FDE68A]">
              Qual versão deseja exportar?
            </span>
            <div className="inline-flex rounded-lg border border-[#B45309]/35 bg-white/80 dark:bg-[#161A22] p-0.5 gap-0.5">
              <button
                type="button"
                onClick={() => setExportLevelMode('play')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer transition-colors ${
                  exportLevelMode === 'play'
                    ? 'bg-[#7F1D1D] text-white'
                    : 'text-[#57534E] dark:text-[#CBD5E1] hover:bg-[#FAF9F6] dark:hover:bg-[#232A37]'
                }`}
              >
                Nível em uso ({playLevel})
              </button>
              <button
                type="button"
                onClick={() => setExportLevelMode('planned')}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer transition-colors ${
                  exportLevelMode === 'planned'
                    ? 'bg-[#7F1D1D] text-white'
                    : 'text-[#57534E] dark:text-[#CBD5E1] hover:bg-[#FAF9F6] dark:hover:bg-[#232A37]'
                }`}
              >
                Planejado ({character.level})
              </button>
            </div>
          </div>
        )}

        {/* Corpo */}
        <div className="p-5 overflow-y-auto slim-scroll space-y-5 flex-1">
          {/* Escolha de Modelo Visual em Cards */}
          <div className="space-y-2.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
              1. Escolha o modelo visual de ficha
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PDF_TEMPLATES.map((tpl) => {
                const isSelected = tpl.id === template;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => setTemplate(tpl.id as PdfTemplateId)}
                    className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer space-y-1.5 relative ${
                      isSelected
                        ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#FAF5F5] dark:bg-[#2A191B] ring-1 ring-[#7F1D1D]/30 dark:ring-[#DC4C46]/30'
                        : 'border-[#E2DED5] dark:border-[#262D3B] bg-white dark:bg-[#12161D] hover:border-[#B9B2A4] dark:hover:border-[#3B4559]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="block text-sm font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                          {tpl.name}
                        </span>
                        <span className="block text-[11px] font-medium text-[#7F1D1D] dark:text-[#FCA5A5]">
                          {tpl.subtitle}
                        </span>
                      </div>
                      {isSelected ? (
                        <span className="w-5 h-5 rounded-full bg-[#7F1D1D] dark:bg-[#DC4C46] text-white flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5" />
                        </span>
                      ) : (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#EFEDE7] dark:bg-[#232A37] text-[#57534E] dark:text-[#94A3B8] shrink-0">
                          {tpl.pagesHint}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8] leading-relaxed line-clamp-2">
                      {tpl.description}
                    </p>
                    <div className="pt-1 flex items-center justify-between gap-2 text-[10px] font-mono text-[#78716C] dark:text-[#64748B]">
                      <span>Ref: {tpl.inspiredBy}</span>
                      {isSelected && <span className="font-bold text-[#7F1D1D] dark:text-[#F87171]">{tpl.pagesHint}</span>}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Opções de Estilo & Conteúdo */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
                2. Visual do papel & Tema
              </h3>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPaperTheme('classic')}
                  className={`p-2.5 rounded-lg border text-left cursor-pointer transition-colors ${
                    paperTheme === 'classic'
                      ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#FAF5F5] dark:bg-[#2A191B]'
                      : 'border-[#E2DED5] dark:border-[#262D3B]'
                  }`}
                >
                  <span className="block text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                    Branco Clássico
                  </span>
                  <span className="block text-[10px] text-[#57534E] dark:text-[#94A3B8]">
                    Ideal para imprimir
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaperTheme('parchment')}
                  className={`p-2.5 rounded-lg border text-left cursor-pointer transition-colors ${
                    paperTheme === 'parchment'
                      ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#FAF5F5] dark:bg-[#2A191B]'
                      : 'border-[#E2DED5] dark:border-[#262D3B]'
                  }`}
                >
                  <span className="block text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                    Pergaminho
                  </span>
                  <span className="block text-[10px] text-[#57534E] dark:text-[#94A3B8]">
                    Tom creme de livro
                  </span>
                </button>
              </div>

              <div className="pt-1 space-y-1.5">
                <label
                  htmlFor="pdf-accent-theme-select"
                  className="flex items-center justify-between text-[11px] font-semibold text-[#57534E] dark:text-[#94A3B8]"
                >
                  <span className="flex items-center gap-1.5">
                    <span
                      className="w-3 h-3 rounded-full ring-1 ring-black/15 dark:ring-white/20 shrink-0"
                      style={{ backgroundColor: THEME_PALETTE_MAP[accentTheme].swatch }}
                    />
                    Cor / tema do PDF
                  </span>
                  {character.sheetTheme && isValidThemePalette(character.sheetTheme) && accentTheme === character.sheetTheme && (
                    <span className="text-[10px] font-mono text-[#15803D] dark:text-[#4ADE80]">
                      ✓ Mesma cor da ficha
                    </span>
                  )}
                </label>
                <select
                  id="pdf-accent-theme-select"
                  value={accentTheme}
                  onChange={(e) => {
                    if (isValidThemePalette(e.target.value)) {
                      setAccentTheme(e.target.value);
                    }
                  }}
                  className="w-full px-2.5 py-2 rounded-lg border border-[#D8D3C8] dark:border-[#333D4F] bg-white dark:bg-[#12161D] text-xs font-semibold text-[#1C1917] dark:text-[#F1F5F9] focus:outline-none focus:ring-2 focus:ring-[#7F1D1D]/40 cursor-pointer"
                >
                  {THEME_PALETTES.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label} — {p.group}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
                3. Opções Rápidas
              </h3>
              <div className="space-y-2 text-xs text-[#1C1917] dark:text-[#E2E8F0]">
                {template !== 'grimorio-bolso' && (
                  <label className="flex items-center gap-2 cursor-pointer p-2 rounded-lg border border-[#E2DED5] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D]">
                    <input
                      type="checkbox"
                      checked={includeGrimoire && computed.spellcasting.hasSpellcasting}
                      disabled={!computed.spellcasting.hasSpellcasting}
                      onChange={(e) => setIncludeGrimoire(e.target.checked)}
                      className="w-4 h-4 accent-[#7F1D1D]"
                    />
                    <span className={!computed.spellcasting.hasSpellcasting ? 'opacity-50' : 'font-medium'}>
                      Incluir Grimório ({totalGrimoireSpells} magias)
                    </span>
                  </label>
                )}
                <label className="flex items-center gap-2 cursor-pointer p-2 rounded-lg border border-[#E2DED5] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D]">
                  <input
                    type="checkbox"
                    checked={includeCombatReferencePage}
                    onChange={(e) => setIncludeCombatReferencePage(e.target.checked)}
                    className="w-4 h-4 accent-[#7F1D1D]"
                  />
                  <span className="font-medium">Página de Maestrias & Estilos de Luta</span>
                </label>
              </div>
            </div>
          </div>

          {/* Acordeão de Opções Avançadas */}
          <details className="group border border-[#E2DED5] dark:border-[#262D3B] rounded-xl bg-[#FAF9F6] dark:bg-[#12161D] overflow-hidden">
            <summary className="p-3.5 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8] cursor-pointer select-none">
              <span>Personalizar extras (cartas de magia, folhas pautadas, etc.)</span>
              <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" />
            </summary>
            <div className="p-3.5 pt-2 border-t border-[#E2DED5] dark:border-[#262D3B] space-y-2.5 text-xs">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeLineageSpells}
                  onChange={(e) => setIncludeLineageSpells(e.target.checked)}
                  className="w-4 h-4 accent-[#7F1D1D]"
                />
                <span>Incluir magias de linhagem/espécie no Grimório</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeBlankNotesPage}
                  onChange={(e) => setIncludeBlankNotesPage(e.target.checked)}
                  className="w-4 h-4 accent-[#7F1D1D]"
                />
                <span>Adicionar folha pautada de notas / diário de sessão</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer pt-1 border-t border-[#E2DED5] dark:border-[#262D3B]">
                <input
                  type="checkbox"
                  checked={includeSpellCards && computed.spellcasting.hasSpellcasting}
                  disabled={!computed.spellcasting.hasSpellcasting || totalGrimoireSpells === 0}
                  onChange={(e) => setIncludeSpellCards(e.target.checked)}
                  className="w-4 h-4 accent-[#7F1D1D]"
                />
                <span className={!computed.spellcasting.hasSpellcasting || totalGrimoireSpells === 0 ? 'opacity-50' : ''}>
                  Gerar cartas de magia recortáveis ({totalGrimoireSpells} cartas)
                </span>
              </label>

              {includeSpellCards && computed.spellcasting.hasSpellcasting && totalGrimoireSpells > 0 && (
                <div className="pl-6 space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setSpellCardSize('mtg')}
                      className={`p-2 rounded-md border text-left cursor-pointer ${
                        spellCardSize === 'mtg'
                          ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#FAF5F5] dark:bg-[#2A191B]'
                          : 'border-[#E2DED5] dark:border-[#262D3B]'
                      }`}
                    >
                      <span className="block text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">Magic / MTG</span>
                      <span className="block text-[10px] text-[#57534E] dark:text-[#94A3B8]">63×88 mm · 9 por folha</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSpellCardSize('tarot')}
                      className={`p-2 rounded-md border text-left cursor-pointer ${
                        spellCardSize === 'tarot'
                          ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#FAF5F5] dark:bg-[#2A191B]'
                          : 'border-[#E2DED5] dark:border-[#262D3B]'
                      }`}
                    >
                      <span className="block text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">Tarô</span>
                      <span className="block text-[10px] text-[#57534E] dark:text-[#94A3B8]">70×120 mm · 4 por folha</span>
                    </button>
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeSpellCardBacks}
                      onChange={(e) => setIncludeSpellCardBacks(e.target.checked)}
                      className="w-4 h-4 accent-[#7F1D1D]"
                    />
                    <span>Gerar folha de verso espelhada (frente e verso)</span>
                  </label>
                </div>
              )}
            </div>
          </details>

          {/* Prévia da estrutura */}
          <div className="p-4 rounded-lg border border-[#E2DED5] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8] flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-[#7F1D1D] dark:text-[#F87171]" />
              Estrutura que será gerada no arquivo PDF ({pageOutline.length} seções/folhas)
            </h3>
            <ul className="space-y-1 text-xs text-[#1C1917] dark:text-[#E2E8F0]">
              {pageOutline.map((line, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="font-mono text-[10px] font-bold text-[#7F1D1D] dark:text-[#F87171] mt-0.5">
                    •
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
          {errorMsg && (
            <div
              role="alert"
              className="p-3.5 rounded-lg border border-red-300 dark:border-red-900/60 bg-red-50 dark:bg-red-950/40 text-xs text-red-800 dark:text-red-200"
            >
              {errorMsg}
            </div>
          )}

          {readyPdf && (
            <div className="p-3.5 rounded-lg border border-emerald-300 dark:border-emerald-800/70 bg-emerald-50/90 dark:bg-emerald-950/35 space-y-1">
              <p className="text-xs font-bold text-emerald-900 dark:text-emerald-200 flex items-center gap-1.5">
                <Check className="w-4 h-4 shrink-0" />
                PDF pronto ({readyPdf.pageCount} pág.)
              </p>
              <p className="text-[11px] font-mono text-emerald-800/90 dark:text-emerald-300/90 break-all">
                {readyPdf.filename}
              </p>
              <p className="text-[11px] text-emerald-900/80 dark:text-emerald-200/80">
                {downloadHint ?? 'Se o download automático não iniciou, use os botões fixos no rodapé abaixo.'}
              </p>
            </div>
          )}
        </div>

        {/* Rodapé fixo sempre visível (ações de geração ou download imediato sem rolar a tela) */}
        <div className="px-4 sm:px-5 py-3 border-t border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] flex flex-wrap items-center justify-between gap-2 shrink-0">
          {readyPdf ? (
            <>
              <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                <Check className="w-3.5 h-3.5" />
                Pronto ({readyPdf.pageCount} pág.)
              </span>
              <div className="flex flex-wrap items-center justify-end gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  disabled={actionBusy !== null}
                  onClick={handleDirectDownload}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 active:scale-[0.97] disabled:opacity-60 text-white text-xs font-semibold cursor-pointer transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  {actionBusy === 'save' ? 'Salvando...' : 'Baixar'}
                </button>
                {canShareFiles && (
                  <button
                    type="button"
                    disabled={actionBusy !== null}
                    onClick={handleSharePdf}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#7F1D1D] hover:bg-[#651717] active:scale-[0.97] disabled:opacity-60 text-white text-xs font-semibold cursor-pointer transition-all"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    {actionBusy === 'share' ? 'Abrindo...' : 'Compartilhar'}
                  </button>
                )}
                {nativeBridgeActive ? (
                  <button
                    type="button"
                    disabled={actionBusy !== null}
                    onClick={handleOpenPdf}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-emerald-400 dark:border-emerald-700 bg-white dark:bg-[#161A22] hover:bg-emerald-50 dark:hover:bg-emerald-950/50 active:scale-[0.97] disabled:opacity-60 text-emerald-900 dark:text-emerald-200 text-xs font-semibold cursor-pointer transition-all"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    {actionBusy === 'open' ? 'Abrindo...' : 'Abrir'}
                  </button>
                ) : (
                  <a
                    href={readyPdf.url}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-emerald-400 dark:border-emerald-700 bg-white dark:bg-[#161A22] hover:bg-emerald-50 dark:hover:bg-emerald-950/50 active:scale-[0.97] text-emerald-900 dark:text-emerald-200 text-xs font-semibold transition-all"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Abrir
                  </a>
                )}
              </div>
            </>
          ) : (
            <div className="flex items-center justify-end gap-2 w-full">
              <button
                type="button"
                onClick={onClose}
                className="px-3.5 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium text-[#1C1917] dark:text-[#E2E8F0] hover:bg-white dark:hover:bg-[#1C212C] cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                disabled={generating}
                onClick={handleGenerate}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-bold hover:bg-[#651717] dark:hover:bg-[#9E2824] disabled:opacity-50 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                {generating ? 'Gerando PDF...' : `Gerar PDF (${pageOutline.length} págs.)`}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
