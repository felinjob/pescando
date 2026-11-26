import { useMemo, useState } from 'react';
import { Compass, Zap } from 'lucide-react';
import { LabTabs } from './LabTabs';
import { LureCadenceTrainer } from './LureCadenceTrainer';
import {
  recommendLureStrategy,
  type DepthTarget,
  type TempCondition,
  type WaterClarity,
} from '../../lib/lureAdvisor';

type LureLabTab = 'advisor' | 'cadence' | 'hookset';

const LURE_LAB_TABS: { id: LureLabTab; label: string }[] = [
  { id: 'advisor', label: '1. Qual Isca Usar Agora?' },
  { id: 'cadence', label: '2. Treinador de Cadência' },
  { id: 'hookset', label: '3. Mecânica da Ferrada e Salto' },
];

const HOOKSET_SCENARIOS = [
  {
    id: 'dourado-jump',
    label: 'Dourado de Rio Saltando (Artificial)',
    correctMove: 'TENSÃO CONTÍNUA ABSOLUTA + PONTA DA VARA BAIXA RENTE À ÁGUA',
    fatalError: 'Dar linha frouxa ("reverência") como se fosse um Tarpon!',
    physics:
      'A mandíbula do Salminus brasiliensis é uma armadura óssea onde garatéias mal passam da farpa. Um milímetro de linha bamba durante a chacoalhada aérea ejeta o plug na hora!',
  },
  {
    id: 'tarpon-jump',
    label: 'Tarpon Gigante Saltando no Mar',
    correctMove: 'BOW TO THE KING: EMPURRE OS BRAÇOS À FRENTE CEDENDO PRESSÃO NO SALTO',
    fatalError: 'Travar a vara para trás tentando segurar 70 kg no ar!',
    physics:
      'Quando o Camurupim cai de costas sobre o líder esticado ou bate a cauda no fio sob tensão máxima, o choque inercial rompe até fluorocarbono 100 lb. Retome tensão assim que ele tocar na água.',
  },
  {
    id: 'circle-inline',
    label: 'Isca Natural no Circle Hook Inline (0°)',
    correctMove: 'ZERO TRANCO SECO: APONTE A VARA, AVANCE O FREIO E RECOLHA CONTÍNUO',
    fatalError: 'Puxar duas fisgadas violentas de cinema no reflexo!',
    physics:
      'O tranco arranca o anzol circular fechado da boca antes de girar. A tensão progressiva faz o anzol deslizar intacto do esôfago até travar na dobra da mandíbula (85% canto da boca).',
  },
  {
    id: 'surface-explosion',
    label: 'Explosão na Zara ou Popper (Tucunaré / Trairão)',
    correctMove: 'ESPERE SENTIR O PESO NA VARA ("CONTE UM-MIL") ANTES DE CONFIRMAR',
    fatalError: 'Fisgar no susto visual/sonoro do jato d’água!',
    physics:
      'A luz e o som chegam aos seus sentidos antes de o peixe sugar e virar com a isca flutuante. Puxar no barulho traz a zara voando na direção do barco!',
  },
  {
    id: 'fly-tropical',
    label: 'Streamer no Fly Fishing (Robalo / Tarpon / Dourado)',
    correctMove: 'STRIP-SET: PONTA DA VARA APONTADA NA ÁGUA + PUXÃO SECO NA LINHA COM A MÃO',
    fatalError: 'Erguer a vara macia de fly para o céu ("Trout-Set")!',
    physics:
      'A ponta flexível da vara #8–#12 amortece o curso e não penetra anzóis grossos de água salgada; puxar a linha reto transfere 100% da força ao anzol e permite repetir se o peixe errar!',
  },
];

export function LuresAndHooksetLab() {
  const [activeTab, setActiveTab] = useState<LureLabTab>('advisor');
  const [clarity, setClarity] = useState<WaterClarity>('clear');
  const [tempCond, setTempCond] = useState<TempCondition>('warm-active');
  const [depthTarget, setDepthTarget] = useState<DepthTarget>('surface');
  const [scenarioId, setScenarioId] = useState<string>(HOOKSET_SCENARIOS[0].id);

  const lureAdvice = useMemo(
    () => recommendLureStrategy(clarity, tempCond, depthTarget),
    [clarity, tempCond, depthTarget]
  );

  const activeScenario =
    HOOKSET_SCENARIOS.find((s) => s.id === scenarioId) ?? HOOKSET_SCENARIOS[0];

  return (
    <div className="space-y-4">
      <LabTabs
        tabs={LURE_LAB_TABS}
        activeId={activeTab}
        onChange={(id) => setActiveTab(id as LureLabTab)}
        ariaLabel="Laboratório de iscas, cadências e biomecânica da fisgada"
      />

      {activeTab === 'advisor' && (
        <section className="mooc-card p-4 sm:p-5 space-y-4">
          <div className="border-b border-[#E8EAED] pb-3 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#1A73E8]">
                Decisão Tática em 3 Variáveis
              </p>
              <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] mt-1 tracking-tight">
                Qual Isca Amarrar no Snap Agora?
              </h3>
            </div>
            <Compass className="w-5 h-5 text-[#1A73E8] shrink-0" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            <div>
              <label htmlFor="cap05-clarity" className="block text-xs font-medium text-[#1F1F1F] mb-1.5">
                1. Transparência da Água
              </label>
              <select
                id="cap05-clarity"
                value={clarity}
                onChange={(e) => setClarity(e.target.value as WaterClarity)}
                className="w-full px-3 py-2.5 rounded-lg border border-[#DADCE0] bg-white text-sm text-[#1F1F1F] focus:outline-none focus:border-[#1A73E8]"
              >
                <option value="clear">Água Cristalina / Limpa</option>
                <option value="stained">Água Esverdeada / Chá</option>
                <option value="murky">Água Turva / Barrenta</option>
              </select>
            </div>

            <div>
              <label htmlFor="cap05-temp" className="block text-xs font-medium text-[#1F1F1F] mb-1.5">
                2. Clima e Atividade (Q10)
              </label>
              <select
                id="cap05-temp"
                value={tempCond}
                onChange={(e) => setTempCond(e.target.value as TempCondition)}
                className="w-full px-3 py-2.5 rounded-lg border border-[#DADCE0] bg-white text-sm text-[#1F1F1F] focus:outline-none focus:border-[#1A73E8]"
              >
                <option value="warm-active">Água Quente / Peixe Caçando</option>
                <option value="mild">Temperatura Estável / Normal</option>
                <option value="cold-front">Frente Fria / Peixe Manhoso</option>
              </select>
            </div>

            <div>
              <label htmlFor="cap05-depth" className="block text-xs font-medium text-[#1F1F1F] mb-1.5">
                3. Andar da Coluna d’Água
              </label>
              <select
                id="cap05-depth"
                value={depthTarget}
                onChange={(e) => setDepthTarget(e.target.value as DepthTarget)}
                className="w-full px-3 py-2.5 rounded-lg border border-[#DADCE0] bg-white text-sm text-[#1F1F1F] focus:outline-none focus:border-[#1A73E8]"
              >
                <option value="surface">Superfície / Flor d’Água</option>
                <option value="midwater">Meia-Água / Galhadas</option>
                <option value="bottom">Fundo / Canal / Parcel</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            <div className="p-4 bg-[#F8F9FA] border border-[#E8EAED] rounded-xl">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#174EA6]">
                Família Recomendada
              </p>
              <p className="text-sm font-semibold text-[#1F1F1F] mt-1">{lureAdvice.lureFamily}</p>
              <p className="text-xs text-[#5F6368] mt-2 leading-relaxed">{lureAdvice.retrieveCadence}</p>
            </div>
            <div className="p-4 bg-[#F8F9FA] border border-[#E8EAED] rounded-xl">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#188038]">
                Cor & Assinatura Acústica
              </p>
              <p className="text-sm font-semibold text-[#1F1F1F] mt-1">{lureAdvice.colorPalette}</p>
              <p className="text-xs text-[#5F6368] mt-2 leading-relaxed">{lureAdvice.soundProfile}</p>
            </div>
            <div className="p-4 bg-[#F8F9FA] border border-[#E8EAED] rounded-xl">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#5F6368]">
                Mecanismo Sensorial
              </p>
              <p className="text-xs text-[#3C4043] mt-1.5 leading-relaxed">{lureAdvice.rationale}</p>
            </div>
          </div>
        </section>
      )}

      {activeTab === 'cadence' && <LureCadenceTrainer />}

      {activeTab === 'hookset' && (
        <section className="mooc-card p-4 sm:p-5 space-y-4">
          <div className="flex items-start justify-between gap-3 border-b border-[#E8EAED] pb-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#188038]">
                Reflexo Muscular Correto · Dourado vs. Tarpon & Circle 0°
              </p>
              <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] mt-1 tracking-tight">
                Simulador de Fisgada e Conduta no Salto
              </h3>
            </div>
            <Zap className="w-5 h-5 text-[#188038] shrink-0" aria-hidden="true" />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {HOOKSET_SCENARIOS.map((sc) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => setScenarioId(sc.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  scenarioId === sc.id
                    ? 'bg-[#188038] text-white border-[#188038]'
                    : 'bg-white text-[#3C4043] border-[#DADCE0] hover:border-[#188038]'
                }`}
              >
                {sc.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div className="p-4 rounded-xl bg-[#F8F9FA] border border-[#E8EAED] space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#188038]">
                Reação Técnica Correta
              </p>
              <p className="text-sm font-bold text-[#1F1F1F]">{activeScenario.correctMove}</p>
              <p className="text-xs text-[#5F6368] pt-1 border-t border-[#E8EAED]">
                <strong>Erro que perde o peixe:</strong> {activeScenario.fatalError}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#F8F9FA] border border-[#E8EAED] space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#1A73E8]">
                Explicação Biomecânica
              </p>
              <p className="text-xs text-[#3C4043] leading-relaxed">{activeScenario.physics}</p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
