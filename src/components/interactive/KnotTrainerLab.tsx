import { useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, Droplets, RotateCcw } from 'lucide-react';

type KnotSvgKind =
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
  | 'uni-4'
  | 'rapala-1'
  | 'rapala-2'
  | 'rapala-3'
  | 'rapala-4'
  | 'bimini-1'
  | 'bimini-2'
  | 'bimini-3'
  | 'bimini-4';

interface KnotStep {
  stepNumber: number;
  title: string;
  instruction: string;
  svgKind: KnotSvgKind;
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
    useCase: 'Anzol, Snap ou Girador (Multi & Mono)',
    retention: '95–98%',
    difficulty: 'Fácil · 15 s',
    proTip:
      'Como passa dobrado pelo olho do anzol, duplica a seção resistente no ponto de atrito e trava o multifilamento liso sem escorregar.',
    steps: [
      {
        stepNumber: 1,
        title: 'Dobre 15 cm de linha e passe pelo olho',
        instruction:
          'Forme uma alça dupla de 15 cm na ponta da linha e passe a dobra fechada por dentro do olho do anzol ou girador.',
        svgKind: 'palomar-1',
      },
      {
        stepNumber: 2,
        title: 'Dê um nó simples folgado com a linha dupla',
        instruction:
          'Mantendo as duas pernas juntas, dê um nó cego simples (overhand) sem apertar, deixando o anzol pendurado livremente abaixo.',
        svgKind: 'palomar-2',
      },
      {
        stepNumber: 3,
        title: 'Passe o anzol inteiro por dentro da alça',
        instruction:
          'Abra a extremidade da alça dupla e vista o corpo inteiro do anzol por dentro dela, trazendo a alça de volta acima do olho.',
        svgKind: 'palomar-3',
      },
      {
        stepNumber: 4,
        title: 'Lubrifique e assente sem cruzar as espiras',
        instruction:
          'Umedeça bem com saliva ou água, segure o anzol firme e puxe a linha principal junto com a ponta viva até as espiras assentarem paralelas sobre o olho.',
        svgKind: 'palomar-4',
      },
    ],
  },
  {
    id: 'fg',
    name: 'Nó FG + Rizzuto',
    useCase: 'Multifilamento PE → Líder Fluorocarbono',
    retention: '~99%',
    difficulty: 'Técnico · 60 s',
    proTip:
      'Funciona pelo efeito de armadilha chinesa: quanto maior a tração, mais as espiras de PE mordem o fluorocarbono sem dobrar o líder rígido.',
    steps: [
      {
        stepNumber: 1,
        title: 'Mantenha o PE esticado sob tensão em V',
        instruction:
          'Prenda o multifilamento sob tensão constante (na vara ou entre os dedos) formando um V aberto e apoie o líder de fluorocarbono perpendicularmente por baixo.',
        svgKind: 'fg-1',
      },
      {
        stepNumber: 2,
        title: 'Trance 16 a 24 voltas alternadas (cima/baixo)',
        instruction:
          'Passe o líder alternadamente por baixo da perna esquerda e por baixo da perna direita do PE tenso (16–24 cruzamentos justos, sem encavalar).',
        svgKind: 'fg-2',
      },
      {
        stepNumber: 3,
        title: 'Trave com 2 meios-nós e tracionamento translúcido',
        instruction:
          'Prenda a trama com 2 meios-nós alternados abraçando líder + PE, lubrifique e tracione forte com luvas até a trança mudar de cor e morder a superfície do PVDF.',
        svgKind: 'fg-3',
      },
      {
        stepNumber: 4,
        title: 'Apare o líder em 2 mm e sele com Rizzuto',
        instruction:
          'Corte o toco do fluorocarbono rente e cubra o degrau com 5 voltas progressivas + acabamento Rizzuto apenas no PE, criando uma rampa cônica para micro-passadores.',
        svgKind: 'fg-4',
      },
    ],
  },
  {
    id: 'alberto',
    name: 'Nó Alberto',
    useCase: 'Emenda rápida PE → Líder no barco',
    retention: '~95%',
    difficulty: 'Rápido · 30 s',
    proTip:
      'Regra de ouro topológica: a ponta do multifilamento DEVE sair pela alça do líder exatamente pelo mesmo lado por onde entrou (entrou por baixo, sai por baixo).',
    steps: [
      {
        stepNumber: 1,
        title: 'Dobre o líder em U e entre por baixo da alça',
        instruction:
          'Faça uma curva fechada em U de 10 cm no fluorocarbono grosso e introduza a ponta do multifilamento de baixo para cima através da alça.',
        svgKind: 'alberto-1',
      },
      {
        stepNumber: 2,
        title: 'Enrole 7 espiras justas afastando-se da dobra',
        instruction:
          'Segure a curva em U firme e dê 7 voltas unidas com o multifilamento envolvendo ambas as pernas paralelas do líder.',
        svgKind: 'alberto-2',
      },
      {
        stepNumber: 3,
        title: 'Volte 7 espiras cruzadas e saia pelo mesmo lado',
        instruction:
          'Retorne dando mais 7 voltas diagonais por cima da primeira camada em direção à alça e passe a ponta de cima para baixo (mesma face de entrada!).',
        svgKind: 'alberto-3',
      },
      {
        stepNumber: 4,
        title: 'Molhe e deslize o barril até travar na curva',
        instruction:
          'Lubrifique abundantemente e puxe devagar as duas linhas principais, guiando as 14 espiras cruzadas até encostarem sem folga na curva do líder.',
        svgKind: 'alberto-4',
      },
    ],
  },
  {
    id: 'uni',
    name: 'Nó Uni (7–10 voltas)',
    useCase: 'Terminal Universal, Carretel & Uni-a-Uni',
    retention: '88–92%',
    difficulty: 'Fácil · 20 s',
    proTip:
      'No nylon ou fluorocarbono bastam 5 voltas; no multifilamento PE escorregadio, suba obrigatoriamente para 7 a 10 voltas para impedir deslizamento.',
    steps: [
      {
        stepNumber: 1,
        title: 'Passe pelo olho e alinhe 15 cm paralelos',
        instruction:
          'Passe a ponta da linha pelo olho do anzol forjado e estenda 15 cm da ponta viva correndo paralela ao eixo da linha principal.',
        svgKind: 'uni-1',
      },
      {
        stepNumber: 2,
        title: 'Forme uma alça de retorno ao lado das duas linhas',
        instruction:
          'Curvando a ponta viva de volta em direção ao anzol, crie um laço oval amplo encostado nas duas pernas paralelas.',
        svgKind: 'uni-2',
      },
      {
        stepNumber: 3,
        title: 'Envolva as duas pernas por dentro do laço',
        instruction:
          'Passe a ponta por dentro do laço envolvendo juntas a linha principal e o segmento superior (5 voltas em mono/fluoro; 7–10 voltas em PE).',
        svgKind: 'uni-3',
      },
      {
        stepNumber: 4,
        title: 'Feche o barril úmido e escorregue até o olho',
        instruction:
          'Molhe bem, puxe a ponta viva para formar o cilindro compacto de espiras e então tracione a linha principal para o nó deslizar até travar no olho.',
        svgKind: 'uni-4',
      },
    ],
  },
  {
    id: 'rapala',
    name: 'Non-Slip Loop (Rapala)',
    useCase: 'Alça Livre p/ Plugs,Zaras e Jigs Articulados',
    retention: '~90%',
    difficulty: 'Intermediário · 25 s',
    proTip:
      'Nunca ate nó cego apertado direto no pitão de um plug sem split ring: a alça rígida aberta do Kreh/Rapala libera 100% do rolling e do nado em Z.',
    steps: [
      {
        stepNumber: 1,
        title: 'Faça um nó simples frouxo e passe pelo pitão',
        instruction:
          'Dê um nó simples aberto no líder a 12 cm da ponta, passe a ponta viva pelo pitão frontal da isca artificial e retorne-a por dentro do nó simples.',
        svgKind: 'rapala-1',
      },
      {
        stepNumber: 2,
        title: 'Calibre a alça de nado e dê 4 a 5 voltas na principal',
        instruction:
          'Segure o nó simples a 1,5 cm do pitão da isca para definir o tamanho da alça livre e enrole a ponta viva 4 a 5 vezes ao redor da linha principal.',
        svgKind: 'rapala-2',
      },
      {
        stepNumber: 3,
        title: 'Retorne a ponta por dentro do primeiro nó simples',
        instruction:
          'Traga a ponta viva de volta e passe-a novamente através da janela do nó simples inicial, saindo pelo mesmo sentido da alça.',
        svgKind: 'rapala-3',
      },
      {
        stepNumber: 4,
        title: 'Lubrifique e trave o barril sem estrangular a alça',
        instruction:
          'Umedeça o fluorocarbono e puxe a linha principal e a ponta viva simultaneamente: o barril trava acima, preservando a gota livre no pitão da isca.',
        svgKind: 'rapala-4',
      },
    ],
  },
  {
    id: 'bimini',
    name: 'Bimini Twist (IGFA)',
    useCase: 'Linha Dupla Oceânica de 100% de Retenção',
    retention: '~100%',
    difficulty: 'Avançado · 90 s',
    proTip:
      'Cria a linha dupla regulamentar da IGFA (até 4,57 m até 20 lb; 9,14 m acima de 20 lb no mar) amortecendo o impacto do strike sem perder resistência.',
    steps: [
      {
        stepNumber: 1,
        title: 'Dobre a linha longa e aplique 20 a 30 torções',
        instruction:
          'Forme uma grande alça dupla presa num ponto fixo (cunho ou joelho) e gire 20 voltas (nylon) a 30 voltas (PE) mantendo tensão firme.',
        svgKind: 'bimini-1',
      },
      {
        stepNumber: 2,
        title: 'Abra os joelhos para compactar a hélice',
        instruction:
          'Afaste lateralmente as duas pernas da alça enquanto guia a ponta viva a 90°, forçando as 20–30 torções a se encostarem num cordão helicoidal denso.',
        svgKind: 'bimini-2',
      },
      {
        stepNumber: 3,
        title: 'Deixe a ponta viva revestir (roll-over) a espiral',
        instruction:
          'Alivie milimetricamente o ângulo da ponta viva para que ela caminhe sozinha de cima até a base cobrindo as torções internas com espiras justas.',
        svgKind: 'bimini-3',
      },
      {
        stepNumber: 4,
        title: 'Trave uma perna, ambas as pernas e finalize',
        instruction:
          'Dê 1 meio-nó em uma das pernas da alça para travar a espiral, seguido de uma laçada de 4 voltas (ou Rizzuto) abraçando ambas as pernas da linha dupla.',
        svgKind: 'bimini-4',
      },
    ],
  },
];

function ForgedHook({ cx = 74, cy = 74, scale = 1 }: { cx?: number; cy?: number; scale?: number }) {
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      {/* Hook Shank + Bend + Barb/Point in deep slate forged ink */}
      <path
        d="M -11 0 L -46 0 C -66 0, -68 30, -46 30 L -32 30 L -38 24"
        fill="none"
        stroke="#243442"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Forged Eye with inner metallic highlight */}
      <circle cx="0" cy="0" r="11.5" fill="#FAF7F0" stroke="#243442" strokeWidth="4.2" />
      <circle cx="0" cy="0" r="7.5" fill="none" stroke="#8DA2B5" strokeWidth="1" />
    </g>
  );
}

function PlugNose({ cx = 66, cy = 74 }: { cx?: number; cy?: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {/* Watercolor minnow head + diving lip + stainless line tie */}
      <path
        d="M -56 -22 C -26 -24, -4 -14, 2 0 C -4 14, -26 24, -56 22 Z"
        fill="#CFE4F2"
        stroke="#243442"
        strokeWidth="2.2"
      />
      <path
        d="M -10 10 L 14 28 C 16 30, 12 33, 8 30 L -18 14"
        fill="#E8EEF4"
        stroke="#243442"
        strokeWidth="1.8"
      />
      <circle cx="-24" cy="-5" r="4.5" fill="#FFFFFF" stroke="#243442" strokeWidth="1.6" />
      <circle cx="-23" cy="-5" r="2" fill="#243442" />
      {/* Stainless nose split/tie ring */}
      <circle cx="9" cy="0" r="7.5" fill="#FAF7F0" stroke="#243442" strokeWidth="3.2" />
    </g>
  );
}

function KnotStepIllustration({ kind }: { kind: KnotSvgKind }) {
  const paper = '#FAF7F0';
  const mainBlue = '#1A5FA8';
  const tagAmber = '#C57B28';
  const braidTeal = '#1F8A8C';
  const accentTerra = '#C84B31';
  const ink = '#243442';

  return (
    <svg
      viewBox="0 0 360 156"
      className="w-full h-auto max-w-[400px] mx-auto block rounded-lg"
      role="img"
      aria-label={`Ilustração topológica em aquarela do passo ${kind}`}
    >
      <defs>
        <radialGradient id="wcKnotWash" cx="50%" cy="50%" r="58%">
          <stop offset="0%" stopColor="#DCEBF7" stopOpacity="0.48" />
          <stop offset="70%" stopColor="#EDE6D6" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#FAF7F0" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Cotton paper canvas + subtle mineral watercolor bloom */}
      <rect x="0" y="0" width="360" height="156" rx="8" fill={paper} />
      <rect x="4" y="4" width="352" height="148" rx="6" fill="url(#wcKnotWash)" stroke="#E3DDD0" strokeWidth="1" />
      <line x1="16" y1="78" x2="344" y2="78" stroke="#D7D0C2" strokeWidth="0.9" strokeDasharray="3 3" />

      {/* ==================== 1. NÓ PALOMAR ==================== */}
      {kind === 'palomar-1' && (
        <g>
          <ForgedHook cx={98} cy={78} />
          {/* Main + Tag entering from right through eye and forming doubled loop on left */}
          <path d="M 314 72 L 110 72" fill="none" stroke={mainBlue} strokeWidth="3.4" strokeLinecap="round" />
          <path d="M 278 84 L 110 84" fill="none" stroke={tagAmber} strokeWidth="3.2" strokeLinecap="round" />
          {/* Halo crossing through eye */}
          <path
            d="M 110 72 L 66 72 C 44 72, 44 84, 66 84 L 110 84"
            fill="none"
            stroke={paper}
            strokeWidth="6"
          />
          <path
            d="M 112 72 L 66 72 C 44 72, 44 84, 66 84 L 112 84"
            fill="none"
            stroke={braidTeal}
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <text x="342" y="54" textAnchor="end" fontFamily="IBM Plex Mono" fontSize="9" fontWeight="600" fill={mainBlue}>
            Linha principal + ponta (15 cm)
          </text>
          <text x="18" y="42" fontFamily="IBM Plex Mono" fontSize="9" fontWeight="600" fill={braidTeal}>
            Alça dupla passada no olho
          </text>
        </g>
      )}

      {kind === 'palomar-2' && (
        <g>
          {/* Hook suspended at bottom of loose doubled overhand loop */}
          <g transform="translate(166, 114) rotate(-90)">
            <ForgedHook cx={0} cy={0} scale={0.82} />
          </g>
          {/* Loose overhand knot with doubled strand */}
          <path
            d="M 34 64 C 102 64, 116 26, 166 26 C 216 26, 224 94, 166 94 C 114 94, 120 48, 170 48 C 212 48, 228 62, 246 62"
            fill="none"
            stroke={mainBlue}
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          {/* Over-crossing halo at top right of overhand */}
          <path
            d="M 150 49 C 186 48, 214 58, 246 62"
            fill="none"
            stroke={paper}
            strokeWidth="7"
          />
          <path
            d="M 150 49 C 186 48, 214 58, 246 62"
            fill="none"
            stroke={mainBlue}
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          {/* Doubled loop emerging on the right */}
          <path
            d="M 244 58 C 276 42, 312 46, 312 64 C 312 82, 276 86, 244 66"
            fill="none"
            stroke={braidTeal}
            strokeWidth="3.6"
          />
          <text x="18" y="24" fontFamily="IBM Plex Mono" fontSize="9" fontWeight="600" fill={mainBlue}>
            Nó simples frouxo (linha dupla)
          </text>
          <text x="342" y="36" textAnchor="end" fontFamily="IBM Plex Mono" fontSize="9" fontWeight="600" fill={braidTeal}>
            Alça pronta p/ vestir
          </text>
        </g>
      )}

      {kind === 'palomar-3' && (
        <g>
          {/* Overhand collar above + open loop passing completely under hook bend */}
          <path d="M 38 48 L 146 48" stroke={mainBlue} strokeWidth="3.6" strokeLinecap="round" />
          <path d="M 192 48 L 304 48" stroke={mainBlue} strokeWidth="3.6" strokeLinecap="round" />
          <path d="M 192 56 L 278 56" stroke={tagAmber} strokeWidth="3.2" strokeLinecap="round" />
          {/* Loose overhand collar */}
          <ellipse cx="169" cy="50" rx="24" ry="11" fill={paper} stroke={mainBlue} strokeWidth="3.6" />
          {/* Hook hanging vertically in center */}
          <g transform="translate(169, 68) rotate(-90)">
            <ForgedHook cx={0} cy={0} scale={0.86} />
          </g>
          {/* Doubled loop sweeping around entire hook bend */}
          <ellipse
            cx="169"
            cy="96"
            rx="54"
            ry="34"
            fill="none"
            stroke={braidTeal}
            strokeWidth="3.4"
            strokeDasharray="6 3"
          />
          {/* Upward motion arrow */}
          <path d="M 232 114 Q 246 84 224 58" fill="none" stroke={accentTerra} strokeWidth="2.2" />
          <polygon points="221,54 222,64 231,59" fill={accentTerra} />
          <text x="180" y="143" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="9" fontWeight="600" fill={ink}>
            Passe o anzol inteiro por dentro da alça e suba até o olho
          </text>
        </g>
      )}

      {kind === 'palomar-4' && (
        <g>
          <ForgedHook cx={94} cy={78} />
          {/* Doubled collar wrapped cleanly around eye + 3 seated helical wraps (NO green rect!) */}
          <path
            d="M 84 68 C 94 62, 106 62, 112 70"
            fill="none"
            stroke={braidTeal}
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          {[108, 115, 122, 129].map((x, i) => (
            <path
              key={x}
              d={`M ${x} 66 C ${x + 4} 66, ${x + 4} 90, ${x} 90`}
              fill="none"
              stroke={i % 2 === 0 ? mainBlue : braidTeal}
              strokeWidth="4"
              strokeLinecap="round"
            />
          ))}
          {/* Main line tensioned to right + neatly trimmed 3mm tag */}
          <line x1="132" y1="76" x2="312" y2="76" stroke={mainBlue} strokeWidth="3.8" strokeLinecap="round" />
          <path d="M 130 84 L 152 102" stroke={tagAmber} strokeWidth="3" strokeLinecap="round" />
          <line x1="147" y1="93" x2="157" y2="105" stroke={accentTerra} strokeWidth="1.8" />
          <text x="234" y="54" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="9.5" fontWeight="700" fill={braidTeal}>
            Espiras úmidas paralelas (95–98%)
          </text>
          <text x="160" y="110" fontFamily="IBM Plex Mono" fontSize="9" fill={accentTerra}>
            Sobra aparada (3 mm)
          </text>
        </g>
      )}

      {/* ==================== 2. NÓ FG + RIZZUTO ==================== */}
      {kind === 'fg-1' && (
        <g>
          {/* Tensioned PE V-frame */}
          <line x1="28" y1="48" x2="310" y2="78" stroke={braidTeal} strokeWidth="2.8" />
          <line x1="28" y1="108" x2="310" y2="78" stroke={braidTeal} strokeWidth="2.8" />
          {/* Thick Fluorocarbon crossing underneath and up */}
          <path d="M 156 136 L 176 20" stroke={paper} strokeWidth="8" />
          <path d="M 156 136 L 176 20" stroke={mainBlue} strokeWidth="5.4" strokeLinecap="round" />
          {/* Over-crossing of top PE leg */}
          <line x1="145" y1="60.5" x2="190" y2="65.2" stroke={paper} strokeWidth="5.5" />
          <line x1="140" y1="60" x2="195" y2="65.8" stroke={braidTeal} strokeWidth="2.8" />
          <text x="26" y="34" fontFamily="IBM Plex Mono" fontSize="9.5" fontWeight="600" fill={braidTeal}>
            PE esticado em V sob tensão
          </text>
          <text x="186" y="34" fontFamily="IBM Plex Mono" fontSize="9.5" fontWeight="600" fill={mainBlue}>
            Líder Fluoro rígido
          </text>
        </g>
      )}

      {kind === 'fg-2' && (
        <g>
          {/* Straight rigid Fluorocarbon core */}
          <line x1="34" y1="78" x2="254" y2="78" stroke={mainBlue} strokeWidth="6" strokeLinecap="round" />
          {/* Chinese finger-trap alternating figure-8 PE wraps with crisp over/under halos */}
          {[84, 98, 112, 126, 140, 154, 168, 182, 196, 210].map((x, idx) => (
            <g key={x}>
              {idx % 2 === 0 ? (
                <>
                  <path d={`M ${x - 4} 67 C ${x + 3} 67, ${x + 5} 89, ${x + 10} 89`} fill="none" stroke={paper} strokeWidth="5" />
                  <path d={`M ${x - 4} 67 C ${x + 3} 67, ${x + 5} 89, ${x + 10} 89`} fill="none" stroke={braidTeal} strokeWidth="2.8" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <path d={`M ${x - 4} 89 C ${x + 3} 89, ${x + 5} 67, ${x + 10} 67`} fill="none" stroke={paper} strokeWidth="5" />
                  <path d={`M ${x - 4} 89 C ${x + 3} 89, ${x + 5} 67, ${x + 10} 67`} fill="none" stroke={tagAmber} strokeWidth="2.8" strokeLinecap="round" />
                </>
              )}
            </g>
          ))}
          <path d="M 218 72 L 312 52" stroke={braidTeal} strokeWidth="2.6" />
          <path d="M 218 84 L 312 104" stroke={tagAmber} strokeWidth="2.6" />
          <text x="180" y="42" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="9" fontWeight="600" fill={ink}>
            16 a 24 cruzamentos alternados sobre o líder reto
          </text>
          <text x="180" y="126" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="9" fill={mainBlue}>
            O fluorocarbono nunca dobra: zero perda estrutural
          </text>
        </g>
      )}

      {kind === 'fg-3' && (
        <g>
          {/* Fluorocarbon core */}
          <line x1="30" y1="78" x2="226" y2="78" stroke={mainBlue} strokeWidth="5.8" strokeLinecap="round" />
          {/* Compressed translucent helical wraps biting into PVDF (drawn as real tight coils!) */}
          {Array.from({ length: 15 }).map((_, idx) => {
            const x = 88 + idx * 7;
            return (
              <path
                key={x}
                d={`M ${x} 70 C ${x + 3} 70, ${x + 3} 86, ${x} 86`}
                fill="none"
                stroke={idx % 2 === 0 ? '#125B5D' : braidTeal}
                strokeWidth="3.4"
                strokeLinecap="round"
              />
            );
          })}
          {/* 2 locking half-hitches */}
          <path d="M 196 69 C 204 69, 204 87, 196 87" fill="none" stroke={tagAmber} strokeWidth="3.2" />
          <path d="M 205 69 C 213 69, 213 87, 205 87" fill="none" stroke={tagAmber} strokeWidth="3.2" />
          <line x1="212" y1="78" x2="314" y2="78" stroke={braidTeal} strokeWidth="2.8" />
          {/* Opposing pull vectors */}
          <path d="M 74 110 L 34 110" stroke={accentTerra} strokeWidth="2.2" />
          <polygon points="28,110 38,105 38,115" fill={accentTerra} />
          <path d="M 244 110 L 284 110" stroke={accentTerra} strokeWidth="2.2" />
          <polygon points="290,110 280,105 280,115" fill={accentTerra} />
          <text x="84" y="114" fontFamily="IBM Plex Mono" fontSize="9.5" fontWeight="700" fill={accentTerra}>
            Tracione até escurecer a trama
          </text>
        </g>
      )}

      {kind === 'fg-4' && (
        <g>
          {/* Fluorocarbon leader cut flush inside tapered Rizzuto cone */}
          <line x1="26" y1="78" x2="194" y2="78" stroke={mainBlue} strokeWidth="5.8" strokeLinecap="round" />
          {Array.from({ length: 14 }).map((_, idx) => {
            const x = 86 + idx * 7;
            return (
              <path
                key={x}
                d={`M ${x} 70.5 C ${x + 3} 70.5, ${x + 3} 85.5, ${x} 85.5`}
                fill="none"
                stroke={braidTeal}
                strokeWidth="3.4"
              />
            );
          })}
          {/* Tapered Rizzuto finish coils stepping smoothly down onto PE line */}
          {[186, 192, 198, 204, 210].map((x, idx) => {
            const halfH = 7 - idx * 0.9;
            return (
              <path
                key={x}
                d={`M ${x} ${78 - halfH} C ${x + 2.5} ${78 - halfH}, ${x + 2.5} ${78 + halfH}, ${x} ${78 + halfH}`}
                fill="none"
                stroke={tagAmber}
                strokeWidth="3"
                strokeLinecap="round"
              />
            );
          })}
          <line x1="214" y1="78" x2="316" y2="78" stroke={braidTeal} strokeWidth="2.8" />
          <text x="180" y="46" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="9" fontWeight="700" fill={braidTeal}>
            Perfil cônico ultra-fino (~99%): zero choque nos passadores
          </text>
          <text x="180" y="116" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="9" fill={tagAmber}>
            Acabamento Rizzuto cobrindo o toco do líder
          </text>
        </g>
      )}

      {/* ==================== 3. NÓ ALBERTO ==================== */}
      {kind === 'alberto-1' && (
        <g>
          {/* Thick Fluorocarbon U-bend */}
          <path
            d="M 34 62 L 194 62 C 222 62, 222 94, 194 94 L 84 94"
            fill="none"
            stroke={mainBlue}
            strokeWidth="5"
            strokeLinecap="round"
          />
          {/* PE line entering from BELOW up through the U-bend */}
          <path d="M 306 106 L 204 86" fill="none" stroke={braidTeal} strokeWidth="2.8" />
          <path d="M 204 86 L 166 36" fill="none" stroke={paper} strokeWidth="6" />
          <path d="M 204 86 L 166 36" fill="none" stroke={braidTeal} strokeWidth="2.8" strokeLinecap="round" />
          <polygon points="164,33 166,43 174,38" fill={braidTeal} />
          <text x="34" y="44" fontFamily="IBM Plex Mono" fontSize="9.5" fontWeight="600" fill={mainBlue}>
            Dobra em U no Fluorocarbono
          </text>
          <text x="178" y="126" fontFamily="IBM Plex Mono" fontSize="9.5" fontWeight="600" fill={braidTeal}>
            PE entra de baixo p/ cima
          </text>
        </g>
      )}

      {kind === 'alberto-2' && (
        <g>
          <path
            d="M 34 64 L 222 64 C 244 64, 244 92, 222 92 L 68 92"
            fill="none"
            stroke={mainBlue}
            strokeWidth="4.8"
            strokeLinecap="round"
          />
          {/* 7 forward wraps away from U-bend */}
          {[198, 182, 166, 150, 134, 118, 102].map((x) => (
            <g key={x}>
              <path d={`M ${x + 6} 58 L ${x - 4} 98`} stroke={paper} strokeWidth="5" />
              <path d={`M ${x + 6} 58 L ${x - 4} 98`} stroke={braidTeal} strokeWidth="2.8" strokeLinecap="round" />
            </g>
          ))}
          <path d="M 232 78 L 310 78" stroke={braidTeal} strokeWidth="2.8" />
          <text x="64" y="40" fontFamily="IBM Plex Mono" fontSize="9.5" fontWeight="600" fill={braidTeal}>
            7 voltas subindo sobre as duas pernas do U
          </text>
        </g>
      )}

      {kind === 'alberto-3' && (
        <g>
          <path
            d="M 34 64 L 224 64 C 246 64, 246 92, 224 92 L 68 92"
            fill="none"
            stroke={mainBlue}
            strokeWidth="4.8"
            strokeLinecap="round"
          />
          {/* Base 7 wraps + 7 returning cross-wraps */}
          {[102, 118, 134, 150, 166, 182, 198].map((x) => (
            <g key={x}>
              <path d={`M ${x + 6} 58 L ${x - 4} 98`} stroke={braidTeal} strokeWidth="2.5" strokeLinecap="round" />
              <path d={`M ${x - 4} 58 L ${x + 6} 98`} stroke={tagAmber} strokeWidth="2.6" strokeLinecap="round" />
            </g>
          ))}
          {/* Exiting downward through SAME bottom side of U-bend */}
          <path d="M 232 82 L 312 72" stroke={braidTeal} strokeWidth="2.8" />
          <path d="M 206 64 L 230 78 L 288 112" fill="none" stroke={tagAmber} strokeWidth="2.8" strokeLinecap="round" />
          <text x="40" y="38" fontFamily="IBM Plex Mono" fontSize="9.5" fontWeight="700" fill={tagAmber}>
            7 voltas voltando + sai pela MESMA face da alça
          </text>
        </g>
      )}

      {kind === 'alberto-4' && (
        <g>
          {/* Seated cross-hatched barrel locked against fluorocarbon U-turn */}
          <line x1="28" y1="78" x2="146" y2="78" stroke={mainBlue} strokeWidth="5.2" strokeLinecap="round" />
          <path d="M 146 72 L 194 72 C 204 72, 204 84, 194 84 L 146 84" fill="none" stroke={mainBlue} strokeWidth="4.4" />
          {[148, 155, 162, 169, 176, 183, 190].map((x, idx) => (
            <path
              key={x}
              d={`M ${x} 67 C ${x + 3.5} 67, ${x + 3.5} 89, ${x} 89`}
              fill="none"
              stroke={idx % 2 === 0 ? braidTeal : tagAmber}
              strokeWidth="3.6"
              strokeLinecap="round"
            />
          ))}
          <line x1="202" y1="78" x2="314" y2="78" stroke={braidTeal} strokeWidth="3" />
          <text x="180" y="46" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="9.5" fontWeight="700" fill={braidTeal}>
            Barril cruzado compacto assentado (~95%)
          </text>
          <text x="180" y="116" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="9" fill={ink}>
            Ideal para líderes grossos quando o barco balança
          </text>
        </g>
      )}

      {/* ==================== 4. NÓ UNI (GRINNER) ==================== */}
      {kind === 'uni-1' && (
        <g>
          <ForgedHook cx={86} cy={78} />
          <line x1="98" y1="72" x2="312" y2="72" stroke={mainBlue} strokeWidth="3.4" strokeLinecap="round" />
          <path
            d="M 98 72 C 82 72, 82 84, 98 84 L 258 84"
            fill="none"
            stroke={tagAmber}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <text x="116" y="50" fontFamily="IBM Plex Mono" fontSize="9.5" fontWeight="600" fill={mainBlue}>
            Passe no olho + 15 cm paralelos à principal
          </text>
        </g>
      )}

      {kind === 'uni-2' && (
        <g>
          {/* Full complete ForgedHook preserved! */}
          <ForgedHook cx={84} cy={78} />
          <line x1="96" y1="70" x2="314" y2="70" stroke={mainBlue} strokeWidth="3.4" strokeLinecap="round" />
          <path
            d="M 96 70 C 82 70, 82 82, 98 82 L 236 82 C 262 82, 262 118, 232 118 L 138 118 C 114 118, 114 88, 136 88 L 164 88"
            fill="none"
            stroke={tagAmber}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <text x="122" y="48" fontFamily="IBM Plex Mono" fontSize="9.5" fontWeight="600" fill={tagAmber}>
            Laço oval aberto junto às duas linhas
          </text>
        </g>
      )}

      {kind === 'uni-3' && (
        <g>
          {/* Full complete ForgedHook preserved + coherent wraps around BOTH parallel strands! */}
          <ForgedHook cx={84} cy={78} />
          <line x1="96" y1="70" x2="314" y2="70" stroke={mainBlue} strokeWidth="3.4" strokeLinecap="round" />
          <line x1="96" y1="80" x2="246" y2="80" stroke={mainBlue} strokeWidth="3.2" strokeLinecap="round" />
          {/* Bottom arc of Uni loop */}
          <path
            d="M 246 80 C 264 80, 264 118, 236 118 L 134 118 C 114 118, 114 86, 132 76"
            fill="none"
            stroke={tagAmber}
            strokeWidth="3"
          />
          {/* 7 neat helical wraps enclosing BOTH parallel lines at y=70..80 */}
          {[136, 149, 162, 175, 188, 201, 214].map((x) => (
            <g key={x}>
              <path d={`M ${x} 63 L ${x + 6} 87`} stroke={paper} strokeWidth="5" />
              <path d={`M ${x} 63 L ${x + 6} 87`} stroke={tagAmber} strokeWidth="3" strokeLinecap="round" />
            </g>
          ))}
          <path d="M 220 87 L 236 102" stroke={tagAmber} strokeWidth="3" strokeLinecap="round" />
          <text x="108" y="44" fontFamily="IBM Plex Mono" fontSize="9.5" fontWeight="700" fill={tagAmber}>
            5 voltas (mono/fluoro) · 7 a 10 voltas (PE)
          </text>
        </g>
      )}

      {kind === 'uni-4' && (
        <g>
          <ForgedHook cx={92} cy={78} />
          {/* Tightened 7-coil barrel slid snug against hook eye (NO green rectangle!) */}
          <line x1="104" y1="78" x2="314" y2="78" stroke={mainBlue} strokeWidth="3.6" strokeLinecap="round" />
          {[106, 113, 120, 127, 134, 141, 148].map((x, idx) => (
            <path
              key={x}
              d={`M ${x} 68 C ${x + 3.2} 68, ${x + 3.2} 88, ${x} 88`}
              fill="none"
              stroke={idx % 2 === 0 ? mainBlue : tagAmber}
              strokeWidth="3.6"
              strokeLinecap="round"
            />
          ))}
          <path d="M 150 86 L 166 102" stroke={tagAmber} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M 218 104 L 168 104" stroke={braidTeal} strokeWidth="2" />
          <polygon points="162,104 171,99 171,109" fill={braidTeal} />
          <text x="220" y="48" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="9" fontWeight="700" fill={braidTeal}>
            Cilindro úmido deslizado até o olho (88–92%)
          </text>
        </g>
      )}

      {/* ==================== 5. NON-SLIP LOOP (RAPALA / KREH) ==================== */}
      {kind === 'rapala-1' && (
        <g>
          <PlugNose cx={72} cy={78} />
          {/* Main line with open overhand circle + tag routed through plug eye and back through overhand */}
          <path
            d="M 312 74 L 204 74 C 176 74, 174 44, 198 44 C 222 44, 220 82, 188 82 L 90 82 C 74 82, 74 70, 90 70 L 196 62"
            fill="none"
            stroke={mainBlue}
            strokeWidth="3.3"
            strokeLinecap="round"
          />
          <path d="M 164 64 L 216 58" stroke={tagAmber} strokeWidth="3.1" strokeLinecap="round" />
          <text x="128" y="30" fontFamily="IBM Plex Mono" fontSize="9.5" fontWeight="600" fill={mainBlue}>
            Nó simples aberto + ponta volta por dentro dele
          </text>
        </g>
      )}

      {kind === 'rapala-2' && (
        <g>
          <PlugNose cx={72} cy={78} />
          {/* Open teardrop lure loop + overhand ring + 5 wraps around standing part */}
          <path
            d="M 81 74 C 108 58, 136 62, 146 78 C 136 94, 108 98, 81 82"
            fill="none"
            stroke={mainBlue}
            strokeWidth="3.4"
          />
          <circle cx="152" cy="78" r="9" fill={paper} stroke={mainBlue} strokeWidth="3.2" />
          <line x1="161" y1="78" x2="314" y2="78" stroke={mainBlue} strokeWidth="3.4" />
          {[172, 186, 200, 214, 228].map((x) => (
            <path key={x} d={`M ${x} 68 L ${x + 7} 88`} stroke={tagAmber} strokeWidth="3.2" strokeLinecap="round" />
          ))}
          <text x="98" y="42" fontFamily="IBM Plex Mono" fontSize="9.5" fontWeight="600" fill={tagAmber}>
            4 a 5 voltas na principal mantendo alça de 1,5 cm
          </text>
        </g>
      )}

      {kind === 'rapala-3' && (
        <g>
          <PlugNose cx={72} cy={78} />
          <path
            d="M 81 74 C 108 58, 136 62, 146 78 C 136 94, 108 98, 81 82"
            fill="none"
            stroke={mainBlue}
            strokeWidth="3.4"
          />
          <circle cx="152" cy="78" r="9" fill={paper} stroke={mainBlue} strokeWidth="3.2" />
          <line x1="161" y1="78" x2="314" y2="78" stroke={mainBlue} strokeWidth="3.4" />
          {[172, 186, 200, 214, 228].map((x) => (
            <path key={x} d={`M ${x} 68 L ${x + 7} 88`} stroke={tagAmber} strokeWidth="3" strokeLinecap="round" />
          ))}
          {/* Tag returning back through initial overhand eye */}
          <path
            d="M 235 88 C 236 112, 176 112, 154 84 L 138 112"
            fill="none"
            stroke={accentTerra}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <text x="116" y="136" fontFamily="IBM Plex Mono" fontSize="9.5" fontWeight="600" fill={accentTerra}>
            Retorne a ponta pela mesma janela inicial
          </text>
        </g>
      )}

      {kind === 'rapala-4' && (
        <g>
          <PlugNose cx={74} cy={78} />
          {/* Permanent round free-swinging loop + locked coil barrel above */}
          <path
            d="M 83 74 C 114 54, 142 60, 148 78 C 142 96, 114 102, 83 82"
            fill="none"
            stroke={mainBlue}
            strokeWidth="3.6"
          />
          {[150, 157, 164, 171, 178].map((x, i) => (
            <path
              key={x}
              d={`M ${x} 69 C ${x + 3} 69, ${x + 3} 87, ${x} 87`}
              fill="none"
              stroke={i % 2 === 0 ? mainBlue : tagAmber}
              strokeWidth="3.6"
              strokeLinecap="round"
            />
          ))}
          <line x1="182" y1="78" x2="314" y2="78" stroke={mainBlue} strokeWidth="3.6" />
          <text x="208" y="42" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="9" fontWeight="700" fill={braidTeal}>
            Alça 100% livre: nado amplo em Z e rolling (~90%)
          </text>
        </g>
      )}

      {/* ==================== 6. BIMINI TWIST (IGFA) ==================== */}
      {kind === 'bimini-1' && (
        <g>
          {/* Fixed post on left + long twisted loop */}
          <circle cx="42" cy="78" r="10" fill="#E3DDD0" stroke={ink} strokeWidth="3" />
          <path d="M 42 68 C 72 52, 98 62, 118 78 C 98 94, 72 104, 42 88" fill="none" stroke={mainBlue} strokeWidth="3.2" />
          {/* 20-30 open twists */}
          {[120, 136, 152, 168, 184, 200, 216, 232].map((x, idx) => (
            <g key={x}>
              <path
                d={`M ${x} ${idx % 2 === 0 ? 70 : 86} L ${x + 16} ${idx % 2 === 0 ? 86 : 70}`}
                stroke={mainBlue}
                strokeWidth="2.8"
              />
              <path
                d={`M ${x} ${idx % 2 === 0 ? 86 : 70} L ${x + 16} ${idx % 2 === 0 ? 70 : 86}`}
                stroke={tagAmber}
                strokeWidth="2.8"
              />
            </g>
          ))}
          <line x1="248" y1="70" x2="318" y2="54" stroke={mainBlue} strokeWidth="3" />
          <line x1="248" y1="86" x2="306" y2="114" stroke={tagAmber} strokeWidth="3" />
          <text x="86" y="38" fontFamily="IBM Plex Mono" fontSize="9.5" fontWeight="600" fill={mainBlue}>
            20 voltas (mono) a 30 voltas (PE) sob tensão
          </text>
        </g>
      )}

      {kind === 'bimini-2' && (
        <g>
          {/* Knees spreading loop wide to compress twist column */}
          <path d="M 36 42 L 132 76 L 36 114" fill="none" stroke={mainBlue} strokeWidth="3.4" strokeLinecap="round" />
          <path d="M 52 54 L 52 34 M 52 102 L 52 122" stroke={accentTerra} strokeWidth="2.2" />
          {Array.from({ length: 14 }).map((_, idx) => {
            const x = 132 + idx * 7;
            return (
              <path
                key={x}
                d={`M ${x} 71 L ${x + 4} 85`}
                stroke={idx % 2 === 0 ? mainBlue : braidTeal}
                strokeWidth="3.4"
                strokeLinecap="round"
              />
            );
          })}
          <line x1="230" y1="78" x2="316" y2="78" stroke={mainBlue} strokeWidth="3.2" />
          <line x1="230" y1="78" x2="230" y2="26" stroke={tagAmber} strokeWidth="3" />
          <text x="180" y="22" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="9" fontWeight="600" fill={ink}>
            Afaste as pernas: compacte a hélice com ponta a 90°
          </text>
        </g>
      )}

      {kind === 'bimini-3' && (
        <g>
          <path d="M 36 52 L 128 76 L 36 104" fill="none" stroke={mainBlue} strokeWidth="3.4" />
          {/* Dense roll-over outer sheath wrapping back toward V-apex */}
          {Array.from({ length: 15 }).map((_, idx) => {
            const x = 128 + idx * 6.5;
            return (
              <path
                key={x}
                d={`M ${x} 69 C ${x + 3} 69, ${x + 3} 87, ${x} 87`}
                fill="none"
                stroke={tagAmber}
                strokeWidth="3.6"
              />
            );
          })}
          <line x1="226" y1="78" x2="316" y2="78" stroke={mainBlue} strokeWidth="3.2" />
          <path d="M 218 54 L 142 54" stroke={accentTerra} strokeWidth="2" />
          <polygon points="136,54 146,49 146,59" fill={accentTerra} />
          <text x="180" y="38" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="9" fontWeight="700" fill={accentTerra}>
            A ponta reveste (roll-over) a espiral até o vértice
          </text>
        </g>
      )}

      {kind === 'bimini-4' && (
        <g>
          {/* Finished IGFA Double Line + locked Bimini cylinder */}
          <path
            d="M 28 66 L 124 75 M 28 90 L 124 81"
            fill="none"
            stroke={mainBlue}
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          {/* Half-hitch lock across both legs + full Bimini barrel */}
          {[120, 126, 132].map((x) => (
            <path key={x} d={`M ${x} 68 C ${x + 3} 68, ${x + 3} 88, ${x} 88`} fill="none" stroke={braidTeal} strokeWidth="3.4" />
          ))}
          {Array.from({ length: 13 }).map((_, idx) => {
            const x = 140 + idx * 6.5;
            return (
              <path
                key={x}
                d={`M ${x} 70 C ${x + 3} 70, ${x + 3} 86, ${x} 86`}
                fill="none"
                stroke={tagAmber}
                strokeWidth="3.5"
              />
            );
          })}
          <line x1="226" y1="78" x2="316" y2="78" stroke={mainBlue} strokeWidth="3.4" />
          <text x="180" y="44" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="9.5" fontWeight="700" fill={braidTeal}>
            Linha Dupla IGFA Pronta (~100% de retenção)
          </text>
          <text x="180" y="126" textAnchor="middle" fontFamily="IBM Plex Mono" fontSize="9" fill={ink}>
            Pronta p/ engate Loop-to-Loop com Wind-On Leader
          </text>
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
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#E8EAED] dark:border-[#273443]">
        <div>
          <p className="text-xs font-semibold text-[#188038] dark:text-[#7CD9A3]">
            Treinador Topológico Passo a Passo · 6 Nós do Capítulo 4
          </p>
          <h3 className="text-xl sm:text-2xl font-semibold text-[#1F1F1F] dark:text-[#EAECEF] mt-1 tracking-tight">
            Como Atar os 6 Nós Essenciais da Pesca Esportiva
          </h3>
          <p className="text-sm text-[#5F6368] dark:text-[#A8B6C4] mt-1 leading-relaxed">
            Acompanhe o cruzamento real das pernas (linha principal em azul-cerúleo, ponta viva em âmbar e multifilamento em verde-mar) com a linha na mão.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#188038] dark:text-[#7CD9A3]">
          <Droplets className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Lubrifique sempre antes de assentar</span>
        </span>
      </div>

      {/* 6 Knot Selector Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {KNOT_GUIDES.map((knot) => {
          const active = knot.id === activeKnot.id;
          return (
            <button
              key={knot.id}
              type="button"
              onClick={() => handleSelectKnot(knot.id)}
              aria-pressed={active}
              className={`px-3.5 py-2.5 rounded-xl text-left border transition-colors ${
                active
                  ? 'bg-[#E8F0FE] dark:bg-[#1C324B] text-[#174EA6] dark:text-[#8AB4F8] border-[#1A73E8] dark:border-[#538CE6]'
                  : 'bg-white dark:bg-[#18222C] text-[#3C4043] dark:text-[#CBD5DF] border-[#DADCE0] dark:border-[#2E3C4C] hover:border-[#1A73E8]'
              }`}
            >
              <span className="block text-xs sm:text-sm font-semibold truncate">{knot.name}</span>
              <span
                className={`block font-mono text-[11px] mt-0.5 tabular-nums ${
                  active ? 'text-[#1A73E8] dark:text-[#A8CCFA]' : 'text-[#5F6368] dark:text-[#9AA7B5]'
                }`}
              >
                {knot.retention} · {knot.difficulty}
              </span>
            </button>
          );
        })}
      </div>

      {/* Stepper Stage */}
      <div className="border border-[#E8EAED] dark:border-[#273443] rounded-xl bg-[#F8F9FA] dark:bg-[#141E28] overflow-hidden">
        <div className="grid grid-cols-4 border-b border-[#E8EAED] dark:border-[#273443] bg-white dark:bg-[#18222C]">
          {activeKnot.steps.map((step, idx) => {
            const isCurrent = idx === stepIdx;
            const isPast = idx < stepIdx;
            return (
              <button
                key={step.stepNumber}
                type="button"
                onClick={() => setStepIdx(idx)}
                aria-current={isCurrent ? 'step' : undefined}
                className={`py-2.5 px-2 text-xs font-medium border-r last:border-r-0 border-[#E8EAED] dark:border-[#273443] transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap ${
                  isCurrent
                    ? 'bg-[#1A73E8] text-white'
                    : isPast
                      ? 'bg-[#E6F4EA] dark:bg-[#173326] text-[#188038] dark:text-[#7CD9A3]'
                      : 'bg-white dark:bg-[#18222C] text-[#5F6368] dark:text-[#A8B6C4] hover:bg-[#F8F9FA] dark:hover:bg-[#1F2C38]'
                }`}
              >
                {isPast && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                <span>Passo {step.stepNumber}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 p-4 sm:p-6 items-center">
          <div className="md:col-span-6 bg-[#FAF7F0] border border-[#DFD8C8] dark:border-[#2E3C4C] rounded-xl p-2.5 shadow-2xs">
            <KnotStepIllustration kind={currentStep.svgKind} />
          </div>

          <div className="md:col-span-6 space-y-3.5">
            <div className="space-y-1">
              <p className="font-mono text-xs text-[#1A73E8] dark:text-[#8AB4F8] font-medium tabular-nums">
                {activeKnot.name} · Passo {currentStep.stepNumber} de {activeKnot.steps.length} ·{' '}
                {activeKnot.useCase}
              </p>
              <h4 className="text-lg sm:text-xl font-semibold text-[#1F1F1F] dark:text-[#EAECEF]">
                {currentStep.title}
              </h4>
            </div>

            <p className="text-sm text-[#3C4043] dark:text-[#CBD5DF] leading-relaxed">
              {currentStep.instruction}
            </p>

            <div className="p-3.5 bg-white dark:bg-[#18222C] border border-[#E8EAED] dark:border-[#2B3948] rounded-xl text-xs text-[#3C4043] dark:text-[#CBD5DF] leading-relaxed">
              <strong className="text-[#1F1F1F] dark:text-[#EAECEF]">Segredo mecânico:</strong>{' '}
              {activeKnot.proTip}
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <button
                type="button"
                disabled={stepIdx === 0}
                onClick={() => setStepIdx((prev) => Math.max(0, prev - 1))}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border border-[#DADCE0] dark:border-[#2E3C4C] bg-white dark:bg-[#18222C] text-[#3C4043] dark:text-[#EAECEF] hover:bg-[#F1F3F4] dark:hover:bg-[#223040] disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
              >
                <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Anterior</span>
              </button>

              <button
                type="button"
                onClick={() => setStepIdx((prev) => (prev + 1) % activeKnot.steps.length)}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium bg-[#1A73E8] text-white hover:bg-[#1557B0] transition-colors whitespace-nowrap shrink-0"
              >
                {stepIdx === activeKnot.steps.length - 1 ? (
                  <>
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reiniciar passos</span>
                  </>
                ) : (
                  <>
                    <span>Próximo passo</span>
                    <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
