import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  auditFullIgfaRig,
  calculateBfsRotationalInertia,
  calculateLineHydrodynamicDrag,
  calculateRetrievalSpeed,
  calculateShockLeader,
  calculateSpoolDragByRadius,
  estimatePeLine,
  evaluateCrimpAndGalvanic,
  matchAfftaFlyLine,
  recommendSlowJigGrams,
} from './fishingMath';

test('calculateSpoolDragByRadius matches textbook 50W inverse radius curve', () => {
  const full = calculateSpoolDragByRadius(50, 15, 100);
  assert.equal(full.effectiveDragLb, 15.0);
  assert.equal(full.lineVolumeRemainingPct, 100);
  assert.equal(full.alertZone, 'nominal');

  const half = calculateSpoolDragByRadius(50, 15, 45);
  assert.equal(half.effectiveDragLb, 33.3);
  assert.equal(half.alertZone, 'warning');

  const nearArbor = calculateSpoolDragByRadius(50, 15, 35);
  assert.equal(nearArbor.effectiveDragLb, 42.9);
  assert.equal(nearArbor.alertZone, 'critical');
});

test('calculateBfsRotationalInertia shows major inertia drop vs standard deep spool', () => {
  const bfs = calculateBfsRotationalInertia(6.0, 2.0, 14.5, 3.0);
  assert.ok(bfs.inertiaGmm2 < 900);
  assert.ok(bfs.reductionPct >= 70);
  assert.equal(bfs.backlashRisk, 'baixo');
});

test('calculateLineHydrodynamicDrag & recommendSlowJigGrams verify PE advantage in deep current', () => {
  const drag = calculateLineHydrodynamicDrag(300, 2.1, 0.8, 3.0);
  assert.ok(drag.monoForceN > 160);
  assert.ok(drag.peForceN < drag.monoForceN * 0.45);
  assert.ok(drag.reductionPct >= 60);

  const spj = recommendSlowJigGrams(150, 1.2);
  assert.ok(spj.idealGrams >= 500 && spj.idealGrams <= 650);
});

test('matchAfftaFlyLine & auditFullIgfaRig validate official AFFTA and IGFA limits', () => {
  const fly8 = matchAfftaFlyLine(8);
  assert.equal(fly8.nominalGrains, 210);
  assert.equal(fly8.minGrains, 202);
  assert.equal(fly8.maxGrains, 218);

  const freshLightFail = auditFullIgfaRig('freshwater', 20, 1.8, 1.5);
  assert.equal(freshLightFail.doubleLineOk, true);
  assert.equal(freshLightFail.leaderOk, true);
  assert.equal(freshLightFail.combinedOk, false); // 3.30 m > 3.04 m (10 ft)
  assert.equal(freshLightFail.allCompliant, false);

  const saltHeavyPass = auditFullIgfaRig('saltwater', 50, 6.0, 5.5);
  assert.equal(saltHeavyPass.allCompliant, true); // 11.5 m <= 12.19 m (40 ft)
});

test('evaluateCrimpAndGalvanic flags aluminum-on-stainless galvanic corrosion and copper-on-mono crushing', () => {
  const galvanicBad = evaluateCrimpAndGalvanic('stainless-cable', 1.2, 'aluminum-double');
  assert.equal(galvanicBad.galvanicSafe, false);

  const crushBad = evaluateCrimpAndGalvanic('mono-fluoro', 1.4, 'copper-black-brass');
  assert.equal(crushBad.galvanicSafe, false);

  const good = evaluateCrimpAndGalvanic('mono-fluoro', 1.4, 'aluminum-double');
  assert.equal(good.galvanicSafe, true);
  assert.equal(good.recommendedSleeveMm, 1.55);
});

test('estimatePeLine, calculateRetrievalSpeed, calculateShockLeader compute exact tackle specs', () => {
  const pe4 = estimatePeLine(4);
  assert.equal(pe4.diameterMm, 0.33);

  const cpt = calculateRetrievalSpeed(54, 6.2);
  assert.ok(cpt.cptCm > 100 && cpt.cptCm < 110);

  const shock = calculateShockLeader(150, 4.2);
  assert.equal(shock.recommendedLb, 55);
  assert.equal(shock.recommendedLengthM, 9.9);
});

test('all 9 textbook chapters include activeRecall and zero Ato I..V labels', () => {
  const files = ['chaptersPart1.ts', 'chaptersPart2.ts', 'chaptersPart3.ts'];
  let activeRecallBlocks = 0;
  for (const f of files) {
    const content = fs.readFileSync(path.resolve(process.cwd(), 'src/data', f), 'utf8');
    assert.ok(!content.includes('actLabel'), `${f} still contains actLabel`);
    assert.ok(!/Ato\s+(I|II|III|IV|V)\b/.test(content), `${f} still contains Ato I..V prefix`);
    const matches = content.match(/activeRecall:\s*\[/g);
    activeRecallBlocks += matches ? matches.length : 0;
  }
  assert.equal(activeRecallBlocks, 9, 'Expected all 9 chapters to include activeRecall');
});
