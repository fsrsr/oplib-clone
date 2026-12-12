import { mkdirSync, writeFileSync, copyFileSync, readFileSync, rmSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { page } from './src/layout.mjs';
import { page as pageBefore } from './src/before/layout.mjs';
import { homeBody } from './src/pages/home.mjs';
import { catalogBody, detailBody, servicesBody, guidesBody, galleryBody, infoBody } from './src/pages/sub.mjs';
import { homeBody as homeBefore } from './src/before/pages/home.mjs';
import * as subBefore from './src/before/pages/sub.mjs';
import { CATALOG_ITEMS } from './src/catalog-data.mjs';
import { foSvg, coverSvg, darkCoverSvg, gallerySvg } from './src/svg.mjs';
import { ERES, NETWORKS } from './src/data.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, 'dist');
if (existsSync(out)) rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, 'assets', 'fonts'), { recursive: true });
mkdirSync(join(out, 'home'), { recursive: true });
mkdirSync(join(out, 'before', 'home'), { recursive: true });
mkdirSync(join(out, 'before', 'assets'), { recursive: true });

const fontDir = join(root, 'node_modules', '@fontsource', 'plus-jakarta-sans', 'files');
for (const w of [400, 500, 600, 700, 800]) {
  copyFileSync(join(fontDir, `plus-jakarta-sans-latin-${w}-normal.woff2`), join(out, 'assets', 'fonts', `pjs-${w}.woff2`));
}
for (const w of [400, 500]) {
  const f = join(fontDir, `plus-jakarta-sans-latin-${w}-italic.woff2`);
  if (existsSync(f)) copyFileSync(f, join(out, 'assets', 'fonts', `pjs-${w}i.woff2`));
}

writeFileSync(join(out, 'assets', 'style.css'), readFileSync(join(root, 'src', 'style.css')));
writeFileSync(join(out, 'assets', 'main.js'), readFileSync(join(root, 'src', 'main.js')));
for (const f of ['search.mjs', 'catalog-ui.mjs']) writeFileSync(join(out, 'assets', f), readFileSync(join(root, 'src', f)));
writeFileSync(join(out, 'assets', 'catalog.json'), JSON.stringify(CATALOG_ITEMS));
// Frozen "before" clone: its own CSS/JS, shared images and fonts.
writeFileSync(join(out, 'before', 'assets', 'style.css'), readFileSync(join(root, 'src', 'before', 'style.css'), 'utf8').replace(/url\(fonts\//g, 'url(/assets/fonts/'));
writeFileSync(join(out, 'before', 'assets', 'main.js'), readFileSync(join(root, 'src', 'before', 'main.js')));

mkdirSync(join(out, 'assets', 'logos'), { recursive: true });
mkdirSync(join(out, 'assets', 'gallery'), { recursive: true });
writeFileSync(join(out, 'assets', 'cover.svg'), coverSvg());
writeFileSync(join(out, 'assets', 'cover-dark.svg'), darkCoverSvg());
ERES.forEach(([h], i) => writeFileSync(join(out, 'assets', 'logos', `e${i}.svg`), foSvg(109, 41, h)));
for (const k of Object.keys(NETWORKS)) NETWORKS[k].forEach((h, i) => writeFileSync(join(out, 'assets', 'logos', `${k}${i}.svg`), foSvg(115, 36, h)));
for (const v of ['hero', 'intro', 'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'trophy', 'cert']) writeFileSync(join(out, 'assets', 'gallery', `${v}.svg`), gallerySvg(v));

const pages = [
  ['index.html', '/', { title: 'Open Library - University', active: '', body: homeBody() }],
  ['home/catalog.html', '/home/catalog.html', { title: 'Katalog - Open Library', active: 'catalog', body: catalogBody(), modules: ['catalog-ui.mjs'] }],
  ['home/detail.html', '/home/catalog.html', { title: 'Detail koleksi - Open Library', active: 'catalog', body: detailBody(), modules: ['catalog-ui.mjs'] }],
  ['home/servicesandfacilities.html', '/home/servicesandfacilities.html', { title: 'Layanan & Fasilitas - Open Library', active: 'services', body: servicesBody() }],
  ['home/infografis.html', '/home/infografis.html', { title: 'Panduan - Open Library', active: 'guides', body: guidesBody() }],
  ['home/gallery.html', '/home/gallery.html', { title: 'Galeri - Open Library', active: 'about', body: galleryBody() }],
  ['home/info.html', '/', { title: 'Informasi - Open Library', active: '', body: infoBody() }],
];
for (const [file, path, opts] of pages) {
  if (file === 'index.html') opts.modules = ['catalog-ui.mjs'];
  writeFileSync(join(out, file), page({ ...opts, path }));
  console.log('wrote', file);
}

// "Before" pages: rewrite internal links into /before/ and add a ribbon back to the new version.
const before = [
  ['index.html', '/', { title: 'Open Library - University', active: '', body: homeBefore() }],
  ['home/catalog.html', '/home/catalog.html', { title: 'Catalog - Open Library', active: 'catalog', body: subBefore.catalogBody() }],
  ['home/servicesandfacilities.html', '/home/servicesandfacilities.html', { title: 'Services & Facilities - Open Library', active: 'services', body: subBefore.servicesBody() }],
  ['home/infografis.html', '/home/infografis.html', { title: 'Library Guides - Open Library', active: 'guides', body: subBefore.guidesBody() }],
  ['home/gallery.html', '/home/gallery.html', { title: 'Gallery - Open Library', active: 'gallery', body: subBefore.galleryBody() }],
];
const RIBBON = (path) => `<div style="position:fixed;top:0;left:0;right:0;z-index:100;display:flex;justify-content:center;gap:16px;padding:5px 12px;background:#1e293b;color:#fff;font:500 12px/20px system-ui,sans-serif"><span><b>Versi lama</b> · clone sebelum redesign</span><a href="${path}" style="color:#fde68a;text-decoration:underline">Lihat versi baru &rarr;</a></div>`;
for (const [file, path, opts] of before) {
  const html = pageBefore(opts)
    .replace(/href="\/(?!assets\/|before\/)/g, 'href="/before/')
    .replace('/assets/style.css', '/before/assets/style.css')
    .replace('/assets/main.js', '/before/assets/main.js')
    .replace(/action="\/home\//g, 'action="/before/home/')
    .replace(/(<body[^>]*>)/, `$1\n${RIBBON(path)}`);
  writeFileSync(join(out, 'before', file), html);
  console.log('wrote before/' + file);
}
