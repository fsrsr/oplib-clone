import { icon } from './icons.mjs';
import { NAV, LOCATIONS, ORG, NPP, infoHref } from './data.mjs';

// Placeholder brand mark (an owl-ish badge + two-line wordmark), drawn in CSS/SVG.
export function logo(cls = '') {
  return `<span class="logo ${cls}"><svg class="logo-owl" viewBox="0 0 40 40" aria-hidden="true">
<circle cx="20" cy="21" r="17" fill="#f59e0b"/><circle cx="20" cy="24" r="13" fill="#16a34a"/>
<circle cx="13.5" cy="16" r="6" fill="#fff" stroke="#b91c1c" stroke-width="2"/><circle cx="26.5" cy="16" r="6" fill="#fff" stroke="#b91c1c" stroke-width="2"/>
<circle cx="13.5" cy="16" r="2.5" fill="#111"/><circle cx="26.5" cy="16" r="2.5" fill="#111"/>
<path d="M9 26h22v10H9z" fill="#dc2626"/><path d="M20 26v10" stroke="#fff" stroke-width="1.5"/><path d="M5 6l6 4M35 6l-6 4" stroke="#0ea5e9" stroke-width="3" stroke-linecap="round"/></svg>
<span class="logo-text"><span>University</span><span>Open Library</span></span></span>`;
}

export function header(active) {
  const items = NAV.map((n) => {
    const caret = n.menu ? icon('caret', 10, 'caret') : '';
    const menu = n.menu
      ? `<ul class="dd">${n.menu.map(([l, h]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul>`
      : '';
    const link = n.menu
      ? `<button class="nav-link${active === n.key ? ' active' : ''}" type="button" aria-expanded="false" aria-haspopup="true">${n.label}${caret}</button>`
      : `<a class="nav-link${active === n.key ? ' active' : ''}" href="${n.href}">${n.label}</a>`;
    return `<li class="nav-item${n.menu ? ' has-dd' : ''}">${link}${menu}</li>`;
  }).join('');
  const drawerItems = NAV.map((n) => n.menu
    ? `<li><span class="dr-group">${n.label}</span><ul>${n.menu.map(([l, h]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul></li>`
    : `<li><a href="${n.href}"${active === n.key ? ' aria-current="page"' : ''}>${n.label}</a></li>`).join('');
  return `<header class="site-head"><div class="topbar wrap">
  <a class="brand" href="/" aria-label="Beranda Open Library">${logo()}</a>
  <nav class="mainnav" aria-label="Menu utama"><ul class="nav">${items}</ul></nav>
  <div class="actions">
    <button class="pill-btn green sso-btn" type="button">Masuk (SSO)</button>
    <div class="lang"><a href="#" class="on" aria-current="true" data-lang="id" lang="id" aria-label="Bahasa Indonesia">ID</a><span>|</span><a href="#" data-lang="en" lang="en" aria-label="English">EN</a></div>
  </div>
  <button class="burger" type="button" aria-label="Buka menu" aria-expanded="false" aria-controls="drawer">${icon('menu', 26)}</button>
</div></header>
<div class="dr-backdrop" hidden></div>
<nav class="drawer" id="drawer" aria-label="Menu" hidden>
  <div class="dr-head"><b>Menu</b><button type="button" class="dr-close" aria-label="Tutup menu">${icon('x', 18)}</button></div>
  <ul class="dr-list">${drawerItems}</ul>
  <div class="dr-foot">
    <button class="btn primary sso-btn" type="button">Masuk (SSO)</button>
    <div class="lang dr-lang"><a href="#" class="on" aria-current="true" data-lang="id" lang="id" aria-label="Bahasa Indonesia">ID</a><span>|</span><a href="#" data-lang="en" lang="en" aria-label="English">EN</a></div>
  </div>
</nav>`;
}

// Compact card (respondent R15: the full cards stacked too much). Full address and hours on demand.
function locCard(l) {
  const emails = l.emails.map((e) => `<a href="mailto:${e}">${e}</a>`).join('<br>');
  const hours = l.hours.map(([d, t]) => `<tr><th>${d}</th><td>${t}</td></tr>`).join('');
  return `<li class="loc2">
  <h5>${l.name.replace(/<br[^>]*>/, ' ')}</h5>
  <p class="loc2-open">${icon('clock', 14)}Senin - Jumat ${l.open}</p>
  <div class="loc2-act">
    <a class="soc wa2" href="${infoHref('WhatsApp Layanan Perpustakaan')}">${icon('whatsapp', 15)}WhatsApp</a>
    <a class="soc" href="mailto:${l.emails[0]}">${icon('mail', 15)}Email</a>
  </div>
  <details class="loc2-more"><summary>Alamat &amp; jam lengkap</summary>
    <div class="addr">${l.addr.join('<br>')}</div>
    <ul class="contact">
      <li>${icon('whatsapp', 17, 'wa')}<span>${l.wa}</span></li>
      ${l.fax ? `<li>${icon('printer', 16, 'red')}<span>${l.fax}</span></li>` : ''}
      <li>${icon('mail', 16, 'red mail')}<span>${emails}</span></li>
    </ul>
    <div class="ophead">Jam operasional</div>
    <table class="optable">${hours}</table>
  </details>
</li>`;
}

export function footer(path = '/') {
  return `<footer class="site-footer">
  <div class="foot-inner wrap">
    <h4 class="foot-title">Lokasi Perpustakaan</h4>
    <p class="loc-hint">${LOCATIONS.length} lokasi · geser ke samping untuk lokasi lain</p>
    <ul class="locs2" aria-label="Lokasi perpustakaan">${LOCATIONS.map(locCard).join('')}</ul>
    <div class="foot-bottom">
      <div class="foot-logos"><span class="uni-mark"><b>U</b><span>University<small>Campus</small></span></span><i class="sep"></i>${logo('foot')}</div>
      <h4>${ORG}</h4>
      <div class="npp">${NPP}</div>
      <p class="foot-proto">Prototipe redesign berbasis HMW · <a href="https://openlibrary.telkomuniversity.ac.id${path}" target="_blank" rel="noopener">Bandingkan dengan situs resmi &#8599;</a></p>
    </div>
  </div>
  <p class="cc"><span class="cc-badge"><b>cc</b><i>BY</i><i>NC</i></span></p>
</footer>
<div class="floaters">
  <button class="fl-close" type="button" aria-label="Tutup">${icon('x', 12)}</button>
  <button class="fl-btn blue" type="button" aria-label="Aksesibilitas" aria-expanded="false" aria-controls="p-a11y" data-panel="p-a11y">${icon('access', 22)}</button>
  <span class="fl-label blue">Aksesibilitas</span>
  <button class="fl-btn green" type="button" aria-label="Bantuan" aria-expanded="false" aria-controls="p-help" data-panel="p-help">${icon('help', 22)}</button>
  <span class="fl-label green">Bantuan</span>
</div>
<div class="fl-panel" id="p-a11y" role="dialog" aria-label="Pengaturan aksesibilitas" hidden>
  <div class="flp-h"><b>Aksesibilitas</b><button type="button" class="flp-x" aria-label="Tutup">${icon('x', 14)}</button></div>
  <p class="flp-l">Ukuran teks</p>
  <div class="flp-seg" role="group" aria-label="Ukuran teks"><button type="button" data-fs="100">A</button><button type="button" data-fs="115">A+</button><button type="button" data-fs="130">A++</button></div>
  <label class="flp-t"><input type="checkbox" data-a11y="contrast"> Kontras tinggi</label>
  <label class="flp-t"><input type="checkbox" data-a11y="links"> Garis bawahi tautan</label>
  <label class="flp-t"><input type="checkbox" data-a11y="motion"> Kurangi animasi</label>
  <button type="button" class="btn ghost flp-reset" data-a11y-reset>Kembalikan ke awal</button>
</div>
<div class="fl-panel" id="p-help" role="dialog" aria-label="Bantuan" hidden>
  <div class="flp-h"><b>Butuh bantuan?</b><button type="button" class="flp-x" aria-label="Tutup">${icon('x', 14)}</button></div>
  <a class="flp-a" href="${infoHref('Tanya Pustakawan')}">${icon('headset', 16)}<span><b>Tanya pustakawan</b><small>Chat saat jam layanan</small></span></a>
  <a class="flp-a" href="/home/infografis.html">${icon('bookopen', 16)}<span><b>Panduan perpustakaan</b><small>Peminjaman, SBKP, e-resources</small></span></a>
  <a class="flp-a" href="/home/catalog.html">${icon('search', 16)}<span><b>Tips mencari koleksi</b><small>Bahasa ID/EN dan salah ketik tetap ketemu</small></span></a>
</div>
<div class="toast" id="gtoast" role="status" hidden></div>`;
}

export function page({ title, active, body, path = '/', modules = [] }) {
  return `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<link rel="stylesheet" href="/assets/style.css">
</head>
<body class="pg-${active || 'home'} v2">
${header(active)}
${body}
${footer(path)}
<div class="gt-widget" aria-hidden="true"><a href="/">Pilih Bahasa&#8203;&#9660;</a></div>
<script src="/assets/i18n.js" defer></script>
<script src="/assets/main.js" defer></script>
${modules.map((m) => `<script type="module" src="/assets/${m}"></script>`).join('\n')}
</body>
</html>`;
}

export function crumbs(current) {
  const mid = Array.isArray(current) ? current.slice(0, -1) : [];
  const last = Array.isArray(current) ? current[current.length - 1] : current;
  return `<nav class="crumbs" aria-label="Breadcrumb"><a href="/">${icon('home', 13)}Beranda</a>${mid.map(([l, h]) => `${icon('chevron', 12, 'chev')}<a href="${h}">${l}</a>`).join('')}${icon('chevron', 12, 'chev')}<b>${last}</b></nav>`;
}
