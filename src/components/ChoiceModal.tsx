import { useEffect, useMemo, useState } from 'react';
import { Check, Search, X } from 'lucide-react';

export interface ChoiceOptionItem {
  id: string;
  title: string;
  subtitle: string;
  metaRight?: string;
  description: string;
  bullets?: string[];
  extraLine?: string;
  eligible?: boolean;
  ineligibleReason?: string;
  group?: string;
}

interface ChoiceModalProps {
  open: boolean;
  title: string;
  subtitle?: string;
  items: ChoiceOptionItem[];
  selectedIds: string[];
  multiSelect?: boolean;
  maxSelect?: number;
  showEligibilityFilter?: boolean;
  readOnly?: boolean;
  readOnlyMessage?: string;
  onClose: () => void;
  onConfirm: (selectedIds: string[]) => void;
}

export function ChoiceModal({
  open,
  title,
  subtitle,
  items,
  selectedIds,
  multiSelect = false,
  maxSelect,
  showEligibilityFilter = false,
  readOnly = false,
  readOnlyMessage,
  onClose,
  onConfirm,
}: ChoiceModalProps) {
  const [query, setQuery] = useState('');
  const [onlyEligible, setOnlyEligible] = useState(false);
  const [draftIds, setDraftIds] = useState<string[]>(selectedIds);
  const [previewId, setPreviewId] = useState<string>(selectedIds[0] ?? items[0]?.id ?? '');

  useEffect(() => {
    if (open) {
      setQuery('');
      setOnlyEligible(false);
      setDraftIds(selectedIds);
      setPreviewId(selectedIds[0] ?? items[0]?.id ?? '');
    }
  }, [open, selectedIds, items]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((it) => {
      if (onlyEligible && it.eligible === false) return false;
      if (
        q &&
        !it.title.toLowerCase().includes(q) &&
        !it.subtitle.toLowerCase().includes(q) &&
        !it.description.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [items, query, onlyEligible]);

  const previewItem =
    filtered.find((it) => it.id === previewId) ??
    items.find((it) => it.id === previewId) ??
    filtered[0];

  if (!open) return null;

  const handleToggle = (id: string) => {
    setPreviewId(id);
    if (readOnly) return;
    if (!multiSelect) {
      setDraftIds([id]);
      return;
    }
    setDraftIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (maxSelect !== undefined && prev.length >= maxSelect) return prev;
      return [...prev, id];
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-4xl max-h-[85vh] bg-white dark:bg-[#161A22] border border-[#D8D3C8] dark:border-[#2B3342] rounded-xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E5E2DA] dark:border-[#262D3B] flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <h2 className="text-base font-bold text-[#1C1917] dark:text-[#F1F5F9] truncate">
              {title}
            </h2>
            {subtitle && (
              <p className="text-xs text-[#57534E] dark:text-[#94A3B8] mt-0.5 truncate">
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar seletor"
            className="p-1.5 rounded-lg text-[#57534E] dark:text-[#94A3B8] hover:bg-[#EFEDE7] dark:hover:bg-[#232A37] hover:text-[#1C1917] dark:hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Banner de consulta (nível bloqueado) */}
        {readOnly && (
          <div className="px-5 py-2.5 border-b border-[#E5E2DA] dark:border-[#262D3B] bg-[#FEF3C7]/70 dark:bg-[#2E2514] text-xs font-medium text-[#92400E] dark:text-[#FCD34D] shrink-0">
            {readOnlyMessage ?? 'Modo consulta: estas opções ainda não estão disponíveis no seu nível atual.'}
          </div>
        )}

        {/* Search & Filter Toolbar */}
        <div className="px-5 py-3 border-b border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] flex flex-wrap items-center gap-3 shrink-0">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-4 h-4 text-[#78716C] dark:text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filtrar por nome ou descrição..."
              className="w-full pl-9 pr-3 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] text-sm text-[#1C1917] dark:text-[#F1F5F9] focus:border-[#9B2C2C] dark:focus:border-[#DC4C46] focus:outline-none"
            />
          </div>

          {showEligibilityFilter && (
            <label className="inline-flex items-center gap-2 text-xs text-[#1C1917] dark:text-[#CBD5E1] cursor-pointer whitespace-nowrap">
              <input
                type="checkbox"
                checked={onlyEligible}
                onChange={(e) => setOnlyEligible(e.target.checked)}
                className="accent-[#9B2C2C]"
              />
              Apenas elegíveis
            </label>
          )}

          {multiSelect && maxSelect !== undefined && (
            <span className="font-mono text-xs text-[#57534E] dark:text-[#94A3B8] tabular-nums">
              {draftIds.length} / {maxSelect}
            </span>
          )}
        </div>

        {/* Split Master-Detail Body */}
        <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12">
          {/* Lista à esquerda */}
          <div className="md:col-span-6 border-b md:border-b-0 md:border-r border-[#E5E2DA] dark:border-[#262D3B] overflow-y-auto slim-scroll divide-y divide-[#EFEDE7] dark:divide-[#1F2632] max-h-[42vh] md:max-h-none">
            {filtered.length === 0 ? (
              <p className="p-8 text-center text-xs text-[#57534E] dark:text-[#94A3B8]">
                Nenhuma opção encontrada.
              </p>
            ) : (
              filtered.map((item) => {
                const isSelected = draftIds.includes(item.id);
                const isPreview = previewItem?.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleToggle(item.id)}
                    onDoubleClick={() => {
                      if (!readOnly && !multiSelect) {
                        onConfirm([item.id]);
                        onClose();
                      }
                    }}
                    className={`w-full px-4 py-3 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                      isPreview
                        ? 'bg-[#F9F0F0] dark:bg-[#2A191B]'
                        : 'hover:bg-[#FAF9F6] dark:hover:bg-[#1C212C]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-sm font-medium truncate ${
                            item.eligible === false
                              ? 'text-[#78716C] dark:text-[#64748B]'
                              : 'text-[#1C1917] dark:text-[#F1F5F9]'
                          }`}
                        >
                          {item.title}
                        </span>
                        {isSelected && (
                          <Check className="w-3.5 h-3.5 text-[#9B2C2C] dark:text-[#F87171] shrink-0" />
                        )}
                      </div>
                      <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8] truncate mt-0.5">
                        {item.subtitle}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] text-[#57534E] dark:text-[#94A3B8] shrink-0 tabular-nums">
                      {item.eligible === false && item.ineligibleReason
                        ? item.ineligibleReason
                        : item.metaRight ?? ''}
                    </span>
                  </button>
                );
              })
            )}
          </div>

          {/* Detalhe à direita */}
          <div className="md:col-span-6 p-5 overflow-y-auto slim-scroll bg-[#FCFBF9] dark:bg-[#13171E] space-y-4">
            {previewItem ? (
              <>
                <div className="border-b border-[#E5E2DA] dark:border-[#262D3B] pb-3">
                  <h3 className="font-display text-3xl font-bold text-[#1C1917] dark:text-[#F8FAFC] leading-tight">
                    {previewItem.title}
                  </h3>
                  <p className="text-xs text-[#57534E] dark:text-[#94A3B8] mt-1">
                    {previewItem.subtitle}
                    {previewItem.metaRight ? ` · ${previewItem.metaRight}` : ''}
                  </p>
                  {previewItem.eligible === false && previewItem.ineligibleReason && (
                    <p className="text-xs font-medium text-[#9A3412] dark:text-[#FBBF24] mt-2">
                      Pré-requisito não atendido: {previewItem.ineligibleReason}
                    </p>
                  )}
                </div>

                <p className="text-sm leading-relaxed text-[#1C1917] dark:text-[#CBD5E1]">
                  {previewItem.description}
                </p>

                {previewItem.bullets && previewItem.bullets.length > 0 && (
                  <ul className="space-y-2 text-xs leading-relaxed text-[#1C1917] dark:text-[#CBD5E1] pt-2 border-t border-[#EFEDE7] dark:border-[#232A37]">
                    {previewItem.bullets.map((b, idx) => (
                      <li key={idx}>— {b}</li>
                    ))}
                  </ul>
                )}

                {previewItem.extraLine && (
                  <p className="text-xs text-[#57534E] dark:text-[#94A3B8] pt-2 border-t border-[#EFEDE7] dark:border-[#232A37]">
                    {previewItem.extraLine}
                  </p>
                )}
              </>
            ) : (
              <p className="text-xs text-[#57534E] dark:text-[#94A3B8]">
                Selecione um item na lista para ver os detalhes.
              </p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] flex items-center justify-between gap-3 shrink-0">
          <span className="text-xs text-[#57534E] dark:text-[#94A3B8]">
            {filtered.length} {filtered.length === 1 ? 'opção' : 'opções'}
            {readOnly ? ' para consulta' : ' disponíveis'}
          </span>
          <div className="flex items-center gap-2">
            {readOnly ? (
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-[#1C1917] dark:bg-[#2B3342] text-white text-xs font-medium hover:bg-[#33302D] dark:hover:bg-[#3B4559] cursor-pointer"
              >
                Fechar consulta
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#EFEDE7] dark:hover:bg-[#1F2632] cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onConfirm(draftIds);
                    onClose();
                  }}
                  className="px-4 py-2 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-medium hover:bg-[#651717] dark:hover:bg-[#9E2824] cursor-pointer"
                >
                  Confirmar escolha
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
