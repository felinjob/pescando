import test from 'node:test';
import assert from 'node:assert/strict';
import { recommendLureStrategy } from './lureAdvisor';

test('cold front in midwater recommends suspending jerkbait with long pauses', () => {
  const advice = recommendLureStrategy('clear', 'cold-front', 'midwater');
  assert.match(advice.lureFamily, /Suspending/i);
  assert.match(advice.retrieveCadence, /4 a 8 segundos/i);
});

test('muddy surface water recommends high-vibration lure and high-contrast color', () => {
  const advice = recommendLureStrategy('muddy', 'warm-active', 'surface');
  assert.match(advice.lureFamily, /Popper|Hélice/i);
  assert.match(advice.colorPalette, /Preta|chartreuse/i);
});

test('bottom warm water mentions fall strike and optical rationale', () => {
  const advice = recommendLureStrategy('stained', 'warm-active', 'bottom');
  assert.match(advice.retrieveCadence, /descida/i);
  assert.match(advice.rationale, /vermelha/i);
});
