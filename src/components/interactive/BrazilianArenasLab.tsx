import { useMemo, useState } from 'react';
import { Anchor, Compass, ShieldAlert, Waves } from 'lucide-react';
import { LabTabs } from './LabTabs';
import { calculateShockLeader } from '../../lib/fishingMath';

type ArenaTab = 'surf' | 'pesqueiro' | 'costao' | 'rios';

const ARENA_TABS: { id: ArenaTab; label: string }[] = [
  { id: 'surf', label: '1. Praia e Shock Leader' },
  { id: 'pesqueiro', label: '2. Pesqueiros (Tambaqui)' },
  { id: 'costao', label: '3. Costão Rochoso' },
  { id: 'rios', label: '4. Rios, Mangue e Piraíba' },
];

const PESQUEIRO_MODES = [
  {
    id: 'cevadeira',
    name: 'Boia Cevadeira + Chicote Longo (Água Quente)',
    setup: 'Vara 2,40 a 2,70 m (30–50 lb) · Cevadeira grande · Chicote fluorocarbono 0,42–0,50 mm de 2,5 a 3,5 m + boia guia + EVA/miçanga em anzol sem farpa.',
    whenToUse: 'Sol alto e cardume subindo voraz na nuvem de ração superficial.',
    lawAndCare: 'Com o Tambaqui selvagem proibido na natureza desde 24/11/2026 (Port. 1.748/2026), os pesqueiros licenciados são o palco legal oficial: ajoelhe-se sempre sobre o berço molhado!',
  },
  {
    id: 'manhosinho',
    name: 'Sistema Manhosinho (Peixe Pressionado / Refugando)',
    setup: 'Ceva lançada no estilingue ou na mão · Linha flutuante direto num micro-indicador ou na própria ração/EVA sem peso de cevadeira.',
    whenToUse: 'Quando o cardume come a ração solta, mas afunda assustado no impacto sonoro da boia cevadeira grande.',
    lawAndCare: 'Use passaguá de malha emborrachada larga: jamais tente erguer Tambaqui ou Pirarucu na linha!',
  },
  {
    id: 'fundo-espera',
    name: 'Meia-Água / Fundo (Frente Fria ou Pirarucu / Pintado)',
    setup: 'Boia Torpedo com chicote regulável (1,0 a 2,5 m de profundidade) ou chumbo de correr leve no fundo com tuvira/salsicha/filé no Circle Hook Inline 0°.',
    whenToUse: 'Dias frios (regra Q10: Tambaquis descem para a camada estável) ou busca específica de Pirarucus e grandes bagres.',
    lawAndCare: 'No Pirarucu (respirador aéreo obrigatório), acompanhe o peixe na margem até ele subir para tomar fôlego antes de abrir as mãos!',
  },
];

const RIVER_MODES = [
  {
    id: 'mangue-robalo',
    name: 'Manguezal: Skipping e Jighead (Robalo-Flecha e Peva)',
    tackle: 'Vara rápida 5’8"–6’3" (12–17 lb) · PE 1.2–2.0 + Fluoro 0,40–0,52 mm · Camarão soft no jighead ou plug suspending.',
    tactic: 'Nas duas primeiras horas da vazante de sizígia, arremesse rasante batendo o camarão soft sob as raízes de rizófora (skipping) ou trabalhe nas bocas de gamboa.',
    alert: 'Respeite mínimo de 50 cm no Flecha (6 raios moles na anal) e defesos estaduais (ES mai–jun; RJ/SP/PR nov–dez)!',
  },
  {
    id: 'amazonia-acu',
    name: 'Lagoas de Água Preta: Hélices e Zaras (Tucunaré-Açu)',
    tackle: 'Vara rápida 5’8"–6’0" (25 lb) · Carretilha 8.1:1 · PE 4.0 (50–65 lb) + Fluoro 0,62–0,70 mm · Hélices 14–17 cm e zaras.',
    tactic: 'Busque pontas de praia e bocas de ressaca na vazante. Entrou repiquete (subida súbita do rio)? Troque superfície por twitchbaits/jigs colados aos molongós!',
    alert: 'Troque garatéias finas originais por 4X reforçadas ou anzóis únicos inline sem farpa para liberar matrizes >80 cm em segundos.',
  },
  {
    id: 'araguaia-piraiba',
    name: 'Poços Profundos: Espera a 200 Metros (Piraíba e Jaú)',
    tackle: 'Vara pesada 80–130 lb · Carretilha grande com 350–400 m de 0,90 mm / Hollow Core · Chumbo canaleta + Circle Hook Inline 12/0.',
    tactic: 'Isca de peixe branco inteiro (1 a 2 kg) levada de canoa e largada nos canais a ~200 metros de distância para evitar que os botos roubem a isca perto do motor!',
    alert: 'Alerta Científico Projeto PeixAra: NUNCA arraste a Piraíba para a areia seca quente! Desfisgue e fotografe com o peixe dentro d’água rasa.',
  },
];

export function BrazilianArenasLab() {
  const [activeTab, setActiveTab] = useState<ArenaTab>('surf');
  const [sinkerGrams, setSinkerGrams] = useState<number>(140);
  const [rodLengthM, setRodLengthM] = useState<number>(4.2);
  const [pesqueiroId, setPesqueiroId] = useState<string>('cevadeira');
  const [riverId, setRiverId] = useState<string>('araguaia-piraiba');

  const shock = useMemo(
    () => calculateShockLeader(sinkerGrams, rodLengthM),
    [sinkerGrams, rodLengthM]
  );

  const selectedPesqueiro =
    PESQUEIRO_MODES.find((p) => p.id === pesqueiroId) ?? PESQUEIRO_MODES[0];
  const selectedRiver =
    RIVER_MODES.find((r) => r.id === riverId) ?? RIVER_MODES[0];

  return (
    <div className="space-y-4">
      <LabTabs
        tabs={ARENA_TABS}
        activeId={activeTab}
        onChange={(id) => setActiveTab(id as ArenaTab)}
        ariaLabel="Laboratório dos 4 palcos brasileiros de pesca"
      />

      {activeTab === 'surf' && (
        <section className="mooc-card p-4 sm:p-5 space-y-4">
          <div className="flex items-start justify-between gap-3 border-b border-[#E8EAED] pb-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#1A73E8]">
                Surfcasting · Regra de Segurança de 10 lb por Onça
              </p>
              <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] mt-1 tracking-tight">
                Calculadora de Arranque (Shock Leader) e Leitura de Praia
              </h3>
            </div>
            <Waves className="w-5 h-5 text-[#1A73E8] shrink-0" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <label htmlFor="surf-sinker" className="font-medium text-[#1F1F1F]">
                    Peso da Chumbada
                  </label>
                  <span className="font-mono font-semibold text-[#1A73E8] tabular-nums">
                    {sinkerGrams} g ({(sinkerGrams / 28.3495).toFixed(1)} oz)
                  </span>
                </div>
                <input
                  id="surf-sinker"
                  type="range"
                  min={60}
                  max={200}
                  step={10}
                  value={sinkerGrams}
                  onChange={(e) => setSinkerGrams(Number(e.target.value))}
                  className="w-full accent-[#1A73E8]"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <label htmlFor="surf-rod" className="font-medium text-[#1F1F1F]">
                    Comprimento da Vara de Praia
                  </label>
                  <span className="font-mono font-semibold text-[#1F1F1F] tabular-nums">
                    {rodLengthM.toFixed(2)} m
                  </span>
                </div>
                <input
                  id="surf-rod"
                  type="range"
                  min={3.6}
                  max={4.5}
                  step={0.15}
                  value={rodLengthM}
                  onChange={(e) => setRodLengthM(Number(e.target.value))}
                  className="w-full accent-[#1A73E8]"
                />
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-[#F8F9FA] border border-[#E8EAED]">
                <p className="text-xs text-[#5F6368]">Shock Leader Mínimo</p>
                <p className="text-2xl font-bold font-mono text-[#1A73E8] mt-1 tabular-nums">
                  {shock.recommendedLb} lb
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#F8F9FA] border border-[#E8EAED]">
                <p className="text-xs text-[#5F6368]">Comprimento Total (c/ 5 voltas)</p>
                <p className="text-2xl font-bold font-mono text-[#1F1F1F] mt-1 tabular-nums">
                  {shock.recommendedLengthM.toFixed(1)} m
                </p>
              </div>
              <div className="col-span-2 p-3.5 rounded-xl bg-[#F8F9FA] border border-[#E8EAED] text-xs text-[#3C4043] leading-relaxed">
                <strong>Checklist na Areia:</strong> Trave o freio no disparo + vista dedeira para proteger o indicador; depois coloque a vara no fincador (&ldquo;secretária&rdquo;) longe da areia e solte o freio para 25%–30%. Atenção: Miragaia juvenil é CR/Proibida — não confunda com Corvina!
              </div>
            </div>
          </div>
        </section>
      )}

      {activeTab === 'pesqueiro' && (
        <section className="mooc-card p-4 sm:p-5 space-y-4">
          <div className="flex items-start justify-between gap-3 border-b border-[#E8EAED] pb-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#188038]">
                Engenharia Brasileira de Tanques Esportivos
              </p>
              <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] mt-1 tracking-tight">
                Cevadeira, Manhosinho e Fundo para Grandes Redondos
              </h3>
            </div>
            <Compass className="w-5 h-5 text-[#188038] shrink-0" aria-hidden="true" />
          </div>

          <div className="flex flex-wrap gap-2">
            {PESQUEIRO_MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setPesqueiroId(m.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  pesqueiroId === m.id
                    ? 'bg-[#188038] text-white border-[#188038]'
                    : 'bg-white text-[#3C4043] border-[#DADCE0] hover:border-[#188038]'
                }`}
              >
                {m.name.split('(')[0].trim()}
              </button>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-[#F8F9FA] border border-[#E8EAED] space-y-2.5 text-xs text-[#3C4043] leading-relaxed">
            <h4 className="text-sm font-semibold text-[#1F1F1F]">{selectedPesqueiro.name}</h4>
            <p><strong>Montagem:</strong> {selectedPesqueiro.setup}</p>
            <p><strong>Gatilho Tático:</strong> {selectedPesqueiro.whenToUse}</p>
            <p className="pt-2 border-t border-[#E8EAED] text-[#5F6368]">
              <strong>Manejo & Lei 2026:</strong> {selectedPesqueiro.lawAndCare}
            </p>
          </div>
        </section>
      )}

      {activeTab === 'costao' && (
        <section className="mooc-card p-4 sm:p-5 space-y-4">
          <div className="flex items-start justify-between gap-3 border-b border-[#E8EAED] pb-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#B06000]">
                Segurança & Oxigenação no Granito
              </p>
              <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] mt-1 tracking-tight">
                Protocolo de Costão Rochoso: Onde Pisar e Onde Lançar
              </h3>
            </div>
            <ShieldAlert className="w-5 h-5 text-[#B06000] shrink-0" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs text-[#3C4043] leading-relaxed">
            <div className="p-4 rounded-xl bg-[#F8F9FA] border border-[#E8EAED] space-y-1.5">
              <p className="font-semibold text-[#1F1F1F]">1. Regra dos 10 Minutos</p>
              <p>Observe do alto duas séries inteiras antes de descer: a maior onda da série sobe metros acima da marca aparentemente calma.</p>
            </div>
            <div className="p-4 rounded-xl bg-[#F8F9FA] border border-[#E8EAED] space-y-1.5">
              <p className="font-semibold text-[#C5221F]">2. Proibido Pisar no Limo Preto</p>
              <p>A faixa de rocha escura e úmida tem coeficiente de atrito próximo ao gelo ensaboado. Use bota de feltro/travas e fique na rocha clara seca ou craca áspera.</p>
            </div>
            <div className="p-4 rounded-xl bg-[#F8F9FA] border border-[#E8EAED] space-y-1.5">
              <p className="font-semibold text-[#188038]">3. Ataque no Espumeiro</p>
              <p>Lance plugs minnow, colheres ou jigs de 20–40 g na borda da espuma branca oxigenada onde Anchovas, Xaréus e Robalos emboscam sardinhas.</p>
            </div>
          </div>
        </section>
      )}

      {activeTab === 'rios' && (
        <section className="mooc-card p-4 sm:p-5 space-y-4">
          <div className="flex items-start justify-between gap-3 border-b border-[#E8EAED] pb-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#1A73E8]">
                Estuários, Floresta Alagada e Grandes Canais
              </p>
              <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] mt-1 tracking-tight">
                Do Pincho Cirúrgico à Espera de Piraíba a 200 Metros
              </h3>
            </div>
            <Anchor className="w-5 h-5 text-[#1A73E8] shrink-0" aria-hidden="true" />
          </div>

          <div className="flex flex-wrap gap-2">
            {RIVER_MODES.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setRiverId(r.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  riverId === r.id
                    ? 'bg-[#1A73E8] text-white border-[#1A73E8]'
                    : 'bg-white text-[#3C4043] border-[#DADCE0] hover:border-[#1A73E8]'
                }`}
              >
                {r.name.split(':')[0]}
              </button>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-[#F8F9FA] border border-[#E8EAED] space-y-2.5 text-xs text-[#3C4043] leading-relaxed">
            <h4 className="text-sm font-semibold text-[#1F1F1F]">{selectedRiver.name}</h4>
            <p><strong>Equipamento:</strong> {selectedRiver.tackle}</p>
            <p><strong>Execução em Campo:</strong> {selectedRiver.tactic}</p>
            <p className="pt-2 border-t border-[#E8EAED] text-[#5F6368]">
              <strong>Ciência & Conservação:</strong> {selectedRiver.alert}
            </p>
          </div>
        </section>
      )}
    </div>
  );
}
