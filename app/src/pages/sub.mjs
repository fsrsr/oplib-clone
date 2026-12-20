import { icon } from '../icons.mjs';
import { crumbs } from '../layout.mjs';
import { SERVICES, FACILITIES, GUIDES, GALLERY, infoHref } from '../data.mjs';

// Search box shared by home, catalog and detail. `big` = hero version on the home page.
export function searchBox({ big = false, value = '' } = {}) {
  return `<form class="sbox${big ? ' big' : ''}" action="/home/catalog.html" role="search" autocomplete="off">
  <label class="sr-only" for="q${big ? 'h' : ''}">Cari koleksi</label>
  <div class="sbox-field">
    ${icon('search', big ? 22 : 18)}
    <input id="q${big ? 'h' : ''}" type="search" name="q" value="${value}" placeholder="Cari judul, topik, atau penulis, mis. machine learning" enterkeyhint="search"
      role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="ac${big ? 'h' : ''}">
    <button class="sbox-clear" type="button" aria-label="Hapus kata kunci" hidden>${icon('x', 14)}</button>
  </div>
  <button class="sbox-go" type="submit">Cari</button>
  <ul class="ac" id="ac${big ? 'h' : ''}" role="listbox" hidden></ul>
</form>`;
}

// Catalog = search results page (Masalah 1, 3). Results are rendered by catalog-ui.mjs.
export function catalogBody() {
  return `<main class="wrap sheet catalog2">
  ${crumbs('Katalog')}
  <h1 class="sr-only">Katalog</h1>
  <div class="c2-search">${searchBox()}</div>
  <div class="c2-notice" id="notice" aria-live="polite"></div>
  <div class="c2-grid">
    <aside class="c2-filters" id="filters" aria-label="Saring hasil">
      <div class="fs-head"><h2>Saring hasil</h2><button class="fs-close" type="button" aria-label="Tutup filter">${icon('x', 16)}</button></div>
      <div id="facets"></div>
      <div class="fs-foot"><button class="btn ghost" type="button" data-reset>Reset</button><button class="btn primary fs-apply" type="button">Tampilkan hasil</button></div>
    </aside>
    <section class="c2-main" aria-label="Hasil pencarian">
      <div class="c2-bar">
        <p class="c2-count" id="count" aria-live="polite">Memuat koleksi…</p>
        <div class="c2-tools">
          <button class="btn ghost fs-open" type="button">${icon('sliders', 15)}Filter<span class="fs-n" hidden></span></button>
          <label class="sort"><span>Urutkan</span><select id="sort"></select></label>
        </div>
      </div>
      <div class="chips-active" id="active"></div>
      <ol class="results" id="results"></ol>
      <nav class="pager2" id="pager" aria-label="Halaman hasil"></nav>
    </section>
  </div>
</main>`;
}

// Detail page shell, filled by catalog-ui.mjs from ?id= (Masalah 2).
export function detailBody() {
  return `<main class="wrap sheet detail2" id="detail">
  ${crumbs([['Katalog', '/home/catalog.html'], 'Detail koleksi'])}
  <p class="c2-count">Memuat…</p>
</main>
<div class="reader" id="reader" hidden role="dialog" aria-modal="true" aria-label="Pembaca dokumen"></div>`;
}

function svcCard(s) {
  const hl = s.hl ? `<a class="svc-hl" href="${infoHref(s.hl[0])}">${icon(s.hl[2], 14)}<span>${s.hl[0]}</span><em>${s.hl[1]}</em></a>` : '';
  const links = s.links.map((l) => {
    const [t, full] = Array.isArray(l) ? l : [l, ''];
    return `<a class="svc-l${full ? ' full' : ''}" href="${infoHref(t)}"><span>${t}</span>${icon('arrow', 13)}</a>`;
  }).join('');
  return `<div class="svc">
  <div class="svc-h"><span class="svc-ic">${icon(s.icon, 18)}</span><h2>${s.title}</h2><span class="svc-b">${s.badge}</span></div>
  ${hl}
  ${links ? `<div class="svc-links c${s.cols}">${links}</div>` : ''}
</div>`;
}

export function servicesBody() {
  return `<main class="wrap sheet services">
  ${crumbs('Layanan &amp; Fasilitas')}
  <h1>Layanan &amp; Fasilitas</h1>
  <p class="lead">Panduan cepat dan direktori lengkap layanan akademik serta fasilitas perpustakaan. Gunakan bilah pencarian atau pilih tab di bawah:</p>
  <label class="qsearch">${icon('search', 20)}<input type="text" placeholder="Cari cepat (cth: Peminjaman, Ruang Diskusi, NOVA, Kindle, Plagiasi)..." data-filter=".svc"></label>
  <div class="tabs" role="tablist"><button class="tab on" data-tab="akademik" type="button">${icon('squares', 15)}<span>Layanan Akademik</span></button><button class="tab" data-tab="fasilitas" type="button">${icon('hotel', 15)}<span>Fasilitas Perpustakaan</span></button></div>
  <div class="svc-grid" data-pane="akademik">${SERVICES.map(svcCard).join('')}</div>
  <div class="svc-grid" data-pane="fasilitas" hidden>${FACILITIES.map(svcCard).join('')}</div>
</main>`;
}

export function guidesBody() {
  return `<main class="wrap sheet guides">
  ${crumbs('Panduan Perpustakaan')}
  <h1>Panduan Perpustakaan</h1>
  <p class="lead">Infografis lengkap panduan dan layanan perpustakaan. Ketik di bawah untuk mencari cepat:</p>
  <label class="qsearch">${icon('search', 20)}<input type="text" placeholder="Cari layanan (cth: Peminjaman, Plagiasi, Skripsi, Capstone, NOVA)..." data-filter=".svc"></label>
  <div class="svc-grid g">${GUIDES.map(svcCard).join('')}</div>
</main>`;
}

function photo(v) {
  return `<img class="gimg" src="/assets/gallery/${v}.svg" alt="Foto galeri" width="830" height="466">`;
}

export function galleryBody() {
  const blocks = GALLERY.map((b) => {
    const st = `style="margin-top:${b.mt}px"`;
    if (b.k === 'hero') return `<p class="gb g-img" ${st}>${photo('hero')}</p>`;
    if (b.k === 'intro') return `<p class="gb g-img" ${st}>${photo('intro')}</p>`;
    if (b.k === 'empty') return `<p class="gb g-empty" ${st}></p>`;
    if (b.k === 'cap') return `<p class="gb g-cap" ${st}>${b.t}</p>`;
    return `<p class="gb g-img" ${st}>${photo(b.v)}</p>`;
  }).join('');
  return `<main class="wrap sheet gallery">
  ${crumbs('Galeri')}
  <h1>Galeri Open Library</h1>
  <div class="views">${icon('eye', 13)}Dilihat 8.851 kali</div>
  <div class="g-box">${blocks}</div>
</main>`;
}

// Stand-in for pages outside the prototype (guides, news, profile...). main.js fills the title from ?t=.
export function infoBody() {
  return `<main class="wrap sheet info2" id="info">
  ${crumbs('Informasi')}
  <h1 data-t>Informasi</h1>
  <div class="info-card">
    <div class="info-art" aria-hidden="true">${icon('bookopen', 40)}</div>
    <div>
      <p class="info-lead">Halaman ini berada di luar cakupan prototipe. Di situs asli, tautan <b data-t>ini</b> membuka infografis atau halaman informasinya sendiri.</p>
      <p class="info-sub">Prototipe ini fokus pada pencarian, hasil pencarian, halaman detail, dan pembaca di HP.</p>
      <div class="info-acts">
        <button class="btn ghost" type="button" data-back>Kembali</button>
        <a class="btn primary" href="/home/catalog.html" data-q>Cari di katalog</a>
      </div>
    </div>
  </div>
</main>`;
}
