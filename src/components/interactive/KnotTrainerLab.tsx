import { useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, Droplets } from 'lucide-react';

interface KnotStep {
  stepNumber: number;
  title: string;
  instruction: string;
  svgKind:
    | 'palomar-1'
    | 'palomar-2'
    | 'palomar-3'
    | 'palomar-4'
    | 'fg-1'
    | 'fg-2'
    | 'fg-3'
    | 'fg-4'
    | 'alberto-1'
    | 'alberto-2'
    | 'alberto-3'
    | 'alberto-4'
    | 'uni-1'
    | 'uni-2'
    | 'uni-3'
    | 'uni-4';
}

interface KnotGuide {
  id: string;
  name: string;
  useCase: string;
  retention: string;
  difficulty: string;
  proTip: string;
  steps: KnotStep[];
}

const KNOT_GUIDES: KnotGuide[] = [
  {
    id: 'palomar',
    name: 'Nó Palomar',
    useCase: 'Anzol, Snap ou Girador',
    retention: '98%',
    difficulty: 'Fácil (15 s)',
    proTip:
      'Funciona igualmente bem em multifilamento liso e nylon. É o melhor primeiro nó para memorizar com segurança.',
    steps: [
      {
        stepNumber: 1,
        title: 'Dobre a linha e passe pelo olho',
        instruction:
          'Dobre cerca de 15 cm da ponta formando uma alça dupla e passe essa alça por dentro do olho do anzol ou snap.',
        svgKind: 'palomar-1',
      },
      {
        stepNumber: 2,
        title: 'Faça um nó simples folgado',
        instruction:
          'Com a alça dupla e a linha principal juntas, dê um nó comum (nó cego simples) deixando um círculo aberto em volta do anzol.',
        svgKind: 'palomar-2',
      },
      {
        stepNumber: 3,
        title: 'Passe o anzol por dentro da alça',
        instruction:
          'Abra a ponta da alça e passe o anzol inteiro (ou o snap) por dentro dela, trazendo a alça para cima do olho.',
        svgKind: 'palomar-3',
      },
      {
        stepNumber: 4,
        title: 'Umedeça e aperte devagar',
        instruction:
          'Molhe bem com saliva, puxe a linha principal e a ponta juntas até assentar firme contra o olho e corte a sobra deixando 3 mm.',
        svgKind: 'palomar-4',
      },
    ],
  },
  {
    id: 'fg',
    name: 'Nó FG (Chinesa)',
    useCase: 'Multifilamento para Líder Fluorocarbono',
    retention: '98 a 100%',
    difficulty: 'Intermediário (60 s)',
    proTip:
      'Não forma volume lateral e passa liso por passadores micro da vara de carbono. O segredo é manter o multifilamento bem esticado enquanto trança.',
    steps: [
      {
        stepNumber: 1,
        title: 'Estique o multifilamento',
        instruction:
          'Deixe a linha principal de multifilamento sob tensão (presa na vara ou enrolada no dedo) e cruze o líder de fluorocarbono por cima dela.',
        svgKind: 'fg-1',
      },
      {
        stepNumber: 2,
        title: 'Trance 18 a 20 voltas alternadas',
        instruction:
          'Enrole o líder alternando uma volta por cima e uma por baixo do multifilamento tenso, formando uma trama fechada e uniforme.',
        svgKind: 'fg-2',
      },
      {
        stepNumber: 3,
        title: 'Trave com 2 meios-nós e aperte forte',
        instruction:
          'Faça 2 meios-nós alternados prendendo o líder junto da linha principal, umedeça e puxe com força até o multifilamento morder e escurecer o fluorocarbono.',
        svgKind: 'fg-3',
      },
      {
        stepNumber: 4,
        title: 'Corte a ponta do líder e sele com 4 meios-nós',
        instruction:
          'Corte o excesso do fluorocarbono rente (2 mm) e finalize com 4 meios-nós alternados apenas no multifilamento (ou acabamento Rizzuto).',
        svgKind: 'fg-4',
      },
    ],
  },
  {
    id: 'alberto',
    name: 'Nó Alberto',
    useCase: 'Multi para Líder (rápido no barco)',
    retention: '95%',
    difficulty: 'Fácil (30 s)',
    proTip:
      'Quando o barco está balançando ou o cardume subiu perto, o Alberto substitui o FG em metade do tempo com ótima confiabilidade.',
    steps: [
      {
        stepNumber: 1,
        title: 'Crie uma alça no fluorocarbono',
        instruction:
          'Dobre a ponta do líder de fluorocarbono em U apertado e passe a ponta do multifilamento de baixo para cima por dentro dessa alça.',
        svgKind: 'alberto-1',
      },
      {
        stepNumber: 2,
        title: 'Enrole 7 voltas subindo',
        instruction:
          'Dê 7 voltas juntas com o multifilamento subindo ao redor das duas pernas do fluorocarbono dobrado.',
        svgKind: 'alberto-2',
      },
      {
        stepNumber: 3,
        title: 'Volte 7 voltas descendo sobre as primeiras',
        instruction:
          'Inverta o sentido e dê mais 7 voltas voltando em direção à dobra da alça, passando a ponta de volta pelo mesmo lado por onde entrou.',
        svgKind: 'alberto-3',
      },
      {
        stepNumber: 4,
        title: 'Molhe generosamente e assente',
        instruction:
          'Umedeça bem (fluorocarbono a seco aquece e enfraquece), deslize as espiras até encostar na alça puxando os dois lados e apare as pontas.',
        svgKind: 'alberto-4',
      },
    ],
  },
  {
    id: 'uni',
    name: 'Nó Uni (Grinner)',
    useCase: 'Universal: Anzol, Carretel ou Emenda',
    retention: '90%',
    difficulty: 'Fácil (20 s)',
    proTip:
      'Dominando o Uni simples, você também sabe fazer o Uni-to-Uni (dois nós Uni que deslizam um contra o outro para emendar linhas).',
    steps: [
      {
        stepNumber: 1,
        title: 'Passe pelo olho e forme o paralelo',
        instruction:
          'Passe cerca de 15 cm da ponta pelo olho do anzol e traga a ponta de volta correndo paralela à linha principal.',
        svgKind: 'uni-1',
      },
      {
        stepNumber: 2,
        title: 'Monte a alça lateral',
        instruction:
          'Dobre a ponta de volta em direção ao olho formando um círculo alongado ao lado das duas linhas paralelas.',
        svgKind: 'uni-2',
      },
      {
        stepNumber: 3,
        title: 'Dê 5 a 6 voltas por dentro da alça',
        instruction:
          'Passe a ponta 5 vezes (nylon ou fluoro) ou 7 vezes (multifilamento) envolvendo as duas pernas por dentro da alça.',
        svgKind: 'uni-3',
      },
      {
        stepNumber: 4,
        title: 'Lubrifique e deslize até o olho',
        instruction:
          'Umedeça com saliva, feche primeiro as espiras puxando a ponta e depois puxe a linha principal para o nó escorregar firme até o olho.',
        svgKind: 'uni-4',
      },
    ],
  },
];

function KnotStepIllustration({ kind }: { kind: KnotStep['svgKind'] }) {
  return (
    <svg
      viewBox="0 0 320 140"
      className="w-full h-auto max-w-[360px] mx-auto block"
      role="img"
      aria-label={`Diagrama vetorial do passo ${kind}`}
    >
      <rect x="0" y="0" width="320" height="140" fill="#FFFFFF" />
      <line x1="0" y1="70" x2="320" y2="70" stroke="#E8EAED" strokeWidth="0.9" strokeDasharray="3 3" />

      {kind === 'palomar-1' && (
        <g>
          <circle cx="88" cy="70" r="14" fill="none" stroke="#1F1F1F" strokeWidth="4" />
          <path d="M 74 70 L 34 70 C 18 70, 18 96, 36 96" fill="none" stroke="#1F1F1F" strokeWidth="4" strokeLinecap="round" />
          <path d="M 290 64 L 116 64 C 98 64, 98 76, 116 76 L 290 76" fill="none" stroke="#1A73E8" strokeWidth="3.2" />
          <path d="M 118 64 L 74 64 C 62 64, 62 76, 74 76 L 118 76" fill="none" stroke="#C5221F" strokeWidth="3.2" />
          <text x="165" y="45" fontFamily="IBM Plex Mono" fontSize="10" fill="#1A73E8">Linha dobrada (15 cm)</text>
          <text x="26" y="120" fontFamily="IBM Plex Mono" fontSize="9.5" fill="#5F6368">Olho do anzol</text>
        </g>
      )}

      {kind === 'palomar-2' && (
        <g>
          <circle cx="160" cy="96" r="10" fill="none" stroke="#1F1F1F" strokeWidth="3.5" />
          <path d="M 160 106 L 160 124 C 160 132, 175 132, 175 122" fill="none" stroke="#1F1F1F" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 40 60 C 110 60, 115 24, 160 24 C 205 24, 210 88, 160 88 C 112 88, 118 46, 160 46 C 202 46, 218 60, 280 60" fill="none" stroke="#1A73E8" strokeWidth="3.2" />
          <path d="M 218 60 C 242 60, 260 44, 275 44 C 292 44, 292 76, 275 76 C 260 76, 242 60, 218 60" fill="none" stroke="#C5221F" strokeWidth="3" />
          <text x="218" y="28" fontFamily="IBM Plex Mono" fontSize="9.5" fill="#C5221F">Alça livre</text>
          <text x="16" y="24" fontFamily="IBM Plex Mono" fontSize="9.5" fill="#1A73E8">Nó simples aberto</text>
        </g>
      )}

      {kind === 'palomar-3' && (
        <g>
          <path d="M 45 48 L 235 48" stroke="#1A73E8" strokeWidth="3.2" />
          <ellipse cx="160" cy="82" rx="46" ry="30" fill="none" stroke="#C5221F" strokeWidth="3" strokeDasharray="5 3" />
          <circle cx="160" cy="60" r="8" fill="none" stroke="#1F1F1F" strokeWidth="3.2" />
          <path d="M 160 68 L 160 98 C 160 109, 178 109, 178 96" fill="none" stroke="#1F1F1F" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M 192 98 Q 214 78 205 56" fill="none" stroke="#188038" strokeWidth="2" />
          <polygon points="205,53 200,62 210,61" fill="#188038" />
          <text x="16" y="126" fontFamily="IBM Plex Mono" fontSize="9.5" fill="#188038">Passe o anzol inteiro por dentro da alça</text>
        </g>
      )}

      {kind === 'palomar-4' && (
        <g>
          <circle cx="96" cy="70" r="13" fill="none" stroke="#1F1F1F" strokeWidth="4" />
          <path d="M 83 70 L 42 70 C 26 70, 26 98, 44 98" fill="none" stroke="#1F1F1F" strokeWidth="4" strokeLinecap="round" />
          <rect x="108" y="61" width="22" height="18" rx="6" fill="#188038" />
          <line x1="114" y1="61" x2="114" y2="79" stroke="#FFFFFF" strokeWidth="1.5" />
          <line x1="122" y1="61" x2="122" y2="79" stroke="#FFFFFF" strokeWidth="1.5" />
          <line x1="130" y1="70" x2="290" y2="70" stroke="#1A73E8" strokeWidth="3.4" />
          <line x1="126" y1="76" x2="146" y2="92" stroke="#C5221F" strokeWidth="2.4" strokeDasharray="3 2" />
          <text x="150" y="54" fontFamily="IBM Plex Mono" fontSize="10" fontWeight="600" fill="#188038">UMEDEÇA + APERTE FIRME (98%)</text>
          <text x="152" y="96" fontFamily="IBM Plex Mono" fontSize="9.5" fill="#C5221F">Corte sobra (3 mm)</text>
        </g>
      )}

      {kind === 'fg-1' && (
        <g>
          <line x1="20" y1="70" x2="300" y2="70" stroke="#188038" strokeWidth="2.8" />
          <path d="M 145 122 L 175 18" stroke="#1A73E8" strokeWidth="4.6" strokeLinecap="round" />
          <text x="20" y="56" fontFamily="IBM Plex Mono" fontSize="9.5" fill="#188038">Multifilamento bem esticado</text>
          <text x="184" y="36" fontFamily="IBM Plex Mono" fontSize="9.5" fill="#1A73E8">Líder Fluorocarbono</text>
        </g>
      )}

      {kind === 'fg-2' && (
        <g>
          <line x1="40" y1="70" x2="280" y2="70" stroke="#1A73E8" strokeWidth="5" strokeLinecap="round" />
          {[95, 108, 121, 134, 147, 160, 173, 186, 199, 212].map((x, idx) => (
            <path
              key={x}
              d={idx % 2 === 0 ? `M ${x} 60 Q ${x + 5} 70 ${x} 80` : `M ${x} 80 Q ${x + 5} 70 ${x} 60`}
              fill="none"
              stroke="#188038"
              strokeWidth="2.8"
            />
          ))}
          <text x="58" y="42" fontFamily="IBM Plex Mono" fontSize="9.5" fill="#188038">18 a 20 voltas alternadas (cima / baixo)</text>
          <text x="84" y="106" fontFamily="IBM Plex Mono" fontSize="9.5" fill="#5F6368">Trama justa sem sobrepor voltas</text>
        </g>
      )}

      {kind === 'fg-3' && (
        <g>
          <line x1="30" y1="70" x2="230" y2="70" stroke="#1A73E8" strokeWidth="5" />
          <rect x="92" y="63" width="96" height="14" rx="4" fill="#188038" />
          {[104, 116, 128, 140, 152, 164, 176].map((x) => (
            <line key={x} x1={x} y1="63" x2={x} y2="77" stroke="#FFFFFF" strokeWidth="1.2" />
          ))}
          <line x1="188" y1="70" x2="295" y2="70" stroke="#188038" strokeWidth="2.8" />
          <path d="M 75 96 L 35 96" stroke="#C5221F" strokeWidth="2.2" />
          <polygon points="30,96 39,92 39,100" fill="#C5221F" />
          <path d="M 240 96 L 280 96" stroke="#C5221F" strokeWidth="2.2" />
          <polygon points="285,96 276,92 276,100" fill="#C5221F" />
          <text x="90" y="102" fontFamily="IBM Plex Mono" fontSize="9.5" fontWeight="600" fill="#C5221F">PUXE FORTE (LÍDER ESCURECE)</text>
        </g>
      )}

      {kind === 'fg-4' && (
        <g>
          <line x1="25" y1="70" x2="188" y2="70" stroke="#1A73E8" strokeWidth="4.8" />
          <rect x="92" y="64" width="90" height="12" rx="4" fill="#188038" />
          <rect x="184" y="66" width="28" height="8" rx="3" fill="#C5221F" />
          <line x1="212" y1="70" x2="296" y2="70" stroke="#188038" strokeWidth="2.6" />
          <text x="64" y="46" fontFamily="IBM Plex Mono" fontSize="9.5" fill="#1A73E8">Perfil fino: passa liso nos passadores</text>
          <text x="155" y="102" fontFamily="IBM Plex Mono" fontSize="9.5" fill="#C5221F">4 meios-nós de trava</text>
        </g>
      )}

      {kind === 'alberto-1' && (
        <g>
          <path d="M 35 58 L 180 58 C 204 58, 204 82, 180 82 L 35 82" fill="none" stroke="#1A73E8" strokeWidth="4.5" />
          <path d="M 285 95 L 188 70 L 140 35" fill="none" stroke="#C5221F" strokeWidth="2.8" />
          <text x="34" y="42" fontFamily="IBM Plex Mono" fontSize="9.5" fill="#1A73E8">Alça em U no Fluorocarbono</text>
          <text x="172" y="114" fontFamily="IBM Plex Mono" fontSize="9.5" fill="#C5221F">Multi entra por dentro</text>
        </g>
      )}

      {kind === 'alberto-2' && (
        <g>
          <path d="M 35 62 L 210 62 C 228 62, 228 78, 210 78 L 35 78" fill="none" stroke="#1A73E8" strokeWidth="4.2" />
          {[100, 114, 128, 142, 156, 170, 184].map((x) => (
            <path key={x} d={`M ${x} 55 L ${x + 6} 85`} stroke="#C5221F" strokeWidth="2.8" strokeLinecap="round" />
          ))}
          <text x="72" y="38" fontFamily="IBM Plex Mono" fontSize="9.5" fill="#C5221F">7 voltas subindo sobre a alça</text>
        </g>
      )}

      {kind === 'alberto-3' && (
        <g>
          <path d="M 35 62 L 210 62 C 228 62, 228 78, 210 78 L 35 78" fill="none" stroke="#1A73E8" strokeWidth="4.2" />
          {[100, 114, 128, 142, 156, 170, 184].map((x) => (
            <g key={x}>
              <path d={`M ${x} 55 L ${x + 6} 85`} stroke="#C5221F" strokeWidth="2.6" strokeLinecap="round" />
              <path d={`M ${x + 6} 55 L ${x} 85`} stroke="#188038" strokeWidth="2.4" strokeLinecap="round" />
            </g>
          ))}
          <path d="M 192 70 L 282 70" stroke="#188038" strokeWidth="2.8" />
          <text x="54" y="38" fontFamily="IBM Plex Mono" fontSize="9.5" fill="#188038">7 voltas voltando + sai pelo mesmo lado</text>
        </g>
      )}

      {kind === 'alberto-4' && (
        <g>
          <line x1="28" y1="70" x2="148" y2="70" stroke="#1A73E8" strokeWidth="4.6" />
          <rect x="142" y="61" width="44" height="18" rx="6" fill="#188038" />
          <line x1="186" y1="70" x2="294" y2="70" stroke="#C5221F" strokeWidth="2.8" />
          <text x="76" y="46" fontFamily="IBM Plex Mono" fontSize="10" fontWeight="600" fill="#188038">MOLHE BEM E ASSENTE (95%)</text>
          <text x="86" y="104" fontFamily="IBM Plex Mono" fontSize="9.5" fill="#5F6368">Rápido para fazer no barco balançando</text>
        </g>
      )}

      {kind === 'uni-1' && (
        <g>
          <circle cx="76" cy="70" r="13" fill="none" stroke="#1F1F1F" strokeWidth="4" />
          <path d="M 63 70 L 30 70 C 16 70, 16 96, 32 96" fill="none" stroke="#1F1F1F" strokeWidth="4" strokeLinecap="round" />
          <line x1="89" y1="66" x2="288" y2="66" stroke="#1A73E8" strokeWidth="3.2" />
          <line x1="89" y1="75" x2="245" y2="75" stroke="#C5221F" strokeWidth="3" />
          <text x="122" y="48" fontFamily="IBM Plex Mono" fontSize="9.5" fill="#1A73E8">Linha principal + ponta paralelas</text>
        </g>
      )}

      {kind === 'uni-2' && (
        <g>
          <circle cx="72" cy="70" r="12" fill="none" stroke="#1F1F1F" strokeWidth="3.8" />
          <line x1="84" y1="66" x2="292" y2="66" stroke="#1A73E8" strokeWidth="3.2" />
          <path d="M 84 74 L 220 74 C 242 74, 242 108, 212 108 L 128 108 C 110 108, 110 74, 130 74" fill="none" stroke="#C5221F" strokeWidth="3" />
          <text x="128" y="48" fontFamily="IBM Plex Mono" fontSize="9.5" fill="#C5221F">Alça lateral aberta</text>
        </g>
      )}

      {kind === 'uni-3' && (
        <g>
          <circle cx="72" cy="70" r="12" fill="none" stroke="#1F1F1F" strokeWidth="3.8" />
          <line x1="84" y1="68" x2="292" y2="68" stroke="#1A73E8" strokeWidth="3.2" />
          <path d="M 118 72 C 118 106, 224 106, 224 72" fill="none" stroke="#C5221F" strokeWidth="2.8" />
          {[142, 154, 166, 178, 190].map((x) => (
            <path key={x} d={`M ${x} 60 L ${x + 5} 78`} stroke="#188038" strokeWidth="3" strokeLinecap="round" />
          ))}
          <text x="110" y="46" fontFamily="IBM Plex Mono" fontSize="9.5" fill="#188038">5 a 6 voltas por dentro da alça</text>
        </g>
      )}

      {kind === 'uni-4' && (
        <g>
          <circle cx="88" cy="70" r="12" fill="none" stroke="#1F1F1F" strokeWidth="4" />
          <path d="M 76 70 L 38 70 C 24 70, 24 96, 40 96" fill="none" stroke="#1F1F1F" strokeWidth="4" strokeLinecap="round" />
          <rect x="100" y="62" width="32" height="16" rx="5" fill="#188038" />
          <line x1="132" y1="70" x2="292" y2="70" stroke="#1A73E8" strokeWidth="3.4" />
          <path d="M 185 95 L 138 95" stroke="#C5221F" strokeWidth="2" />
          <polygon points="133,95 142,91 142,99" fill="#C5221F" />
          <text x="148" y="48" fontFamily="IBM Plex Mono" fontSize="9.5" fontWeight="600" fill="#188038">DESLIZE ATÉ O OLHO (90%)</text>
        </g>
      )}
    </svg>
  );
}

export function KnotTrainerLab() {
  const [activeKnotId, setActiveKnotId] = useState<string>(KNOT_GUIDES[0].id);
  const [stepIdx, setStepIdx] = useState<number>(0);

  const activeKnot = KNOT_GUIDES.find((k) => k.id === activeKnotId) ?? KNOT_GUIDES[0];
  const currentStep = activeKnot.steps[stepIdx] ?? activeKnot.steps[0];

  const handleSelectKnot = (id: string) => {
    setActiveKnotId(id);
    setStepIdx(0);
  };

  return (
    <section className="mooc-card p-5 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#E8EAED]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-[#188038]">
            Treinador Prático Passo a Passo
          </p>
          <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] mt-1 tracking-tight">
            Como Atar os 4 Nós Essenciais da Pesca
          </h3>
          <p className="text-sm text-[#5F6368] mt-1 leading-[1.5]">
            Escolha um nó abaixo e avance passo a passo com a linha na mão antes de ir para a água.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#188038] bg-[#E6F4EA] px-3 py-1 rounded-full">
          <Droplets className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Sempre umedeça antes de apertar</span>
        </span>
      </div>

      {/* Subtle rounded pill selector */}
      <div className="flex flex-wrap gap-2">
        {KNOT_GUIDES.map((knot) => {
          const active = knot.id === activeKnot.id;
          return (
            <button
              key={knot.id}
              type="button"
              onClick={() => handleSelectKnot(knot.id)}
              aria-pressed={active}
              className={`px-3.5 py-2 rounded-xl text-left border transition-colors ${
                active
                  ? 'bg-[#E8F0FE] text-[#174EA6] border-[#1A73E8]'
                  : 'bg-white text-[#3C4043] border-[#DADCE0] hover:border-[#1A73E8]'
              }`}
            >
              <span className="block text-xs sm:text-sm font-semibold">{knot.name}</span>
              <span className={`block font-mono text-[11px] mt-0.5 ${active ? 'text-[#1A73E8]' : 'text-[#5F6368]'}`}>
                {knot.retention} · {knot.difficulty}
              </span>
            </button>
          );
        })}
      </div>

      {/* Stepper stage */}
      <div className="border border-[#E8EAED] rounded-xl bg-[#F8F9FA] overflow-hidden">
        <div className="grid grid-cols-4 border-b border-[#E8EAED] bg-white">
          {activeKnot.steps.map((step, idx) => {
            const isCurrent = idx === stepIdx;
            const isPast = idx < stepIdx;
            return (
              <button
                key={step.stepNumber}
                type="button"
                onClick={() => setStepIdx(idx)}
                aria-current={isCurrent ? 'step' : undefined}
                className={`py-2.5 px-2 text-xs font-medium border-r last:border-r-0 border-[#E8EAED] transition-colors flex items-center justify-center gap-1.5 ${
                  isCurrent
                    ? 'bg-[#1A73E8] text-white'
                    : isPast
                      ? 'bg-[#E6F4EA] text-[#188038]'
                      : 'bg-white text-[#5F6368] hover:bg-[#F8F9FA]'
                }`}
              >
                {isPast && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                <span>Passo {step.stepNumber}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 p-4 sm:p-6 items-center">
          <div className="md:col-span-6 bg-white border border-[#E8EAED] rounded-xl p-3">
            <KnotStepIllustration kind={currentStep.svgKind} />
          </div>

          <div className="md:col-span-6 space-y-3.5">
            <div className="space-y-1">
              <p className="font-mono text-xs text-[#1A73E8] font-medium">
                {activeKnot.name} · Passo {currentStep.stepNumber} de {activeKnot.steps.length} · {activeKnot.useCase}
              </p>
              <h4 className="text-lg sm:text-xl font-semibold text-[#1F1F1F]">
                {currentStep.title}
              </h4>
            </div>

            <p className="text-sm text-[#3C4043] leading-[1.54]">{currentStep.instruction}</p>

            <div className="p-3.5 bg-white border border-[#E8EAED] rounded-xl text-xs text-[#3C4043] leading-[1.52]">
              <strong className="text-[#1F1F1F]">Dica prática:</strong> {activeKnot.proTip}
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <button
                type="button"
                disabled={stepIdx === 0}
                onClick={() => setStepIdx((prev) => Math.max(0, prev - 1))}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border border-[#DADCE0] bg-white text-[#3C4043] hover:bg-[#F1F3F4] disabled:opacity-40 transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Anterior</span>
              </button>

              <button
                type="button"
                onClick={() => setStepIdx((prev) => (prev + 1) % activeKnot.steps.length)}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium bg-[#1A73E8] text-white hover:bg-[#1557B0] transition-colors"
              >
                <span>
                  {stepIdx === activeKnot.steps.length - 1 ? 'Reiniciar passos' : 'Próximo passo'}
                </span>
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
