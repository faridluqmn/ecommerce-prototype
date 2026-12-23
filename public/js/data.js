/* =========================================================
   Ruang Seduh — data.js
   Seed 24 produk (alat seduh & biji kopi lengkap), konfigurasi
   featured, banner & quick-filter /toko, kurir & metode bayar
   ========================================================= */

const UNSPLASH = (id, w = 800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const SEED_VERSION = '5';

const CATEGORIES = ['Alat Seduh', 'Grinder', 'Aksesori Seduh', 'Biji Kopi'];

const SEED_PRODUCTS = [
  // ---------- Alat Seduh (6 produk — studio lokal) ----------
  {
    id: 'rs-001',
    name: 'AeroPress Original Coffee Maker',
    category: 'Alat Seduh',
    price: 495000,
    stock: 9,
    description: 'Alat seduh imersi-tekanan ringkas berbahan polipropilen bebas BPA. Menghasilkan kopi bersih, manis, dan bebas ampas hanya dalam dua menit.',
    image: '/images/aeropress.jpg',
    specs: { Material: 'PP Bebas BPA', Kapasitas: '250 ml', Waktu: '± 2 menit', Asal: 'Desain AS' }
  },
  {
    id: 'rs-002',
    name: 'Chemex Classic Glass 6 Cup',
    category: 'Alat Seduh',
    price: 685000,
    stock: 5,
    description: 'Carafe kaca borosilikat ikonik dengan kerah kayu dan tali kulit. Dipadukan filter kertas tebal untuk hasil pour over ekstra jernih.',
    image: '/images/chemex.jpg',
    specs: { Material: 'Kaca Borosilikat', Kapasitas: '6 cup · 880 ml', Collar: 'Kayu Maple' }
  },
  {
    id: 'rs-003',
    name: 'Dripper Ceramic V60 02',
    category: 'Alat Seduh',
    price: 145000,
    stock: 18,
    description: 'Dripper keramik dengan rusuk spiral dan lubang tunggal besar untuk aliran yang mudah dikontrol. Menghasilkan seduhan bersih dengan clarity rasa tinggi.',
    image: '/images/v60-ceramic.jpg',
    specs: { Material: 'Keramik Arita', Ukuran: '02 · 1–4 cangkir', Finishing: 'Glossy Putih' }
  },
  {
    id: 'rs-004',
    name: 'French Press Borosilikat 600ml',
    category: 'Alat Seduh',
    price: 189000,
    stock: 12,
    description: 'French press kaca borosilikat tahan panas dengan saringan stainless empat lapis. Cocok untuk seduhan full-body maupun cold brew.',
    image: '/images/french-press.jpg',
    specs: { Material: 'Kaca Borosilikat', Kapasitas: '600 ml', Finishing: 'Stainless Brushed' }
  },
  {
    id: 'rs-005',
    name: 'Kalita Wave Dripper Stainless 185',
    category: 'Alat Seduh',
    price: 395000,
    stock: 7,
    description: 'Dripper dasar datar dengan tiga lubang ekstraksi untuk hasil seduhan lebih manis, seimbang, dan mudah diulang setiap pagi.',
    image: '/images/kalita-wave.jpg',
    specs: { Material: 'Stainless 304', Ukuran: '185 · 2–4 cangkir', Desain: 'Flat Bottom' }
  },
  {
    id: 'rs-006',
    name: 'Moka Pot Aluminium 3 Cup',
    category: 'Alat Seduh',
    price: 265000,
    stock: 9,
    description: 'Moka pot klasik berbahan aluminium food grade untuk kopi pekat ala espresso di atas kompor. Gagang anti panas dan katup pengaman.',
    image: '/images/moka-pot.jpg',
    specs: { Material: 'Aluminium Food Grade', Kapasitas: '3 cup · 150 ml', Asal: 'Desain Italia' }
  },

  // ---------- Grinder (5 produk — studio lokal) ----------
  {
    id: 'rs-007',
    name: 'Electric Grinder Conical Burr',
    category: 'Grinder',
    price: 850000,
    stock: 0,
    description: 'Grinder elektrik dengan 40 level kehalusan dan timer digital. Burr conical berputar lambat untuk menjaga aroma biji tetap utuh.',
    image: '/images/electric-grinder.jpg',
    specs: { Material: 'ABS + Stainless', Kapasitas: 'Hopper 250 g', Burr: 'Conical 40mm' }
  },
  {
    id: 'rs-008',
    name: 'Electric Grinder Flat Burr 64mm',
    category: 'Grinder',
    price: 1650000,
    stock: 2,
    description: 'Grinder flat burr presisi dengan retensi sangat rendah. Ideal untuk espresso maupun pour over dengan distribusi partikel seragam.',
    image: '/images/flat-burr-grinder.jpg',
    specs: { Material: 'Aluminium Die-Cast', Burr: 'Flat 64mm', Level: 'Stepless' }
  },
  {
    id: 'rs-009',
    name: 'Hand Grinder Manual 38mm',
    category: 'Grinder',
    price: 485000,
    stock: 8,
    description: 'Burr conical 38mm berbahan stainless dengan bodi aluminium CNC dan bearing ganda. Hasil gilingan seragam dari espresso hingga French press.',
    image: '/images/hand-grinder-38mm.jpg',
    specs: { Material: 'Aluminium CNC', Kapasitas: '25 g · Burr 38mm', Finishing: 'Matte Black' }
  },
  {
    id: 'rs-010',
    name: 'Hand Grinder Stainless Burr Mini',
    category: 'Grinder',
    price: 245000,
    stock: 14,
    description: 'Grinder manual ringkas dengan burr stainless dan pengaturan klik. Ringan dibawa traveling maupun dipakai harian.',
    image: '/images/mini-hand-grinder.jpg',
    specs: { Material: 'Stainless Steel', Kapasitas: '20 g', Burr: 'Conical Stainless' }
  },
  {
    id: 'rs-011',
    name: 'Hand Grinder Titanium Burr 48mm',
    category: 'Grinder',
    price: 925000,
    stock: 4,
    description: 'Grinder manual flagship dengan burr berlapis titanium yang tajam dan awet. Klik mikro untuk kalibrasi espresso super akurat.',
    image: '/images/titanium-grinder.jpg',
    specs: { Material: 'Aluminium + Titanium', Kapasitas: '30 g · Burr 48mm', Klik: '90 step' }
  },

  // ---------- Aksesori Seduh (6 produk) ----------
  {
    id: 'rs-012',
    name: 'Canister Vakum Biji Kopi 1.2L',
    category: 'Aksesori Seduh',
    price: 195000,
    stock: 11,
    description: 'Toples penyimpanan kedap udara berbahan stainless steel dengan katup CO2 dan penanda tanggal sangrai agar aroma biji tahan lebih lama.',
    image: '/images/coffee-canister.jpg',
    specs: { Material: 'Stainless 304', Kapasitas: '1,2 L (± 450 g biji)', Fitur: 'Katup Vakum' }
  },
  {
    id: 'rs-013',
    name: 'Filter Kertas V60 02 Unbleached (100 lbr)',
    category: 'Aksesori Seduh',
    price: 65000,
    stock: 40,
    description: 'Kertas saring V60 tanpa pemutih dengan ketebalan pas untuk aliran konsisten dan hasil seduhan bersih tanpa rasa kertas.',
    image: '/images/filter-v60.jpg',
    specs: { Material: 'Paper Unbleached', Isi: '100 lembar', Ukuran: '02 (V60)' }
  },
  {
    id: 'rs-014',
    name: 'Server Kaca Range 500ml',
    category: 'Aksesori Seduh',
    price: 115000,
    stock: 2,
    description: 'Server kaca borosilikat dengan garis takaran dan mulut tuang anti-tetes. Pas dipasangkan dengan dripper V60 atau Kalita.',
    image: '/images/glass-server.jpg',
    specs: { Material: 'Kaca Borosilikat', Kapasitas: '500 ml', Finishing: 'Bening + Skala' }
  },
  {
    id: 'rs-015',
    name: 'Teko Leher Angsa (Gooseneck) 600ml',
    category: 'Aksesori Seduh',
    price: 325000,
    stock: 10,
    description: 'Teko leher angsa dengan cerat ramping untuk tuangan pelan dan presisi. Dilengkapi termometer di tutup untuk memantau suhu air.',
    image: '/images/gooseneck-kettle.jpg',
    specs: { Material: 'Stainless 304', Kapasitas: '600 ml', Finishing: 'Matte Black' }
  },
  {
    id: 'rs-016',
    name: 'Termometer Digital Jarum Cepat',
    category: 'Aksesori Seduh',
    price: 95000,
    stock: 16,
    description: 'Termometer instan dengan pembacaan 3 detik untuk memastikan suhu seduh selalu ideal di rentang 88°C–94°C.',
    image: '/images/termo-digital.jpg',
    specs: { Material: 'Stainless Probe', Rentang: '-50°C s.d. 300°C', Akurasi: '± 0,5°C' }
  },
  {
    id: 'rs-017',
    name: 'Timbangan Digital Kopi + Timer',
    category: 'Aksesori Seduh',
    price: 175000,
    stock: 15,
    description: 'Timbangan presisi 0,1 gram dengan timer terintegrasi dan alas silikon tahan panas. Wajib untuk rasio seduh yang konsisten.',
    image: '/images/coffee-scale.jpg',
    specs: { Material: 'ABS + Silikon', Kapasitas: 'Maks 3 kg · 0,1 g', Fitur: 'Timer & Auto Tare' }
  },

  // ---------- Biji Kopi (7 produk Nusantara — foto biji & kemasan kopi) ----------
  {
    id: 'rs-018',
    name: 'Arabica Bali Kintamani Honey 250g',
    category: 'Biji Kopi',
    price: 98000,
    stock: 16,
    description: 'Arabika dataran tinggi Kintamani proses honey dengan aroma jeruk manis, madu, dan body halus yang menyegarkan.',
    image: UNSPLASH('photo-1611854779393-1b2da9d400fe'),
    specs: { Proses: 'Honey', Berat: '250 g', Asal: 'Kintamani, Bali', Notes: 'Jeruk, Madu' }
  },
  {
    id: 'rs-019',
    name: 'Arabica Flores Bajawa Washed 250g',
    category: 'Biji Kopi',
    price: 95000,
    stock: 14,
    description: 'Biji kopi vulkanik Bajawa dengan catatan rasa cokelat susu, karamel lembut, dan sedikit rempah. Seimbang untuk pour over maupun tubruk.',
    image: UNSPLASH('photo-1447933601403-0c6688de566e'),
    specs: { Proses: 'Washed', Berat: '250 g', Asal: 'Bajawa, NTT', Notes: 'Cokelat, Karamel' }
  },
  {
    id: 'rs-020',
    name: 'Arabica Gayo Natural 250g',
    category: 'Biji Kopi',
    price: 85000,
    stock: 25,
    description: 'Biji arabika Gayo proses natural dengan catatan rasa buah tropis, cokelat, dan aftertaste manis. Disangrai medium-light.',
    image: UNSPLASH('photo-1559056199-641a0ac8b55e'),
    specs: { Proses: 'Natural', Berat: '250 g', Asal: 'Aceh Tengah', Notes: 'Buah Tropis, Cokelat' }
  },
  {
    id: 'rs-021',
    name: 'Arabica Java Preanger Full Wash 250g',
    category: 'Biji Kopi',
    price: 92000,
    stock: 19,
    description: 'Arabika Jawa Barat klasik dengan rasa teh hitam, gula aren, dan keasaman jeruk nipis yang rapi.',
    image: UNSPLASH('photo-1642437271884-fe1d3393eef9'),
    specs: { Proses: 'Full Wash', Berat: '250 g', Asal: 'Bandung, Jabar', Notes: 'Teh Hitam, Gula Aren' }
  },
  {
    id: 'rs-022',
    name: 'Arabica Papua Wamena Semi-Wash 250g',
    category: 'Biji Kopi',
    price: 120000,
    stock: 0,
    description: 'Single origin langka dari lembah Baliem dengan karakter bunga lembut, cokelat gelap, dan finish manis panjang.',
    image: UNSPLASH('photo-1511537190424-bbbab87ac5eb'),
    specs: { Proses: 'Semi-Wash', Berat: '250 g', Asal: 'Wamena, Papua', Notes: 'Floral, Dark Cocoa' }
  },
  {
    id: 'rs-023',
    name: 'Arabica Toraja Sapan Washed 250g',
    category: 'Biji Kopi',
    price: 105000,
    stock: 20,
    description: 'Arabika Toraja Sapan proses washed: bersih, rempah lembut, dan acidity cerah. Cocok untuk metode pour over.',
    image: UNSPLASH('photo-1447933601403-0c6688de566e'),
    specs: { Proses: 'Washed', Berat: '250 g', Asal: 'Toraja, Sulsel', Notes: 'Rempah, Brown Sugar' }
  },
  {
    id: 'rs-024',
    name: 'House Blend Espresso 500g',
    category: 'Biji Kopi',
    price: 165000,
    stock: 3,
    description: 'Racikan arabika-robusta untuk espresso dan kopi susu dengan body tebal, rasa karamel, dan crema yang pekat.',
    image: UNSPLASH('photo-1559056199-641a0ac8b55e'),
    specs: { Proses: 'Blend 70/30', Berat: '500 g', Asal: 'Jawa Barat & Lampung', Notes: 'Karamel, Kacang' }
  }
];

/* Konfigurasi visual halaman profile (/) */
const SITE_ASSETS = {
  hero: UNSPLASH('photo-1501339847302-ac426a4a7cbb', 2000),
  guarantee: UNSPLASH('photo-1442512595331-e89e73853f31', 1400)
};

const FEATURED_CONFIG = {
  heroProductId: 'rs-009',
  footerProductId: 'rs-020',
  homePreviewIds: ['rs-003', 'rs-009', 'rs-015', 'rs-020'],
  switcher: [
    {
      label: 'V60 CERAMIC',
      productId: 'rs-003',
      title: ['Satu Dripper.', 'Rasa yang Jernih.'],
      description: 'Keramik tebal menjaga suhu seduh tetap stabil, sehingga setiap tuangan menghasilkan cangkir yang bersih.',
      background: UNSPLASH('photo-1495474472287-4d71bcdd2085', 2000)
    },
    {
      label: 'GOOSENECK',
      productId: 'rs-015',
      title: ['Tuang Pelan.', 'Kendali Penuh.'],
      description: 'Cerat leher angsa membuat aliran air mudah diatur—kunci ekstraksi merata di setiap seduhan manual.',
      background: UNSPLASH('photo-1509042239860-f550ce710b93', 2000)
    },
    {
      label: 'HAND GRINDER',
      productId: 'rs-009',
      title: ['Gilingan Seragam.', 'Di Genggaman.'],
      description: 'Burr 38mm berbahan stainless menggiling biji secara konsisten tanpa listrik, tanpa panas berlebih.',
      background: UNSPLASH('photo-1511920170033-f8396924c348', 2000)
    }
  ]
};

/* Konfigurasi halaman marketplace (/toko) */
const MARKET_BANNERS = [
  {
    eyebrow: 'KURASI 2026',
    title: 'KOLEKSI SEDUH LENGKAP',
    subtitle: '24 alat seduh manual, grinder, aksesori & biji kopi Nusantara siap dikirim hari ini.',
    cta: 'Belanja Sekarang',
    preset: { cat: 'Semua', sort: 'name-asc' },
    image: '/images/chemex.jpg'
  },
  {
    eyebrow: 'ROAST MINGGU INI',
    title: 'BIJI KOPI NUSANTARA',
    subtitle: 'Dari Gayo, Kintamani, Flores, Java Preanger hingga Toraja — batch kecil, fresh roast.',
    cta: 'Lihat Biji Kopi',
    preset: { cat: 'Biji Kopi', sort: 'name-asc' },
    image: UNSPLASH('photo-1447933601403-0c6688de566e', 1200)
  },
  {
    eyebrow: 'HEMAT UNTUK PEMULA',
    title: 'MULAI DI BAWAH 200RB',
    subtitle: 'Dripper keramik, server kaca, timbangan digital, dan single origin pilihan ramah kantong.',
    cta: 'Cek Harga Terbaik',
    preset: { cat: 'under200', sort: 'asc' },
    image: '/images/v60-ceramic.jpg'
  }
];

const MARKET_QUICK_CARDS = [
  { label: 'PILIHAN UTAMA', sub: 'Top Picks', preset: { cat: 'Semua', sort: 'default' }, image: '/images/v60-ceramic.jpg' },
  { label: 'SIAP KIRIM', sub: 'Stok Aman', preset: { cat: 'ready', sort: 'default' }, image: '/images/aeropress.jpg' },
  { label: 'STOK TERBATAS', sub: 'Sisa 1–3', preset: { cat: 'low', sort: 'default' }, accent: true },
  { label: 'ALAT SEDUH', sub: 'Perlengkapan Manual', preset: { cat: 'Alat Seduh', sort: 'name-asc' }, image: '/images/french-press.jpg' },
  { label: 'GRINDER', sub: 'Manual & Elektrik', preset: { cat: 'Grinder', sort: 'name-asc' }, image: '/images/hand-grinder-38mm.jpg' },
  { label: 'BIJI KOPI', sub: 'Single Origin Lokal', preset: { cat: 'Biji Kopi', sort: 'name-asc' }, image: UNSPLASH('photo-1559056199-641a0ac8b55e', 400) },
  { label: 'AKSESORI', sub: 'Teko & Timbangan', preset: { cat: 'Aksesori Seduh', sort: 'name-asc' }, image: '/images/gooseneck-kettle.jpg' },
  { label: 'HEMAT', sub: 'Di Bawah 200rb', preset: { cat: 'under200', sort: 'asc' }, image: '/images/coffee-scale.jpg' }
];

const COURIERS = [
  { id: 'jne', name: 'JNE Reguler', price: 15000, eta: 'Estimasi 2–3 hari kerja' },
  { id: 'jnt', name: 'J&T Express', price: 18000, eta: 'Estimasi 1–3 hari kerja' },
  { id: 'sicepat', name: 'SiCepat Best', price: 25000, eta: 'Estimasi besok sampai' }
];

const PAYMENT_METHODS = [
  { id: 'transfer', name: 'Transfer Bank / VA', desc: 'BCA, BNI, Mandiri, BRI', icon: 'landmark',
    instruction: 'Nomor Virtual Account (demo): 8808 1223 2026 0001 — selesaikan pembayaran dalam 24 jam.' },
  { id: 'qris', name: 'QRIS / E-Wallet', desc: 'GoPay, OVO, DANA, ShopeePay', icon: 'qr-code',
    instruction: 'Kode QRIS (demo) dikirim via WhatsApp — scan dengan aplikasi e-wallet pilihanmu.' },
  { id: 'cod', name: 'COD', desc: 'Bayar tunai saat paket tiba', icon: 'hand-coins',
    instruction: 'Siapkan uang pas saat kurir tiba di alamat pengiriman.' }
];
