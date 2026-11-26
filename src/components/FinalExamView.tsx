import { useState } from 'react';
import {
  Award,
  CheckCircle2,
  GraduationCap,
  Lock,
  LogIn,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { COURSE_CHAPTERS, FINAL_EXAM_QUESTIONS } from '../data/courseContent';
import { useCourse } from '../context/CourseContext';
import {
  FINAL_EXAM_PASS_PCT,
  FINAL_EXAM_PASS_SCORE,
  gradeFinalExam,
} from '../lib/courseProgress';
import { BackToHomeBar, WatercolorDrops } from './WatercolorAccents';
import type { AppView } from './TopNav';

interface FinalExamViewProps {
  onOpenCertificates: () => void;
  onOpenChapter: (chapterId: string) => void;
  onNavigate: (view: AppView) => void;
}

export function FinalExamView({
  onOpenCertificates,
  onOpenChapter,
  onNavigate,
}: FinalExamViewProps) {
  const { user, signInWithGoogle, examAttempts, recordFinalExamAttempt } = useCourse();
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);

  const totalQuestions = FINAL_EXAM_QUESTIONS.length;
  const latestAttempt = examAttempts[0] ?? null;
  const answeredCount = FINAL_EXAM_QUESTIONS.filter(
    (q) => typeof answers[q.id] === 'number'
  ).length;
  const allAnswered = answeredCount === totalQuestions;
  const result = submitted ? gradeFinalExam(FINAL_EXAM_QUESTIONS, answers) : null;

  const handleSubmit = async () => {
    if (!user || !allAnswered) return;
    setSaving(true);
    try {
      const graded = gradeFinalExam(FINAL_EXAM_QUESTIONS, answers);
      await recordFinalExamAttempt(graded.correct, graded.total, graded.passed);
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setSaving(false);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-white dark:bg-[#111921]">
      {/* Calm Header Banner with subtle watercolor droplets */}
      <header className="relative overflow-hidden bg-[#DCE9F8] dark:bg-[#162332] border-b border-[#C6DAF2] dark:border-[#24374D]">
        <WatercolorDrops tone="cerulean" position="top-right" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10 text-center space-y-2.5">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174EA6] dark:text-[#8AB4F8]">
            <GraduationCap className="w-4 h-4" aria-hidden="true" />
            <span>Avaliação Integradora · {totalQuestions} Questões · Mínimo {FINAL_EXAM_PASS_PCT}%</span>
          </p>
          <h1 className="font-editorial text-2xl sm:text-4xl font-bold text-[#1F1F1F] dark:text-[#EAECEF] tracking-tight text-balance">
            Prova Final do Tratado das Águas
          </h1>
          <p className="text-sm sm:text-base text-[#3C4043] dark:text-[#CBD5DF] max-w-2xl mx-auto leading-[1.55]">
            Quinze cenários práticos cobrindo os {COURSE_CHAPTERS.length} capítulos do curso. Conclua as {COURSE_CHAPTERS.length} insígnias e acerte {FINAL_EXAM_PASS_SCORE} ou mais ({FINAL_EXAM_PASS_PCT}%) para liberar seu Diploma Oficial em Aquarela.
          </p>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
        {!user ? (
          /* LOCKED FINAL EXAM BEHIND GOOGLE LOGIN */
          <section className="relative overflow-hidden mooc-card wc-wash-review p-6 sm:p-10 text-center space-y-5">
            <WatercolorDrops tone="seafoam" position="top-right" />
            <div className="relative w-12 h-12 rounded-full bg-[#E8F0FE] dark:bg-[#1E334D] text-[#1A73E8] dark:text-[#8AB4F8] flex items-center justify-center mx-auto">
              <Lock className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="relative space-y-2 max-w-lg mx-auto">
              <h2 className="text-xl font-bold text-[#1F1F1F] dark:text-[#EAECEF]">
                Prova Final exclusiva para alunos conectados
              </h2>
              <p className="text-sm text-[#5F6368] dark:text-[#A8B5C2] leading-[1.54]">
                Faça login gratuito com sua conta Google para destravar a avaliação integradora de {totalQuestions} questões, salvar sua nota oficial e emitir o Diploma em Aquarela com o carimbo do peixe nobre da sua escolha.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-[#1A73E8] text-white hover:bg-[#1557B0] shadow-xs transition-colors whitespace-nowrap"
              >
                <LogIn className="w-4 h-4" aria-hidden="true" />
                <span>Entrar com Google para fazer a prova</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenChapter(COURSE_CHAPTERS[0].id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium border border-[#DADCE0] dark:border-[#2E3C4C] bg-white dark:bg-[#18222C] text-[#1F1F1F] dark:text-[#EAECEF] hover:bg-[#F1F3F4] dark:hover:bg-[#1F2C38] transition-colors whitespace-nowrap"
              >
                <span>Revisar capítulos antes</span>
              </button>
            </div>
          </section>
        ) : (
          <>
            {/* Saved High Score / Result Banner */}
            {(result || latestAttempt) && (
              <section
                className={`rounded-2xl p-5 sm:p-6 border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  (result?.passed ?? latestAttempt?.passed)
                    ? 'bg-[#E6F4EA] dark:bg-[#173326] border-[#CEEAD6] dark:border-[#285A41]'
                    : 'bg-[#FEF7E0] dark:bg-[#2E2514] border-[#FDE293] dark:border-[#5C4924]'
                }`}
              >
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#1F1F1F] dark:text-[#EAECEF]">
                    {result ? 'Resultado desta tentativa' : 'Último resultado salvo'}
                  </p>
                  <p className="text-xl font-bold text-[#1F1F1F] dark:text-[#EAECEF] tabular-nums">
                    {result ? result.correct : latestAttempt!.score} de{' '}
                    {result ? result.total : latestAttempt!.total} acertos (
                    {result ? result.percentage : latestAttempt!.percentage}%)
                  </p>
                  <p className="text-xs sm:text-sm text-[#3C4043] dark:text-[#D2DBE4]">
                    {(result?.passed ?? latestAttempt?.passed)
                      ? `Aprovado na Prova Final! Confira na tela de Progresso se todos os ${COURSE_CHAPTERS.length} capítulos estão completos para baixar seu Diploma Oficial.`
                      : `Você precisa de pelo menos ${FINAL_EXAM_PASS_SCORE} acertos (${FINAL_EXAM_PASS_PCT}%) em ${totalQuestions} questões para aprovação na Prova Final.`}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 shrink-0">
                  {submitted && (
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium bg-white dark:bg-[#18222C] border border-[#DADCE0] dark:border-[#2E3C4C] text-[#1F1F1F] dark:text-[#EAECEF] hover:bg-[#F8F9FA] transition-colors whitespace-nowrap"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Refazer prova</span>
                    </button>
                  )}
                  {(result?.passed || latestAttempt?.passed) && (
                    <button
                      type="button"
                      onClick={onOpenCertificates}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium bg-[#188038] text-white hover:bg-[#137333] transition-colors whitespace-nowrap"
                    >
                      <Award className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Ver Progresso e Diploma</span>
                    </button>
                  )}
                </div>
              </section>
            )}

            {/* Progress bar */}
            <div className="flex items-center justify-between gap-4 text-xs text-[#5F6368] dark:text-[#A8B5C2] tabular-nums">
              <span>
                Respondidas: <strong className="text-[#1F1F1F] dark:text-[#EAECEF]">{answeredCount}</strong> /{' '}
                {totalQuestions}
              </span>
              <div className="flex-1 max-w-xs h-2 rounded-full bg-[#E8EAED] dark:bg-[#243242] overflow-hidden">
                <div
                  className="h-full bg-[#1A73E8] transition-all duration-300"
                  style={{ width: `${(answeredCount / totalQuestions) * 100}%` }}
                />
              </div>
            </div>

            {/* 15 Questions */}
            <div className="space-y-6">
              {FINAL_EXAM_QUESTIONS.map((q, idx) => {
                const chosen = answers[q.id];
                const isCorrect = submitted && chosen === q.correctIndex;
                const refChapter = COURSE_CHAPTERS.find((c) => c.id === q.chapterId);

                return (
                  <fieldset key={q.id} className="mooc-card p-5 sm:p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#5F6368] dark:text-[#A8B5C2]">
                      <span className="font-semibold text-[#1A73E8] dark:text-[#8AB4F8] tabular-nums">
                        Questão {String(idx + 1).padStart(2, '0')} de {totalQuestions}
                      </span>
                      {refChapter && (
                        <button
                          type="button"
                          onClick={() => onOpenChapter(refChapter.id)}
                          className="hover:text-[#1A73E8] dark:hover:text-[#8AB4F8] transition-colors"
                        >
                          Cap. {refChapter.number}: {refChapter.shortTitle}
                        </button>
                      )}
                    </div>

                    <legend className="text-sm sm:text-base font-semibold text-[#1F1F1F] dark:text-[#EAECEF] leading-snug">
                      {q.question}
                    </legend>

                    <div className="space-y-2 pt-1">
                      {q.options.map((opt, optIdx) => {
                        const isSelected = chosen === optIdx;
                        const showCorrect = submitted && optIdx === q.correctIndex;
                        const showWrong = submitted && isSelected && optIdx !== q.correctIndex;

                        let style =
                          'bg-white dark:bg-[#151F29] border-[#DADCE0] dark:border-[#2B3948] text-[#202124] dark:text-[#DCE3EA] hover:border-[#1A73E8] hover:bg-[#F8F9FA] dark:hover:bg-[#1B2733]';
                        if (showCorrect) {
                          style =
                            'bg-[#E6F4EA] dark:bg-[#173326] border-[#188038] text-[#13533A] dark:text-[#7CD9A3] font-medium';
                        } else if (showWrong) {
                          style =
                            'bg-[#FCE8E6] dark:bg-[#3A1D1F] border-[#C5221F] text-[#A50E0E] dark:text-[#F28B82]';
                        } else if (isSelected) {
                          style =
                            'bg-[#E8F0FE] dark:bg-[#1C324B] border-[#1A73E8] text-[#174EA6] dark:text-[#8AB4F8] font-medium';
                        }

                        return (
                          <label
                            key={optIdx}
                            className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${style}`}
                          >
                            <input
                              type="radio"
                              name={q.id}
                              value={optIdx}
                              checked={isSelected}
                              disabled={submitted}
                              onChange={() =>
                                setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                              }
                              className="mt-1 accent-[#1A73E8] shrink-0"
                            />
                            <span className="text-xs sm:text-sm leading-[1.5]">{opt}</span>
                          </label>
                        );
                      })}
                    </div>

                    {submitted && (
                      <div
                        className={`p-3.5 rounded-xl text-xs sm:text-sm flex items-start gap-2.5 leading-[1.52] ${
                          isCorrect
                            ? 'bg-[#E6F4EA] dark:bg-[#173326] text-[#13533A] dark:text-[#7CD9A3]'
                            : 'bg-[#FCE8E6] dark:bg-[#3A1D1F] text-[#A50E0E] dark:text-[#F28B82]'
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

            {!submitted && (
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-xs text-[#5F6368] dark:text-[#A8B5C2]">
                  {allAnswered
                    ? `Todas as ${totalQuestions} questões foram preenchidas. Você já pode finalizar.`
                    : `Faltam ${totalQuestions - answeredCount} questão(ões) para liberar o envio.`}
                </p>
                <button
                  type="button"
                  disabled={!allAnswered || saving}
                  onClick={() => void handleSubmit()}
                  className="px-6 py-2.5 rounded-full text-sm font-medium bg-[#1A73E8] text-white hover:bg-[#1557B0] disabled:opacity-40 transition-colors whitespace-nowrap"
                >
                  {saving ? 'Corrigindo prova...' : 'Finalizar Prova Final'}
                </button>
              </div>
            )}
          </>
        )}

        <BackToHomeBar
          onBackHome={() => onNavigate('home')}
          contextNote="Revise qualquer capítulo quantas vezes quiser antes de enviar a prova."
        />
      </div>
    </div>
  );
}
