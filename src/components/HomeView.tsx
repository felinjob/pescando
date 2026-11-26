import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Fish,
  Lock,
} from 'lucide-react';
import { COURSE_CHAPTERS } from '../data/courseContent';
import speciesData from '../data/species.json';
import { useCourse } from '../context/CourseContext';
import { PWAInstallButton } from './PWAControls';
import { WatercolorDrops } from './WatercolorAccents';
import type { AppView } from './TopNav';

interface HomeViewProps {
  onOpenChapter: (chapterId: string) => void;
  onNavigate: (view: AppView) => void;
  onOpenPocketGuide: () => void;
}

/**
 * Ultra-subtle Escher-inspired interlocking fine-ink fish outline motif layered over
 * a translucent blue-to-teal watercolor wash. Keeps text area calm and legible while
 * honoring our hand-inked watercolor editorial identity.
 */
function EscherWatercolorHeroBackdrop() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
      viewBox="0 0 1280 440"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        {/* Soft wet-on-wet atmospheric watercolor pigment blooms */}
        <radialGradient id="heroWcA" cx="16%" cy="22%" r="54%">
          <stop offset="0%" stopColor="#46A6E8" stopOpacity="0.28" />
          <stop offset="65%" stopColor="#1A73B8" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#0F4C81" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="heroWcB" cx="84%" cy="76%" r="52%">
          <stop offset="0%" stopColor="#35C4A0" stopOpacity="0.32" />
          <stop offset="60%" stopColor="#168A72" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#137356" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="escherFade" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.04" />
          <stop offset="44%" stopColor="#FFFFFF" stopOpacity="0.1" />
          <stop offset="76%" stopColor="#FFFFFF" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.32" />
        </linearGradient>

        {/* Hand-inked Escher-inspired interlocking tessellated fish outline tile */}
        <pattern
          id="escherFishOutline"
          width="176"
          height="132"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-11)"
        >
          {/* Fish A swimming right-upward (delicate ink outline + fine fin lines) */}
          <g
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.05"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M 10,48 C 34,30 68,26 98,42 C 110,48 118,52 128,46 C 122,56 122,64 128,74 C 118,68 110,72 98,78 C 68,94 34,90 10,72 C 4,67 4,53 10,48 Z" />
            {/* Dorsal fin */}
            <path d="M 46,31 C 56,16 74,14 86,28 C 76,30 62,32 46,31 Z" />
            {/* Ventral fin */}
            <path d="M 54,88 C 64,100 78,101 86,90" />
            {/* Delicate gill arc & eye */}
            <path d="M 36,44 C 42,54 42,66 36,76" opacity="0.72" />
            <circle cx="24" cy="56" r="2.6" />
            {/* Fine watercolor ink hatching in tail & dorsal */}
            <path d="M 110,58 L 122,52 M 110,60 L 123,60 M 110,62 L 122,68" opacity="0.6" />
            <path d="M 56,28 L 62,20 M 65,28 L 72,19 M 74,28 L 80,22" opacity="0.55" />
          </g>

          {/* Counter-swimming interlocking Fish B (Escher negative-space echo) */}
          <g
            fill="none"
            stroke="#D9F5EE"
            strokeWidth="0.95"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.82"
          >
            <path d="M 166,102 C 142,84 108,82 80,98 C 68,104 60,108 50,102 C 56,112 56,120 50,128 C 60,122 68,124 80,130" />
            <path d="M 166,102 C 172,107 172,118 166,124 C 148,136 122,138 98,128" />
            <path d="M 140,98 C 134,108 134,118 140,126" opacity="0.7" />
            <circle cx="152" cy="110" r="2.4" />
            <path d="M 68,112 L 56,107 M 68,115 L 55,115 M 68,118 L 56,123" opacity="0.58" />
          </g>

          {/* Delicate hand-drawn water bubbles & ripples */}
          <circle cx="144" cy="34" r="3.4" fill="none" stroke="#FFFFFF" strokeWidth="0.75" opacity="0.45" />
          <circle cx="152" cy="24" r="1.8" fill="none" stroke="#FFFFFF" strokeWidth="0.75" opacity="0.38" />
        </pattern>

        <mask id="escherRightMask">
          <rect width="1280" height="440" fill="url(#escherFade)" />
        </mask>
      </defs>

      {/* Atmospheric watercolor washes */}
      <rect width="1280" height="440" fill="url(#heroWcA)" />
      <rect width="1280" height="440" fill="url(#heroWcB)" />

      {/* Subtle Escher-inspired interlocking fish outline veil, breathing gently toward the right */}
      <rect
        width="1280"
        height="440"
        fill="url(#escherFishOutline)"
        mask="url(#escherRightMask)"
      />

      {/* Delicate hand-drawn organic water contour along bottom edge (MOOC.fi aquatic nod) */}
      <path
        d="M0 392 Q 210 364 430 394 T 870 384 T 1280 396"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.2"
        opacity="0.16"
      />
      <path
        d="M0 412 Q 260 390 520 414 T 1020 402 T 1280 416"
        fill="none"
        stroke="#B8F0E2"
        strokeWidth="1"
        opacity="0.14"
      />
    </svg>
  );
}

export function HomeView({ onOpenChapter, onNavigate, onOpenPocketGuide }: HomeViewProps) {
  const { user, signInWithGoogle, chapters, summary } = useCourse();

  const nextChapter =
    COURSE_CHAPTERS.find((c) => !chapters[c.id]?.completed) ?? COURSE_CHAPTERS[0];

  return (
    <div className="bg-white dark:bg-[#111921]">
      {/* 1. Watercolor Blue-to-Teal Hero Banner with Subtle Escher Interlocking Fish Outlines */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F4C81] via-[#1568A2] to-[#137A63] text-white">
        <EscherWatercolorHeroBackdrop />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
          <div className="max-w-2xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs text-xs font-medium text-white/95">
              <span>Curso aberto e gratuito</span>
              <span aria-hidden="true">·</span>
              <span>{COURSE_CHAPTERS.length} capítulos ilustrados em aquarela</span>
            </div>

            <h1 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight leading-[1.14] text-white">
              Aprendendo a Pescar
            </h1>

            <p className="text-base sm:text-lg text-white/92 leading-relaxed max-w-xl">
              Um curso aberto para dar os primeiros passos na pesca esportiva no Brasil com história, prática e ciência: dos iate clubes e recordes mundiais aos equipamentos, nós, leitura de rios e praias, pesque-e-solte, regras IGFA e legislação atualizada.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => onOpenChapter(nextChapter.id)}
                className="hero-cta-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-white text-[#174EA6] hover:bg-[#F8F9FA] shadow-xs transition-all"
              >
                <span>
                  {summary.completedChapters > 0
                    ? `Continuar: Capítulo ${nextChapter.number}`
                    : 'Começar curso'}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('species')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium bg-white/15 hover:bg-white/25 text-white border border-white/25 transition-colors"
              >
                <Fish className="w-4 h-4" aria-hidden="true" />
                <span>Guia de Espécies ({speciesData.length})</span>
              </button>

              <button
                type="button"
                onClick={onOpenPocketGuide}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-colors"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>Guia de Bolso (1 pág.)</span>
              </button>

              <PWAInstallButton variant="hero" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Course Content Grid (MOOC.fi / Full Stack Open numbered chapters with Isometric Watercolor Dioramas) */}
      <section className="relative overflow-hidden max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
        <WatercolorDrops tone="cerulean" position="top-right" variant="arcs-e" className="opacity-70" />
        <div className="relative flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1F1F1F] dark:text-[#EAECEF]">
              Conteúdo do curso
            </h2>
            <p className="text-sm text-[#5F6368] dark:text-[#A8B5C2] leading-relaxed max-w-2xl">
              Leia todos os capítulos livremente no seu ritmo. Entre com Google para liberar os quizzes, carimbar as 7 insígnias em aquarela no seu passaporte e escolher qual peixe nobre vai carimbar o seu Diploma Oficial.
            </p>
          </div>
          {!user && (
            <button
              type="button"
              onClick={() => void signInWithGoogle()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium border border-[#DADCE0] dark:border-[#2E3C4C] bg-white dark:bg-[#18222C] text-[#1A73E8] dark:text-[#8AB4F8] hover:bg-[#E8F0FE] dark:hover:bg-[#1E334D] transition-colors shrink-0 self-start sm:self-auto"
            >
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Entrar para liberar quizzes</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {COURSE_CHAPTERS.map((chapter, idx) => {
            const record = chapters[chapter.id];
            const isPassed = Boolean(record?.completed);
            const isCapstone =
              idx === COURSE_CHAPTERS.length - 1 && COURSE_CHAPTERS.length % 3 === 1;

            return (
              <article
                key={chapter.id}
                className={`mooc-card mooc-card-interactive overflow-hidden flex flex-col ${
                  isCapstone ? 'md:col-span-2 lg:col-span-3' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => onOpenChapter(chapter.id)}
                  className={`text-left flex flex-col flex-1 group ${
                    isCapstone ? 'lg:flex-row' : ''
                  }`}
                >
                  {/* Unified Isometric Cutaway Watercolor Thumbnail */}
                  <div
                    className={`relative aspect-[16/10] w-full wc-plate-stage overflow-hidden border-b border-[#E8EAED] dark:border-[#273443] ${
                      isCapstone
                        ? 'lg:w-[360px] lg:shrink-0 lg:aspect-auto lg:min-h-[215px] lg:border-b-0 lg:border-r'
                        : ''
                    }`}
                  >
                    <img
                      src={chapter.plateImage}
                      alt={chapter.plateCaption}
                      loading="lazy"
                      className="w-full h-full object-contain bg-white p-1.5 group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <span className="light-paper-surface absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/95 border border-[#E8EAED] text-[#1F1F1F] text-xs font-semibold shadow-2xs">
                      Capítulo {chapter.number}
                    </span>
                    {isPassed && (
                      <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E6F4EA] text-[#188038] text-[11px] font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Concluído</span>
                      </span>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <h3 className="text-base sm:text-lg font-semibold text-[#1F1F1F] dark:text-[#EAECEF] group-hover:text-[#1A73E8] dark:group-hover:text-[#8AB4F8] transition-colors leading-snug">
                        {chapter.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#5F6368] dark:text-[#A8B5C2] leading-relaxed">
                        {chapter.summary}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#F1F3F4] dark:border-[#243242] flex items-center justify-between text-xs text-[#5F6368] dark:text-[#9AA7B5]">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{chapter.readingMinutes} min</span>
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-[#1A73E8] dark:text-[#8AB4F8] group-hover:translate-x-0.5 transition-transform">
                        <span>Abrir aula</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
