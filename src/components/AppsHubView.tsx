import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Compass,
  Feather,
  Gauge,
  Scale,
  Search,
  ShieldAlert,
  Waves,
  Wrench,
} from 'lucide-react';
import speciesData from '../data/species.json';
import {
  auditFullIgfaRig,
  calculateBfsRotationalInertia,
  calculateLineHydrodynamicDrag,
  calculateRetrievalSpeed,
  calculateShockLeader,
  calculateSpoolDragByRadius,
  estimatePeLine,
  evaluateCrimpAndGalvanic,
  matchAfftaFlyLine,
  recommendSlowJigGrams,
} from '../lib/fishingMath';
import type { SpeciesRecord } from '../lib/speciesCatalog';
import { BackToHomeBar, WatercolorDrops } from './WatercolorAccents';
import type { AppView } from './TopNav';

interface AppsHubViewProps {
  onNavigate: (view: AppView) => void;
  onOpenChapter: (chapterId: string) => void;
}

type AppCategory = 'all' | 'mechanics' | 'lines-ocean' | 'rules-law';

const ALL_SPECIES = speciesData as SpeciesRecord[];

const CATEGORY_TABS: Array<{ id: AppCategory; label: string }> = [
  { id: 'all', label: 'Todos os Apps (8)' },
  { id: 'mechanics', label: 'Física e Arremesso (3)' },
  { id: 'lines-ocean', label: 'Linhas, Fly e Oceano (3)' },
  { id: 'rules-law', label: 'IGFA e Lei 2026 (2)' },
];

const IGFA_LINE_CLASSES = [6, 8, 12, 16, 20, 30, 50, 80, 130];

export function AppsHubView({ onNavigate, onOpenChapter }: AppsHubViewProps) {
  const [category, setCategory] = useState<AppCategory>('all');

  // App 1: Spool Drag Physics (F = tau / r) & Real CPT/IPT
  const [spoolLineLb, setSpoolLineLb] = useState<number>(50);
  const [strikePct, setStrikePct] = useState<number>(30);
  const [radiusPct, setRadiusPct] = useState<number>(55);
  const [spoolDiamMm, setSpoolDiamMm] = useState<number>(54);
  const [gearRatio, setGearRatio] = useState<number>(6.2);

  // App 2: BFS Rotational Inertia (I = 1/2 m r^2)
  const [bfsSpoolMassG, setBfsSpoolMassG] = useState<number>(6.2);
  const [bfsLineMassG, setBfsLineMassG] = useState<number>(2.1);
  const [bfsRadiusMm, setBfsRadiusMm] = useState<number>(14.5);
  const [bfsLureG, setBfsLureG] = useState<number>(3.0);

  // App 3: Surfcasting Shock Leader & Amazonian Heavy Rig
  const [surfMode, setSurfMode] = useState<'surf' | 'piraiba'>('surf');
  const [sinkerG, setSinkerG] = useState<number>(150);
  const [rodLenM, setRodLenM] = useState<number>(4.2);

  // App 4: Japanese PE Scale & Crimp Metallurgy
  const [peGou, setPeGou] = useState<number>(3.0);
  const [crimpLeaderMat, setCrimpLeaderMat] = useState<'mono-fluoro' | 'stainless-cable'>(
    'mono-fluoro'
  );
  const [crimpDiamMm, setCrimpDiamMm] = useState<number>(1.3);
  const [crimpSleeve, setCrimpSleeve] = useState<'aluminum-double' | 'copper-black-brass'>(
    'aluminum-double'
  );

  // App 5: Hydrodynamic Line Drag & Slow Pitch Jigging Weight
  const [oceanDepthM, setOceanDepthM] = useState<number>(180);
  const [currentKnots, setCurrentKnots] = useState<number>(1.8);
  const [monoDiamMm, setMonoDiamMm] = useState<number>(0.8);
  const [oceanPe, setOceanPe] = useState<number>(2.5);

  // App 6: Official AFFTA Fly Line Selector (#3 to #12)
  const [flyWeight, setFlyWeight] = useState<number>(8);

  // App 7: Complete IGFA Freshwater & Saltwater Rig Auditor
  const [igfaEnv, setIgfaEnv] = useState<'freshwater' | 'saltwater'>('saltwater');
  const [igfaClassLb, setIgfaClassLb] = useState<number>(30);
  const [igfaDoubleM, setIgfaDoubleM] = useState<number>(6.0);
  const [igfaLeaderM, setIgfaLeaderM] = useState<number>(5.5);

  // App 8: Legal Radar Brazil Nov/2026
  const [lawQuery, setLawQuery] = useState<string>('');
  const [lawFilter, setLawFilter] = useState<'all' | 'proibida' | 'cr-obrigatorio' | 'defeso-slot'>(
    'all'
  );

  // Pure Math Memos
  const initialStrikeLb = useMemo(
    () => Number(((spoolLineLb * strikePct) / 100).toFixed(1)),
    [spoolLineLb, strikePct]
  );
  const spoolPoint = useMemo(
    () => calculateSpoolDragByRadius(spoolLineLb, initialStrikeLb, radiusPct),
    [spoolLineLb, initialStrikeLb, radiusPct]
  );
  const retrieval = useMemo(
    () => calculateRetrievalSpeed(spoolDiamMm, gearRatio),
    [spoolDiamMm, gearRatio]
  );

  const bfsResult = useMemo(
    () => calculateBfsRotationalInertia(bfsSpoolMassG, bfsLineMassG, bfsRadiusMm, bfsLureG),
    [bfsSpoolMassG, bfsLineMassG, bfsRadiusMm, bfsLureG]
  );

  const shockSpec = useMemo(
    () => calculateShockLeader(sinkerG, rodLenM),
    [sinkerG, rodLenM]
  );

  const peResult = useMemo(() => estimatePeLine(peGou), [peGou]);
  const crimpResult = useMemo(
    () => evaluateCrimpAndGalvanic(crimpLeaderMat, crimpDiamMm, crimpSleeve),
    [crimpLeaderMat, crimpDiamMm, crimpSleeve]
  );

  const hydroDrag = useMemo(
    () => calculateLineHydrodynamicDrag(oceanDepthM, currentKnots, monoDiamMm, oceanPe),
    [oceanDepthM, currentKnots, monoDiamMm, oceanPe]
  );
  const spjWeight = useMemo(
    () => recommendSlowJigGrams(oceanDepthM, Math.min(1.8, Math.max(0.85, 0.85 + currentKnots * 0.28))),
    [oceanDepthM, currentKnots]
  );

  const afftaSpec = useMemo(() => matchAfftaFlyLine(flyWeight), [flyWeight]);

  const igfaAudit = useMemo(
    () => auditFullIgfaRig(igfaEnv, igfaClassLb, igfaDoubleM, igfaLeaderM),
    [igfaEnv, igfaClassLb, igfaDoubleM, igfaLeaderM]
  );

  const filteredLegalSpecies = useMemo(() => {
    const q = lawQuery.trim().toLowerCase();
    return ALL_SPECIES.filter((sp) => {
      if (lawFilter !== 'all' && sp.legalRegime !== lawFilter) return false;
      if (!q) return true;
      return (
        sp.commonName.toLowerCase().includes(q) ||
        sp.scientificName.toLowerCase().includes(q) ||
        sp.biologyAndLaw.toLowerCase().includes(q) ||
        (sp.legalBadge ?? '').toLowerCase().includes(q) ||
        (sp.sizeSlot ?? '').toLowerCase().includes(q)
      );
    }).slice(0, 8);
  }, [lawQuery, lawFilter]);

  const showMechanics = category === 'all' || category === 'mechanics';
  const showLinesOcean = category === 'all' || category === 'lines-ocean';
  const showRulesLaw = category === 'all' || category === 'rules-law';

  return (
    <div className="bg-white dark:bg-[#111921]">
      {/* Mineral Watercolor Header */}
      <header className="relative overflow-hidden bg-[#DCE9F8] dark:bg-[#162332] border-b border-[#C6DAF2] dark:border-[#24374D]">
        <WatercolorDrops tone="cerulean" position="top-right" variant="arcs-e" />
        <WatercolorDrops tone="seafoam" position="bottom-left" variant="droplets-b" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-11 text-center space-y-2.5">
          <p className="text-xs font-semibold text-[#174EA6] dark:text-[#8AB4F8]">
            Bancada Interativa de Engenharia, Hidrodinâmica &amp; Conformidade
          </p>
          <h1 className="font-editorial text-2xl sm:text-4xl font-bold text-[#1F1F1F] dark:text-[#EAECEF] tracking-tight text-balance">
            8 Apps e Simuladores de Pesca Esportiva
          </h1>
          <p className="text-sm sm:text-base text-[#3C4043] dark:text-[#CBD5DF] max-w-2xl mx-auto leading-relaxed">
            Calcule curvas reais de drag no carretel, inércia BFS, shock leader de praia, escala japonesa PE, arrasto submarino em correnteza, linhas de Fly AFFTA, auditoria IGFA e legislação brasileira de novembro de 2026.
          </p>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E8EAED] dark:border-[#273443]">
          <div
            className="flex flex-wrap gap-1.5"
            role="group"
            aria-label="Filtrar simuladores por área técnica"
          >
            {CATEGORY_TABS.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#1A73E8] text-white border-[#1A73E8]'
                      : 'bg-white dark:bg-[#18222C] text-[#3C4043] dark:text-[#CBD5DF] border-[#DADCE0] dark:border-[#2E3C4C] hover:bg-[#F8F9FA] dark:hover:bg-[#1F2C38]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          <span className="text-xs text-[#5F6368] dark:text-[#9AA7B5] tabular-nums">
            Fórmulas exatas do Livro Didático
          </span>
        </div>

        {/* ==================== GROUP A: FÍSICA E ARREMESSO ==================== */}
        {showMechanics && (
          <div className="space-y-7">
            {/* APP 1: Spool Drag Curve & Real CPT/IPT */}
            <section className="mooc-card p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-3.5 border-b border-[#E8EAED] dark:border-[#273443]">
                <div>
                  <p className="text-xs font-semibold text-[#174EA6] dark:text-[#8AB4F8]">
                    App 01 · Física de Alavanca Rotacional (F = τ / r) &amp; Recolhimento Real
                  </p>
                  <h2 className="text-lg sm:text-xl font-bold text-[#1F1F1F] dark:text-[#EAECEF] mt-0.5">
                    Simulador de Multiplicação de Drag no Carretel Vazio + CPT/IPT
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenChapter('cap-03')}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#1A73E8] dark:text-[#8AB4F8] hover:underline whitespace-nowrap shrink-0"
                >
                  <span>Ver teoria no Cap. 3</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-6 space-y-3.5">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <label htmlFor="app1-line" className="font-medium text-[#1F1F1F] dark:text-[#EAECEF]">
                        Resistência da Linha (Classe):
                      </label>
                      <span className="font-mono font-semibold text-[#1A73E8] dark:text-[#8AB4F8] tabular-nums">
                        {spoolLineLb} lb
                      </span>
                    </div>
                    <input
                      id="app1-line"
                      type="range"
                      min={12}
                      max={130}
                      step={2}
                      value={spoolLineLb}
                      onChange={(e) => setSpoolLineLb(Number(e.target.value))}
                      className="w-full accent-[#1A73E8]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <label htmlFor="app1-strike" className="font-medium text-[#1F1F1F] dark:text-[#EAECEF]">
                        Calibragem no Strike (Carretel 100% Cheio):
                      </label>
                      <span className="font-mono font-semibold text-[#188038] dark:text-[#7CD9A3] tabular-nums">
                        {strikePct}% ({initialStrikeLb} lb)
                      </span>
                    </div>
                    <input
                      id="app1-strike"
                      type="range"
                      min={20}
                      max={35}
                      step={1}
                      value={strikePct}
                      onChange={(e) => setStrikePct(Number(e.target.value))}
                      className="w-full accent-[#188038]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <label htmlFor="app1-radius" className="font-medium text-[#1F1F1F] dark:text-[#EAECEF]">
                        Raio Efetivo Restante na Corrida:
                      </label>
                      <span className="font-mono font-semibold text-[#C84B31] dark:text-[#F28B82] tabular-nums">
                        {spoolPoint.radiusPct}% do raio ({spoolPoint.lineVolumeRemainingPct}% vol. restante)
                      </span>
                    </div>
                    <input
                      id="app1-radius"
                      type="range"
                      min={35}
                      max={100}
                      step={5}
                      value={radiusPct}
                      onChange={(e) => setRadiusPct(Number(e.target.value))}
                      className="w-full accent-[#C84B31]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#EEF2F6] dark:border-[#243444]">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <label htmlFor="app1-diam" className="font-medium text-[#3C4043] dark:text-[#CBD5DF]">
                          Diâmetro Bobina:
                        </label>
                        <span className="font-mono font-semibold tabular-nums">{spoolDiamMm} mm</span>
                      </div>
                      <input
                        id="app1-diam"
                        type="range"
                        min={30}
                        max={95}
                        step={2}
                        value={spoolDiamMm}
                        onChange={(e) => setSpoolDiamMm(Number(e.target.value))}
                        className="w-full accent-[#1A73E8]"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <label htmlFor="app1-gear" className="font-medium text-[#3C4043] dark:text-[#CBD5DF]">
                          Relação (Gear):
                        </label>
                        <span className="font-mono font-semibold tabular-nums">
                          {gearRatio.toFixed(1)}:1
                        </span>
                      </div>
                      <input
                        id="app1-gear"
                        type="range"
                        min={1.3}
                        max={8.5}
                        step={0.1}
                        value={gearRatio}
                        onChange={(e) => setGearRatio(Number(e.target.value))}
                        className="w-full accent-[#1A73E8]"
                      />
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-3 tabular-nums">
                  <div
                    className={`p-4 rounded-xl border space-y-2 ${
                      spoolPoint.alertZone === 'critical'
                        ? 'bg-[#FCE8E6] dark:bg-[#381D1F] border-[#F5C2C0] dark:border-[#6B3236]'
                        : spoolPoint.alertZone === 'warning'
                          ? 'bg-[#FEF7E0] dark:bg-[#362B14] border-[#FDE293] dark:border-[#665022]'
                          : 'bg-[#E6F4EA] dark:bg-[#163125] border-[#A8DAB5] dark:border-[#2B5B43]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-bold">
                      <span className="inline-flex items-center gap-1.5">
                        <Gauge className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>
                          {spoolPoint.alertZone === 'critical'
                            ? '■ CRÍTICO (≥75% da linha) · Recue a alavanca já!'
                            : spoolPoint.alertZone === 'warning'
                              ? '▲ ALERTA (≥50% da linha) · Reduza o Lever Drag'
                              : '● NOMINAL · Tensão dentro da margem de segurança'}
                        </span>
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <div>
                        <p className="text-[11px] text-[#5F6368] dark:text-[#CBD5DF]">
                          Drag Efetivo Real na Água
                        </p>
                        <p className="text-2xl font-bold font-mono text-[#1F1F1F] dark:text-[#EAECEF]">
                          {spoolPoint.effectiveDragLb} lb{' '}
                          <span className="text-sm font-normal">({spoolPoint.effectiveDragKg} kg)</span>
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] text-[#5F6368] dark:text-[#CBD5DF]">
                          Fração da Resistência Nominal
                        </p>
                        <p className="text-2xl font-bold font-mono text-[#174EA6] dark:text-[#8AB4F8]">
                          {spoolPoint.lineClassPct}%
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="p-3 rounded-xl bg-[#F8F9FA] dark:bg-[#18222C] border border-[#E8EAED] dark:border-[#273443]">
                      <p className="text-[11px] text-[#5F6368] dark:text-[#A8B6C4]">CPT (cm/volta)</p>
                      <p className="text-base font-bold font-mono text-[#1F1F1F] dark:text-[#EAECEF] mt-0.5">
                        {retrieval.cptCm} cm
                      </p>
                    </div>
                    <div className="p-3 rounded-xl bg-[#F8F9FA] dark:bg-[#18222C] border border-[#E8EAED] dark:border-[#273443]">
                      <p className="text-[11px] text-[#5F6368] dark:text-[#A8B6C4]">IPT (pol/volta)</p>
                      <p className="text-base font-bold font-mono text-[#1F1F1F] dark:text-[#EAECEF] mt-0.5">
                        {retrieval.iptInches}&quot;
                      </p>
                    </div>
                    <div className="p-3 rounded-xl bg-[#F8F9FA] dark:bg-[#18222C] border border-[#E8EAED] dark:border-[#273443]">
                      <p className="text-[11px] text-[#5F6368] dark:text-[#A8B6C4]">Vel. @ 60 RPM</p>
                      <p className="text-base font-bold font-mono text-[#1A73E8] dark:text-[#8AB4F8] mt-0.5">
                        {retrieval.metersPerMinuteAt60Rpm} m/min
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* APP 2: BFS Rotational Inertia */}
            <section className="mooc-card p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-3.5 border-b border-[#E8EAED] dark:border-[#273443]">
                <div>
                  <p className="text-xs font-semibold text-[#188038] dark:text-[#7CD9A3]">
                    App 02 · Bait Finesse System · Momento de Inércia (I = ½ m r²)
                  </p>
                  <h2 className="text-lg sm:text-xl font-bold text-[#1F1F1F] dark:text-[#EAECEF] mt-0.5">
                    Calculadora de Inércia Rotacional BFS vs. Carretilha Padrão
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenChapter('cap-07')}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#1A73E8] dark:text-[#8AB4F8] hover:underline whitespace-nowrap shrink-0"
                >
                  <span>Ver Masterclass BFS no Cap. 7</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-6 space-y-3">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <label htmlFor="bfs-spool" className="font-medium text-[#1F1F1F] dark:text-[#EAECEF]">
                        Massa do Carretel Aliviado (g):
                      </label>
                      <span className="font-mono font-semibold tabular-nums">
                        {bfsSpoolMassG.toFixed(1)} g
                      </span>
                    </div>
                    <input
                      id="bfs-spool"
                      type="range"
                      min={3.8}
                      max={16.0}
                      step={0.2}
                      value={bfsSpoolMassG}
                      onChange={(e) => setBfsSpoolMassG(Number(e.target.value))}
                      className="w-full accent-[#1A73E8]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <label htmlFor="bfs-line" className="font-medium text-[#1F1F1F] dark:text-[#EAECEF]">
                        Massa de Linha Abastecida (45–50 m PE fino):
                      </label>
                      <span className="font-mono font-semibold tabular-nums">
                        {bfsLineMassG.toFixed(1)} g
                      </span>
                    </div>
                    <input
                      id="bfs-line"
                      type="range"
                      min={1.0}
                      max={8.0}
                      step={0.1}
                      value={bfsLineMassG}
                      onChange={(e) => setBfsLineMassG(Number(e.target.value))}
                      className="w-full accent-[#188038]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <label htmlFor="bfs-rad" className="font-medium text-[#3C4043] dark:text-[#CBD5DF]">
                          Raio Bobina:
                        </label>
                        <span className="font-mono font-semibold tabular-nums">{bfsRadiusMm} mm</span>
                      </div>
                      <input
                        id="bfs-rad"
                        type="range"
                        min={13}
                        max={18}
                        step={0.5}
                        value={bfsRadiusMm}
                        onChange={(e) => setBfsRadiusMm(Number(e.target.value))}
                        className="w-full accent-[#1A73E8]"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <label htmlFor="bfs-lure" className="font-medium text-[#3C4043] dark:text-[#CBD5DF]">
                          Peso da Micro-Isca:
                        </label>
                        <span className="font-mono font-semibold tabular-nums">
                          {bfsLureG.toFixed(1)} g
                        </span>
                      </div>
                      <input
                        id="bfs-lure"
                        type="range"
                        min={1.2}
                        max={10.0}
                        step={0.2}
                        value={bfsLureG}
                        onChange={(e) => setBfsLureG(Number(e.target.value))}
                        className="w-full accent-[#C88A3B]"
                      />
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-3 tabular-nums">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-xl bg-[#F8F9FA] dark:bg-[#18222C] border border-[#E8EAED] dark:border-[#273443]">
                      <p className="text-xs text-[#5F6368] dark:text-[#A8B6C4]">Sua Inércia BFS</p>
                      <p className="text-xl font-bold font-mono text-[#174EA6] dark:text-[#8AB4F8] mt-1">
                        {bfsResult.inertiaGmm2} g·mm²
                      </p>
                      <p className="text-[11px] text-[#188038] dark:text-[#7CD9A3] mt-0.5">
                        −{bfsResult.reductionPct}% vs. carretel fundo ({bfsResult.standardInertiaGmm2} g·mm²)
                      </p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#F8F9FA] dark:bg-[#18222C] border border-[#E8EAED] dark:border-[#273443]">
                      <p className="text-xs text-[#5F6368] dark:text-[#A8B6C4]">Isca Mínima Segura</p>
                      <p className="text-xl font-bold font-mono text-[#1F1F1F] dark:text-[#EAECEF] mt-1">
                        ≥ {bfsResult.minCastableLureG} g
                      </p>
                      <p className="text-[11px] text-[#5F6368] dark:text-[#A8B6C4] mt-0.5">
                        Risco de cabeleira:{' '}
                        <strong
                          className={
                            bfsResult.backlashRisk === 'alto'
                              ? 'text-[#C5221F] dark:text-[#F28B82]'
                              : bfsResult.backlashRisk === 'moderado'
                                ? 'text-[#B06000] dark:text-[#F6C86E]'
                                : 'text-[#188038] dark:text-[#7CD9A3]'
                          }
                        >
                          {bfsResult.backlashRisk.toUpperCase()}
                        </strong>
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-[#5F6368] dark:text-[#A8B6C4] leading-relaxed">
                    <strong>Regra de Ouro BFS:</strong> abastecer 150 m de linha pesada no carretel raso destrói o ganho de engenharia do alumínio aeroespacial. Enrole apenas <strong>40 a 50 m de PE 0.4–0.8</strong> sem cama de nylon!
                  </p>
                </div>
              </div>
            </section>

            {/* APP 3: Surfcasting Shock Leader & Amazonian Heavy Rig */}
            <section className="mooc-card p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-3.5 border-b border-[#E8EAED] dark:border-[#273443]">
                <div>
                  <p className="text-xs font-semibold text-[#B06000] dark:text-[#F6C86E]">
                    App 03 · Balística de Praia (OTG 38°–42°) &amp; Espera Pesada de Piraíba
                  </p>
                  <h2 className="text-lg sm:text-xl font-bold text-[#1F1F1F] dark:text-[#EAECEF] mt-0.5">
                    Dimensionador de Arrancador (Shock Leader) e Tralha de Poço
                  </h2>
                </div>
                <div className="inline-flex rounded-lg bg-[#EEF2F6] dark:bg-[#1E2B38] p-0.5">
                  <button
                    type="button"
                    onClick={() => setSurfMode('surf')}
                    className={`px-3 py-1 rounded-md text-xs font-medium whitespace-nowrap ${
                      surfMode === 'surf'
                        ? 'bg-white dark:bg-[#141E28] text-[#174EA6] dark:text-[#8AB4F8] shadow-2xs'
                        : 'text-[#5F6368] dark:text-[#A8B6C4]'
                    }`}
                  >
                    Surfcasting Praia
                  </button>
                  <button
                    type="button"
                    onClick={() => setSurfMode('piraiba')}
                    className={`px-3 py-1 rounded-md text-xs font-medium whitespace-nowrap ${
                      surfMode === 'piraiba'
                        ? 'bg-white dark:bg-[#141E28] text-[#174EA6] dark:text-[#8AB4F8] shadow-2xs'
                        : 'text-[#5F6368] dark:text-[#A8B6C4]'
                    }`}
                  >
                    Poço de Piraíba
                  </button>
                </div>
              </div>

              {surfMode === 'surf' ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-6 space-y-3">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <label htmlFor="surf-sinker" className="font-medium text-[#1F1F1F] dark:text-[#EAECEF]">
                          Peso da Chumbada Piramidal / Sputnik:
                        </label>
                        <span className="font-mono font-semibold tabular-nums">{sinkerG} g</span>
                      </div>
                      <input
                        id="surf-sinker"
                        type="range"
                        min={60}
                        max={220}
                        step={10}
                        value={sinkerG}
                        onChange={(e) => setSinkerG(Number(e.target.value))}
                        className="w-full accent-[#1A73E8]"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <label htmlFor="surf-rod" className="font-medium text-[#1F1F1F] dark:text-[#EAECEF]">
                          Comprimento do Caniço de Praia:
                        </label>
                        <span className="font-mono font-semibold tabular-nums">
                          {rodLenM.toFixed(2)} m
                        </span>
                      </div>
                      <input
                        id="surf-rod"
                        type="range"
                        min={3.6}
                        max={4.5}
                        step={0.15}
                        value={rodLenM}
                        onChange={(e) => setRodLenM(Number(e.target.value))}
                        className="w-full accent-[#188038]"
                      />
                    </div>
                  </div>

                  <div className="lg:col-span-6 grid grid-cols-2 gap-3 tabular-nums">
                    <div className="p-3.5 rounded-xl bg-[#F8F9FA] dark:bg-[#18222C] border border-[#E8EAED] dark:border-[#273443]">
                      <p className="text-xs text-[#5F6368] dark:text-[#A8B6C4]">
                        Arrancador Mínimo (10 lb/oz)
                      </p>
                      <p className="text-xl font-bold font-mono text-[#C84B31] dark:text-[#F28B82] mt-1">
                        {shockSpec.recommendedLb} lb
                      </p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#F8F9FA] dark:bg-[#18222C] border border-[#E8EAED] dark:border-[#273443]">
                      <p className="text-xs text-[#5F6368] dark:text-[#A8B6C4]">
                        Comprimento (2× vara + voltas)
                      </p>
                      <p className="text-xl font-bold font-mono text-[#174EA6] dark:text-[#8AB4F8] mt-1">
                        {shockSpec.recommendedLengthM} m
                      </p>
                    </div>
                    <div className="col-span-2 p-3.5 rounded-xl bg-[#E6F4EA] dark:bg-[#163125] border border-[#A8DAB5] dark:border-[#2B5B43] text-xs text-[#13533A] dark:text-[#8DE0AF] leading-relaxed">
                      <strong>Segurança OTG (38° a 42°):</strong> use linha mãe fina (PE 0.8–1.2 ou mono 0,22 mm) + dedeira de couro obrigatória no indicador para impedir corte profundo no disparo pendular.
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 tabular-nums">
                  <div className="p-4 rounded-xl bg-[#F8F9FA] dark:bg-[#18222C] border border-[#E8EAED] dark:border-[#273443] space-y-1">
                    <p className="text-xs font-semibold text-[#174EA6] dark:text-[#8AB4F8]">
                      Capacidade Obrigatória
                    </p>
                    <p className="text-lg font-bold font-mono text-[#1F1F1F] dark:text-[#EAECEF]">
                      300 a 500 m
                    </p>
                    <p className="text-xs text-[#5F6368] dark:text-[#A8B6C4]">
                      Monofilamento 0,80–0,90 mm ou cama PE 100–130 lb + topshot longo contra pedrais.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#F8F9FA] dark:bg-[#18222C] border border-[#E8EAED] dark:border-[#273443] space-y-1">
                    <p className="text-xs font-semibold text-[#188038] dark:text-[#7CD9A3]">
                      Terminal &amp; Anzol Legal
                    </p>
                    <p className="text-lg font-bold font-mono text-[#1F1F1F] dark:text-[#EAECEF]">
                      Circle 10/0–14/0
                    </p>
                    <p className="text-xs text-[#5F6368] dark:text-[#A8B6C4]">
                      Farpa amassada (obrigatório Araguaia/TO) + empate de cabo flexível ou mono 1,5 mm.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#FCE8E6] dark:bg-[#381D1F] border border-[#F5C2C0] dark:border-[#6B3236] space-y-1">
                    <p className="text-xs font-semibold text-[#C5221F] dark:text-[#F28B82]">
                      Protocolo na Corrida
                    </p>
                    <p className="text-lg font-bold font-mono text-[#A50E0E] dark:text-[#F5A39D]">
                      Soltar a Poita!
                    </p>
                    <p className="text-xs text-[#202124] dark:text-[#EAECEF]">
                      Deixe boia na corda da âncora e acompanhe de motor antes de perder 70% do carretel.
                    </p>
                  </div>
                </div>
              )}
            </section>
          </div>
        )}

        {/* ==================== GROUP B: LINHAS, FLY E OCEANO ==================== */}
        {showLinesOcean && (
          <div className="space-y-7">
            {/* APP 4: PE Converter + Crimp Metallurgy */}
            <section className="mooc-card p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-3.5 border-b border-[#E8EAED] dark:border-[#273443]">
                <div>
                  <p className="text-xs font-semibold text-[#174EA6] dark:text-[#8AB4F8]">
                    App 04 · Norma Japonesa Gou (d = 0,165√PE) &amp; Metalurgia de Crimpagem
                  </p>
                  <h2 className="text-lg sm:text-xl font-bold text-[#1F1F1F] dark:text-[#EAECEF] mt-0.5">
                    Conversor PE Real + Validador Eletroquímico de Luvas (Sleeves)
                  </h2>
                </div>
                <Wrench className="w-5 h-5 text-[#1A73E8] dark:text-[#8AB4F8]" aria-hidden="true" />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-5 space-y-3 tabular-nums">
                  <div className="flex justify-between text-xs">
                    <label htmlFor="app4-pe" className="font-medium text-[#1F1F1F] dark:text-[#EAECEF]">
                      Linha Multifilamento (Escala PE):
                    </label>
                    <span className="font-mono font-bold text-[#1A73E8] dark:text-[#8AB4F8]">
                      PE {peGou.toFixed(1)}
                    </span>
                  </div>
                  <input
                    id="app4-pe"
                    type="range"
                    min={0.4}
                    max={10.0}
                    step={0.2}
                    value={peGou}
                    onChange={(e) => setPeGou(Number(e.target.value))}
                    className="w-full accent-[#1A73E8]"
                  />
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <div className="p-3 rounded-xl bg-[#F8F9FA] dark:bg-[#18222C] border border-[#E8EAED] dark:border-[#273443]">
                      <p className="text-[11px] text-[#5F6368] dark:text-[#A8B6C4]">Diâmetro Real</p>
                      <p className="text-lg font-bold font-mono text-[#1F1F1F] dark:text-[#EAECEF]">
                        {peResult.diameterMm.toFixed(3)} mm
                      </p>
                    </div>
                    <div className="p-3 rounded-xl bg-[#F8F9FA] dark:bg-[#18222C] border border-[#E8EAED] dark:border-[#273443]">
                      <p className="text-[11px] text-[#5F6368] dark:text-[#A8B6C4]">Tração 8 Fios</p>
                      <p className="text-lg font-bold font-mono text-[#174EA6] dark:text-[#8AB4F8]">
                        ~{peResult.strength8xLb} lb
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-3 tabular-nums border-t lg:border-t-0 lg:border-l border-[#E8EAED] dark:border-[#273443] pt-4 lg:pt-0 lg:pl-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <select
                      aria-label="Material do líder pesado"
                      value={crimpLeaderMat}
                      onChange={(e) =>
                        setCrimpLeaderMat(e.target.value as 'mono-fluoro' | 'stainless-cable')
                      }
                      className="px-3 py-2 rounded-lg text-xs font-medium bg-[#F8F9FA] dark:bg-[#18222C] border border-[#DADCE0] dark:border-[#2E3C4C] text-[#1F1F1F] dark:text-[#EAECEF]"
                    >
                      <option value="mono-fluoro">Líder Nylon / Fluoro Grosso</option>
                      <option value="stainless-cable">Cabo de Aço Inox 7×7</option>
                    </select>
                    <select
                      aria-label="Material da luva de crimpagem"
                      value={crimpSleeve}
                      onChange={(e) =>
                        setCrimpSleeve(e.target.value as 'aluminum-double' | 'copper-black-brass')
                      }
                      className="px-3 py-2 rounded-lg text-xs font-medium bg-[#F8F9FA] dark:bg-[#18222C] border border-[#DADCE0] dark:border-[#2E3C4C] text-[#1F1F1F] dark:text-[#EAECEF]"
                    >
                      <option value="aluminum-double">Luva Dupla de Alumínio</option>
                      <option value="copper-black-brass">Luva de Cobre / Latão Preto</option>
                    </select>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <label htmlFor="app4-diam" className="font-medium text-[#3C4043] dark:text-[#CBD5DF]">
                        Diâmetro do Líder Crimpado:
                      </label>
                      <span className="font-mono font-semibold">{crimpDiamMm.toFixed(2)} mm</span>
                    </div>
                    <input
                      id="app4-diam"
                      type="range"
                      min={0.8}
                      max={2.2}
                      step={0.05}
                      value={crimpDiamMm}
                      onChange={(e) => setCrimpDiamMm(Number(e.target.value))}
                      className="w-full accent-[#1A73E8]"
                    />
                  </div>

                  <div
                    className={`p-3.5 rounded-xl border text-xs leading-relaxed ${
                      crimpResult.galvanicSafe
                        ? 'bg-[#E6F4EA] dark:bg-[#163125] border-[#A8DAB5] dark:border-[#2B5B43] text-[#13533A] dark:text-[#8DE0AF]'
                        : 'bg-[#FCE8E6] dark:bg-[#381D1F] border-[#F5C2C0] dark:border-[#6B3236] text-[#A50E0E] dark:text-[#F5A39D]'
                    }`}
                  >
                    <strong>
                      {crimpResult.galvanicSafe ? '● Compatível' : '▲ Incompatível'} · Furo interno{' '}
                      {crimpResult.recommendedSleeveMm.toFixed(2)} mm:
                    </strong>{' '}
                    {crimpResult.warningMessage}
                  </div>
                </div>
              </div>
            </section>

            {/* APP 5: Hydrodynamic Line Drag & Slow Pitch Jigging */}
            <section className="mooc-card p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-3.5 border-b border-[#E8EAED] dark:border-[#273443]">
                <div>
                  <p className="text-xs font-semibold text-[#1F8A8C] dark:text-[#7CD9A3]">
                    App 05 · Mecânica dos Fluidos (F_D = ½ ρ v² C_D A) &amp; Slow Pitch Jigging
                  </p>
                  <h2 className="text-lg sm:text-xl font-bold text-[#1F1F1F] dark:text-[#EAECEF] mt-0.5">
                    Arrasto Hidrodinâmico na Linha Vertical (Nylon vs. PE) + Peso de Jig
                  </h2>
                </div>
                <Waves className="w-5 h-5 text-[#1F8A8C] dark:text-[#7CD9A3]" aria-hidden="true" />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-6 space-y-3">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <label htmlFor="hydro-depth" className="font-medium text-[#1F1F1F] dark:text-[#EAECEF]">
                        Profundidade do Parcel / Talude:
                      </label>
                      <span className="font-mono font-semibold tabular-nums">{oceanDepthM} m</span>
                    </div>
                    <input
                      id="hydro-depth"
                      type="range"
                      min={30}
                      max={350}
                      step={10}
                      value={oceanDepthM}
                      onChange={(e) => setOceanDepthM(Number(e.target.value))}
                      className="w-full accent-[#1A73E8]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <label htmlFor="hydro-curr" className="font-medium text-[#1F1F1F] dark:text-[#EAECEF]">
                        Correnteza Marinha Lateral:
                      </label>
                      <span className="font-mono font-semibold tabular-nums">
                        {currentKnots.toFixed(1)} nós
                      </span>
                    </div>
                    <input
                      id="hydro-curr"
                      type="range"
                      min={0.4}
                      max={3.5}
                      step={0.1}
                      value={currentKnots}
                      onChange={(e) => setCurrentKnots(Number(e.target.value))}
                      className="w-full accent-[#1F8A8C]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <label htmlFor="hydro-mono" className="font-medium text-[#3C4043] dark:text-[#CBD5DF]">
                          Nylon Mono:
                        </label>
                        <span className="font-mono font-semibold tabular-nums">
                          {monoDiamMm.toFixed(2)} mm
                        </span>
                      </div>
                      <input
                        id="hydro-mono"
                        type="range"
                        min={0.5}
                        max={1.0}
                        step={0.05}
                        value={monoDiamMm}
                        onChange={(e) => setMonoDiamMm(Number(e.target.value))}
                        className="w-full accent-[#C84B31]"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <label htmlFor="hydro-pe" className="font-medium text-[#3C4043] dark:text-[#CBD5DF]">
                          Trançado PE:
                        </label>
                        <span className="font-mono font-semibold tabular-nums">
                          PE {oceanPe.toFixed(1)}
                        </span>
                      </div>
                      <input
                        id="hydro-pe"
                        type="range"
                        min={1.0}
                        max={5.0}
                        step={0.2}
                        value={oceanPe}
                        onChange={(e) => setOceanPe(Number(e.target.value))}
                        className="w-full accent-[#188038]"
                      />
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-3 tabular-nums">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-xl bg-[#FCE8E6] dark:bg-[#381D1F] border border-[#F5C2C0] dark:border-[#6B3236]">
                      <p className="text-xs text-[#A50E0E] dark:text-[#F5A39D]">
                        Arrasto no Mono ({monoDiamMm.toFixed(2)} mm)
                      </p>
                      <p className="text-xl font-bold font-mono text-[#A50E0E] dark:text-[#F5A39D] mt-1">
                        {hydroDrag.monoForceN} N
                      </p>
                      <p className="text-[11px] opacity-85">Forma grande barriga parabólica</p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#E6F4EA] dark:bg-[#163125] border border-[#A8DAB5] dark:border-[#2B5B43]">
                      <p className="text-xs text-[#13533A] dark:text-[#8DE0AF]">
                        Arrasto no PE {oceanPe.toFixed(1)}
                      </p>
                      <p className="text-xl font-bold font-mono text-[#13533A] dark:text-[#8DE0AF] mt-1">
                        {hydroDrag.peForceN} N (−{hydroDrag.reductionPct}%)
                      </p>
                      <p className="text-[11px] opacity-85">Queda vertical limpa até o fundo</p>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#F8F9FA] dark:bg-[#18222C] border border-[#E8EAED] dark:border-[#273443] flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold text-[#1F1F1F] dark:text-[#EAECEF]">
                        Janela de Jig Slow Pitch Recomendada
                      </p>
                      <p className="text-[11px] text-[#5F6368] dark:text-[#A8B6C4]">
                        Base ~3,3 g/m corrigida pela deriva lateral de {currentKnots.toFixed(1)} nós
                      </p>
                    </div>
                    <span className="font-mono text-base font-bold text-[#174EA6] dark:text-[#8AB4F8]">
                      {spjWeight.minGrams} · {spjWeight.idealGrams} · {spjWeight.maxGrams} g
                    </span>
                  </div>
                </div>
              </div>
            </section>

            {/* APP 6: Official AFFTA Fly Line Selector */}
            <section className="mooc-card p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-3.5 border-b border-[#E8EAED] dark:border-[#273443]">
                <div>
                  <p className="text-xs font-semibold text-[#188038] dark:text-[#7CD9A3]">
                    App 06 · Norma Oficial AFFTA (Primeiros 30 ft / 9,14 m da Cabeça da Linha)
                  </p>
                  <h2 className="text-lg sm:text-xl font-bold text-[#1F1F1F] dark:text-[#EAECEF] mt-0.5">
                    Seletor de Equipamento de Fly Fishing (#3 ao #12 em Grains e Gramas)
                  </h2>
                </div>
                <Feather className="w-5 h-5 text-[#188038] dark:text-[#7CD9A3]" aria-hidden="true" />
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap gap-1.5" role="group" aria-label="Numeração AFFTA #3 a #12">
                  {[3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((wt) => (
                    <button
                      key={wt}
                      type="button"
                      onClick={() => setFlyWeight(wt)}
                      className={`px-3 py-1.5 rounded-lg font-mono text-xs font-semibold border transition-colors tabular-nums ${
                        flyWeight === wt
                          ? 'bg-[#1A73E8] text-white border-[#1A73E8]'
                          : 'bg-white dark:bg-[#18222C] text-[#3C4043] dark:text-[#CBD5DF] border-[#DADCE0] dark:border-[#2E3C4C] hover:border-[#1A73E8]'
                      }`}
                    >
                      #{wt}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 tabular-nums">
                  <div className="p-4 rounded-xl bg-[#F8F9FA] dark:bg-[#18222C] border border-[#E8EAED] dark:border-[#273443]">
                    <p className="text-xs text-[#5F6368] dark:text-[#A8B6C4]">
                       Massa Nominal AFFTA (30 ft)
                    </p>
                    <p className="text-xl font-bold font-mono text-[#174EA6] dark:text-[#8AB4F8] mt-1">
                      {afftaSpec.nominalGrains} gr ({afftaSpec.nominalGrams} g)
                    </p>
                    <p className="font-mono text-[11px] text-[#5F6368] dark:text-[#9AA7B5] mt-1">
                      Janela tolerada: {afftaSpec.minGrains}–{afftaSpec.maxGrains} gr ({afftaSpec.minGrams}–{afftaSpec.maxGrams} g)
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#F8F9FA] dark:bg-[#18222C] border border-[#E8EAED] dark:border-[#273443]">
                    <p className="text-xs font-semibold text-[#188038] dark:text-[#7CD9A3]">
                      Espécies-Alvo no Brasil
                    </p>
                    <p className="text-xs sm:text-sm text-[#1F1F1F] dark:text-[#EAECEF] mt-1 leading-relaxed">
                      {afftaSpec.idealSpecies}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#F8F9FA] dark:bg-[#18222C] border border-[#E8EAED] dark:border-[#273443]">
                    <p className="text-xs font-semibold text-[#B06000] dark:text-[#F6C86E]">
                      Moscas &amp; Streamers Ideais
                    </p>
                    <p className="text-xs sm:text-sm text-[#1F1F1F] dark:text-[#EAECEF] mt-1 leading-relaxed">
                      {afftaSpec.flyTypes}
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ==================== GROUP C: IGFA E LEGISLAÇÃO 2026 ==================== */}
        {showRulesLaw && (
          <div className="space-y-7">
            {/* APP 7: Complete IGFA Rigging Auditor */}
            <section className="mooc-card p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-3.5 border-b border-[#E8EAED] dark:border-[#273443]">
                <div>
                  <p className="text-xs font-semibold text-[#174EA6] dark:text-[#8AB4F8]">
                    App 07 · Homologação Internacional de Recordes IGFA (Água Doce &amp; Salgada)
                  </p>
                  <h2 className="text-lg sm:text-xl font-bold text-[#1F1F1F] dark:text-[#EAECEF] mt-0.5">
                    Auditor Completo de Linha Dupla, Líder e Soma Combinada IGFA
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenChapter('cap-09')}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#1A73E8] dark:text-[#8AB4F8] hover:underline whitespace-nowrap shrink-0"
                >
                  <span>Ver regras IGFA no Cap. 9</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-6 space-y-3.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIgfaEnv('saltwater')}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border ${
                        igfaEnv === 'saltwater'
                          ? 'bg-[#1A73E8] text-white border-[#1A73E8]'
                          : 'bg-white dark:bg-[#18222C] text-[#3C4043] dark:text-[#CBD5DF] border-[#DADCE0] dark:border-[#2E3C4C]'
                      }`}
                    >
                      Água Salgada (Oceano/Costeira)
                    </button>
                    <button
                      type="button"
                      onClick={() => setIgfaEnv('freshwater')}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border ${
                        igfaEnv === 'freshwater'
                          ? 'bg-[#188038] text-white border-[#188038]'
                          : 'bg-white dark:bg-[#18222C] text-[#3C4043] dark:text-[#CBD5DF] border-[#DADCE0] dark:border-[#2E3C4C]'
                      }`}
                    >
                      Água Doce (Rios/Represas)
                    </button>
                  </div>

                  <div>
                    <span className="block text-xs font-medium text-[#1F1F1F] dark:text-[#EAECEF] mb-1.5">
                      Classe de Linha IGFA:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {IGFA_LINE_CLASSES.map((cls) => (
                        <button
                          key={cls}
                          type="button"
                          onClick={() => setIgfaClassLb(cls)}
                          className={`px-2.5 py-1 rounded-md font-mono text-xs font-semibold border tabular-nums ${
                            igfaClassLb === cls
                              ? 'bg-[#E8F0FE] dark:bg-[#1C324B] text-[#174EA6] dark:text-[#8AB4F8] border-[#1A73E8]'
                              : 'bg-white dark:bg-[#18222C] text-[#5F6368] dark:text-[#A8B6C4] border-[#DADCE0] dark:border-[#2E3C4C]'
                          }`}
                        >
                          {cls} lb
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <label htmlFor="igfa-dbl" className="font-medium text-[#1F1F1F] dark:text-[#EAECEF]">
                        Comprimento da Linha Dupla (Bimini):
                      </label>
                      <span className="font-mono font-semibold tabular-nums">
                        {igfaDoubleM.toFixed(2)} m (máx. {igfaAudit.maxDoubleLineM} m)
                      </span>
                    </div>
                    <input
                      id="igfa-dbl"
                      type="range"
                      min={0}
                      max={10.5}
                      step={0.1}
                      value={igfaDoubleM}
                      onChange={(e) => setIgfaDoubleM(Number(e.target.value))}
                      className="w-full accent-[#1A73E8]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <label htmlFor="igfa-ldr" className="font-medium text-[#1F1F1F] dark:text-[#EAECEF]">
                        Comprimento Total do Líder (incl. empate):
                      </label>
                      <span className="font-mono font-semibold tabular-nums">
                        {igfaLeaderM.toFixed(2)} m (máx. {igfaAudit.maxLeaderM} m)
                      </span>
                    </div>
                    <input
                      id="igfa-ldr"
                      type="range"
                      min={0.3}
                      max={10.5}
                      step={0.1}
                      value={igfaLeaderM}
                      onChange={(e) => setIgfaLeaderM(Number(e.target.value))}
                      className="w-full accent-[#188038]"
                    />
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-3 tabular-nums">
                  <div
                    className={`p-4 rounded-xl border space-y-2.5 ${
                      igfaAudit.allCompliant
                        ? 'bg-[#E6F4EA] dark:bg-[#163125] border-[#A8DAB5] dark:border-[#2B5B43]'
                        : 'bg-[#FCE8E6] dark:bg-[#381D1F] border-[#F5C2C0] dark:border-[#6B3236]'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-bold">
                      {igfaAudit.allCompliant ? (
                        <CheckCircle2
                          className="w-4 h-4 text-[#188038] dark:text-[#7CD9A3] shrink-0"
                          aria-hidden="true"
                        />
                      ) : (
                        <AlertTriangle
                          className="w-4 h-4 text-[#C5221F] dark:text-[#F28B82] shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className={
                          igfaAudit.allCompliant
                            ? 'text-[#13533A] dark:text-[#8DE0AF]'
                            : 'text-[#A50E0E] dark:text-[#F5A39D]'
                        }
                      >
                        {igfaAudit.allCompliant
                          ? 'HOMOLOGÁVEL IGFA · Conjunto 100% dentro das medidas'
                          : 'DESCLASSIFICADO IGFA · Excesso de metragem detectado'}
                      </span>
                    </div>

                    <div className="space-y-1.5 text-xs font-mono text-[#202124] dark:text-[#EAECEF]">
                      <div className="flex justify-between">
                        <span>1. Linha Dupla ({igfaDoubleM.toFixed(2)} m ≤ {igfaAudit.maxDoubleLineM} m):</span>
                        <strong>{igfaAudit.doubleLineOk ? 'OK' : `+${igfaAudit.excessDoubleM} m acima!`}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span>2. Líder ({igfaLeaderM.toFixed(2)} m ≤ {igfaAudit.maxLeaderM} m):</span>
                        <strong>{igfaAudit.leaderOk ? 'OK' : `+${igfaAudit.excessLeaderM} m acima!`}</strong>
                      </div>
                      <div className="flex justify-between pt-1 border-t border-black/10 dark:border-white/10">
                        <span>3. Soma Combinada ({igfaAudit.combinedM} m ≤ {igfaAudit.maxCombinedM} m):</span>
                        <strong>
                          {igfaAudit.combinedOk ? 'OK' : `+${igfaAudit.excessCombinedM} m acima!`}
                        </strong>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-[#5F6368] dark:text-[#A8B6C4] leading-relaxed">
                    Lembrete IGFA: em torneios de iate clube, o peixe de bico considera-se <strong>oficialmente liberado (Official Release)</strong> assim que o marinheiro toca o líder ou o girador chega à ponteira da vara.
                  </p>
                </div>
              </div>
            </section>

            {/* APP 8: Brazilian Legal Radar Nov/2026 */}
            <section className="mooc-card p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-3.5 border-b border-[#E8EAED] dark:border-[#273443]">
                <div>
                  <p className="text-xs font-semibold text-[#C5221F] dark:text-[#F28B82]">
                    App 08 · Marco Regulatório Brasileiro Vigente em Novembro de 2026
                  </p>
                  <h2 className="text-lg sm:text-xl font-bold text-[#1F1F1F] dark:text-[#EAECEF] mt-0.5">
                    Radar Jurídico de Bolso: Portarias 1.666/1.667, Cota Zero e Defesos
                  </h2>
                </div>
                <Scale className="w-5 h-5 text-[#C5221F] dark:text-[#F28B82]" aria-hidden="true" />
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search
                    className="w-4 h-4 text-[#5F6368] dark:text-[#9AA7B5] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={lawQuery}
                    onChange={(e) => setLawQuery(e.target.value)}
                    placeholder="Consulte espécie, Portaria 1.666, MT, Goiás, Sirigado, Mero, Pargo..."
                    aria-label="Consultar espécie ou norma no Radar Jurídico 2026"
                    className="w-full pl-9 pr-4 py-2 rounded-lg text-xs sm:text-sm bg-[#F8F9FA] dark:bg-[#141D26] border border-[#DADCE0] dark:border-[#2E3C4C] text-[#1F1F1F] dark:text-[#EAECEF]"
                  />
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: 'all', label: 'Todas' },
                    { id: 'proibida', label: 'Proibidas 2026' },
                    { id: 'cr-obrigatorio', label: '100% C&R' },
                    { id: 'defeso-slot', label: 'Defeso / Slot' },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() =>
                        setLawFilter(f.id as 'all' | 'proibida' | 'cr-obrigatorio' | 'defeso-slot')
                      }
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border whitespace-nowrap ${
                        lawFilter === f.id
                          ? 'bg-[#1A73E8] text-white border-[#1A73E8]'
                          : 'bg-white dark:bg-[#18222C] text-[#3C4043] dark:text-[#CBD5DF] border-[#DADCE0] dark:border-[#2E3C4C]'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto rounded-xl border border-[#DCE7F2] dark:border-[#2B3D50]">
                <table className="w-full text-left border-collapse text-xs tabular-nums">
                  <thead>
                    <tr className="bg-[#F4F8FC] dark:bg-[#1B2A3A] border-b border-[#DCE7F2] dark:border-[#2B3D50] text-[#1F1F1F] dark:text-[#EAECEF]">
                      <th className="py-2.5 px-3 font-semibold">Espécie</th>
                      <th className="py-2.5 px-3 font-semibold">Status 2026</th>
                      <th className="py-2.5 px-3 font-semibold">Regra Operacional no Barco / Barranco</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EEF2F6] dark:divide-[#243444]">
                    {filteredLegalSpecies.map((sp) => (
                      <tr key={sp.id} className="hover:bg-[#F8FAFC] dark:hover:bg-[#192634]">
                        <td className="py-2.5 px-3 font-semibold text-[#1F1F1F] dark:text-[#EAECEF]">
                          {sp.commonName}
                          <span className="block font-normal italic text-[11px] text-[#5F6368] dark:text-[#9AA7B5]">
                            {sp.scientificName}
                          </span>
                        </td>
                        <td
                          className={`py-2.5 px-3 font-semibold ${
                            sp.legalRegime === 'proibida'
                              ? 'text-[#C5221F] dark:text-[#F28B82]'
                              : sp.legalRegime === 'cr-obrigatorio'
                                ? 'text-[#174EA6] dark:text-[#8AB4F8]'
                                : 'text-[#B06000] dark:text-[#F6C86E]'
                          }`}
                        >
                          {sp.legalBadge ?? 'Regra Geral'}
                          {sp.sizeSlot && (
                            <span className="block font-normal text-[11px] text-[#5F6368] dark:text-[#9AA7B5] mt-0.5">
                              {sp.sizeSlot}
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 px-3 text-[#3C4043] dark:text-[#CBD5DF] leading-relaxed">
                          {sp.biologyAndLaw}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5F6368] dark:text-[#9AA7B5]">
                <span>
                  Cota federal padrão (onde não houver Cota Zero estadual): 10 kg + 1 exemplar (águas continentais) e 15 kg + 1 exemplar (águas marinhas/estuarinas) com Licença PPA ativa.
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('species')}
                  className="inline-flex items-center gap-1 font-medium text-[#1A73E8] dark:text-[#8AB4F8] hover:underline whitespace-nowrap shrink-0"
                >
                  <span>Abrir Guia Completo (47 espécies)</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </section>
          </div>
        )}

        <BackToHomeBar
          onBackHome={() => onNavigate('home')}
          contextNote="Bancada Interativa · 8 Apps e Simuladores Científicos"
        />
      </div>
    </div>
  );
}
