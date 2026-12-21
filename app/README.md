# Open Library: redesign berbasis HMW (situs statis)

Prototipe redesign Open Library untuk mata kuliah UX, berdasarkan wawancara 44 responden: 3 masalah utama dan 6 How Might We.
Versi sekarang adalah **Prototype 2**: perbaikan dari masukan SUS 1 (rata-rata 78,41, n = 52), yang setiap itemnya dibandingkan dengan situs resmi https://openlibrary.telkomuniversity.ac.id/. Bukti sebelum dan sesudahnya ada di `../bukti-implementasi-p2/`.
Tautan "Bandingkan dengan situs resmi" ada di footer setiap halaman dan membuka halaman yang sama di situs resmi.

Semua konten (nama, alamat, judul, jurnal, logo) adalah **data dummy**.

## Menjalankan
```bash
npm install        # sekali saja
npm run build      # membuat situs ke folder dist/
npm run preview    # buka http://localhost:8081
npm test           # tes pencarian, perhitungan SUS, dan terjemahan ID/EN
npm run sus -- jawaban.csv   # hitung skor SUS dari ekspor CSV Google Form
```
> Jangan membuka `dist/index.html` dengan klik dua kali. Situs harus dijalankan lewat server (`npm run preview`).

## Masalah dan HMW → solusi
Penomoran 6 HMW mengikuti laporan: HMW 1–2 untuk masalah 1, HMW 3–4 untuk masalah 2, HMW 5–6 untuk masalah 3.

| Masalah (HMW) | Masalah (responden) | Solusi di dokumen → wujud di prototipe | Tempat mencoba |
|---|---|---|---|
| 1 Akurasi dan relevansi pencarian (HMW 1 mesin pencari, HMW 2 halaman hasil) | Exact match, typo "phyton" 0 hasil, sinonim/EN tidak dikenali, tidak ada urutan relevansi (35/44, 80%) | **Search Suggestion**: autocomplete, contoh kueri, dan (P2) pencarian terakhir + topik populer saat kolom cari diklik. **Typo Correction**: "Mungkin maksud Anda python" plus "Cari persis"; stemming dan sinonim ID↔EN (`network security` → "Keamanan Jaringan"). **Sort by Relevance**: "Paling relevan" (BM25) dan tahun terbit terbaru/terlama. **Informasi hasil**: judul, penulis, tahun, jenis, cuplikan abstrak ber-highlight, "Lihat ringkasan" di tempat | Katalog: `phyton`, `network security`, `pembelajaran mesin`, `cyber` |
| 2 Pengalaman mobile dan responsivitas (HMW 3 layout mobile, HMW 4 PDF viewer) | Teks/tombol kecil, kartu terpotong, PDF sulit dibaca, pindah ke laptop (34/44, 77%) | **Responsive Layout** dan **Mobile-Friendly Search Result**: satu kolom, tanpa geser samping di 360px. **Optimasi Teks dan Tombol**: teks ≥16px, target sentuh 44px, tombol aksi sticky. **Mobile-Friendly PDF Viewer**: mode teks reflow (daftar isi per bab, A−/A+, tema, progres) dan mode "PDF asli" yang pas lebar layar, dengan zoom A−/A+ dan navigasi ‹ Hal. x / y › | `home/detail.html?id=…` di lebar 390px, tombol **Baca** |
| 3 Tampilan dan navigasi (HMW 5 beranda, HMW 6 menu dan filter) | Beranda padat, kolom cari tidak menonjol, filter sulit dipahami (33/44, 75%) | **Simplified Homepage**: 24 menu → 6 layanan teratas yang (P2) langsung membuka aplikasinya seperti di situs resmi; E-Resource dan statistik (P2) tampil terbuka. **Prominent Search Bar**: pencarian jadi hero di atas lipatan. **Simplified Navigation Menu**: 7 → 5 label satu bahasa; (P2) menu HP berupa panel samping. **User-Friendly Filter**: grup Jenis koleksi / Tahun terbit / Akses berbahasa awam dengan jumlah hasil, chip aktif + reset, bottom sheet di HP. **Consistent Interface**: satu bahasa, ikon, warna, dan ukuran di semua halaman | Beranda, header, Katalog (tombol Filter di HP) |

## Perubahan Prototype 2 (masukan SUS 1 + perbandingan situs resmi)
| Masukan | Situs resmi | Prototype 1 | Prototype 2 |
|---|---|---|---|
| R16, R21 rekomendasi pencarian | Tidak ada saran saat mengetik; ada wordcloud kata kunci di beranda | Saran muncul setelah 2 huruf | Kolom cari diklik → pencarian terakhir + topik populer |
| R10 pita tampilan baru/lama | Tidak ada | Pita di atas setiap halaman | Pita dihapus, tautan pembanding pindah ke footer |
| R10 layanan langsung ke tujuan | Quick Access membuka aplikasinya (tab baru) | Semua ke halaman Layanan | 6 layanan membuka URL yang sama dengan situs resmi ↗ |
| R02 bahasa campur | "Library Locations", "Operational Hours", "Ask a Librarian", dll. | Ikut campur | Semua label Bahasa Indonesia |
| R23 E-Resource | Grid terbuka + tombol panduan | Dilipat | Terbuka, geser di HP, tombol "Panduan subjek" dan "Daftar judul langganan" |
| R23 statistik | Terbuka, angka kecil, 4 kartu kampus | Dilipat | Terbuka, 5 angka besar, kampus dalam tab, "Lihat statistik lengkap" |
| R23 header/footer tidak penuh | Selebar layar | Header berbingkai, footer berbingkai | Selebar layar |
| R15 lokasi menumpuk | HP: geser samping | HP: 9 kartu bertumpuk (4.362px) | Kartu ringkas, HP: geser samping (707px) |
| R02 lanjutan: tombol ID \| EN | Google Translate, sebagian teks tetap Indonesia | Tombol EN hanya memunculkan pesan "belum tersedia" | Semua label antarmuka berganti (`src/i18n.js`), pilihan disimpan di `localStorage` (`ol-lang`) |
| R07 menu hamburger | Dropdown ke bawah | Dropdown ke bawah | Panel samping kanan, tutup dengan ×, latar, atau Esc |

## Skenario uji SUS 2 (Tahap 12.4)
Isi 10 butir SUS dengan skala yang sama seperti SUS 1, lalu hitung dengan `npm run sus -- jawaban.csv`. Hasilnya ditampilkan dengan dan tanpa pola identik, seperti di laporan SUS 1.
| No | Fokus | Tugas | Mulai dari | Selesai bila |
|---|---|---|---|---|
| T1 | Pencarian | Cari referensi tentang keamanan jaringan, coba juga `network security` dan `phyton` | Beranda (klik kolom cari) | Membuka detail yang relevan |
| T2 | Filter & urutan | Saring ke skripsi 5 tahun terakhir, urutkan tahun terbaru | Katalog `?q=machine learning` | Hasil menyempit dan terurut |
| T3 | Layanan lewat menu | Buka layanan Bebas Pustaka, lalu lihat Galeri lewat menu | Beranda (di HP lewat menu ☰) | Halaman layanan terbuka |
| T4 | Membaca di HP | Buka satu jurnal lalu baca Bab I dan pindah halaman di mode PDF | Katalog di lebar 390px | Halaman 2 tampil |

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
- Menu "Tentang" dibuka dengan klik/tap. Di HP, semua menu ada di panel samping.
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
src/layout.mjs         header, panel menu HP, footer
src/i18n.js            ganti bahasa ID/EN untuk label antarmuka (test/i18n.test.mjs)
src/style.css          gaya clone + bagian "REDESIGN (v2)" + "PROTOTYPE 2"
test/search.test.mjs   skenario uji dari wawancara
tools/sus-score.mjs    hitung skor SUS dari CSV (test/sus.test.mjs)
```
