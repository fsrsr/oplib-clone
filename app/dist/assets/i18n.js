// ID/EN language switch for the interface. Each language stays consistent on every label (R02, SUS 1);
// before this the EN button only showed "not available yet".
// Translates text nodes, placeholders, aria-labels and titles by exact match, with a few
// patterns for numbers and dates. Collection data (titles, abstracts, names, addresses) stays
// in its original language, as on the official site.
// shortcut: client-side dictionary, fine for a prototype; a real site would render /en/ pages server-side.
(function () {
  var D = {
    // header, menu, footer
    'Beranda': 'Home', 'Katalog': 'Catalog', 'Layanan': 'Services', 'Panduan': 'Guides', 'Tentang': 'About',
    'Galeri': 'Gallery', 'Berita & Informasi': 'News & Information', 'Profil Perpustakaan': 'Library Profile',
    'Inovasi & Prestasi': 'Innovation & Achievements', 'Masuk (SSO)': 'Sign in (SSO)', 'Keluar (demo SSO)': 'Sign out (SSO demo)',
    'Menu': 'Menu', 'Menu utama': 'Main menu', 'Buka menu': 'Open menu', 'Tutup menu': 'Close menu', 'Tutup': 'Close',
    'Beranda Open Library': 'Open Library home', 'Lokasi Perpustakaan': 'Library Locations', 'Lokasi perpustakaan': 'Library locations',
    'geser ke samping untuk lokasi lain': 'swipe sideways for other locations', 'Alamat & jam lengkap': 'Full address & hours',
    'Jam operasional': 'Opening hours', 'Senin - Jumat': 'Monday - Friday', 'Sabtu': 'Saturday',
    'Prototipe redesign berbasis HMW': 'HMW-based redesign prototype', 'Bandingkan dengan situs resmi ↗': 'Compare with the official site ↗',
    'Aksesibilitas': 'Accessibility', 'Bantuan': 'Help', 'Pengaturan aksesibilitas': 'Accessibility settings', 'Ukuran teks': 'Text size',
    'Kontras tinggi': 'High contrast', 'Garis bawahi tautan': 'Underline links', 'Kurangi animasi': 'Reduce motion',
    'Kembalikan ke awal': 'Reset to default', 'Pengaturan tampilan dikembalikan.': 'Display settings reset.',
    'Butuh bantuan?': 'Need help?', 'Tanya pustakawan': 'Ask a librarian', 'Chat saat jam layanan': 'Chat during service hours',
    'Panduan perpustakaan': 'Library guides', 'Peminjaman, SBKP, e-resources': 'Borrowing, clearance letter, e-resources',
    'Tips mencari koleksi': 'Search tips', 'Bahasa ID/EN dan salah ketik tetap ketemu': 'Indonesian, English and typos all work',
    'Bahasa diganti ke Bahasa Indonesia.': 'Language switched to Indonesian.', 'Language switched to English.': 'Language switched to English.',
    // home
    'Cari referensi untuk tugas & penelitianmu': 'Find references for your coursework & research',
    'skripsi, jurnal, e-book, dan buku cetak': 'theses, journals, e-books and print books',
    'Cari koleksi': 'Search the collection', 'Cari': 'Search', 'Coba:': 'Try:',
    'Boleh pakai Bahasa Indonesia atau Inggris, dan salah ketik akan dikoreksi otomatis.': 'Search in Indonesian or English; typos are corrected automatically.',
    'Cari judul, topik, atau penulis, mis. machine learning': 'Search title, topic or author, e.g. machine learning',
    'Hapus kata kunci': 'Clear search', 'Pencarian terakhir': 'Recent searches', 'Topik populer': 'Popular topics', 'populer': 'popular',
    'topik': 'topic', 'Topik populer:': 'Popular topics:',
    'Layanan yang sering dipakai': 'Frequently used services', '(buka di tab baru)': '(opens in a new tab)',
    'Reservasi Ruangan': 'Room Booking', 'Pesan ruang diskusi atau carrel': 'Book a discussion room or carrel',
    'Unggah Karya Ilmiah': 'Upload Final Work', 'Skripsi, TA, Capstone, laporan KP': 'Thesis, final project, capstone, internship report',
    'Status Bebas Pustaka': 'Library Clearance Status', 'Cek syarat SBKP untuk wisuda': 'Check clearance requirements for graduation',
    'Bayar Denda': 'Pay Fines', 'Lihat dan lunasi denda pinjaman': 'View and pay loan fines',
    'Laporan Magang & KP': 'Internship Reports', 'Unggah laporan magang atau KP': 'Upload an internship report',
    'Akses dari Luar Kampus': 'Off-campus Access', 'Buka e-journal langganan dari rumah': 'Open subscribed e-journals from home',
    'Baru ditambahkan': 'Recently added', 'Lihat semua': 'See all',
    'E-Resource & jaringan perpustakaan': 'E-Resources & library networks', 'Panduan subjek ↗': 'Subject guides ↗',
    'Daftar judul langganan ↗': 'Subscribed title list ↗', 'Database jurnal yang dilanggan kampus.': 'Journal databases subscribed by the university.',
    'Geser ke samping untuk melihat semua.': 'Swipe sideways to see all.', 'Daftar e-resource': 'E-resource list',
    'Kampus': 'University', 'Terintegrasi': 'Integrated', 'Nasional': 'National',
    'Statistik hari ini': "Today's statistics", 'Lihat statistik lengkap ↗': 'View full statistics ↗', 'Semua kampus': 'All campuses',
    'Pengunjung Fisik': 'Visitors', 'Peminjaman Buku': 'Book Loans', 'Pengembalian Buku': 'Book Returns',
    'Akses Koleksi Digital': 'Digital Collection Access', 'Per kampus': 'Per campus', 'Pilih kampus': 'Choose campus',
    'Kunjungan': 'Visits', 'Pinjam': 'Loans', 'Dikembalikan': 'Returns', 'Kembali': 'Back', 'Ruangan': 'Rooms',
    'Angka contoh. Tanda – berarti layanan tidak tersedia di kampus itu.': 'Sample figures. A dash means the service is not available on that campus.',
    'Jam buka hari ini': 'Open today', 'Buka': 'Open', 'Tutup hari ini': 'Closed today',
    'Berita terbaru': 'Latest news', 'Semua berita ↗': 'All news ↗', 'Survei Kepuasan Pengguna 2026': 'User Satisfaction Survey 2026',
    'bantu kami memperbaiki layanan (±3 menit)': 'help us improve our services (±3 minutes)',
    // collection types and access
    'Skripsi': 'Undergraduate thesis', 'Tesis': 'Master thesis', 'Jurnal': 'Journal', 'E-Book': 'E-Book', 'Buku Cetak': 'Print book',
    'Buku cetak': 'Print book', 'English': 'English', 'Umum': 'General',
    'Bisa diunduh': 'Downloadable', 'Perlu login SSO': 'SSO sign-in required', 'Baca di perpustakaan': 'Read at the library',
    'sedang dipinjam': 'on loan', 'Hanya di perpustakaan': 'Library only', 'terkunci': 'locked',
    'File lengkap terbuka untuk semua pengunjung.': 'The full file is open to all visitors.',
    'File lengkap khusus sivitas akademika. Masuk dengan akun SSO kampus untuk membaca dan mengunduh. Abstrak dan Bab I bisa dibaca tanpa login.': 'The full file is for university members. Sign in with your campus SSO account to read and download. The abstract and Chapter I are open without signing in.',
    'Dokumen lengkap tidak tersedia online. Baca langsung di ruang referensi; abstrak tetap bisa dibaca di sini.': 'The full document is not online. Read it in the reference room; the abstract is available here.',
    'Semua eksemplar sedang dipinjam. Lakukan reservasi agar diberi tahu saat buku kembali.': 'All copies are on loan. Reserve to be notified when one is returned.',
    'Akses penuh (sudah login SSO)': 'Full access (signed in with SSO)', 'Anda bisa membaca dan mengunduh seluruh dokumen.': 'You can read and download the whole document.',
    // catalog
    'Saring hasil': 'Filter results', 'Jenis koleksi': 'Collection type', 'Tahun terbit': 'Publication year',
    '5 tahun terakhir': 'Last 5 years', '10 tahun terakhir': 'Last 10 years', 'Semua tahun': 'All years', 'Akses': 'Access',
    'Reset': 'Reset', 'Menampilkan': 'Showing', 'koleksi': 'items', 'Filter': 'Filter', 'Urutkan': 'Sort',
    'Paling relevan': 'Most relevant', 'Tahun terbit: terbaru': 'Year: newest', 'Tahun terbit: terlama': 'Year: oldest', 'Judul A–Z': 'Title A–Z',
    'Lihat ringkasan': 'Show summary', 'Ringkasan': 'Summary', 'Buka detail': 'Open details', 'Berikutnya ›': 'Next ›', '‹ Sebelumnya': '‹ Previous',
    'Tutup filter': 'Close filters', 'Hasil pencarian': 'Search results', 'Halaman hasil': 'Result pages',
    'Menampilkan hasil untuk': 'Showing results for', 'Termasuk istilah terkait:': 'Including related terms:',
    'hapus filter': 'clear filters', 'Hapus filter': 'Clear filters', 'Hapus semua filter': 'Clear all filters', 'Sebagian cocok': 'Partial match',
    'Tidak semua kata kunci ditemukan': 'Not every keyword was found',
    'Gunakan kata yang lebih umum, misalnya topik penelitian, bukan judul lengkap.': 'Use more general words, such as a research topic instead of a full title.',
    '(koreksi ejaan & sinonim)': '(spelling correction & synonyms)', 'lalu cari lagi': 'then search again',
    'Aktifkan pencarian pintar': 'Turn on smart search', 'Coba pencarian pintar': 'Try smart search',
    'Pencarian persis tanpa koreksi ejaan dan sinonim.': 'Exact search without spelling correction or synonyms.',
    // detail and reader
    'Detail koleksi': 'Collection details', 'Baca': 'Read', 'Unduh PDF': 'Download PDF', 'Kutip': 'Cite', 'Reservasi': 'Reserve',
    'Abstrak': 'Abstract', 'Isi dokumen': 'Contents', 'Informasi koleksi': 'Collection information', 'Penulis': 'Author', 'Tahun': 'Year',
    'Jenis': 'Type', 'Program studi': 'Study program', 'Penerbit': 'Publisher', 'Subjek': 'Subject', 'Bahasa': 'Language',
    'Inggris': 'English', 'Indonesia': 'Indonesian', 'Jumlah halaman': 'Pages', 'Kode panggil': 'Call number', 'Lokasi': 'Location',
    'Referensi serupa': 'Similar references', 'Baca abstrak': 'Read abstract', 'Baca pratinjau': 'Read preview',
    'Masuk SSO': 'Sign in with SSO', 'Masuk SSO (demo)': 'Sign in with SSO (demo)', 'Bab': 'Chapters', 'PDF asli': 'Original PDF', 'Mode teks': 'Text mode',
    'Hal.': 'p.', 'Pembaca dokumen': 'Document reader', 'Tutup pembaca': 'Close reader', 'Daftar isi': 'Table of contents',
    'Perkecil huruf': 'Smaller text', 'Perbesar huruf': 'Larger text', 'Ganti tema': 'Change theme',
    'Halaman sebelumnya': 'Previous page', 'Halaman berikutnya': 'Next page',
    'Halaman menyesuaikan lebar layar. Pakai A−/A+ untuk zoom (geser ke samping saat diperbesar) dan ‹ › untuk pindah halaman.': 'Pages fit the screen width. Use A−/A+ to zoom (swipe sideways when zoomed in) and ‹ › to change pages.',
    'Login SSO (demo) berhasil. Akses penuh terbuka.': 'SSO sign-in (demo) succeeded. Full access unlocked.',
    'Sitasi APA disalin': 'APA citation copied', 'Demo: unduhan PDF dimulai': 'Demo: PDF download started',
    'Reservasi tercatat (demo). Anda akan diberi tahu saat buku kembali.': 'Reservation recorded (demo). You will be notified when the book is returned.',
    'Bab ini perlu login SSO': 'This chapter requires SSO sign-in', 'Bab lengkap hanya bisa dibaca di perpustakaan': 'The full chapter can only be read at the library',
    'Lanjutkan membaca dengan login SSO': 'Sign in with SSO to keep reading', 'Bagian selanjutnya tersedia di perpustakaan': 'The rest is available at the library',
    'Breadcrumb': 'Breadcrumb',
    // services and guides
    'Layanan & Fasilitas': 'Services & Facilities',
    'Panduan cepat dan direktori lengkap layanan akademik serta fasilitas perpustakaan. Gunakan bilah pencarian atau pilih tab di bawah:': 'Quick guides and a full directory of academic services and library facilities. Use the search bar or pick a tab below:',
    'Layanan Akademik': 'Academic Services', 'Fasilitas Perpustakaan': 'Library Facilities', 'Akademik & Riset Digital': 'Academic & Digital Research',
    'AKADEMIK': 'ACADEMIC', 'Aplikasi NOVA AI (Openlibrary Resume & Comparison AI)': 'NOVA AI app (Openlibrary Resume & Comparison AI)',
    'Unggah & Approval Karya Ilmiah': 'Final Work Upload & Approval', 'Unggah Laporan KP': 'Upload Internship Report',
    'Unggah Laporan Capstone': 'Upload Capstone Report', 'Cek Similarity (Plagiasi)': 'Similarity Check (Plagiarism)',
    'Sumber Belajar Terbuka (OER)': 'Open Educational Resources (OER)', 'Materi Kuliah Terbuka': 'Open Courseware',
    'Penerbitan Kampus & ISBN': 'University Press & ISBN', 'Administrasi & Sirkulasi': 'Administration & Circulation', 'SIRKULASI': 'CIRCULATION',
    'Layanan Sirkulasi': 'Circulation Services', 'Pembayaran Denda Online': 'Online Fine Payment', 'Surat Bebas Pustaka (SBKP)': 'Library Clearance Letter (SBKP)',
    'Layanan Antar Buku': 'Book Delivery', 'Daftar Non-Sivitas Akademika': 'Non-member Registration', 'Bantuan & Edukasi': 'Help & Education',
    'EDUKASI': 'EDUCATION', 'Asisten AI (Chatbot 24 jam)': 'AI Assistant (24-hour chatbot)', 'Tanya Pustakawan': 'Ask a Librarian',
    'Layanan Referensi': 'Reference Services', 'Pengiriman Dokumen (DDS)': 'Document Delivery (DDS)', 'Info Seleksi Dokumen': 'Document Selection Info',
    'Layanan Kelas Literasi': 'Literacy Classes', 'Pendidikan Pemustaka (Maba)': 'User Education (New Students)', 'Tur Perpustakaan': 'Library Tour',
    'Lokasi & Jam Operasional': 'Locations & Opening Hours', 'Barang Hilang & Temuan': 'Lost & Found', 'Layanan Eksklusif Dosen': 'Lecturer Services',
    'DOSEN': 'LECTURER', 'Aplikasi Point Dosen': 'Lecturer Points App', 'Ruang Belajar & Diskusi': 'Study & Discussion Rooms', 'RUANGAN': 'ROOMS',
    'Ruang Diskusi': 'Discussion Rooms', 'Area Baca Utama': 'Main Reading Area', 'Mini Teater': 'Mini Theater', 'Ruang Belajar Mandiri': 'Self-study Room',
    'Area Digital & Tematik': 'Digital & Thematic Areas', 'PC Pengunjung': 'Visitor PCs', 'Kindle & Pembaca E-book': 'Kindle & E-book Readers',
    'Wi-Fi Kampus': 'Campus Wi-Fi', 'Cetak Mandiri': 'Self-service Printing', 'Fasilitas Penunjang': 'Supporting Facilities', 'INKLUSI': 'INCLUSION',
    'Teknologi Asistif': 'Assistive Technology', 'Akses Kursi Roda': 'Wheelchair Access',
    'Cari cepat (cth: Peminjaman, Ruang Diskusi, NOVA, Kindle, Plagiasi)...': 'Quick search (e.g. Borrowing, Discussion Room, NOVA, Kindle, Plagiarism)...',
    'Panduan Perpustakaan': 'Library Guides', 'Infografis lengkap panduan dan layanan perpustakaan. Ketik di bawah untuk mencari cepat:': 'Infographics for library guides and services. Type below to search quickly:',
    'Layanan Buku': 'Book Services', 'Peminjaman': 'Borrowing', 'Pengembalian': 'Returning', 'Perpanjangan': 'Renewal', 'Pembayaran Denda': 'Paying Fines',
    'Akses E-Resources': 'E-Resource Access', 'Akses Karya Ilmiah': 'Final Work Access', 'Akses E-book': 'E-book Access', 'Akses Data Finansial': 'Financial Data Access',
    'Document Delivery (DDS)': 'Document Delivery (DDS)', 'SBKP & Karya Ilmiah': 'Clearance & Final Work', 'TUGAS AKHIR': 'FINAL PROJECT',
    'Prosedur SBKP': 'Clearance Procedure', 'Ketentuan File Karya Ilmiah': 'Final Work File Rules', 'Approval Karya Ilmiah (Dosen)': 'Final Work Approval (Lecturer)',
    'Riset & AI': 'Research & AI', 'INOVASI': 'INNOVATION', 'NOVA AI (Openlibrary Resume & Comparison AI)': 'NOVA AI (Openlibrary Resume & Comparison AI)',
    'NEW': 'NEW', 'FASILITAS': 'FACILITIES', 'Reservasi Online': 'Online Booking', 'Aksesibilitas & Inklusi': 'Accessibility & Inclusion',
    'Magang, KP & Capstone': 'Internship & Capstone', 'Unggah Laporan Magang & KP': 'Upload Internship Report', 'Approval Laporan (Dosen)': 'Report Approval (Lecturer)',
    'Laporan Capstone': 'Capstone Report', 'Karya Dosen': 'Lecturer Works', 'PUBLIKASI': 'PUBLICATION', 'Unggah Buku Dosen': 'Upload Lecturer Book',
    'Point Dosen': 'Lecturer Points', 'Cek Plagiasi': 'Plagiarism Check', 'VERIFIKASI': 'VERIFICATION', 'Peraturan & Standar': 'Rules & Standards',
    'REGULASI': 'REGULATIONS', 'Peraturan Perpustakaan': 'Library Rules', 'Standar Layanan': 'Service Standards',
    'Cari layanan (cth: Peminjaman, Plagiasi, Skripsi, Capstone, NOVA)...': 'Search services (e.g. Borrowing, Plagiarism, Thesis, Capstone, NOVA)...',
    // gallery and info
    'Galeri Open Library': 'Open Library Gallery', 'Area Baca Perpustakaan': 'Library Reading Area',
    'Area Ruang Diskusi, Open Discussion dan Mini Teater Perpustakaan': 'Discussion Rooms, Open Discussion and Mini Theater',
    'Literasi Cafe': 'Literacy Cafe', 'Kegiatan Launching University Press Bookstore': 'University Press Bookstore Launch',
    'Area/Koleksi Corner Ekonomi dan Corner Integritas': 'Economics Corner and Integrity Corner',
    'Kegiatan 1 Dekade University Literacy Event': 'University Literacy Event: 10th Anniversary',
    'Kegiatan Kelas Literasi dan Pendidikan Pemustaka Tahun 2023': 'Literacy Classes and User Education 2023',
    'Prestasi dan Penghargaan Pustakawan dan Perpustakaan Tahun 2023': 'Librarian and Library Awards 2023',
    'Halaman ini berada di luar cakupan prototipe. Di situs asli, tautan': 'This page is outside the prototype scope. On the real site, the link',
    'membuka infografis atau halaman informasinya sendiri.': 'opens its own infographic or information page.',
    'Prototipe ini fokus pada pencarian, hasil pencarian, halaman detail, dan pembaca di HP.': 'This prototype focuses on search, search results, the detail page and the mobile reader.',
    'Cari di katalog': 'Search the catalog', 'Informasi': 'Information',
  };
  var DAYS = { Senin: 'Monday', Selasa: 'Tuesday', Rabu: 'Wednesday', Kamis: 'Thursday', Jumat: 'Friday', Sabtu: 'Saturday', Minggu: 'Sunday' };
  var MONTHS = { Januari: 'January', Februari: 'February', Maret: 'March', April: 'April', Mei: 'May', Juni: 'June', Juli: 'July', Agustus: 'August', September: 'September', Oktober: 'October', November: 'November', Desember: 'December', Agu: 'Aug', Okt: 'Oct', Des: 'Dec' };
  var R = [
    [/^(\d+) koleksi contoh$/, '$1 sample items'],
    [/^Semua layanan \((\d+)\)$/, 'All services ($1)'],
    [/^Lokasi lain \((\d+)\)$/, 'Other locations ($1)'],
    [/^(\d+) lokasi$/, '$1 locations'],
    [/^Tampilkan (\d+) hasil$/, 'Show $1 results'],
    [/^hasil untuk “(.*)”$/, 'results for “$1”'],
    [/^Belum ada hasil untuk “(.*)”$/, 'No results for “$1” yet'],
    [/^Cari persis “(.*)”$/, 'Search exactly “$1”'],
    [/^(\d+) hlm$/, '$1 pp.'],
    [/^Halaman (\d+)$/, 'Page $1'],
    [/^Dilihat ([\d.]+) kali$/, function (m, n) { return 'Viewed ' + n.replace(/\./g, ',') + ' times'; }],
    [/^Senin - Jumat (.+)$/, 'Monday - Friday $1'],
    // "Kampus Utara - Gedung Pustaka Lantai 5" -> "North Campus - Pustaka Building, Floor 5"
    [/^Kampus (Utara|Barat|Tengah|Timur)(.*)$/, function (m, d, rest) {
      var dir = { Utara: 'North', Barat: 'West', Tengah: 'Central', Timur: 'East' }[d];
      return dir + ' Campus' + rest.replace(/Gedung (.+?) Lantai (\d+)/, '$1 Building, Floor $2').replace(/Gedung (.+)/, '$1 Building').replace(/Kampus (.+)/, '$1 Campus');
    }],
    [/^(Senin|Selasa|Rabu|Kamis|Jumat|Sabtu|Minggu), (\d+) (\S+) (\d{4})$/, function (m, d, n, mo, y) { return DAYS[d] + ', ' + n + ' ' + (MONTHS[mo] || mo) + ' ' + y; }],
    [/^(\d+) (Mei|Agu|Okt|Des) (\d{4})$/, function (m, n, mo, y) { return n + ' ' + MONTHS[mo] + ' ' + y; }],
  ];

  function tr(s) {
    if (Object.prototype.hasOwnProperty.call(D, s)) return D[s];
    for (var i = 0; i < R.length; i++) if (R[i][0].test(s)) return s.replace(R[i][0], R[i][1]);
    if (s.indexOf(' · ') > 0) { // "Tesis · 2026 · Perlu login SSO"
      var parts = s.split(' · ').map(function (p) { return tr(p) || p; }).join(' · ');
      if (parts !== s) return parts;
    }
    var m = s.match(/^(·\s*)(.+?)$|^(.+?)(\s*·)$/); // leading or trailing separator
    if (m) { var core = m[2] || m[3], t = tr(core); if (t) return (m[1] || '') + t + (m[4] || ''); }
    return null;
  }

  var lang = localStorage.getItem('ol-lang') === 'en' ? 'en' : 'id';
  var ATTRS = ['placeholder', 'aria-label', 'title'];

  function doText(n) {
    var raw = n.textContent;
    if (n.__en !== undefined && raw === n.__en) return; // our own write
    var s = raw.replace(/\s+/g, ' ').trim();
    if (!s) return;
    var t = tr(s);
    if (!t) return;
    n.__id = raw;
    n.__en = raw.replace(raw.trim(), t);
    n.textContent = n.__en;
  }
  function doEl(el) {
    ATTRS.forEach(function (a) {
      var v = el.getAttribute(a);
      if (!v) return;
      el.__a = el.__a || {};
      if (el.__a[a] && el.__a[a].en === v) return;
      var t = tr(v.trim());
      if (t) { el.__a[a] = { id: v, en: t }; el.setAttribute(a, t); }
    });
  }
  function walk(root) {
    if (root.nodeType === 3) return doText(root);
    if (root.nodeType !== 1 || root.closest('script,style,.res h3,.res-title,.snip,.r-body,.d-abs')) return;
    doEl(root);
    root.querySelectorAll('[placeholder],[aria-label],[title]').forEach(doEl);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) { return n.parentElement && n.parentElement.closest('script,style,.res h3,.res-title,.snip,.r-body,.d-abs') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; },
    });
    var list = [], n;
    while ((n = w.nextNode())) list.push(n);
    list.forEach(doText);
  }
  function restore() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) if (n.__id !== undefined && n.textContent === n.__en) { n.textContent = n.__id; n.__en = undefined; }
    document.querySelectorAll('[placeholder],[aria-label],[title]').forEach(function (el) {
      if (!el.__a) return;
      Object.keys(el.__a).forEach(function (a) { if (el.getAttribute(a) === el.__a[a].en) el.setAttribute(a, el.__a[a].id); });
      el.__a = null;
    });
  }

  var titleId = document.title;
  var obs = new MutationObserver(function (muts) {
    muts.forEach(function (m) {
      if (m.type === 'characterData') doText(m.target);
      else m.addedNodes.forEach(walk);
    });
  });

  function apply(next, announce) {
    lang = next;
    localStorage.setItem('ol-lang', lang);
    document.documentElement.lang = lang;
    document.querySelectorAll('.lang a[data-lang]').forEach(function (a) {
      var on = a.getAttribute('data-lang') === lang;
      a.classList.toggle('on', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
    if (lang === 'en') {
      titleId = document.title;
      document.title = titleId.split(' - ').map(function (p) { return tr(p) || p; }).join(' - ');
      walk(document.body);
      obs.observe(document.body, { childList: true, subtree: true, characterData: true });
    } else {
      obs.disconnect();
      restore();
      document.title = titleId;
    }
    if (announce && window.olSay) window.olSay(lang === 'en' ? 'Language switched to English.' : 'Bahasa diganti ke Bahasa Indonesia.');
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest('.lang a[data-lang]');
    if (!a) return;
    e.preventDefault();
    if (a.getAttribute('data-lang') !== lang) apply(a.getAttribute('data-lang'), true);
  });
  // catalog-ui renders after load; the observer picks that up once English is on.
  if (lang === 'en') apply('en', false);
  window.olTranslate = tr; // used by the self-check below and in the browser console
})();
