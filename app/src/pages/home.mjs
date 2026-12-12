// Redesigned home page (HMW 5): one clear job above the fold (search),
// then the few tasks people actually come for. Secondary content is
// moved down and collapsed instead of competing for attention.
import { icon } from '../icons.mjs';
import { TOP_TASKS, QUICK, LOCATIONS, NEWS, ERES, NETWORKS, ANALYTICS, TODAY, infoHref } from '../data.mjs';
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
  <div class="tasks">${TOP_TASKS.map(([l, ic, c, d]) => `<a class="task" href="/home/servicesandfacilities.html"><span class="task-ic" style="color:${c}">${icon(ic, 24)}</span><span><b>${l}</b><small>${d}</small></span></a>`).join('')}</div>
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
    <a class="link" href="${infoHref('Berita & Informasi')}">Semua berita ${icon('arrow', 12)}</a>
  </div>
</section>`;
}

// Kept, but folded away: useful for some users, noise for most first-time visitors.
function secondary() {
  const eres = ERES.map(([, k], i) => `<a class="er${k ? ' ' + k : ''}" href="${infoHref('E-Resource ' + (i + 1))}"><img src="/assets/logos/e${i}.svg" alt="E-resource ${i + 1}" width="109" height="41" loading="lazy"></a>`).join('');
  const net = (arr, p) => arr.map((h, i) => `<a class="nw" href="${infoHref('Jaringan perpustakaan')}"><img src="/assets/logos/${p}${i}.svg" alt="Logo jaringan" width="115" height="36" loading="lazy"></a>`).join('');
  const tot = ANALYTICS.total.map(([ic, n, l]) => `<div class="tstat"><span class="tic">${icon(ic, 16)}</span><span><b>${n}</b><small>${l}</small></span></div>`).join('');
  return `<section class="wrap h2-sec h2-fold">
  <details class="fold">
    <summary><span>${icon('globe', 18, 'red')}<b>E-Resources &amp; jaringan perpustakaan</b><small>Database jurnal langganan, repositori, dan mitra</small></span>${icon('caret', 12)}</summary>
    <div class="fold-body"><div class="er-grid">${eres}</div>
      <div class="nets2">${net(NETWORKS.campus, 'campus')}${net(NETWORKS.integ, 'integ')}${net(NETWORKS.natl, 'natl')}</div></div>
  </details>
  <details class="fold">
    <summary><span>${icon('pulse', 18, 'red')}<b>Statistik hari ini</b><small>Kunjungan, peminjaman, dan akses digital</small></span>${icon('caret', 12)}</summary>
    <div class="fold-body"><div class="tstats">${tot}</div></div>
  </details>
</section>
<section class="wrap h2-survey"><a href="${infoHref('Survei Kepuasan Pengguna 2026')}">${icon('chat', 18)}<span><b>Survei Kepuasan Pengguna 2026</b> · bantu kami memperbaiki layanan (±3 menit)</span>${icon('arrow', 12)}</a></section>`;
}

export function homeBody() {
  return `<main class="home2">
${hero()}
${tasks()}
${latest()}
${infoRow()}
${secondary()}
</main>`;
}
