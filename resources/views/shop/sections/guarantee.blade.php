{{-- Section 5 — Banner jaminan singkat --}}
<section id="jaminan" class="relative isolate scroll-mt-16 overflow-hidden bg-[#5A3420] text-white">
  <div class="grid lg:grid-cols-2">
    <div class="reveal relative flex flex-col justify-center px-4 py-10 sm:px-6 sm:py-16 lg:py-24 lg:pl-10 lg:pr-16">
      <p class="eyebrow text-[10px] text-white/70 sm:text-[11px]">Coba di Rumah</p>
      <h2 class="headline mt-2.5 text-2xl font-medium sm:mt-4 sm:text-5xl">Seduh Pertama di Rumah Lebih Tenang.</h2>
      <p class="mt-3 max-w-md text-xs leading-relaxed text-white/80 sm:mt-5 sm:text-sm">Setiap paket dikemas berlapis bubble wrap &amp; kardus tebal, lengkap dengan kartu panduan takaran seduh—rasio, suhu, dan waktu—agar seduhan pertamamu langsung pas.</p>
      <ul class="mt-4 flex flex-wrap gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-white/85 sm:mt-6 sm:gap-2 sm:text-[11px] sm:tracking-[0.12em]">
        <li class="rounded-full border border-white/25 px-2.5 py-1 sm:px-3 sm:py-1.5">Packing Aman</li>
        <li class="rounded-full border border-white/25 px-2.5 py-1 sm:px-3 sm:py-1.5">Panduan Takaran</li>
        <li class="rounded-full border border-white/25 px-2.5 py-1 sm:px-3 sm:py-1.5">Garansi Pecah</li>
      </ul>
      <div class="mt-6 flex items-center gap-2 sm:mt-8">
        <a href="{{ route('market', [], false) }}" class="btn-pill-white h-10 px-5 text-[11px] sm:h-[44px] sm:px-[22px] sm:text-xs">BELANJA SEKARANG</a>
        <a href="{{ route('market', [], false) }}" class="btn-circle-white h-10 w-10 sm:h-[44px] sm:w-[44px]" aria-label="Belanja sekarang">
          <i data-lucide="arrow-up-right" class="h-4 w-4"></i>
        </a>
      </div>
    </div>
    <div class="relative min-h-[200px] overflow-hidden sm:min-h-[380px]">
      <div class="guarantee-fallback absolute inset-0" aria-hidden="true"></div>
      <img id="guarantee-image" alt="Seduhan kopi manual di meja kayu" class="absolute inset-0 h-full w-full object-cover" onerror="this.remove()">
      <div class="absolute inset-0 bg-gradient-to-r from-[#5A3420] via-transparent to-transparent lg:from-[#5A3420]/90" aria-hidden="true"></div>
    </div>
  </div>
</section>
