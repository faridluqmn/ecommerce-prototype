{{-- Footer hitam pekat + watermark tipografi raksasa --}}
<footer id="footer" class="relative overflow-hidden bg-[#050505] text-[#A1A1AA]">
  <div class="mx-auto max-w-[1440px] px-4 pt-10 sm:px-6 sm:pt-16 lg:px-10 lg:pt-20">
    <div class="flex flex-col gap-6 sm:gap-10 lg:flex-row lg:items-start lg:justify-between">
      <div>
        <button type="button" data-action="home" class="text-lg font-medium tracking-[0.26em] text-white sm:text-3xl sm:tracking-[0.32em]">RUANG SEDUH</button>
        <p class="mt-2.5 max-w-xs text-xs leading-relaxed sm:mt-4 sm:text-sm">Perlengkapan seduh rumahan &amp; biji kopi pilihan,<br>dikurasi untuk ritual harian yang tenang.</p>
      </div>
      <div id="footer-card" class="w-full max-w-md"></div>
    </div>

    <div class="mt-8 grid grid-cols-2 gap-6 sm:mt-16 sm:grid-cols-3 sm:gap-10 lg:grid-cols-[1fr_1fr_1fr_1.3fr]">
      <div>
        <p class="footer-label">Ruang Seduh</p>
        <ul class="mt-3 space-y-2 text-xs text-white sm:mt-5 sm:space-y-3 sm:text-sm">
          <li><a href="{{ route('home', [], false) }}#beranda" class="footer-link">Beranda</a></li>
          <li><a href="{{ route('home', [], false) }}#filosofi" class="footer-link">Filosofi Seduh</a></li>
          <li><a href="{{ route('market', [], false) }}" class="footer-link">Toko / Katalog Lengkap</a></li>
          <li><a href="{{ route('home', [], false) }}#unggulan" class="footer-link">Produk Unggulan</a></li>
        </ul>
      </div>
      <div>
        <p class="footer-label">Bantuan</p>
        <ul class="mt-3 space-y-2 text-xs text-white sm:mt-5 sm:space-y-3 sm:text-sm">
          <li><button type="button" data-action="scroll" data-target="jaminan" class="footer-link">Pengiriman &amp; Jaminan</button></li>
          <li><button type="button" data-action="cart" class="footer-link">Keranjang Belanja</button></li>
          <li><button type="button" data-action="checkout" class="footer-link">Checkout</button></li>
          <li><button type="button" data-action="admin" class="footer-link">Akun / Masuk</button></li>
        </ul>
      </div>
      <div>
        <p class="footer-label">Sosial</p>
        <ul class="mt-3 space-y-2 text-xs text-white sm:mt-5 sm:space-y-3 sm:text-sm">
          <li><a class="footer-link" href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">Instagram</a></li>
          <li><a class="footer-link" href="https://www.tiktok.com/" target="_blank" rel="noopener noreferrer">TikTok</a></li>
          <li><a class="footer-link" href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer">YouTube</a></li>
        </ul>
      </div>
      <div class="col-span-2 sm:col-span-3 lg:col-span-1">
        <div class="grid gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-1">
          <div>
            <p class="footer-label">Email</p>
            <a href="mailto:halo&#64;ruangseduh.id" class="footer-link mt-1.5 inline-block text-sm text-white sm:mt-3 sm:text-base">halo&#64;ruangseduh.id</a>
          </div>
          <div>
            <p class="footer-label">WhatsApp</p>
            <a href="tel:+6281200002026" class="footer-link mt-1.5 inline-block text-sm text-white sm:mt-3 sm:text-base">+62 812-0000-2026</a>
          </div>
        </div>
        <p class="mt-3 text-[11px] leading-relaxed sm:mt-6 sm:text-xs">Kontak demo — Jl. Seduh Pelan No. 13, Gadel.</p>
      </div>
    </div>
  </div>

  <div class="footer-watermark-wrap" aria-hidden="true">
    <p class="footer-watermark">RUANG SEDUH</p>
  </div>
  <div class="absolute inset-x-0 bottom-0">
    <div class="mx-auto flex max-w-[1440px] flex-col gap-1 px-4 pb-3.5 text-[10px] sm:flex-row sm:items-center sm:justify-between sm:gap-2 sm:px-6 sm:pb-5 sm:text-[11px] lg:px-10">
      <p>© {{ date('Y') }} Ruang Seduh</p>
      <p class="flex gap-5"><span>Kebijakan Privasi</span><span>Syarat Penggunaan</span></p>
    </div>
  </div>
</footer>
