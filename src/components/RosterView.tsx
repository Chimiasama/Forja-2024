import { useRef, useState } from 'react';
import { ArrowRight, Check, ChevronDown, ChevronUp, Copy, CopyPlus, FileUp, Plus, Trash2 } from 'lucide-react';
import { Character } from '../types/dnd2024';
import { COMPENDIUM, DOC_GUIDE_SECTIONS } from '../data';
import { computeCharacter, formatModifier } from '../rules/calculator';

interface RosterViewProps {
  characters: Character[];
  activeCharacterId: string;
  onOpenCharacter: (id: string) => void;
  onCreateCharacter: () => void;
  onDuplicateCharacter: (id: string) => void;
  onDeleteCharacter: (id: string) => void;
  onImportJson: (character: Character) => void;
}

const HERO_IMAGE = '/src/assets/images/hero_grimoire_desk_1798228274371.jpg';

export function RosterView({
  characters,
  activeCharacterId,
  onOpenCharacter,
  onCreateCharacter,
  onDuplicateCharacter,
  onDeleteCharacter,
  onImportJson,
}: RosterViewProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [heroError, setHeroError] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const [expandedDoc, setExpandedDoc] = useState<string | null>(null);
  const [copiedFile, setCopiedFile] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError(null);
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || typeof parsed !== 'object' || !parsed.classId || !parsed.baseAbilities) {
          setImportError('Arquivo JSON inválido. Selecione uma ficha exportada pelo Forja 2024.');
          return;
        }
        onImportJson({
          ...parsed,
          id: `char-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          updatedAt: new Date().toISOString(),
        });
      } catch {
        setImportError('Não foi possível ler o arquivo JSON.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleCopyTemplate = (file: string, snippet: string) => {
    navigator.clipboard?.writeText(snippet).catch(() => {});
    setCopiedFile(file);
    setTimeout(() => setCopiedFile(null), 1800);
  };

  return (
    <div className="space-y-10">
      {/* Banner compacto */}
      <section className="grid grid-cols-1 lg:grid-cols-12 bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl overflow-hidden items-stretch">
        <div className="lg:col-span-7 p-8 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <p className="text-xs font-medium text-[#57534E] dark:text-[#94A3B8]">
              Dungeons &amp; Dragons · Edição 2024
            </p>
            <h1 className="font-display text-4xl font-bold leading-tight text-[#1C1917] dark:text-[#F8FAFC]">
              Criar novo personagem ou carregar uma ficha salva
            </h1>
            <p className="text-sm leading-relaxed text-[#57534E] dark:text-[#CBD5E1] max-w-xl">
              Comece no nível 1 seguindo o passo a passo guiado (Atributos, Classe, Antecedente,
              Espécie, Equipamentos e Magias) ou carregue um herói salvo abaixo para evoluir nível
              a nível. Opções de níveis futuros ficam visíveis para consulta e desbloqueiam ao subir.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onCreateCharacter}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-sm font-medium hover:bg-[#651717] dark:hover:bg-[#9E2824] transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Criar novo personagem (Nível 1)
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#DCD7CD] dark:border-[#2B3342] text-[#1C1917] dark:text-[#E2E8F0] text-sm font-medium hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632] transition-colors cursor-pointer"
            >
              <FileUp className="w-4 h-4" />
              Importar ficha JSON
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              className="hidden"
              onChange={handleFileChange}
            />
          </div>
          {importError && (
            <p className="text-xs text-[#7F1D1D] dark:text-[#FCA5A5]">{importError}</p>
          )}
        </div>

        <div className="lg:col-span-5 relative min-h-[200px] bg-[#EFEDE7] dark:bg-[#11151C]">
          {!heroError && (
            <img
              src={HERO_IMAGE}
              alt="Grimório aberto, dado d20 de latão e lacre de cera"
              referrerPolicy="no-referrer"
              onError={() => setHeroError(true)}
              className="w-full h-full object-cover lg:h-full"
            />
          )}
        </div>
      </section>

      {/* Lista de Personagens */}
      <section className="space-y-4">
        <div className="border-b border-[#E2DED5] dark:border-[#262D3B] pb-3 flex items-baseline justify-between">
          <h2 className="font-display text-3xl font-bold text-[#1C1917] dark:text-[#F8FAFC]">
            Meus personagens
          </h2>
          <span className="text-xs text-[#57534E] dark:text-[#94A3B8] tabular-nums">
            {characters.length} {characters.length === 1 ? 'ficha salva' : 'fichas salvas'}
          </span>
        </div>

        {characters.length === 0 ? (
          <div className="bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl p-10 text-center space-y-3">
            <p className="text-sm text-[#57534E] dark:text-[#94A3B8]">
              Nenhum personagem salvo ainda.
            </p>
            <button
              type="button"
              onClick={onCreateCharacter}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-medium cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Criar primeiro personagem
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {characters.map((char) => {
              const computed = computeCharacter(char);
              const species = COMPENDIUM.species.find((s) => s.id === char.speciesId);
              const cls = COMPENDIUM.classes.find((c) => c.id === char.classId);
              const subclass = cls?.subclasses.find((sc) => sc.id === char.subclassId);
              const isActive = char.id === activeCharacterId;
              const pending = computed.issues.filter((i) => i.severity === 'pendente').length;

              return (
                <article
                  key={char.id}
                  className={`bg-white dark:bg-[#161A22] border rounded-xl p-5 flex flex-col justify-between gap-5 transition-colors ${
                    isActive
                      ? 'border-[#7F1D1D] dark:border-[#DC4C46]'
                      : 'border-[#E2DED5] dark:border-[#262D3B] hover:border-[#B9B2A4] dark:hover:border-[#3B4559]'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-2xl font-bold text-[#1C1917] dark:text-[#F8FAFC] leading-tight">
                          {char.name.trim() || 'Personagem sem nome'}
                        </h3>
                        <p className="text-xs text-[#57534E] dark:text-[#94A3B8] mt-1">
                          {species?.name ?? '—'} · {cls?.name ?? '—'}
                          {subclass ? ` (${subclass.name})` : ''} · Nível {char.level}
                        </p>
                      </div>
                      {isActive && (
                        <span className="text-xs font-medium text-[#7F1D1D] dark:text-[#F87171]">
                          Ativo
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-4 gap-3 pt-3 border-t border-[#EFEDE7] dark:border-[#232A37] tabular-nums">
                      <div>
                        <span className="block text-[10px] text-[#57534E] dark:text-[#94A3B8]">PV</span>
                        <span className="font-mono text-sm font-bold text-[#1C1917] dark:text-white">
                          {char.currentHp}/{computed.maxHp}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] text-[#57534E] dark:text-[#94A3B8]">CA</span>
                        <span className="font-mono text-sm font-bold text-[#1C1917] dark:text-white">
                          {computed.armorClass}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] text-[#57534E] dark:text-[#94A3B8]">Init</span>
                        <span className="font-mono text-sm font-bold text-[#1C1917] dark:text-white">
                          {formatModifier(computed.initiative)}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10px] text-[#57534E] dark:text-[#94A3B8]">Prof.</span>
                        <span className="font-mono text-sm font-bold text-[#1C1917] dark:text-white">
                          {formatModifier(computed.proficiencyBonus)}
                        </span>
                      </div>
                    </div>

                    {pending > 0 && (
                      <p className="text-xs text-[#B45309] dark:text-[#FBBF24]">
                        {pending} escolha(s) pendente(s)
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#EFEDE7] dark:border-[#232A37]">
                    <button
                      type="button"
                      onClick={() => onOpenCharacter(char.id)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1C1917] dark:bg-[#B8322E] text-white text-xs font-medium hover:bg-[#33302D] dark:hover:bg-[#9E2824] cursor-pointer"
                    >
                      Abrir construtor
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onDuplicateCharacter(char.id)}
                        aria-label="Duplicar personagem"
                        title="Duplicar personagem"
                        className="p-2 rounded-lg text-[#57534E] dark:text-[#94A3B8] hover:text-[#1C1917] dark:hover:text-white hover:bg-[#FAF9F6] dark:hover:bg-[#1F2632] cursor-pointer"
                      >
                        <CopyPlus className="w-4 h-4" />
                      </button>
                      {confirmDeleteId === char.id ? (
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteCharacter(char.id);
                            setConfirmDeleteId(null);
                          }}
                          className="px-2.5 py-1.5 rounded-lg bg-[#7F1D1D] dark:bg-[#B8322E] text-white text-xs font-medium cursor-pointer"
                        >
                          Confirmar
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(char.id)}
                          aria-label="Excluir personagem"
                          title="Excluir personagem"
                          className="p-2 rounded-lg text-[#57534E] dark:text-[#94A3B8] hover:text-[#DC2626] hover:bg-[#FAF5F5] dark:hover:bg-[#2A191B] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Referência da Pasta doc/ */}
      <section className="space-y-4">
        <div className="border-b border-[#E2DED5] dark:border-[#262D3B] pb-3">
          <h2 className="font-display text-3xl font-bold text-[#1C1917] dark:text-[#F8FAFC]">
            Estrutura da pasta <span className="font-mono text-2xl">doc/</span>
          </h2>
          <p className="text-sm text-[#57534E] dark:text-[#94A3B8] mt-1">
            Adicione seu conteúdo oficial ou homebrew nos arquivos abaixo para alimentarmos o compêndio completo.
          </p>
        </div>

        <div className="bg-white dark:bg-[#161A22] border border-[#E2DED5] dark:border-[#262D3B] rounded-xl overflow-hidden divide-y divide-[#E2DED5] dark:divide-[#232A37]">
          {DOC_GUIDE_SECTIONS.map((sec) => {
            const isOpen = expandedDoc === sec.file;
            return (
              <div key={sec.file}>
                <button
                  type="button"
                  onClick={() => setExpandedDoc(isOpen ? null : sec.file)}
                  className="w-full px-5 py-3.5 flex items-center justify-between gap-4 text-left hover:bg-[#FAF9F6] dark:hover:bg-[#1C212C] cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="text-sm font-semibold text-[#1C1917] dark:text-[#F1F5F9]">
                        {sec.title}
                      </span>
                      <span className="font-mono text-xs text-[#7F1D1D] dark:text-[#F87171]">
                        {sec.file}
                      </span>
                    </div>
                    <p className="text-xs text-[#57534E] dark:text-[#94A3B8] mt-0.5 truncate">
                      {sec.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="hidden sm:inline font-mono text-xs text-[#57534E] dark:text-[#94A3B8] tabular-nums">
                      {sec.loadedCount} {sec.unitLabel}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#57534E] dark:text-[#94A3B8]" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#57534E] dark:text-[#94A3B8]" />
                    )}
                  </div>
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 pt-2 bg-[#FAF9F6] dark:bg-[#12161D] space-y-2">
                    <div className="relative">
                      <pre className="p-4 rounded-lg bg-[#0F1115] text-[#ECEEF2] border border-[#262D3B] font-mono text-xs leading-relaxed overflow-x-auto">
                        {sec.templateSnippet}
                      </pre>
                      <button
                        type="button"
                        onClick={() => handleCopyTemplate(sec.file, sec.templateSnippet)}
                        className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-white/10 hover:bg-white/20 text-white text-xs cursor-pointer"
                      >
                        {copiedFile === sec.file ? (
                          <>
                            <Check className="w-3.5 h-3.5" /> Copiado
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" /> Copiar
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
