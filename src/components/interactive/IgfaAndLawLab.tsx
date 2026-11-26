import { useMemo, useState } from 'react';
import { AlertTriangle, Calendar, CheckCircle2, Flag } from 'lucide-react';
import {
  BRAZIL_FISHING_CALENDAR,
  IGFA_CLASS_MATRIX,
  TROPHY_FLAGS,
} from '../../data/courseContent';
import legislationData from '../../data/legislation2026.json';
import { auditIgfaRig } from '../../lib/fishingMath';
import { LabTabs } from './LabTabs';

type IgfaTab = 'auditor' | 'flags' | 'calendar' | 'law';

const IGFA_TABS: { id: IgfaTab; label: string }[] = [
  { id: 'auditor', label: '1. Auditor IGFA' },
  { id: 'flags', label: '2. Bandeiras' },
  { id: 'calendar', label: '3. Piracema e Épocas' },
  { id: 'law', label: '4. Quadro Legal 2026' },
];

const MONTH_LABELS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

interface LegislationItem {
  id: string;
  commonName: string;
  scientificName: string;
  statusMMA2026: string;
  regimeCategory: string;
  legalBasis: string;
  regime2026: string;
  closedSeason: string;
  minMaxSize: string;
  notes: string;
}

const LAW_LIST = legislationData as LegislationItem[];

export function IgfaAndLawLab() {
  const [activeTab, setActiveTab] = useState<IgfaTab>('auditor');
  const [igfaClass, setIgfaClass] = useState<number>(50);
  const [doubleM, setDoubleM] = useState<number>(3.0);
  const [leaderM, setLeaderM] = useState<number>(8.5);
  const [hoistedFlagIds, setHoistedFlagIds] = useState<string[]>([
    'marlin-azul',
    'dourado',
    'wahoo',
    'atum',
    'release-tag',
  ]);
  const [regimeFilter, setRegimeFilter] = useState<string>('todos');

  const audit = useMemo(
    () => auditIgfaRig(igfaClass, doubleM, leaderM),
    [igfaClass, doubleM, leaderM]
  );

  const toggleFlag = (id: string) => {
    setHoistedFlagIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const orderedHoistedFlags = useMemo(
    () =>
      TROPHY_FLAGS.filter((f) => hoistedFlagIds.includes(f.id)).sort((a, b) => a.rank - b.rank),
    [hoistedFlagIds]
  );

  const filteredLaw = useMemo(() => {
    if (regimeFilter === 'todos') return LAW_LIST;
    return LAW_LIST.filter((item) => item.regimeCategory === regimeFilter);
  }, [regimeFilter]);

  return (
    <div className="space-y-4">
      <LabTabs
        tabs={IGFA_TABS}
        activeId={activeTab}
        onChange={(id) => setActiveTab(id as IgfaTab)}
        ariaLabel="Práticas interativas de regras IGFA e legislação"
      />

      {activeTab === 'auditor' && (
      <section className="mooc-card p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#E8EAED]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#1A73E8]">
              Auditoria de Torneio · Água Salgada
            </p>
            <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] mt-1 tracking-tight">
              Auditor de Montagem IGFA em Tempo Real
            </h3>
            <p className="text-sm text-[#5F6368] mt-1 leading-[1.5]">
              Ajuste o tamanho da Linha Dupla (Bimini Twist) e do Líder para testar se a montagem passa na medição oficial.
            </p>
          </div>
          <span className="font-mono text-xs font-medium text-[#174EA6] bg-[#E8F0FE] px-2.5 py-1 rounded-full tabular-nums">
            Teto combinado: {audit.maxCombinedM.toFixed(2)} m
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div>
              <p className="text-xs font-medium text-[#1F1F1F] mb-2">Classe IGFA da Linha</p>
              <div className="flex flex-wrap gap-1.5">
                {[12, 16, 20, 30, 50, 80, 130].map((cls) => (
                  <button
                    key={cls}
                    type="button"
                    onClick={() => setIgfaClass(cls)}
                    className={`px-3 py-1.5 rounded-full text-xs font-mono border transition-colors ${
                      igfaClass === cls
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
                <label htmlFor="igfa-double" className="font-medium text-[#1F1F1F]">
                  Linha Dupla (Bimini Twist)
                </label>
                <span className="font-mono font-semibold text-[#1A73E8] tabular-nums">
                  {doubleM.toFixed(2)} m (máx {audit.maxSingleSegmentM.toFixed(2)} m)
                </span>
              </div>
              <input
                id="igfa-double"
                type="range"
                min={0}
                max={10.5}
                step={0.25}
                value={doubleM}
                onChange={(e) => setDoubleM(Number(e.target.value))}
                className="w-full h-1.5 accent-[#1A73E8] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs sm:text-sm mb-1.5">
                <label htmlFor="igfa-leader" className="font-medium text-[#1F1F1F]">
                  Líder (Wind-On / Shock)
                </label>
                <span className="font-mono font-semibold text-[#188038] tabular-nums">
                  {leaderM.toFixed(2)} m (máx {audit.maxSingleSegmentM.toFixed(2)} m)
                </span>
              </div>
              <input
                id="igfa-leader"
                type="range"
                min={0}
                max={10.5}
                step={0.25}
                value={leaderM}
                onChange={(e) => setLeaderM(Number(e.target.value))}
                className="w-full h-1.5 accent-[#188038] cursor-pointer"
              />
            </div>
          </div>

          <div className="lg:col-span-5 p-4 sm:p-5 bg-[#F8F9FA] border border-[#E8EAED] rounded-xl space-y-3.5">
            <div className="flex items-center gap-2 text-sm font-semibold">
              {audit.allCompliant ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-[#188038]" aria-hidden="true" />
                  <span className="text-[#188038]">Montagem Aprovada (IGFA OK)</span>
                </>
              ) : (
                <>
                  <AlertTriangle className="w-5 h-5 text-[#C5221F]" aria-hidden="true" />
                  <span className="text-[#C5221F]">Desclassificação (DQ IGFA)</span>
                </>
              )}
            </div>

            <dl className="space-y-2 text-xs sm:text-sm border-t border-[#E8EAED] pt-3">
              <div className="flex justify-between">
                <dt className="text-[#5F6368]">Total combinado</dt>
                <dd className="font-mono font-semibold text-[#1F1F1F] tabular-nums">
                  {audit.combinedM.toFixed(2)} m / {audit.maxCombinedM.toFixed(2)} m
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#5F6368]">Linha dupla</dt>
                <dd className="font-mono tabular-nums text-[#3C4043]">
                  {audit.doubleLineOk ? 'OK' : `Excede +${audit.excessDoubleM} m`}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#5F6368]">Líder</dt>
                <dd className="font-mono tabular-nums text-[#3C4043]">
                  {audit.leaderOk ? 'OK' : `Excede +${audit.excessLeaderM} m`}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#5F6368]">Soma combinada</dt>
                <dd className="font-mono tabular-nums text-[#3C4043]">
                  {audit.combinedOk ? 'OK' : `Excede +${audit.excessCombinedM} m`}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="pt-5 border-t border-[#E8EAED] space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#5F6368]">
            Matriz Oficial das Principais Classes Oceânicas IGFA
          </p>

          {/* Mobile: Stacked clean structured cards (ZERO horizontal scroll on 390px viewports) */}
          <div className="grid grid-cols-1 gap-3 md:hidden">
            {IGFA_CLASS_MATRIX.map((row) => (
              <div
                key={row.cls}
                className="rounded-xl border border-[#DADCE0] bg-[#F8F9FA] p-3.5 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E8EAED]">
                  <span className="font-mono text-sm font-bold text-[#1A73E8]">
                    {row.cls}
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#E6F4EA] text-[#188038] font-mono text-[11px] font-semibold">
                    Strike 30%: {row.strike30}
                  </span>
                </div>
                <dl className="grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-lg bg-white border border-[#E8EAED] p-2">
                    <dt className="text-[10px] uppercase tracking-wide text-[#5F6368]">
                      Dupla / Líder máx.
                    </dt>
                    <dd className="font-mono font-semibold text-[#1F1F1F] mt-0.5 tabular-nums">
                      {row.maxDouble}
                    </dd>
                  </div>
                  <div className="rounded-lg bg-white border border-[#E8EAED] p-2">
                    <dt className="text-[10px] uppercase tracking-wide text-[#5F6368]">
                      Soma máx.
                    </dt>
                    <dd className="font-mono font-semibold text-[#1F1F1F] mt-0.5 tabular-nums">
                      {row.maxCombined}
                    </dd>
                  </div>
                </dl>
                <p className="text-xs text-[#3C4043] leading-relaxed">
                  <strong className="text-[#1F1F1F]">Uso típico:</strong> {row.typicalUse}
                </p>
              </div>
            ))}
          </div>

          {/* Desktop: Clean spacious reference table */}
          <div className="hidden md:block">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#DADCE0] text-[#5F6368]">
                  <th className="py-2.5 pr-4 font-semibold">Classe</th>
                  <th className="py-2.5 px-3 font-semibold">Dupla / Líder máx.</th>
                  <th className="py-2.5 px-3 font-semibold">Soma máx.</th>
                  <th className="py-2.5 px-3 font-semibold">Strike (30%)</th>
                  <th className="py-2.5 pl-3 font-semibold">Uso típico</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8EAED]">
                {IGFA_CLASS_MATRIX.map((row) => (
                  <tr key={row.cls}>
                    <td className="py-2.5 pr-4 font-mono font-semibold text-[#1A73E8] whitespace-nowrap">
                      {row.cls}
                    </td>
                    <td className="py-2.5 px-3 font-mono tabular-nums whitespace-nowrap text-[#1F1F1F]">
                      {row.maxDouble}
                    </td>
                    <td className="py-2.5 px-3 font-mono tabular-nums font-semibold whitespace-nowrap text-[#1F1F1F]">
                      {row.maxCombined}
                    </td>
                    <td className="py-2.5 px-3 font-mono tabular-nums whitespace-nowrap text-[#188038]">
                      {row.strike30}
                    </td>
                    <td className="py-2.5 pl-3 text-[#5F6368] leading-relaxed">
                      {row.typicalUse}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      )}

      {activeTab === 'flags' && (
      <section className="mooc-card p-4 sm:p-5 space-y-4">
        <div className="border-b border-[#E8EAED] pb-3">
          <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] tracking-tight">
            Montador de Adriça de Bandeiras (Hierarquia 1 a 7)
          </h3>
          <p className="text-sm text-[#5F6368] mt-1 leading-[1.5]">
            Toque nas bandeiras capturadas ou soltas no dia para ordenar automaticamente a adriça do tangão de boreste.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          <div className="md:col-span-6 flex flex-wrap gap-1.5">
            {TROPHY_FLAGS.map((flag) => {
              const active = hoistedFlagIds.includes(flag.id);
              return (
                <button
                  key={flag.id}
                  type="button"
                  onClick={() => toggleFlag(flag.id)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    active
                      ? 'bg-[#1A73E8] text-white border-[#1A73E8]'
                      : 'bg-white text-[#3C4043] border-[#DADCE0] hover:border-[#1A73E8]'
                  }`}
                >
                  <Flag className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{flag.name}</span>
                </button>
              );
            })}
          </div>

          <div className="md:col-span-6 bg-[#F8F9FA] border border-[#E8EAED] rounded-xl p-4 sm:p-5">
            <p className="text-xs font-mono text-[#5F6368] mb-3">
              Ordem correta na adriça (do topo para a base):
            </p>
            {orderedHoistedFlags.length === 0 ? (
              <p className="text-sm text-[#5F6368]">
                Selecione pelo menos uma bandeira ao lado para montar a adriça.
              </p>
            ) : (
              <ol className="space-y-3">
                {orderedHoistedFlags.map((flag, idx) => (
                  <li key={flag.id} className="flex items-start gap-3">
                    <span
                      className="w-10 h-6 rounded-md shrink-0 flex items-center justify-center font-mono text-[11px] font-bold border border-black/15"
                      style={{ backgroundColor: flag.color, color: flag.accent }}
                    >
                      #{idx + 1}
                    </span>
                    <div className="text-xs sm:text-sm">
                      <p className="font-semibold text-[#1F1F1F]">{flag.name}</p>
                      <p className="text-[#5F6368] mt-0.5 leading-[1.5]">{flag.rule}</p>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      </section>
      )}

      {activeTab === 'calendar' && (
      <section className="mooc-card p-4 sm:p-5 space-y-4">
        <div className="border-b border-[#E8EAED] pb-3 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#188038]">
              Planejamento de Viagem · Janeiro a Dezembro
            </p>
            <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] mt-1 tracking-tight">
              Calendário Brasileiro de Piracema, Defesos e Temporadas
            </h3>
            <p className="text-sm text-[#5F6368] mt-1 leading-[1.5]">
              Veja quando os rios fecham para reprodução e quais meses concentram o auge no mar e na Amazônia.
            </p>
          </div>
          <Calendar className="w-5 h-5 text-[#1A73E8] hidden sm:block shrink-0" aria-hidden="true" />
        </div>

        <div className="flex flex-wrap gap-4 text-xs text-[#5F6368]">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-[#188038] inline-block" aria-hidden="true" />
            Auge (Melhor época)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-[#D2E3FC] inline-block" aria-hidden="true" />
            Boa atividade
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-[#C5221F] inline-block" aria-hidden="true" />
            Defeso / Piracema
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-white border border-[#DADCE0] inline-block" aria-hidden="true" />
            Entressafra
          </span>
        </div>

        <div className="space-y-3.5">
          {BRAZIL_FISHING_CALENDAR.map((band) => (
            <div key={band.id} className="p-4 bg-[#F8F9FA] border border-[#E8EAED] rounded-xl space-y-2.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="text-base font-semibold text-[#1F1F1F]">{band.title}</h4>
                <span className="font-mono text-[11px] text-[#1A73E8] font-medium">{band.region}</span>
              </div>

              <div className="grid grid-cols-6 sm:grid-cols-12 gap-1" role="list" aria-label={`Meses de ${band.title}`}>
                {band.months.map((status, idx) => {
                  const statusStyle =
                    status === 'peak'
                      ? 'bg-[#188038] text-white font-semibold'
                      : status === 'good'
                        ? 'bg-[#D2E3FC] text-[#174EA6] font-medium'
                        : status === 'closed'
                          ? 'bg-[#C5221F] text-white font-semibold'
                          : 'bg-white text-[#5F6368] border border-[#DADCE0]';
                  const statusTitle =
                    status === 'peak'
                      ? 'Auge'
                      : status === 'good'
                        ? 'Bom'
                        : status === 'closed'
                          ? 'Defeso / Proibido'
                          : 'Entressafra';
                  return (
                    <div
                      key={MONTH_LABELS[idx]}
                      role="listitem"
                      title={`${MONTH_LABELS[idx]}: ${statusTitle}`}
                      className={`py-1.5 rounded-md text-center font-mono text-[10px] sm:text-[11px] ${statusStyle}`}
                    >
                      {MONTH_LABELS[idx]}
                    </div>
                  );
                })}
              </div>

              <p className="text-xs sm:text-sm text-[#3C4043] leading-[1.52]">{band.summary}</p>
            </div>
          ))}
        </div>
      </section>
      )}

      {activeTab === 'law' && (
      <section className="mooc-card p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-3 border-b border-[#E8EAED]">
          <div>
            <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] tracking-tight">
              Quadro Legal 2026/2027 ({LAW_LIST.length} Espécies Monitoradas)
            </h3>
            <p className="text-sm text-[#5F6368] mt-1 leading-[1.5]">
              Portarias GM/MMA nº 1.666 e 1.667/2026, Transporte Zero e regras de defeso.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'todos', label: 'Todas' },
              { id: 'proibida', label: 'Proibidas (Zero)' },
              { id: 'restrita', label: 'Restritas / C&R' },
              { id: 'regulamentada', label: 'Regulamentadas' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setRegimeFilter(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors whitespace-nowrap ${
                  regimeFilter === tab.id
                    ? 'bg-[#1A73E8] text-white border-[#1A73E8]'
                    : 'bg-white text-[#3C4043] border-[#DADCE0] hover:border-[#1A73E8]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="md:hidden space-y-3">
          {filteredLaw.map((item) => (
            <div key={item.id} className="p-4 bg-[#F8F9FA] border border-[#E8EAED] rounded-xl space-y-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-base font-semibold text-[#1F1F1F]">{item.commonName}</p>
                <span className="font-mono text-[11px] font-semibold text-[#C5221F] shrink-0">
                  {item.statusMMA2026}
                </span>
              </div>
              <p className="italic text-xs text-[#5F6368]">{item.scientificName}</p>
              <p className="text-sm text-[#3C4043]">{item.regime2026}</p>
              <p className="text-xs text-[#5F6368]">{item.notes}</p>
              <p className="text-[11px] font-mono text-[#188038] pt-1.5 border-t border-[#E8EAED]">
                Base: {item.legalBasis}
              </p>
            </div>
          ))}
        </div>

        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#DADCE0] text-[#5F6368]">
                <th className="py-2.5 pr-4 font-semibold">Espécie</th>
                <th className="py-2.5 px-3 font-semibold">Status MMA</th>
                <th className="py-2.5 px-3 font-semibold">Regime 2026</th>
                <th className="py-2.5 pl-3 font-semibold">Base Legal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8EAED]">
              {filteredLaw.map((item) => (
                <tr key={item.id} className="align-top">
                  <td className="py-3 pr-4">
                    <p className="font-semibold text-[#1F1F1F]">{item.commonName}</p>
                    <p className="italic text-xs text-[#5F6368]">{item.scientificName}</p>
                  </td>
                  <td className="py-3 px-3 font-mono text-xs whitespace-nowrap text-[#C5221F] font-medium">
                    {item.statusMMA2026}
                  </td>
                  <td className="py-3 px-3 text-[#3C4043] max-w-md">
                    <p>{item.regime2026}</p>
                    <p className="text-xs text-[#5F6368] mt-1">{item.notes}</p>
                  </td>
                  <td className="py-3 pl-3 text-xs text-[#5F6368] whitespace-nowrap">
                    {item.legalBasis}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      )}
    </div>
  );
}
