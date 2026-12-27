/**
 * Retratos editoriais das subclasses (WebP otimizado, 600×800, 3:4).
 * À medida que cada lote de artes for gerado (após o reset da cota),
 * basta importar o arquivo em `src/assets/subclasses/` e registrar aqui.
 */
export const SUBCLASS_ART: Record<string, string | undefined> = {};

export function getSubclassArt(subclassId: string | undefined): string | undefined {
  if (!subclassId) return undefined;
  return SUBCLASS_ART[subclassId];
}
