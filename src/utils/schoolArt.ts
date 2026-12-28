import abjuracao from '../assets/schools/abjuracao.webp';
import adivinhacao from '../assets/schools/adivinhacao.webp';
import encantamento from '../assets/schools/encantamento.webp';
import evocacao from '../assets/schools/evocacao.webp';
import ilusao from '../assets/schools/ilusao.webp';
import invocacao from '../assets/schools/invocacao.webp';
import necromancia from '../assets/schools/necromancia.webp';
import transmutacao from '../assets/schools/transmutacao.webp';

function normalizeSchoolKey(school: string): string {
  return school
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

/**
 * Emblemas ilustrados das 8 Escolas de Magia D&D 2024 (WebP otimizado, 512×512).
 */
export const SCHOOL_ART: Record<string, string> = {
  abjuracao,
  adivinhacao,
  encantamento,
  evocacao,
  ilusao,
  invocacao,
  conjuracao: invocacao,
  necromancia,
  transmutacao,
};

export function getSchoolArt(school: string | undefined): string | undefined {
  if (!school) return undefined;
  return SCHOOL_ART[normalizeSchoolKey(school)];
}

const jpegDataUrlCache = new Map<string, string>();

/**
 * Converte os emblemas WebP das escolas solicitadas em JPEG Data URL (via canvas)
 * para incorporação segura no jsPDF em qualquer navegador mobile/desktop.
 * Em ambientes sem DOM/canvas (ex.: testes Node), retorna mapa vazio.
 */
export async function loadSchoolArtDataUrls(
  schools: Iterable<string>
): Promise<Record<string, string>> {
  const result: Record<string, string> = {};
  if (typeof document === 'undefined' || typeof Image === 'undefined') {
    return result;
  }

  const uniqueKeys = new Set<string>();
  for (const s of schools) {
    const key = normalizeSchoolKey(s);
    if (key in SCHOOL_ART) uniqueKeys.add(key);
  }

  await Promise.all(
    Array.from(uniqueKeys).map(async (key) => {
      const cached = jpegDataUrlCache.get(key);
      if (cached) {
        result[key] = cached;
        return;
      }
      const src = SCHOOL_ART[key];
      try {
        const dataUrl = await new Promise<string>((resolve, reject) => {
          const img = new Image();
          let settled = false;
          const timer = window.setTimeout(() => {
            if (!settled) {
              settled = true;
              reject(new Error(`Timeout loading ${src}`));
            }
          }, 3000);
          if (/^https?:\/\//i.test(src) && !src.startsWith(window.location.origin)) {
            img.crossOrigin = 'anonymous';
          }
          img.onload = () => {
            if (settled) return;
            settled = true;
            window.clearTimeout(timer);
            try {
              const size = 384;
              const canvas = document.createElement('canvas');
              canvas.width = size;
              canvas.height = size;
              const ctx = canvas.getContext('2d');
              if (!ctx) {
                reject(new Error('Canvas context unavailable'));
                return;
              }
              ctx.drawImage(img, 0, 0, size, size);
              resolve(canvas.toDataURL('image/jpeg', 0.86));
            } catch (err) {
              reject(err);
            }
          };
          img.onerror = () => {
            if (settled) return;
            settled = true;
            window.clearTimeout(timer);
            reject(new Error(`Failed to load ${src}`));
          };
          img.src = src;
        });
        jpegDataUrlCache.set(key, dataUrl);
        result[key] = dataUrl;
      } catch {
        // Falha silenciosa: o verso da carta cai graciosamente no ornamento vetorial
      }
    })
  );

  return result;
}

export function getSchoolDataUrlFromMap(
  map: Record<string, string> | undefined,
  school: string | undefined
): string | undefined {
  if (!map || !school) return undefined;
  return map[normalizeSchoolKey(school)];
}
