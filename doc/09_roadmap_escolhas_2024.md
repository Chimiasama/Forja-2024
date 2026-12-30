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

## Fases do Roadmap — Talentos, Antecedentes, Criaturas, Equipamentos, Multiclasse & Magias

> **Base:** [11_auditoria_talentos_antecedentes_magias_equip_criaturas.md](./11_auditoria_talentos_antecedentes_magias_equip_criaturas.md)  
> **Escopo:** **208 talentos** (6 fontes), **75 antecedentes** (6 fontes), **666 magias** (7 arquivos), **38 armas / 12 armaduras / 136 itens / 56 projetos do Artífice**, **50 criaturas**, **multiclasse** e **156 entradas de glossário**.

### Fase 11 — Talentos (Pré-requisitos, Escolhas, Magias & Recursos)
- [x] `src/rules/featRules.ts`: validar em `isFeatEligible` pré-requisitos de **espécie** (raciais XGE), **antecedente/facção** (FR 2025), **talento prévio** (Marcas do Dragão Maiores exigem a menor) e incluir conjuradores de 1/3 (*Cavaleiro Místico*, *Trapaceiro Arcano*) em `requiresSpellcasting`.
- [x] `src/rules/proficiencies.ts` & `src/rules/featEffects.ts`: expandir escolhas e efeitos além dos 9 talentos atuais (`adepto-elemental`, `dadiva-da-resistencia-a-energia`, `mestre-das-armas`, `tce-adepto-metamagia`, `tce-iniciado-artifice`, `xge-prodigio`, `fr25-recruta-dragao-purpura`, `fr25-dadiva-terror`, `xge-couro-draconico`, `xge-constituicao-infernal`, `fr25-cicatrizado-dragao`, `dndu-elementalista`, etc.).
- [x] `src/rules/autoSpells.ts` & `src/rules/featEffects.ts`: integrar magias assinatura de talentos (Marcas do Dragão EFA, *XGE* e *FR 2025*).
- [x] `src/rules/resources.ts` & `src/rules/calculator.ts`: adicionar pools/usos para talentos com recarga em Descanso Curto/Longo (*Chef*, *Líder Inspirador*, *Exterminador de Conjuradores*, *Envenenador*, *Conjurador Ritualista*, *Tocado pelas Fadas/Sombra*, *Adepto em Metamagia*, *Alta Magia Drow*, *Teleporte Feérico*, *Fúria Órquica*, *Segunda Chance*, Marcas do Dragão, Dádivas Épicas, FR 2025, AU 2026 e D&DU) e modificadores passivos (CA, deslocamento, visão no escuro e resistências).

### Fase 12 — Antecedentes (Escolhas Internas, Idiomas, Fallback & Pacotes)
- [x] `src/rules/backgroundChoices.ts`: estruturar os **28 antecedentes** com escolha interna de ferramenta, instrumento ou kit de jogos (`phb-2024`: 5, `au-2026`: 2, `eb-forge`: 5, `fr-2025`: 2, `scag`: 12, `dndu-eab`: 2).
- [x] Migrar os **6 antecedentes** que guardavam idiomas dentro de `toolProficiency` (`scag-guarda-cidade`, `scag-erudito-claustro`, `scag-cortesao`, `scag-agente-faccao`, `dndu-viajante-planar`, mais `dndu-aldeao-oculto`) para campos estruturados (`extraLanguageChoiceCount`, `extraLanguageOptions`, `toolChoiceType`, `extraFixedTools`).
- [x] Adicionar detecção e aviso automático de *fallback* quando perícia do antecedente duplica com classe ou espécie.
- [x] Integrar `getResolvedBackgroundTools` em `src/rules/calculator.ts` e `extraLanguageChoiceCount` em `src/rules/languages.ts`.

### Fase 13 — Criaturas, Forma Selvagem & Companheiros
- [x] `src/data/creatures.ts`: corrigir capitalização de `Zumbi` (`'Morto-vivo'` → `'Morto-Vivo'`) e adicionar Feras de **ND 2, 3, 5 e 6** (*Tigre Dente-de-Sabre*, *Anquilossauro*, *Tricerátopo* e *Mamute*) para suportar o Druida *Círculo da Lua* (níveis 6, 9, 15 e 18).
- [x] `src/rules/companions.ts` & `src/components/planner/SheetSpellsTab.tsx`: gestão interativa de **formas conhecidas da Forma Selvagem** (4 → 6 → 8 com filtro automático de ND, natação e voo por nível de Druida).
- [x] Painel dinâmico de **companheiros** (**Defensor de Aço**, **Fera Primal**, **Companheiro Vestígio** e **Montaria Sobrenatural**) escalados pelo nível/BP/atributo.

### Fase 14 — Equipamentos, Replicar Item Mágico & Multiclasse
- [x] Aba Combate (`src/components/planner/SheetCombatTab.tsx` + `src/rules/calculator.ts`): toggle rápido **1M × 2M** para armas *Versáteis* alterando o dado de dano ao vivo, e alerta explícito de `−3 m` de deslocamento quando FOR < requisito de armadura pesada.
- [x] **Multiclasse & CA sem Armadura:** registrar fórmulas concorrentes em `computed.armorClassAlternatives` / `unarmoredAcWinner` e emitir aviso para **Estilo de Luta duplicado**.

### Fase 15 — Magias (Custos, Modais, Convocações & Grimório)
- [x] `src/rules/spellMeta.ts` & `src/components/planner/SheetSpellsTab.tsx`: selo visual de **componente material com custo em PO / consumo**, seletores modais/elementais na conjuração (`activeSpellModes`) e resumo escalável de **invocações/convocações**.
- [x] **Grimório do Mago** separado de *Preparadas* com cálculo de custo de cópia (`50 PO / 2 h por círculo`).

### Fase 16 — Fechamento de Interface, Replicáveis, Inventário & Talentos
- [x] **Antecedentes & Pacotes A/B:** seletor visual de `backgroundToolChoice` no assistente e na ficha (com alerta de perícia duplicada) e reutilização automática da ferramenta escolhida nos pacotes iniciais A/B.
- [x] **Grimório do Mago & Custos Materiais:** adicionar/remover/copiar magias diretamente no Grimório (`grimoireSpellIds`, com opção de abater custo em PO ou adicionar grátis no nível) e botão opcional **"−PO"** nos componentes materiais com custo.
- [x] **CA Concorrente & Munição:** exibir fórmula vencedora e fórmulas descartadas de CA sem armadura na aba Combate, e adicionar contador rápido **−1 / +1 munição** vinculado ao inventário para armas com *Munição*.
- [x] **Replicar Item Mágico (Artífice):** toggle direto de ativo/inativo por projeto, sub-seletor de resistência (*Armadura de Resistência*), nome customizado para projetos curinga e aplicação automática de bônus ativos (`+1/+2`, *Escudo +1/+2*, *Armadura +1/+2*, *Anel de Proteção*, *Faixas de Poder Desarmado*).
- [x] **Talentos Específicos & Painel Unificado de Trocas:** seletores para escolhas internas de talentos (*Adepto Elemental*, *Dádiva da Resistência a Energia*, *Mestre das Armas*, *Adepto Místico*, *Iniciado em Combate*, *Iniciado em Artífice*, *Cicatrizado pelo Dragão*, *Magia dos Gênios*, *Elementalista*, *Prodígio* e *Maestria de Escola*) e painel agrupando trocas disponíveis por **Descanso Curto**, **Descanso Longo** e **Subida de Nível**.

---

## Registro de Finalização do Roadmap

- **Status:** **Concluído — 16/16 fases finalizadas e verificadas**
- **Data de fechamento:** `2026-12-29`
- **Verificação final:**
  - Build (`compile_applet` / Vite): **aprovado**
  - Checagem de tipos (`lint_applet` / `tsc --noEmit`): **aprovado (código de saída 0)**
  - Suíte automatizada (`npm test -- --run` / Vitest): **16/16 arquivos aprovados · 120/120 testes aprovados**
- **Garantias mantidas:** 100% client-side, offline, `pt-BR` e retrocompatível com fichas previamente salvas em `localStorage` (todos os campos novos são opcionais).

---

### 1. O que foi feito (por bloco)

#### Bloco A — Classes e Subclasses 2024 (Fases 1 a 6)
- Criado o motor declarativo único (`src/rules/classChoices.ts` + `src/data/classChoices.ts`) centralizando escolhas de classe e subclasse, regras de crescimento por nível, limites, pré-requisitos e regras de troca (`fixed`, `level`, `rest_long`, `rest_short_long`, `new_option`, `combat_modal`).
- Reutilizados os catálogos oficiais existentes (`METAMAGIA_OPCOES`, `INVOCACOES_MISTICAS`, `MANOBRAS_MESTRE_BATALHA`) e estruturados catálogos antes textuais: Projetos de *Replicar Item Mágico* (Artífice), *Disparo Arcano* (Arqueiro Arcano), *Golpe Astuto* (Ladino), *Golpe Brutal* (Bárbaro) e escolhas estruturais/modais das 13 classes 2024.
- Aplicados efeitos mecânicos reais no cálculo (`src/rules/calculator.ts`): proficiências de armadura/arma/perícia/ferramenta/idioma/salvaguarda, +1 truque, CA sem armadura (*Juramento dos Gênios Nobres*), resistências, visão no escuro, deslocamento, 2º Estilo de Luta (*Campeão Nv. 7*) e opções de *Golpes Abençoados* / *Fúria Elemental*.
- Atualizado suporte a conjuradores de 1/3 (*Guerreiro das Artes Místicas*), cotas separadas (*Colégio da Lua*, *Combatente Druídico*, *Combatente Abençoado*) e recursos faltantes em `src/rules/resources.ts` (incluindo `case 'artifice':`, dados psiônicos e subclasses PHB/FR25/AU26).
- Integrada a interface de edição em `PlannerWorkspace.tsx`, `SheetSpellsTab.tsx`, `SheetCombatTab.tsx` e lembretes automáticos em `LevelUpModal.tsx`.

#### Bloco B — Legado, Homebrew (D&DU) e Espécies (Fases 7 a 10)
- Limpeza de dados e OCR: removido vazamento residual de Ravenloft em `tif-presenca`, `aasimar` ajustado com `lineageOptional`, `efa-kalashtar` com `extraSkillChoiceCount: 1`, correção de fórmula de salto em `bar-fe-6` e mesclagem dos 4 terrenos de `dndu-circulo-terra-opcoes` em `LAND_TERRAINS`.
- Estruturadas as 37 `DNDU_INVOCACOES_MISTICAS` (`INVOCACAO_META`) com filtro por `enabledSources` (preservando itens já escolhidos) e registradas escolhas declarativas para todas as subclasses legado (`scag`, `xge`, `tce`) e homebrew (`dndu-eab`).
- Aplicados efeitos passivos de espécies e subclasses (`src/rules/speciesEffects.ts` + `src/rules/calculator.ts`), magias automáticas alinhadas aos nomes exatos do catálogo (`src/rules/autoSpells.ts`), Estilo de Luta do *Colégio das Espadas* (`src/rules/featRules.ts`) e pools de recursos para EFA, Legado e D&DU.

#### Bloco C — Talentos, Antecedentes, Criaturas, Equipamentos, Multiclasse e Magias (Fases 11 a 15)
- **Talentos (`src/rules/featEffects.ts`, `src/rules/featRules.ts`, `src/rules/proficiencies.ts`):** pré-requisitos de espécie (XGE), talento prévio (Marcas do Dragão Maiores) e facção (FR 2025) em `isFeatEligible`; reconhecimento de conjuradores de 1/3; `FEAT_AUTO_SPELLS` integrado em `autoSpells.ts`; modificadores passivos (CA natural `13+DES`, resistências, idiomas, ferramentas, +2 PF, +1 Maestria, deslocamento, visão no escuro) e pools recuperáveis em `resources.ts`.
- **Antecedentes (`src/rules/backgroundChoices.ts`, `src/rules/languages.ts`):** mapeados os 28 antecedentes com escolha interna de ferramenta/instrumento/kit de jogos; migrados os 6 antecedentes SCAG/D&DU que guardavam idiomas em `toolProficiency` para campos estruturados (`extraLanguageChoiceCount`, `extraLanguageOptions`, `toolChoiceType`, `extraFixedTools`); adicionada detecção de perícia duplicada (`getBackgroundDuplicateSkills`).
- **Criaturas & Companheiros (`src/data/creatures.ts`, `src/rules/companions.ts`):** normalização de `Zumbi` para `'Morto-Vivo'`, ampliação do tipo `CreatureStatBlock['cr']` (incluindo `'2' | '3' | '5' | '6'`), adição de 4 Feras para *Círculo da Lua* (*Tigre Dente-de-Sabre* ND 2, *Anquilossauro* ND 3, *Tricerátopo* ND 5 e *Mamute* ND 6), gestão de formas conhecidas (4→6→8) e painel de companheiros escaláveis (*Defensor de Aço*, *Fera Primal*, *Companheiro Vestígio*, *Montaria Sobrenatural*).
- **Equipamentos & Multiclasse (`src/rules/calculator.ts`, `src/components/planner/SheetCombatTab.tsx`):** toggle `1M × 2M` para armas *Versáteis*, alerta de penalidade de `−3 m` quando FOR < requisito de armadura pesada (`ca-armor-str`), detecção de Estilo de Luta duplicado (`fs-dup-*`) e cálculo de fórmulas concorrentes de CA sem armadura (`armorClassAlternatives` / `unarmoredAcWinner`).
- **Magias (`src/rules/spellMeta.ts`, `src/components/planner/SheetSpellsTab.tsx`):** extração de custo em PO e flag de consumo de componentes materiais (`getSpellMaterialInfo`), opções modais/elementais na conjuração (`SPELL_MODAL_OPTIONS` + `activeSpellModes`), estatísticas escaláveis de convocações (`getScalableSummonStats`) e base do Grimório do Mago com cálculo de cópia (`50 PO / 2 h por círculo`).

#### Bloco D — Fechamento de Interface, Replicáveis, Inventário e Talentos (Fase 16)
- **Antecedentes & Pacotes A/B:**
  - `src/components/wizard/WizardBackgroundStep.tsx`: seletor inline de `backgroundToolChoice` (para os 28 antecedentes aplicáveis) + banner de alerta quando uma perícia do antecedente duplica com classe ou espécie.
  - `src/components/PlannerWorkspace.tsx`: `SlotRow` **"Ferramenta (Ant.)"** logo abaixo de *3. Antecedente* abrindo seletor dedicado (`kind: 'bg_tool'`).
  - `src/rules/startingEquipment.ts` + `src/components/wizard/WizardEquipmentStep.tsx`: `applyBackgroundStartingEquipment` reutiliza automaticamente `character.backgroundToolChoice` quando o pacote Opção A contém entradas genéricas (*Ferramenta de Artesão*, *Instrumento Musical*, *Kit de Jogos*, etc.), com seletor concreto inline no assistente.
- **Grimório do Mago & Abate de PO (`src/components/planner/SheetSpellsTab.tsx`):**
  - Botão opcional **"−X PO"** ao lado do selo de componente material com custo em PO (desabilitado se ouro insuficiente).
  - Cartão do **Grimório do Mago** tornado editável: adicionar magias de Mago (1º+) **grátis** (subida de nível) ou **copiar pagando `50 PO × círculo`**, remover magias individualmente e preservar fichas antigas inicializando `grimoireSpellIds` a partir de `preparedSpellIds` na primeira edição.
- **CA Concorrente, Munição e Replicáveis do Artífice (`src/components/planner/SheetCombatTab.tsx`, `src/rules/featEffects.ts`, `src/rules/calculator.ts`):**
  - Faixa transparente no topo da aba Combate exibindo a **fórmula de CA sem armadura vencedora** e as **fórmulas descartadas** sempre que há mais de uma fórmula concorrente.
  - Aviso visual caso arma *Versátil* esteja em empunhadura `2M` junto com Escudo equipado.
  - Contador rápido **−1 / +1 munição** nas armas com propriedade *Munição*, vinculado automaticamente ao item correspondente no inventário (*flechas*, *virotes*, *balas*, *dardos*).
  - No cartão **Artífice · Replicar Item Mágico**: botão direto **Ativo / Ativar** por projeto (respeitando limite `maxAct`), input de nome customizado para projetos curinga (`item-magico-comum`, `item-maravilhoso-incomum`, `item-maravilhoso-raro`) e `<select>` de tipo de dano para `armadura-resistencia`.
  - Função `getActiveArtificerItemEffects(character)` integrada ao `calculator.ts`: aplica automaticamente **+1/+2 CA** (*Escudo +1/+2*, *Escudo da Repulsão*, *Armadura +1/+2*, *Cota Élfica*, *Anel de Proteção*), **+1 em todas as salvaguardas** (*Anel de Proteção*), **+1/+2 em ataque e dano de armas** (*Arma +1/+2*, *Tiro Repetido*, *Arma Retornável*, *Arma Deslumbrante*) e **resistência elemental** (*Armadura de Resistência*) apenas quando o item está ativo.
- **Talentos Específicos & Painel Unificado de Trocas (`src/rules/featEffects.ts`, `src/components/PlannerWorkspace.tsx`):**
  - Função `getActiveFeatChoiceDefs(character, activeFeats)` estruturando escolhas internas para 11 talentos: `adepto-elemental`, `dadiva-da-resistencia-a-energia` (2 tipos, `rest_long`), `mestre-das-armas` (`rest_long`), `tce-adepto-mistico` (`level`), `tce-iniciado-combate` (`level`), `tce-iniciado-artifice`, `fr25-cicatrizado-dragao`, `fr25-magia-genios`, `dndu-elementalista`, `xge-prodigio` e `au-dadiva-maestria-escola`.
  - Painel recolhível **"Trocas por Descanso / Nível & Talentos"** acima das abas da ficha agrupando todas as escolhas ativas não-fixas por **Descanso Curto / Longo**, **Descanso Longo** e **Subida de Nível**, além dos seletores inline para as escolhas internas de talentos.

---

### 2. Como foi feito (arquitetura e rastreabilidade)

#### Princípio arquitetural
- **Separação entre catálogo, regra pura e UI:**
  - `src/data/` guarda exclusivamente definições estáticas e textos em `pt-BR`.
  - `src/rules/` contém funções puras determinísticas e testáveis em isolamento via Vitest (sem dependência de React ou DOM).
  - `src/components/` apenas lê `computed` e dispara atualizações imutáveis em `character` via `onUpdateCharacter`.
- **Retrocompatibilidade garantida:** todos os campos adicionados em `src/types/dnd2024.ts` são opcionais e possuem *fallback* seguro para fichas antigas:
  - `Background`: `toolChoiceType?`, `extraFixedTools?`, `extraLanguageChoiceCount?`, `extraLanguageOptions?`.
  - `Character`: `enabledSources?`, `grimoireSpellIds?`, `activeSpellModes?`, `backgroundToolChoice?`, `backgroundExtraLanguages?`, `versatileTwoHanded?`, `knownWildShapeIds?`, `activeCompanionId?`, `artificeItemDetails?`.
  - `ComputedCharacter`: `armorClassAlternatives?`, `unarmoredAcWinner?`.
  - `CreatureStatBlock`: `cr` ampliado com `'2' | '3' | '5' | '6'` e `page?` tornado opcional para evitar páginas fictícias.

#### Mapa de arquivos de regras (`src/rules/`)
- **Criados/estruturados neste ciclo:** `backgroundChoices.ts`, `classChoices.ts`, `companions.ts`, `featEffects.ts`, `spellMeta.ts`.
- **Atualizados e integrados:** `autoSpells.ts`, `calculator.ts`, `featRules.ts`, `languages.ts`, `proficiencies.ts`, `resources.ts`, `startingEquipment.ts`.
- **Demais módulos preservados e validados pela suíte:** `characterFactories.ts`, `constants.ts`, `currency.ts`, `dice.ts`, `economy.ts`, `expertise.ts`, `levelUpQueue.ts`, `multiclass.ts`, `sanitize.ts`, `speciesEffects.ts`, `spellAccess.ts`, `spellSources.ts`, `wizardValidation.ts`.

#### Testes automatizados (`src/rules/__tests__/`, 16 arquivos / 120 testes)
- `catalog-integrity.test.ts` · `character-journeys.test.ts` · `class-choices.test.ts` · `combat-modifiers.test.ts` · `economy-and-loadouts.test.ts` · `languages-expertise-pending.test.ts` · `legacy-homebrew-species-choices.test.ts` · `level-up-queue.test.ts` · `names.test.ts` · `pdf-export.test.ts` · `phase-16.test.ts` · `phases-11-to-15.test.ts` · `rules.test.ts` · `spell-sources.test.ts` · `starting-equipment.test.ts` · `wizard-validation.test.ts`.

---

### 3. Bugs e inconsistências encontrados e corrigidos durante a execução
1. **Contagem dupla de deslocamento (`src/rules/calculator.ts`):** `velocista` (+10 pés) e `dadiva-da-velocidade` (+30 pés) estavam sendo somados tanto em `featEffects.bonusSpeedFeet` quanto diretamente no `calculator.ts`. Removida a soma duplicada em `calculator.ts`; agora `featEffects.ts` é a fonte única.
2. **Tipagem de feras novas (`src/types/dnd2024.ts` e `src/data/creatures.ts`):** `CreatureStatBlock['cr']` não incluía `'2' | '3' | '5' | '6'`, a tag foi corrigida de `'wild-shape'` para `'wildshape'` e `page` virou opcional para não inventar numeração de página.
3. **Guarda de tipo no Grimório (`src/components/planner/SheetSpellsTab.tsx`):** corrigido `TS18048` separando o type guard de `Boolean(s)` do filtro `s.level >= 1`.
4. **Capitalização em `Zumbi` (`src/data/creatures.ts`):** `'Morto-vivo'` normalizado para `'Morto-Vivo'`.
5. **Idiomas em `toolProficiency` (`compendiumBackgrounds.ts` e `dnduBackgroundsAndFeats.ts`):** 6 antecedentes SCAG/D&DU tiveram suas entradas textuais de idioma migradas para `extraLanguageChoiceCount` / `extraLanguageOptions`.
6. **Guard de `enabledSources` e alinhamento de nomes de magias:** `isSourceEnabled` protegido quando `enabledSources` está indefinido, 16 nomes de magias sempre preparadas de subclasses alinhados ao catálogo e `w.damage` substituído por `${w.damageDice} ${w.damageType}`.

---

### 4. Pontos de atenção para auditoria posterior
- **Escolas/custos de cópia do Grimório:** o botão **"Copiar (−X PO)"** atualmente usa a regra base de `50 PO × círculo` (2 h por círculo); o helper `getWizardGrimoireCopyCost(spellLevel, isSpecialtySchool)` já aceita desconto de 50% para a escola de especialização da subclasse caso queira ativar esse vínculo automático futuramente.
- **Bônus de `Faixas de Poder Desarmado +1/+2` e `Varinha do Mago de Guerra +1/+2`:** `getActiveArtificerItemEffects` já calcula `unarmedBonus`, mas ataques desarmados e ataques mágicos ainda não somam esse campo dedicado na UI de ataque (bônus de armas equipadas, CA, salvaguardas e resistência já estão aplicados ao vivo).
- **Consumo automático de itens específicos de inventário (ex.: incenso/diamantes por unidade):** o abate opcional atual opera diretamente sobre `character.coins.gp` (`−X PO`) e munição por unidade; caso deseje, é possível evoluir para dedução por item nomeado no inventário.
- **Página oficial das 4 novas Feras em `src/data/creatures.ts`:** `page` foi deixado omitido de propósito para não registrar número incorreto; pode ser preenchido ao conferir o *Manual dos Monstros 2024* físico.
- **Talentos de suplementos (`au-2026`, `fr-2025`, `dndu-eab`) além dos listados:** a infraestrutura de pré-requisitos, pools diários e escolhas internas está ativa; efeitos muito situacionais/narrativos permanecem no texto de referência do talento (sem inventar automações não previstas na regra).
- **Sugestão de checklist de auditoria manual na UI:**
  1. Criar personagem com antecedente *Artesão* (ou *SCAG Guarda da Cidade*) → verificar seletor de ferramenta, aviso de perícia duplicada e Opção A substituindo item genérico.
  2. Testar *Mago* → adicionar magia grátis, copiar pagando PO e remover no cartão do Grimório; testar botão `−PO` em magia com componente material caro.
  3. Testar *Artífice Nv. 14+* → ativar *Armadura +1*, *Escudo +2*, *Arma +2*, *Anel de Proteção* e *Armadura de Resistência (Ígneo)* e conferir atualização imediata de CA, salvaguardas, ataque/dano e resistências.
  4. Testar *Druida Círculo da Lua Nv. 18* → conferir filtro de Feras ND 2/3/5/6 e formas conhecidas (4→6→8).
  5. Testar multiclasse *Bárbaro/Monge* sem armadura → conferir faixa de CA vencedora × descartadas e painel **"Trocas por Descanso / Nível & Talentos"**.
  6. Testar *Guerreiro* com *Espada Longa* + *Arco Longo* + *Flechas* → alternar `1M/2M` e testar `−1 / +1` na munição.

---

### 5. Próximas Fases Planejadas (Backlog — Pós-Auditoria)

#### Já concluído na auditoria (`e52760c` e `dda1c4b`)
- **Modal transparente de Descanso Curto e Longo** (`src/components/RestModal.tsx`): prévia exata do que será restaurado, escolha de quantos Dados de Vida gastar (`0` até disponíveis) e **Restauração Feiticeira** opcional (Feiticeiro Nv. 5+).
- **Correções de multiclasse:** Bruxo + conjurador padrão no Descanso Curto (`resources.ts`) e uso de `sorcererLevel` real em PF / Restauração Feiticeira (`SheetSpellsTab.tsx`).
- **Desconto de 50% por escola no Grimório do Mago:** `getWizardSpecialtySchool` conectado em `SheetSpellsTab.tsx`.
- **Armadura/Escudo restritos ao inventário no Wizard + Magias ativáveis na CA:** `WizardEquipmentStep.tsx` agora filtra apenas itens possuídos; `calculator.ts` e `SheetCombatTab.tsx` adicionam toggles para *Armadura Arcana (13+DES)*, *Escudo da Fé (+2)*, *Escudo Arcano (+5)*, *Pele de Árvore (mín. 17)* e *Velocidade (+2)*.
- **Testes:** `17/17` arquivos, `125/125` testes Vitest + `4/4` Playwright E2E (Desktop & Mobile).

#### Fase 17 — Combate Sequencial, Duas Armas (`Vex` + `Nick`) e Variáveis de Classe
- **Ordem de ataques com Duas Armas (ex.: Guardião com *Espada Curta* + *Cimitarra*):**
  - Ataque principal (*Espada Curta*, `Vex` / Afligir): soma `DES` no acerto e no dano; ao acertar, ativa estado temporário **`Vantagem (Vex)`** para o próximo ataque contra o mesmo alvo.
  - Ataque extra de arma leve com **`Nick` (Ágil)** (*Cimitarra*): executado **dentro da mesma Ação de Ataque** (não consome a Ação Bônus em D&D 2024!), consome automaticamente a vantagem de `Vex` e **não soma modificador de atributo no dano** — exceto quando o personagem possui o estilo **Combate com Duas Armas**.
- **Integração de Maestrias no turno:** gatilhos e lembretes visuais para *Vex* (Vantagem no próximo), *Nick* (ataque extra na mesma Ação), *Topple* (CD salvaguarda de CON para Derrubar), *Push* (empurrar 3 m), *Sap* (desvantagem no próximo ataque do alvo), *Slow* (−3 m), *Graze* (dano de mod. ao errar) e *Cleave* (ataque secundário em alvo adjacente).
- **Variáveis de combate combináveis:**
  - Bárbaro: **Fúria** (+dano de fúria, resistência a dano físico, sem armadura pesada) + **Ataque Desvairado** (Vantagem em ataques de FOR, concede vantagem contra si).
  - Guardião: **Marca do Predador** (+1d6 Energético por acerto, escalonando por nível) + presas da subclasse (*Assassino de Colossos*, etc.).
  - Estilos de Luta (*Duelismo*, *Arquearia*, *Combate com Duas Armas*, *Combate com Armas Grandes*).

#### Fase 18 — Itens Mágicos Gerais & Sintonização (`X / 3`)
- Suporte a itens mágicos obtidos em aventura **fora** do *Replicar Item Mágico* do Artífice (ex.: *Espada +1/+2/+3*, *Armadura/Escudo +1/+2/+3*, *Braçadeiras de Defesa*, *Manto de Proteção*, *Anel de Proteção*).
- Contador e validação de **Sintonização (`X / 3`)** conforme D&D 2024.

#### Fase 19 — `unarmedBonus` & `weaponBonus` por Arma Específica
- Aplicar `artEffects.unarmedBonus` (*Faixas de Poder Desarmado +1/+2*) em ataques desarmados (**Monge**, **Colégio da Dança** e demais personagens).
- Permitir vincular `artEffects.weaponBonus` (*Arma +1/+2*, *Tiro Repetido*, *Arma Retornável*, *Arma Deslumbrante*) a uma **arma específica** equipada em vez de somar globalmente em todas as armas.

#### Fase 20 — Combate ao Vivo: Cobertura, Concentração e Metade do Dano
- Toggles rápidos de **Cobertura Parcial (`+2 CA`)** e **Cobertura 3/4 (`+5 CA`)** no painel de CA.
- Alerta automático de **conflito de Concentração** ao ativar uma segunda magia de Concentração (ex.: *Escudo da Fé* + *Velocidade*).
- Botão rápido **"Aplicar metade do dano"** no controle de PV (útil para resistências e salvaguardas bem-sucedidas).

#### Fase 21 — Magias em Uso: Upcasting & Rituais
- Escalonamento automático de dados de dano/cura/alvos ao conjurar uma magia em **espaço de círculo superior**.
- Botão direto **"Conjurar como Ritual"** (sem gastar espaço de magia) nas magias com a tag `Ritual`.

#### Fase 22 — Descanso Curto Estendido
- Incluir no `RestModal.tsx` (no mesmo padrão da *Restauração Feiticeira*):
  - **Recuperação Arcana** do **Mago** (1×/DL, soma de círculos até `⌈nível_mago/2⌉`).
  - **Recuperação Natural** do **Druida (Círculo da Terra)**.

#### Fase 23 — Exibição de Kit/PO nas Classes, Componentes Nomeados & Auditoria Multiclasse
- **Classes (`CompendiumLibrary.tsx` / `WizardClassStep.tsx`):** melhorar ou simplificar o resumo de **PO** ligado aos kits iniciais para deixar claro o que vem de cada opção (ex.: `Opção A: itens + X PO · Opção B: Y PO`), ou ocultar fora da etapa de escolha de equipamento.
- **Componentes materiais nomeados no inventário:** permitir deduzir itens específicos (ex.: *diamante de 50 PO*, *incenso*) em vez de descontar apenas de `coins.gp`.
#### Entregue neste ciclo (`/goal` — Fases 17–23)
- **Fase 17 (Vex / Nick):** botão **`Acertou (Vex → Vantagem)`** em armas com maestria *Afligir* consumindo vantagem automaticamente no próximo ataque; selo **`Ágil: ataque extra na mesma Ação (não gasta Ação Bônus)`** em armas com maestria *Ágil*.
- **Fase 18 (Itens mágicos & Sintonização):** campos `magicAcBonus` e `magicAttackBonus` em `InventoryItem`, cálculo automático para itens sintonizados/armaduras/escudos equipados e contador `attunedCount` em `ComputedCharacter`.
- **Fase 19 (`unarmedBonus` & `weaponBonus` por arma):** `artificerUnarmedBonus` somado ao ataque e dano desarmado (corrigido também nível de Monge em multiclasse para dado de Artes Marciais) e `artificerWeaponTargetId` para escopar o bônus de arma replicada.
- **Fase 20 (Cobertura, Concentração e ½ dano):** toggles mutuamente exclusivos **Cobertura Parcial (`+2`)** e **Cobertura 3/4 (`+5`)**, alerta automático de **conflito de Concentração** (*Escudo da Fé* + *Velocidade*) e botão rápido **`½ dano`** no Controle de PV.
- **Fase 22 (Descanso Curto Estendido):** Recuperação Arcana (Mago) e Recuperação Natural (Druida Círculo da Terra) opcionais integradas via checkboxes no `RestModal.tsx` com helper puro `recoverSpellSlotsByBudget(usedSlots, budget, maxCircle = 5)` em `src/rules/resources.ts`, recuperando espaços gastos ≤ 5º círculo até `⌈nível/2⌉` (1× por Descanso Longo).
- **Fase 23 (Exibição de PO nas Classes):** `CompendiumLibrary.tsx` agora rotula explicitamente `itens + X PO` vs `Y PO (em vez dos itens)`.
- **Diretriz de UX (controles ao vivo):** a prioridade do aplicativo é a precisão da ficha e da construção segundo as regras de D&D 2024; recursos de mesa como Ritual (selo sutil nas magias), munição e consumíveis permanecem secundários, opcionais e não intrusivos.

#### Fase 24 — Criação Guiada em Nível Mais Alto (Meta, Pausa/Retomada & Riqueza PHB 2024)
- [x] **Meta de nível no assistente (`targetLevel`):** permitir escolher o nível desejado (**1 a 20**) logo na etapa de Classe (e revisar/ajustar no Resumo), mantendo a montagem obrigatória do Nível 1.
- [x] **Condução nível a nível com pausa e retomada:** ao concluir o Nível 1 com `targetLevel > 1`, abrir automaticamente o `LevelUpModal` para o Nível 2 e conduzir **nível a nível** (2 → 3 → … → meta) pelas escolhas de cada nível. O jogador pode **pausar** a qualquer momento (ex.: parar no nível 5), manter a meta salva na ficha e **retomar depois** pelo banner de progresso — ou continuar subindo um nível por vez / encerrar a meta.
- [x] **Regra opcional de riqueza e itens mágicos (PHB 2024, Cap. 2):** exibir a tabela oficial *"Starting Equipment at Higher Levels"* (`1–4`: 1 Comum; `5–10`: `1d10 × 25 + 500 PO` + 1 Comum, 1 Incomum; `11–16`: `1d10 × 250 + 5.000 PO` + 2 Comuns, 3 Incomuns, 1 Raro; `17–20`: `1d10 × 250 + 20.000 PO` + 2 Comuns, 4 Incomuns, 3 Raros, 1 Muito Raro) com botões opcionais para aplicar a média de PO ou rolar `1d10`, sem bloquear quem prefere adicionar equipamentos livremente.
- [x] **Testes automatizados (`src/rules/__tests__/higher-level-start.test.ts`):** validar todos os 4 patamares, rolagens determinísticas de ouro, progresso de meta e transição para conclusão.

#### Fases 25–27 — Ação Rápida de Vex, Upcasting Opcional & Companheiros por Classe
- [x] **Fase 25 — Botão rápido `Acertou → Vex` no toast de rolagem:** `RollLogEntry.action` (`src/types/dnd2024.ts`, `src/App.tsx`, `src/components/PlannerWorkspace.tsx`, `src/components/planner/SheetCombatTab.tsx`) exibe um botão direto no resultado de ataques com armas *Afligir* (*Vex*) para ativar a Vantagem do próximo ataque sem voltar ao card.
- [x] **Fase 26 — Upcasting opcional nas magias:** helper puro `getUpcastEffect(spell, castCircle)` em `src/rules/spellMeta.ts` + seletor sutil `Simular círculo` dentro de magias expandidas com `higherLevels` em `SheetSpellsTab.tsx`, calculando dados extras (`+XdY`), alvos adicionais (`+N alvos`) e escalonamento de invocações. Testes em `src/rules/__tests__/phases-25-to-27.test.ts`.
- [x] **Fase 27 — Companheiros e Formas Selvagens escopados por classe:** confirmado que `getEligibleWildShapeCreatures` (Druida) e `getAvailableCompanions` (Guardião *Senhor das Feras* / *Guardião dos Vestígios*, Artífice *Defensor de Aço*) já são exibidos dinamicamente apenas na ficha das classes/subclasses que possuem a característica.
- **Itens estacionados (por decisão do usuário):** vistoria visual manual no celular (fará depois); download externo de artes via GitHub não é mais necessário (`dist/` otimizado em `~29 MB`, precache PWA `~5 MB`).

