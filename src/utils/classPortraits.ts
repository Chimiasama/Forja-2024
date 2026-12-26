import barbaro from '../assets/classes/barbaro.webp';
import bardo from '../assets/classes/bardo.webp';
import bruxo from '../assets/classes/bruxo.webp';
import clerigo from '../assets/classes/clerigo.webp';
import druida from '../assets/classes/druida.webp';
import feiticeiro from '../assets/classes/feiticeiro.webp';
import guardiao from '../assets/classes/guardiao.webp';
import guerreiro from '../assets/classes/guerreiro.webp';
import ladino from '../assets/classes/ladino.webp';

/**
 * Retratos editoriais das classes D&D 2024 (WebP otimizado ~28 KB cada).
 * Mago, Monge e Paladino serão adicionados no próximo lote.
 */
export const CLASS_PORTRAITS: Record<string, string | undefined> = {
  barbaro,
  bardo,
  bruxo,
  clerigo,
  druida,
  feiticeiro,
  guardiao,
  guerreiro,
  ladino,
};

export function getClassPortrait(classId: string | undefined): string | undefined {
  if (!classId) return undefined;
  return CLASS_PORTRAITS[classId];
}
