import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  auth,
  ensureStudentProfile,
  saveChapterProgressToCloud,
  saveExamAttemptToCloud,
  signInWithGoogleAccount,
  signOutAccount,
  subscribeToStudentProgress,
  updateStudentProfilePreferences,
} from '../lib/firebase';
import {
  computeCourseSummary,
  generateCertificateCode,
  sanitizeBlueprintString,
  type ChapterProgressRecord,
  type CourseSummaryStats,
  type ExamAttemptRecord,
} from '../lib/courseProgress';
import { COURSE_CHAPTERS } from '../data/courseContent';

const LOCAL_STORAGE_KEY = 'aap_guest_state_v2';

interface LocalCourseState {
  displayName: string;
  studyMode: boolean;
  checklistSteps: string[];
  chapters: Record<string, ChapterProgressRecord>;
  examAttempts: ExamAttemptRecord[];
}

const DEFAULT_LOCAL_STATE: LocalCourseState = {
  displayName: 'Estudante Visitante',
  studyMode: false,
  checklistSteps: [],
  chapters: {},
  examAttempts: [],
};

function readLocalState(): LocalCourseState {
  try {
    const raw =
      window.localStorage.getItem(LOCAL_STORAGE_KEY) ||
      window.localStorage.getItem('mdp_guest_state_v1');
    if (!raw) return DEFAULT_LOCAL_STATE;
    const parsed = JSON.parse(raw) as Partial<LocalCourseState>;
    return {
      displayName:
        typeof parsed.displayName === 'string' && parsed.displayName.trim()
          ? parsed.displayName
          : DEFAULT_LOCAL_STATE.displayName,
      studyMode: Boolean(parsed.studyMode),
      checklistSteps: Array.isArray(parsed.checklistSteps) ? parsed.checklistSteps.slice(0, 10) : [],
      chapters: parsed.chapters && typeof parsed.chapters === 'object' ? parsed.chapters : {},
      examAttempts: Array.isArray(parsed.examAttempts) ? parsed.examAttempts : [],
    };
  } catch {
    return DEFAULT_LOCAL_STATE;
  }
}

interface CourseContextValue {
  user: User | null;
  authReady: boolean;
  isSyncing: boolean;
  authError: string | null;
  displayName: string;
  studyMode: boolean;
  checklistSteps: string[];
  chapters: Record<string, ChapterProgressRecord>;
  examAttempts: ExamAttemptRecord[];
  summary: CourseSummaryStats;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  setDisplayName: (name: string) => Promise<void>;
  toggleStudyMode: () => Promise<void>;
  toggleChecklistStep: (stepId: string) => Promise<void>;
  recordChapterQuiz: (
    chapterId: string,
    correct: number,
    total: number,
    passed: boolean
  ) => Promise<ChapterProgressRecord>;
  recordFinalExamAttempt: (
    score: number,
    total: number,
    passed: boolean
  ) => Promise<ExamAttemptRecord>;
}

const CourseContext = createContext<CourseContextValue | null>(null);

export function CourseProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [state, setState] = useState<LocalCourseState>(() => readLocalState());

  useEffect(() => {
    if (!user) {
      try {
        window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
      } catch {
        // Ignore storage quota errors
      }
    }
  }, [state, user]);

  useEffect(() => {
    let unsubFirestore: (() => void) | null = null;

    const unsubAuth = onAuthStateChanged(auth, async (nextUser) => {
      if (unsubFirestore) {
        unsubFirestore();
        unsubFirestore = null;
      }

      setUser(nextUser);
      setAuthReady(true);

      if (!nextUser) {
        setState(readLocalState());
        setIsSyncing(false);
        return;
      }

      setIsSyncing(true);
      setAuthError(null);
      try {
        await ensureStudentProfile(nextUser);
        unsubFirestore = subscribeToStudentProgress(nextUser.uid, {
          onProfile: (profile) => {
            setState((prev) => ({
              ...prev,
              displayName: profile.displayName || nextUser.displayName || prev.displayName,
              studyMode: profile.studyMode,
              checklistSteps: profile.checklistSteps,
            }));
          },
          onChapters: (chapters) => {
            setState((prev) => ({ ...prev, chapters }));
          },
          onExams: (examAttempts) => {
            setState((prev) => ({ ...prev, examAttempts }));
          },
          onError: (err) => {
            setAuthError(err.message);
          },
        });
      } catch (err) {
        setAuthError(err instanceof Error ? err.message : 'Erro ao sincronizar conta Google.');
      } finally {
        setIsSyncing(false);
      }
    });

    return () => {
      unsubAuth();
      if (unsubFirestore) unsubFirestore();
    };
  }, []);

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithGoogleAccount();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Não foi possível concluir o login Google.';
      setAuthError(msg);
    }
  }, []);

  const signOut = useCallback(async () => {
    setAuthError(null);
    await signOutAccount();
  }, []);

  const setDisplayName = useCallback(
    async (rawName: string) => {
      const clean = sanitizeBlueprintString(rawName, 80, 'Estudante');
      setState((prev) => ({ ...prev, displayName: clean }));
      if (user) {
        await updateStudentProfilePreferences(user.uid, { displayName: clean });
      }
    },
    [user]
  );

  const toggleStudyMode = useCallback(async () => {
    const nextVal = !state.studyMode;
    setState((prev) => ({ ...prev, studyMode: nextVal }));
    if (user) {
      await updateStudentProfilePreferences(user.uid, { studyMode: nextVal });
    }
  }, [state.studyMode, user]);

  const toggleChecklistStep = useCallback(
    async (stepId: string) => {
      const exists = state.checklistSteps.includes(stepId);
      const nextSteps = exists
        ? state.checklistSteps.filter((id) => id !== stepId)
        : [...state.checklistSteps, stepId].slice(0, 10);
      setState((prev) => ({ ...prev, checklistSteps: nextSteps }));
      if (user) {
        await updateStudentProfilePreferences(user.uid, { checklistSteps: nextSteps });
      }
    },
    [state.checklistSteps, user]
  );

  const recordChapterQuiz = useCallback(
    async (chapterId: string, correct: number, total: number, passed: boolean) => {
      const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
      const prevRecord = state.chapters[chapterId];
      const completed = Boolean(passed || prevRecord?.completed);
      const seed = user?.email || state.displayName || 'visitante';
      const certificateCode = completed
        ? prevRecord?.certificateCode || generateCertificateCode(chapterId, seed)
        : '';

      const nextRecord: ChapterProgressRecord = {
        chapterId,
        completed,
        quizScore: Math.max(percentage, prevRecord?.quizScore ?? 0),
        quizTotal: total,
        quizCorrect: Math.max(correct, prevRecord?.quizCorrect ?? 0),
        certificateCode,
        updatedAtIso: new Date().toISOString(),
      };

      setState((prev) => ({
        ...prev,
        chapters: {
          ...prev.chapters,
          [chapterId]: nextRecord,
        },
      }));

      if (user) {
        await saveChapterProgressToCloud(user.uid, nextRecord);
      }

      return nextRecord;
    },
    [state.chapters, state.displayName, user]
  );

  const recordFinalExamAttempt = useCallback(
    async (score: number, total: number, passed: boolean) => {
      const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
      const seed = user?.email || state.displayName || 'visitante';
      const certificateCode = passed ? generateCertificateCode('FINAL', seed) : '';
      const attempt: ExamAttemptRecord = {
        id: `exam_${Date.now()}`,
        score,
        total,
        percentage,
        passed,
        certificateCode,
        createdAtIso: new Date().toISOString(),
      };

      setState((prev) => ({
        ...prev,
        examAttempts: [attempt, ...prev.examAttempts],
      }));

      if (user) {
        await saveExamAttemptToCloud(user.uid, attempt);
      }

      return attempt;
    },
    [state.displayName, user]
  );

  const summary = useMemo(
    () =>
      computeCourseSummary(
        COURSE_CHAPTERS.map((c) => c.id),
        state.chapters,
        state.examAttempts
      ),
    [state.chapters, state.examAttempts]
  );

  const value: CourseContextValue = {
    user,
    authReady,
    isSyncing,
    authError,
    displayName: state.displayName,
    studyMode: state.studyMode,
    checklistSteps: state.checklistSteps,
    chapters: state.chapters,
    examAttempts: state.examAttempts,
    summary,
    signInWithGoogle,
    signOut,
    setDisplayName,
    toggleStudyMode,
    toggleChecklistStep,
    recordChapterQuiz,
    recordFinalExamAttempt,
  };

  return <CourseContext.Provider value={value}>{children}</CourseContext.Provider>;
}

export function useCourse() {
  const ctx = useContext(CourseContext);
  if (!ctx) throw new Error('useCourse deve ser usado dentro de CourseProvider');
  return ctx;
}

export class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-white text-[#1F1F1F] flex items-center justify-center p-6">
          <div className="max-w-lg w-full rounded-2xl bg-white border border-[#DADCE0] p-8 shadow-sm">
            <h1 className="text-2xl font-bold text-[#1F1F1F]">
              Algo inesperado ocorreu
            </h1>
            <p className="mt-3 text-sm text-[#5F6368] leading-relaxed">
              Não foi possível concluir a operação. Recarregue a página ou tente novamente.
            </p>
            <p className="mt-3 text-xs font-mono text-[#C5221F] break-words">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 px-5 py-2 rounded-full text-sm font-medium bg-[#1A73E8] text-white hover:bg-[#1557B0] transition-colors"
            >
              Recarregar página
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
