import { useMemo, useState } from 'react';
import { AlertTriangle, ArrowRight, CheckCircle2, Fish, Scale } from 'lucide-react';
import { EditorialPlate, type PlateInteractiveItem } from '../EditorialPlate';
import { CONSERVATION_CHART_DATA } from '../../data/courseContent';
import legislationData from '../../data/legislation2026.json';
import { HookAnatomyDiagram, type HookDiagramMode } from './HookAnatomyDiagram';
import { LabTabs } from './LabTabs';
import type { AppView } from '../TopNav';

interface ConservationLabProps {
  onNavigate: (view: AppView) => void;
}

interface LawRow {
  id: string;
  commonName: string;
  scientificName: string;
  statusMMA2026: string;
  regimeCategory: string;
  legalBasis: string;
  regime2026: string;
  minMaxSize: string;
  notes: string;
}

const LAW_ROWS = legislationData as LawRow[];

type ConservationTab = 'hooks' | 'science' | 'barotrauma' | 'law2026';

const CONSERVATION_TABS: { id: ConservationTab; label: string }[] = [
  { id: 'hooks', label: '1. Circle 0° vs Offset 15°' },
  { id: 'science', label: '2. Regra dos 10s e Cooke' },
  { id: 'barotrauma', label: '3. Barotrauma (Lei de Boyle)' },
  { id: 'law2026', label: '4. Quadro Legal 2026 (17)' },
];

const HOOK_PLATE_ITEMS: PlateInteractiveItem[] = [
  {
    id: 'circle',
    label: 'Circle Inline (0°)',
    title: 'Circle Hook Inline (0°): Engate Limpo no Canto da Boca',
    metric: '85% canto da boca · 2% garganta · 4% sangramento · Nunca dê tranco seco',
    detail:
      'A ponta virada a 90° em direção à haste forma um perfil fechado: quando o peixe engole a isca natural e nada, o anzol desliza para fora do esôfago sem rasgar tecidos e só pivota ao encontrar a dobra da mandíbula (comissura labial). Para fisgar, apenas empurre a alavanca para Strike ou recolha firme até a vara envergar.',
  },
  {
    id: 'offset',
    label: 'Circle Offset (15°)',
    title: 'Circle Hook Offset (15° torcido): A Armadilha Silenciosa',
    metric: '52% boca · 44% engolimento profundo · Taxa semelhante ao Anzol J',
    detail:
      'Apenas 15° de torção lateral já expõem a ponta para fora do plano da haste, fazendo o anzol enganchar na garganta e nas guelras antes de chegar ao canto da boca. Teste na loja apoiando o anzol numa mesa plana: um verdadeiro Circle Inline (0°) encosta inteiro sem levantar a ponta.',
  },
  {
    id: 'jhook',
    label: 'Anzol J Comum',
    title: 'Anzol J Tradicional: Ponta Paralela à Haste',
    metric: '27% boca · 44% esôfago/guelras · 26% sangramento em isca natural',
    detail:
      'Como a ponta aponta paralelamente à haste com abertura livre, qualquer puxão em isca natural crava fundo no primeiro tecido mole da garganta. Se o peixe engolir fundo, corte a linha rente em vez de arrancar com alicate. Reserve o Anzol J (de preferência com farpa amassada) para iscas artificiais ativas trabalhadas com linha esticada.',
  },
];

export function ConservationLab({ onNavigate }: ConservationLabProps) {
  const [activeTab, setActiveTab] = useState<ConservationTab>('hooks');
  const [hookMode, setHookMode] = useState<HookDiagramMode>('circle');
  const [captureDepthM, setCaptureDepthM] = useState<number>(45);
  const [lawFilter, setLawFilter] = useState<string>('todos');

  const filteredLawRows = useMemo(() => {
    if (lawFilter === 'todos') return LAW_ROWS;
    return LAW_ROWS.filter((r) => r.regimeCategory === lawFilter);
  }, [lawFilter]);

  const barotrauma = useMemo(() => {
    const pressureAtDepthAtm = 1 + captureDepthM / 10;
    const gasExpansionRatio = Number(pressureAtDepthAtm.toFixed(1));
    const severity =
      captureDepthM >= 40 ? 'alto' : captureDepthM >= 20 ? 'moderado' : 'baixo';
    return { pressureAtDepthAtm, gasExpansionRatio, severity };
  }, [captureDepthM]);

  return (
    <div className="space-y-4">
      <LabTabs
        tabs={CONSERVATION_TABS}
        activeId={activeTab}
        onChange={(id) => setActiveTab(id as ConservationTab)}
        ariaLabel="Práticas interativas de conservação e anatomia do anzol"
      />

      {activeTab === 'hooks' && (
        <section>
          <EditorialPlate
            alt="Comparação anatômica exata entre Circle Hook Inline engatado no canto da boca e Anzol J cravado profundamente na garganta"
            figureCode="PRANCHA 5.1 · BIO-ANZOL"
            items={HOOK_PLATE_ITEMS}
            activeId={hookMode}
            onSelect={(id) => setHookMode(id as HookDiagramMode)}
            showImagePins={false}
            customGraphic={
              <HookAnatomyDiagram activeMode={hookMode} onSelectMode={setHookMode} />
            }
          />
        </section>
      )}

      {activeTab === 'science' && (
      <section className="mooc-card p-4 sm:p-5 space-y-4">
        <div className="border-b border-[#E8EAED] pb-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#188038]">
            Evidência Científica · Cooke et al. (2022)
          </p>
          <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] mt-1 tracking-tight">
            Números Reais de Sobrevivência no Pesque-e-Solte
          </h3>
          <p className="text-sm text-[#5F6368] mt-1 leading-[1.5]">
            Comparativo empírico entre geometria do anzol e práticas de manejo no momento da soltura.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-3.5">
            <h4 className="text-base font-semibold text-[#1F1F1F]">
              Taxa de Fisgada na Boca vs. Profunda (Esôfago e Guelra)
            </h4>
            <div className="space-y-3">
              {CONSERVATION_CHART_DATA.hookGeometry.map((row) => (
                <div key={row.label} className="p-4 bg-[#F8F9FA] border border-[#E8EAED] rounded-xl space-y-2.5">
                  <div className="flex items-baseline justify-between gap-2 text-sm">
                    <span className="font-semibold text-[#1F1F1F]">{row.label}</span>
                    <span className="font-mono text-xs text-[#5F6368] tabular-nums">
                      Boca {row.mouthPct}% · Fundo {row.gutPct}%
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <div className="h-2.5 w-full bg-[#E8EAED] rounded-full overflow-hidden flex">
                      <div
                        className="h-full bg-[#188038] rounded-full"
                        style={{ width: `${row.mouthPct}%` }}
                        title={`Boca: ${row.mouthPct}%`}
                      />
                    </div>
                    <div className="h-2.5 w-full bg-[#E8EAED] rounded-full overflow-hidden flex">
                      <div
                        className="h-full bg-[#C5221F] rounded-full"
                        style={{ width: `${row.gutPct}%` }}
                        title={`Profunda: ${row.gutPct}%`}
                      />
                    </div>
                  </div>
                  <p className="text-xs text-[#5F6368]">{row.note}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-4 text-xs text-[#5F6368]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#188038] inline-block" aria-hidden="true" />
                Fisgada limpa na boca
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#C5221F] inline-block" aria-hidden="true" />
                Fisgada profunda (alto risco)
              </span>
            </div>
          </div>

          <div className="space-y-3.5">
            <h4 className="text-base font-semibold text-[#1F1F1F]">
              Lesão Pós-Captura por Conduta do Pescador
            </h4>
            <div className="space-y-3">
              {CONSERVATION_CHART_DATA.cookeHandling.map((item) => (
                <div key={item.label} className="p-4 bg-[#F8F9FA] border border-[#E8EAED] rounded-xl space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-[#1F1F1F]">{item.label}</span>
                    <span className="font-mono text-xs font-semibold text-[#188038] tabular-nums">
                      {item.injuryPct}% lesão ({item.comparison})
                    </span>
                  </div>
                  <div className="h-2 w-full bg-[#E8EAED] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#1A73E8] rounded-full"
                      style={{ width: `${Math.max(4, item.injuryPct)}%` }}
                    />
                  </div>
                  <p className="text-xs text-[#5F6368] leading-[1.5]">{item.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      )}

      {activeTab === 'barotrauma' && (
      <section className="mooc-card p-4 sm:p-5 space-y-4">
        <div className="border-b border-[#E8EAED] pb-3 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#C5221F]">
              Física da Profundidade · Lei de Boyle
            </p>
            <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] mt-1 tracking-tight">
              Simulador de Barotrauma e Descompressor
            </h3>
          </div>
          <span className="font-mono text-xs text-[#5F6368] bg-[#F1F3F4] px-2.5 py-1 rounded-full tabular-nums">
            +1 atm a cada 10 metros
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-6 space-y-3">
            <div className="flex justify-between text-sm">
              <label htmlFor="baro-depth" className="font-medium text-[#1F1F1F]">
                Profundidade de captura do peixe de fundo
              </label>
              <span className="font-mono font-semibold text-[#1A73E8] tabular-nums">
                {captureDepthM} metros
              </span>
            </div>
            <input
              id="baro-depth"
              type="range"
              min={5}
              max={120}
              step={5}
              value={captureDepthM}
              onChange={(e) => setCaptureDepthM(Number(e.target.value))}
              className="w-full h-1.5 accent-[#1A73E8] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono text-[#5F6368]">
              <span>5 m (raso)</span>
              <span>30 m (alerta)</span>
              <span>120 m (parcel fundo)</span>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#F8F9FA] border border-[#E8EAED] rounded-xl p-4 sm:p-5 space-y-3">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <p className="text-xs text-[#5F6368]">Expansão do gás ao chegar à superfície</p>
                <p className="font-mono text-3xl font-semibold text-[#1A73E8] tabular-nums mt-0.5">
                  {barotrauma.gasExpansionRatio}× o volume
                </p>
              </div>
              <div className="text-right font-mono text-xs text-[#5F6368] tabular-nums">
                {barotrauma.pressureAtDepthAtm.toFixed(1)} atm → 1,0 atm
              </div>
            </div>

            <div className="pt-3 border-t border-[#E8EAED] flex items-start gap-2.5 text-xs">
              {barotrauma.severity === 'baixo' ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-[#188038] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-[#3C4043] leading-[1.52]">
                    <strong className="text-[#1F1F1F]">Risco baixo (&lt;20 m):</strong> a maioria das espécies consegue equalizar sozinha. Solte rápido com apoio horizontal.
                  </p>
                </>
              ) : (
                <>
                  <AlertTriangle className="w-4 h-4 text-[#C5221F] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-[#3C4043] leading-[1.52]">
                    <strong className="text-[#1F1F1F]">Barotrauma {barotrauma.severity} ({captureDepthM} m):</strong> use dispositivo descompressor (SeaQualizer ou peso invertido) para devolver o peixe ao fundo. Estudos da USF (2023) mostram que o descompressor dobra a sobrevivência em comparação com a punção por agulha.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
      )}

      {activeTab === 'law2026' && (
        <section className="mooc-card p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E8EAED] pb-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#174EA6]">
                Portarias GM/MMA 1.666, 1.667 e 1.748/2026 · Port. 59-C/2018 · IN 12/2005
              </p>
              <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] mt-1 tracking-tight">
                Consulta Rápida de Regimes Legais 2026
              </h3>
            </div>
            <Scale className="w-5 h-5 text-[#174EA6] shrink-0" aria-hidden="true" />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'todos', label: 'Todos (17)' },
              { id: 'proibido', label: 'Captura Proibida 2026' },
              { id: 'pesque-e-solte', label: '100% Pesque-e-Solte' },
              { id: 'cota-e-tamanho', label: 'Cota, Medida e Defeso' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setLawFilter(f.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  lawFilter === f.id
                    ? 'bg-[#174EA6] text-white border-[#174EA6]'
                    : 'bg-white text-[#3C4043] border-[#DADCE0] hover:border-[#174EA6]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredLawRows.map((item) => (
              <div
                key={item.id}
                className="p-3.5 rounded-xl bg-[#F8F9FA] border border-[#E8EAED] space-y-1.5"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#1F1F1F]">{item.commonName}</h4>
                  <span className="text-[11px] font-mono text-[#5F6368] shrink-0">
                    {item.statusMMA2026}
                  </span>
                </div>
                <p className="text-xs italic text-[#5F6368]">{item.scientificName} · {item.legalBasis}</p>
                <p className="text-xs font-medium text-[#1F1F1F]">{item.regime2026}</p>
                <p className="text-xs text-[#3C4043] leading-relaxed">{item.notes}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="bg-[#E8F0FE] border border-[#D2E3FC] rounded-xl px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <p className="text-xs font-semibold text-[#174EA6]">
            Almanaque Naturalista em Aquarela · 47 Espécies Brasileiras Auditadas
          </p>
          <p className="text-xs sm:text-sm text-[#3C4043] leading-[1.45]">
            Explore o catálogo completo de A a Z com regime legal 2026, diagnósticos anti-confusão e medidas mínimas.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('species')}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-medium text-white bg-[#1A73E8] hover:bg-[#1557B0] transition-colors shrink-0"
        >
          <Fish className="w-4 h-4" aria-hidden="true" />
          <span>Abrir Guia de 47 Espécies</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </section>
    </div>
  );
}
