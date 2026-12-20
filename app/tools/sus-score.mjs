// SUS scoring for a Google Forms CSV export, using the same rules and checks as the SUS 1 report.
// Usage: node tools/sus-score.mjs jawaban.csv [--start N]
//   --start N  zero-based column of SUS item 1 (default: first column whose answers are all 1–5)
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export function parseCsv(text) {
  const rows = []; let row = []; let cell = ''; let q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') q = false;
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(cell); rows.push(row); row = []; cell = '';
    } else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.filter((r) => r.some((x) => x.trim()));
}

// Odd items: answer - 1. Even items: 5 - answer. Sum × 2.5.
export function susScore(a) {
  if (a.length !== 10 || a.some((x) => !Number.isInteger(x) || x < 1 || x > 5)) throw new Error(`jawaban tidak valid: ${a.join(',')}`);
  return a.reduce((s, x, i) => s + (i % 2 === 0 ? x - 1 : 5 - x), 0) * 2.5;
}

// Patterns the SUS 1 report flagged: 5-1-5-1 alternating, or the same answer on every item.
export function flag(a) {
  if (a.every((x, i) => x === (i % 2 === 0 ? 5 : 1))) return 'pola 5-1 berselang';
  if (a.every((x) => x === a[0])) return 'jawaban sama semua';
  return '';
}

const median = (xs) => { const s = [...xs].sort((a, b) => a - b); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;

export function summarize(answers) {
  const rows = answers.map((a, i) => ({ no: i + 1, answers: a, score: susScore(a), flag: flag(a) }));
  const scores = rows.map((r) => r.score);
  const clean = rows.filter((r) => !r.flag).map((r) => r.score);
  return {
    rows,
    n: rows.length,
    mean: mean(scores),
    median: median(scores),
    min: Math.min(...scores),
    max: Math.max(...scores),
    below68: scores.filter((s) => s < 68).length,
    atLeast803: scores.filter((s) => s >= 80.3).length,
    flagged: rows.filter((r) => r.flag).length,
    cleanN: clean.length,
    cleanMean: clean.length ? mean(clean) : NaN,
    cleanMedian: clean.length ? median(clean) : NaN,
  };
}

export function answersFromCsv(text, start) {
  const [head, ...body] = parseCsv(text);
  const isLikert = (c) => body.every((r) => /^[1-5]$/.test((r[c] || '').trim()));
  const s = start ?? head.findIndex((_, c) => isLikert(c) && [...Array(10).keys()].every((k) => isLikert(c + k)));
  if (s < 0) throw new Error('Tidak menemukan 10 kolom berurutan berisi angka 1–5. Pakai --start N.');
  return { start: s, headers: head.slice(s, s + 10), answers: body.map((r) => r.slice(s, s + 10).map((x) => Number(x.trim()))) };
}

const f1 = (x) => x.toFixed(2).replace('.', ',');

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const file = process.argv[2];
  if (!file) { console.error('Pakai: node tools/sus-score.mjs jawaban.csv [--start N]'); process.exit(1); }
  const si = process.argv.indexOf('--start');
  const { start, headers, answers } = answersFromCsv(readFileSync(file, 'utf8'), si > 0 ? Number(process.argv[si + 1]) : undefined);
  const r = summarize(answers);
  console.log(`Kolom SUS: ${start}–${start + 9} (Q1: "${headers[0]}")\n`);
  console.log('No  Q1..Q10              Skor   Catatan');
  for (const x of r.rows) console.log(`${String(x.no).padEnd(4)}${x.answers.join(' ').padEnd(21)}${String(x.score).padEnd(7)}${x.flag}`);
  console.log(`\nResponden            ${r.n}`);
  console.log(`Rata-rata            ${f1(r.mean)}`);
  console.log(`Median; min; maks    ${f1(r.median)}; ${r.min}; ${r.max}`);
  console.log(`Skor di bawah 68     ${r.below68} dari ${r.n} (${Math.round((r.below68 / r.n) * 100)}%)`);
  console.log(`Skor 80,3 atau lebih ${r.atLeast803} dari ${r.n} (${Math.round((r.atLeast803 / r.n) * 100)}%)`);
  console.log(`Pola identik         ${r.flagged} responden`);
  console.log(`Tanpa pola identik   rata-rata ${f1(r.cleanMean)}, median ${f1(r.cleanMedian)} (n = ${r.cleanN})`);
  console.log(`\nPembanding SUS 1: 78,41 (n = 52); tanpa pola identik 74,38 (n = 36). Target SUS 2: ≥ 80.`);
}
