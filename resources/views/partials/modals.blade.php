{{-- Modal detail produk --}}
<div id="product-modal" class="layer layer-modal" role="dialog" aria-modal="true" aria-labelledby="pm-title" aria-hidden="true">
  <div class="layer-backdrop" data-action="close-layer"></div>
  <div class="modal-panel max-w-4xl">
    <div id="product-modal-body"></div>
  </div>
</div>

{{-- Drawer keranjang --}}
<div id="cart-drawer" class="layer layer-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title" aria-hidden="true">
  <div class="layer-backdrop" data-action="close-layer"></div>
  <aside class="drawer-panel">
    <div class="flex items-center justify-between border-b border-line px-5 py-4 sm:px-6">
      <div>
        <p class="eyebrow text-muted">Keranjang</p>
        <h2 id="cart-title" class="mt-1 text-lg font-semibold">Belanjaanmu <span id="cart-count-label" class="text-muted"></span></h2>
      </div>
      <div class="flex items-center gap-2">
        <button type="button" id="cart-clear-btn" data-action="cart-clear" class="hidden rounded-full border border-line px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#A23B2A] transition hover:border-[#A23B2A] hover:bg-[#FBF1EE]" aria-label="Hapus seluruh produk di keranjang">Hapus Semua</button>
        <button type="button" data-action="close-layer" class="icon-btn" aria-label="Tutup keranjang"><i data-lucide="x" class="h-4 w-4"></i></button>
      </div>
    </div>
    <div id="cart-items" class="flex-1 overflow-y-auto px-5 sm:px-6"></div>
    <div class="border-t border-line bg-surface px-5 py-5 sm:px-6">
      <div class="flex items-center justify-between text-sm text-muted">
        <span>Jumlah item</span><span id="cart-total-qty">0</span>
      </div>
      <div class="mt-2 flex items-center justify-between">
        <span class="text-sm font-medium">Total Harga</span>
        <span id="cart-total" class="text-xl font-semibold">Rp 0</span>
      </div>
      <p class="mt-1 text-xs text-muted">Ongkos kirim dihitung saat checkout.</p>
      <button type="button" id="cart-checkout-btn" data-action="checkout" class="btn-dark mt-4 w-full">
        Lanjut ke Checkout <i data-lucide="arrow-up-right" class="h-4 w-4"></i>
      </button>
    </div>
  </aside>
</div>

{{-- Modal form produk (admin) --}}
<div id="admin-product-modal" class="layer layer-modal" role="dialog" aria-modal="true" aria-labelledby="af-title" aria-hidden="true">
  <div class="layer-backdrop" data-action="close-layer"></div>
  <div class="modal-panel max-w-3xl">
    <div id="admin-product-body"></div>
  </div>
</div>

{{-- Modal akun (Masuk / Daftar) --}}
<div id="auth-modal" class="layer layer-modal" role="dialog" aria-modal="true" aria-labelledby="auth-title" aria-hidden="true">
  <div class="layer-backdrop" data-action="close-layer"></div>
  <div class="modal-panel max-w-md">
    <div id="auth-modal-body"></div>
  </div>
</div>

{{-- Modal konfirmasi --}}
<div id="confirm-modal" class="layer layer-modal layer-top" role="alertdialog" aria-modal="true" aria-labelledby="confirm-title" aria-hidden="true">
  <div class="layer-backdrop" data-action="confirm-cancel"></div>
  <div class="modal-panel max-w-md p-6 sm:p-7">
    <span class="feature-icon"><i data-lucide="circle-alert" class="h-5 w-5"></i></span>
    <h3 id="confirm-title" class="mt-5 text-lg font-semibold"></h3>
    <p id="confirm-message" class="mt-2 text-sm leading-relaxed text-muted"></p>
    <div class="mt-7 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
      <button type="button" data-action="confirm-cancel" class="btn-outline">Batal</button>
      <button type="button" id="confirm-ok" data-action="confirm-ok" class="btn-danger">Ya, Lanjutkan</button>
    </div>
  </div>
</div>
