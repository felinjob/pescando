import { useId } from 'react';
import { ArrowLeft, Home } from 'lucide-react';

export type WatercolorDropVariant = 'bloom-a' | 'droplets-b' | 'wash-c' | 'mist-d' | 'arcs-e';

interface WatercolorDropsProps {
  tone?: 'cerulean' | 'ochre' | 'seafoam';
  position?: 'top-right' | 'bottom-right' | 'top-left' | 'bottom-left';
  variant?: WatercolorDropVariant;
  className?: string;
}

const TONE_PALETTE = {
  cerulean: { main: '#1A5FA8', secondary: '#1F8A8C', speck: '#243442' },
  ochre: { main: '#C88A3B', secondary: '#DFA95C', speck: '#B37424' },
  seafoam: { main: '#2D7D54', secondary: '#1F8A8C', speck: '#243442' },
} as const;

const POSITION_CLASS = {
  'top-right': '-top-4 -right-4',
  'bottom-right': '-bottom-5 -right-4',
  'top-left': '-top-4 -left-4',
  'bottom-left': '-bottom-5 -left-4',
} as const;

/**
 * Five distinct organic hand-painted watercolor droplet and bloom compositions.
 * Vary `variant` and `position` across cards so no two boxes feel repetitive.
 */
export function WatercolorDrops({
  tone = 'cerulean',
  position = 'top-right',
  variant = 'bloom-a',
  className = '',
}: WatercolorDropsProps) {
  const palette = TONE_PALETTE[tone];
  const flipTransform =
    position === 'top-left'
      ? 'scale(-1, 1)'
      : position === 'bottom-left'
        ? 'scale(-1, -1)'
        : position === 'bottom-right'
          ? 'scale(1, -1)'
          : undefined;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 140"
      style={flipTransform ? { transform: flipTransform } : undefined}
      className={`pointer-events-none select-none absolute w-36 sm:w-44 h-auto ${POSITION_CLASS[position]} ${className}`}
    >
      {variant === 'bloom-a' && (
        <>
          <g opacity="0.14">
            <path
              d="M114 20 C138 14, 164 34, 158 58 C152 82, 126 96, 102 88 C78 80, 74 52, 86 34 C94 22, 104 22, 114 20 Z"
              fill={palette.main}
            />
            <path
              d="M68 64 C84 58, 104 68, 100 84 C96 100, 74 108, 60 98 C48 90, 52 70, 68 64 Z"
              fill={palette.secondary}
              opacity="0.72"
            />
          </g>
          <g fill={palette.speck} opacity="0.17">
            <circle cx="48" cy="44" r="3.4" />
            <circle cx="34" cy="56" r="1.8" />
            <circle cx="142" cy="102" r="2.8" />
            <circle cx="126" cy="114" r="1.6" />
            <circle cx="72" cy="28" r="2.1" />
          </g>
        </>
      )}

      {variant === 'droplets-b' && (
        <>
          <g opacity="0.13">
            <path
              d="M132 18 C154 24, 168 46, 156 68 C146 86, 122 76, 114 58 C108 42, 114 14, 132 18 Z"
              fill={palette.secondary}
            />
          </g>
          <g fill={palette.main} opacity="0.2">
            <ellipse cx="94" cy="42" rx="11" ry="7" transform="rotate(-24 94 42)" />
            <ellipse cx="64" cy="30" rx="5.5" ry="3.8" transform="rotate(14 64 30)" />
            <circle cx="78" cy="68" r="4.2" />
            <circle cx="52" cy="54" r="2.3" />
            <circle cx="116" cy="96" r="3.5" />
            <circle cx="148" cy="92" r="2.2" />
            <circle cx="96" cy="108" r="1.7" />
            <circle cx="38" cy="40" r="1.5" />
          </g>
        </>
      )}

      {variant === 'wash-c' && (
        <>
          <g opacity="0.13">
            <path
              d="M52 14 C86 6, 148 16, 166 42 C176 58, 158 78, 128 74 C96 70, 82 50, 56 44 C36 40, 32 18, 52 14 Z"
              fill={palette.main}
            />
            <path
              d="M108 58 C134 54, 164 68, 158 94 C152 114, 124 118, 104 104 C88 92, 88 62, 108 58 Z"
              fill={palette.secondary}
              opacity="0.7"
            />
          </g>
          <g fill={palette.speck} opacity="0.15">
            <ellipse cx="42" cy="62" rx="6" ry="3" transform="rotate(-12 42 62)" />
            <circle cx="76" cy="86" r="2.4" />
            <circle cx="136" cy="122" r="2.2" />
          </g>
        </>
      )}

      {variant === 'mist-d' && (
        <>
          <g opacity="0.12">
            <circle cx="136" cy="46" r="34" fill={palette.main} />
            <circle cx="104" cy="78" r="24" fill={palette.secondary} />
            <circle cx="148" cy="96" r="18" fill={palette.main} opacity="0.65" />
          </g>
          <g fill={palette.speck} opacity="0.18">
            <circle cx="70" cy="48" r="3.2" />
            <circle cx="58" cy="36" r="1.6" />
            <circle cx="84" cy="24" r="2.2" />
            <circle cx="62" cy="74" r="2.6" />
            <circle cx="82" cy="106" r="3.1" />
            <circle cx="118" cy="118" r="1.9" />
            <circle cx="44" cy="62" r="1.4" />
          </g>
        </>
      )}

      {variant === 'arcs-e' && (
        <>
          <g opacity="0.13">
            <path
              d="M96 14 C128 8, 162 28, 164 62 C166 90, 144 114, 120 108 C102 102, 114 78, 102 58 C92 40, 74 20, 96 14 Z"
              fill={palette.main}
            />
          </g>
          <path
            d="M42 36 Q78 24, 106 46 T156 84"
            fill="none"
            stroke={palette.secondary}
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.16"
          />
          <g fill={palette.speck} opacity="0.18">
            <circle cx="54" cy="54" r="2.8" />
            <circle cx="74" cy="70" r="4.1" />
            <circle cx="92" cy="86" r="2.1" />
            <circle cx="138" cy="120" r="2.6" />
            <ellipse cx="66" cy="24" rx="4.5" ry="2.4" transform="rotate(20 66 24)" />
          </g>
        </>
      )}
    </svg>
  );
}

interface NobleFishStampMedallionProps {
  fishSrc: string;
  fishName: string;
  stampTitle: string;
  arenaLabel?: string;
  accentHex: string;
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
  className?: string;
}

/**
 * Authentic rubber-stamp / carimbo circular seal with curved circular typography,
 * distressed double ink ring, subtle organic rotation, and watercolor fish plate inside.
 */
export function NobleFishStampMedallion({
  fishSrc,
  fishName,
  stampTitle,
  accentHex,
  size = 'md',
  animated = false,
  className = '',
}: NobleFishStampMedallionProps) {
  const uid = useId().replace(/:/g, '');
  const sizeClass =
    size === 'lg'
      ? 'w-36 h-36 sm:w-44 sm:h-44'
      : size === 'sm'
        ? 'w-20 h-20 sm:w-24 sm:h-24'
        : 'w-28 h-28 sm:w-32 sm:h-32';

  const topArcText = `★ ${stampTitle.toUpperCase()} ★`;
  const bottomArcText = 'APRENDENDO A PESCAR · BRASIL';

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none -rotate-3 ${sizeClass} ${
        animated ? 'stamp-press-anim' : ''
      } ${className}`}
    >
      {/* Subtle circular watercolor stamp pad backing */}
      <div
        className="absolute inset-1.5 rounded-full bg-white shadow-2xs"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 50%, #FFFFFF 54%, ${accentHex}14 100%)`,
        }}
      />

      {/* Watercolor fish illustration blended like stamped pigment on cotton paper */}
      <div className="relative z-10 w-[64%] h-[44%] flex items-center justify-center">
        <img
          src={fishSrc}
          alt={fishName}
          loading="lazy"
          className="w-full h-full object-contain mix-blend-multiply drop-shadow-[0_1px_0_rgba(255,255,255,0.7)]"
        />
      </div>

      {/* Distressed double rubber-stamp SVG ring & curved circular typography */}
      <svg
        viewBox="0 0 160 160"
        className="absolute inset-0 w-full h-full z-20 pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <path id={`topArc-${uid}`} d="M 24,80 A 56,56 0 1,1 136,80" />
          <path id={`botArc-${uid}`} d="M 136,80 A 56,56 0 1,1 24,80" />
          <filter id={`inkRough-${uid}`} x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="2" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.2" />
          </filter>
        </defs>

        <g filter={`url(#inkRough-${uid})`} opacity="0.88">
          {/* Outer rubber stamp border */}
          <circle
            cx="80"
            cy="80"
            r="74"
            fill="none"
            stroke={accentHex}
            strokeWidth="3"
            strokeDasharray="18 2 42 1.5 28 2 35 1.5"
          />
          {/* Inner notched stamp border */}
          <circle
            cx="80"
            cy="80"
            r="68"
            fill="none"
            stroke={accentHex}
            strokeWidth="1.1"
            strokeDasharray="3 2.5"
            opacity="0.75"
          />
          {/* Inner core ring framing the watercolor fish */}
          <circle
            cx="80"
            cy="80"
            r="46"
            fill="none"
            stroke={accentHex}
            strokeWidth="1.2"
            opacity="0.62"
          />

          {/* Curved stamp inscription along top & bottom */}
          <text
            fill={accentHex}
            fontSize="8.8"
            fontWeight="700"
            letterSpacing="1.35"
            fontFamily="IBM Plex Mono, monospace"
          >
            <textPath href={`#topArc-${uid}`} startOffset="50%" textAnchor="middle">
              {topArcText}
            </textPath>
          </text>
          <text
            fill={accentHex}
            fontSize="7.4"
            fontWeight="600"
            letterSpacing="1.2"
            fontFamily="IBM Plex Mono, monospace"
            opacity="0.85"
          >
            <textPath href={`#botArc-${uid}`} startOffset="50%" textAnchor="middle">
              {bottomArcText}
            </textPath>
          </text>

          {/* Left & right tiny stamp stars */}
          <circle cx="19" cy="80" r="2" fill={accentHex} />
          <circle cx="141" cy="80" r="2" fill={accentHex} />
        </g>
      </svg>
    </div>
  );
}

/**
 * Hand-drawn fine-ink wave hairline divider replacing harsh straight rules between sections.
 */
export function WatercolorDivider({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`w-full flex items-center justify-center py-2 ${className}`}>
      <svg viewBox="0 0 420 18" className="w-full max-w-md h-4 text-[#8BB6DC] dark:text-[#3A5A78]">
        <path
          d="M4 9 Q 38 3, 72 9 T 140 9 T 210 9 T 280 9 T 348 9 T 416 9"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.55"
        />
        <circle cx="210" cy="9" r="2.2" fill="currentColor" opacity="0.75" />
        <circle cx="196" cy="9" r="1.1" fill="currentColor" opacity="0.45" />
        <circle cx="224" cy="9" r="1.1" fill="currentColor" opacity="0.45" />
      </svg>
    </div>
  );
}

interface BackToHomeBarProps {
  onBackHome: () => void;
  contextNote?: string;
}

/**
 * Consistent bottom-of-page navigation control allowing readers to return home from any page.
 */
export function BackToHomeBar({ onBackHome, contextNote }: BackToHomeBarProps) {
  return (
    <div className="no-print pt-6 mt-4 border-t border-[#E8EAED] dark:border-[#273443] flex flex-col sm:flex-row items-center justify-between gap-3">
      {contextNote ? (
        <p className="text-xs text-[#5F6368] dark:text-[#9AA7B5] text-center sm:text-left">
          {contextNote}
        </p>
      ) : (
        <span className="hidden sm:inline" />
      )}
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium border border-[#DADCE0] dark:border-[#2E3C4C] bg-white dark:bg-[#18222C] text-[#1F1F1F] dark:text-[#EAECEF] hover:border-[#1A73E8] hover:text-[#1A73E8] hover:bg-[#F8FAFD] dark:hover:bg-[#1E2B38] transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        <Home className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Voltar para a página inicial</span>
      </button>
    </div>
  );
}
