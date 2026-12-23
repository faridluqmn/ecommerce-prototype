# Ruang Seduh ☕

**Ruang Seduh** adalah prototype website e-commerce untuk toko perlengkapan seduh kopi rumahan & biji kopi pilihan. Gaya visualnya *Editorial Industrial-Minimalist*: hero full-bleed bernuansa interior kayu hangat, katalog putih bersih berjarak lega, kartu glassmorphic gelap, dan footer hitam kontras tinggi.

🔗 **Live Demo (Vercel):** `https://ruang-seduh.vercel.app` *(placeholder — ganti setelah deploy)*

- **`/` (Brand Profile):** Hero full-bleed, Filosofi Seduh, preview 4 produk + CTA ke `/toko`, Featured Switcher, Jaminan, Footer hitam.
- **`/toko` (Marketplace ala Kick Avenue):** Header putih dengan search bar lebar, sub-nav kategori horizontal, promo carousel (`1/3`), grid 4×2 quick-filter cards, serta katalog lengkap **24 produk** (alat seduh & biji kopi Nusantara) dengan pengurutan abjad, Termurah, dan Termahal.

---

## ✨ Fitur

| Fitur | Keterangan |
| --- | --- |
| Navbar floating | Pill kontrol (Search, KOLEKSI, Admin, Keranjang + badge), berubah jadi glass putih saat melewati hero |
| Hero full-bleed | Foto interior hangat + scrim gelap, fallback gradasi espresso + pola SVG, kartu *spotlight* glassmorphic |
| Filosofi Seduh | 3 poin keunggulan + kartu "Tentang Ruang Seduh" |
| Katalog | Search real-time (nama/deskripsi), filter kategori, urutkan harga, badge stok, empty state + Reset Filter |
| Featured switcher | Tab pill + tombol `<` `>`, panel glass berisi harga, tabel spesifikasi 2×2, tambah keranjang & lihat detail |
| Modal detail produk | Foto besar, badge, spesifikasi, stepper qty dibatasi sisa stok, tombol disabled bila stok habis/batas |
| Keranjang (drawer) | Ubah qty tervalidasi stok, hapus item, total otomatis, empty state, tombol checkout |
| Checkout & struk | Validasi form, kurir (JNE/J&T/SiCepat) menambah grand total, metode bayar, invoice `INV-YYYYMMDD-XXXX`, stok berkurang, riwayat tersimpan |
| Admin (nilai plus) | Login demo, 4 kartu statistik, tabel produk, tambah/edit (live preview gambar), hapus dengan konfirmasi, Reset Demo Data, tab Riwayat Pesanan |
| Kualitas | Toast notification, HTML escaping semua input, anti broken image (fallback SVG inline), responsif mobile-first |

## 🧰 Tech Stack

- **Laravel 12** (routing + Blade layout/partials saja, tanpa database)
- **Tailwind CSS (CDN)** + CSS kustom (`public/css/style.css`)
- **Vanilla JavaScript ES6+** (`public/js/data.js`, `public/js/app.js`)
- **Lucide Icons (CDN)**, Google Fonts **Plus Jakarta Sans** & **JetBrains Mono**
- Penyimpanan: **`localStorage`** & **`sessionStorage`**

## 📁 Struktur Folder (yang relevan)

```
ecommerce-auto/
├── routes/web.php                     # Route::view('/', 'shop.index')
├── resources/views/
│   ├── layouts/app.blade.php          # <head>, CDN, script, include partial
│   ├── partials/
│   │   ├── navbar.blade.php           # navbar floating
│   │   ├── footer.blade.php           # footer hitam + watermark
│   │   └── modals.blade.php           # modal detail, drawer cart, form admin, konfirmasi
│   └── shop/
│       ├── index.blade.php            # halaman utama + view checkout & admin (SPA ringan)
│       └── sections/
│           ├── hero.blade.php
│           ├── philosophy.blade.php
│           ├── catalog.blade.php
│           ├── featured.blade.php
│           └── guarantee.blade.php
├── public/
│   ├── css/style.css                  # font class, glass, watermark, scrollbar, komponen
│   └── js/
│       ├── data.js                    # seed 12 produk, featured config, kurir, metode bayar
│       └── app.js                     # state, render, cart, checkout, admin CRUD, toast
├── api/index.php + vercel.json        # konfigurasi deploy Vercel (vercel-php)
└── README.md
```

## 💾 Cara Kerja Data (`localStorage`)

| Key | Isi |
| --- | --- |
| `ruangseduh_products` | Daftar produk. Otomatis di-*seed* 12 produk dari `data.js` saat belum ada |
| `ruangseduh_cart` | Isi keranjang `[{ id, qty }]` |
| `ruangseduh_orders` | Riwayat pesanan hasil checkout (invoice, pembeli, item, total) |
| `ruangseduh_admin_session` *(sessionStorage)* | Status login admin demo |

- Checkout berhasil → stok produk berkurang dan tersimpan permanen di browser.
- Data demo bisa dikembalikan lewat tombol **Reset Demo Data** di dashboard Admin, atau dengan menghapus `localStorage` situs di DevTools.
- Produk demo stok: *Electric Grinder Conical Burr* = **0 (Habis)**, *Server Kaca Range 500ml* = **2** dan *House Blend Espresso 500g* = **3 (Menipis)**.

### 🔐 Kredensial Admin Demo

```
Username : admin
Password : admin123
```

Klik tombol **Admin** di navbar → isi form atau tekan **"Masuk sebagai Demo Admin"**.
> ⚠️ Login ini **simulasi client-side** untuk keperluan demo, bukan autentikasi sungguhan.

## ▶️ Menjalankan Secara Lokal

Prasyarat: PHP ≥ 8.2 dan Composer. **Tidak perlu database dan tidak perlu `npm`.**

```bash
composer install
cp .env.example .env      # Windows: copy .env.example .env
php artisan key:generate
php artisan serve
```

Buka `http://127.0.0.1:8000`.

Pastikan di `.env` driver yang dipakai tidak bergantung database:

```
SESSION_DRIVER=cookie
CACHE_STORE=array
QUEUE_CONNECTION=sync
```

## 🚀 Deploy ke Vercel

Repo sudah berisi `vercel.json` dan `api/index.php` memakai runtime komunitas [`vercel-php`](https://github.com/vercel-community/php).

1. Import repo ke Vercel (Framework Preset: **Other**).
2. Tambahkan Environment Variable `APP_KEY` (hasil `php artisan key:generate --show`).
3. Deploy, lalu ganti placeholder link Live Demo di atas.

## 🖼️ Catatan Gambar

Foto produk & latar memakai URL Unsplash. Jika gambar gagal dimuat, handler `onerror` langsung menggantinya dengan ilustrasi **SVG inline** (nama produk + kategori), sehingga tidak pernah muncul ikon gambar pecah. URL gambar bisa diganti lewat form Edit Produk di Admin.

---

© 2026 Ruang Seduh
