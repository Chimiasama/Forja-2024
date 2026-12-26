import { useState } from 'react';
import { Download } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        title="Instalar aplicativo no dispositivo"
        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632] cursor-pointer whitespace-nowrap"
      >
        <Download className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Instalar app</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632] cursor-pointer whitespace-nowrap"
        >
          <Download className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Instalar</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
            role="dialog"
            aria-modal="true"
            onClick={(e) => {
              if (e.target === e.currentTarget) setShowIOSGuide(false);
            }}
          >
            <div className="w-full max-w-sm rounded-xl bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#2B3342] p-5 space-y-3 shadow-2xl">
              <h3 className="text-sm font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                Instalar no iPhone / iPad
              </h3>
              <p className="text-xs leading-relaxed text-[#57534E] dark:text-[#CBD5E1]">
                1. Toque no botão <strong>Compartilhar</strong> na barra do Safari.
                <br />
                2. Selecione <strong>Adicionar à Tela de Início</strong> para uso offline.
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full py-2 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-semibold cursor-pointer"
              >
                Fechar
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div className="fixed bottom-20 left-4 lg:bottom-5 lg:left-5 z-40 no-print flex items-center gap-2 rounded-lg bg-[#2E2514] border border-[#B45309]/50 px-3 py-1.5 text-[11px] font-medium text-[#FCD34D] shadow-lg">
      <span className="h-2 w-2 rounded-full bg-[#FBBF24]" />
      Modo offline ativo
    </div>
  );
}
