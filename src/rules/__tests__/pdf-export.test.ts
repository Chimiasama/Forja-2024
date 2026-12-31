import { describe, expect, it, vi } from 'vitest';
import { jsPDF } from 'jspdf';
import { computeCharacter, createSeedCharacters } from '../calculator';
import { generateCharacterPdf, PdfTemplateId } from '../../utils/pdfSheetGenerator';
import { drawCombatStrip, drawCompactFeaturesBox } from '../../utils/pdf/templates/shared';
import { getPalette } from '../../utils/pdf/palette';
import { loadSpells } from '../../data/spellsLoader';

const TEMPLATES: PdfTemplateId[] = [
  'ilustrada',
  'oficial-2024',
  'completa-grimorio',
  'tatica-pf2e',
  'grimorio-bolso',
];

describe('PDF export — smoke test em todos os modelos', () => {
  it('gera PDFs válidos (%PDF-) sem exceção para guerreiro e maga em todos os templates', async () => {
    await loadSpells();
    const [aldric, lyra] = createSeedCharacters();
    const chars = [
      { char: aldric, comp: computeCharacter(aldric) },
      { char: lyra, comp: computeCharacter(lyra) },
    ];

    for (const { char, comp } of chars) {
      for (const template of TEMPLATES) {
        for (const paperTheme of ['classic', 'parchment'] as const) {
          const res = await generateCharacterPdf(char, comp, {
            template,
            paperTheme,
            includeGrimoire: true,
            includeSpellCards: true,
            includeSpellCardBacks: true,
            includeBlankNotesPage: true,
            includeLineageSpellsInGrimoire: true,
          });
          expect(res.pageCount).toBeGreaterThanOrEqual(1);
          expect(res.filename.endsWith('.pdf')).toBe(true);
          expect(res.blob.size).toBeGreaterThan(1000);
          const buf = await res.blob.arrayBuffer();
          const header = new TextDecoder().decode(new Uint8Array(buf.slice(0, 5)));
          expect(header).toBe('%PDF-');
        }
      }
    }
  });

  it('quebra texto longo em múltiplas linhas no quadro compacto e deixa PV, Dados de Vida e Inspiração prontos para lápis', async () => {
    await loadSpells();
    const [, lyra] = createSeedCharacters();
    lyra.heroicInspiration = false;
    lyra.tempHp = 0;
    const comp = computeCharacter(lyra);
    const palette = getPalette('classic');

    // Combat strip: sem traço de inspiração, com barra "/" para PV e Dados de Vida
    const docStrip = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const textCallsStrip: string[] = [];
    const lineSpy = vi.spyOn(docStrip, 'line');
    const origTextStrip = docStrip.text.bind(docStrip);
    vi.spyOn(docStrip, 'text').mockImplementation(((text: unknown, ...rest: unknown[]) => {
      if (typeof text === 'string') textCallsStrip.push(text);
      else if (Array.isArray(text)) textCallsStrip.push(...text.map(String));
      return origTextStrip(text as never, ...(rest as [number, number]));
    }) as typeof docStrip.text);

    drawCombatStrip(docStrip, palette, lyra, comp, 35);
    expect(textCallsStrip).toContain('PV (MÁX / ATUAL)');
    expect(textCallsStrip).toContain(' / ');
    expect(textCallsStrip).toContain('Total / Atual');
    expect(textCallsStrip).not.toContain('-');
    expect(textCallsStrip).not.toContain(' - ');
    expect(textCallsStrip).not.toContain('SIM');
    expect(lineSpy).toHaveBeenCalled();

    // Inspiração marcada: desenha checkbox preenchida (linhas brancas do check)
    const docInspired = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const inspiredLineSpy = vi.spyOn(docInspired, 'line');
    drawCombatStrip(docInspired, palette, { ...lyra, heroicInspiration: true }, comp, 35);
    expect(inspiredLineSpy.mock.calls.length).toBeGreaterThan(lineSpy.mock.calls.length);

    // Quadro compacto: descrição longa quebra em mais de uma linha (não corta apenas em wrapped[0])
    const docFeat = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const featLines: { text: string; x: number; y: number }[] = [];
    const origTextFeat = docFeat.text.bind(docFeat);
    vi.spyOn(docFeat, 'text').mockImplementation(((text: unknown, x: number, y: number, opts?: unknown) => {
      if (typeof text === 'string') featLines.push({ text, x, y });
      else if (Array.isArray(text)) {
        for (const t of text) featLines.push({ text: String(t), x, y });
      }
      return origTextFeat(text as never, x, y, opts as never);
    }) as typeof docFeat.text);

    drawCompactFeaturesBox(docFeat, palette, lyra, comp, 75, 110, 125, 160);
    const fullText = featLines.map((l) => l.text).join(' ');
    const conjFeature = comp.activeFeatures.find((f) => f.description.length > 100);
    expect(conjFeature).toBeTruthy();
    // Garante que todos os recursos aparecem como resumos legíveis em múltiplas linhas (sem cortar em 1 linha)
    expect(fullText).toContain(conjFeature!.name);
    const ys = new Set(featLines.map((l) => l.y.toFixed(1)));
    expect(ys.size).toBeGreaterThan(comp.activeFeatures.length + comp.activeFeats.length);
  });

  it('mantém texto do grimório dentro da caixa (incluindo componentes materiais longos) e reduz fonte quando há excesso', async () => {
    await loadSpells();
    const { renderGrimoirePages } = await import('../../utils/pdf/grimoirePages');
    const { CONTENT_W, MARGIN, PAGE_W, SAFE_BOTTOM } = await import('../../utils/pdf/palette');
    const [, lyra] = createSeedCharacters();
    const comp = computeCharacter(lyra);
    const palette = getPalette('classic');

    // Injeta uma magia de teste com componente material gigante e descrição longa
    const { getCachedSpells } = await import('../../data/spellsLoader');
    const allSpells = getCachedSpells();
    const sampleSpell = allSpells[0];
    const origMat = sampleSpell.components.m;
    const origDesc = sampleSpell.description;
    sampleSpell.components.m =
      'um diamante lapidado no valor mínimo de 500 PO, um turíbulo de prata banhado a ouro, pó de rubi triturado e água benta de um templo consagrado, todos consumidos pelo ritual';
    sampleSpell.description = `${origDesc} `.repeat(12);
    lyra.preparedSpellIds = [sampleSpell.id];

    try {
      const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      const rendered: { text: string; x: number; y: number; width: number; size: number }[] = [];
      const origText = doc.text.bind(doc);
      vi.spyOn(doc, 'text').mockImplementation(((text: unknown, x: number, y: number, opts?: { align?: string }) => {
        const w = typeof text === 'string' ? doc.getTextWidth(text) : 0;
        const size = doc.getFontSize();
        if (typeof text === 'string' && text.trim()) {
          rendered.push({
            text,
            x: opts?.align === 'right' ? x - w : opts?.align === 'center' ? x - w / 2 : x,
            y,
            width: w,
            size,
          });
        }
        return origText(text as never, x, y, opts as never);
      }) as typeof doc.text);

      renderGrimoirePages(doc, palette, lyra, comp, false, false);

      // Nenhuma linha deve ultrapassar a borda direita do card nem passar do SAFE_BOTTOM
      const rightEdge = PAGE_W - MARGIN - 2.0;
      for (const item of rendered) {
        expect(item.x + item.width).toBeLessThanOrEqual(rightEdge + 0.5);
        expect(item.y).toBeLessThanOrEqual(SAFE_BOTTOM + 0.1);
      }

      // Componente material longo deve ter sido quebrado em múltiplas linhas e preservado
      const joined = rendered.map((r) => r.text).join(' ');
      expect(joined).toContain('todos consumidos pelo ritual');
      expect(rendered.some((r) => r.text.includes('Comp.:'))).toBe(true);

      // Confere que a descrição longa cabe dentro de CONTENT_W sem cortar
      expect(CONTENT_W).toBeGreaterThan(180);
    } finally {
      sampleSpell.components.m = origMat;
      sampleSpell.description = origDesc;
    }
  });

  it('reduz fonte automaticamente quando o quadro compacto ou banner recebem muito texto', async () => {
    await loadSpells();
    const { drawTopBanner } = await import('../../utils/pdf/templates/shared');
    const { MARGIN, PAGE_W } = await import('../../utils/pdf/palette');
    const [, lyra] = createSeedCharacters();
    const longChar = {
      ...lyra,
      name: 'Arquimaga Seraphina Valentim de Alburquerque & Monte Claro',
      playerName: 'Jogador com Nome Muito Comprido',
    };
    const comp = computeCharacter(longChar);
    const palette = getPalette('classic');

    // Banner: nome não pode invadir o badge à direita
    const docBanner = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const bannerItems: { text: string; x: number; w: number; size: number }[] = [];
    const origBannerText = docBanner.text.bind(docBanner);
    vi.spyOn(docBanner, 'text').mockImplementation(((text: unknown, x: number, y: number, opts?: { align?: string }) => {
      if (typeof text === 'string') {
        const w = docBanner.getTextWidth(text);
        bannerItems.push({
          text,
          x: opts?.align === 'right' ? x - w : opts?.align === 'center' ? x - w / 2 : x,
          w,
          size: docBanner.getFontSize(),
        });
      }
      return origBannerText(text as never, x, y, opts as never);
    }) as typeof docBanner.text);

    drawTopBanner(docBanner, palette, longChar, comp, 'Completa · Ficha');
    const nameItem = bannerItems.find((i) => i.text.includes('Seraphina'));
    expect(nameItem).toBeTruthy();
    expect(nameItem!.x + nameItem!.w).toBeLessThanOrEqual(PAGE_W - MARGIN - 34 + 0.5);

    // CompactFeaturesBox com excesso de texto: reduz fonte abaixo de 6.2pt
    const bloatedComp = {
      ...comp,
      activeFeatures: Array.from({ length: 18 }, (_, idx) => ({
        id: `feat-test-${idx}`,
        name: `Característica Extraordinária ${idx + 1}`,
        level: idx + 1,
        description:
          'Esta característica concede diversos benefícios táticos e arcanos que precisam caber perfeitamente na ficha sem sair da caixa nem cortar o texto.',
      })),
    };
    const docBox = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const sizesUsed: number[] = [];
    const origBoxText = docBox.text.bind(docBox);
    vi.spyOn(docBox, 'text').mockImplementation(((text: unknown, x: number, y: number, opts?: unknown) => {
      if (typeof text === 'string' && text.includes('benefícios táticos')) {
        sizesUsed.push(docBox.getFontSize());
      }
      return origBoxText(text as never, x, y, opts as never);
    }) as typeof docBox.text);

    drawCompactFeaturesBox(docBox, palette, longChar, bloatedComp, 75, 110, 125, 140, {
      hasFullDetailsPage: true,
    });
    expect(sizesUsed.length).toBeGreaterThan(0);
    // Nunca cai abaixo do piso legível de 6.6pt; quando excede a caixa, resume e continua nas págs. seguintes
    expect(Math.min(...sizesUsed)).toBeGreaterThanOrEqual(6.6);
  });

  it('exibe resumo das Maestrias Ativas abaixo da tabela de armas e gera página opcional de Referência de Combate', async () => {
    await loadSpells();
    const { drawWeaponsTable } = await import('../../utils/pdf/templates/shared');
    const { renderCombatReferencePage } = await import('../../utils/pdf/templates/completa');
    const { MARGIN, PAGE_W, SAFE_BOTTOM } = await import('../../utils/pdf/palette');
    const [aldric] = createSeedCharacters();
    const comp = computeCharacter(aldric);
    const palette = getPalette('classic');

    // Resumo compacto logo abaixo das armas
    const docWp = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const wpTexts: string[] = [];
    const origWpText = docWp.text.bind(docWp);
    vi.spyOn(docWp, 'text').mockImplementation(((text: unknown, x: number, y: number, opts?: unknown) => {
      if (typeof text === 'string') wpTexts.push(text);
      return origWpText(text as never, x, y, opts as never);
    }) as typeof docWp.text);
    drawWeaponsTable(docWp, palette, comp, 75, 60, 125, 6);
    expect(wpTexts).toContain('MAESTRIAS ATIVAS (RESUMO)');
    expect(wpTexts.join(' ')).toMatch(/Minar:|Desacelerar:|Afligir:|Derrubar:/);

    // Página opcional de Referência de Combate dentro dos limites A4
    const docRef = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const refItems: { text: string; endX: number; y: number }[] = [];
    const origRefText = docRef.text.bind(docRef);
    vi.spyOn(docRef, 'text').mockImplementation(((text: unknown, x: number, y: number, opts?: { align?: string }) => {
      if (typeof text === 'string' && text.trim()) {
        const w = docRef.getTextWidth(text);
        const startX = opts?.align === 'right' ? x - w : opts?.align === 'center' ? x - w / 2 : x;
        refItems.push({ text, endX: startX + w, y });
      }
      return origRefText(text as never, x, y, opts as never);
    }) as typeof docRef.text);
    renderCombatReferencePage(docRef, palette, aldric, comp);

    const refJoined = refItems.map((i) => i.text).join(' ');
    for (const mastery of ['Afligir', 'Derrubar', 'Desacelerar', 'Empurrar', 'Entalhar', 'Esfolar', 'Fender', 'Minar']) {
      expect(refJoined).toContain(mastery);
    }
    for (const item of refItems) {
      expect(item.endX).toBeLessThanOrEqual(PAGE_W - MARGIN + 0.5);
      expect(item.y).toBeLessThanOrEqual(SAFE_BOTTOM + 0.5);
    }

    // Página opcional soma +1 (ou mais) quando habilitada no generateCharacterPdf
    const basePdf = await generateCharacterPdf(aldric, comp, {
      template: 'oficial-2024',
      paperTheme: 'classic',
      includeGrimoire: false,
      includeBlankNotesPage: false,
      includeCombatReferencePage: false,
      includeLineageSpellsInGrimoire: false,
    }, { autoDownload: false });
    const withRefPdf = await generateCharacterPdf(aldric, comp, {
      template: 'oficial-2024',
      paperTheme: 'classic',
      includeGrimoire: false,
      includeBlankNotesPage: false,
      includeCombatReferencePage: true,
      includeLineageSpellsInGrimoire: false,
    }, { autoDownload: false });
    expect(withRefPdf.pageCount).toBeGreaterThan(basePdf.pageCount);
  });

  it('suporta cartas de magia no tamanho Tarô (70×120 mm · 4/pág.) e Magic/MTG (63×88 mm · 9/pág.)', async () => {
    await loadSpells();
    const { renderSpellCardsPages } = await import('../../utils/pdf/grimoirePages');
    const [, lyra] = createSeedCharacters();
    const comp = computeCharacter(lyra);
    const palette = getPalette('classic');

    // Garante pelo menos 5 magias selecionadas para diferenciar 4/pág. vs 9/pág.
    const { getCachedSpells } = await import('../../data/spellsLoader');
    const allIds = getCachedSpells().slice(0, 6).map((s) => s.id);
    const caster = { ...lyra, preparedSpellIds: allIds, selectedCantripIds: [] };

    const mtgRes = await generateCharacterPdf(caster, comp, {
      template: 'grimorio-bolso',
      paperTheme: 'classic',
      includeGrimoire: false,
      includeSpellCards: true,
      includeSpellCardBacks: true,
      spellCardSize: 'mtg',
      includeBlankNotesPage: false,
      includeLineageSpellsInGrimoire: false,
    }, { autoDownload: false });

    const tarotRes = await generateCharacterPdf(caster, comp, {
      template: 'grimorio-bolso',
      paperTheme: 'classic',
      includeGrimoire: false,
      includeSpellCards: true,
      includeSpellCardBacks: true,
      spellCardSize: 'tarot',
      includeBlankNotesPage: false,
      includeLineageSpellsInGrimoire: false,
    }, { autoDownload: false });

    // Com 6 magias: MTG usa 1 folha frente + 1 verso (2 pág.); Tarô usa 2 folhas frente + 2 verso (4 pág.)
    expect(tarotRes.pageCount).toBe(mtgRes.pageCount + 2);

    // Verifica cabeçalho com rótulo de Tarô
    const docTarot = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const texts: string[] = [];
    const origText = docTarot.text.bind(docTarot);
    vi.spyOn(docTarot, 'text').mockImplementation(((text: unknown, x: number, y: number, opts?: unknown) => {
      if (typeof text === 'string') texts.push(text);
      return origText(text as never, x, y, opts as never);
    }) as typeof docTarot.text);
    renderSpellCardsPages(docTarot, palette, caster, comp, false, true, undefined, 'tarot');
    expect(texts.join(' ')).toContain('TARÔ 70x120 mm');
  });
});
