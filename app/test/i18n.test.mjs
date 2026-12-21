// ID -> EN interface translation (src/i18n.js runs in the browser; loaded here with a stub DOM).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const window = {};
vm.runInNewContext(readFileSync(new URL('../src/i18n.js', import.meta.url), 'utf8'), {
  window, localStorage: { getItem: () => null }, document: { title: '', addEventListener() {} }, MutationObserver: class {},
});
const t = window.olTranslate;

test('labels, patterns and compound strings translate; collection data stays', () => {
  assert.equal(t('Lokasi Perpustakaan'), 'Library Locations');
  assert.equal(t('Jam operasional'), 'Opening hours');
  assert.equal(t('Kampus Utara - Gedung Pustaka Lantai 5'), 'North Campus - Pustaka Building, Floor 5');
  assert.equal(t('Tesis · 2026 · Perlu login SSO'), 'Master thesis · 2026 · SSO sign-in required');
  assert.equal(t('Jumat, 20 November 2026'), 'Friday, 20 November 2026');
  assert.equal(t('· bantu kami memperbaiki layanan (±3 menit)'), '· help us improve our services (±3 minutes)');
  assert.equal(t('Tampilkan 26 hasil'), 'Show 26 results');
  assert.equal(t('hasil untuk “python”'), 'results for “python”');
  assert.equal(t('Dilihat 8.851 kali'), 'Viewed 8,851 times');
  assert.equal(t('Rizky Nugroho'), null);
});
