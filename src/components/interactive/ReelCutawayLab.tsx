import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Wrench } from 'lucide-react';
import { EditorialPlate } from '../EditorialPlate';
import {
  KNOT_RETENTION_DATA,
  LINE_COMPARISON,
  PLATES,
  REEL_50W_DUEL,
  REEL_HOTSPOTS,
  SPOOL_LAYERS,
} from '../../data/courseContent';
import peLinesData from '../../data/pe-lines.json';
import {
  calculateEmptySpoolTension,
  calculateRetrievalSpeed,
  calculateStrikeDrag,
  estimatePeLine,
} from '../../lib/fishingMath';

type WorkshopTab = 'drag' | 'pe-cpt';

const DRAG_PRESETS = [
  { label: 'Tucunaré / Robalo (20 lb · cheia)', cls: 20, fill: 90 },
  { label: 'Marlin em corrida (50 lb · metade)', cls: 50, fill: 50 },
  { label: 'Atum no fundo (80 lb · crítica 35%)', cls: 80, fill: 35 },
];

const PE_PRESETS = [
  { label: 'Mangue / Robalo (PE 1.2 · Molinete 2500)', pe: 1.2, diam: 46, gear: 6.2 },
  { label: 'Tucunaré Zara (PE 2.5 · Perfil Baixo 7.1)', pe: 2.5, diam: 34, gear: 7.1 },
  { label: 'Slow Pitch Parcel (PE 3.0 · 2-Speed 5.2)', pe: 3.0, diam: 62, gear: 5.2 },
];

interface ReelCutawayLabProps {
  section?: 'all' | 'plate' | 'workshop' | 'layers';
}

export function ReelCutawayLab({ section = 'all' }: ReelCutawayLabProps) {
  const [activeSpotId, setActiveSpotId] = useState<string>(REEL_HOTSPOTS[0].id);
  const [activeLayerId, setActiveLayerId] = useState<string>(SPOOL_LAYERS[3].id);
  const [workshopTab, setWorkshopTab] = useState<WorkshopTab>('drag');
  const [layersSubTab, setLayersSubTab] = useState<'spool' | 'lines'>('spool');

  const [lineClassLb, setLineClassLb] = useState<number>(50);
  const [spoolFillPct, setSpoolFillPct] = useState<number>(50);

  const [selectedPe, setSelectedPe] = useState<number>(2.0);
  const [spoolDiamMm, setSpoolDiamMm] = useState<number>(62);
  const [gearRatio, setGearRatio] = useState<number>(5.2);

  const activeLayer = useMemo(
    () => SPOOL_LAYERS.find((l) => l.id === activeLayerId) ?? SPOOL_LAYERS[0],
    [activeLayerId]
  );

  const strikeDrag = useMemo(() => calculateStrikeDrag(lineClassLb), [lineClassLb]);
  const emptySpool = useMemo(
    () => calculateEmptySpoolTension(lineClassLb, spoolFillPct, 0.3),
    [lineClassLb, spoolFillPct]
  );
  const peResult = useMemo(() => estimatePeLine(selectedPe), [selectedPe]);
  const retrieval = useMemo(
    () => calculateRetrievalSpeed(spoolDiamMm, gearRatio),
    [spoolDiamMm, gearRatio]
  );

  const retrievalProfile =
    retrieval.cptCm >= 95
      ? 'Recolhimento muito rápido: excelente para tirar folga de isca de superfície, poppers e jigging de velocidade.'
      : retrieval.cptCm >= 70
        ? 'Equilíbrio coringa: funciona bem em plugs de meia-água, zaras e recolhimento versátil.'
        : 'Alto torque e cadência lenta: ideal para iscas de barbela funda, peixes pesados ou trabalho cadenciado.';

  return (
    <div className="space-y-4">
      {(section === 'all' || section === 'plate') && (
        <section>
          <EditorialPlate
            src={PLATES.reelCutaway}
            alt="Corte anatômico em aquarela de carretilha oceânica 2-speed mostrando alavanca de freio, engrenagens planetárias, carretel de linha e discos de carbono"
            figureCode="PRANCHA 2.2 · ENG-CARRETILHA"
            hotspots={REEL_HOTSPOTS}
            activeHotspotId={activeSpotId}
            onSelectHotspot={(spot) => setActiveSpotId(spot.id)}
          />
        </section>
      )}

      {(section === 'all' || section === 'layers') && (
        <section className="mooc-card p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E8EAED]">
            <h3 className="text-base sm:text-lg font-semibold text-[#1F1F1F] tracking-tight">
              {layersSubTab === 'spool'
                ? 'As 4 Camadas do Carretel Oceânico'
                : 'Comparativo de Linhas e Retenção de Nós'}
            </h3>
            <div className="inline-flex bg-[#F1F3F4] p-0.5 rounded-full">
              <button
                type="button"
                onClick={() => setLayersSubTab('spool')}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                  layersSubTab === 'spool'
                    ? 'bg-white text-[#1A73E8] shadow-2xs'
                    : 'text-[#5F6368] hover:text-[#1F1F1F]'
                }`}
              >
                Carretel e 50W
              </button>
              <button
                type="button"
                onClick={() => setLayersSubTab('lines')}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                  layersSubTab === 'lines'
                    ? 'bg-white text-[#1A73E8] shadow-2xs'
                    : 'text-[#5F6368] hover:text-[#1F1F1F]'
                }`}
              >
                Linhas e Nós
              </button>
            </div>
          </div>

          {layersSubTab === 'spool' ? (
            <>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          <div className="md:col-span-5 flex flex-col gap-2">
            {SPOOL_LAYERS.map((layer) => {
              const active = layer.id === activeLayer.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setActiveLayerId(layer.id)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl border transition-colors ${
                    active
                      ? 'bg-[#E8F0FE] text-[#174EA6] border-[#1A73E8]'
                      : 'bg-white text-[#1F1F1F] border-[#DADCE0] hover:border-[#1A73E8]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-semibold">{layer.name}</span>
                    <span className="font-mono text-xs opacity-80">{layer.order}</span>
                  </div>
                  <p className={`text-xs mt-0.5 ${active ? 'text-[#1A73E8]' : 'text-[#5F6368]'}`}>
                    {layer.spec}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="md:col-span-7 bg-[#F8F9FA] border border-[#E8EAED] rounded-xl p-5 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-mono text-[#188038] font-medium">
              <span>Camada {activeLayer.order}</span>
              <span aria-hidden="true">·</span>
              <span>{activeLayer.spec}</span>
            </div>
            <h4 className="text-lg sm:text-xl font-semibold text-[#1F1F1F]">{activeLayer.name}</h4>
            <p className="text-sm text-[#3C4043] leading-[1.54]">{activeLayer.detail}</p>
          </div>
        </div>

        <div className="pt-5 border-t border-[#E8EAED] space-y-3.5">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#5F6368]">
            Referência nos Iate Clubes · O Duelo Clássico das 50W
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {REEL_50W_DUEL.map((reel) => (
              <div key={reel.model} className="p-4 bg-[#F8F9FA] border border-[#E8EAED] rounded-xl space-y-2">
                <h4 className="text-sm font-semibold text-[#1F1F1F]">{reel.model}</h4>
                <p className="text-xs text-[#3C4043] leading-[1.5]">{reel.strength}</p>
                <p className="text-xs text-[#5F6368] pt-1.5 border-t border-[#E8EAED]">
                  <strong className="text-[#1F1F1F]">Ponto de atenção:</strong> {reel.tradeoff}
                </p>
              </div>
            ))}
          </div>
        </div>
            </>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {LINE_COMPARISON.map((line) => (
                  <div key={line.material} className="p-3.5 bg-[#F8F9FA] border border-[#E8EAED] rounded-xl space-y-2 text-xs">
                    <h4 className="text-sm font-semibold text-[#1F1F1F]">{line.material}</h4>
                    <dl className="space-y-1 text-[#5F6368]">
                      <div className="flex justify-between gap-2">
                        <dt>Refração:</dt>
                        <dd className="font-mono text-[#1F1F1F] font-medium">{line.refraction}</dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt>Elasticidade:</dt>
                        <dd className="font-mono text-[#1F1F1F] font-medium">{line.stretch}</dd>
                      </div>
                    </dl>
                    <p className="text-[#3C4043] pt-1.5 border-t border-[#E8EAED] leading-[1.46]">
                      {line.role}
                    </p>
                  </div>
                ))}
              </div>
              <div className="space-y-2">
                {KNOT_RETENTION_DATA.map((knot) => (
                  <div key={knot.name} className="space-y-1">
                    <div className="flex flex-wrap justify-between gap-2 text-xs">
                      <span className="font-medium text-[#1F1F1F]">{knot.name}</span>
                      <span
                        className={`font-mono font-semibold tabular-nums ${
                          knot.retention < 80 ? 'text-[#C5221F]' : 'text-[#188038]'
                        }`}
                      >
                        {knot.retention}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-[#E8EAED] rounded-full overflow-hidden">
                      <div
                        className={
                          knot.retention < 80
                            ? 'h-full bg-[#C5221F] rounded-full'
                            : 'h-full bg-[#1A73E8] rounded-full'
                        }
                        style={{ width: `${knot.retention}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {(section === 'all' || section === 'workshop') && (
      <section className="mooc-card p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-[#E8EAED]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#1A73E8] inline-flex items-center gap-1.5">
              <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Oficina Prática · Cenários Reais em 1 Clique</span>
            </p>
            <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] mt-1 tracking-tight">
              Calibragem de Freio e Conversor PE / Recolhimento
            </h3>
            <p className="text-sm text-[#5F6368] mt-1 leading-[1.5]">
              Escolha um cenário pronto de pescaria ou ajuste os controles para traduzir os números em ação na água.
            </p>
          </div>

          <div className="inline-flex bg-[#F1F3F4] p-1 rounded-full shrink-0" role="tablist" aria-label="Ferramentas da oficina">
            <button
              type="button"
              role="tab"
              aria-selected={workshopTab === 'drag'}
              onClick={() => setWorkshopTab('drag')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                workshopTab === 'drag'
                  ? 'bg-white text-[#1A73E8] shadow-2xs'
                  : 'text-[#5F6368] hover:text-[#1F1F1F]'
              }`}
            >
              1. Freio e Bobina
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={workshopTab === 'pe-cpt'}
              onClick={() => setWorkshopTab('pe-cpt')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                workshopTab === 'pe-cpt'
                  ? 'bg-white text-[#1A73E8] shadow-2xs'
                  : 'text-[#5F6368] hover:text-[#1F1F1F]'
              }`}
            >
              2. Linha PE e CPT
            </button>
          </div>
        </div>

        {workshopTab === 'drag' ? (
          <div className="space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#5F6368]">Testar cenário pronto:</p>
              <div className="flex flex-wrap gap-1.5">
                {DRAG_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setLineClassLb(preset.cls);
                      setSpoolFillPct(preset.fill);
                    }}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                      lineClassLb === preset.cls && spoolFillPct === preset.fill
                        ? 'bg-[#1A73E8] text-white border-[#1A73E8]'
                        : 'bg-white text-[#3C4043] border-[#DADCE0] hover:border-[#1A73E8]'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-6 space-y-4">
                <div>
                  <div className="flex justify-between text-xs sm:text-sm mb-2">
                    <span className="font-medium text-[#1F1F1F]">Classe da Linha</span>
                    <span className="font-mono font-semibold text-[#1A73E8] tabular-nums">{lineClassLb} lb</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {[16, 20, 30, 50, 80, 130].map((cls) => (
                      <button
                        key={cls}
                        type="button"
                        onClick={() => setLineClassLb(cls)}
                        className={`px-3 py-1.5 rounded-full text-xs font-mono border transition-colors ${
                          lineClassLb === cls
                            ? 'bg-[#1A73E8] text-white border-[#1A73E8]'
                            : 'bg-white text-[#3C4043] border-[#DADCE0] hover:border-[#1A73E8]'
                        }`}
                      >
                        {cls} lb
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs sm:text-sm mb-1.5">
                    <label htmlFor="spool-fill-slider" className="font-medium text-[#1F1F1F]">
                      Linha restante na bobina
                    </label>
                    <span className="font-mono font-semibold tabular-nums">{spoolFillPct}%</span>
                  </div>
                  <input
                    id="spool-fill-slider"
                    type="range"
                    min={25}
                    max={100}
                    step={5}
                    value={spoolFillPct}
                    onChange={(e) => setSpoolFillPct(Number(e.target.value))}
                    className="w-full h-1.5 accent-[#1A73E8] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] font-mono text-[#5F6368] mt-1">
                    <span>25% (quase vazia)</span>
                    <span>50% (tensão dobra)</span>
                    <span>100% (cheia)</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-3.5">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 bg-[#F8F9FA] border border-[#E8EAED] rounded-xl">
                    <p className="text-xs text-[#5F6368]">Strike Drag (30% cheio)</p>
                    <p className="font-mono text-2xl font-semibold text-[#1F1F1F] tabular-nums mt-1">
                      {strikeDrag.targetLb} lb
                    </p>
                    <p className="font-mono text-[11px] text-[#5F6368] tabular-nums">
                      {strikeDrag.targetKg} kg na balança
                    </p>
                  </div>

                  <div className="p-3.5 bg-[#F8F9FA] border border-[#E8EAED] rounded-xl">
                    <p className="text-xs text-[#5F6368]">Tensão real a {spoolFillPct}%</p>
                    <p
                      className={`font-mono text-2xl font-semibold tabular-nums mt-1 ${
                        emptySpool.isDangerZone ? 'text-[#C5221F]' : 'text-[#1A73E8]'
                      }`}
                    >
                      {emptySpool.effectiveTensionLb} lb
                    </p>
                    <p className="font-mono text-[11px] text-[#5F6368] tabular-nums">
                      {emptySpool.effectiveTensionKg} kg ({emptySpool.ratioOfClassPct}% da classe)
                    </p>
                  </div>
                </div>

                <div
                  className={`p-3.5 rounded-xl border flex items-start gap-2.5 text-xs sm:text-sm leading-[1.5] ${
                    emptySpool.isDangerZone
                      ? 'bg-[#FCE8E6] border-[#F6AEA9] text-[#1F1F1F]'
                      : 'bg-[#E6F4EA] border-[#A8DAB5] text-[#1F1F1F]'
                  }`}
                >
                  {emptySpool.isDangerZone ? (
                    <>
                      <AlertTriangle className="w-4 h-4 text-[#C5221F] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        <strong>O que fazer agora:</strong> recue a alavanca de freio imediatamente. Somado ao arrasto da água na linha, o risco de rompimento é imediato.
                      </span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-[#188038] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        <strong>O que fazer agora:</strong> calibragem segura. Mantenha a vara a 45° e observe se o peixe continuar tomando linha rápido.
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#5F6368]">Testar conjunto pronto:</p>
              <div className="flex flex-wrap gap-1.5">
                {PE_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setSelectedPe(preset.pe);
                      setSpoolDiamMm(preset.diam);
                      setGearRatio(preset.gear);
                    }}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                      selectedPe === preset.pe && spoolDiamMm === preset.diam
                        ? 'bg-[#1A73E8] text-white border-[#1A73E8]'
                        : 'bg-white text-[#3C4043] border-[#DADCE0] hover:border-[#1A73E8]'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-6 space-y-4">
                <div>
                  <div className="flex justify-between text-xs sm:text-sm mb-1.5">
                    <label htmlFor="pe-select" className="font-medium text-[#1F1F1F]">
                      Numeração Japonesa da Linha (PE)
                    </label>
                    <span className="font-mono font-semibold text-[#1A73E8] tabular-nums">
                      PE {selectedPe.toFixed(1)}
                    </span>
                  </div>
                  <select
                    id="pe-select"
                    value={selectedPe}
                    onChange={(e) => setSelectedPe(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl text-sm bg-white border border-[#DADCE0] text-[#1F1F1F] focus:border-[#1A73E8] focus:outline-none"
                  >
                    {peLinesData.map((row) => (
                      <option key={row.id} value={row.pe}>
                        PE {row.pe.toFixed(1)} ({row.diameterMm} mm): {row.typicalUse}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <label htmlFor="spool-diam" className="text-[#1F1F1F] font-medium">
                        Diâmetro da bobina
                      </label>
                      <span className="font-mono tabular-nums">{spoolDiamMm} mm</span>
                    </div>
                    <input
                      id="spool-diam"
                      type="range"
                      min={32}
                      max={95}
                      step={2}
                      value={spoolDiamMm}
                      onChange={(e) => setSpoolDiamMm(Number(e.target.value))}
                      className="w-full h-1.5 accent-[#1A73E8] cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <label htmlFor="gear-ratio" className="text-[#1F1F1F] font-medium">
                        Relação (Gear Ratio)
                      </label>
                      <span className="font-mono tabular-nums">{gearRatio.toFixed(1)}:1</span>
                    </div>
                    <input
                      id="gear-ratio"
                      type="range"
                      min={1.7}
                      max={8.5}
                      step={0.1}
                      value={gearRatio}
                      onChange={(e) => setGearRatio(Number(e.target.value))}
                      className="w-full h-1.5 accent-[#1A73E8] cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-3.5">
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="p-3 bg-[#F8F9FA] border border-[#E8EAED] rounded-xl">
                    <p className="text-[11px] text-[#5F6368]">Diâmetro PE</p>
                    <p className="font-mono text-lg font-semibold text-[#1F1F1F] tabular-nums mt-0.5">
                      {peResult.diameterMm} mm
                    </p>
                  </div>
                  <div className="p-3 bg-[#F8F9FA] border border-[#E8EAED] rounded-xl">
                    <p className="text-[11px] text-[#5F6368]">Força 8X aprox.</p>
                    <p className="font-mono text-lg font-semibold text-[#1A73E8] tabular-nums mt-0.5">
                      {peResult.strength8xLb} lb
                    </p>
                  </div>
                  <div className="p-3 bg-[#F8F9FA] border border-[#E8EAED] rounded-xl">
                    <p className="text-[11px] text-[#5F6368]">CPT / volta</p>
                    <p className="font-mono text-lg font-semibold text-[#188038] tabular-nums mt-0.5">
                      {retrieval.cptCm} cm
                    </p>
                  </div>
                </div>

                <div className="p-3.5 bg-[#F8F9FA] border border-[#E8EAED] rounded-xl text-xs sm:text-sm text-[#3C4043] leading-[1.5]">
                  <strong className="text-[#1F1F1F]">Na prática:</strong> {retrievalProfile}{' '}
                  <span className="font-mono text-xs text-[#5F6368]">
                    ({retrieval.metersPerMinuteAt60Rpm} m/min a 60 voltas/min).
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
      )}
    </div>
  );
}
