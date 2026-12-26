import { useState } from 'react';
import { BookOpen, Search, X } from 'lucide-react';
import { COMPENDIUM } from '../data';
import { WEAPON_MASTERY_DESCRIPTIONS } from '../rules/calculator';
import { matchesSearch } from '../utils/search';

type QuickTab = 'condicoes' | 'acoes' | 'maestrias' | 'glossario';

interface QuickRulesDrawerProps {
  open: boolean;
  onClose: () => void;
}

const TURN_ECONOMY = [
  {
    badge: 'Ação',
    title: 'Ações de Combate (D&D 2024)',
    items: [
      'Atacar: ataques com arma ou desarmado (inclui Empurrar/Imobilizar no lugar de dano).',
      'Conjurar Magia: conforme tempo de conjuração.',
      'Disparada: deslocamento adicional igual ao seu.',
      'Desengajar: movimento sem provocar Ataque de Oportunidade.',
      'Esquivar: ataques contra você têm Desvantagem; Vantagem em salv. de DES.',
      'Ajudar: dá Vantagem no próximo teste/ataque de um aliado.',
      'Esconder: teste de Furtividade CD 15 para ficar Invisível até ser detectado.',
      'Influenciar / Estudar / Procurar / Preparar / Utilizar.',
    ],
  },
  {
    badge: 'Ação Bônus',
    title: 'Ação Bônus (máx. 1 por turno)',
    items: [
      'Só pode ser usada se uma habilidade, magia ou propriedade (ex.: Leve) conceder uma.',
      'Regra de magia 2024: você só pode gastar 1 espaço de magia por turno.',
    ],
  },
  {
    badge: 'Reação',
    title: 'Reação (máx. 1 por rodada)',
    items: [
      'Ataque de Oportunidade quando um inimigo sai do seu alcance sem Desengajar.',
      'Magias/efeitos com gatilho específico (ex.: Escudo Arcano, Contra-Mágica).',
    ],
  },
  {
    badge: 'Concentração & Cobertura',
    title: 'Lembretes de Mesa',
    items: [
      'Concentração: ao sofrer dano, salv. de CON CD máx(10, metade do dano).',
      'Meia cobertura: +2 na CA e salv. de DES.',
      'Três-quartos de cobertura: +5 na CA e salv. de DES.',
      'Cobertura total: não pode ser alvo direto de ataques ou magias.',
      'Exaustão 2024: −2 em Testes D20 por nível (e −1,5 m de deslocamento por nível).',
    ],
  },
];

export function QuickRulesDrawer({ open, onClose }: QuickRulesDrawerProps) {
  const [tab, setTab] = useState<QuickTab>('condicoes');
  const [query, setQuery] = useState('');

  if (!open) return null;

  const q = query.trim();

  const filteredConditions = COMPENDIUM.conditions.filter((c) =>
    matchesSearch(q, c.name, c.summary, ...(c.bullets ?? []))
  );

  const filteredMasteries = Object.entries(WEAPON_MASTERY_DESCRIPTIONS).filter(([name, desc]) =>
    matchesSearch(q, name, desc)
  );

  const filteredGlossary = COMPENDIUM.glossary.entries.filter((e) =>
    matchesSearch(q, e.term, e.summary, e.category)
  );

  return (
    <div
      className="fixed inset-0 z-[60] flex justify-end bg-black/55 backdrop-blur-[1px] no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Consulta rápida de regras"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-white dark:bg-[#161A22] border-l border-[#D8D3C8] dark:border-[#2B3342] h-full flex flex-col shadow-2xl">
        <div className="px-4 py-3 border-b border-[#E5E2DA] dark:border-[#262D3B] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <BookOpen className="w-4 h-4 text-[#7F1D1D] dark:text-[#F87171] shrink-0" />
            <h2 className="font-display text-lg font-bold text-[#1C1917] dark:text-[#F8FAFC] truncate">
              Consulta rápida
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar consulta rápida"
            className="p-1.5 rounded-lg text-[#57534E] dark:text-[#94A3B8] hover:bg-[#EFEDE7] dark:hover:bg-[#232A37] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-3 py-2.5 border-b border-[#EFEDE7] dark:border-[#232A37] space-y-2 bg-[#FAF9F6] dark:bg-[#12161D]">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#78716C] absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filtrar condição, maestria ou regra..."
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#1A1F29] focus:border-[#9B2C2C] focus:outline-none"
            />
          </div>
          <div className="flex items-center gap-1 text-[11px]">
            {(
              [
                ['condicoes', 'Condições'],
                ['acoes', 'Ações'],
                ['maestrias', 'Maestrias'],
                ['glossario', 'Glossário'],
              ] as [QuickTab, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`flex-1 py-1 px-2 rounded-md font-medium cursor-pointer transition-colors ${
                  tab === id
                    ? 'bg-[#7F1D1D] dark:bg-[#B8322E] text-white'
                    : 'text-[#57534E] dark:text-[#CBD5E1] hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto slim-scroll p-3.5 space-y-2.5 text-xs">
          {tab === 'condicoes' &&
            filteredConditions.map((c) => (
              <div
                key={c.id}
                className="p-3 rounded-lg border border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] space-y-1"
              >
                <p className="font-bold text-[#7F1D1D] dark:text-[#FCA5A5]">{c.name}</p>
                <p className="text-[#1C1917] dark:text-[#E2E8F0] leading-relaxed">{c.summary}</p>
                {c.bullets && c.bullets.length > 0 && (
                  <ul className="space-y-0.5 text-[11px] text-[#57534E] dark:text-[#94A3B8] pt-1">
                    {c.bullets.map((b, i) => (
                      <li key={i}>• {b}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

          {tab === 'acoes' &&
            TURN_ECONOMY.map((sec) => (
              <div
                key={sec.title}
                className="p-3 rounded-lg border border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">{sec.title}</p>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#7F1D1D]/10 dark:bg-[#DC4C46]/20 text-[#7F1D1D] dark:text-[#FCA5A5]">
                    {sec.badge}
                  </span>
                </div>
                <ul className="space-y-1 text-[11px] text-[#57534E] dark:text-[#CBD5E1] leading-relaxed">
                  {sec.items.map((item, i) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </div>
            ))}

          {tab === 'maestrias' &&
            filteredMasteries.map(([name, desc]) => (
              <div
                key={name}
                className="p-3 rounded-lg border border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] space-y-1"
              >
                <p className="font-bold text-[#7F1D1D] dark:text-[#FCA5A5]">{name}</p>
                <p className="text-[#1C1917] dark:text-[#E2E8F0] leading-relaxed">{desc}</p>
              </div>
            ))}

          {tab === 'glossario' &&
            filteredGlossary.slice(0, 60).map((e) => (
              <div
                key={e.id}
                className="p-2.5 rounded-lg border border-[#E5E2DA] dark:border-[#262D3B] bg-[#FAF9F6] dark:bg-[#12161D] space-y-0.5"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <p className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">{e.term}</p>
                  <span className="text-[10px] text-[#78716C] dark:text-[#94A3B8]">{e.category}</span>
                </div>
                <p className="text-[11px] text-[#57534E] dark:text-[#CBD5E1] leading-relaxed">
                  {e.summary}
                </p>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
