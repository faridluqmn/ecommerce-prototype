{{-- Section 2 — Keunggulan & tentang ringkas --}}
@php
  $features = [
    ['icon' => 'flame', 'title' => 'Biji Fresh Roast', 'desc' => 'Disangrai dalam batch kecil dan dikirim maksimal 7 hari setelah tanggal sangrai.'],
    ['icon' => 'ruler', 'title' => 'Material Presisi', 'desc' => 'Keramik, kaca borosilikat, dan stainless food grade yang tahan dipakai bertahun-tahun.'],
    ['icon' => 'truck', 'title' => 'Siap Kirim Cepat', 'desc' => 'Pesanan diproses di hari yang sama dan dikemas berlapis agar tiba dengan aman.'],
  ];
@endphp
<section id="filosofi" class="scroll-mt-20 bg-white py-12 sm:py-20 lg:py-28">
  <div class="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
    <div class="reveal mx-auto max-w-2xl text-center">
      <p class="eyebrow text-[10px] text-muted sm:text-[11px]">Filosofi Seduh</p>
      <h2 class="headline mt-3 text-2xl font-medium sm:mt-4 sm:text-5xl">Dirancang untuk Kopi yang Konsisten</h2>
      <p class="mx-auto mt-2.5 max-w-md text-xs leading-relaxed text-muted sm:mt-4 sm:text-sm">Setiap alat dan biji kami uji di meja seduh sendiri sebelum masuk etalase.</p>
    </div>

    <div class="mt-8 grid items-center gap-8 sm:mt-14 sm:gap-12 lg:mt-20 lg:grid-cols-2 lg:gap-20">
      <ul class="space-y-6 sm:space-y-10">
        @foreach ($features as $feature)
          <li class="reveal reveal-delay-{{ $loop->iteration }} flex gap-4 sm:gap-5">
            <span class="feature-icon h-10 w-10 sm:h-[46px] sm:w-[46px]"><i data-lucide="{{ $feature['icon'] }}" class="h-4 w-4 sm:h-5 sm:w-5"></i></span>
            <div>
              <h3 class="font-mono text-xs font-semibold uppercase tracking-[0.14em] sm:text-sm">{{ $feature['title'] }}</h3>
              <p class="mt-1 max-w-sm text-xs leading-relaxed text-muted sm:mt-2 sm:text-sm">{{ $feature['desc'] }}</p>
            </div>
          </li>
        @endforeach
      </ul>

      <article class="reveal reveal-delay-2 relative overflow-hidden rounded-2xl bg-[#32302E] p-5 text-white sm:p-10">
        <div class="about-grain" aria-hidden="true"></div>
        <div class="relative flex items-start justify-between gap-4 sm:gap-6">
          <p class="eyebrow text-[10px] text-white/70 sm:text-[11px]">Tentang Ruang Seduh</p>
          <a href="{{ route('market', [], false) }}" class="btn-circle-white h-9 w-9 shrink-0 sm:h-[44px] sm:w-[44px]" aria-label="Kunjungi toko Ruang Seduh">
            <i data-lucide="arrow-up-right" class="h-4 w-4"></i>
          </a>
        </div>
        <p class="relative mt-5 text-lg font-medium leading-snug tracking-tight sm:mt-8 sm:text-3xl">Kopi enak di rumah tidak perlu mesin mahal—cukup alat yang tepat dan biji yang jujur.</p>
        <p class="relative mt-3 max-w-lg text-xs leading-relaxed text-white/70 sm:mt-6 sm:text-sm">Ruang Seduh lahir dari kebiasaan menyeduh di dapur kecil. Kami mengkurasi alat seduh manual dan biji kopi Nusantara dari roaster lokal, lengkap dengan panduan takaran agar setiap cangkir terasa konsisten.</p>
        <div class="relative mt-6 grid grid-cols-3 gap-3 border-t border-white/15 pt-4 sm:mt-10 sm:gap-4 sm:pt-6">
          <div><p class="text-lg font-semibold sm:text-xl">4</p><p class="font-mono text-[9px] uppercase tracking-[0.12em] text-white/55 sm:text-[10px]">Kategori</p></div>
          <div><p class="text-lg font-semibold sm:text-xl">3</p><p class="font-mono text-[9px] uppercase tracking-[0.12em] text-white/55 sm:text-[10px]">Origin Lokal</p></div>
          <div><p class="text-lg font-semibold sm:text-xl">100%</p><p class="font-mono text-[9px] uppercase tracking-[0.12em] text-white/55 sm:text-[10px]">Dicoba Dulu</p></div>
        </div>
      </article>
    </div>
  </div>
</section>
