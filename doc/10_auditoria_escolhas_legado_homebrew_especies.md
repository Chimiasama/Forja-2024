# Auditoria de Situações de Escolha — Material Legado, Homebrew e Espécies

> **Escopo:**  
> - **Material Legado:** **49 subclasses** (`scag`: 5, `xge`: 26, `tce`: 18) em `src/data/supplements/compendiumSubclasses.ts`.  
> - **Material Homebrew (`dndu-eab`):** **23 subclasses** (`src/data/supplements/dnduSubclasses.ts`) + **37 Invocações Místicas** (`src/data/supplements/dnduInvocations.ts`).  
> - **Espécies (todas):** **30 espécies** (`phb-2024`: 10, `eb-forge`: 5, `vgtm`: 9, `mtof`: 1, `dndu-eab`: 5) + **8 linhagens extras** D&DU injetadas em Anão (+3), Elfo (+3) e Pequenino (+2).  
> **Complementa:** `doc/08_auditoria_escolhas_2024.md` (13 classes e 69 subclasses 2024).  
> **Finalidade:** Arquivo de referência para planejamento do roadmap. Nenhuma regra ou interface do aplicativo foi alterada nesta auditoria.

---

## 1. Legenda

### Tipos de escolha
- **Fixa:** escolhida uma vez ao ganhar a característica/espécie (sem regra padrão de troca).
- **Ampliável:** a lista de opções conhecidas cresce em níveis posteriores.
- **Substituível (nível):** pode trocar opção anterior ao ganhar nível na classe.
- **Por descanso:** pode trocar a opção ao concluir Descanso Curto ou Descanso Longo.
- **Modal (por uso / turno):** não persiste na ficha como build; o jogador escolhe na hora de ativar a habilidade.
- **Pool / recurso:** possui reserva numérica ou de dados que alimenta múltiplas opções.
- **Fallback:** regra *"se já possuir esta proficiência, escolha outra"*.

### Status atual no app
- **✅ Automatizado:** possui seletor/validação/persistência ou toggle integrado ao cálculo e/ou recursos.
- **🟡 Parcial:** existe parte do efeito (ex.: magias automáticas em `autoSpells.ts`, perícia no assistente, recurso genérico), mas falta escolha persistida, efeito mecânico, validação ou troca.
- **⚪ Só texto:** existe apenas na descrição textual (sem estado, seletor ou automação).

---

## 2. Visão geral — Estado atual da infraestrutura para Legado, Homebrew e Espécies

Ao cruzar os dados com `src/rules/classChoices.ts`, `src/rules/resources.ts`, `src/rules/autoSpells.ts`, `src/rules/spellAccess.ts`, `src/rules/calculator.ts` e `src/rules/wizardValidation.ts`:

- **Declarativo de escolhas (`src/rules/classChoices.ts`):** **0** das 49 subclasses legadas e **0** das 23 subclasses homebrew possuem definições em `CLASS_CHOICE_DEFS`.
- **Invocações Místicas Homebrew:** `src/rules/classChoices.ts` importa `INVOCACOES_MISTICAS` diretamente de `src/data/classes/arcane.ts` (apenas as 28 de 2024), **ignorando** `COMPENDIUM.invocacoes` — ou seja, as **37 invocações de `dnduInvocations.ts`** não aparecem no seletor de Bruxo mesmo com `dndu-eab` habilitado.
- **Magias automáticas (`src/rules/autoSpells.ts`):**
  - Legado: **17 de 49** subclasses têm tabela em `SUBCLASS_ALWAYS_PREPARED_SPELLS` (Clérigo ×5, Druida ×2, Paladino ×4, Guardião ×3, Feiticeiro ×1 `xge-magia-sombras`, Bruxo ×2 `scag-imortal` e `tce-insondavel`). Faltam as escolhas/listas de `xge-alma-divina` (afinidade + lista de Clérigo!), `xge-feiticaria-tempestade`, `xge-lamina-amaldicoada` e `tce-genio` (4 listas elementais!).
  - Homebrew: **0 de 23** subclasses `dndu-*` estão em `SUBCLASS_ALWAYS_PREPARED_SPELLS` (e `dndu-circulo-terra-opcoes` é uma subclasse fictícia contendo 4 terrenos opcionais que deveriam alimentar `LAND_TERRAINS`).
- **Recursos ativos (`src/rules/resources.ts`):**
  - Subclasses legadas e homebrew: **0** pools específicos implementados em `resources.ts`.
  - Espécies: apenas **8 das 10** espécies `phb-2024` têm entradas em `switch (character.speciesId)` (Humano e Pequenino não têm pools ativos). **0 das 5** espécies `eb-forge`, **0 das 10** espécies legadas (`vgtm`/`mtof`) e **0 das 5** espécies `dndu-eab` possuem pools ativos.
- **Resistências e bônus de espécie (`src/rules/calculator.ts`):**
  - `bonusHpPerLevel` (Anão), `darkvision`/`overrideDarkvisionFeet`, `baseSpeed`/`overrideSpeedFeet`, `extraOriginFeatCount` (Humano), `extraSkillChoiceCount` (Elfo, Humano, Metamorfo, Khoravar, Transmorfo, Forjado Bélico, Kenku, Povo-Lagarto) e `lineageId` já funcionam.
  - **Nenhuma espécie** injeta suas **resistências** em `computed.resistances` (Aasimar, Anão, Draconato, Tiferino, Kalashtar, Forjado Bélico, Tritão, Cristalino, Abissal, Anão das Brasas/Tundra, Elfo Luminoso, Genasi).
  - **Forjado Bélico** (+1 CA) e **CA natural** (Povo-Lagarto, Cristalino, Anão de Pedra, Dançarino/Magia Elemental/O Dragão) não são aplicados automaticamente.
  - **Linhagens com `allowsSpellcastingAbilityChoice`:** validadas em `wizardValidation.ts` apenas para Alto Elfo, Drow, Elfo Silvestre, Gnomo das Rochas/Bosque e Tiferinos (2024).

### Resumo executivo dos novos blocos

| Bloco | Quantidade | Principais padrões de escolha (dos 6 de 2024) | Principal lacuna para roadmap |
| :--- | :---: | :--- | :--- |
| **Legado (`scag`, `xge`, `tce`)** | **49 subclasses** | **1.** *Entalhador de Runas* (Cavaleiro Rúnico), *Armas Kensei* (Kensei). **2.** *Arauto da Tempestade*, *Alma Divina*, *O Gênio*, *Estilo de Luta* (Espadas). **3.** *Alma Bestial*, *Lâmina Amaldiçoada*, *Fantasma*, *Mestre Escriba*. **4.** *Forma da Fera*, *Surto Selvagem*, *Totem Espiritual*, *Floreios de Lâmina*, *Enxame Reunido*, *Grimório Desperto*. **5.** *Magia Divina* (lista Clérigo), *Andarilho dos Sonhos*, *O Gênio*. **6.** Fallback em *Estandarte*, *Cavaleiro*, *Samurai*, *Mentor*, *Ordem*, *Paz*, *Cantar das Lâminas*, *Kensei*, *Mestre Bêbado*. | 0 em `classChoices.ts`, 0 em `resources.ts`; faltam *Magias do Gênio*, *Alma Divina* (lista Clérigo + afinidade), *Runas*, *Armas Kensei*, *Sussurros dos Mortos* e troca em descanso. |
| **Homebrew (`dndu-eab`)** | **23 subclasses + 37 invocações** | **1.** Invocações Místicas D&DU (37 opções!), *Talento Elemental* (PF bônus), *Sopro do Verme* (reserva d6). **2.** *Tipo de Dragão* (`O Dragão`), *Especialidade Elemental* (`Magia Elemental`), *Maestria Elemental* (Nv 6/10/14). **3.** *Fases Astrais* (`Afinidade Cósmica`), *Sintonia Elemental* (invocação). **4.** *Avatar Silvestre*, *Crescimento Desenfreado*, *Água Abençoada*, *Ondas Quebrantes*. **5.** *Magia do Guardião do Fogo/Marinheiro* (escolha por nível!), *Conhecimento do Viajante*, *Terrenos D&DU*. **6.** *Jornadas*, *Viagem*, *Montanha*, *Acrobata Aéreo*, *Cavaleiro do Vento*. | 37 invocações D&DU fora do seletor; 0 subclasses em `autoSpells.ts`, `classChoices.ts` ou `resources.ts`; terrenos D&DU modelados como subclasse fictícia. |
| **Espécies (TODAS)** | **30 espécies + 8 linhagens extras** | **2.** Linhagens/heranças (Draconato, Elfo, Gnomo, Golias, Tiferino, Transmorfo, Gith, Cristalino, Fada, Genasi + 8 D&DU) + atributo de conjuração. **3.** *Separado dos Sonhos* (Kalashtar), *Versatilidade em Perícia/Ferramenta* e *Dádiva Feérica* (Khoravar), *Alto Elfo* (troca de truque). **4.** *Revelação Celestial* (Aasimar — modal por uso, hoje erradamente como linhagem!), *Ataque de Sopro* (cone/linha). **5.** Truques/magias inatas (Aasimar, Elfo, Gnomo, Tiferino, Khoravar, Firbolg, Tritão, Gith, Fada, Genasi, Elfo Luminoso, Genasi do Lodo). **6.** Perícias/ferramentas/idiomas/armas (Humano, Elfo, Metamorfo, Khoravar, Transmorfo, Forjado Bélico, Kenku, Povo-Lagarto, Hobgoblin, Githyanki, Cristalino, Sprite, Travessa, Elfo Dedal). | Nenhuma espécie injeta resistências; 20/30 espécies sem pools em `resources.ts`; faltam seletores de ferramenta/idioma/arma e trocas de descanso (Kalashtar, Khoravar). |

---

## 3. Parte A — Mapeamento detalhado das Subclasses Legadas (49)

### 3.1. Bárbaro (5 subclasses)

| Subclasse | Fonte | Nv | Característica | Tipo | Quantidade / Escopo | Ampliação / Troca | Status | Observações |
| :--- | :---: | :---: | :--- | :--- | :--- | :--- | :---: | :--- |
| **Caminho do Furioso de Batalha** (`scag-furioso-batalha`) | `scag` | 3 | Armadura de Furioso de Batalha | Restrição | Apenas Anões (opcional) + exige Armadura de Espinhos | — | ⚪ Só texto | Sem opção de equipamento *Armadura de Espinhos* no catálogo nem aviso de restrição. |
| **Caminho do Guardião Ancestral** (`xge-guardiao-ancestral`) | `xge` | 6 | Escudo Espiritual | Recurso / Reação | Reduz dano `2d6` (→`3d6` Nv 10, →`4d6` Nv 14) | — | ⚪ Só texto | Sem botão/rolagem na aba Combate. |
| | | 10 | Consultar os Espíritos | Modal / Pool | Escolhe *Augúrio* **ou** *Clarividência* | 1× / Curto ou Longo | ⚪ Só texto | Sem pool em `resources.ts`. |
| **Caminho do Arauto da Tempestade** (`xge-arauto-tempestade`) | `xge` | 3 | **Aura da Tempestade** | **Estrutural / Substituível (nível)** | Escolhe **Deserto**, **Mar** ou **Tundra** (define efeitos Nv 3, 6, 10 e 14!) | **Troca 1× por nível** de Bárbaro | ⚪ Só texto | **Alta prioridade legado.** Deveria virar `choiceKey` em `classChoices.ts` + resistência automática (Nv 6). |
| **Caminho da Fera** (`tce-caminho-fera`) | `tce` | 3 | Forma da Fera | Modal (por Fúria) | Escolhe **Mordida**, **Garras** ou **Cauda** ao entrar em Fúria | A cada Fúria | ⚪ Só texto | Sem toggle/arma natural ativa em Combate. |
| | | 6 | Alma Bestial | **Por descanso** | Escolhe **Natação**, **Escalada** ou **Salto estendido** | Troca em Descanso Curto ou Longo | ⚪ Só texto | Candidata natural a escolha configurável por descanso. |
| | | 10 | Fúria Infecciosa | Modal / Pool | Escolhe *ataque de reação* **ou** *2d12 Psíquico* | `BP` / Descanso Longo | ⚪ Só texto | Sem pool em `resources.ts`. |
| | | 14 | Chamado da Caçada | Pool | Até `CON` aliados (mín. 1) → `5 PV temp`/aliado | `BP` / Descanso Longo | ⚪ Só texto | — |
| **Caminho da Magia Selvagem** (`tce-magia-selvagem`) | `tce` | 3 | Percepção Mágica | Pool | — | `BP` / Descanso Longo | ⚪ Só texto | — |
| | | 3 | Surto Selvagem | Aleatório (1d8) | Tabela 1–8 ao entrar em Fúria (Nv 14 *Surto Controlado*: rola 2× e escolhe!) | — | ⚪ Só texto | Sem rolador/tabela estruturada (como existe em `sorcerer.ts` para Feiticeiro). |
| | | 6 | Magia Fortalecedora | Modal / Pool | Escolhe **+1d3 em ataque/teste** **ou** **recuperar espaço (1d3)** | `BP` / Descanso Longo | ⚪ Só texto | — |

### 3.2. Bardo (4 subclasses)

| Subclasse | Fonte | Nv | Característica | Tipo | Quantidade / Escopo | Ampliação / Troca | Status | Observações |
| :--- | :---: | :---: | :--- | :--- | :--- | :--- | :---: | :--- |
| **Colégio das Espadas** (`xge-colegio-espadas`) | `xge` | 3 | **Estilo de Luta** | **Fixa** | Escolhe **Duelismo** ou **Combate com Duas Armas** | Não repetível | ⚪ Só texto | Não gera slot de Estilo de Luta em `featRules.ts`! |
| | | 3 | Floreio de Lâmina | Modal (gasta Inspiração) | **Defensivo**, **Cortante** ou **Móvel** (Nv 14 pode usar `1d6` grátis) | — | ⚪ Só texto | — |
| **Colégio dos Sussurros** (`xge-colegio-sussurros`) | `xge` | 3 | Lâminas Psíquicas | Pool (gasta Inspiração) | `+2d6` → `3d6` (Nv 5) → `5d6` (Nv 10) → `8d6` (Nv 15) Psíquico | — | ⚪ Só texto | Sem toggle/rolagem acoplada à Inspiração. |
| | | 3/6/14 | Palavras de Terror / Manto / Conhecimento Sombrio | Pool | 1×/Curto (Nv 3, 6) · 1×/Longo (Nv 14) | — | ⚪ Só texto | — |
| **Colégio da Criação** (`tce-colegio-criacao`) | `tce` | 3 | Performance da Criação | Modal / Pool | Cria 1 item não mágico (máx. `20 × Nv` po; Nv 14 sem teto e múltiplos) | 1×/Longo ou espaço 2º+ | ⚪ Só texto | — |
| | | 3 | Centelha de Potencial | Modal (ao gastar Inspiração) | Efeito varia por Teste / Ataque / SG | — | ⚪ Só texto | — |
| | | 6 | Performance Animadora | Companheiro / Pool | Bloco *Item Dançante* | 1×/Longo ou espaço 3º+ | ⚪ Só texto | — |
| **Colégio da Eloquência** (`tce-colegio-eloquencia`) | `tce` | 3 | Língua de Prata | Passivo | Piso `10` no d20 em Persuasão e Enganação | — | ⚪ Só texto | — |
| | | 3/6/14 | Palavras Perturbadoras / Discurso Universal / Inspiração Infecciosa | Pool | 1×/Longo ou espaço (Nv 6) · `CAR`/Longo (Nv 14) | — | ⚪ Só texto | — |

### 3.3. Clérigo (5 subclasses)

*(Todas as 5 já possuem suas listas de magias de domínio em `autoSpells.ts` ✅)*

| Subclasse | Fonte | Nv | Característica | Tipo | Quantidade / Escopo | Ampliação / Troca | Status | Observações |
| :--- | :---: | :---: | :--- | :--- | :--- | :--- | :---: | :--- |
| **Domínio da Forja** (`xge-dominio-forja`) | `xge` | 3 | Proficiências Bônus | Fixa | Armaduras Pesadas + **Ferramentas de Ferreiro** | — | 🟡 Parcial | Magias em `autoSpells.ts`; armadura pesada e ferramenta não aplicadas. |
| | | 3 | Bênção da Forja | **Por descanso** | Escolhe 1 armadura ou arma não mágica (`+1`) | Troca em Descanso Longo | ⚪ Só texto | — |
| | | 6/17 | Alma da Forja / Santo da Forja | Passivo | Resistência Ígnea (Nv 6) → Imunidade (Nv 17) + `+1 CA` em armadura pesada | — | ⚪ Só texto | Não injeta em `computed.resistances` nem CA. |
| **Domínio da Sepultura** (`xge-dominio-sepultura`) | `xge` | 3 | Círculo da Mortalidade | Fixa | Truque bônus *Poupar os Moribundos* (9 m, Ação Bônus) | — | 🟡 Parcial | Magias de domínio OK, mas falta o truque bônus em `autoSpells.ts`! |
| | | 3/6 | Olhos da Sepultura / Sentinela na Porta da Morte | Pool | `SAB` (mín. 1) / Descanso Longo cada | — | ⚪ Só texto | — |
| **Domínio da Ordem** (`tce-dominio-ordem`) | `tce` | 3 | **Proficiência Bônus** | **Fixa** | Armaduras Pesadas + **1 perícia** (`Intimidação` ou `Persuasão`) | — | 🟡 Parcial | Magias OK; falta escolha de perícia e armadura pesada. |
| | | 6 | Personificação da Lei | Pool | `SAB` (mín. 1) / Descanso Longo | — | ⚪ Só texto | — |
| **Domínio da Paz** (`tce-dominio-paz`) | `tce` | 3 | **Instrumento da Paz** | **Fixa** | **1 perícia** (`Intuição`, `Atuação` ou `Persuasão`) | — | 🟡 Parcial | Magias OK; falta escolha de perícia. |
| | | 3 | Vínculo Fortalecedor | Pool | `BP` / Descanso Longo | — | ⚪ Só texto | — |
| **Domínio do Crepúsculo** (`tce-dominio-crepusculo`) | `tce` | 3 | Proficiências Bônus & Olhos da Noite | Fixa / Pool | Armas Marciais + Armaduras Pesadas + **Visão no Escuro 90 m** (300 pés!) | Compartilhar: 1×/Longo ou espaço | 🟡 Parcial | Magias OK; não eleva `darkvision` para 300 pés nem aplica armadura/armas. |
| | | 3 | Santuário do Crepúsculo | Modal (CD) | A cada fim de turno na esfera: **1d6+Nv PV temp** **ou** **encerrar Enfeitiçado/Amedrontado** | — | ⚪ Só texto | — |
| | | 6 | Passos da Noite | Pool | `BP` / Descanso Longo (Voo 1 min) | — | ⚪ Só texto | — |

### 3.4. Druida (4 subclasses)

| Subclasse | Fonte | Nv | Característica | Tipo | Quantidade / Escopo | Ampliação / Troca | Status | Observações |
| :--- | :---: | :---: | :--- | :--- | :--- | :--- | :---: | :--- |
| **Círculo dos Sonhos** (`xge-circulo-sonhos`) | `xge` | 3 | Bálsamo da Corte do Verão | Pool | Reserva de `= nível` d6s (até metade do nível por uso) | Descanso Longo | ⚪ Só texto | — |
| | | 10 | Caminhos Ocultos | Pool | `SAB` (mín. 1) / Descanso Longo | — | ⚪ Só texto | — |
| | | 14 | Andarilho dos Sonhos | Modal / Pool | Escolhe *Sonho*, *Vidência* ou *Círculo de Teleporte* grátis após Curto | 1× / Descanso Longo | ⚪ Só texto | — |
| **Círculo do Pastor** (`xge-circulo-pastor`) | `xge` | 3 | Fala das Florestas | Fixa | Idioma **Silvestre** | — | ⚪ Só texto | Não injeta idioma em `knownLanguages`. |
| | | 3 | Totem Espiritual | Modal / Pool | **Urso**, **Falcão** ou **Unicórnio** | 1× / Curto ou Longo | ⚪ Só texto | — |
| | | 14 | Invocações Fiéis | Pool | 1× / Descanso Longo | — | ⚪ Só texto | — |
| **Círculo dos Esporos** (`tce-circulo-esporos`) | `tce` | 3 | Magias + Halo + Entidade Simbiótica | Recurso | `4 × Nv` PV temp, `+1d6` Necrótico corpo a corpo, Halo `1d4`→`1d10` (×2 ativo) | Usa Forma Selvagem | 🟡 Parcial | Magias (incluindo *Toque Necrótico*) em `autoSpells.ts`; falta toggle/dano. |
| | | 6 | Infestação Fúngica | Pool | `SAB` (mín. 1) / Descanso Longo | — | ⚪ Só texto | — |
| **Círculo do Fogo Selvagem** (`tce-circulo-fogo-selvagem`) | `tce` | 3 | Magias + Espírito | Companheiro | Bloco *Espírito do Fogo Selvagem* | Usa Forma Selvagem | 🟡 Parcial | Magias em `autoSpells.ts`; falta toggle/companheiro. |
| | | 10 | Chamas Cauterizantes | Modal / Pool | Escolhe **curar** ou **dano Ígneo** (`2d10+SAB`) | `BP` / Descanso Longo | ⚪ Só texto | — |
| | | 14 | Renascimento Flamejante | Pool | 1× / Descanso Longo | — | ⚪ Só texto | — |

### 3.5. Guerreiro (4 subclasses)

| Subclasse | Fonte | Nv | Característica | Tipo | Quantidade / Escopo | Ampliação / Troca | Status | Observações |
| :--- | :---: | :---: | :--- | :--- | :--- | :--- | :---: | :--- |
| **Cavaleiro do Dragão Púrpura** (`scag-cavaleiro-dragao-purpura`) | `scag` | 7 | **Enviado Real** | **Fixa / Fallback** | **Persuasão** (se já tiver: 1 entre `Lidar com Animais, Intuição, Intimidação, Atuação`) + **dobra BP em Persuasão** | — | ⚪ Só texto | — |
| **Cavaleiro** (`xge-cavaleiro`) | `xge` | 3 | **Proficiência Bônus** | **Fixa** | **1 perícia** (`Lidar com Animais, História, Intuição, Atuação, Persuasão`) **OU 1 idioma** | — | ⚪ Só texto | — |
| | | 3/7 | Marca Inabalável / Manobra Protetora | Pool | `FOR` / Longo (Nv 3) · `CON` / Longo (Nv 7) | — | ⚪ Só texto | — |
| **Samurai** (`xge-samurai`) | `xge` | 3 | **Proficiência Bônus** | **Fixa** | **1 perícia** (`História, Intuição, Atuação, Persuasão`) **OU 1 idioma** | — | ⚪ Só texto | — |
| | | 3/18 | Espírito de Luta / Força Antes da Morte | Pool | `3`/Longo (5/10/15 PV temp) · `1×`/Longo (Nv 18) | — | ⚪ Só texto | — |
| | | 7 | **Cortesão Elegante** | **Fallback** | SG **Sabedoria** (ou **Inteligência** / **Carisma** se já possuir) + `+SAB` em Persuasão | — | ⚪ Só texto | — |
| **Cavaleiro Rúnico** (`tce-cavaleiro-runico`) | `tce` | 3 | Proficiências Bônus | Fixa | **Ferramentas de Ferreiro** + idioma **Gigante** | — | ⚪ Só texto | — |
| | | 3 | **Entalhador de Runas** | **Pool / Ampliável / Substituível (nível) / Por descanso** | **2 runas (Nv 3) → 3 (Nv 7) → 4 (Nv 10) → 5 (Nv 15)** entre **6 runas** (*Nuvem, Fogo, Gelo, Pedra*, e Nv 7+: *Colina, Tempestade*). Inscreve 1 por objeto no Longo. | **Troca 1 runa a cada nível** de Guerreiro. Usos: `1×/Curto` (→`2×` Nv 15). | ⚪ Só texto | **Alta prioridade legado (Padrão 1)!** Encaixa perfeitamente em `CLASS_CHOICE_DEFS` + `resources.ts`. |
| | | 3/7 | Poder do Gigante / Escudo Rúnico | Pool | `BP`/Longo cada (dano `1d6`→`1d8` Nv 10→`1d10` Nv 18) | — | ⚪ Só texto | — |

### 3.6. Monge (5 subclasses)

| Subclasse | Fonte | Nv | Característica | Tipo | Quantidade / Escopo | Ampliação / Troca | Status | Observações |
| :--- | :---: | :---: | :--- | :--- | :--- | :--- | :---: | :--- |
| **Guerreiro da Longa Morte** (`scag-longa-morte`) | `scag` | 3/17 | Toque da Morte / Toque da Longa Morte | Modal (gasta Foco) | Nv 17: escolhe gastar de `1 a 10 PF` (`2d10`/PF) | — | ⚪ Só texto | — |
| **Guerreiro do Mestre Bêbado** (`xge-mestre-bebado`) | `xge` | 3 | Proficiências Bônus | Fixa | **Atuação** + **Suprimentos de Cervejeiro** | — | ⚪ Só texto | — |
| **Guerreiro Kensei** (`xge-kensei`) | `xge` | 3 | **Armas Kensei** | **Ampliável** | **2 armas iniciais** (1 corpo a corpo + 1 à distância, Simples/Marcial sem Pesada/Especial; Arco Longo permitido) → **+1** nos Nv 6, 11 e 17 (**máx. 5!**) | — | ⚪ Só texto | **Alta prioridade legado (Padrão 1/2)!** Pode filtrar direto `COMPENDIUM.weapons`. |
| | | 3 | **Caminho do Pincel** | **Fixa** | **Suprimentos de Calígrafo** **ou** **de Pintor** | — | ⚪ Só texto | — |
| | | 11 | Afiar a Lâmina | Modal (gasta Foco) | Gasta `1 a 3 PF` para bônus `+1 a +3` na arma | — | ⚪ Só texto | — |
| **Guerreiro da Alma Solar** (`xge-alma-solar`) | `xge` | 3/6/11 | Raio Solar / Arco Ardente / Explosão Solar | Modal (gasta Foco) | Nv 6: 2 PF (+extra até `Nv/2`) · Nv 11: +0 a 3 PF (`+2d6`/PF) | — | ⚪ Só texto | — |
| **Guerreiro do Eu Astral** (`tce-eu-astral`) | `tce` | 3/6/17 | Braços / Semblante / Eu Astral Desperto | Toggle (gasta Foco) | Nv 3: usa `SAB` no ataque/dano/FOR · Nv 6: Visão 36 m · Nv 17: `+2 CA`, 3 ataques | — | ⚪ Só texto | — |

### 3.7. Paladino (4 subclasses)

*(Todas as 4 já possuem suas listas de magias de juramento em `autoSpells.ts` ✅)*

| Subclasse | Fonte | Nv | Característica | Tipo | Quantidade / Escopo | Ampliação / Troca | Status | Observações |
| :--- | :---: | :---: | :--- | :--- | :--- | :--- | :---: | :--- |
| **Juramento da Coroa** (`scag-juramento-coroa`) | `scag` | 3/20 | Canalizar Divindade / Campeão Exaltado | Modal / Pool | *Desafio do Campeão* ou *Virar a Maré* (pool base CD); Nv 20 `1×/Longo` | — | 🟡 Parcial | Magias OK; falta ação/opção de CD e pool Nv 20. |
| **Juramento da Conquista** (`xge-juramento-conquista`) | `xge` | 3/20 | Canalizar Divindade / Conquistador Invencível | Modal / Pool | *Presença Conquistadora* ou *Golpe Guiado* (`+10`); Nv 20 `1×/Longo` | — | 🟡 Parcial | Magias OK. |
| **Juramento da Redenção** (`xge-juramento-redencao`) | `xge` | 3 | Canalizar Divindade | Modal | *Emissário da Paz* (`+5` Persuasão) ou *Repreender os Violentos* | — | 🟡 Parcial | Magias OK. |
| **Juramento das Sentinelas** (`tce-juramento-sentinelas`) | `tce` | 3/20 | Canalizar Divindade / Baluarte Mortal | Modal / Pool | *Vontade da Sentinela* ou *Abjurar o Extraplanar*; Nv 20 `1×/Longo` ou espaço 5º | — | 🟡 Parcial | Magias OK; falta `+BP` em Iniciativa (Nv 7 *Aura da Sentinela*). |

### 3.8. Guardião (3 subclasses)

*(Todas as 3 já possuem suas listas de magias em `autoSpells.ts` ✅)*

| Subclasse | Fonte | Nv | Característica | Tipo | Quantidade / Escopo | Ampliação / Troca | Status | Observações |
| :--- | :---: | :---: | :--- | :--- | :--- | :--- | :---: | :--- |
| **Andarilho do Horizonte** (`xge-andarilho-horizonte`) | `xge` | 3/7 | Detectar Portal / Passo Etéreo / Guerreiro Planar | Pool / Toggle | `1×/Curto` (Portal/Etéreo); `+1d8` (→`2d8` Nv 11) Energético | — | 🟡 Parcial | Magias OK. |
| **Matador de Monstros** (`xge-matador-monstros`) | `xge` | 3/11 | Sentido do Caçador / Presa / Nêmesis | Pool / Toggle | `SAB`/Longo (Sentido), `+1d6` (Presa), `1×/Curto` (Nêmesis) | — | 🟡 Parcial | Magias OK. |
| **Guardião do Enxame** (`tce-guardiao-enxame`) | `tce` | 3 | Enxame Reunido | Modal (1×/turno) | Escolhe `+1d6` Perfurante (→`1d8`), mover alvo `4,5 m` ou mover-se `1,5 m` | — | 🟡 Parcial | Magias (incluindo *Mãos Mágicas*) em `autoSpells.ts`. |
| | | 7/15 | Maré Contorcida / Dispersão do Enxame | Pool | `BP`/Descanso Longo cada | — | 🟡 Parcial | — |

### 3.9. Ladino (5 subclasses)

| Subclasse | Fonte | Nv | Característica | Tipo | Quantidade / Escopo | Ampliação / Troca | Status | Observações |
| :--- | :---: | :---: | :--- | :--- | :--- | :--- | :---: | :--- |
| **Inquisitivo** (`xge-inquisitivo`) | `xge` | 13/17 | Olho Infalível / Olho para Fraquezas | Pool / Toggle | `SAB`/Longo (Nv 13) · `+3d6` no Ataque Furtivo (Nv 17) | — | ⚪ Só texto | — |
| **Mentor** (`xge-mentor`) | `xge` | 3 | **Mestre da Intriga** | **Fixa** | **Kit de Disfarces**, **Kit de Falsificação**, **1 Kit de Jogo** + **2 idiomas** | — | ⚪ Só texto | Não abre seletores de jogo/idiomas nem injeta kits. |
| **Batedor** (`xge-batedor`) | `xge` | 3 | Sobrevivencialista | Fixa | **Natureza** e **Sobrevivência** + **dobra BP** (Especialização automática!) | — | ⚪ Só texto | Não concede proficiência nem especialização em `calculator.ts`. |
| | | 9 | Mobilidade Superior | Passivo | `+3 m` (`+10 pés`) no deslocamento (+ escalada/natação) | — | ⚪ Só texto | Não soma ao `speedFeet`. |
| **Espadachim** (`xge-espadachim`) | `xge` | 3 | Audácia Insolente | Passivo | **`+CAR` na Iniciativa** | — | ⚪ Só texto | Não soma ao `initiative`. |
| | | 17 | Mestre Duelista | Pool | `1× / Curto ou Longo` | — | ⚪ Só texto | — |
| **Fantasma** (`tce-fantasma`) | `tce` | 3 | **Sussurros dos Mortos** | **Por descanso** | **1 perícia OU ferramenta** que você não possua | **Troca em Descanso Curto ou Longo** | ⚪ Só texto | Alta prioridade legado (Padrão 3). |
| | | 3/9/13 | Lamentos da Sepultura / Berloques / Caminhar | Pool | `BP`/Longo (Lamentos), máx. `BP` Berloques, `1×/Longo` (Caminhar) | — | ⚪ Só texto | — |

### 3.10. Feiticeiro (3 subclasses)

| Subclasse | Fonte | Nv | Característica | Tipo | Quantidade / Escopo | Ampliação / Troca | Status | Observações |
| :--- | :---: | :---: | :--- | :--- | :--- | :--- | :---: | :--- |
| **Alma Divina** (`xge-alma-divina`) | `xge` | 3 | **Magia Divina (Lista Clérigo + Afinidade)** | **Fixa / Magia cruzada / Substituível** | Libera **lista inteira de Clérigo** nas escolhas de Feiticeiro + **1 afinidade** (*Bem*: Curar Ferimentos, *Mal*: Infligir Ferimentos, *Ordem*: Bênção, *Caos*: Perdição, *Neutralidade*: Proteção Contra o Bem e o Mal). | Magia extra substituível só por outra de Clérigo. | ⚪ Só texto | **Alta prioridade legado (Padrão 2 + 5)!** Ausente em `spellAccess.ts` e `autoSpells.ts`! |
| | | 3/18 | Favorecido pelos Deuses / Recuperação Sobrenatural | Pool | `1×/Curto` (`+2d4`) · `1×/Longo` (cura `PV máx / 2`) | — | ⚪ Só texto | — |
| **Magia das Sombras** (`xge-magia-sombras`) | `xge` | 3 | Olhos da Escuridão & Força da Sepultura | Passivo / Pool | **Visão no Escuro 36 m** + *Escuridão* (`2 PF`) · `1×/Longo` (SG CAR ficar a 1 PV) | — | 🟡 Parcial | *Escuridão* está em `autoSpells.ts`; falta `darkvision` 120 pés e pool. |
| **Feitiçaria da Tempestade** (`xge-feiticaria-tempestade`) | `xge` | 3 | Orador dos Ventos | Fixa | Idioma **Primordial** (todos os 4 dialetos) | — | ⚪ Só texto | Não injeta idioma. |
| | | 6 | Coração da Tempestade | Passivo | Resistência **Elétrico** e **Trovejante** | — | ⚪ Só texto | Não injeta em `computed.resistances`. |
| | | 18 | Alma do Vento | Passivo / Pool | Imunidade Elétrico/Trovejante, Voo 18 m, compartilhar `1×/Curto` | — | ⚪ Só texto | — |

### 3.11. Bruxo (4 subclasses)

| Subclasse | Fonte | Nv | Característica | Tipo | Quantidade / Escopo | Ampliação / Troca | Status | Observações |
| :--- | :---: | :---: | :--- | :--- | :--- | :--- | :---: | :--- |
| **O Imortal** (`scag-imortal`) | `scag` | 3/6/14 | Entre os Mortos / Desafiar a Morte / Vida Indestrutível | Pool | *Acudir os Moribundos* bônus; `1×/Longo` (Nv 6), `1×/Curto` (Nv 14) | — | 🟡 Parcial | *Acudir os Moribundos* em `autoSpells.ts`. |
| **Lâmina Amaldiçoada** (`xge-lamina-amaldicoada`) | `xge` | 3 | **Guerreiro da Lâmina** | **Fixa / Por descanso** | Armaduras médias, escudos, armas marciais + **1 arma (não Duas Mãos) usando `CAR`** | Troca em Descanso Longo | ⚪ Só texto | Sem proficiências automáticas nem seletor da arma/CAR. |
| | | 3/6 | Maldição / Espectro Amaldiçoado | Pool | `1×/Curto` (Maldição) · `1×/Longo` (Espectro) | — | ⚪ Só texto | — |
| | | 3 | **Magias da Lâmina Amaldiçoada** | **Lista expandida** | 10 magias adicionadas à lista de Bruxo | — | ⚪ Só texto | Ausente em `spellAccess.ts` / `autoSpells.ts` (note que 2024 transforma patrono em sempre preparadas vs lista expandida legada). |
| **O Insondável** (`tce-insondavel`) | `tce` | 3/6/10/14 | Tentáculo / Dádiva / Alma Oceânica / Mergulho | Pool / Passivo | `BP`/Longo (Tentáculo `1d8`→`2d8`), Resist. **Gélido** (Nv 6), Natação 12 m, `1×/Longo` (*Tentáculos Negros*), `1×/Curto` (Mergulho) | — | 🟡 Parcial | *Tentáculos Negros de Evard* em `autoSpells.ts`; faltam pool e resistência. |
| **O Gênio** (`tce-genio`) | `tce` | 3 | **Patrono Gênio** | **Fixa** | Escolhe **Dao** (Terra / Contundente), **Djinni** (Ar / Trovejante), **Efreeti** (Fogo / Ígneo) ou **Marid** (Água / Gélido). Define **lista de magias**, **tipo de dano da Ira do Gênio** e **Resistência (Nv 6)**! | — | ⚪ Só texto | **Alta prioridade legado (Padrão 2 + 5)!** Ausente em `classChoices.ts`, `spellAccess.ts`, `autoSpells.ts` e `resources.ts`! |
| | | 3/6/14 | Recipiente / Dádiva Elemental / Desejo Limitado | Pool | Refúgio (`1×/Longo`), Voo `BP`/Longo (Nv 6), Desejo (`1×/1d4 Longos`) | — | ⚪ Só texto | — |

### 3.12. Mago (3 subclasses)

| Subclasse | Fonte | Nv | Característica | Tipo | Quantidade / Escopo | Ampliação / Troca | Status | Observações |
| :--- | :---: | :---: | :--- | :--- | :--- | :--- | :---: | :--- |
| **Magia de Guerra** (`xge-magia-guerra`) | `xge` | 3 | Sagacidade Tática | Passivo | **`+INT` (mín. +1) na Iniciativa** | — | ⚪ Só texto | Não soma ao `initiative`. |
| | | 6 | Sobrecarga de Poder | Pool | Reserva máx. `INT` (reset para `1` no Longo) | — | ⚪ Só texto | — |
| **Cantar das Lâminas** (`tce-cantar-laminas`) | `tce` | 3 | **Treino em Guerra e Canção** | **Fixa** | Armaduras leves + **Atuação** + **1 arma corpo a corpo de uma mão à escolha** | — | ⚪ Só texto | — |
| | | 3 | Canção da Lâmina | Pool / Toggle | `BP`/Longo (`+INT` CA, `+3 m` deslocamento, `+INT` Concentração) | — | ⚪ Só texto | Sem toggle em Combate. |
| **Ordem dos Escribas** (`tce-ordem-escribas`) | `tce` | 3 | Grimório Desperto | Modal / Pool | Troca tipo de dano (mesmo círculo no grimório) · Ritual rápido `1×/Longo` | — | ⚪ Só texto | Depende de lista persistida de *Grimório*. |
| | | 6 | Mente Manifestada | Pool | `BP`/Longo (conjurar pelo sensor) | — | ⚪ Só texto | — |
| | | 10 | **Mestre Escriba** | **Por descanso** | **1 magia 1º/2º círculo (1 ação) do grimório** vira Pergaminho (+1 círculo) | Troca em Descanso Longo | ⚪ Só texto | — |
| | | 14 | Uno com a Palavra | Pool | `1×/Longo` (anula dano apagando `3d6` círculos) | — | ⚪ Só texto | — |

---

## 4. Parte B — Mapeamento detalhado do Material Homebrew (`dndu-eab`)

### 4.1. Subclasses Homebrew (23 subclasses em 11 classes)

*(Não há subclasses `dndu-eab` para Artífice nem Mago. **0 de 23** possuem automação em `classChoices.ts`, `autoSpells.ts` ou `resources.ts`.)*

| Classe | Subclasse | Nv | Situação de escolha / recurso | Tipo | Detalhe / Escopo | Status |
| :--- | :--- | :---: | :--- | :--- | :--- | :---: |
| **Bárbaro** | **Traz-Tremor** (`dndu-traz-tremor`) | 3/14 | Fúria de Pedra (`+1 CA` sem armadura, PV temp `2 + Nv/2`) / Esmagamento Sísmico | Toggle / Pool | `1×/Curto ou Longo` (Nv 14) | ⚪ Só texto |
| **Bárbaro** | **Chamador dos Céus** (`dndu-chamador-ceus`) | 3/6/10/14 | Orador das Nuvens (**Aurano** falado), Resist. Trovejante (Nv 6), Clima (`1×/Longo`), Sopro (`1×/Curto`) | Fixa / Pool | Grito dos Céus modal (derrubar ou empurrar 3 m) | ⚪ Só texto |
| **Bárbaro** | **Guardião Verdejante** (`dndu-guardiao-verde`) | 3 | **Avatar Silvestre** | **Modal (por Fúria)** | Escolhe **Galhos**, **Raízes** ou **Vinhas** a cada Fúria (`+1 CA`, Resist. Radiante; Nv 6 +Resist. Ígnea) | ⚪ Só texto |
| **Bardo** | **Colégio das Jornadas** (`dndu-colegio-jornadas`) | 3 | **Proficiências Bônus** + deslocamento | **Fixa / Fallback** | **1 ferramenta** entre `Ferramentas de Navegador, Veículos Terrestres, Veículos Aquáticos` (se tiver todas: qualquer ferramenta) + `+1,5 m` (`+3 m` Nv 14) | ⚪ Só texto |
| | | 3 | Conhecimento do Viajante | Lista expandida | 10 magias liberadas para aprender como Bardo | ⚪ Só texto |
| | | 6/14 | Daqui para Acolá / A Dança Planar | Pool | `CAR`/Longo (Nv 6) · `3`/Longo (Nv 14) | ⚪ Só texto |
| **Clérigo** | **Domínio da Montanha** (`dndu-dominio-montanha`) | 3 | Magias + Égide da Terra | Fixa / Pool | Armaduras pesadas + `SAB`/Longo (redução `3 + Nv/2`) | ⚪ Só texto |
| | | 6 | **Poder da Pedra Antiga** | **Fallback** | SG **Constituição** (se já possuir: **Força** ou **Carisma**) | ⚪ Só texto |
| **Clérigo** | **Domínio do Mar** (`dndu-dominio-mar`) | 3 | Magias + Escolhido do Mar | Fixa | Tridente + 2 truques bônus (*Moldar Água*, *Jato d'Água*) | ⚪ Só texto |
| | | 3 | **Água Abençoada** | **Modal / Pool** | `SAB`/Longo: **Elixir Aquático**, **Água Benta** ou **Água da Vida** | ⚪ Só texto |
| | | 6 | Ondas Quebrantes | Modal (ao empurrar/derrubar) | Sem Reação, metade deslocamento ou SG CON (soltar/perder Conc.) | ⚪ Só texto |
| **Clérigo** | **Domínio da Viagem** (`dndu-dominio-viagem`) | 3 | **Proficiência Bônus** | **Fixa** | Truque *Mensagem* + **1 ferramenta** (`Navegador, Veículos Terrestres, Veículos Aquáticos`) | ⚪ Só texto |
| | | 3 | Passos Abençoados | Pool | `SAB`/Longo | ⚪ Só texto |
| **Clérigo** | **Domínio do Inverno** (`dndu-dominio-inverno`) | 3 | **Arauto do Inverno** | **Fixa** | Armaduras pesadas + **1 truque bônus** (*Queimadura de Frio* **ou** *Raio de Gelo*) | ⚪ Só texto |
| | | 3/6/17 | Nevasca Divina / Entorpecimento / Inverno Implacável | Pool / Passivo | `SAB`/Longo (Nv 3) · Resist. Gélido (Nv 6) → Imunidade (Nv 17) | ⚪ Só texto |
| **Druida** | **Círculo das Sementes** (`dndu-circulo-sementes`) | 3 | **Crescimento Desenfreado** | **Modal / Pool** | **Flores**, **Folhas** (Perfurante ou Cortante) ou **Raízes** (`1×/Curto`) | ⚪ Só texto |
| | | 6 | Semear Magia | Pool | `SAB` sementes / Longo · germinar `1×/Longo` | ⚪ Só texto |
| **Druida** | **Círculo das Tempestades** (`dndu-circulo-tempestades`) | 3/6 | Magias + Ascensão da Tempestade | Toggle | *Toque Chocante* fixo; `4×Nv` PV temp, `+1d6` Elétrico, Resist. Elétrico (Nv 6) | ⚪ Só texto |
| **Druida** | **Círculo da Terra (Terrenos D&DU)** (`dndu-circulo-terra-opcoes`) | 3 | **Terrenos Opcionais (4)** | **Meta-opção** | **Selva**, **Céu**, **Subaquático** e **Vulcânico** — na prática deveriam aparecer dentro de `LAND_TERRAINS` do Círculo da Terra quando `dndu-eab` estiver ativo! | ⚪ Só texto |
| **Guerreiro** | **Dançarino das Chamas** (`dndu-dancarino-chamas`) | 3/7/10/15 | Postura das Chamas / Resplendor / Sopro / Ignição | Toggle / Pool | Postura: `3`→`4` (Nv 10)→`5` (Nv 18)/Longo (Resist. Gélido e Ígneo) · `CON`/Longo (Nv 7) · `1×/Curto` (Nv 10) · `2×/Curto` (Nv 15) | ⚪ Só texto |
| **Guerreiro** | **Cavaleiro do Vento** (`dndu-cavaleiro-vento`) | 3 | **Proficiência Bônus** | **Fixa** | **1 Instrumento Musical** **OU** **1 idioma** | ⚪ Só texto |
| | | 3 | Técnica do Golpe de Vento | Pool | `4` (→`5` Nv 7, →`6` Nv 15) dados **d8** (→`d10` Nv 10, →`d12` Nv 18), Curto/Longo | ⚪ Só texto |
| **Monge** | **Caminho do Punho Voador** (`dndu-punho-voador`) | 3/6/17 | Golpe Saltador / Interceptação / Voo 18 m | Toggle (Foco) | Sem escolha estrutural; consome Pontos de Foco | ⚪ Só texto |
| **Paladino** | **Juramento do Dinamismo** (`dndu-juramento-dinamismo`) | 3/7/20 | Magias + Condutor Divino + Aura + Campo Magnético | Passivo / Pool | Converte Punição/magias p/ Elétrico; Resist. Elétrico (Nv 7); `1×/Longo` (Nv 20) | ⚪ Só texto |
| **Paladino** | **Juramento da Purificação** (`dndu-juramento-purificacao`) | 3/7/15/20 | Magias + Aura do Calor + Expurgo + Chama | Passivo / Pool | Resist. Gélido/Ígneo/Venenoso (Nv 7); *Dissipar Magia* `1×/Curto` (Nv 15); `1×/Longo` (Nv 20) | ⚪ Só texto |
| **Guardião** | **Guardião do Fogo** (`dndu-guardiao-fogo`) | 3 | **Magia do Guardião do Fogo** | **Ampliável / Substituível (nível)** | Escolhe **1 magia** nos níveis com múltiplas opções: **Nv 3** (*Mãos Flamejantes / Conflagração / Criar ou Destruir Água*), **Nv 9** (*Flechas Flamejantes / Névoa Fétida*), **Nv 17** (*Golpe Trovejante Flamejante / Imolação*). **Troca 1 por nível!** | ⚪ Só texto |
| | | 7 | Através do Fogo e da Fumaça | Passivo | Resistência **Ígnea** | ⚪ Só texto |
| **Guardião** | **Marinheiro** (`dndu-marinheiro`) | 3 | **Magia do Marinheiro** | **Ampliável / Substituível (nível)** | Escolhe **1 magia** nos níveis com múltiplas opções: **Nv 3** (*Criar ou Destruir Água / Névoa Obscurecente*), **Nv 9** (*Onda de Maré / Muralha de Água*), **Nv 17** (*Voragem / Água em Ácido*). **Troca 1 por nível!** | ⚪ Só texto |
| | | 3/7/11 | Golpe da Maré / Domador dos Mares / Chamado | Pool / Passivo | `SAB`/Curto (empurrão) · Resist. **Gélido** + Natação 18 m · `1×/Longo` (Nv 11) | ⚪ Só texto |
| **Ladino** | **Acrobata Aéreo** (`dndu-acrobata-aereo`) | 3 | **Acrobata Natural** | **Fallback** | **Acrobacia** + **dobra BP** (se já possuir Acrobacia: **1 ferramenta OU idioma**) | ⚪ Só texto |
| **Feiticeiro** | **Afinidade Cósmica** (`dndu-afinidade-cosmica`) | 3 | **Fases Astrais** | **Fixa inicial / Mutável (turno/descanso)** | Escolhe **Lunar** ou **Solar** (alterna por magia Radiante, descanso ou `1 PF`). Nv 6: Resist. Gélido (Lunar) ou Ígneo (Solar) + `+CAR` dano! | ⚪ Só texto |
| | | 18 | Eclipse | Pool | `1×/Longo` | ⚪ Só texto |
| **Feiticeiro** | **Magia Elemental** (`dndu-magia-elemental`) | 3 | **Especialidade Elemental** | **Fixa** | Escolhe **Ar**, **Terra**, **Fogo** ou **Água** (define benefícios, CA `13+DES` p/ Terra/Água e 5 magias sempre preparadas!). | ⚪ Só texto |
| | | 6/10/14 | **Maestria Elemental** | **Ampliável / Substituível (nível)** | **3 escolhas** (Nv 6, 10 e 14) entre *Controlar Chamas, Lufada, Moldar Terra, Moldar Água* (repetível: `+9 m` alcance; 3× triplica distâncias!). **Troca 1 por nível.** | ⚪ Só texto |
| | | 6 | **Talento Elemental** | **Fixa + Pool** | **`+3 PF` bônus** (→`+4` Nv 10, `→+5` Nv 14, `→+6` Nv 18) + escolhe escola: **Aeromancia, Geomancia, Hidromancia, Piromancia ou Elemancia**. | ⚪ Só texto |
| | | 18 | **Transmutar Corpo** | **Fixa** | Escolhe **Elemental do Ar, Terra, Fogo ou Água** (`4 PF`, `1×/Curto`). | ⚪ Só texto |
| **Feiticeiro** | **Dedo Verde** (`dndu-dedo-verde`) | 3/14/18 | Magias + Vitalidade + Alma Verdejante + Árvore | Pool / Passivo | `Nv/2` PV temp no Longo · Cura `1×/Curto` (Nv 14) · `1×/Longo` ou `5 PF` (Nv 18) | ⚪ Só texto |
| **Bruxo** | **O Dragão** (`dndu-o-dragao`) | 3 | **Tipo de Dragão (Patrono)** | **Fixa** | Escolhe **Cromático ou Metálico** (Negro, Cobre, Azul, Bronze, Latão, Ouro, Vermelho, Verde, Prata, Branco). Define **dano**, **formato do Sopro**, **Resistência (Nv 6)** e **pré-requisitos de invocações D&DU** (*Sopro de Bahamut* / *Barganha de Tiamat*)! | ⚪ Só texto |
| | | 3 | Armadura do Verme & **Sopro do Verme** | Passivo / Pool | CA `13+DES` sem armadura · Reserva `1 + Nv/2` dados **d6** (Descanso Longo) | ⚪ Só texto |
| | | 6/10/14 | Essência / Escamas / Asas do Terror | Pool | `1×/Curto` (Nv 6, 10) · `1×/Longo` (Nv 14) | ⚪ Só texto |

### 4.2. Invocações Místicas Homebrew (`src/data/supplements/dnduInvocations.ts` — 37 opções)

**Status geral:** **⚪ Inacessível no seletor atual** — `src/rules/classChoices.ts` lê apenas `INVOCACOES_MISTICAS` (28 opções PHB 2024) e ignora `DNDU_INVOCACOES_MISTICAS`.

- **Sem nível mínimo (13 opções):**
  - **Destaque de escolha:** `dndu-sintonia-elemental` (*Sintonia Elemental*) — **Por descanso (Longo):** escolhe **Ar**, **Terra**, **Fogo** ou **Água** (concede truque bônus *Lufada / Moldar Terra / Controlar Chamas / Moldar Água* + benefício passivo).
  - *Frio Mortal, Digestão Mística, Raios Celestiais, Radiância Abrasadora, Chama Sombria, Voz do Além* (passivos de ignorar resistência/vulnerabilidade).
  - *Silêncio do Inverno, Vapores Nocivos, Labareda Prismática, Luz Acolhedora, Sussurro do Vento Atroz, Relâmpago Definhante* (`1×/Descanso Longo` — sem pool em `resources.ts`).
- **Nível 5+ (4):** *Embaixador das Profundezas, Errante do Deserto, Caminhante das Chamas, Ausência de Peso*.
- **Nível 7+ (2):** *Nascido do Túmulo*, *Vingança Explosiva* (req.: Pacto da Corrente + *Bola de Fogo*, `1×/Longo`).
- **Nível 9+ (2 — ligadas a `dndu-o-dragao`!):**
  - *Sopro de Bahamut* (req.: Patrono Dragão **Metálico**).
  - *Barganha de Tiamat* (req.: Patrono Dragão **Cromático**) — **Por descanso (Longo):** permite trocar a Resistência entre *Ácido, Gélido, Ígneo, Elétrico ou Venenoso*!
- **Nível 12+ (3):** *Hálito Ígneo* (`1×/Longo`, req. *Mãos Flamejantes*), *Abrir o Portal Abaixo* (`1×/Longo`), *Crescimento de Tentáculo* (**repetível!**).
- **Nível 15+ (5):** *Dádiva dos Entes* (Arcano 8º), *Sangue Infernal*, *Perdido no Cosmos*, *Puxão da Escuridão* (req. Insondável + *Rajada Mística*), *Chamador das Ondas*.
- **Nível 18+ (8 — substitutas de Arcano Místico 9º):** *Entregar à Terra, Forma de Névoa, Forma de Magma, Forma de Aço, Pares do Patrono, Domar o Vento, Dilúvio Milenar, Arauto Vulcânico*.

---

## 5. Parte C — Mapeamento detalhado de Espécies (TODAS: 30 + 8 linhagens extras)

### 5.1. Espécies Oficiais PHB 2024 (`src/data/species.ts` — 10 espécies)

| Espécie | Escolhas / Recursos | Tipo | Pool / Atributo | Status | Observações |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **Aasimar** | Resistência Celestial (`Necrótico` e `Radiante`) | Passivo | — | ⚪ Só texto | Não injeta em `computed.resistances`. |
| | Mãos Curativas + truque *Luz* (`CAR`) | Pool / Magia | `1×/Longo` (`BP×d4`) | ✅ Automatizado | `resources.ts` + `autoSpells.ts`. |
| | **Revelação Celestial** (Nv 3) | **Modal (por uso)** | `1×/Longo` — escolhe **Asas**, **Manto** ou **Transfiguração** *cada vez que se transforma*. | 🟡 Parcial | Pool/toggle existem, **mas** o arquivo de dados modela as 3 opções como `lineages` fixas (obrigando escolha permanente indevida no assistente!). |
| **Anão** | Tenacidade Anã (`+1 PV/Nv`) + Visão 36 m | Passivo | — | ✅ Automatizado | `bonusHpPerLevel` + `darkvision`. |
| | Resistência a Toxinas (`Venenoso`) | Passivo | — | ⚪ Só texto | Não injeta em `computed.resistances`. |
| | Conhecimento de Pedras (Sismiconsciência) | Pool | `BP`/Descanso Longo | ✅ Automatizado | `resources.ts`. |
| **Draconato** | **Herança Dracônica** (10 dragões) | Fixa | Define **Resistência** + tipo do Sopro | 🟡 Parcial | Linhagem é escolhida no assistente, mas **não injeta a resistência** em `computed.resistances` nem etiqueta o dano do Sopro! |
| | Ataque de Sopro (`1d10`→`4d10`) + Voo (Nv 5) | Modal (cone/linha) / Pool | `BP`/Longo · `1×/Longo` | ✅ Automatizado | `resources.ts`. |
| **Elfo** | **Linhagem Élfica** (Alto Elfo, Drow, Silvestre) + **Atributo de conjuração** (`INT/SAB/CAR`) | Fixa / **Por descanso** (Alto Elfo troca truque) | `1×/Longo` grátis (Nv 3 e 5) | ✅ Automatizado | `spellAccess.ts` já permite Alto Elfo escolher qualquer truque de Mago; `resources.ts` cria os usos grátis Nv 3/5. |
| | **Sentidos Aguçados** (1 de 3 perícias) | Fixa | `Intuição, Percepção, Sobrevivência` | ✅ Automatizado | `extraSkillChoiceCount`. |
| **Gnomo** | **Linhagem Gnômica** (Rochas ou Bosque) + **Atributo de conjuração** (`INT/SAB/CAR`) | Fixa / Pool | Bosque: *Falar com Animais* `BP`/Longo | ✅ Automatizado | Rochas: criação dos 3 dispositivos mecânicos é só texto (sem contador). |
| **Golias** | **Ancestralidade Gigante** (6 gigantes) + Forma Grande (Nv 5) | Fixa / Pool | `BP`/Longo · `1×/Longo` | ✅ Automatizado | `resources.ts` inclusive mapeia os dados específicos de Gelo/Fogo/Pedra/Tempestade! |
| **Humano** | **Hábil** (1 perícia livre) + **Versátil** (1 Talento de Origem) | Fixa | — | ✅ Automatizado | `extraSkillChoiceCount` + `extraOriginFeatCount`. |
| **Orc** | Pico de Adrenalina + Vigor Implacável | Pool | `BP`/Curto · `1×/Longo` | ✅ Automatizado | `resources.ts`. |
| **Pequenino** | Sem escolhas estruturais (Corajoso, Sorte, Agilidade, Furtividade) | Passivo | — | ✅ Automatizado | Sem pools ativos necessários. |
| **Tiferino** | **Legado Ínfero** (Abissal, Ctônico, Infernal) + **Atributo de conjuração** (`INT/SAB/CAR`) | Fixa / Pool | `1×/Longo` grátis (Nv 3 e 5) | 🟡 Parcial | Linhagem, magias e pools Nv 3/5 OK, mas **não injeta a Resistência** (*Venenoso / Necrótico / Ígneo*) em `computed.resistances`! *(Contém lixo OCR de Ravenloft em `tif-presenca`!)* |

### 5.2. Espécies Oficiais EFA 2024 (`src/data/supplements/eberronSpecies.ts` — 5 espécies)

| Espécie | Escolhas / Recursos | Tipo | Pool / Troca | Status | Observações |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **Metamorfo** (`efa-metamorfo`) | **Instintos Metamorfos** (2 de 5 perícias sociais) + Tamanho (Médio/Pequeno) | Fixa | — | ✅ Automatizado | `extraSkillChoiceCount: 2` + `sizes`. |
| **Kalashtar** (`efa-kalashtar`) | Disciplina Mental (**Resist. Psíquica**) | Passivo | — | ⚪ Só texto | Não injeta em `computed.resistances`. |
| | **Separado dos Sonhos** (1 perícia livre) | **Por descanso** | **Troca em Descanso Longo** | ⚪ Só texto | `extraSkillChoiceCount` **não está configurado** em `eberronSpecies.ts`! |
| **Khoravar** (`efa-khoravar`) | **Dádiva Feérica** (*Amizade* → qualquer truque Clérigo/Druida/Mago) | **Por descanso** | **Troca em Descanso Longo** | ⚪ Só texto | Não está em `autoSpells.ts` nem `spellAccess.ts`! |
| | Resiliência à Letargia (auto-sucesso vs Inconsciente) | Pool | `1× / 1d4 Descansos Longos` | ⚪ Só texto | Ausente em `resources.ts`. |
| | **Versatilidade em Perícia** (1 perícia **OU 1 ferramenta**) | **Por descanso** | **Troca em Descanso Longo** | 🟡 Parcial | Só permite escolher perícia (`extraSkillChoiceCount: 1`); não suporta escolher ferramenta nem troca no descanso. |
| **Transmorfo** (`efa-transmorfo`) | **Instintos Bestiais** (1 de 4 perícias) + **Linhagem** (4 opções) | Fixa | — | 🟡 Parcial | Perícia e seleção de linhagem OK; faltam efeitos ativos (*+1 CA* Pele-Fera, mordida Dente-Longo, `+3 m` Passo-Veloz). |
| | **Transformação** (`2 × BP` PV temp) | Pool / Toggle | `BP` / Descanso Longo | ⚪ Só texto | Ausente em `resources.ts`! |
| **Forjado Bélico** (`efa-forjado-belico`) | Resiliência (**Resist. Venenoso**) + Proteção Integrada (**`+1 CA`**) | Passivo | — | ⚪ Só texto | Não aplica `+1 CA` nem resistência! |
| | **Projeto Especializado** (1 perícia + **1 ferramenta**) | Fixa | — | 🟡 Parcial | Perícia OK (`extraSkillChoiceCount: 1`); **escolha de ferramenta** é só texto. |

### 5.3. Espécies Legadas (`src/data/supplements/compendiumSpecies.ts` — 10 espécies)

| Espécie | Fonte | Escolhas / Recursos | Tipo | Pool | Status | Observações |
| :--- | :---: | :--- | :--- | :--- | :---: | :--- |
| **Firbolg** (`vgtm-firbolg`) | `vgtm` | Magia Firbolg (*Detectar Magia*, *Disfarçar-se*, `SAB`) + Passo Oculto | Pool / Magia | `1×/Curto` cada | ⚪ Só texto | Ausente em `resources.ts` e `spellAccess.ts`! |
| **Kenku** (`vgtm-kenku`) | `vgtm` | **Treinamento Kenku** (2 de 4 perícias) | Fixa | — | ✅ Automatizado | `extraSkillChoiceCount: 2`. |
| **Povo-Lagarto** (`vgtm-povo-lagarto`) | `vgtm` | **Conhecimento do Caçador** (2 de 5 perícias) | Fixa | — | ✅ Automatizado | `extraSkillChoiceCount: 2`. |
| | | Armadura Natural (`CA 13+DES`) + Mandíbulas Famintas | Passivo / Pool | `1×/Curto` (`+CON` PV temp) | ⚪ Só texto | CA natural e pool ausentes. |
| **Tabaxi** (`vgtm-tabaxi`) | `vgtm` | Percepção e Furtividade automáticas · Agilidade Felina | Passivo / Modal | — | ⚪ Só texto | Perícias não injetadas automaticamente em `calculator.ts`. |
| **Tritão** (`vgtm-tritao`) | `vgtm` | Controlar Ar e Água (Nv 1/3/5, `CAR`) + **Resist. Gélida** | Pool / Passivo | `1×/Longo` cada | ⚪ Só texto | Ausente em `resources.ts`, `spellAccess.ts` e `computed.resistances`. |
| **Bugbear** (`vgtm-bugbear`) | `vgtm` | Furtividade automática + Ataque Surpresa (`+2d6`) | Passivo / Modal | `1×/combate` | ⚪ Só texto | Perícia não injetada automaticamente. |
| **Goblin** (`vgtm-goblin`) | `vgtm` | Fúria dos Pequenos (`+Nv` dano) | Pool | `1×/Curto` | ⚪ Só texto | Ausente em `resources.ts`. |
| **Hobgoblin** (`vgtm-hobgoblin`) | `vgtm` | **Treinamento Marcial** (armadura leve + **2 armas marciais**) + Salvar a Honra | Fixa / Pool | `1×/Curto` | ⚪ Só texto | Sem seletor das 2 armas marciais nem pool. |
| **Kobold** (`vgtm-kobold`) | `vgtm` | Rastejar, Encolher e Implorar | Pool | `1×/Curto` | ⚪ Só texto | Ausente em `resources.ts`. |
| **Gith** (`mtof-gith`) | `mtof` | **Linhagem** (**Githyanki** ou **Githzerai**) + magias Nv 1/3/5 (`INT` ou `SAB`) | Fixa / Pool | `1×/Longo` (Nv 3 e 5) | 🟡 Parcial | Linhagem e `spellAccess.ts` funcionam; faltam pools de uso grátis em `resources.ts`, proficiências **Githyanki** (armaduras leves/médias, 3 espadas), **1 idioma + 1 perícia ou ferramenta** (*Domínio Decadente*) e idioma **Gith**. |

### 5.4. Espécies Homebrew D&DU (`dnduSpecies.ts` + `dnduSubraces.ts` — 5 espécies + 8 linhagens extras)

| Espécie / Linhagem | Escolhas / Recursos | Tipo | Pool | Status | Observações |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **Corviano** (`dndu-corvian`) | História automática · Garras `1d4` · Voo curto `4,5 m` | Passivo | — | ⚪ Só texto | História não injetada automaticamente. |
| **Cristalino** (`dndu-crystalkin`) | CA natural `12+DES` + **Resist. Venenosa** | Passivo | — | ⚪ Só texto | Não aplicados em `calculator.ts`. |
| — *Mente-de-Estilhaço* | **1 idioma livre** + Celestial/Subterrâneo + **Resist. Psíquica** | Fixa | — | ⚪ Só texto | — |
| — *Coração-de-Vidro* | **1 idioma livre** + Intuição automática + **Resist. Radiante** | Fixa | — | ⚪ Só texto | — |
| **Abissal** (`dndu-deepling`) | Visão 36 m, Natação 9 m, **Resist. Psíquica** | Passivo | — | ⚪ Só texto | `darkvision: 120` funciona; resistência não. |
| **Fada** (`dndu-fairy`) | **3 linhagens:** *Pixie*, *Sprite*, *Travessa* | Fixa | — | 🟡 Parcial | Linhagem e `spellsByLevel` em `spellAccess.ts` OK; faltam: |
| — *Pixie* | *Brilho de Pixie* (Ação Bônus) | Toggle | — | ⚪ Só texto | — |
| — *Sprite* | *Visão do Coração* (`1×/Curto`) + *Invisibilidade* (`1×/Longo`) + armas/kit de envenenador/Élfico | Pool / Fixa | — | ⚪ Só texto | — |
| — *Travessa (Scamp)* | Enganação automática + **1 Kit de Jogo** + **1 idioma extra** | Fixa | — | ⚪ Só texto | — |
| **Genasi (D&DU)** (`dndu-genasi`) | *Sentido Elemental* (*Detectar Magia* `1×/Longo`, `CON`) + **4 linhagens** | Fixa / Pool | `1×/Longo` | 🟡 Parcial | `spellsByLevel` funciona; faltam pools, **Resistências duais** e **escolha de truque em *Genasi do Lodo*** (*Selvageria Primal* **ou** *Espirro Ácido*)! |
| **Linhagens extras — Anão** (+3) | *Brasas* (Resist. Ígnea, **Corpo Aquecido** `1×/Curto`), *Pedra* (CA `13+DES`, Imunidade Venenoso), *Tundra* (Resist. Gélida) | Fixa / Pool | — | ⚪ Só texto | Aparecem no seletor de linhagem de Anão, mas sem resistências/CA/pools. |
| **Linhagens extras — Elfo** (+3) | ***Elfo Luminoso*** (**escolhe 1 truque**: *Luzes Dançantes / Luz / Taumaturgia* + Resist. Radiante), *Verde* (*Cuidar de Plantas*), ***Dedal*** (Furtividade + **1 Ferramenta de Artesão**) | Fixa | — | ⚪ Só texto | Faltam seletores de truque/ferramenta e resistências. |
| **Linhagens extras — Pequenino** (+2) | *Selva* (escalada 9 m, 4 armas), *Rio* (natação 9 m, veículos aquáticos, 4 armas) | Fixa | — | ⚪ Só texto | Sem proficiências/deslocamento automático. |

---

## 6. Lacunas, bugs e inconsistências encontradas na leitura

Estes pontos nos arquivos de dados e regras apareceram durante a auditoria e merecem limpeza antes (ou junto) da implementação do roadmap de Legado/Homebrew/Espécies:

| Arquivo | ID / Local | Problema encontrado |
| :--- | :--- | :--- |
| `src/data/species.ts` | `tif-presenca` (linha 663) | **Lixo de OCR de Ravenloft** colado ao final da descrição (*"As Gêmeas Weathermay-Foxgrove, Gennifer e Laurie, junto com os detetives Alanik Ray e Arthur Sedgwick..."*). |
| `src/data/species.ts` | `aasimar` (`lineages`) | As 3 opções de **Revelação Celestial** (*Asas, Manto, Transfiguração*) estão modeladas como **linhagem fixa** no assistente, mas a regra 2024 diz *"escolha a opção cada vez que se transformar"* (deve ser **modal por uso**, não escolha permanente). |
| `src/data/supplements/eberronSpecies.ts` | `efa-kalashtar` | Falta `extraSkillChoiceCount: 1` para *Separado dos Sonhos* (perícia trocável em Descanso Longo). |
| `src/rules/classChoices.ts` | linha 9 / 239 | Importa apenas `INVOCACOES_MISTICAS` (28 PHB 2024) em vez de `COMPENDIUM.invocacoes`, ocultando todas as **37 invocações `dndu-eab`** do seletor de Bruxo! |
| `src/data/supplements/dnduSubclasses.ts` | `dndu-circulo-terra-opcoes` | Os 4 terrenos opcionais D&DU (*Selva, Céu, Subaquático, Vulcânico*) estão cadastrados como uma **subclasse separada** em vez de opções adicionais dentro de `LAND_TERRAINS` do *Círculo da Terra*. |
| `src/data/supplements/dnduSubraces.ts` | comentário (linha 4) | Comentário cita *"4 Conjuntos de Sub-raças (12 linhagens)"*, mas `DNDU_EXTRA_LINEAGES` injeta **3 conjuntos / 8 linhagens** em espécies existentes + **4 linhagens** no `DNDU_GENASI_SPECIES` (12 no total). |
| `src/rules/autoSpells.ts` | `SUBCLASS_ALWAYS_PREPARED_SPELLS` | Faltam *Poupar os Moribundos* em `xge-dominio-sepultura`, **todas as listas** de `xge-alma-divina`, `xge-lamina-amaldicoada`, `tce-genio` e **0/23 subclasses `dndu-*`**. |
| `src/rules/resources.ts` | `switch (character.speciesId)` | Cobre apenas 8/10 espécies `phb-2024`. **0/5 EFA**, **0/10 legadas** e **0/5 D&DU** possuem pools automatizados. |
| `src/rules/calculator.ts` | `computed.resistances` | **Nenhuma espécie** (2024, EFA, legada ou D&DU) injeta suas resistências passivas ou de linhagem em `computed.resistances`, nem *Forjado Bélico* aplica `+1 CA`, nem espécies com Armadura Natural aplicam `12/13 + DES`. |
| `src/data/supplements/compendiumSubclasses.ts` | `bru-lam-3-spells` / `bru-gen-3-spells` / `bru-imo-3-spells` / `bru-ins-3-spells` | Mistura de regra legada (*adicionadas à lista de Bruxo*) com 2024 (*sempre preparadas*); precisa decisão explícita no roadmap para padronizar a experiência no app. |
| `src/data/supplements/compendiumSubclasses.ts` | `bar-fe-6` (*Alma Bestial*) | Texto usa divisão aproximada `3,28` (*"total do teste dividido por 3,28"*); vale ajustar redação para `0,3 m por ponto do teste` (mais claro para mesa em metros). |
| `src/data/supplements/dnduSubclasses.ts` | `dndu-bru-dr-3c` (*Sopro do Verme*) | Ficha do dragão usa `1 + metade do nível` d6 e `(BP + 1) / 2` — bom sinalizar explicitamente o cálculo no pool futuro de `resources.ts`. |
