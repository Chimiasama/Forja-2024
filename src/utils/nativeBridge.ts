/**
 * Ponte nativa opcional injetada no APK Android (MainActivity.java via JavascriptInterface)
 * como `window.ForjaNative`. Em navegadores comuns/PWA, todas as funções degradam com segurança.
 */
export interface ForjaNativeBridge {
  saveFile?: (base64Data: string, filename: string, mimeType: string) => string;
  openFile?: (base64Data: string, filename: string, mimeType: string) => string;
  shareFile?: (base64Data: string, filename: string, mimeType: string) => string;
  exitApp?: () => void;
  isAndroidApp?: () => boolean;
}

declare global {
  interface Window {
    ForjaNative?: ForjaNativeBridge;
    __forjaHandleBack?: () => boolean;
  }
}

export function getForjaNative(): ForjaNativeBridge | null {
  if (typeof window === 'undefined') return null;
  const bridge = window.ForjaNative;
  if (!bridge || typeof bridge !== 'object') return null;
  return bridge;
}

export function hasNativeFileBridge(): boolean {
  const bridge = getForjaNative();
  return Boolean(bridge && typeof bridge.saveFile === 'function');
}

export function isAndroidWebView(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  return /\bwv\b/i.test(ua) || Boolean(getForjaNative());
}

export function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const commaIdx = result.indexOf(',');
      resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.onerror = () => reject(reader.error ?? new Error('Falha ao ler arquivo'));
    reader.readAsDataURL(blob);
  });
}

export function parseBridgeResult(raw: string | undefined): { ok: boolean; value: string } {
  if (!raw) return { ok: false, value: 'Resposta vazia da ponte nativa.' };
  if (raw.startsWith('ERROR:')) {
    return { ok: false, value: raw.slice('ERROR:'.length).trim() || 'Erro desconhecido.' };
  }
  return { ok: true, value: raw };
}
