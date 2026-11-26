import { useMemo, useState } from 'react';
import { Compass, Feather, Gauge } from 'lucide-react';
import { EditorialPlate } from '../EditorialPlate';
import { LabTabs } from './LabTabs';
import { PLATES, TROLLING_POSITIONS } from '../../data/courseContent';
import { recommendSlowJigGrams } from '../../lib/fishingMath';

type EliteTab = 'trolling' | 'jigging' | 'fly' | 'bfs';

const ELITE_TABS: { id: EliteTab; label: string }[] = [
  { id: 'trolling', label: '1. Esteira de Corrico' },
  { id: 'jigging', label: '2. Slow Pitch (3,3 g/m)' },
  { id: 'fly', label: '3. Relógio Fly 10h–2h' },
  { id: 'bfs', label: '4. Ultralight e BFS' },
];

const JIG_PRESETS = [
  { label: 'Laje Rasa (35 m)', depth: 35, current: 1.0 },
  { label: 'Parcel Médio (90 m)', depth: 90, current: 1.0 },
  { label: 'Cabo Frio Forte (140 m)', depth: 140, current: 1.35 },
];

const FLY_CLASSES = [
  {
    wt: '#3 a #5',
    line: 'WF4F Flutuante + Líder cônico 9 ft (4X–5X)',
    targets: 'Trutas serranas, Tilápias, Lambaris, Saicangas e Jacundás',
    tip: 'Apresentação delicada de moscas secas, ninfas e pequenos terrestrials sem espantar água rasa.',
  },
  {
    wt: '#7 a #9',
    line: 'WF8F Tropical ou WF8I Intermediária Transparente + Líder Fluoro 20–30 lb',
    targets: 'Robalo-Flecha, Tucunaré, Dourado menor, Bonefish e Anchova',
    tip: 'Use laçada Non-Slip Loop no streamer (Clouser Minnow / Deceiver) e fisgue SEMPRE no Strip-Set!',
  },
  {
    wt: '#10 a #12',
    line: 'WF11F/S Saltwater Core 40–50 lb + Bite Tippet 60–100 lb',
    targets: 'Tarpon gigante, Tucunaré-Açu, Dourado grande, Pirarucu e Sailfish no Teaser',
    tip: 'Freio selado a disco obrigatório; mantenha os pés longe da running line no convés quando o peixe disparar!',
  },
];

export function OceanTacticsLab() {
  const [activeTab, setActiveTab] = useState<EliteTab>('trolling');
  const [activePosId, setActivePosId] = useState<string>(TROLLING_POSITIONS[3].id);
  const [depthM, setDepthM] = useState<number>(90);
  const [currentFactor, setCurrentFactor] = useState<number>(1.0);
  const [flyStopHour, setFlyStopHour] = useState<'tight' | 'wrist-break'>('tight');
  const [spoolWeightG, setSpoolWeightG] = useState<number>(6.2);

  const jigRec = useMemo(
    () => recommendSlowJigGrams(depthM, currentFactor),
    [depthM, currentFactor]
  );

  const minLureGrams = useMemo(() => {
    return Number(Math.max(1.5, spoolWeightG * 0.42).toFixed(1));
  }, [spoolWeightG]);

  return (
    <div className="space-y-4">
      <LabTabs
        tabs={ELITE_TABS}
        activeId={activeTab}
        onChange={(id) => setActiveTab(id as EliteTab)}
        ariaLabel="Laboratório das 4 modalidades técnicas de elite (Capítulo 07)"
      />

      {activeTab === 'trolling' && (
        <section className="space-y-3">
          <EditorialPlate
            src={PLATES.oceanTrolling}
            alt="Diagrama zenital de barco de pesca oceânica em corrico com outriggers abertos e distribuição das 5 linhas + teasers na esteira"
            figureCode="PRANCHA 7.1 · SPREAD OFFSHORE"
            hotspots={TROLLING_POSITIONS}
            activeHotspotId={activePosId}
            onSelectHotspot={(spot) => setActivePosId(spot.id)}
          />
          <div className="mooc-card p-4 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-[#3C4043]">
            <div>
              <strong className="text-[#1F1F1F]">Padrão Peixes de Bico (7 a 9 nós):</strong>{' '}
              Teasers/Dredges sem anzol erguem o Marlin até a 2ª onda para o Bait-and-Switch com ballyhoo no Circle Hook Inline 0° (testado 10s ao lado do casco para não girar).
            </div>
            <div>
              <strong className="text-[#1F1F1F]">Padrão Wahoo High-Speed (12 a 16 nós):</strong>{' '}
              Dispensa outriggers leves; usa chumbos inline (24 a 48 oz), shock leader grosso e empate de arame piano escuro escalonados em profundidades diferentes.
            </div>
          </div>
        </section>
      )}

      {activeTab === 'jigging' && (
        <section className="mooc-card p-4 sm:p-5 space-y-4">
          <div className="flex items-start justify-between gap-3 border-b border-[#E8EAED] pb-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#1A73E8]">
                Escola Norihiro Sato · 1 g por Pé (~3,3 g/m)
              </p>
              <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] mt-1 tracking-tight">
                Calculadora de Slow Pitch Jigging e Deriva
              </h3>
            </div>
            <Compass className="w-5 h-5 text-[#1A73E8] shrink-0" aria-hidden="true" />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {JIG_PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setDepthM(p.depth);
                  setCurrentFactor(p.current);
                }}
                className="px-2.5 py-1 rounded-md text-xs border border-[#DADCE0] bg-[#F8F9FA] text-[#3C4043] hover:border-[#1A73E8]"
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <label htmlFor="spj-depth" className="font-medium text-[#1F1F1F]">
                    Profundidade do Parcel
                  </label>
                  <span className="font-mono font-semibold text-[#1A73E8] tabular-nums">
                    {depthM} m ({Math.round(depthM * 3.28084)} ft)
                  </span>
                </div>
                <input
                  id="spj-depth"
                  type="range"
                  min={20}
                  max={220}
                  step={5}
                  value={depthM}
                  onChange={(e) => setDepthM(Number(e.target.value))}
                  className="w-full accent-[#1A73E8]"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <label htmlFor="spj-current" className="font-medium text-[#1F1F1F]">
                    Força da Correnteza / Vento
                  </label>
                  <span className="font-mono font-semibold text-[#1F1F1F] tabular-nums">
                    {currentFactor.toFixed(2)}×
                  </span>
                </div>
                <input
                  id="spj-current"
                  type="range"
                  min={0.8}
                  max={1.6}
                  step={0.05}
                  value={currentFactor}
                  onChange={(e) => setCurrentFactor(Number(e.target.value))}
                  className="w-full accent-[#1A73E8]"
                />
              </div>
            </div>

            <div className="lg:col-span-6 p-4 rounded-xl bg-[#F8F9FA] border border-[#E8EAED] space-y-2.5">
              <p className="text-xs text-[#5F6368]">Gramatura Ideal do Metal Jig</p>
              <p className="text-3xl font-bold font-mono text-[#1A73E8] tabular-nums">
                {jigRec.idealGrams} g{' '}
                <span className="text-sm font-normal text-[#5F6368]">
                  (faixa {jigRec.minGrams}–{jigRec.maxGrams} g)
                </span>
              </p>
              <p className="text-xs text-[#3C4043] leading-relaxed">
                <strong>Segredo da Batida:</strong> O retorno elástico da vara parabólica tomba o jig na horizontal; se a linha parar de descer ou afrouxar antes do fundo, recolha firme sem erguer a vara acima de 60°!
              </p>
            </div>
          </div>
        </section>
      )}

      {activeTab === 'fly' && (
        <section className="mooc-card p-4 sm:p-5 space-y-4">
          <div className="flex items-start justify-between gap-3 border-b border-[#E8EAED] pb-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#188038]">
                Aerodinâmica da Linha WF · Paradas 10h e 2h
              </p>
              <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] mt-1 tracking-tight">
                Simulador de Loop de Fly Fishing e Escala #3–#12
              </h3>
            </div>
            <Feather className="w-5 h-5 text-[#188038] shrink-0" aria-hidden="true" />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setFlyStopHour('tight')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                flyStopHour === 'tight'
                  ? 'bg-[#188038] text-white border-[#188038]'
                  : 'bg-white text-[#3C4043] border-[#DADCE0]'
              }`}
            >
              Paradas Secas 10h – 2h (Tight Loop Correto)
            </button>
            <button
              type="button"
              onClick={() => setFlyStopHour('wrist-break')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                flyStopHour === 'wrist-break'
                  ? 'bg-[#C5221F] text-white border-[#C5221F]'
                  : 'bg-white text-[#3C4043] border-[#DADCE0]'
              }`}
            >
              Quebrar o Pulso 9h – 4h (Erro Open/Tailing Loop)
            </button>
          </div>

          <div className="p-4 rounded-xl bg-[#F8F9FA] border border-[#E8EAED] text-xs text-[#3C4043] leading-relaxed">
            {flyStopHour === 'tight' ? (
              <p>
                <strong className="text-[#188038]">Trajetória Retilínea da Ponteira (Tight Loop):</strong>{' '}
                Parando firme às 10h (frente) e 2h (trás) e esperando a linha esticar no ar antes de inverter, o loop desenha um &ldquo;U&rdquo; estreito paralelo de 40 cm que fura o vento marítimo e pousa a mosca suave no alvo. Na batida, execute o <strong>Strip-Set</strong>!
              </p>
            ) : (
              <p>
                <strong className="text-[#C5221F]">Arco Convexo de Para-Brisa (Loop Aberto / Nó de Vento):</strong>{' '}
                Dobrar o punho para trás até 4h faz a ponta da vara mergulhar, abrindo uma barriga enorme que morre contra o vento ou cruza a linha na mosca gerando os famosos &ldquo;nós de vento&rdquo; que partem o tippet!
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {FLY_CLASSES.map((fc) => (
              <div key={fc.wt} className="p-3.5 rounded-xl bg-white border border-[#E8EAED] space-y-1">
                <p className="text-sm font-bold font-mono text-[#1A73E8]">{fc.wt}</p>
                <p className="text-xs font-semibold text-[#1F1F1F]">{fc.targets}</p>
                <p className="text-[11px] text-[#5F6368]">{fc.line}</p>
                <p className="text-[11px] text-[#3C4043] pt-1">{fc.tip}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {activeTab === 'bfs' && (
        <section className="mooc-card p-4 sm:p-5 space-y-4">
          <div className="flex items-start justify-between gap-3 border-b border-[#E8EAED] pb-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#1A73E8]">
                Inércia Rotacional (I = ½ m r²) · Bait Finesse System
              </p>
              <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] mt-1 tracking-tight">
                Simulador de Massa da Bobina vs. Peso Mínimo de Isca
              </h3>
            </div>
            <Gauge className="w-5 h-5 text-[#1A73E8] shrink-0" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-6 space-y-3">
              <div className="flex justify-between text-sm">
                <label htmlFor="bfs-spool" className="font-medium text-[#1F1F1F]">
                  Massa Total da Bobina (Alumínio + Linha)
                </label>
                <span className="font-mono font-semibold text-[#1A73E8] tabular-nums">
                  {spoolWeightG.toFixed(1)} g
                </span>
              </div>
              <input
                id="bfs-spool"
                type="range"
                min={4.5}
                max={22.0}
                step={0.5}
                value={spoolWeightG}
                onChange={(e) => setSpoolWeightG(Number(e.target.value))}
                className="w-full accent-[#1A73E8]"
              />
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setSpoolWeightG(5.8)}
                  className="px-2.5 py-1 rounded-md text-xs border border-[#DADCE0] bg-[#F8F9FA] text-[#3C4043] hover:border-[#1A73E8]"
                >
                  BFS Puro c/ 45 m PE 0.6 (5,8 g)
                </button>
                <button
                  type="button"
                  onClick={() => setSpoolWeightG(16.5)}
                  className="px-2.5 py-1 rounded-md text-xs border border-[#DADCE0] bg-[#F8F9FA] text-[#3C4043] hover:border-[#1A73E8]"
                >
                  Carretilha Comum Cheia (16,5 g)
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 p-4 rounded-xl bg-[#F8F9FA] border border-[#E8EAED] space-y-2">
              <p className="text-xs text-[#5F6368]">Isca Mínima Confortável Sem Cabeleira</p>
              <p className="text-3xl font-bold font-mono text-[#1F1F1F] tabular-nums">
                ~{minLureGrams} g
              </p>
              <p className="text-xs text-[#3C4043] leading-relaxed">
                {spoolWeightG <= 8.5
                  ? 'Zona BFS Finesse: arremessa micro-plugs, spinners e jigheads de 2 a 4 g com trajetória baixa e precisa para Robalo-Peva, Tilápia, Truta e Saicanga.'
                  : 'Zona Tradicional: bobina pesada exige iscas acima de 7–10 g para vencer a inércia inicial sem estourar cabeleira.'}
              </p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
