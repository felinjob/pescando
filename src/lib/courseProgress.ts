/**
 * Pure domain logic for course progression, quiz/exam grading,
 * automatic certificate unlocking, verification codes, and payload sanitization.
 */

export interface ChapterProgressRecord {
  chapterId: string;
  completed: boolean;
  quizScore: number; // 0..100
  quizTotal: number;
  quizCorrect: number;
  certificateCode: string;
  updatedAtIso: string;
}

export interface ExamAttemptRecord {
  id: string;
  score: number; // 0..10
  total: number; // 10
  percentage: number; // 0..100
  passed: boolean;
  certificateCode: string;
  createdAtIso: string;
}

export interface QuizQuestion {
  id: string;
  chapterId: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizGradeResult {
  correct: number;
  total: number;
  percentage: number;
  passed: boolean;
}

export const MODULE_PASS_THRESHOLD_PCT = 67; // 2 of 3 questions
export const FINAL_EXAM_PASS_SCORE = 7; // 7 of 10 questions (70%)

export function gradeQuiz(
  questions: QuizQuestion[],
  selectedAnswers: Record<string, number>,
  passThresholdPct = MODULE_PASS_THRESHOLD_PCT
): QuizGradeResult {
  const total = questions.length;
  if (total === 0) {
    return { correct: 0, total: 0, percentage: 0, passed: false };
  }
  let correct = 0;
  for (const q of questions) {
    if (selectedAnswers[q.id] === q.correctIndex) {
      correct += 1;
    }
  }
  const percentage = Math.round((correct / total) * 100);
  return {
    correct,
    total,
    percentage,
    passed: percentage >= passThresholdPct,
  };
}

export function gradeFinalExam(
  questions: QuizQuestion[],
  selectedAnswers: Record<string, number>
): QuizGradeResult {
  const result = gradeQuiz(questions, selectedAnswers, 70);
  return {
    ...result,
    passed: result.correct >= FINAL_EXAM_PASS_SCORE,
  };
}

/**
 * Deterministic archival verification code matching firestore-blueprint <= 40 chars.
 */
export function generateCertificateCode(scope: string, studentSeed: string): string {
  const cleanScope = scope
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 8) || 'MOD';
  const input = `${cleanScope}:${studentSeed.trim().toLowerCase() || 'visitante'}:2026`;
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const hex = (hash >>> 0).toString(16).toUpperCase().padStart(8, '0');
  return `MDP-2026-${cleanScope}-${hex}`;
}

export interface CourseSummaryStats {
  completedChapters: number;
  totalChapters: number;
  completionPct: number;
  averageModuleQuizPct: number;
  bestFinalExamScore: number | null;
  finalExamPassed: boolean;
  allChaptersCompleted: boolean;
  diplomaReadyForAuthUser: boolean;
  unlockedModuleCerts: number;
  totalCertsEarned: number;
  totalCertsPossible: number;
}

export interface DiplomaEligibilityInput {
  isAuthenticated: boolean;
  completedChapters: number;
  totalChapters: number;
  finalExamPassed: boolean;
}

/**
 * Strict course diploma gate: ONLY unlocked when signed in with Google,
 * all chapters are completed, and the Final Exam has been passed (>= 7/10).
 */
export function isCourseDiplomaUnlocked(input: DiplomaEligibilityInput): boolean {
  return (
    input.isAuthenticated &&
    input.totalChapters > 0 &&
    input.completedChapters >= input.totalChapters &&
    input.finalExamPassed
  );
}

export function computeCourseSummary(
  chapterIds: string[],
  progressByChapter: Record<string, ChapterProgressRecord>,
  examAttempts: ExamAttemptRecord[]
): CourseSummaryStats {
  const totalChapters = chapterIds.length;
  let completedChapters = 0;
  let quizSum = 0;
  let quizCount = 0;

  for (const id of chapterIds) {
    const rec = progressByChapter[id];
    if (rec?.completed) {
      completedChapters += 1;
    }
    if (rec && rec.quizTotal > 0) {
      quizSum += rec.quizScore;
      quizCount += 1;
    }
  }

  const bestFinalExamScore =
    examAttempts.length > 0
      ? Math.max(...examAttempts.map((attempt) => attempt.score))
      : null;

  const finalExamPassed = examAttempts.some((attempt) => attempt.passed);
  const allChaptersCompleted = totalChapters > 0 && completedChapters >= totalChapters;
  const diplomaReadyForAuthUser = allChaptersCompleted && finalExamPassed;
  const completionPct =
    totalChapters > 0 ? Math.round((completedChapters / totalChapters) * 100) : 0;
  const averageModuleQuizPct = quizCount > 0 ? Math.round(quizSum / quizCount) : 0;

  return {
    completedChapters,
    totalChapters,
    completionPct,
    averageModuleQuizPct,
    bestFinalExamScore,
    finalExamPassed,
    allChaptersCompleted,
    diplomaReadyForAuthUser,
    unlockedModuleCerts: completedChapters,
    totalCertsEarned: diplomaReadyForAuthUser ? 1 : 0,
    totalCertsPossible: 1,
  };
}

/**
 * Sanitizes string values to guarantee adherence to firebase-blueprint.json maxLength limits.
 */
export function sanitizeBlueprintString(value: string, maxLength: number, fallback = 'Aluno'): string {
  const trimmed = value.trim();
  if (!trimmed) return fallback.slice(0, maxLength);
  return trimmed.slice(0, maxLength);
}
