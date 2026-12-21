# Bukti implementasi Prototype 2

Perbaikan dari masukan SUS 1 (`SUS 1/KELOMPOK 1_LAPORAN UX.pdf`) dan rancangan di `SUS 2/GO-TO SUS 2.docx`.
Masukan responden tidak dipakai sendirian: setiap butir dibandingkan dulu dengan situs resmi https://openlibrary.telkomuniversity.ac.id/, lalu dengan Prototype 1.

Setiap folder di `screenshots/` berisi tiga gambar:
- `resmi-*.png`: situs resmi (diambil 20 Desember 2026)
- `p1-*.png`: Prototype 1 (yang diuji di SUS 1)
- `p2-*.png`: Prototype 2

Ukuran layar: desktop 1440 × 900, HP 390 × 844.

## Konteks SUS 1
| Ukuran | Nilai |
|---|---|
| Rata-rata | 78,41 (n = 52) |
| Median | 83,75 |
| Tanpa 16 respons pola identik (5-1-5-1 atau jawaban sama semua) | 74,38 (n = 36) |
| Target SUS 2 | ≥ 80 |

## Ringkasan perubahan
| No | Masalah / HMW | Masukan (responden) | Situs resmi | Prototype 1 | Prototype 2 | Folder |
|---|---|---|---|---|---|---|
| 1 | Masalah 1, HMW 1 | Ingin rekomendasi pencarian (R16, R21) | Tidak ada saran di kolom cari; ada wordcloud kata kunci di beranda | Saran baru muncul setelah 2 huruf | Kolom cari diklik → "Pencarian terakhir" (disimpan di perangkat) + "Topik populer" | `01-rekomendasi-pencarian` |
| 2 | Masalah 3, HMW 6 | Pita tampilan baru/lama membingungkan (R10) | Tidak ada pita | Pita gelap di atas setiap halaman | Pita dihapus; tautan "Bandingkan dengan situs resmi" pindah ke footer | `02-pita-atas` |
| 3 | Masalah 3, HMW 5 | Layanan harus langsung ke tujuan (R10) | Quick Access membuka aplikasi layanan di tab baru | Semua kartu ke halaman Layanan | 6 kartu membuka URL yang sama dengan situs resmi (`/room`, `/open`, `/bebaspustaka`, `/payment`, `/ereport`, MyLOFT), bertanda ↗ | `03-akses-layanan` |
| 4 | Masalah 3, HMW 6 | Bahasa campur Indonesia–Inggris (R02) | "Library Locations", "Operational Hours", "Ask a Librarian", "Lost & Found", "Monday - Friday" | Sebagian label ikut berbahasa Inggris | Semua label Bahasa Indonesia ("Lokasi Perpustakaan", "Jam operasional", "Tanya Pustakawan", "Senin - Jumat") | `04-bahasa-konsisten` |
| 5 | Masalah 3, HMW 5 | E-Resource jangan disembunyikan (R23) | Grid logo terbuka + tombol Subject Guide dan Subscribed Title | Dilipat dalam satu baris | Terbuka; di HP jadi baris geser; tombol "Panduan subjek" dan "Daftar judul langganan" ke file resmi | `05-e-resource` |
| 6 | Masalah 3, HMW 5 | Statistik jangan disembunyikan (R23) | Terbuka, angka kecil, 4 kartu kampus berjajar | Dilipat | Terbuka; 5 angka besar untuk semua kampus; per kampus dalam tab; "Lihat statistik lengkap" ke halaman resmi | `06-statistik` |
| 7 | Masalah 3, HMW 6 | Header dan footer tidak selebar layar (R23) | Selebar layar | Header dan footer berupa kartu berbingkai | Pita merah header dan footer selebar layar; isi tetap rata dengan konten | `07-header-footer-lebar` |
| 8 | Masalah 2, HMW 3 | Lokasi di footer terlalu panjang di HP (R15) | Kartu lokasi digeser ke samping | 9 kartu bertumpuk, footer 4.362 px | Kartu ringkas (jam hari kerja + WhatsApp + Email, detail dilipat), digeser ke samping; footer 691 px (resmi 820 px) | `08-lokasi-footer` |
| 9 | Masalah 2, HMW 3 | Menu hamburger kurang nyaman (R07) | Dropdown terbuka ke bawah, mendorong konten | Dropdown ke bawah | Panel samping dari kanan dengan latar gelap; tutup dengan ×, ketuk latar, atau Esc | `09-menu-hamburger` |
| 10 | Masalah 3, HMW 5 | Beranda tetap ringkas walau bagian dibuka | Halaman beranda 5.085 px | 3.562 px (bagian dilipat) | 3.579 px: E-Resource dan statistik terbuka, tinggi hampir sama dengan P1 | `10-kepadatan-beranda` |
| 11 | Masalah 2, HMW 3 | Tidak ada geser samping di HP | Beranda meluber 5 px di 390 px | 0 px | 0 px di 7 halaman (beranda, katalog, detail, layanan, panduan, galeri, info) | `11-mobile-tanpa-geser` |
| 12 | Masalah 3, HMW 6 | Bahasa konsisten (R02), lanjutan: tombol ID \| EN | Tombol ID/EN memakai Google Translate; setelah EN masih tersisa teks Indonesia ("Pencarian Detil Katalog", "Semua Kampus", "Selamat Datang") | Tombol EN hanya memunculkan pesan "Versi bahasa Inggris belum tersedia" | Tombol ID \| EN di header dan panel menu HP mengganti seluruh label antarmuka; pilihan diingat di semua halaman; data koleksi (judul, abstrak, nama) tetap bahasa aslinya | `12-ganti-bahasa` |

## Indeks screenshot per responden
| Responden | Masukan | Bukti (folder `screenshots/`) |
|---|---|---|
| R02 | Label campur Indonesia–Inggris | `04-bahasa-konsisten/` (resmi, p1, p2 footer + layanan), `12-ganti-bahasa/` (mode ID dan EN masing-masing konsisten) |
| R07 | Menu hamburger | `09-menu-hamburger/` (resmi, p1, p2), `12-ganti-bahasa/p2-07-en-menu-hp.png` |
| R10 | Pita baru/lama; layanan langsung ke tujuan | `02-pita-atas/`, `03-akses-layanan/` |
| R15 | Lokasi di footer menumpuk di HP | `08-lokasi-footer/` |
| R16, R21 | Rekomendasi pencarian | `01-rekomendasi-pencarian/` (desktop + HP) |
| R23 | E-Resource dan statistik disembunyikan; header/footer tidak penuh | `05-e-resource/`, `06-statistik/`, `07-header-footer-lebar/`, `10-kepadatan-beranda/` |
| Semua (Masalah 2) | Tampilan HP tanpa geser samping | `11-mobile-tanpa-geser/` |

Isi folder `12-ganti-bahasa/`:
- `resmi-1..3`: situs resmi sebelum dan sesudah tombol EN ditekan.
- `p1-klik-en-desktop.png`: Prototype 1, tombol EN hanya memunculkan pesan.
- `p2-01` sampai `p2-10`: beranda ID, lalu EN (beranda, katalog dengan koreksi ejaan, detail, layanan, menu HP, beranda HP, footer HP), dan kembali ke ID.

## Cara memeriksa
```bash
cd app
npm run build
npm run preview        # http://localhost:8081
npm test               # 23 tes: pencarian, riwayat pencarian, skor SUS, terjemahan ID/EN
```
1. Beranda: klik kolom cari tanpa mengetik → muncul topik populer. Cari sesuatu, kembali ke beranda, klik lagi → pencarian tadi muncul di "Pencarian terakhir".
2. Beranda: klik "Reservasi Ruangan" → tab baru ke `openlibrary.telkomuniversity.ac.id/room`.
3. Beranda di lebar 390 px: geser baris E-Resource; klik tab "Kampus Tengah" di statistik.
4. Lebar 390 px: ketuk ☰ → panel dari kanan. Tutup dengan ×, ketuk area gelap, atau tekan Esc.
5. Footer di HP: geser kartu lokasi; buka "Alamat & jam lengkap".
6. Klik EN di header (atau di panel menu HP) → seluruh label berganti ke bahasa Inggris, termasuk hasil pencarian yang dimuat kemudian. Pindah halaman → tetap EN. Klik ID → kembali.

## Hasil verifikasi (Playwright, 21 Desember 2026)
- Overflow horizontal di 390 px: 0 px di semua halaman.
- Panel menu: terbuka, fokus pindah ke tombol ×, halaman terkunci; tertutup lewat Esc dan ketuk latar; tautan "Katalog" di panel berfungsi.
- Tautan 6 layanan sama dengan Quick Access situs resmi, semua `target="_blank"`.
- Tab statistik "Kampus Tengah" menampilkan 164 kunjungan, 22 pinjam, 6 kembali, 8 ruangan.
- Tidak tersisa label Inggris dari daftar situs resmi di folder `dist`.
- Mode EN: 9 halaman dicek; teks Indonesia yang tersisa hanya data koleksi, alamat, dan judul berita. Kembali ke ID mengembalikan semua teks dan placeholder.
- Tidak ada error JavaScript di konsol.

## Di luar cakupan (sesuai dokumen SUS 2)
Pencarian ruangan, NOVA AI, dan lokasi pengguna tidak dikerjakan di Prototype 2.

Semua data di prototipe adalah data contoh.
