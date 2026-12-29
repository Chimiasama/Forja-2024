import { ValidationIssue } from '../types/dnd2024';

const EXACT_CHOICE_ISSUE_IDS = new Set([
  'class-skills',
  'species-skills',
  'languages',
  'expertise',
  'cantrips',
  'spells-missing',
  'spells-over',
]);

/**
 * Identifica pendências de escolha que podem ser resolvidas diretamente via
 * janela seletora (subclasse, talento/ASI, sub-escolhas de talento, perícias,
 * idiomas, especialização, truques e magias preparadas).
 */
export function isLevelUpChoiceIssue(issueId: string): boolean {
  if (EXACT_CHOICE_ISSUE_IDS.has(issueId)) return true;
  if (issueId.startsWith('subclass-')) return true;
  if (issueId.startsWith('feature-choice-')) return true;
  if (issueId.startsWith('feat-') && !issueId.startsWith('feat-prereq-')) return true;
  return false;
}

/**
 * Retorna apenas as pendências acionáveis em sequência após subir de nível
 * ou ao clicar em "Resolver agora" no aviso do topo da ficha.
 */
export function getActionableChoiceIssues(issues: ValidationIssue[]): ValidationIssue[] {
  return issues.filter(
    (issue) => issue.severity === 'pendente' && isLevelUpChoiceIssue(issue.id)
  );
}
