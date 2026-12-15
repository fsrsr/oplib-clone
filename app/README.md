# Open Library: redesign berbasis HMW (situs statis)

Prototipe redesign Open Library untuk mata kuliah UX, menjawab 3 How Might We dari dokumen kelompok ("Kelompok 1_ Open Library.docx", Tahap 9) berdasarkan 44 responden.
Pembandingnya ("sebelum") adalah situs resmi https://openlibrary.telkomuniversity.ac.id/: pita di atas setiap halaman membuka halaman yang sama di situs resmi.

Semua konten (nama, alamat, judul, jurnal, logo) adalah **data dummy**.

## Menjalankan
```bash
npm install        # sekali saja
npm run build      # membuat situs ke folder dist/
npm run preview    # buka http://localhost:8081
npm test           # tes skenario pencarian dari wawancara
```
> Jangan membuka `dist/index.html` dengan klik dua kali. Situs harus dijalankan lewat server (`npm run preview`).

## HMW → solusi
| HMW | Masalah (responden) | Solusi di dokumen → wujud di prototipe | Tempat mencoba |
|---|---|---|---|
| 1 Akurasi dan relevansi pencarian | Exact match, typo "phyton" 0 hasil, sinonim/EN tidak dikenali, tidak ada urutan relevansi (35/44, 80%) | **Search Suggestion**: autocomplete dan contoh kueri. **Typo Correction**: "Mungkin maksud Anda python" plus "Cari persis"; stemming dan sinonim ID↔EN (`network security` → "Keamanan Jaringan"). **Sort by Relevance**: "Paling relevan" (BM25) dan tahun terbit terbaru/terlama. **Informasi hasil**: judul, penulis, tahun, jenis, cuplikan abstrak ber-highlight, "Lihat ringkasan" di tempat | Katalog: `phyton`, `network security`, `pembelajaran mesin`, `cyber` |
| 2 Pengalaman mobile dan responsivitas | Teks/tombol kecil, kartu terpotong, PDF sulit dibaca, pindah ke laptop (34/44, 77%) | **Responsive Layout** dan **Mobile-Friendly Search Result**: satu kolom, tanpa geser samping di 360px. **Optimasi Teks dan Tombol**: teks ≥16px, target sentuh 44px, tombol aksi sticky. **Mobile-Friendly PDF Viewer**: mode teks reflow (daftar isi per bab, A−/A+, tema, progres) dan mode "PDF asli" yang pas lebar layar, dengan zoom A−/A+ dan navigasi ‹ Hal. x / y › | `home/detail.html?id=…` di lebar 390px, tombol **Baca** |
| 3 Tampilan dan navigasi | Beranda padat, kolom cari tidak menonjol, filter sulit dipahami (33/44, 75%) | **Simplified Homepage**: 24 menu → 6 layanan teratas, e-resources dan statistik dilipat. **Prominent Search Bar**: pencarian jadi hero di atas lipatan. **Simplified Navigation Menu**: 7 → 5 label satu bahasa. **User-Friendly Filter**: grup Jenis koleksi / Tahun terbit / Akses berbahasa awam dengan jumlah hasil, chip aktif + reset, bottom sheet di HP. **Consistent Interface**: satu bahasa, ikon, warna, dan ukuran di semua halaman | Beranda, header, Katalog (tombol Filter di HP) |

## Skenario uji (Tahap 8)
Catat Berhasil (Ya/Tidak), waktu (detik), kesalahan, dan skor 1–5 untuk setiap tugas.
| Peserta | Persona | Tugas | Mulai dari | Selesai bila |
|---|---|---|---|---|
| P1 | Rina | Mencari jurnal tentang keamanan jaringan | Beranda | Membuka detail jurnal yang relevan |
| P2 | Rina | Menyaring ke skripsi 5 tahun terakhir | Katalog `?q=machine learning` | Filter aktif dan hasil menyempit |
| P3 | Dimas | Menemukan kolom pencarian | Beranda | Mengetik kueri pertama |
| P4 | Dimas | Mencari dengan typo `phyton` | Beranda | Memakai saran "python" dan membuka hasil |
| P5 | Dimas | Membuka dan membaca referensi lewat HP | Katalog di lebar 390px | Membaca Bab I di pembaca, atau pindah halaman di mode PDF asli |

Temuan sekunder yang ikut dijawab: status akses ambigu ("Tidak Tersedia" vs "Perlu Login") → label + penjelasan; skripsi terpisah per bab → daftar isi dalam satu pembaca.

Interaksi pendukung di semua halaman versi baru:
- Menu "Tentang" dibuka dengan klik/tap (bekerja di HP, bukan hanya hover).
- Tombol **Aksesibilitas** membuka panel ukuran teks (100/115/130%), kontras tinggi, garis bawah tautan, dan kurangi animasi. Pengaturan disimpan di `localStorage` (`ol-a11y`), sejalan dengan HMW 2.
- Tombol **Bantuan** membuka pintasan ke Tanya Pustakawan, Panduan, dan tips mencari.
- Tautan yang tujuannya di luar cakupan prototipe (infografis panduan, berita, profil, media sosial) membuka `home/info.html?t=…`, bukan kembali ke beranda.

Login SSO hanya simulasi: tombol "Masuk (SSO)" menyimpan status di `sessionStorage` agar alur akses penuh bisa didemokan.

## Halaman
| Path | Halaman |
|---|---|
| `/` | Beranda (baru) |
| `/home/catalog.html?q=…` | Hasil pencarian (state di URL: `q`, `type`, `year`, `access`, `sort`, `page`, `exact`) |
| `/home/detail.html?id=…` | Detail koleksi + pembaca |
| `/home/servicesandfacilities.html`, `/home/infografis.html`, `/home/gallery.html` | Layanan, Panduan, Galeri |
| `/home/info.html?t=…` | Halaman pengganti untuk tautan di luar cakupan prototipe |

## Struktur
```
build.mjs              membuat dist/ dan assets/catalog.json
serve.mjs              server preview lokal
src/catalog-data.mjs   koleksi dummy (82 item pertama)
src/catalog-data-more.mjs  142 item tambahan (total 224, ≥3 item per subjek)
src/search.mjs         mesin pencari (tanpa DOM, dites dengan node --test)
src/catalog-ui.mjs     UI di browser: autocomplete, hasil, filter, detail, pembaca
src/pages/             isi halaman versi baru
src/layout.mjs         header, footer, pita A/B
src/style.css          gaya clone + bagian "REDESIGN (v2)"
test/search.test.mjs   skenario uji dari wawancara
```
