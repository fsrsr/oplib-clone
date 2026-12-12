# Open Library: redesign berbasis HMW (situs statis)

Prototipe redesign Open Library untuk mata kuliah UX. Ada dua versi di satu situs:

- **Versi baru** (`/`): hasil redesign yang menjawab 6 How Might We dari wawancara 44 responden.
- **Versi lama** (`/before/`): clone awal, dibekukan sebagai pembanding (A/B). Setiap halaman punya pita di atas untuk berpindah versi.

Semua konten (nama, alamat, judul, jurnal, logo) adalah **data dummy**.

## Menjalankan
```bash
npm install        # sekali saja
npm run build      # membuat situs ke folder dist/
npm run preview    # buka http://localhost:8081
npm test           # tes skenario pencarian dari wawancara
```
> Jangan membuka `dist/index.html` dengan klik dua kali. Situs harus dijalankan lewat server (`npm run preview`).

## HMW → fitur
| HMW | Masalah (responden) | Fitur di versi baru | Tempat mencoba |
|---|---|---|---|
| 1 Mesin pencari cerdas | Exact match, typo "phyton" 0 hasil, sinonim/EN tidak dikenali (80%) | Stemming ringan ID/EN, sinonim ID↔EN (`network security` → "Keamanan Jaringan"), koreksi typo + "Cari persis", autocomplete, saran saat hasil 0 | Katalog: `phyton`, `network security`, `pembelajaran mesin`, `cyber` |
| 2 Halaman hasil | Tidak ada urutan relevansi, harus buka satu per satu | Urutan **Paling relevan** (BM25), kata yang cocok di-highlight, cuplikan abstrak, "Lihat ringkasan" di tempat, label akses jelas | Katalog |
| 3 Detail di HP | Teks kecil, harus zoom/geser (77%) | Halaman detail satu kolom, teks ≥16px, tombol aksi sticky di bawah, status akses dengan alasan dan langkah berikutnya | `home/detail.html?id=…` di lebar 390px |
| 4 PDF viewer mobile | PDF terpotong, pindah ke laptop | Pembaca teks reflow: daftar isi per bab, A−/A+, tema terang/sepia/gelap, progres baca; mode "PDF asli" untuk pembanding | Tombol **Baca** di halaman detail |
| 5 Beranda sederhana | Beranda padat, kolom cari tidak menonjol (75%) | Search jadi hero di atas lipatan + contoh kueri; 24 menu → 6 layanan teratas; e-resources & statistik dilipat | Beranda |
| 6 Menu & filter sederhana | Filter teknis, menu membingungkan | 3 grup filter berbahasa awam dengan jumlah hasil, chip filter aktif + reset, bottom sheet di HP; menu 7 → 5 label satu bahasa | Katalog (tombol Filter di HP), header |

Temuan sekunder yang ikut dijawab: status akses ambigu ("Tidak Tersedia" vs "Perlu Login") → label + penjelasan; skripsi terpisah per bab → daftar isi dalam satu pembaca.

Interaksi pendukung di semua halaman versi baru:
- Menu "Tentang" dibuka dengan klik/tap (bekerja di HP, bukan hanya hover).
- Tombol **Aksesibilitas** membuka panel ukuran teks (100/115/130%), kontras tinggi, garis bawah tautan, dan kurangi animasi. Pengaturan disimpan di `localStorage` (`ol-a11y`), sejalan dengan HMW 3.
- Tombol **Bantuan** membuka pintasan ke Tanya Pustakawan, Panduan, dan tips mencari.
- Tautan yang tujuannya di luar cakupan prototipe (infografis panduan, berita, profil, media sosial) membuka `home/info.html?t=…`, bukan kembali ke beranda.

Versi `/before/` sengaja dibiarkan apa adanya (termasuk tombol yang tidak berfungsi) supaya pembanding tetap jujur.

Login SSO hanya simulasi: tombol "Masuk (SSO)" menyimpan status di `sessionStorage` agar alur akses penuh bisa didemokan.

## Halaman
| Path | Halaman |
|---|---|
| `/` | Beranda (baru) |
| `/home/catalog.html?q=…` | Hasil pencarian (state di URL: `q`, `type`, `year`, `access`, `sort`, `page`, `exact`) |
| `/home/detail.html?id=…` | Detail koleksi + pembaca |
| `/home/servicesandfacilities.html`, `/home/infografis.html`, `/home/gallery.html` | Layanan, Panduan, Galeri |
| `/home/info.html?t=…` | Halaman pengganti untuk tautan di luar cakupan prototipe |
| `/before/…` | Clone lama |

## Struktur
```
build.mjs              membuat dist/ (versi baru + /before/) dan assets/catalog.json
serve.mjs              server preview lokal
src/catalog-data.mjs   koleksi dummy (82 item pertama)
src/catalog-data-more.mjs  142 item tambahan (total 224, ≥3 item per subjek)
src/search.mjs         mesin pencari (tanpa DOM, dites dengan node --test)
src/catalog-ui.mjs     UI di browser: autocomplete, hasil, filter, detail, pembaca
src/pages/             isi halaman versi baru
src/layout.mjs         header, footer, pita A/B
src/style.css          gaya clone + bagian "REDESIGN (v2)"
src/before/            salinan beku clone lama
test/search.test.mjs   skenario uji dari wawancara
```
