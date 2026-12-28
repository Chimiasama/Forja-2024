import { useEffect, useMemo, useState } from 'react';
import { Dices, Search, ZoomIn } from 'lucide-react';
import { Character, CharacterClass } from '../types/dnd2024';
import { COMPENDIUM } from '../data';
import {
  ABILITY_LABELS,
  getProficiencyBonus,
  getSpellSlotsForClass,
} from '../rules/calculator';
import { matchesSearch } from '../utils/search';
import { getClassPortrait } from '../utils/classPortraits';
import { getSpeciesPortrait } from '../utils/speciesPortraits';
import { getBackgroundArt } from '../utils/backgroundArt';
import { getSubclassArt } from '../utils/subclassArt';
import { CreaturesBrowser } from './CreaturesBrowser';
import { ImageLightbox } from './ImageLightbox';
import { SourceBadge } from './SourceBadge';
import { SourceLegend } from './SourceLegend';
import { WizardSourceSelector } from './wizard/WizardSourceSelector';
import { SOURCE_BOOK_LIST, SourceBookId, isSourceEnabled } from '../data/sources';

const ALL_SOURCE_IDS: SourceBookId[] = SOURCE_BOOK_LIST.map((b) => b.id);

type LibraryTab = 'classes' | 'especies' | 'antecedentes' | 'criaturas';

interface ClassFullDetailProps {
  cls: CharacterClass;
  enabledSources?: SourceBookId[];
}

export function ClassFullDetail({ cls, enabledSources = ALL_SOURCE_IDS }: ClassFullDetailProps) {
  const [orderRoll, setOrderRoll] = useState<{ roll: number; text: string } | null>(null);
  const [surgeRoll, setSurgeRoll] = useState<{ roll: number; effect: string } | null>(null);
  const [portraitOpen, setPortraitOpen] = useState(false);
  const [lightboxSubclass, setLightboxSubclass] = useState<{
    src: string;
    name: string;
    subtitle: string;
  } | null>(null);

  const hasMastery = cls.progression.some((r) => (r.weaponMasteries ?? 0) > 0);
  const hasCantrips = cls.progression.some((r) => (r.cantripsKnown ?? 0) > 0);
  const hasPrepared = cls.progression.some((r) => (r.preparedSpells ?? 0) > 0);
  const hasExtraNotes = cls.progression.some((r) => Boolean(r.extraNotes));

  const maxSlotCircle = useMemo(() => {
    if (!cls.spellcasting) return 0;
    let max = 0;
    for (let lvl = 1; lvl <= 20; lvl += 1) {
      const slots = getSpellSlotsForClass(cls, lvl);
      Object.keys(slots).forEach((c) => {
        const num = Number(c);
        if (num > max) max = num;
      });
    }
    return max;
  }, [cls]);

  const slotCircles = useMemo(
    () => Array.from({ length: maxSlotCircle }, (_, i) => i + 1),
    [maxSlotCircle]
  );

  const portrait = getClassPortrait(cls.id);

  return (
    <div className="space-y-6">
      {/* Cabeçalho */}
      <header className="border-b border-[#E2DED5] dark:border-[#262D3B] pb-4 flex items-start gap-4">
        {portrait && (
          <button
            type="button"
            onClick={() => setPortraitOpen(true)}
            title={`Ampliar ilustração de ${cls.name}`}
            aria-label={`Ampliar ilustração de ${cls.name}`}
            className="relative group shrink-0 rounded-xl overflow-hidden shadow-md ring-1 ring-black/15 dark:ring-white/10 cursor-zoom-in"
          >
            <img
              src={portrait}
              alt={`Retrato de ${cls.name}`}
              className="w-20 h-26 sm:w-24 sm:h-32 object-cover object-top transition-transform duration-200 group-hover:scale-105"
            />
            <span className="absolute bottom-1 right-1 p-1 rounded-md bg-black/60 text-white opacity-80 group-hover:opacity-100">
              <ZoomIn className="w-3 h-3" />
            </span>
          </button>
        )}
        <ImageLightbox
          open={portraitOpen}
          src={portrait}
          title={cls.name}
          subtitle={`Dado de Vida d${cls.hitDie} · ${cls.primaryAbilities.map((a) => ABILITY_LABELS[a].full).join(' / ')}`}
          onClose={() => setPortraitOpen(false)}
        />
        <ImageLightbox
          open={Boolean(lightboxSubclass)}
          src={lightboxSubclass?.src}
          title={lightboxSubclass?.name ?? ''}
          subtitle={lightboxSubclass?.subtitle}
          onClose={() => setLightboxSubclass(null)}
        />
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1917] dark:text-[#F8FAFC]">
              {cls.name}
            </h2>
          </div>
          <p className="text-sm text-[#57534E] dark:text-[#CBD5E1] leading-relaxed">
            {cls.summary}
          </p>
        </div>
      </header>

      {/* Traços Básicos */}
      <section className="space-y-2.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#7F1D1D] dark:text-[#F87171]">
          Traços Básicos de {cls.name}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
          <div className="p-3 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B]">
            <span className="block text-[10px] uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
              Atributo Primário
            </span>
            <strong className="text-[#1C1917] dark:text-white">
              {cls.primaryAbilities.map((a) => ABILITY_LABELS[a].full).join(' / ')}
            </strong>
          </div>
          <div className="p-3 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B]">
            <span className="block text-[10px] uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
              Dado de Ponto de Vida
            </span>
            <strong className="font-mono text-[#1C1917] dark:text-white">
              d{cls.hitDie} por nível de {cls.name}
            </strong>
          </div>
          <div className="p-3 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B]">
            <span className="block text-[10px] uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
              Salvaguardas
            </span>
            <strong className="text-[#1C1917] dark:text-white">
              {cls.savingThrowProficiencies.map((a) => ABILITY_LABELS[a].full).join(' e ')}
            </strong>
          </div>
          <div className="p-3 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B]">
            <span className="block text-[10px] uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
              Armas
            </span>
            <span className="text-[#1C1917] dark:text-[#E2E8F0]">
              {cls.weaponProficiencies.join(', ') || 'Nenhuma'}
            </span>
          </div>
          <div className="p-3 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B]">
            <span className="block text-[10px] uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
              Treinamento com Armaduras
            </span>
            <span className="text-[#1C1917] dark:text-[#E2E8F0]">
              {cls.armorTraining.length > 0 ? cls.armorTraining.join(', ') : 'Nenhuma'}
            </span>
          </div>
          <div className="p-3 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B]">
            <span className="block text-[10px] uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8]">
              Conjuração / Ferramentas
            </span>
            <span className="text-[#1C1917] dark:text-[#E2E8F0]">
              {cls.spellcasting
                ? `${ABILITY_LABELS[cls.spellcasting.ability].full}${cls.spellcasting.focus ? ` (${cls.spellcasting.focus})` : ''}`
                : 'Sem conjuração base'}
              {cls.toolProficiencies.length > 0 ? ` · ${cls.toolProficiencies.join(', ')}` : ''}
            </span>
          </div>
        </div>

        <div className="p-3 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] text-xs space-y-1.5">
          <p>
            <strong className="text-[#1C1917] dark:text-white">
              Perícias (escolha {cls.skillChoiceCount}):
            </strong>{' '}
            <span className="text-[#57534E] dark:text-[#CBD5E1]">
              {cls.skillOptions
                .map((sk) => COMPENDIUM.skills.find((d) => d.key === sk)?.label ?? sk)
                .join(', ')}
            </span>
          </p>
          {cls.startingEquipmentOptions.length > 0 && (
            <div className="pt-1.5 border-t border-[#E5E2DA] dark:border-[#262D3B] space-y-1">
              <strong className="block text-[#1C1917] dark:text-white">Equipamento Inicial:</strong>
              {cls.startingEquipmentOptions.map((opt) => (
                <p key={opt.id} className="text-[#57534E] dark:text-[#CBD5E1]">
                  <span className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                    {opt.label}:
                  </span>{' '}
                  {opt.items.length > 0 ? `${opt.items.join(', ')}${opt.gold > 0 ? ` e ${opt.gold} PO` : ''}` : `${opt.gold} PO`}
                </p>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Tabela Completa de Progressão Nível 1–20 */}
      <section className="space-y-2.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#7F1D1D] dark:text-[#F87171]">
          Tabela de Características de {cls.name} (Níveis 1–20)
        </h3>
        <div className="overflow-x-auto rounded-xl border border-[#E2DED5] dark:border-[#262D3B]">
          <table className="w-full text-[11px] text-left border-collapse tabular-nums">
            <thead className="bg-[#FAF9F6] dark:bg-[#12161D] text-[#57534E] dark:text-[#94A3B8] border-b border-[#E2DED5] dark:border-[#262D3B]">
              <tr>
                <th className="px-2.5 py-2 font-semibold whitespace-nowrap">Nv.</th>
                <th className="px-2 py-2 font-semibold whitespace-nowrap">BP</th>
                <th className="px-2.5 py-2 font-semibold min-w-[180px]">Características</th>
                {hasExtraNotes && (
                  <th className="px-2 py-2 font-semibold whitespace-nowrap">Recursos</th>
                )}
                {hasMastery && (
                  <th className="px-2 py-2 font-semibold text-center whitespace-nowrap">Maest.</th>
                )}
                {hasCantrips && (
                  <th className="px-2 py-2 font-semibold text-center whitespace-nowrap">Truq.</th>
                )}
                {hasPrepared && (
                  <th className="px-2 py-2 font-semibold text-center whitespace-nowrap">Prep.</th>
                )}
                {slotCircles.map((c) => (
                  <th key={c} className="px-1.5 py-2 font-semibold text-center whitespace-nowrap">
                    {c}º
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFEDE7] dark:divide-[#232A37]">
              {cls.progression.map((row) => {
                const slots = cls.spellcasting ? getSpellSlotsForClass(cls, row.level) : {};
                return (
                  <tr
                    key={row.level}
                    className="hover:bg-[#FAF9F6] dark:hover:bg-[#1A1F29]"
                  >
                    <td className="px-2.5 py-1.5 font-mono font-bold text-[#7F1D1D] dark:text-[#F87171]">
                      {row.level}
                    </td>
                    <td className="px-2 py-1.5 font-mono text-[#57534E] dark:text-[#94A3B8]">
                      +{getProficiencyBonus(row.level)}
                    </td>
                    <td className="px-2.5 py-1.5 text-[#1C1917] dark:text-[#E2E8F0]">
                      {row.features.join(', ')}
                    </td>
                    {hasExtraNotes && (
                      <td className="px-2 py-1.5 font-mono text-[#57534E] dark:text-[#94A3B8] whitespace-nowrap">
                        {row.extraNotes ?? '—'}
                      </td>
                    )}
                    {hasMastery && (
                      <td className="px-2 py-1.5 font-mono text-center">
                        {row.weaponMasteries ?? '—'}
                      </td>
                    )}
                    {hasCantrips && (
                      <td className="px-2 py-1.5 font-mono text-center">
                        {row.cantripsKnown ?? '—'}
                      </td>
                    )}
                    {hasPrepared && (
                      <td className="px-2 py-1.5 font-mono text-center">
                        {row.preparedSpells ?? '—'}
                      </td>
                    )}
                    {slotCircles.map((c) => (
                      <td key={c} className="px-1.5 py-1.5 font-mono text-center text-[#57534E] dark:text-[#CBD5E1]">
                        {slots[c] ?? '—'}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {cls.spellcasting?.casterType === 'pact' && (
          <p className="text-[11px] text-[#57534E] dark:text-[#94A3B8]">
            Nota de Magia de Pacto: todos os espaços do Bruxo são sempre do maior círculo indicado na linha (recuperados em Descanso Curto ou Longo).
          </p>
        )}
      </section>

      {/* Características de Classe */}
      <section className="space-y-2.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#7F1D1D] dark:text-[#F87171]">
          Características de Classe ({cls.features.length})
        </h3>
        <div className="space-y-2">
          {cls.features.map((feat) => (
            <div
              key={feat.id}
              className="p-3 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] text-xs space-y-1"
            >
              <div className="flex items-baseline justify-between gap-2">
                <strong className="text-[#1C1917] dark:text-[#F1F5F9]">{feat.name}</strong>
                <span className="font-mono text-[10px] text-[#7F1D1D] dark:text-[#F87171]">
                  Nível {feat.level ?? 1}
                </span>
              </div>
              <p className="text-[#57534E] dark:text-[#CBD5E1] leading-relaxed whitespace-pre-line min-w-0 break-words">
                {feat.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Subclasses */}
      {(() => {
        const visibleSubclasses = cls.subclasses.filter((sc) =>
          isSourceEnabled(sc.source, enabledSources)
        );
        return (
      <section className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#7F1D1D] dark:text-[#F87171]">
          Subclasses de {cls.name} ({visibleSubclasses.length}
          {visibleSubclasses.length !== cls.subclasses.length ? ` de ${cls.subclasses.length}` : ''}
          ) · Desbloqueio no nível {cls.subclassUnlockLevel}
        </h3>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-3">
          {visibleSubclasses.map((sc) => {
            const art = getSubclassArt(sc.id);
            return (
              <article
                key={sc.id}
                className="p-4 rounded-xl bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] space-y-2.5"
              >
                <div className="flex items-start gap-3">
                  {art && (
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxSubclass({
                          src: art,
                          name: sc.name,
                          subtitle: `${cls.name} · ${sc.summary}`,
                        })
                      }
                      title={`Ampliar ilustração de ${sc.name}`}
                      aria-label={`Ampliar ilustração de ${sc.name}`}
                      className="relative group shrink-0 rounded-lg overflow-hidden shadow-sm ring-1 ring-black/15 dark:ring-white/10 cursor-zoom-in"
                    >
                      <img
                        src={art}
                        alt={sc.name}
                        loading="lazy"
                        className="w-16 h-[85px] sm:w-20 sm:h-[106px] object-cover object-top transition-transform duration-200 group-hover:scale-105"
                      />
                      <span className="absolute bottom-1 right-1 p-1 rounded-md bg-black/60 text-white opacity-80 group-hover:opacity-100">
                        <ZoomIn className="w-3 h-3" />
                      </span>
                    </button>
                  )}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="font-display text-2xl font-bold text-[#1C1917] dark:text-[#F8FAFC]">
                        {sc.name}
                      </h4>
                      <SourceBadge source={sc.source} />
                    </div>
                    <p className="text-xs text-[#57534E] dark:text-[#94A3B8] mt-0.5">{sc.summary}</p>
                  </div>
                </div>
                <div className="space-y-2 pt-2 border-t border-[#E5E2DA] dark:border-[#262D3B] text-xs">
                  {sc.features.map((f) => (
                    <div key={f.id}>
                      <p className="font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                        <span className="font-mono text-[#7F1D1D] dark:text-[#F87171] mr-1.5">
                          Nv. {f.level ?? cls.subclassUnlockLevel}
                        </span>
                        {f.name}
                      </p>
                      <p className="text-[#57534E] dark:text-[#CBD5E1] leading-relaxed whitespace-pre-line min-w-0 break-words">
                        {f.description}
                      </p>
                    </div>
                  ))}
                </div>
              {cls.id === 'feiticeiro' && COMPENDIUM.sorcerer.subclassSpells[sc.id] && (
                <div className="pt-2 border-t border-[#E5E2DA] dark:border-[#262D3B] space-y-1 text-[11px]">
                  <strong className="text-[#1C1917] dark:text-[#F1F5F9]">
                    Magias sempre preparadas:
                  </strong>
                  {COMPENDIUM.sorcerer.subclassSpells[sc.id].map((g) => (
                    <p key={g.level} className="text-[#57534E] dark:text-[#CBD5E1]">
                      <span className="font-mono font-semibold text-[#7F1D1D] dark:text-[#F87171]">
                        Nv. {g.level}:
                      </span>{' '}
                      {g.spells.join(', ')}
                    </p>
                  ))}
                </div>
              )}
              </article>
            );
          })}
        </div>
      </section>
        );
      })()}

      {/* Tabelas Especiais: Feiticeiro */}
      {cls.id === 'feiticeiro' && (
        <section className="space-y-4 pt-2 border-t border-[#E2DED5] dark:border-[#262D3B]">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#7F1D1D] dark:text-[#F87171]">
            Tabelas Oficiais de Feiticeiro
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="p-3.5 rounded-xl bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] space-y-2 text-xs">
              <h4 className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                Criando Espaços de Magia (Ação Bônus)
              </h4>
              <table className="w-full text-[11px] text-left">
                <thead className="text-[#57534E] dark:text-[#94A3B8] border-b border-[#E5E2DA] dark:border-[#262D3B]">
                  <tr>
                    <th className="py-1">Círculo</th>
                    <th className="py-1">Custo PF</th>
                    <th className="py-1">Nível mín.</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFEDE7] dark:divide-[#232A37] font-mono">
                  {COMPENDIUM.sorcerer.criandoEspacos.map((r) => (
                    <tr key={r.circle}>
                      <td className="py-1">{r.circle}º círculo</td>
                      <td className="py-1 text-[#7F1D1D] dark:text-[#F87171]">{r.cost} PF</td>
                      <td className="py-1">Nv. {r.minLevel}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-3.5 rounded-xl bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                  Manifestações da Ordem (1d6)
                </h4>
                <button
                  type="button"
                  onClick={() => {
                    const roll = Math.floor(Math.random() * 6) + 1;
                    const entry = COMPENDIUM.sorcerer.manifestacoesOrdem.find((m) => m.roll === roll);
                    if (entry) setOrderRoll(entry);
                  }}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-[10px] font-medium cursor-pointer"
                >
                  <Dices className="w-3 h-3" /> Rolar 1d6
                </button>
              </div>
              <ul className="space-y-1 text-[11px]">
                {COMPENDIUM.sorcerer.manifestacoesOrdem.map((m) => (
                  <li
                    key={m.roll}
                    className={`flex gap-2 px-1.5 py-0.5 rounded ${
                      orderRoll?.roll === m.roll ? 'bg-[#7F1D1D]/10 dark:bg-[#F87171]/15 font-medium' : ''
                    }`}
                  >
                    <span className="font-mono font-bold text-[#7F1D1D] dark:text-[#F87171]">{m.roll}</span>
                    <span>{m.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-bold text-[#1C1917] dark:text-[#F1F5F9]">
              Opções de Metamagia ({COMPENDIUM.sorcerer.metamagia.length})
            </h4>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 text-[11px]">
              {COMPENDIUM.sorcerer.metamagia.map((mm) => (
                <div key={mm.id} className="p-2.5 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B]">
                  <div className="flex justify-between font-semibold">
                    <span>{mm.name}</span>
                    <span className="font-mono text-[#7F1D1D] dark:text-[#F87171]">{mm.cost} PF</span>
                  </div>
                  <p className="text-[#57534E] dark:text-[#94A3B8] mt-0.5 whitespace-pre-line">{mm.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] space-y-2 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-bold text-[#1C1917] dark:text-[#F1F5F9]">
                Surto de Magia Selvagem (1d100)
              </h4>
              <button
                type="button"
                onClick={() => {
                  const roll = Math.floor(Math.random() * 100) + 1;
                  const entry = COMPENDIUM.sorcerer.surtoMagiaSelvagem.find(
                    (e) => roll >= e.min && roll <= e.max
                  );
                  setSurgeRoll({ roll, effect: entry?.effect ?? '' });
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-[11px] font-medium cursor-pointer"
              >
                <Dices className="w-3 h-3" /> Rolar 1d100
              </button>
            </div>
            {surgeRoll && (
              <p className="text-[11px] p-2 rounded bg-[#7F1D1D]/10 dark:bg-[#F87171]/15">
                <strong className="font-mono text-[#7F1D1D] dark:text-[#F87171]">[{surgeRoll.roll}]</strong>{' '}
                {surgeRoll.effect}
              </p>
            )}
            <div className="max-h-80 overflow-y-auto slim-scroll">
              <table className="w-full text-[11px] text-left">
                <tbody className="divide-y divide-[#EFEDE7] dark:divide-[#232A37]">
                  {COMPENDIUM.sorcerer.surtoMagiaSelvagem.map((e) => (
                    <tr
                      key={e.range}
                      className={
                        surgeRoll && surgeRoll.roll >= e.min && surgeRoll.roll <= e.max
                          ? 'bg-[#7F1D1D]/10 dark:bg-[#F87171]/15'
                          : ''
                      }
                    >
                      <td className="py-1.5 pr-3 font-mono font-semibold text-[#7F1D1D] dark:text-[#F87171] whitespace-nowrap align-top">
                        {e.range}
                      </td>
                      <td className="py-1.5 text-[#1C1917] dark:text-[#CBD5E1]">{e.effect}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* Manobras de Guerreiro */}
      {cls.id === 'guerreiro' && (
        <section className="space-y-2.5 pt-2 border-t border-[#E2DED5] dark:border-[#262D3B]">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#7F1D1D] dark:text-[#F87171]">
            Manobras de Mestre de Batalha ({COMPENDIUM.manobras.length})
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 text-[11px]">
            {COMPENDIUM.manobras.map((m) => (
              <div key={m.id} className="p-2.5 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B]">
                <strong className="text-[#1C1917] dark:text-[#F1F5F9]">{m.name}:</strong>{' '}
                <span className="text-[#57534E] dark:text-[#94A3B8]">{m.summary}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Invocações de Bruxo */}
      {cls.id === 'bruxo' && (
        <section className="space-y-2.5 pt-2 border-t border-[#E2DED5] dark:border-[#262D3B]">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#7F1D1D] dark:text-[#F87171]">
            Invocações Místicas ({COMPENDIUM.invocacoes.length})
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 text-[11px]">
            {COMPENDIUM.invocacoes.map((inv) => (
              <div key={inv.id} className="p-2.5 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B]">
                <strong className="text-[#1C1917] dark:text-[#F1F5F9]">{inv.name}</strong>
                {inv.req && (
                  <span className="ml-1 text-[10px] text-[#7F1D1D] dark:text-[#F87171]">
                    ({inv.req})
                  </span>
                )}
                <p className="text-[#57534E] dark:text-[#94A3B8] mt-0.5">{inv.summary}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

interface CompendiumLibraryProps {
  initialClassId?: string;
  initialTab?: LibraryTab;
  character?: Character;
  enabledSources?: SourceBookId[];
  onChangeSources?: (next: SourceBookId[]) => void;
}

export function CompendiumLibrary({
  initialClassId,
  initialTab,
  character,
  enabledSources = ALL_SOURCE_IDS,
  onChangeSources,
}: CompendiumLibraryProps) {
  const [tab, setTab] = useState<LibraryTab>(initialTab ?? 'classes');

  useEffect(() => {
    if (initialTab) {
      setTab(initialTab);
      setQuery('');
    }
  }, [initialTab]);
  const [selectedClassId, setSelectedClassId] = useState<string>(
    initialClassId && COMPENDIUM.classes.some((c) => c.id === initialClassId)
      ? initialClassId
      : COMPENDIUM.classes[0]?.id ?? ''
  );
  const [query, setQuery] = useState('');
  const [lightboxSpecies, setLightboxSpecies] = useState<{ src: string; name: string; subtitle: string } | null>(null);
  const [lightboxBg, setLightboxBg] = useState<{ src: string; name: string; subtitle: string } | null>(null);

  const visibleClasses = useMemo(
    () => COMPENDIUM.classes.filter((c) => isSourceEnabled(c.source, enabledSources)),
    [enabledSources]
  );

  const activeClass =
    visibleClasses.find((c) => c.id === selectedClassId) ?? visibleClasses[0];
  const q = query.trim();

  const filteredSpecies = useMemo(
    () =>
      COMPENDIUM.species.filter(
        (s) =>
          isSourceEnabled(s.source, enabledSources) &&
          (!q ||
            matchesSearch(
              q,
              s.name,
              s.summary,
              ...s.traits.flatMap((t) => [t.name, t.description])
            ))
      ),
    [q, enabledSources]
  );

  const filteredBackgrounds = useMemo(
    () =>
      COMPENDIUM.backgrounds.filter(
        (b) =>
          isSourceEnabled(b.source, enabledSources) &&
          (!q || matchesSearch(q, b.name, b.summary, b.toolProficiency))
      ),
    [q, enabledSources]
  );

  return (
    <div className="space-y-5">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E2DED5] dark:border-[#262D3B] pb-4">
        <div>
          <h1 className="font-display text-4xl font-bold text-[#1C1917] dark:text-[#F8FAFC]">
            Compêndio D&amp;D 2024
          </h1>
          <p className="text-sm text-[#57534E] dark:text-[#94A3B8] mt-1">
            {COMPENDIUM.classes.length} classes (níveis 1–20), {COMPENDIUM.species.length} espécies, {COMPENDIUM.backgrounds.length} antecedentes e {COMPENDIUM.creatures.length} criaturas
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#EFEDE7] dark:bg-[#161A22] border border-transparent dark:border-[#262D3B] w-fit">
          {(
            [
              ['classes', `Classes (${COMPENDIUM.classes.length})`],
              ['especies', `Espécies (${COMPENDIUM.species.length})`],
              ['antecedentes', `Antecedentes (${COMPENDIUM.backgrounds.length})`],
              ['criaturas', `Criaturas (${COMPENDIUM.creatures.length})`],
            ] as [LibraryTab, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setTab(id);
                setQuery('');
              }}
              className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                tab === id
                  ? 'bg-white dark:bg-[#232A37] text-[#1C1917] dark:text-white shadow-sm'
                  : 'text-[#57534E] dark:text-[#94A3B8]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </header>

      <div className="space-y-2.5">
        {onChangeSources && (
          <WizardSourceSelector
            enabledSources={enabledSources}
            onChange={onChangeSources}
            label="Livros exibidos na consulta:"
            resetLabel="Mostrar todos os livros"
            defaultSources={ALL_SOURCE_IDS}
            className="rounded-xl border border-[#E2DED5] dark:border-[#262D3B] bg-white dark:bg-[#161A22] px-4 py-2.5"
          />
        )}
        <SourceLegend />
      </div>

      {tab === 'classes' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-start">
          {/* Seletor compacto de classe no celular */}
          <div className="lg:hidden bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl p-3 flex items-center gap-3">
            <label
              htmlFor="mobile-class-select"
              className="text-xs font-medium text-[#57534E] dark:text-[#94A3B8] whitespace-nowrap shrink-0"
            >
              Classe:
            </label>
            <select
              id="mobile-class-select"
              value={selectedClassId}
              onChange={(e) => setSelectedClassId(e.target.value)}
              className="flex-1 min-w-0 px-3 py-2 text-sm font-medium rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-[#FAF9F6] dark:bg-[#12161D] text-[#1C1917] dark:text-white"
            >
              {visibleClasses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} (d{c.hitDie}){c.source && c.source !== 'phb-2024' ? ` [${c.source.toUpperCase()}]` : ''}
                </option>
              ))}
            </select>
          </div>

          <aside className="hidden lg:block lg:col-span-3 bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl overflow-hidden lg:sticky lg:top-20">
            <div className="px-3.5 py-2.5 border-b border-[#E5E2DA] dark:border-[#262D3B] text-[11px] font-bold uppercase tracking-wider text-[#57534E] dark:text-[#94A3B8] bg-[#FAF9F6] dark:bg-[#12161D]">
              Selecione uma classe
            </div>
            <div className="divide-y divide-[#EFEDE7] dark:divide-[#232A37]">
              {visibleClasses.map((c) => {
                const active = c.id === activeClass?.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedClassId(c.id)}
                    className={`w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2 text-xs cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#F9F0F0] dark:bg-[#2A191B] text-[#7F1D1D] dark:text-[#FCA5A5] font-semibold'
                        : 'text-[#1C1917] dark:text-[#E2E8F0] hover:bg-[#FAF9F6] dark:hover:bg-[#1C212C]'
                    }`}
                  >
                    <span className="flex items-center gap-1.5 min-w-0">
                      <span className="truncate">{c.name}</span>
                      <SourceBadge source={c.source} hideCore />
                    </span>
                    <span className="font-mono text-[11px] opacity-75 shrink-0">d{c.hitDie}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          <section className="lg:col-span-9 min-w-0 bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl p-4 sm:p-6">
            {activeClass && <ClassFullDetail cls={activeClass} enabledSources={enabledSources} />}
          </section>
        </div>
      )}

      {tab === 'especies' && (
        <div className="space-y-4">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar espécie ou traço..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#161A22] text-sm"
            />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredSpecies.map((sp) => {
              const portrait = getSpeciesPortrait(sp.id);
              const metaSubtitle = `${sp.creatureType} · Tamanho: ${sp.sizes.join(' ou ')}${
                sp.darkvision ? ` · Visão no Escuro: ${Math.round(sp.darkvision * 0.3 * 10) / 10} m` : ''
              }${sp.lifespanNote ? ` · Longevidade: ${sp.lifespanNote}` : ''}`;
              return (
              <article
                key={sp.id}
                className="bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl p-5 space-y-3"
              >
                <div className="flex items-start gap-4 border-b border-[#EFEDE7] dark:border-[#232A37] pb-3">
                  {portrait && (
                    <button
                      type="button"
                      onClick={() => setLightboxSpecies({ src: portrait, name: sp.name, subtitle: metaSubtitle })}
                      title={`Ampliar ilustração de ${sp.name}`}
                      aria-label={`Ampliar ilustração de ${sp.name}`}
                      className="relative group shrink-0 rounded-xl overflow-hidden shadow-md ring-1 ring-black/15 dark:ring-white/10 cursor-zoom-in"
                    >
                      <img
                        src={portrait}
                        alt={`Ilustração de ${sp.name}`}
                        className="w-20 h-26 sm:w-24 sm:h-32 object-cover object-top transition-transform duration-200 group-hover:scale-105"
                      />
                      <span className="absolute bottom-1 right-1 p-1 rounded-md bg-black/60 text-white opacity-80 group-hover:opacity-100">
                        <ZoomIn className="w-3 h-3" />
                      </span>
                    </button>
                  )}
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="inline-flex items-center gap-2 flex-wrap min-w-0">
                        <h2 className="font-display text-3xl font-bold text-[#1C1917] dark:text-[#F8FAFC]">
                          {sp.name}
                        </h2>
                        <SourceBadge source={sp.source} />
                      </span>
                      <span className="font-mono text-xs text-[#7F1D1D] dark:text-[#F87171] shrink-0">
                        {Math.round(sp.baseSpeed * 0.3 * 10) / 10} m
                      </span>
                    </div>
                    <p className="text-xs text-[#57534E] dark:text-[#94A3B8]">
                      {metaSubtitle}
                    </p>
                    <p className="text-sm text-[#1C1917] dark:text-[#CBD5E1]">{sp.summary}</p>
                  </div>
                </div>
                {sp.lore && sp.lore.length > 0 && (
                  <details className="text-xs text-[#57534E] dark:text-[#94A3B8]">
                    <summary className="cursor-pointer font-medium text-[#7F1D1D] dark:text-[#F87171] hover:underline select-none">
                      Ler história e descrição
                    </summary>
                    <div className="space-y-1 italic mt-1.5">
                      {sp.lore.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>
                  </details>
                )}
                <div className="space-y-1.5 pt-2 border-t border-[#EFEDE7] dark:border-[#232A37] text-xs">
                  {sp.traits.map((t) => (
                    <p key={t.id} className="text-[#57534E] dark:text-[#CBD5E1] whitespace-pre-line leading-relaxed">
                      <strong className="text-[#1C1917] dark:text-[#F1F5F9]">{t.name}:</strong>{' '}
                      {t.description}
                    </p>
                  ))}
                </div>
                {sp.lineages && sp.lineages.length > 0 && (
                  <div className="space-y-2 pt-2 border-t border-[#EFEDE7] dark:border-[#232A37] text-xs">
                    <strong className="block text-[#7F1D1D] dark:text-[#F87171]">Linhagens:</strong>
                    {sp.lineages.map((l) => (
                      <div key={l.id} className="p-2.5 rounded-lg bg-[#FAF9F6] dark:bg-[#12161D] border border-[#E5E2DA] dark:border-[#262D3B] space-y-1">
                        <strong className="text-[#1C1917] dark:text-[#F1F5F9]">{l.name}</strong>
                        <p className="text-[#57534E] dark:text-[#CBD5E1] whitespace-pre-line leading-relaxed">{l.description}</p>
                        {l.spellsByLevel && (
                          <p className="font-mono text-[11px] text-[#7F1D1D] dark:text-[#F87171]">
                            {l.spellsByLevel.map((sl) => `Nv.${sl.level}: ${sl.name}`).join(' · ')}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </article>
              );
            })}
          </div>
          <ImageLightbox
            open={Boolean(lightboxSpecies)}
            src={lightboxSpecies?.src}
            title={lightboxSpecies?.name ?? ''}
            subtitle={lightboxSpecies?.subtitle}
            onClose={() => setLightboxSpecies(null)}
          />
        </div>
      )}

      {tab === 'antecedentes' && (
        <div className="space-y-4">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar antecedente..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] bg-white dark:bg-[#161A22] text-sm"
            />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredBackgrounds.map((bg) => {
              const originFeat = COMPENDIUM.feats.find((f) => f.id === bg.originFeatId);
              const art = getBackgroundArt(bg.id);
              const abSummary = bg.allowedAbilities.map((a) => ABILITY_LABELS[a].short).join(' · ');
              return (
                <article
                  key={bg.id}
                  className="bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl overflow-hidden text-xs flex flex-col"
                >
                  {art && (
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxBg({
                          src: art,
                          name: bg.name,
                          subtitle: `${originFeat?.name ?? bg.originFeatId} · ${abSummary}`,
                        })
                      }
                      title={`Ampliar ilustração de ${bg.name}`}
                      className="block w-full aspect-[10/3] overflow-hidden bg-[#161A22] cursor-zoom-in group"
                    >
                      <img
                        src={art}
                        alt={`Ilustração de ${bg.name}`}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                        loading="lazy"
                      />
                    </button>
                  )}
                  <div className="p-5 space-y-2.5 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#EFEDE7] dark:border-[#232A37] pb-2">
                      <span className="inline-flex items-center gap-2 flex-wrap min-w-0">
                        <h2 className="font-display text-3xl font-bold text-[#1C1917] dark:text-[#F8FAFC]">
                          {bg.name}
                        </h2>
                        <SourceBadge source={bg.source} />
                      </span>
                      <span className="font-mono text-[#7F1D1D] dark:text-[#F87171] shrink-0">
                        {abSummary}
                      </span>
                    </div>
                    <p className="text-sm text-[#57534E] dark:text-[#CBD5E1]">{bg.summary}</p>
                    <p>
                      <strong>Talento de Origem:</strong>{' '}
                      <span className="text-[#7F1D1D] dark:text-[#F87171] font-medium">
                        {originFeat?.name ?? bg.originFeatId}
                      </span>
                    </p>
                    <p>
                      <strong>Perícias:</strong>{' '}
                      {bg.skillProficiencies
                        .map((sk) => COMPENDIUM.skills.find((d) => d.key === sk)?.label ?? sk)
                        .join(', ')}
                    </p>
                    <p>
                      <strong>Ferramenta:</strong> {bg.toolProficiency}
                    </p>
                    <p>
                      <strong>Equipamento (Escolha A ou B):</strong>{' '}
                      <span className="font-semibold">A:</span>{' '}
                      {bg.startingEquipment.length > 0 ? bg.startingEquipment.join(', ') : '—'} ·{' '}
                      <span className="font-mono">{bg.startingGold} PO</span>{' '}
                      <span className="text-[#78716C] dark:text-[#94A3B8]">|</span>{' '}
                      <span className="font-semibold">B:</span>{' '}
                      <span className="font-mono">50 PO</span>
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
          <ImageLightbox
            open={Boolean(lightboxBg)}
            src={lightboxBg?.src}
            title={lightboxBg?.name ?? ''}
            subtitle={lightboxBg?.subtitle}
            onClose={() => setLightboxBg(null)}
          />
        </div>
      )}

      {tab === 'criaturas' && <CreaturesBrowser character={character} />}
    </div>
  );
}
