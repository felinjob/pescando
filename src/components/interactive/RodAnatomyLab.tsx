import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import { EditorialPlate } from '../EditorialPlate';
import {
  BEGINNER_KIT_PROFILES,
  PLATES,
  ROD_ACTIONS_DATA,
  ROD_HOTSPOTS,
} from '../../data/courseContent';
import { assessRodStress, type RodActionId } from '../../lib/fishingMath';
import { ReelCutawayLab } from './ReelCutawayLab';
import { LabTabs } from './LabTabs';

const CAP3_TABS = [
  { id: 'rod-plate', label: '1. Varas e Blanks' },
  { id: 'reel-plate', label: '2. Carretilha 2-Speed' },
  { id: 'blank-sim', label: '3. Simulador High-Sticking' },
  { id: 'workshop', label: '4. Freio, Bobina Vazia e CPT' },
  { id: 'first-kit', label: '5. Meu 1º Kit Equilibrado' },
];

export function RodAnatomyLab() {
  const [activeTab, setActiveTab] = useState<string>('rod-plate');
  const [activeSpotId, setActiveSpotId] = useState<string>(ROD_HOTSPOTS[0].id);
  const [actionId, setActionId] = useState<RodActionId>('fast');
  const [angleDeg, setAngleDeg] = useState<number>(45);
  const [loadKg, setLoadKg] = useState<number>(4.5);
  const [kitId, setKitId] = useState<string>(BEGINNER_KIT_PROFILES[0].id);
  const selectedKit =
    BEGINNER_KIT_PROFILES.find((k) => k.id === kitId) ?? BEGINNER_KIT_PROFILES[0];

  const selectedAction = useMemo(
    () => ROD_ACTIONS_DATA.find((a) => a.id === actionId) ?? ROD_ACTIONS_DATA[1],
    [actionId]
  );

  const stress = useMemo(
    () => assessRodStress(actionId, angleDeg, loadKg),
    [actionId, angleDeg, loadKg]
  );

  const rodSvgPath = useMemo(() => {
    const rad = (angleDeg * Math.PI) / 180;
    const baseLen = 215;
    const x0 = 42;
    const y0 = 188;
    const flexFactor: Record<RodActionId, number> = {
      'extra-fast': 0.72,
      fast: 0.6,
      moderate: 0.42,
      slow: 0.22,
    };
    const f = flexFactor[actionId];
    const bendDrop = Math.min(115, loadKg * 8.5 * (1.15 - f * 0.25));

    const midX = x0 + Math.cos(rad) * baseLen * f;
    const midY = y0 - Math.sin(rad) * baseLen * f;

    const tipStraightX = x0 + Math.cos(rad) * baseLen;
    const tipStraightY = y0 - Math.sin(rad) * baseLen;

    const tipX = tipStraightX + bendDrop * 0.42;
    const tipY = Math.min(182, tipStraightY + bendDrop * 0.78);

    const ctrl1X = x0 + Math.cos(rad) * baseLen * (f + 0.16);
    const ctrl1Y = y0 - Math.sin(rad) * baseLen * (f + 0.16);

    const ctrl2X = midX + Math.cos(rad) * baseLen * (1 - f) * 0.65 + bendDrop * 0.2;
    const ctrl2Y = midY - Math.sin(rad) * baseLen * (1 - f) * 0.45 + bendDrop * 0.28;

    return {
      path: `M ${x0} ${y0} L ${midX.toFixed(1)} ${midY.toFixed(1)} C ${ctrl1X.toFixed(1)} ${ctrl1Y.toFixed(1)}, ${ctrl2X.toFixed(1)} ${ctrl2Y.toFixed(1)}, ${tipX.toFixed(1)} ${tipY.toFixed(1)}`,
      tipX,
      tipY,
      x0,
      y0,
    };
  }, [actionId, angleDeg, loadKg]);

  return (
    <div className="space-y-3.5">
      <LabTabs tabs={CAP3_TABS} activeId={activeTab} onChange={setActiveTab} />

      {activeTab === 'rod-plate' && (
        <EditorialPlate
          src={PLATES.rodsAnatomy}
          alt="Ilustração em aquarela de curvas de ação de varas de pesca, corte de blank de carbono trançado, passador Fuji e reel seat"
          figureCode="PRANCHA 2.1 · ENG-VARA"
          hotspots={ROD_HOTSPOTS}
          activeHotspotId={activeSpotId}
          onSelectHotspot={(spot) => setActiveSpotId(spot.id)}
        />
      )}

      {activeTab === 'reel-plate' && <ReelCutawayLab section="plate" />}

      {activeTab === 'blank-sim' && (
        <section className="mooc-card p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#E8EAED]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#1A73E8]">
                Simulador de Blank
              </p>
              <h3 className="text-base sm:text-lg font-semibold text-[#1F1F1F] mt-0.5 tracking-tight">
                Curva de Flexão e Risco de High-Sticking
              </h3>
            </div>
            <span className="font-mono text-[11px] text-[#188038] font-medium tabular-nums bg-[#E6F4EA] px-2.5 py-0.5 rounded-full">
              Ângulo ideal: 40° a 50°
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            <div className="lg:col-span-7 bg-[#F8F9FA] border border-[#E8EAED] rounded-xl p-3.5 space-y-3">
              <svg
                viewBox="0 0 360 210"
                className="w-full max-h-[210px] h-auto"
                role="img"
                aria-label={`Simulação de curvatura para vara ${selectedAction.name} em ${angleDeg} graus com carga de ${loadKg} kg`}
              >
                <line x1="20" y1="188" x2="340" y2="188" stroke="#DADCE0" strokeWidth="1" />
                <line x1="42" y1="20" x2="42" y2="195" stroke="#DADCE0" strokeWidth="1" strokeDasharray="3 3" />
                <line
                  x1="42"
                  y1="188"
                  x2="185"
                  y2="45"
                  stroke="#188038"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                  opacity="0.7"
                />
                <text x="150" y="54" fill="#188038" fontSize="10" fontFamily="IBM Plex Mono">
                  45° seguro
                </text>
                <line
                  x1="42"
                  y1="188"
                  x2="105"
                  y2="24"
                  stroke="#C5221F"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                  opacity="0.75"
                />
                <text x="98" y="28" fill="#C5221F" fontSize="10" fontFamily="IBM Plex Mono">
                  &gt;65° risco
                </text>

                <line
                  x1={rodSvgPath.tipX}
                  y1={rodSvgPath.tipY}
                  x2={rodSvgPath.tipX}
                  y2="198"
                  stroke="#1A73E8"
                  strokeWidth="1.6"
                  strokeDasharray="4 3"
                />
                <circle cx={rodSvgPath.tipX} cy={rodSvgPath.tipY} r="3" fill="#1F1F1F" />
                <circle cx={rodSvgPath.tipX} cy={198} r="5.5" fill="#1A73E8" />

                <path
                  d={rodSvgPath.path}
                  fill="none"
                  stroke={stress.riskLevel === 'high-sticking' ? '#C5221F' : '#1A73E8'}
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <circle cx={rodSvgPath.x0} cy={rodSvgPath.y0} r="6" fill="#1F1F1F" />
              </svg>

              <div className="pt-2.5 border-t border-[#E8EAED] flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold">
                  {stress.riskLevel === 'high-sticking' ? (
                    <>
                      <AlertTriangle className="w-4 h-4 text-[#C5221F] shrink-0" aria-hidden="true" />
                      <span className="text-[#C5221F]">Risco de High-Sticking</span>
                    </>
                  ) : stress.riskLevel === 'caution' ? (
                    <>
                      <Info className="w-4 h-4 text-[#B06000] shrink-0" aria-hidden="true" />
                      <span className="text-[#B06000]">Atenção na Ponteira</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-[#188038] shrink-0" aria-hidden="true" />
                      <span className="text-[#188038]">Curva Segura</span>
                    </>
                  )}
                </div>
                <span className="font-mono text-xs font-medium text-[#1F1F1F] tabular-nums">
                  Estresse: {stress.tipStressPct}%
                </span>
              </div>
              <p className="text-xs text-[#3C4043] leading-[1.48]">{stress.advice}</p>
            </div>

            <div className="lg:col-span-5 space-y-3.5">
              <div className="space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-[#5F6368]">
                  1. Ação do Blank
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {ROD_ACTIONS_DATA.map((a) => (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => setActionId(a.id)}
                      aria-pressed={a.id === actionId}
                      className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                        a.id === actionId
                          ? 'bg-[#1A73E8] text-white border-[#1A73E8]'
                          : 'bg-white text-[#3C4043] border-[#DADCE0] hover:border-[#1A73E8]'
                      }`}
                    >
                      {a.name}
                    </button>
                  ))}
                </div>
                <div className="p-3 bg-[#F8F9FA] border border-[#E8EAED] rounded-xl space-y-1 text-xs leading-[1.46]">
                  <p className="font-semibold text-[#1F1F1F]">{selectedAction.flexLabel}</p>
                  <p className="text-[#3C4043]">
                    <strong className="text-[#188038]">Ideal:</strong> {selectedAction.bestFor}
                  </p>
                  <p className="text-[#C5221F]">
                    <strong>Cuidado:</strong> {selectedAction.caution}
                  </p>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="rod-angle-slider" className="font-medium text-[#1F1F1F]">
                    2. Ângulo da vara
                  </label>
                  <span className="font-mono font-semibold text-[#1A73E8] tabular-nums">
                    {angleDeg}°
                  </span>
                </div>
                <input
                  id="rod-angle-slider"
                  type="range"
                  min={20}
                  max={85}
                  step={5}
                  value={angleDeg}
                  onChange={(e) => setAngleDeg(Number(e.target.value))}
                  className="w-full h-1.5 accent-[#1A73E8] cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="rod-load-slider" className="font-medium text-[#1F1F1F]">
                    3. Tração do peixe
                  </label>
                  <span className="font-mono font-semibold text-[#C5221F] tabular-nums">
                    {loadKg.toFixed(1)} kg
                  </span>
                </div>
                <input
                  id="rod-load-slider"
                  type="range"
                  min={1}
                  max={12}
                  step={0.5}
                  value={loadKg}
                  onChange={(e) => setLoadKg(Number(e.target.value))}
                  className="w-full h-1.5 accent-[#C5221F] cursor-pointer"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {activeTab === 'workshop' && <ReelCutawayLab section="workshop" />}

      {activeTab === 'first-kit' && (
        <section className="mooc-card p-4 sm:p-5 space-y-4">
          <div className="border-b border-[#E8EAED] pb-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#188038]">
              Consultoria Sem Marketing · Equilíbrio Real
            </p>
            <h3 className="text-lg sm:text-xl font-semibold text-[#1F1F1F] mt-1">
              Monte Seu Conjunto Ideal Sem Cair no Mito do &ldquo;IM12 / 18 Rolamentos&rdquo;
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {BEGINNER_KIT_PROFILES.map((k) => (
              <button
                key={k.id}
                type="button"
                onClick={() => setKitId(k.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  kitId === k.id
                    ? 'bg-[#1A73E8] text-white border-[#1A73E8]'
                    : 'bg-white text-[#3C4043] border-[#DADCE0] hover:border-[#1A73E8]'
                }`}
              >
                {k.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs sm:text-sm text-[#3C4043]">
            <div className="p-4 rounded-xl bg-[#F8F9FA] border border-[#E8EAED] space-y-2">
              <p><strong>Carretel:</strong> {selectedKit.reelType}</p>
              <p><strong>Vara:</strong> {selectedKit.rodSpec}</p>
              <p><strong>Linha & Líder:</strong> {selectedKit.lineSpec}</p>
            </div>
            <div className="p-4 rounded-xl bg-[#F8F9FA] border border-[#E8EAED] space-y-2">
              <p><strong className="text-[#188038]">Por que funciona:</strong> {selectedKit.whyItWorks}</p>
              <p><strong className="text-[#C5221F]">Armadilha de vitrine a evitar:</strong> {selectedKit.avoidTrap}</p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
