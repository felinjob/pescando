import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  getDocFromServer,
  setDoc,
  updateDoc,
  collection,
  query,
  where,
  onSnapshot,
  serverTimestamp,
  type Unsubscribe,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import {
  sanitizeBlueprintString,
  type ChapterProgressRecord,
  type ExamAttemptRecord,
} from './courseProgress';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
void testConnection();

export async function signInWithGoogleAccount(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signOutAccount(): Promise<void> {
  await signOut(auth);
}

export async function ensureStudentProfile(user: User): Promise<void> {
  const path = `users/${user.uid}`;
  const ref = doc(db, 'users', user.uid);
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        uid: user.uid,
        displayName: sanitizeBlueprintString(user.displayName || 'Estudante', 80, 'Estudante'),
        email: sanitizeBlueprintString(user.email || 'estudante@pesca.app', 160, 'estudante@pesca.app'),
        studyMode: false,
        checklistSteps: [],
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function updateStudentProfilePreferences(
  userId: string,
  payload: { displayName?: string; studyMode?: boolean; checklistSteps?: string[] }
): Promise<void> {
  const path = `users/${userId}`;
  const ref = doc(db, 'users', userId);
  try {
    const updates: Record<string, unknown> = {
      updatedAt: serverTimestamp(),
    };
    if (typeof payload.displayName === 'string') {
      updates.displayName = sanitizeBlueprintString(payload.displayName, 80, 'Estudante');
    }
    if (typeof payload.studyMode === 'boolean') {
      updates.studyMode = payload.studyMode;
    }
    if (Array.isArray(payload.checklistSteps)) {
      updates.checklistSteps = payload.checklistSteps
        .slice(0, 10)
        .map((s) => sanitizeBlueprintString(s, 40, 'step'));
    }
    await updateDoc(ref, updates);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function saveChapterProgressToCloud(
  userId: string,
  record: ChapterProgressRecord
): Promise<void> {
  const path = `users/${userId}/chapterProgress/${record.chapterId}`;
  const ref = doc(db, 'users', userId, 'chapterProgress', record.chapterId);
  try {
    const existingSnap = await getDoc(ref);
    if (!existingSnap.exists()) {
      await setDoc(ref, {
        userId,
        chapterId: record.chapterId,
        completed: record.completed,
        quizScore: Math.max(0, Math.min(100, Math.round(record.quizScore))),
        quizTotal: Math.max(1, Math.min(20, Math.round(record.quizTotal))),
        quizCorrect: Math.max(0, Math.min(record.quizTotal, Math.round(record.quizCorrect))),
        certificateCode: sanitizeBlueprintString(record.certificateCode, 40, ''),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        completed: record.completed,
        quizScore: Math.max(0, Math.min(100, Math.round(record.quizScore))),
        quizTotal: Math.max(1, Math.min(20, Math.round(record.quizTotal))),
        quizCorrect: Math.max(0, Math.min(record.quizTotal, Math.round(record.quizCorrect))),
        certificateCode: sanitizeBlueprintString(record.certificateCode, 40, ''),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveExamAttemptToCloud(
  userId: string,
  attempt: ExamAttemptRecord
): Promise<void> {
  const safeId = attempt.id.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64) || `att_${Date.now()}`;
  const path = `users/${userId}/examAttempts/${safeId}`;
  const ref = doc(db, 'users', userId, 'examAttempts', safeId);
  try {
    await setDoc(ref, {
      userId,
      score: Math.max(0, Math.min(10, Math.round(attempt.score))),
      total: 10,
      percentage: Math.max(0, Math.min(100, Math.round(attempt.percentage))),
      passed: Boolean(attempt.passed),
      certificateCode: sanitizeBlueprintString(attempt.certificateCode, 40, ''),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export function subscribeToStudentProgress(
  userId: string,
  callbacks: {
    onProfile: (data: { displayName: string; studyMode: boolean; checklistSteps: string[] }) => void;
    onChapters: (chapters: Record<string, ChapterProgressRecord>) => void;
    onExams: (attempts: ExamAttemptRecord[]) => void;
    onError?: (err: Error) => void;
  }
): () => void {
  const unsubs: Unsubscribe[] = [];

  const profilePath = `users/${userId}`;
  unsubs.push(
    onSnapshot(
      doc(db, 'users', userId),
      (snap) => {
        if (snap.exists()) {
          const d = snap.data();
          callbacks.onProfile({
            displayName: typeof d.displayName === 'string' ? d.displayName : 'Estudante',
            studyMode: Boolean(d.studyMode),
            checklistSteps: Array.isArray(d.checklistSteps) ? d.checklistSteps : [],
          });
        }
      },
      (err) => {
        try {
          handleFirestoreError(err, OperationType.GET, profilePath);
        } catch (wrapped) {
          callbacks.onError?.(wrapped as Error);
        }
      }
    )
  );

  const chapterPath = `users/${userId}/chapterProgress`;
  unsubs.push(
    onSnapshot(
      query(collection(db, 'users', userId, 'chapterProgress'), where('userId', '==', userId)),
      (snap) => {
        const next: Record<string, ChapterProgressRecord> = {};
        snap.forEach((docSnap) => {
          const d = docSnap.data();
          const ts = d.updatedAt?.toDate ? d.updatedAt.toDate().toISOString() : new Date().toISOString();
          next[docSnap.id] = {
            chapterId: String(d.chapterId || docSnap.id),
            completed: Boolean(d.completed),
            quizScore: Number(d.quizScore || 0),
            quizTotal: Number(d.quizTotal || 3),
            quizCorrect: Number(d.quizCorrect || 0),
            certificateCode: String(d.certificateCode || ''),
            updatedAtIso: ts,
          };
        });
        callbacks.onChapters(next);
      },
      (err) => {
        try {
          handleFirestoreError(err, OperationType.LIST, chapterPath);
        } catch (wrapped) {
          callbacks.onError?.(wrapped as Error);
        }
      }
    )
  );

  const examPath = `users/${userId}/examAttempts`;
  unsubs.push(
    onSnapshot(
      query(collection(db, 'users', userId, 'examAttempts'), where('userId', '==', userId)),
      (snap) => {
        const list: ExamAttemptRecord[] = [];
        snap.forEach((docSnap) => {
          const d = docSnap.data();
          const ts = d.createdAt?.toDate ? d.createdAt.toDate().toISOString() : new Date().toISOString();
          list.push({
            id: docSnap.id,
            score: Number(d.score || 0),
            total: Number(d.total || 10),
            percentage: Number(d.percentage || 0),
            passed: Boolean(d.passed),
            certificateCode: String(d.certificateCode || ''),
            createdAtIso: ts,
          });
        });
        list.sort((a, b) => b.createdAtIso.localeCompare(a.createdAtIso));
        callbacks.onExams(list);
      },
      (err) => {
        try {
          handleFirestoreError(err, OperationType.LIST, examPath);
        } catch (wrapped) {
          callbacks.onError?.(wrapped as Error);
        }
      }
    )
  );

  return () => {
    unsubs.forEach((fn) => fn());
  };
}
