import { useId } from 'react';
import { ArrowRight, CheckCircle2, Lock, Sparkles } from 'lucide-react';
import { COURSE_CHAPTERS } from '../data/courseContent';
import type { ChapterProgressRecord } from '../lib/courseProgress';
import { BIOME_INSIGNIAS, type BiomeInsigniaMeta } from '../lib/diplomaStamps';
import { WatercolorDrops } from './WatercolorAccents';

interface BiomePassportSectionProps {
  chaptersProgress: Record<string, ChapterProgressRecord>;
  completedCount: number;
  totalChapters: number;
  finalExamPassed: boolean;
  diplomaUnlocked: boolean;
  isAuthenticated: boolean;
  onOpenChapter: (chapterId: string) => void;
  onOpenExam: () => void;
}

const INSIGNIA_WATERCOLOR_PALETTE: Record<
  string,
  { sky: string; water: string; accent: string; ink: string }
> = {
  'cap-01': { sky: '#C2DCF2', water: '#1A5FA8', accent: '#1F8A8C', ink: '#243442' },
  'cap-02': { sky: '#C4E6E2', water: '#1F8A8C', accent: '#2D7D54', ink: '#243442' },
  'cap-03': { sky: '#F2DFC0', water: '#1A5FA8', accent: '#C88A3B', ink: '#243442' },
  'cap-04': { sky: '#DCE4F2', water: '#2A4B7C', accent: '#1F8A8C', ink: '#243442' },
  'cap-05': { sky: '#F4DFC8', water: '#B06000', accent: '#1A5FA8', ink: '#243442' },
  'cap-06': { sky: '#C8E8D6', water: '#2D7D54', accent: '#C88A3B', ink: '#243442' },
  'cap-07': { sky: '#BEDAF4', water: '#174EA6', accent: '#1F8A8C', ink: '#243442' },
  'cap-08': { sky: '#CBEAD8', water: '#188038', accent: '#1F8A8C', ink: '#243442' },
  'cap-09': { sky: '#E8DFCF', water: '#1A5FA8', accent: '#B06000', ink: '#243442' },
};

/**
 * Hand-painted watercolor medallion insignia for all 9 chapters (cap-01..cap-09)
 * with layered wet-on-wet washes, organic paper edge displacement, and fine-ink linework.
 */
function WatercolorInsigniaMedallion({
  chapterId,
  color,
  unlocked,
}: {
  chapterId: string;
  color: string;
  unlocked: boolean;
}) {
  const uid = useId().replace(/:/g, '');
  const pal = INSIGNIA_WATERCOLOR_PALETTE[chapterId] ?? INSIGNIA_WATERCOLOR_PALETTE['cap-01'];
  const ink = unlocked ? pal.ink : '#6E7A86';

  return (
    <svg
      viewBox="0 0 110 110"
      className={`w-20 h-20 sm:w-[84px] sm:h-[84px] mx-auto transition-transform duration-200 group-hover:scale-[1.04] ${
        unlocked ? '' : 'opacity-80 saturate-[0.55]'
      }`}
      aria-hidden="true"
    >
      <defs>
        <filter id={`wcEdge-${uid}`} x="-12%" y="-12%" width="124%" height="124%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.065"
            numOctaves="3"
            seed={chapterId.charCodeAt(chapterId.length - 1) * 7}
            result="turb"
          />
          <feDisplacementMap in="SourceGraphic" in2="turb" scale="3.2" />
        </filter>
        <radialGradient id={`wcSky-${uid}`} cx="36%" cy="30%" r="65%">
          <stop offset="0%" stopColor={pal.sky} stopOpacity={unlocked ? '0.92' : '0.45'} />
          <stop offset="68%" stopColor={pal.water} stopOpacity={unlocked ? '0.42' : '0.18'} />
          <stop offset="100%" stopColor={pal.accent} stopOpacity="0.06" />
        </radialGradient>
        <radialGradient id={`wcPool-${uid}`} cx="62%" cy="70%" r="55%">
          <stop offset="0%" stopColor={pal.water} stopOpacity={unlocked ? '0.58' : '0.24'} />
          <stop offset="100%" stopColor={pal.sky} stopOpacity="0" />
        </radialGradient>
        <clipPath id={`wcClip-${uid}`}>
          <circle cx="55" cy="55" r="42" />
        </clipPath>
      </defs>

      {/* Outer soft wet-on-wet watercolor halo */}
      <g filter={`url(#wcEdge-${uid})`}>
        <path
          d="M55 9 C80 7, 102 28, 100 55 C98 81, 80 102, 54 100 C27 98, 9 79, 10 54 C11 28, 30 11, 55 9 Z"
          fill={`url(#wcSky-${uid})`}
        />
        <ellipse cx="62" cy="68" rx="32" ry="24" fill={`url(#wcPool-${uid})`} />
        <ellipse
          cx="36"
          cy="34"
          rx="22"
          ry="16"
          fill={pal.accent}
          opacity={unlocked ? '0.22' : '0.08'}
        />
      </g>

      {/* Subtle watercolor flicked droplets around medallion */}
      <g fill={pal.water} opacity={unlocked ? '0.35' : '0.15'}>
        <circle cx="15" cy="24" r="2.2" />
        <circle cx="96" cy="22" r="1.8" />
        <circle cx="94" cy="90" r="2.4" />
        <circle cx="18" cy="88" r="1.6" />
      </g>

      {/* Painted watercolor miniature scene clipped inside circular badge */}
      <g clipPath={`url(#wcClip-${uid})`}>
        <path
          d="M8 62 Q32 56, 55 62 T102 60 L102 102 L8 102 Z"
          fill={pal.water}
          opacity={unlocked ? '0.28' : '0.12'}
        />

        {/* Cap 01: Olho do peixe & onda da linha lateral */}
        {chapterId === 'cap-01' && (
          <g stroke={ink} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M24 53 C38 37, 72 37, 86 53 C72 69, 38 69, 24 53 Z"
              fill="#FFFFFF"
              fillOpacity="0.82"
            />
            <circle cx="55" cy="53" r="10" fill={pal.water} fillOpacity="0.68" />
            <circle cx="55" cy="53" r="4.2" fill={ink} />
            <circle cx="52" cy="50" r="1.5" fill="#FFFFFF" stroke="none" />
            <path d="M22 75 Q39 68, 55 75 T88 75" fill="none" strokeDasharray="3 3" />
          </g>
        )}

        {/* Cap 02: Lua crescente, maré & feixe de sonar */}
        {chapterId === 'cap-02' && (
          <g stroke={ink} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M60 25 A13 13 0 1 0 74 43 A10.5 10.5 0 1 1 60 25 Z"
              fill="#FBE59E"
              fillOpacity="0.9"
            />
            <path d="M18 62 Q36 52, 55 62 T92 62" fill="none" strokeWidth="1.8" />
            <path d="M18 73 Q36 63, 55 73 T92 73" fill="none" strokeWidth="1.5" />
            <path d="M26 83 Q42 76, 58 83 T88 83" fill="none" strokeWidth="1.2" opacity="0.7" />
          </g>
        )}

        {/* Cap 03: Vara curvada & carretilha dourada */}
        {chapterId === 'cap-03' && (
          <g stroke={ink} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 76 Q44 34, 88 26" fill="none" strokeWidth="1.9" />
            <circle cx="58" cy="60" r="15.5" fill="#FCE7B2" fillOpacity="0.84" />
            <circle cx="58" cy="60" r="9" fill={pal.water} fillOpacity="0.48" />
            <circle cx="58" cy="60" r="3.4" fill="#FFFFFF" />
            <path d="M73 60 L83 52" strokeWidth="2.1" />
            <circle cx="84" cy="51" r="2.3" fill={ink} />
          </g>
        )}

        {/* Cap 04: Nó entrelaçado & líder fluorocarbono */}
        {chapterId === 'cap-04' && (
          <g stroke={ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M22 55 C34 38, 52 38, 60 55 C68 72, 82 72, 90 55"
              fill="none"
            />
            <path
              d="M22 55 C34 72, 52 72, 60 55 C68 38, 82 38, 90 55"
              fill="none"
              stroke={pal.water}
            />
            <rect
              x="47"
              y="47"
              width="16"
              height="16"
              rx="4"
              fill="#FFFFFF"
              fillOpacity="0.85"
              stroke={ink}
              strokeWidth="1.5"
            />
          </g>
        )}

        {/* Cap 05: Isca de superfície & explosão do bote */}
        {chapterId === 'cap-05' && (
          <g stroke={ink} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M28 56 C40 45, 64 45, 78 55 C64 65, 40 65, 28 56 Z"
              fill="#FCE2B6"
              fillOpacity="0.9"
            />
            <circle cx="38" cy="54" r="2" fill={ink} />
            <path d="M24 44 L18 36 M28 38 L26 29 M35 42 L37 33" stroke={pal.water} strokeWidth="1.6" />
            <path d="M78 55 L86 63 C86 68, 80 69, 78 65" fill="none" strokeWidth="1.7" />
          </g>
        )}

        {/* Cap 06: Onda de arrebentação, costão & curva de rio */}
        {chapterId === 'cap-06' && (
          <g stroke={ink} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M20 68 C28 44, 52 36, 66 48 C56 48, 48 55, 52 63 C62 66, 76 62, 90 68"
              fill="#FFFFFF"
              fillOpacity="0.78"
            />
            <path d="M20 78 Q46 70, 72 78 T92 78" fill="none" />
            <circle cx="77" cy="34" r="6" fill="#FBE5A4" fillOpacity="0.88" />
          </g>
        )}

        {/* Cap 07: Peixe-de-bico sobre esteira oceânica */}
        {chapterId === 'cap-07' && (
          <g stroke={ink} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M20 54 L40 51 C51 43, 68 44, 79 54 C68 64, 51 65, 40 57 Z"
              fill="#FFFFFF"
              fillOpacity="0.86"
            />
            <path d="M43 49 C51 32, 66 34, 70 48" fill={pal.water} fillOpacity="0.72" />
            <path d="M79 54 L89 44 M79 54 L89 64" strokeWidth="1.7" />
            <circle cx="43" cy="53" r="1.7" fill={ink} />
          </g>
        )}

        {/* Cap 08: Circle Hook Inline 0° & folha de conservação */}
        {chapterId === 'cap-08' && (
          <g stroke={ink} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path
              d="M28 68 C36 50, 56 44, 78 52 C66 68, 46 76, 28 68 Z"
              fill="#A8E2C2"
              fillOpacity="0.68"
              strokeWidth="1.2"
            />
            <circle cx="52" cy="27" r="3.6" fill="#FFFFFF" />
            <path
              d="M52 31 V63 C52 77, 73 77, 73 61 C73 50, 64 46, 59 50"
              fill="none"
              strokeWidth="2.2"
            />
          </g>
        )}

        {/* Cap 09: Âncora náutica & bandeira de soltura de boreste */}
        {chapterId === 'cap-09' && (
          <g stroke={ink} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="48" cy="30" r="4" fill="#FBE5A4" fillOpacity="0.9" />
            <path d="M48 34 V76" strokeWidth="2" />
            <path d="M37 44 H59" strokeWidth="1.9" />
            <path d="M30 60 C30 73, 39 79, 48 79 C57 79, 66 73, 66 60" fill="none" strokeWidth="2" />
            <path
              d="M62 28 H86 L80 37 L86 46 H62 Z"
              fill="#F7C97E"
              fillOpacity="0.86"
            />
          </g>
        )}
      </g>

      {/* Hand-inked watercolor stamp frame */}
      <circle
        cx="55"
        cy="55"
        r="42"
        fill="none"
        stroke={unlocked ? color : '#94A0AD'}
        strokeWidth={unlocked ? '1.8' : '1.4'}
        strokeDasharray={unlocked ? undefined : '4 4'}
        opacity={unlocked ? '0.88' : '0.65'}
      />
      <circle
        cx="55"
        cy="55"
        r="37"
        fill="none"
        stroke={unlocked ? color : '#94A0AD'}
        strokeWidth="0.9"
        opacity={unlocked ? '0.45' : '0.35'}
      />
    </svg>
  );
}

export function BiomePassportSection({
  chaptersProgress,
  completedCount,
  totalChapters,
  finalExamPassed,
  diplomaUnlocked,
  isAuthenticated,
  onOpenChapter,
  onOpenExam,
}: BiomePassportSectionProps) {
  const progressPct = totalChapters > 0 ? Math.round((completedCount / totalChapters) * 100) : 0;

  const statusHeadline = diplomaUnlocked
    ? `Passaporte completo! Todas as ${totalChapters} insígnias carimbadas e Prova Final aprovada.`
    : completedCount === totalChapters
      ? `Todas as ${totalChapters} insígnias conquistadas! Falta apenas a Prova Final (12/15) para carimbar seu Diploma.`
      : completedCount === 0
        ? 'Seu passaporte de campo está pronto. Conclua o quiz de cada capítulo (3/4) para carimbar sua primeira insígnia.'
        : `${completedCount} de ${totalChapters} insígnias carimbadas em aquarela. Continue sua travessia!`;

  return (
    <section
      aria-label="Passaporte de Insígnias em Aquarela"
      className="mooc-card overflow-hidden relative"
    >
      {/* Watercolor Top Strip */}
      <div className="relative wc-wash-summary px-5 sm:px-7 py-5 border-b border-[#DCE7F2] dark:border-[#273443] flex flex-wrap items-center justify-between gap-3">
        <WatercolorDrops tone="cerulean" position="top-right" variant="wash-c" />
        <div className="relative space-y-1">
          <p className="text-xs font-semibold text-[#174EA6] dark:text-[#8AB4F8]">
            Caderno de Campo · Passaporte de {totalChapters} Insígnias
          </p>
          <h2 className="text-base sm:text-lg font-bold text-[#1F1F1F] dark:text-[#EAECEF]">
            {statusHeadline}
          </h2>
        </div>

        <div className="relative flex items-center gap-3">
          <div className="text-right">
            <p className="font-mono text-xs font-semibold text-[#174EA6] dark:text-[#8AB4F8] tabular-nums">
              {completedCount}/{totalChapters} carimbos · {progressPct}%
            </p>
            <div className="w-32 h-1.5 rounded-full bg-white/80 dark:bg-[#243242] overflow-hidden mt-1 border border-[#C6DAF2] dark:border-[#32455A]">
              <div
                className="h-full bg-[#1A73E8] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 9 Collectible Watercolor Stamps + 10th Final Exam Gate in balanced 5-col grid */}
      <div className="p-5 sm:p-7 space-y-6 bg-white dark:bg-[#18222C]">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
          {COURSE_CHAPTERS.map((chapter) => {
            const meta: BiomeInsigniaMeta =
              BIOME_INSIGNIAS.find((m) => m.chapterId === chapter.id) ?? BIOME_INSIGNIAS[0];
            const rec = chaptersProgress[chapter.id];
            const unlocked = Boolean(rec?.completed);

            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => onOpenChapter(chapter.id)}
                className={`group relative rounded-2xl p-4 text-center border transition-all flex flex-col items-center justify-between gap-2.5 ${
                  unlocked
                    ? 'bg-[#FCFDFE] dark:bg-[#1C2834] border-[#C6DAF2] dark:border-[#355270] hover:shadow-md hover:-translate-y-0.5'
                    : 'bg-[#FAFBFD] dark:bg-[#141D26] border-dashed border-[#D5DCE3] dark:border-[#2B3948] hover:border-[#1A73E8] hover:bg-white dark:hover:bg-[#1A2530]'
                }`}
              >
                <div className="w-full flex items-center justify-between text-[10px] font-mono tabular-nums">
                  <span
                    className="font-semibold"
                    style={{ color: unlocked ? meta.accentHex : '#7B848E' }}
                  >
                    Cap. {chapter.number}
                  </span>
                  {unlocked ? (
                    <span className="inline-flex items-center gap-0.5 text-[#188038] dark:text-[#6DD58C] font-semibold">
                      <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                      <span>
                        {rec.quizCorrect}/{rec.quizTotal}
                      </span>
                    </span>
                  ) : (
                    <span className="text-[#80868B] dark:text-[#8E9BA8]">{meta.stampCode}</span>
                  )}
                </div>

                <WatercolorInsigniaMedallion
                  chapterId={chapter.id}
                  color={meta.accentHex}
                  unlocked={unlocked}
                />

                <div className="space-y-0.5">
                  <p
                    className={`text-xs sm:text-sm font-bold leading-snug ${
                      unlocked
                        ? 'text-[#1F1F1F] dark:text-[#EAECEF]'
                        : 'text-[#5F6368] dark:text-[#B0BCC8]'
                    }`}
                  >
                    {meta.insigniaTitle}
                  </p>
                  <p className="text-[11px] text-[#5F6368] dark:text-[#9AA7B5] leading-snug">
                    {meta.biomeLabel}
                  </p>
                </div>

                <span
                  className={`text-[11px] font-medium transition-colors ${
                    unlocked
                      ? 'text-[#188038] dark:text-[#6DD58C]'
                      : 'text-[#1A73E8] dark:text-[#8AB4F8] group-hover:underline'
                  }`}
                >
                  {unlocked ? 'Carimbada · Revisar' : 'Abrir capítulo'}
                </span>
              </button>
            );
          })}

          {/* 10th Card in the 5-col grid: Final Exam Gate (15 Questions, 80%) */}
          <div className="relative overflow-hidden rounded-2xl p-4 border wc-wash-curiosity flex flex-col items-center justify-between text-center gap-2.5">
            <WatercolorDrops tone="ochre" position="bottom-left" variant="mist-d" className="opacity-70" />
            <div className="relative w-full flex items-center justify-between text-[10px] font-mono tabular-nums">
              <span className="font-semibold text-[#B06000] dark:text-[#F6C86E]">Exame Final</span>
              <span className="text-[#5F6368] dark:text-[#C4CFD9]">Mín. 12/15</span>
            </div>

            <div className="relative w-20 h-20 sm:w-[84px] sm:h-[84px] rounded-full border-2 border-dashed border-[#D99B38]/65 bg-white/75 dark:bg-[#1E1C14]/75 flex items-center justify-center text-[#B06000] dark:text-[#F6C86E]">
              {finalExamPassed ? (
                <Sparkles className="w-8 h-8 text-[#188038] dark:text-[#6DD58C]" aria-hidden="true" />
              ) : (
                <Lock className="w-6 h-6" aria-hidden="true" />
              )}
            </div>

            <div className="relative space-y-0.5">
              <p className="text-xs sm:text-sm font-bold text-[#1F1F1F] dark:text-[#EAECEF] leading-snug">
                Prova Final (15 questões)
              </p>
              <p className="text-[11px] text-[#5F6368] dark:text-[#B8C2CC] leading-relaxed">
                {finalExamPassed
                  ? 'Aprovado (80%+)! Escolha qual peixe nobre estampará seu Diploma.'
                  : !isAuthenticated
                    ? 'Entre com Google para liberar os quizzes e a Prova Final.'
                    : `Complete as ${totalChapters} insígnias e atinja 80% (12/15).`}
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenExam}
              className="relative w-full inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium bg-[#1A73E8] text-white hover:bg-[#1557B0] transition-colors whitespace-nowrap"
            >
              <span>{finalExamPassed ? 'Rever Prova' : 'Fazer Prova Final'}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
