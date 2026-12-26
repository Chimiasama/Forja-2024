/** Normaliza texto para busca sem diferenciar acentos ou maiúsculas/minúsculas. */
export function normalizeSearchText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

/** Verifica se a consulta aparece em qualquer um dos campos ou aliases informados. */
export function matchesSearch(
  query: string,
  ...fields: (string | string[] | undefined)[]
): boolean {
  const q = normalizeSearchText(query);
  if (!q) return true;
  for (const field of fields) {
    if (!field) continue;
    if (Array.isArray(field)) {
      if (field.some((entry) => normalizeSearchText(entry).includes(q))) return true;
    } else if (normalizeSearchText(field).includes(q)) {
      return true;
    }
  }
  return false;
}
