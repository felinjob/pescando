import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronDown,
  Fish,
  Lock,
} from 'lucide-react';
import { COURSE_CHAPTERS, COURSE_TRACKS } from '../data/courseContent';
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

const PEDAGOGICAL_LADDER = [
  {
    chapter: '1. A Máquina Biológica do Peixe',
    step: 'Modelo Mental Causal (Peixe)',
    prereq: 'Nenhum (entrada crua)',
    competence:
      'Ler sentidos (óptica O–H, linha lateral, olfato), metabolismo térmico e biologia reprodutiva',
  },
  {
    chapter: '2. A Leitura das Águas e a Eletrônica',
    step: 'Modelo Ambiental (Localização)',
    prereq: 'Cap. 1 (fisiologia e O₂)',
    competence:
      'Mapear termoclina, rios, praias, marés, ressurgência, aves, sonar CHIRP/Omni, radar e VHF',
  },
  {
    chapter: '3. Engenharia da Tralha',
    step: 'Sistema Mecânico (Alavancas e Tração)',
    prereq: 'Caps. 1–2 (força e ambiente)',
    competence:
      'Integrar ação/potência de blanks, cerâmicas Fuji, IPT/CPT e física do drag no carretel',
  },
  {
    chapter: '4. O Elo Invisível',
    step: 'Ciência de Materiais e Conexões',
    prereq: 'Caps. 1–3 (óptica e torque)',
    competence:
      'Dominar PVDF vs. PE/Gou, 4 camadas oceânicas, nós de alta tração, crimpagem e anzóis',
  },
  {
    chapter: '5. O Gatilho e a Apresentação',
    step: 'Integração Tática (Apresentação)',
    prereq: 'Caps. 1–4 (sistema pronto)',
    competence:
      'Escolher cores por profundidade, trabalhar plugs/soft rigs, arremessos técnicos e isca viva',
  },
  {
    chapter: '6. Os Grandes Palcos e Espécies do Brasil',
    step: 'Transferência Situacional (Intercalação)',
    prereq: 'Caps. 1–5 (técnica base)',
    competence:
      'Dominar praia (surfcasting), costão, pesqueiros e tática específica de 20+ ícones brasileiros',
  },
  {
    chapter: '7. A Elite Técnica (Masterclass)',
    step: 'Espiral Avançada (Alta Complexidade)',
    prereq: 'Caps. 1–6 (fundamento pleno)',
    competence:
      'Executar corrico oceânico (spread e bait-and-switch), SPJ vs. Speed Jigging, Fly e BFS',
  },
  {
    chapter: '8. Combate, Soltura e Lei (Base 2026)',
    step: 'Execução Crítica, Ética e Conformidade',
    prereq: 'Caps. 1–7 (domínio em campo)',
    competence:
      'Conduzir brigas, aplicar catch-and-release científico e cumprir Portarias 1.666/1.667 e UCs',
  },
  {
    chapter: '9. Cultura de Cais, IGFA e Manutenção',
    step: 'Maestria Institucional e Social',
    prereq: 'Caps. 1–8 (formação integral)',
    competence:
      'Atuar em iate clubes, auditar regras IGFA/bandeiras, conservar tralha e dominar o jargão',
  },
];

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

        <pattern
          id="escherFishOutline"
          width="176"
          height="132"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-11)"
        >
          <g
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.05"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M 10,48 C 34,30 68,26 98,42 C 110,48 118,52 128,46 C 122,56 122,64 128,74 C 118,68 110,72 98,78 C 68,94 34,90 10,72 C 4,67 4,53 10,48 Z" />
            <path d="M 46,31 C 56,16 74,14 86,28 C 76,30 62,32 46,31 Z" />
            <path d="M 54,88 C 64,100 78,101 86,90" />
            <path d="M 36,44 C 42,54 42,66 36,76" opacity="0.72" />
            <circle cx="24" cy="56" r="2.6" />
            <path d="M 110,58 L 122,52 M 110,60 L 123,60 M 110,62 L 122,68" opacity="0.6" />
            <path d="M 56,28 L 62,20 M 65,28 L 72,19 M 74,28 L 80,22" opacity="0.55" />
          </g>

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

          <circle cx="144" cy="34" r="3.4" fill="none" stroke="#FFFFFF" strokeWidth="0.75" opacity="0.45" />
          <circle cx="152" cy="24" r="1.8" fill="none" stroke="#FFFFFF" strokeWidth="0.75" opacity="0.38" />
        </pattern>

        <mask id="escherRightMask">
          <rect width="1280" height="440" fill="url(#escherFade)" />
        </mask>
      </defs>

      <rect width="1280" height="440" fill="url(#heroWcA)" />
      <rect width="1280" height="440" fill="url(#heroWcB)" />
      <rect
        width="1280"
        height="440"
        fill="url(#escherFishOutline)"
        mask="url(#escherRightMask)"
      />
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
  const [introExpanded, setIntroExpanded] = useState(false);

  const nextChapter =
    COURSE_CHAPTERS.find((c) => !chapters[c.id]?.completed) ?? COURSE_CHAPTERS[0];

  return (
    <div className="bg-white dark:bg-[#111921]">
      {/* 1. Watercolor Blue-to-Teal Hero Banner with Subtle Escher Interlocking Fish Outlines */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F4C81] via-[#1568A2] to-[#137A63] text-white">
        <EscherWatercolorHeroBackdrop />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
          <div className="max-w-3xl space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-white/90">
              <span>Tratado das Águas · Do Barranco ao Iate Clube</span>
              <span aria-hidden="true">·</span>
              <span>{COURSE_CHAPTERS.length} capítulos integrais em aquarela</span>
              <span aria-hidden="true">·</span>
              <span>{speciesData.length} espécies auditadas (Lei Nov/2026)</span>
            </div>

            <h1 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight leading-[1.14] text-white text-balance">
              Tratado das Águas: A Engenharia, a Biologia e a Cultura da Pesca Esportiva
            </h1>

            <p className="text-base sm:text-lg text-white/92 leading-relaxed max-w-2xl">
              Este livro unifica a escola prática das águas brasileiras — barrancos, represas, pesqueiros, manguezais, praias e costões — com o rigor técnico e institucional da pesca oceânica de iate clube, organizados em nove capítulos cumulativos.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => onOpenChapter(nextChapter.id)}
                className="hero-cta-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-white text-[#174EA6] hover:bg-[#F8F9FA] shadow-xs transition-all whitespace-nowrap shrink-0"
              >
                <span>
                  {summary.completedChapters > 0
                    ? `Continuar: Capítulo ${nextChapter.number}`
                    : 'Começar leitura'}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('apps')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium bg-white/15 hover:bg-white/25 text-white border border-white/25 transition-colors whitespace-nowrap shrink-0"
              >
                <Calculator className="w-4 h-4" aria-hidden="true" />
                <span>Apps e Simuladores (8)</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('species')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium bg-white/15 hover:bg-white/25 text-white border border-white/25 transition-colors whitespace-nowrap shrink-0"
              >
                <Fish className="w-4 h-4" aria-hidden="true" />
                <span>Guia de Espécies ({speciesData.length})</span>
              </button>

              <button
                type="button"
                onClick={onOpenPocketGuide}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-colors whitespace-nowrap shrink-0"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>Guia de Bolso (1 pág.)</span>
              </button>

              <PWAInstallButton variant="hero" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Verbatim Textbook Introduction & 4C/ID Pedagogical Architecture */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-10 sm:pt-12">
        <div className="relative overflow-hidden rounded-2xl wc-wash-summary border border-[#C6DAF2] dark:border-[#2A425C] p-5 sm:p-7 space-y-4">
          <WatercolorDrops tone="cerulean" position="top-right" variant="mist-d" />
          <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#174EA6] dark:text-[#8AB4F8]">
                Introdução do Livro Didático · Arquitetura Pedagógica 4C/ID &amp; Currículo em Espiral
              </p>
              <h2 className="font-editorial text-lg sm:text-2xl font-bold text-[#1F1F1F] dark:text-[#EAECEF]">
                A Melhor Ordem Científica Para Aprender a Pescar
              </h2>
            </div>
            <button
              type="button"
              aria-expanded={introExpanded}
              onClick={() => setIntroExpanded((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium border border-[#C2DBFA] dark:border-[#355272] bg-white dark:bg-[#18222C] text-[#174EA6] dark:text-[#8AB4F8] hover:bg-[#F8FAFD] dark:hover:bg-[#1F2E3E] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <span>{introExpanded ? 'Recolher introdução e matriz' : 'Ler introdução integral e matriz 4C/ID'}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${introExpanded ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
          </div>

          <p className="relative text-sm text-[#202124] dark:text-[#DDE4EC] leading-relaxed max-w-4xl">
            A sua estrutura não reproduz catálogos comerciais nem manuais fragmentados: ela resulta do cruzamento entre a ciência cognitiva da aprendizagem complexa e os currículos de formação pesqueira mais consolidados do mundo — o curso <em>Intro to Fishing</em> da IGFA, o exame estadual alemão <em>Fischereischein</em> (30 horas obrigatórias de aula) e a fórmula clássica da <em>In-Fisherman</em> (<span className="font-mono">F + L + P = S</span>: Peixe, Localização e Apresentação) — substituindo folclore de balcão por física, fisiologia, oceanografia, conservação baseada em evidências e o marco regulatório brasileiro vigente em novembro de 2026.
          </p>

          {introExpanded && (
            <div className="relative pt-4 border-t border-[#D4E4F7] dark:border-[#2B435D] space-y-5 text-sm text-[#202124] dark:text-[#DDE4EC] leading-relaxed">
              <div className="space-y-3 max-w-4xl">
                <p>
                  Uma investigação sobre currículos internacionais de educação pesqueira e ciência cognitiva revela um erro clássico na forma como pescadores adultos costumam estudar: começar diretamente pela engenharia de equipamentos (carbono, relações de recolhimento, nós) sem antes entender o animal e o meio em que ele vive. Pesquisas de recrutamento e retenção (R3) ligadas à Recreational Boating &amp; Fishing Foundation (RBFF) e levantamentos com novos pescadores (como o estudo de Morales et al., 2020, nos Estados Unidos) confirmam o motivo prático dessa ordem: mais de 30% dos participantes relataram &ldquo;não saber como mirar o peixe efetivamente&rdquo; — isto é, qual técnica e equipamento aplicar — como uma barreira central de continuidade, sofrendo intimidação diante da complexidade da tralha quando as peças são ensinadas fora de contexto.
                </p>
                <p>
                  Do ponto de vista da psicologia cognitiva, essa ordem encontra respaldo direto em quatro pilares empíricos. Primeiro, a Teoria da Carga Cognitiva (Sweller) e o modelo 4C/ID (<em>Four-Component Instructional Design</em>, de van Merriënboer) demonstram que a memória de trabalho humana é estreita e exige que modelos mentais causais (como a água filtra luz ou como um peixe respira) precedam o treinamento procedural de tarefas de alta interação (como casar ação de vara, linha e nó), avançando sempre de tarefas simples a complexas com andaimes (<em>scaffolding</em>) que se retiram progressivamente para evitar o Efeito de Reversão da Expertise. Segundo, o Currículo em Espiral (Bruner) recomenda revisitar conceitos-chave — como drag, óptica e biologia — em níveis crescentes de sofisticação, do barranco ao alto-mar. Terceiro, uma meta-análise de 44 comparações independentes (<span className="font-mono tabular-nums">n = 3.869</span>) demonstrou que Textos de Refutação produzem mudança conceitual duradoura com tamanho de efeito moderado (<span className="font-mono tabular-nums">g = 0,41</span> geral; <span className="font-mono tabular-nums">g = 0,45</span> em ciências; e <span className="font-mono tabular-nums">g = 0,83</span> quando combinados a recursos visuais variados). Quarto, revisões consolidadas (Dunlosky et al., 2013; Mayer, 2021) indicam que a retenção multiplica-se quando combinamos pré-treino conceitual (<span className="font-mono tabular-nums">d = 0,78</span>), integração texto-visual (<span className="font-mono tabular-nums">d = 0,85 a 1,35</span>), prática de recuperação ativa (<span className="font-mono tabular-nums">g ≈ 0,50</span>), espaçamento (<span className="font-mono tabular-nums">g = 0,74</span>), intercalação (<span className="font-mono tabular-nums">g = 0,42</span>) e interrogação elaborativa (&ldquo;por quê?&rdquo;).
                </p>
              </div>

              <div className="overflow-x-auto rounded-xl border border-[#DCE7F2] dark:border-[#2C3E50] bg-white dark:bg-[#15202B]">
                <table className="w-full text-left border-collapse text-xs sm:text-sm tabular-nums">
                  <thead>
                    <tr className="bg-[#F4F8FC] dark:bg-[#1B2A3A] border-b border-[#DCE7F2] dark:border-[#2C3E50] text-[#174EA6] dark:text-[#8AB4F8]">
                      <th className="py-2.5 px-3 font-semibold">Capítulo</th>
                      <th className="py-2.5 px-3 font-semibold">Degrau Pedagógico (4C/ID e Espiral)</th>
                      <th className="py-2.5 px-3 font-semibold">Pré-Requisito Construído</th>
                      <th className="py-2.5 px-3 font-semibold">Competência-Chave Consolidada</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EEF2F6] dark:divide-[#243444]">
                    {PEDAGOGICAL_LADDER.map((row) => (
                      <tr key={row.chapter} className="hover:bg-[#F8FAFC] dark:hover:bg-[#192634]">
                        <td className="py-2.5 px-3 font-semibold text-[#1F1F1F] dark:text-[#EAECEF]">
                          {row.chapter}
                        </td>
                        <td className="py-2.5 px-3 text-[#3C4043] dark:text-[#CBD5DF]">{row.step}</td>
                        <td className="py-2.5 px-3 font-mono text-xs text-[#5F6368] dark:text-[#A8B6C4]">
                          {row.prereq}
                        </td>
                        <td className="py-2.5 px-3 text-[#3C4043] dark:text-[#CBD5DF]">
                          {row.competence}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. Course Content Grid */}
      <section className="relative overflow-hidden max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
        <WatercolorDrops tone="cerulean" position="top-right" variant="arcs-e" className="opacity-70" />
        <div className="relative flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1F1F1F] dark:text-[#EAECEF]">
              As 4 Trilhas Progressivas ({COURSE_CHAPTERS.length} Capítulos)
            </h2>
            <p className="text-sm text-[#5F6368] dark:text-[#A8B5C2] leading-relaxed max-w-2xl">
              Leia todos os capítulos na íntegra no seu ritmo. Entre com Google para liberar os quizzes, carimbar as 9 insígnias em aquarela no seu passaporte e escolher qual peixe nobre estampará o seu Diploma Oficial.
            </p>
          </div>
          {!user && (
            <button
              type="button"
              onClick={() => void signInWithGoogle()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium border border-[#DADCE0] dark:border-[#2E3C4C] bg-white dark:bg-[#18222C] text-[#1A73E8] dark:text-[#8AB4F8] hover:bg-[#E8F0FE] dark:hover:bg-[#1E334D] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Entrar para liberar quizzes</span>
            </button>
          )}
        </div>

        <div className="space-y-10">
          {COURSE_TRACKS.map((track) => {
            const trackChapters = COURSE_CHAPTERS.filter((c) =>
              track.chapterIds.includes(c.id)
            );
            return (
              <div key={track.id} className="space-y-4">
                <div className="border-b border-[#E8EAED] dark:border-[#273443] pb-2.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-xs font-semibold text-[#1A73E8] dark:text-[#8AB4F8]">
                      {track.number}
                    </span>
                    <h3 className="font-editorial text-lg sm:text-xl font-bold text-[#1F1F1F] dark:text-[#EAECEF]">
                      {track.title}
                    </h3>
                  </div>
                  <p className="text-xs text-[#5F6368] dark:text-[#9AA7B5]">
                    {track.subtitle}
                  </p>
                </div>

                <div
                  className={`grid grid-cols-1 gap-5 ${
                    trackChapters.length === 3
                      ? 'md:grid-cols-2 lg:grid-cols-3'
                      : 'md:grid-cols-2'
                  }`}
                >
                  {trackChapters.map((chapter) => {
                    const record = chapters[chapter.id];
                    const isPassed = Boolean(record?.completed);

                    return (
                      <article
                        key={chapter.id}
                        className="mooc-card mooc-card-interactive overflow-hidden flex flex-col"
                      >
                        <button
                          type="button"
                          onClick={() => onOpenChapter(chapter.id)}
                          className="text-left flex flex-col flex-1 group"
                        >
                          <div className="relative aspect-[16/10] w-full wc-plate-stage overflow-hidden border-b border-[#E8EAED] dark:border-[#273443]">
                            <img
                              src={chapter.plateImage}
                              alt={chapter.plateCaption}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-contain bg-white p-1.5 group-hover:scale-[1.03] transition-transform duration-200"
                            />
                          </div>

                          <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                            <div className="space-y-1.5">
                              <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#5F6368] dark:text-[#9AA7B5] tabular-nums">
                                <span className="font-semibold text-[#174EA6] dark:text-[#8AB4F8]">
                                  Capítulo {chapter.number}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span>{chapter.readingMinutes} min de leitura</span>
                                {isPassed && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span className="inline-flex items-center gap-1 font-semibold text-[#188038] dark:text-[#7CD9A3]">
                                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                      <span>Concluído</span>
                                    </span>
                                  </>
                                )}
                              </div>
                              <h4 className="text-base sm:text-lg font-semibold text-[#1F1F1F] dark:text-[#EAECEF] group-hover:text-[#1A73E8] dark:group-hover:text-[#8AB4F8] transition-colors leading-snug">
                                {chapter.title}
                              </h4>
                              <p className="text-xs sm:text-sm text-[#5F6368] dark:text-[#A8B5C2] leading-relaxed">
                                {chapter.summary}
                              </p>
                            </div>

                            <div className="pt-3 border-t border-[#F1F3F4] dark:border-[#243242] flex items-center justify-between text-xs text-[#5F6368] dark:text-[#9AA7B5]">
                              <span>Texto integral + simulador</span>
                              <span className="inline-flex items-center gap-1 font-medium text-[#1A73E8] dark:text-[#8AB4F8] group-hover:translate-x-0.5 transition-transform whitespace-nowrap shrink-0">
                                <span>Abrir capítulo</span>
                                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                              </span>
                            </div>
                          </div>
                        </button>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
