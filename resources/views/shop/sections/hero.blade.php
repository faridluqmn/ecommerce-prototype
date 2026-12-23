{{-- Section 1 — Hero full-bleed --}}
<section id="beranda" class="relative isolate overflow-hidden bg-[#1A120D] text-white">
  <div class="hero-fallback absolute inset-0 -z-20" aria-hidden="true"></div>
  <img id="hero-image" alt="" class="parallax-layer absolute inset-0 -z-10 h-full w-full scale-105 object-cover" onerror="this.remove()">
  <div class="absolute inset-0 -z-10 bg-[rgba(15,11,8,0.45)]" aria-hidden="true"></div>
  <div class="absolute inset-0 -z-10 bg-gradient-to-r from-[rgba(15,11,8,0.55)] via-[rgba(15,11,8,0.1)] to-transparent" aria-hidden="true"></div>
  <div class="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-[rgba(15,11,8,0.6)] to-transparent" aria-hidden="true"></div>

  <div class="relative mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-between gap-6 px-4 pb-6 pt-24 sm:gap-10 sm:px-6 sm:pb-8 sm:pt-28 lg:min-h-screen lg:px-10 lg:pb-10 lg:pt-32">
    <div class="flex flex-1 items-center">
      <div class="max-w-3xl">
        <p class="reveal eyebrow text-[10px] text-white/70 sm:text-[11px]">Ruang Seduh — Kurasi Seduh Rumahan</p>
        <h1 class="reveal reveal-delay-1 headline hero-title mt-3 font-semibold sm:mt-5">Presisi Seduh.<br>Untuk Ritual Harian.</h1>
        <p class="reveal reveal-delay-2 mt-3 max-w-md text-xs leading-relaxed text-white/80 sm:mt-5 sm:text-base">
          Alat seduh presisi dan biji kopi sangrai segar,<br class="hidden sm:block">
          dikurasi untuk dapur kecil dan pagi yang tenang.
        </p>
        <div class="reveal reveal-delay-3 mt-5 flex items-center gap-2 sm:mt-8">
          <a href="{{ route('market', [], false) }}" class="btn-pill-white h-10 px-5 text-[11px] sm:h-[44px] sm:px-[22px] sm:text-xs">LIHAT KOLEKSI</a>
          <a href="{{ route('market', [], false) }}" class="btn-circle-white h-10 w-10 sm:h-[44px] sm:w-[44px]" aria-label="Lihat koleksi di toko">
            <i data-lucide="arrow-up-right" class="h-4 w-4"></i>
          </a>
        </div>
      </div>
    </div>

    <div class="flex flex-col gap-5 sm:gap-8 lg:flex-row lg:items-end lg:justify-between">
      <dl class="reveal reveal-delay-3 grid grid-cols-3 gap-3 sm:max-w-md sm:gap-8">
        <div>
          <dt class="eyebrow text-[9px] text-white/55 sm:text-[10px]">Kurasi</dt>
          <dd class="mt-0.5 text-lg font-semibold sm:mt-1 sm:text-2xl">24+</dd>
          <dd class="text-[10px] text-white/60 sm:text-[11px]">produk pilihan</dd>
        </div>
        <div>
          <dt class="eyebrow text-[9px] text-white/55 sm:text-[10px]">Sangrai</dt>
          <dd class="mt-0.5 text-lg font-semibold sm:mt-1 sm:text-2xl">&lt; 7 hr</dd>
          <dd class="text-[10px] text-white/60 sm:text-[11px]">biji selalu fresh</dd>
        </div>
        <div>
          <dt class="eyebrow text-[9px] text-white/55 sm:text-[10px]">Kirim</dt>
          <dd class="mt-0.5 text-lg font-semibold sm:mt-1 sm:text-2xl">1×24</dd>
          <dd class="text-[10px] text-white/60 sm:text-[11px]">jam diproses</dd>
        </div>
      </dl>
      <div id="hero-spotlight" class="w-full lg:max-w-[480px]"></div>
    </div>
  </div>
</section>
