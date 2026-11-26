import fishHeadBase from '../../assets/images/art_lab_fish_head_hooks_1795689332201.jpg';

export type HookDiagramMode = 'circle' | 'offset' | 'jhook';

interface HookAnatomyDiagramProps {
  activeMode: HookDiagramMode;
  onSelectMode?: (mode: HookDiagramMode) => void;
}

/**
 * Scientifically accurate anatomical comparison of Circle Hook (Inline 0° & Offset 15°)
 * vs. Traditional J-Hook, layered precisely onto the unified watercolor & slate-ink snook head plate.
 *
 * Anatomy anchors inside each 400×300 panel (image at x=6/406, y=18, w=392, h=294):
 * - Upper jaw tip: (75, 144)
 * - Lower jaw tip: (54, 191)
 * - Maxillary jaw corner / hinge (comissura labial): (145, 196)
 * - Inner throat / pink gill-arch cutaway (right panel): (635, 165)
 */
export function HookAnatomyDiagram({ activeMode, onSelectMode }: HookAnatomyDiagramProps) {
  const leftActive = activeMode === 'circle';
  const rightActive = activeMode === 'jhook' || activeMode === 'offset';

  return (
    <div className="w-full bg-white select-none">
      <svg
        viewBox="0 0 800 328"
        className="w-full h-auto block"
        role="img"
        aria-label="Diagrama anatômico comparando Circle Hook Inline 0° engatado no canto da boca à esquerda versus Anzol J ou Offset alojado profundamente na garganta e guelras à direita"
      >
        <defs>
          <clipPath id="leftFishPanel">
            <rect x="0" y="0" width="399" height="328" />
          </clipPath>
          <clipPath id="rightFishPanel">
            <rect x="401" y="0" width="399" height="328" />
          </clipPath>
          <marker
            id="arrowEmerald"
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#2D7D54" />
          </marker>
          <marker
            id="arrowDanger"
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#C5221F" />
          </marker>
        </defs>

        <rect x="0" y="0" width="800" height="328" fill="#FFFFFF" />

        {/* ===================== LEFT PANEL: CIRCLE HOOK INLINE (0°) ===================== */}
        <g
          clipPath="url(#leftFishPanel)"
          className="cursor-pointer transition-opacity duration-200"
          opacity={leftActive ? 1 : 0.62}
          onClick={() => onSelectMode?.('circle')}
        >
          {leftActive && <rect x="0" y="0" width="399" height="328" fill="#188038" opacity="0.035" />}

          <image
            href={fishHeadBase}
            x="6"
            y="18"
            width="392"
            height="294"
            preserveAspectRatio="xMidYMid meet"
          />

          <text
            x="18"
            y="28"
            fontFamily="Inter, system-ui, sans-serif"
            fontSize="14"
            fontWeight="700"
            fill="#1F1F1F"
          >
            01 · Circle Hook Inline (0°)
          </text>
          <text
            x="18"
            y="44"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="10"
            fill="#188038"
            fontWeight="600"
          >
            CANTO DA BOCA (85%) · ZERO LESÃO VITAL
          </text>

          <circle
            cx="145"
            cy="196"
            r="16"
            fill="#2D7D54"
            fillOpacity="0.16"
            stroke="#2D7D54"
            strokeWidth="1.2"
            strokeDasharray="3 2"
          />

          <path
            d="M 196 172 Q 174 184 155 194"
            fill="none"
            stroke="#2D7D54"
            strokeWidth="1.4"
            strokeDasharray="3 3"
            markerEnd="url(#arrowEmerald)"
          />

          <line
            x1="24"
            y1="160"
            x2="112"
            y2="183"
            stroke="#1A5FA8"
            strokeWidth="2"
            strokeDasharray="5 3"
          />
          <path
            d="M 52 167 L 28 161"
            fill="none"
            stroke="#2D7D54"
            strokeWidth="1.8"
            markerEnd="url(#arrowEmerald)"
          />

          {/* TRUE CIRCLE HOOK GEOMETRY seated around maxillary jaw corner (145, 196) */}
          <g transform="translate(145, 196) rotate(-12)">
            <path
              d="M -30 -16 C -14 -16, 4 -14, 14 -6 C 24 2, 23 18, 11 23 C -2 28, -14 20, -14 8 C -14 1, -8 -2, -2 -2"
              fill="none"
              stroke="#243442"
              strokeWidth="5.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M -30 -16 C -14 -16, 4 -14, 14 -6 C 24 2, 23 18, 11 23 C -2 28, -14 20, -14 8 C -14 1, -8 -2, -2 -2"
              fill="none"
              stroke="#2D7D54"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polygon points="-2,-2 -7,-6 -5,1" fill="#243442" />
            <circle cx="-33" cy="-16" r="4" fill="#FFFFFF" stroke="#243442" strokeWidth="2.4" />
          </g>

          {/* Compact Geometric Profile Inset (bottom-left) */}
          <g transform="translate(18, 224)">
            <rect
              x="0"
              y="0"
              width="108"
              height="86"
              rx="8"
              fill="#FFFFFF"
              fillOpacity="0.96"
              stroke="#A8DAB5"
              strokeWidth="1.2"
            />
            <text
              x="8"
              y="15"
              fontFamily="IBM Plex Mono, monospace"
              fontSize="8.5"
              fontWeight="600"
              fill="#188038"
            >
              PERFIL 0° INLINE
            </text>
            <g transform="translate(52, 46)">
              <line x1="-22" y1="-22" x2="-22" y2="26" stroke="#DADCE0" strokeWidth="1" strokeDasharray="2 2" />
              <circle cx="-22" cy="-20" r="3.5" fill="none" stroke="#1F1F1F" strokeWidth="2.2" />
              <path
                d="M -22 -16 C -22 4, -22 22, -4 24 C 14 26, 24 12, 22 -4 C 20 -16, 8 -14, 1 -8"
                fill="none"
                stroke="#1F1F1F"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <polygon points="-1,-7 6,-11 4,-4" fill="#188038" />
              <text
                x="18"
                y="-15"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="8"
                fontWeight="700"
                fill="#188038"
              >
                90°
              </text>
            </g>
            <text x="8" y="78" fontFamily="Inter, sans-serif" fontSize="8.5" fill="#5F6368">
              Ponta virada p/ haste
            </text>
          </g>

          <line x1="167" y1="205" x2="212" y2="274" stroke="#2D7D54" strokeWidth="1.2" />
          <circle cx="167" cy="205" r="2.5" fill="#2D7D54" />
          <text
            x="218"
            y="272"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9.5"
            fontWeight="600"
            fill="#243442"
          >
            COMISSURA LABIAL
          </text>
          <text x="218" y="285" fontFamily="Inter, sans-serif" fontSize="9.5" fill="#5F6368">
            Pivota na dobra da boca
          </text>
        </g>

        <line x1="400" y1="14" x2="400" y2="314" stroke="#E8EAED" strokeWidth="1.5" />

        {/* ===================== RIGHT PANEL: ANZOL J / OFFSET 15° ===================== */}
        <g
          clipPath="url(#rightFishPanel)"
          className="cursor-pointer transition-opacity duration-200"
          opacity={rightActive ? 1 : 0.62}
          onClick={() => onSelectMode?.(activeMode === 'offset' ? 'offset' : 'jhook')}
        >
          {rightActive && <rect x="401" y="0" width="399" height="328" fill="#C5221F" opacity="0.035" />}

          <image
            href={fishHeadBase}
            x="406"
            y="18"
            width="392"
            height="294"
            preserveAspectRatio="xMidYMid meet"
          />

          <text
            x="418"
            y="28"
            fontFamily="Inter, system-ui, sans-serif"
            fontSize="14"
            fontWeight="700"
            fill="#C5221F"
          >
            {activeMode === 'offset'
              ? '02 · Circle Offset (15° torcido)'
              : '03 · Anzol J Tradicional'}
          </text>
          <text
            x="418"
            y="44"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="10"
            fill="#C5221F"
            fontWeight="600"
          >
            GARGANTA / GUELRAS (44%) · ALTO SANGRAMENTO
          </text>

          <ellipse
            cx="635"
            cy="165"
            rx="28"
            ry="24"
            fill="#C5221F"
            fillOpacity="0.16"
            stroke="#C5221F"
            strokeWidth="1.3"
            strokeDasharray="3 2"
          />

          <path
            d="M 436 168 L 542 183 Q 584 185 612 169"
            fill="none"
            stroke="#C5221F"
            strokeWidth="2"
            strokeDasharray="5 3"
          />

          {/* TRUE CLASSIC J-HOOK lodged deep inside throat / esophagus / gill-arch cavity */}
          <g transform="translate(633, 166) rotate(-14)">
            <path
              d="M -22 2 L 16 2 C 26 2, 27 -16, 15 -17 L 0 -17"
              fill="none"
              stroke="#243442"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M -22 2 L 16 2 C 26 2, 27 -16, 15 -17 L 0 -17"
              fill="none"
              stroke="#C5221F"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polygon points="-4,-17 5,-21 4,-13" fill="#243442" />
            <circle cx="-25" cy="2" r="3.6" fill="#FFFFFF" stroke="#243442" strokeWidth="2.2" />
          </g>

          {/* Compact Geometric Profile Inset (bottom-left of right panel) */}
          <g transform="translate(418, 224)">
            <rect
              x="0"
              y="0"
              width="114"
              height="86"
              rx="8"
              fill="#FFFFFF"
              fillOpacity="0.96"
              stroke="#F6AEA9"
              strokeWidth="1.2"
            />
            <text
              x="8"
              y="15"
              fontFamily="IBM Plex Mono, monospace"
              fontSize="8.5"
              fontWeight="600"
              fill="#C5221F"
            >
              {activeMode === 'offset' ? 'TORÇÃO 15° OFFSET' : 'PERFIL ANZOL J'}
            </text>

            {activeMode === 'offset' ? (
              <g transform="translate(56, 46)">
                <line x1="-26" y1="0" x2="26" y2="0" stroke="#DADCE0" strokeWidth="1" strokeDasharray="2 2" />
                <path
                  d="M -22 0 L 14 0 C 22 0, 22 10, 10 14 L -2 17"
                  fill="none"
                  stroke="#C5221F"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <polygon points="-6,18 3,13 4,20" fill="#1F1F1F" />
                <text
                  x="6"
                  y="-6"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="8.5"
                  fontWeight="700"
                  fill="#C5221F"
                >
                  +15° fora
                </text>
              </g>
            ) : (
              <g transform="translate(56, 45)">
                <line x1="-14" y1="-22" x2="-14" y2="24" stroke="#DADCE0" strokeWidth="1" strokeDasharray="2 2" />
                <line x1="14" y1="-22" x2="14" y2="24" stroke="#C5221F" strokeWidth="0.9" strokeDasharray="2 2" opacity="0.6" />
                <circle cx="-14" cy="-19" r="3.4" fill="none" stroke="#1F1F1F" strokeWidth="2.2" />
                <path
                  d="M -14 -15 L -14 14 C -14 25, 14 25, 14 12 L 14 -6"
                  fill="none"
                  stroke="#C5221F"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <polygon points="14,-11 10,-2 18,-2" fill="#1F1F1F" />
                <text
                  x="20"
                  y="-2"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="8.5"
                  fontWeight="700"
                  fill="#C5221F"
                >
                  0°//
                </text>
              </g>
            )}

            <text x="8" y="78" fontFamily="Inter, sans-serif" fontSize="8.5" fill="#5F6368">
              {activeMode === 'offset' ? 'Ponta exposta lateral' : 'Ponta paralela à haste'}
            </text>
          </g>

          <line x1="638" y1="191" x2="638" y2="268" stroke="#C5221F" strokeWidth="1.2" />
          <circle cx="638" cy="191" r="2.5" fill="#C5221F" />
          <text
            x="556"
            y="282"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="9.5"
            fontWeight="600"
            fill="#C5221F"
          >
            ESÔFAGO E ARCOS BRANQUIAIS
          </text>
          <text x="556" y="295" fontFamily="Inter, sans-serif" fontSize="9.5" fill="#5F6368">
            Crava fundo ao puxar a linha
          </text>
        </g>
      </svg>
    </div>
  );
}
