import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Check,
  ImagePlus,
  Move,
  RotateCcw,
  Trash2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

interface PortraitCropModalProps {
  open: boolean;
  initialSrc?: string;
  characterName: string;
  onClose: () => void;
  onSave: (dataUrl: string) => void;
  onRemove?: () => void;
}

const CROP_W = 270;
const CROP_H = 360;
const EXPORT_W = 480;
const EXPORT_H = 640;

export function PortraitCropModal({
  open,
  initialSrc,
  characterName,
  onClose,
  onSave,
  onRemove,
}: PortraitCropModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  const [src, setSrc] = useState<string | null>(initialSrc ?? null);
  const [naturalSize, setNaturalSize] = useState<{ w: number; h: number } | null>(null);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const dragStartRef = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null);
  const pinchStartRef = useRef<{ dist: number; zoom: number } | null>(null);

  useEffect(() => {
    if (!open) return;
    setSrc(initialSrc ?? null);
    setZoom(1);
    setOffset({ x: 0, y: 0 });
    setNaturalSize(null);
    setErrorMsg(null);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, initialSrc, onClose]);

  const computeBaseScale = useCallback(
    (nat: { w: number; h: number }) => {
      // "cover": preenche todo o quadro 3:4 sem bordas vazias
      return Math.max(CROP_W / nat.w, CROP_H / nat.h);
    },
    []
  );

  const clampOffset = useCallback(
    (nextX: number, nextY: number, z: number, nat: { w: number; h: number } | null) => {
      if (!nat) return { x: nextX, y: nextY };
      const scale = computeBaseScale(nat) * z;
      const drawnW = nat.w * scale;
      const drawnH = nat.h * scale;
      const maxX = Math.max(0, (drawnW - CROP_W) / 2);
      const maxY = Math.max(0, (drawnH - CROP_H) / 2);
      return {
        x: Math.max(-maxX, Math.min(maxX, nextX)),
        y: Math.max(-maxY, Math.min(maxY, nextY)),
      };
    },
    [computeBaseScale]
  );

  const applyZoom = (nextZoom: number) => {
    const clampedZ = Math.max(1, Math.min(4, Math.round(nextZoom * 100) / 100));
    setZoom(clampedZ);
    setOffset((prev) => clampOffset(prev.x, prev.y, clampedZ, naturalSize));
  };

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Selecione um arquivo de imagem válido (JPG, PNG, WebP...).');
      return;
    }
    setErrorMsg(null);
    const reader = new FileReader();
    reader.onload = () => {
      setSrc(String(reader.result));
      setZoom(1);
      setOffset({ x: 0, y: 0 });
      setNaturalSize(null);
    };
    reader.onerror = () => {
      setErrorMsg('Não foi possível ler a imagem selecionada.');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!src || !naturalSize) return;
    if (e.pointerType === 'touch') return; // touch usa handlers dedicados para suportar pinça com 2 dedos
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY, ox: offset.x, oy: offset.y };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current || e.pointerType === 'touch') return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setOffset(clampOffset(dragStartRef.current.ox + dx, dragStartRef.current.oy + dy, zoom, naturalSize));
  };

  const handlePointerUp = () => {
    dragStartRef.current = null;
    setDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!src || !naturalSize) return;
    if (e.touches.length === 1) {
      const t = e.touches[0];
      setDragging(true);
      dragStartRef.current = { x: t.clientX, y: t.clientY, ox: offset.x, oy: offset.y };
      pinchStartRef.current = null;
    } else if (e.touches.length === 2) {
      const [a, b] = [e.touches[0], e.touches[1]];
      const dist = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
      pinchStartRef.current = { dist, zoom };
      dragStartRef.current = null;
      setDragging(true);
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!src || !naturalSize) return;
    if (e.touches.length === 1 && dragStartRef.current) {
      const t = e.touches[0];
      const dx = t.clientX - dragStartRef.current.x;
      const dy = t.clientY - dragStartRef.current.y;
      setOffset(clampOffset(dragStartRef.current.ox + dx, dragStartRef.current.oy + dy, zoom, naturalSize));
    } else if (e.touches.length === 2 && pinchStartRef.current) {
      const [a, b] = [e.touches[0], e.touches[1]];
      const dist = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
      const ratio = dist / Math.max(1, pinchStartRef.current.dist);
      applyZoom(pinchStartRef.current.zoom * ratio);
    }
  };

  const handleTouchEnd = () => {
    dragStartRef.current = null;
    pinchStartRef.current = null;
    setDragging(false);
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!src || !naturalSize) return;
    e.preventDefault();
    applyZoom(zoom - e.deltaY * 0.002);
  };

  const handleSave = () => {
    const img = imgRef.current;
    if (!img || !naturalSize) return;
    const canvas = document.createElement('canvas');
    canvas.width = EXPORT_W;
    canvas.height = EXPORT_H;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      setErrorMsg('Falha ao processar o recorte da imagem.');
      return;
    }

    ctx.fillStyle = '#0F1115';
    ctx.fillRect(0, 0, EXPORT_W, EXPORT_H);

    const ratio = EXPORT_W / CROP_W;
    const scale = computeBaseScale(naturalSize) * zoom * ratio;
    const drawnW = naturalSize.w * scale;
    const drawnH = naturalSize.h * scale;
    const drawX = (EXPORT_W - drawnW) / 2 + offset.x * ratio;
    const drawY = (EXPORT_H - drawnH) / 2 + offset.y * ratio;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, drawX, drawY, drawnW, drawnH);

    let dataUrl = canvas.toDataURL('image/webp', 0.82);
    if (!dataUrl.startsWith('data:image/webp')) {
      dataUrl = canvas.toDataURL('image/jpeg', 0.84);
    }
    onSave(dataUrl);
    onClose();
  };

  if (!open) return null;

  const baseScale = naturalSize ? computeBaseScale(naturalSize) : 1;
  const renderedW = naturalSize ? naturalSize.w * baseScale * zoom : CROP_W;
  const renderedH = naturalSize ? naturalSize.h * baseScale * zoom : CROP_H;

  return (
    <div
      className="fixed inset-0 z-[85] flex items-center justify-center p-3 bg-black/80 backdrop-blur-sm no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Retrato do personagem"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-white dark:bg-[#161A22] border border-[#D8D3C8] dark:border-[#2B3342] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92dvh]">
        <div className="px-4 py-3 border-b border-[#E5E2DA] dark:border-[#262D3B] flex items-center justify-between gap-2">
          <div className="min-w-0">
            <h2 className="font-display text-xl font-bold text-[#1C1917] dark:text-[#F8FAFC] truncate">
              Retrato — {characterName || 'Personagem'}
            </h2>
            <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
              Arraste com o dedo e faça pinça (ou use o controle) para ajustar.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="p-1.5 rounded-lg text-[#57534E] dark:text-[#94A3B8] hover:bg-[#EFEDE7] dark:hover:bg-[#232A37] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFilePick}
          className="hidden"
        />

        <div className="p-4 flex flex-col items-center gap-3 overflow-y-auto slim-scroll">
          {!src ? (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-[270px] h-[360px] rounded-xl border-2 border-dashed border-[#D6D1C7] dark:border-[#333C4F] bg-[#FAF9F6] dark:bg-[#12161D] hover:border-[#7F1D1D] dark:hover:border-[#DC4C46] flex flex-col items-center justify-center gap-3 text-center px-6 cursor-pointer transition-colors"
            >
              <ImagePlus className="w-10 h-10 text-[#7F1D1D] dark:text-[#F87171]" />
              <div className="space-y-1">
                <p className="text-sm font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                  Escolher imagem do dispositivo
                </p>
                <p className="text-xs text-[#57534E] dark:text-[#94A3B8]">
                  Qualquer tamanho — você recorta, aproxima e centraliza aqui. Salvo offline na ficha e no PDF.
                </p>
              </div>
            </button>
          ) : (
            <>
              <div
                ref={frameRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                onWheel={handleWheel}
                style={{ width: CROP_W, height: CROP_H, touchAction: 'none' }}
                className="relative rounded-xl overflow-hidden bg-[#0F1115] ring-2 ring-[#7F1D1D]/40 dark:ring-[#DC4C46]/50 select-none cursor-grab active:cursor-grabbing shadow-inner"
              >
                <img
                  ref={imgRef}
                  src={src}
                  alt="Prévia do retrato"
                  draggable={false}
                  onLoad={(e) => {
                    const el = e.currentTarget;
                    setNaturalSize({ w: el.naturalWidth, h: el.naturalHeight });
                  }}
                  style={{
                    width: renderedW,
                    height: renderedH,
                    left: '50%',
                    top: '50%',
                    transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px))`,
                  }}
                  className="absolute max-w-none max-h-none pointer-events-none"
                />

                {/* Grade sutil de enquadramento enquanto ajusta */}
                <div
                  className={`absolute inset-0 pointer-events-none transition-opacity duration-150 ${
                    dragging ? 'opacity-70' : 'opacity-25'
                  }`}
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(255,255,255,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.45) 1px, transparent 1px)',
                    backgroundSize: '33.333% 33.333%',
                  }}
                />

                <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/55 text-[10px] text-white/90 inline-flex items-center gap-1 pointer-events-none">
                  <Move className="w-3 h-3" />
                  {zoom.toFixed(1)}×
                </div>
              </div>

              {/* Controle suave de zoom */}
              <div className="w-[270px] flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => applyZoom(zoom - 0.15)}
                  aria-label="Diminuir zoom"
                  className="p-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#CBD5E1] cursor-pointer"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <input
                  type="range"
                  min={1}
                  max={4}
                  step={0.02}
                  value={zoom}
                  onChange={(e) => applyZoom(Number(e.target.value))}
                  aria-label="Zoom da imagem"
                  className="flex-1 accent-[#7F1D1D] dark:accent-[#DC4C46] cursor-pointer"
                />
                <button
                  type="button"
                  onClick={() => applyZoom(zoom + 0.15)}
                  aria-label="Aumentar zoom"
                  className="p-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#CBD5E1] cursor-pointer"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setZoom(1);
                    setOffset({ x: 0, y: 0 });
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs text-[#57534E] dark:text-[#CBD5E1] hover:bg-[#FAF9F6] dark:hover:bg-[#232A37] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Centralizar
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs text-[#57534E] dark:text-[#CBD5E1] hover:bg-[#FAF9F6] dark:hover:bg-[#232A37] cursor-pointer"
                >
                  <ImagePlus className="w-3.5 h-3.5" />
                  Trocar
                </button>
                {onRemove && initialSrc && (
                  <button
                    type="button"
                    onClick={() => {
                      onRemove();
                      onClose();
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#FECACA] dark:border-[#5C2428] text-xs text-[#991B1B] dark:text-[#FCA5A5] hover:bg-[#FEF2F2] dark:hover:bg-[#2A1518] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Remover
                  </button>
                )}
              </div>
            </>
          )}

          {errorMsg && (
            <p className="text-xs text-[#991B1B] dark:text-[#FCA5A5] text-center">{errorMsg}</p>
          )}
        </div>

        <div className="px-4 py-3 border-t border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium text-[#57534E] dark:text-[#CBD5E1] cursor-pointer"
          >
            Cancelar
          </button>
          <button
            type="button"
            disabled={!src || !naturalSize}
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-semibold hover:bg-[#651717] dark:hover:bg-[#9E2824] disabled:opacity-40 cursor-pointer"
          >
            <Check className="w-3.5 h-3.5" />
            Salvar retrato
          </button>
        </div>
      </div>
    </div>
  );
}
