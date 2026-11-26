import test from 'node:test';
import assert from 'node:assert/strict';
import {
  gradeQuiz,
  gradeFinalExam,
  generateCertificateCode,
  computeCourseSummary,
  isCourseDiplomaUnlocked,
  sanitizeBlueprintString,
  FINAL_EXAM_PASS_SCORE,
  type QuizQuestion,
} from './courseProgress';

const sampleQuestions: QuizQuestion[] = Array.from({ length: 15 }, (_, idx) => ({
  id: `q-${idx + 1}`,
  chapterId: `cap-0${(idx % 9) + 1}`,
  question: `Questão ${idx + 1}`,
  options: ['A', 'B', 'C', 'D'],
  correctIndex: idx % 4,
  explanation: 'Explicação técnica fundamentada.',
}));

test('gradeQuiz computes percentage and module pass threshold (67%) for 4-question chapter quizzes', () => {
  const moduleQs = sampleQuestions.slice(0, 4);
  const pass = gradeQuiz(moduleQs, {
    'q-1': 0,
    'q-2': 1,
    'q-3': 2,
    'q-4': 0, // wrong
  });
  assert.equal(pass.correct, 3);
  assert.equal(pass.percentage, 75);
  assert.equal(pass.passed, true);

  const fail = gradeQuiz(moduleQs, {
    'q-1': 0,
    'q-2': 1,
    'q-3': 0, // wrong
    'q-4': 0, // wrong
  });
  assert.equal(fail.correct, 2);
  assert.equal(fail.percentage, 50);
  assert.equal(fail.passed, false);
});

test('gradeFinalExam requires at least 12 of 15 correct answers (80%)', () => {
  assert.equal(FINAL_EXAM_PASS_SCORE, 12);
  const elevenCorrect: Record<string, number> = {};
  for (let i = 0; i < 11; i += 1) {
    elevenCorrect[sampleQuestions[i].id] = sampleQuestions[i].correctIndex;
  }
  assert.equal(gradeFinalExam(sampleQuestions, elevenCorrect).passed, false);

  const twelveCorrect = {
    ...elevenCorrect,
    [sampleQuestions[11].id]: sampleQuestions[11].correctIndex,
  };
  const result = gradeFinalExam(sampleQuestions, twelveCorrect);
  assert.equal(result.correct, 12);
  assert.equal(result.percentage, 80);
  assert.equal(result.passed, true);
});

test('generateCertificateCode is deterministic and <= 40 chars', () => {
  const c1 = generateCertificateCode('cap-09', 'ana@exemplo.com');
  const c2 = generateCertificateCode('cap-09', 'ANA@EXEMPLO.COM ');
  assert.equal(c1, c2);
  assert.ok(c1.length <= 40);
  assert.match(c1, /^MDP-2026-CAP09-[0-9A-F]{8}$/);
});

test('computeCourseSummary aggregates 9-chapter progress and 15-question final exam certificates', () => {
  const summary = computeCourseSummary(
    ['cap-01', 'cap-02', 'cap-03'],
    {
      'cap-01': {
        chapterId: 'cap-01',
        completed: true,
        quizScore: 100,
        quizTotal: 4,
        quizCorrect: 4,
        certificateCode: 'MDP-2026-CAP01-AAAAAAAA',
        updatedAtIso: '2026-11-25T10:00:00.000Z',
      },
      'cap-02': {
        chapterId: 'cap-02',
        completed: false,
        quizScore: 50,
        quizTotal: 4,
        quizCorrect: 2,
        certificateCode: '',
        updatedAtIso: '2026-11-25T10:05:00.000Z',
      },
    },
    [
      {
        id: 'att-1',
        score: 13,
        total: 15,
        percentage: 87,
        passed: true,
        certificateCode: 'MDP-2026-FINAL-BBBBBBBB',
        createdAtIso: '2026-11-25T11:00:00.000Z',
      },
    ]
  );

  assert.equal(summary.completedChapters, 1);
  assert.equal(summary.completionPct, 33);
  assert.equal(summary.averageModuleQuizPct, 75);
  assert.equal(summary.bestFinalExamScore, 13);
  assert.equal(summary.bestFinalExamTotal, 15);
  assert.equal(summary.finalExamPassed, true);
  assert.equal(summary.allChaptersCompleted, false);
  assert.equal(summary.totalCertsEarned, 0);
  assert.equal(summary.totalCertsPossible, 1);
});

test('isCourseDiplomaUnlocked strictly requires auth + all 9 chapters + final exam passed', () => {
  assert.equal(
    isCourseDiplomaUnlocked({
      isAuthenticated: false,
      completedChapters: 9,
      totalChapters: 9,
      finalExamPassed: true,
    }),
    false
  );
  assert.equal(
    isCourseDiplomaUnlocked({
      isAuthenticated: true,
      completedChapters: 8,
      totalChapters: 9,
      finalExamPassed: true,
    }),
    false
  );
  assert.equal(
    isCourseDiplomaUnlocked({
      isAuthenticated: true,
      completedChapters: 9,
      totalChapters: 9,
      finalExamPassed: false,
    }),
    false
  );
  assert.equal(
    isCourseDiplomaUnlocked({
      isAuthenticated: true,
      completedChapters: 9,
      totalChapters: 9,
      finalExamPassed: true,
    }),
    true
  );
});

test('sanitizeBlueprintString respects maxLength and fallback', () => {
  assert.equal(sanitizeBlueprintString('   ', 80, 'Visitante'), 'Visitante');
  assert.equal(sanitizeBlueprintString('abcdef', 4), 'abcd');
});
