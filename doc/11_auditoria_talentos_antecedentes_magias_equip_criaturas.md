# Auditoria de Situações de Escolha — Talentos, Antecedentes, Magias, Equipamentos, Criaturas e Regras Gerais

> **Escopo completo desta auditoria:**
> - **Talentos:** **208** em 6 fontes (`phb-2024`: 77, `au-2026`: 29, `fr-2025`: 34, `eb-forge`: 28 Marcas do Dragão, legado `xge`/`tce`: 20, `dndu-eab`: 20).
> - **Antecedentes:** **75** em 6 fontes (`phb-2024`: 16, `au-2026`: 10, `eb-forge`: 17, `fr-2025`: 18, `scag`: 12, `dndu-eab`: 2).
> - **Magias:** **666** em 7 arquivos (`phb-2024`: 391, `au-2026`: 33, `fr-2025`: 18, legado `xge`/`tce`/`scag`: 90, `dndu-eab`: 134).
> - **Equipamentos & Projetos Replicáveis:** **38 armas**, **12 armaduras**, **136 itens** (`GEAR_CATALOG`), **8 montarias**, **24 veículos/arreios** e **56 projetos de Replicar Item Mágico (Artífice)**.
> - **Criaturas & Companheiros:** **50 blocos de estatísticas** (`src/data/creatures.ts`).
> - **Regras Transversais, Multiclasse, Glossário & Qualidade de Texto:** `src/rules/multiclass.ts`, **156 entradas de glossário** (139 base + 17 `fr-2025`) e varredura de OCR em `src/data/`.
> **Complementa:** `doc/08_auditoria_escolhas_2024.md` (classes/subclasses 2024) e `doc/10_auditoria_escolhas_legado_homebrew_especies.md` (subclasses legado, D&DU e espécies).
> **Finalidade:** Referência para planejamento das próximas fases do roadmap. Nenhum arquivo de código em `src/` foi alterado nesta auditoria.

---

## 1. Legenda

### Tipos de escolha
- **Fixa:** escolhida uma vez ao adquirir o talento/antecedente/item.
- **Ampliável / Sub-escolha:** exige selecionar um item secundário (ex.: tipo de dano, lista de magia, item replicável específico).
- **Substituível (nível):** pode trocar escolha anterior ao ganhar nível.
- **Por descanso:** reconfigurável em Descanso Curto ou Longo.
- **Modal (por uso / turno):** decidida na ativação (ex.: modo de magia, ataque *Versátil*, benefício de talento).
- **Pool / recurso:** possui contagem de usos ou dados recuperáveis em descanso.
- **Fallback:** regra *"se já possuir esta proficiência, escolha outra"*.

### Status atual no app
- **✅ Automatizado:** seletor, validação e/ou efeito mecânico ativo no cálculo/recursos.
- **🟡 Parcial:** parte do efeito existe, mas faltam seletores, pré-requisitos, recursos ou integração no cálculo.
- **⚪ Só texto:** existe apenas na descrição textual.

---

## 2. Parte A — Talentos (208 em 6 fontes)

### 2.1. Diagnóstico da infraestrutura atual
Ao cruzar os **208 talentos** com `src/rules/proficiencies.ts`, `src/rules/featRules.ts`, `src/rules/calculator.ts`, `src/rules/spellAccess.ts` e `src/rules/resources.ts`:

| Módulo | Cobertura atual | Lacuna real |
| :--- | :--- | :--- |
| `FEAT_GRANT_SPECS` (`src/rules/proficiencies.ts`) | **9 talentos** (`habilidoso`, `artifista`, `musico`, `especialista-em-pericia`, `analitico`, `mente-agucada`, `dadiva-da-proficiencia-em-pericia`, `chef`, `envenenador`) | **0** talentos de `au-2026`, `fr-2025`, `eb-forge`, legado (`xge`/`tce`) ou `dndu-eab`. |
| `spellAccess.ts` | **8 talentos** (`iniciado-em-magia-clerigo/druida/mago`, `conjurador-ritualista`, `tocado-pela-sombra`, `tocado-pelas-fadas`, `telecinetico`, `telepatico`) | **~51 talentos** mencionam truques/magias/listas (28 Marcas do Dragão, AU 2026, FR 2025, Legado e D&DU) sem vínculo em `spellAccess.ts` / `autoSpells.ts`. |
| `resources.ts` | **1 talento** (`sortudo` → `talento-sortudo`) | **~81 talentos** possuem pools ou usos recuperáveis por Descanso Curto/Longo sem contador interativo. |
| `isFeatEligible` (`src/rules/featRules.ts`) | Checa `minLevel`, `minAbility`, `requiresSpellcasting` e `requiresFightingStyleFeature` | Não valida **espécie** (talentos raciais XGE), **antecedente/facção** (FR 2025 / Marcas Maiores EFA), **talento prévio** (ex.: Marca do Dragão maior exige a menor), nem considera conjuradores de 1/3 (*Cavaleiro Místico*, *Trapaceiro Arcano*) em `requiresSpellcasting`. |

### 2.2. Contagem por categoria de escolha nos 208 talentos
*(Um talento pode aparecer em mais de uma categoria.)*

| Tipo de mecânica / escolha detectada | Qtd. aproximada |
| :--- | ---: |
| Aumento de atributo (+1/+2 à escolha ou fixo) | **97** |
| Pool / usos por Descanso Curto ou Longo | **82** |
| Magia / truque / lista de classe ou escola | **59** |
| Armadura, escudo, arma marcial ou Estilo de Luta | **30** |
| Tipo de dano elemental / resistência | **29** |
| Deslocamento | **20** |
| Classe de Armadura (CA) | **19** |
| Regra de troca / substituição | **13** |
| Ferramenta, instrumento ou suprimento | **11** |
| Perícia / Especialização | **9** |
| Idioma | **8** |
| Iniciativa | **7** |

### 2.3. Principais grupos com escolhas não automatizadas

#### PHB 2024 (77 talentos)
- **✅ Já funcionais:** `habilidoso`, `artifista`, `musico`, `especialista-em-pericia`, `analitico`, `mente-agucada`, `dadiva-da-proficiencia-em-pericia`, `chef` (ferramenta), `envenenador` (ferramenta), `resiliente` (salvaguarda), `sortudo` (pool), `iniciado-em-magia-*`, `conjurador-ritualista` (acesso), `tocado-pela-sombra`, `tocado-pelas-fadas`, `telecinetico`, `telepatico`.
- **🟡 Parciais / ⚪ Faltando automação:**
  - `adepto-elemental` (**Fixa — tipo de dano:** Ácido, Gélido, Ígneo, Elétrico ou Trovejante; ignorar resistência + bônus de dano; **repetível**).
  - `dadiva-da-resistencia-a-energia` (**Por descanso — 2 tipos de dano** escolhidos entre os 10 tipos em Descanso Longo + pool de redirecionamento).
  - `mestre-das-armas` (**Por descanso — 1 arma** para Maestria adicional trocável em Descanso Longo + pool/habilidade).
  - `alerta` (**Modal — troca de iniciativa com aliado**; confirmar cálculo de `+BP` em todos os cenários).
  - `conjurador-ritualista` (**Fixa — seleção de magias rituais** iguais ao BP + pool de conjuração rápida).
  - `tocado-pelas-fadas` / `tocado-pela-sombra` (garantir filtro estrito da escola permitida + contador de 1 uso gratuito/DL).
  - **Pools ausentes em `resources.ts`:** `chef` (guloseimas), `lider-inspirador` (PV temp), `exterminador-de-conjuradores` (sucesso automático em salvaguarda), `dadiva-da-recuperacao`, `dadiva-do-destino`, `dadiva-do-espirito-da-noite`, `dadiva-da-viagem-dimensional`, `envenenador` (doses de veneno).
  - **Modificadores passivos de ficha a auditar:** `vigoroso` (+2 PV/nível), `atleta` / `velocista` / `dadiva-da-velocidade` (deslocamento), `duelista-defensivo` / `defesa` / `mestre-em-armaduras-medias` / `mestre-em-escudos` (CA/reação), `especialista-em-armaduras-leves/medias/pesadas`, `treinamento-com-armas-marciais`.

#### Arcana Unleashed 2026 (29 talentos: 10 Origem + 18 Geral/Estilo + 3 Dádivas Épicas — obs.: `au-guerreiro-arcano` é Estilo de Luta)
- **Origem (10):** `artista-arcano`, `eloquencia-arcana`, `infiltrador-arcano`, `pressagios-arcanos`, `sobrecarga-arcana`, `salvaguarda-arcana`, `agente-funerario-arcano`, `amigo-familiar`, `saltador-de-portais`, `anatomia-transmutada` — maioria concede **magia/truque e pool por descanso**, todos **⚪ Só texto** fora do catálogo.
- **Gerais / Estilo / Épicas (19):** `au-adepto-*` (8 escolas: Abjuração, Invocação, Adivinhação, Encantamento, Evocação, Ilusão, Necromancia, Transmutação), `au-familiar-*` (Elemental, Extraplanar, Reconfortante, Bélico — escolhas de elemento/CA/bônus), `au-conhecedor-magia` (troca + magia + pool), `au-resistente-magias` (resistência/pool), `au-subterfugio-arcano`, `au-guerreiro-arcano` (Estilo de Luta com **2 truques de Mago** trocáveis por nível), `au-dadiva-poder-irruptivo`, `au-dadiva-maestria-escola` (escolha de escola), `au-dadiva-mente-de-ferro`.

#### Forgotten Realms 2025 (34 talentos: 8 Origem + 13 Gerais + 13 Dádivas Épicas)
- **Origem (8):** `fr25-iniciado-culto-dragao` (**idioma Dracônico + pool**), `fr25-novico-enclave-esmeralda` (troca/magia), `fr25-agente-harpista`, `fr25-agente-alianca-lordes`, `fr25-recruta-dragao-purpura` (**perícia + iniciativa + pool**), `fr25-faisca-fogo-magico` (**magia + pool**), `fr25-novico-manopla`, `fr25-rufiao-zhentarim`.
- **Gerais (13):** `fr25-conjurador-frio` (magia + frio), `fr25-cicatrizado-dragao` (resistência elemental à escolha), `fr25-magia-enclave`, `fr25-trapaceiro-feerico`, `fr25-magia-genios` (escolha de tipo de gênio/elemento + magia), `fr25-trabalho-equipe-harpista`, `fr25-resolucao-senhorial` (CA/pool), `fr25-tocado-mythal` (CA/pool), `fr25-comandante-dragao-purpura`, `fr25-adepto-fogo-magico`, `fr25-justica-ruas`, `fr25-taticas-zhentarim`.
- **Dádivas Épicas (13):** `fr25-dadiva-*` — vários concedem resistências (`tempestade-furiosa`, `radiancia-eximia`, `maestria-venenos`), perícias (`terror`), iniciativa/sorte (`favor-fortuna`) e pools diários.
- **Pré-requisitos:** mapear explicitamente quais talentos de facção/origem exigem o talento de Origem correspondente.

#### Eberron: Forja do Artífice — Marcas do Dragão (28 talentos)
- **13 Marcas de Origem:** `efa-marca-*` (Aberrante, Detecção, Encontrar, Manejo, Cura, Hospitalidade, Criação, Passagem, Escrita, Sentinela, Sombra, Tempestade, Proteção) — concedem **magias expandidas / conjuração sem espaço**, ferramentas (`Hospitalidade`, `Criação`, `Escrita`, `Tempestade`, `Proteção`), idioma (`Escrita`), resistência (`Tempestade`) e CA/escudo (`Encontrar`, `Sentinela`, `Proteção`).
- **13 Marcas Maiores (Geral):** `efa-marca-maior-*` — exigem a Marca de Origem correspondente, concedem +1 atributo, magias superiores e pools próprios.
- **2 Especiais:** `efa-marca-potente` (Geral) e `efa-dadiva-siberys` (Dádiva Épica — escolha de magia Aberrante/Siberys).
- **Status atual:** **⚪ Só texto** em `spellAccess.ts`, `autoSpells.ts`, `proficiencies.ts` e `resources.ts`.

#### Legado — XGE / TCE (20 talentos)
- **Escalonadores de classe (TCE):**
  - `tce-iniciado-artifice` (1 truque + 1 magia de 1º + **1 Ferramenta de Artesão** à escolha + pool).
  - `tce-adepto-mistico` (**1 Invocação Mística** trocável por nível!).
  - `tce-iniciado-combate` (**1 Estilo de Luta** trocável por nível!).
  - `tce-adepto-metamagia` (**2 Metamagias** trocáveis em ASI + **pool de 2 Pontos de Feitiçaria**!).
  - `tce-atirador-fogo` (armas de fogo).
- **Talentos raciais / legado (XGE — 15):**
  - `xge-sorte-abundante`, `xge-temor-draconico`, `xge-couro-draconico` (**CA 13 + DES**), `xge-alta-magia-drow` (magias + pool), `xge-fortitude-ana`, `xge-precisao-elfica`, `xge-desvanecer`, `xge-teleporte-feerico` (idioma Silvestre + magia + pool), `xge-chamas-flegetonte`, `xge-constituicao-infernal` (resistências Gélido/Venenoso), `xge-furia-orc`, `xge-prodigio` (1 perícia + 1 ferramenta + 1 idioma + 1 Especialização), `xge-segunda-chance`, `xge-agilidade-atarracada`, `xge-magia-elfo-silvestre` (magias + pool).
- **Pré-requisito de espécie:** hoje `isFeatEligible` não bloqueia nenhum talento racial legado por espécie.

#### D&D Unleashed — `dndu-eab` (20 talentos)
- **Elementais / Magia:** `dndu-aeromante`, `dndu-elementalista` (escolha de elemento), `dndu-especialista-energia`, `dndu-geomante`, `dndu-hidromante`, `dndu-piromante`, `dndu-invocador`, `dndu-mago-protecao`, `dndu-arauto-morte`.
- **Espécies / Temáticos:** `dndu-resiliencia-celestial` (resistência), `dndu-telepatia-cristalina`, `dndu-escuridao-profundezas`, `dndu-anatomia-kraken`, `dndu-magia-driades`, `dndu-combatente-agil`, `dndu-talento-pixie`, `dndu-truques-travessa`, `dndu-enxame-estilhacos`, `dndu-dadivas-sprite`, `dndu-ouvido-corvo`.
- **Status atual:** **⚪ Só texto**.

---

## 3. Parte B — Antecedentes (75 em 6 fontes)

### 3.1. Escolhas de ferramenta, instrumento, jogo e idioma
Encontrados **28 antecedentes** com escolha interna textual em `toolProficiency` (hoje **não** estruturada em seletor dedicado no assistente):

| Fonte | Qtd. com escolha | Antecedentes e tipo de escolha |
| :--- | ---: | :--- |
| **PHB 2024** (16) | **5** | `artesao` (1 Ferramenta de Artesão), `artista` (1 Instrumento Musical), `guarda`, `nobre`, `soldado` (1 Kit de Jogos). |
| **AU 2026** (10) | **2** | `experimento-da-aurora-cosmica` (1 Ferramenta de Artesão), `treinador-de-familiares` (1 Conjunto de Jogos). |
| **EFA** (17) | **5** | `efa-herdeiro-cannith` (Ferramenta de Artesão), `efa-herdeiro-deneith` (Kit de Jogo), `efa-herdeiro-tharashk` (Kit de Jogo), `efa-herdeiro-thuranni` (Instrumento Musical), `efa-agente-da-casa` (Ferramenta de Artesão). |
| **FR 2025** (18) | **2** | `fr25-iniciado-fogo-magico` (Conjunto de Jogos); `fr25-cavaleiro-manopla` (verificar texto especial/escolha). |
| **SCAG** (12) | **12** | **4 guardam idiomas dentro de `toolProficiency`:** `scag-guarda-cidade`, `scag-erudito-claustro`, `scag-cortesao`, `scag-agente-faccao` (*"Dois idiomas à sua escolha (legado)"*). **8 misturam opções:** `scag-artesao-cla` (Artesão), `scag-viajante-distante`, `scag-herdeiro`, `scag-cavaleiro-ordem`, `scag-nobre-waterdeep` (Jogo ou Instrumento), `scag-veterano-mercenario` (Jogo + Veículos terrestres), `scag-cacador-recompensas-urbano` (Ladrão + Jogo ou Instrumento), `scag-membro-tribo-uthgardt` (Instrumento ou Artesão). |
| **D&DU** (2) | **2** | `dndu-aldeao-oculto` (Kit de Jogos local + Navegador **ou** Kit de Herbalismo); `dndu-viajante-planar` (**2 idiomas** entre Abissal, Celestial, Língua das Profundezas, Infernal, Primordial ou Silvestre — hoje gravados dentro de `toolProficiency`). |

### 3.2. Lacunas transversais em Antecedentes
- **Fallback de duplicata:** quando uma perícia ou ferramenta do antecedente coincide com a classe ou espécie, falta o alerta/seletor de substituição previsto nas regras 2024.
- **Pacotes de equipamento inicial (A × B):** `src/rules/startingEquipment.ts` converte itens nomeados, mas entradas genéricas (*"1 Ferramenta de Artesão"*, *"1 Instrumento Musical"*, *"1 Kit de Jogos"*) deveriam abrir a seleção do item concreto (ou reutilizar a ferramenta escolhida na proficiência).
- **Migração de idiomas SCAG/D&DU:** mover *"Dois idiomas à sua escolha"* de `toolProficiency` para campos estruturados (`extraLanguages` / `languageChoices`) evita que texto de idioma apareça na lista de ferramentas.

---

## 4. Parte C — Magias (666 em 7 arquivos)

### 4.1. Resultado da auditoria de integridade de metadados
| Verificação | Resultado |
| :--- | :--- |
| Total de magias auditadas | **666** (`phb-2024`: 391, `au-2026`: 33, `fr-2025`: 18, legado: 90, `dndu-eab`: 134) |
| Divergência entre `duration` ("Concentração") e flag `concentration` | **0** ✅ |
| Divergência entre `castingTime` ("ritual") e flag `ritual` | **0** ✅ |
| Magias sem `classIds` preenchido | **0** ✅ |

### 4.2. Escolhas e mecânicas internas ainda não estruturadas
- **26 magias com componente material com custo em PO** (ex.: *Manto Lunar de Alustriel*, *Armadura da Morte*, *Esferas Refulgentes de Elminster*, *Lança Prateada de Laeral*, *Sufusão Elemental de Songal*, *Disfarce Extraplanar de Tasha*, *Cerimônia*, *Criar Homúnculo*, *Aurora*, *Chamado Infernal*, *Fortaleza Poderosa*, *Sombra de Moil*, *Jaula de Almas*, *Templo dos Deuses*, *Feixe da Obliteração*).
- **42 magias com componente consumido** (ex.: *Âncora Planar*, *Banquete de Heróis*, *Boca Encantada*, *Cárcere de Energia*, *Chama Contínua*, *Círculo de Teleporte*, *Círculo Mágico*, *Clone*, *Consagrar*, *Convocar Familiar*, *Despertar*, *Escrita Ilusória*, *Glifo de Proteção*, *Indetectável*, *Lendas e Histórias*).
  - **Oportunidade:** selo visual de custo/consumo na aba de Magias e opção opcional de abater PO ou quantidade no inventário ao conjurar.
- **Magias modais / escolha de efeito:** *Arma Elemental*, *Controlar Água* (além de revisar *Cegueira/Surdez*, *Proteção contra Energia*, *Glifo de Proteção*, *Sugestão em Massa* e *Desejo* em passe manual fino).
- **Magias com elemento / tipo de dano variável (7+ detectadas):** *Dragão Ilusório* (`au-2026`), *Esferas Refulgentes de Elminster* (`fr-2025`), *Sufusão Elemental de Songal* (`fr-2025`), *Flagelo Elemental* (Legado), *Proteção Primordial* (Legado), *Abrigo contra Energia* (`dndu-eab`), *Correntes Elementais* (`dndu-eab`).
- **19 magias de convocação / invocação / transformação:** *Animar Objetos*, *Convocar Celestial*, *Convocar Elemental*, *Convocar Feérico*, *Convocar Montaria*, *Criar Mortos-Vivos*, *Inseto Gigante*, *Invocar Aberração*, *Invocar Constructo*, *Invocar Dragão*, *Invocar Fera*, *Invocar Ínfero*, *Invocar Morto-Vivo*, *Metamorfose*, *Montaria Fantasmagórica* (e equivalentes de suplementos) — todas sem bloco de estatísticas dinâmico escalado pelo círculo do espaço gasto.

---

## 5. Parte D — Equipamentos, Armas, Armaduras e Itens Replicáveis

### 5.1. Catálogo de armas, armaduras e equipamento (`src/data/equipment.ts`)
- **38 armas:**
  - **7 *Versátil*** (1 mão `d6/d8` × 2 mãos `d8/d10`) — falta toggle rápido de empunhadura na aba Combate para alternar o dado de dano (e impedir uso simultâneo com escudo quando em 2 mãos).
  - **9 *Munição*** — sem contador/vínculo automático de Flechas, Virotes ou Balas no inventário ao atacar.
  - **7 *Arremesso*** e **6 *Acuidade*** / **10 *Pesada*** / **5 *Extensão*** (nota: o app usa o termo oficial PT-BR *Extensão* corretamente para *Reach*).
- **12 armaduras:**
  - **3 com requisito mínimo de Força:** *Cota de Malha* (13), *Armadura de Tala* (15), *Placas* (15) — validar exibição explícita da penalidade de `-3 m` de deslocamento quando FOR < requisito.
  - **7 com Desvantagem em Furtividade** (*Acolchoada*, *Loriga de Escamas*, *Placas Parcial*, *Cota de Anéis*, *Cota de Malha*, *Armadura de Tala*, *Placas*).
- **136 itens em `GEAR_CATALOG`**, **8 montarias** e **24 veículos/arreios** — referência de preço/peso pronta, mas ainda sem ações rápidas de compra/uso para consumíveis ou vínculo de montaria ativa.

### 5.2. Projetos de Replicar Item Mágico — Artífice (`56` projetos em `src/data/classChoices.ts`)
- **Sub-escolhas internas ausentes:**
  - Projetos curinga: **Item Mágico Comum (Nv. 2)**, **Item Maravilhoso Incomum (Nv. 10)**, **Item Maravilhoso Raro (Nv. 14)** — exigem campo para nomear/escolher o item específico.
  - **Armadura de Resistência (Nv. 10)** — exige escolher 1 dos 10 tipos de dano e refletir em `computed.resistances` enquanto o item estiver ativo.
  - **Itens com bônus numéricos ativos:** *Arma +1/+2*, *Armadura +1/+2*, *Escudo +1/+2*, *Anel de Proteção* (+1 CA / +1 salvaguardas), *Varinha do Mago de Guerra +1/+2*, *Faixas de Poder Desarmado +1/+2* — ideal conectar ao toggle de "Item Ativo" do Artífice (limite 2→6) para atualizar CA, ataque e dano automaticamente.

---

## 6. Parte E — Criaturas e Companheiros (`src/data/creatures.ts`)

- **Total:** **50 fichas** (**42 Feras** + **8 não-Feras**: *Diabrete*, *Esfinge Maravilhosa*, *Esqueleto*, *Pseudodragão*, *Quasit*, *Slaad Girino*, *Sprite*, *Zumbi*).
- **Flags de movimento:** `hasSwim` (10) e `hasFly` (8) estão **100% consistentes** com o texto de `speed`.
- **Inconsistência de texto encontrada:** `Zumbi` usa `creatureType: 'Morto-vivo'` (minúsculo), enquanto `Esqueleto` usa `'Morto-Vivo'` (maiúsculo).
- **Lacuna de ND para Druida (*Círculo da Lua*):**
  - Distribuição atual das 42 Feras: ND `0` (15), `1/8` (7), `1/4` (7), `1/2` (7), `1` (5), `4` (1).
  - **Ausentes:** **0 Feras de ND 2, ND 3, ND 5 e ND 6**, necessárias para o *Círculo da Lua* nos níveis 6, 9, 15 e 18.
- **Companheiros & Formas ainda sem painel interativo:**
  - **Forma Selvagem (Druida 2024):** seleção de 4 → 6 → 8 formas conhecidas respeitando teto de ND e regra de voo/natação por nível.
  - **Familiar (*Convocar Familiar*)** / **Montaria (*Convocar Montaria*)** / **Defensor de Aço** (Artífice Batalhador) / **Fera Primal** (Guardião Senhor das Feras) / **Companheiro Vestígio** (Guardião *FR 2025*).

---

## 7. Parte F — Regras Transversais, Multiclasse, Glossário e Varredura de OCR

### 7.1. Multiclasse (`src/rules/multiclass.ts`)
- **✅ Já implementado:** pré-requisitos (`MULTICLASS_PREREQS`), proficiências reduzidas ao entrar em 2ª classe (`MULTICLASS_PROFICIENCIES`), espaços combinados (`getMulticlassSpellcastingLevel`), conjuradores de 1/3 (`getThirdCasterInfo`), dados de vida mistos (`getHitDicePool`).
- **🟡 Lacunas de auditoria/UX:**
  - **Múltiplas fórmulas de CA sem armadura** (ex.: Bárbaro × Monge × Feiticeiro Dracônico × Povo-Lagarto): mostrar explicitamente na ficha **qual fórmula venceu** e quais foram descartadas (pois não se somam).
  - **Estilo de Luta duplicado** entre classes/subclasses/talentos (ex.: Guerreiro + Paladino + Campeão + Bardo Espadas + *Iniciado em Combate*): alertar se o mesmo estilo for escolhido duas vezes.
  - **Janela de troca unificada** na interface: agrupar visualmente o que pode ser trocado em **Descanso Curto**, **Descanso Longo** e **Subida de Nível** sem precisar reabrir o assistente de criação.

### 7.2. Glossário (`src/data/glossary.ts` + `src/data/supplements/forgottenRealms2025.ts`)
- **156 entradas** (**139** base + **17** `fr-2025`) — hoje apenas texto de consulta; sem auditoria de consistência com regras automatizadas (ex.: Exaustão `-2` por nível em Testes de D20, condições e propriedades de armas).

### 7.3. Varredura de OCR e vazamentos de texto em `src/data/`
- **Resultado limpo:** **0** caracteres corrompidos (`U+FFFD`), **0** cabeçalhos de página vazados, **0** marcadores `TODO`/`FIXME`, **0** referências residuais a *Weathermay*/*Ravenloft* após a correção de `tif-presenca`.
- Única ocorrência sinalizada por palavra-chave foi uma referência legítima de regra ao *Guia do Mestre* em `src/data/supplements/artificerEfa.ts` (linha 75, fabricação de poções).

---

## 8. Priorização recomendada para implementação

1. **Fase 11 — Talentos:** `isFeatEligible` (espécie, facção/origem, talento prévio, conjuradores de 1/3), `FEAT_GRANT_SPECS` + `spellAccess.ts` + `resources.ts` para os 208 talentos (começando pelos de maior impacto: PHB 2024 restantes, `tce-adepto-mistico` / `iniciado-combate` / `adepto-metamagia` / `iniciado-artifice`, e Marcas do Dragão EFA).
2. **Fase 12 — Antecedentes:** estruturar os **28 antecedentes com escolha de ferramenta/jogo/instrumento/idioma**, corrigir os **6 antecedentes SCAG/D&DU com idiomas dentro de `toolProficiency`**, adicionar *fallback* de duplicata e escolha de item genérico em pacotes A/B.
3. **Fase 13 — Criaturas, Companheiros & Forma Selvagem:** normalizar `'Morto-vivo'` → `'Morto-Vivo'` em `Zumbi`, adicionar Feras faltantes (ND 2, 3, 5 e 6 para *Círculo da Lua*) e criar gestão interativa de formas conhecidas/companheiros (Defensor de Aço, Fera Primal, Vestígio, Familiar, Montaria).
4. **Fase 14 — Equipamentos, Replicar Item Mágico & Multiclasse:** toggle *Versátil* (1 mão × 2 mãos), vínculo opcional de munição, exibição explícita da penalidade de Força em armaduras pesadas, sub-escolhas e bônus ativos dos 56 projetos do Artífice, transparência da fórmula de CA vencedora, bloqueio de Estilo de Luta duplicado e painel de "Trocas por Descanso/Nível".
5. **Fase 15 — Magias (Custos, Modais & Grimório):** selo e abatimento opcional de componentes materiais caros (26) e consumidos (42), seletores modais/elementais em combate, blocos escaláveis das 19 convocações/invocações e **Grimório completo do Mago** (acervo × preparadas com custo em PO/horas).
