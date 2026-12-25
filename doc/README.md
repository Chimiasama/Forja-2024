# Pasta `doc/` — Compêndio D&D 2024 (Forja 2024)

Esta pasta serve para você adicionar todo o conteúdo oficial ou homebrew de Dungeons & Dragons edição 2024 que deseja importar para o aplicativo.

## Como usar
1. Cole ou organize o conteúdo nos arquivos abaixo (Markdown, texto simples ou JSON — qualquer formato legível funciona).
2. Não precisa se preocupar com formatação rígida; manter títulos claros por item ajuda a importar mais rápido.
3. Depois de preencher os arquivos desejados, basta avisar para integrarmos tudo em `src/data/` — o motor de regras, o criador e a ficha atualizam automaticamente.

## Estrutura dos arquivos
- `01_especies.md` → `src/data/species.ts`
- `02_antecedentes.md` → `src/data/backgrounds.ts`
- `03_classes_subclasses.md` → `src/data/classes.ts`
- `04_talentos.md` → `src/data/feats.ts`
- `05_magias.md` → `src/data/spells.ts`
- `06_equipamentos_maestrias.md` → `src/data/equipment.ts`
- `07_regras_gerais.md` → regras opcionais, variantes e ajustes finos em `src/rules/calculator.ts`

## Ordem recomendada de envio
1. Espécies e Antecedentes
2. Talentos (Origem, Gerais, Estilos de Luta e Dádivas Épicas)
3. Classes e Subclasses (tabelas 1–20)
4. Armas, Armaduras e Equipamentos (com Maestrias)
5. Magias (por círculo ou por lista de classe)
