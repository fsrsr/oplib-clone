# Bukti Implementasi Solusi HMW pada Prototipe Open Library

Dokumen ini membuktikan bahwa setiap solusi yang diusulkan pada **Tahap 9** dokumen kelompok (`Hasil wawancara dan HMW/Kelompok 1_ Open Library.docx`) sudah ada dan berfungsi di prototipe (`app/`). Buktinya berupa **user journey** persona Rina dan Dimas (Tahap 8) beserta screenshot di setiap langkah.

- Screenshot diambil otomatis dengan Playwright dari prototipe yang dijalankan lokal (`npm run preview`). Ukuran layar: desktop 1440×900, HP 390×844 (iPhone 12/13/14).
- Angka di kolom "Bukti terukur" dibaca langsung dari halaman saat screenshot diambil, bukan diketik manual.
- Screenshot "sebelum" diambil dari situs resmi https://openlibrary.telkomuniversity.ac.id/ pada tanggal yang sama.
- Semua judul koleksi di prototipe adalah data contoh (224 item).

---

## Kategori screenshot per solusi

Setiap screenshot disimpan di folder solusi yang **paling utama** dibuktikannya:

```
screenshots/
├─ 0-sebelum-situs-resmi/              (pembanding: situs resmi)
├─ HMW1-pencarian/
│  ├─ 1-search-suggestion/
│  ├─ 2-typo-correction/
│  ├─ 3-sort-by-relevance/
│  └─ 4-informasi-hasil-pencarian/
├─ HMW2-mobile/
│  ├─ 5-responsive-layout/
│  ├─ 6-mobile-friendly-search-result/
│  ├─ 7-optimasi-teks-dan-tombol/
│  └─ 8-mobile-friendly-pdf-viewer/
└─ HMW3-tampilan-navigasi/
   ├─ 9-simplified-homepage/
   ├─ 10-prominent-search-bar/
   ├─ 11-simplified-navigation-menu/
   ├─ 12-user-friendly-filter/
   └─ 13-consistent-interface/
```

Beberapa screenshot juga ikut membuktikan solusi lain. Itu dicatat di kolom terakhir.

| HMW | # | Solusi | Screenshot (bukti utama) | Yang terlihat di gambar | Juga terlihat di |
|---|---|---|---|---|---|
| 1 Pencarian | 1 | Search Suggestion | [02-search-suggestion](screenshots/HMW1-pencarian/1-search-suggestion/02-search-suggestion.png) | Ketik "keamanan jar" → saran topik dan 5 judul | – |
| | 2 | Typo Correction | [06-typo-correction](screenshots/HMW1-pencarian/2-typo-correction/06-typo-correction.png) | "phyton" → "Menampilkan hasil untuk python", 11 hasil | – |
| | 3 | Sort by Relevance | [03-hasil-relevan-sinonim](screenshots/HMW1-pencarian/3-sort-by-relevance/03-hasil-relevan-sinonim.png), [04-sort-tahun-terbaru](screenshots/HMW1-pencarian/3-sort-by-relevance/04-sort-tahun-terbaru.png) | Urutan "Paling relevan" dan opsi "Tahun terbit: terbaru" | 06, 07a/b (dropdown Urutkan) |
| | 4 | Informasi Hasil Pencarian | [05-informasi-hasil-ringkasan](screenshots/HMW1-pencarian/4-informasi-hasil-pencarian/05-informasi-hasil-ringkasan.png) | Jenis, akses, judul, penulis, tahun, cuplikan, ringkasan | 03, 06, 12 |
| 2 Mobile | 5 | Responsive Layout | [10-beranda-hp](screenshots/HMW2-mobile/5-responsive-layout/10-beranda-hp.png) | Beranda satu kolom di 390px, tanpa geser samping | 11, 12, 14 |
| | 6 | Mobile-Friendly Search Result | [12-hasil-pencarian-hp](screenshots/HMW2-mobile/6-mobile-friendly-search-result/12-hasil-pencarian-hp.png), [13-filter-bottom-sheet-hp](screenshots/HMW2-mobile/6-mobile-friendly-search-result/13-filter-bottom-sheet-hp.png) | Kartu hasil utuh dan filter sebagai bottom sheet | – |
| | 7 | Optimasi Teks dan Tombol | [14-detail-hp](screenshots/HMW2-mobile/7-optimasi-teks-dan-tombol/14-detail-hp.png), [16-pembaca-teks-diperbesar-hp](screenshots/HMW2-mobile/7-optimasi-teks-dan-tombol/16-pembaca-teks-diperbesar-hp.png) | Teks 16px, tombol 44px menempel di bawah, A+ memperbesar huruf | 13 |
| | 8 | Mobile-Friendly PDF Viewer | [15](screenshots/HMW2-mobile/8-mobile-friendly-pdf-viewer/15-pembaca-mode-teks-hp.png), [17](screenshots/HMW2-mobile/8-mobile-friendly-pdf-viewer/17-pdf-pas-layar-hp.png), [18](screenshots/HMW2-mobile/8-mobile-friendly-pdf-viewer/18-pdf-navigasi-halaman-hp.png), [19](screenshots/HMW2-mobile/8-mobile-friendly-pdf-viewer/19-pdf-zoom-hp.png) | Mode teks reflow, PDF pas layar, Hal. 1→2 / 4, zoom 150% | 16 |
| 3 Tampilan & navigasi | 9 | Simplified Homepage | [01b-beranda-desktop-penuh](screenshots/HMW3-tampilan-navigasi/9-simplified-homepage/01b-beranda-desktop-penuh.png) | Beranda utuh: pencarian, 6 layanan, koleksi baru | 10 |
| | 10 | Prominent Search Bar | [01-beranda-desktop](screenshots/HMW3-tampilan-navigasi/10-prominent-search-bar/01-beranda-desktop.png) | Kolom cari besar di atas lipatan, contoh kueri | 10 |
| | 11 | Simplified Navigation Menu | [08-menu-navigasi](screenshots/HMW3-tampilan-navigasi/11-simplified-navigation-menu/08-menu-navigasi.png), [11-menu-hp](screenshots/HMW3-tampilan-navigasi/11-simplified-navigation-menu/11-menu-hp.png) | 5 menu, 1 dropdown, di desktop dan HP | – |
| | 12 | User-Friendly Filter | [07a-filter-sebelum](screenshots/HMW3-tampilan-navigasi/12-user-friendly-filter/07a-filter-sebelum.png), [07b-filter-sesudah](screenshots/HMW3-tampilan-navigasi/12-user-friendly-filter/07b-filter-sesudah.png) | Grup filter berbahasa awam dengan jumlah; 14 → 6 hasil; chip aktif | 13 |
| | 13 | Consistent Interface | [20-konsisten-layanan-desktop](screenshots/HMW3-tampilan-navigasi/13-consistent-interface/20-konsisten-layanan-desktop.png), [21-konsisten-detail-desktop](screenshots/HMW3-tampilan-navigasi/13-consistent-interface/21-konsisten-detail-desktop.png) | Header, menu, warna, breadcrumb, kartu, dan ikon sama di halaman Layanan, Detail, Beranda, dan Katalog | semua |

Catatan untuk solusi 13: menu dan label antarmuka sudah satu bahasa (Indonesia). Beberapa **nama layanan** di halaman Layanan masih berbahasa Inggris (misalnya *Ask a Librarian*, *Document Delivery*, *User Education*, *Lost & Found*), mengikuti nama resmi layanan di situs asli.

Pembanding "sebelum" ada di folder `0-sebelum-situs-resmi/`.

---

## Kondisi sebelum (situs resmi)

| Beranda desktop | Beranda HP | Katalog desktop | Katalog HP |
|---|---|---|---|
| ![](screenshots/0-sebelum-situs-resmi/00-sebelum-beranda-desktop.png) | ![](screenshots/0-sebelum-situs-resmi/00-sebelum-beranda-hp.png) | ![](screenshots/0-sebelum-situs-resmi/00-sebelum-katalog-desktop.png) | ![](screenshots/0-sebelum-situs-resmi/00-sebelum-katalog-hp.png) |

Hal yang terlihat dari screenshot "sebelum":
- Menu memakai Bahasa Inggris (Home, Catalog, Services & Facilities, …), sedangkan isi halaman berbahasa Indonesia.
- Ada 7 menu utama, dan 3 di antaranya punya dropdown.
- Banner besar menempati area utama, dan Quick Access Menu berisi banyak ikon.
- Di HP, beranda masih bisa digeser ke samping. Scrollbar horizontal terlihat di bagian bawah screenshot.

---

## Journey 1: Rina mencari jurnal tentang keamanan jaringan (HMW 1)
**Tugas P1 (Tahap 8):** mencari jurnal · **Perangkat:** laptop

| Langkah | Yang dilakukan Rina | Yang ditampilkan prototipe | Solusi |
|---|---|---|---|
| 1 | Membuka beranda | Kolom pencarian besar di tengah layar, disertai contoh kueri | Prominent Search Bar, Simplified Homepage |
| 2 | Mengetik `keamanan jar` | Muncul saran topik **keamanan jaringan** dan 5 judul terkait, dengan kata yang cocok di-highlight | **Search Suggestion** |
| 3 | Mencari `network security` (istilah Inggris) | 45 hasil, termasuk koleksi berbahasa Indonesia, dengan catatan "Termasuk istilah terkait: jaringan, keamanan, …" | Sinonim ID↔EN (pendukung relevansi) |
| 4 | Melihat urutan hasil | Default **Paling relevan**. Tiga teratas: *Network Security Monitoring…*, *Software Defined Networking…Security…*, *Cyber Security Threat Intelligence…* | **Sort by Relevance** |
| 5 | Mengganti urutan ke "Tahun terbit: terbaru" | Lima hasil teratas semuanya tahun 2026 | **Sort by Relevance** (opsi tahun) |
| 6 | Membuka "Lihat ringkasan" pada hasil pertama | Abstrak dan kata kunci tampil di tempat, tanpa pindah halaman | **Informasi Hasil Pencarian** |

**Langkah 1: Beranda**
![Beranda desktop](screenshots/HMW3-tampilan-navigasi/10-prominent-search-bar/01-beranda-desktop.png)

**Langkah 2: Search Suggestion saat mengetik "keamanan jar"**
![Search suggestion](screenshots/HMW1-pencarian/1-search-suggestion/02-search-suggestion.png)

**Langkah 3–4: Hasil "network security", urut paling relevan, dengan istilah terkait**
![Hasil relevan](screenshots/HMW1-pencarian/3-sort-by-relevance/03-hasil-relevan-sinonim.png)

**Langkah 5: Urut tahun terbit terbaru**
![Sort tahun](screenshots/HMW1-pencarian/3-sort-by-relevance/04-sort-tahun-terbaru.png)

**Langkah 6: Informasi hasil lengkap.** Setiap kartu memuat jenis (Jurnal), status akses (Bisa diunduh), judul, penulis, **tahun**, prodi, cuplikan abstrak, dan ringkasan yang bisa dibuka.
![Informasi hasil](screenshots/HMW1-pencarian/4-informasi-hasil-pencarian/05-informasi-hasil-ringkasan.png)

**Bukti terukur:** jenis, penulis, tahun, dan ringkasan semuanya tampil tanpa membuka halaman detail. Rina tidak perlu mengganti kata kunci dari Inggris ke Indonesia.

---

## Journey 2: Rina menyaring hasil (HMW 3)
**Tugas P2:** menggunakan filter · **Perangkat:** laptop

| Langkah | Yang dilakukan | Yang ditampilkan | Solusi |
|---|---|---|---|
| 1 | Mencari `machine learning` | 14 hasil. Filter dikelompokkan jadi **Jenis koleksi**, **Tahun terbit**, dan **Akses**, masing-masing dengan jumlah hasil | **User-Friendly Filter** |
| 2 | Mencentang **Skripsi** dan **5 tahun terakhir** | Hasil menyempit menjadi 6. Muncul chip aktif "Skripsi ×" dan "5 tahun terakhir ×" serta tautan "Hapus semua filter" | **User-Friendly Filter** |

![Filter sebelum](screenshots/HMW3-tampilan-navigasi/12-user-friendly-filter/07a-filter-sebelum.png)
![Filter sesudah](screenshots/HMW3-tampilan-navigasi/12-user-friendly-filter/07b-filter-sesudah.png)

**Bukti terukur:** hasil turun dari 14 ke 6 dalam dua klik. URL ikut menyimpan filter (`?q=machine+learning&type=skripsi&year=5`), jadi hasilnya bisa dibagikan. Label filter memakai bahasa sehari-hari ("5 tahun terakhir", "Bisa diunduh"), bukan istilah teknis.

---

## Journey 3: Dimas mencari dengan salah ketik (HMW 1)
**Tugas P4:** mencari dengan typo · **Perangkat:** laptop

| Langkah | Yang dilakukan | Yang ditampilkan | Solusi |
|---|---|---|---|
| 1 | Mengetik `phyton` lalu Cari | "Menampilkan hasil untuk **python**", ada tautan "Cari persis 'phyton'". Muncul **11 hasil** Python. | **Typo Correction** |

![Typo correction](screenshots/HMW1-pencarian/2-typo-correction/06-typo-correction.png)

**Bukti terukur:** kasus "phyton" yang disebut di dokumen sekarang menghasilkan 11 hasil yang relevan. Dimas tidak perlu mengulang pencarian, sehingga jumlah kesalahan (error rate) untuk tugas ini 0.

---

## Journey 4: Dimas menemukan pencarian dan menu (HMW 3)
**Tugas P3:** menemukan kolom pencarian · **Perangkat:** laptop dan HP

| Langkah | Yang dilakukan | Yang ditampilkan | Solusi |
|---|---|---|---|
| 1 | Membuka beranda | Kolom pencarian adalah elemen pertama dan terbesar di layar, di atas lipatan | **Prominent Search Bar** |
| 2 | Menggulir beranda | Hanya 6 layanan yang paling sering dipakai (dari 24), lalu koleksi baru dan berita | **Simplified Homepage** |
| 3 | Membuka menu | 5 menu satu bahasa: Beranda, Katalog, Layanan, Panduan, Tentang. Hanya "Tentang" yang punya submenu (Galeri, Berita & Informasi, Profil, Inovasi). | **Simplified Navigation Menu**, **Consistent Interface** |

![Beranda penuh](screenshots/HMW3-tampilan-navigasi/9-simplified-homepage/01b-beranda-desktop-penuh.png)
![Menu navigasi](screenshots/HMW3-tampilan-navigasi/11-simplified-navigation-menu/08-menu-navigasi.png)

**Bukti terukur:**
- Menu utama berkurang dari 7 (situs resmi) menjadi 5.
- Menu berdropdown berkurang dari 3 menjadi 1.
- Semua label menu berbahasa Indonesia.

---

## Journey 5: Dimas membuka dan membaca referensi lewat HP (HMW 2)
**Tugas P5:** membuka referensi melalui HP · **Perangkat:** HP 390px

| Langkah | Yang dilakukan | Yang ditampilkan | Solusi |
|---|---|---|---|
| 1 | Membuka beranda di HP | Satu kolom, kolom cari tetap menonjol, tidak ada geser ke samping | **Responsive Layout** |
| 2 | Membuka menu ☰ | Menu dropdown dengan 5 item, target sentuh besar | Simplified Navigation Menu |
| 3 | Mencari `cyber` | 15 hasil. Kartu tampil satu kolom, judul tidak terpotong, tombol Filter dan Urutkan di atas | **Mobile-Friendly Search Result** |
| 4 | Membuka Filter | Bottom sheet setinggi layar, opsi besar, tombol "Tampilkan 15 hasil" | User-Friendly Filter (HP) |
| 5 | Membuka detail koleksi | Teks abstrak 16px, status akses jelas, tombol **Baca / Unduh PDF / Kutip** menempel di bawah (tinggi 44px) | **Optimasi Teks dan Tombol** |
| 6 | Menekan **Baca** | Pembaca mode teks: isi menyesuaikan lebar layar, ada daftar isi per bab, A−/A+, tema, dan progres baca | **Mobile-Friendly PDF Viewer** |
| 7 | Menekan A+ dua kali | Huruf membesar, tetap tanpa geser ke samping | Optimasi Teks |
| 8 | Menekan **PDF asli** | Halaman PDF **pas lebar layar** (328px di layar 390px), ada navigasi "Hal. 1 / 4" | **Mobile-Friendly PDF Viewer** |
| 9 | Menekan › | Pindah ke "Hal. 2 / 4" | Navigasi halaman |
| 10 | Menekan A+ dua kali | Halaman membesar 150% (492px). Hanya area PDF yang bisa digeser, bukan seluruh layar. | Kontrol zoom |

| 1 Beranda | 2 Menu | 3 Hasil | 4 Filter | 5 Detail |
|---|---|---|---|---|
| ![](screenshots/HMW2-mobile/5-responsive-layout/10-beranda-hp.png) | ![](screenshots/HMW3-tampilan-navigasi/11-simplified-navigation-menu/11-menu-hp.png) | ![](screenshots/HMW2-mobile/6-mobile-friendly-search-result/12-hasil-pencarian-hp.png) | ![](screenshots/HMW2-mobile/6-mobile-friendly-search-result/13-filter-bottom-sheet-hp.png) | ![](screenshots/HMW2-mobile/7-optimasi-teks-dan-tombol/14-detail-hp.png) |

| 6 Mode teks | 7 Teks diperbesar | 8 PDF pas layar | 9 Halaman berikut | 10 PDF zoom |
|---|---|---|---|---|
| ![](screenshots/HMW2-mobile/8-mobile-friendly-pdf-viewer/15-pembaca-mode-teks-hp.png) | ![](screenshots/HMW2-mobile/7-optimasi-teks-dan-tombol/16-pembaca-teks-diperbesar-hp.png) | ![](screenshots/HMW2-mobile/8-mobile-friendly-pdf-viewer/17-pdf-pas-layar-hp.png) | ![](screenshots/HMW2-mobile/8-mobile-friendly-pdf-viewer/18-pdf-navigasi-halaman-hp.png) | ![](screenshots/HMW2-mobile/8-mobile-friendly-pdf-viewer/19-pdf-zoom-hp.png) |

**Bukti terukur (dibaca dari halaman):**
- Lebar konten tidak melebihi layar di beranda, katalog, dan detail. Selisih `scrollWidth − lebar layar` ≤ 0, jadi tidak ada geser ke samping. Ini sesuai indikator Tahap 8B.
- Ukuran teks abstrak 16px. Tinggi tombol aksi 44px, sesuai minimum target sentuh.
- PDF di zoom 100%: lebar halaman 328px dan area geser horizontal 0px. Navigasi berubah dari "Hal. 1 / 4" ke "Hal. 2 / 4".

---

## Keterkaitan dengan indikator Tahap 8

| Tugas | Persona | Journey | Indikator yang bisa diukur saat usability test |
|---|---|---|---|
| P1 Mencari jurnal | Rina | 1 | Berhasil membuka jurnal relevan; waktu; jumlah ganti kata kunci |
| P2 Menggunakan filter | Rina | 2 | Berhasil menyaring; jumlah salah klik filter |
| P3 Menemukan kolom pencarian | Dimas | 4 | Waktu sampai mulai mengetik |
| P4 Mencari dengan typo | Dimas | 3 | Berhasil tanpa mengulang pencarian |
| P5 Membuka referensi melalui HP | Dimas | 5 | Berhasil membaca tanpa zoom atau geser layar |

Screenshot di atas membuktikan bahwa fitur-fiturnya ada dan berfungsi. Nilai task completion, time on task, error rate, dan kepuasan (skala 1–5) tetap perlu diambil dari usability testing dengan peserta sungguhan, memakai skenario di `app/README.md`.
