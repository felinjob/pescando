import { useMemo, useState } from 'react';
import { ArrowRightLeft, ChevronLeft, ChevronRight, Compass, Search, X } from 'lucide-react';
import speciesData from '../data/species.json';
import { SPECIES_PLATES } from '../data/speciesImages';
import {
  filterAndPaginateSpecies,
  type SpeciesLegalRegime,
  type SpeciesRecord,
} from '../lib/speciesCatalog';
import { BackToHomeBar, WatercolorDrops } from './WatercolorAccents';
import type { AppView } from './TopNav';

const ALL_SPECIES = speciesData as SpeciesRecord[];
const BIOMES = ['Todas', 'Água Doce', 'Estuário & Costão', 'Oceânico'] as const;
const PAGE_SIZE = 9;

const LEGAL_FILTERS: Array<{
  id: 'Todos' | SpeciesLegalRegime;
  label: string;
}> = [
  { id: 'Todos', label: 'Todos os Regimes' },
  { id: 'proibida', label: 'Proibidas 2026' },
  { id: 'cr-obrigatorio', label: 'C&R Obrigatório' },
  { id: 'defeso-slot', label: 'Defeso / Janela' },
  { id: 'liberada', label: 'Liberadas' },
];

function getLegalTextTone(regime?: SpeciesLegalRegime): string {
  switch (regime) {
    case 'proibida':
      return 'text-[#C5221F] dark:text-[#F28B82]';
    case 'cr-obrigatorio':
      return 'text-[#174EA6] dark:text-[#8AB4F8]';
    case 'defeso-slot':
      return 'text-[#B06000] dark:text-[#F6C86E]';
    default:
      return 'text-[#188038] dark:text-[#7CD9A3]';
  }
}

interface SpeciesEncyclopediaViewProps {
  onNavigate: (view: AppView) => void;
}

function SpeciesPlateImage({
  speciesId,
  alt,
  className = 'w-full h-full object-contain bg-white p-2',
}: {
  speciesId: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const src = SPECIES_PLATES[speciesId];

  if (!src || failed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-[#F8F9FA] dark:bg-[#1C2733] text-[#5F6368] dark:text-[#A8B6C4] p-4 text-center">
        <Compass className="w-7 h-7 text-[#1A73E8] mb-2" aria-hidden="true" />
        <span className="text-sm font-medium text-[#1F1F1F] dark:text-[#EAECEF]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function SpeciesEncyclopediaView({ onNavigate }: SpeciesEncyclopediaViewProps) {
  const [biome, setBiome] = useState<string>('Todas');
  const [legalRegime, setLegalRegime] = useState<'Todos' | SpeciesLegalRegime>('Todos');
  const [query, setQuery] = useState<string>('');
  const [letter, setLetter] = useState<string>('Todas');
  const [page, setPage] = useState<number>(1);
  const [selectedSpecies, setSelectedSpecies] = useState<SpeciesRecord | null>(null);

  const catalog = useMemo(
    () =>
      filterAndPaginateSpecies(ALL_SPECIES, {
        biome,
        legalRegime,
        query,
        letter,
        page,
        pageSize: PAGE_SIZE,
      }),
    [biome, legalRegime, query, letter, page]
  );

  const regimeCounts = useMemo(() => {
    const counts: Record<string, number> = { Todos: ALL_SPECIES.length };
    for (const sp of ALL_SPECIES) {
      const r = sp.legalRegime ?? 'liberada';
      counts[r] = (counts[r] ?? 0) + 1;
    }
    return counts;
  }, []);

  const selectedIndex = useMemo(() => {
    if (!selectedSpecies) return -1;
    return catalog.allFiltered.findIndex((s) => s.id === selectedSpecies.id);
  }, [catalog.allFiltered, selectedSpecies]);

  const relatedConfusedSpecies = useMemo(() => {
    if (!selectedSpecies?.dontConfuseWith) return null;
    return (
      ALL_SPECIES.find((candidate) => candidate.id === selectedSpecies.dontConfuseWith?.speciesId) ??
      null
    );
  }, [selectedSpecies]);

  const handleGoToPage = (nextPage: number) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div className="bg-white dark:bg-[#111921]">
      {/* Calm Header Banner with subtle watercolor droplets */}
      <header className="relative overflow-hidden bg-[#DCE9F8] dark:bg-[#162332] border-b border-[#C6DAF2] dark:border-[#24374D]">
        <WatercolorDrops tone="cerulean" position="top-right" />
        <WatercolorDrops tone="seafoam" position="bottom-left" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-11 text-center space-y-2.5">
          <p className="text-xs font-semibold text-[#174EA6] dark:text-[#8AB4F8]">
            Almanaque Naturalista em Aquarela · Auditoria Ictiológica & Legal 2026
          </p>
          <h1 className="font-editorial text-2xl sm:text-4xl font-bold text-[#1F1F1F] dark:text-[#EAECEF] tracking-tight text-balance">
            Guia Ilustrado de {ALL_SPECIES.length} Espécies Brasileiras
          </h1>
          <p className="text-sm sm:text-base text-[#3C4043] dark:text-[#CBD5DF] max-w-2xl mx-auto leading-[1.55]">
            Fichas individuais voltadas para a direita em aquarela naturalista cobrindo água doce, estuários, costões e alto-mar, com diagnose anatômica, tralha recomendada e regime legal federal/estadual vigente em 2026.
          </p>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-7">
        {/* Filter & Search Card */}
        <section
          aria-label="Filtros do Guia de Espécies"
          className="mooc-card wc-wash-review p-4 sm:p-5 space-y-4"
        >
          {/* Row 1: Biome tabs + Search input */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filtrar por bioma">
              {BIOMES.map((b) => {
                const active = biome === b;
                return (
                  <button
                    key={b}
                    type="button"
                    onClick={() => {
                      setBiome(b);
                      setLetter('Todas');
                      setPage(1);
                    }}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#1A73E8] text-white border-[#1A73E8]'
                        : 'bg-white dark:bg-[#18222C] text-[#3C4043] dark:text-[#CBD5DF] border-[#DADCE0] dark:border-[#2E3C4C] hover:bg-[#F8F9FA] dark:hover:bg-[#1F2C38]'
                    }`}
                  >
                    {b}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="w-4 h-4 text-[#5F6368] dark:text-[#9AA7B5] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setLetter('Todas');
                  setPage(1);
                }}
                placeholder="Buscar espécie, nome científico ou isca..."
                aria-label="Buscar espécie no guia"
                className="w-full pl-9 pr-4 py-1.5 rounded-lg text-xs sm:text-sm bg-[#F8F9FA] dark:bg-[#141D26] border border-[#DADCE0] dark:border-[#2E3C4C] text-[#1F1F1F] dark:text-[#EAECEF] focus:outline-none focus:border-[#1A73E8] focus:bg-white dark:focus:bg-[#18222C]"
              />
            </div>
          </div>

          {/* Row 2: Legal Regime 2026 Segmented Controls */}
          <div
            className="pt-3 border-t border-[#F1F3F4] dark:border-[#243242] flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Filtrar por regime legal 2026"
          >
            <span className="text-xs text-[#5F6368] dark:text-[#9AA7B5] mr-1">
              Regime 2026:
            </span>
            {LEGAL_FILTERS.map((lf) => {
              const active = legalRegime === lf.id;
              return (
                <button
                  key={lf.id}
                  type="button"
                  onClick={() => {
                    setLegalRegime(lf.id);
                    setLetter('Todas');
                    setPage(1);
                  }}
                  className={`px-3 py-1 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                    active
                      ? 'bg-[#E8F0FE] dark:bg-[#1E334D] text-[#174EA6] dark:text-[#8AB4F8] border-[#AECBFA] dark:border-[#3A5E8C]'
                      : 'bg-white dark:bg-[#18222C] text-[#5F6368] dark:text-[#A8B6C4] border-[#DADCE0] dark:border-[#2E3C4C] hover:bg-[#F8F9FA] dark:hover:bg-[#1F2C38]'
                  }`}
                >
                  {lf.label} ({regimeCounts[lf.id] ?? 0})
                </button>
              );
            })}
          </div>

          {/* Row 3: A to Z Filter */}
          <div className="pt-3 border-t border-[#F1F3F4] dark:border-[#243242] flex flex-wrap items-center gap-1">
            <span className="text-xs text-[#5F6368] dark:text-[#9AA7B5] mr-1.5">A a Z:</span>
            <button
              type="button"
              onClick={() => {
                setLetter('Todas');
                setPage(1);
              }}
              className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors whitespace-nowrap ${
                letter === 'Todas'
                  ? 'bg-[#E8F0FE] dark:bg-[#1E334D] text-[#174EA6] dark:text-[#8AB4F8] border-[#AECBFA]'
                  : 'bg-white dark:bg-[#18222C] text-[#5F6368] dark:text-[#A8B6C4] border-[#DADCE0] dark:border-[#2E3C4C] hover:bg-[#F8F9FA]'
              }`}
            >
              Todas
            </button>
            {catalog.availableLetters.map((ltr) => (
              <button
                key={ltr}
                type="button"
                onClick={() => {
                  setLetter(ltr);
                  setPage(1);
                }}
                className={`min-w-[28px] h-7 px-2 rounded-md text-xs font-medium border transition-colors ${
                  letter === ltr
                    ? 'bg-[#E8F0FE] dark:bg-[#1E334D] text-[#174EA6] dark:text-[#8AB4F8] border-[#AECBFA]'
                    : 'bg-white dark:bg-[#18222C] text-[#5F6368] dark:text-[#A8B6C4] border-[#DADCE0] dark:border-[#2E3C4C] hover:bg-[#F8F9FA]'
                }`}
              >
                {ltr}
              </button>
            ))}
          </div>
        </section>

        {/* Results Meta */}
        <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-[#5F6368] dark:text-[#9AA7B5]">
          <span>
            Exibindo <strong className="text-[#1F1F1F] dark:text-[#EAECEF] tabular-nums">{catalog.items.length}</strong> de{' '}
            <strong className="text-[#1F1F1F] dark:text-[#EAECEF] tabular-nums">{catalog.totalItems}</strong> espécies · Ordem alfabética
          </span>
          <span className="tabular-nums">
            Página {catalog.page} de {catalog.totalPages}
          </span>
        </div>

        {/* Illustrated Species Grid */}
        {catalog.items.length === 0 ? (
          <div className="mooc-card p-10 text-center space-y-3 bg-[#F8F9FA] dark:bg-[#18222C]">
            <p className="text-base font-semibold text-[#1F1F1F] dark:text-[#EAECEF]">
              Nenhuma espécie encontrada para este filtro.
            </p>
            <button
              type="button"
              onClick={() => {
                setBiome('Todas');
                setLegalRegime('Todos');
                setQuery('');
                setLetter('Todas');
                setPage(1);
              }}
              className="px-4 py-1.5 rounded-full text-xs font-medium text-white bg-[#1A73E8] hover:bg-[#1557B0] transition-colors"
            >
              Limpar todos os filtros
            </button>
          </div>
        ) : (
          <section
            aria-label="Fichas ilustradas de espécies"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {catalog.items.map((sp) => (
              <article
                key={sp.id}
                className="mooc-card mooc-card-interactive flex flex-col overflow-hidden group"
              >
                <button
                  type="button"
                  onClick={() => setSelectedSpecies(sp)}
                  className="text-left focus:outline-none"
                  aria-label={`Abrir ficha completa de ${sp.commonName}`}
                >
                  <div className="aspect-[16/10] w-full wc-plate-stage border-b border-[#E8EAED] dark:border-[#273443] overflow-hidden">
                    <SpeciesPlateImage
                      speciesId={sp.id}
                      alt={`Ilustração em aquarela: ${sp.commonName} (${sp.scientificName})`}
                      className="w-full h-full object-contain bg-white p-2.5 group-hover:scale-[1.03] transition-transform duration-200"
                    />
                  </div>
                </button>

                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-1.5">
                    {/* Clean unboxed metadata with · separators (Zero-Pill Discipline) */}
                    <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 text-[11px]">
                      <span className="text-[#5F6368] dark:text-[#9AA7B5]">
                        {sp.biome}
                        {sp.stage ? ` · ${sp.stage}` : ''}
                      </span>
                      <span className="font-mono text-[#5F6368] dark:text-[#9AA7B5] tabular-nums">
                        Vara {sp.rodPowerLb[0]}–{sp.rodPowerLb[1]} lb
                      </span>
                    </div>

                    <div>
                      <h2 className="text-lg font-bold text-[#1F1F1F] dark:text-[#EAECEF] leading-snug">
                        {sp.commonName}
                      </h2>
                      <p className="italic text-xs text-[#5F6368] dark:text-[#9AA7B5]">
                        {sp.scientificName} · <span className="not-italic tabular-nums">{sp.weightRange}</span>
                      </p>
                    </div>

                    {sp.legalBadge && (
                      <p className={`text-[11px] font-semibold leading-snug ${getLegalTextTone(sp.legalRegime)}`}>
                        {sp.legalBadge}
                        {sp.sizeSlot ? (
                          <span className="font-normal text-[#5F6368] dark:text-[#A8B6C4]">
                            {' '}· {sp.sizeSlot}
                          </span>
                        ) : null}
                      </p>
                    )}

                    <p className="text-xs sm:text-sm text-[#3C4043] dark:text-[#D2DBE4] leading-[1.52] pt-0.5 line-clamp-3">
                      {sp.diagnosticTip}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#F1F3F4] dark:border-[#243242] flex items-center justify-between gap-2">
                    <span className="text-xs text-[#5F6368] dark:text-[#9AA7B5] truncate">
                      {sp.primaryLures}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedSpecies(sp)}
                      className="text-xs font-medium text-[#1A73E8] dark:text-[#8AB4F8] hover:underline whitespace-nowrap shrink-0"
                    >
                      Ver ficha
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </section>
        )}

        {/* Pagination */}
        {catalog.totalPages > 1 && (
          <nav
            aria-label="Paginação do Guia de Espécies"
            className="pt-4 flex flex-wrap items-center justify-center gap-1.5"
          >
            <button
              type="button"
              disabled={catalog.page <= 1}
              onClick={() => handleGoToPage(catalog.page - 1)}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-1 border border-[#DADCE0] dark:border-[#2E3C4C] bg-white dark:bg-[#18222C] text-[#1F1F1F] dark:text-[#EAECEF] hover:bg-[#F8F9FA] disabled:opacity-40 transition-colors whitespace-nowrap"
            >
              <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Anterior</span>
            </button>

            {Array.from({ length: catalog.totalPages }, (_, i) => i + 1).map((pageNum) => {
              const isCurrent = pageNum === catalog.page;
              return (
                <button
                  key={pageNum}
                  type="button"
                  aria-current={isCurrent ? 'page' : undefined}
                  aria-label={`Ir para página ${pageNum}`}
                  onClick={() => handleGoToPage(pageNum)}
                  className={`w-8 h-8 rounded-full text-xs font-medium border transition-colors tabular-nums ${
                    isCurrent
                      ? 'bg-[#1A73E8] text-white border-[#1A73E8]'
                      : 'bg-white dark:bg-[#18222C] text-[#1F1F1F] dark:text-[#EAECEF] border-[#DADCE0] dark:border-[#2E3C4C] hover:bg-[#F8F9FA]'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            <button
              type="button"
              disabled={catalog.page >= catalog.totalPages}
              onClick={() => handleGoToPage(catalog.page + 1)}
              className="px-3.5 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-1 border border-[#DADCE0] dark:border-[#2E3C4C] bg-white dark:bg-[#18222C] text-[#1F1F1F] dark:text-[#EAECEF] hover:bg-[#F8F9FA] disabled:opacity-40 transition-colors whitespace-nowrap"
            >
              <span>Próxima</span>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </nav>
        )}

        <BackToHomeBar
          onBackHome={() => onNavigate('home')}
          contextNote={`${ALL_SPECIES.length} espécies auditadas e ilustradas em aquarela · consulta aberta`}
        />
      </div>

      {/* Species Detail Dialog with Prev/Next Navigation, Cross-Reference Jump & Full Dark Mode */}
      {selectedSpecies && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="species-modal-title"
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          onClick={() => setSelectedSpecies(null)}
        >
          <div
            className="bg-white dark:bg-[#18222C] rounded-2xl border border-[#DADCE0] dark:border-[#2E3C4C] shadow-xl max-w-3xl w-full max-h-[92vh] overflow-y-auto my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 bg-white dark:bg-[#18222C] border-b border-[#E8EAED] dark:border-[#273443] px-5 py-4 flex items-center justify-between gap-4">
              <div className="min-w-0 space-y-0.5">
                <p className="text-xs text-[#5F6368] dark:text-[#9AA7B5] tabular-nums">
                  {selectedSpecies.biome}
                  {selectedSpecies.stage ? ` · ${selectedSpecies.stage}` : ''} · Vara{' '}
                  {selectedSpecies.rodPowerLb[0]}–{selectedSpecies.rodPowerLb[1]} lb
                </p>
                <h2
                  id="species-modal-title"
                  className="text-xl font-bold text-[#1F1F1F] dark:text-[#EAECEF] truncate"
                >
                  {selectedSpecies.commonName}
                </h2>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {selectedIndex >= 0 && catalog.allFiltered.length > 1 && (
                  <>
                    <button
                      type="button"
                      disabled={selectedIndex <= 0}
                      onClick={() => setSelectedSpecies(catalog.allFiltered[selectedIndex - 1])}
                      aria-label="Espécie anterior"
                      className="w-9 h-9 rounded-full inline-flex items-center justify-center border border-[#DADCE0] dark:border-[#2E3C4C] bg-white dark:bg-[#141D26] text-[#3C4043] dark:text-[#EAECEF] hover:bg-[#F1F3F4] disabled:opacity-35 transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      disabled={selectedIndex >= catalog.allFiltered.length - 1}
                      onClick={() => setSelectedSpecies(catalog.allFiltered[selectedIndex + 1])}
                      aria-label="Próxima espécie"
                      className="w-9 h-9 rounded-full inline-flex items-center justify-center border border-[#DADCE0] dark:border-[#2E3C4C] bg-white dark:bg-[#141D26] text-[#3C4043] dark:text-[#EAECEF] hover:bg-[#F1F3F4] disabled:opacity-35 transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedSpecies(null)}
                  aria-label="Fechar ficha da espécie"
                  className="w-9 h-9 rounded-full inline-flex items-center justify-center bg-[#F1F3F4] dark:bg-[#243242] hover:bg-[#E8EAED] text-[#3C4043] dark:text-[#EAECEF] transition-colors"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Watercolor Plate Stage (kept on warm museum paper for watercolor fidelity) */}
            <div className="aspect-[16/9] w-full wc-plate-stage border-b border-[#E8EAED] dark:border-[#273443] overflow-hidden">
              <SpeciesPlateImage
                speciesId={selectedSpecies.id}
                alt={`Ilustração em aquarela: ${selectedSpecies.commonName}`}
                className="w-full h-full object-contain bg-white p-4"
              />
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-7 space-y-5 bg-white dark:bg-[#18222C]">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#F1F3F4] dark:border-[#273443] pb-3">
                <div className="space-y-0.5">
                  <p className="italic text-sm text-[#5F6368] dark:text-[#A8B6C4]">
                    {selectedSpecies.scientificName}
                    {selectedSpecies.huntingArchetype ? (
                      <span className="not-italic"> · Arquétipo: {selectedSpecies.huntingArchetype}</span>
                    ) : null}
                  </p>
                  {selectedSpecies.legalBadge && (
                    <p className={`text-xs font-semibold ${getLegalTextTone(selectedSpecies.legalRegime)}`}>
                      {selectedSpecies.legalBadge}
                      {selectedSpecies.sizeSlot ? (
                        <span className="font-normal text-[#5F6368] dark:text-[#A8B6C4]">
                          {' '}· {selectedSpecies.sizeSlot}
                        </span>
                      ) : null}
                    </p>
                  )}
                </div>
                <span className="font-mono text-xs font-semibold text-[#1A73E8] dark:text-[#8AB4F8] tabular-nums">
                  Porte típico: {selectedSpecies.weightRange}
                </span>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm leading-[1.55]">
                <div className="space-y-1">
                  <dt className="text-xs font-semibold text-[#188038] dark:text-[#7CD9A3]">
                    Onde encontrar (Habitat)
                  </dt>
                  <dd className="text-[#202124] dark:text-[#DCE3EA]">{selectedSpecies.habitat}</dd>
                </div>

                <div className="space-y-1">
                  <dt className="text-xs font-semibold text-[#188038] dark:text-[#7CD9A3]">
                    Iscas e Apresentações
                  </dt>
                  <dd className="text-[#202124] dark:text-[#DCE3EA]">{selectedSpecies.primaryLures}</dd>
                </div>

                <div className="space-y-1">
                  <dt className="text-xs font-semibold text-[#1A73E8] dark:text-[#8AB4F8]">
                    Diagnose Anatômica e Técnica
                  </dt>
                  <dd className="text-[#202124] dark:text-[#DCE3EA]">{selectedSpecies.diagnosticTip}</dd>
                </div>

                <div className="space-y-1">
                  <dt className="text-xs font-semibold text-[#C5221F] dark:text-[#F28B82]">
                    Biologia e Legislação 2026
                  </dt>
                  <dd className="text-[#202124] dark:text-[#DCE3EA]">{selectedSpecies.biologyAndLaw}</dd>
                </div>
              </dl>

              {selectedSpecies.dontConfuseWith && (
                <div className="rounded-xl border border-[#DADCE0] dark:border-[#2E3C4C] bg-[#F8F9FA] dark:bg-[#141D26] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-0.5 text-xs sm:text-sm">
                    <p className="font-semibold text-[#1F1F1F] dark:text-[#EAECEF]">
                      Não confunda na beira d’água
                    </p>
                    <p className="text-[#3C4043] dark:text-[#CBD5DF] leading-relaxed">
                      {selectedSpecies.dontConfuseWith.label}
                    </p>
                  </div>
                  {relatedConfusedSpecies && (
                    <button
                      type="button"
                      onClick={() => setSelectedSpecies(relatedConfusedSpecies)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-[#1A73E8] text-white hover:bg-[#1557B0] transition-colors whitespace-nowrap shrink-0"
                    >
                      <ArrowRightLeft className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Comparar com {relatedConfusedSpecies.commonName}</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
