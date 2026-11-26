import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, ShieldAlert, Wrench } from 'lucide-react';
import { KnotTrainerLab } from './KnotTrainerLab';
import { ReelCutawayLab } from './ReelCutawayLab';
import { LabTabs } from './LabTabs';
import { estimatePeLine, evaluateCrimpAndGalvanic } from '../../lib/fishingMath';

type LinesTab = 'knots' | 'layers' | 'pe-calc' | 'terminals';

const LINES_TABS: { id: LinesTab; label: string }[] = [
  { id: 'knots', label: '1. Treinador de Nós (6)' },
  { id: 'layers', label: '2. Polímeros e 4 Camadas' },
  { id: 'pe-calc', label: '3. Escala Japonesa PE' },
  { id: 'terminals', label: '4. Crimpagem e Galvânica' },
];

const TERMINAL_RIGS = [
  {
    id: 'fluoro-clean',
    title: 'Água Limpa / Sem Dentes Cortantes (Robalo, Tucunaré, Pargo-Rosa)',
    leader: '1,5 a 2,5 m de 100% Fluorocarbono (0,35 a 0,62 mm) unido com Nó FG ou Alberto.',
    terminal:
      'Nó Non-Slip Loop direto no pitão do plug ou Snap Inox Reforçado (Magen/Capella) com Nó Palomar.',
    corrosionTip:
      'Nunca misture argola (split ring) de aço niquelado barato com garatéia estanhada/inox: troque por Inox 316 forjado usando alicate bico de papagaio.',
  },
  {
    id: 'wire-toothy',
    title: 'Predadores Navalha em Água Doce (Trairão, Cachorra, Dourado, Piranha)',
    leader:
      'Líder base de Fluorocarbono 0,52–0,70 mm + ponteira de 15 a 25 cm de Titânio Monofilamento ou Aço Flexível 7×7 (30 a 60 lb).',
    terminal:
      'Luva (crimp) ajustada ou nó específico de titânio + Solid Ring soldado para máxima liberdade sem abrir.',
    corrosionTip:
      'O titânio monofilamento não forma "rabicho de porco" após a mordida do Dourado, durando dez vezes mais que o aço comum.',
  },
  {
    id: 'wahoo-offshore',
    title: 'Velocistas Oceânicos Cortantes (Cavala-Verdadeira, Sororoca, Wahoo)',
    leader:
      '30 a 60 cm de Arame Piano (Single-Strand Stainless Wire #7 a #9) em acabamento fosco escuro (camuflado contra ataques no girador!).',
    terminal:
      'Torção Haywire Twist (4 voltas abertas + 4 voltas fechadas de barril) quebrando a ponta limpa em movimento de manivela.',
    corrosionTip:
      'Evite giradores prateados brilhantes no sol: outras cavalas atacam as bolhas do girador e cortam a linha principal acima do aço!',
  },
];

export function LinesAndKnotsLab() {
  const [activeTab, setActiveTab] = useState<LinesTab>('knots');
  const [peGou, setPeGou] = useState<number>(2.0);
  const [rigId, setRigId] = useState<string>(TERMINAL_RIGS[0].id);

  // Interactive Crimp & Galvanic Simulator state
  const [leaderMat, setLeaderMat] = useState<'mono-fluoro' | 'stainless-cable'>('mono-fluoro');
  const [leaderDiamMm, setLeaderDiamMm] = useState<number>(1.2);
  const [sleeveMat, setSleeveMat] = useState<'aluminum-double' | 'copper-black-brass'>(
    'aluminum-double'
  );

  const peSpec = useMemo(() => estimatePeLine(peGou), [peGou]);
  const crimpAudit = useMemo(
    () => evaluateCrimpAndGalvanic(leaderMat, leaderDiamMm, sleeveMat),
    [leaderMat, leaderDiamMm, sleeveMat]
  );
  const selectedRig = TERMINAL_RIGS.find((r) => r.id === rigId) ?? TERMINAL_RIGS[0];

  return (
    <div className="space-y-4">
      <LabTabs
        tabs={LINES_TABS}
        activeId={activeTab}
        onChange={(id) => setActiveTab(id as LinesTab)}
        ariaLabel="Laboratório de linhas, nós, crimpagem e terminais do Capítulo 04"
      />

      {activeTab === 'knots' && <KnotTrainerLab />}

      {activeTab === 'layers' && <ReelCutawayLab section="layers" />}

      {activeTab === 'pe-calc' && (
        <section className="mooc-card p-4 sm:p-6 space-y-4">
          <div className="flex items-start justify-between gap-3 border-b border-[#E8EAED] dark:border-[#273443] pb-3">
            <div>
              <p className="text-xs font-semibold text-[#1A73E8] dark:text-[#8AB4F8]">
                Padrão Japonês Gou · d (mm) ≈ 0,165 × √PE
              </p>
              <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] dark:text-[#EAECEF] mt-1 tracking-tight">
                Conversor Real de Multifilamento PE e Líder Recomendado
              </h3>
            </div>
            <Wrench className="w-5 h-5 text-[#1A73E8] dark:text-[#8AB4F8] shrink-0" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-6 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <label
                  htmlFor="cap04-pe-slider"
                  className="font-medium text-[#1F1F1F] dark:text-[#EAECEF]"
                >
                  Classificação da Linha (PE)
                </label>
                <span className="font-mono font-semibold text-[#1A73E8] dark:text-[#8AB4F8] tabular-nums">
                  PE {peGou.toFixed(1)}
                </span>
              </div>
              <input
                id="cap04-pe-slider"
                type="range"
                min={0.4}
                max={8.0}
                step={0.2}
                value={peGou}
                onChange={(e) => setPeGou(Number(e.target.value))}
                className="w-full accent-[#1A73E8]"
              />
              <div className="flex flex-wrap gap-1.5 pt-1">
                {[
                  { label: 'BFS / Ultralight (PE 0.6)', pe: 0.6 },
                  { label: 'Robalo / Praia (PE 1.2)', pe: 1.2 },
                  { label: 'Tucunaré / Costão (PE 2.5)', pe: 2.5 },
                  { label: 'Slow Pitch / Açu (PE 4.0)', pe: 4.0 },
                  { label: 'Popping / Couro (PE 8.0)', pe: 8.0 },
                ].map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => setPeGou(p.pe)}
                    className="px-2.5 py-1 rounded-md text-xs border border-[#DADCE0] dark:border-[#2E3C4C] bg-[#F8F9FA] dark:bg-[#18222C] text-[#3C4043] dark:text-[#CBD5DF] hover:border-[#1A73E8] whitespace-nowrap"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-3 tabular-nums">
              <div className="p-3.5 rounded-xl bg-[#F8F9FA] dark:bg-[#18222C] border border-[#E8EAED] dark:border-[#273443]">
                <p className="text-xs text-[#5F6368] dark:text-[#A8B6C4]">Diâmetro Nominal Real</p>
                <p className="text-xl font-bold font-mono text-[#1F1F1F] dark:text-[#EAECEF] mt-1">
                  {peSpec.diameterMm.toFixed(3)} mm
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#F8F9FA] dark:bg-[#18222C] border border-[#E8EAED] dark:border-[#273443]">
                <p className="text-xs text-[#5F6368] dark:text-[#A8B6C4]">Resistência Estimada (8X)</p>
                <p className="text-xl font-bold font-mono text-[#1A73E8] dark:text-[#8AB4F8] mt-1">
                  ~{peSpec.strength8xLb} lb ({peSpec.strength8xKg} kg)
                </p>
              </div>
              <div className="col-span-2 p-3.5 rounded-xl bg-[#F8F9FA] dark:bg-[#18222C] border border-[#E8EAED] dark:border-[#273443]">
                <p className="text-xs font-semibold text-[#188038] dark:text-[#7CD9A3]">
                  Cama Anti-Giro no Eixo + Líder Sugerido
                </p>
                <p className="text-xs text-[#3C4043] dark:text-[#CBD5DF] mt-1 leading-relaxed">
                  Inicie com 12 voltas de nylon 0,30 mm no tambor (evita <em>arbor slip</em>) e una{' '}
                  <strong>
                    1,8 m de Fluorocarbono ~{Math.min(130, Math.round(peSpec.strength8xLb * 1.25))} lb
                  </strong>{' '}
                  com Nó FG + Rizzuto lubrificado.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {activeTab === 'terminals' && (
        <section className="mooc-card p-4 sm:p-6 space-y-6">
          <div className="flex items-start justify-between gap-3 border-b border-[#E8EAED] dark:border-[#273443] pb-3">
            <div>
              <p className="text-xs font-semibold text-[#B06000] dark:text-[#F6C86E]">
                Metalurgia Marinha, Luvas de Crimpagem &amp; Anti-Corte
              </p>
              <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] dark:text-[#EAECEF] mt-1 tracking-tight">
                Simulador de Crimpagem (mm) e Auditoria Galvânica
              </h3>
            </div>
            <ShieldAlert
              className="w-5 h-5 text-[#B06000] dark:text-[#F6C86E] shrink-0"
              aria-hidden="true"
            />
          </div>

          {/* Interactive Crimp & Galvanic Corrosion Evaluator */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-6 space-y-4">
              <div className="space-y-1.5">
                <span className="block text-xs font-semibold text-[#1F1F1F] dark:text-[#EAECEF]">
                  1. Material do Líder Pesado (&gt; 80 lb)
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'mono-fluoro', label: 'Mono / Fluorocarbono Grosso' },
                    { id: 'stainless-cable', label: 'Cabo de Aço Inox (7×7 / 7×19)' },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setLeaderMat(m.id as 'mono-fluoro' | 'stainless-cable')}
                      className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors ${
                        leaderMat === m.id
                          ? 'bg-[#1A73E8] text-white border-[#1A73E8]'
                          : 'bg-white dark:bg-[#18222C] text-[#3C4043] dark:text-[#CBD5DF] border-[#DADCE0] dark:border-[#2E3C4C]'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <label
                    htmlFor="crimp-diam-slider"
                    className="font-semibold text-[#1F1F1F] dark:text-[#EAECEF]"
                  >
                    2. Diâmetro Real do Líder:
                  </label>
                  <span className="font-mono font-bold text-[#1A73E8] dark:text-[#8AB4F8] tabular-nums">
                    {leaderDiamMm.toFixed(2)} mm
                  </span>
                </div>
                <input
                  id="crimp-diam-slider"
                  type="range"
                  min={0.8}
                  max={2.2}
                  step={0.05}
                  value={leaderDiamMm}
                  onChange={(e) => setLeaderDiamMm(Number(e.target.value))}
                  className="w-full accent-[#1A73E8]"
                />
              </div>

              <div className="space-y-1.5">
                <span className="block text-xs font-semibold text-[#1F1F1F] dark:text-[#EAECEF]">
                  3. Luva (Sleeve) Selecionada na Caixa
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'aluminum-double', label: 'Alumínio Double-Barrel' },
                    { id: 'copper-black-brass', label: 'Cobre / Latão Preto' },
                  ].map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() =>
                        setSleeveMat(s.id as 'aluminum-double' | 'copper-black-brass')
                      }
                      className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors ${
                        sleeveMat === s.id
                          ? 'bg-[#1A73E8] text-white border-[#1A73E8]'
                          : 'bg-white dark:bg-[#18222C] text-[#3C4043] dark:text-[#CBD5DF] border-[#DADCE0] dark:border-[#2E3C4C]'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-3 tabular-nums">
              <div
                className={`p-4 rounded-xl border space-y-2 ${
                  crimpAudit.galvanicSafe
                    ? 'bg-[#E6F4EA] dark:bg-[#163125] border-[#A8DAB5] dark:border-[#2B5B43]'
                    : 'bg-[#FCE8E6] dark:bg-[#381D1F] border-[#F5C2C0] dark:border-[#6B3236]'
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-bold">
                  {crimpAudit.galvanicSafe ? (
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
                      crimpAudit.galvanicSafe
                        ? 'text-[#13533A] dark:text-[#8DE0AF]'
                        : 'text-[#A50E0E] dark:text-[#F5A39D]'
                    }
                  >
                    {crimpAudit.galvanicSafe
                      ? 'APROVADO · Par Metalúrgico e Mecânico Seguro'
                      : 'REPROVADO · Risco de Rompimento ou Corrosão Galvânica'}
                  </span>
                </div>
                <p className="text-xs text-[#202124] dark:text-[#EAECEF] leading-relaxed">
                  {crimpAudit.warningMessage}
                </p>
                <div className="pt-2 border-t border-black/10 dark:border-white/10 flex flex-wrap justify-between gap-2 text-xs font-mono">
                  <span>Furo interno ideal da luva:</span>
                  <strong>{crimpAudit.recommendedSleeveMm.toFixed(2)} mm (+1 mm flare)</strong>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#F8F9FA] dark:bg-[#18222C] border border-[#E8EAED] dark:border-[#273443] text-xs text-[#3C4043] dark:text-[#CBD5DF] leading-relaxed">
                <strong className="text-[#1F1F1F] dark:text-[#EAECEF]">Acabamento da alça:</strong>{' '}
                {crimpAudit.recommendedLoops}
              </div>
            </div>
          </div>

          {/* Preset Tactical Rigs */}
          <div className="pt-4 border-t border-[#E8EAED] dark:border-[#273443] space-y-3">
            <p className="text-xs font-semibold text-[#5F6368] dark:text-[#A8B6C4]">
              Receitas Clássicas de Empate por Predador:
            </p>
            <div className="flex flex-wrap gap-2">
              {TERMINAL_RIGS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRigId(r.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                    rigId === r.id
                      ? 'bg-[#1A73E8] text-white border-[#1A73E8]'
                      : 'bg-white dark:bg-[#18222C] text-[#3C4043] dark:text-[#CBD5DF] border-[#DADCE0] dark:border-[#2E3C4C] hover:border-[#1A73E8]'
                  }`}
                >
                  {r.title.split('(')[0].trim()}
                </button>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-[#F8F9FA] dark:bg-[#18222C] border border-[#E8EAED] dark:border-[#273443] space-y-2.5">
              <h4 className="text-sm font-semibold text-[#1F1F1F] dark:text-[#EAECEF]">
                {selectedRig.title}
              </h4>
              <p className="text-xs text-[#3C4043] dark:text-[#CBD5DF] leading-relaxed">
                <strong>Líder &amp; Empate:</strong> {selectedRig.leader}
              </p>
              <p className="text-xs text-[#3C4043] dark:text-[#CBD5DF] leading-relaxed">
                <strong>Conexão Terminal:</strong> {selectedRig.terminal}
              </p>
              <p className="text-xs text-[#5F6368] dark:text-[#A8B6C4] pt-2 border-t border-[#E8EAED] dark:border-[#273443] leading-relaxed">
                <strong>Blindagem Eletroquímica:</strong> {selectedRig.corrosionTip}
              </p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
