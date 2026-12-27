/**
 * Invocações Místicas de D&D Unleashed: Elementos e Além (D&DU).
 * Transpostas e traduzidas integralmente para PT-BR (sem omissões ou resumos, medidas no sistema métrico).
 */
export const DNDU_INVOCACOES_MISTICAS: {
  id: string;
  name: string;
  req?: string;
  summary: string;
}[] = [
  {
    id: 'dndu-frio-mortal',
    name: 'Frio Mortal (D&DU)',
    summary:
      'Quando você causa dano Gélido a uma criatura usando uma magia ou característica de Bruxo, ignora Resistência a dano Gélido (a menos que a criatura também tenha Resistência ou Imunidade a dano Necrótico) e trata Vulnerabilidade a dano Necrótico como Vulnerabilidade a ambos os tipos.',
  },
  {
    id: 'dndu-digestao-mistica',
    name: 'Digestão Mística (D&DU)',
    summary:
      'Quando você causa dano Ácido a uma criatura usando uma magia ou característica de Bruxo, ignora Resistência a dano Ácido (a menos que a criatura também tenha Resistência ou Imunidade a dano Energético) e trata Vulnerabilidade a dano Energético como Vulnerabilidade a ambos os tipos.',
  },
  {
    id: 'dndu-sintonia-elemental',
    name: 'Sintonia Elemental (D&DU)',
    summary:
      'Ao completar um Descanso Longo, escolha um elemento para se sintonizar (você aprende o truque associado como magia de Bruxo, sem contar no seu limite): Ar (Lufada e prende a respiração pelo dobro do tempo); Terra (Moldar Terra e Vantagem para escalar terra ou pedra); Fogo (Controlar Chamas e Vantagem em salvaguardas contra calor extremo); Água (Moldar Água e Vantagem em salvaguardas contra frio extremo).',
  },
  {
    id: 'dndu-raios-celestiais',
    name: 'Raios Celestiais (D&DU)',
    summary:
      'Quando você causa dano Elétrico a uma criatura usando uma magia ou característica de Bruxo, ignora Resistência a dano Elétrico (a menos que a criatura também tenha Resistência ou Imunidade a dano Radiante) e trata Vulnerabilidade a dano Radiante como Vulnerabilidade a ambos os tipos.',
  },
  {
    id: 'dndu-silencio-inverno',
    name: 'Silêncio do Inverno (D&DU)',
    summary:
      'Quando você causa dano Gélido a uma criatura usando uma magia ou característica de Bruxo, pode forçá-la a fazer uma salvaguarda de Sabedoria. Em falha, fica Ensurdecida e incapaz de falar até o final do seu próximo turno. Recupera o uso ao completar um Descanso Longo.',
  },
  {
    id: 'dndu-vapores-nocivos',
    name: 'Vapores Nocivos (D&DU)',
    summary:
      'Quando você causa dano Ácido a uma criatura usando uma magia ou característica de Bruxo, pode forçá-la a fazer uma salvaguarda de Constituição. Em falha, fica Envenenada até o final do seu próximo turno. Recupera o uso ao completar um Descanso Longo.',
  },
  {
    id: 'dndu-labareda-prismatica',
    name: 'Labareda Prismática (D&DU)',
    summary:
      'Quando você causa dano Ígneo a uma criatura que não esteja Cega usando uma magia ou característica de Bruxo, pode forçá-la a fazer uma salvaguarda de Sabedoria. Em falha, fica Enfeitiçada até o final do seu próximo turno (Incapacitada e Deslocamento 0). Termina se ela sofrer dano adicional ou alguém usar uma ação para despertá-la. Recupera o uso ao completar um Descanso Longo.',
  },
  {
    id: 'dndu-radiancia-abrasadora',
    name: 'Radiância Abrasadora (D&DU)',
    summary:
      'Quando você causa dano Radiante a uma criatura usando uma magia ou característica de Bruxo, ignora Resistência a dano Radiante (a menos que a criatura também tenha Resistência ou Imunidade a dano Ígneo) e trata Vulnerabilidade a dano Ígneo como Vulnerabilidade a ambos os tipos.',
  },
  {
    id: 'dndu-chama-sombria',
    name: 'Chama Sombria (D&DU)',
    summary:
      'Quando você causa dano Ígneo a uma criatura usando uma magia ou característica de Bruxo, ignora Resistência a dano Ígneo (a menos que a criatura também tenha Resistência ou Imunidade a dano Necrótico) e trata Vulnerabilidade a dano Necrótico como Vulnerabilidade a ambos os tipos.',
  },
  {
    id: 'dndu-voz-do-alem',
    name: 'Voz do Além (D&DU)',
    summary:
      'Quando você causa dano Trovejante a uma criatura usando uma magia ou característica de Bruxo, ignora Resistência a dano Trovejante (a menos que a criatura também tenha Resistência ou Imunidade a dano Psíquico) e trata Vulnerabilidade a dano Psíquico como Vulnerabilidade a ambos os tipos.',
  },
  {
    id: 'dndu-luz-acolhedora',
    name: 'Luz Acolhedora (D&DU)',
    summary:
      'Quando você causa dano Radiante a uma criatura usando uma magia ou característica de Bruxo, pode forçá-la a fazer uma salvaguarda de Sabedoria. Em falha, fica Enfeitiçada por você até o final do seu próximo turno, considerando-o um conhecido amigável. Recupera o uso ao completar um Descanso Longo.',
  },
  {
    id: 'dndu-sussurro-vento-atroz',
    name: 'Sussurro do Vento Atroz (D&DU)',
    summary:
      'Quando você causa dano Trovejante a uma criatura usando uma magia ou característica de Bruxo, pode forçá-la a fazer uma salvaguarda de Sabedoria. Em falha, fica Amedrontada por você até o final do seu próximo turno. Recupera o uso ao completar um Descanso Longo.',
  },
  {
    id: 'dndu-relampago-definhante',
    name: 'Relâmpago Definhante (D&DU)',
    summary:
      'Quando você causa dano Elétrico a uma criatura usando uma magia ou característica de Bruxo, pode forçá-la a fazer uma salvaguarda de Constituição. Em falha, o máximo de PV dela é reduzido por 1 minuto no valor do dano Elétrico sofrido (efeitos que removem doenças restauram o máximo antes). Recupera o uso ao completar um Descanso Longo.',
  },
  {
    id: 'dndu-embaixador-profundezas',
    name: 'Embaixador das Profundezas (D&DU)',
    req: 'Nível 5',
    summary:
      'Você pode gastar um espaço de magia de Bruxo para conjurar Mergulhar (dive — D&DU). Enquanto a magia afetar um alvo, ele também possui Visão no Escuro de 36 m.',
  },
  {
    id: 'dndu-errante-deserto',
    name: 'Errante do Deserto (D&DU)',
    req: 'Nível 5',
    summary:
      'Você está adaptado tanto a climas quentes quanto a climas frios e não precisa beber água para sobreviver.',
  },
  {
    id: 'dndu-caminhante-chamas',
    name: 'Caminhante das Chamas (D&DU)',
    req: 'Nível 5',
    summary:
      'Você e seu equipamento são imunes ao dano de fogo não mágico e você pode respirar cinzas, fumaça e a magia Névoa Fétida sem efeitos negativos (não impede dano de armadilhas ou criaturas, como sopro de dragão vermelho).',
  },
  {
    id: 'dndu-ausencia-peso',
    name: 'Ausência de Peso (D&DU)',
    req: 'Nível 5',
    summary:
      'Você pode conjurar Queda Suave tendo apenas a si mesmo como alvo, à vontade, sem gastar espaço de magia nem componentes.',
  },
  {
    id: 'dndu-nascido-tumulo',
    name: 'Nascido do Túmulo (D&DU)',
    req: 'Nível 7',
    summary:
      'Enquanto estiver enterrado, escavando na terra ou selado no subsolo, você não precisa comer, beber nem respirar.',
  },
  {
    id: 'dndu-vinganca-explosiva',
    name: 'Vingança Explosiva (D&DU)',
    req: 'Nível 7, Pacto da Corrente, Bola de Fogo como magia de Bruxo',
    summary:
      'Quando outra criatura reduz seu familiar a 0 PV, pode usar sua Reação para conjurar Bola de Fogo usando um espaço de Bruxo centrada no local do familiar (mesmo fora do alcance/visão). Após isso, ganha 1 nível de Exaustão e não pode conjurar magias de 1º círculo+ no próximo turno. 1× por Descanso Longo.',
  },
  {
    id: 'dndu-sopro-bahamut',
    name: 'Sopro de Bahamut (D&DU)',
    req: 'Nível 9, Patrono Dragão (Metálico)',
    summary:
      'Como uma ação, gasta um espaço de Bruxo para exalar um sopro secundário em cone de 9 m (requer Concentração, usa sua CD de magia): Latão (Con ou Inconsciente por 1 min; PV ≥ 4×nível passa automático); Bronze (For ou empurrado 18 m); Cobre (Con ou lentidão/sem Reação/1 ataque/ação ou Ação Bônus por 1 min); Ouro (For ou Desvantagem em ataques/testes/salvaguardas de Força por 1 min); Prata (Con ou Paralisado até fim do próximo turno; PV ≥ 3×nível passa automático).',
  },
  {
    id: 'dndu-barganha-tiamat',
    name: 'Barganha de Tiamat (D&DU)',
    req: 'Nível 9, Patrono Dragão (Cromático)',
    summary:
      'Ao usar Sopro do Verme, pode escolher o formato e tipo de dano de qualquer dragão cromático da lista. Ao completar um Descanso Longo, pode mudar o tipo de dano ao qual Essência Dracônica concede Resistência (Ácido, Gélido, Ígneo, Elétrico ou Venenoso).',
  },
  {
    id: 'dndu-halito-igneo',
    name: 'Hálito Ígneo (D&DU)',
    req: 'Nível 12, Mãos Flamejantes como magia de Bruxo',
    summary:
      'Você pode conjurar Mãos Flamejantes como Ação Bônus, exigindo apenas componentes Verbais. Recupera o uso ao completar um Descanso Longo.',
  },
  {
    id: 'dndu-abrir-portal-abaixo',
    name: 'Abrir o Portal Abaixo (D&DU)',
    req: 'Nível 12, Patrono temático de Água ou talento Hidromante',
    summary:
      'Você pode gastar um espaço de magia de Bruxo para conjurar Lagoa Sombria (dark lagoon — D&DU) exigindo apenas componentes Somáticos. 1× por Descanso Longo.',
  },
  {
    id: 'dndu-crescimento-tentaculo',
    name: 'Crescimento de Tentáculo (D&DU)',
    req: 'Nível 12, Patrono Insondável ou Grande Antigo',
    summary:
      'Você desenvolve um braço flexível adicional (tentáculo) com alcance de 3 m. Armas corpo a corpo empunhadas apenas por ele ganham +1,5 m de alcance (não pode usar escudos). Tem Vantagem em testes para agarrar com ele. Se cortado ou destruído, regenera após um Descanso Longo. Pode escolher esta invocação várias vezes.',
  },
  {
    id: 'dndu-dadiva-entes',
    name: 'Dádiva dos Entes (D&DU)',
    req: 'Nível 15, Patrono Arquifada ou temático de Plantas',
    summary:
      'Você pode gastar o uso de 8º círculo do seu Arcano Místico para conjurar Animar Árvore (animate tree — D&DU).',
  },
  {
    id: 'dndu-sangue-infernal',
    name: 'Sangue Infernal (D&DU)',
    req: 'Nível 15, Patrono Corruptor ou talento Piromante',
    summary:
      'Você está sempre sob uma versão menor de Escudo de Fogo (quente) que causa apenas 1d6 de dano. Pode gastar um espaço de Bruxo para conjurar Escudo de Fogo (apenas quente) em si mesmo como Ação Bônus, elevando o dano para 2d8 + 1d6 de dano Ígneo pela duração normal.',
  },
  {
    id: 'dndu-perdido-cosmos',
    name: 'Perdido no Cosmos (D&DU)',
    req: 'Nível 15',
    summary:
      'Você pode conjurar Dificultar Detecção usando um espaço de Bruxo sem componentes, apenas tendo a si mesmo como alvo.',
  },
  {
    id: 'dndu-puxao-escuridao',
    name: 'Puxão da Escuridão (D&DU)',
    req: 'Nível 15, Patrono Insondável, truque Rajada Mística',
    summary:
      'Quando você atinge uma criatura com Rajada Mística mais de uma vez em um turno, pode forçá-la a fazer uma salvaguarda de Força. Em falha, ela fica Caída ou é puxada até 3 m em sua direção (à sua escolha).',
  },
  {
    id: 'dndu-chamador-ondas',
    name: 'Chamador das Ondas (D&DU)',
    req: 'Nível 15, Patrono temático de Água ou talento Hidromante',
    summary:
      'Você pode conjurar Controlar Água à vontade, sem gastar espaço de magia e exigindo apenas componentes Verbais.',
  },
  {
    id: 'dndu-entregar-terra',
    name: 'Entregar à Terra (D&DU)',
    req: 'Nível 18, Patrono temático de Terra ou Túmulo',
    summary:
      'Você pode gastar o uso de 9º círculo do seu Arcano Místico para conjurar Subjugo Telúrico (earth whelm — D&DU).',
  },
  {
    id: 'dndu-forma-nevoa',
    name: 'Forma de Névoa (D&DU)',
    req: 'Nível 18, Patrono temático de Água',
    summary:
      'Você pode gastar o uso de 9º círculo do seu Arcano Místico para conjurar Ordenação da Névoa (ordainment of mist — D&DU).',
  },
  {
    id: 'dndu-forma-magma',
    name: 'Forma de Magma (D&DU)',
    req: 'Nível 18, Patrono temático de Fogo',
    summary:
      'Você pode gastar o uso de 9º círculo do seu Arcano Místico para conjurar Ordenação da Lava (ordainment of lava — D&DU).',
  },
  {
    id: 'dndu-forma-aco',
    name: 'Forma de Aço (D&DU)',
    req: 'Nível 18, Patrono temático de Tecnologia ou Armas',
    summary:
      'Você pode gastar o uso de 9º círculo do seu Arcano Místico para conjurar Ordenação do Metal (ordainment of metal — D&DU).',
  },
  {
    id: 'dndu-pares-patrono',
    name: 'Pares do Patrono (D&DU)',
    req: 'Nível 18, Patrono Arquifada ou temático Elemental',
    summary:
      'Você pode gastar o uso de 9º círculo do seu Arcano Místico para conjurar Invocar Espírito Primordial (summon primal spirit — D&DU).',
  },
  {
    id: 'dndu-domar-vento',
    name: 'Domar o Vento (D&DU)',
    req: 'Nível 18, Patrono temático de Ar ou Tempestade',
    summary:
      'Você pode gastar o uso de 9º círculo do seu Arcano Místico para conjurar Despertar do Vento (wind wake — D&DU).',
  },
  {
    id: 'dndu-diluvio-milenar',
    name: 'Dilúvio Milenar (D&DU)',
    req: 'Nível 18, Patrono temático de Água',
    summary:
      'Você pode gastar o uso de 9º círculo do seu Arcano Místico para conjurar Grande Dilúvio (grand flood — D&DU).',
  },
  {
    id: 'dndu-arauto-vulcanico',
    name: 'Arauto Vulcânico (D&DU)',
    req: 'Nível 18, Patrono temático de Fogo',
    summary:
      'Você pode gastar o uso de 9º círculo do seu Arcano Místico para conjurar Caldeira (caldera — D&DU).',
  },
];
