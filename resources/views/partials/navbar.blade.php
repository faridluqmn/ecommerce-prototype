{{-- Navbar floating halaman profile (/): transparan di atas hero, glass putih saat scroll --}}
<header id="navbar" class="site-nav fixed inset-x-0 top-0 z-40">
  <div id="scroll-progress" class="scroll-progress" aria-hidden="true"></div>
  <div class="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-10 lg:py-4">
    <button type="button" data-action="home" class="nav-brand" aria-label="Ruang Seduh — kembali ke beranda">RUANG SEDUH</button>

    <nav class="nav-pill" aria-label="Navigasi utama">
      <a href="{{ route('market', [], false) }}#katalog" class="nav-icon-btn" aria-label="Cari produk di toko" title="Cari & Toko">
        <i data-lucide="search" class="h-4 w-4"></i>
      </a>
      <div class="relative">
        <button type="button" data-action="profile-menu" class="nav-icon-btn" aria-haspopup="menu" aria-expanded="false" aria-label="Menu akun" title="Akun">
          <i data-lucide="user" class="h-4 w-4"></i>
        </button>
        <div id="profile-dropdown" class="profile-dropdown" role="menu" aria-hidden="true"></div>
      </div>
      <span class="nav-divider" aria-hidden="true"></span>
      <button type="button" data-action="cart" class="nav-icon-btn relative" aria-label="Buka keranjang">
        <i data-lucide="shopping-bag" class="h-4 w-4"></i>
        <span id="cart-badge" class="cart-badge is-empty" aria-live="polite">0</span>
      </button>
    </nav>
  </div>
</header>
