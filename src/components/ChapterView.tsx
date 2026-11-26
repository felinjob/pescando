import { useEffect, useState } from 'react';
import {
  Award,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  HelpCircle,
  Info,
  Lightbulb,
  ListChecks,
  Lock,
  LogIn,
  RotateCcw,
  Scale,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { COURSE_CHAPTERS, type CourseChapter } from '../data/courseContent';
import { SPECIES_PLATES } from '../data/speciesImages';
import { useCourse } from '../context/CourseContext';
import { gradeQuiz } from '../lib/courseProgress';
import { NOBLE_FISH_STAMPS } from '../lib/diplomaStamps';
import {
  BackToHomeBar,
  NobleFishStampMedallion,
  WatercolorDivider,
  WatercolorDrops,
  type WatercolorDropVariant,
} from './WatercolorAccents';
import { EditorialChart } from './EditorialCharts';
import { RichGlossaryText } from './RichGlossaryText';
import { FishBiologyLab } from './interactive/FishBiologyLab';
import { WeatherAndWaterLab } from './interactive/WeatherAndWaterLab';
import { RodAnatomyLab } from './interactive/RodAnatomyLab';
import { LinesAndKnotsLab } from './interactive/LinesAndKnotsLab';
import { LuresAndHooksetLab } from './interactive/LuresAndHooksetLab';
import { BrazilianArenasLab } from './interactive/BrazilianArenasLab';
import { OceanTacticsLab } from './interactive/OceanTacticsLab';
import { ConservationLab } from './interactive/ConservationLab';
import { CultureIgfaAndSafetyLab } from './interactive/CultureIgfaAndSafetyLab';
import type { AppView } from './TopNav';

interface ChapterViewProps {
  chapter: CourseChapter;
  onOpenChapter: (chapterId: string) => void;
  onNavigate: (view: AppView) => void;
}

const CURIOSITY_DROP_VARIANTS: WatercolorDropVariant[] = [
  'droplets-b',
  'arcs-e',
  'mist-d',
  'wash-c',
];

export function ChapterView({ chapter, onOpenChapter, onNavigate }: ChapterViewProps) {
  const { user, signInWithGoogle, chapters, recordChapterQuiz } = useCourse();
  const savedRecord = chapters[chapter.id];

  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [studyMode, setStudyMode] = useState(false);
  const [textSize, setTextSize] = useState<'sm' | 'base' | 'lg'>('base');
  const [revealedRecall, setRevealedRecall] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setSelectedAnswers({});
    setSubmitted(false);
    setStudyMode(false);
    setRevealedRecall({});
  }, [chapter.id]);

  const chapterIndex = COURSE_CHAPTERS.findIndex((c) => c.id === chapter.id);
  const prevChapter = chapterIndex > 0 ? COURSE_CHAPTERS[chapterIndex - 1] : null;
  const nextChapter =
    chapterIndex < COURSE_CHAPTERS.length - 1 ? COURSE_CHAPTERS[chapterIndex + 1] : null;

  const allAnswered = chapter.quiz.every((q) => typeof selectedAnswers[q.id] === 'number');
  const currentResult = submitted ? gradeQuiz(chapter.quiz, selectedAnswers) : null;

  const handleSubmitQuiz = async () => {
    if (!user || !allAnswered) return;
    setSaving(true);
    try {
      const graded = gradeQuiz(chapter.quiz, selectedAnswers);
      await recordChapterQuiz(chapter.id, graded.correct, graded.total, graded.passed);
      setSubmitted(true);
    } finally {
      setSaving(false);
    }
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
    setSubmitted(false);
  };

  const proseSizeClass =
    textSize === 'lg' ? 'prose-lg' : textSize === 'sm' ? 'prose-sm' : '';

  const isLastChapter = chapter.id === 'cap-09';

  return (
    <div className="bg-white dark:bg-[#111921]">
      {/* 1. MOOC.fi Full-Width Soft Sky-Blue Chapter Header Banner with Subtle Watercolor Backdrop */}
      <header className="relative overflow-hidden bg-[#DCE9F8] dark:bg-[#162332] border-b border-[#C6DAF2] dark:border-[#24374D]">
        <img
          src={chapter.plateImage}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-[0.22] dark:opacity-[0.14] mix-blend-multiply dark:mix-blend-screen pointer-events-none select-none scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#DCE9F8]/45 via-[#DCE9F8]/70 to-[#DCE9F8]/88 dark:from-[#162332]/55 dark:via-[#162332]/75 dark:to-[#162332]/92 pointer-events-none"
        />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-11 text-center space-y-2.5">
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-[#174EA6] dark:text-[#8AB4F8]">
            <span>Capítulo {chapter.number}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              {chapter.readingMinutes} min de leitura
            </span>
            {savedRecord?.completed && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-[#188038] dark:text-[#6DD58C] font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Aprovado ({savedRecord.quizCorrect}/{savedRecord.quizTotal})
                </span>
              </>
            )}
          </div>

          <h1 className="font-editorial text-2xl sm:text-4xl font-bold text-[#1F1F1F] dark:text-[#EAECEF] tracking-tight max-w-3xl mx-auto leading-[1.2]">
            {chapter.title}
          </h1>

          <p className="text-sm sm:text-base text-[#202124] dark:text-[#CBD5DF] max-w-2xl mx-auto leading-relaxed">
            {chapter.subtitle}
          </p>
        </div>
      </header>

      {/* 2. Main MOOC.fi 2-Column Layout (Reading Column + Right Sticky "Nesta página" Outline) */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {/* Top Utility Strip: Back link + compact rounded Google M3 reading controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-6 border-b border-[#E8EAED] dark:border-[#273443]">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5F6368] dark:text-[#A8B6C4] hover:text-[#1A73E8] dark:hover:text-[#8AB4F8] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Todos os capítulos</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {/* Compact Font Size Controls */}
            <div
              className="inline-flex items-center rounded-full border border-[#DADCE0] dark:border-[#2E3C4C] bg-white dark:bg-[#18222C] p-0.5"
              role="group"
              aria-label="Tamanho da fonte"
            >
              <button
                type="button"
                onClick={() => setTextSize((prev) => (prev === 'lg' ? 'base' : 'sm'))}
                disabled={textSize === 'sm'}
                aria-label="Diminuir tamanho do texto"
                className="px-2.5 py-1 rounded-full text-[11px] font-medium text-[#3C4043] dark:text-[#D2DBE4] hover:bg-[#F1F3F4] dark:hover:bg-[#233140] disabled:opacity-40 transition-colors"
              >
                A-
              </button>
              <button
                type="button"
                onClick={() => setTextSize('base')}
                aria-label="Tamanho padrão do texto"
                className={`px-2 py-1 rounded-full text-[11px] font-medium transition-colors ${
                  textSize === 'base'
                    ? 'bg-[#E8F0FE] dark:bg-[#1C324B] text-[#174EA6] dark:text-[#8AB4F8]'
                    : 'text-[#5F6368] dark:text-[#A8B6C4]'
                }`}
              >
                A
              </button>
              <button
                type="button"
                onClick={() => setTextSize((prev) => (prev === 'sm' ? 'base' : 'lg'))}
                disabled={textSize === 'lg'}
                aria-label="Aumentar tamanho do texto"
                className="px-2.5 py-1 rounded-full text-[11px] font-medium text-[#3C4043] dark:text-[#D2DBE4] hover:bg-[#F1F3F4] dark:hover:bg-[#233140] disabled:opacity-40 transition-colors"
              >
                A+
              </button>
            </div>

            <button
              type="button"
              onClick={() => setStudyMode((prev) => !prev)}
              aria-pressed={studyMode}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                studyMode
                  ? 'bg-[#E8F0FE] dark:bg-[#1C324B] text-[#174EA6] dark:text-[#8AB4F8] border-[#AECBFA] dark:border-[#345275]'
                  : 'bg-white dark:bg-[#18222C] text-[#5F6368] dark:text-[#A8B6C4] border-[#DADCE0] dark:border-[#2E3C4C] hover:bg-[#F8F9FA] dark:hover:bg-[#223040]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{studyMode ? 'Leitura completa' : 'Modo revisão'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* LEFT / MAIN READING & INTERACTIVE COLUMN */}
          <article className="lg:col-span-9 min-w-0 space-y-10">
            {/* MOOC.fi Learning Objectives Box with subtle seafoam watercolor wash */}
            <section
              aria-labelledby="objetivos-heading"
              className="relative overflow-hidden rounded-2xl wc-wash-review border border-[#CBE3D8] dark:border-[#244339] p-5 sm:p-6 space-y-4"
            >
              <WatercolorDrops tone="seafoam" position="top-right" variant="droplets-b" />
              <div className="relative flex items-center justify-between gap-2">
                <h2
                  id="objetivos-heading"
                  className="text-sm sm:text-base font-semibold text-[#13533A] dark:text-[#7CD9A3]"
                >
                  O que você vai aprender neste capítulo
                </h2>
                <span className="text-[11px] font-medium text-[#188038] dark:text-[#6DD58C]">
                  Objetivos
                </span>
              </div>
              <div className="relative mooc-dashed-divider pt-3.5">
                <ul className="space-y-2.5">
                  {chapter.learningObjectives.map((obj) => (
                    <li
                      key={obj}
                      className="flex items-start gap-2.5 text-sm text-[#202124] dark:text-[#DDE4EC] leading-relaxed"
                    >
                      <span className="w-5 h-5 rounded-full bg-[#E6F4EA] dark:bg-[#1E3B2E] text-[#188038] dark:text-[#6DD58C] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3" aria-hidden="true" />
                      </span>
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="relative text-[11px] text-[#5F6368] dark:text-[#9AA7B5] pt-1">
                Dica de leitura: termos técnicos destacados em{' '}
                <span className="border-b border-dotted border-[#1A73E8] text-[#174EA6] dark:text-[#8AB4F8] font-medium">
                  azul pontilhado
                </span>{' '}
                abrem uma explicação rápida ao clicar ou tocar.
              </p>
            </section>

            {/* Optional Study Mode Box with cerulean watercolor wash */}
            {studyMode && (
              <section className="relative overflow-hidden rounded-2xl wc-wash-summary border border-[#C2DBFA] dark:border-[#2A4462] p-5 sm:p-6 space-y-3">
                <WatercolorDrops tone="cerulean" position="bottom-right" variant="wash-c" />
                <h2 className="relative text-sm font-semibold text-[#174EA6] dark:text-[#8AB4F8]">
                  Pontos-chave para memorizar antes do quiz
                </h2>
                <ul className="relative space-y-2.5 text-sm text-[#202124] dark:text-[#DDE4EC] leading-relaxed list-disc pl-5">
                  {chapter.studyKeyPoints.map((pt) => (
                    <li key={pt}>
                      <RichGlossaryText text={pt} maxHighlights={3} />
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Prose Sections with Elegant Standard Line Spacing + Inline Glossary Popovers + Mid-Text Watercolor Plates */}
            {!studyMode && (
              <div className="space-y-10">
                {chapter.sections.map((sec, idx) => (
                  <div key={sec.id} className="space-y-6">
                    <section
                      id={sec.id}
                      className={`editorial-prose max-w-[68ch] scroll-mt-24 ${proseSizeClass}`}
                    >
                      <h2 className="text-xl sm:text-2xl font-bold text-[#1F1F1F] dark:text-[#EAECEF] mb-3.5 leading-snug">
                        {sec.heading}
                      </h2>
                      {sec.lead && (
                        <p className="editorial-prose-ink font-medium">
                          <RichGlossaryText text={sec.lead} maxHighlights={4} />
                        </p>
                      )}
                      {sec.body.map((paragraph, pIdx) => (
                        <p key={pIdx} className="editorial-prose-ink">
                          <RichGlossaryText text={paragraph} maxHighlights={5} />
                        </p>
                      ))}

                      {sec.formula && (
                        <div className="my-5 rounded-xl bg-[#F8FAFC] dark:bg-[#162230] border border-[#DCE7F2] dark:border-[#2B3D50] px-4 py-3.5 text-center space-y-1">
                          <p className="font-mono text-sm sm:text-base font-semibold text-[#174EA6] dark:text-[#8AB4F8] tracking-wide mb-0! tabular-nums">
                            {sec.formula.latexText}
                          </p>
                          {sec.formula.caption && (
                            <p className="text-xs text-[#5F6368] dark:text-[#9AA7B5] mb-0!">
                              {sec.formula.caption}
                            </p>
                          )}
                        </div>
                      )}

                      {sec.bullets && sec.bullets.length > 0 && (
                        <ul>
                          {sec.bullets.map((b) => (
                            <li key={b.lead}>
                              <strong>{b.lead}</strong>{' '}
                              <RichGlossaryText text={b.text} maxHighlights={3} />
                            </li>
                          ))}
                        </ul>
                      )}

                      {sec.callout && (
                        <div className="mt-5 rounded-xl bg-[#F8F9FA] dark:bg-[#1B2632] border border-[#DADCE0] dark:border-[#2E3C4C] p-4 flex items-start gap-3">
                          <Info
                            className="w-4 h-4 text-[#1A73E8] dark:text-[#8AB4F8] shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <div className="text-sm text-[#3C4043] dark:text-[#D2DBE4] leading-relaxed">
                            <p className="font-semibold text-[#1F1F1F] dark:text-[#EAECEF] mb-1">
                              {sec.callout.label}
                            </p>
                            <p className="mb-0!">
                              <RichGlossaryText text={sec.callout.text} maxHighlights={3} />
                            </p>
                          </div>
                        </div>
                      )}

                      {sec.scienceCourt && (
                        <div className="mt-5 rounded-2xl wc-wash-summary border border-[#C2DBFA] dark:border-[#2B4666] p-4 sm:p-5 space-y-2">
                          <div className="flex items-center gap-2 text-xs font-semibold text-[#174EA6] dark:text-[#8AB4F8]">
                            <Scale className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>Tribunal da Ciência · Mito vs. Evidência</span>
                          </div>
                          <p className="text-xs sm:text-sm text-[#5F6368] dark:text-[#A8B6C4] italic mb-1!">
                            &ldquo;{sec.scienceCourt.myth}&rdquo;
                          </p>
                          <p className="text-xs sm:text-sm font-bold text-[#C5221F] dark:text-[#F28B82] mb-1!">
                            Veredito: {sec.scienceCourt.verdict}
                          </p>
                          <p className="text-xs sm:text-sm text-[#202124] dark:text-[#DDE4EC] leading-relaxed mb-0!">
                            <RichGlossaryText text={sec.scienceCourt.explanation} maxHighlights={4} />
                          </p>
                        </div>
                      )}
                    </section>

                    {/* Textbook Reference Tables */}
                    {sec.tables &&
                      sec.tables.map((tbl, tIdx) => (
                        <div
                          key={`${sec.id}-tbl-${tIdx}`}
                          className="max-w-[74ch] rounded-2xl border border-[#DCE7F2] dark:border-[#2B3D50] overflow-hidden bg-white dark:bg-[#15202B]"
                        >
                          {tbl.caption && (
                            <div className="px-4 py-2.5 bg-[#F8FAFC] dark:bg-[#192634] border-b border-[#E5ECF4] dark:border-[#253545] text-xs font-semibold text-[#174EA6] dark:text-[#8AB4F8]">
                              {tbl.caption}
                            </div>
                          )}
                          <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse text-xs sm:text-sm tabular-nums">
                              <thead>
                                <tr className="bg-[#F4F8FC] dark:bg-[#1B2A3A] border-b border-[#DCE7F2] dark:border-[#2B3D50] text-[#1F1F1F] dark:text-[#EAECEF]">
                                  {tbl.headers.map((h) => (
                                    <th key={h} className="py-2.5 px-3.5 font-semibold">
                                      {h}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[#EEF2F6] dark:divide-[#243444]">
                                {tbl.rows.map((row, rIdx) => (
                                  <tr
                                    key={rIdx}
                                    className="hover:bg-[#F9FBFD] dark:hover:bg-[#192634] transition-colors"
                                  >
                                    {row.map((cell, cIdx) => (
                                      <td
                                        key={cIdx}
                                        className={`py-2.5 px-3.5 align-top leading-relaxed ${
                                          cIdx === 0
                                            ? 'font-semibold text-[#1F1F1F] dark:text-[#EAECEF]'
                                            : 'text-[#3C4043] dark:text-[#CBD5DF]'
                                        }`}
                                      >
                                        {cell}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      ))}

                    {/* Adapted Mineral Watercolor Textbook Chart */}
                    {sec.chartId && <EditorialChart chartId={sec.chartId} />}

                    {/* Mid-Text Editorial Watercolor Illustration */}
                    {sec.inlineFigure && (
                      <figure className="max-w-[68ch] rounded-2xl border border-[#DCE7F2] dark:border-[#2B3948] overflow-hidden bg-white dark:bg-[#18222C] shadow-2xs">
                        <div className="wc-plate-stage p-3 sm:p-4 flex items-center justify-center border-b border-[#E8EAED] dark:border-[#273443]">
                          <img
                            src={sec.inlineFigure.src}
                            alt={sec.inlineFigure.alt}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="w-full max-h-[300px] object-contain"
                          />
                        </div>
                        <figcaption className="px-4 py-3 text-xs text-[#5F6368] dark:text-[#A8B6C4] leading-relaxed flex flex-wrap items-baseline justify-between gap-2">
                          <span>{sec.inlineFigure.caption}</span>
                          {sec.inlineFigure.tag && (
                            <span className="font-mono text-[10px] text-[#174EA6] dark:text-[#8AB4F8] shrink-0">
                              {sec.inlineFigure.tag}
                            </span>
                          )}
                        </figcaption>
                      </figure>
                    )}

                    {/* Interleaved Curiosity Card with varied ochre watercolor drops */}
                    {chapter.curiosities[idx] && (
                      <aside
                        aria-label="Curiosidade"
                        className="relative overflow-hidden max-w-[68ch] rounded-2xl wc-wash-curiosity border p-5 flex items-start gap-3.5"
                      >
                        <WatercolorDrops
                          tone="ochre"
                          position={idx % 2 === 0 ? 'top-right' : 'bottom-right'}
                          variant={CURIOSITY_DROP_VARIANTS[idx % CURIOSITY_DROP_VARIANTS.length]}
                        />
                        <span className="relative w-8 h-8 rounded-full bg-[#FEEFC3]/90 dark:bg-[#3A2E14] text-[#B06000] dark:text-[#F6C86E] flex items-center justify-center shrink-0">
                          <Lightbulb className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <div className="relative space-y-1.5">
                          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#B06000] dark:text-[#F6C86E]">
                            Curiosidade
                          </p>
                          <h3 className="text-sm sm:text-base font-semibold text-[#1F1F1F] dark:text-[#EAECEF] leading-snug">
                            {chapter.curiosities[idx].title}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#3C4043] dark:text-[#CBD5DF] leading-relaxed">
                            <RichGlossaryText text={chapter.curiosities[idx].text} maxHighlights={4} />
                          </p>
                        </div>
                      </aside>
                    )}
                  </div>
                ))}
              </div>
            )}

            <WatercolorDivider />

            {/* Interactive Plates & Laboratories */}
            <section id="laboratorio" className="scroll-mt-24 space-y-5 pt-1">
              <div className="pb-3 border-b border-[#E8EAED] dark:border-[#273443]">
                <p className="text-xs font-medium text-[#1A73E8] dark:text-[#8AB4F8]">
                  Prática interativa
                </p>
                <h2 className="text-xl sm:text-2xl font-bold text-[#1F1F1F] dark:text-[#EAECEF] mt-0.5">
                  {chapter.interactiveToolsLabel}
                </h2>
              </div>

              {chapter.id === 'cap-01' && <FishBiologyLab />}
              {chapter.id === 'cap-02' && <WeatherAndWaterLab />}
              {chapter.id === 'cap-03' && <RodAnatomyLab />}
              {chapter.id === 'cap-04' && <LinesAndKnotsLab />}
              {chapter.id === 'cap-05' && <LuresAndHooksetLab />}
              {chapter.id === 'cap-06' && <BrazilianArenasLab />}
              {chapter.id === 'cap-07' && <OceanTacticsLab />}
              {chapter.id === 'cap-08' && <ConservationLab onNavigate={onNavigate} />}
              {chapter.id === 'cap-09' && <CultureIgfaAndSafetyLab />}
            </section>

            {/* MOOC.fi End-of-Chapter Summary Box with varied cerulean watercolor wash */}
            <section
              id="resumo-capitulo"
              className="relative overflow-hidden scroll-mt-24 rounded-2xl wc-wash-summary border p-5 sm:p-7 space-y-4"
            >
              <WatercolorDrops tone="cerulean" position="bottom-right" variant="mist-d" />
              <div className="relative flex items-center gap-2 text-[#174EA6] dark:text-[#8AB4F8]">
                <ListChecks className="w-5 h-5" aria-hidden="true" />
                <h2 className="text-base sm:text-lg font-bold">
                  Resumo do Capítulo {chapter.number}
                </h2>
              </div>
              <ul className="relative space-y-2.5">
                {chapter.chapterSummary.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-2.5 text-sm text-[#202124] dark:text-[#DDE4EC] leading-relaxed"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1A73E8] dark:bg-[#8AB4F8] shrink-0 mt-2.5" />
                    <span>
                      <RichGlossaryText text={line} maxHighlights={3} />
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Textbook Active Recall Practice (Prática de Recuperação Ativa) */}
            {chapter.activeRecall && chapter.activeRecall.length > 0 && (
              <section
                id="recuperacao-ativa"
                className="relative overflow-hidden scroll-mt-24 rounded-2xl wc-wash-review border border-[#CBE3D8] dark:border-[#244339] p-5 sm:p-7 space-y-4"
              >
                <WatercolorDrops tone="seafoam" position="top-right" variant="droplets-b" />
                <div className="relative space-y-1">
                  <div className="flex items-center gap-2 text-[#13533A] dark:text-[#7CD9A3]">
                    <HelpCircle className="w-5 h-5" aria-hidden="true" />
                    <h2 className="text-base sm:text-lg font-bold">
                      Prática de Recuperação Ativa — Capítulo {chapter.number}
                    </h2>
                  </div>
                  <p className="text-xs sm:text-sm text-[#5F6368] dark:text-[#A8B6C4]">
                    Formule mentalmente sua resposta causal antes de abrir a conferência científica do livro.
                  </p>
                </div>

                <div className="relative space-y-3">
                  {chapter.activeRecall.map((item, rIdx) => {
                    const isOpen = Boolean(revealedRecall[rIdx]);
                    return (
                      <div
                        key={rIdx}
                        className="rounded-xl bg-white dark:bg-[#15202B] border border-[#DCE7F2] dark:border-[#2B3D50] overflow-hidden"
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() =>
                            setRevealedRecall((prev) => ({ ...prev, [rIdx]: !prev[rIdx] }))
                          }
                          className="w-full text-left p-4 flex items-start justify-between gap-3 hover:bg-[#F8FAFC] dark:hover:bg-[#192634] transition-colors"
                        >
                          <span className="text-xs sm:text-sm font-semibold text-[#1F1F1F] dark:text-[#EAECEF] leading-relaxed">
                            <span className="font-mono text-[#188038] dark:text-[#7CD9A3] mr-1.5">
                              {rIdx + 1}.
                            </span>
                            {item.question}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#174EA6] dark:text-[#8AB4F8] whitespace-nowrap shrink-0 mt-0.5">
                            <span>{isOpen ? 'Ocultar' : 'Conferir'}</span>
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-200 ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </span>
                        </button>
                        {isOpen && (
                          <div className="px-4 pb-4 pt-2 border-t border-[#EEF2F6] dark:border-[#243444] text-xs sm:text-sm text-[#3C4043] dark:text-[#CBD5DF] leading-relaxed">
                            <strong className="text-[#13533A] dark:text-[#7CD9A3]">
                              Síntese esperada:
                            </strong>{' '}
                            <RichGlossaryText text={item.hint} maxHighlights={3} />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Module Quiz Section — LOCKED BEHIND GOOGLE LOGIN */}
            <section
              id="quiz-modulo"
              className="relative overflow-hidden scroll-mt-24 mooc-card p-5 sm:p-7 space-y-6"
            >
              <WatercolorDrops tone="seafoam" position="top-left" variant="arcs-e" className="opacity-75" />
              <div className="relative flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#E8EAED] dark:border-[#273443]">
                <div>
                  <p className="text-xs font-medium text-[#1A73E8] dark:text-[#8AB4F8]">
                    Verificação do Capítulo {chapter.number} · {chapter.quiz.length} questões
                  </p>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#1F1F1F] dark:text-[#EAECEF] mt-0.5">
                    Quiz do Módulo
                  </h2>
                </div>
                {savedRecord && (
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      savedRecord.completed
                        ? 'bg-[#E6F4EA] text-[#188038]'
                        : 'bg-[#FCE8E6] text-[#C5221F]'
                    }`}
                  >
                    Melhor nota: {savedRecord.quizCorrect}/{savedRecord.quizTotal} ({savedRecord.quizScore}%)
                  </span>
                )}
              </div>

              {!user ? (
                /* LOCKED STATE FOR LOGGED-OUT VISITORS */
                <div className="relative rounded-xl wc-wash-review border border-[#D4E2EE] dark:border-[#2A3B4C] p-6 sm:p-8 text-center space-y-4">
                  <div className="w-11 h-11 rounded-full bg-[#E8F0FE] dark:bg-[#1E334D] text-[#1A73E8] dark:text-[#8AB4F8] flex items-center justify-center mx-auto">
                    <Lock className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5 max-w-md mx-auto">
                    <h3 className="text-base sm:text-lg font-semibold text-[#1F1F1F] dark:text-[#EAECEF]">
                      Entre com sua conta Google para liberar este quiz
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5F6368] dark:text-[#A8B5C2] leading-relaxed">
                      A leitura das aulas é aberta para todos. Entrando com sua conta gratuita, você libera os quizzes de todos os capítulos, carimba a insígnia deste bioma no seu Passaporte e pode brincar na Prova Final.
                    </p>
                  </div>
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => void signInWithGoogle()}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-[#1A73E8] text-white hover:bg-[#1557B0] shadow-xs transition-colors"
                    >
                      <LogIn className="w-4 h-4" aria-hidden="true" />
                      <span>Entrar com Google e liberar quiz</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* UNLOCKED INTERACTIVE QUIZ FOR SIGNED-IN LEARNERS */
                <>
                  <div className="space-y-6">
                    {chapter.quiz.map((q, qIndex) => {
                      const chosen = selectedAnswers[q.id];
                      const isCorrect = submitted && chosen === q.correctIndex;

                      return (
                        <fieldset key={q.id} className="space-y-2.5">
                          <legend className="text-sm sm:text-base font-semibold text-[#1F1F1F] dark:text-[#EAECEF] leading-snug">
                            <span className="text-[#1A73E8] dark:text-[#8AB4F8] mr-1.5">
                              {qIndex + 1}.
                            </span>
                            {q.question}
                          </legend>
                          <div className="space-y-2">
                            {q.options.map((opt, optIdx) => {
                              const isSelected = chosen === optIdx;
                              const showCorrect = submitted && optIdx === q.correctIndex;
                              const showWrong = submitted && isSelected && optIdx !== q.correctIndex;

                              let optionStyle =
                                'bg-white dark:bg-[#151F29] border-[#DADCE0] dark:border-[#2E3C4C] text-[#202124] dark:text-[#E1E8EF] hover:border-[#1A73E8] hover:bg-[#F8F9FA] dark:hover:bg-[#1C2836]';
                              if (showCorrect) {
                                optionStyle =
                                  'bg-[#E6F4EA] dark:bg-[#173326] border-[#188038] text-[#13533A] dark:text-[#8DE0AF] font-medium';
                              } else if (showWrong) {
                                optionStyle =
                                  'bg-[#FCE8E6] dark:bg-[#3A1D1F] border-[#C5221F] text-[#A50E0E] dark:text-[#F5A39D]';
                              } else if (isSelected) {
                                optionStyle =
                                  'bg-[#E8F0FE] dark:bg-[#1C324B] border-[#1A73E8] text-[#174EA6] dark:text-[#A8CCFA] font-medium';
                              }

                              return (
                                <label
                                  key={optIdx}
                                  className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${optionStyle}`}
                                >
                                  <input
                                    type="radio"
                                    name={q.id}
                                    value={optIdx}
                                    checked={isSelected}
                                    disabled={submitted}
                                    onChange={() =>
                                      setSelectedAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                                    }
                                    className="mt-1 accent-[#1A73E8] shrink-0"
                                  />
                                  <span className="text-xs sm:text-sm leading-relaxed">{opt}</span>
                                </label>
                              );
                            })}
                          </div>

                          {submitted && (
                            <div
                              role="status"
                              aria-live="polite"
                              className={`p-3.5 rounded-xl text-xs sm:text-sm flex items-start gap-2.5 leading-relaxed ${
                                isCorrect
                                  ? 'bg-[#E6F4EA] dark:bg-[#173326] text-[#13533A] dark:text-[#8DE0AF]'
                                  : 'bg-[#FCE8E6] dark:bg-[#3A1D1F] text-[#A50E0E] dark:text-[#F5A39D]'
                              }`}
                            >
                              {isCorrect ? (
                                <CheckCircle2
                                  className="w-4 h-4 text-[#188038] dark:text-[#7CD9A3] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                              ) : (
                                <XCircle
                                  className="w-4 h-4 text-[#C5221F] dark:text-[#F28B82] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                              )}
                              <span>{q.explanation}</span>
                            </div>
                          )}
                        </fieldset>
                      );
                    })}
                  </div>

                  {!submitted ? (
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E8EAED] dark:border-[#273443]">
                      <p className="text-xs text-[#5F6368] dark:text-[#9AA7B5]">
                        Acerte pelo menos 3 de {chapter.quiz.length} questões para concluir o capítulo e carimbar esta insígnia no seu Passaporte.
                      </p>
                      <button
                        type="button"
                        disabled={!allAnswered || saving}
                        onClick={() => void handleSubmitQuiz()}
                        className="px-5 py-2 rounded-full text-sm font-medium bg-[#1A73E8] text-white hover:bg-[#1557B0] disabled:opacity-40 transition-colors"
                      >
                        {saving ? 'Corrigindo...' : 'Enviar respostas'}
                      </button>
                    </div>
                  ) : (
                    currentResult && (
                      <div
                        role="status"
                        aria-live="polite"
                        className="p-5 rounded-xl wc-wash-review border border-[#D4E2EE] dark:border-[#2A3B4C] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <p className="text-base font-semibold text-[#1F1F1F] dark:text-[#EAECEF]">
                            Resultado: {currentResult.correct} de {currentResult.total} ({currentResult.percentage}%)
                          </p>
                          <p className="text-xs sm:text-sm text-[#5F6368] dark:text-[#A8B5C2]">
                            {currentResult.passed
                              ? 'Parabéns! Capítulo concluído e insígnia carimbada em aquarela no seu Passaporte.'
                              : 'Revise o resumo acima e tente novamente para atingir pelo menos 3 acertos.'}
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={handleResetQuiz}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium border border-[#DADCE0] dark:border-[#2E3C4C] bg-white dark:bg-[#18222C] text-[#1F1F1F] dark:text-[#EAECEF] hover:bg-[#F1F3F4] transition-colors"
                          >
                            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Refazer</span>
                          </button>
                          {currentResult.passed && (
                            <button
                              type="button"
                              onClick={() => onNavigate('dashboard')}
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium bg-[#188038] text-white hover:bg-[#137333] transition-colors"
                            >
                              <Award className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Ver Passaporte de Insígnias</span>
                            </button>
                          )}
                        </div>
                      </div>
                    )
                  )}
                </>
              )}
            </section>

            {/* SPECIAL END-OF-CHAPTER-07 PLAYFUL CHALLENGE INVITATION (Zero sales tone + Authentic Rubber Stamps) */}
            {isLastChapter && (
              <section
                aria-labelledby="diploma-teaser-heading"
                className="relative overflow-hidden rounded-2xl wc-wash-diploma border border-[#C6DAF2] dark:border-[#2C4663] p-5 sm:p-7 space-y-5"
              >
                <WatercolorDrops tone="cerulean" position="top-right" variant="bloom-a" />
                <WatercolorDrops tone="ochre" position="bottom-left" variant="droplets-b" />

                <div className="relative grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  {/* Left: Lighthearted playful invitation + 3 rubber-stamp fish previews */}
                  <div className="md:col-span-7 space-y-3.5">
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174EA6] dark:text-[#8AB4F8]">
                      <Sparkles className="w-4 h-4" aria-hidden="true" />
                      <span>Fim da travessia · Hora da brincadeira</span>
                    </p>
                    <h2
                      id="diploma-teaser-heading"
                      className="font-editorial text-xl sm:text-2xl font-bold text-[#1F1F1F] dark:text-[#EAECEF] leading-snug"
                    >
                      Bora testar tudo no quiz final e carimbar sua lembrança?
                    </h2>
                    <p className="text-xs sm:text-sm text-[#3C4043] dark:text-[#C4CFD9] leading-relaxed">
                      Se você chegou até aqui, já domina biologia, tralha, leitura de água, legislação 2026 e etiqueta de cais como poucos. O Exame Final reúne <strong>15 questões integradoras</strong> (mínimo de 12 acertos · 80%) para fechar seu passaporte de 9 insígnias e escolher qual destes <strong>3 carimbos em aquarela</strong> estampará o seu Diploma Oficial:
                    </p>

                    <div className="grid grid-cols-3 gap-2.5 pt-1">
                      {NOBLE_FISH_STAMPS.map((stamp) => (
                        <div
                          key={stamp.id}
                          className="light-paper-surface rounded-xl bg-white/95 border border-[#DCE7F2] p-2.5 text-center flex flex-col items-center gap-1.5"
                        >
                          <NobleFishStampMedallion
                            fishSrc={SPECIES_PLATES[stamp.speciesKey]}
                            fishName={stamp.name}
                            stampTitle={stamp.title}
                            accentHex={stamp.accentHex}
                            size="sm"
                          />
                          <div>
                            <p className="text-[11px] font-bold text-[#1F1F1F] leading-tight">
                              {stamp.name}
                            </p>
                            <p className="text-[9px] text-[#5F6368] leading-tight mt-0.5">
                              {stamp.arena}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => onNavigate('exam')}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#188038] text-white hover:bg-[#137333] text-xs sm:text-sm font-medium shadow-xs transition-colors"
                      >
                        <span>Topar o Exame Final (15 questões)</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('dashboard')}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#C6DAF2] dark:border-[#344A61] bg-white/90 dark:bg-[#18222C] text-xs font-medium text-[#174EA6] dark:text-[#8AB4F8] hover:bg-white transition-colors"
                      >
                        <span>Ver meu Passaporte</span>
                      </button>
                    </div>
                  </div>

                  {/* Right: Semi-blurred miniature watercolor Diploma preview with circular stamp */}
                  <div className="md:col-span-5">
                    <div className="light-paper-surface relative rounded-2xl border border-[#C6DAF2] bg-white/95 p-3 shadow-sm overflow-hidden">
                      <div
                        aria-hidden="true"
                        className="rounded-xl bg-gradient-to-br from-[#F5FAFF] via-[#FFFFFF] to-[#F1FAF5] border border-[#D4E2EE] p-4 text-center space-y-2.5 select-none blur-[2px] opacity-90"
                      >
                        <p className="text-[8px] font-semibold uppercase tracking-widest text-[#1A73E8]">
                          Aprendendo a Pescar · Tratado das Águas
                        </p>
                        <p className="font-editorial text-sm font-bold text-[#1F1F1F]">
                          Diploma Oficial de Conclusão
                        </p>
                        <div className="flex justify-center py-0.5">
                          <NobleFishStampMedallion
                            fishSrc={SPECIES_PLATES['marlin-azul-sp']}
                            fishName="Marlin-Azul"
                            stampTitle="Selo do Alto-Mar"
                            accentHex="#174EA6"
                            size="sm"
                          />
                        </div>
                        <p className="text-[11px] font-bold text-[#1F1F1F] border-b border-[#DADCE0] pb-1 mx-4">
                          Seu Nome Aqui
                        </p>
                        <p className="text-[8px] text-[#5F6368]">
                          9 capítulos concluídos · Exame Final aprovado (≥ 80%)
                        </p>
                      </div>

                      <div className="absolute inset-0 flex items-center justify-center p-3">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 text-[#174EA6] border border-[#C6DAF2] shadow-sm text-[11px] font-semibold">
                          <Lock className="w-3 h-3" aria-hidden="true" />
                          <span>Qual peixe você vai carimbar?</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* Previous / Next Chapter Navigation */}
            <nav
              aria-label="Navegação entre capítulos"
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-4 border-t border-[#E8EAED] dark:border-[#273443]"
            >
              {prevChapter ? (
                <button
                  type="button"
                  onClick={() => onOpenChapter(prevChapter.id)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#DADCE0] dark:border-[#2E3C4C] bg-white dark:bg-[#18222C] hover:bg-[#F8F9FA] text-xs sm:text-sm font-medium text-[#1F1F1F] dark:text-[#EAECEF] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4 text-[#5F6368]" aria-hidden="true" />
                  <span>
                    Cap. {prevChapter.number}: {prevChapter.shortTitle}
                  </span>
                </button>
              ) : (
                <div />
              )}

              {nextChapter ? (
                <button
                  type="button"
                  onClick={() => onOpenChapter(nextChapter.id)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#1A73E8] text-white hover:bg-[#1557B0] text-xs sm:text-sm font-medium transition-colors"
                >
                  <span>
                    Próximo: Cap. {nextChapter.number} ({nextChapter.shortTitle})
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onNavigate('exam')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#188038] text-white hover:bg-[#137333] text-xs sm:text-sm font-medium transition-colors"
                >
                  <span>Ir para o Exame Final (15 questões)</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </nav>

            <BackToHomeBar
              onBackHome={() => onNavigate('home')}
              contextNote={`Capítulo ${chapter.number} de ${COURSE_CHAPTERS.length} · ${chapter.shortTitle}`}
            />
          </article>

          {/* RIGHT STICKY MOOC.fi "NESTA PÁGINA" OUTLINE (Desktop lg+) */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-24 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold text-[#1F1F1F] dark:text-[#EAECEF]">Nesta página</p>
              <nav aria-label="Sumário da aula" className="border-l border-[#E8EAED] dark:border-[#2B3948] space-y-1">
                {chapter.sections.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="block pl-3.5 py-1.5 text-xs text-[#5F6368] dark:text-[#A8B6C4] hover:text-[#1A73E8] dark:hover:text-[#8AB4F8] border-l-2 border-transparent hover:border-[#1A73E8] -ml-px transition-colors leading-snug"
                  >
                    {sec.heading}
                  </a>
                ))}
                <a
                  href="#laboratorio"
                  className="block pl-3.5 py-1.5 text-xs text-[#5F6368] dark:text-[#A8B6C4] hover:text-[#1A73E8] dark:hover:text-[#8AB4F8] border-l-2 border-transparent hover:border-[#1A73E8] -ml-px transition-colors"
                >
                  Prática interativa
                </a>
                <a
                  href="#resumo-capitulo"
                  className="block pl-3.5 py-1.5 text-xs text-[#5F6368] dark:text-[#A8B6C4] hover:text-[#1A73E8] dark:hover:text-[#8AB4F8] border-l-2 border-transparent hover:border-[#1A73E8] -ml-px transition-colors"
                >
                  Resumo do capítulo
                </a>
                {chapter.activeRecall && chapter.activeRecall.length > 0 && (
                  <a
                    href="#recuperacao-ativa"
                    className="block pl-3.5 py-1.5 text-xs text-[#5F6368] dark:text-[#A8B6C4] hover:text-[#1A73E8] dark:hover:text-[#8AB4F8] border-l-2 border-transparent hover:border-[#1A73E8] -ml-px transition-colors"
                  >
                    Prática de recuperação
                  </a>
                )}
                <a
                  href="#quiz-modulo"
                  className="block pl-3.5 py-1.5 text-xs font-medium text-[#1A73E8] dark:text-[#8AB4F8] border-l-2 border-transparent hover:border-[#1A73E8] -ml-px transition-colors"
                >
                  Quiz do módulo {!user ? '(Login)' : ''}
                </a>
              </nav>
            </div>

            <div className="pt-4 border-t border-[#E8EAED] dark:border-[#2B3948] space-y-2">
              <p className="text-xs font-semibold text-[#5F6368] dark:text-[#A8B6C4]">Capítulos do curso</p>
              <div className="space-y-1">
                {COURSE_CHAPTERS.map((c) => {
                  const isCurrent = c.id === chapter.id;
                  const passed = Boolean(chapters[c.id]?.completed);
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => onOpenChapter(c.id)}
                      className={`w-full text-left px-3 py-1.5 rounded-lg text-xs transition-colors flex items-center justify-between gap-2 ${
                        isCurrent
                          ? 'bg-[#E8F0FE] dark:bg-[#1C324B] text-[#174EA6] dark:text-[#8AB4F8] font-semibold'
                          : 'text-[#5F6368] dark:text-[#A8B6C4] hover:bg-[#F8F9FA] dark:hover:bg-[#1E2B38] hover:text-[#1F1F1F] dark:hover:text-[#EAECEF]'
                      }`}
                    >
                      <span className="truncate">
                        {c.number}. {c.shortTitle}
                      </span>
                      {passed && (
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-[#188038] dark:text-[#7CD9A3] shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
