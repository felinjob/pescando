import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateStrikeDrag,
  calculateEmptySpoolTension,
  auditIgfaRig,
  estimatePeLine,
  calculateRetrievalSpeed,
  recommendSlowJigGrams,
  calculateShockLeader,
  assessRodStress,
} from './fishingMath';

test('calculateStrikeDrag computes 25%-30%-33% of IGFA line class', () => {
  const drag = calculateStrikeDrag(50);
  assert.equal(drag.minLb, 12.5);
  assert.equal(drag.targetLb, 15.0);
  assert.equal(drag.maxLb, 16.5);
  assert.equal(drag.targetKg, 6.8);
});

test('calculateEmptySpoolTension doubles drag at 50% fill and flags danger at <= 40%', () => {
  const half = calculateEmptySpoolTension(50, 50, 0.3);
  assert.equal(half.effectiveTensionLb, 30);
  assert.equal(half.ratioOfClassPct, 60);
  assert.equal(half.isDangerZone, false);

  const critical = calculateEmptySpoolTension(50, 35, 0.3);
  assert.equal(critical.isDangerZone, true);
  assert.ok(critical.ratioOfClassPct >= 75);
});

test('auditIgfaRig enforces <=20lb vs >20lb double-line and leader caps', () => {
  const okHeavy = auditIgfaRig(50, 3.05, 9.14);
  assert.equal(okHeavy.allCompliant, true);
  assert.equal(okHeavy.combinedM, 12.19);

  const dqLight = auditIgfaRig(16, 4.6, 2.0);
  assert.equal(dqLight.allCompliant, false);
  assert.equal(dqLight.doubleLineOk, false);
  assert.equal(dqLight.combinedOk, false);
});

test('estimatePeLine and calculateRetrievalSpeed return realistic tackle metrics', () => {
  const pe2 = estimatePeLine(2.0);
  assert.equal(pe2.diameterMm, 0.233);
  assert.equal(pe2.strength4xLb, 20);
  assert.equal(pe2.strength8xLb, 27);

  const speed = calculateRetrievalSpeed(60, 5.0);
  assert.equal(speed.cptCm, 94.2);
  assert.equal(speed.metersPerMinuteAt60Rpm, 56.5);
});

test('recommendSlowJigGrams and calculateShockLeader compute sensible recommendations', () => {
  const jig = recommendSlowJigGrams(90, 1.0);
  assert.equal(jig.idealGrams, 300);

  const leader = calculateShockLeader(120, 4.2);
  assert.equal(leader.recommendedLb, 45);
  assert.equal(leader.recommendedLengthM, 9.9);
});

test('assessRodStress detects high-sticking at steep angles under load', () => {
  const danger = assessRodStress('extra-fast', 75, 7);
  assert.equal(danger.riskLevel, 'high-sticking');

  const safe = assessRodStress('moderate', 45, 4);
  assert.equal(safe.riskLevel, 'nominal');
});
