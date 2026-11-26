import test from 'node:test';
import assert from 'node:assert/strict';
import { INLINE_GLOSSARY_TERMS, tokenizeWithGlossary } from './glossaryTerms.ts';

test('INLINE_GLOSSARY_TERMS contains >= 55 curated technical terms with zero em-dashes', () => {
  assert.ok(INLINE_GLOSSARY_TERMS.length >= 55);
  for (const item of INLINE_GLOSSARY_TERMS) {
    assert.ok(!item.shortDef.includes('—'), `Em-dash found in ${item.id}`);
    assert.ok(item.shortDef.length >= 25, `Definition too short for ${item.id}`);
  }
});

test('tokenizeWithGlossary matches longest multi-word term before shorter substring', () => {
  const tokens = tokenizeWithGlossary(
    'Calibre o Strike Drag em 30% e use Circle Hook inline na isca natural.'
  );
  const terms = tokens.filter((t) => t.type === 'term');
  assert.equal(terms.length, 2);
  assert.equal(terms[0].type === 'term' && terms[0].entry.id, 'strike-drag');
  assert.equal(terms[1].type === 'term' && terms[1].entry.id, 'circle-hook');
});

test('tokenizeWithGlossary highlights each unique term at most once per block', () => {
  const tokens = tokenizeWithGlossary(
    'Ajuste o drag antes do arremesso e alivie o drag ao guardar a carretilha.'
  );
  const terms = tokens.filter((t) => t.type === 'term');
  assert.equal(terms.length, 1);
  assert.equal(terms[0].type === 'term' && terms[0].entry.id, 'drag');
  const reconstructed = tokens.map((t) => t.value).join('');
  assert.equal(
    reconstructed,
    'Ajuste o drag antes do arremesso e alivie o drag ao guardar a carretilha.'
  );
});

test('tokenizeWithGlossary respects Portuguese accented word boundaries', () => {
  const tokens = tokenizeWithGlossary(
    'A ressurgência traz água fria no talude, mas dragão não dispara drag.'
  );
  const ids = tokens.filter((t) => t.type === 'term').map((t) => t.entry.id);
  assert.deepEqual(ids, ['ressurgencia', 'talude', 'drag']);
});

test('tokenizeWithGlossary preserves exact original text when concatenated', () => {
  const sample =
    'No Slow Pitch Jigging com multifilamento e fluorocarbono, o barotrauma em peixe fisóclisto pede descompressor.';
  const tokens = tokenizeWithGlossary(sample);
  assert.equal(tokens.map((t) => t.value).join(''), sample);
  assert.ok(tokens.filter((t) => t.type === 'term').length >= 4);
});
