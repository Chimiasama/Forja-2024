# 12 — Status de Artes e Pendências (Forja 2024)

Mapeamento consolidado do acervo visual do repositório em **29/12/2026**, pronto para consulta no GitHub ou continuação via **Google AI Studio**.

## Resumo geral

| Categoria | Concluídas / Total | Mapa de registro | Pasta |
| --- | ---: | --- | --- |
| Classes | **13 / 13** ✅ | `src/utils/classPortraits.ts` | `src/assets/classes/` |
| Espécies | **30 / 30** ✅ | `src/utils/speciesPortraits.ts` | `src/assets/species/` |
| Antecedentes | **75 / 75** ✅ | `src/utils/backgroundArt.ts` | `src/assets/backgrounds/` |
| Escolas de Magia | **8 / 8** ✅ | `src/utils/schoolArt.ts` | `src/assets/schools/` |
| Capa do Grimório PDF | **1 / 1** ✅ | — | `src/assets/grimoire_cover.webp` |
| Subclasses (oficiais, 2024, legado & AU) | **118 / 118** ✅ | `src/utils/subclassArt.ts` | `src/assets/subclasses/` |
| Subclasses (*homebrew* `dndu-eab`) | **0 / 23** ⏳ | `src/utils/subclassArt.ts` | `src/assets/subclasses/` |
| Criaturas (miniaturas avulsas) | 2 | `src/utils/creatureArt.ts` | `src/assets/creatures/` |

> **Observação:** todas as imagens `.webp` existentes em `src/assets/` estão 100% mapeadas nos respectivos arquivos de `src/utils/`. Nenhum agendamento automático de geração está ativo.

---

## Revisões de arte planejadas

- [ ] `trilha-berserker` — **Bárbaro · Trilha do Berserker** (`src/assets/subclasses/trilha-berserker.webp`): refazer a cena — mostrar o bárbaro **quebrando/estourando uma mesa de taverna em pura fúria** (rosto realmente enfurecido, madeira e canecas voando) enquanto os fregueses **fogem apavorados de medo** (nada de expressão feliz ou clima de brincadeira).

---

## Padrão técnico para gerar as artes pendentes (Google AI Studio)

- **Proporção:** `3:4` (vertical, retrato de subclasse).
- **Resolução e formato final:** `600×800` em **WebP** (`quality=80`).
- **Diretório de destino:** `src/assets/subclasses/<id>.webp`.
- **Registro obrigatório:** importar e adicionar a chave `<id>` em `SUBCLASS_ART` dentro de `src/utils/subclassArt.ts`.
- **Validação após adicionar:** rodar `npm run lint && npm test && npm run build`.
- **Estilo sugerido:** fantasia épica realista/pintura digital, iluminação cinematográfica, sem texto/moldura/interface na imagem.

---

## Checklist pendente — 23 subclasses `D&D Unleashed: Elementos e Além` (`dndu-eab`)

Todas pertencem ao suplemento **homebrew** `dndu-eab` (desabilitado por padrão na criação de personagem).

### Bárbaro (3)
- [ ] `dndu-traz-tremor` — **Caminho do Traz-Tremor** → `src/assets/subclasses/dndu-traz-tremor.webp`
- [ ] `dndu-chamador-ceus` — **Caminho do Chamador dos Céus** → `src/assets/subclasses/dndu-chamador-ceus.webp`
- [ ] `dndu-guardiao-verde` — **Caminho do Guardião Verdejante** → `src/assets/subclasses/dndu-guardiao-verde.webp`

### Bardo (1)
- [ ] `dndu-colegio-jornadas` — **Colégio das Jornadas** → `src/assets/subclasses/dndu-colegio-jornadas.webp`

### Bruxo (1)
- [ ] `dndu-o-dragao` — **O Dragão** → `src/assets/subclasses/dndu-o-dragao.webp`

### Clérigo (4)
- [ ] `dndu-dominio-montanha` — **Domínio da Montanha** → `src/assets/subclasses/dndu-dominio-montanha.webp`
- [ ] `dndu-dominio-mar` — **Domínio do Mar** → `src/assets/subclasses/dndu-dominio-mar.webp`
- [ ] `dndu-dominio-viagem` — **Domínio da Viagem** → `src/assets/subclasses/dndu-dominio-viagem.webp`
- [ ] `dndu-dominio-inverno` — **Domínio do Inverno** → `src/assets/subclasses/dndu-dominio-inverno.webp`

### Druida (3)
- [ ] `dndu-circulo-sementes` — **Círculo das Sementes** → `src/assets/subclasses/dndu-circulo-sementes.webp`
- [ ] `dndu-circulo-tempestades` — **Círculo das Tempestades** → `src/assets/subclasses/dndu-circulo-tempestades.webp`
- [ ] `dndu-circulo-terra-opcoes` — **Círculo da Terra (Terrenos D&DU)** → `src/assets/subclasses/dndu-circulo-terra-opcoes.webp`

### Feiticeiro (3)
- [ ] `dndu-afinidade-cosmica` — **Afinidade Cósmica** → `src/assets/subclasses/dndu-afinidade-cosmica.webp`
- [ ] `dndu-magia-elemental` — **Magia Elemental** → `src/assets/subclasses/dndu-magia-elemental.webp`
- [ ] `dndu-dedo-verde` — **Dedo Verde** → `src/assets/subclasses/dndu-dedo-verde.webp`

### Guardião (2)
- [ ] `dndu-guardiao-fogo` — **Guardião do Fogo** → `src/assets/subclasses/dndu-guardiao-fogo.webp`
- [ ] `dndu-marinheiro` — **Marinheiro** → `src/assets/subclasses/dndu-marinheiro.webp`

### Guerreiro (2)
- [ ] `dndu-dancarino-chamas` — **Dançarino das Chamas** → `src/assets/subclasses/dndu-dancarino-chamas.webp`
- [ ] `dndu-cavaleiro-vento` — **Cavaleiro do Vento** → `src/assets/subclasses/dndu-cavaleiro-vento.webp`

### Ladino (1)
- [ ] `dndu-acrobata-aereo` — **Acrobata Aéreo** → `src/assets/subclasses/dndu-acrobata-aereo.webp`

### Monge (1)
- [ ] `dndu-punho-voador` — **Caminho do Punho Voador** → `src/assets/subclasses/dndu-punho-voador.webp`

### Paladino (2)
- [ ] `dndu-juramento-dinamismo` — **Juramento do Dinamismo** → `src/assets/subclasses/dndu-juramento-dinamismo.webp`
- [ ] `dndu-juramento-purificacao` — **Juramento da Purificação** → `src/assets/subclasses/dndu-juramento-purificacao.webp`
