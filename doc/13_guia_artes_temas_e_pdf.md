# Guia de Temas Visuais, Skins do App & PDFs A4 Pintados — Forja 2024

Este documento serve como **referência técnica e artística completa** para expandir os **14 temas visuais** já existentes no **Forja 2024** (`src/data/themes.ts`) — especialmente ao continuar o trabalho via **Google AI Studio** conectado ao GitHub.

> **Ordem de prioridade obrigatória:**
> 1. **Fase 1 (PRIORIDADE):** **Interface / Usabilidade do App** (`page-bg.webp` + 4 adesivos transparentes `corner-*.webp`, contraste em modo claro **e** escuro, espaçamentos seguros para nunca cobrir texto ou botões).
> 2. **Fase 2 (DEPOIS):** **PDFs A4 Pintados** (`pdf-a4-bg.jpg` com artes **estritamente fora** da área de conteúdo + A4 mais leve para Grimório/páginas extras + bordas vetoriais temáticas).

---

## 1. Arquitetura Já Implementada no Repositório

Não reescreva o sistema de temas do zero — apenas plugue os novos pacotes de arte na estrutura existente:

| Arquivo | Função |
|---|---|
| `src/data/themes.ts` | Registro oficial dos **14 temas** (`ThemePalette`), grupos, swatches, tokens CSS e RGBs de PDF (`pdfAccent` / `pdfAccentSoft`). |
| `src/utils/themeSkins.ts` | Registro `THEME_SKINS` das skins ilustradas (`pageBg`, `cornerTl`, `cornerTr`, `cornerBl`, `cornerBr`, `pdfBgA4`, `pdfCardBorderRgb`, `pdfCardBgRgb`) + `ThemePaletteContext`. |
| `src/components/ThemeBackdrop.tsx` | Renderiza `pageBg` (+ adesivos de canto quando `showCorners={view !== 'planner'}`). Quando não há skin ilustrada, usa o fallback SVG vetorial. |
| `src/components/planner/SheetHeaderRibbon.tsx` | Renderiza `cornerTl` e `cornerTr` nos cantos externos superiores do card principal da ficha + **escudo heráldico da CA** (`theme-ac-shield`, ativo para todos os 13 temas não-limpos). |
| `src/components/planner/SheetAttributesTab.tsx` | Aplica `theme-stat-box` nas 6 caixas de atributo (`FOR/DES/CON/INT/SAB/CAR`). |
| `src/components/PlannerWorkspace.tsx` | Aplica `theme-sheet-card`, reserva espaço inferior (`pb-16 sm:pb-24`) e renderiza `cornerBl` / `cornerBr` nos cantos inferiores da ficha. |
| `src/index.css` | Regras CSS **separadas para Modo Claro (`html[data-palette=...]`) e Modo Escuro (`html.dark[data-palette=...]`)** em todas as telas (`Início`, `Wizard`, `Ficha`, `Classes`, `Espécies`, `Antecedentes`, `Criaturas`, `Magias`, `Talentos`, `Regras`). |
| `src/utils/pdf/palette.ts` | Suporte a `bgImageDataUrl`, `decorStyle` (ex.: galhos/vinhas/folhas vetoriais em `elfico`) e override de tema independente no PDF. |
| `src/utils/pdfSheetGenerator.ts` | Carrega `pdfBgA4` com cache em memória e embute **uma única vez** (`'forja-theme-bg'`) no PDF, com faixa creme atrás do rodapé. |
| `src/components/PdfExportModal.tsx` | Seletor **Cor / tema do PDF** (independente do tema do app). |
| `src/data/themes.test.ts` | Testes unitários validando os 14 temas, `THEME_SKINS` e overrides de PDF. |

---

## 2. Convenção de Arquivos por Tema

Cada tema ilustrado deve salvar seus arquivos otimizados em:

```text
src/assets/themes/<id>/
├── page-bg.webp       # 720x960, WebP q=78 (~40–65 KB) — fundo sutil em aquarela do app
├── corner-tl.webp     # max 320px largura, WebP RGBA transparente q=82 (~25–45 KB)
├── corner-tr.webp     # max 320px largura, WebP RGBA transparente q=82 (~25–45 KB)
├── corner-bl.webp     # max 320px largura, WebP RGBA transparente q=82 (~25–45 KB)
├── corner-br.webp     # max 320px largura, WebP RGBA transparente q=82 (~25–45 KB)
└── pdf-a4-bg.jpg      # 1240x1754 (3:4 / A4 150 DPI), JPEG q=82 (~150–250 KB) — Fase 2
```

*(Opcional para Fase 2: `pdf-a4-grimoire.jpg` com moldura mais leve e ampla para páginas de Grimório, notas e listas longas.)*

### Regras de qualidade obrigatórias (App & PDF)
- **Zero texto ou números dentro das imagens** (evita erros de escrita e permite conteúdo dinâmico em PT-BR).
- **Dois eixos independentes:** **Modo Claro vs. Modo Escuro** continua separado do **Tema Visual**. **Todo tema** deve ter contraste e legibilidade impecáveis nos **dois modos** (no escuro: superfícies escuras matizadas com a cor do tema, bordas suaves luminosas e `page-bg.webp` atenuado via opacidade/brilho).
- **Sem bloquear interação nem cobrir texto:** todos os adesivos de canto usam `pointer-events-none select-none` e ficam fora da área clicável (com padding reservado onde necessário).
- **Não duplicar adesivos:** na tela `planner`, os adesivos ficam ancorados no card principal da ficha (`SheetHeaderRibbon` / `PlannerWorkspace`); nas demais telas (`Início`, `Wizard`, `Compêndio`, etc.), ficam em `ThemeBackdrop` (`showCorners={view !== 'planner'}`).
- **`limpo` (Padrão Limpo)** permanece minimalista e sem ornamentos pesados.
- **No PDF (Fase 2):** toda ilustração principal (personagens, animais, elementos, galhos) deve ficar **estritamente fora** da região onde os blocos de estatística são desenhados — nenhum card pode esconder a arte, e nenhuma arte pode sobrepor texto.

---

## 3. Checklist e Direção de Arte dos 14 Temas

| # | ID (`ThemePalette`) | Nome | Grupo | App Skin (`page-bg` + 4 `corner-*`) | PDF A4 (`pdf-a4-bg.jpg`) | Direção artística (aquarela delicada) |
|---|---|---|---|---|---|---|
| 0 | `limpo` | Padrão Limpo | Padrão | N/A (minimalista) | N/A (branco/pergaminho) | Sem ornamentos; referência limpa padrão. |
| 1 | `elfico` | Floresta Élfica | Natureza & Feérico | ✅ Concluído | ✅ Concluído (Ficha + Grimório) | Galhos com hera, bolotas douradas, fada (TL), grilo flautista (TR), coruja e esquilo (BL), ouriço e raposa (BR). |
| 2 | `gelo` | Gelo & Geada | Elementais | ✅ Concluído | ✅ Concluído (Ficha + Grimório) | Cristais de gelo azul-claro e prata, pingentes, fada do gelo (TL), duende de geada (TR), coruja-das-neves e raposa-do-ártico (BL), lebre e filhote de mamute (BR). |
| 3 | `fogo` | Chama & Brasa | Elementais | ✅ Concluído | ✅ Concluído (Ficha + Grimório) | Pedras vulcânicas escuras, brasas douradas, chamas sutis, pequena fênix (TL), salamandra de fogo (TR), cão de brasa (BL), dragãozinho ígneo/fagulhas (BR). |
| 4 | `forja` | Forja Carmesim | Padrão | ✅ Concluído | ✅ Concluído (Ficha + Grimório) | Aço escovado, rebites de bronze, brasas suaves, martelo e faíscas (TL), runas de bigorna (TR), fole/correntes (BL), brasão de ferro com brasas (BR). |
| 5 | `pergaminho` | Pergaminho Antigo | Padrão | ✅ Concluído | ✅ Concluído (Ficha + Grimório) | Enfeites de iluminura medieval, fitas de seda, pena e tinteiro (TL), vela e selo de cera (TR), livros antigos (BL), ampulheta e bússola (BR). |
| 6 | `fadas` | Corte das Fadas | Natureza & Feérico | ✅ Concluído | ✅ Concluído (Ficha + Grimório) | Flores luminosas rosa/esmeralda, cogumelos encantados, fada borboleta (TL), duende violinista (TR), coruja feérica (BL), filhote de cervo entre flores (BR). |
| 7 | `arcano` | Grimório Arcano | Classes & Poder | ✅ Concluído | ✅ Concluído (Ficha + Grimório) | Índigo astral, constelações douradas, selos rúnicos sutis, coruja sábia com pena (TL), tomo flutuante (TR), gato astral (BL), astrolábio/cristais (BR). |
| 8 | `dragao` | Chama Dracônica | Classes & Poder | ✅ Concluído | ✅ Concluído (Ficha + Grimório) | Escamas carmesim e dourado envelhecido, galhos chamuscados, dragãozinho vermelho (TL), dragãozinho dourado (TR), tesouro/moedas discretas (BL), crânio/garras estilizadas (BR). |
| 9 | `celestial` | Luz Celestial | Classes & Poder | ✅ Concluído | ✅ Concluído (Ficha + Grimório) | Ouro suave, marfim e azul-celeste, penas brancas, anjinho/querubim de luz (TL), halo solar e nuvens (TR), pomba/coruja branca (BL), lírios e estrela (BR). |
| 10 | `sombra` | Véu Sombrio | Sombrio & Cósmico | ✅ Concluído | ✅ Concluído (Ficha + Grimório) | Roxo-acinzentado, névoa fria, lua prateada, corvo em galho seco (TL), eclipse e mariposas (TR), gato preto e lanterna (BL), rosas escuras e névoa (BR). |
| 11 | `aberracao` | Reino Aberrante | Sombrio & Cósmico | ✅ Concluído | ✅ Concluído (Ficha + Grimório) | Teal profundo e magenta cósmico, esporos luminescentes, pequenos tentáculos etéreos nas bordas, olho místico discreto (TL), cristal flutuante (TR), cogumelos bioluminescentes (BL/BR). |
| 12 | `multidimensional` | Multidimensional | Sombrio & Cósmico | ✅ Concluído | ✅ Concluído (Ficha + Grimório) | Ciano e dourado astral, anéis orbitais, portais geométricos sutis, bússola planar (TL), ampulheta cósmica (TR), planeta/órbita (BL), constelação espiral (BR). |
| 13 | `horror` | Horror Gótico | Sombrio & Cósmico | ✅ Concluído | ✅ Concluído (Ficha + Grimório) | Vinho escuro, ardósia e névoa, arcos de pedra góticos, corvo e grade de ferro (TL), morcegos e lua cheia (TR), candelabro derretido (BL), rosas secas e teia delicada (BR). |

---

## 4. Como Registrar um Novo Tema em `src/utils/themeSkins.ts`

Assim que os arquivos estiverem em `src/assets/themes/<id>/`:

1. Importe os 6 assets (`page-bg.webp`, `corner-tl.webp`, `corner-tr.webp`, `corner-bl.webp`, `corner-br.webp`, `pdf-a4-bg.jpg`).
2. Adicione a entrada correspondente em `THEME_SKINS`:
   ```ts
   gelo: {
     id: 'gelo',
     pageBg: geloPageBg,
     cornerTl: geloCornerTl,
     cornerTr: geloCornerTr,
     cornerBl: geloCornerBl,
     cornerBr: geloCornerBr,
     pdfBgA4: geloPdfA4Bg,
     pdfCardBorderRgb: [120, 168, 206],
     pdfCardBgRgb: [246, 250, 255],
   },
   ```
3. Se o tema pedir bordas específicas no CSS (ex.: textura de gelo ou pedra vulcânica) ou ornamentos vetoriais próprios no PDF (`decorStyle` em `src/utils/pdf/palette.ts`), adicione regras em `src/index.css` com **variantes separadas para claro e escuro**.
4. Atualize a tabela de status acima (`⏳ Pendente` → `✅ Concluído`).

---

## 5. Prompt Base para Gerar Cada Arte A4 (3:4)

Troque apenas os campos em `[COLCHETES]`:

```text
A printable A4 fantasy TTRPG character sheet border background illustration in delicate hand-painted watercolor style.
Theme: [NOME E PALETA DO TEMA].

CRITICAL COMPOSITION RULES:
- The ENTIRE central rectangle (from 12% to 88% width and 12% to 85% height) MUST be completely EMPTY, plain, uniform very pale smooth paper with NO boxes, NO lines, NO text, NO numbers, NO watermarks, NO symbols inside the center.
- ALL illustrations must stay strictly inside the OUTER BORDER margins so nothing gets covered by sheet content.
- Upper-left corner: [ELEMENTO TL].
- Upper-right corner: [ELEMENTO TR].
- Bottom-left corner: [ELEMENTO BL].
- Bottom-right corner: [ELEMENTO BR].
- Clean watercolor edges against the pale paper background (easy to cut out as transparent stickers).
- ZERO text anywhere in the image.
```

---

## 6. Verificação Obrigatória Após Cada Lote

```bash
npm run lint && npm test && npm run build && npm run test:e2e
```

Antes de concluir, confirme:
- Nenhum erro de TypeScript, teste unitário ou E2E (desktop e mobile).
- Nenhum overflow horizontal.
- Contraste e legibilidade verificados tanto no **Modo Claro** quanto no **Modo Escuro**.
- Adesivos com fundo realmente transparente e sem cobrir botões ou texto.
- PDF gerado com zero texto oculto atrás das ilustrações e zero vazamento de margem.
