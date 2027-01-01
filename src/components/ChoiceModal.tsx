import { ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, ChevronRight, Lock, Search, X } from 'lucide-react';
import { matchesSearch } from '../utils/search';
import { useBackHandler } from '../hooks/useBackButton';
import { SourceBadge } from './SourceBadge';

export interface ChoiceOptionItem {
  id: string;
  title: string;
  subtitle: string;
  /** Resumo curto exibido já na linha recolhida (antes de expandir os detalhes completos). */
  previewSummary?: string;
  source?: string;
  metaRight?: string;
  description: string;
  bullets?: string[];
  extraLine?: string;
  eligible?: boolean;
  ineligibleReason?: string;
  group?: string;
  searchTerms?: string[];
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
  /** Permite confirmar com seleção vazia para remover uma escolha salva em slots opcionais/removíveis. */
  allowClear?: boolean;
  /** Mantido por compatibilidade — detalhes agora expandem sempre inline no próprio item. */
  hidePreview?: boolean;
  readOnly?: boolean;
  readOnlyMessage?: string;
  /** Conteúdo interativo extra renderizado DENTRO do item expandido (ex.: escolha de atributos de ASI ou meio-talento). */
  renderExpandedContent?: (item: ChoiceOptionItem, isSelected: boolean) => ReactNode;
  /** Validação extra antes de liberar o botão Confirmar (ex.: exigir que os pontos de ASI estejam válidos). */
  canConfirm?: (selectedIds: string[]) => boolean;
  /** Permite recalcular elegibilidade dinamicamente a partir do rascunho atual (ex.: cadeias de Invocações). */
  resolveEligibility?: (
    item: ChoiceOptionItem,
    draftIds: string[]
  ) => { eligible: boolean; ineligibleReason?: string };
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
  allowClear = false,
  readOnly = false,
  readOnlyMessage,
  renderExpandedContent,
  canConfirm,
  resolveEligibility,
  onClose,
  onConfirm,
}: ChoiceModalProps) {
  const [query, setQuery] = useState('');
  // Por padrão, NÃO mostra opções inelegíveis quando o filtro de elegibilidade está ativo.
  const [showIneligible, setShowIneligible] = useState(false);
  const [groupFilter, setGroupFilter] = useState<string>('all');
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});
  const [draftIds, setDraftIds] = useState<string[]>([]);
  const [expandedId, setExpandedId] = useState<string>('');
  const wasOpenRef = useRef(false);
  useBackHandler(open, onClose);

  const ineligibleCount = useMemo(
    () => items.filter((it) => it.eligible === false).length,
    [items]
  );

  const availableGroups = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const it of items) {
      if (showEligibilityFilter && !showIneligible && it.eligible === false) continue;
      if (it.group && !seen.has(it.group)) {
        seen.add(it.group);
        list.push(it.group);
      }
    }
    return list;
  }, [items, showEligibilityFilter, showIneligible]);

  const hasGroups = availableGroups.length > 1;

  useEffect(() => {
    if (open && !wasOpenRef.current) {
      setQuery('');
      setShowIneligible(false);
      setGroupFilter('all');
      // Nunca inicializa rascunho com opção inelegível (evita ficar preso em escolha inválida)
      const eligibleSelected = selectedIds.filter((id) => {
        const it = items.find((x) => x.id === id);
        return it ? it.eligible !== false : false;
      });
      setDraftIds(eligibleSelected);
      setExpandedId(selectedIds[0] ?? '');
      // Por padrão expande apenas grupos com itens já selecionados ou o primeiro grupo visível
      const initialExpanded: Record<string, boolean> = {};
      const visibleGroups: string[] = [];
      for (const it of items) {
        if (showEligibilityFilter && it.eligible === false) continue;
        if (it.group && !visibleGroups.includes(it.group)) {
          visibleGroups.push(it.group);
        }
        if (it.group && selectedIds.includes(it.id)) {
          initialExpanded[it.group] = true;
        }
      }
      if (Object.keys(initialExpanded).length === 0 && visibleGroups.length > 0) {
        initialExpanded[visibleGroups[0]] = true;
      }
      setExpandedGroups(initialExpanded);
    }
    wasOpenRef.current = open;
  }, [open, selectedIds, items, showEligibilityFilter]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const filtered = useMemo(() => {
    return items.filter((it) => {
      if (showEligibilityFilter && !showIneligible && it.eligible === false) return false;
      if (groupFilter !== 'all' && it.group !== groupFilter) return false;
      if (
        !matchesSearch(
          query,
          it.title,
          it.subtitle,
          it.previewSummary,
          it.description,
          it.group,
          it.searchTerms
        )
      ) {
        return false;
      }
      return true;
    });
  }, [items, query, showEligibilityFilter, showIneligible, groupFilter]);

  const groupedList = useMemo(() => {
    if (!hasGroups) return null;
    const map = new Map<string, ChoiceOptionItem[]>();
    for (const it of filtered) {
      const g = it.group ?? 'Outros';
      const arr = map.get(g);
      if (arr) arr.push(it);
      else map.set(g, [it]);
    }
    return Array.from(map.entries()).map(([group, groupItems]) => ({
      group,
      items: groupItems,
    }));
  }, [hasGroups, filtered]);

  if (!open) return null;

  const getItemState = (item: ChoiceOptionItem, ids: string[] = draftIds) => {
    if (resolveEligibility) return resolveEligibility(item, ids);
    return { eligible: item.eligible !== false, ineligibleReason: item.ineligibleReason };
  };

  const isItemEligible = (item: ChoiceOptionItem, ids: string[] = draftIds) =>
    getItemState(item, ids).eligible;

  const safeDraftIds = draftIds.filter((id) => {
    const it = items.find((x) => x.id === id);
    if (!it) return false;
    return resolveEligibility ? it.eligible !== false : isItemEligible(it);
  });

  const isClearingSaved =
    allowClear && !multiSelect && safeDraftIds.length === 0 && selectedIds.length > 0;

  const confirmDisabled =
    readOnly ||
    (!multiSelect && safeDraftIds.length === 0 && !isClearingSaved) ||
    (!isClearingSaved && canConfirm ? !canConfirm(safeDraftIds) : false);

  const handleRowClick = (item: ChoiceOptionItem) => {
    const eligible = isItemEligible(item);
    const isCurrentlyExpanded = expandedId === item.id;

    // Se inelegível ou modo consulta: APENAS expande/recolhe para visualização, nunca seleciona.
    if (readOnly || !eligible) {
      setExpandedId(isCurrentlyExpanded ? '' : item.id);
      return;
    }

    if (!multiSelect) {
      // Seleção única:
      // - Tocar em um item já selecionado e expandido desseleciona e recolhe.
      // - Tocar em um item já selecionado mas recolhido apenas expande para leitura.
      // - Tocar em qualquer outro item troca a seleção imediatamente e expande.
      if (draftIds.includes(item.id)) {
        if (isCurrentlyExpanded) {
          setDraftIds([]);
          setExpandedId('');
        } else {
          setExpandedId(item.id);
        }
      } else {
        setExpandedId(item.id);
        setDraftIds([item.id]);
      }
      return;
    }

    // Multiseleção: tocar no cabeçalho expande/recolhe o texto inline para leitura.
    setExpandedId(isCurrentlyExpanded ? '' : item.id);
  };

  const handleToggleSelect = (item: ChoiceOptionItem) => {
    if (readOnly) return;
    if (!multiSelect) {
      if (!isItemEligible(item)) return;
      setDraftIds([item.id]);
      return;
    }
    setDraftIds((prev) => {
      if (prev.includes(item.id)) return prev.filter((x) => x !== item.id);
      if (!isItemEligible(item, prev)) return prev;
      if (maxSelect !== undefined && prev.length >= maxSelect) return prev;
      return [...prev, item.id];
    });
  };

  const handleConfirm = () => {
    if (confirmDisabled) return;
    onConfirm(safeDraftIds);
    onClose();
  };

  const renderItemRow = (item: ChoiceOptionItem) => {
    const itemState = getItemState(item, draftIds);
    const eligible = itemState.eligible;
    const displayReason = itemState.ineligibleReason ?? item.ineligibleReason;
    const isSelected = safeDraftIds.includes(item.id);
    const isExpanded = expandedId === item.id;
    const atMax = multiSelect && maxSelect !== undefined && safeDraftIds.length >= maxSelect && !isSelected;

    return (
      <div
        key={item.id}
        className={`transition-colors ${
          isSelected
            ? 'bg-[#FBF3F3] dark:bg-[#24181A]'
            : !eligible
              ? 'bg-[#FAF9F6]/60 dark:bg-[#13171F]/60'
              : 'bg-white dark:bg-[#161A22]'
        }`}
      >
        <div className="flex items-stretch">
          {multiSelect && !readOnly && (
            <button
              type="button"
              disabled={(!eligible && !isSelected) || atMax}
              onClick={() => handleToggleSelect(item)}
              aria-label={isSelected ? `Remover ${item.title}` : `Selecionar ${item.title}`}
              className={`pl-4 pr-2 flex items-center shrink-0 ${
                (!eligible && !isSelected) || atMax ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'
              }`}
            >
              <span
                className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                  isSelected
                    ? 'bg-[#7F1D1D] dark:bg-[#B8322E] border-[#7F1D1D] dark:border-[#B8322E] text-white'
                    : 'border-[#C8C2B5] dark:border-[#3A4356] bg-white dark:bg-[#1A1F29]'
                }`}
              >
                {isSelected && <Check className="w-3 h-3" />}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={() => handleRowClick(item)}
            aria-expanded={isExpanded}
            className={`flex-1 min-w-0 px-4 py-3 text-left flex items-center justify-between gap-3 cursor-pointer transition-colors ${
              multiSelect && !readOnly ? 'pl-1.5' : ''
            } ${
              isSelected
                ? 'hover:bg-[#F7EBEB] dark:hover:bg-[#2B1C1F]'
                : 'hover:bg-[#FAF9F6] dark:hover:bg-[#1C212C]'
            }`}
          >
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5">
                {isExpanded ? (
                  <ChevronDown className="w-3.5 h-3.5 shrink-0 text-[#7F1D1D] dark:text-[#F87171]" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5 shrink-0 text-[#78716C] dark:text-[#64748B]" />
                )}
                <span
                  className={`text-sm font-semibold leading-snug ${
                    !eligible
                      ? 'text-[#78716C] dark:text-[#64748B]'
                      : 'text-[#1C1917] dark:text-[#F1F5F9]'
                  }`}
                >
                  {item.title}
                </span>
                {item.source && <SourceBadge source={item.source} hideCore />}
                {isSelected && !multiSelect && (
                  <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-[#7F1D1D] dark:text-[#FCA5A5]">
                    <Check className="w-3 h-3" />
                    selecionado
                  </span>
                )}
                {!eligible && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#9A3412] dark:text-[#FBBF24]">
                    <Lock className="w-2.5 h-2.5" />
                    consulta
                  </span>
                )}
              </div>
              <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8] mt-0.5 pl-5 leading-snug">
                {item.subtitle}
              </p>
              {!isExpanded && item.previewSummary && (
                <p className="text-[11px] text-[#44403C] dark:text-[#CBD5E1] mt-1 pl-5 leading-snug line-clamp-2">
                  {item.previewSummary}
                </p>
              )}
            </div>
            <span
              className={`font-mono text-[11px] shrink-0 text-right tabular-nums max-w-[42%] truncate ${
                !eligible
                  ? 'text-[#9A3412] dark:text-[#FBBF24] font-medium'
                  : 'text-[#57534E] dark:text-[#94A3B8]'
              }`}
            >
              {!eligible && displayReason ? displayReason : item.metaRight ?? ''}
            </span>
          </button>
        </div>

        {/* Expansão inline dentro do próprio item */}
        {isExpanded && (
          <div className="px-5 pb-4 pt-2 ml-4 mr-3 mb-2 rounded-lg border border-[#E5E2DA] dark:border-[#2B3342] bg-[#FCFBF9] dark:bg-[#12161D] space-y-3">
            {!eligible && (
              <div className="px-3 py-2 rounded-md border border-[#F5D0A9] dark:border-[#5C3A16] bg-[#FFFBEB] dark:bg-[#2A1E10] text-xs font-medium text-[#9A3412] dark:text-[#FCD34D] flex items-start gap-2">
                <Lock className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>
                  Apenas visualização — você ainda não atende ao pré-requisito
                  {displayReason ? `: ${displayReason}.` : '.'}
                </span>
              </div>
            )}

            {item.source && (
              <div className="flex items-center gap-2 text-[11px] text-[#78716C] dark:text-[#94A3B8]">
                <SourceBadge source={item.source} />
                {item.metaRight && eligible && (
                  <span className="font-mono tabular-nums">· {item.metaRight}</span>
                )}
              </div>
            )}

            <p className="text-xs sm:text-sm leading-relaxed text-[#1C1917] dark:text-[#CBD5E1] whitespace-pre-line">
              {item.description}
            </p>

            {item.bullets && item.bullets.length > 0 && (
              <ul className="space-y-1.5 text-xs leading-relaxed text-[#1C1917] dark:text-[#CBD5E1] pt-2 border-t border-[#EFEDE7] dark:border-[#232A37]">
                {item.bullets.map((b, idx) => (
                  <li key={idx} className="whitespace-pre-line">
                    • {b}
                  </li>
                ))}
              </ul>
            )}

            {item.extraLine && (
              <p className="text-xs text-[#57534E] dark:text-[#94A3B8] pt-2 border-t border-[#EFEDE7] dark:border-[#232A37] whitespace-pre-line">
                {item.extraLine}
              </p>
            )}

            {eligible && renderExpandedContent && (
              <div className="pt-2.5 border-t border-[#EFEDE7] dark:border-[#232A37]">
                {renderExpandedContent(item, isSelected)}
              </div>
            )}

            {!readOnly && !multiSelect && eligible && isSelected && (
              <div className="pt-1 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setDraftIds([]);
                    setExpandedId('');
                  }}
                  className="px-3 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-xs font-medium text-[#7F1D1D] dark:text-[#FCA5A5] hover:bg-[#F9F0F0] dark:hover:bg-[#2A191B] cursor-pointer transition-colors"
                >
                  Remover seleção
                </button>
              </div>
            )}

            {!readOnly && multiSelect && eligible && (
              <div className="pt-1 flex justify-end">
                <button
                  type="button"
                  disabled={atMax}
                  onClick={() => handleToggleSelect(item)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    isSelected
                      ? 'border border-[#DCD7CD] dark:border-[#2B3342] text-[#7F1D1D] dark:text-[#FCA5A5] hover:bg-[#F9F0F0] dark:hover:bg-[#2A191B] cursor-pointer'
                      : atMax
                        ? 'bg-[#E5E2DA] dark:bg-[#232A37] text-[#78716C] cursor-not-allowed'
                        : 'bg-[#7F1D1D] dark:bg-[#B8322E] text-white hover:bg-[#651717] dark:hover:bg-[#9E2824] cursor-pointer'
                  }`}
                >
                  {isSelected ? 'Remover seleção' : 'Selecionar esta opção'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    );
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
      <div className="w-full max-w-2xl max-h-[88vh] bg-white dark:bg-[#161A22] border border-[#D8D3C8] dark:border-[#2B3342] rounded-xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E5E2DA] dark:border-[#262D3B] flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0 flex-1">
            <h2 className="text-base font-bold text-[#1C1917] dark:text-[#F1F5F9] leading-snug break-words">
              {title}
            </h2>
            {subtitle && (
              <p className="text-xs text-[#57534E] dark:text-[#94A3B8] mt-0.5 leading-snug break-words">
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
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filtrar por nome ou descrição..."
              className="w-full pl-9 pr-3 py-1.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] text-sm text-[#1C1917] dark:text-[#F1F5F9] focus:border-[#9B2C2C] dark:focus:border-[#DC4C46] focus:outline-none"
            />
          </div>

          {showEligibilityFilter && ineligibleCount > 0 && (
            <label className="inline-flex items-center gap-2 text-xs text-[#1C1917] dark:text-[#CBD5E1] cursor-pointer whitespace-nowrap select-none">
              <input
                type="checkbox"
                checked={showIneligible}
                onChange={(e) => setShowIneligible(e.target.checked)}
                className="accent-[#9B2C2C]"
              />
              Mostrar não elegíveis ({ineligibleCount}) — apenas consulta
            </label>
          )}

          {multiSelect && maxSelect !== undefined && (
            <span className="font-mono text-xs text-[#57534E] dark:text-[#94A3B8] tabular-nums">
              {safeDraftIds.length} / {maxSelect}
            </span>
          )}
        </div>

        {/* Barra de filtros por categoria/família quando houver grupos */}
        {hasGroups && (
          <div className="px-5 py-2 border-b border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
            <button
              type="button"
              onClick={() => setGroupFilter('all')}
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                groupFilter === 'all'
                  ? 'bg-[#7F1D1D] dark:bg-[#B8322E] text-white border-transparent'
                  : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#94A3B8] hover:text-[#1C1917] dark:hover:text-white'
              }`}
            >
              Todas
            </button>
            {availableGroups.map((g) => {
              const count = items.filter(
                (it) => it.group === g && (!showEligibilityFilter || showIneligible || it.eligible !== false)
              ).length;
              const active = groupFilter === g;
              return (
                <button
                  key={g}
                  type="button"
                  onClick={() => {
                    setGroupFilter(g);
                    setExpandedGroups((prev) => ({ ...prev, [g]: true }));
                  }}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                    active
                      ? 'bg-[#7F1D1D] dark:bg-[#B8322E] text-white border-transparent'
                      : 'border-[#DCD7CD] dark:border-[#2B3342] text-[#57534E] dark:text-[#94A3B8] hover:text-[#1C1917] dark:hover:text-white'
                  }`}
                >
                  {g} ({count})
                </button>
              );
            })}
          </div>
        )}

        {/* Lista única com expansão inline (sem caixa separada embaixo ou ao lado) */}
        <div className="flex-1 min-h-0 overflow-y-auto slim-scroll">
          {filtered.length === 0 ? (
            <p className="p-8 text-center text-xs text-[#57534E] dark:text-[#94A3B8]">
              Nenhuma opção elegível encontrada.
              {showEligibilityFilter && !showIneligible && ineligibleCount > 0 && (
                <span className="block mt-1">
                  Marque &ldquo;Mostrar não elegíveis&rdquo; acima se quiser apenas consultar as demais opções.
                </span>
              )}
            </p>
          ) : groupedList ? (
            <div className="divide-y divide-[#E5E2DA] dark:divide-[#262D3B]">
              {groupedList.map(({ group, items: groupItems }) => {
                const isOpen =
                  query.trim().length > 0 ||
                  groupFilter !== 'all' ||
                  Boolean(expandedGroups[group]);
                const selectedInGroup = groupItems.filter((it) => safeDraftIds.includes(it.id)).length;
                return (
                  <div key={group}>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedGroups((prev) => ({ ...prev, [group]: !prev[group] }))
                      }
                      className="w-full px-4 py-2.5 bg-[#FAF9F6] dark:bg-[#12161D] flex items-center justify-between gap-2 text-left text-xs font-semibold text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#EFEDE7] dark:hover:bg-[#1C212C] cursor-pointer sticky top-0 z-10"
                    >
                      <span className="flex items-center gap-1.5 min-w-0">
                        {isOpen ? (
                          <ChevronDown className="w-3.5 h-3.5 shrink-0 text-[#57534E]" />
                        ) : (
                          <ChevronRight className="w-3.5 h-3.5 shrink-0 text-[#57534E]" />
                        )}
                        <span className="truncate">{group}</span>
                        <span className="font-mono text-[11px] font-normal text-[#78716C] dark:text-[#94A3B8]">
                          ({groupItems.length})
                        </span>
                      </span>
                      {selectedInGroup > 0 && (
                        <span className="font-mono text-[10px] text-[#7F1D1D] dark:text-[#FCA5A5] shrink-0">
                          {selectedInGroup} selec.
                        </span>
                      )}
                    </button>
                    {isOpen && (
                      <div className="divide-y divide-[#EFEDE7] dark:divide-[#1F2632]">
                        {groupItems.map(renderItemRow)}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="divide-y divide-[#EFEDE7] dark:divide-[#1F2632]">
              {filtered.map(renderItemRow)}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] flex items-center justify-between gap-3 shrink-0">
          <span className="text-xs text-[#57534E] dark:text-[#94A3B8]">
            {filtered.length} {filtered.length === 1 ? 'opção' : 'opções'}
            {readOnly
              ? ' para consulta'
              : showEligibilityFilter && showIneligible
                ? ' (itens bloqueados são apenas consulta)'
                : ' disponíveis'}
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
                  disabled={confirmDisabled}
                  onClick={handleConfirm}
                  className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors ${
                    confirmDisabled
                      ? 'bg-[#DCD7CD] dark:bg-[#2B3342] text-[#78716C] dark:text-[#64748B] cursor-not-allowed'
                      : 'bg-[#7F1D1D] dark:bg-[#B8322E] text-white hover:bg-[#651717] dark:hover:bg-[#9E2824] cursor-pointer'
                  }`}
                >
                  {isClearingSaved ? 'Remover escolha' : 'Confirmar escolha'}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
