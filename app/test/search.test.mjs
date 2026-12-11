// Scenarios taken from the interview findings (Laporan Akhir, Insight 1).
import test from 'node:test';
import assert from 'node:assert/strict';
import { CATALOG_ITEMS } from '../src/catalog-data.mjs';
import { buildIndex, search, stem, editDistance, highlight, snippet, suggest, didYouMean } from '../src/search.mjs';

const index = buildIndex(CATALOG_ITEMS);
const titles = (r, n = 5) => r.results.slice(0, n).map((x) => x.item.title);

test('dataset is around 80 items', () => {
  assert.ok(CATALOG_ITEMS.length >= 75, `only ${CATALOG_ITEMS.length}`);
  assert.equal(new Set(CATALOG_ITEMS.map((i) => i.id)).size, CATALOG_ITEMS.length);
});

test('stemmer joins Indonesian word forms', () => {
  assert.equal(stem('keamanan'), stem('pengamanan'));
  assert.equal(stem('jaringan'), stem('jaringannya'));
  assert.equal(stem('networks'), 'network');
});

test('edit distance: adjacent swap = 1, "phyton" vs "python" = 2', () => {
  assert.equal(editDistance('pyhton', 'python'), 1);
  assert.equal(editDistance('phyton', 'python'), 2);
});

test('typo "phyton" (Faishal R8) returns Python results and a correction', () => {
  const r = search(index, 'phyton');
  assert.equal(r.correctedQuery, 'python');
  assert.ok(r.total >= 5);
  assert.match(r.results[0].item.title + r.results[0].item.keywords.join(' '), /python/i);
});

test('exact mode keeps the typo (user can opt out of correction)', () => {
  assert.equal(search(index, 'phyton', { exact: true }).total, 0);
});

test('English query finds Indonesian title (synonyms ID<->EN)', () => {
  const r = search(index, 'network security');
  assert.ok(titles(r).some((t) => /Keamanan Jaringan/i.test(t)), titles(r).join('\n'));
});

test('Indonesian query finds English title', () => {
  const r = search(index, 'pembelajaran mesin');
  assert.ok(r.results.some((x) => /Machine Learning/i.test(x.item.title)));
});

test('"keamanan" also matches "pengamanan" and "security"', () => {
  const t = search(index, 'keamanan').results.map((x) => x.item.title);
  assert.ok(t.some((x) => /Pengamanan/.test(x)));
  assert.ok(t.some((x) => /Security/.test(x)));
});

test('relevance: title matches rank above abstract-only matches', () => {
  const r = search(index, 'cobit');
  const firstAbstractOnly = r.results.findIndex((x) => !/cobit/i.test(x.item.title));
  const lastTitle = r.results.map((x) => /cobit/i.test(x.item.title)).lastIndexOf(true);
  assert.ok(firstAbstractOnly === -1 || lastTitle < firstAbstractOnly);
});

test('multi-word query prefers documents covering all words', () => {
  const r = search(index, 'aplikasi kesehatan ibu hamil');
  assert.match(r.results[0].item.title, /Ibu Hamil/);
});

test('filters and facet counts', () => {
  const all = search(index, 'python');
  const sk = search(index, 'python', { filters: { type: ['skripsi'] } });
  assert.ok(sk.total > 0 && sk.total < all.total);
  assert.ok(sk.results.every((x) => x.item.type === 'skripsi'));
  const facet = all.facets.type.find((f) => f.value === 'skripsi');
  assert.equal(facet.count, sk.total);
  const recent = search(index, '', { filters: { year: ['5'] } });
  assert.ok(recent.results.every((x) => x.item.year > 2021));
});

test('year in the query boosts that year', () => {
  const r = search(index, 'skripsi 2025');
  assert.equal(r.results[0].item.year, 2025);
});

test('nonsense query gives zero results and suggestions', () => {
  const r = search(index, 'qwzx blorft');
  assert.equal(r.total, 0);
  assert.ok(Array.isArray(didYouMean(index, 'qwzx blorft')));
});

test('highlight and snippet escape HTML and mark matches', () => {
  const terms = search(index, 'python').terms;
  assert.equal(highlight('<b>Python</b>', terms), '&lt;b&gt;<mark>Python</mark>&lt;/b&gt;');
  assert.ok(snippet('Kalimat pertama. Ini tentang Python dan data.', terms).includes('Python'));
});

test('autocomplete suggests topics and titles', () => {
  const s = suggest(index, 'machi');
  assert.ok(s.topics.some((t) => t.includes('machine learning')));
});
