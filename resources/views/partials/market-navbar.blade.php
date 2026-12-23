{{-- Navbar halaman /toko — gaya marketplace bersih --}}
<header id="navbar" class="market-header sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur-md">
  <div class="mx-auto flex max-w-[1440px] items-center gap-3 px-4 py-3 sm:gap-5 sm:px-6 lg:px-10">
    <a href="{{ route('home', [], false) }}" class="shrink-0 text-sm font-extrabold tracking-[0.22em] text-ink sm:text-base" aria-label="Ruang Seduh — kembali ke beranda">RUANG SEDUH</a>

    <label class="market-search hidden flex-1 md:flex">
      <span class="sr-only">Cari alat seduh, grinder, atau biji kopi</span>
      <i data-lucide="search" class="h-4 w-4 shrink-0 text-muted"></i>
      <input id="market-search-input" type="search" autocomplete="off" placeholder="Cari alat seduh, grinder, atau biji kopi Nusantara…">
    </label>

    <nav class="ml-auto flex shrink-0 items-center gap-1 sm:gap-2" aria-label="Navigasi toko">
      <a href="{{ route('home', [], false) }}" class="market-nav-link hidden lg:inline-flex">Beranda</a>
      <a href="{{ route('market', [], false) }}" class="market-nav-link is-active hidden sm:inline-flex">Toko</a>
      <div class="relative">
        <button type="button" data-action="profile-menu" class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink transition hover:border-ink" aria-haspopup="menu" aria-expanded="false" aria-label="Menu akun" title="Akun">
          <i data-lucide="user" class="h-4 w-4"></i>
        </button>
        <div id="profile-dropdown" class="profile-dropdown" role="menu" aria-hidden="true"></div>
      </div>
      <button type="button" data-action="cart" class="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white text-ink transition hover:border-ink" aria-label="Buka keranjang">
        <i data-lucide="shopping-bag" class="h-4 w-4"></i>
        <span id="cart-badge" class="cart-badge is-empty" aria-live="polite">0</span>
      </button>
    </nav>
  </div>

  {{-- Search bar mobile --}}
  <div class="px-4 pb-3 md:hidden">
    <label class="market-search flex w-full">
      <span class="sr-only">Cari produk</span>
      <i data-lucide="search" class="h-4 w-4 shrink-0 text-muted"></i>
      <input id="market-search-mobile" type="search" autocomplete="off" placeholder="Cari alat seduh atau biji kopi…">
    </label>
  </div>

  {{-- Sub-nav kategori horizontal ala marketplace --}}
  <div class="border-t border-line bg-white">
    <div id="market-subnav" class="no-scrollbar mx-auto flex max-w-[1440px] items-center gap-6 overflow-x-auto px-4 py-2.5 sm:px-6 lg:px-10" role="tablist" aria-label="Kategori cepat"></div>
  </div>
</header>
