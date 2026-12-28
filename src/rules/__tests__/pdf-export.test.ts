import { describe, expect, it } from 'vitest';
import { computeCharacter, createSeedCharacters } from '../calculator';
import { generateCharacterPdf, PdfTemplateId } from '../../utils/pdfSheetGenerator';
import { loadSpells } from '../../data/spellsLoader';

const TEMPLATES: PdfTemplateId[] = [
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
});
