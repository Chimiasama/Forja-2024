export type TextScaleOption = 'normal' | 'large' | 'xlarge';

export interface AccessibilitySettings {
  textScale: TextScaleOption;
  highContrast: boolean;
  reduceMotion: boolean;
  easyRead: boolean;
  colorBlindSafe: boolean;
}

export const DEFAULT_A11Y: AccessibilitySettings = {
  textScale: 'normal',
  highContrast: false,
  reduceMotion: false,
  easyRead: false,
  colorBlindSafe: false,
};

export const A11Y_STORAGE_KEY = 'forja2024-a11y-v1';

export function loadAccessibilitySettings(): AccessibilitySettings {
  try {
    const raw = localStorage.getItem(A11Y_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_A11Y };
    const parsed = JSON.parse(raw) as Partial<AccessibilitySettings>;
    return {
      textScale:
        parsed.textScale === 'large' || parsed.textScale === 'xlarge'
          ? parsed.textScale
          : 'normal',
      highContrast: Boolean(parsed.highContrast),
      reduceMotion: Boolean(parsed.reduceMotion),
      easyRead: Boolean(parsed.easyRead),
      colorBlindSafe: Boolean(parsed.colorBlindSafe),
    };
  } catch {
    return { ...DEFAULT_A11Y };
  }
}

export function applyAccessibilitySettings(settings: AccessibilitySettings): void {
  if (typeof document === 'undefined') return;
  const html = document.documentElement;
  html.setAttribute('data-a11y-scale', settings.textScale);
  html.toggleAttribute('data-a11y-contrast', settings.highContrast);
  html.toggleAttribute('data-a11y-motion', settings.reduceMotion);
  html.toggleAttribute('data-a11y-read', settings.easyRead);
  html.toggleAttribute('data-a11y-cb', settings.colorBlindSafe);
}

export function saveAccessibilitySettings(settings: AccessibilitySettings): void {
  applyAccessibilitySettings(settings);
  try {
    localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // ignore storage quota errors
  }
}
