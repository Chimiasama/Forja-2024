# Auditoria de Situações de Escolha — Classes e Subclasses D&D 2024

> **Escopo:** Material oficial/suplementar **2024** presente no repositório (`phb-2024`, `eb-forge`, `fr-2025`, `au-2026`).  
> **Total auditado:** **13 classes** e **69 subclasses**. Materiais **legado** (`xge`, `tce`, `scag`, `mtof`, `vgtm`, `wgte`) e **homebrew** (`dndu-eab`) ficaram fora desta etapa.  
> **Finalidade:** Arquivo de referência para planejamento do roadmap. Nenhuma regra ou interface do aplicativo foi alterada nesta auditoria.

---

## 1. Legenda

### Tipos de escolha
- **Fixa:** escolhida uma vez ao ganhar a característica (sem regra padrão de troca).
- **Ampliável:** a lista de opções conhecidas cresce em níveis posteriores.
- **Substituível (nível):** pode trocar opção anterior ao ganhar nível na classe.
- **Por descanso:** pode trocar a opção ao concluir Descanso Curto ou Descanso Longo.
- **Modal (por uso / turno):** não persiste na ficha como build; o jogador escolhe na hora de ativar a habilidade.
- **Pool / recurso:** possui reserva numérica ou de dados que alimenta múltiplas opções.
- **Fallback:** regra *"se já possuir esta proficiência, escolha outra"*.

### Status atual no app
- **✅ Automatizado:** possui seletor/validação/persistência ou toggle integrado ao cálculo e/ou recursos.
- **🟡 Parcial:** existe tabela de referência, recurso genérico, toggle parcial ou campo isolado, mas falta escolha persistida das opções, validação ou troca por nível.
- **⚪ Só texto:** existe apenas na descrição textual da característica (sem estado, seletor ou automação).

---

## 2. Visão geral — Os 6 padrões de escolha encontrados

Em vez de tratar cada classe como exceção isolada no roadmap, quase todas as situações encontradas se encaixam em **6 padrões reutilizáveis**:

| Padrão | Descrição | Principais exemplos no material 2024 |
| :--- | :--- | :--- |
| **1. Pool + repertório ampliável e substituível** | Uma reserva de pontos/dados/usos alimenta um subconjunto de opções escolhidas pelo jogador, que cresce em níveis maiores e permite trocas ao subir de nível. | **Feiticeiro** (Pontos de Feitiçaria + Metamagia), **Bruxo** (Invocações Místicas; Arcana Mística), **Artífice** (Projetos de Replicar Item Mágico + limite de itens ativos), **Guerreiro — Mestre da Batalha** (Dados de Superioridade + Manobras), **Guerreiro — Arqueiro Arcano** (Disparo Arcano). |
| **2. Escolha estrutural de classe/subclasse** | Decisão de build que altera proficiências, atributos, magias ou bônus contínuos (algumas trocáveis só ao subir de nível, como Estilo de Luta). | **Clérigo** (Ordem Divina, Golpes Abençoados), **Druida** (Ordem Primal, Fúria Elemental), **Guerreiro/Guardião/Paladino** (Estilo de Luta), **Bardo/Ladino/Guardião** (Especialização), **Mago** (Acadêmico), **Feiticeiro — Dracônica** (Afinidade Elemental), **Bruxo — Vestígio** (Domínio de Magias). |
| **3. Escolha configurável por descanso** | Estado persistente mutável a cada Descanso Curto ou Longo. | **Bárbaro/Guerreiro/Guardião/Ladino/Paladino** (Maestria em Arma), **Druida — Terra** (Terreno), **Guardião — Caçador** (Presa do Caçador / Táticas Defensivas), **Bárbaro — Coração Selvagem** (Aspecto), **Artífice — Armeiro** (Modelo de Armadura), **Bruxo — Ínfero** (Resistência Ínfera), **Ladino — Herdeiro dos Três** (Lealdade Terrível), **Guerreiro — Estandarte** (Idioma), **Mago — Transmutador** (Pedra do Transmutador), **Mago** (Maestria de Magias), **Senhor das Feras / Vestígio** (forma do companheiro). |
| **4. Escolha modal em combate / por uso** | Menu de opções acionadas no momento do uso (muitas vezes drenando um pool ou dado de dano). | **Clérigo/Paladino** (Canalizar Divindade), **Ladino** (Golpe Astuto), **Bárbaro** (Golpe Brutal; Fúria dos Selvagens), **Druida — Estrelas** (Forma Estrelada), **Bruxo — Arquifada** (Passos Feéricos), **Monge — Mão Espalmada** (Técnica), **Artífice — Artilheiro** (Canhão Místico), **Paladino — Gênios** (Punição Elemental), **Feiticeiro — Fogo Mágico** (Explosão), **Mago — Adivinhador** (Terceiro Olho), **Mago — Transmutador** (Mestre Transmutador), **Clérigo — Arcano** (Modificar Magia). |
| **5. Escolha de magias/truques especiais** | Magias ou truques puxados de **outras listas de classe**, escolas específicas ou círculos de assinatura, frequentemente com troca por nível ou descanso. | **Bardo** (Descobertas Mágicas, Segredos Mágicos, Colégio da Lua), **Guardião** (Combatente Druídico), **Paladino** (Combatente Abençoado), **Bruxo** (Pacto do Tomo, Arcana Mística), **Clérigo — Arcano** (Estudante do Arcano, Maestria Mágica), **Mago** (Grimório, Erudito da Escola, Maestria de Magias, Assinatura Mágica), **Guerreiro — Cavaleiro Místico / Ladino — Trapaceiro Arcano / Monge — Artes Místicas** (1/3 conjuradores). |
| **6. Proficiências e salvaguardas bônus (com fallback)** | Perícia, ferramenta, idioma ou salvaguarda concedida por característica — muitas vezes com regra *"se já possuir, escolha outra"*. | **Artífice** (Ferramentas do Ofício em todas as 5 subclasses), **Bardo — Conhecimento/Lua**, **Clérigo — Conhecimento/Arcano**, **Guerreiro — Mestre da Batalha/Estandarte/Arqueiro Arcano**, **Guardião — Vigilante das Sombras** (salvaguarda), **Paladino — Gênios**, **Mago — Lâmina Cantante/Encantador**, **Bárbaro** (Conhecimento Primordial). |

### Resumo executivo por classe (13 classes)

| Classe | Fonte | Subclasses 2024 | Repertório/Pool principal de escolhas | Escolhas estruturais em `featureChoices` hoje? | Principal lacuna para roadmap |
| :--- | :--- | :---: | :--- | :---: | :--- |
| **Artífice** | `eb-forge` | 5 | Replicar Item Mágico (4→8 projetos, 2→6 ativos), Modelo de Armadura, Elixir, Canhão, Atlas | Não | **Ausente em `resources.ts`**; falta catálogo/seletor de Projetos, itens ativos, Modelo de Armadura e elixires. |
| **Bárbaro** | `phb-2024` | 4 | Fúrias (2→6), Maestria (2→4), Golpe Brutal, Fúria/Aspecto dos Selvagens | Não | Falta seletor de efeito de Golpe Brutal, Conhecimento Primordial, escolhas de Coração Selvagem e troca de maestria em descanso. |
| **Bardo** | `phb-2024` + `fr-2025` | 5 | Inspiração (d6→d12), Especialização (2→4), Segredos Mágicos (Nv 10+), Descobertas Mágicas (Nv 6) | Não | Falta suporte a magias de listas cruzadas (Clérigo/Druida/Mago) e troca de truques/instrumentos. |
| **Bruxo** | `phb-2024` + `au-2026` | 5 | **Invocações Místicas (1→10)**, **Arcana Mística (6º–9º)**, Pactos (Lâmina/Tomo/Corrente), Resistência Ínfera, Vestígio | Não | `INVOCACOES_MISTICAS` já existe (28 opções), mas **sem seletor persistido**, sem validação de pré-requisitos, sem sub-escolhas (truque da Explosão Agonizante, 3 truques/2 rituais do Tomo) e sem Arcana Mística. |
| **Clérigo** | `phb-2024` + `fr-2025` + `au-2026` | 6 | Ordem Divina, Canalizar Divindade (2→4), Golpes Abençoados | **Sim (`clerigo_ordem_divina`)** | Ordem Divina é só escolha textual (não concede armadura/truque/bônus automaticamente); falta seletor de Golpes Abençoados e magias/truques do Domínio Arcano. |
| **Druida** | `phb-2024` | 4 | Ordem Primal, Forma Selvagem (2→4), Fúria Elemental, Terreno (Terra), Forma Estrelada (Estrelas) | **Sim (`druida_ordem_primal`)** | `landTerrain` já funciona! Mas Ordem Primal não aplica bônus automaticamente; faltam seletor de Fúria Elemental e escolha ativa de Forma Estrelada. |
| **Feiticeiro** | `phb-2024` + `fr-2025` | 5 | **Pontos de Feitiçaria (2→20) + Metamagia (2→4→6)**, Feitiçaria Inata, Afinidade Dracônica | Não | `METAMAGIA_OPCOES` já existe (10 opções) e PF já funciona na aba Magias, mas **não salva quais Metamagias o personagem escolheu** nem permite trocar por nível; falta seletor de Afinidade Elemental Dracônica. |
| **Guardião** | `phb-2024` + `fr-2025` | 5 | Maestria (2), Estilo de Luta (+ Combatente Druídico), Inimigo Favorito, Presa/Táticas (Caçador), Fera Primal | Não | Toggles de Marca/Colosso/Golpes Terríveis existem; faltam opção Combatente Druídico (2 truques Druida), troca de Presa/Táticas no descanso e escolha de Fera Primal. |
| **Guerreiro** | `phb-2024` + `fr-2025` + `au-2026` | 6 | Maestria (3→6), Estilo de Luta (2× no Campeão), **Manobras (3→9)**, **Disparo Arcano (2→6)**, Dados Psiônicos | Não | `MANOBRAS_MESTRE_BATALHA` já existe (20 opções), mas **sem seletor persistido**; falta seletor de Disparo Arcano (8 opções), 2º Estilo do Campeão, Estudioso da Guerra e pool de Dados Psiônicos. |
| **Ladino** | `phb-2024` + `fr-2025` | 5 | Especialização (2→4), Maestria (2), Golpe Astuto (custo em d6), Dados Psiônicos, Lealdade Terrível | Não | Ataque Furtivo tem toggle; faltam menu/desconto de d6 do Golpe Astuto, pool de Dados Psiônicos (Adaga Espiritual), Lealdade Terrível e troca de idioma/perícias. |
| **Mago** | `phb-2024` + `fr-2025` + `au-2026` | 9 | Grimório (6 + 2/nível + bônus de escola), Acadêmico, Recuperação Arcana, Memorizar Magia, Maestria/Assinatura, Pedra do Transmutador | Não | Não há distinção persistida entre *grimório conhecido* e *magias preparadas*; faltam seletor de Acadêmico, bônus de escola gratuitas, Terceiro Olho e Pedra do Transmutador. |
| **Monge** | `phb-2024` + `au-2026` | 5 | Pontos de Foco (2→20), Artes Marciais (1d6→1d12), Técnica da Mão Espalmada, Sintonia Elemental, Foco Místico | Não | Foco/Metabolismo existem; faltam opções modais de técnica/dano elemental, ferramenta inicial e conjuração do Guerreiro das Artes Místicas. |
| **Paladino** | `phb-2024` + `fr-2025` | 5 | Mãos Consagradas (5×Nv), Canalizar Divindade (2→3), Maestria (2), Estilo de Luta (+ Combatente Abençoado), Punição Elemental, Aura Elemental | Não | Recursos base existem; faltam Combatente Abençoado (2 truques Clérigo), troca de Maestria em descanso e opções modais/aura das subclasses. |

---

## 3. Estado atual da infraestrutura de escolhas no app

Ao cruzar o código em `src/types/`, `src/rules/` e `src/components/`:
- **`character.featureChoices: Record<string, string[]>`** já existe no tipo e no `PlannerWorkspace.tsx`, mas hoje **apenas 2 características** em toda a base usam `choiceKey`/`choiceOptions`: `clerigo_ordem_divina` e `druida_ordem_primal` (e ambas são escolhas isoladas sem efeitos mecânicos automáticos ligados ao `calculator.ts`).
- **Listas estruturadas já prontas nos dados, porém só para exibição (sem seletor na ficha):**
  - `METAMAGIA_OPCOES` (10 opções — `src/data/sorcerer.ts`)
  - `INVOCACOES_MISTICAS` (28 opções — `src/data/classes/arcane.ts`)
  - `MANOBRAS_MESTRE_BATALHA` (20 opções — `src/data/classes/martials.ts`)
  - `CRIANDO_ESPACOS_FEITICEIRO`, `MANIFESTACOES_DA_ORDEM`, `SURTO_MAGIA_SELVAGEM` (`src/data/sorcerer.ts`)
- **Escolas/escolhas já parcialmente modeladas:**
  - `masteryWeaponIds` (Maestria em Arma — limite por tabela `weaponMasteries`, sem fluxo dedicado de troca em Descanso Longo).
  - `fightingStyleChoice` (Estilo de Luta — funciona no nível 1/2, mas não contempla o 2º Estilo do Campeão no Nv 7 nem as alternativas *Combatente Druídico* / *Combatente Abençoado*).
  - `expertiseSkills` (Especialização — funciona na fila de evolução via `src/rules/expertise.ts`).
  - `landTerrain` (Círculo da Terra — seletor pronto na aba Magias).
  - `activeToggles` (toggles de combate em `resources.ts` / `SheetCombatTab.tsx`: Fúria, Frenesi, Fúria Divina, Golpe Brutal, Golpe Divino, Ataque Primal, Marca do Predador, Assassino de Colossos, Golpes Terríveis, Ataque Furtivo).
  - `levelUpQueue.ts` atualmente resolve: subclasse, talento/ASI, sub-escolhas de talento, perícias de classe/espécie, idiomas, especialização, truques e magias preparadas — **não** inclui escolhas de Metamagia, Invocações, Manobras, Disparo Arcano, Projetos de Artífice, Ordem Divina/Primal, Golpes Abençoados, Fúria Elemental ou escolhas de subclasse.

---

## 4. Mapeamento detalhado por classe e subclasse (2024)

### 4.1. Artífice (`eb-forge`) — 5 subclasses

#### Classe base
| Nv | Característica | Tipo | Quantidade / Escopo | Pool / Recurso | Ampliação / Troca | Status | Observações |
| :---: | :--- | :--- | :--- | :--- | :--- | :---: | :--- |
| 1 | Perícias e Ferramenta de Artesão | Fixa | 2 perícias (lista de 7) + 1 Ferramenta de Artesão livre | — | — | 🟡 Parcial | Perícias automatizadas; escolha da ferramenta de artesão é só texto. |
| 1 | Equipamento inicial | Fixa | Opção A (kit) ou B (150 PO) | — | — | ✅ Automatizado | Via assistente de criação. |
| 1 | Conjuração (Truques / Preparadas) | Ampliável / Por descanso | 2 truques (→3 Nv 10, →4 Nv 14); preparadas por tabela | Espaços meio-conjurador | Truque: troca **1 em Descanso Longo**. Preparadas: troca livre em Descanso Longo. | 🟡 Parcial | Atenção: diferente da maioria das classes 2024, o texto diz troca de truque em **Descanso Longo** (não só nível). |
| 1 | Magia do Funileiro | Modal | Escolhe 1 item de lista de 30 objetos mundanos | `INT` (mín. 1) / Descanso Longo | Item dura até Descanso Longo | ⚪ Só texto | Sem pool em `resources.ts`. |
| 2 | **Replicar Item Mágico** | **Pool / Ampliável / Substituível (nível) / Por descanso** | **Projetos conhecidos:** 4 (Nv 2) → 5 (Nv 6) → 6 (Nv 10) → 7 (Nv 14) → 8 (Nv 18). **Itens ativos simultâneos:** 2 → 3 → 4 → 5 → 6. | Tabela de projetos dividida em Nv 2+, 6+, 10+ e 14+ (inclui opções repetíveis `*`). | **Troca 1 projeto a cada nível** de Artífice; cria 1–2 itens em Descanso Longo. | ⚪ Só texto | **Alta prioridade no roadmap.** Falta tabela estruturada de projetos fora da string de descrição. |
| 6 | Funileiro de Itens Mágicos | Modal | 3 opções sobre item replicado: Recarregar, Drenar (→ espaço 1º/2º) ou Transmutar (→ outro projeto conhecido) | Espaços / 1× Descanso Longo (Drenar/Transmutar) | — | ⚪ Só texto | Ligado ao estado dos itens ativos de Replicar Item Mágico. |
| 7 | Lampejo de Gênio | Recurso | Bônus `+INT` (mín. 1) em teste/SG falho | `INT` (mín. 1) / Descanso Longo (+1 Curto Nv 14; todos Curto Nv 20 se sintonizado) | — | ⚪ Só texto | Ausente em `resources.ts`. |
| 10 | Adepto em Itens Mágicos | Ampliável | +1 projeto, +1 truque, sintonia até 4 (→5 Nv 14, →6 Nv 18) | Limite de sintonia | — | ⚪ Só texto | — |
| 11 | Item Armazenador de Magia | Por descanso | 1 magia de Artífice (1º–3º, tempo 1 ação, sem M consumido) guardada em arma/foco | `2 × INT` usos (mín. 2) | Troca em Descanso Longo | ⚪ Só texto | Não exige ter a magia preparada. |
| 14/18/20 | Artifício Avançado / Mestre / Alma | Recurso / Modal | Nv 20: escolhe quantos itens Incomuns/Raros replicados desintegrar (20 PV/item) | Itens ativos | — | ⚪ Só texto | Depende do rastreamento de itens replicados. |

#### Subclasses de Artífice (5)
1. **Alquimista (`efa-alquimista`)**
   - Nv 3 *Ferramentas do Ofício* — **Fallback**: Suprimentos de Alquimista e Kit de Herbalismo; se já possuir, escolhe 1 ou 2 outras Ferramentas de Artesão. `⚪ Só texto`
   - Nv 3 *Elixir Experimental* — **Por descanso / Modal / Aleatório**: cria 2 elixires (→3 Nv 5, →4 Nv 9, →5 Nv 15) rolando 1d6 (linha 5 = **escolha livre** entre as outras 5); gastar espaço permite **escolher** o efeito diretamente. `⚪ Só texto`
   - Nv 5/9/15 *Sábio Alquímico / Reagentes Restauradores / Maestria Química* — pool `INT`/Longo para *Restauração Menor* grátis e 1×/Longo *Caldeirão Borbulhante de Tasha*. `⚪ Só texto`
2. **Armeiro (`efa-armeiro`)**
   - Nv 3 *Ferramentas do Ofício* — **Fallback**: Ferramentas de Ferreiro (ou outra Ferramenta de Artesão). `⚪ Só texto`
   - Nv 3 *Modelo de Armadura* — **Por descanso (Curto ou Longo)**: escolhe entre **Colosso**, **Guardião** ou **Infiltrador** (troca com Ferramentas de Ferreiro). Cada modelo troca a arma especial (`INT` no ataque/dano) e benefícios/pools (Estatura Gigante `INT`/Longo; Reação Nv 15 Guardião `INT`/Longo; Voo Bônus Nv 15 Infiltrador `INT`/Longo). `⚪ Só texto`
   - Nv 9 *Armeiro Aprimorado* — **Ampliável / Substituível**: +1 projeto **restrito à categoria Armadura** (troca só por outra Armadura) +1 item ativo de Armadura. `⚪ Só texto`
   - Nv 15 *Armadura Aperfeiçoada (Colosso)* — **Modal**: ao usar Estatura Gigante, escolhe Grande ou Enorme. `⚪ Só texto`
3. **Artilheiro (`efa-artilheiro`)**
   - Nv 3 *Ferramentas do Ofício* — **Fallback**: Ferramentas de Entalhador (ou outra Ferramenta de Artesão). `⚪ Só texto`
   - Nv 3 *Canhão Místico* — **Modal (por criação e por ativação)**: escolhe aparência (carregado/pernas/rodas) e, em cada Ação Bônus, escolhe **Lança-Chamas**, **Balista Energética** ou **Protetor**. No Nv 15 (*Posição Fortificada*), opera 2 canhões com opções iguais ou diferentes. `⚪ Só texto`
   - Nv 5 *Arma de Fogo Arcana* — **Por descanso**: escolhe 1 Bastão, Cajado, Varinha ou arma Marcial à Distância em Descanso Longo. `⚪ Só texto`
4. **Ferreiro de Batalha (`efa-ferreiro-batalha`)**
   - Nv 3 *Ferramentas do Ofício* — **Fallback**: Ferramentas de Ferreiro (ou outra Ferramenta de Artesão). `⚪ Só texto`
   - Nv 3 *Defensor de Aço* — companheiro com ação *Reparar* (3/dia); aparência (bípede/quadrúpede) livre. `⚪ Só texto`
   - Nv 9 *Descarga Arcana* — **Modal**: ao acertar, escolhe **Energia Destrutiva** (+2d6, →4d6 Nv 15) ou **Energia Restauradora** (cura 2d6, →4d6 Nv 15); pool `INT`/Longo. `⚪ Só texto`
5. **Cartógrafo (`efa-cartografo`)**
   - Nv 3 *Ferramentas do Ofício* — **Fallback**: Suprimentos de Calígrafo e Ferramentas de Cartógrafo (se já tiver, 1 ou 2 outras Ferramentas de Artesão). `⚪ Só texto`
   - Nv 3 *Atlas do Aventureiro* — **Por descanso**: escolhe de 2 até `1 + INT` criaturas para portar mapas. `⚪ Só texto`
   - Nv 3 *Magia Cartográfica* — pool `INT`/Longo para *Fogo das Fadas* grátis. `⚪ Só texto`

---

### 4.2. Bárbaro (`phb-2024`) — 4 subclasses

#### Classe base
| Nv | Característica | Tipo | Quantidade / Escopo | Pool / Recurso | Ampliação / Troca | Status | Observações |
| :---: | :--- | :--- | :--- | :--- | :--- | :---: | :--- |
| 1 | Perícias | Fixa | 2 perícias (lista de 6) | — | — | ✅ Automatizado | Assistente e ficha. |
| 1 | Fúria | Recurso / Toggle | — | 2→3→4→5→6 usos (+1 Curto, todas Longo) | — | ✅ Automatizado | Toggle `furia` integrado a dano e resistências. |
| 1 | Maestria em Arma | Ampliável / Por descanso | 2 armas Corpo a Corpo (→3 Nv 4, →4 Nv 10) | — | **Troca 1 arma em Descanso Longo** | 🟡 Parcial | Seleção e limite funcionam; sem fluxo dedicado de troca por descanso nem filtro exclusivo de armas corpo a corpo. |
| 3 | Conhecimento Primordial | Fixa | +1 perícia da lista de Bárbaro Nv 1 | — | — | ⚪ Só texto | Sem pendência na fila de evolução. |
| 9 | Golpe Brutal (+13 / +17) | Modal / Ampliável | Escolhe entre **Golpe Debilitador** ou **Golpe Poderoso** (e mais opções nos Nv 13/17!) | Abre mão da Vantagem do Ataque Imprudente | — | 🟡 Parcial | Toggle de `+1d10` existe; falta escolha do efeito e **faltam os textos de Nv 13 e 17 nos dados**. |

#### Subclasses de Bárbaro (4)
1. **Trilha da Árvore do Mundo (`trilha-arvore-do-mundo`)**
   - Nv 3 *Vitalidade da Árvore* — modal (escolhe aliado a 3 m para PV Temp. no início do turno em Fúria). `⚪ Só texto`
   - Nv 10 *Raízes Devastadoras* — **Modal**: ao acertar com arma Pesada/Versátil, escolhe maestria **Derrubar** ou **Empurrar**. `⚪ Só texto`
2. **Trilha do Berserker (`trilha-berserker`)**
   - Nv 3 *Frenesi* — toggle `frenesi` (`+bônus Fúria` em d6 no 1º acerto com FOR/Imprudente). `✅ Automatizado`
   - Nv 14 *Presença Intimidante* — 1×/Longo (ou gasta 1 Fúria). `⚪ Só texto`
3. **Trilha do Coração Selvagem (`trilha-coracao-selvagem`)**
   - Nv 3 *Fúria dos Selvagens* — **Modal (a cada Fúria)**: escolhe **Águia**, **Lobo** ou **Urso**. `⚪ Só texto`
   - Nv 6 *Aspecto dos Selvagens* — **Por descanso (Descanso Longo)**: escolhe **Coruja**, **Pantera** ou **Salmão**. `⚪ Só texto`
   - Nv 10 *Arauto da Natureza* — **Modal (a cada Fúria)**: escolhe **Carneiro**, **Falcão** ou **Leão**. `⚪ Só texto`
   - Nv 14 *Poder dos Selvagens* — ⚠️ **Texto corrompido nos dados** (contém introdução do Fanático; precisa revisão de texto para conferir se há nova escolha).
4. **Trilha do Fanático (`trilha-fanatico`)**
   - Nv 3 *Campeão dos Deuses* — pool de dados `4d12` (→5 Nv 6, →6 Nv 12, →7 Nv 17) / Longo. `⚪ Só texto`
   - Nv 3 *Fúria Divina* — **Modal (por acerto)**: escolhe **Necrótico** ou **Radiante**. Toggle de dano existe em `resources.ts`. `🟡 Parcial`
   - Nv 10 *Presença Zelosa* — 1×/Longo (ou gasta 1 Fúria). `⚪ Só texto`

---

### 4.3. Bardo (`phb-2024` + `fr-2025`) — 5 subclasses

#### Classe base
| Nv | Característica | Tipo | Quantidade / Escopo | Pool / Recurso | Ampliação / Troca | Status | Observações |
| :---: | :--- | :--- | :--- | :--- | :--- | :---: | :--- |
| 1 | Perícias & Instrumentos | Fixa | 3 perícias (quaisquer das 18) + 3 Instrumentos Musicais | — | — | 🟡 Parcial | Perícias automatizadas; escolha dos 3 instrumentos não tem seletor. |
| 1 | Inspiração de Bardo | Recurso | d6 → d8 (Nv 5) → d10 (Nv 10) → d12 (Nv 15) | `CAR` (mín. 1) / Longo (Curto Nv 5+) | — | ✅ Automatizado | Recurso e rolagem em `resources.ts`. |
| 1 | Conjuração (Truques) | Ampliável / Substituível (nível) | 2 truques (→3 Nv 4, →4 Nv 10) | Espaços conjurador completo | **Troca 1 truque a cada nível** de Bardo | ✅ Automatizado | Controlado pelo editor de magias. |
| 2 | Especialização | Fixa / Ampliável | 2 perícias proficientes (→+2 no Nv 9 = 4 total) | — | — | ✅ Automatizado | `src/rules/expertise.ts` + fila de evolução. |
| 10 | **Segredos Mágicos** | **Ampliável / Substituível (nível)** | Toda nova magia preparada (Nv 10–20) pode vir de **Bardo, Clérigo, Druida ou Mago**. | Espaços conjurador completo | Ao trocar uma preparada, pode trocar por magia dessas 4 listas. | ⚪ Só texto | Seletor de magias hoje filtra só pela lista da classe. |

#### Subclasses de Bardo (5)
1. **Colégio da Bravura (`colegio-bravura`)**
   - Nv 3 *Inspiração em Combate* — modal de uso do dado alheio (**Defensivo** na CA ou **Ofensivo** no dano). `⚪ Só texto`
   - Nv 3 *Treinamento Marcial* — concede armas Marciais, armaduras Médias e Escudos (verificar se `calculator.ts` aplica automaticamente!). `⚪ Só texto`
2. **Colégio da Dança (`colegio-danca`)**
   - Sem escolhas estruturais de build. Possui Defesa sem Armadura (`10+DES+CAR`) e uso de Inspiração sem gastar para dano desarmado. `⚪ Só texto`
3. **Colégio do Conhecimento (`colegio-conhecimento`)**
   - Nv 3 *Proficiências Bônus* — **+3 perícias à escolha** (⚠️ **ausente no texto atual**, só consta no título!). `⚪ Só texto`
   - Nv 6 *Descobertas Mágicas* — **Ampliável / Substituível (nível)**: escolhe **2 magias ou truques** das listas de **Clérigo, Druida ou Mago** (sempre preparadas); pode **substituir 1 a cada nível** de Bardo. `⚪ Só texto`
4. **Colégio do Glamour (`colegio-glamour`)**
   - Nv 3 *Magia Fascinante* — **Modal**: escolhe impor **Amedrontado** ou **Enfeitiçado**. `⚪ Só texto`
   - Nv 6 *Manto de Majestade* — 1×/Longo ou espaço 3º+. `⚪ Só texto`
5. **Colégio da Lua (`fr25-colegio-lua`)**
   - Nv 3 *Conhecimento Primordial* — **Substituível (nível) + Fixa**: escolhe **1 truque de Druida** (troca 1 a cada nível de Bardo) + **1 perícia** entre 6 opções (`Adestrar Animais, Intuição, Medicina, Natureza, Percepção, Sobrevivência`). `⚪ Só texto`
   - Nv 3 *Inspiração da Lua* — modal (Eclipse Inspirado vs Vitalidade Lunar gastando Inspiração). `⚪ Só texto`

---

### 4.4. Bruxo (`phb-2024` + `au-2026`) — 5 subclasses

#### Classe base
| Nv | Característica | Tipo | Quantidade / Escopo | Pool / Recurso | Ampliação / Troca | Status | Observações |
| :---: | :--- | :--- | :--- | :--- | :--- | :---: | :--- |
| 1 | Perícias | Fixa | 2 perícias (lista de 7) | — | — | ✅ Automatizado | Assistente e ficha. |
| 1 | **Invocações Místicas** | **Ampliável / Substituível (nível) / Pré-requisitos / Repetíveis** | **1 (Nv 1) → 3 (Nv 2) → 5 (Nv 5) → 6 (Nv 7) → 7 (Nv 9) → 8 (Nv 12) → 9 (Nv 15) → 10 (Nv 18)** | Lista oficial: 28 invocações em `INVOCACOES_MISTICAS` | **Troca 1 invocação a cada nível** de Bruxo (proibido remover se for pré-requisito de outra!). | ⚪ Só texto | **Alta prioridade no roadmap.** Inclui **sub-escolhas dentro de invocações específicas** (listadas abaixo). |
| 1 | Magia de Pacto | Recurso | Espaços de mesmo círculo (Curto/Longo) | Espaços de Pacto | — | ✅ Automatizado | Restaura no Curto + Astúcia Mágica (Nv 2). |
| 11 | **Arcana Mística** | **Ampliável / Substituível (nível)** | 1 magia de Bruxo por círculo: **6º (Nv 11), 7º (Nv 13), 8º (Nv 15), 9º (Nv 17)**. | 1 conjuração grátis/dia por arcanum | **Troca 1 arcanum a cada nível** de Bruxo (mesmo círculo). | ⚪ Só texto | Sem seletor ou rastreador de uso diário. |

#### Sub-escolhas embutidas nas Invocações Místicas (`INVOCACOES_MISTICAS`)
Essas invocações **abrem uma segunda escolha** ao serem selecionadas:
- **Explosão Agonizante** (Nv 2+, repetível): escolhe **1 truque de Bruxo de dano**.
- **Explosão Repulsiva** (Nv 2+, repetível): escolhe **1 truque de Bruxo de ataque**.
- **Lança Mística** (Nv 2+, repetível): escolhe **1 truque de Bruxo de dano (alcance ≥ 3 m)**.
- **Lições dos Grandes Antigos** (Nv 2+, repetível): escolhe **1 talento de Origem**!
- **Pacto da Lâmina**: cria/vincula arma de pacto + escolhe tipo de dano por acerto (**Necrótico, Psíquico ou Radiante**).
- **Pacto do Tomo**: escolhe **3 truques + 2 rituais de 1º círculo de qualquer classe** (e pode trocar invocando outro livro!).
- **Pacto da Corrente**: escolhe forma do familiar (inclui especiais: Diabrete, Pseudodragão, Quasit, Sprite, Esfinge Maravilhosa, Slaad Girino, etc.).
- **Investimento do Mestre da Corrente** (Nv 5+): escolhe Voo ou Natação 12 m + dano Necrótico ou Radiante.
- **Sorvedouro de Vida** (Nv 9+): escolhe Necrótico, Psíquico ou Radiante (1×/turno).

#### Subclasses de Bruxo (5)
1. **Patrono Arquifada (`patrono-arquifada`)**
   - Nv 3/6 *Passos Feéricos / Fuga em Névoa* — **Modal**: pool `CAR`/Longo de *Passo Nebuloso* grátis; ao conjurar escolhe efeito (**Provocante**, **Revigorante**, e Nv 6+: **Desvanecedor**, **Terrível**). `⚪ Só texto`
2. **Patrono Celestial (`patrono-celestial`)**
   - Nv 3 *Luz Medicinal* — pool de `(1 + Nv) × d6` / Longo (máx. `CAR` dados por vez). `⚪ Só texto`
3. **Patrono O Grande Antigo (`patrono-grande-antigo`)**
   - Nv 10 *Danação Mística* — modal (atributo escolhido em *Danação* também dá Desvantagem em SG). `⚪ Só texto`
4. **Patrono Ínfero (`patrono-infero`)**
   - Nv 6 *A Sorte do Próprio Tenebroso* — pool (`CAR`/Longo no PHB 2024; checar texto) `+1d10` em teste/SG. `⚪ Só texto`
   - Nv 10 *Resistência Ínfera* — **Por descanso (Curto ou Longo)**: escolhe **1 tipo de dano** (exceto Energético) para ter Resistência. `⚪ Só texto`
5. **Patrono Vestígio (`au-patrono-vestigio`)**
   - Nv 3 *Companheiro Vestígio* — **Por descanso (Descanso Longo)**: escolhe tipo/forma entre **Celestial**, **Ínfero** ou **Morto-Vivo** (muda resistência, dano e poder divino 1/dia). `⚪ Só texto`
   - Nv 3 *Magias do Vestígio* — **Fixa**: escolhe **1 domínio de Clérigo** entre **Vida, Luz, Enganação (Trapaça) ou Guerra** para receber suas magias de domínio sempre preparadas. `⚪ Só texto`

---

### 4.5. Clérigo (`phb-2024` + `fr-2025` + `au-2026`) — 6 subclasses

#### Classe base
| Nv | Característica | Tipo | Quantidade / Escopo | Pool / Recurso | Ampliação / Troca | Status | Observações |
| :---: | :--- | :--- | :--- | :--- | :--- | :---: | :--- |
| 1 | Perícias | Fixa | 2 perícias (lista de 5) | — | — | ✅ Automatizado | Assistente e ficha. |
| 1 | **Ordem Divina** | Fixa | **Protetor** (Armas Marciais + Pesadas) ou **Taumaturgo** (+1 truque + `SAB` em Arcanismo ou Religião) | — | — | 🟡 Parcial | Possui `choiceKey: 'clerigo_ordem_divina'`, mas **não concede automaticamente** proficiências, truque extra nem bônus em Arcanismo/Religião. |
| 1 | Conjuração (Truques) | Ampliável / Substituível (nível) | 3 truques (→4 Nv 4, →5 Nv 10; +1 se Taumaturgo) | Espaços conjurador completo | Troca 1 truque a cada nível | ✅ Automatizado | Editor de magias. |
| 2 | Canalizar Divindade | Modal / Recurso | Escolhe entre Centelha Divina (cura ou Necrótico/Radiante), Expulsar Mortos-Vivos ou opção da subclasse | 2 (Nv 2) → 3 (Nv 6) → 4 (Nv 18) | +1 Curto / todas Longo | 🟡 Parcial | Pool existe em `resources.ts`; escolhas de efeito são só texto. |
| 7 | **Golpes Abençoados** | Fixa | **Conjuração Poderosa** (`+SAB` em truques) ou **Golpe Divino** (`+1d8` Necrótico/Radiante em arma 1×/turno; +1d8 no Nv 14) | — | — | 🟡 Parcial | Toggle `golpe-divino` existe, mas **não persiste** qual opção foi escolhida nem aplica Conjuração Poderosa automaticamente. |
| 10 | Intervenção Divina (+20) | Modal / Recurso | Escolhe magia de Clérigo até 5º círculo sem espaço (Nv 20 inclui *Desejo*, recarga 2d4 Longos) | 1×/Longo | — | 🟡 Parcial | Contador existe em `resources.ts`. |

#### Subclasses de Clérigo (6)
1. **Domínio da Guerra (`dominio-da-guerra`)** — Nv 3 *Sacerdote da Guerra* (pool `SAB`/Curto ou Longo). `⚪ Só texto`
2. **Domínio da Luz (`dominio-da-luz`)** — Nv 3 *Labareda Protetora* (pool `SAB`/Longo, →Curto no Nv 6); Nv 17 *Coroa de Luz* (pool `SAB`/Longo). `⚪ Só texto`
3. **Domínio da Trapaça (`dominio-da-trapaca`)** — Sem escolha estrutural; *Bênção do Trapaceiro* escolhe alvo até próximo Longo. `⚪ Só texto`
4. **Domínio da Vida (`dominio-da-vida`)** — Sem escolha estrutural; *Preservar a Vida* distribui pool `5 × Nv` PV entre aliados. `⚪ Só texto`
5. **Domínio do Conhecimento (`fr25-dominio-conhecimento`)**
   - Nv 3 *Bênçãos do Conhecimento* — **Fixa**: **1 Ferramenta de Artesão** + **2 perícias com Especialização** entre `Arcanismo, História, Natureza, Religião`. `⚪ Só texto`
   - Nv 3 *Magia Mental* — **Modal**: gasta Canalizar Divindade e escolhe 1 magia de Adivinhação da tabela de domínio preparada. `⚪ Só texto`
   - Nv 6 *Mente Desimpedida* — **Fallback**: proficiência em SG de Inteligência; se já tiver, **escolhe outra salvaguarda**. `⚪ Só texto`
6. **Domínio Arcano (`au-dominio-arcano`)**
   - Nv 3 *Modificar Magia* — **Modal**: ao conjurar com Canalizar Divindade, escolhe **Magia Fortalecedora** ou **Magia Tenaz**. `⚪ Só texto`
   - Nv 3 *Estudante do Arcano* — **Fixa / Fallback + Substituível (nível)**: proficiência em Arcanismo (ou outra perícia de Clérigo se já tiver) + **2 truques de Mago** (**troca 1 por nível** de Clérigo). `⚪ Só texto`
   - Nv 17 *Maestria Mágica* — **Ampliável / Substituível (nível)**: escolhe **4 magias de Mago (1 de 6º, 1 de 7º, 1 de 8º e 1 de 9º)** sempre preparadas; **troca 1 por nível** de Clérigo (mesmo círculo). `⚪ Só texto`

---

### 4.6. Druida (`phb-2024`) — 4 subclasses

#### Classe base
| Nv | Característica | Tipo | Quantidade / Escopo | Pool / Recurso | Ampliação / Troca | Status | Observações |
| :---: | :--- | :--- | :--- | :--- | :--- | :---: | :--- |
| 1 | Perícias | Fixa | 2 perícias (lista de 8) | — | — | ✅ Automatizado | Assistente e ficha. |
| 1 | **Ordem Primal** | Fixa | **Protetor** (Armas Marciais + Médias) ou **Xamã** (+1 truque + `SAB` em Arcanismo ou Natureza) | — | — | 🟡 Parcial | Possui `choiceKey: 'druida_ordem_primal'`, mas **não aplica automaticamente** armaduras/truque/bônus em perícia. |
| 2 | Forma Selvagem | Recurso / Modal | Escolhe fera elegível por ND e movimento (e 4/6/8 formas conhecidas no PHB 2024) | 2 (Nv 2) → 3 (Nv 6) → 4 (Nv 17) | +1 Curto / todas Longo | 🟡 Parcial | Filtro de elegibilidade existe em `CreaturesBrowser.tsx`; não salva lista de formas conhecidas nem aplica PV Temp./ficha da fera. |
| 7 | **Fúria Elemental** | Fixa | **Ataque Primal** (`+1d8` Elétrico/Gélido/Ígneo/Trovejante 1×/turno; `2d8` Nv 15) ou **Conjuração Poderosa** (`+SAB` em truques) | — | — | 🟡 Parcial | Toggle `ataque-primal` existe; falta escolha persistida e bônus de Conjuração Poderosa. |

#### Subclasses de Druida (4)
1. **Círculo da Lua (`circulo-da-lua`)** — Nv 6 *Radiância Lunar* (modal: tipo normal ou Radiante por acerto); Nv 10 *Passo Lunar* (pool `SAB`/Longo ou espaço 2º+). `⚪ Só texto`
2. **Círculo da Terra (`circulo-da-terra`)**
   - Nv 3 *Terreno (Magias de Círculo Druídico)* — **Por descanso (Descanso Longo)**: escolhe entre **Árido, Polar, Temperado ou Tropical** (define magias preparadas e, no Nv 10, a Resistência elemental). `✅ Automatizado` (via `character.landTerrain` na aba Magias; verificar se resistência Nv 10 aparece em `calculator.ts`).
   - Nv 6 *Recuperação Natural* — modal (escolhe espaços a recuperar em Curto, soma ≤ `⌈Nv/2⌉`). `⚪ Só texto`
3. **Círculo das Estrelas (`circulo-das-estrelas`)**
   - Nv 3 *Forma Estrelada* — **Modal (a cada ativação)**: escolhe constelação **Arqueiro**, **Dragão** ou **Taça** (no Nv 10 pode trocar no início de cada turno!). `⚪ Só texto`
   - Nv 6 *Presságio Cósmico* — rolagem diária (par = Prosperidade, ímpar = Infortúnio); pool `SAB`/Longo. `⚪ Só texto`
4. **Círculo do Mar (`circulo-do-mar`)** — Sem escolha estrutural; Nv 14 *Manifestação Oceânica* escolhe alvo próprio, aliado ou ambos (gastando 2 usos). `⚪ Só texto`

---

### 4.7. Feiticeiro (`phb-2024` + `fr-2025`) — 5 subclasses

#### Classe base
| Nv | Característica | Tipo | Quantidade / Escopo | Pool / Recurso | Ampliação / Troca | Status | Observações |
| :---: | :--- | :--- | :--- | :--- | :--- | :---: | :--- |
| 1 | Perícias | Fixa | 2 perícias (lista de 6) | — | — | ✅ Automatizado | Assistente e ficha. |
| 1 | Conjuração (Truques / Preparadas) | Ampliável / Substituível (nível) | 4 truques (→5 Nv 4, →6 Nv 10); preparadas por tabela | Espaços conjurador completo | Troca 1 truque (e 1 magia preparada) por nível | ✅ Automatizado | Conferir texto de troca de preparadas em `fei-1-conj`. |
| 1 | Feitiçaria Inata | Recurso / Toggle | — | 2×/Longo (ou 2 PF no Nv 7+) | — | ✅ Automatizado | Integrado à aba Magias. |
| 2 | **Fonte de Magia + Metamagia** | **Pool / Ampliável / Substituível (nível)** | **Pontos de Feitiçaria:** `= nível` (2→20). **Opções de Metamagia:** **2 (Nv 2) → 4 (Nv 10) → 6 (Nv 17)** dentre as **10 oficiais** em `METAMAGIA_OPCOES`. | `PF` (2→20), conversível de/para espaços (`CRIANDO_ESPACOS_FEITICEIRO`); Restauração Feiticeira Nv 5 (`⌊Nv/2⌋` no Curto, 1×/Longo). | **Troca 1 opção de Metamagia a cada nível** de Feiticeiro. | 🟡 Parcial | Pool de PF e conversão já funcionam na aba Magias e as 10 opções existem em `sorcerer.ts`, **mas o app não salva quais Metamagias o jogador escolheu nem oferece troca por nível!** |

#### Subclasses de Feiticeiro (5)
1. **Feitiçaria Aberrante (`feiticaria-aberrante`)**
   - Nv 3 *Magias Psiônicas* — concede lista fixa (em `FEITICEIRO_SUBCLASS_SPELLS`), porém na regra oficial 2024 também deveria permitir checar se há troca; texto de `fei-ab-3` está sem a tabela. `🟡 Parcial`
   - Nv 14 *Revelação em Carne* — **Modal (4 transformações com gasto de PF)** — ⚠️ **texto truncado em `fei-ab-14`** (só contém 1 frase!). `⚪ Só texto`
2. **Feitiçaria Dracônica (`feiticaria-draconica`)**
   - Nv 6 *Afinidade Elemental* — **Fixa**: escolhe **1 tipo de dano dracônico** entre **Ácido, Elétrico, Gélido, Ígneo ou Venenoso** (Resistência + `+CAR` no dano de magias desse tipo). `⚪ Só texto`
3. **Feitiçaria Mecânica (`feiticaria-mecanica`)**
   - Nv 3 *Restaurar Equilíbrio* — pool `CAR`/Longo. `⚪ Só texto`
   - Nv 6 *Bastião da Lei* — modal (gasta de **1 a 5 PF** para gerar d8s de escudo). `⚪ Só texto`
   - Tabela *Manifestações da Ordem* já existe em `sorcerer.ts` (`MANIFESTACOES_DA_ORDEM`).
4. **Feitiçaria Selvagem (`feiticaria-selvagem`)**
   - Nv 3 *Marés do Caos* + tabela 1d100 (`SURTO_MAGIA_SELVAGEM` completa em `sorcerer.ts`). `🟡 Parcial`
   - Nv 14 *Caos Controlado* — modal (rola 2× e escolhe 1).
   - Nv 18 *Surto Controlado* — **Modal**: escolhe qualquer efeito da tabela (exceto 97–00), 1×/Longo. `⚪ Só texto`
5. **Feitiçaria de Fogo Mágico (`fr25-feiticaria-fogo-magico`)**
   - Nv 3 *Explosão de Fogo Mágico* — **Modal** (1×/turno ao gastar PF): **Chamas Fortalecedoras** (PV Temp.) ou **Fogo Radiante** (escolhe **Ígneo ou Radiante**). `⚪ Só texto`

---

### 4.8. Guardião (`phb-2024` + `fr-2025`) — 5 subclasses

#### Classe base
| Nv | Característica | Tipo | Quantidade / Escopo | Pool / Recurso | Ampliação / Troca | Status | Observações |
| :---: | :--- | :--- | :--- | :--- | :--- | :---: | :--- |
| 1 | Perícias | Fixa | 3 perícias (lista de 8) | — | — | ✅ Automatizado | Assistente e ficha. |
| 1 | Inimigo Favorito | Recurso / Toggle | *Marca do Predador* sempre preparada | 2→3→4→5→6 usos grátis / Longo | — | ✅ Automatizado | Toggle `marca-cacador` soma dado automático no dano. |
| 1 | Maestria em Arma | Por descanso | 2 armas com proficiência | — | **Troca em Descanso Longo** | 🟡 Parcial | Seleção existe; falta fluxo de troca por descanso. |
| 1 | Conjuração (Preparadas) | Por descanso | Preparadas por tabela | Espaços meio-conjurador | Troca **1 magia preparada em Descanso Longo** | ✅ Automatizado | Editor de magias. |
| 2 | **Estilo de Luta / Combatente Druídico** | Fixa / Substituível (nível) | 1 talento de Estilo de Luta **ou** *Combatente Druídico* (**2 truques de Druida** com `SAB`) | — | *Combatente Druídico*: troca **1 truque a cada nível** de Guardião. | 🟡 Parcial | `fightingStyleChoice` existe, mas opção alternativa *Combatente Druídico* (2 truques Druida) não é suportada. |
| 9 | Especialização | Fixa | +2 perícias proficientes (consta na progressão; ⚠️ falta feature em `features`) | — | — | 🟡 Parcial | Conferir `src/rules/expertise.ts`. |
| 10/14 | Incansável / Véu da Natureza | Recursos | `SAB`/Longo cada | `SAB` (mín. 1) / Longo | — | ⚪ Só texto | Ausentes em `resources.ts`. |

#### Subclasses de Guardião (5)
1. **Andarilho Feérico (`andarilho-feerico`)** — Nv 3 *Golpes Terríveis* (toggle `golpes-terriveis` `✅`); Nv 7 *Detalhe Sedutor* (modal: Amedrontado ou Enfeitiçado); Nv 15 *Andarilho Nebuloso* (`SAB`/Longo). `🟡 Parcial`
2. **Caçador (`cacador`)**
   - Nv 3 *Presa do Caçador* — **Por descanso (Curto ou Longo)**: escolhe **Assassino de Colossos** ou **Destruidor de Hordas**. `🟡 Parcial` (toggle `assassino-colossos` existe, mas falta escolha/troca persistida entre as 2 opções!).
   - Nv 7 *Táticas Defensivas* — **Por descanso (Curto ou Longo)**: escolhe **Defesa Contra Ataques Múltiplos** ou **Escapar de Hordas**. `⚪ Só texto`
3. **Senhor das Feras (`senhor-das-feras`)**
   - Nv 3 *Companheiro Primal* — **Por descanso (Descanso Longo)**: escolhe bloco **Fera da Terra**, **Fera do Céu** ou **Fera do Mar** (Terra também escolhe dano Cont./Cort./Perf. ao invocar). `⚪ Só texto`
   - Nv 7 *Treinamento Excepcional* — modal (dano normal ou Energético por acerto). `⚪ Só texto`
4. **Vigilante das Sombras (`vigilante-das-sombras`)**
   - Nv 7 *Mente de Ferro* — **Fallback**: SG de Sabedoria; se já possuir, escolhe **Carisma ou Inteligência**. `⚪ Só texto`
   - Nv 11 *Torrente do Vigilante* — **Modal**: escolhe **Golpe Repentino** ou **Medo em Massa**. `⚪ Só texto`
5. **Andarilho do Inverno (`fr25-andarilho-inverno`)** — Nv 7 *Alma Fortalecedora* (1×/Longo); Nv 11 *Retribuição Gelada* (`SAB`/Longo); Nv 15 *Assombração Congelada* (1×/Longo ou espaço 4º+). `⚪ Só texto`

---

### 4.9. Guerreiro (`phb-2024` + `fr-2025` + `au-2026`) — 6 subclasses

#### Classe base
| Nv | Característica | Tipo | Quantidade / Escopo | Pool / Recurso | Ampliação / Troca | Status | Observações |
| :---: | :--- | :--- | :--- | :--- | :--- | :---: | :--- |
| 1 | Perícias | Fixa | 2 perícias (lista de 9) | — | — | ✅ Automatizado | Assistente e ficha. |
| 1 | **Estilo de Luta** | Fixa / Substituível (nível) | 1 talento de Estilo de Luta | — | **Troca a cada nível** de Guerreiro | 🟡 Parcial | Selecionável no assistente e nível 1; falta fluxo de troca explícito em subida de nível. |
| 1 | Maestria em Arma | Ampliável / Por descanso | **3 (Nv 1) → 4 (Nv 4) → 5 (Nv 10) → 6 (Nv 16)** | — | **Troca 1 arma em Descanso Longo** | 🟡 Parcial | Seleção e expansão funcionam; falta fluxo de troca em descanso. |
| 1/2/9 | Retomar o Fôlego / Surto / Indomável | Recursos | 2→3→4 / 1→2 / 1→2→3 | Curto/Longo | — | ✅ Automatizado | Em `resources.ts`. |
| 9 | Mestre Tático | Modal | Ao atacar com arma de maestria, pode substituir por **Empurrar, Drenar ou Lentidão**. | — | — | ⚪ Só texto | — |

#### Subclasses de Guerreiro (6)
1. **Campeão (`campeao`)**
   - Nv 7 *Estilo de Luta Adicional* — **Fixa**: escolhe **um 2º talento de Estilo de Luta**. `⚪ Só texto`
2. **Cavaleiro Místico (`cavaleiro-mistico`)**
   - Nv 3 *Conjuração (Mago, INT — 1/3)* — **Ampliável / Substituível (nível)**: 2 truques (→3 Nv 10) + preparadas da lista de Mago; **troca 1 truque e 1 magia a cada nível** de Guerreiro. `🟡 Parcial` (verificar progressão 1/3 no editor de magias).
   - Nv 3 *Vínculo com Arma* — até 2 armas vinculadas (ritual de 1 h). `⚪ Só texto`
3. **Combatente Psíquico (`combatente-psiquico`)**
   - Nv 3 *Poder Psiônico* — **Pool**: Dados de Energia Psiônica (`4×d6 → 6×d8 → 8×d8 → 8×d10 → 10×d10 → 12×d12`; +1 Curto, todos Longo). `⚪ Só texto` (ausente em `resources.ts`).
   - Nv 7 *Estocada Telecinética* — modal (Caído ou empurrar 3 m). `⚪ Só texto`
4. **Mestre da Batalha (`mestre-de-batalha`)**
   - Nv 3 *Estudioso da Guerra* — **Fixa**: **1 Ferramenta de Artesão** + **1 perícia** da lista de Guerreiro Nv 1. `⚪ Só texto`
   - Nv 3 **Superioridade em Combate (Manobras)** — **Pool / Ampliável / Substituível**: Dados de Superioridade (`4→5→6`, `d8→d10→d12`, Curto/Longo). **Manobras:** **3 (Nv 3) → 5 (Nv 7) → 7 (Nv 10) → 9 (Nv 15)** dentre as **20 oficiais** em `MANOBRAS_MESTRE_BATALHA`. **Troca 1 manobra sempre que aprende novas** (Nv 7, 10, 15). `🟡 Parcial` (pool existe em `resources.ts`, **mas não há seletor/persistência de manobras**).
5. **Estandarte / Banneret (`fr25-banneret`)**
   - Nv 3 *Enviado Cavalheiresco* — **Por descanso (Longo) + Fixa**: **1 idioma** (trocável em Descanso Longo por idioma visto/ouvido/lido em 24 h) + **1 perícia** entre `Intuição, Intimidação, Atuação, Persuasão`. `⚪ Só texto`
   - Nv 10 *Surto Inspirador* — modal (aliados escolhem Atacar ou Mover). `⚪ Só texto`
6. **Arqueiro Arcano (`au-arqueiro-arcano`)**
   - Nv 3 *Erudição* — **Fixa + Fallback**: truque **Druidismo ou Prestidigitação Arcana** + perícias **Arcanismo e Natureza** (se já tiver, escolhe 1–2 da lista de Guerreiro). `⚪ Só texto`
   - Nv 3 **Disparo Arcano** — **Pool / Ampliável / Substituível**: usos `INT`/Curto ou Longo; dado `d6→d8→d10→d12`. **Opções:** **2 (Nv 3) → 3 (Nv 7) → 4 (Nv 10) → 5 (Nv 15) → 6 (Nv 18)** dentre **8 opções** (*Banidor, Cativante, Explosivo, Enfraquecedor, Agarrador, Perfurante, Teleguiado, Sombrio*). **Troca 1 opção sempre que aprende nova**. `⚪ Só texto` (não há array estruturado nem pool em `resources.ts`).
   - Nv 7 *Munição Mágica* — **Modal**: escolhe **Sombreadora**, **Destrancadora** ou **de Vinha** (1×/Curto ou Longo, ou gasta Retomar o Fôlego). `⚪ Só texto`

---

### 4.10. Ladino (`phb-2024` + `fr-2025`) — 5 subclasses

#### Classe base
| Nv | Característica | Tipo | Quantidade / Escopo | Pool / Recurso | Ampliação / Troca | Status | Observações |
| :---: | :--- | :--- | :--- | :--- | :--- | :---: | :--- |
| 1 | Perícias | Fixa | 4 perícias (lista de 10) | — | — | ✅ Automatizado | Assistente e ficha. |
| 1 | Especialização | Fixa / Ampliável | 2 perícias (→+2 no Nv 6 = 4 total) | — | — | ✅ Automatizado | `src/rules/expertise.ts`. |
| 1 | Gíria dos Ladrões | Fixa | Gíria dos Ladrões + **1 idioma à escolha** | — | — | 🟡 Parcial | Conferir se soma +1 idioma na fila de idiomas. |
| 1 | Maestria em Arma | Por descanso | 2 armas com proficiência | — | **Troca em Descanso Longo** | 🟡 Parcial | Sem fluxo dedicado de troca em descanso. |
| 1 | Ataque Furtivo | Toggle / Pool de dados | `1d6 → 10d6` (1×/turno) | Serve como custo do Golpe Astuto | — | ✅ Automatizado | Toggle `ataque-furtivo` soma no dano. |
| 5 | **Golpe Astuto (+11 / +14)** | **Modal (custo em d6)** | Troca d6s de Ataque Furtivo por efeitos: **Envenenar (1d6), Retirada (1d6), Tropeço (1d6)** (e mais em Nv 11/14 — ⚠️ faltam os textos em `features`!). | Dados de Ataque Furtivo | — | ⚪ Só texto | **Bom candidato para menu rápido de rolagem de dano.** |

#### Subclasses de Ladino (5)
1. **Adaga Espiritual (`adaga-espiritual`)** — Nv 3 *Poder Psiônico*: pool de Dados de Energia Psiônica (`4×d6 → 12×d12`; +1 Curto, todos Longo). `⚪ Só texto` (ausente em `resources.ts`).
2. **Assassino (`assassino`)** — Sem escolha estrutural; Nv 3 *Ferramentas* no título (verificar se falta kit de disfarce/veneno no texto). `⚪ Só texto`
3. **Ladrão (`ladrao`)** — Nv 9 *Furtividade Suprema*: desbloqueia opção extra de Golpe Astuto (**Ataque Escondido**, custo 1d6). `⚪ Só texto`
4. **Trapaceiro Arcano (`trapaceiro-arcano`)** — Nv 3 *Conjuração (Mago, INT — 1/3)*: *Mãos Mágicas* fixa + **2 truques de Mago** (→3 Nv 10) + preparadas; **troca 1 truque (exceto Mãos Mágicas) e 1 magia a cada nível** de Ladino. `🟡 Parcial`
5. **Herdeiro dos Três (`fr25-herdeiro-tres`)**
   - Nv 3 *Lealdade Terrível* — **Por descanso (Descanso Longo)**: escolhe entre **Bane** (Psíquico + *Ilusão Menor*), **Bhaal** (Venenoso + *Proteção contra Lâminas*) ou **Myrkul** (Necrótico + *Toque Arrepiante*). `⚪ Só texto`
   - Nv 3 *Sede de Sangue* — pool `INT`/Longo (+1 Curto Nv 17). `⚪ Só texto`
   - Nv 9 *Golpe Aterrorizante* — desbloqueia opção extra de Golpe Astuto (**Aterrorizar**, custo 1d6). `⚪ Só texto`

---

### 4.11. Mago (`phb-2024` + `fr-2025` + `au-2026`) — 9 subclasses

#### Classe base
| Nv | Característica | Tipo | Quantidade / Escopo | Pool / Recurso | Ampliação / Troca | Status | Observações |
| :---: | :--- | :--- | :--- | :--- | :--- | :---: | :--- |
| 1 | Perícias | Fixa | 2 perícias (lista de 7) | — | — | ✅ Automatizado | Assistente e ficha. |
| 1 | Conjuração (Truques) | Ampliável / Por descanso | 3 truques (→4 Nv 4, →5 Nv 10) | — | **Troca 1 truque em Descanso Longo** | 🟡 Parcial | Editor permite trocar; não valida regra por descanso. |
| 1 | **Livro de Magias (Grimório)** | **Ampliável** | Começa com **6 magias de 1º círculo**; **+2 magias por nível** (e cópia por tempo/PO). Distinto das *Preparadas*. | Espaços conjurador completo | — | ⚪ Só texto | App hoje trata apenas lista de *preparadas*, sem acervo separado de *grimório* para copiar/memorizar. |
| 1 | Recuperação Arcana | Modal / Recurso | Escolhe espaços gastos (soma ≤ `⌈Nv/2⌉`, máx. 5º) | 1×/Longo (no Curto) | — | ✅ Automatizado | Ação em `resources.ts`. |
| 2 | **Acadêmico** | Fixa | **1 Especialização** entre `Arcanismo, História, Investigação, Medicina, Natureza, Religião` | — | — | ⚪ Só texto | Não está integrado ao `expertise.ts`. |
| 5 | Memorizar Magia | Por descanso (Curto) | Troca **1 magia preparada** por outra do grimório | — | Em todo Descanso Curto | ⚪ Só texto | Depende da separação Grimório × Preparadas. |
| 18 | **Maestria de Magias** | Fixa / Por descanso (Longo) | **1 magia de 1º + 1 de 2º** do grimório (tempo 1 ação) à vontade | — | Troca 1 delas em Descanso Longo | ⚪ Só texto | — |
| 20 | **Assinatura Mágica** | Fixa | **2 magias de 3º círculo** do grimório (1× grátis cada / Curto ou Longo) | 1× cada / Curto | — | ⚪ Só texto | — |

#### Subclasses de Mago (9)
> **Padrão recorrente nas 7 subclasses de escola:** todas têm *Versado / Erudito em [Escola]* — **2 magias grátis da escola (até 2º círculo) no Nv 3 + 1 magia grátis da escola sempre que ganhar um novo círculo de espaços** (Nv 5, 7, 9, 11, 13, 15, 17). Todas estão `⚪ Só texto`.

1. **Abjurador (`abjurador`)** — Erudito da Abjuração (⚠️ texto misturado em `abj-6-pp`). `⚪ Só texto`
2. **Adivinhador (`adivinhador`)** — Erudito da Adivinhação; Nv 3 *Prodígio* (2 d20 diários, →3 Nv 14); Nv 10 *O Terceiro Olho* (**Modal por Curto/Longo**: *Compreensão Superior*, *Ver o Invisível* ou *Visão no Escuro 36 m*). `⚪ Só texto`
3. **Evocador (`evocador`)** — Erudito da Evocação (⚠️ `evo-14-sob` corrompido com texto de Ilusionista; *Sobrecarga* foi parar dentro de `evo-10-ep`). `⚪ Só texto`
4. **Ilusionista (`ilusionista`)** — Nv 3 *Ilusão Menor* grátis (**Fallback**: se já souber, escolhe outro truque de Mago!); Nv 6 *Criaturas Espectrais* (1× grátis cada). `⚪ Só texto`
5. **Lâmina Cantante (`fr25-lamina-cantante`)** — Nv 3 *Treino em Guerra e Canção* (**Fixa**: **1 perícia** entre `Acrobacia, Atletismo, Atuação, Persuasão`); Nv 3 *Canção da Lâmina* (pool `INT`/Longo + 1 na Recuperação Arcana). `⚪ Só texto`
6. **Conjurador (`au-conjurador`)** — Erudito da Invocação; Nv 3 *Transposição Benigna* (pool `INT`/Longo ou espaço 3º+ no Nv 6). `⚪ Só texto`
7. **Encantador (`au-encantador`)** — Erudito do Encantamento; Nv 3 *Conversador Encantador* (**Fixa**: **1 perícia** entre `Enganação, Intimidação, Persuasão`, com `+INT` no teste); Nv 3 *Presença Hipnótica* (`INT`/Longo); Nv 6 *Dividir Encantamento* (`INT`/Longo). `⚪ Só texto`
8. **Necromante (`au-necromante`)** — Erudito da Necromancia; Nv 3 *Familiar Morto-Vivo* (**Modal ao conjurar**: forma normal/Morto-Vivo, Esqueleto ou Zumbi); Nv 14 *Fortalecer Mortos-Vivos* (1×/Longo). `⚪ Só texto`
9. **Transmutador (`au-transmutador`)**
   - Erudito da Transmutação. `⚪ Só texto`
   - Nv 3 **Pedra do Transmutador** — **Por descanso (Longo) / Troca ao conjurar Transmutação com espaço**: escolhe **1 benefício** entre **Visão no Escuro**, **Resistência** (escolhe entre *Ácido, Frio, Fogo, Eletricidade, Veneno ou Trovão*) ou **Deslocamento (+3 m)**. No Nv 10 (*Pedra Potente*), escolhe **2 benefícios** (Resistência pode repetir com tipos diferentes) e libera **Porte Poderoso** e **Sentido Sísmico 9 m**. `⚪ Só texto`
   - Nv 6 *Transmutação Potencializada* (`INT`/Longo). `⚪ Só texto`
   - Nv 14 *Mestre Transmutador* — **Modal**: consome a pedra (ou espaço 7º+) para **Transformação Maior**, **Panaceia**, **Restaurar Vida** ou **Restaurar Juventude**. `⚪ Só texto`

---

### 4.12. Monge (`phb-2024` + `au-2026`) — 5 subclasses

#### Classe base
| Nv | Característica | Tipo | Quantidade / Escopo | Pool / Recurso | Ampliação / Troca | Status | Observações |
| :---: | :--- | :--- | :--- | :--- | :--- | :---: | :--- |
| 1 | Perícias & Ferramenta/Instrumento | Fixa | 2 perícias (lista de 6) + **1 Ferramenta de Artesão ou Instrumento Musical** | — | — | 🟡 Parcial | Perícias automatizadas; ferramenta/instrumento é só texto. |
| 2 | Pontos de Foco & Metabolismo Incomum | Pool | `= nível` (2→20), Curto/Longo | 3 técnicas base (Defesa Paciente, Passo do Vento, Torrente de Golpes) + Nv 3 Defletir / Nv 5 Atordoar / Nv 14 Rerrolar SG / Nv 18 Defesa Superior | — | ✅ Automatizado | Pool e Metabolismo em `resources.ts`. |
| 6 | Golpes Potencializados | Modal (por acerto) | Escolhe dano normal ou Energético | — | — | ⚪ Só texto | — |

#### Subclasses de Monge (5)
1. **Combatente da Mão Espalmada (`mao-espalmada`)** — Nv 3 *Técnica da Mão Espalmada* (**Modal** ao acertar com Torrente): **Derrubar, Desorientar ou Empurrar**. Nv 6 *Integridade Corporal* (`SAB`/Longo). `⚪ Só texto`
2. **Combatente da Misericórdia (`misericordia`)** — Nv 6 *Mão de Cura* (**Modal**: escolhe encerrar 1 de 5 condições); Nv 11 *Torrente de Cura e Dolo* (`SAB`/Longo); Nv 17 *Misericórdia Final* (1×/Longo). `⚪ Só texto`
3. **Combatente das Sombras (`sombras`)** — Sem escolha estrutural; gasta Foco para *Escuridão*, *Passo da Sombra Aprimorado* e *Manto da Sombra*. `⚪ Só texto`
4. **Combatente dos Elementos (`elementos`)** — Nv 3 *Sintonia Elemental* (**Modal por acerto**: **Ácido, Elétrico, Gélido, Ígneo ou Trovejante** + empurrar/puxar 3 m); Nv 6 *Explosão Elemental* (escolhe 1 dos 5 tipos); Nv 17 *Ápice Elemental* (**Resistência mutável no início de cada turno** entre os 5 tipos!). `⚪ Só texto`
5. **Guerreiro das Artes Místicas (`au-guerreiro-artes-misticas`)**
   - Nv 3 *Conjuração (Feiticeiro, SAB — 1/3)* — **Ampliável / Substituível (nível)**: 2 truques (→3 Nv 10) + preparadas (3→13); **troca 1 truque e 1 magia a cada nível** de Monge. `⚪ Só texto` (não consta como conjurador em `spellAccess.ts`?).
   - Nv 6 *Foco Místico* — conversão bidirecional modal entre **Espaços de Magia ↔ Pontos de Foco** (tabela 1º=2 PF, 2º=3 PF, 3º=5 PF, 4º=6 PF). `⚪ Só texto`

---

### 4.13. Paladino (`phb-2024` + `fr-2025`) — 5 subclasses

#### Classe base
| Nv | Característica | Tipo | Quantidade / Escopo | Pool / Recurso | Ampliação / Troca | Status | Observações |
| :---: | :--- | :--- | :--- | :--- | :--- | :---: | :--- |
| 1 | Perícias | Fixa | 2 perícias (lista de 6) | — | — | ✅ Automatizado | Assistente e ficha. |
| 1 | Maestria em Arma | Por descanso | 2 armas com proficiência | — | **Troca em Descanso Longo** | 🟡 Parcial | Sem fluxo dedicado de troca em descanso. |
| 1 | Mãos Consagradas | Pool | `5 × Nv` PV (cura ou 5 pts remove Envenenado) | Descanso Longo | — | ✅ Automatizado | Pool em `resources.ts`. |
| 1 | Conjuração (Preparadas) | Por descanso | Preparadas por tabela | Espaços meio-conjurador | Troca **1 magia preparada em Descanso Longo** | ✅ Automatizado | Editor de magias. |
| 2 | **Estilo de Luta / Combatente Abençoado** | Fixa / Substituível (nível) | 1 talento de Estilo de Luta **ou** *Combatente Abençoado* (**2 truques de Clérigo** com `CAR`) | — | *Combatente Abençoado*: troca **1 truque a cada nível** de Paladino. | 🟡 Parcial | Opção alternativa *Combatente Abençoado* (2 truques Clérigo) não é suportada. |
| 3 | Canalizar Divindade | Modal / Recurso | Sentido Divino, Repudiar Inimigos (Nv 9) e opções de Juramento | 2 (Nv 3) → 3 (Nv 11) | +1 Curto / todas Longo | 🟡 Parcial | Pool existe em `resources.ts`. |

#### Subclasses de Paladino (5)
1. **Juramento da Devoção (`juramento-devocao`)** — Nv 3 *Arma Sagrada* (modal: dano normal ou Radiante por acerto); Nv 20 *Resplendor Sagrado* (1×/Longo ou espaço 5º). `⚪ Só texto`
2. **Juramento da Glória (`juramento-gloria`)** — Nv 15 *Defesa Gloriosa* (`CAR`/Longo); Nv 20 *Lenda Viva* (1×/Longo ou espaço 5º). `⚪ Só texto`
3. **Juramento da Vingança (`juramento-vinganca`)** — Sem escolha estrutural; *Voto de Inimizade* e *Anjo Vingador* (1×/Longo ou espaço 5º). `⚪ Só texto`
4. **Juramento dos Anciões (`juramento-ancioes`)** — Sem escolha estrutural; *Sentinela Imortal* (1×/Longo) e *Campeão Ancestral* (1×/Longo ou espaço 5º). `⚪ Só texto`
5. **Juramento dos Gênios Nobres (`fr25-juramento-genios-nobres`)**
   - Nv 3 *Punição Elemental* — **Modal (ao conjurar Punição Divina + Canalizar Divindade)**: **Dao, Djinni, Efreeti ou Marid**. `⚪ Só texto`
   - Nv 3 *Esplendor do Gênio* — **Fixa**: **1 perícia** entre `Acrobacia, Intimidação, Atuação, Persuasão` (+ CA sem armadura `10+DES+CAR`). `⚪ Só texto`
   - Nv 7 *Aura de Proteção Elemental* — **Modal (início de cada turno)**: escolhe Resistência entre **Ácido, Gélido, Ígneo, Elétrico ou Trovejante** (compartilhada na Aura). `⚪ Só texto`
   - Nv 15 *Repreensão Elemental* — **Modal** (escolhe 1 dos 5 tipos acima) com pool `CAR`/Longo. `⚪ Só texto`

---

## 5. Lacunas e inconsistências de texto encontradas na leitura

Estes problemas nos arquivos de dados apareceram durante a auditoria e devem ser limpos antes (ou junto) da implementação das escolhas no roadmap:

| Arquivo | ID / Local | Problema encontrado |
| :--- | :--- | :--- |
| `src/data/classes/martials.ts` | `bar-adm-6` / `bar-adm-10` | O texto de *Raízes Devastadoras* (Nv 10) está duplicado dentro de *Ramos da Árvore* (Nv 6). |
| `src/data/classes/martials.ts` | `bar-cs-14` | *Poder dos Selvagens* (Coração Selvagem Nv 14) contém texto errado (introdução do Fanático). |
| `src/data/classes/martials.ts` | `bar-13` / `bar-17` | *Golpe Brutal Aprimorado* está na tabela de progressão, mas faltam os objetos em `features` (onde entram as novas opções de Golpe Brutal). |
| `src/data/classes/martials.ts` | `lad-11` / `lad-14` | *Golpe Astuto Aprimorado* e *Golpes Sujos* estão na progressão, mas faltam em `features` (novas opções de Golpe Astuto!). |
| `src/data/classes/martials.ts` | `mb-18-scs` | Texto inline de exemplos lista só 10 das 20 manobras (mas o array `MANOBRAS_MESTRE_BATALHA` está completo com as 20). |
| `src/data/classes/martials.ts` | `mon-2-foco` / `mon-5-ea` | *Metabolismo Incomum* e *Golpe Atordoante* aparecem no título sem os respectivos textos completos. |
| `src/data/classes/martials.ts` | `ass-3-ass` | Título cita *"e Ferramentas"*, sem o trecho de proficiência em Kit de Disfarce/Veneno. |
| `src/data/classes/arcane.ts` | `bar-2-esp` | *Pau pra Toda Obra* aparece no título sem a descrição mecânica. |
| `src/data/classes/arcane.ts` | `bar-con-3` | *Proficiências Bônus* (3 perícias) aparece no título do Colégio do Conhecimento, mas falta no texto. |
| `src/data/classes/arcane.ts` | `bru-20-mm` | Texto inline de exemplos lista apenas parte das invocações (o array `INVOCACOES_MISTICAS` está completo com as 28). |
| `src/data/classes/arcane.ts` | `fei-1-conj` | Texto omite o parágrafo sobre substituir magia preparada ao subir de nível. |
| `src/data/classes/arcane.ts` | `fei-ab-3` | Falta a tabela *Magias Psiônicas* na descrição (embora exista em `FEITICEIRO_SUBCLASS_SPELLS`). |
| `src/data/classes/arcane.ts` | `fei-ab-14` | *Revelação em Carne* tem apenas 1 frase — faltam as 4 opções de transformação que custam PF. |
| `src/data/classes/arcane.ts` | `fei-se-18` | Tabela *Surto de Magia Selvagem* truncada em `45–48` no texto da característica (completa em `src/data/sorcerer.ts`). |
| `src/data/classes/arcane.ts` | `abj-6-pp` | Texto de *Versado em Abjuração* foi colado no meio de *Proteção Projetada*. |
| `src/data/classes/arcane.ts` | `evo-10-ep` / `evo-14-sob` | Texto de *Sobrecarga* (Nv 14) está dentro de *Evocação Potencializada* (Nv 10), e `evo-14-sob` contém a introdução do Ilusionista. |
| `src/data/classes/divine.ts` | `cle-1-ordem` / `cle-2-cd` / `dru-1-ordem` | Lixo de cabeçalho de tabela OCR no meio da descrição. |
| `src/data/classes/divine.ts` | `cle-gue-3a` | Pequeno erro de digitação (`"um la lâ Subclasse bônus de +10"`). |
| `src/data/classes/divine.ts` | `cle-luz-3b` | Gatilho de *Labareda Protetora* está mesclado ao final de *Brilho do Amanhecer*. |
| `src/data/classes/divine.ts` | `cle-14` / `dru-15` / `gua-9` / `pal-14` | *Golpes Abençoados Aprimorado*, *Fúria Elemental Aprimorada*, *Especialista (+2)* (Guardião) e *Toque Restaurador* (Paladino) estão na progressão mas sem objeto em `features`. |
| `src/data/classes/divine.ts` | `gua-sf-3` | Bloco da *Fera do Mar* parece truncado antes da ação *Golpe da Fera*. |
| `src/data/classes/divine.ts` | `gua-vs-3` | Falta a descrição do efeito *Golpe Terrível* (citado em `gua-vs-11`). |
| `src/rules/resources.ts` | `case 'artifice'` | A classe Artífice (e suas 5 subclasses) ainda não possui nenhum recurso automatizado em `resources.ts`. |
| `src/data/supplements/arcanaUnleashedSubclasses.ts` | `au-arqueiro-arcano` | As 8 opções de Disparo Arcano estão só em texto corrido (sem array estruturado como `MANOBRAS_MESTRE_BATALHA`). |
