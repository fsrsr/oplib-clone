// Scenarios taken from the interview findings (Laporan Akhir, Insight 1).
import test from 'node:test';
import assert from 'node:assert/strict';
import { CATALOG_ITEMS } from '../src/catalog-data.mjs';
import { buildIndex, search, stem, editDistance, highlight, snippet, suggest, didYouMean, pushRecent } from '../src/search.mjs';

const index = buildIndex(CATALOG_ITEMS);
const titles = (r, n = 5) => r.results.slice(0, n).map((x) => x.item.title);

test('dataset has about 220 items with unique ids', () => {
  assert.ok(CATALOG_ITEMS.length >= 200 && CATALOG_ITEMS.length <= 260, `got ${CATALOG_ITEMS.length}`);
  assert.equal(CATALOG_ITEMS[0].id, '260000'); // ids of the first batch must not shift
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

// Data coverage: common topics must return enough items for ranking and filters to be visible.
test('common topics return at least 5 results', () => {
  const qs = ['cyber', 'siber', 'cyber security', 'cloud computing', 'supply chain', 'rantai pasok', 'media sosial',
    'machine learning', 'pembelajaran mesin', 'python', 'keamanan jaringan', 'cobit 2019', 'umkm', 'user experience',
    'internet of things', 'game', 'fintech', 'akuntansi', 'sdm', 'kecerdasan buatan'];
  const thin = qs.map((q) => [q, search(index, q).total]).filter(([, n]) => n < 5);
  assert.deepEqual(thin, []);
});

test('every subject has at least 3 items (except fiction)', () => {
  const count = {};
  CATALOG_ITEMS.forEach((i) => { count[i.subject] = (count[i.subject] || 0) + 1; });
  const thin = Object.entries(count).filter(([s, n]) => n < 3 && s !== 'Fiksi');
  assert.deepEqual(thin, []);
});

test('a word inside a synonym phrase is not expanded on its own', () => {
  // "pembelajaran mesin" = machine learning, so education items must not rank on top.
  const top = search(index, 'pembelajaran mesin').results.slice(0, 5).map((x) => x.item.subject);
  assert.ok(top.every((s) => s !== 'Teknologi Pendidikan'), top.join(', '));
  // "pengalaman pengguna" must not match every "menggunakan".
  assert.ok(search(index, 'pengalaman pengguna').total <= 15);
  // "usability" must not drag in "menggunakan" either.
  assert.ok(search(index, 'usability').total <= 15);
});

test('recent searches: newest first, no duplicates, max 5 (SUS 1 feedback: rekomendasi pencarian)', () => {
  let r = [];
  for (const q of ['python', 'cyber', 'UMKM', ' ', 'Python', 'cloud', 'cobit', 'iot']) r = pushRecent(r, q);
  assert.deepEqual(r, ['iot', 'cobit', 'cloud', 'Python', 'UMKM']);
});
