import { Character, ComputedCharacter } from '../types/dnd2024';
import { loadSpells } from '../data/spellsLoader';
import { saveFileOffline } from './storage';
import {
  CONTENT_W,
  FOOTER_Y,
  MARGIN,
  PAGE_W,
  PdfExportOptions,
  applyPaintedPageFraming,
  getPagePaintMode,
  getPalette,
  getSafeBottom,
  paintPageBackground,
  pdfSafe,
} from './pdf/palette';
import { loadSchoolArtDataUrls } from './schoolArt';
import {
  buildGrimoireGroups,
  loadGrimoireCoverDataUrl,
  renderGrimoirePages,
  renderSpellCardsPages,
} from './pdf/grimoirePages';
import {
  drawAbilityWithGroupedSkillsColumn,
  drawCombatStrip,
  drawCompactFeaturesBox,
  drawDeathSavesBox,
  drawSpellSlotsPanel,
  drawSpellcastingHeaderBar,
  drawTopBanner,
  drawTrainingBox,
  drawWeaponsTable,
} from './pdf/templates/shared';
import { renderOfficial2024Sheet } from './pdf/templates/oficial2024';
import {
  renderBlankNotesPage,
  renderCombatReferencePage,
  renderFeaturesAndFeatsPages,
  renderInventoryAndLorePage,
} from './pdf/templates/completa';
import { renderTacticalPf2eSheet } from './pdf/templates/taticaPf2e';
import {
  hasIntegratedSheetLayout,
  renderIntegratedIllustratedSheet,
} from './pdf/templates/ilustrada';

export {
  PDF_TEMPLATES,
  pdfSafe,
  type PdfExportOptions,
  type PdfPaperTheme,
  type PdfTemplateId,
  type PdfTemplateMeta,
  type SpellCardSize,
} from './pdf/palette';

export { buildGrimoireGroups, type GrimoireGroup } from './pdf/grimoirePages';

import { getThemeSkin } from './themeSkins';
import type { ThemePalette } from '../data/themes';

const pdfBgCache = new Map<string, string>();

async function fetchAsDataUrl(url?: string): Promise<string | undefined> {
  if (!url) return undefined;
  const cached = pdfBgCache.get(url);
  if (cached) return cached;
  try {
    const res = await fetch(url);
    if (!res.ok) return undefined;
    const blob = await res.blob();
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(blob);
    });
    pdfBgCache.set(url, dataUrl);
    return dataUrl;
  } catch {
    return undefined;
  }
}

const pdfShieldCache = new Map<string, string>();

async function fetchAsPngDataUrl(url?: string): Promise<string | undefined> {
  if (!url) return undefined;
  if (typeof document === 'undefined' || typeof Image === 'undefined') return undefined;
  const cached = pdfShieldCache.get(url);
  if (cached) return cached;
  try {
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const img = new Image();
      let settled = false;
      const timer = window.setTimeout(() => {
        if (!settled) {
          settled = true;
          reject(new Error('AC shield load timeout'));
        }
      }, 2500);
      img.onload = () => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        try {
          const maxDim = 240;
          const scale = Math.min(1, maxDim / Math.max(img.naturalWidth || maxDim, img.naturalHeight || maxDim));
          const cw = Math.max(1, Math.round((img.naturalWidth || maxDim) * scale));
          const ch = Math.max(1, Math.round((img.naturalHeight || maxDim) * scale));
          const canvas = document.createElement('canvas');
          canvas.width = cw;
          canvas.height = ch;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            reject(new Error('Canvas unavailable'));
            return;
          }
          ctx.clearRect(0, 0, cw, ch);
          ctx.drawImage(img, 0, 0, cw, ch);
          resolve(canvas.toDataURL('image/png'));
        } catch (err) {
          reject(err);
        }
      };
      img.onerror = () => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        reject(new Error('AC shield load failed'));
      };
      img.src = url;
    });
    pdfShieldCache.set(url, dataUrl);
    return dataUrl;
  } catch {
    return undefined;
  }
}

async function loadThemePdfBackgrounds(
  accentTheme?: ThemePalette
): Promise<{ sheet?: string; grimoire?: string; integrated?: string; acShield?: string }> {
  if (!accentTheme) return {};
  const skin = getThemeSkin(accentTheme);
  if (!skin) return {};
  const [sheet, grimoire, integrated, acShield] = await Promise.all([
    fetchAsDataUrl(skin.pdfBgA4),
    fetchAsDataUrl(skin.pdfGrimoireBgA4),
    fetchAsDataUrl(skin.pdfSheetIntegrated),
    fetchAsPngDataUrl(skin.acShield),
  ]);
  return { sheet, grimoire, integrated, acShield };
}

export function preloadPdfEngine(): void {
  void import('jspdf');
  void loadSpells();
}

export async function generateCharacterPdf(
  character: Character,
  computed: ComputedCharacter,
  options: PdfExportOptions,
  runtimeOptions?: { autoDownload?: boolean }
): Promise<{ filename: string; pageCount: number; blob: Blob }> {
  const [{ jsPDF: JsPdfCtor }, , themeBgs] = await Promise.all([
    import('jspdf'),
    loadSpells(),
    loadThemePdfBackgrounds(options.accentTheme),
  ]);
  const doc = new JsPdfCtor({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });
  const palette = getPalette(
    options.paperTheme,
    options.accentTheme,
    themeBgs.sheet,
    themeBgs.grimoire,
    themeBgs.acShield
  );

  switch (options.template) {
    case 'ilustrada': {
      const renderedIntegrated =
        options.accentTheme &&
        themeBgs.integrated &&
        hasIntegratedSheetLayout(options.accentTheme) &&
        renderIntegratedIllustratedSheet(
          doc,
          palette,
          character,
          computed,
          options.accentTheme,
          themeBgs.integrated
        );
      if (!renderedIntegrated) {
        renderOfficial2024Sheet(doc, palette, character, computed);
      }
      if (options.includeGrimoire && computed.spellcasting.hasSpellcasting) {
        renderGrimoirePages(doc, palette, character, computed, options.includeLineageSpellsInGrimoire, false);
      }
      break;
    }

    case 'oficial-2024':
      renderOfficial2024Sheet(doc, palette, character, computed);
      if (options.includeGrimoire && computed.spellcasting.hasSpellcasting) {
        renderGrimoirePages(doc, palette, character, computed, options.includeLineageSpellsInGrimoire, false);
      }
      break;

    case 'completa-grimorio':
      // Página 1: Atributos, Perícias, Salvaguardas & Combate
      paintPageBackground(doc, palette);
      {
        let y = drawTopBanner(doc, palette, character, computed, 'Completa · Ficha');
        y = drawCombatStrip(doc, palette, character, computed, y);
        const leftW = 64;
        const rightX = MARGIN + leftW + 3;
        const rightW = CONTENT_W - leftW - 3;
        const safeBottom = getSafeBottom(palette, 'sheet');
        drawAbilityWithGroupedSkillsColumn(doc, palette, computed, MARGIN, y, leftW, safeBottom - y - 12);
        let ry = y;
        ry = drawDeathSavesBox(doc, palette, character, rightX, ry, rightW);
        ry = drawWeaponsTable(doc, palette, computed, rightX, ry, rightW, 8);
        ry = drawTrainingBox(doc, palette, character, computed, rightX, ry, rightW);
        if (computed.spellcasting.hasSpellcasting) {
          ry = drawSpellcastingHeaderBar(doc, palette, computed, rightX, ry, rightW);
          ry = drawSpellSlotsPanel(doc, palette, character, computed, rightX, ry, rightW);
        }
        drawCompactFeaturesBox(doc, palette, character, computed, rightX, ry, rightW, safeBottom - ry, {
          hasFullDetailsPage: true,
        });
      }
      // Página 2+: Vantagens, Características & Talentos
      renderFeaturesAndFeatsPages(doc, palette, character, computed);
      // Página 3+: Equipamento & História
      renderInventoryAndLorePage(doc, palette, character, computed);
      // Páginas finais: Grimório completo
      if (options.includeGrimoire && computed.spellcasting.hasSpellcasting) {
        renderGrimoirePages(doc, palette, character, computed, options.includeLineageSpellsInGrimoire, false);
      }
      break;

    case 'tatica-pf2e':
      renderTacticalPf2eSheet(doc, palette, character, computed);
      if (options.includeGrimoire && computed.spellcasting.hasSpellcasting) {
        renderGrimoirePages(doc, palette, character, computed, options.includeLineageSpellsInGrimoire, false);
      }
      break;

    case 'grimorio-bolso': {
      const coverDataUrl = await loadGrimoireCoverDataUrl();
      renderGrimoirePages(
        doc,
        palette,
        character,
        computed,
        options.includeLineageSpellsInGrimoire,
        true,
        coverDataUrl
      );
      break;
    }
  }

  if (options.includeSpellCards && computed.spellcasting.hasSpellcasting) {
    let schoolArtMap: Record<string, string> | undefined;
    if (options.includeSpellCardBacks) {
      const groups = buildGrimoireGroups(character, computed, options.includeLineageSpellsInGrimoire);
      const schools = groups.flatMap((g) => g.spells.map((s) => s.school));
      schoolArtMap = await loadSchoolArtDataUrls(schools);
    }
    renderSpellCardsPages(
      doc,
      palette,
      character,
      computed,
      options.includeLineageSpellsInGrimoire,
      Boolean(options.includeSpellCardBacks),
      schoolArtMap,
      options.spellCardSize ?? 'mtg'
    );
  }

  if (options.includeCombatReferencePage) {
    renderCombatReferencePage(doc, palette, character, computed);
  }

  if (options.includeBlankNotesPage) {
    renderBlankNotesPage(doc, palette, character, computed);
  }

  // Enquadra páginas pintadas dentro da margem segura antes de desenhar o rodapé
  applyPaintedPageFraming(doc);

  // Rodapé consistente com numeração Página X de Y (entre as ilustrações de canto nas páginas pintadas)
  const usedIntegratedFirstPage = Boolean(
    options.template === 'ilustrada' &&
      options.accentTheme &&
      themeBgs.integrated &&
      hasIntegratedSheetLayout(options.accentTheme)
  );
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i += 1) {
    doc.setPage(i);
    if (usedIntegratedFirstPage && i === 1) {
      doc.setFillColor(...palette.cardBg);
      doc.setDrawColor(...palette.border);
      doc.setLineWidth(0.2);
      doc.roundedRect(68, 289.2, 74, 4.6, 1, 1, 'FD');
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(5.2);
      doc.setTextColor(...palette.muted);
      doc.text(
        pdfSafe(`Forja 2024 · ${character.name || 'Personagem'} · Pág. ${i}/${pageCount}`),
        PAGE_W / 2,
        292.4,
        { align: 'center' }
      );
      continue;
    }
    const mode = getPagePaintMode(doc, i);
    const wideCorner =
      palette.decorStyle === 'elfico' ||
      palette.decorStyle === 'pergaminho' ||
      palette.decorStyle === 'horror';
    const footInset =
      mode === 'sheet' ? (wideCorner ? 46 : 36) : mode === 'grimoire' ? 26 : MARGIN;
    const footW = PAGE_W - footInset * 2;
    const footY = mode === 'sheet' ? 287.5 : mode === 'grimoire' ? 286.5 : FOOTER_Y;
    if (mode !== 'plain') {
      doc.setFillColor(...palette.cardBg);
      doc.setDrawColor(...palette.border);
      doc.setLineWidth(0.2);
      doc.roundedRect(footInset, footY - 3.6, footW, 5.1, 1, 1, 'FD');
    } else {
      doc.setDrawColor(...palette.border);
      doc.setLineWidth(0.2);
      doc.line(MARGIN, footY - 2.5, PAGE_W - MARGIN, footY - 2.5);
    }
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(mode === 'sheet' ? 5.6 : 6);
    doc.setTextColor(...palette.muted);
    doc.text(
      pdfSafe(`Forja 2024 · ${character.name || 'Personagem'} (Nível ${character.level})`),
      footInset + (mode !== 'plain' ? 2 : 0),
      footY
    );
    doc.text(
      pdfSafe(`Página ${i} de ${pageCount}`),
      footInset + footW - (mode !== 'plain' ? 2 : 0),
      footY,
      { align: 'right' }
    );
  }

  const slug = (character.name || 'personagem')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'personagem';
  const filename = `${slug}-nv${character.level}-${options.template}.pdf`;
  const pdfArrayBuffer = doc.output('arraybuffer');
  const blob = new Blob([pdfArrayBuffer], { type: 'application/pdf' });

  if (runtimeOptions?.autoDownload !== false) {
    try {
      await saveFileOffline(blob, filename);
    } catch {
      // O modal mantém o blob disponível para download manual, abertura ou compartilhamento
    }
  }
  return { filename, pageCount, blob };
}
