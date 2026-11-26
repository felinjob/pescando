import { useMemo, useState } from 'react';
import { Eye, Thermometer, Waves } from 'lucide-react';
import { LabTabs } from './LabTabs';

type BioTab = 'vision' | 'metabolism' | 'archetypes';

const BIO_TABS: { id: BioTab; label: string }[] = [
  { id: 'vision', label: '1. Visão Subaquática (0–40 m)' },
  { id: 'metabolism', label: '2. Termodinâmica Q10' },
  { id: 'archetypes', label: '3. Arquétipos e Matrizes' },
];

type WaterClarityKind = 'oceanic' | 'coastal' | 'turbid';

const CLARITY_FACTORS: Record<
  WaterClarityKind,
  { label: string; attenuationMult: number; note: string }
> = {
  oceanic: {
    label: 'Azul Oceânica Limpa',
    attenuationMult: 1,
    note: 'Transparência alta: vermelho some aos ~5,5 m, amarelo aos ~14 m e azul alcança >35 m.',
  },
  coastal: {
    label: 'Verde Costeira / Represa',
    attenuationMult: 1.8,
    note: 'Fitoplâncton filtra comprimentos extremos: verde-limão (chartreuse) e dourado ganham destaque.',
  },
  turbid: {
    label: 'Água Preta / Barrenta',
    attenuationMult: 4.5,
    note: 'Luz solar colapsa em menos de 2 m: linha lateral (vibração grave) e silhueta preta/cítrica assumem 95% da caça.',
  },
};

const LURE_SWATCHES = [
  { name: 'Vermelho-Sangue', rgb: [220, 38, 38], halfDepthM: 2.2, role: 'Vira cinza-escuro/preto rápido; abaixo de 6 m atua só como silhueta.' },
  { name: 'Laranja Vivo', rgb: [234, 88, 12], halfDepthM: 4.2, role: 'Ótimo em água de chá rasa (Tucunaré/Dourado); apaga aos ~10 m.' },
  { name: 'Amarelo / Osso', rgb: [234, 179, 8], halfDepthM: 6.5, role: 'Clássico de meia-água até ~14 m em represas e canais.' },
  { name: 'Verde Chartreuse', rgb: [101, 163, 13], halfDepthM: 10.5, role: 'Campeão de visibilidade em água verde costeira e estuários.' },
  { name: 'Azul Cobalto / Prata', rgb: [29, 78, 216], halfDepthM: 22.0, role: 'Penetra fundo na coluna oceânica refletindo os últimos fótons solares.' },
  { name: 'Preto Sólido (Silhueta)', rgb: [24, 24, 27], halfDepthM: 999, role: 'Máximo contraste de baixo para cima contra o céu ou à noite!' },
  { name: 'Glow / UV Fosforescente', rgb: [45, 212, 191], halfDepthM: 999, role: 'Emissão própria para Slow Pitch e parcéis de 50 a 180 m.' },
];

const ARCHETYPES = [
  {
    id: 'ambush',
    name: '1. Emboscadores de Explosão Curta',
    species: 'Tucunaré-Açu · Robalo-Flecha · Trairão · Garoupa-Verdadeira',
    anatomy: 'Corpo alto/musculoso, nadadeira caudal larga em leque e boca protrátil que gera sucção explosiva.',
    strategy: 'Arremesso cirúrgico a 15 cm da raiz, galhada ou pedra. Se a isca passar a 3 metros da sombra, ele ignora para não gastar energia.',
    reproAlert: 'Robalo é protândrico (nasce macho -> vira fêmea matriz >65 cm); Garoupa é protogínica (nasce fêmea -> vira macho dominante >73 cm).',
  },
  {
    id: 'pelagic',
    name: '2. Perseguidores Pelágicos de Velocidade',
    species: 'Dourado · Anchova · Cavala · Wahoo · Albacora-Laje · Marlins',
    anatomy: 'Corpo hidrodinâmico fusiforme, pedúnculo fino, cauda semilunar rígida (e endotermia regional nos atuns e bicos).',
    strategy: 'Caçam em costuras de corrente, espumeiros e quebras térmicas. Trabalhe iscas rápidas em fuga contínua sem deixar parar morto.',
    reproAlert: 'Peixes de bico (Istiophoridae) têm retenção proibida no Brasil (IN SEAP 12/2005); Dourados matrizes sustentam a piracema dos rios.',
  },
  {
    id: 'benthic',
    name: '3. Sondadores Táteis, Olfativos e Frugívoros',
    species: 'Pintado · Piraíba · Jaú · Tambaqui · Pacu · Pampo · Betara',
    anatomy: 'Barbilhões ricos em botões gustativos nos bagres, dentição molariforme nos redondos ou boca inferior protusível na praia.',
    strategy: 'Coloque a isca exatamente na estrada de cheiro (fundo do canal ou nuvem de ração/ceva) usando Circle Hook Inline 0° proporcional.',
    reproAlert: 'Tambaqui selvagem é proibido desde 24/11/2026 (Port. 1.748/2026); grandes Piraíbas jamais devem sair da água rasa.',
  },
];

export function FishBiologyLab() {
  const [activeTab, setActiveTab] = useState<BioTab>('vision');
  const [depthM, setDepthM] = useState<number>(18);
  const [clarity, setClarity] = useState<WaterClarityKind>('oceanic');
  const [waterTempC, setWaterTempC] = useState<number>(20);
  const [activeArchId, setActiveArchId] = useState<string>('ambush');

  const clarityCfg = CLARITY_FACTORS[clarity];

  const computedSwatches = useMemo(() => {
    return LURE_SWATCHES.map((s) => {
      if (s.name.startsWith('Glow')) {
        return {
          ...s,
          retentionPct: 100,
          cssColor: 'rgb(45, 212, 191)',
          statusText: 'Emissão própria ativa no escuro',
        };
      }
      if (s.name.startsWith('Preto')) {
        return {
          ...s,
          retentionPct: 100,
          cssColor: 'rgb(20, 24, 31)',
          statusText: 'Contraste máximo de silhueta',
        };
      }
      const effectiveDepth = depthM * clarityCfg.attenuationMult;
      const factor = Math.pow(0.5, effectiveDepth / s.halfDepthM);
      const retentionPct = Math.max(2, Math.round(factor * 100));
      const ambientGray = Math.max(28, Math.round(95 - Math.min(depthM, 40) * 1.6));
      const r = Math.round(s.rgb[0] * factor + ambientGray * (1 - factor));
      const g = Math.round(s.rgb[1] * factor + (ambientGray + 6) * (1 - factor));
      const b = Math.round(s.rgb[2] * factor + (ambientGray + 18) * (1 - factor));
      return {
        ...s,
        retentionPct,
        cssColor: `rgb(${r}, ${g}, ${b})`,
        statusText:
          retentionPct >= 55
            ? 'Cor viva preservada'
            : retentionPct >= 22
              ? 'Desbotando para tom neutro'
              : 'Apagada (vira cinza/silhueta)',
      };
    });
  }, [depthM, clarityCfg]);

  const q10Stats = useMemo(() => {
    const relativeRatePct = Math.round(Math.pow(2, (waterTempC - 25) / 10) * 100);
    const cadence =
      waterTempC >= 25
        ? 'Alta atividade enzimática: superfície viva (zaras, poppers, hélices) e recolhimento rápido funcionam a todo vapor.'
        : waterTempC >= 20
          ? 'Metabolismo moderado: meia-água cadenciada (twitchbaits, shads e camarão no jighead com toques sutis).'
          : 'Alerta de Frente Fria (< 20 °C): Robalo e Tucunaré desaceleram drasticamente. Desça aos poços fundos e use isca Suspending ou Soft com pausas de 5 a 10 segundos!';
    return { relativeRatePct, cadence };
  }, [waterTempC]);

  const selectedArch =
    ARCHETYPES.find((a) => a.id === activeArchId) ?? ARCHETYPES[0];

  return (
    <div className="space-y-4">
      <LabTabs
        tabs={BIO_TABS}
        activeId={activeTab}
        onChange={(id) => setActiveTab(id as BioTab)}
        ariaLabel="Laboratório de biologia sensorial e metabolismo do peixe"
      />

      {activeTab === 'vision' && (
        <section className="mooc-card p-4 sm:p-5 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E8EAED] pb-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#1A73E8]">
                Espectro Subaquático · Absorção Seletiva H₂O
              </p>
              <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] mt-1 tracking-tight">
                Como o Predador Enxerga Sua Caixa de Iscas na Profundidade
              </h3>
            </div>
            <Eye className="w-5 h-5 text-[#1A73E8] shrink-0" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-5 space-y-4 bg-[#F8F9FA] border border-[#E8EAED] rounded-xl p-4">
              <div>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <label htmlFor="bio-depth-slider" className="font-medium text-[#1F1F1F]">
                    Profundidade da Isca
                  </label>
                  <span className="font-mono font-semibold text-[#1A73E8] tabular-nums">
                    {depthM} m ({(1 + depthM / 10).toFixed(1)} atm)
                  </span>
                </div>
                <input
                  id="bio-depth-slider"
                  type="range"
                  min={0}
                  max={40}
                  step={1}
                  value={depthM}
                  onChange={(e) => setDepthM(Number(e.target.value))}
                  className="w-full accent-[#1A73E8]"
                />
                <div className="flex justify-between text-xs text-[#5F6368] font-mono mt-1 tabular-nums">
                  <span>0 m (Flor d’água)</span>
                  <span>20 m</span>
                  <span>40 m (Fundo)</span>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#1F1F1F]">Tipo de Água</p>
                <div className="flex flex-wrap gap-1.5">
                  {(Object.keys(CLARITY_FACTORS) as WaterClarityKind[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setClarity(key)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap ${
                        clarity === key
                          ? 'bg-[#1A73E8] text-white border-[#1A73E8]'
                          : 'bg-white text-[#3C4043] border-[#DADCE0] hover:border-[#1A73E8]'
                      }`}
                    >
                      {CLARITY_FACTORS[key].label}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-[#5F6368] leading-relaxed pt-1">
                  {clarityCfg.note}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {computedSwatches.map((sw) => (
                <div
                  key={sw.name}
                  className="p-3 rounded-xl border border-[#E8EAED] bg-white flex items-center gap-3"
                >
                  <div
                    className="w-11 h-11 rounded-lg border border-black/15 shrink-0 transition-colors"
                    style={{ backgroundColor: sw.cssColor }}
                    aria-label={`Aparência simulada de ${sw.name} a ${depthM} metros`}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-xs font-semibold text-[#1F1F1F] truncate">{sw.name}</p>
                      <span className="text-[11px] font-mono text-[#5F6368] tabular-nums shrink-0">
                        {sw.retentionPct}%
                      </span>
                    </div>
                    <p className="text-[11px] text-[#1A73E8] font-medium mt-0.5">
                      {sw.statusText}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {activeTab === 'metabolism' && (
        <section className="mooc-card p-4 sm:p-5 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E8EAED] pb-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#1A73E8]">
                Fisiologia Térmica · Coeficiente Q10 ≈ 2,0
              </p>
              <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] mt-1 tracking-tight">
                Termômetro da Água vs. Velocidade da Sua Manivela
              </h3>
            </div>
            <Thermometer className="w-5 h-5 text-[#1A73E8] shrink-0" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <label htmlFor="bio-temp-slider" className="font-medium text-[#1F1F1F]">
                    Temperatura da Água
                  </label>
                  <span className="font-mono font-semibold text-[#1A73E8] tabular-nums">
                    {waterTempC} °C
                  </span>
                </div>
                <input
                  id="bio-temp-slider"
                  type="range"
                  min={14}
                  max={30}
                  step={1}
                  value={waterTempC}
                  onChange={(e) => setWaterTempC(Number(e.target.value))}
                  className="w-full accent-[#1A73E8]"
                />
                <div className="flex justify-between text-xs text-[#5F6368] font-mono mt-1 tabular-nums">
                  <span>14 °C (Inverno Sul)</span>
                  <span>22 °C</span>
                  <span>30 °C (Verão Amazônico)</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: 'Ressurgência / Inverno (16 °C)', t: 16 },
                  { label: 'Estuário Outono (22 °C)', t: 22 },
                  { label: 'Lagoa Amazônica (28 °C)', t: 28 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setWaterTempC(preset.t)}
                    className="px-2.5 py-1 rounded-md text-xs border border-[#DADCE0] bg-[#F8F9FA] text-[#3C4043] hover:border-[#1A73E8]"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 p-4 rounded-xl bg-[#F8F9FA] border border-[#E8EAED] space-y-3">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-medium text-[#5F6368]">
                  Potência Metabólica Ectotérmica (base 25 °C = 100%)
                </span>
                <span className="text-2xl font-bold font-mono text-[#1F1F1F] tabular-nums">
                  {q10Stats.relativeRatePct}%
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-[#E8EAED] overflow-hidden">
                <div
                  className="h-full bg-[#1A73E8] rounded-full transition-opacity"
                  style={{ width: `${Math.min(100, Math.round(q10Stats.relativeRatePct / 1.45))}%` }}
                />
              </div>
              <p className="text-sm text-[#3C4043] leading-relaxed">{q10Stats.cadence}</p>
              <p className="text-xs text-[#5F6368] pt-1 border-t border-[#E8EAED]">
                Exceção oceânica (Endotermia Regional): Atum-Amarelo, Espadarte e Marlins aquecem olhos e músculos até +12–15 °C acima da água fria via rete mirabile!
              </p>
            </div>
          </div>
        </section>
      )}

      {activeTab === 'archetypes' && (
        <section className="mooc-card p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E8EAED] pb-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#188038]">
                Morfologia Predatória e Reprodução
              </p>
              <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] mt-1 tracking-tight">
                Os 3 Arquétipos de Caça nas Águas Brasileiras
              </h3>
            </div>
            <Waves className="w-5 h-5 text-[#188038] shrink-0" aria-hidden="true" />
          </div>

          <div className="flex flex-wrap gap-2">
            {ARCHETYPES.map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => setActiveArchId(a.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                  activeArchId === a.id
                    ? 'bg-[#188038] text-white border-[#188038]'
                    : 'bg-white text-[#3C4043] border-[#DADCE0] hover:border-[#188038]'
                }`}
              >
                {a.name}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            <div className="p-4 rounded-xl bg-[#F8F9FA] border border-[#E8EAED] space-y-1.5">
              <p className="text-xs font-semibold text-[#5F6368] uppercase tracking-wide">
                Espécies-Chave & Anatomia
              </p>
              <p className="text-sm font-semibold text-[#1F1F1F]">{selectedArch.species}</p>
              <p className="text-xs text-[#3C4043] leading-relaxed">{selectedArch.anatomy}</p>
            </div>
            <div className="p-4 rounded-xl bg-[#F8F9FA] border border-[#E8EAED] space-y-1.5">
              <p className="text-xs font-semibold text-[#1A73E8] uppercase tracking-wide">
                Apresentação Tática
              </p>
              <p className="text-xs text-[#3C4043] leading-relaxed">{selectedArch.strategy}</p>
            </div>
            <div className="p-4 rounded-xl bg-[#F8F9FA] border border-[#E8EAED] space-y-1.5">
              <p className="text-xs font-semibold text-[#188038] uppercase tracking-wide">
                Biologia de Matrizes & Lei 2026
              </p>
              <p className="text-xs text-[#3C4043] leading-relaxed">{selectedArch.reproAlert}</p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
