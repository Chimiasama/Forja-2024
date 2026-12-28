import { useEffect, useRef } from 'react';
import { getForjaNative } from '../utils/nativeBridge';

type BackHandler = () => boolean | void;

interface StackEntry {
  id: symbol;
  handler: BackHandler;
}

const backStack: StackEntry[] = [];
let initialized = false;
let fallbackHandler: (() => void) | null = null;
let guardPushed = false;

function dispatchBack(): boolean {
  // Fecha primeiro o overlay/modal mais recente (pilha LIFO)
  for (let i = backStack.length - 1; i >= 0; i -= 1) {
    const entry = backStack[i];
    const result = entry.handler();
    if (result !== false) {
      return true;
    }
  }
  if (fallbackHandler) {
    fallbackHandler();
    return true;
  }
  return false;
}

function pushHistoryGuard() {
  if (typeof window === 'undefined' || typeof window.history?.pushState !== 'function') return;
  try {
    window.history.pushState({ forjaGuard: true }, '', window.location.href);
    guardPushed = true;
  } catch {
    // ignora em ambientes restritos
  }
}

function ensureGlobalBackListeners() {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;

  // Ponte direta chamada pelo Android MainActivity (OnBackPressedCallback)
  window.__forjaHandleBack = () => {
    return dispatchBack();
  };

  // Fallback para PWA / navegadores móveis / Capacitor App plugin
  pushHistoryGuard();
  window.addEventListener('popstate', () => {
    guardPushed = false;
    dispatchBack();
    pushHistoryGuard();
  });

  const capApp = (
    window as unknown as {
      Capacitor?: {
        Plugins?: {
          App?: {
            addListener?: (event: string, cb: () => void) => void;
          };
        };
      };
    }
  ).Capacitor?.Plugins?.App;

  if (typeof capApp?.addListener === 'function') {
    try {
      capApp.addListener('backButton', () => {
        dispatchBack();
      });
    } catch {
      // ignora se plugin não estiver registrado
    }
  }

  // Garante guarda ativa após primeira interação em navegadores móveis
  window.addEventListener(
    'pointerdown',
    () => {
      if (!guardPushed) pushHistoryGuard();
    },
    { passive: true }
  );
}

/**
 * Registra um manipulador temporário (LIFO) para fechar modais/lightboxes/painéis
 * quando o usuário aperta o botão Voltar do celular.
 */
export function useBackHandler(active: boolean, onBack: BackHandler) {
  const ref = useRef(onBack);
  ref.current = onBack;

  useEffect(() => {
    if (!active) return;
    ensureGlobalBackListeners();
    const id = Symbol('back-handler');
    backStack.push({ id, handler: () => ref.current() });
    return () => {
      const idx = backStack.findIndex((e) => e.id === id);
      if (idx >= 0) backStack.splice(idx, 1);
    };
  }, [active]);
}

/**
 * Registra o comportamento de fallback (navegação entre abas/telas e confirmação de saída).
 */
export function useBackFallback(onBack: () => void) {
  const ref = useRef(onBack);
  ref.current = onBack;

  useEffect(() => {
    ensureGlobalBackListeners();
    fallbackHandler = () => ref.current();
    return () => {
      fallbackHandler = null;
    };
  }, []);
}

export function canNativeExitApp(): boolean {
  const native = getForjaNative();
  if (typeof native?.exitApp === 'function') return true;
  const capApp = (
    window as unknown as {
      Capacitor?: { Plugins?: { App?: { exitApp?: () => void } } };
    }
  ).Capacitor?.Plugins?.App;
  return typeof capApp?.exitApp === 'function';
}

export function exitAppNative(): boolean {
  const native = getForjaNative();
  if (typeof native?.exitApp === 'function') {
    native.exitApp();
    return true;
  }
  const capApp = (
    window as unknown as {
      Capacitor?: { Plugins?: { App?: { exitApp?: () => void } } };
    }
  ).Capacitor?.Plugins?.App;
  if (typeof capApp?.exitApp === 'function') {
    capApp.exitApp();
    return true;
  }
  return false;
}
