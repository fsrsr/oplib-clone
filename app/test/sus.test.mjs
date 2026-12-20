// Rows copied from the SUS 1 report table (Perhitungan SUS) to check the scoring rules.
import test from 'node:test';
import assert from 'node:assert/strict';
import { susScore, flag, summarize, answersFromCsv } from '../tools/sus-score.mjs';

test('SUS score matches the SUS 1 report rows', () => {
  assert.equal(susScore([4, 3, 3, 4, 4, 3, 4, 2, 2, 4]), 52.5); // responden 1: 53 (dibulatkan)
  assert.equal(susScore([5, 3, 5, 2, 5, 2, 5, 2, 5, 2]), 85); // responden 2
  assert.equal(susScore([5, 1, 5, 1, 5, 1, 5, 1, 5, 1]), 100); // responden 15
  assert.equal(susScore([5, 5, 5, 5, 5, 5, 5, 5, 5, 5]), 50); // responden 3
  assert.throws(() => susScore([6, 1, 5, 1, 5, 1, 5, 1, 5, 1]));
});

test('flags the same patterns as the report, summary excludes them', () => {
  assert.equal(flag([5, 1, 5, 1, 5, 1, 5, 1, 5, 1]), 'pola 5-1 berselang');
  assert.equal(flag([3, 3, 3, 3, 3, 3, 3, 3, 3, 3]), 'jawaban sama semua');
  assert.equal(flag([4, 3, 3, 4, 4, 3, 4, 2, 2, 4]), '');
  const s = summarize([[4, 3, 3, 4, 4, 3, 4, 2, 2, 4], [5, 3, 5, 2, 5, 2, 5, 2, 5, 2], [5, 1, 5, 1, 5, 1, 5, 1, 5, 1]]);
  assert.equal(s.n, 3);
  assert.equal(s.mean, (52.5 + 85 + 100) / 3);
  assert.equal(s.flagged, 1);
  assert.equal(s.cleanMean, (52.5 + 85) / 2);
  assert.equal(s.below68, 1);
});

test('reads a Google Forms CSV and finds the 10 SUS columns', () => {
  const csv = 'Timestamp,Nama,"Saya rasa, saya akan sering",Q2,Q3,Q4,Q5,Q6,Q7,Q8,Q9,Q10,Saran\n'
    + '2026/12/20,"A, B",4,3,3,4,4,3,4,2,2,4,"lebih cepat"\n'
    + '2026/12/20,C,5,1,5,1,5,1,5,1,5,1,\n';
  const r = answersFromCsv(csv);
  assert.equal(r.start, 2);
  assert.equal(r.headers[0], 'Saya rasa, saya akan sering');
  assert.deepEqual(r.answers[1], [5, 1, 5, 1, 5, 1, 5, 1, 5, 1]);
});
