import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BIOME_INSIGNIAS,
  LURE_CADENCES,
  NOBLE_FISH_STAMPS,
  evaluateCadenceTap,
  resolveNobleFishStamp,
} from './diplomaStamps';

test('resolveNobleFishStamp returns matching stamp and safely falls back to default', () => {
  assert.equal(NOBLE_FISH_STAMPS.length, 3);
  assert.equal(resolveNobleFishStamp('dourado-rio').name, 'Dourado');
  assert.equal(resolveNobleFishStamp('robalo-flecha').name, 'Robalo-Flecha');
  assert.equal(resolveNobleFishStamp('invalido').id, 'marlin-azul');
  assert.equal(resolveNobleFishStamp(null).id, 'marlin-azul');
});

test('BIOME_INSIGNIAS maps all 9 cumulative course chapters with unique stamp codes', () => {
  assert.equal(BIOME_INSIGNIAS.length, 9);
  const codes = new Set(BIOME_INSIGNIAS.map((i) => i.stampCode));
  const chapters = BIOME_INSIGNIAS.map((i) => i.chapterId);
  assert.equal(codes.size, 9);
  assert.deepEqual(chapters, [
    'cap-01',
    'cap-02',
    'cap-03',
    'cap-04',
    'cap-05',
    'cap-06',
    'cap-07',
    'cap-08',
    'cap-09',
  ]);
});

test('evaluateCadenceTap classifies ideal, too fast, and too slow intervals accurately', () => {
  const zara = LURE_CADENCES.find((c) => c.id === 'zara')!;
  assert.equal(evaluateCadenceTap(zara, 500).status, 'ideal');
  assert.equal(evaluateCadenceTap(zara, 200).status, 'fast');
  assert.equal(evaluateCadenceTap(zara, 1100).status, 'slow');
});
