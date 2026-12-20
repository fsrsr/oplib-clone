// Client-side search engine for the redesigned catalog (Masalah 1).
// Pure functions, no DOM: runs in the browser and in `node --test`.
//
//  - normalisation + light Indonesian/English stemming   ("pengamanan" ~ "keamanan")
//  - synonym / ID<->EN query expansion                   ("network security" ~ "keamanan jaringan")
//  - typo tolerance with "did you mean"                  ("phyton" -> "python")
//  - BM25-style relevance ranking over weighted fields
//  - faceted filters with counts, snippets, highlighting, autocomplete

// ---------------------------------------------------------------- synonyms
// Each group lists interchangeable phrases. Matching is done on stems,
// so inflected forms ("jaringannya", "networks") are covered too.
export const SYNONYMS = [
  ['keamanan', 'security', 'pengamanan', 'proteksi', 'protection'],
  ['jaringan', 'network', 'networking'],
  ['pembelajaran mesin', 'machine learning', 'ml'],
  ['kecerdasan buatan', 'artificial intelligence', 'ai'],
  ['pembelajaran mendalam', 'deep learning'],
  ['analisis', 'analysis', 'analisa'],
  ['sistem informasi', 'information system'],
  ['kesehatan', 'health', 'medis', 'medical'],
  ['umkm', 'usaha kecil', 'small business', 'msme', 'ukm', 'usaha mikro'],
  ['pemasaran', 'marketing'],
  ['tata kelola', 'governance'],
  ['pengolahan citra', 'image processing', 'computer vision', 'citra', 'image'],
  ['pemrograman', 'programming'],
  ['perangkat lunak', 'software'],
  ['pengujian', 'testing'],
  ['data mining', 'penambangan data'],
  ['perpustakaan', 'library'],
  ['energi terbarukan', 'renewable energy'],
  ['ulasan', 'review'],
  ['prediksi', 'prediction', 'peramalan', 'forecasting'],
  ['klasifikasi', 'classification'],
  ['penelitian', 'research', 'riset'],
  ['pengalaman pengguna', 'user experience', 'ux'],
  ['antarmuka', 'interface', 'ui'],
  ['kepuasan', 'satisfaction'],
  ['keuangan', 'finansial', 'financial', 'finance'],
  ['pendidikan', 'education', 'pembelajaran'],
  ['mahasiswa', 'student'],
  ['sentimen', 'sentiment'],
  ['bahasa alami', 'natural language', 'nlp'],
  ['internet of things', 'iot'],
  ['seluler', 'mobile', 'ponsel'],
  ['aplikasi', 'application', 'app'],
  ['optik', 'optical'],
  ['kriptografi', 'cryptography', 'enkripsi', 'encryption'],
  ['deteksi', 'detection'],
  ['serangan', 'attack'],
  ['rekomendasi', 'recommendation'],
  ['manajemen risiko', 'risk management'],
  ['skripsi', 'tugas akhir', 'undergraduate thesis'],
  ['tesis', 'thesis'],
  ['jurnal', 'journal', 'artikel', 'article', 'paper'],
  ['ebook', 'e-book', 'buku elektronik'],
  ['siber', 'cyber'],
  ['keamanan siber', 'cybersecurity', 'cyber security'],
  ['peretasan', 'hacking', 'hacker'],
  ['perangkat lunak berbahaya', 'malware'],
  ['forensik digital', 'digital forensics'],
  ['uji penetrasi', 'penetration testing', 'pentest'],
  ['komputasi awan', 'cloud computing', 'cloud'],
  ['rantai pasok', 'supply chain'],
  ['media sosial', 'social media', 'medsos'],
  ['permainan', 'game', 'gim'],
  ['animasi', 'animation'],
  ['kota cerdas', 'smart city'],
  ['robotika', 'robotics', 'robot'],
  ['logistik', 'logistics'],
  ['sumber daya manusia', 'sdm', 'human resource'],
  ['akuntansi', 'accounting'],
  ['pembelajaran daring', 'elearning', 'online learning'],
  ['telemedis', 'telemedicine'],
  ['rantai blok', 'blockchain'],
  ['aksesibilitas', 'accessibility'],
  ['ilustrasi', 'illustration'],
  ['manufaktur', 'manufacturing'],
  ['optimasi', 'optimization', 'optimisasi'],
  ['kualitas', 'quality', 'mutu'],
  ['pelanggan', 'customer', 'konsumen', 'consumer'],
  ['karyawan', 'employee', 'pegawai'],
  ['energi surya', 'solar', 'tenaga surya', 'panel surya'],
];

// Words that carry no meaning for ranking.
const STOP = new Set('dan di ke dari yang untuk pada dengan dalam atau ini itu sebagai oleh terhadap secara the of and for in on to a an with using by at as is are'.split(' '));

// ---------------------------------------------------------------- text helpers
export function normalize(s) {
  return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/e-book/g, 'ebook').replace(/e-learning/g, 'elearning').replace(/[^a-z0-9]+/g, ' ').trim();
}

export function tokens(s) {
  const n = normalize(s);
  return n ? n.split(' ') : [];
}

// Light stemmer: strips the most common Indonesian affixes and English plural/-ing.
// It is deliberately conservative: the same rules run on documents and queries,
// so consistency matters more than linguistic accuracy.
export function stem(w) {
  if (w.length <= 4 || /\d/.test(w)) return w;
  let s = w;
  s = s.replace(/(nya|lah|kah)$/, '');
  if (s.length > 5) s = s.replace(/(kan|an)$/, '');
  for (const p of ['meng', 'meny', 'mem', 'men', 'me', 'peng', 'peny', 'pem', 'pen', 'per', 'pe', 'ber', 'ter', 'di', 'ke', 'se']) {
    if (s.startsWith(p) && s.length - p.length >= 4) { s = s.slice(p.length); break; }
  }
  // English
  if (s.endsWith('ing') && s.length > 6) s = s.slice(0, -3);
  else if (s.endsWith('ies') && s.length > 5) s = s.slice(0, -3) + 'y';
  else if (/[^su]s$/.test(s) && s.length > 4) s = s.slice(0, -1);
  return s;
}

function stems(s) {
  return tokens(s).filter((t) => !STOP.has(t)).map(stem);
}

export function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// Optimal string alignment distance (Damerau–Levenshtein with adjacent swaps).
export function editDistance(a, b, max = 3) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const d = [];
  for (let i = 0; i <= a.length; i++) { d[i] = [i]; }
  for (let j = 0; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    let rowMin = Infinity;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      rowMin = Math.min(rowMin, d[i][j]);
    }
    if (rowMin > max) return max + 1;
  }
  return d[a.length][b.length];
}

// ---------------------------------------------------------------- index
const FIELDS = { title: 3, keywords: 2.2, subject: 1.6, type: 1.2, abstract: 1, author: 1, prodi: 0.6 };

export function buildIndex(items) {
  const docs = items.map((it) => {
    const f = {
      title: stems(it.title),
      keywords: stems(it.keywords.join(' ')),
      subject: stems(it.subject),
      type: stems(`${it.typeLabel} ${it.type}`),
      abstract: stems(it.abstract),
      author: stems(it.author),
      prodi: stems(it.prodi),
    };
    const tf = {};
    for (const k in f) {
      tf[k] = new Map();
      for (const s of f[k]) tf[k].set(s, (tf[k].get(s) || 0) + 1);
    }
    return { item: it, tf, len: Object.fromEntries(Object.entries(f).map(([k, v]) => [k, v.length])), titleNorm: ` ${normalize(it.title)} ` };
  });
  const avg = {};
  for (const k in FIELDS) avg[k] = docs.reduce((a, d) => a + d.len[k], 0) / docs.length || 1;
  const df = new Map();
  for (const d of docs) {
    const seen = new Set();
    for (const k in FIELDS) for (const s of d.tf[k].keys()) seen.add(s);
    for (const s of seen) df.set(s, (df.get(s) || 0) + 1);
  }
  // Surface vocabulary for spelling suggestions: surface word -> document frequency.
  const vocab = new Map();
  for (const it of items) {
    const seen = new Set(tokens(`${it.title} ${it.keywords.join(' ')} ${it.subject} ${it.abstract}`));
    for (const w of seen) if (w.length >= 3 && !/^\d+$/.test(w) && !STOP.has(w)) vocab.set(w, (vocab.get(w) || 0) + 1);
  }
  for (const g of SYNONYMS) for (const p of g) for (const w of tokens(p)) if (w.length >= 3 && !vocab.has(w)) vocab.set(w, 1);
  // Synonym lookup: stemmed phrase -> group index.
  const syn = new Map();
  SYNONYMS.forEach((g, gi) => g.forEach((p) => syn.set(stems(p).join(' '), gi)));
  // Phrases for autocomplete.
  const phrases = new Map();
  for (const it of items) for (const p of [...it.keywords, it.subject]) {
    const k = p.toLowerCase();
    phrases.set(k, (phrases.get(k) || 0) + 1);
  }
  return { docs, avg, df, n: docs.length, vocab, syn, phrases };
}

// ---------------------------------------------------------------- query parsing
function correctWord(index, w) {
  if (w.length < 4 || /\d/.test(w) || STOP.has(w)) return null;
  if (index.vocab.has(w) || index.df.has(stem(w))) return null;
  const max = w.length <= 5 ? 1 : 2;
  let best = null;
  for (const [v, freq] of index.vocab) {
    const dist = editDistance(w, v, max);
    if (dist <= max && (!best || dist < best.dist || (dist === best.dist && freq > best.freq))) best = { word: v, dist, freq };
  }
  return best ? best.word : null;
}

// Returns weighted stems for a query, plus the spelling correction that was applied.
export function parseQuery(index, query, { exact = false } = {}) {
  const raw = tokens(query);
  let corrected = null;
  const words = raw.map((w) => {
    const c = exact ? null : correctWord(index, w);
    if (c) corrected = true;
    return c || w;
  });
  const correctedQuery = corrected ? words.join(' ') : null;
  const content = words.filter((w) => !STOP.has(w));
  const years = content.filter((w) => /^(19|20)\d\d$/.test(w)).map(Number);
  const base = content.filter((w) => !/^(19|20)\d\d$/.test(w)).map(stem);
  const terms = new Map(); // single stems typed by the user -> weight
  base.forEach((s) => terms.set(s, 1));
  // Expand n-grams (longest first) with synonym groups. Multi-word synonyms are kept
  // as phrases so "pengalaman pengguna" does not match every "menggunakan".
  const groups = [];
  const phrases = []; // { stems: [...], w }
  if (!exact) {
    // Words already inside a longer synonym phrase are not expanded again on their own:
    // "pembelajaran mesin" means machine learning, not "pembelajaran" = education.
    const covered = new Set();
    for (let n = 3; n >= 1; n--) {
      for (let i = 0; i + n <= base.length; i++) {
        const span = [...Array(n).keys()].map((k) => i + k);
        if (span.some((k) => covered.has(k))) continue;
        const gi = index.syn.get(base.slice(i, i + n).join(' '));
        if (gi === undefined || groups.some((g) => g.gi === gi)) continue;
        groups.push({ gi, from: base.slice(i, i + n) });
        if (n > 1) span.forEach((k) => { covered.add(k); terms.delete(base[k]); });
        const own = base.slice(i, i + n).join(' ');
        for (const p of SYNONYMS[gi]) {
          const ps = stems(p);
          if (!ps.length || ps.join(' ') === own) continue;
          if (ps.length === 1) { if (!terms.has(ps[0])) terms.set(ps[0], 0.7); }
          else phrases.push({ stems: ps, w: 0.7 });
        }
      }
    }
  }
  // The user's own multi-word input also scores as a phrase bonus.
  if (base.length > 1) phrases.push({ stems: base, w: terms.size ? 0.5 : 1 });
  return { base, terms, phrases, years, correctedQuery, synonymsUsed: groups.map((g) => SYNONYMS[g.gi]) };
}

// ---------------------------------------------------------------- scoring
const K1 = 1.2, B = 0.75;

function scoreDoc(index, d, parsed) {
  let score = 0;
  const matched = new Set();
  const baseHit = new Set();
  for (const [t, w] of parsed.terms) {
    const df = index.df.get(t);
    if (!df) continue;
    const idf = Math.log(1 + (index.n - df + 0.5) / (df + 0.5));
    let s = 0;
    for (const k in FIELDS) {
      const tf = d.tf[k].get(t);
      if (!tf) continue;
      const norm = tf * (K1 + 1) / (tf + K1 * (1 - B + B * d.len[k] / index.avg[k]));
      s += FIELDS[k] * norm;
    }
    if (s > 0) {
      matched.add(t);
      score += w * idf * s;
    }
  }
  for (const ph of parsed.phrases) {
    let s = 0;
    for (const k in FIELDS) {
      const tf = Math.min(...ph.stems.map((t) => d.tf[k].get(t) || 0));
      if (!tf) continue;
      s += FIELDS[k] * tf * (K1 + 1) / (tf + K1 * (1 - B + B * d.len[k] / index.avg[k]));
    }
    if (s > 0) {
      const idf = ph.stems.reduce((a, t) => a + Math.log(1 + (index.n - (index.df.get(t) || index.n) + 0.5) / ((index.df.get(t) || index.n) + 0.5)), 0) / ph.stems.length;
      score += ph.w * idf * s;
      ph.stems.forEach((t) => matched.add(t));
    }
  }
  // Count coverage per query concept: a base term counts as covered if it, or any synonym of it, matched.
  for (const b of parsed.base) {
    if (matched.has(b)) { baseHit.add(b); continue; }
    for (const g of parsed.synonymsUsed) {
      const gs = g.flatMap(stems);
      if (gs.includes(b) && gs.some((s) => matched.has(s))) { baseHit.add(b); break; }
    }
  }
  if (parsed.years.length) {
    if (parsed.years.includes(d.item.year)) score = score * 1.6 + 4; else if (!parsed.base.length) return null;
  }
  if (!score) return null;
  const coverage = parsed.base.length ? baseHit.size / parsed.base.length : 1;
  score *= 0.35 + 0.65 * coverage * coverage;
  // Exact phrase in title.
  const phrase = parsed.base.length > 1 ? ` ${parsed.base.join(' ')} ` : '';
  if (phrase && ` ${stems(d.item.title).join(' ')} `.includes(phrase)) score *= 1.5;
  return { score, matched, coverage };
}

// ---------------------------------------------------------------- access status
// Plain-language access labels with the reason and next step (fixes the ambiguous
// "Tidak Tersedia" vs "Perlu Login" status, Faishal R8 / Dina R1, R6).
export const ACCESS = {
  download: { l: 'Bisa diunduh', c: 'ok', why: 'File lengkap terbuka untuk semua pengunjung.' },
  sso: { l: 'Perlu login SSO', c: 'warn', why: 'File lengkap khusus sivitas akademika. Masuk dengan akun SSO kampus untuk membaca dan mengunduh. Abstrak dan Bab I bisa dibaca tanpa login.' },
  onsite: { l: 'Baca di perpustakaan', c: 'mute', why: 'Dokumen lengkap tidak tersedia online. Baca langsung di ruang referensi; abstrak tetap bisa dibaca di sini.' },
  borrowed: { l: 'Buku cetak · sedang dipinjam', c: 'mute', why: 'Semua eksemplar sedang dipinjam. Lakukan reservasi agar diberi tahu saat buku kembali.' },
};

// ---------------------------------------------------------------- filters
const NOW = 2026;
export const FILTERS = {
  type: { label: 'Jenis koleksi', options: [['skripsi', 'Skripsi'], ['tesis', 'Tesis'], ['jurnal', 'Jurnal'], ['ebook', 'E-Book'], ['buku', 'Buku cetak']], test: (it, v) => it.type === v },
  year: { label: 'Tahun terbit', single: true, options: [['5', '5 tahun terakhir'], ['10', '10 tahun terakhir']], test: (it, v) => it.year > NOW - Number(v) },
  access: { label: 'Akses', options: [['download', 'Bisa diunduh'], ['sso', 'Perlu login SSO'], ['offline', 'Hanya di perpustakaan']], test: (it, v) => (v === 'offline' ? it.access === 'onsite' || it.access === 'borrowed' : it.access === v) },
};

function passes(it, filters, skip) {
  for (const key in FILTERS) {
    if (key === skip) continue;
    const vals = filters[key];
    if (vals && vals.length && !vals.some((v) => FILTERS[key].test(it, v))) return false;
  }
  return true;
}

// Facet counts: for each option, how many results remain if it were selected
// (counted against the other active groups, as in standard faceted search).
export function facets(results, filters) {
  const out = {};
  for (const key in FILTERS) {
    out[key] = FILTERS[key].options.map(([v, l]) => ({
      value: v, label: l,
      count: results.filter((r) => passes(r.item, filters, key) && FILTERS[key].test(r.item, v)).length,
      on: (filters[key] || []).includes(v),
    }));
  }
  return out;
}

// ---------------------------------------------------------------- search
export const SORTS = [
  ['relevance', 'Paling relevan'],
  ['newest', 'Baru ditambahkan'],
  ['year-desc', 'Tahun terbit: terbaru'],
  ['year-asc', 'Tahun terbit: terlama'],
  ['title', 'Judul A–Z'],
];

export function search(index, query, { filters = {}, sort, exact = false } = {}) {
  const q = String(query || '').trim();
  let all;
  let parsed = null;
  if (q) {
    parsed = parseQuery(index, q, { exact });
    all = [];
    for (const d of index.docs) {
      const r = scoreDoc(index, d, parsed);
      if (r) all.push({ item: d.item, score: r.score, matched: r.matched, coverage: r.coverage });
    }
  } else {
    all = index.docs.map((d) => ({ item: d.item, score: 0, matched: new Set(), coverage: 1 }));
  }
  const filtered = all.filter((r) => passes(r.item, filters));
  const mode = sort || (q ? 'relevance' : 'newest');
  const cmp = {
    relevance: (a, b) => b.score - a.score || b.item.year - a.item.year,
    newest: (a, b) => b.item.added.localeCompare(a.item.added),
    'year-desc': (a, b) => b.item.year - a.item.year || b.score - a.score,
    'year-asc': (a, b) => a.item.year - b.item.year || b.score - a.score,
    title: (a, b) => a.item.title.localeCompare(b.item.title, 'id'),
  }[mode] || (() => 0);
  filtered.sort(cmp);
  return {
    query: q,
    sort: mode,
    results: filtered,
    total: filtered.length,
    unfilteredTotal: all.length,
    facets: facets(all, filters),
    correctedQuery: parsed && parsed.correctedQuery,
    synonymsUsed: parsed ? parsed.synonymsUsed : [],
    terms: parsed ? new Set([...parsed.terms.keys(), ...parsed.phrases.flatMap((p) => p.stems)]) : new Set(),
  };
}

// Words to try when a search returns nothing.
export function didYouMean(index, query) {
  const out = new Set();
  for (const w of tokens(query)) {
    if (w.length < 4) continue;
    // Allow roughly one edit per three letters, so random strings get no suggestions.
    const max = Math.min(3, Math.floor(w.length / 3));
    const cand = [...index.vocab].map(([v, f]) => [v, editDistance(w, v, max), f]).filter(([, d]) => d <= max).sort((a, b) => a[1] - b[1] || b[2] - a[2]).slice(0, 3);
    cand.forEach(([v]) => out.add(v));
  }
  return [...out].slice(0, 5);
}

// ---------------------------------------------------------------- presentation helpers
// Wrap words whose stem is in `terms` with <mark>. Returns escaped HTML.
export function highlight(text, terms) {
  if (!terms || !terms.size) return escapeHtml(text);
  return String(text).split(/([A-Za-zÀ-ÿ0-9]+)/).map((part, i) => {
    if (i % 2 === 0) return escapeHtml(part);
    const t = part.toLowerCase();
    return terms.has(stem(t)) && !STOP.has(t) ? `<mark>${escapeHtml(part)}</mark>` : escapeHtml(part);
  }).join('');
}

// Pick the abstract sentence with most matched terms.
export function snippet(text, terms, max = 190) {
  const sentences = String(text).match(/[^.!?]+[.!?]*/g) || [String(text)];
  let best = sentences[0], bestHits = -1;
  for (const s of sentences) {
    const hits = tokens(s).filter((w) => terms.has(stem(w))).length;
    if (hits > bestHits) { best = s; bestHits = hits; }
  }
  best = best.trim();
  return best.length > max ? best.slice(0, best.lastIndexOf(' ', max)) + '…' : best;
}

// Autocomplete: topic phrases + top titles.
// Recent searches, newest first, case-insensitive de-dupe, empty queries ignored.
export function pushRecent(list, q, max = 5) {
  const v = String(q || '').trim();
  if (!v) return list.slice(0, max);
  return [v, ...list.filter((x) => x.toLowerCase() !== v.toLowerCase())].slice(0, max);
}

export function suggest(index, input, limit = 6) {
  const q = normalize(input);
  if (q.length < 2) return { topics: [], titles: [] };
  const topics = [...index.phrases.entries()]
    .filter(([p]) => { const n = normalize(p); return n.startsWith(q) || n.includes(' ' + q); })
    .sort((a, b) => b[1] - a[1] || a[0].length - b[0].length)
    .slice(0, 3).map(([p]) => p);
  const titles = search(index, input).results.slice(0, limit - topics.length).map((r) => r.item);
  return { topics, titles };
}

export function citeAPA(it) {
  const kind = { skripsi: '[Skripsi]', tesis: '[Tesis]', jurnal: '', ebook: '[E-book]', buku: '' }[it.type];
  return `${it.author.replace(' & ', ', & ')} (${it.year}). ${it.title}${kind ? ' ' + kind : ''}. ${it.publisher.replace(/, \d{4}$/, '')}.`;
}
