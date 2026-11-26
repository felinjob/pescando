import { useMemo, useState } from 'react';
import { Compass, Radio } from 'lucide-react';
import { EditorialPlate } from '../EditorialPlate';
import { LabTabs } from './LabTabs';
import { LureCadenceTrainer } from './LureCadenceTrainer';
import {
  BOAT_ELECTRONICS_DATA,
  PLATES,
  TROLLING_POSITIONS,
  WATER_ZONES,
} from '../../data/courseContent';
import { calculateShockLeader, recommendSlowJigGrams } from '../../lib/fishingMath';
import {
  recommendLureStrategy,
  type DepthTarget,
  type TempCondition,
  type WaterClarity,
} from '../../lib/lureAdvisor';

type OceanTab = 'trolling' | 'lure' | 'column' | 'electronics' | 'calcs' | 'cadence';

const OCEAN_TABS: { id: OceanTab; label: string }[] = [
  { id: 'trolling', label: '1. Esteira de Corrico' },
  { id: 'lure', label: '2. Qual Isca Usar?' },
  { id: 'column', label: '3. Coluna d’Água' },
  { id: 'electronics', label: '4. Eletrônica' },
  { id: 'calcs', label: '5. Jig e Praia' },
  { id: 'cadence', label: '6. Cadência de Isca' },
];

const JIG_PRESETS = [
  { label: 'Laje Rasa (35 m)', depth: 35, current: 1.0 },
  { label: 'Parcel Médio (80 m)', depth: 80, current: 1.1 },
  { label: 'Cabo Frio Forte (130 m)', depth: 130, current: 1.4 },
];

const SURF_PRESETS = [
  { label: 'Praia Leve (80 g · 3,9 m)', sinker: 80, rod: 3.9 },
  { label: 'Clássica (120 g · 4,2 m)', sinker: 120, rod: 4.2 },
  { label: 'Mar Pesado (170 g · 4,5 m)', sinker: 170, rod: 4.5 },
];

export function OceanTacticsLab() {
  const [activeTab, setActiveTab] = useState<OceanTab>('trolling');
  const [activePosId, setActivePosId] = useState<string>(TROLLING_POSITIONS[3].id);
  const [activeZoneId, setActiveZoneId] = useState<string>(WATER_ZONES[0].id);
  const [activeElecId, setActiveElecId] = useState<string>(BOAT_ELECTRONICS_DATA[0].id);

  const [clarity, setClarity] = useState<WaterClarity>('clear');
  const [tempCond, setTempCond] = useState<TempCondition>('warm-active');
  const [depthTarget, setDepthTarget] = useState<DepthTarget>('surface');

  const [calcTab, setCalcTab] = useState<'jig' | 'surf'>('jig');
  const [depthM, setDepthM] = useState<number>(80);
  const [currentFactor, setCurrentFactor] = useState<number>(1.1);
  const [sinkerGrams, setSinkerGrams] = useState<number>(120);
  const [rodLengthM, setRodLengthM] = useState<number>(4.2);

  const activeZone = useMemo(
    () => WATER_ZONES.find((z) => z.id === activeZoneId) ?? WATER_ZONES[0],
    [activeZoneId]
  );

  const activeElec = useMemo(
    () => BOAT_ELECTRONICS_DATA.find((e) => e.id === activeElecId) ?? BOAT_ELECTRONICS_DATA[0],
    [activeElecId]
  );

  const lureAdvice = useMemo(
    () => recommendLureStrategy(clarity, tempCond, depthTarget),
    [clarity, tempCond, depthTarget]
  );

  const jigRec = useMemo(
    () => recommendSlowJigGrams(depthM, currentFactor),
    [depthM, currentFactor]
  );

  const shockLeader = useMemo(
    () => calculateShockLeader(sinkerGrams, rodLengthM),
    [sinkerGrams, rodLengthM]
  );

  return (
    <div className="space-y-4">
      <LabTabs
        tabs={OCEAN_TABS}
        activeId={activeTab}
        onChange={(id) => setActiveTab(id as OceanTab)}
        ariaLabel="Práticas interativas de iscas, corrico e eletrônica"
      />

      {activeTab === 'trolling' && (
        <section>
          <EditorialPlate
            src={PLATES.oceanTrolling}
            alt="Diagrama zenital de barco de pesca oceânica em corrico com outriggers abertos e distribuição das linhas na esteira"
            figureCode="PRANCHA 4.1 · TATICA-CORRICO"
            hotspots={TROLLING_POSITIONS}
            activeHotspotId={activePosId}
            onSelectHotspot={(spot) => setActivePosId(spot.id)}
          />
        </section>
      )}

      {/* "Qual Isca Usar Agora?" */}
      {activeTab === 'lure' && (
      <section className="mooc-card p-4 sm:p-5 space-y-4">
        <div className="border-b border-[#E8EAED] pb-3 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#1A73E8]">
              Assistente de Campo em 3 Toques
            </p>
            <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] mt-1 tracking-tight">
              Qual Isca Usar Agora?
            </h3>
            <p className="text-sm text-[#5F6368] mt-1 leading-[1.5]">
              Combine a cor da água, o clima do dia e onde o peixe está caçando para definir formato, cor e ritmo de recolhimento.
            </p>
          </div>
          <Compass className="w-5 h-5 text-[#1A73E8] hidden sm:block shrink-0" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#5F6368]">
              1. Cor da Água
            </p>
            <div className="flex flex-col gap-1.5">
              {(
                [
                  { id: 'clear', label: 'Limpa / Cristalina' },
                  { id: 'stained', label: 'Esverdeada / Chá' },
                  { id: 'muddy', label: 'Barrenta / Muito Turva' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setClarity(opt.id)}
                  aria-pressed={clarity === opt.id}
                  className={`px-3.5 py-2 rounded-xl text-left text-xs sm:text-sm font-medium border transition-colors ${
                    clarity === opt.id
                      ? 'bg-[#E8F0FE] text-[#174EA6] border-[#1A73E8]'
                      : 'bg-white text-[#3C4043] border-[#DADCE0] hover:border-[#1A73E8]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#5F6368]">
              2. Clima e Atividade
            </p>
            <div className="flex flex-col gap-1.5">
              {(
                [
                  { id: 'warm-active', label: 'Calor / Peixe Ativo' },
                  { id: 'cold-front', label: 'Frente Fria / Manhoso' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTempCond(opt.id)}
                  aria-pressed={tempCond === opt.id}
                  className={`px-3.5 py-2 rounded-xl text-left text-xs sm:text-sm font-medium border transition-colors ${
                    tempCond === opt.id
                      ? 'bg-[#E8F0FE] text-[#174EA6] border-[#1A73E8]'
                      : 'bg-white text-[#3C4043] border-[#DADCE0] hover:border-[#1A73E8]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#5F6368]">
              3. Altura do Peixe
            </p>
            <div className="flex flex-col gap-1.5">
              {(
                [
                  { id: 'surface', label: 'Superfície (0 a 1 m)' },
                  { id: 'midwater', label: 'Meia-Água (1 a 8 m)' },
                  { id: 'bottom', label: 'Fundo / Estrutura (>8 m)' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setDepthTarget(opt.id)}
                  aria-pressed={depthTarget === opt.id}
                  className={`px-3.5 py-2 rounded-xl text-left text-xs sm:text-sm font-medium border transition-colors ${
                    depthTarget === opt.id
                      ? 'bg-[#E8F0FE] text-[#174EA6] border-[#1A73E8]'
                      : 'bg-white text-[#3C4043] border-[#DADCE0] hover:border-[#1A73E8]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-[#F8F9FA] border border-[#E8EAED] rounded-xl p-4 sm:p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 bg-white border border-[#E8EAED] rounded-xl">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#188038]">
                Isca sugerida
              </p>
              <p className="text-sm font-semibold text-[#1F1F1F] mt-1 leading-snug">
                {lureAdvice.lureFamily}
              </p>
            </div>
            <div className="p-3.5 bg-white border border-[#E8EAED] rounded-xl">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#1A73E8]">
                Paleta de cores
              </p>
              <p className="text-sm font-semibold text-[#1F1F1F] mt-1 leading-snug">
                {lureAdvice.colorPalette}
              </p>
            </div>
            <div className="p-3.5 bg-white border border-[#E8EAED] rounded-xl">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#B06000]">
                Som e vibração
              </p>
              <p className="text-sm font-semibold text-[#1F1F1F] mt-1 leading-snug">
                {lureAdvice.soundProfile}
              </p>
            </div>
          </div>

          <div className="space-y-1.5 text-sm text-[#3C4043] leading-[1.52]">
            <p>
              <strong className="text-[#1F1F1F]">Ritmo de trabalho:</strong>{' '}
              {lureAdvice.retrieveCadence}
            </p>
            <p className="text-xs sm:text-sm text-[#5F6368]">
              <strong className="text-[#188038]">Por que funciona:</strong> {lureAdvice.rationale}
            </p>
          </div>
        </div>
      </section>
      )}

      {/* Water Column Explorer */}
      {activeTab === 'column' && (
      <section className="mooc-card p-4 sm:p-5 space-y-4">
        <div className="border-b border-[#E8EAED] pb-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#188038]">
            Óptica Subaquática e Termoclina
          </p>
          <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] mt-1 tracking-tight">
            Explorador da Coluna d’Água (Superfície ao Fundo)
          </h3>
          <p className="text-sm text-[#5F6368] mt-1 leading-[1.5]">
            Escolha a faixa de profundidade para entender o desaparecimento das cores e o comportamento dos peixes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          <div className="md:col-span-5 flex flex-col gap-2">
            {WATER_ZONES.map((zone) => {
              const isSelected = zone.id === activeZone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => setActiveZoneId(zone.id)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl border transition-colors ${
                    isSelected
                      ? 'text-white border-transparent font-semibold shadow-2xs'
                      : 'bg-white text-[#1F1F1F] border-[#DADCE0] hover:border-[#1A73E8]'
                  }`}
                  style={isSelected ? { backgroundColor: zone.color } : undefined}
                >
                  <span className="text-xs sm:text-sm block">{zone.name}</span>
                </button>
              );
            })}
          </div>

          <div className="md:col-span-7 bg-[#F8F9FA] border border-[#E8EAED] rounded-xl p-5 space-y-3">
            <h4 className="text-lg sm:text-xl font-semibold text-[#1F1F1F]">{activeZone.name}</h4>
            <p className="text-sm text-[#3C4043] leading-[1.54]">
              <strong className="font-semibold text-[#1F1F1F]">Física da luz e água:</strong>{' '}
              {activeZone.lightNote}
            </p>
            <p className="text-sm text-[#3C4043] leading-[1.54]">
              <strong className="font-semibold text-[#1F1F1F]">Espécies típicas:</strong>{' '}
              {activeZone.species}
            </p>
            <p className="text-sm text-[#3C4043] leading-[1.54]">
              <strong className="font-semibold text-[#188038]">Tática recomendada:</strong>{' '}
              {activeZone.tactic}
            </p>
          </div>
        </div>
      </section>
      )}

      {/* Boat Electronics */}
      {activeTab === 'electronics' && (
      <section className="mooc-card p-4 sm:p-5 space-y-4">
        <div className="border-b border-[#E8EAED] pb-3 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#1A73E8]">
              Cabine e Navegação Esportiva
            </p>
            <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] mt-1 tracking-tight">
              Eletrônica de Bordo: VHF, CHIRP, Radar e Cascos
            </h3>
            <p className="text-sm text-[#5F6368] mt-1 leading-[1.5]">
              Guia direto para entender cada tela e instrumento no painel de uma embarcação esportiva.
            </p>
          </div>
          <Radio className="w-5 h-5 text-[#1A73E8] hidden sm:block shrink-0" aria-hidden="true" />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {BOAT_ELECTRONICS_DATA.map((item) => {
            const active = item.id === activeElec.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveElecId(item.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                  active
                    ? 'bg-[#1A73E8] text-white border-[#1A73E8]'
                    : 'bg-white text-[#3C4043] border-[#DADCE0] hover:border-[#1A73E8]'
                }`}
              >
                {item.title}
              </button>
            );
          })}
        </div>

        <div className="bg-[#F8F9FA] border border-[#E8EAED] rounded-xl p-5 space-y-3.5">
          <div>
            <p className="font-mono text-xs text-[#1A73E8] font-medium">{activeElec.subtitle}</p>
            <h4 className="text-lg sm:text-xl font-semibold text-[#1F1F1F] mt-0.5">
              {activeElec.title}
            </h4>
          </div>
          <ul className="space-y-2 text-sm text-[#3C4043] leading-[1.54] list-disc pl-5">
            {activeElec.points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        </div>
      </section>
      )}

      {/* Tabbed Field Calculators */}
      {activeTab === 'calcs' && (
      <section className="mooc-card p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-3 border-b border-[#E8EAED]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#188038]">
              Cálculo Rápido de Peso e Arranque
            </p>
            <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] mt-1 tracking-tight">
              Dimensionador de Jigging e Pesca de Praia
            </h3>
          </div>
          <div className="inline-flex flex-wrap bg-[#F1F3F4] p-1 rounded-2xl sm:rounded-full gap-1 self-start md:self-auto" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={calcTab === 'jig'}
              onClick={() => setCalcTab('jig')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                calcTab === 'jig'
                  ? 'bg-white text-[#1A73E8] shadow-2xs'
                  : 'text-[#5F6368] hover:text-[#1F1F1F]'
              }`}
            >
              Slow Pitch Jigging
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={calcTab === 'surf'}
              onClick={() => setCalcTab('surf')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                calcTab === 'surf'
                  ? 'bg-white text-[#1A73E8] shadow-2xs'
                  : 'text-[#5F6368] hover:text-[#1F1F1F]'
              }`}
            >
              Shock Leader (Praia)
            </button>
          </div>
        </div>

        {calcTab === 'jig' ? (
          <div className="space-y-5">
            <div className="flex flex-wrap gap-1.5">
              {JIG_PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setDepthM(p.depth);
                    setCurrentFactor(p.current);
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    depthM === p.depth && currentFactor === p.current
                      ? 'bg-[#1A73E8] text-white border-[#1A73E8]'
                      : 'bg-white text-[#3C4043] border-[#DADCE0] hover:border-[#1A73E8]'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
              <div className="md:col-span-7 space-y-4">
                <div>
                  <div className="flex justify-between text-xs sm:text-sm mb-1.5">
                    <label htmlFor="jig-depth" className="font-medium text-[#1F1F1F]">
                      Profundidade do parcel
                    </label>
                    <span className="font-mono font-semibold text-[#1A73E8] tabular-nums">{depthM} m</span>
                  </div>
                  <input
                    id="jig-depth"
                    type="range"
                    min={20}
                    max={180}
                    step={5}
                    value={depthM}
                    onChange={(e) => setDepthM(Number(e.target.value))}
                    className="w-full h-1.5 accent-[#1A73E8] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs sm:text-sm mb-1.5">
                    <label htmlFor="jig-current" className="font-medium text-[#1F1F1F]">
                      Intensidade da correnteza
                    </label>
                    <span className="font-mono font-semibold text-[#188038] tabular-nums">
                      {currentFactor.toFixed(1)}×
                    </span>
                  </div>
                  <input
                    id="jig-current"
                    type="range"
                    min={0.8}
                    max={1.6}
                    step={0.1}
                    value={currentFactor}
                    onChange={(e) => setCurrentFactor(Number(e.target.value))}
                    className="w-full h-1.5 accent-[#188038] cursor-pointer"
                  />
                </div>
              </div>

              <div className="md:col-span-5 p-4 bg-[#F8F9FA] border border-[#E8EAED] rounded-xl space-y-1.5">
                <p className="text-xs text-[#5F6368]">Peso ideal do metal jig (~3,3 g/m)</p>
                <p className="font-mono text-3xl font-semibold text-[#1A73E8] tabular-nums">
                  {jigRec.idealGrams} g
                </p>
                <p className="font-mono text-xs text-[#5F6368] tabular-nums">
                  Faixa sugerida na maleta: {jigRec.minGrams} g a {jigRec.maxGrams} g
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="flex flex-wrap gap-1.5">
              {SURF_PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setSinkerGrams(p.sinker);
                    setRodLengthM(p.rod);
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    sinkerGrams === p.sinker && rodLengthM === p.rod
                      ? 'bg-[#1A73E8] text-white border-[#1A73E8]'
                      : 'bg-white text-[#3C4043] border-[#DADCE0] hover:border-[#1A73E8]'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
              <div className="md:col-span-7 space-y-4">
                <div>
                  <div className="flex justify-between text-xs sm:text-sm mb-1.5">
                    <label htmlFor="sinker-grams" className="font-medium text-[#1F1F1F]">
                      Peso da chumbada
                    </label>
                    <span className="font-mono font-semibold text-[#1A73E8] tabular-nums">
                      {sinkerGrams} g
                    </span>
                  </div>
                  <input
                    id="sinker-grams"
                    type="range"
                    min={60}
                    max={200}
                    step={10}
                    value={sinkerGrams}
                    onChange={(e) => setSinkerGrams(Number(e.target.value))}
                    className="w-full h-1.5 accent-[#1A73E8] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs sm:text-sm mb-1.5">
                    <label htmlFor="rod-length-m" className="font-medium text-[#1F1F1F]">
                      Comprimento da vara de praia
                    </label>
                    <span className="font-mono font-semibold text-[#188038] tabular-nums">
                      {rodLengthM.toFixed(1)} m
                    </span>
                  </div>
                  <input
                    id="rod-length-m"
                    type="range"
                    min={3.3}
                    max={4.5}
                    step={0.1}
                    value={rodLengthM}
                    onChange={(e) => setRodLengthM(Number(e.target.value))}
                    className="w-full h-1.5 accent-[#188038] cursor-pointer"
                  />
                </div>
              </div>

              <div className="md:col-span-5 p-4 bg-[#F8F9FA] border border-[#E8EAED] rounded-xl space-y-1.5">
                <p className="text-xs text-[#5F6368]">Arranque mínimo (10 lb/onça)</p>
                <p className="font-mono text-3xl font-semibold text-[#1A73E8] tabular-nums">
                  {shockLeader.recommendedLb} lb
                </p>
                <p className="font-mono text-xs text-[#3C4043] tabular-nums">
                  Comprimento: {shockLeader.recommendedLengthM} m (2× vara + voltas no carretel)
                </p>
              </div>
            </div>
          </div>
        )}
      </section>
      )}

      {/* Interactive Lure Cadence Trainer */}
      {activeTab === 'cadence' && <LureCadenceTrainer />}
    </div>
  );
}
