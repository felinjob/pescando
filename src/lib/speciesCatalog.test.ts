import test from 'node:test';
import assert from 'node:assert/strict';
import speciesData from '../data/species.json' with { type: 'json' };
import {
  filterAndPaginateSpecies,
  sortSpeciesAlphabetically,
  type SpeciesRecord,
} from './speciesCatalog.ts';

const ALL = speciesData as SpeciesRecord[];

test('sortSpeciesAlphabetically orders all 22 species A-Z in pt-BR', () => {
  const sorted = sortSpeciesAlphabetically(ALL);
  assert.equal(sorted.length, 22);
  assert.equal(sorted[0].commonName, 'Anchova');
  assert.equal(sorted[sorted.length - 1].commonName, 'Xaréu-Branco & Xaréu-Olhudo');
});

test('filterAndPaginateSpecies returns 6 per page across 4 pages', () => {
  const page1 = filterAndPaginateSpecies(ALL, { page: 1, pageSize: 6 });
  assert.equal(page1.totalItems, 22);
  assert.equal(page1.totalPages, 4);
  assert.equal(page1.items.length, 6);
  assert.equal(page1.items[0].commonName, 'Anchova');

  const page4 = filterAndPaginateSpecies(ALL, { page: 4, pageSize: 6 });
  assert.equal(page4.items.length, 4);
  assert.equal(page4.items[3].commonName, 'Xaréu-Branco & Xaréu-Olhudo');
});

test('filterAndPaginateSpecies filters by biome, letter, and clamps invalid pages', () => {
  const ocean = filterAndPaginateSpecies(ALL, { biome: 'Oceânico', page: 99, pageSize: 6 });
  assert.equal(ocean.totalItems, 7);
  assert.equal(ocean.page, 2);
  assert.equal(ocean.items.length, 1);

  const letterT = filterAndPaginateSpecies(ALL, { letter: 'T', page: 1, pageSize: 6 });
  assert.ok(letterT.totalItems >= 4);
  assert.ok(letterT.items.every((sp) => sp.commonName.toUpperCase().startsWith('T')));
});
