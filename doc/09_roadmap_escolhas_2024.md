# Roadmap de Implementação — Escolhas e Mecânicas D&D 2024

> **Base:** [08_auditoria_escolhas_2024.md](./08_auditoria_escolhas_2024.md)  
> **Escopo:** Material **2024** (`phb-2024`, `eb-forge`, `fr-2025`, `au-2026` — **13 classes e 69 subclasses**). Materiais legado e homebrew ficam para a etapa seguinte.  
> **Princípio de compatibilidade:** 100% client-side, offline e **retrocompatível** com fichas já salvas no `localStorage` (todas as escolhas persistem em `character.featureChoices: Record<string, string[]>` e campos opcionais).

---

## Arquitetura Alvo: Motor Declarativo Único

Em vez de criar telas e regras isoladas para cada classe, toda escolha de classe ou subclasse passa a ser declarada em um registro único (`src/rules/classChoices.ts`) apoiado por catálogos estruturados (`src/data/classChoices.ts` + arrays já existentes em `sorcerer.ts`, `arcane.ts` e `martials.ts`):

- **`CLASS_CHOICE_DEFS`**: lista declarativa de definições de escolha com:
  - `key` (armazenada em `character.featureChoices[key]`)
  - `classId` / `subclassId?` / `unlockLevel`
  - `category`: `'repertoire'` | `'structural'` | `'rest'` | `'modal'` | `'proficiency'`
  - `swapRule`: `'fixed'` | `'level'` | `'rest_long'` | `'rest_short_long'` | `'new_option'` | `'combat_modal'`
  - `maxCount(classLevel, abilityMods, character)` (crescimento automático por nível, ex.: Metamagia 2→4→6, Invocações 1→10, Manobras 3→9, Projetos 4→8, Disparo Arcano 2→6)
  - `options`: opções com `id`, `name`, `summary`, `description`, `minLevel`, `group`, `requiresOptionIds`, `repeatable`, `tag`
  - `validate(selectedIds, ctx)` (pré-requisitos, cadeias de dependência de Invocações, limites e mensagens acionáveis)
- **Integração automática:**
  - `calculator.ts`: gera pendências `feature-choice-<key>` e aplica efeitos mecânicos (proficiências de armadura/arma/perícia/salvaguarda/idioma, +1 truque, resistências, CA sem armadura, deslocamento, visão no escuro, bônus de dano e bônus de atributo em perícias).
  - `levelUpQueue.ts` + `PlannerWorkspace.tsx`: qualquer `feature-choice-*` pendente entra automaticamente no botão **"Resolver agora"** e na fila pós-subida de nível.
  - `LevelUpModal.tsx`: exibe desbloqueios de novas vagas e lembretes de troca (*ex.: "+2 Metamagias (e pode trocar 1)"*, *"+2 Invocações Místicas"*, *"+1 Projeto de Artífice"*).

---

## Fases do Roadmap

### Fase 1 — Catálogos Estruturados & Motor Declarativo (`src/data/classChoices.ts` + `src/rules/classChoices.ts`)
- [x] Reutilizar como fonte única: `METAMAGIA_OPCOES` (10), `INVOCACOES_MISTICAS` (28) e `MANOBRAS_MESTRE_BATALHA` (20).
- [x] Estruturar catálogos que estavam apenas em texto:
  - **Artífice** — *Projetos de Replicar Item Mágico* (Nv 2+, 6+, 10+, 14+, itens repetíveis e tag de Armadura para Armeiro Nv 9).
  - **Guerreiro (Arqueiro Arcano)** — *8 Opções de Disparo Arcano* e *3 Munições Mágicas*.
  - **Ladino** — opções de *Golpe Astuto* (base Nv 5 + Ladrão Nv 9 + Herdeiro dos Três Nv 9 + Nv 11/14).
  - **Bárbaro** — opções de *Golpe Brutal* (Nv 9 + Nv 13/17), *Fúria dos Selvagens*, *Aspecto dos Selvagens* e *Arauto da Natureza*.
  - **Opções estruturais / descanso / modais** de todas as 13 classes (Ordem Divina/Primal, Golpes Abençoados, Fúria Elemental, Afinidade Elemental Dracônica, Presa do Caçador, Táticas Defensivas, Companheiro Primal, Modelo de Armadura, Resistência Ínfera, Companheiro Vestígio, Magias do Vestígio, Pedra do Transmutador, Terceiro Olho, Lealdade Terrível, Idioma do Estandarte, etc.).

### Fase 2 — Repertórios com Pool, Ampliação e Troca por Nível
- [x] **Feiticeiro — Metamagia** (2 → 4 no Nv 10 → 6 no Nv 17; troca 1/nível).
- [x] **Bruxo — Invocações Místicas** (1 → 3 → 5 → 6 → 7 → 8 → 9 → 10; troca 1/nível; validação de nível e cadeia `Pacto da Lâmina → Lâmina Sedenta → Lâmina Devoradora`, `Pacto da Corrente → Investimento`, `Pacto do Tomo → Presente dos Protetores`) + sub-escolhas de Pacto/Truques/Elementos.
- [x] **Bruxo — Arcana Mística** (6º Nv 11, 7º Nv 13, 8º Nv 15, 9º Nv 17).
- [x] **Artífice — Replicar Item Mágico** (4 → 5 → 6 → 7 → 8 projetos + bônus Armeiro Nv 9 de Armadura; rastreio de itens ativos 2 → 6).
- [x] **Guerreiro (Mestre da Batalha) — Manobras** (3 → 5 → 7 → 9; troca ao aprender novas).
- [x] **Guerreiro (Arqueiro Arcano) — Disparo Arcano** (2 → 3 → 4 → 5 → 6; troca ao aprender novas).

### Fase 3 — Escolhas Estruturais & Efeitos Mecânicos em `calculator.ts`
- [x] **Clérigo — Ordem Divina**: `Protetor` (Armas Marciais + Armaduras Pesadas); `Taumaturgo` (+1 truque + `max(1, SAB)` em Arcanismo e Religião).
- [x] **Druida — Ordem Primal**: `Protetor` (Armas Marciais + Armaduras Médias); `Xamã` (+1 truque + `max(1, SAB)` em Arcanismo e Natureza).
- [x] **Clérigo — Golpes Abençoados** & **Druida — Fúria Elemental**: escolha persistida controlando o toggle de ataque (`golpe-divino` / `ataque-primal`) ou nota/bônus de `Conjuração Poderosa`.
- [x] **Bardo — Colégio da Bravura**: Armas Marciais, Armaduras Médias e Escudos.
- [x] **Paladino — Juramento dos Gênios Nobres**: CA sem armadura `10 + DES + CAR`.
- [x] **Resistências / Sentidos / Mobilidade derivados** (`computed.resistances`, `darkvisionFeet`, `speedFeet`): Dracônica (Nv 6), Druida da Terra (Nv 10), Bruxo Ínfero (Nv 10), Herdeiro dos Três (Lealdade Terrível), Mago Transmutador (Pedra do Transmutador), Bárbaro Coração Selvagem (Aspecto), Bruxo Vestígio (Companheiro Vestígio).
- [x] **Guerreiro Campeão Nv 7**: 2º Estilo de Luta automático em `featRules.ts`.
- [x] **Guardião / Paladino Nv 2**: suporte a *Combatente Druídico* (2 truques Druida com SAB) e *Combatente Abençoado* (2 truques Clérigo com CAR).
- [x] **Perícias, ferramentas, idiomas e salvaguardas extras** (Bárbaro Conhecimento Primordial, Bardo Conhecimento +3 / Lua +1, Clérigo Conhecimento +2+Esp. / Arcano +1, Guerreiro Mestre Batalha +1 / Estandarte +1 + idioma / Arqueiro Arcano +2, Mago Lâmina Cantante +1 / Encantador +1, Paladino Gênios +1, Guardião Vigilante Nv 7 SG, Clérigo Conhecimento Nv 6 SG).

### Fase 4 — Conjuradores 1/3 e Magias de Fontes Especiais
- [x] Adicionar **Monge — Guerreiro das Artes Místicas (`au-guerreiro-artes-misticas`)** como conjurador 1/3 (lista **Feiticeiro**, atributo **SAB**) em `multiclass.ts`, `spellAccess.ts` e `spellSources.ts`.
- [x] Suportar **Bardo (Colégio da Lua — Conhecimento Primordial)**, **Guardião (Combatente Druídico)** e **Paladino (Combatente Abençoado)** como cotas separadas em `spellSources.ts` e `spellAccess.ts`.
- [x] Expor escolhas de **Bardo (Descobertas Mágicas Nv 6 / Segredos Mágicos Nv 10)**, **Clérigo Arcano (Estudante do Arcano / Maestria Mágica)** e **Bruxo (Arcana Mística / Pacto do Tomo)** no motor de escolhas e na aba Magias.

### Fase 5 — Recursos Faltantes em `src/rules/resources.ts`
- [x] Adicionar `case 'artifice':` completo (Magia do Funileiro, Replicar Item Mágico, Lampejo de Gênio, Item Armazenador de Magia e pools das 5 subclasses: Alquimista, Armeiro, Artilheiro, Ferreiro de Batalha e Cartógrafo).
- [x] Adicionar pools de **Dados de Energia Psiônica** para **Guerreiro (Combatente Psíquico)** e **Ladino (Adaga Espiritual)**.
- [x] Adicionar recursos faltantes de classes e subclasses PHB/FR25/AU26 (Guardião Incansável/Véu da Natureza/Andarilho Feérico/Andarilho do Inverno, Bárbaro Fanático Campeão dos Deuses, Clérigo Guerra/Luz, Bruxo Arquifada/Celestial/Ínfero, Feiticeiro Mecânica, Mago Adivinhador/Lâmina Cantante/Conjurador/Encantador/Necromante/Transmutador, Monge Mão Espalmada/Misericórdia, Paladino Glória/Gênios Nobres, Guerreiro Arqueiro Arcano).
- [x] Respeitar escolhas ativas em `featureChoices` (ex.: exibir `Assassino de Colossos` apenas quando escolhido em `Presa do Caçador`; `Golpe Divino` apenas quando escolhido em `Golpes Abençoados`; `Ataque Primal` apenas quando escolhido em `Fúria Elemental`).

### Fase 6 — UI de Escolhas, Limpeza de Textos & Testes
- [x] `PlannerWorkspace.tsx`: renderizar **todas** as escolhas ativas de `getActiveClassChoiceDefs(character)` por nível (com contador `x/y`, regra de troca, pré-requisitos e suporte multi-select) e abrir diretamente via `openIssueTarget('feature-choice-<key>')`.
- [x] `SheetSpellsTab.tsx`: destacar as **Metamagias escolhidas** do Feiticeiro (com botão **"Escolher / Editar Metamagias"** e aviso de pendência) e as **Invocações Místicas escolhidas** do Bruxo (com botão **"Escolher / Editar Invocações"** e **Arcana Mística**).
- [x] `SheetCombatTab.tsx`: destacar as **Manobras escolhidas** do Mestre da Batalha, **Disparos Arcanos** do Arqueiro Arcano, **Golpe Astuto** (Ladino), **Golpe Brutal** (Bárbaro) e seletor rápido de **Projetos / Itens Ativos** do Artífice.
- [x] `LevelUpModal.tsx`: exibir lembretes automáticos de novas vagas e trocas de repertório ao subir de nível.
- [x] Corrigir textos truncados/trocados listados em `doc/08_auditoria_escolhas_2024.md` §5 (`martials.ts`, `arcane.ts`, `divine.ts`).
- [x] Criar `src/rules/__tests__/class-choices.test.ts` e validar `compile_applet`, `lint_applet` (`tsc --noEmit`) e `npm test -- --run`.

---

## Fases do Roadmap — Legado, Homebrew & Espécies

> **Base:** [10_auditoria_escolhas_legado_homebrew_especies.md](./10_auditoria_escolhas_legado_homebrew_especies.md)  
> **Escopo:** **49 subclasses legado** (`scag`, `xge`, `tce`), **23 subclasses + 37 invocações homebrew** (`dndu-eab`) e **30 espécies + 8 linhagens extras** (`phb-2024`, `eb-forge`, `vgtm`, `mtof`, `dndu-eab`).

### Fase 7 — Limpeza de Dados & Correções de Texto
- [x] `src/data/species.ts`: remover vazamento de OCR em `tif-presenca` (Ravenloft) e marcar `aasimar` com `lineageOptional` (Revelação Celestial é escolha modal por uso no Nv. 3, não linhagem fixa).
- [x] `src/data/supplements/eberronSpecies.ts`: adicionar `extraSkillChoiceCount: 1` em `efa-kalashtar` (*Separado dos Sonhos*).
- [x] `src/data/supplements/dnduSubraces.ts`: corrigir comentário inicial (*3 conjuntos / 8 linhagens extras + 4 Genasi = 12*).
- [x] `src/data/supplements/compendiumSubclasses.ts`: reescrever fórmula de salto de `bar-fe-6` (*dividido por 3,28* → *0,3 m por ponto do teste*).
- [x] `src/rules/autoSpells.ts`: mesclar os 4 terrenos de `dndu-circulo-terra-opcoes` (*Selva, Céu, Subaquático, Vulcânico*) em `LAND_TERRAINS`.

### Fase 8 — Invocações D&DU & Motor Declarativo (Legado + Homebrew)
- [x] `src/data/classChoices.ts`: adicionar metadados `INVOCACAO_META` das 37 `DNDU_INVOCACOES_MISTICAS` (`minLevel`, `repeatable`) e catálogos estruturados para **Cavaleiro Rúnico** (6 Runas), **Arauto da Tempestade**, **Alma Bestial**, **Alma Divina**, **O Gênio**, **O Dragão** (10 linhagens), **Magia Elemental** (especialidade, maestria, talento elemental, transmutação), **Afinidade Cósmica**, **Guardião do Fogo / Marinheiro** e escolhas modais/descanso.
- [x] `src/rules/classChoices.ts`: conectar `bruxo_invocacoes` ao catálogo completo (`COMPENDIUM.invocacoes`), filtrando `dndu-*` por `enabledSources` (mantendo itens já escolhidos para retrocompatibilidade).
- [x] `src/rules/classChoices.ts`: registrar `CLASS_CHOICE_DEFS` para todas as subclasses legado (`xge`, `tce`, `scag`) e homebrew (`dndu-eab`), incluindo ferramentas, idiomas, perícias, runas, afinidades, patronos e opções elementais.

### Fase 9 — Efeitos Mecânicos de Espécies, Subclasses, Magias e Recursos
- [x] `src/rules/calculator.ts`: aplicar **resistências** de todas as espécies e subclasses em `computed.resistances`, **CA Natural** (`12/13 + DES`), **Forjado Bélico** `+1 CA`, **Transmorfo** toggles, bônus de **Iniciativa** (`Espadachim` +CAR, `Magia de Guerra` +INT, `Sentinelas` +BP), perícias/especializações/ferramentas/armaduras/armas/idiomas/visão/deslocamento automáticos.
- [x] `src/rules/featRules.ts`: emitir vaga de Estilo de Luta para Bardo `xge-colegio-espadas` (Nv. 3).
- [x] `src/rules/autoSpells.ts` & `src/rules/spellAccess.ts`: completar `xge-dominio-sepultura` (*Poupar os Moribundos*), `xge-alma-divina` (lista Clérigo + afinidade), `xge-lamina-amaldicoada`, `tce-genio` (dinâmico por patrono), **todas as subclasses `dndu-*`** e magias/truques de espécies (*Khoravar*, *Elfo Luminoso*, *Genasi do Lodo*, *Firbolg*, *Tritão*).
- [x] `src/rules/resources.ts`: adicionar pools de recursos para **EFA, Legado e D&DU** (espécies + subclasses legado + subclasses homebrew).

### Fase 10 — Interface, Testes & Verificação
- [x] Garantir renderização fluida dos novos seletores (`PlannerWorkspace.tsx`, `WizardSpeciesStep.tsx`, `SheetSpellsTab.tsx` com terrenos D&DU).
- [x] Adicionar `src/rules/__tests__/legacy-homebrew-species-choices.test.ts` e validar `compile_applet`, `lint_applet` e `npm test -- --run`.

---

## Próximos Passos Futuros (Fora deste Passe)
- Grimório completo do Mago (separando acervo *Grimório* × lista *Preparadas* com custo de cópia em PO/horas).
- Gestão interativa de companheiros (Defensor de Aço, Fera Primal, Companheiro Vestígio e formas de Forma Selvagem conhecidas).

