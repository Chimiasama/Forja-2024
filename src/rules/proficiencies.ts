import { Feat, SkillKey } from '../types/dnd2024';

export type ToolCategory = 'Ferramenta de Artesão' | 'Instrumento Musical' | 'Outra Ferramenta';

export interface ToolOption {
  name: string;
  category: ToolCategory;
}

/**
 * Catálogo oficial de Ferramentas e Instrumentos Musicais (D&D 2024, Cap. 6, pp. 220–221).
 */
export const ARTISAN_TOOLS: ToolOption[] = [
  { name: 'Ferramentas de Carpinteiro', category: 'Ferramenta de Artesão' },
  { name: 'Ferramentas de Cartógrafo', category: 'Ferramenta de Artesão' },
  { name: 'Ferramentas de Coureiro', category: 'Ferramenta de Artesão' },
  { name: 'Ferramentas de Entalhador', category: 'Ferramenta de Artesão' },
  { name: 'Ferramentas de Ferreiro', category: 'Ferramenta de Artesão' },
  { name: 'Ferramentas de Funileiro', category: 'Ferramenta de Artesão' },
  { name: 'Ferramentas de Joalheiro', category: 'Ferramenta de Artesão' },
  { name: 'Ferramentas de Oleiro', category: 'Ferramenta de Artesão' },
  { name: 'Ferramentas de Pedreiro', category: 'Ferramenta de Artesão' },
  { name: 'Ferramentas de Sapateiro', category: 'Ferramenta de Artesão' },
  { name: 'Ferramentas de Tecelão', category: 'Ferramenta de Artesão' },
  { name: 'Ferramentas de Vidreiro', category: 'Ferramenta de Artesão' },
  { name: 'Suprimentos de Alquimista', category: 'Ferramenta de Artesão' },
  { name: 'Suprimentos de Calígrafo', category: 'Ferramenta de Artesão' },
  { name: 'Suprimentos de Cervejeiro', category: 'Ferramenta de Artesão' },
  { name: 'Suprimentos de Pintor', category: 'Ferramenta de Artesão' },
  { name: 'Utensílios de Cozinheiro', category: 'Ferramenta de Artesão' },
];

export const MUSICAL_INSTRUMENTS: ToolOption[] = [
  { name: 'Alaúde', category: 'Instrumento Musical' },
  { name: 'Flauta', category: 'Instrumento Musical' },
  { name: 'Flauta de Pan', category: 'Instrumento Musical' },
  { name: 'Gaita de Foles', category: 'Instrumento Musical' },
  { name: 'Lira', category: 'Instrumento Musical' },
  { name: 'Oboé', category: 'Instrumento Musical' },
  { name: 'Tambor', category: 'Instrumento Musical' },
  { name: 'Trombeta', category: 'Instrumento Musical' },
  { name: 'Violino', category: 'Instrumento Musical' },
  { name: 'Xilofone', category: 'Instrumento Musical' },
];

export const OTHER_TOOLS: ToolOption[] = [
  { name: 'Ferramentas de Ladrão', category: 'Outra Ferramenta' },
  { name: 'Ferramentas de Navegador', category: 'Outra Ferramenta' },
  { name: 'Kit de Disfarce', category: 'Outra Ferramenta' },
  { name: 'Kit de Falsificação', category: 'Outra Ferramenta' },
  { name: 'Kit de Herbalismo', category: 'Outra Ferramenta' },
  { name: 'Kit de Jogos', category: 'Outra Ferramenta' },
  { name: 'Kit de Veneno', category: 'Outra Ferramenta' },
];

export const ALL_TOOLS: ToolOption[] = [
  ...ARTISAN_TOOLS,
  ...MUSICAL_INSTRUMENTS,
  ...OTHER_TOOLS,
];

export type FeatGrantMode =
  | 'skill_or_tool'
  | 'artisan_tool'
  | 'instrument'
  | 'skill_and_expertise'
  | 'skill_or_upgrade_expertise'
  | 'all_skills_and_expertise';

export interface FeatGrantSpec {
  mode?: FeatGrantMode;
  count?: number;
  skillCount?: number;
  expertiseCount?: number;
  allowedSkills?: SkillKey[];
  fixedTools?: string[];
  grantsAllSkills?: boolean;
  label?: string;
}

const FEAT_GRANT_SPECS: Record<string, FeatGrantSpec> = {
  habilidoso: {
    mode: 'skill_or_tool',
    count: 3,
    label: '3 perícias ou ferramentas',
  },
  artifista: {
    mode: 'artisan_tool',
    count: 3,
    label: '3 Ferramentas de Artesão',
  },
  musico: {
    mode: 'instrument',
    count: 3,
    label: '3 Instrumentos Musicais',
  },
  'especialista-em-pericia': {
    mode: 'skill_and_expertise',
    skillCount: 1,
    expertiseCount: 1,
    label: '1 perícia + 1 Especialização',
  },
  analitico: {
    mode: 'skill_or_upgrade_expertise',
    count: 1,
    allowedSkills: ['insight', 'investigation', 'perception'],
    label: '1 perícia (ou Especialização): Intuição, Investigação ou Percepção',
  },
  'mente-agucada': {
    mode: 'skill_or_upgrade_expertise',
    count: 1,
    allowedSkills: ['arcana', 'history', 'investigation', 'nature', 'religion'],
    label: '1 perícia (ou Especialização): conhecimento',
  },
  'dadiva-da-proficiencia-em-pericia': {
    mode: 'all_skills_and_expertise',
    grantsAllSkills: true,
    expertiseCount: 1,
    label: 'Todas as 18 perícias + 1 Especialização',
  },
  chef: {
    fixedTools: ['Utensílios de Cozinheiro'],
  },
  envenenador: {
    fixedTools: ['Kit de Veneno'],
  },
  'tce-iniciado-artifice': {
    mode: 'artisan_tool',
    count: 1,
    label: '1 Ferramenta de Artesão',
  },
  'xge-prodigio': {
    mode: 'skill_and_expertise',
    skillCount: 1,
    expertiseCount: 1,
    label: '1 perícia + 1 Especialização (Prodígio)',
  },
  'fr25-recruta-dragao-purpura': {
    mode: 'skill_or_tool',
    count: 1,
    label: '1 perícia ou ferramenta (Dragão Púrpura)',
  },
  'fr25-dadiva-terror': {
    mode: 'skill_or_upgrade_expertise',
    count: 1,
    allowedSkills: ['intimidation'],
    label: 'Intimidação (ou Especialização)',
  },
};

export function getFeatGrantSpec(featId?: string): FeatGrantSpec | null {
  if (!featId) return null;
  return FEAT_GRANT_SPECS[featId] ?? null;
}

export function featRequiresInteractiveGrant(featId?: string): boolean {
  const spec = getFeatGrantSpec(featId);
  return Boolean(spec?.mode);
}

export function getFeatGrantProgress(
  feat: Feat | undefined,
  sel: {
    chosenSkills?: SkillKey[];
    chosenTools?: string[];
    chosenExpertiseSkills?: SkillKey[];
  }
): { done: number; total: number; complete: boolean; label: string } | null {
  if (!feat) return null;
  const spec = getFeatGrantSpec(feat.id);
  if (!spec || !spec.mode) return null;

  const skillsCount = sel.chosenSkills?.length ?? 0;
  const toolsCount = sel.chosenTools?.length ?? 0;
  const expCount = sel.chosenExpertiseSkills?.length ?? 0;

  switch (spec.mode) {
    case 'skill_or_tool': {
      const total = spec.count ?? 3;
      const done = skillsCount + toolsCount;
      return { done, total, complete: done >= total, label: spec.label ?? `${total} perícias/ferramentas` };
    }
    case 'artisan_tool': {
      const total = spec.count ?? 3;
      return { done: toolsCount, total, complete: toolsCount >= total, label: spec.label ?? `${total} Ferramentas de Artesão` };
    }
    case 'instrument': {
      const total = spec.count ?? 3;
      return { done: toolsCount, total, complete: toolsCount >= total, label: spec.label ?? `${total} Instrumentos Musicais` };
    }
    case 'skill_and_expertise': {
      const needSk = spec.skillCount ?? 1;
      const needExp = spec.expertiseCount ?? 1;
      const done = Math.min(skillsCount, needSk) + Math.min(expCount, needExp);
      const total = needSk + needExp;
      return { done, total, complete: skillsCount >= needSk && expCount >= needExp, label: spec.label ?? '1 perícia + 1 Especialização' };
    }
    case 'skill_or_upgrade_expertise': {
      const total = spec.count ?? 1;
      return { done: Math.min(skillsCount, total), total, complete: skillsCount >= total, label: spec.label ?? '1 perícia (ou Especialização)' };
    }
    case 'all_skills_and_expertise': {
      const total = spec.expertiseCount ?? 1;
      return { done: Math.min(expCount, total), total, complete: expCount >= total, label: spec.label ?? '1 Especialização' };
    }
  }
}

export function getToolCategory(name: string): ToolCategory | undefined {
  return ALL_TOOLS.find((t) => t.name === name)?.category;
}
