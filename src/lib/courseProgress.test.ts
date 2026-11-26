import test from 'node:test';
import assert from 'node:assert/strict';
import {
  gradeQuiz,
  gradeFinalExam,
  generateCertificateCode,
  computeCourseSummary,
  isCourseDiplomaUnlocked,
  sanitizeBlueprintString,
  type QuizQuestion,
} from './courseProgress';

const sampleQuestions: QuizQuestion[] = Array.from({ length: 10 }, (_, idx) => ({
  id: `q-${idx + 1}`,
  chapterId: `cap-0${(idx % 6) + 1}`,
  question: `Questão ${idx + 1}`,
  options: ['A', 'B', 'C', 'D'],
  correctIndex: idx % 4,
  explanation: 'Explicação',
}));

test('gradeQuiz computes percentage and module pass threshold (67%)', () => {
  const moduleQs = sampleQuestions.slice(0, 3);
  const pass = gradeQuiz(moduleQs, {
    'q-1': 0,
    'q-2': 1,
    'q-3': 0, // wrong
  });
  assert.equal(pass.correct, 2);
  assert.equal(pass.percentage, 67);
  assert.equal(pass.passed, true);

  const fail = gradeQuiz(moduleQs, {
    'q-1': 0,
    'q-2': 0,
    'q-3': 0,
  });
  assert.equal(fail.correct, 1);
  assert.equal(fail.passed, false);
});

test('gradeFinalExam requires at least 7 of 10 correct answers', () => {
  const sixCorrect: Record<string, number> = {};
  for (let i = 0; i < 6; i += 1) {
    sixCorrect[sampleQuestions[i].id] = sampleQuestions[i].correctIndex;
  }
  assert.equal(gradeFinalExam(sampleQuestions, sixCorrect).passed, false);

  const sevenCorrect = { ...sixCorrect, [sampleQuestions[6].id]: sampleQuestions[6].correctIndex };
  const result = gradeFinalExam(sampleQuestions, sevenCorrect);
  assert.equal(result.correct, 7);
  assert.equal(result.percentage, 70);
  assert.equal(result.passed, true);
});

test('generateCertificateCode is deterministic and <= 40 chars', () => {
  const c1 = generateCertificateCode('cap-02', 'ana@exemplo.com');
  const c2 = generateCertificateCode('cap-02', 'ANA@EXEMPLO.COM ');
  assert.equal(c1, c2);
  assert.ok(c1.length <= 40);
  assert.match(c1, /^MDP-2026-CAP02-[0-9A-F]{8}$/);
});

test('computeCourseSummary aggregates chapter progress and final exam certificates', () => {
  const summary = computeCourseSummary(
    ['cap-01', 'cap-02', 'cap-03'],
    {
      'cap-01': {
        chapterId: 'cap-01',
        completed: true,
        quizScore: 100,
        quizTotal: 3,
        quizCorrect: 3,
        certificateCode: 'MDP-2026-CAP01-AAAAAAAA',
        updatedAtIso: '2026-11-25T10:00:00.000Z',
      },
      'cap-02': {
        chapterId: 'cap-02',
        completed: false,
        quizScore: 33,
        quizTotal: 3,
        quizCorrect: 1,
        certificateCode: '',
        updatedAtIso: '2026-11-25T10:05:00.000Z',
      },
    },
    [
      {
        id: 'att-1',
        score: 8,
        total: 10,
        percentage: 80,
        passed: true,
        certificateCode: 'MDP-2026-FINAL-BBBBBBBB',
        createdAtIso: '2026-11-25T11:00:00.000Z',
      },
    ]
  );

  assert.equal(summary.completedChapters, 1);
  assert.equal(summary.completionPct, 33);
  assert.equal(summary.averageModuleQuizPct, 67);
  assert.equal(summary.bestFinalExamScore, 8);
  assert.equal(summary.finalExamPassed, true);
  assert.equal(summary.allChaptersCompleted, false);
  assert.equal(summary.totalCertsEarned, 0);
  assert.equal(summary.totalCertsPossible, 1);
});

test('isCourseDiplomaUnlocked strictly requires auth + all chapters + final exam passed', () => {
  assert.equal(
    isCourseDiplomaUnlocked({
      isAuthenticated: false,
      completedChapters: 7,
      totalChapters: 7,
      finalExamPassed: true,
    }),
    false
  );
  assert.equal(
    isCourseDiplomaUnlocked({
      isAuthenticated: true,
      completedChapters: 6,
      totalChapters: 7,
      finalExamPassed: true,
    }),
    false
  );
  assert.equal(
    isCourseDiplomaUnlocked({
      isAuthenticated: true,
      completedChapters: 7,
      totalChapters: 7,
      finalExamPassed: false,
    }),
    false
  );
  assert.equal(
    isCourseDiplomaUnlocked({
      isAuthenticated: true,
      completedChapters: 7,
      totalChapters: 7,
      finalExamPassed: true,
    }),
    true
  );
});

test('sanitizeBlueprintString respects maxLength and fallback', () => {
  assert.equal(sanitizeBlueprintString('   ', 80, 'Visitante'), 'Visitante');
  assert.equal(sanitizeBlueprintString('abcdef', 4), 'abcd');
});
