// Redesigned home page (Masalah 3): one clear job above the fold (search),
// then the few tasks people actually come for. Secondary content is
// moved down and collapsed instead of competing for attention.
import { icon } from '../icons.mjs';
import { TOP_TASKS, QUICK, LOCATIONS, NEWS, ERES, NETWORKS, ANALYTICS, TODAY, OFFICIAL, infoHref } from '../data.mjs';
import { CATALOG_ITEMS } from '../catalog-data.mjs';
import { ACCESS as ACCESS_LABEL } from '../search.mjs';
import { searchBox } from './sub.mjs';

const EXAMPLES = ['machine learning', 'cyber security', 'cloud computing', 'COBIT 2019', 'UMKM', 'user experience'];

function hero() {
  return `<section class="wrap h2-hero">
  <h1>Cari referensi untuk tugas &amp; penelitianmu</h1>
  <p class="h2-sub">${CATALOG_ITEMS.length} koleksi contoh · skripsi, jurnal, e-book, dan buku cetak</p>
  ${searchBox({ big: true })}
  <div class="h2-try"><span>Coba:</span>${EXAMPLES.map((q) => `<a class="chip" href="/home/catalog.html?q=${encodeURIComponent(q)}">${q}</a>`).join('')}</div>
  <p class="h2-hint">${icon('sparkle', 14)}Boleh pakai Bahasa Indonesia atau Inggris, dan salah ketik akan dikoreksi otomatis.</p>
</section>`;
}

function tasks() {
  return `<section class="wrap h2-sec" aria-labelledby="t-tasks">
  <div class="h2-head"><h2 id="t-tasks">Layanan yang sering dipakai</h2><a class="link" href="/home/servicesandfacilities.html">Semua layanan (${QUICK.length}) ${icon('arrow', 12)}</a></div>
  <div class="tasks">${TOP_TASKS.map(([l, ic, c, d, url]) => `<a class="task" href="${url}" target="_blank" rel="noopener"><span class="task-ic" style="color:${c}">${icon(ic, 24)}</span><span><b>${l}</b><small>${d}</small></span><span class="task-ext" aria-hidden="true">&#8599;</span><span class="sr-only">(buka di tab baru)</span></a>`).join('')}</div>
</section>`;
}

function latest() {
  const items = [...CATALOG_ITEMS].sort((a, b) => b.added.localeCompare(a.added)).slice(0, 10);
  return `<section class="wrap h2-sec" aria-labelledby="t-new">
  <div class="h2-head"><h2 id="t-new">Baru ditambahkan</h2><a class="link" href="/home/catalog.html?sort=newest">Lihat semua ${icon('arrow', 12)}</a></div>
  <ul class="shelf">${items.map((it) => `<li><a class="shelf-it" href="/home/detail.html?id=${it.id}">
    <img src="/assets/${it.cover === 'dark' ? 'cover-dark' : 'cover'}.svg" alt="" width="120" height="165" loading="lazy">
    <span class="tag t-${it.type}">${it.typeLabel}</span>
    <b>${it.title}</b>
    <small>${it.year} · <span class="accs a-${ACCESS_LABEL[it.access].c}">${ACCESS_LABEL[it.access].l}</span></small>
  </a></li>`).join('')}</ul>
</section>`;
}

function infoRow() {
  const main = LOCATIONS[0];
  const others = LOCATIONS.slice(1).map((l) => `<li><span>${l.name.replace(/<br[^>]*>/, ' ')}</span><b>${l.open}</b></li>`).join('');
  const news = NEWS.slice(0, 3).map(([t, d]) => `<li><a href="${infoHref(t)}"><span>${t}</span><small>${d}</small></a></li>`).join('');
  return `<section class="wrap h2-cols">
  <div class="h2-card">
    <h2>${icon('clock', 18, 'red')}Jam buka hari ini</h2>
    <p class="today">${TODAY.replace('Friday', 'Jumat').replace('November', 'November')}</p>
    <p class="open-now"><span class="dot"></span><b>Buka</b> ${main.open} · ${main.short || main.name}</p>
    <details class="more"><summary>Lokasi lain (${LOCATIONS.length - 1})</summary><ul class="hours">${others}</ul></details>
  </div>
  <div class="h2-card">
    <h2>${icon('news', 18, 'red')}Berita terbaru</h2>
    <ul class="news2">${news}</ul>
    <a class="link" href="${OFFICIAL.news}" target="_blank" rel="noopener">Semua berita &#8599;</a>
  </div>
</section>`;
}

// Shown open, as on the official site (respondent R23: folded sections hid the information).
function eresources() {
  const eres = ERES.map(([, k], i) => `<li><a class="er${k ? ' ' + k : ''}" href="${infoHref('E-Resource ' + (i + 1))}"><img src="/assets/logos/e${i}.svg" alt="E-resource ${i + 1}" width="109" height="41" loading="lazy"></a></li>`).join('');
  const net = (title, arr, p) => `<div class="net-g"><h3>${title}</h3><div>${arr.map((h, i) => `<a class="nw" href="${infoHref('Jaringan perpustakaan')}"><img src="/assets/logos/${p}${i}.svg" alt="Logo jaringan ${title}" width="115" height="36" loading="lazy"></a>`).join('')}</div></div>`;
  const ext = 'target="_blank" rel="noopener"';
  return `<section class="wrap h2-sec p2-card" aria-labelledby="t-eres">
  <div class="p2-head"><h2 id="t-eres">${icon('globe', 18, 'red')}E-Resource &amp; jaringan perpustakaan</h2>
    <div class="p2-links"><a class="btn ghost sm" href="${OFFICIAL.subjectGuide}" ${ext}>Panduan subjek &#8599;</a><a class="btn ghost sm" href="${OFFICIAL.subscribed}" ${ext}>Daftar judul langganan &#8599;</a></div></div>
  <p class="p2-hint">Database jurnal yang dilanggan kampus. <span class="only-hp">Geser ke samping untuk melihat semua.</span></p>
  <ul class="er-rail" aria-label="Daftar e-resource">${eres}</ul>
  <div class="nets3">${net('Kampus', NETWORKS.campus, 'campus')}${net('Terintegrasi', NETWORKS.integ, 'integ')}${net('Nasional', NETWORKS.natl, 'natl')}</div>
</section>`;
}

// Shown open with large numbers; per-campus detail in tabs instead of four stacked cards.
function stats() {
  const tot = ANALYTICS.total.map(([ic, n, l]) => `<div class="st-card"><span class="st-ic">${icon(ic, 20)}</span><b>${n}</b><small>${l}</small></div>`).join('');
  const labels = ['Kunjungan', 'Pinjam', 'Dikembalikan', 'Ruangan'];
  const tabs = ANALYTICS.campus.map(([n], i) => `<button type="button" role="tab" class="st-tab${i ? '' : ' on'}" aria-selected="${!i}" data-st="${i}">${n}</button>`).join('');
  const panes = ANALYTICS.campus.map(([n, v], i) => `<div class="st-pane" role="tabpanel" data-stp="${i}"${i ? ' hidden' : ''}>${v.map((x, j) => `<div><b${x === 'N/A' ? ' class="na"' : ''}>${x === 'N/A' ? '–' : x}</b><small>${labels[j]}</small></div>`).join('')}</div>`).join('');
  return `<section class="wrap h2-sec p2-card" aria-labelledby="t-stat">
  <div class="p2-head"><h2 id="t-stat">${icon('pulse', 18, 'red')}Statistik hari ini <small>${TODAY.replace('Friday', 'Jumat')}</small></h2>
    <div class="p2-links"><a class="btn ghost sm" href="${OFFICIAL.analytics}" target="_blank" rel="noopener">Lihat statistik lengkap &#8599;</a></div></div>
  <p class="p2-sub">Semua kampus</p>
  <div class="st-grid">${tot}</div>
  <p class="p2-sub">Per kampus</p>
  <div class="st-tabs" role="tablist" aria-label="Pilih kampus">${tabs}</div>
  ${panes}
  <p class="p2-hint">Angka contoh. Tanda – berarti layanan tidak tersedia di kampus itu.</p>
</section>`;
}

export function homeBody() {
  return `<main class="home2">
${hero()}
${tasks()}
${latest()}
${eresources()}
${stats()}
${infoRow()}
<section class="wrap h2-survey"><a href="${infoHref('Survei Kepuasan Pengguna 2026')}">${icon('chat', 18)}<span><b>Survei Kepuasan Pengguna 2026</b> · bantu kami memperbaiki layanan (±3 menit)</span>${icon('arrow', 12)}</a></section>
</main>`;
}
