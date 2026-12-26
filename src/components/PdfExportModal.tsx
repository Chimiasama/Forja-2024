import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Check, Download, FileText, Printer, X } from 'lucide-react';
import { Character, ComputedCharacter } from '../types/dnd2024';
import {
  PDF_TEMPLATES,
  PdfPaperTheme,
  PdfTemplateId,
  buildGrimoireGroups,
  generateCharacterPdf,
} from '../utils/pdfSheetGenerator';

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
  const [includeGrimoire, setIncludeGrimoire] = useState(true);
  const [includeSpellCards, setIncludeSpellCards] = useState(false);
  const [includeLineageSpells, setIncludeLineageSpells] = useState(true);
  const [includeBlankNotesPage, setIncludeBlankNotesPage] = useState(false);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    if (!open) return;
    setIncludeGrimoire(computed.spellcasting.hasSpellcasting);
  }, [open, computed.spellcasting.hasSpellcasting]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const grimoireGroups = useMemo(
    () => buildGrimoireGroups(character, computed, includeLineageSpells),
    [character, computed, includeLineageSpells]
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
      (includeGrimoire && computed.spellcasting.hasSpellcasting);

    if (template === 'oficial-2024') {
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
      const cardPages = Math.ceil(totalGrimoireSpells / 8);
      pages.push(
        `Cartões de magia — ${totalGrimoireSpells} cartões recortáveis (${cardPages} pág., 8 por folha)`
      );
    }

    if (includeBlankNotesPage) {
      pages.push('Folha pautada — Notas, NPCs & Diário de Sessão');
    }
    return pages;
  }, [
    template,
    includeGrimoire,
    includeSpellCards,
    includeBlankNotesPage,
    computed.spellcasting.hasSpellcasting,
    grimoireGroups,
    totalGrimoireSpells,
  ]);

  if (!open) return null;

  const handleDownload = async () => {
    setGenerating(true);
    try {
      const result = await generateCharacterPdf(character, computed, {
        template,
        paperTheme,
        includeGrimoire,
        includeSpellCards,
        includeBlankNotesPage,
        includeLineageSpellsInGrimoire: includeLineageSpells,
      });
      onExported?.(`PDF salvo: ${result.filename} (${result.pageCount} pág.)`);
      onClose();
    } finally {
      setGenerating(false);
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
                {character.name || 'Personagem'} · Nível {character.level} · Formato A4 pronto para celular ou impressão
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

        {/* Corpo */}
        <div className="p-5 overflow-y-auto slim-scroll space-y-5 flex-1">
          {/* Escolha de Modelo */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
              1. Escolha o modelo de ficha
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {PDF_TEMPLATES.map((tpl) => {
                const selected = template === tpl.id;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => setTemplate(tpl.id)}
                    className={`p-3.5 rounded-lg border text-left transition-colors cursor-pointer flex flex-col gap-1.5 ${
                      selected
                        ? 'border-[#7F1D1D] dark:border-[#DC4C46] bg-[#FAF5F5] dark:bg-[#2A191B]'
                        : 'border-[#E2DED5] dark:border-[#262D3B] hover:border-[#C9C3B6] dark:hover:border-[#3B4559]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="block text-sm font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                          {tpl.name}
                        </span>
                        <span className="block text-[11px] text-[#7F1D1D] dark:text-[#FCA5A5] font-medium">
                          {tpl.subtitle} · {tpl.pagesHint}
                        </span>
                      </div>
                      {selected && (
                        <Check className="w-4 h-4 text-[#7F1D1D] dark:text-[#F87171] shrink-0 mt-0.5" />
                      )}
                    </div>
                    <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8] leading-relaxed">
                      {tpl.description}
                    </p>
                    <span className="text-[10px] font-mono text-[#78716C] dark:text-[#64748B]">
                      Referência: {tpl.inspiredBy}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Opções de Estilo & Conteúdo */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
                2. Visual do papel
              </h3>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPaperTheme('classic')}
                  className={`p-2.5 rounded-lg border text-left cursor-pointer ${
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
                  className={`p-2.5 rounded-lg border text-left cursor-pointer ${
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
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
                3. Extras do PDF
              </h3>
              <div className="space-y-1.5 text-xs text-[#1C1917] dark:text-[#E2E8F0]">
                {template !== 'grimorio-bolso' && (
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeGrimoire && computed.spellcasting.hasSpellcasting}
                      disabled={!computed.spellcasting.hasSpellcasting}
                      onChange={(e) => setIncludeGrimoire(e.target.checked)}
                      className="w-4 h-4 accent-[#7F1D1D]"
                    />
                    <span className={!computed.spellcasting.hasSpellcasting ? 'opacity-50' : ''}>
                      Incluir Grimório completo ({totalGrimoireSpells} magias)
                    </span>
                  </label>
                )}
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeLineageSpells}
                    onChange={(e) => setIncludeLineageSpells(e.target.checked)}
                    className="w-4 h-4 accent-[#7F1D1D]"
                  />
                  <span>Incluir magias de linhagem no Grimório</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeSpellCards && computed.spellcasting.hasSpellcasting}
                    disabled={!computed.spellcasting.hasSpellcasting || totalGrimoireSpells === 0}
                    onChange={(e) => setIncludeSpellCards(e.target.checked)}
                    className="w-4 h-4 accent-[#7F1D1D]"
                  />
                  <span
                    className={
                      !computed.spellcasting.hasSpellcasting || totalGrimoireSpells === 0
                        ? 'opacity-50'
                        : ''
                    }
                  >
                    Adicionar cartões de magia recortáveis (8/pág.)
                  </span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeBlankNotesPage}
                    onChange={(e) => setIncludeBlankNotesPage(e.target.checked)}
                    className="w-4 h-4 accent-[#7F1D1D]"
                  />
                  <span>Adicionar folha pautada de notas / diário</span>
                </label>
              </div>
            </div>
          </div>

          {/* Prévia da estrutura */}
          <div className="p-4 rounded-lg border border-[#E2DED5] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8] flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-[#7F1D1D] dark:text-[#F87171]" />
              Estrutura que será gerada no arquivo PDF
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
        </div>

        {/* Rodapé */}
        <div className="px-5 py-3.5 border-t border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] flex flex-wrap items-center justify-between gap-2 shrink-0">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium text-[#1C1917] dark:text-[#E2E8F0] hover:bg-white dark:hover:bg-[#1C212C] cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            Imprimir tela
          </button>

          <div className="flex items-center gap-2">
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
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-bold hover:bg-[#651717] dark:hover:bg-[#9E2824] disabled:opacity-50 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              {generating ? 'Gerando PDF...' : 'Baixar PDF'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
