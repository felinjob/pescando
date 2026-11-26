import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import speciesData from '../data/species.json' with { type: 'json' };
import {
  filterAndPaginateSpecies,
  sortSpeciesAlphabetically,
  type SpeciesRecord,
} from './speciesCatalog.ts';

const ALL = speciesData as SpeciesRecord[];

test('sortSpeciesAlphabetically orders all 47 individual species A-Z in pt-BR with zero merged cards', () => {
  const sorted = sortSpeciesAlphabetically(ALL);
  assert.equal(sorted.length, 47);
  assert.equal(sorted[0].commonName, 'Anchova');
  assert.equal(sorted[sorted.length - 1].commonName, 'Xaréu-Olhudo');
  for (const sp of sorted) {
    assert.ok(!sp.commonName.includes('&'), `Unexpected merged card: ${sp.commonName}`);
  }
});

test('all 47 species map to real watercolor .jpg files on disk with zero flat vector SVGs', () => {
  const speciesImagesSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/data/speciesImages.ts'),
    'utf8'
  );
  assert.ok(
    !speciesImagesSrc.includes('data:image/svg'),
    'speciesImages.ts must not contain inline SVG data URIs'
  );
  assert.ok(
    !speciesImagesSrc.includes('speciesSvgPlates'),
    'speciesImages.ts must not reference obsolete speciesSvgPlates'
  );

  // Every species ID in species.json must appear in SPECIES_PLATES mapping
  for (const sp of ALL) {
    const escaped = sp.id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const keyRegex = new RegExp(`['"]?${escaped}['"]?\\s*:`);
    assert.ok(
      keyRegex.test(speciesImagesSrc),
      `Missing SPECIES_PLATES entry for species.json id "${sp.id}"`
    );
  }

  // Every imported .jpg asset in speciesImages.ts must exist on disk and be non-empty
  const importRegex = /from\s+['"]\.\.\/assets\/images\/([^'"]+\.jpg)['"]/g;
  let match: RegExpExecArray | null;
  let count = 0;
  while ((match = importRegex.exec(speciesImagesSrc)) !== null) {
    count += 1;
    const filePath = path.resolve(process.cwd(), 'src/assets/images', match[1]);
    assert.ok(fs.existsSync(filePath), `Missing image asset on disk: ${match[1]}`);
    const stat = fs.statSync(filePath);
    assert.ok(stat.size > 10_000, `Unexpectedly tiny image asset: ${match[1]} (${stat.size}B)`);
  }
  assert.equal(count, 47, 'Expected 47 individual .jpg imports in speciesImages.ts');
});

test('filterAndPaginateSpecies paginates cleanly and supports legalRegime filtering', () => {
  const page1 = filterAndPaginateSpecies(ALL, { page: 1, pageSize: 9 });
  assert.equal(page1.totalItems, 47);
  assert.equal(page1.totalPages, 6);
  assert.equal(page1.items.length, 9);
  assert.equal(page1.items[0].commonName, 'Anchova');

  const page6 = filterAndPaginateSpecies(ALL, { page: 6, pageSize: 9 });
  assert.equal(page6.items.length, 2);

  const banned = filterAndPaginateSpecies(ALL, { legalRegime: 'proibida', pageSize: 20 });
  assert.ok(banned.totalItems >= 4);
  assert.ok(banned.items.some((sp) => sp.id === 'pargo-verdadeiro'));
  assert.ok(banned.items.some((sp) => sp.id === 'mero'));
});

test('filterAndPaginateSpecies filters by biome, letter, and clamps invalid pages', () => {
  const ocean = filterAndPaginateSpecies(ALL, { biome: 'Oceânico', page: 99, pageSize: 6 });
  assert.equal(ocean.totalItems, 12);
  assert.equal(ocean.page, 2);
  assert.equal(ocean.items.length, 6);

  const letterT = filterAndPaginateSpecies(ALL, { letter: 'T', page: 1, pageSize: 20 });
  assert.ok(letterT.totalItems >= 8);
  assert.ok(letterT.items.every((sp) => sp.commonName.toUpperCase().startsWith('T')));
});
