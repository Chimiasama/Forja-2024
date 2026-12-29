/**
 * Catálogos estruturados de escolhas de classes e subclasses D&D 2024
 * (`phb-2024`, `eb-forge`, `fr-2025`, `au-2026`).
 *
 * Mantém fonte única de verdade reaproveitando `METAMAGIA_OPCOES`,
 * `INVOCACOES_MISTICAS` e `MANOBRAS_MESTRE_BATALHA`.
 */

export interface ClassChoiceOptionCatalogItem {
  id: string;
  name: string;
  summary: string;
  description?: string;
  minLevel?: number;
  group?: string;
  metaRight?: string;
  /** IDs de opções que precisam estar selecionadas no MESMO choiceKey (ex.: cadeias de Invocações). */
  requiresIds?: string[];
  /** Se verdadeiro, pode ser selecionado mais de uma vez (ex.: Projetos de Artífice marcados com *). */
  repeatable?: boolean;
  /** Categoria auxiliar (ex.: 'armor' para bônus do Armeiro Nv 9). */
  tag?: string;
}

/** Metadados mecânicos de pré-requisitos para os IDs de `INVOCACOES_MISTICAS` (Bruxo). */
export const INVOCACAO_META: Record<
  string,
  { minLevel?: number; requiresIds?: string[]; repeatable?: boolean; subchoiceLabel?: string }
> = {
  'armadura-de-sombras': {},
  'explosao-agonizante': { minLevel: 2, repeatable: true, subchoiceLabel: 'Escolha 1 truque de Bruxo de dano' },
  'explosao-repulsiva': { minLevel: 2, repeatable: true, subchoiceLabel: 'Escolha 1 truque de Bruxo de ataque' },
  'investimento-corrente': { minLevel: 5, requiresIds: ['pacto-corrente'] },
  'lamento-sepulturas': { minLevel: 7 },
  'lamina-devoradora': { minLevel: 12, requiresIds: ['lamina-sedenta'] },
  'lamina-sedenta': { minLevel: 5, requiresIds: ['pacto-lamina'] },
  'lanca-mistica': { minLevel: 2, repeatable: true, subchoiceLabel: 'Escolha 1 truque de Bruxo de dano (alcance ≥ 3 m)' },
  'licoes-grandes-antigos': { minLevel: 2, repeatable: true, subchoiceLabel: 'Escolha 1 talento de Origem' },
  'mascara-muitas-faces': { minLevel: 2 },
  'mente-mistica': {},
  'mestre-infindaveis-formas': { minLevel: 5 },
  'olhar-duas-mentes': { minLevel: 5 },
  'pacto-corrente': { subchoiceLabel: 'Forma do familiar especial' },
  'pacto-lamina': { subchoiceLabel: 'Arma vinculada e dano (Necrótico/Psíquico/Radiante)' },
  'pacto-tomo': { subchoiceLabel: '3 truques + 2 rituais de 1º círculo de qualquer classe' },
  'passo-ascendente': { minLevel: 5 },
  'presente-profundezas': { minLevel: 5 },
  'presente-protetores': { minLevel: 9, requiresIds: ['pacto-tomo'] },
  'punicao-mistica': { minLevel: 5, requiresIds: ['pacto-lamina'] },
  'salto-sobrenatural': { minLevel: 2 },
  'sorvedouro-de-vida': { minLevel: 9, requiresIds: ['pacto-lamina'], subchoiceLabel: 'Tipo de dano: Necrótico, Psíquico ou Radiante' },
  'uno-sombras': { minLevel: 5 },
  'vigor-infero': { minLevel: 2 },
  'visao-bruxa': { minLevel: 15 },
  'visao-diabolica': { minLevel: 2 },
  'visoes-reinos-distantes': { minLevel: 9 },
  'visoes-nebulosas': { minLevel: 2 },
  // ── D&D Unleashed (37 invocações homebrew) ──
  'dndu-frio-mortal': {},
  'dndu-digestao-mistica': {},
  'dndu-sintonia-elemental': { subchoiceLabel: 'Elemento (Ar, Terra, Fogo ou Água — trocável após Descanso Longo)' },
  'dndu-raios-celestiais': {},
  'dndu-silencio-inverno': {},
  'dndu-vapores-nocivos': {},
  'dndu-labareda-prismatica': {},
  'dndu-radiancia-abrasadora': {},
  'dndu-chama-sombria': {},
  'dndu-voz-do-alem': {},
  'dndu-luz-acolhedora': {},
  'dndu-sussurro-vento-atroz': {},
  'dndu-relampago-definhante': {},
  'dndu-embaixador-profundezas': { minLevel: 5 },
  'dndu-errante-deserto': { minLevel: 5 },
  'dndu-caminhante-chamas': { minLevel: 5 },
  'dndu-ausencia-peso': { minLevel: 5 },
  'dndu-nascido-tumulo': { minLevel: 7 },
  'dndu-vinganca-explosiva': { minLevel: 7, requiresIds: ['pacto-corrente'] },
  'dndu-sopro-bahamut': { minLevel: 9 },
  'dndu-barganha-tiamat': { minLevel: 9, subchoiceLabel: 'Resistência diária (Ácido, Gélido, Ígneo, Elétrico ou Venenoso)' },
  'dndu-halito-igneo': { minLevel: 12 },
  'dndu-abrir-portal-abaixo': { minLevel: 12 },
  'dndu-crescimento-tentaculo': { minLevel: 12, repeatable: true },
  'dndu-dadiva-entes': { minLevel: 15 },
  'dndu-sangue-infernal': { minLevel: 15 },
  'dndu-perdido-cosmos': { minLevel: 15 },
  'dndu-puxao-escuridao': { minLevel: 15 },
  'dndu-chamador-ondas': { minLevel: 15 },
  'dndu-entregar-terra': { minLevel: 18 },
  'dndu-forma-nevoa': { minLevel: 18 },
  'dndu-forma-magma': { minLevel: 18 },
  'dndu-forma-aco': { minLevel: 18 },
  'dndu-pares-patrono': { minLevel: 18 },
  'dndu-domar-vento': { minLevel: 18 },
  'dndu-diluvio-milenar': { minLevel: 18 },
  'dndu-arauto-vulcanico': { minLevel: 18 },
};

/** Projetos oficiais de Replicar Item Mágico — Artífice (`eb-forge`). */
export const ARTIFICE_PROJETOS_ITEM_MAGICO: ClassChoiceOptionCatalogItem[] = [
  // Nível 2+
  { id: 'jarro-alquimia', name: 'Jarro de Alquimia', minLevel: 2, group: 'Nível 2+', metaRight: 'Sem sintonia', summary: 'Jarro mágico que produz líquidos cotidianos e básicos sob comando.' },
  { id: 'bolsa-armazenamento', name: 'Bolsa de Armazenamento', minLevel: 2, group: 'Nível 2+', metaRight: 'Sem sintonia', summary: 'Espaço extradimensional portátil para transportar carga extra.' },
  { id: 'chapeu-respirar-agua', name: 'Chapéu de Respirar na Água', minLevel: 2, group: 'Nível 2+', metaRight: 'Sem sintonia', summary: 'Permite respirar debaixo d’água com uma bolha de ar ao redor da cabeça.' },
  { id: 'item-magico-comum', name: 'Item Mágico Comum (não consumível/amaldiçoado)', minLevel: 2, group: 'Nível 2+', metaRight: 'Varia · Repetível', repeatable: true, summary: 'Qualquer Item Mágico Comum exceto Poção, Pergaminho ou amaldiçoado.' },
  { id: 'oculos-da-noite', name: 'Óculos da Noite', minLevel: 2, group: 'Nível 2+', metaRight: 'Sem sintonia', summary: 'Concede ou amplia Visão no Escuro em +18 m.' },
  { id: 'ferramenta-multifuncional', name: 'Ferramenta Multifuncional', minLevel: 2, group: 'Nível 2+', metaRight: 'Sintonia', summary: 'Converte-se em qualquer Ferramenta de Artesão com bônus em testes e CD de Artífice.' },
  { id: 'tiro-repetido', name: 'Tiro Repetido', minLevel: 2, group: 'Nível 2+', metaRight: 'Sintonia', tag: 'weapon', summary: 'Arma à distância +1 que ignora Recarga e gera munição mágica automaticamente.' },
  { id: 'arma-retornavel', name: 'Arma Retornável', minLevel: 2, group: 'Nível 2+', metaRight: 'Sem sintonia', tag: 'weapon', summary: 'Arma de arremesso +1 que volta à mão imediatamente após o ataque.' },
  { id: 'corda-de-escalada', name: 'Corda de Escalada', minLevel: 2, group: 'Nível 2+', metaRight: 'Sem sintonia', summary: 'Corda de 18 m que se prende e desata sozinha sob comando.' },
  { id: 'pedras-mensageiras', name: 'Pedras Mensageiras', minLevel: 2, group: 'Nível 2+', metaRight: 'Sem sintonia', summary: 'Par de pedras para enviar mensagens curtas à distância (como Enviar Mensagem).' },
  { id: 'escudo-mais-1', name: 'Escudo +1', minLevel: 2, group: 'Nível 2+', metaRight: 'Sem sintonia', tag: 'armor', summary: 'Concede +1 adicional na CA além do bônus normal do Escudo.' },
  { id: 'varinha-deteccao-magia', name: 'Varinha de Detecção de Magia', minLevel: 2, group: 'Nível 2+', metaRight: 'Sem sintonia', summary: '3 cargas para conjurar Detectar Magia sem gastar espaço.' },
  { id: 'varinha-segredos', name: 'Varinha de Segredos', minLevel: 2, group: 'Nível 2+', metaRight: 'Sem sintonia', summary: '3 cargas para detectar portas secretas e armadilhas.' },
  { id: 'varinha-mago-guerra-1', name: 'Varinha do Mago de Guerra +1', minLevel: 2, group: 'Nível 2+', metaRight: 'Sintonia', summary: '+1 em jogadas de ataque mágico e ignora meia cobertura.' },
  { id: 'arma-mais-1', name: 'Arma +1', minLevel: 2, group: 'Nível 2+', metaRight: 'Sem sintonia', tag: 'weapon', summary: 'Concede +1 em ataques e dano com a arma.' },
  { id: 'faixas-poder-desarmado-1', name: 'Faixas de Poder Desarmado +1', minLevel: 2, group: 'Nível 2+', metaRight: 'Sem sintonia', summary: '+1 em ataques e dano de Ataques Desarmados.' },

  // Nível 6+
  { id: 'armadura-mais-1', name: 'Armadura +1', minLevel: 6, group: 'Nível 6+', metaRight: 'Sem sintonia', tag: 'armor', summary: 'Concede +1 adicional na CA da armadura.' },
  { id: 'botas-elficas', name: 'Botas Élficas', minLevel: 6, group: 'Nível 6+', metaRight: 'Sem sintonia', summary: 'Passos silenciosos e Vantagem em testes de Furtividade.' },
  { id: 'botas-caminho-sinuoso', name: 'Botas do Caminho Sinuoso', minLevel: 6, group: 'Nível 6+', metaRight: 'Sintonia', summary: 'Ação Bônus: teleporte até 4,5 m para espaço já ocupado neste turno.' },
  { id: 'manto-elfico', name: 'Manto Élfico', minLevel: 6, group: 'Nível 6+', metaRight: 'Sintonia', summary: 'Vantagem em Furtividade e Desvantagem para quem tenta detectá-lo.' },
  { id: 'manto-arraia-manta', name: 'Manto da Arraia-Manta', minLevel: 6, group: 'Nível 6+', metaRight: 'Sintonia', summary: 'Respira sob a água e concede deslocamento de Natação.' },
  { id: 'arma-deslumbrante', name: 'Arma Deslumbrante', minLevel: 6, group: 'Nível 6+', metaRight: 'Sintonia', tag: 'weapon', summary: 'Arma +1; Reação com 4 cargas para impor Cego ao atacante.' },
  { id: 'olhos-encantadores', name: 'Olhos Encantadores', minLevel: 6, group: 'Nível 6+', metaRight: 'Sintonia', summary: '3 cargas para conjurar Enfeitiçar Pessoa (CD 13).' },
  { id: 'olhos-visao-minuciosa', name: 'Olhos de Visão Minuciosa', minLevel: 6, group: 'Nível 6+', metaRight: 'Sintonia', summary: 'Vantagem em testes de Investigação em detalhes próximos.' },
  { id: 'luvas-ladino', name: 'Luvas do Ladino', minLevel: 6, group: 'Nível 6+', metaRight: 'Sintonia', summary: '+5 em testes de Prestidigitação e arrombamento.' },
  { id: 'elmo-prontidao', name: 'Elmo da Prontidão', minLevel: 6, group: 'Nível 6+', metaRight: 'Sintonia', summary: 'Vantagem em Iniciativa.' },
  { id: 'lanterna-reveladora', name: 'Lanterna Reveladora', minLevel: 6, group: 'Nível 6+', metaRight: 'Sem sintonia', summary: 'Revela criaturas e objetos invisíveis dentro da luz plena.' },
  { id: 'agucador-mental', name: 'Aguçador Mental', minLevel: 6, group: 'Nível 6+', metaRight: 'Sintonia', summary: '4 cargas; Reação para passar automaticamente em SG CON de Concentração.' },
  { id: 'colar-adaptacao', name: 'Colar de Adaptação', minLevel: 6, group: 'Nível 6+', metaRight: 'Sintonia', summary: 'Respira em qualquer ambiente e tem Vantagem contra gases.' },
  { id: 'flautas-assombrosas', name: 'Flautas Assombrosas', minLevel: 6, group: 'Nível 6+', metaRight: 'Sem sintonia', summary: '3 cargas para impor Amedrontado em área.' },
  { id: 'escudo-repulsao', name: 'Escudo da Repulsão', minLevel: 6, group: 'Nível 6+', metaRight: 'Sintonia', tag: 'armor', summary: 'Escudo +1 com 4 cargas; Reação para empurrar atacante 4,5 m.' },
  { id: 'anel-natacao', name: 'Anel de Natação', minLevel: 6, group: 'Nível 6+', metaRight: 'Sem sintonia', summary: 'Concede deslocamento de Natação de 12 m.' },
  { id: 'anel-caminhar-agua', name: 'Anel de Caminhar na Água', minLevel: 6, group: 'Nível 6+', metaRight: 'Sem sintonia', summary: 'Permite caminhar sobre superfícies líquidas.' },
  { id: 'escudo-sentinela', name: 'Escudo Sentinela', minLevel: 6, group: 'Nível 6+', metaRight: 'Sem sintonia', tag: 'armor', summary: 'Vantagem em Iniciativa e testes de Percepção.' },
  { id: 'anel-recarregador-magias', name: 'Anel Recarregador de Magias', minLevel: 6, group: 'Nível 6+', metaRight: 'Sintonia', summary: 'Ação: recupera 1 espaço de magia gasto de até 3º círculo (1×/amanhecer).' },
  { id: 'varinha-misseis-magicos', name: 'Varinha de Mísseis Mágicos', minLevel: 6, group: 'Nível 6+', metaRight: 'Sem sintonia', summary: '7 cargas para conjurar Mísseis Mágicos.' },
  { id: 'varinha-teia', name: 'Varinha de Teia', minLevel: 6, group: 'Nível 6+', metaRight: 'Sintonia', summary: '7 cargas para conjurar Teia.' },
  { id: 'arma-de-alerta', name: 'Arma de Alerta', minLevel: 6, group: 'Nível 6+', metaRight: 'Sintonia', tag: 'weapon', summary: 'Vantagem em Iniciativa e avisa contra emboscadas/surpresa.' },

  // Nível 10+
  { id: 'armadura-resistencia', name: 'Armadura de Resistência', minLevel: 10, group: 'Nível 10+', metaRight: 'Sintonia', tag: 'armor', summary: 'Concede Resistência a 1 tipo de dano escolhido ao fabricar.' },
  { id: 'adaga-veneno', name: 'Adaga do Veneno', minLevel: 10, group: 'Nível 10+', metaRight: 'Sem sintonia', tag: 'weapon', summary: 'Adaga +1 capaz de liberar veneno (1×/amanhecer).' },
  { id: 'cota-elfica', name: 'Cota Élfica', minLevel: 10, group: 'Nível 10+', metaRight: 'Sem sintonia', tag: 'armor', summary: 'Armadura Média +1 utilizável mesmo sem treinamento.' },
  { id: 'anel-queda-suave', name: 'Anel de Queda Suave', minLevel: 10, group: 'Nível 10+', metaRight: 'Sintonia', summary: 'Desacelera quedas e evita dano de queda.' },
  { id: 'anel-salto', name: 'Anel do Salto', minLevel: 10, group: 'Nível 10+', metaRight: 'Sintonia', summary: 'Ação Bônus: conjura Salto em si à vontade.' },
  { id: 'anel-protecao-mental', name: 'Anel de Proteção Mental', minLevel: 10, group: 'Nível 10+', metaRight: 'Sintonia', summary: 'Imune a leitura de pensamentos e mentira forçada; retém alma ao morrer.' },
  { id: 'escudo-mais-2', name: 'Escudo +2', minLevel: 10, group: 'Nível 10+', metaRight: 'Sem sintonia', tag: 'armor', summary: 'Concede +2 adicional na CA além do bônus normal do Escudo.' },
  { id: 'item-maravilhoso-incomum', name: 'Item Maravilhoso Incomum (não amaldiçoado)', minLevel: 10, group: 'Nível 10+', metaRight: 'Varia · Repetível', repeatable: true, summary: 'Qualquer Item Maravilhoso Incomum não amaldiçoado.' },
  { id: 'varinha-mago-guerra-2', name: 'Varinha do Mago de Guerra +2', minLevel: 10, group: 'Nível 10+', metaRight: 'Sintonia', summary: '+2 em ataques mágicos e ignora meia cobertura.' },
  { id: 'arma-mais-2', name: 'Arma +2', minLevel: 10, group: 'Nível 10+', metaRight: 'Sem sintonia', tag: 'weapon', summary: 'Concede +2 em ataques e dano com a arma.' },
  { id: 'faixas-poder-desarmado-2', name: 'Faixas de Poder Desarmado +2', minLevel: 10, group: 'Nível 10+', metaRight: 'Sem sintonia', summary: '+2 em ataques e dano de Ataques Desarmados.' },

  // Nível 14+
  { id: 'armadura-mais-2', name: 'Armadura +2', minLevel: 14, group: 'Nível 14+', metaRight: 'Sem sintonia', tag: 'armor', summary: 'Concede +2 adicional na CA da armadura.' },
  { id: 'escudo-apanhador-flechas', name: 'Escudo Apanhador de Flechas', minLevel: 14, group: 'Nível 14+', metaRight: 'Sintonia', tag: 'armor', summary: '+2 CA contra ataques à distância e reação para interceptar projéteis.' },
  { id: 'lingua-de-fogo', name: 'Língua de Fogo', minLevel: 14, group: 'Nível 14+', metaRight: 'Sintonia', tag: 'weapon', summary: '+2d6 Ígneo e luz plena quando ativada.' },
  { id: 'item-maravilhoso-raro', name: 'Item Maravilhoso Raro (não amaldiçoado)', minLevel: 14, group: 'Nível 14+', metaRight: 'Varia · Repetível', repeatable: true, summary: 'Qualquer Item Maravilhoso Raro não amaldiçoado.' },
  { id: 'anel-acao-livre', name: 'Anel de Ação Livre', minLevel: 14, group: 'Nível 14+', metaRight: 'Sintonia', summary: 'Terreno difícil não reduz movimento e magia não paralisa/contém.' },
  { id: 'anel-protecao', name: 'Anel de Proteção', minLevel: 14, group: 'Nível 14+', metaRight: 'Sintonia', summary: '+1 na CA e +1 em todas as salvaguardas.' },
  { id: 'anel-ariete', name: 'Anel do Aríete', minLevel: 14, group: 'Nível 14+', metaRight: 'Sintonia', summary: '3 cargas para impacto energético (dano e empurrão).' },
];

/** As 8 opções oficiais de Disparo Arcano — Guerreiro Arqueiro Arcano (`au-2026`). */
export const ARQUEIRO_ARCANO_DISPAROS: ClassChoiceOptionCatalogItem[] = [
  {
    id: 'banidor',
    name: 'Disparo Banidor',
    summary: '+1 dado Psíquico; SG CAR ou banido (Incapacitado, Desl. 0) até o fim do próximo turno dele.',
  },
  {
    id: 'cativante',
    name: 'Disparo Cativante',
    summary: '+2 dados Psíquico; SG SAB ou Enfeitiçado por você ou aliado até o início do seu próximo turno.',
  },
  {
    id: 'explosivo',
    name: 'Disparo Explosivo',
    summary: 'Alvo e criaturas em Emanação de 3 m sofrem +2 dados de Energia.',
  },
  {
    id: 'enfraquecedor',
    name: 'Disparo Enfraquecedor',
    summary: '+2 dados Necrótico; SG CON ou Envenenado e −1 dado no dano dos ataques dele.',
  },
  {
    id: 'agarrador',
    name: 'Disparo Agarrador',
    summary: '+1 dado Cortante; SG FOR ou Contido por 1 min (ação de FOR/Atletismo contra CD liberta).',
  },
  {
    id: 'perfurante',
    name: 'Disparo Perfurante',
    summary: 'Sem ataque: Linha 9 m × 30 cm ignorando cobertura; SG DES ou dano normal +2 dados Perfurante (metade no sucesso).',
  },
  {
    id: 'teleguiado',
    name: 'Disparo Teleguiado',
    summary: 'Sem ataque: contorna esquinas (ignora Meia e 3/4 cobertura); SG DES ou dano normal +2 dados Energia e revela posição.',
  },
  {
    id: 'sombrio',
    name: 'Disparo Sombrio',
    summary: '+1 dado Psíquico; SG SAB ou Cego até o fim do próximo turno dele.',
  },
];

/** Opções de Golpe Astuto — Ladino (PHB 2024 + FR2025). */
export const GOLPE_ASTUTO_OPCOES: {
  id: string;
  name: string;
  costDice: number;
  minLevel: number;
  subclassId?: string;
  summary: string;
}[] = [
  { id: 'envenenar', name: 'Envenenar', costDice: 1, minLevel: 5, summary: 'SG CON ou Envenenado por 1 min (requer Kit de Venenos).' },
  { id: 'retirada', name: 'Retirada', costDice: 1, minLevel: 5, summary: 'Move até metade do deslocamento sem provocar Ataques de Oportunidade.' },
  { id: 'tropeco', name: 'Tropeço', costDice: 1, minLevel: 5, summary: 'SG DES em alvo Grande ou menor ou fica Caído.' },
  { id: 'ataque-escondido', name: 'Ataque Escondido', costDice: 1, minLevel: 9, subclassId: 'ladrao', summary: 'Ladrão: enquanto Escondido, o ataque não revela sua posição se passar na Furtividade.' },
  { id: 'aterrorizar', name: 'Aterrorizar', costDice: 1, minLevel: 9, subclassId: 'fr25-herdeiro-tres', summary: 'Herdeiro dos Três: SG SAB ou Amedrontado até o fim do próximo turno.' },
  { id: 'cegar', name: 'Atordoar / Cegar (Nv. 14)', costDice: 3, minLevel: 14, summary: 'Golpes Sujos: SG CON ou Cego até o fim do próximo turno.' },
  { id: 'atordoar', name: 'Atordoar (Nv. 14)', costDice: 4, minLevel: 14, summary: 'Golpes Sujos: SG CON ou Atordoado até o fim do próximo turno.' },
  { id: 'nocautear', name: 'Nocautear (Nv. 14)', costDice: 6, minLevel: 14, summary: 'Golpes Sujos: SG CON ou Inconsciente por 1 min (repete SG no fim do turno).' },
];

/** Opções de Golpe Brutal — Bárbaro (PHB 2024). */
export const GOLPE_BRUTAL_OPCOES: {
  id: string;
  name: string;
  minLevel: number;
  summary: string;
}[] = [
  { id: 'debilitador', name: 'Golpe Debilitador', minLevel: 9, summary: 'Deslocamento do alvo −4,5 m até o início do seu próximo turno.' },
  { id: 'poderoso', name: 'Golpe Poderoso', minLevel: 9, summary: 'Empurra o alvo em linha reta 4,5 m e permite persegui-lo metade do deslocamento sem AdO.' },
  { id: 'perturbador', name: 'Golpe Perturbador', minLevel: 13, summary: 'Alvo sofre −1d10 na próxima salvaguarda antes do início do seu próximo turno.' },
  { id: 'arruinador', name: 'Golpe Arruinador', minLevel: 13, summary: 'Até o início do seu próximo turno, o alvo não pode fazer Ataques de Oportunidade.' },
];

/** Tipos de dano dracônico — Feiticeiro (Feitiçaria Dracônica Nv 6). */
export const DRACONIC_ELEMENT_OPTIONS: ClassChoiceOptionCatalogItem[] = [
  { id: 'Ácido', name: 'Ácido', summary: 'Resistência a dano Ácido e +CAR em magias de dano Ácido.' },
  { id: 'Elétrico', name: 'Elétrico', summary: 'Resistência a dano Elétrico e +CAR em magias de dano Elétrico.' },
  { id: 'Gélido', name: 'Gélido', summary: 'Resistência a dano Gélido e +CAR em magias de dano Gélido.' },
  { id: 'Ígneo', name: 'Ígneo', summary: 'Resistência a dano Ígneo e +CAR em magias de dano Ígneo.' },
  { id: 'Venenoso', name: 'Venenoso', summary: 'Resistência a dano Venenoso e +CAR em magias de dano Venenoso.' },
];

/** Tipos de dano para Resistência Ínfera — Bruxo Patrono Ínfero Nv 10. */
export const FIEND_RESISTANCE_OPTIONS: ClassChoiceOptionCatalogItem[] = [
  'Ácido', 'Contundente', 'Cortante', 'Elétrico', 'Gélido', 'Ígneo', 'Necrótico', 'Perfurante', 'Psíquico', 'Radiante', 'Trovejante', 'Venenoso',
].map((dmg) => ({
  id: dmg,
  name: dmg,
  summary: `Resistência a dano ${dmg} até trocar em Descanso Curto ou Longo (exceto Energético).`,
}));

/** Benefícios da Pedra do Transmutador — Mago Transmutador (`au-2026`). */
export const TRANSMUTER_STONE_OPTIONS: ClassChoiceOptionCatalogItem[] = [
  { id: 'visao-escuro', name: 'Visão no Escuro (18 m)', summary: 'Concede Visão no Escuro de 18 m ao portador.', minLevel: 3 },
  { id: 'deslocamento', name: 'Deslocamento (+3 m)', summary: 'Aumenta o deslocamento do portador em 3 m (10 pés).', minLevel: 3 },
  { id: 'resist-acido', name: 'Resistência: Ácido', summary: 'Resistência a dano Ácido.', minLevel: 3, group: 'Resistências' },
  { id: 'resist-gelido', name: 'Resistência: Gélido', summary: 'Resistência a dano Gélido.', minLevel: 3, group: 'Resistências' },
  { id: 'resist-igneo', name: 'Resistência: Ígneo', summary: 'Resistência a dano Ígneo.', minLevel: 3, group: 'Resistências' },
  { id: 'resist-eletrico', name: 'Resistência: Elétrico', summary: 'Resistência a dano Elétrico.', minLevel: 3, group: 'Resistências' },
  { id: 'resist-venenoso', name: 'Resistência: Venenoso', summary: 'Resistência a dano Venenoso.', minLevel: 3, group: 'Resistências' },
  { id: 'resist-trovejante', name: 'Resistência: Trovejante', summary: 'Resistência a dano Trovejante.', minLevel: 3, group: 'Resistências' },
  { id: 'porte-poderoso', name: 'Porte Poderoso (Nv. 10+)', summary: 'Vantagem em testes de FOR e conta como 1 tamanho maior para carga.', minLevel: 10 },
  { id: 'sentido-sismico', name: 'Sentido Sísmico 9 m (Nv. 10+)', summary: 'Concede Sentido Sísmico em 9 m ao portador.', minLevel: 10 },
];

/** Opções de Modelo de Armadura — Artífice Armeiro (`eb-forge`). */
export const ARMORER_MODEL_OPTIONS: ClassChoiceOptionCatalogItem[] = [
  { id: 'Colosso', name: 'Colosso', summary: 'Armadura pesada imponente com Punhos Trovejantes/Demolição e Estatura Gigante (INT/Longo).' },
  { id: 'Guardião', name: 'Guardião', summary: 'Manoplas Trovejantes (INT), Campo Defensivo (PV Temp.) e Reação protetora no Nv 15.' },
  { id: 'Infiltrador', name: 'Infiltrador', summary: 'Lançador de Relâmpago (INT), +1,5 m deslocamento, Vantagem em Furtividade e Voo no Nv 15.' },
];

/** Opções de Lealdade Terrível — Ladino Herdeiro dos Três (`fr-2025`). */
export const SCION_ALLEGIANCE_OPTIONS: ClassChoiceOptionCatalogItem[] = [
  { id: 'Bane', name: 'Bane', summary: 'Resistência a dano Psíquico e conhece o truque Ilusão Menor.' },
  { id: 'Bhaal', name: 'Bhaal', summary: 'Resistência a dano Venenoso e conhece o truque Proteção contra Lâminas.' },
  { id: 'Myrkul', name: 'Myrkul', summary: 'Resistência a dano Necrótico e conhece o truque Toque Arrepiante.' },
];

/** Opções de Companheiro Vestígio — Bruxo Patrono Vestígio (`au-2026`). */
export const VESTIGE_COMPANION_OPTIONS: ClassChoiceOptionCatalogItem[] = [
  { id: 'Celestial', name: 'Celestial', summary: 'Resistência a dano Radiante; ataques e poder divino do companheiro usam energia celestial.' },
  { id: 'Ínfero', name: 'Ínfero', summary: 'Resistência a dano Ígneo; ataques e poder divino do companheiro usam chama ínfera.' },
  { id: 'Morto-Vivo', name: 'Morto-Vivo', summary: 'Resistência a dano Necrótico; ataques e poder divino do companheiro usam energia necrótica.' },
];

/** Domínios de Magias do Vestígio — Bruxo Patrono Vestígio (`au-2026`). */
export const VESTIGE_DOMAIN_OPTIONS: ClassChoiceOptionCatalogItem[] = [
  { id: 'Vida', name: 'Domínio da Vida', summary: 'Adiciona magias do Domínio da Vida como sempre preparadas.' },
  { id: 'Luz', name: 'Domínio da Luz', summary: 'Adiciona magias do Domínio da Luz como sempre preparadas.' },
  { id: 'Trapaça', name: 'Domínio da Trapaça', summary: 'Adiciona magias do Domínio da Trapaça como sempre preparadas.' },
  { id: 'Guerra', name: 'Domínio da Guerra', summary: 'Adiciona magias do Domínio da Guerra como sempre preparadas.' },
];

/** Opções de Companheiro Primal — Guardião Senhor das Feras (PHB 2024). */
export const PRIMAL_COMPANION_OPTIONS: ClassChoiceOptionCatalogItem[] = [
  { id: 'Fera da Terra', name: 'Fera da Terra', summary: 'Companheiro terrestre com Investida (Contundente/Cortante/Perfurante).' },
  { id: 'Fera do Céu', name: 'Fera do Céu', summary: 'Companheiro voador com Sobrevoo (não provoca Ataques de Oportunidade).' },
  { id: 'Fera do Mar', name: 'Fera do Mar', summary: 'Companheiro anfíbio/aquático capaz de Imobilizar alvos ao acertar.' },
];

/** Opções de Aspecto dos Selvagens — Bárbaro Coração Selvagem Nv 6 (PHB 2024). */
export const WILD_HEART_ASPECT_OPTIONS: ClassChoiceOptionCatalogItem[] = [
  { id: 'Coruja', name: 'Coruja', summary: 'Visão no Escuro 18 m (ou +18 m se já possuir).' },
  { id: 'Pantera', name: 'Pantera', summary: 'Deslocamento de Escalada igual ao seu deslocamento de caminhada.' },
  { id: 'Salmão', name: 'Salmão', summary: 'Deslocamento de Natação igual ao seu deslocamento de caminhada.' },
];

// ── LEGADO (SCAG / XGE / TCE) ────────────────────────────────────────────────

/** Runas do Cavaleiro Rúnico (TCE) — Guerreiro. */
export const RUNE_KNIGHT_RUNES: ClassChoiceOptionCatalogItem[] = [
  { id: 'nuvem', name: 'Runa da Nuvem', minLevel: 3, group: 'Nível 3+', summary: 'Vantagem em Prestidigitação e Enganação. Reação: redireciona ataque a 9 m para outra criatura (1×/Curto).' },
  { id: 'fogo', name: 'Runa do Fogo', minLevel: 3, group: 'Nível 3+', summary: 'Proficiência dobrada em ferramentas. Ao acertar: +2d6 Ígneo e SG FOR ou Contido por correntes em chamas (1×/Curto).' },
  { id: 'gelo', name: 'Runa do Gelo', minLevel: 3, group: 'Nível 3+', summary: 'Vantagem em Lidar com Animais e Intimidação. Ação Bônus: +2 em FOR/CON por 10 min (1×/Curto).' },
  { id: 'pedra', name: 'Runa da Pedra', minLevel: 3, group: 'Nível 3+', summary: 'Vantagem em Intuição e Visão no Escuro 36 m. Reação: SG SAB ou alvo Enfeitiçado/Incapacitado por 1 min (1×/Curto).' },
  { id: 'colina', name: 'Runa da Colina', minLevel: 7, group: 'Nível 7+', summary: 'Vantagem contra Veneno e Resistência a Venenoso. Ação Bônus: Resistência a Contundente, Perfurante e Cortante por 1 min (1×/Curto).' },
  { id: 'tempestade', name: 'Runa da Tempestade', minLevel: 7, group: 'Nível 7+', summary: 'Vantagem em Arcanismo e imunidade a Surpresa. Ação Bônus: Estado Profético (1 min); Reação impõe Vantagem ou Desvantagem (1×/Curto).' },
];

/** Ambientes da Aura da Tempestade — Bárbaro Arauto da Tempestade (XGE). */
export const STORM_HERALD_AURAS: ClassChoiceOptionCatalogItem[] = [
  { id: 'deserto', name: 'Deserto', summary: 'Aura causa dano Ígneo automático; Nv 6: Resistência a Ígneo e não sofre calor extremo.' },
  { id: 'mar', name: 'Mar', summary: 'Aura dispara raio (dano Elétrico, SG DES); Nv 6: Resistência a Elétrico, respira água e Natação 9 m.' },
  { id: 'tundra', name: 'Tundra', summary: 'Aura concede PV temporários a aliados; Nv 6: Resistência a Gélido e não sofre frio extremo.' },
];

/** Benefícios de Alma Bestial — Bárbaro Caminho da Fera Nv 6 (TCE). */
export const BESTIAL_SOUL_OPTIONS: ClassChoiceOptionCatalogItem[] = [
  { id: 'natacao', name: 'Natação e Respiração Aquática', summary: 'Deslocamento de Natação igual à caminhada e respira debaixo d’água.' },
  { id: 'escalada', name: 'Escalada Sobrenatural', summary: 'Deslocamento de Escalada igual à caminhada; escala tetos e superfícies difíceis sem teste.' },
  { id: 'salto', name: 'Salto Poderoso', summary: 'Ao saltar, faz Atletismo e estende o salto em +0,3 m por ponto do teste (1×/turno).' },
];

/** Afinidade Divina — Feiticeiro Alma Divina (XGE). */
export const DIVINE_SOUL_AFFINITIES: ClassChoiceOptionCatalogItem[] = [
  { id: 'bem', name: 'Bem', summary: 'Aprende Curar Ferimentos (pode trocar por outra magia de Clérigo ao subir de nível).' },
  { id: 'mal', name: 'Mal', summary: 'Aprende Infligir Ferimentos (pode trocar por outra magia de Clérigo ao subir de nível).' },
  { id: 'ordem', name: 'Ordem', summary: 'Aprende Bênção (pode trocar por outra magia de Clérigo ao subir de nível).' },
  { id: 'caos', name: 'Caos', summary: 'Aprende Perdição (pode trocar por outra magia de Clérigo ao subir de nível).' },
  { id: 'neutralidade', name: 'Neutralidade', summary: 'Aprende Proteção Contra o Bem e o Mal (pode trocar por outra magia de Clérigo ao subir de nível).' },
];

/** Patrono Gênio — Bruxo O Gênio (TCE). */
export const GENIE_PATRON_OPTIONS: ClassChoiceOptionCatalogItem[] = [
  { id: 'dao', name: 'Dao (Terra)', summary: 'Ira do Gênio: dano Contundente · Nv 6: Resistência Contundente · Magias de terra (Santuário, Crescer Espinhos, Moldar Rochas, Muralha de Pedra).' },
  { id: 'djinni', name: 'Djinni (Ar)', summary: 'Ira do Gênio: dano Trovejante · Nv 6: Resistência Trovejante · Magias de ar (Onda Trovejante, Lufada de Vento, Muralha de Vento, Invisibilidade Maior, Aparência).' },
  { id: 'efreeti', name: 'Efreeti (Fogo)', summary: 'Ira do Gênio: dano Ígneo · Nv 6: Resistência Ígnea · Magias de fogo (Mãos Flamejantes, Raio Ardente, Bola de Fogo, Escudo Ardente, Coluna de Chamas).' },
  { id: 'marid', name: 'Marid (Água)', summary: 'Ira do Gênio: dano Gélido · Nv 6: Resistência Gélida · Magias de água (Névoa Obscurecente, Turvar, Nevasca, Controlar Água, Cone de Frio).' },
];

// ── HOMEBREW (D&DU — Elementos e Além) ───────────────────────────────────────

/** Linhagens Dracônicas — Bruxo O Dragão (D&DU). */
export const DRAGON_PATRON_LINEAGES: ClassChoiceOptionCatalogItem[] = [
  { id: 'negro', name: 'Negro (Ácido · Linha)', group: 'Cromáticos', summary: 'Ácido · Linha 1,5 × 9 m (cresce nos Nv 6, 10 e 14). Nv 6: Resistência a Ácido.' },
  { id: 'azul', name: 'Azul (Elétrico · Linha)', group: 'Cromáticos', summary: 'Elétrico · Linha 1,5 × 9 m. Nv 6: Resistência a Elétrico.' },
  { id: 'verde', name: 'Verde (Venenoso · Cone)', group: 'Cromáticos', summary: 'Venenoso · Cone 4,5 m. Nv 6: Resistência a Venenoso.' },
  { id: 'branco', name: 'Branco (Gélido · Cone)', group: 'Cromáticos', summary: 'Gélido · Cone 4,5 m. Nv 6: Resistência a Gélido.' },
  { id: 'vermelho', name: 'Vermelho (Ígneo · Cone)', group: 'Cromáticos', summary: 'Ígneo · Cone 4,5 m. Nv 6: Resistência a Ígneo.' },
  { id: 'cobre', name: 'Cobre (Ácido · Linha)', group: 'Metálicos', summary: 'Ácido · Linha 1,5 × 9 m. Nv 6: Resistência a Ácido.' },
  { id: 'bronze', name: 'Bronze (Elétrico · Linha)', group: 'Metálicos', summary: 'Elétrico · Linha 1,5 × 9 m. Nv 6: Resistência a Elétrico.' },
  { id: 'latao', name: 'Latão (Ígneo · Linha)', group: 'Metálicos', summary: 'Ígneo · Linha 1,5 × 9 m. Nv 6: Resistência a Ígneo.' },
  { id: 'prata', name: 'Prata (Gélido · Cone)', group: 'Metálicos', summary: 'Gélido · Cone 4,5 m. Nv 6: Resistência a Gélido.' },
  { id: 'ouro', name: 'Ouro (Ígneo · Cone)', group: 'Metálicos', summary: 'Ígneo · Cone 4,5 m. Nv 6: Resistência a Ígneo.' },
];

/** Especialidade Elemental — Feiticeiro Magia Elemental (D&DU). */
export const ELEMENTAL_SPECIALTY_OPTIONS: ClassChoiceOptionCatalogItem[] = [
  { id: 'ar', name: 'Ar', summary: 'Prende a respiração indefinidamente; dobra alcance da voz; reação/agarrão causa dano Trovejante.' },
  { id: 'terra', name: 'Terra', summary: '+CAR em SG vs doenças/petrificação/Exaustão não mágica; CA natural 13 + DES sem armadura.' },
  { id: 'fogo', name: 'Fogo', summary: 'Adaptado a calor/frio extremos; incendeia objetos; reação/agarrão causa dano Ígneo.' },
  { id: 'agua', name: 'Água', summary: 'Respira debaixo d’água e Natação (concentração); CA natural 13 + DES sem armadura.' },
];

/** Truques de Maestria Elemental — Feiticeiro Magia Elemental Nv 6/10/14 (D&DU). */
export const ELEMENTAL_MASTERY_CANTRIPS: ClassChoiceOptionCatalogItem[] = [
  { id: 'controlar-chamas', name: 'Controlar Chamas', summary: 'Aprende o truque sem contar no limite (ou +9 m de alcance se já escolher/conhecer).' },
  { id: 'lufada', name: 'Lufada', summary: 'Aprende o truque sem contar no limite (ou +9 m de alcance se já escolher/conhecer).' },
  { id: 'moldar-terra', name: 'Moldar Terra', summary: 'Aprende o truque sem contar no limite (ou +9 m de alcance se já escolher/conhecer).' },
  { id: 'moldar-agua', name: 'Moldar Água', summary: 'Aprende o truque sem contar no limite (ou +9 m de alcance se já escolher/conhecer).' },
];

/** Escolas de Talento Elemental — Feiticeiro Magia Elemental Nv 6 (D&DU). */
export const ELEMENTAL_TALENT_SCHOOLS: ClassChoiceOptionCatalogItem[] = [
  { id: 'aeromancia', name: 'Aeromancia', summary: 'Pontos bônus de Metamagia em magias de Aeromancia.' },
  { id: 'geomancia', name: 'Geomancia', summary: 'Pontos bônus de Metamagia em magias de Geomancia.' },
  { id: 'hidromancia', name: 'Hidromancia', summary: 'Pontos bônus de Metamagia em magias de Hidromancia.' },
  { id: 'piromancia', name: 'Piromancia', summary: 'Pontos bônus de Metamagia em magias de Piromancia.' },
  { id: 'elemancia', name: 'Elemancia', summary: 'Pontos bônus em Elemancia ou alternando entre as 4 escolas sem repetir.' },
];

/** Fases Astrais — Feiticeiro Afinidade Cósmica (D&DU). */
export const COSMIC_PHASE_OPTIONS: ClassChoiceOptionCatalogItem[] = [
  { id: 'lunar', name: 'Fase Lunar', summary: 'Poeira gélida e proteção lunar (1d4 penalidade). Nv 6: Resistência Gélida e +CAR em magias Gélidas/Radiantes.' },
  { id: 'solar', name: 'Fase Solar', summary: 'Luz plena e clarão solar (+2 a +6 Ígneo). Nv 6: Resistência Ígnea e +CAR em magias Ígneas/Radiantes.' },
];

/** Avatar Silvestre — Bárbaro Guardião Verdejante (D&DU). */
export const GREEN_WARDEN_AVATAR_OPTIONS: ClassChoiceOptionCatalogItem[] = [
  { id: 'galhos', name: 'Galhos', summary: 'Alcance corpo a corpo +1,5 m e deslocamento +3 m durante a Fúria.' },
  { id: 'raizes', name: 'Raízes', summary: 'Imune a Caído, aura de terreno difícil (4,5 m) e reduz empurrão em 3 m.' },
  { id: 'vinhas', name: 'Vinhas', summary: 'Desvantagem para escapar de agarrão, não pode ser desarmado e Escalada sem mãos.' },
];

/** Água Abençoada — Clérigo Domínio do Mar (D&DU). */
export const SEA_DOMAIN_WATER_OPTIONS: ClassChoiceOptionCatalogItem[] = [
  { id: 'elixir-aquatico', name: 'Elixir Aquático', summary: 'Permite respirar debaixo d’água (Nv 6+: ou Natação ao se encharcar).' },
  { id: 'agua-benta', name: 'Água Benta', summary: 'Água benta fortalecida (+½ nível Radiante; permanente por 25 po).' },
  { id: 'agua-vida', name: 'Água da Vida', summary: 'Ação: cura 3 + ½ nível de Clérigo PV.' },
];

/** Espírito de Planta — Druida Círculo das Sementes (D&DU). */
export const SEEDS_SPIRIT_OPTIONS: ClassChoiceOptionCatalogItem[] = [
  { id: 'flores', name: 'Flores', summary: 'Frutos curativos (BP + ½ nível PV) e quebra Concentração de inimigos.' },
  { id: 'folhas', name: 'Folhas', summary: 'Dano Perfurante/Cortante (2 + ½ nível) e SG CON ou Envenenado.' },
  { id: 'raizes', name: 'Raízes', summary: 'Terreno difícil para inimigos e SG DES ou Agarrado pelo espírito.' },
];

/** Magias escolhidas de Guardião do Fogo (D&DU). */
export const FIRE_GUARDIAN_SPELLS_3: ClassChoiceOptionCatalogItem[] = [
  { id: 'Mãos Flamejantes', name: 'Mãos Flamejantes', summary: 'Cone de chamas (1º círculo).' },
  { id: 'Conflagração', name: 'Conflagração (D&DU)', summary: 'Magia de fogo (1º círculo — D&DU).' },
  { id: 'Criar ou Destruir Água', name: 'Criar ou Destruir Água', summary: 'Cria ou evapora água (1º círculo).' },
];
export const FIRE_GUARDIAN_SPELLS_9: ClassChoiceOptionCatalogItem[] = [
  { id: 'Flechas Flamejantes', name: 'Flechas Flamejantes', summary: 'Munição flamejante (3º círculo).' },
  { id: 'Nuvem Fétida', name: 'Névoa Fétida', summary: 'Nuvem nauseante de fumaça (3º círculo).' },
];
export const FIRE_GUARDIAN_SPELLS_17: ClassChoiceOptionCatalogItem[] = [
  { id: 'Golpe Trovejante Flamejante', name: 'Golpe Trovejante Flamejante (D&DU)', summary: '5º círculo — D&DU.' },
  { id: 'Imolação', name: 'Imolação', summary: 'Incendeia um alvo continuamente (5º círculo).' },
];

/** Magias escolhidas de Marinheiro (D&DU). */
export const MARINER_SPELLS_3: ClassChoiceOptionCatalogItem[] = [
  { id: 'Criar ou Destruir Água', name: 'Criar ou Destruir Água', summary: 'Manipula água (1º círculo).' },
  { id: 'Névoa Obscurecente', name: 'Névoa Obscurecente', summary: 'Esfera de névoa (1º círculo).' },
];
export const MARINER_SPELLS_9: ClassChoiceOptionCatalogItem[] = [
  { id: 'Onda de Maré', name: 'Onda de Maré', summary: 'Derruba e esmaga inimigos (3º círculo).' },
  { id: 'Muralha de Água', name: 'Muralha de Água', summary: 'Barreira aquática (3º círculo).' },
];
export const MARINER_SPELLS_17: ClassChoiceOptionCatalogItem[] = [
  { id: 'Voragem', name: 'Voragem', summary: 'Redemoinho aquático (5º círculo).' },
  { id: 'Água em Ácido', name: 'Água em Ácido (D&DU)', summary: 'Transforma água em ácido (5º círculo — D&DU).' },
];

