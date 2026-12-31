import { Character, ComputedCharacter } from '../types/dnd2024';
import { loadSpells } from '../data/spellsLoader';
import { saveFileOffline } from './storage';
import {
  CONTENT_W,
  FOOTER_Y,
  MARGIN,
  PAGE_W,
  PdfExportOptions,
  SAFE_BOTTOM,
  getPalette,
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

const pdfBgCache = new Map<ThemePalette, string>();

async function loadThemePdfBgDataUrl(accentTheme?: ThemePalette): Promise<string | undefined> {
  if (!accentTheme) return undefined;
  const cached = pdfBgCache.get(accentTheme);
  if (cached) return cached;
  const skin = getThemeSkin(accentTheme);
  if (!skin?.pdfBgA4) return undefined;
  try {
    const res = await fetch(skin.pdfBgA4);
    if (!res.ok) return undefined;
    const blob = await res.blob();
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(blob);
    });
    pdfBgCache.set(accentTheme, dataUrl);
    return dataUrl;
  } catch {
    return undefined;
  }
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
  const [{ jsPDF: JsPdfCtor }, , bgImageDataUrl] = await Promise.all([
    import('jspdf'),
    loadSpells(),
    loadThemePdfBgDataUrl(options.accentTheme),
  ]);
  const doc = new JsPdfCtor({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });
  const palette = getPalette(options.paperTheme, options.accentTheme, bgImageDataUrl);

  switch (options.template) {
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
        drawAbilityWithGroupedSkillsColumn(doc, palette, computed, MARGIN, y, leftW, SAFE_BOTTOM - y - 12);
        let ry = y;
        ry = drawDeathSavesBox(doc, palette, character, rightX, ry, rightW);
        ry = drawWeaponsTable(doc, palette, computed, rightX, ry, rightW, 8);
        ry = drawTrainingBox(doc, palette, character, computed, rightX, ry, rightW);
        if (computed.spellcasting.hasSpellcasting) {
          ry = drawSpellcastingHeaderBar(doc, palette, computed, rightX, ry, rightW);
          ry = drawSpellSlotsPanel(doc, palette, character, computed, rightX, ry, rightW);
        }
        drawCompactFeaturesBox(doc, palette, character, computed, rightX, ry, rightW, SAFE_BOTTOM - ry);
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

  // Rodapé consistente com numeração Página X de Y
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i += 1) {
    doc.setPage(i);
    if (palette.bgImageDataUrl) {
      doc.setFillColor(...palette.cardBg);
      doc.setDrawColor(...palette.border);
      doc.setLineWidth(0.2);
      doc.roundedRect(MARGIN - 1, FOOTER_Y - 3.6, CONTENT_W + 2, 5.2, 1, 1, 'FD');
    } else {
      doc.setDrawColor(...palette.border);
      doc.setLineWidth(0.2);
      doc.line(MARGIN, FOOTER_Y - 2.5, PAGE_W - MARGIN, FOOTER_Y - 2.5);
    }
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6);
    doc.setTextColor(...palette.muted);
    doc.text(
      pdfSafe(`Forja 2024 · ${character.name || 'Personagem'} (Nível ${character.level})`),
      MARGIN + (palette.bgImageDataUrl ? 1 : 0),
      FOOTER_Y
    );
    doc.text(
      pdfSafe(`Página ${i} de ${pageCount}`),
      PAGE_W - MARGIN - (palette.bgImageDataUrl ? 1 : 0),
      FOOTER_Y,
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
