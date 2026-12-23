{{-- Section 3 (Halaman Profile) — Ajakan menuju halaman /toko (tanpa grid produk) --}}
<section id="katalog" class="scroll-mt-16 bg-white pb-12 pt-2 sm:pb-20 sm:pt-6 lg:pb-28">
  <div class="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
    <div class="reveal flex flex-col items-start justify-between gap-5 rounded-2xl border border-line bg-surface p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-10 lg:p-12">
      <div class="max-w-2xl">
        <p class="eyebrow text-[10px] text-muted sm:text-[11px]">Koleksi Pilihan</p>
        <h2 class="headline mt-2 text-2xl font-medium sm:mt-3 sm:text-4xl lg:text-5xl">Alat &amp; Biji Pilihan.<br>Pilih Sesuai Cara Seduhmu.</h2>
        <p class="mt-2.5 max-w-xl text-xs leading-relaxed text-muted sm:mt-4 sm:text-base">Jelajahi seluruh koleksi alat seduh manual, grinder, aksesori, dan biji kopi Nusantara pilihan lengkap dengan pencarian cepat, filter kategori, dan pengurutan harga.</p>
      </div>
      <div class="flex shrink-0 items-center gap-2">
        <a href="{{ route('market', [], false) }}" class="btn-dark h-10 px-5 text-xs sm:h-[44px] sm:px-[22px] sm:text-[13px]">
          Kunjungi Toko <span id="home-total-badge" class="font-mono text-[10px] opacity-70 sm:text-[11px]"></span>
        </a>
        <a href="{{ route('market', [], false) }}" class="btn-circle-dark h-10 w-10 sm:h-[44px] sm:w-[44px]" aria-label="Kunjungi toko Ruang Seduh">
          <i data-lucide="arrow-up-right" class="h-4 w-4"></i>
        </a>
      </div>
    </div>
  </div>
</section>
