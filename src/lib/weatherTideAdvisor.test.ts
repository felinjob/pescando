import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateWaterConditions } from './weatherTideAdvisor';

test('pre-front incoming spring tide yields high activity score', () => {
  const res = evaluateWaterConditions('estuario', 'sizigia-enchente', 'pre-frente');
  assert.equal(res.activityLevel, 'Alta');
  assert.ok(res.activityScore >= 85);
  assert.match(res.whereToCast, /mangue|gamboas/i);
});

test('slack tide after cold front yields demanding conditions and slower guidance', () => {
  const res = evaluateWaterConditions('rio', 'agua-parada', 'pos-frente-fria');
  assert.equal(res.activityLevel, 'Exigente');
  assert.ok(res.activityScore <= 40);
  assert.match(res.scienceFact, /pausas/i);
});

test('beach outgoing tide targets rip current edges and troughs', () => {
  const res = evaluateWaterConditions('praia', 'sizigia-vazante', 'estavel-sol');
  assert.equal(res.activityLevel, 'Alta');
  assert.match(res.whereToCast, /sangradouros|canaletas/i);
});
