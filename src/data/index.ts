import { SPECIES } from './species';
import { BACKGROUNDS } from './backgrounds';
import { CLASSES } from './classes';
import { FEATS } from './feats';
import { SPELLS } from './spells';
import { ARMORS, WEAPONS } from './equipment';
import { ALIGNMENTS, CONDITIONS, SKILLS, STANDARD_LANGUAGES } from './skills';

/**
 * Ponto único de entrada do compêndio D&D 2024.
 * Quando novos arquivos forem importados da pasta /doc, basta adicioná-los
 * nos respectivos módulos de src/data/ e todo o criador e a ficha atualizam automaticamente.
 */
export const COMPENDIUM = {
  species: SPECIES,
  backgrounds: BACKGROUNDS,
  classes: CLASSES,
  feats: FEATS,
  spells: SPELLS,
  weapons: WEAPONS,
  armors: ARMORS,
  skills: SKILLS,
  languages: STANDARD_LANGUAGES,
  alignments: ALIGNMENTS,
  conditions: CONDITIONS,
};

export interface CompendiumDocSection {
  file: string;
  title: string;
  targetModule: string;
  loadedCount: number;
  unitLabel: string;
  description: string;
  templateSnippet: string;
}

export const DOC_GUIDE_SECTIONS: CompendiumDocSection[] = [
  {
    file: 'doc/01_especies.md',
    title: 'Espécies & Linhagens',
    targetModule: 'src/data/species.ts',
    loadedCount: SPECIES.length,
    unitLabel: 'espécies base',
    description: 'Deslocamento, tamanho, visão no escuro, traços raciais, bônus de PV por nível e linhagens (ex.: Alto Elfo, Drow, Draconato).',
    templateSnippet: `## Nome da Espécie
- Tipo: Humanoide
- Tamanho: Médio ou Pequeno
- Deslocamento: 9 m (30 pés)
- Visão no Escuro: 18 m (opcional)
- Traços:
  - Nome do Traço: descrição objetiva
- Linhagens (se houver):
  - Nome da Linhagem: benefícios níveis 1, 3 e 5`,
  },
  {
    file: 'doc/02_antecedentes.md',
    title: 'Antecedentes',
    targetModule: 'src/data/backgrounds.ts',
    loadedCount: BACKGROUNDS.length,
    unitLabel: 'antecedentes base',
    description: 'Os 3 atributos elegíveis (+2/+1 ou +1/+1/+1), 2 perícias, proficiência em ferramenta, Talento de Origem e equipamento inicial.',
    templateSnippet: `## Nome do Antecedente
- Atributos: FOR, DES, CON (escolha 3)
- Talento de Origem: Nome do Talento
- Perícias: Atletismo, Intimidação
- Ferramenta: Conjunto de Jogos
- Equipamento Inicial: lista + PO`,
  },
  {
    file: 'doc/03_classes_subclasses.md',
    title: 'Classes & Subclasses',
    targetModule: 'src/data/classes.ts',
    loadedCount: CLASSES.length,
    unitLabel: 'classes base',
    description: 'Dado de Vida, salvaguardas, treinamentos, tabela de progressão 1–20, maestrias de arma, conjuração e subclasses (nível 3).',
    templateSnippet: `## Nome da Classe
- Dado de Vida: d10
- Atributo Principal: Força ou Destreza
- Salvaguardas: FOR, CON
- Perícias: escolha 2 entre (...)
- Conjuração: Nenhuma | Completa | Meia | Terço | Pacto
- Tabela 1–20 e Subclasses`,
  },
  {
    file: 'doc/04_talentos.md',
    title: 'Talentos',
    targetModule: 'src/data/feats.ts',
    loadedCount: FEATS.length,
    unitLabel: 'talentos base',
    description: 'Talentos de Origem, Gerais (nível 4+), Estilo de Luta e Dádivas Épicas (nível 19+), com pré-requisitos e bônus automatizados.',
    templateSnippet: `## Nome do Talento
- Categoria: Origem | Geral | Estilo de Luta | Dádiva Épica
- Pré-requisito: Nível 4+, FOR 13+ (ou nenhum)
- Aumento de Atributo: +1 em FOR (máx. 20)
- Benefícios: lista objetiva`,
  },
  {
    file: 'doc/05_magias.md',
    title: 'Magias',
    targetModule: 'src/data/spells.ts',
    loadedCount: SPELLS.length,
    unitLabel: 'magias base',
    description: 'Truques e círculos 1º a 9º, escola, tempo de conjuração, alcance, componentes, concentração, ritual, listas de classe e níveis superiores.',
    templateSnippet: `## Nome da Magia
- Círculo: 0 a 9 | Escola: Evocação
- Listas: Mago, Feiticeiro
- Conjuração: 1 Ação | Alcance: 36 m | Duração: Instantânea
- Componentes: V, S, M (...) | Concentração: Não | Ritual: Não
- Efeito e Em Círculos Superiores`,
  },
  {
    file: 'doc/06_equipamentos_maestrias.md',
    title: 'Equipamentos & Maestrias',
    targetModule: 'src/data/equipment.ts',
    loadedCount: WEAPONS.length + ARMORS.length,
    unitLabel: 'armas e armaduras',
    description: 'Armas com propriedades de Maestria 2024 (Afastar, Ágil, Atrapalhar, Derrubar, Lentificar, Mínimo, Trespassar, Vexar), armaduras e itens.',
    templateSnippet: `## Nome da Arma
- Categoria: Marcial Corpo a Corpo
- Dano: 1d8 Cortante
- Propriedades: Versátil (1d10)
- Maestria: Atrapalhar
- Peso: 1,5 kg | Custo: 15 PO`,
  },
];
