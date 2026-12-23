@extends('layouts.app')

@section('title', 'Toko — Ruang Seduh | Koleksi Alat Seduh & Biji Kopi Lengkap')
@section('page', 'market')

@section('navbar')
  @include('partials.market-navbar')
@endsection

@section('content')
  {{-- VIEW: MARKETPLACE (/toko) ala Kick Avenue --}}
  <main id="view-market" class="min-h-screen bg-white pb-20 pt-6 lg:pt-8">
    <div class="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">

      {{-- Banner promo carousel --}}
      <section aria-label="Promo unggulan">
        <div id="market-banner" class="relative overflow-hidden rounded-2xl bg-surface"></div>
      </section>

      {{-- Quick-filter cards: tampil di tablet/desktop (di HP sudah ada sub-nav & filter pill) --}}
      <section class="mt-8 hidden sm:block" aria-label="Kategori pilihan">
        <div id="market-quick-grid" class="grid grid-cols-4 gap-4"></div>
      </section>

      {{-- Katalog lengkap --}}
      <section id="katalog" class="mt-8 scroll-mt-32 sm:mt-14">
        <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p class="eyebrow text-muted">Katalog Lengkap</p>
            <h1 class="headline mt-2 text-3xl font-semibold sm:text-4xl">Semua Alat &amp; Biji Kopi</h1>
          </div>
          <div class="flex flex-wrap items-center gap-3">
            <p id="catalog-count" class="font-mono text-xs uppercase tracking-[0.14em] text-muted" aria-live="polite"></p>
            <div class="relative">
              <button type="button" id="sort-trigger" data-action="sort-menu" class="sort-trigger" aria-haspopup="listbox" aria-expanded="false">
                <span id="sort-label">Urutkan: Default</span>
                <i data-lucide="chevron-down" class="h-4 w-4 text-muted"></i>
              </button>
              <div id="sort-dropdown" class="sort-dropdown" role="listbox" aria-hidden="true"></div>
            </div>
          </div>
        </div>

        {{-- Pill filter kategori (scroll horizontal halus di HP) --}}
        <div id="category-filters" class="no-scrollbar mt-6 flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0" role="group" aria-label="Filter kategori"></div>

        {{-- Grid produk --}}
        <div id="product-grid" class="mt-6 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"></div>

        <div id="catalog-empty" class="mt-8 hidden rounded-2xl border border-dashed border-line bg-surface px-6 py-16 text-center">
          <span class="feature-icon mx-auto"><i data-lucide="search-x" class="h-5 w-5"></i></span>
          <h3 class="mt-5 text-lg font-semibold">Produk tidak ditemukan</h3>
          <p class="mx-auto mt-2 max-w-sm text-sm text-muted">Coba kata kunci lain atau ubah filter kategori untuk melihat koleksi lainnya.</p>
          <button type="button" data-action="reset-filter" class="btn-dark mt-6">
            <i data-lucide="rotate-ccw" class="h-4 w-4"></i> Reset Filter
          </button>
        </div>
      </section>
    </div>
  </main>

  {{-- VIEW: CHECKOUT --}}
  <main id="view-checkout" class="hidden min-h-screen bg-white pb-20 pt-10 lg:pt-14">
    <div class="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
      <div id="checkout-content"></div>
    </div>
  </main>

  {{-- VIEW: ADMIN --}}
  <main id="view-admin" class="hidden min-h-screen bg-white pb-20 pt-10 lg:pt-14">
    <div class="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
      <div id="admin-content"></div>
    </div>
  </main>
@endsection
