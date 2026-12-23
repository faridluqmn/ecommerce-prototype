{{-- Section 4 — Featured product switcher banner --}}
<section id="unggulan" class="relative isolate scroll-mt-16 overflow-hidden bg-[#2A1D14] text-white">
  <div class="hero-fallback absolute inset-0 -z-30" aria-hidden="true"></div>
  <div id="featured-bg" class="absolute inset-0 -z-20" aria-hidden="true"></div>
  <div class="absolute inset-0 -z-10 bg-[rgba(15,11,8,0.45)]" aria-hidden="true"></div>
  <div class="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-[rgba(15,11,8,0.65)] to-transparent" aria-hidden="true"></div>

  <div class="mx-auto flex min-h-[68vh] max-w-[1440px] flex-col justify-end gap-6 px-4 py-10 sm:min-h-[88vh] sm:gap-10 sm:px-6 sm:py-16 lg:flex-row lg:items-end lg:justify-between lg:gap-16 lg:px-10 lg:py-14">
    <div class="reveal max-w-lg">
      <p class="eyebrow text-[10px] text-white/70 sm:text-[11px]">Produk Unggulan</p>
      <h2 id="featured-title" class="headline mt-2.5 text-2xl font-medium sm:mt-4 sm:text-5xl"></h2>
      <p id="featured-desc" class="mt-2.5 max-w-md text-xs leading-relaxed text-white/75 sm:mt-4 sm:text-sm"></p>
    </div>
    <div class="reveal reveal-delay-2 w-full lg:max-w-[580px]">
      <div id="featured-tabs" class="mb-2.5 flex flex-wrap gap-1.5 sm:mb-3 sm:gap-2 lg:justify-end" role="tablist" aria-label="Pilih produk unggulan"></div>
      <div id="featured-panel" class="glass-dark rounded-2xl p-4 sm:p-6" role="tabpanel" aria-live="polite"></div>
    </div>
  </div>
</section>
