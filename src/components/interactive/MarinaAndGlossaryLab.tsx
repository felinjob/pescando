import { useMemo, useState } from 'react';
import {
  Backpack,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Eye,
  Search,
  ShieldAlert,
  Square,
} from 'lucide-react';
import {
  BACKPACK_CHECKLISTS,
  BEGINNER_TEN_ERRORS,
  DECK_ETIQUETTE_RULES,
  POST_SALTWATER_STEPS,
  SAFETY_PROTOCOLS,
  SMART_PIER_QUESTIONS,
} from '../../data/courseContent';
import glossaryData from '../../data/glossary.json';
import fsrsPromptsData from '../../data/fsrs-prompts.json';
import { useCourse } from '../../context/CourseContext';
import { LabTabs } from './LabTabs';

type MarinaTab = 'saltwater' | 'backpack' | 'safety' | 'flashcards' | 'etiquette' | 'glossary';

interface GlossaryEntry {
  id: string;
  term: string;
  category: string;
  shortDef: string;
  causalMechanism: string;
}

interface FlashcardPrompt {
  id: string;
  module: string;
  type: string;
  question: string;
  answer: string;
  mnemonicCue: string;
}

const GLOSSARY_LIST = glossaryData as GlossaryEntry[];
const FLASHCARDS = fsrsPromptsData as FlashcardPrompt[];

const MARINA_TABS: { id: MarinaTab; label: string }[] = [
  { id: 'saltwater', label: '1. Pós-Mar' },
  { id: 'backpack', label: '2. Mochila' },
  { id: 'safety', label: '3. Segurança' },
  { id: 'flashcards', label: `4. Flashcards (${FLASHCARDS.length})` },
  { id: 'etiquette', label: '5. Erros e Etiqueta' },
  { id: 'glossary', label: `6. Glossário (${GLOSSARY_LIST.length})` },
];

export function MarinaAndGlossaryLab() {
  const { checklistSteps, toggleChecklistStep } = useCourse();
  const [activeTab, setActiveTab] = useState<MarinaTab>('saltwater');
  const [searchTerm, setSearchTerm] = useState('');

  const [activeKitId, setActiveKitId] = useState<string>(BACKPACK_CHECKLISTS[0].id);
  const [packedItems, setPackedItems] = useState<Record<string, boolean>>({});

  const [cardIndex, setCardIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const activeKit =
    BACKPACK_CHECKLISTS.find((k) => k.id === activeKitId) ?? BACKPACK_CHECKLISTS[0];
  const packedInKit = activeKit.items.filter((item) => packedItems[`${activeKit.id}:${item}`]).length;
  const currentCard = FLASHCARDS[cardIndex] ?? FLASHCARDS[0];

  const filteredGlossary = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return GLOSSARY_LIST;
    return GLOSSARY_LIST.filter(
      (g) =>
        g.term.toLowerCase().includes(q) ||
        g.shortDef.toLowerCase().includes(q) ||
        g.causalMechanism.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q)
    );
  }, [searchTerm]);

  const completedCount = POST_SALTWATER_STEPS.filter((s) => checklistSteps.includes(s.id)).length;

  const goCard = (delta: number) => {
    setShowAnswer(false);
    setCardIndex((prev) => (prev + delta + FLASHCARDS.length) % FLASHCARDS.length);
  };

  return (
    <div className="space-y-4">
      <LabTabs
        tabs={MARINA_TABS}
        activeId={activeTab}
        onChange={(id) => setActiveTab(id as MarinaTab)}
        ariaLabel="Práticas interativas de manutenção, segurança e glossário"
      />

      {/* 1. Post-Saltwater Maintenance Checklist */}
      {activeTab === 'saltwater' && (
      <section className="mooc-card p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#E8EAED]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#188038]">
              Ritual de Cais · Salvo na sua conta
            </p>
            <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] mt-1 tracking-tight">
              Checklist Pós-Mar em 5 Passos
            </h3>
            <p className="text-sm text-[#5F6368] mt-1 leading-[1.5]">
              Marque cada etapa ao voltar da água salgada para proteger rolamentos e discos de freio.
            </p>
          </div>
          <span className="font-mono text-xs text-[#174EA6] bg-[#E8F0FE] px-2.5 py-1 rounded-full font-medium tabular-nums">
            {completedCount} / {POST_SALTWATER_STEPS.length} concluídos
          </span>
        </div>

        <div className="space-y-2">
          {POST_SALTWATER_STEPS.map((step) => {
            const checked = checklistSteps.includes(step.id);
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => void toggleChecklistStep(step.id)}
                aria-pressed={checked}
                className={`w-full text-left p-3.5 rounded-xl border transition-colors flex items-start gap-3 ${
                  checked
                    ? 'bg-[#E6F4EA] border-[#A8DAB5]'
                    : 'bg-[#F8F9FA] border-[#E8EAED] hover:border-[#1A73E8]'
                }`}
              >
                {checked ? (
                  <CheckSquare className="w-5 h-5 text-[#188038] shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <Square className="w-5 h-5 text-[#5F6368] shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <div>
                  <p
                    className={`text-sm font-semibold ${
                      checked ? 'line-through text-[#5F6368]' : 'text-[#1F1F1F]'
                    }`}
                  >
                    {step.title}
                  </p>
                  <p className="text-xs sm:text-sm text-[#5F6368] mt-0.5 leading-[1.5]">
                    {step.detail}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
      )}

      {/* 2. Pre-Trip Backpack Checklist */}
      {activeTab === 'backpack' && (
      <section className="mooc-card p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#E8EAED]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#1A73E8] inline-flex items-center gap-1.5">
              <Backpack className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Antes de Sair de Casa · Checklist de Mochila</span>
            </p>
            <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] mt-1 tracking-tight">
              O Que Levar por Modalidade
            </h3>
            <p className="text-sm text-[#5F6368] mt-1 leading-[1.5]">
              Escolha onde você vai pescar e confira item por item para não esquecer nada essencial.
            </p>
          </div>
          <span className="font-mono text-xs font-medium text-[#174EA6] bg-[#E8F0FE] px-2.5 py-1 rounded-full tabular-nums">
            {packedInKit} / {activeKit.items.length} na mochila
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {BACKPACK_CHECKLISTS.map((kit) => {
            const active = kit.id === activeKit.id;
            return (
              <button
                key={kit.id}
                type="button"
                onClick={() => setActiveKitId(kit.id)}
                aria-pressed={active}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                  active
                    ? 'bg-[#1A73E8] text-white border-[#1A73E8]'
                    : 'bg-white text-[#3C4043] border-[#DADCE0] hover:border-[#1A73E8]'
                }`}
              >
                {kit.label}
              </button>
            );
          })}
        </div>

        <div className="space-y-2.5">
          <p className="text-xs text-[#5F6368]">{activeKit.subtitle}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {activeKit.items.map((item) => {
              const key = `${activeKit.id}:${item}`;
              const checked = Boolean(packedItems[key]);
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={checked}
                  onClick={() => setPackedItems((prev) => ({ ...prev, [key]: !prev[key] }))}
                  className={`text-left p-3 rounded-xl border transition-colors flex items-start gap-2.5 ${
                    checked
                      ? 'bg-[#E6F4EA] border-[#A8DAB5]'
                      : 'bg-[#F8F9FA] border-[#E8EAED] hover:border-[#1A73E8]'
                  }`}
                >
                  {checked ? (
                    <CheckSquare className="w-4 h-4 text-[#188038] shrink-0 mt-0.5" aria-hidden="true" />
                  ) : (
                    <Square className="w-4 h-4 text-[#5F6368] shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <span
                    className={`text-xs sm:text-sm leading-snug ${
                      checked ? 'line-through text-[#5F6368]' : 'text-[#1F1F1F]'
                    }`}
                  >
                    {item}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>
      )}

      {/* 3. Safety Protocol */}
      {activeTab === 'safety' && (
      <section className="mooc-card border-[#F6AEA9] p-4 sm:p-5 space-y-4">
        <div className="border-b border-[#E8EAED] pb-3 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#C5221F]">
              Protocolo de Segurança e Primeiros Socorros
            </p>
            <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] mt-1 tracking-tight">
              Anzol na Pele, Costão, Raios e Sol
            </h3>
            <p className="text-sm text-[#5F6368] mt-1 leading-[1.5]">
              Agir com calma nos três incidentes mais comuns evita complicações desnecessárias na água.
            </p>
          </div>
          <ShieldAlert className="w-5 h-5 text-[#C5221F] hidden sm:block shrink-0" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {SAFETY_PROTOCOLS.map((proto) => (
            <article key={proto.id} className="p-4 bg-[#F8F9FA] border border-[#E8EAED] rounded-xl space-y-2.5 flex flex-col">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-[#C5221F]">
                {proto.badge}
              </span>
              <h4 className="text-base font-semibold text-[#1F1F1F] leading-snug">{proto.title}</h4>
              <p className="text-xs sm:text-sm text-[#3C4043] leading-[1.5]">{proto.summary}</p>
              <ul className="space-y-1.5 text-xs text-[#5F6368] leading-[1.5] list-disc pl-4 pt-2 border-t border-[#E8EAED]">
                {proto.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
      )}

      {/* 4. Active Review Flashcard Deck */}
      {activeTab === 'flashcards' && (
      <section className="mooc-card p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#E8EAED]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#1A73E8]">
              Revisão Ativa Pré-Prova · {FLASHCARDS.length} Cartões
            </p>
            <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] mt-1 tracking-tight">
              Deck de Memória Rápida do Curso
            </h3>
            <p className="text-sm text-[#5F6368] mt-1 leading-[1.5]">
              Teste sua memória antes da Prova Final: formule a resposta mentalmente e depois revele o cartão.
            </p>
          </div>
          <span className="font-mono text-xs font-medium text-[#174EA6] bg-[#E8F0FE] px-2.5 py-1 rounded-full tabular-nums">
            Cartão {String(cardIndex + 1).padStart(2, '0')} / {FLASHCARDS.length}
          </span>
        </div>

        <div className="bg-[#F8F9FA] border border-[#E8EAED] rounded-xl p-5 sm:p-6 space-y-4 min-h-[190px] flex flex-col justify-between">
          <div className="space-y-2.5">
            <span className="font-mono text-[11px] uppercase text-[#188038] font-medium">
              {currentCard.module.replace('cap-', 'Referência Módulo ')}
            </span>
            <p className="text-lg sm:text-xl font-semibold text-[#1F1F1F] leading-snug">
              {currentCard.question}
            </p>
          </div>

          {showAnswer ? (
            <div className="pt-3.5 border-t border-[#E8EAED] space-y-2">
              <p className="text-sm text-[#3C4043] leading-[1.54]">{currentCard.answer}</p>
              <p className="font-mono text-xs text-[#188038] font-medium">
                Atalho de memória: {currentCard.mnemonicCue}
              </p>
            </div>
          ) : (
            <div className="pt-1">
              <button
                type="button"
                onClick={() => setShowAnswer(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium text-white bg-[#1A73E8] hover:bg-[#1557B0] transition-colors"
              >
                <Eye className="w-4 h-4" aria-hidden="true" />
                <span>Mostrar Resposta</span>
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => goCard(-1)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border border-[#DADCE0] bg-white text-[#3C4043] hover:bg-[#F1F3F4] transition-colors"
          >
            <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Anterior</span>
          </button>
          <button
            type="button"
            onClick={() => goCard(1)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border border-[#DADCE0] bg-white text-[#3C4043] hover:bg-[#F1F3F4] transition-colors"
          >
            <span>Próximo cartão</span>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </section>
      )}

      {/* 5. 10 Classic Beginner Errors + Deck Etiquette & 6 Smart Pier Questions */}
      {activeTab === 'etiquette' && (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section className="mooc-card p-4 sm:p-5 space-y-3">
          <h3 className="text-xl font-semibold text-[#1F1F1F] tracking-tight">
            Os 10 Erros Clássicos do Iniciante
          </h3>
          <div className="divide-y divide-[#E8EAED]">
            {BEGINNER_TEN_ERRORS.map((item, idx) => (
              <div key={item.error} className="py-2.5 space-y-1 text-xs sm:text-sm">
                <p className="font-semibold text-[#C5221F]">
                  {String(idx + 1).padStart(2, '0')}. {item.error}
                </p>
                <p className="text-[#3C4043] leading-[1.5]">{item.fix}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="space-y-6">
          <section className="mooc-card p-5 sm:p-6 space-y-3.5">
            <h3 className="text-xl font-semibold text-[#1F1F1F] tracking-tight">
              Etiqueta de Convés e Tradições Náuticas
            </h3>
            <div className="divide-y divide-[#E8EAED]">
              {DECK_ETIQUETTE_RULES.map((item) => (
                <div key={item.error} className="py-2.5 space-y-1 text-xs sm:text-sm">
                  <p className="text-[#C5221F] font-semibold">Evite: {item.error}</p>
                  <p className="text-[#3C4043] leading-[1.5]">
                    <strong className="text-[#188038]">Faça:</strong> {item.fix}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mooc-card p-5 sm:p-6 space-y-3">
            <h3 className="text-lg font-semibold text-[#1F1F1F] tracking-tight">
              6 Perguntas Inteligentes para Fazer no Cais
            </h3>
            <ol className="space-y-2 text-xs sm:text-sm text-[#3C4043] list-decimal pl-5 leading-[1.52]">
              {SMART_PIER_QUESTIONS.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ol>
          </section>
        </div>
      </div>
      )}

      {/* 6. Searchable 38-Term Technical Glossary */}
      {activeTab === 'glossary' && (
      <section className="mooc-card p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-3 border-b border-[#E8EAED]">
          <div>
            <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] tracking-tight">
              Glossário Técnico ({GLOSSARY_LIST.length} Verbetes)
            </h3>
            <p className="text-sm text-[#5F6368] mt-1 leading-[1.5]">
              Pesquise expressões de rio, praia, convés, eletrônica e iate clubes.
            </p>
          </div>
          <div className="relative w-full md:w-72">
            <Search
              className="w-4 h-4 text-[#5F6368] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar termo técnico..."
              aria-label="Buscar no glossário técnico"
              className="w-full pl-9 pr-3.5 py-2 rounded-full text-sm bg-[#F8F9FA] border border-[#DADCE0] text-[#1F1F1F] focus:outline-none focus:border-[#1A73E8] focus:bg-white transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filteredGlossary.map((entry) => (
            <div key={entry.id} className="p-4 bg-[#F8F9FA] border border-[#E8EAED] rounded-xl space-y-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <h4 className="text-sm sm:text-base font-semibold text-[#1F1F1F]">{entry.term}</h4>
                <span className="text-[11px] font-mono text-[#1A73E8]">{entry.category}</span>
              </div>
              <p className="text-xs sm:text-sm text-[#3C4043] leading-[1.52]">{entry.shortDef}</p>
              {entry.causalMechanism && (
                <p className="text-xs text-[#5F6368] leading-[1.5] pt-1.5 border-t border-[#E8EAED]">
                  <strong className="font-semibold text-[#1F1F1F]">Por quê:</strong>{' '}
                  {entry.causalMechanism}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>
      )}
    </div>
  );
}
