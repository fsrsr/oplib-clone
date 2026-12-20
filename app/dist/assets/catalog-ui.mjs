// Browser UI for the redesigned search, results, detail page and mobile reader.
import {
  buildIndex, search, suggest, pushRecent, didYouMean, highlight, snippet, escapeHtml, citeAPA, FILTERS, SORTS, ACCESS,
} from './search.mjs';

const esc = escapeHtml;
const PER_PAGE = 10;
const POPULAR = ['machine learning', 'python', 'cyber security', 'cloud computing', 'cobit 2019', 'umkm', 'user experience', 'media sosial'];
const ic = {
  x: '<svg class="ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  search: '<svg class="ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  book: '<svg class="ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5c3-1.5 6.5-1.5 10 1 3.5-2.5 7-2.5 10-1v14c-3-1.5-6.5-1.5-10 1-3.5-2.5-7-2.5-10-1z"/><path d="M12 6v14"/></svg>',
  clock: '<svg class="ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9.5"/><path d="M12 6.5V12l3.5 2"/></svg>',
  chev: '<svg class="ic" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>',
};

const loggedIn = () => sessionStorage.getItem('ol-sso') === '1';
function setLoggedIn(v) {
  sessionStorage.setItem('ol-sso', v ? '1' : '0');
  document.querySelectorAll('.sso-btn').forEach((b) => { b.textContent = v ? 'Keluar (demo SSO)' : 'Masuk (SSO)'; });
}

let index;
let items;
async function load() {
  if (index) return index;
  items = await fetch('/assets/catalog.json').then((r) => r.json());
  index = buildIndex(items);
  return index;
}

// ------------------------------------------------------------------ SSO demo toggle
document.querySelectorAll('.sso-btn').forEach((b) => b.addEventListener('click', () => {
  setLoggedIn(!loggedIn());
  if (document.getElementById('detail') && currentDetail) renderDetail(currentDetail);
}));
setLoggedIn(loggedIn());

// ------------------------------------------------------------------ autocomplete (Masalah 1)
const recent = {
  get: () => { try { return JSON.parse(localStorage.getItem('ol-recent')) || []; } catch { return []; } },
  add: (q) => localStorage.setItem('ol-recent', JSON.stringify(pushRecent(recent.get(), q))),
};
function autocomplete(form) {
  const input = form.querySelector('input[name=q]');
  const list = form.querySelector('.ac');
  const clear = form.querySelector('.sbox-clear');
  let opts = [];
  let active = -1;
  const close = () => { list.hidden = true; input.setAttribute('aria-expanded', 'false'); active = -1; input.removeAttribute('aria-activedescendant'); };
  const syncClear = () => { if (clear) clear.hidden = !input.value; };
  function render() {
    let i = 0;
    list.innerHTML = opts.map((o) => (o.group ? `<li class="ac-group" role="presentation">${o.group}</li>` : `<li id="${list.id}-${i}" role="option" data-i="${i++}">${o.html}</li>`)).join('');
    opts = opts.filter((o) => !o.group);
    list.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    active = -1;
  }
  async function update() {
    syncClear();
    const v = input.value.trim();
    // Empty box: recent searches and popular topics (R16, R21 "rekomendasi pencarian").
    if (!v) {
      const rec = recent.get();
      const pop = POPULAR.filter((q) => !rec.some((r) => r.toLowerCase() === q)).slice(0, 6);
      opts = [
        ...(rec.length ? [{ group: 'Pencarian terakhir' }] : []),
        ...rec.map((q) => ({ kind: 'topic', q, html: `${ic.clock}<span>${esc(q)}</span>` })),
        { group: 'Topik populer' },
        ...pop.map((q) => ({ kind: 'topic', q, html: `${ic.search}<span>${esc(q)}</span><em>populer</em>` })),
      ];
      return render();
    }
    if (v.length < 2) return close();
    await load();
    const s = suggest(index, v, 6);
    const terms = search(index, v).terms;
    opts = [
      ...s.topics.map((t) => ({ kind: 'topic', q: t, html: `${ic.search}<span>${highlight(t, terms)}</span><em>topik</em>` })),
      ...s.titles.map((it) => ({ kind: 'item', id: it.id, html: `${ic.book}<span>${highlight(it.title, terms)}</span><em>${esc(it.typeLabel)} · ${it.year}</em>` })),
    ];
    if (!opts.length) return close();
    render();
  }
  function pick(i) {
    const o = opts[i];
    if (!o) return;
    if (o.kind === 'item') location.href = `/home/detail.html?id=${o.id}`;
    else { input.value = o.q; close(); form.requestSubmit(); }
  }
  function move(d) {
    if (list.hidden) return;
    active = (active + d + opts.length) % opts.length;
    list.querySelectorAll('[role=option]').forEach((li, i) => li.classList.toggle('on', i === active));
    input.setAttribute('aria-activedescendant', `${list.id}-${active}`);
  }
  let t;
  input.addEventListener('input', () => { clearTimeout(t); t = setTimeout(update, 120); });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
    else if (e.key === 'Escape') close();
    else if (e.key === 'Enter' && active >= 0) { e.preventDefault(); pick(active); }
  });
  list.addEventListener('mousedown', (e) => { const li = e.target.closest('[role=option]'); if (li) { e.preventDefault(); pick(Number(li.dataset.i)); } else e.preventDefault(); });
  input.addEventListener('focus', update);
  form.addEventListener('submit', () => recent.add(input.value));
  input.addEventListener('blur', () => setTimeout(close, 100));
  if (clear) clear.addEventListener('click', () => { input.value = ''; syncClear(); close(); input.focus(); });
  syncClear();
}
document.querySelectorAll('form.sbox').forEach(autocomplete);

// ------------------------------------------------------------------ results page (Masalah 1, 3)
function readState() {
  const p = new URLSearchParams(location.search);
  const filters = {};
  for (const k in FILTERS) filters[k] = p.getAll(k);
  return { q: p.get('q') || '', sort: p.get('sort') || '', page: Math.max(1, Number(p.get('page')) || 1), exact: p.get('exact') === '1', filters };
}
function writeState(s, replace = false) {
  const p = new URLSearchParams();
  if (s.q) p.set('q', s.q);
  for (const k in s.filters) for (const v of s.filters[k]) p.append(k, v);
  if (s.sort) p.set('sort', s.sort);
  if (s.page > 1) p.set('page', s.page);
  if (s.exact) p.set('exact', '1');
  const url = `${location.pathname}${p.toString() ? '?' + p : ''}`;
  history[replace ? 'replaceState' : 'pushState'](null, '', url);
}
const link = (patch) => {
  const s = { ...readState(), page: 1, ...patch };
  const p = new URLSearchParams();
  if (s.q) p.set('q', s.q);
  for (const k in s.filters) for (const v of s.filters[k]) p.append(k, v);
  if (s.sort) p.set('sort', s.sort);
  if (s.exact) p.set('exact', '1');
  return `/home/catalog.html${p.toString() ? '?' + p : ''}`;
};

function cardHtml(r, rank) {
  const it = r.item;
  const terms = r.matched;
  const a = ACCESS[it.access];
  return `<li class="res">
  <a class="res-cover" href="/home/detail.html?id=${it.id}" tabindex="-1" aria-hidden="true"><img src="/assets/${it.cover === 'dark' ? 'cover-dark' : 'cover'}.svg" alt="" width="72" height="100" loading="lazy"></a>
  <div class="res-body">
    <div class="res-tags"><span class="tag t-${it.type}">${esc(it.typeLabel)}</span><span class="accs a-${a.c}">${a.l}</span>${it.lang === 'en' ? '<span class="tag t-lang">English</span>' : ''}</div>
    <h3><a href="/home/detail.html?id=${it.id}">${highlight(it.title, terms)}</a></h3>
    <p class="res-meta">${esc(it.author)} · <b>${it.year}</b> · ${esc(it.prodi === 'Umum' ? it.subject : it.prodi)}</p>
    <p class="res-snip">${highlight(snippet(it.abstract, terms), terms)}</p>
    <details class="res-more">
      <summary>Lihat ringkasan ${ic.chev}</summary>
      <div><p>${highlight(it.abstract, terms)}</p>
        <p class="kw">${it.keywords.map((k) => `<a class="chip sm" href="${link({ q: k, filters: {} })}">${esc(k)}</a>`).join('')}</p>
        <a class="btn primary sm" href="/home/detail.html?id=${it.id}">Buka detail</a></div>
    </details>
  </div>
  ${rank && r.coverage < 1 ? '<span class="res-partial" title="Tidak semua kata kunci ditemukan">Sebagian cocok</span>' : ''}
</li>`;
}

function facetsHtml(f) {
  return Object.entries(FILTERS).map(([k, def]) => `<fieldset class="fg"><legend>${def.label}</legend>${f[k].map((o) => `<label class="fopt${o.count ? '' : ' zero'}"><input type="${def.single ? 'radio' : 'checkbox'}" name="${k}" value="${o.value}"${o.on ? ' checked' : ''}${def.single ? '' : ''}><span>${o.label}</span><em>${o.count}</em></label>`).join('')}${def.single ? `<label class="fopt"><input type="radio" name="${k}" value=""${f[k].some((o) => o.on) ? '' : ' checked'}><span>Semua tahun</span></label>` : ''}</fieldset>`).join('');
}

async function renderResults() {
  const root = document.getElementById('results');
  if (!root) return;
  await load();
  const st = readState();
  const input = document.querySelector('.c2-search input[name=q]');
  if (input && document.activeElement !== input) { input.value = st.q; input.dispatchEvent(new Event('sync')); }
  const r = search(index, st.q, { filters: st.filters, sort: st.sort, exact: st.exact });
  const pages = Math.max(1, Math.ceil(r.total / PER_PAGE));
  const page = Math.min(st.page, pages);

  // Notices: spelling correction + synonym transparency (Masalah 1)
  const notice = [];
  if (r.correctedQuery && r.total) notice.push(`<p class="note fix">Menampilkan hasil untuk <b>${esc(r.correctedQuery)}</b>. <a href="${link({ exact: true })}">Cari persis “${esc(st.q)}”</a></p>`);
  if (st.exact) notice.push(`<p class="note">Pencarian persis tanpa koreksi ejaan dan sinonim. <a href="${link({ exact: false })}">Aktifkan pencarian pintar</a></p>`);
  const syn = r.synonymsUsed.flat().filter((s) => !st.q.toLowerCase().includes(s));
  if (syn.length && r.total && !st.exact) notice.push(`<p class="note syn">Termasuk istilah terkait: ${syn.slice(0, 6).map((s) => `<i>${esc(s)}</i>`).join(', ')}</p>`);
  document.getElementById('notice').innerHTML = notice.join('');

  document.getElementById('count').innerHTML = st.q
    ? `<b>${r.total}</b> hasil untuk “${esc(r.correctedQuery || st.q)}”`
    : `Menampilkan <b>${r.total}</b> koleksi`;
  document.getElementById('sort').innerHTML = SORTS.filter(([v]) => st.q || v !== 'relevance').map(([v, l]) => `<option value="${v}"${v === r.sort ? ' selected' : ''}>${l}</option>`).join('');
  document.getElementById('facets').innerHTML = facetsHtml(r.facets);

  const activeChips = [];
  for (const k in FILTERS) for (const v of st.filters[k]) {
    const o = FILTERS[k].options.find(([x]) => x === v);
    if (o) activeChips.push(`<a class="chip on" href="${link({ filters: { ...st.filters, [k]: st.filters[k].filter((x) => x !== v) } })}">${o[1]} ${ic.x}<span class="sr-only">hapus filter</span></a>`);
  }
  const nActive = activeChips.length;
  document.getElementById('active').innerHTML = nActive ? `${activeChips.join('')}<a class="reset" href="${link({ filters: {} })}">Hapus semua filter</a>` : '';
  const badge = document.querySelector('.fs-n');
  badge.hidden = !nActive; badge.textContent = nActive;
  document.querySelector('.fs-apply').textContent = `Tampilkan ${r.total} hasil`;

  if (!r.total) {
    const dym = didYouMean(index, st.q);
    root.innerHTML = `<li class="empty">
      <h3>Belum ada hasil untuk “${esc(st.q)}”${nActive ? ' dengan filter ini' : ''}</h3>
      <ul class="tips">
        ${nActive ? `<li><a class="btn primary sm" href="${link({ filters: {} })}">Hapus filter</a> lalu cari lagi</li>` : ''}
        ${dym.length ? `<li>Mungkin maksud Anda: ${dym.map((w) => `<a class="chip" href="${link({ q: w, exact: false, filters: {} })}">${esc(w)}</a>`).join('')}</li>` : ''}
        ${st.exact ? `<li><a href="${link({ exact: false })}">Coba pencarian pintar</a> (koreksi ejaan &amp; sinonim)</li>` : '<li>Gunakan kata yang lebih umum, misalnya topik penelitian, bukan judul lengkap.</li>'}
        <li>Topik populer: ${POPULAR.map((q) => `<a class="chip" href="${link({ q, filters: {}, exact: false })}">${q}</a>`).join('')}</li>
      </ul></li>`;
    document.getElementById('pager').innerHTML = '';
    return;
  }
  root.innerHTML = r.results.slice((page - 1) * PER_PAGE, page * PER_PAGE).map((x) => cardHtml(x, !!st.q)).join('');
  root.setAttribute('start', (page - 1) * PER_PAGE + 1);
  const pl = (n, label, cls = '') => `<a class="${cls}" href="${link({ page: n, filters: st.filters, sort: st.sort, exact: st.exact })}"${n === page ? ' aria-current="page"' : ''}>${label}</a>`;
  document.getElementById('pager').innerHTML = pages > 1
    ? `${page > 1 ? pl(page - 1, '‹ Sebelumnya', 'nav') : ''}${Array.from({ length: pages }, (_, i) => pl(i + 1, i + 1)).join('')}${page < pages ? pl(page + 1, 'Berikutnya ›', 'nav') : ''}`
    : '';
}

function initResults() {
  if (!document.getElementById('results')) return;
  const go = (patch, replace) => { writeState({ ...readState(), page: 1, ...patch }, replace); renderResults(); };
  // Intercept the search form so the page does not reload.
  const form = document.querySelector('.c2-search form');
  form.addEventListener('submit', (e) => { e.preventDefault(); go({ q: form.q.value.trim(), exact: false, sort: '' }); });
  document.getElementById('sort').addEventListener('change', (e) => go({ sort: e.target.value }));
  document.getElementById('facets').addEventListener('change', (e) => {
    const k = e.target.name;
    const vals = [...document.querySelectorAll(`#facets input[name="${k}"]:checked`)].map((i) => i.value).filter(Boolean);
    const st = readState();
    go({ filters: { ...st.filters, [k]: vals } }, true);
  });
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="/home/catalog.html"]');
    if (a && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      history.pushState(null, '', a.getAttribute('href'));
      renderResults();
      if (a.closest('#pager')) document.querySelector('.c2-bar').scrollIntoView({ behavior: 'smooth' });
    }
  });
  document.querySelector('[data-reset]').addEventListener('click', () => go({ filters: {} }));
  // Mobile bottom sheet
  const sheet = document.getElementById('filters');
  const open = (v) => { sheet.classList.toggle('open', v); document.body.classList.toggle('lock', v); };
  document.querySelector('.fs-open').addEventListener('click', () => open(true));
  document.querySelector('.fs-close').addEventListener('click', () => open(false));
  document.querySelector('.fs-apply').addEventListener('click', () => open(false));
  window.addEventListener('popstate', renderResults);
  renderResults();
}
initResults();

// ------------------------------------------------------------------ detail page (Masalah 2)
let currentDetail = null;
const canRead = (it) => it.access === 'download' || (it.access === 'sso' && loggedIn());

async function initDetail() {
  const root = document.getElementById('detail');
  if (!root) return;
  await load();
  const id = new URLSearchParams(location.search).get('id');
  const it = items.find((x) => x.id === id) || items[0];
  currentDetail = it;
  document.title = `${it.title} - Open Library`;
  renderDetail(it);
}

function renderDetail(it) {
  const root = document.getElementById('detail');
  const a = ACCESS[it.access];
  const full = canRead(it);
  const crumbs = root.querySelector('.crumbs').outerHTML;
  const related = search(index, it.keywords.slice(0, 2).join(' ')).results.filter((r) => r.item.id !== it.id).slice(0, 4);
  const primary = it.access === 'download' || full
    ? `<button class="btn primary" data-read="0">Baca${it.type === 'buku' ? ' cuplikan' : ''}</button><a class="btn ghost" href="#" data-dl>Unduh PDF</a>`
    : it.access === 'sso'
      ? `<button class="btn primary" data-login>Masuk SSO</button><button class="btn ghost" data-read="0">Baca pratinjau</button>`
      : it.access === 'borrowed'
        ? `<button class="btn primary" data-reserve>Reservasi</button><button class="btn ghost" data-read="0">Ringkasan</button>`
        : `<button class="btn ghost" data-read="0">Baca abstrak</button><a class="btn ghost" href="/home/servicesandfacilities.html">Lokasi</a>`;
  root.innerHTML = `${crumbs}
  <article class="d2">
    <div class="d2-side">
      <img class="d2-cover" src="/assets/${it.cover === 'dark' ? 'cover-dark' : 'cover'}.svg" alt="Sampul ${esc(it.title)}" width="180" height="250">
      <div class="d2-actions" id="actions">${primary}<button class="btn ghost" data-cite>Kutip</button></div>
    </div>
    <div class="d2-main">
      <div class="res-tags"><span class="tag t-${it.type}">${esc(it.typeLabel)}</span>${it.lang === 'en' ? '<span class="tag t-lang">English</span>' : ''}</div>
      <h1>${esc(it.title)}</h1>
      <p class="d2-by">${esc(it.author)} · ${it.year}</p>
      <div class="d2-access a-${a.c}"><b>${full && it.access === 'sso' ? 'Akses penuh (sudah login SSO)' : a.l}</b><p>${full && it.access === 'sso' ? 'Anda bisa membaca dan mengunduh seluruh dokumen.' : a.why}</p></div>
      <section><h2>Abstrak</h2><p class="d2-abs">${esc(it.abstract)}</p>
        <p class="kw">${it.keywords.map((k) => `<a class="chip sm" href="/home/catalog.html?q=${encodeURIComponent(k)}">${esc(k)}</a>`).join('')}</p></section>
      <section><h2>Isi dokumen</h2><ol class="toc">${it.chapters.map((c, i) => {
        const locked = !full && i > (it.access === 'sso' ? 1 : 0);
        return `<li><button data-read="${i}"${locked ? ' data-locked' : ''}><span>${esc(c.t)}</span>${locked ? '<em>terkunci</em>' : `<em>${3 + i * 7} hlm</em>`}</button></li>`;
      }).join('')}</ol></section>
      <section><h2>Informasi koleksi</h2><dl class="d2-meta">
        <div><dt>Penulis</dt><dd>${esc(it.author)}</dd></div>
        <div><dt>Tahun</dt><dd>${it.year}</dd></div>
        <div><dt>Jenis</dt><dd>${esc(it.typeLabel)}</dd></div>
        <div><dt>Program studi</dt><dd>${esc(it.prodi)}</dd></div>
        <div><dt>Penerbit</dt><dd>${esc(it.publisher)}</dd></div>
        <div><dt>Subjek</dt><dd><a href="/home/catalog.html?q=${encodeURIComponent(it.subject)}">${esc(it.subject)}</a></dd></div>
        <div><dt>Bahasa</dt><dd>${it.lang === 'en' ? 'Inggris' : 'Indonesia'}</dd></div>
        <div><dt>Jumlah halaman</dt><dd>${it.pages}</dd></div>
        <div><dt>Kode panggil</dt><dd>${esc(it.code)}</dd></div>
      </dl></section>
      ${related.length ? `<section><h2>Referensi serupa</h2><ul class="rel">${related.map((r) => `<li><a href="/home/detail.html?id=${r.item.id}"><b>${esc(r.item.title)}</b><small>${esc(r.item.typeLabel)} · ${r.item.year} · ${ACCESS[r.item.access].l}</small></a></li>`).join('')}</ul></section>` : ''}
    </div>
  </article>
  <div class="toast" id="toast" role="status" hidden></div>`;
}

function toast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg; t.hidden = false;
  clearTimeout(toast.t); toast.t = setTimeout(() => { t.hidden = true; }, 2600);
}

document.addEventListener('click', async (e) => {
  const it = currentDetail;
  if (!it) return;
  const b = e.target.closest('[data-read],[data-login],[data-cite],[data-dl],[data-reserve]');
  if (!b) return;
  e.preventDefault();
  if (b.hasAttribute('data-login')) { setLoggedIn(true); renderDetail(it); toast('Login SSO (demo) berhasil. Akses penuh terbuka.'); }
  else if (b.hasAttribute('data-cite')) {
    const txt = citeAPA(it);
    try { await navigator.clipboard.writeText(txt); toast('Sitasi APA disalin'); } catch { toast(txt); }
  } else if (b.hasAttribute('data-dl')) toast('Demo: unduhan PDF dimulai');
  else if (b.hasAttribute('data-reserve')) toast('Reservasi tercatat (demo). Anda akan diberi tahu saat buku kembali.');
  else if (b.hasAttribute('data-locked')) toast(it.access === 'sso' ? 'Bab ini perlu login SSO' : 'Bab lengkap hanya bisa dibaca di perpustakaan');
  else openReader(it, Number(b.dataset.read));
});

// ------------------------------------------------------------------ mobile reader (Masalah 2)
const pref = {
  get size() { return Number(localStorage.getItem('ol-rsize')) || 18; },
  set size(v) { localStorage.setItem('ol-rsize', v); },
  get theme() { return localStorage.getItem('ol-rtheme') || 'light'; },
  set theme(v) { localStorage.setItem('ol-rtheme', v); },
};

function openReader(it, start) {
  const el = document.getElementById('reader');
  const full = canRead(it);
  const limit = full ? it.chapters.length : (it.access === 'sso' ? 2 : 1);
  const chapters = it.chapters.slice(0, limit);
  const lockMsg = !full ? `<div class="r-lock"><b>${it.access === 'sso' ? 'Lanjutkan membaca dengan login SSO' : 'Bagian selanjutnya tersedia di perpustakaan'}</b><p>${ACCESS[it.access].why}</p>${it.access === 'sso' ? '<button class="btn primary" data-login-r>Masuk SSO (demo)</button>' : ''}</div>` : '';
  el.innerHTML = `<div class="r-bar">
    <button class="r-btn" data-close aria-label="Tutup pembaca">${ic.x}</button>
    <b class="r-title">${esc(it.title)}</b>
    <button class="r-btn" data-toc aria-label="Daftar isi" aria-expanded="false">Bab</button>
    <button class="r-btn" data-font="-1" aria-label="Perkecil huruf">A−</button>
    <button class="r-btn" data-font="1" aria-label="Perbesar huruf">A+</button>
    <button class="r-btn" data-theme aria-label="Ganti tema">◐</button>
    <button class="r-btn r-mode" data-mode aria-pressed="false">PDF asli</button>
  </div>
  <div class="r-progress"><i></i></div>
  <nav class="r-toc" hidden><ol>${it.chapters.map((c, i) => `<li><a href="#rch-${i}"${i >= limit ? ' class="locked"' : ''}>${esc(c.t)}</a></li>`).join('')}</ol></nav>
  <div class="r-scroll">
    <article class="r-text">
      <h1>${esc(it.title)}</h1><p class="r-by">${esc(it.author)} · ${it.year}</p>
      ${chapters.map((c, i) => `<section id="rch-${i}"><h2>${esc(c.t)}</h2>${c.p.map((p) => `<p>${esc(p)}</p>`).join('')}</section>`).join('')}
      ${lockMsg}
    </article>
    <div class="r-pdf" hidden>${Array.from({ length: Math.min(4, limit + 1) }, (_, i) => `<div class="r-page"><b>${esc(it.title)}</b><span>Halaman ${i + 1}</span>${'<i></i>'.repeat(14)}</div>`).join('')}<p class="r-pdfnote">Halaman menyesuaikan lebar layar. Pakai A−/A+ untuk zoom (geser ke samping saat diperbesar) dan ‹ › untuk pindah halaman.</p></div>
  </div>
  <div class="r-pnav" hidden><button class="r-btn" data-pg="-1" aria-label="Halaman sebelumnya">‹</button><span aria-live="polite">Hal. <b>1</b> / ${Math.min(4, limit + 1)}</span><button class="r-btn" data-pg="1" aria-label="Halaman berikutnya">›</button></div>`;
  el.hidden = false;
  el.dataset.theme = pref.theme;
  el.style.setProperty('--rsize', pref.size + 'px');
  el.style.setProperty('--pzoom', 1);
  document.body.classList.add('lock');
  const scroller = el.querySelector('.r-scroll');
  const bar = el.querySelector('.r-progress i');
  const prog = () => {
    const m = scroller.scrollHeight - scroller.clientHeight; bar.style.width = (m > 0 ? (scroller.scrollTop / m) * 100 : 100) + '%';
    if (!el.querySelector('.r-pdf').hidden) el.querySelector('.r-pnav b').textContent = currentPage(el) + 1;
  };
  scroller.addEventListener('scroll', prog, { passive: true });
  const target = el.querySelector(`#rch-${Math.min(start, limit - 1)}`);
  requestAnimationFrame(() => { if (target && start > 0) scroller.scrollTop = target.offsetTop - 8; prog(); });
  el.querySelector('[data-close]').focus();
}

// Index of the PDF page whose top is nearest above the middle of the viewport.
function currentPage(el) {
  const mid = el.querySelector('.r-scroll').getBoundingClientRect().top + 60;
  const pages = [...el.querySelectorAll('.r-page')];
  return Math.max(0, pages.filter((p) => p.getBoundingClientRect().top <= mid).length - 1);
}

function setPdfMode(el, on) {
  el.querySelector('.r-pdf').hidden = !on; el.querySelector('.r-text').hidden = on;
  el.querySelector('.r-pnav').hidden = !on;
  const b = el.querySelector('[data-mode]'); b.setAttribute('aria-pressed', String(on)); b.textContent = on ? 'Mode teks' : 'PDF asli';
}

document.addEventListener('click', (e) => {
  const el = document.getElementById('reader');
  if (!el || el.hidden) return;
  const t = e.target.closest('button, a');
  if (!t || !el.contains(t)) return;
  const toc = el.querySelector('.r-toc');
  if (t.hasAttribute('data-close')) { el.hidden = true; document.body.classList.remove('lock'); }
  else if (t.hasAttribute('data-font') && !el.querySelector('.r-pdf').hidden) {
    const z = Math.min(2.5, Math.max(1, Number(el.style.getPropertyValue('--pzoom')) + 0.25 * Number(t.dataset.font)));
    el.style.setProperty('--pzoom', z);
  } else if (t.hasAttribute('data-pg')) {
    const pages = el.querySelectorAll('.r-page');
    const i = Math.min(pages.length - 1, Math.max(0, currentPage(el) + Number(t.dataset.pg)));
    const sc = el.querySelector('.r-scroll');
    sc.scrollTop += pages[i].getBoundingClientRect().top - sc.getBoundingClientRect().top - 16;
    el.querySelector('.r-pnav b').textContent = i + 1;
  } else if (t.hasAttribute('data-font')) {
    pref.size = Math.min(26, Math.max(14, pref.size + 2 * Number(t.dataset.font)));
    el.style.setProperty('--rsize', pref.size + 'px');
  } else if (t.hasAttribute('data-theme')) {
    const order = ['light', 'sepia', 'dark'];
    pref.theme = order[(order.indexOf(pref.theme) + 1) % order.length];
    el.dataset.theme = pref.theme;
  } else if (t.hasAttribute('data-toc')) {
    toc.hidden = !toc.hidden; t.setAttribute('aria-expanded', String(!toc.hidden));
  } else if (t.hasAttribute('data-mode')) {
    setPdfMode(el, el.querySelector('.r-pdf').hidden);
  } else if (t.hasAttribute('data-login-r')) {
    setLoggedIn(true); renderDetail(currentDetail); openReader(currentDetail, 1);
  } else if (t.closest('.r-toc')) {
    e.preventDefault();
    if (t.classList.contains('locked')) return;
    const sec = el.querySelector(t.getAttribute('href'));
    const sc = el.querySelector('.r-scroll');
    setPdfMode(el, false);
    sc.scrollTop = sec.offsetTop - 8; toc.hidden = true;
  }
});
document.addEventListener('keydown', (e) => {
  const el = document.getElementById('reader');
  if (e.key === 'Escape' && el && !el.hidden) { el.hidden = true; document.body.classList.remove('lock'); }
});

initDetail();
