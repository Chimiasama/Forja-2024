import { useEffect, useState } from 'react';
import { Pencil, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useBackHandler } from '../hooks/useBackButton';

interface ImageLightboxProps {
  open: boolean;
  src?: string;
  title?: string;
  subtitle?: string;
  onClose: () => void;
  onEdit?: () => void;
}

export function ImageLightbox({
  open,
  src,
  title,
  subtitle,
  onClose,
  onEdit,
}: ImageLightboxProps) {
  const [zoomed, setZoomed] = useState(false);
  useBackHandler(open, onClose);

  useEffect(() => {
    if (!open) return;
    setZoomed(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open || !src) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-black/92 backdrop-blur-sm p-3 sm:p-6 no-print"
      role="dialog"
      aria-modal="true"
      aria-label={title ? `Visualização de ${title}` : 'Visualizar imagem'}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Topo */}
      <div className="w-full max-w-4xl flex items-center justify-between gap-3 mb-3 text-white">
        <div className="min-w-0">
          {title && (
            <h2 className="font-display text-xl sm:text-2xl font-bold truncate leading-tight">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="text-xs text-white/70 truncate">{subtitle}</p>
          )}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {onEdit && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onEdit();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-medium cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" />
              Ajustar / Trocar
            </button>
          )}
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            aria-label={zoomed ? 'Reduzir zoom' : 'Ampliar imagem'}
            className="p-2 rounded-lg bg-white/15 hover:bg-white/25 cursor-pointer"
          >
            {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar visualização"
            className="p-2 rounded-lg bg-white/15 hover:bg-white/25 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Área da imagem */}
      <div
        className={`flex-1 w-full max-w-4xl flex items-center justify-center overflow-auto slim-scroll rounded-xl ${
          zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
        }`}
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <img
          src={src}
          alt={title || 'Ilustração'}
          onClick={() => setZoomed((z) => !z)}
          className={`rounded-xl shadow-2xl select-none transition-transform duration-200 ${
            zoomed
              ? 'max-w-none w-[150%] sm:w-[130%] h-auto'
              : 'max-h-[78dvh] max-w-full object-contain'
          }`}
        />
      </div>
    </div>
  );
}
