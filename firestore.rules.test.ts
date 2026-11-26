import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const rulesText = fs.readFileSync('firestore.rules', 'utf8');

test('Firestore rules enforce default deny and rules_version 2', () => {
  assert.match(rulesText, /rules_version\s*=\s*'2';/);
  assert.match(rulesText, /match \/\{document=\*\*\}\s*\{\s*allow read, write: if false;\s*\}/);
});

test('Firestore rules cover all 3 blueprint collections with verified owner isolation', () => {
  assert.match(rulesText, /match \/users\/\{userId\}/);
  assert.match(rulesText, /match \/chapterProgress\/\{chapterId\}/);
  assert.match(rulesText, /match \/examAttempts\/\{attemptId\}/);
  assert.match(rulesText, /request\.auth\.token\.email_verified == true/);
});

test('Firestore rules enforce validation blueprints, 15-question exam bounds, immutable exam attempts, and secure list queries', () => {
  assert.match(rulesText, /isValidStudentProfile\(incoming\(\), userId\)/);
  assert.match(rulesText, /isValidChapterProgress\(incoming\(\), userId, chapterId\)/);
  assert.match(rulesText, /isValidExamAttempt\(incoming\(\), userId\)/);
  assert.match(rulesText, /data\.total >= 10 && data\.total <= 20/);
  assert.match(rulesText, /data\.score >= 0 && data\.score <= data\.total/);
  assert.match(rulesText, /incoming\(\)\.email == existing\(\)\.email/);
  assert.match(rulesText, /allow list: if isOwner\(userId\) && resource\.data\.userId == request\.auth\.uid;/);
  assert.match(rulesText, /allow list: if false;/);
});
