import { useMemo, useState } from 'react';
import { CloudSun, Compass, Radio, Waves } from 'lucide-react';
import { EditorialPlate, type PlateInteractiveItem } from '../EditorialPlate';
import { LabTabs } from './LabTabs';
import waterReadingPlate from '../../assets/images/art_lab_water_reading_1795689335213.jpg';
import { BOAT_ELECTRONICS_DATA, WATER_ZONES } from '../../data/courseContent';
import {
  evaluateWaterConditions,
  type EnvironmentKind,
  type TideMoonKind,
  type WeatherTrendKind,
} from '../../lib/weatherTideAdvisor';

type WeatherTab = 'plate' | 'simulator' | 'tides' | 'column' | 'electronics';

const WEATHER_TABS: { id: WeatherTab; label: string }[] = [
  { id: 'plate', label: '1. Leitura de Água' },
  { id: 'simulator', label: '2. Simulador de Maré' },
  { id: 'tides', label: '3. Lua e Tábua' },
  { id: 'column', label: '4. Coluna e Termoclina' },
  { id: 'electronics', label: '5. VHF, CHIRP e Aves' },
];

const WATER_READING_HOTSPOTS: PlateInteractiveItem[] = [
  {
    id: 'remanso-curva',
    label: 'Remanso de Curva',
    xPct: 24,
    yPct: 31,
    title: 'Remanso na Curva do Rio (Zona de Espera)',
    metric: 'Menor esforço energético · Emboscada na borda da corrente',
    detail:
      'Onde o rio faz curva, a corrente principal bate na margem externa mais funda e forma um redemoinho calmo logo atrás da ponta interna. Dourados, tucunarés e traíras descansam na água lenta observando presas que descem pela correnteza vizinha.',
  },
  {
    id: 'galhada-submersa',
    label: 'Galhada Submersa',
    xPct: 21,
    yPct: 60,
    title: 'Tronco e Galhada Submersa (Abrigo e Sombra)',
    metric: 'Proteção contra sol e predadores maiores · Arremesso preciso',
    detail:
      'Árvores caídas criam sombra, quebram o fluxo da água e acumulam insetos e peixinhos forrageiros. Em vez de jogar direto no meio dos galhos, trabalhe a isca primeiro nas bordas externas e depois suba o ritmo perto da sombra principal.',
  },
  {
    id: 'canaleta-praia',
    label: 'Canaleta de Praia',
    xPct: 38,
    yPct: 74,
    title: 'Canaleta (Vala Funda Paralela à Areia)',
    metric: 'Água mais escura e calma entre bancos · Estrada de alimentação',
    detail:
      'Entre a beira da areia e o banco externo forma-se um corredor mais fundo onde a onda não estoura. Pampos, betaras, corvinas e robalos patrulham essa vala aproveitando crustáceos revolvidos pela arrebentação.',
  },
  {
    id: 'banco-areia',
    label: 'Banco de Areia',
    xPct: 78,
    yPct: 34,
    title: 'Banco de Areia Raso (Linha de Arrebentação)',
    metric: 'Espuma branca constante · Fronteira de comida',
    detail:
      'Você identifica o banco raso olhando onde as ondas quebram longe e formam espuma contínua. A pescaria raramente rende no topo seco do banco, mas a queda íngreme logo nas bordas é excelente ponto de passagem.',
  },
  {
    id: 'sangradouro',
    label: 'Sangradouro (Repuxo)',
    xPct: 75,
    yPct: 67,
    title: 'Sangradouro ou Corrente de Retorno',
    metric: 'Saída de água entre dois bancos · Ímã de predadores',
    detail:
      'Toda água empurrada pelas ondas precisa voltar para o mar aberto por uma abertura entre os bancos de areia. Esse corredor de retorno carrega areia, tatuíras e pequenos peixes para fora, criando um verdadeiro funil de alimento. Mantenha sempre distância segura em terra firme.',
  },
];

const MOON_TIDE_CARDS = [
  {
    title: 'Maré de Sizígia (Lua Cheia e Nova)',
    subtitle: 'Águas vivas · Grande amplitude',
    detail:
      'Sol, Terra e Lua ficam alinhados, somando a atração gravitacional. A maré sobe muito e seca muito, gerando correntes fortes que movimentam alimento nos mangues e praias, mas exigem chumbadas mais pesadas e atenção com água turva.',
  },
  {
    title: 'Maré de Quadratura (Crescente e Minguante)',
    subtitle: 'Águas mortas · Corrente suave',
    detail:
      'Sol e Lua formam ângulo de 90° em relação à Terra, reduzindo a variação de nível. A água costuma ficar mais limpa e fácil de trabalhar em costões, canais profundos e pesca de fundo embarcada.',
  },
  {
    title: 'O Reponto e as 2 Horas de Ouro',
    subtitle: 'Virada de maré',
    detail:
      'Na estofa (pico máximo ou mínimo), a corrente praticamente para e a atividade costuma cair. Os momentos mais produtivos aparecem nas duas horas finais da enchente e nas duas primeiras horas da vazante, quando o fluxo ganha ritmo.',
  },
];

export function WeatherAndWaterLab() {
  const [activeTab, setActiveTab] = useState<WeatherTab>('plate');
  const [activeSpotId, setActiveSpotId] = useState<string>(WATER_READING_HOTSPOTS[0].id);
  const [env, setEnv] = useState<EnvironmentKind>('praia');
  const [tide, setTide] = useState<TideMoonKind>('sizigia-enchente');
  const [weather, setWeather] = useState<WeatherTrendKind>('pre-frente');
  const [activeZoneId, setActiveZoneId] = useState<string>(WATER_ZONES[0].id);
  const [activeElecId, setActiveElecId] = useState<string>(BOAT_ELECTRONICS_DATA[0].id);

  const activeZone =
    WATER_ZONES.find((z) => z.id === activeZoneId) ?? WATER_ZONES[0];
  const activeElec =
    BOAT_ELECTRONICS_DATA.find((e) => e.id === activeElecId) ?? BOAT_ELECTRONICS_DATA[0];

  const advice = useMemo(
    () => evaluateWaterConditions(env, tide, weather),
    [env, tide, weather]
  );

  const badgeTone =
    advice.activityLevel === 'Alta'
      ? 'bg-[#E6F4EA] text-[#188038] border-[#CEEAD6]'
      : advice.activityLevel === 'Moderada'
        ? 'bg-[#E8F0FE] text-[#174EA6] border-[#C2DBFA]'
        : 'bg-[#FEF7E0] text-[#B06000] border-[#FDE293]';

  return (
    <div className="space-y-4">
      <LabTabs
        tabs={WEATHER_TABS}
        activeId={activeTab}
        onChange={(id) => setActiveTab(id as WeatherTab)}
        ariaLabel="Práticas interativas de água, maré e clima"
      />

      {/* 1. Interactive Hydrology & Water Reading Plate */}
      {activeTab === 'plate' && (
        <section>
          <EditorialPlate
            src={waterReadingPlate}
            alt="Diagrama hidrográfico mostrando curva de rio com remanso, galhada submersa, banco de areia, canaleta e sangradouro na praia"
            figureCode="PRANCHA 3.1 · LEITURA DE ÁGUA"
            items={WATER_READING_HOTSPOTS}
            activeId={activeSpotId}
            onSelect={setActiveSpotId}
          />
        </section>
      )}

      {/* 2. Interactive Tide, Moon & Weather Field Simulator */}
      {activeTab === 'simulator' && (
        <section className="mooc-card p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[#E8EAED]">
          <div>
            <p className="text-xs font-medium text-[#1A73E8] inline-flex items-center gap-1.5">
              <CloudSun className="w-4 h-4" aria-hidden="true" />
              <span>Simulador de Campo em 3 Escolhas</span>
            </p>
            <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] mt-1">
              Planejador de Maré, Clima e Pontos de Arremesso
            </h3>
            <p className="text-sm text-[#5F6368] mt-1">
              Combine ambiente, ritmo da maré e cenário climático para saber onde posicionar a isca.
            </p>
          </div>
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold border ${badgeTone}`}
          >
            Atividade {advice.activityLevel} ({advice.activityScore}/100)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Environment */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#5F6368]">1. Ambiente</p>
            <div className="flex flex-col gap-1.5">
              {(
                [
                  { id: 'praia', label: 'Praia (Surfcasting)' },
                  { id: 'estuario', label: 'Estuário e Mangue' },
                  { id: 'rio', label: 'Rio ou Represa' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setEnv(item.id)}
                  aria-pressed={env === item.id}
                  className={`px-3.5 py-2 rounded-lg text-left text-xs sm:text-sm font-medium border transition-colors ${
                    env === item.id
                      ? 'bg-[#E8F0FE] text-[#174EA6] border-[#1A73E8]'
                      : 'bg-white text-[#1F1F1F] border-[#DADCE0] hover:bg-[#F8F9FA]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tide & Moon */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#5F6368]">2. Fluxo da Água / Maré</p>
            <div className="flex flex-col gap-1.5">
              {(
                [
                  { id: 'sizigia-enchente', label: 'Sizígia Enchendo (Lua Cheia/Nova)' },
                  { id: 'sizigia-vazante', label: 'Sizígia Vazando (Fluxo Forte)' },
                  { id: 'quadratura', label: 'Quadratura (Água Mais Limpa)' },
                  { id: 'agua-parada', label: 'Reponto / Água Parada' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTide(item.id)}
                  aria-pressed={tide === item.id}
                  className={`px-3.5 py-2 rounded-lg text-left text-xs sm:text-sm font-medium border transition-colors ${
                    tide === item.id
                      ? 'bg-[#E8F0FE] text-[#174EA6] border-[#1A73E8]'
                      : 'bg-white text-[#1F1F1F] border-[#DADCE0] hover:bg-[#F8F9FA]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Weather */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#5F6368]">3. Tendência Climática</p>
            <div className="flex flex-col gap-1.5">
              {(
                [
                  { id: 'pre-frente', label: 'Pré-frente (Nublando / Vento)' },
                  { id: 'estavel-sol', label: 'Tempo Estável (3+ dias iguais)' },
                  { id: 'pos-frente-fria', label: 'Pós-frente Fria (Água Gelada)' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setWeather(item.id)}
                  aria-pressed={weather === item.id}
                  className={`px-3.5 py-2 rounded-lg text-left text-xs sm:text-sm font-medium border transition-colors ${
                    weather === item.id
                      ? 'bg-[#E8F0FE] text-[#174EA6] border-[#1A73E8]'
                      : 'bg-white text-[#1F1F1F] border-[#DADCE0] hover:bg-[#F8F9FA]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Recommendation panel */}
        <div className="rounded-xl bg-[#F8F9FA] border border-[#DADCE0] p-5 space-y-3.5">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#1F1F1F]">
            <Compass className="w-4 h-4 text-[#1A73E8] shrink-0" aria-hidden="true" />
            <span>{advice.headline}</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-[#202124] leading-[1.52]">
            <div className="bg-white rounded-xl border border-[#E8EAED] p-4 space-y-1">
              <p className="text-xs font-semibold text-[#1A73E8]">Onde arremessar</p>
              <p>{advice.whereToCast}</p>
            </div>
            <div className="bg-white rounded-xl border border-[#E8EAED] p-4 space-y-1">
              <p className="text-xs font-semibold text-[#188038]">Relógio de campo</p>
              <p>{advice.timingNote}</p>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-[#5F6368] leading-[1.5] pt-1">
            <strong className="text-[#1F1F1F]">Nota científica:</strong> {advice.scienceFact}
          </p>
        </div>
      </section>
      )}

      {/* 3. Lunar Cycles & Tides Quick Reference */}
      {activeTab === 'tides' && (
        <section className="mooc-card p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#E8EAED]">
            <div>
              <p className="text-xs font-medium text-[#188038] inline-flex items-center gap-1.5">
                <Waves className="w-4 h-4" aria-hidden="true" />
                <span>Referência Rápida de Tábua de Marés</span>
              </p>
              <h3 className="text-lg sm:text-xl font-semibold text-[#1F1F1F] mt-1">
                Como a Lua e a Maré Organizam o Cardápio na Costa
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {MOON_TIDE_CARDS.map((card) => (
              <div
                key={card.title}
                className="rounded-xl bg-[#F8F9FA] border border-[#E8EAED] p-3.5 space-y-1.5"
              >
                <p className="text-xs font-medium text-[#1A73E8]">{card.subtitle}</p>
                <h4 className="text-sm sm:text-base font-semibold text-[#1F1F1F] leading-snug">{card.title}</h4>
                <p className="text-xs sm:text-sm text-[#3C4043] leading-[1.5]">{card.detail}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {activeTab === 'column' && (
        <section className="mooc-card p-4 sm:p-5 space-y-4">
          <div className="border-b border-[#E8EAED] pb-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#1A73E8]">
              Estratificação Térmica e Ressurgência
            </p>
            <h3 className="text-lg sm:text-xl font-semibold text-[#1F1F1F] mt-1">
              Os 4 Andares da Coluna d’Água (0 a &gt;200 m)
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {WATER_ZONES.map((z) => (
              <button
                key={z.id}
                type="button"
                onClick={() => setActiveZoneId(z.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  activeZoneId === z.id
                    ? 'bg-[#1A73E8] text-white border-[#1A73E8]'
                    : 'bg-white text-[#3C4043] border-[#DADCE0] hover:border-[#1A73E8]'
                }`}
              >
                {z.name}
              </button>
            ))}
          </div>
          <div className="p-4 rounded-xl bg-[#F8F9FA] border border-[#E8EAED] space-y-2 text-xs sm:text-sm text-[#3C4043] leading-relaxed">
            <h4 className="font-semibold text-[#1F1F1F]">{activeZone.name}</h4>
            <p><strong>Luz & Física:</strong> {activeZone.lightNote}</p>
            <p><strong>Alvos Típicos:</strong> {activeZone.species}</p>
            <p><strong>Estratégia:</strong> {activeZone.tactic}</p>
          </div>
        </section>
      )}

      {activeTab === 'electronics' && (
        <section className="mooc-card p-4 sm:p-5 space-y-4">
          <div className="flex items-start justify-between gap-3 border-b border-[#E8EAED] pb-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#174EA6]">
                Eletrônica Naval & Segurança Marítima
              </p>
              <h3 className="text-lg sm:text-xl font-semibold text-[#1F1F1F] mt-1">
                Rádio VHF (Tabela U), Sonar CHIRP e Radar Bird Mode
              </h3>
            </div>
            <Radio className="w-5 h-5 text-[#174EA6] shrink-0" aria-hidden="true" />
          </div>
          <div className="flex flex-wrap gap-2">
            {BOAT_ELECTRONICS_DATA.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveElecId(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  activeElecId === item.id
                    ? 'bg-[#174EA6] text-white border-[#174EA6]'
                    : 'bg-white text-[#3C4043] border-[#DADCE0] hover:border-[#174EA6]'
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>
          <div className="p-4 rounded-xl bg-[#F8F9FA] border border-[#E8EAED] space-y-2">
            <p className="text-xs font-semibold text-[#1A73E8]">{activeElec.subtitle}</p>
            <ul className="space-y-2 text-xs sm:text-sm text-[#3C4043] leading-relaxed list-disc pl-4">
              {activeElec.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </div>
  );
}
