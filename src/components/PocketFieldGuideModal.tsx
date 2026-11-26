import { BookOpen, Printer, X } from 'lucide-react';
import { WatercolorDrops } from './WatercolorAccents';

interface PocketFieldGuideModalProps {
  open: boolean;
  onClose: () => void;
}

const POCKET_KNOTS = [
  {
    name: 'Palomar (95% força)',
    use: 'Snap, anzol ou girador em multifilamento. Dobre a linha, passe no olho, dê nó simples e passe a alça por cima.',
  },
  {
    name: 'Uni-Knot (85–90%)',
    use: 'Coringa universal para mono ou flúor. 5 voltas ao redor da linha dupla, umedeça bem antes de fechar.',
  },
  {
    name: 'Nó FG / SF (95%+)',
    use: 'Emenda fina entre multifilamento e líder de fluorocarbono. Passa liso pelos passadores sem tranco.',
  },
  {
    name: 'Alça Rapala (Loop)',
    use: 'Deixa iscas pequenas (stick, zara, camarão) nadarem soltas sem travar o bico da argola.',
  },
];

const QUICK_LAW_ROWS = [
  { species: 'Pargo-Verdadeiro vs. Rosa', rule: 'Lutjanus purpureus (anal pontuda) = PROIBIDO 2026; Pagrus pagrus (anal redonda) = LIBERADO SE/S.' },
  { species: 'Tambaqui (Port. 1.748/2026)', rule: 'Captura selvagem PROIBIDA na natureza desde 24/11/2026 (liberado em pesqueiros licenciados).' },
  { species: 'Sirigado e Badejo-Amarelo', rule: '100% Pesque-e-Solte amador o ano todo (Port. 59-C/2018) + defeso total 01/ago a 30/set.' },
  { species: 'Mero, Miragaia e Peroá', rule: 'Captura ZERO (espécies ameaçadas CR/EN nas Portarias MMA 1.666 e 1.667/2026).' },
  { species: 'Marlins, Sailfish e Tarpon', rule: 'Retenção/venda proibida (IN SEAP 12/2005 nos bicos; C&R integral no Tarpon).' },
  { species: 'Robalos (Flecha vs. Peva)', rule: 'Flecha (6 raios moles) mín. 50 cm; Peva (7 raios) mín. 35 cm RJ / 30 cm fed. Defeso ES mai–jun; RJ/SP/PR nov–dez.' },
];

export function PocketFieldGuideModal({ open, onClose }: PocketFieldGuideModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pocket-guide-title"
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="pocket-guide-print-sheet relative w-full max-w-3xl bg-white dark:bg-[#18222C] rounded-2xl border border-[#DADCE0] dark:border-[#2E3C4C] shadow-2xl overflow-hidden my-auto max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print sticky top-0 z-20 bg-white/95 dark:bg-[#18222C]/95 backdrop-blur-sm border-b border-[#E8EAED] dark:border-[#273443] px-5 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#174EA6] dark:text-[#8AB4F8]">
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>Folha de Bolso Imprimível · 1 Página A4</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#1A73E8] text-white hover:bg-[#1557B0] transition-colors"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Imprimir / PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar guia de bolso"
              className="w-8 h-8 rounded-full inline-flex items-center justify-center bg-[#F1F3F4] dark:bg-[#243242] text-[#3C4043] dark:text-[#EAECEF] hover:bg-[#E8EAED]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Printable 1-page watercolor stationery layout */}
        <div className="relative p-5 sm:p-7 space-y-5 wc-wash-review">
          <WatercolorDrops tone="cerulean" position="top-right" />
          <WatercolorDrops tone="seafoam" position="bottom-left" />

          <header className="relative border-b border-[#D6E4F0] dark:border-[#2E3C4C] pb-3.5 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1A73E8] dark:text-[#8AB4F8]">
                Aprendendo a Pescar · Referência Rápida de Campo
              </p>
              <h2 id="pocket-guide-title" className="font-editorial text-xl sm:text-2xl font-bold text-[#1F1F1F] dark:text-[#EAECEF]">
                Guia de Bolso: Nós, Freio, Soltura e Defeso 2026
              </h2>
            </div>
            <span className="font-mono text-[11px] text-[#5F6368] dark:text-[#9AA7B5]">
              1 página · plastifique ou salve no celular
            </span>
          </header>

          {/* 4 Essential Knots */}
          <section className="relative space-y-2.5">
            <h3 className="text-xs font-bold uppercase tracking-wide text-[#174EA6] dark:text-[#8AB4F8]">
              1. Os 4 Nós Essenciais (sempre umedeça antes de apertar)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {POCKET_KNOTS.map((knot) => (
                <div
                  key={knot.name}
                  className="rounded-xl bg-white/90 dark:bg-[#141D26]/90 border border-[#E2E8F0] dark:border-[#273443] p-3 space-y-1"
                >
                  <p className="text-xs font-bold text-[#1F1F1F] dark:text-[#EAECEF]">{knot.name}</p>
                  <p className="text-[11px] text-[#3C4043] dark:text-[#C4CFD9] leading-[1.45]">{knot.use}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Drag & Catch-and-Release Rules */}
          <section className="relative grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl bg-white/90 dark:bg-[#141D26]/90 border border-[#E2E8F0] dark:border-[#273443] p-3.5 space-y-1.5">
              <h3 className="text-xs font-bold uppercase tracking-wide text-[#188038] dark:text-[#6DD58C]">
                2. Regra de Ouro do Freio (Drag)
              </h3>
              <ul className="text-[11px] text-[#3C4043] dark:text-[#C4CFD9] space-y-1 list-disc pl-4 leading-[1.45]">
                <li>Ajuste o drag inicial em <strong>25% a 30%</strong> da resistência da linha.</li>
                <li>Carretel na metade <strong>dobra a tensão real</strong> na linha: alivie em corridas longas.</li>
                <li>Nunca passe de <strong>65°</strong> de inclinação com a vara sob carga (risco de quebra).</li>
              </ul>
            </div>

            <div className="rounded-xl bg-white/90 dark:bg-[#141D26]/90 border border-[#E2E8F0] dark:border-[#273443] p-3.5 space-y-1.5">
              <h3 className="text-xs font-bold uppercase tracking-wide text-[#B06000] dark:text-[#F6C86E]">
                3. Pesque-e-Solte Científico (Regra dos 10s)
              </h3>
              <ul className="text-[11px] text-[#3C4043] dark:text-[#C4CFD9] space-y-1 list-disc pl-4 leading-[1.45]">
                <li>Isca natural: use <strong>Circle Hook Inline (0°)</strong> (nunca Offset 15°) e recolha sem tranco.</li>
                <li>Peixe de fundo (&gt;20 m): devolva com <strong>descompressor</strong> (Lei de Boyle), sem furar.</li>
                <li>Mãos molhadas na horizontal e <strong>máximo de 10 segundos fora da água</strong> (prenda o fôlego!).</li>
              </ul>
            </div>
          </section>

          {/* 2026 Quick Legal Table */}
          <section className="relative space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wide text-[#C5221F] dark:text-[#F28B82]">
              4. Consulta Rápida da Legislação 2026 e Adriça de Boreste
            </h3>
            <div className="rounded-xl bg-white/90 dark:bg-[#141D26]/90 border border-[#E2E8F0] dark:border-[#273443] divide-y divide-[#EEF2F6] dark:divide-[#243242]">
              {QUICK_LAW_ROWS.map((row) => (
                <div key={row.species} className="px-3.5 py-2 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-[11px]">
                  <span className="font-semibold text-[#1F1F1F] dark:text-[#EAECEF] shrink-0">{row.species}</span>
                  <span className="text-[#3C4043] dark:text-[#C4CFD9] sm:text-right">{row.rule}</span>
                </div>
              ))}
              <div className="px-3.5 py-2 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-[11px] bg-[#F8F9FA]/80 dark:bg-[#18222C]">
                <span className="font-semibold text-[#174EA6] dark:text-[#8AB4F8] shrink-0">Bandeiras Boreste (Topo → Base)</span>
                <span className="text-[#3C4043] dark:text-[#C4CFD9] sm:text-right font-mono text-[10px]">
                  #1 M-Azul · #2 M-Branco · #3 Sailfish · #4 Dourado · #5 Wahoo · #6 Atum · #7 Tubarão
                </span>
              </div>
            </div>
          </section>

          <footer className="relative pt-2 flex items-center justify-between text-[10px] font-mono text-[#5F6368] dark:text-[#9AA7B5]">
            <span>Licença Gov.br (Desemb. R$ 20 / Emb. R$ 60) · VHF Canal 16 (Modo U)</span>
            <span>Aprendendo a Pescar · Tratado das Águas</span>
          </footer>
        </div>
      </div>
    </div>
  );
}
