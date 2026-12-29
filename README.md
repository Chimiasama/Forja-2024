# Forja 2024

Aplicativo **offline-first (PWA)** em **pt-BR** para criação, evolução, consulta e gerenciamento de fichas de personagens de **Dungeons & Dragons 2024 (5.5e)**, com exportação de ficha e grimório em PDF.

## Diretriz de produto
A prioridade do **Forja 2024** é a **precisão da ficha e da construção de personagem segundo as regras de D&D 2024**. Controles de mesa ao vivo (como conjuração como Ritual, munição e consumíveis) permanecem secundários, opcionais e não intrusivos.

## Stack técnica
- **Frontend:** React + TypeScript + Vite
- **PWA / Offline:** `vite-plugin-pwa` (Workbox, precache de assets)
- **Testes unitários:** Vitest (`src/rules/__tests__/`, 18 arquivos)
- **Testes E2E:** Playwright (`e2e/`, Desktop & Mobile)
- **PDF / Grimório:** `jspdf` + `html2canvas`
- **CI:** GitHub Actions (`.github/workflows/` — typecheck, Vitest, build e Playwright)

## Conteúdo integrado no compêndio (`src/data/`)

| Categoria | Quantidade |
| --- | ---: |
| Fontes / livros catalogados | 11 |
| Classes | 13 |
| Subclasses | 141 |
| Espécies | 30 |
| Antecedentes | 75 |
| Talentos | 208 |
| Magias (texto completo e metadados em pt-BR) | 666 |
| Armas | 38 |
| Armaduras & escudos | 12 |
| Equipamentos & itens gerais | 136 |
| Criaturas / Feras / Companheiros | 54 |

### Fontes configuráveis (`src/data/sources.ts`)
- **Núcleo (`core`):** `phb-2024` (habilitado por padrão)
- **Suplementos oficiais 2024 (`official-supplement`):** `au-2026`, `eb-forge`, `fr-2025`
- **Legado (`legacy`, opt-in):** `xge`, `tce`, `scag`, `mtof`, `vgtm`, `wgte`
- **Homebrew (`homebrew`, opt-in, desabilitado por padrão):** `dndu-eab` (*D&D Unleashed: Elementos e Além*)

## Arquitetura

- **`src/data/`** — Catálogos estáticos e textos em `pt-BR` (sem lógica de UI).
- **`src/rules/`** — Motor de regras puro e determinístico (25 módulos), testável isoladamente via Vitest:
  - *Cálculo & criação:* `calculator.ts`, `characterFactories.ts`, `constants.ts`, `sanitize.ts`, `wizardValidation.ts`, `levelUpQueue.ts`, `multiclass.ts`.
  - *Escolhas & efeitos:* `classChoices.ts`, `backgroundChoices.ts`, `speciesEffects.ts`, `featRules.ts`, `featEffects.ts`, `expertise.ts`, `languages.ts`, `proficiencies.ts`.
  - *Magias & recursos:* `autoSpells.ts`, `spellAccess.ts`, `spellMeta.ts`, `spellSources.ts`, `resources.ts`, `companions.ts`.
  - *Economia, equipamento & combate:* `currency.ts`, `economy.ts`, `startingEquipment.ts`, `dice.ts`.
- **`src/components/`** — Interface React (criador passo a passo, ficha viva, combate, magias, inventário, `RestModal`, `CompendiumLibrary`, exportação PDF).
- **`src/assets/`** + **`src/utils/`** — Artes WebP otimizadas e mapas de carregamento:
  - `classPortraits.ts` (`13/13`), `speciesPortraits.ts` (`30/30`), `backgroundArt.ts` (`75/75`), `schoolArt.ts` (`8/8`), `subclassArt.ts` (`118/141`), `creatureArt.ts` (`2`), `grimoire_cover.webp`.

## Status das artes
100% das artes de classes, espécies, antecedentes, escolas de magia, capa do grimório e subclasses oficiais/legado/AU estão concluídas.

Restam apenas **23 subclasses homebrew (`dndu-*`)** do livro *D&D Unleashed: Elementos e Além* — lista completa e instruções em [`doc/12_artes_status_e_pendentes.md`](doc/12_artes_status_e_pendentes.md).

## Comandos úteis

```bash
npm run dev       # servidor de desenvolvimento
npm run lint      # typecheck (tsc --noEmit)
npm test          # testes unitários (Vitest)
npm run build     # build de produção + Service Worker PWA
npm run test:e2e  # testes E2E (Playwright · Desktop & Mobile)
```

## Documentação detalhada
Consulte o índice completo em [`doc/README.md`](doc/README.md).
