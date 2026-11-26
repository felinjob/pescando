import { useState } from 'react';
import type { EditorialChartId } from '../data/courseTypes';
import { WatercolorDrops } from './WatercolorAccents';

interface EditorialChartProps {
  chartId: EditorialChartId;
}

/**
 * Hand-inked & Mineral Watercolor Editorial Charts adapted from the 6 textbook figures
 * of "Livro Didático de Pesca Esportiva" following the Watercolor Art Unification Manifesto:
 * Cotton paper tint (#F9FBF9 / #16212C dark), Deep Slate Ink (#243442), Cerulean (#1A5FA8),
 * Teal (#1F8A8C), Seafoam (#2D7D54), Mineral Ochre (#C88A3B), Terracotta (#C84B31).
 */
export function EditorialChart({ chartId }: EditorialChartProps) {
  if (chartId === 'cap01-spectral-sensory') return <SpectralAndSensoryChart />;
  if (chartId === 'cap02-thermocline-beach') return <ThermoclineAndBeachChart />;
  if (chartId === 'cap03-spool-50w') return <SpoolDragAnd50WDuelChart />;
  if (chartId === 'cap04-lines-knots') return <LinePhysicsAndKnotRetentionChart />;
  if (chartId === 'cap06-power-map') return <BrazilianPowerMapChart />;
  if (chartId === 'cap08-catch-release') return <CatchAndReleaseScienceChart />;
  return null;
}

function SpectralAndSensoryChart() {
  const [selectedSense, setSelectedSense] = useState<number>(0);

  const senses = [
    {
      label: 'Olho (Bastonetes e UV)',
      note: 'Predadores crepusculares possuem tapetum lucidum; juvenis e espécies costeiras detectam contraste ultravioleta (UV) contra o fundo.',
      cx: 266,
      cy: 86,
    },
    {
      label: 'Roseta Olfatória',
      note: 'Quimiorrecepção extrema de L-aminoácidos livres dissolvidos até 10⁻⁷ a 10⁻⁸ M (uma gota em piscina olímpica).',
      cx: 288,
      cy: 78,
    },
    {
      label: 'Ouvido Interno + Aparelho de Weber',
      note: 'Otólitos calcários acoplados à cadeia de ossículos de Weber (em dourados, pacus e bagres) amplificam frequências acima de 2.000 Hz.',
      cx: 224,
      cy: 82,
    },
    {
      label: 'Bexiga Natatória',
      note: 'Câmara hidrostática e caixa de ressonância acústica interna. Fisóstomos expelem gás pela boca; fisóclistos exigem descompressão.',
      cx: 175,
      cy: 95,
    },
    {
      label: 'Linha Lateral (Neuromastos)',
      note: 'Radar hidrodinâmico de curto alcance (1 a 2 comprimentos corporais): lê vórtices e deslocamento de pressão em água zero-visibilidade.',
      cx: 146,
      cy: 92,
    },
  ];

  return (
    <figure className="max-w-[68ch] rounded-2xl border border-[#D4E2EE] dark:border-[#2B3D50] bg-[#FAF9F5] dark:bg-[#15202B] overflow-hidden">
      <div className="relative px-4 sm:px-6 pt-5 pb-3 border-b border-[#E5E8EC] dark:border-[#253545]">
        <WatercolorDrops tone="cerulean" position="top-right" variant="wash-c" />
        <p className="relative text-[11px] font-mono text-[#1A5FA8] dark:text-[#8AB4F8]">
          Prancha Científica · Capítulo 1
        </p>
        <h3 className="relative font-editorial text-base sm:text-lg font-bold text-[#243442] dark:text-[#EAECEF] mt-0.5">
          Extinção Espectral na Coluna d&apos;Água e Anatomia Sensorial do Peixe
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#E5E8EC] dark:divide-[#253545]">
        {/* Left Panel: Spectral Extinction */}
        <div className="p-4 sm:p-5 space-y-3">
          <p className="text-xs font-semibold text-[#243442] dark:text-[#DDE5ED]">
            1. Extinção Espectral (Água Limpa · Mín. absorção ~420 nm)
          </p>
          <div className="wc-plate-stage rounded-xl border border-[#E2E8F0] dark:border-[#2C3E50] p-2.5">
            <svg
              viewBox="0 0 300 220"
              className="w-full h-auto block"
              role="img"
              aria-label="Gráfico de extinção das cores na coluna d'água de 0 a mais de 30 metros"
            >
              <defs>
                <linearGradient id="wcWaterCol" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#E6F3FA" />
                  <stop offset="45%" stopColor="#B8DDF0" />
                  <stop offset="100%" stopColor="#1B4D7E" />
                </linearGradient>
              </defs>
              <rect x="44" y="24" width="244" height="178" rx="8" fill="url(#wcWaterCol)" />
              <path
                d="M 44 24 Q 98 18 156 24 T 288 24"
                fill="none"
                stroke="#1A5FA8"
                strokeWidth="1.8"
              />

              {/* Depth ticks */}
              {[
                { y: 28, label: '0 m' },
                { y: 64, label: '6 m' },
                { y: 106, label: '14 m' },
                { y: 152, label: '24 m' },
                { y: 194, label: '30 m+' },
              ].map((t) => (
                <g key={t.label}>
                  <line
                    x1="40"
                    y1={t.y}
                    x2="288"
                    y2={t.y}
                    stroke="#243442"
                    strokeOpacity="0.18"
                    strokeDasharray="3 3"
                  />
                  <text
                    x="36"
                    y={t.y + 3}
                    textAnchor="end"
                    fontFamily="IBM Plex Mono"
                    fontSize="9.5"
                    fill="#243442"
                  >
                    {t.label}
                  </text>
                </g>
              ))}

              {/* Watercolor pigment penetration bars */}
              {[
                {
                  x: 62,
                  h: 38,
                  color: '#C84B31',
                  name: 'Vermelho',
                  sub: '4,5–6 m',
                },
                {
                  x: 118,
                  h: 82,
                  color: '#C88A3B',
                  name: 'Laranja/Amarelo',
                  sub: '9–14 m',
                },
                {
                  x: 184,
                  h: 128,
                  color: '#2D7D54',
                  name: 'Verde',
                  sub: '20–24 m',
                },
                {
                  x: 238,
                  h: 170,
                  color: '#1A5FA8',
                  name: 'Azul/Violeta',
                  sub: '30 m+',
                },
              ].map((b) => (
                <g key={b.name}>
                  <rect
                    x={b.x}
                    y="24"
                    width="32"
                    height={b.h}
                    rx="5"
                    fill={b.color}
                    fillOpacity="0.84"
                    stroke="#243442"
                    strokeWidth="1"
                  />
                  <text
                    x={b.x + 16}
                    y="16"
                    textAnchor="middle"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    fontSize="8.5"
                    fontWeight="600"
                    fill="#243442"
                  >
                    {b.name}
                  </text>
                  <text
                    x={b.x + 16}
                    y={Math.min(196, 24 + b.h + 12)}
                    textAnchor="middle"
                    fontFamily="IBM Plex Mono"
                    fontSize="8.5"
                    fontWeight="600"
                    fill="#FFFFFF"
                  >
                    {b.sub}
                  </text>
                </g>
              ))}
            </svg>
          </div>
          <p className="text-[11px] text-[#5F6368] dark:text-[#A8B6C4] leading-relaxed">
            Ligações O–H da água absorvem fótons vermelhos (~650 nm) cerca de <strong>100× mais forte</strong> que o azul (~420 nm): abaixo de 6 m uma isca vermelha atua como silhueta cinza-escura de alto contraste.
          </p>
        </div>

        {/* Right Panel: Fish Sensory Anatomy */}
        <div className="p-4 sm:p-5 space-y-3">
          <p className="text-xs font-semibold text-[#243442] dark:text-[#DDE5ED]">
            2. Sistemas Sensoriais Integrados (Clique nos pontos)
          </p>
          <div className="wc-plate-stage rounded-xl border border-[#E2E8F0] dark:border-[#2C3E50] p-2.5">
            <svg
              viewBox="0 0 320 175"
              className="w-full h-auto block"
              role="img"
              aria-label="Diagrama em aquarela dos cinco órgãos sensoriais internos e externos do peixe"
            >
              <defs>
                <linearGradient id="wcFishBody" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3B7A9E" stopOpacity="0.52" />
                  <stop offset="55%" stopColor="#7EB6B8" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#EDE8DC" stopOpacity="0.4" />
                </linearGradient>
              </defs>

              {/* Right-facing naturalist fish silhouette in slate ink + mineral wash */}
              <path
                d="M 48 92 L 18 58 L 28 92 L 18 126 Z"
                fill="#C88A3B"
                fillOpacity="0.42"
                stroke="#243442"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="M 46 92 C 78 52, 198 46, 296 86 C 304 90, 304 96, 294 101 C 204 138, 84 132, 46 92 Z"
                fill="url(#wcFishBody)"
                stroke="#243442"
                strokeWidth="1.8"
              />
              {/* Dorsal & Anal fins */}
              <path
                d="M 118 61 C 138 34, 184 36, 206 58"
                fill="#1F8A8C"
                fillOpacity="0.32"
                stroke="#243442"
                strokeWidth="1.4"
              />
              <path
                d="M 132 121 C 150 142, 178 140, 194 120"
                fill="#C88A3B"
                fillOpacity="0.32"
                stroke="#243442"
                strokeWidth="1.4"
              />
              {/* Gill cover */}
              <path
                d="M 238 69 C 230 88, 230 104, 240 116"
                fill="none"
                stroke="#243442"
                strokeWidth="1.4"
              />
              {/* Swim bladder */}
              <ellipse
                cx="175"
                cy="95"
                rx="34"
                ry="11"
                fill="#FFFFFF"
                fillOpacity="0.78"
                stroke="#1A5FA8"
                strokeWidth="1.3"
              />
              {/* Weberian / inner ear */}
              <ellipse
                cx="224"
                cy="82"
                rx="9"
                ry="6"
                fill="#FEEFC3"
                stroke="#C88A3B"
                strokeWidth="1.3"
              />
              {/* Lateral line */}
              <path
                d="M 56 92 Q 146 84 234 86"
                fill="none"
                stroke="#C84B31"
                strokeWidth="1.8"
                strokeDasharray="4 3"
              />
              {/* Eye */}
              <circle cx="266" cy="86" r="6.5" fill="#FFFFFF" stroke="#243442" strokeWidth="1.5" />
              <circle cx="268" cy="86" r="3" fill="#243442" />

              {/* Hotspot markers */}
              {senses.map((s, idx) => {
                const active = selectedSense === idx;
                return (
                  <g
                    key={s.label}
                    onClick={() => setSelectedSense(idx)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={s.cx}
                      cy={s.cy}
                      r={active ? 9 : 6.5}
                      fill={active ? '#C84B31' : '#1A5FA8'}
                      stroke="#FFFFFF"
                      strokeWidth="1.8"
                    />
                    <text
                      x={s.cx}
                      y={s.cy + 3}
                      textAnchor="middle"
                      fontFamily="IBM Plex Mono"
                      fontSize="8"
                      fontWeight="700"
                      fill="#FFFFFF"
                    >
                      {idx + 1}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {senses.map((s, idx) => (
              <button
                key={s.label}
                type="button"
                onClick={() => setSelectedSense(idx)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors ${
                  selectedSense === idx
                    ? 'bg-[#1A5FA8] text-white border-[#1A5FA8]'
                    : 'bg-white dark:bg-[#1B2836] text-[#243442] dark:text-[#CBD5DF] border-[#D4E2EE] dark:border-[#2E4156]'
                }`}
              >
                {idx + 1}. {s.label.split('(')[0].trim()}
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-white dark:bg-[#1B2836] border border-[#DCE7F2] dark:border-[#2C3E50] p-3 text-xs text-[#243442] dark:text-[#DDE5ED] leading-relaxed">
            <strong className="text-[#1A5FA8] dark:text-[#8AB4F8]">
              {senses[selectedSense].label}:
            </strong>{' '}
            {senses[selectedSense].note}
          </div>
        </div>
      </div>
    </figure>
  );
}

function ThermoclineAndBeachChart() {
  return (
    <figure className="max-w-[68ch] rounded-2xl border border-[#D4E2EE] dark:border-[#2B3D50] bg-[#FAF9F5] dark:bg-[#15202B] overflow-hidden">
      <div className="relative px-4 sm:px-6 pt-5 pb-3 border-b border-[#E5E8EC] dark:border-[#253545]">
        <WatercolorDrops tone="seafoam" position="top-right" variant="droplets-b" />
        <p className="relative text-[11px] font-mono text-[#1F8A8C] dark:text-[#7CD9A3]">
          Prancha Científica · Capítulo 2
        </p>
        <h3 className="relative font-editorial text-base sm:text-lg font-bold text-[#243442] dark:text-[#EAECEF] mt-0.5">
          Estratificação Térmica em Represas e Hidrodinâmica da Praia Arenosa
        </h3>
      </div>

      <div className="p-4 sm:p-5 space-y-5">
        {/* Top: Reservoir Stratification */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-xs font-semibold text-[#243442] dark:text-[#DDE5ED]">
              A. Represa Profunda no Verão: Onde o Oxigênio Dissolvido (O₂) Concentra o Cardume
            </p>
            <span className="font-mono text-[11px] text-[#1A5FA8] dark:text-[#8AB4F8] tabular-nums">
              8,8 mg/L @ 20 °C vs. 7,3 mg/L @ 32 °C
            </span>
          </div>
          <div className="wc-plate-stage rounded-xl border border-[#E2E8F0] dark:border-[#2C3E50] p-2.5">
            <svg
              viewBox="0 0 600 185"
              className="w-full h-auto block"
              role="img"
              aria-label="Corte em aquarela de represa mostrando Epilímnio, Termoclina e Hipolímnio hipóxico"
            >
              {/* Epilimnio */}
              <rect x="16" y="14" width="568" height="50" rx="6" fill="#CBE7F7" />
              {/* Termoclina */}
              <rect x="16" y="64" width="568" height="48" fill="#7CC5C4" fillOpacity="0.68" />
              {/* Hipolimnio */}
              <rect x="16" y="112" width="568" height="58" rx="6" fill="#2A465E" fillOpacity="0.88" />

              {/* Lake bed slope & submerged timber */}
              <path
                d="M 16 14 L 78 78 L 135 96 L 210 168 L 584 168 L 584 170 L 16 170 Z"
                fill="#C88A3B"
                fillOpacity="0.38"
                stroke="#243442"
                strokeWidth="1.4"
              />
              {/* Submerged tree (paliteiro) */}
              <path
                d="M 134 96 L 134 52 M 134 72 L 118 58 M 134 65 L 150 52"
                stroke="#243442"
                strokeWidth="2.2"
                strokeLinecap="round"
              />

              {/* Active fish silhouettes inside Thermocline / Upper break */}
              {[
                { x: 175, y: 78 },
                { x: 222, y: 86 },
                { x: 274, y: 76 },
              ].map((f, i) => (
                <path
                  key={i}
                  d={`M ${f.x} ${f.y} l -8 -5 l 2 5 l -2 5 z M ${f.x} ${f.y} c 8 -6 20 -6 28 0 c -8 6 -20 6 -28 0 z`}
                  fill="#185E43"
                  stroke="#243442"
                  strokeWidth="1"
                />
              ))}

              {/* Layer Labels */}
              <text x="320" y="36" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11.5" fontWeight="700" fill="#243442">
                Epilímnio — Água Quente e Oxigenada pelo Vento
              </text>
              <text x="320" y="51" fontFamily="IBM Plex Mono" fontSize="9.5" fill="#243442">
                Superfície ativa no amanhecer/entardecer · Alta luminosidade ao meio-dia
              </text>

              <text x="320" y="84" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11.5" fontWeight="700" fill="#103B3A">
                Termoclina (Metalímnio) — Zona de Conforto dos Predadores
              </text>
              <text x="320" y="99" fontFamily="IBM Plex Mono" fontSize="9.5" fill="#103B3A">
                Temperatura amena + O₂ ideal (&gt;5 mg/L) · Ponto cirúrgico para Jigs e Suspending
              </text>

              <text x="320" y="136" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11.5" fontWeight="700" fill="#FFFFFF">
                Hipolímnio — Frio, Escuro e Pobre em Oxigênio (&lt;4 mg/L)
              </text>
              <text x="320" y="152" fontFamily="IBM Plex Mono" fontSize="9.5" fill="#DCE7F2">
                Zona morta biológica no auge do verão · Frente fria pode disparar inversão (Turnover)
              </text>
            </svg>
          </div>
        </div>

        {/* Bottom: Sandy Beach Surfcasting */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-[#243442] dark:text-[#DDE5ED]">
            B. Praia Arenosa (Surfcasting): Vala Interna, Banco de Espuma e Sangradouro
          </p>
          <div className="wc-plate-stage rounded-xl border border-[#E2E8F0] dark:border-[#2C3E50] p-2.5">
            <svg
              viewBox="0 0 600 175"
              className="w-full h-auto block"
              role="img"
              aria-label="Diagrama em aquarela de praia arenosa indicando areia, vala interna, banco de areia com espuma e sangradouro"
            >
              {/* Sand beach */}
              <polygon points="16,20 120,20 155,160 16,160" fill="#EAD7B7" />
              {/* Inner trough (dark green deep water) */}
              <rect x="120" y="20" width="135" height="140" fill="#1F8A8C" fillOpacity="0.48" />
              {/* Sandbar (foam whitewater) with rip channel */}
              <rect x="255" y="20" width="165" height="52" fill="#DCEEF8" stroke="#1A5FA8" strokeDasharray="4 3" />
              <rect x="255" y="114" width="165" height="46" fill="#DCEEF8" stroke="#1A5FA8" strokeDasharray="4 3" />
              {/* Rip current corridor (Sangradouro) */}
              <rect x="255" y="72" width="185" height="42" fill="#1A5FA8" fillOpacity="0.72" />
              {/* Outer sea */}
              <rect x="420" y="20" width="164" height="140" fill="#1A5FA8" fillOpacity="0.34" />

              {/* Rip current arrows */}
              <line x1="230" y1="93" x2="430" y2="93" stroke="#FFFFFF" strokeWidth="2.4" strokeDasharray="6 4" />
              <polygon points="438,93 426,87 426,99" fill="#FFFFFF" />

              {/* Target zones */}
              <circle cx="190" cy="64" r="10" fill="#C84B31" fillOpacity="0.88" stroke="#FFFFFF" strokeWidth="1.5" />
              <circle cx="248" cy="124" r="10" fill="#C84B31" fillOpacity="0.88" stroke="#FFFFFF" strokeWidth="1.5" />

              <text x="58" y="92" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="11" fontWeight="700" fill="#5B4629">
                Areia
              </text>
              <text x="188" y="42" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10.5" fontWeight="700" fill="#103B3A">
                Vala Interna
              </text>
              <text x="188" y="148" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="9" fill="#103B3A">
                Água verde-escura funda
              </text>
              <text x="338" y="48" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10" fontWeight="700" fill="#243442">
                Banco de Areia (Espuma)
              </text>
              <text x="338" y="89" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10.5" fontWeight="700" fill="#FFFFFF">
                Sangradouro (Retorno)
              </text>
              <text x="505" y="94" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="10.5" fontWeight="700" fill="#174EA6">
                2ª Canaleta Externa
              </text>
            </svg>
          </div>
          <p className="text-[11px] text-[#5F6368] dark:text-[#A8B6C4] leading-relaxed">
            Pontos vermelhos marcam a <strong>esteira alimentar</strong>: pampos, betaras e robalos patrulham a vala interna (20–40 m) e as quinas do sangradouro esperando corruptos e tatuíras varridos pela corrente de retorno.
          </p>
        </div>
      </div>
    </figure>
  );
}

function SpoolDragAnd50WDuelChart() {
  const dragCurve = [
    { radius: '100% raio', vol: '100% vol.', dragLb: 15.0, pctLine: 30.0, tone: '#2D7D54' },
    { radius: '85% raio', vol: '68,8% vol.', dragLb: 17.6, pctLine: 35.3, tone: '#1F8A8C' },
    { radius: '70% raio', vol: '42,6% vol.', dragLb: 21.4, pctLine: 42.9, tone: '#1A5FA8' },
    { radius: '55% raio', vol: '21,5% vol.', dragLb: 27.3, pctLine: 54.5, tone: '#C88A3B' },
    { radius: '45% raio', vol: '10,3% vol.', dragLb: 33.3, pctLine: 66.7, tone: '#C84B31' },
    { radius: '35% raio', vol: '1,3% vol.', dragLb: 42.9, pctLine: 85.7, tone: '#A50E0E' },
  ];

  const reels50w = [
    {
      model: 'Okuma Makaira 50WII SEa',
      maxDragLb: 60,
      cap100Yd: 1200,
      weightKg: 1.84,
      lowGear: '1,3:1',
      color: '#1A5FA8',
    },
    {
      model: 'Shimano Tiagra 50W LRS',
      maxDragLb: 57,
      cap100Yd: 1200,
      weightKg: 2.44,
      lowGear: '1,3:1',
      color: '#1F8A8C',
    },
    {
      model: 'Penn International 50VISW',
      maxDragLb: 45,
      cap100Yd: 1800,
      weightKg: 1.90,
      lowGear: '1,3:1',
      color: '#C88A3B',
    },
  ];

  return (
    <figure className="max-w-[68ch] rounded-2xl border border-[#D4E2EE] dark:border-[#2B3D50] bg-[#FAF9F5] dark:bg-[#15202B] overflow-hidden">
      <div className="relative px-4 sm:px-6 pt-5 pb-3 border-b border-[#E5E8EC] dark:border-[#253545]">
        <WatercolorDrops tone="ochre" position="top-right" variant="arcs-e" />
        <p className="relative text-[11px] font-mono text-[#1A5FA8] dark:text-[#8AB4F8]">
          Prancha de Engenharia · Capítulo 3
        </p>
        <h3 className="relative font-editorial text-base sm:text-lg font-bold text-[#243442] dark:text-[#EAECEF] mt-0.5">
          Quando o Carretel Esvazia, o Drag Quase Triplica Sem Tocar na Alavanca
        </h3>
      </div>

      <div className="p-4 sm:p-5 space-y-5">
        {/* Panel 1: Spool Radius vs Effective Drag */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-xs font-semibold text-[#243442] dark:text-[#DDE5ED]">
              1. Física da Bobina 50W (Linha 50 lb · Strike inicial 15,0 lb / 30% · τ = F · r constante)
            </p>
            <span className="font-mono text-[11px] text-[#C84B31] dark:text-[#F28B82]">
              Zona de Alerta &gt; 30 lb (60% da linha)
            </span>
          </div>

          <div className="space-y-2 rounded-xl bg-white dark:bg-[#1B2836] border border-[#E2E8F0] dark:border-[#2C3E50] p-3.5">
            {dragCurve.map((row) => (
              <div key={row.radius} className="grid grid-cols-12 items-center gap-2 text-xs tabular-nums">
                <div className="col-span-4 sm:col-span-3 font-mono text-[11px] text-[#243442] dark:text-[#DDE5ED]">
                  <span className="font-semibold">{row.radius}</span>{' '}
                  <span className="text-[#5F6368] dark:text-[#9AA7B5]">({row.vol})</span>
                </div>
                <div className="col-span-5 sm:col-span-6 h-4 rounded-md bg-[#EEF2F6] dark:bg-[#253545] overflow-hidden relative">
                  <div
                    className="h-full rounded-md transition-all"
                    style={{
                      width: `${Math.min(100, (row.dragLb / 45) * 100)}%`,
                      backgroundColor: row.tone,
                      opacity: 0.85,
                    }}
                  />
                </div>
                <div className="col-span-3 text-right font-mono text-[11px] font-semibold text-[#243442] dark:text-[#EAECEF]">
                  {row.dragLb.toFixed(1)} lb{' '}
                  <span className="text-[10px] text-[#5F6368] dark:text-[#A8B6C4]">
                    ({row.pctLine}%)
                  </span>
                </div>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-[#5F6368] dark:text-[#A8B6C4] leading-relaxed">
            Com raio cheio de 45 mm e eixo de 15 mm, perder metade da altura do carretel já joga a tensão real acima de 30 lb. Na corrida longa de um Marlin ou Atum, <strong>recue levemente a alavanca Lever Drag</strong> para proteger o nó!
          </p>
        </div>

        {/* Panel 2: 50W Technical Duel */}
        <div className="space-y-2.5 pt-2 border-t border-[#E5E8EC] dark:border-[#253545]">
          <p className="text-xs font-semibold text-[#243442] dark:text-[#DDE5ED]">
            2. Duelo Técnico da Classe 50W (2 Velocidades · Marcha baixa 1,3:1)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {reels50w.map((r) => (
              <div
                key={r.model}
                className="rounded-xl bg-white dark:bg-[#1B2836] border border-[#DCE7F2] dark:border-[#2C3E50] p-3 space-y-2 tabular-nums"
              >
                <p className="text-xs font-bold text-[#243442] dark:text-[#EAECEF] leading-snug">
                  {r.model}
                </p>
                <div className="space-y-1 text-[11px] font-mono text-[#3C4043] dark:text-[#CBD5DF]">
                  <div className="flex justify-between">
                    <span>Freio Máx.:</span>
                    <strong style={{ color: r.color }}>{r.maxDragLb} lb</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Cap. Multi 100 lb:</span>
                    <strong>{r.cap100Yd} yd</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Peso:</span>
                    <strong>{r.weightKg.toFixed(2)} kg</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-[#5F6368] dark:text-[#A8B6C4]">
            Nota técnica: a variante estreita de parede pesada <strong>Penn 50VISX</strong> também atinge 60 lb de freio máximo para jigging pesado e stand-up extremo.
          </p>
        </div>
      </div>
    </figure>
  );
}

function LinePhysicsAndKnotRetentionChart() {
  const [lineType, setLineType] = useState<'multi' | 'fluoro' | 'mono'>('multi');

  const knotsByLine = [
    { name: 'Nó FG (Líder)', multi: 99, fluoro: 99, mono: 96, warn: false },
    { name: 'Nó Palomar (Terminal)', multi: 98, fluoro: 92, mono: 95, warn: false },
    { name: 'Nó Alberto (Líder)', multi: 95, fluoro: 95, mono: 93, warn: false },
    { name: 'Nó Albright (Líder)', multi: 90, fluoro: 90, mono: 90, warn: false },
    { name: 'Nó Uni (7–10 voltas no PE)', multi: 88, fluoro: 90, mono: 92, warn: false },
    { name: 'Clinch Melhorado', multi: 75, fluoro: 93, mono: 95, warn: true },
  ];

  return (
    <figure className="max-w-[68ch] rounded-2xl border border-[#D4E2EE] dark:border-[#2B3D50] bg-[#FAF9F5] dark:bg-[#15202B] overflow-hidden">
      <div className="relative px-4 sm:px-6 pt-5 pb-3 border-b border-[#E5E8EC] dark:border-[#253545]">
        <WatercolorDrops tone="cerulean" position="top-right" variant="mist-d" />
        <p className="relative text-[11px] font-mono text-[#1A5FA8] dark:text-[#8AB4F8]">
          Prancha de Materiais · Capítulo 4
        </p>
        <h3 className="relative font-editorial text-base sm:text-lg font-bold text-[#243442] dark:text-[#EAECEF] mt-0.5">
          Física das Linhas e Retenção de Nós: Por Que o Fluoro Afunda e o Clinch Falha na Trançada
        </h3>
      </div>

      <div className="p-4 sm:p-5 space-y-5">
        {/* Panel 1: Physical Properties */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 tabular-nums">
          <div className="rounded-xl bg-white dark:bg-[#1B2836] border border-[#DCE7F2] dark:border-[#2C3E50] p-3 space-y-1">
            <p className="text-[11px] font-semibold text-[#1A5FA8] dark:text-[#8AB4F8]">
              Índice de Refração
            </p>
            <p className="font-mono text-[11px] text-[#243442] dark:text-[#DDE5ED]">
              Água: 1,33
              <br />
              <strong>Fluoro: 1,42</strong>
              <br />
              Mono: 1,52
              <br />
              Multi: Opaco
            </p>
          </div>
          <div className="rounded-xl bg-white dark:bg-[#1B2836] border border-[#DCE7F2] dark:border-[#2C3E50] p-3 space-y-1">
            <p className="text-[11px] font-semibold text-[#1F8A8C] dark:text-[#7CD9A3]">
              Gravidade Específica
            </p>
            <p className="font-mono text-[11px] text-[#243442] dark:text-[#DDE5ED]">
              Multi: 0,97 (flutua)
              <br />
              Água: 1,00
              <br />
              Mono: 1,14
              <br />
              <strong>Fluoro: 1,78 (afunda)</strong>
            </p>
          </div>
          <div className="rounded-xl bg-white dark:bg-[#1B2836] border border-[#DCE7F2] dark:border-[#2C3E50] p-3 space-y-1">
            <p className="text-[11px] font-semibold text-[#C88A3B] dark:text-[#F6C86E]">
              Alongamento Máx.
            </p>
            <p className="font-mono text-[11px] text-[#243442] dark:text-[#DDE5ED]">
              <strong>Multi: &lt; 4%</strong>
              <br />
              Fluoro: 10–15%
              <br />
              Mono: 25–30%
            </p>
          </div>
          <div className="rounded-xl bg-white dark:bg-[#1B2836] border border-[#DCE7F2] dark:border-[#2C3E50] p-3 space-y-1">
            <p className="text-[11px] font-semibold text-[#2D7D54] dark:text-[#8DE0AF]">
              Absorção de Água
            </p>
            <p className="font-mono text-[11px] text-[#243442] dark:text-[#DDE5ED]">
              Multi: 0%
              <br />
              Fluoro: 0,03%
              <br />
              <strong>Mono: até 10%</strong>
            </p>
          </div>
        </div>

        {/* Panel 2: Interactive Knot Retention by Line Polymer */}
        <div className="space-y-3 pt-2 border-t border-[#E5E8EC] dark:border-[#253545]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold text-[#243442] dark:text-[#DDE5ED]">
              Retenção Nominal da Força Linear (%) por Polímero
            </p>
            <div className="inline-flex rounded-lg bg-[#E8EEF4] dark:bg-[#223242] p-0.5">
              {[
                { id: 'multi', label: 'Multifilamento PE' },
                { id: 'fluoro', label: 'Fluorocarbono' },
                { id: 'mono', label: 'Nylon Mono' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setLineType(t.id as 'multi' | 'fluoro' | 'mono')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                    lineType === t.id
                      ? 'bg-white dark:bg-[#15202B] text-[#1A5FA8] dark:text-[#8AB4F8] shadow-2xs'
                      : 'text-[#5F6368] dark:text-[#A8B6C4]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2 rounded-xl bg-white dark:bg-[#1B2836] border border-[#E2E8F0] dark:border-[#2C3E50] p-3.5">
            {knotsByLine.map((k) => {
              const val = k[lineType];
              const isSlipAlert = k.warn && lineType === 'multi';
              return (
                <div key={k.name} className="grid grid-cols-12 items-center gap-2 text-xs tabular-nums">
                  <div className="col-span-5 sm:col-span-4 font-medium text-[#243442] dark:text-[#DDE5ED] truncate">
                    {k.name}
                  </div>
                  <div className="col-span-4 sm:col-span-5 h-3.5 rounded-md bg-[#EEF2F6] dark:bg-[#253545] overflow-hidden">
                    <div
                      className="h-full rounded-md transition-all"
                      style={{
                        width: `${val}%`,
                        backgroundColor: isSlipAlert ? '#C84B31' : '#1F8A8C',
                      }}
                    />
                  </div>
                  <div className="col-span-3 text-right font-mono text-[11px] font-semibold">
                    <span
                      className={
                        isSlipAlert
                          ? 'text-[#C84B31] dark:text-[#F28B82]'
                          : 'text-[#243442] dark:text-[#EAECEF]'
                      }
                    >
                      {val}% {isSlipAlert ? '· Escorrega!' : ''}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </figure>
  );
}

function BrazilianPowerMapChart() {
  const fresh = [
    { label: 'Tilápia / Lambari (Ultralight)', min: 4, max: 7 },
    { label: 'Tucunaré Azul / Amarelo', min: 12, max: 20 },
    { label: 'Traíra (Estrutura)', min: 12, max: 30 },
    { label: 'Dourado (Rio)', min: 17, max: 30 },
    { label: 'Tucunaré-Açu (Amazônia)', min: 20, max: 40 },
    { label: 'Tambacu (Pesqueiro)', min: 25, max: 50 },
    { label: 'Pirarara (Galhada)', min: 50, max: 80 },
    { label: 'Piraíba / Jaú (Couro Pesado)', min: 60, max: 120 },
  ];

  const salt = [
    { label: 'Robalo-Flecha (Artificial)', min: 12, max: 25 },
    { label: 'Xaréu (Arremesso)', min: 16, max: 25 },
    { label: 'Anchova (Costão / Corrico)', min: 17, max: 25 },
    { label: 'Garoupa (Fundo / Jigging)', min: 30, max: 50 },
    { label: 'Olho-de-Boi (Jigging / Popping)', min: 40, max: 80 },
  ];

  const renderScaleRow = (item: { label: string; min: number; max: number }, color: string) => {
    const leftPct = (item.min / 125) * 100;
    const widthPct = Math.max(6, ((item.max - item.min) / 125) * 100);
    return (
      <div key={item.label} className="grid grid-cols-12 items-center gap-2 text-xs tabular-nums">
        <div className="col-span-5 font-medium text-[#243442] dark:text-[#DDE5ED] truncate">
          {item.label}
        </div>
        <div className="col-span-5 h-3.5 rounded-md bg-[#EEF2F6] dark:bg-[#253545] relative overflow-hidden">
          <div
            className="absolute top-0 bottom-0 rounded-md"
            style={{
              left: `${leftPct}%`,
              width: `${widthPct}%`,
              backgroundColor: color,
              opacity: 0.86,
            }}
          />
        </div>
        <div className="col-span-2 text-right font-mono text-[11px] font-semibold text-[#243442] dark:text-[#EAECEF]">
          {item.min}–{item.max} lb
        </div>
      </div>
    );
  };

  return (
    <figure className="max-w-[68ch] rounded-2xl border border-[#D4E2EE] dark:border-[#2B3D50] bg-[#FAF9F5] dark:bg-[#15202B] overflow-hidden">
      <div className="relative px-4 sm:px-6 pt-5 pb-3 border-b border-[#E5E8EC] dark:border-[#253545]">
        <WatercolorDrops tone="seafoam" position="top-right" variant="bloom-a" />
        <p className="relative text-[11px] font-mono text-[#2D7D54] dark:text-[#7CD9A3]">
          Prancha Tática · Capítulo 6
        </p>
        <h3 className="relative font-editorial text-base sm:text-lg font-bold text-[#243442] dark:text-[#EAECEF] mt-0.5">
          O Mapa de Potência da Pesca Brasileira: Das 4 lb do Ultralight às 120 lb dos Gigantes de Couro
        </h3>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        <div className="space-y-2 rounded-xl bg-white dark:bg-[#1B2836] border border-[#E2E8F0] dark:border-[#2C3E50] p-3.5">
          <p className="text-xs font-bold text-[#2D7D54] dark:text-[#7CD9A3] mb-2">
            Água Doce Continental & Pesqueiros (Escala 0 a 120 lb)
          </p>
          {fresh.map((f) => renderScaleRow(f, '#2D7D54'))}
        </div>

        <div className="space-y-2 rounded-xl bg-white dark:bg-[#1B2836] border border-[#E2E8F0] dark:border-[#2C3E50] p-3.5">
          <p className="text-xs font-bold text-[#1A5FA8] dark:text-[#8AB4F8] mb-2">
            Água Salgada Costeira & Parcéis (Escala 0 a 120 lb)
          </p>
          {salt.map((s) => renderScaleRow(s, '#1A5FA8'))}
        </div>
      </div>
    </figure>
  );
}

function CatchAndReleaseScienceChart() {
  const [panel, setPanel] = useState<'barbless' | 'deep' | 'circle'>('barbless');

  return (
    <figure className="max-w-[68ch] rounded-2xl border border-[#D4E2EE] dark:border-[#2B3D50] bg-[#FAF9F5] dark:bg-[#15202B] overflow-hidden">
      <div className="relative px-4 sm:px-6 pt-5 pb-3 border-b border-[#E5E8EC] dark:border-[#253545]">
        <WatercolorDrops tone="cerulean" position="top-right" variant="droplets-b" />
        <p className="relative text-[11px] font-mono text-[#1A5FA8] dark:text-[#8AB4F8]">
          Evidência Empírica · Capítulo 8
        </p>
        <h3 className="relative font-editorial text-base sm:text-lg font-bold text-[#243442] dark:text-[#EAECEF] mt-0.5">
          A Ciência do Pesque-e-Solte: Sem Farpa, Circle Hook Inline 0° e o Fim do Alicate Vertical
        </h3>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'barbless', label: '1. Com Farpa vs. Sem Farpa (Cooke 2022)' },
            { id: 'deep', label: '2. Fisgada Profunda: Guelra vs. Cortar Linha' },
            { id: 'circle', label: '3. Circle Inline 0° vs. Offset 15° & Lip Gripper' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setPanel(t.id as 'barbless' | 'deep' | 'circle')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                panel === t.id
                  ? 'bg-[#1A5FA8] text-white border-[#1A5FA8]'
                  : 'bg-white dark:bg-[#1B2836] text-[#243442] dark:text-[#CBD5DF] border-[#D4E2EE] dark:border-[#2C3E50]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {panel === 'barbless' && (
          <div className="rounded-xl bg-white dark:bg-[#1B2836] border border-[#DCE7F2] dark:border-[#2C3E50] p-4 space-y-3 tabular-nums">
            <p className="text-xs text-[#5F6368] dark:text-[#A8B6C4]">
              Cooke et al. (2022, n = 46/grupo) · Taxa de embarque idêntica (Lépine 2023: <strong>93% sem farpa vs. 96% com farpa</strong>, p = 0,20):
            </p>
            {[
              { label: 'Rasgo Esofágico', barb: 39.1, barbless: 6.5 },
              { label: 'Perda de Reflexo de Arrancada', barb: 32.6, barbless: 10.9 },
              { label: 'Sangramento Severo', barb: 30.4, barbless: 8.7 },
              { label: 'Lesão Branquial', barb: 28.3, barbless: 15.2 },
              { label: 'Mortalidade Observada', barb: 19.6, barbless: 6.5 },
            ].map((r) => (
              <div key={r.label} className="space-y-1 text-xs">
                <div className="flex justify-between font-medium text-[#243442] dark:text-[#EAECEF]">
                  <span>{r.label}</span>
                  <span className="font-mono text-[11px]">
                    <span className="text-[#C84B31] dark:text-[#F28B82]">{r.barb}% c/ farpa</span>
                    {' · '}
                    <strong className="text-[#2D7D54] dark:text-[#7CD9A3]">{r.barbless}% s/ farpa</strong>
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5 h-2.5">
                  <div className="bg-[#FCE8E6] dark:bg-[#3A1D1F] rounded overflow-hidden">
                    <div className="h-full bg-[#C84B31]" style={{ width: `${r.barb * 2}%` }} />
                  </div>
                  <div className="bg-[#E6F4EA] dark:bg-[#173326] rounded overflow-hidden">
                    <div className="h-full bg-[#2D7D54]" style={{ width: `${r.barbless * 2}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {panel === 'deep' && (
          <div className="rounded-xl bg-white dark:bg-[#1B2836] border border-[#DCE7F2] dark:border-[#2C3E50] p-4 space-y-3 tabular-nums">
            <p className="text-xs text-[#5F6368] dark:text-[#A8B6C4]">
              Anzol engolido profundamente: <strong>Tentar extrair pelas guelras (n = 49)</strong> vs. <strong>Cortar a linha rente à boca (n = 43)</strong>:
            </p>
            {[
              { label: 'Rasgo Esofágico', pull: 42.9, cut: 0.0 },
              { label: 'Lesão de Arcos Branquiais', pull: 40.8, cut: 0.0 },
              { label: 'Sangramento Ativo', pull: 30.6, cut: 7.0 },
              { label: 'Mortalidade Pós-Soltura', pull: 16.3, cut: 9.3 },
            ].map((r) => (
              <div key={r.label} className="flex items-center justify-between text-xs py-1.5 border-b last:border-b-0 border-[#EEF2F6] dark:border-[#253545]">
                <span className="font-medium text-[#243442] dark:text-[#EAECEF]">{r.label}</span>
                <span className="font-mono">
                  <span className="text-[#C84B31] dark:text-[#F28B82]">{r.pull.toFixed(1)}% extraindo</span>
                  {' → '}
                  <strong className="text-[#2D7D54] dark:text-[#7CD9A3]">{r.cut.toFixed(1)}% cortando</strong>
                </span>
              </div>
            ))}
          </div>
        )}

        {panel === 'circle' && (
          <div className="rounded-xl bg-white dark:bg-[#1B2836] border border-[#DCE7F2] dark:border-[#2C3E50] p-4 space-y-3 tabular-nums text-xs text-[#243442] dark:text-[#DDE5ED]">
            <div className="space-y-1.5">
              <p className="font-semibold text-[#1A5FA8] dark:text-[#8AB4F8]">
                Peixes-Vela (Guatemala n = 360 & Flórida n = 75):
              </p>
              <p className="leading-relaxed">
                • <strong>Canto da Boca (Comissura):</strong> 85% Circle Sem Offset (0°) vs. 27% Anzol J (<strong>1,83× mais fisgadas</strong> e <strong>20,75× menos sangramento</strong>).
                <br />• <strong>Garganta / Estômago:</strong> apenas <strong>2% Circle Inline 0°</strong> contra <strong>44% Circle com Offset ~15°</strong> e <strong>46% Anzol J</strong>.
              </p>
            </div>
            <div className="pt-2.5 border-t border-[#EEF2F6] dark:border-[#253545] space-y-1.5">
              <p className="font-semibold text-[#C84B31] dark:text-[#F28B82]">
                Trauma Mandibular por Alicate de Contenção (Lip Gripper):
              </p>
              <p className="leading-relaxed">
                • <strong>Bonefish (Bahamas, 2007):</strong> 100% de luxação/fratura em suspensão vertical vs. 80% mesmo com apoio horizontal no alicate.
                <br />• <strong>Barramundi (Austrália, 2008):</strong> 100% de lesão vertical vs. 81% horizontal com alicate — contra <strong>quase 0% usando mãos nuas molhadas</strong> sob o ventre e cauda.
              </p>
            </div>
          </div>
        )}
      </div>
    </figure>
  );
}
