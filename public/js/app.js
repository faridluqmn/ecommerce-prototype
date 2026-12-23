/* =========================================================
   Ruang Seduh — app.js
   State localStorage, render semua section, featured switcher,
   search/filter/sort, modal detail, cart drawer, checkout,
   admin CRUD, login demo, toast notification.
   ========================================================= */
(function () {
  'use strict';

  /* ---------------- Konstanta & util ---------------- */
  const KEYS = {
    products: 'ruangseduh_products',
    seedVersion: 'ruangseduh_seed_v',
    cart: 'ruangseduh_cart',
    orders: 'ruangseduh_orders',
    users: 'ruangseduh_users',
    session: 'ruangseduh_admin_session',
    userSession: 'ruangseduh_user_session'
  };
  const PAGE = document.body ? (document.body.dataset.page || 'home') : 'home';
  const IS_MARKET = PAGE === 'market';
  const ADMIN = { username: 'admin', password: 'admin123' };

  const idr = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 });
  const rupiah = (n) => idr.format(Number(n) || 0);
  const dateFmt = new Intl.DateTimeFormat('id-ID', { dateStyle: 'long', timeStyle: 'short' });

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const ESC_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;', '`': '&#96;' };
  function esc(value) {
    return String(value ?? '').replace(/[&<>"'`]/g, (c) => ESC_MAP[c]);
  }
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const truncate = (s, n) => { s = String(s || ''); return s.length > n ? s.slice(0, n - 1) + '…' : s; };
  const pad2 = (n) => String(n).padStart(2, '0');

  function icons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons({ attrs: { 'stroke-width': 1.75 } });
    }
  }

  /* ---------------- Storage ---------------- */
  const store = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); return true; }
      catch (e) { toast('Gagal menyimpan data ke localStorage.', 'error'); return false; }
    }
  };
  let memorySession = false;
  let memoryUser = null;
  const adminSession = {
    active() {
      try { return sessionStorage.getItem(KEYS.session) === 'active'; } catch (e) { return memorySession; }
    },
    set(on) {
      memorySession = on;
      try { on ? sessionStorage.setItem(KEYS.session, 'active') : sessionStorage.removeItem(KEYS.session); } catch (e) { /* abaikan */ }
    }
  };
  const userSession = {
    get() {
      try { const raw = sessionStorage.getItem(KEYS.userSession); return raw ? JSON.parse(raw) : memoryUser; }
      catch (e) { return memoryUser; }
    },
    set(user) {
      memoryUser = user || null;
      try { user ? sessionStorage.setItem(KEYS.userSession, JSON.stringify(user)) : sessionStorage.removeItem(KEYS.userSession); }
      catch (e) { /* abaikan */ }
    }
  };

  /* ---------------- State ---------------- */
  const state = {
    products: [],
    cart: [],
    orders: [],
    view: IS_MARKET ? 'market' : 'home',
    filter: { q: '', cat: 'Semua', sort: 'default' },
    featuredIndex: 0,
    bannerIndex: 0,
    modal: { productId: null, qty: 1 },
    checkout: { courier: null, payment: null, lastOrder: null },
    admin: { tab: 'produk', editingId: null, authTab: 'login' }
  };
  let confirmResolver = null;

  function normalizeProduct(p) {
    const specs = {};
    if (p && p.specs && typeof p.specs === 'object' && !Array.isArray(p.specs)) {
      Object.entries(p.specs).slice(0, 4).forEach(([k, v]) => { if (k && v) specs[String(k)] = String(v); });
    }
    return {
      id: String(p.id),
      name: String(p.name || 'Produk Tanpa Nama'),
      category: CATEGORIES.includes(p.category) ? p.category : CATEGORIES[0],
      price: Math.max(0, Math.round(Number(p.price) || 0)),
      stock: Math.max(0, Math.floor(Number(p.stock) || 0)),
      description: String(p.description || ''),
      image: String(p.image || ''),
      specs
    };
  }

  function cartKey() {
    if (adminSession.active()) return `${KEYS.cart}_admin`;
    const u = userSession.get();
    if (u && u.email) return `${KEYS.cart}_user_${String(u.email).toLowerCase()}`;
    return `${KEYS.cart}_guest`;
  }

  function loadCartFromStorage() {
    const cart = store.get(cartKey(), []);
    state.cart = Array.isArray(cart)
      ? cart.filter((i) => i && i.id).map((i) => ({ id: String(i.id), qty: Math.max(1, Math.floor(Number(i.qty) || 1)) }))
      : [];
    syncCart(false);
  }

  function loadState() {
    const saved = store.get(KEYS.products, null);
    const savedVer = store.get(KEYS.seedVersion, null);
    if (Array.isArray(saved) && savedVer === SEED_VERSION) {
      state.products = saved.filter((p) => p && p.id).map(normalizeProduct);
    } else {
      state.products = clone(SEED_PRODUCTS).map(normalizeProduct);
      saveProducts();
      store.set(KEYS.seedVersion, SEED_VERSION);
    }
    loadCartFromStorage();
    const orders = store.get(KEYS.orders, []);
    state.orders = Array.isArray(orders) ? orders : [];
  }
  const saveProducts = () => store.set(KEYS.products, state.products);
  const saveCart = () => store.set(cartKey(), state.cart);
  const saveOrders = () => store.set(KEYS.orders, state.orders);
  const findProduct = (id) => state.products.find((p) => p.id === id) || null;

  /* ---------------- Gambar & fallback ---------------- */
  function placeholderSVG(name, category, theme) {
    const dark = theme === 'dark';
    const bg = dark ? '#241C17' : '#EAE6DF';
    const fg = dark ? '#E9DFD3' : '#5B524A';
    const sub = dark ? '#A08F80' : '#8E857C';
    const frame = dark ? 'rgba(233,223,211,0.18)' : 'rgba(91,82,74,0.18)';
    const n = esc(truncate(name || 'Ruang Seduh', 26));
    const c = esc(String(category || 'Produk').toUpperCase());
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">` +
      `<rect width="600" height="600" fill="${bg}"/>` +
      `<rect x="24" y="24" width="552" height="552" rx="22" fill="none" stroke="${frame}" stroke-width="2"/>` +
      `<g fill="none" stroke="${fg}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" transform="translate(215 150)">` +
      `<path d="M58 20c-10 12 10 22 0 36M88 20c-10 12 10 22 0 36M118 20c-10 12 10 22 0 36"/>` +
      `<path d="M20 80h130v62a55 55 0 0 1-55 55h-20a55 55 0 0 1-55-55z"/>` +
      `<path d="M150 100h14a26 26 0 0 1 0 52h-16"/>` +
      `<path d="M0 222h175"/></g>` +
      `<text x="300" y="450" text-anchor="middle" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="30" font-weight="700" fill="${fg}">${n}</text>` +
      `<text x="300" y="492" text-anchor="middle" font-family="JetBrains Mono, Courier New, monospace" font-size="17" letter-spacing="4" fill="${sub}">${c}</text>` +
      `</svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  function imgFallback(img) {
    img.onerror = null;
    img.src = placeholderSVG(img.dataset.name, img.dataset.cat, img.dataset.theme);
  }

  function imgHTML(p, opts = {}) {
    const theme = opts.theme || 'light';
    const src = p.image && p.image.trim() ? p.image.trim() : placeholderSVG(p.name, p.category, theme);
    return `<img src="${esc(src)}" alt="${esc(opts.alt || p.name)}" loading="${opts.eager ? 'eager' : 'lazy'}" ` +
      `class="${opts.cls || ''}" data-name="${esc(p.name)}" data-cat="${esc(p.category)}" data-theme="${theme}" ` +
      `onerror="RuangSeduh.imgFallback(this)">`;
  }

  function stockInfo(stock) {
    if (stock <= 0) return { level: 'out', label: 'Habis' };
    if (stock <= 3) return { level: 'low', label: `Sisa ${stock}` };
    return { level: 'ok', label: 'Tersedia' };
  }
  const stockPill = (p, dark) => {
    const s = stockInfo(p.stock);
    return `<span class="stock-pill${dark ? ' on-dark' : ''}" data-level="${s.level}">${s.label}</span>`;
  };

  /* ---------------- Toast ---------------- */
  function toast(message, type = 'success') {
    const root = $('#toast-root');
    if (!root) return;
    const icon = { success: 'check', error: 'circle-alert', info: 'info' }[type] || 'info';
    const el = document.createElement('div');
    el.className = `toast toast-${type}`;
    el.setAttribute('role', type === 'error' ? 'alert' : 'status');
    el.innerHTML = `<span class="toast-icon"><i data-lucide="${icon}" class="h-3.5 w-3.5"></i></span><span>${esc(message)}</span>`;
    root.appendChild(el);
    while (root.children.length > 4) root.firstElementChild.remove();
    icons();
    requestAnimationFrame(() => el.classList.add('show'));
    setTimeout(() => {
      el.classList.remove('show');
      setTimeout(() => el.remove(), 320);
    }, 2800);
  }

  /* ---------------- Layer (modal & drawer) ---------------- */
  let pushedLayerCount = 0;
  function openLayer(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const wasOpen = el.classList.contains('is-open');
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    updateScrollLock();
    if (!wasOpen) {
      try { window.history.pushState({ rsLayer: id }, ''); pushedLayerCount += 1; } catch (e) { /* abaikan */ }
    }
    setTimeout(() => {
      const focusable = el.querySelector('[data-autofocus], .modal-panel button, .drawer-panel button, input, select, textarea');
      if (focusable) focusable.focus({ preventScroll: true });
    }, 60);
  }
  function closeLayer(id, fromPopstate) {
    const el = document.getElementById(id);
    if (!el || !el.classList.contains('is-open')) return;
    el.classList.remove('is-open');
    el.setAttribute('aria-hidden', 'true');
    if (!fromPopstate && pushedLayerCount > 0) {
      pushedLayerCount -= 1;
      try {
        if (window.history.state && window.history.state.rsLayer) window.history.back();
      } catch (e) { /* abaikan */ }
    }
    if (id === 'confirm-modal' && confirmResolver) { confirmResolver(false); confirmResolver = null; }
    if (id === 'product-modal') state.modal.productId = null;
    if (id === 'admin-product-modal') state.admin.editingId = null;
    updateScrollLock();
  }
  function closeAllLayers() { $$('.layer.is-open').forEach((l) => closeLayer(l.id)); }
  function updateScrollLock() {
    document.documentElement.classList.toggle('scroll-locked', !!$('.layer.is-open'));
  }

  function confirmDialog({ title, message, okLabel = 'Ya, Lanjutkan' }) {
    $('#confirm-title').textContent = title;
    $('#confirm-message').textContent = message;
    $('#confirm-ok').textContent = okLabel;
    if (confirmResolver) confirmResolver(false);
    openLayer('confirm-modal');
    setTimeout(() => $('#confirm-ok').focus({ preventScroll: true }), 70);
    return new Promise((resolve) => { confirmResolver = resolve; });
  }

  /* ---------------- Navigasi & view ---------------- */
  const baseView = () => (IS_MARKET ? 'market' : 'home');

  function updateFooterVisibility() {
    const isAdminView = state.view === 'admin';
    const onAuthScreen = isAdminView && !adminSession.active() && !userSession.get();
    const onUserProfile = isAdminView && !adminSession.active() && !!userSession.get();
    const hideFooter = onAuthScreen || onUserProfile;
    const footer = $('#footer');
    if (footer) footer.classList.toggle('hidden', hideFooter);
    const nav = $('#navbar');
    if (nav) nav.classList.toggle('hidden', onAuthScreen);
    const subnav = $('#market-subnav');
    if (subnav && subnav.parentElement) {
      subnav.parentElement.classList.toggle('hidden', isAdminView || state.view === 'checkout');
    }
    const adminMain = $('#view-admin');
    if (adminMain) {
      adminMain.classList.toggle('pt-24', !onAuthScreen && !IS_MARKET);
      adminMain.classList.toggle('lg:pt-28', !onAuthScreen && !IS_MARKET);
      adminMain.classList.toggle('pt-10', !onAuthScreen && IS_MARKET);
      adminMain.classList.toggle('lg:pt-14', !onAuthScreen && IS_MARKET);
      adminMain.classList.toggle('pb-20', !onAuthScreen);
      adminMain.classList.toggle('flex', onAuthScreen);
      adminMain.classList.toggle('items-center', onAuthScreen);
      adminMain.classList.toggle('justify-center', onAuthScreen);
      adminMain.classList.toggle('py-8', onAuthScreen);
    }
  }

  function showView(view) {
    state.view = view;
    const baseEl = $('#view-' + baseView());
    if (baseEl) baseEl.classList.toggle('hidden', view !== baseView());
    const coEl = $('#view-checkout');
    if (coEl) coEl.classList.toggle('hidden', view !== 'checkout');
    const adEl = $('#view-admin');
    if (adEl) adEl.classList.toggle('hidden', view !== 'admin');
    if (view === 'checkout') renderCheckout();
    if (view === 'admin') renderAdmin();
    updateFooterVisibility();
    window.scrollTo({ top: 0, behavior: 'auto' });
    updateNav();
  }

  function goSection(id, focusSearch) {
    closeAllLayers();
    if (state.view !== baseView()) showView(baseView());
    const target = document.getElementById(id);
    if (!target) return;
    requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (focusSearch) {
        setTimeout(() => {
          const input = $('#market-search-input') || $('#search-input');
          if (input) input.focus({ preventScroll: true });
        }, 550);
      }
    });
  }

  function updateNav() {
    const nav = $('#navbar');
    if (!nav) return;
    if (IS_MARKET) { nav.classList.add('is-solid'); return; }
    let solid = true;
    if (state.view === 'home') {
      const hero = $('#beranda');
      solid = !hero || window.scrollY > hero.offsetHeight - nav.offsetHeight - 8;
    }
    nav.classList.toggle('is-solid', solid);
  }

  const marketUrl = (id) => (id ? `/toko?produk=${encodeURIComponent(id)}` : '/toko');

  /* ---------------- Hero spotlight ---------------- */
  function renderHeroSpotlight() {
    const root = $('#hero-spotlight');
    if (!root) return;
    const p = findProduct(FEATURED_CONFIG.heroProductId) || state.products[0];
    if (!p) { root.innerHTML = ''; return; }
    const rows = Object.entries(p.specs).slice(0, 3);
    if (rows.length < 3) rows.push(['Kategori', p.category]);
    const href = marketUrl(p.id);
    root.innerHTML = `
      <article class="glass-dark flex gap-3 overflow-hidden rounded-2xl p-3 sm:gap-4">
        <a href="${href}" class="aspect-square w-24 shrink-0 overflow-hidden rounded-xl bg-white sm:w-40" aria-label="Lihat ${esc(p.name)} di toko">
          ${imgHTML(p, { theme: 'dark', cls: 'h-full w-full object-cover', eager: true })}
        </a>
        <div class="flex min-w-0 flex-1 flex-col py-1 pr-1">
          <div class="flex items-start justify-between gap-2">
            <div class="min-w-0">
              <p class="eyebrow text-[10px] text-white/50">Sorotan · ${esc(p.category)}</p>
              <h3 class="mt-1 font-mono text-sm font-medium uppercase leading-snug tracking-[0.06em] sm:text-base">${esc(p.name)}</h3>
            </div>
            <a href="${href}" class="btn-circle-white sm" aria-label="Buka ${esc(p.name)} di toko">
              <i data-lucide="arrow-up-right" class="h-3.5 w-3.5"></i>
            </a>
          </div>
          <p class="eyebrow mt-auto pt-3 text-[10px] text-white/70">Fitur Utama</p>
          <dl class="mt-1.5 divide-y divide-white/10 text-[11px]">
            ${rows.map(([k, v]) => `
              <div class="flex items-center justify-between gap-3 py-1.5">
                <dt class="font-mono text-white/50">${esc(k)}</dt>
                <dd class="truncate text-right text-white">${esc(v)}</dd>
              </div>`).join('')}
          </dl>
        </div>
      </article>`;
  }

  /* ---------------- Home preview (halaman /) ---------------- */
  function renderHomePreview() {
    const badge = $('#home-total-badge');
    if (badge) badge.textContent = `(${state.products.length})`;
    const grid = $('#home-preview-grid');
    if (!grid) return;
    const picks = (FEATURED_CONFIG.homePreviewIds || [])
      .map((id) => findProduct(id))
      .filter(Boolean);
    const list = picks.length ? picks : state.products.slice(0, 4);
    grid.innerHTML = list.slice(0, 4).map(productCardHTML).join('');
  }

  /* ---------------- Marketplace (/toko) ---------------- */
  const SUBNAV_ITEMS = [
    { key: 'Semua', label: 'Semua' },
    { key: 'ready', label: 'Siap Kirim ⚡', accent: true },
    { key: 'Alat Seduh', label: 'Alat Seduh' },
    { key: 'Grinder', label: 'Grinder' },
    { key: 'Aksesori Seduh', label: 'Aksesori Seduh' },
    { key: 'Biji Kopi', label: 'Biji Kopi' },
    { key: 'low', label: 'Stok Menipis' },
    { key: 'under200', label: 'Di Bawah 200rb' }
  ];

  function renderMarketSubnav() {
    const root = $('#market-subnav');
    if (!root) return;
    root.innerHTML = SUBNAV_ITEMS.map((item) => {
      const active = state.filter.cat === item.key;
      return `<button type="button" role="tab" aria-selected="${active}" data-action="filter-cat" data-cat="${esc(item.key)}" ` +
        `class="market-sublink${active ? ' is-active' : ''}${item.accent ? ' is-accent' : ''}">${esc(item.label)}</button>`;
    }).join('');
  }

  function renderMarketBanner() {
    const root = $('#market-banner');
    if (!root || typeof MARKET_BANNERS === 'undefined' || !MARKET_BANNERS.length) return;
    const idx = ((state.bannerIndex % MARKET_BANNERS.length) + MARKET_BANNERS.length) % MARKET_BANNERS.length;
    state.bannerIndex = idx;

    let track = $('#market-banner-track');
    if (!track) {
      root.innerHTML = `
        <div id="market-banner-track" class="flex transition-transform duration-700 ease-out">
          ${MARKET_BANNERS.map((b) => {
            const isStudio = String(b.image || '').startsWith('/images/');
            return `
              <div class="relative grid min-h-[170px] w-full shrink-0 items-center gap-4 overflow-hidden p-4 pb-11 sm:min-h-[320px] sm:gap-6 sm:p-10 sm:pb-10 lg:grid-cols-[1.15fr_1fr] lg:p-12">
                <img src="${esc(b.image)}" alt="" aria-hidden="true" class="pointer-events-none absolute inset-0 h-full w-full object-cover object-right sm:hidden" onerror="this.remove()">
                <div class="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F4F4F2] via-[#F4F4F2]/88 to-[#F4F4F2]/25 sm:hidden" aria-hidden="true"></div>
                <div class="relative z-10 max-w-xl">
                  <p class="eyebrow text-[10px] text-muted sm:text-[11px]">${esc(b.eyebrow)}</p>
                  <h2 class="mt-1.5 text-xl font-extrabold uppercase leading-tight tracking-tight text-ink sm:mt-3 sm:text-5xl">${esc(b.title)}</h2>
                  <p class="mt-1.5 line-clamp-2 max-w-[230px] text-xs leading-relaxed text-ink/75 sm:mt-3 sm:line-clamp-none sm:max-w-md sm:text-base sm:text-muted">${esc(b.subtitle)}</p>
                  <button type="button" data-action="apply-preset" data-cat="${esc(b.preset.cat)}" data-sort="${esc(b.preset.sort)}" class="btn-dark mt-3.5 h-9 rounded-md px-4 text-xs sm:mt-6 sm:h-[44px] sm:px-6 sm:text-[13px]">${esc(b.cta)}</button>
                </div>
                <div class="relative hidden overflow-hidden rounded-xl sm:flex sm:h-[240px] sm:items-center sm:justify-center lg:h-[280px] ${isStudio ? 'bg-surface' : 'bg-white'}">
                  <img src="${esc(b.image)}" alt="${esc(b.title)}" class="h-full w-full ${isStudio ? 'object-contain' : 'object-cover rounded-xl'}" onerror="this.remove()">
                </div>
              </div>`;
          }).join('')}
        </div>
        <div class="absolute bottom-2.5 right-3 flex items-center gap-1 sm:bottom-4 sm:right-4 sm:gap-1.5">
          <button type="button" data-action="banner-prev" class="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm transition hover:bg-ink hover:text-white sm:h-8 sm:w-8" aria-label="Slide sebelumnya"><i data-lucide="chevron-left" class="h-3.5 w-3.5 sm:h-4 sm:w-4"></i></button>
          <button type="button" data-action="banner-next" class="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm transition hover:bg-ink hover:text-white sm:h-8 sm:w-8" aria-label="Slide berikutnya"><i data-lucide="chevron-right" class="h-3.5 w-3.5 sm:h-4 sm:w-4"></i></button>
        </div>`;
      track = $('#market-banner-track');
    }
    track.style.transform = `translateX(-${idx * 100}%)`;
  }

  let bannerTimer = null;
  let bannerPaused = false;
  function startBannerAutoSlide() {
    stopBannerAutoSlide();
    if (!IS_MARKET || typeof MARKET_BANNERS === 'undefined' || MARKET_BANNERS.length < 2) return;
    bannerTimer = setInterval(() => {
      if (bannerPaused || state.view !== 'market') return;
      state.bannerIndex = (state.bannerIndex + 1) % MARKET_BANNERS.length;
      renderMarketBanner();
      icons();
    }, 3000);
  }
  function stopBannerAutoSlide() {
    if (bannerTimer) { clearInterval(bannerTimer); bannerTimer = null; }
  }

  function renderMarketQuickGrid() {
    const root = $('#market-quick-grid');
    if (!root || typeof MARKET_QUICK_CARDS === 'undefined') return;
    root.innerHTML = MARKET_QUICK_CARDS.map((card) => {
      const active = state.filter.cat === card.preset.cat && state.filter.sort === card.preset.sort;
      if (card.accent) {
        return `
          <button type="button" data-action="apply-preset" data-cat="${esc(card.preset.cat)}" data-sort="${esc(card.preset.sort)}" class="quick-card-wrap text-left">
            <span class="quick-card justify-center${active ? ' is-active' : ''}">
              <span class="text-xl font-extrabold uppercase tracking-tight text-[#A23B2A] sm:text-2xl">TERBATAS</span>
            </span>
            <span class="mt-2 block text-center text-xs font-medium text-ink">${esc(card.sub)}</span>
          </button>`;
      }
      return `
        <button type="button" data-action="apply-preset" data-cat="${esc(card.preset.cat)}" data-sort="${esc(card.preset.sort)}" class="quick-card-wrap text-left">
          <span class="quick-card${active ? ' is-active' : ''}">
            <span class="min-w-0 px-2.5 text-[11px] font-extrabold uppercase leading-tight tracking-tight text-ink sm:px-3 sm:text-[15px]">${esc(card.label)}</span>
            <span class="quick-card-thumb">
              <img src="${esc(card.image)}" alt="${esc(card.label)}" class="h-full w-full object-cover" loading="lazy" onerror="this.remove()">
            </span>
          </span>
          <span class="mt-2 block text-center text-xs font-medium text-ink">${esc(card.sub)}</span>
        </button>`;
    }).join('');
  }

  /* ---------------- Katalog ---------------- */
  function matchCategory(p, key) {
    if (key === 'Semua') return true;
    if (key === 'ready') return p.stock > 3;
    if (key === 'low') return p.stock > 0 && p.stock <= 3;
    if (key === 'under200') return p.price < 200000;
    return p.category === key;
  }

  function filteredProducts() {
    const q = state.filter.q.trim().toLowerCase();
    let list = state.products.filter((p) => {
      const catOk = matchCategory(p, state.filter.cat);
      const qOk = !q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
    if (state.filter.sort === 'name-asc') list = list.slice().sort((a, b) => a.name.localeCompare(b.name, 'id'));
    if (state.filter.sort === 'name-desc') list = list.slice().sort((a, b) => b.name.localeCompare(a.name, 'id'));
    if (state.filter.sort === 'asc') list = list.slice().sort((a, b) => a.price - b.price);
    if (state.filter.sort === 'desc') list = list.slice().sort((a, b) => b.price - a.price);
    return list;
  }

  function renderCategoryPills() {
    const root = $('#category-filters');
    if (!root) return;
    const cats = ['Semua', ...CATEGORIES, 'ready', 'low', 'under200'];
    const labels = { ready: 'Siap Kirim', low: 'Stok Menipis', under200: '< Rp 200rb' };
    root.innerHTML = cats.map((c) => {
      const count = state.products.filter((p) => matchCategory(p, c)).length;
      const active = state.filter.cat === c;
      return `<button type="button" data-action="filter-cat" data-cat="${esc(c)}" class="filter-pill${active ? ' is-active' : ''}" aria-pressed="${active}">${esc(labels[c] || c)} <span class="count">${count}</span></button>`;
    }).join('');
  }

  function productCardHTML(p) {
    const out = p.stock <= 0;
    return `
      <article class="product-card fade-in" data-action="open-product" data-id="${esc(p.id)}" tabindex="0" role="button" aria-label="Lihat detail ${esc(p.name)}">
        <div>
          <div class="flex items-start justify-between gap-2">
            <div class="flex min-w-0 flex-wrap gap-1.5">
              <span class="chip">${esc(p.category)}</span>
              ${stockPill(p)}
            </div>
            <button type="button" class="quick-add" data-action="add" data-id="${esc(p.id)}" ${out ? 'disabled' : ''}
              aria-label="${out ? 'Stok habis' : 'Tambah ' + esc(p.name) + ' ke keranjang'}" title="${out ? 'Stok habis' : 'Tambah ke keranjang'}">
              <i data-lucide="plus" class="h-4 w-4"></i>
            </button>
          </div>
          <div class="card-media my-4 overflow-hidden rounded-xl bg-white">
            ${imgHTML(p, { cls: 'aspect-square w-full rounded-xl object-cover' })}
          </div>
        </div>
        <div class="flex flex-col items-start gap-1 sm:flex-row sm:items-end sm:justify-between sm:gap-3">
          <h3 class="font-mono text-[11px] font-semibold uppercase leading-snug tracking-[0.05em] sm:text-[12px] sm:tracking-[0.06em]">${esc(p.name)}</h3>
          <p class="shrink-0 text-sm font-semibold">${rupiah(p.price)}</p>
        </div>
      </article>`;
  }

  const SORT_OPTIONS = [
    { value: 'default', label: 'Urutkan: Default' },
    { value: 'name-asc', label: 'Nama: A – Z' },
    { value: 'name-desc', label: 'Nama: Z – A' },
    { value: 'asc', label: 'Harga: Termurah' },
    { value: 'desc', label: 'Harga: Termahal' }
  ];

  function renderSortDropdown() {
    const labelEl = $('#sort-label');
    const opt = SORT_OPTIONS.find((o) => o.value === state.filter.sort) || SORT_OPTIONS[0];
    if (labelEl) labelEl.textContent = opt.label;
    const dd = $('#sort-dropdown');
    if (!dd) return;
    dd.innerHTML = SORT_OPTIONS.map((o) => {
      const active = o.value === state.filter.sort;
      return `<button type="button" role="option" aria-selected="${active}" data-action="sort-pick" data-sort="${esc(o.value)}" class="sort-opt${active ? ' is-active' : ''}">
        <span>${esc(o.label.replace('Urutkan: ', ''))}</span>
        ${active ? '<i data-lucide="check" class="h-3.5 w-3.5"></i>' : ''}
      </button>`;
    }).join('');
  }

  function toggleSortDropdown(force) {
    const dd = $('#sort-dropdown');
    const btn = $('#sort-trigger');
    if (!dd) return;
    const open = typeof force === 'boolean' ? force : !dd.classList.contains('is-open');
    if (open) { renderSortDropdown(); icons(); }
    dd.classList.toggle('is-open', open);
    dd.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function renderCatalog() {
    renderMarketSubnav();
    renderMarketQuickGrid();
    renderCategoryPills();
    renderSortDropdown();
    const grid = $('#product-grid');
    if (!grid) return;
    const list = filteredProducts();
    const countEl = $('#catalog-count');
    if (countEl) countEl.textContent = `Menampilkan ${list.length} dari ${state.products.length} produk`;
    const emptyEl = $('#catalog-empty');
    if (emptyEl) emptyEl.classList.toggle('hidden', list.length > 0);
    grid.innerHTML = list.map(productCardHTML).join('');
    icons();
  }

  function resetFilter() {
    state.filter = { q: '', cat: 'Semua', sort: 'default' };
    ['#search-input', '#market-search-input', '#market-search-mobile'].forEach((s) => {
      const el = $(s); if (el) el.value = '';
    });
    const sortEl = $('#sort-select'); if (sortEl) sortEl.value = 'default';
    renderCatalog();
    toast('Filter katalog direset.', 'info');
  }

  /* ---------------- Featured switcher ---------------- */
  function featuredItems() {
    return FEATURED_CONFIG.switcher
      .map((f) => ({ ...f, product: findProduct(f.productId) }))
      .filter((f) => f.product);
  }

  function renderFeatured() {
    const panel = $('#featured-panel');
    const tabs = $('#featured-tabs');
    const bg = $('#featured-bg');
    if (!panel || !tabs || !bg) return;
    const items = featuredItems();
    if (!items.length) {
      tabs.innerHTML = '';
      bg.innerHTML = '';
      $('#featured-title').innerHTML = 'Segera Hadir.';
      $('#featured-desc').textContent = 'Produk unggulan akan tampil di sini.';
      panel.innerHTML = '<p class="text-sm text-white/70">Belum ada produk unggulan yang tersedia.</p>';
      return;
    }
    if (state.featuredIndex >= items.length) state.featuredIndex = 0;
    const idx = state.featuredIndex;
    const cur = items[idx];
    const p = cur.product;

    const bgKey = items.map((i) => i.productId).join('|');
    if (bg.dataset.key !== bgKey) {
      bg.innerHTML = items.map((f, i) => `<img src="${esc(f.background)}" alt="" class="featured-bg-img" data-i="${i}" onerror="this.remove()">`).join('');
      bg.dataset.key = bgKey;
    }
    $$('.featured-bg-img', bg).forEach((img) => img.classList.toggle('is-active', Number(img.dataset.i) === idx));

    $('#featured-title').innerHTML = cur.title.map(esc).join('<br>');
    $('#featured-desc').textContent = cur.description;

    tabs.innerHTML = items.map((f, i) =>
      `<button type="button" role="tab" class="feat-tab" data-action="featured-tab" data-index="${i}" aria-selected="${i === idx}">${esc(f.label)}</button>`
    ).join('');

    const specs = Object.entries(p.specs).slice(0, 2);
    while (specs.length < 2) specs.push(['Info', '—']);
    const cells = [...specs, ['Status Stok', stockInfo(p.stock).label + (p.stock > 0 ? ` · ${p.stock} unit` : '')], ['Kategori', p.category]];
    const out = p.stock <= 0;

    panel.innerHTML = `
      <div class="fade-in">
        <div class="flex items-start justify-between gap-4">
          <div class="min-w-0">
            <p class="eyebrow text-[10px] text-white/50">${pad2(idx + 1)} / ${pad2(items.length)}</p>
            <h3 class="mt-2 font-mono text-lg font-medium uppercase leading-snug tracking-[0.05em] sm:text-xl">${esc(p.name)}</h3>
          </div>
          <p class="shrink-0 text-lg font-semibold sm:text-xl">${rupiah(p.price)}</p>
        </div>
        <p class="mt-3 line-clamp-3 text-sm leading-relaxed text-white/75">${esc(p.description)}</p>
        <p class="eyebrow mt-6 text-white/70">Spesifikasi</p>
        <dl class="mt-2 grid grid-cols-1 gap-x-6 sm:grid-cols-2">
          ${cells.map(([k, v]) => `
            <div class="flex items-center justify-between gap-3 border-b border-white/15 py-2.5 text-xs">
              <dt class="font-mono uppercase tracking-[0.06em] text-white/50">${esc(k)}</dt>
              <dd class="text-right text-white">${esc(v)}</dd>
            </div>`).join('')}
        </dl>
        <div class="mt-6 flex flex-wrap items-center justify-between gap-3">
          <a href="${marketUrl(p.id)}" class="btn-pill-white">LIHAT DETAIL</a>
          <div class="flex gap-2">
            <button type="button" class="btn-circle-ghost" data-action="featured-prev" aria-label="Produk sebelumnya"><i data-lucide="chevron-left" class="h-4 w-4"></i></button>
            <button type="button" class="btn-circle-white" data-action="featured-next" aria-label="Produk berikutnya"><i data-lucide="chevron-right" class="h-4 w-4"></i></button>
          </div>
        </div>
      </div>`;
    icons();
  }

  function shiftFeatured(delta) {
    const n = featuredItems().length;
    if (!n) return;
    state.featuredIndex = (state.featuredIndex + delta + n) % n;
    renderFeatured();
  }

  /* ---------------- Footer card ---------------- */
  function renderFooterCard() {
    const root = $('#footer-card');
    if (!root) return;
    if (IS_MARKET) { root.innerHTML = ''; root.classList.add('hidden'); return; }
    root.classList.remove('hidden');
    const p = findProduct(FEATURED_CONFIG.footerProductId) || state.products[0];
    if (!p) { root.innerHTML = ''; return; }
    root.innerHTML = `
      <article class="flex gap-4 rounded-2xl border border-white/10 bg-[#161616] p-3">
        <div class="aspect-square w-24 shrink-0 overflow-hidden rounded-xl bg-white sm:w-28">
          ${imgHTML(p, { theme: 'dark', cls: 'h-full w-full object-cover' })}
        </div>
        <div class="flex min-w-0 flex-1 flex-col">
          <div class="flex items-start justify-between gap-2">
            <h4 class="font-mono text-sm font-medium uppercase leading-snug tracking-[0.05em] text-white">${esc(p.name)}</h4>
            ${IS_MARKET
              ? `<button type="button" data-action="open-product" data-id="${esc(p.id)}" class="btn-circle-white sm" aria-label="Buka detail ${esc(p.name)}"><i data-lucide="arrow-up-right" class="h-3.5 w-3.5"></i></button>`
              : `<a href="${marketUrl(p.id)}" class="btn-circle-white sm" aria-label="Buka ${esc(p.name)} di toko"><i data-lucide="arrow-up-right" class="h-3.5 w-3.5"></i></a>`}
          </div>
          <p class="mt-1 line-clamp-2 text-xs leading-relaxed text-[#A1A1AA]">${esc(p.description)}</p>
          <div class="mt-auto flex items-center justify-between gap-2 pt-2">
            ${stockPill(p, true)}
            <p class="text-sm font-semibold text-white">${rupiah(p.price)}</p>
          </div>
        </div>
      </article>`;
  }

  /* ---------------- Cart ---------------- */
  const cartQty = (id) => { const it = state.cart.find((i) => i.id === id); return it ? it.qty : 0; };
  const cartCount = () => state.cart.reduce((s, i) => s + i.qty, 0);
  function cartLines() {
    return state.cart.map((i) => {
      const p = findProduct(i.id);
      return p ? { product: p, qty: i.qty, subtotal: p.price * i.qty } : null;
    }).filter(Boolean);
  }
  const cartSubtotal = () => cartLines().reduce((s, l) => s + l.subtotal, 0);

  function syncCart(notify) {
    let changed = false;
    const next = [];
    state.cart.forEach((item) => {
      const p = findProduct(item.id);
      if (!p || p.stock <= 0) { changed = true; return; }
      if (item.qty > p.stock) { changed = true; next.push({ id: item.id, qty: p.stock }); return; }
      next.push(item);
    });
    state.cart = next;
    if (changed) {
      saveCart();
      if (notify) toast('Keranjang disesuaikan dengan stok terbaru.', 'info');
    }
  }

  function addToCart(id, qty = 1) {
    const p = findProduct(id);
    if (!p) { toast('Produk tidak ditemukan.', 'error'); return false; }
    if (p.stock <= 0) { toast(`${p.name} sedang habis.`, 'error'); return false; }
    const current = cartQty(id);
    if (current + qty > p.stock) {
      toast(`Batas stok tercapai — maksimal ${p.stock} unit untuk ${p.name}.`, 'error');
      return false;
    }
    const item = state.cart.find((i) => i.id === id);
    if (item) item.qty += qty; else state.cart.push({ id, qty });
    saveCart();
    refreshCartUI(true);
    toast(`${qty}× ${p.name} ditambahkan ke keranjang.`);
    return true;
  }

  function changeCartQty(id, delta) {
    const item = state.cart.find((i) => i.id === id);
    const p = findProduct(id);
    if (!item || !p) return;
    const next = item.qty + delta;
    if (next < 1) { removeFromCart(id); return; }
    if (next > p.stock) { toast(`Batas stok tercapai — stok ${p.name} tersisa ${p.stock}.`, 'error'); return; }
    item.qty = next;
    saveCart();
    refreshCartUI(false);
  }

  function removeFromCart(id) {
    const p = findProduct(id);
    state.cart = state.cart.filter((i) => i.id !== id);
    saveCart();
    refreshCartUI(false);
    toast(`${p ? p.name : 'Item'} dihapus dari keranjang.`, 'info');
  }

  function refreshCartUI(bump) {
    renderCart();
    if (state.modal.productId && $('#product-modal').classList.contains('is-open')) renderProductModal();
    if (state.view === 'checkout' && !state.checkout.lastOrder) {
      if (!state.cart.length) renderCheckout(); else renderCheckoutSummary();
    }
    if (bump) {
      const badge = $('#cart-badge');
      badge.classList.remove('bump');
      void badge.offsetWidth;
      badge.classList.add('bump');
    }
  }

  function renderCart() {
    const count = cartCount();
    const badge = $('#cart-badge');
    badge.textContent = count > 99 ? '99+' : String(count);
    badge.classList.toggle('is-empty', count === 0);
    $('#cart-count-label').textContent = count ? `(${count})` : '';
    $('#cart-total-qty').textContent = `${count} item`;
    $('#cart-total').textContent = rupiah(cartSubtotal());
    $('#cart-checkout-btn').disabled = count === 0;
    const clearBtn = $('#cart-clear-btn');
    if (clearBtn) clearBtn.classList.toggle('hidden', count === 0);

    const lines = cartLines();
    const root = $('#cart-items');
    if (!lines.length) {
      root.innerHTML = `
        <div class="flex h-full flex-col items-center justify-center py-16 text-center">
          <span class="feature-icon"><i data-lucide="shopping-bag" class="h-5 w-5"></i></span>
          <h3 class="mt-5 text-base font-semibold">Keranjangmu masih kosong</h3>
          <p class="mt-2 max-w-xs text-sm text-muted">Yuk pilih alat seduh atau biji kopi favoritmu dulu.</p>
          ${IS_MARKET
            ? `<button type="button" data-action="collection" class="btn-dark mt-6">Mulai Belanja</button>`
            : `<a href="${marketUrl()}" class="btn-dark mt-6">Mulai Belanja</a>`}
        </div>`;
      icons();
      return;
    }
    root.innerHTML = `<ul class="divide-y divide-line">${lines.map(({ product: p, qty, subtotal }) => `
      <li class="flex gap-3 py-4">
        <button type="button" data-action="open-product" data-id="${esc(p.id)}" class="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-surface" aria-label="Detail ${esc(p.name)}">
          ${imgHTML(p, { cls: 'h-full w-full object-cover' })}
        </button>
        <div class="flex min-w-0 flex-1 flex-col">
          <div class="flex items-start justify-between gap-2">
            <div class="min-w-0">
              <p class="font-mono text-[11px] font-semibold uppercase leading-snug tracking-[0.05em]">${esc(p.name)}</p>
              <p class="mt-0.5 text-xs text-muted">${rupiah(p.price)} / unit</p>
            </div>
            <button type="button" data-action="cart-remove" data-id="${esc(p.id)}" class="icon-btn danger h-8 w-8 shrink-0" aria-label="Hapus ${esc(p.name)}"><i data-lucide="trash-2" class="h-3.5 w-3.5"></i></button>
          </div>
          <div class="mt-auto flex items-center justify-between gap-2 pt-2">
            <div class="stepper sm">
              <button type="button" data-action="cart-dec" data-id="${esc(p.id)}" aria-label="Kurangi"><i data-lucide="minus" class="h-3.5 w-3.5"></i></button>
              <span class="qty">${qty}</span>
              <button type="button" data-action="cart-inc" data-id="${esc(p.id)}" ${qty >= p.stock ? 'disabled' : ''} aria-label="Tambah"><i data-lucide="plus" class="h-3.5 w-3.5"></i></button>
            </div>
            <p class="text-sm font-semibold">${rupiah(subtotal)}</p>
          </div>
          ${qty >= p.stock ? `<p class="mt-1 text-[11px] text-[#9A5B07]">Maksimal stok tercapai (${p.stock}).</p>` : ''}
        </div>
      </li>`).join('')}</ul>`;
    icons();
  }

  /* ---------------- Modal detail produk ---------------- */
  function openProduct(id) {
    const p = findProduct(id);
    if (!p) { toast('Produk tidak ditemukan.', 'error'); return; }
    closeLayer('cart-drawer');
    state.modal = { productId: id, qty: 1 };
    renderProductModal();
    openLayer('product-modal');
  }

  function renderProductModal() {
    const p = findProduct(state.modal.productId);
    const body = $('#product-modal-body');
    if (!p) { closeLayer('product-modal'); return; }
    const inCart = cartQty(p.id);
    const remaining = Math.max(0, p.stock - inCart);
    state.modal.qty = Math.min(Math.max(1, state.modal.qty), Math.max(1, remaining));
    const qty = state.modal.qty;
    const canAdd = remaining > 0;

    let note, noteCls = 'text-muted';
    if (p.stock <= 0) { note = 'Stok produk ini sedang habis. Silakan cek kembali nanti.'; noteCls = 'text-[#A23B2A]'; }
    else if (!canAdd) { note = `Seluruh stok (${p.stock} unit) sudah ada di keranjangmu.`; noteCls = 'text-[#9A5B07]'; }
    else note = `Bisa ditambah ${remaining} unit lagi${inCart ? ` · ${inCart} sudah di keranjang` : ''}.`;

    const specs = Object.entries(p.specs);
    body.innerHTML = `
      <div class="modal-sticky-bar justify-end">
        <button type="button" data-action="close-layer" class="icon-btn h-9 w-9" aria-label="Tutup detail"><i data-lucide="x" class="h-4 w-4"></i></button>
      </div>
      <button type="button" data-action="close-layer" class="icon-btn absolute right-3 top-3 z-10 hidden shadow-sm md:inline-flex" aria-label="Tutup detail"><i data-lucide="x" class="h-4 w-4"></i></button>
      <div class="grid md:grid-cols-2">
        <div class="bg-surface p-4 sm:p-6">
          <div class="overflow-hidden rounded-2xl bg-white">
            ${imgHTML(p, { cls: 'aspect-square w-full max-h-[300px] md:max-h-none object-cover', eager: true })}
          </div>
        </div>
        <div class="flex flex-col p-5 sm:p-8">
          <div class="flex flex-wrap gap-1.5 pr-10">
            <span class="chip">${esc(p.category)}</span>
            ${stockPill(p)}
          </div>
          <h2 id="pm-title" class="headline mt-5 text-2xl font-semibold sm:text-3xl">${esc(p.name)}</h2>
          <p class="mt-2 text-xl font-semibold">${rupiah(p.price)}</p>
          <p class="mt-4 text-sm leading-relaxed text-muted">${esc(p.description || 'Belum ada deskripsi untuk produk ini.')}</p>
          ${specs.length ? `
            <p class="eyebrow mt-6 text-muted">Spesifikasi</p>
            <dl class="mt-2 divide-y divide-line border-y border-line text-sm">
              ${specs.map(([k, v]) => `<div class="flex justify-between gap-4 py-2.5"><dt class="font-mono text-xs uppercase tracking-[0.06em] text-muted">${esc(k)}</dt><dd class="text-right">${esc(v)}</dd></div>`).join('')}
            </dl>` : ''}
          <div class="mt-6 flex flex-wrap items-center gap-3 md:mt-auto md:pt-6">
            <div class="stepper" aria-label="Jumlah">
              <button type="button" data-action="modal-dec" ${!canAdd || qty <= 1 ? 'disabled' : ''} aria-label="Kurangi jumlah"><i data-lucide="minus" class="h-4 w-4"></i></button>
              <span class="qty">${canAdd ? qty : 0}</span>
              <button type="button" data-action="modal-inc" ${!canAdd || qty >= remaining ? 'disabled' : ''} aria-label="Tambah jumlah"><i data-lucide="plus" class="h-4 w-4"></i></button>
            </div>
            <button type="button" data-action="modal-add" class="btn-dark flex-1" ${canAdd ? '' : 'disabled'}>
              <i data-lucide="shopping-bag" class="h-4 w-4"></i> ${p.stock <= 0 ? 'Stok Habis' : canAdd ? 'Tambah ke Keranjang' : 'Batas Stok Tercapai'}
            </button>
          </div>
          <p class="mt-3 text-xs ${noteCls}">${note}</p>
        </div>
      </div>`;
    icons();
  }

  function guestCartKey() { return `${KEYS.cart}_guest`; }

  function mergeGuestCartIntoActive() {
    const guestItems = store.get(guestCartKey(), []);
    if (!Array.isArray(guestItems) || !guestItems.length) return 0;
    const activeKey = cartKey();
    if (activeKey === guestCartKey()) return 0;

    const current = store.get(activeKey, []);
    const map = new Map();
    if (Array.isArray(current)) {
      current.forEach((i) => {
        if (i && i.id) map.set(String(i.id), Math.max(1, Math.floor(Number(i.qty) || 1)));
      });
    }
    let mergedCount = 0;
    guestItems.forEach((i) => {
      if (!i || !i.id) return;
      const id = String(i.id);
      const p = findProduct(id);
      if (!p || p.stock <= 0) return;
      const addQty = Math.max(1, Math.floor(Number(i.qty) || 1));
      const nextQty = Math.min(p.stock, (map.get(id) || 0) + addQty);
      map.set(id, nextQty);
      mergedCount += addQty;
    });
    const nextCart = Array.from(map.entries()).map(([id, qty]) => ({ id, qty }));
    store.set(activeKey, nextCart);
    store.set(guestCartKey(), []);
    state.cart = nextCart;
    syncCart(false);
    return mergedCount;
  }

  let pendingCheckout = false;

  /* ---------------- Checkout ---------------- */
  function goCheckout() {
    if (!state.cart.length) { toast('Keranjang masih kosong.', 'error'); return; }
    if (!userSession.get() && !adminSession.active()) {
      pendingCheckout = true;
      closeAllLayers();
      toast('Silakan masuk atau daftar akun terlebih dahulu untuk melanjutkan checkout.', 'info');
      openAuthModal('login');
      return;
    }
    closeAllLayers();
    state.checkout.lastOrder = null;
    showView('checkout');
  }

  function renderCheckout() {
    const root = $('#checkout-content');
    if (state.checkout.lastOrder) { root.innerHTML = receiptHTML(state.checkout.lastOrder); icons(); return; }
    if (!state.cart.length) {
      root.innerHTML = `
        <div class="mx-auto max-w-md py-20 text-center">
          <span class="feature-icon"><i data-lucide="shopping-bag" class="h-5 w-5"></i></span>
          <h1 class="headline mt-6 text-3xl font-semibold">Keranjang Kosong</h1>
          <p class="mt-3 text-sm text-muted">Belum ada produk untuk di-checkout. Pilih produk dari katalog terlebih dahulu.</p>
          <button type="button" data-action="back-shop" class="btn-dark mt-8">Mulai Belanja</button>
        </div>`;
      icons();
      return;
    }
    const c = state.checkout;
    root.innerHTML = `
      <button type="button" data-action="back-shop" class="link-back"><i data-lucide="arrow-left" class="h-4 w-4"></i> Kembali ke Katalog</button>
      <div class="mt-6">
        <p class="eyebrow text-muted">Checkout</p>
        <h1 class="headline mt-3 text-4xl font-medium sm:text-5xl">Lengkapi Pesananmu.</h1>
        <p class="mt-2 text-sm text-muted">Simulasi checkout — tidak ada transaksi atau pembayaran sungguhan.</p>
      </div>
      <div class="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-start">
        <form id="checkout-form" novalidate class="space-y-6">
          <section class="rounded-2xl border border-line p-5 sm:p-6">
            <p class="eyebrow text-muted">01 — Data Pembeli</p>
            <div class="mt-5 grid gap-4 sm:grid-cols-2">
              <div class="sm:col-span-1">
                <label for="co-name" class="field-label">Nama Lengkap *</label>
                <input id="co-name" type="text" class="field" autocomplete="name" maxlength="80" placeholder="cth. Rahma Putri">
                <p class="field-error hidden" data-error-for="co-name"></p>
              </div>
              <div class="sm:col-span-1">
                <label for="co-phone" class="field-label">Nomor WhatsApp / HP *</label>
                <input id="co-phone" type="tel" inputmode="numeric" class="field" autocomplete="tel" maxlength="20" placeholder="cth. 081234567890">
                <p class="field-error hidden" data-error-for="co-phone"></p>
              </div>
              <div class="sm:col-span-2">
                <label for="co-address" class="field-label">Alamat Lengkap *</label>
                <textarea id="co-address" rows="3" class="field" maxlength="300" placeholder="Nama jalan, nomor rumah, RT/RW, kelurahan, kecamatan, kota, kode pos"></textarea>
                <p class="field-error hidden" data-error-for="co-address"></p>
              </div>
              <div class="sm:col-span-2">
                <label for="co-note" class="field-label">Catatan (opsional)</label>
                <input id="co-note" type="text" class="field" maxlength="140" placeholder="cth. Titip ke satpam bila tidak ada orang">
              </div>
            </div>
          </section>

          <section class="rounded-2xl border border-line p-5 sm:p-6">
            <p class="eyebrow text-muted">02 — Kurir Pengiriman *</p>
            <div class="mt-5 grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label="Pilih kurir">
              ${COURIERS.map((k) => `
                <label class="radio-card">
                  <input type="radio" name="courier" value="${esc(k.id)}" class="sr-only" ${c.courier === k.id ? 'checked' : ''}>
                  <span class="radio-body">
                    <span class="flex items-center justify-between gap-2"><span class="text-sm font-semibold">${esc(k.name)}</span><span class="radio-dot"></span></span>
                    <span class="font-mono text-xs">${rupiah(k.price)}</span>
                    <span class="text-[11px] text-muted">${esc(k.eta)}</span>
                  </span>
                </label>`).join('')}
            </div>
            <p class="field-error hidden" data-error-for="co-courier"></p>
          </section>

          <section class="rounded-2xl border border-line p-5 sm:p-6">
            <p class="eyebrow text-muted">03 — Metode Pembayaran *</p>
            <div class="mt-5 grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label="Pilih metode pembayaran">
              ${PAYMENT_METHODS.map((m) => `
                <label class="radio-card">
                  <input type="radio" name="payment" value="${esc(m.id)}" class="sr-only" ${c.payment === m.id ? 'checked' : ''}>
                  <span class="radio-body">
                    <span class="flex items-center justify-between gap-2"><i data-lucide="${esc(m.icon)}" class="h-4 w-4"></i><span class="radio-dot"></span></span>
                    <span class="mt-1 text-sm font-semibold">${esc(m.name)}</span>
                    <span class="text-[11px] text-muted">${esc(m.desc)}</span>
                  </span>
                </label>`).join('')}
            </div>
            <p class="field-error hidden" data-error-for="co-payment"></p>
          </section>
        </form>
        <aside id="checkout-summary" class="rounded-2xl bg-surface p-5 sm:p-6 lg:sticky lg:top-24"></aside>
      </div>`;
    renderCheckoutSummary();
  }

  function renderCheckoutSummary() {
    const root = $('#checkout-summary');
    if (!root) return;
    const lines = cartLines();
    const subtotal = cartSubtotal();
    const courier = COURIERS.find((k) => k.id === state.checkout.courier);
    const shipping = courier ? courier.price : 0;
    root.innerHTML = `
      <p class="eyebrow text-muted">Ringkasan Pesanan</p>
      <ul class="mt-4 max-h-[320px] divide-y divide-line overflow-y-auto pr-1">
        ${lines.map(({ product: p, qty, subtotal: st }) => `
          <li class="flex items-center gap-3 py-3">
            <div class="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-white">${imgHTML(p, { cls: 'h-full w-full object-cover' })}</div>
            <div class="min-w-0 flex-1">
              <p class="truncate font-mono text-[11px] font-semibold uppercase tracking-[0.04em]">${esc(p.name)}</p>
              <p class="text-xs text-muted">${qty} × ${rupiah(p.price)}</p>
            </div>
            <p class="text-sm font-semibold">${rupiah(st)}</p>
          </li>`).join('')}
      </ul>
      <dl class="mt-4 space-y-2 border-t border-line pt-4 text-sm">
        <div class="flex justify-between"><dt class="text-muted">Subtotal (${cartCount()} item)</dt><dd>${rupiah(subtotal)}</dd></div>
        <div class="flex justify-between gap-3"><dt class="text-muted">Ongkos Kirim${courier ? ` · ${esc(courier.name)}` : ''}</dt><dd>${courier ? rupiah(shipping) : '<span class="text-muted">Pilih kurir</span>'}</dd></div>
        <div class="flex items-end justify-between border-t border-line pt-3"><dt class="font-medium">Grand Total</dt><dd class="text-2xl font-semibold">${rupiah(subtotal + shipping)}</dd></div>
      </dl>
      <button type="submit" form="checkout-form" class="btn-dark mt-6 w-full">Buat Pesanan <i data-lucide="arrow-up-right" class="h-4 w-4"></i></button>
      <p class="mt-3 flex gap-2 text-[11px] leading-relaxed text-muted"><i data-lucide="shield-check" class="mt-0.5 h-3.5 w-3.5 shrink-0"></i> Data hanya disimpan di browser-mu (localStorage) untuk keperluan demo.</p>`;
    icons();
  }

  function setFieldError(id, msg) {
    const el = document.querySelector(`[data-error-for="${id}"]`);
    if (el) { el.textContent = msg || ''; el.classList.toggle('hidden', !msg); }
    const input = document.getElementById(id);
    if (input) {
      input.classList.toggle('is-invalid', !!msg);
      input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    }
  }

  function generateInvoice() {
    const d = new Date();
    const date = `${d.getFullYear()}${pad2(d.getMonth() + 1)}${pad2(d.getDate())}`;
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let inv;
    do {
      let code = '';
      for (let i = 0; i < 4; i++) code += chars[Math.floor(Math.random() * chars.length)];
      inv = `INV-${date}-${code}`;
    } while (state.orders.some((o) => o.invoice === inv));
    return inv;
  }

  function submitCheckout() {
    const name = $('#co-name').value.trim();
    const phoneRaw = $('#co-phone').value.trim();
    const phone = phoneRaw.replace(/[\s-]/g, '');
    const address = $('#co-address').value.trim();
    const note = $('#co-note').value.trim();
    const courier = COURIERS.find((k) => k.id === state.checkout.courier);
    const payment = PAYMENT_METHODS.find((m) => m.id === state.checkout.payment);

    const errors = {
      'co-name': name.length < 3 ? 'Nama lengkap wajib diisi (minimal 3 karakter).' : '',
      'co-phone': !phone ? 'Nomor WhatsApp/HP wajib diisi.' : (!/^\+?\d{9,15}$/.test(phone) ? 'Gunakan angka saja, 9–15 digit (cth. 081234567890).' : ''),
      'co-address': address.length < 10 ? 'Alamat lengkap wajib diisi (minimal 10 karakter).' : '',
      'co-courier': !courier ? 'Pilih salah satu kurir pengiriman.' : '',
      'co-payment': !payment ? 'Pilih salah satu metode pembayaran.' : ''
    };
    Object.entries(errors).forEach(([id, msg]) => setFieldError(id, msg));
    const firstError = Object.keys(errors).find((k) => errors[k]);
    if (firstError) {
      toast('Periksa kembali data checkout yang wajib diisi.', 'error');
      const target = document.getElementById(firstError) || document.querySelector(`[data-error-for="${firstError}"]`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (target.focus && target.tagName !== 'P') target.focus({ preventScroll: true });
      }
      return;
    }

    // Ambil stok terbaru dari localStorage sebelum validasi (cegah selisih antar tab)
    const latestProducts = store.get(KEYS.products, null);
    if (Array.isArray(latestProducts)) {
      state.products = latestProducts.filter((p) => p && p.id).map(normalizeProduct);
    }

    // Validasi ulang stok sebelum membuat pesanan
    const problem = state.cart.find((i) => { const p = findProduct(i.id); return !p || i.qty > p.stock; });
    if (problem) {
      syncCart(true);
      refreshCartUI(false);
      renderAll();
      toast('Sebagian stok berubah. Ringkasan pesanan sudah diperbarui.', 'error');
      return;
    }

    const lines = cartLines();
    const subtotal = cartSubtotal();
    const activeUser = userSession.get();
    const order = {
      invoice: generateInvoice(),
      createdAt: new Date().toISOString(),
      userEmail: adminSession.active() ? 'admin' : (activeUser && activeUser.email ? String(activeUser.email).toLowerCase() : ''),
      customer: { name, phone, address, note },
      courier: { id: courier.id, name: courier.name, price: courier.price, eta: courier.eta },
      payment: { id: payment.id, name: payment.name, instruction: payment.instruction },
      items: lines.map(({ product: p, qty, subtotal: st }) => ({
        id: p.id, name: p.name, category: p.category, image: p.image, price: p.price, qty, subtotal: st
      })),
      itemCount: cartCount(),
      subtotal,
      shipping: courier.price,
      total: subtotal + courier.price
    };

    // Kurangi stok
    lines.forEach(({ product, qty }) => { product.stock = Math.max(0, product.stock - qty); });
    saveProducts();
    state.orders.unshift(order);
    saveOrders();
    state.cart = [];
    saveCart();
    state.checkout = { courier: null, payment: null, lastOrder: order };

    renderAll();
    renderCheckout();
    window.scrollTo({ top: 0, behavior: 'auto' });
    toast(`Pesanan ${order.invoice} berhasil dibuat!`);
  }

  function receiptHTML(o) {
    return `
      <div class="mx-auto max-w-2xl">
        <div class="text-center">
          <span class="success-icon"><i data-lucide="check" class="h-8 w-8"></i></span>
          <p class="eyebrow mt-8 text-muted">Pesanan Berhasil</p>
          <h1 class="headline mt-3 text-3xl font-semibold sm:text-4xl">Terima kasih, ${esc(o.customer.name)}!</h1>
          <p class="mx-auto mt-3 max-w-md text-sm text-muted">Pesananmu sudah kami catat. Konfirmasi (simulasi) dikirim ke WhatsApp ${esc(o.customer.phone)}.</p>
        </div>

        <article class="mt-10 rounded-2xl border border-line bg-surface p-5 sm:p-7">
          <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p class="eyebrow text-muted">No. Invoice</p>
              <p class="mt-1 font-mono text-lg font-semibold">${esc(o.invoice)}</p>
            </div>
            <p class="text-xs text-muted sm:text-right">${esc(dateFmt.format(new Date(o.createdAt)))}</p>
          </div>

          <div class="receipt-divider my-5"></div>

          <div class="grid gap-5 text-sm sm:grid-cols-3">
            <div>
              <p class="eyebrow text-[10px] text-muted">Pembeli</p>
              <p class="mt-2 font-semibold">${esc(o.customer.name)}</p>
              <p class="text-muted">${esc(o.customer.phone)}</p>
              <p class="mt-1 text-muted">${esc(o.customer.address)}</p>
              ${o.customer.note ? `<p class="mt-1 text-xs italic text-muted">“${esc(o.customer.note)}”</p>` : ''}
            </div>
            <div>
              <p class="eyebrow text-[10px] text-muted">Kurir</p>
              <p class="mt-2 font-semibold">${esc(o.courier.name)}</p>
              <p class="text-muted">${esc(o.courier.eta)}</p>
            </div>
            <div>
              <p class="eyebrow text-[10px] text-muted">Pembayaran</p>
              <p class="mt-2 font-semibold">${esc(o.payment.name)}</p>
              <p class="text-xs text-muted">${esc(o.payment.instruction)}</p>
            </div>
          </div>

          <div class="receipt-divider my-5"></div>

          <ul class="space-y-3">
            ${o.items.map((it) => `
              <li class="flex items-start justify-between gap-4 text-sm">
                <div class="min-w-0">
                  <p class="font-mono text-[12px] font-semibold uppercase tracking-[0.04em]">${esc(it.name)}</p>
                  <p class="text-xs text-muted">${it.qty} × ${rupiah(it.price)}</p>
                </div>
                <p class="shrink-0 font-medium">${rupiah(it.subtotal)}</p>
              </li>`).join('')}
          </ul>

          <div class="receipt-divider my-5"></div>

          <dl class="space-y-2 text-sm">
            <div class="flex justify-between"><dt class="text-muted">Subtotal (${o.itemCount} item)</dt><dd>${rupiah(o.subtotal)}</dd></div>
            <div class="flex justify-between"><dt class="text-muted">Ongkos Kirim</dt><dd>${rupiah(o.shipping)}</dd></div>
            <div class="flex items-end justify-between pt-2"><dt class="font-medium">Grand Total</dt><dd class="text-2xl font-semibold">${rupiah(o.total)}</dd></div>
          </dl>
        </article>

        <div class="no-print mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button type="button" data-action="back-shop" class="btn-dark">Kembali Belanja</button>
          <button type="button" data-action="print" class="btn-outline"><i data-lucide="printer" class="h-4 w-4"></i> Cetak Struk</button>
        </div>
      </div>`;
  }

  /* ---------------- Akun (Login / Register) & Admin ---------------- */
  function renderAdmin() {
    const root = $('#admin-content');
    if (!root) return;
    const currentUser = userSession.get();
    updateFooterVisibility();
    if (!adminSession.active()) {
      root.innerHTML = currentUser ? userProfileHTML(currentUser) : adminLoginHTML();
      icons();
      return;
    }

    const totalStock = state.products.reduce((s, p) => s + p.stock, 0);
    const low = state.products.filter((p) => p.stock > 0 && p.stock <= 3).length;
    const out = state.products.filter((p) => p.stock <= 0).length;
    const revenue = state.orders.reduce((s, o) => s + (Number(o.total) || 0), 0);
    const tab = state.admin.tab;

    root.innerHTML = `
      <div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p class="eyebrow text-muted">Dashboard Admin</p>
          <h1 class="headline mt-3 text-4xl font-medium sm:text-5xl">Kelola Toko.</h1>
          <p class="mt-2 text-sm text-muted">Masuk sebagai <b class="text-ink">admin</b> · sesi simulasi client-side.</p>
        </div>
        <div class="flex flex-wrap gap-2">
          <button type="button" data-action="admin-add" class="btn-dark"><i data-lucide="plus" class="h-4 w-4"></i> Tambah Produk</button>
          <button type="button" data-action="admin-reset" class="btn-outline"><i data-lucide="rotate-ccw" class="h-4 w-4"></i> Reset Demo Data</button>
          <button type="button" data-action="admin-logout" class="btn-outline"><i data-lucide="log-out" class="h-4 w-4"></i> Logout</button>
        </div>
      </div>

      <div class="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        ${statCard('package', 'Total Produk', state.products.length, `${CATEGORIES.length} kategori`)}
        ${statCard('layers', 'Total Stok', totalStock, 'unit tersedia')}
        ${statCard('triangle-alert', 'Stok Menipis / Habis', `${low} / ${out}`, 'perlu restock')}
        ${statCard('receipt', 'Total Pesanan', state.orders.length, rupiah(revenue))}
      </div>

      <div class="mt-10 flex flex-wrap items-center gap-1 rounded-full border border-line p-1 sm:inline-flex" role="tablist">
        <button type="button" class="tab-btn" role="tab" data-action="admin-tab" data-tab="produk" aria-selected="${tab === 'produk'}"><i data-lucide="coffee" class="h-3.5 w-3.5"></i> Produk (${state.products.length})</button>
        <button type="button" class="tab-btn" role="tab" data-action="admin-tab" data-tab="pesanan" aria-selected="${tab === 'pesanan'}"><i data-lucide="receipt" class="h-3.5 w-3.5"></i> Riwayat Pesanan (${state.orders.length})</button>
      </div>

      <div class="mt-5">${tab === 'produk' ? adminProductsTable() : adminOrdersTable()}</div>`;
    icons();
  }

  const statCard = (icon, label, value, sub) => `
    <div class="stat-card">
      <div class="flex items-center justify-between gap-2">
        <p class="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">${esc(label)}</p>
        <i data-lucide="${icon}" class="h-4 w-4 text-muted"></i>
      </div>
      <p class="mt-3 text-2xl font-semibold sm:text-3xl">${esc(value)}</p>
      <p class="mt-1 text-xs text-muted">${esc(sub)}</p>
    </div>`;

  function userProfileHTML(u) {
    const email = String(u.email || '').toLowerCase();
    const myOrders = state.orders.filter((o) => o && String(o.userEmail || '').toLowerCase() === email);
    return `
      <div class="mx-auto max-w-5xl py-4">
        <div class="rounded-3xl border border-line bg-white p-6 shadow-sm sm:p-8">
          <div class="flex flex-wrap items-start justify-between gap-4">
            <div class="flex items-center gap-4">
              <span class="feature-icon h-14 w-14 rounded-full"><i data-lucide="user" class="h-6 w-6"></i></span>
              <div>
                <p class="eyebrow text-muted">Akun Saya</p>
                <h1 class="headline mt-1 text-2xl font-semibold sm:text-3xl">${esc(u.name)}</h1>
                <p class="text-sm text-muted">${esc(u.email)}</p>
              </div>
            </div>
            <button type="button" data-action="user-logout" class="btn-outline h-10 px-4 text-xs"><i data-lucide="log-out" class="h-4 w-4"></i> Keluar</button>
          </div>
          <div class="mt-8 border-t border-line pt-6">
            <p class="eyebrow text-muted">Riwayat Pesanan (${myOrders.length})</p>
            <div class="mt-4">${adminOrdersTable(myOrders)}</div>
          </div>
          <div class="mt-6 flex flex-wrap gap-3">
            <button type="button" data-action="back-shop" class="btn-dark">Lanjut Belanja</button>
          </div>
        </div>
      </div>`;
  }

  function renderProfileDropdown() {
    const dd = $('#profile-dropdown');
    if (!dd) return;
    const isAdmin = adminSession.active();
    const user = userSession.get();
    if (isAdmin) {
      dd.innerHTML = `
        <div class="px-3 pb-2 pt-2.5">
          <p class="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Masuk sebagai</p>
          <p class="mt-0.5 text-sm font-semibold text-ink">Admin Ruang Seduh</p>
        </div>
        <div class="my-1 border-t border-line"></div>
        <button type="button" role="menuitem" class="pd-item" data-action="admin"><i data-lucide="layout-dashboard" class="h-4 w-4 text-muted"></i> Dashboard Admin</button>
        <button type="button" role="menuitem" class="pd-item is-danger" data-action="admin-logout"><i data-lucide="log-out" class="h-4 w-4"></i> Logout</button>`;
    } else if (user) {
      dd.innerHTML = `
        <div class="px-3 pb-2 pt-2.5">
          <p class="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Akun Saya</p>
          <p class="mt-0.5 truncate text-sm font-semibold text-ink">${esc(user.name)}</p>
          <p class="truncate text-xs text-muted">${esc(user.email)}</p>
        </div>
        <div class="my-1 border-t border-line"></div>
        <button type="button" role="menuitem" class="pd-item" data-action="admin"><i data-lucide="receipt" class="h-4 w-4 text-muted"></i> Profil &amp; Pesanan</button>
        <button type="button" role="menuitem" class="pd-item is-danger" data-action="user-logout"><i data-lucide="log-out" class="h-4 w-4"></i> Keluar</button>`;
    } else {
      dd.innerHTML = `
        <div class="px-3 pb-2 pt-2.5">
          <p class="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Akun Ruang Seduh</p>
          <p class="mt-0.5 text-xs text-muted">Masuk untuk kelola pesanan &amp; demo admin.</p>
        </div>
        <div class="my-1 border-t border-line"></div>
        <button type="button" role="menuitem" class="pd-item" data-action="open-login"><i data-lucide="log-in" class="h-4 w-4 text-muted"></i> Masuk</button>
        <button type="button" role="menuitem" class="pd-item" data-action="open-register"><i data-lucide="user-plus" class="h-4 w-4 text-muted"></i> Daftar Akun</button>
        <div class="my-1 border-t border-line"></div>
        <button type="button" role="menuitem" class="pd-item" data-action="admin-demo-login"><i data-lucide="zap" class="h-4 w-4 text-muted"></i> Demo Admin</button>`;
    }
    icons();
  }

  function toggleProfileDropdown(force) {
    const dd = $('#profile-dropdown');
    const btn = $('[data-action="profile-menu"]');
    if (!dd) return;
    const open = typeof force === 'boolean' ? force : !dd.classList.contains('is-open');
    if (open) renderProfileDropdown();
    dd.classList.toggle('is-open', open);
    dd.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function openAuthModal(tab) {
    toggleProfileDropdown(false);
    if (tab) state.admin.authTab = tab;
    renderAuthModal();
    openLayer('auth-modal');
  }

  function renderAuthModal() {
    const body = $('#auth-modal-body');
    if (!body) return;
    body.innerHTML = authCardHTML(true);
    icons();
  }

  function authCardHTML(inModal) {
    const isReg = state.admin.authTab === 'register';
    return `
      <div class="relative ${inModal ? 'p-6 sm:p-8' : 'rounded-3xl border border-line bg-white p-6 shadow-sm sm:p-8'}">
        ${inModal ? `<button type="button" data-action="close-layer" class="icon-btn absolute right-4 top-4" aria-label="Tutup"><i data-lucide="x" class="h-4 w-4"></i></button>` : ''}
        <p class="eyebrow text-muted">Akun Ruang Seduh</p>
        <h2 id="auth-title" class="headline mt-2 text-2xl font-semibold sm:text-3xl">${isReg ? 'Buat Akun Baru' : 'Masuk ke Akun'}</h2>

        <div class="mt-6 grid grid-cols-2 gap-1 rounded-full border border-line bg-surface p-1" role="tablist">
          <button type="button" role="tab" aria-selected="${!isReg}" data-action="auth-tab" data-tab="login" class="h-9 rounded-full font-mono text-[11px] font-semibold uppercase tracking-[0.12em] transition ${!isReg ? 'bg-ink text-white' : 'text-muted hover:text-ink'}">Masuk</button>
          <button type="button" role="tab" aria-selected="${isReg}" data-action="auth-tab" data-tab="register" class="h-9 rounded-full font-mono text-[11px] font-semibold uppercase tracking-[0.12em] transition ${isReg ? 'bg-ink text-white' : 'text-muted hover:text-ink'}">Daftar</button>
        </div>

        ${isReg ? `
        <form id="user-register-form" novalidate class="mt-6 space-y-4">
          <div>
            <label for="rg-name" class="field-label">Nama Lengkap</label>
            <input id="rg-name" type="text" class="field" autocomplete="name" placeholder="Nama lengkap" data-autofocus>
          </div>
          <div>
            <label for="rg-email" class="field-label">Email</label>
            <input id="rg-email" type="email" class="field" autocomplete="email" placeholder="nama@email.com">
          </div>
          <div>
            <label for="rg-password" class="field-label">Password</label>
            <input id="rg-password" type="password" class="field" autocomplete="new-password" placeholder="Minimal 6 karakter">
          </div>
          <p class="field-error hidden" data-error-for="rg-form"></p>
          <button type="submit" class="btn-dark w-full">Daftar Sekarang</button>
        </form>
        ` : `
        <form id="admin-login-form" novalidate class="mt-6 space-y-4">
          <div>
            <label for="al-username" class="field-label">Email / Username</label>
            <input id="al-username" type="text" class="field" autocomplete="username" placeholder="email@domain.com atau admin" data-autofocus>
          </div>
          <div>
            <label for="al-password" class="field-label">Password</label>
            <input id="al-password" type="password" class="field" autocomplete="current-password" placeholder="••••••••">
          </div>
          <p class="field-error hidden" data-error-for="al-form"></p>
          <button type="submit" class="btn-dark w-full">Masuk</button>
        </form>
        <div class="mt-4 rounded-2xl bg-surface p-4 font-mono text-xs">
          <p class="text-[10px] uppercase tracking-[0.14em] text-muted">Akses Demo Admin</p>
          <p class="mt-2">Username: <b>admin</b> <span class="text-muted">|</span> Password: <b>admin123</b></p>
        </div>
        <button type="button" data-action="admin-demo-login" class="btn-outline mt-3 w-full"><i data-lucide="zap" class="h-4 w-4"></i> Masuk sebagai Demo Admin</button>
        `}

        <p class="mt-5 flex items-start gap-2 text-xs leading-relaxed text-muted"><i data-lucide="info" class="mt-0.5 h-3.5 w-3.5 shrink-0"></i><span>Autentikasi ini hanya simulasi <i>client-side</i> (localStorage/sessionStorage) untuk keperluan prototype, bukan sistem login sungguhan.</span></p>
      </div>`;
  }

  function adminLoginHTML() {
    return `
      <div class="mx-auto w-full max-w-md">
        <div class="mb-4 flex items-center justify-between">
          <button type="button" data-action="home" class="link-back"><i data-lucide="arrow-left" class="h-4 w-4"></i> Kembali</button>
          <button type="button" data-action="home" class="font-mono text-xs font-semibold tracking-[0.26em] text-ink">RUANG SEDUH</button>
        </div>
        ${authCardHTML(false)}
      </div>`;
  }

  function adminProductsTable() {
    if (!state.products.length) {
      return `<div class="rounded-2xl border border-dashed border-line bg-surface px-6 py-14 text-center">
        <p class="font-semibold">Belum ada produk</p>
        <p class="mt-1 text-sm text-muted">Tambahkan produk baru atau gunakan Reset Demo Data.</p>
      </div>`;
    }
    return `
      <div class="overflow-x-auto rounded-2xl border border-line p-2">
        <table class="admin-table min-w-[820px]">
          <thead><tr><th>Produk</th><th>Kategori</th><th>Harga</th><th>Stok</th><th>Status</th><th class="text-right">Aksi</th></tr></thead>
          <tbody>
            ${state.products.map((p) => `
              <tr>
                <td>
                  <div class="flex items-center gap-3">
                    <div class="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-surface">${imgHTML(p, { cls: 'h-full w-full object-cover' })}</div>
                    <div class="min-w-0">
                      <p class="max-w-[260px] truncate font-semibold">${esc(p.name)}</p>
                      <p class="font-mono text-[10px] text-muted">${esc(p.id)}</p>
                    </div>
                  </div>
                </td>
                <td class="whitespace-nowrap">${esc(p.category)}</td>
                <td class="whitespace-nowrap font-medium">${rupiah(p.price)}</td>
                <td class="font-mono">${p.stock}</td>
                <td>${stockPill(p)}</td>
                <td>
                  <div class="flex justify-end gap-2">
                    <button type="button" data-action="admin-edit" data-id="${esc(p.id)}" class="btn-outline h-9 px-3 text-xs"><i data-lucide="pencil" class="h-3.5 w-3.5"></i> Edit</button>
                    <button type="button" data-action="admin-delete" data-id="${esc(p.id)}" class="btn-outline h-9 px-3 text-xs text-[#A23B2A]"><i data-lucide="trash-2" class="h-3.5 w-3.5"></i> Hapus</button>
                  </div>
                </td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>`;
  }

  function adminOrdersTable(ordersList) {
    const list = Array.isArray(ordersList) ? ordersList : state.orders;
    if (!list.length) {
      return `<div class="rounded-2xl border border-dashed border-line bg-surface px-6 py-14 text-center">
        <span class="feature-icon"><i data-lucide="receipt" class="h-5 w-5"></i></span>
        <p class="mt-4 font-semibold">Belum ada pesanan</p>
        <p class="mt-1 text-sm text-muted">Pesanan dari simulasi checkout akan muncul di sini.</p>
      </div>`;
    }
    return `
      <div class="overflow-x-auto rounded-2xl border border-line p-2">
        <table class="admin-table min-w-[960px]">
          <thead><tr><th>Invoice</th><th>Tanggal</th><th>Pembeli</th><th>Item</th><th>Kurir</th><th>Pembayaran</th><th class="text-right">Total</th></tr></thead>
          <tbody>
            ${list.map((o) => `
              <tr>
                <td class="whitespace-nowrap font-mono text-xs font-semibold">${esc(o.invoice)}</td>
                <td class="whitespace-nowrap text-xs text-muted">${esc(o.createdAt ? dateFmt.format(new Date(o.createdAt)) : '-')}</td>
                <td><p class="font-medium">${esc(o.customer && o.customer.name)}</p><p class="text-xs text-muted">${esc(o.customer && o.customer.phone)}</p></td>
                <td class="max-w-[240px] text-xs">${(o.items || []).map((it) => `${esc(it.name)} <span class="text-muted">×${Number(it.qty) || 0}</span>`).join('<br>')}</td>
                <td class="whitespace-nowrap text-xs">${esc(o.courier && o.courier.name)}</td>
                <td class="whitespace-nowrap text-xs">${esc(o.payment && o.payment.name)}</td>
                <td class="whitespace-nowrap text-right font-semibold">${rupiah(o.total)}</td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>`;
  }

  let isLoggingOut = false;
  function performLogout(isAdmin) {
    if (isLoggingOut) return;
    isLoggingOut = true;
    toggleProfileDropdown(false);
    closeAllLayers();

    // Hapus sesi & kosongkan tampilan detail akun segera agar tidak tersisa
    const currentUser = userSession.get();
    const label = isAdmin ? 'Admin' : (currentUser && currentUser.name ? currentUser.name : 'Akun');
    if (isAdmin) adminSession.set(false);
    else userSession.set(null);
    loadCartFromStorage();
    renderAll();

    const adminRoot = $('#admin-content');
    if (adminRoot) adminRoot.innerHTML = '';

    // Overlay transisi halus
    const overlay = document.createElement('div');
    overlay.className = 'logout-overlay';
    overlay.innerHTML = `
      <div class="logout-card">
        <span class="logout-spinner" aria-hidden="true"></span>
        <div>
          <p class="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">Keluar dari Akun</p>
          <p class="mt-1 text-base font-semibold text-ink">Sampai jumpa, ${esc(label)}</p>
        </div>
      </div>`;
    document.body.appendChild(overlay);
    requestAnimationFrame(() => overlay.classList.add('is-visible'));

    setTimeout(() => {
      showView(baseView());
      overlay.classList.remove('is-visible');
      setTimeout(() => {
        overlay.remove();
        isLoggingOut = false;
        toast(isAdmin ? 'Kamu telah logout dari Admin.' : 'Kamu telah keluar dari akun.', 'info');
      }, 280);
    }, 650);
  }

  function adminLogin(username, password) {
    if (username === ADMIN.username && password === ADMIN.password) {
      userSession.set(null);
      adminSession.set(true);
      const merged = mergeGuestCartIntoActive();
      if (!merged) loadCartFromStorage();
      renderAll();
      state.admin.tab = 'produk';
      closeLayer('auth-modal');
      if (pendingCheckout && state.cart.length) {
        pendingCheckout = false;
        showView('checkout');
      } else {
        pendingCheckout = false;
        showView('admin');
      }
      toast(merged ? 'Berhasil masuk sebagai Admin. Keranjangmu sudah dipindahkan.' : 'Berhasil masuk sebagai Admin.');
      return true;
    }
    const users = store.get(KEYS.users, []);
    const found = Array.isArray(users) ? users.find((u) => u.email.toLowerCase() === username.toLowerCase() && u.password === password) : null;
    if (found) {
      adminSession.set(false);
      userSession.set({ name: found.name, email: found.email });
      const merged = mergeGuestCartIntoActive();
      if (!merged) loadCartFromStorage();
      renderAll();
      closeLayer('auth-modal');
      if (pendingCheckout && state.cart.length) {
        pendingCheckout = false;
        showView('checkout');
      } else {
        pendingCheckout = false;
        showView('admin');
      }
      toast(merged ? `Selamat datang, ${found.name}! Keranjangmu sudah dipindahkan.` : `Selamat datang kembali, ${found.name}!`);
      return true;
    }
    setFieldError('al-form', 'Email/username atau password salah. Gunakan akun terdaftar atau kredensial demo admin.');
    toast('Login gagal — kredensial tidak sesuai.', 'error');
    return false;
  }

  function registerUser(name, email, password) {
    if (name.length < 2) { setFieldError('rg-form', 'Nama lengkap minimal 2 karakter.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setFieldError('rg-form', 'Masukkan alamat email yang valid.'); return; }
    if (password.length < 6) { setFieldError('rg-form', 'Password minimal 6 karakter.'); return; }
    const users = store.get(KEYS.users, []);
    const list = Array.isArray(users) ? users : [];
    if (list.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      setFieldError('rg-form', 'Email sudah terdaftar. Silakan masuk di tab Masuk.');
      return;
    }
    const newUser = { name, email, password };
    list.push(newUser);
    store.set(KEYS.users, list);
    adminSession.set(false);
    userSession.set({ name, email });
    const merged = mergeGuestCartIntoActive();
    if (!merged) loadCartFromStorage();
    renderAll();
    state.admin.authTab = 'login';
    closeLayer('auth-modal');
    if (pendingCheckout && state.cart.length) {
      pendingCheckout = false;
      showView('checkout');
    } else {
      pendingCheckout = false;
      showView('admin');
    }
    toast(merged ? `Akun dibuat & keranjangmu sudah dipindahkan, ${name}!` : `Akun berhasil dibuat! Selamat datang, ${name}.`);
  }

  /* Form tambah / edit produk */
  const specsToText = (specs) => Object.entries(specs || {}).map(([k, v]) => `${k}: ${v}`).join('\n');
  function parseSpecs(text) {
    const out = {};
    String(text || '').split('\n').forEach((line) => {
      const i = line.indexOf(':');
      if (i < 1 || Object.keys(out).length >= 4) return;
      const k = line.slice(0, i).trim().slice(0, 30);
      const v = line.slice(i + 1).trim().slice(0, 60);
      if (k && v) out[k] = v;
    });
    return out;
  }

  function openAdminForm(id) {
    const p = id ? findProduct(id) : null;
    if (id && !p) { toast('Produk tidak ditemukan.', 'error'); return; }
    state.admin.editingId = p ? p.id : null;
    const d = p || { name: '', category: CATEGORIES[0], price: '', stock: '', description: '', image: '', specs: {} };
    $('#admin-product-body').innerHTML = `
      <form id="admin-product-form" novalidate>
        <div class="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-7">
          <div>
            <p class="eyebrow text-muted">${p ? 'Edit Produk' : 'Produk Baru'}</p>
            <h2 id="af-title" class="mt-1 text-xl font-semibold">${p ? 'Edit Produk' : '+ Tambah Produk'}</h2>
          </div>
          <button type="button" data-action="close-layer" class="icon-btn" aria-label="Tutup form"><i data-lucide="x" class="h-4 w-4"></i></button>
        </div>
        <div class="grid gap-6 px-5 py-6 sm:px-7 md:grid-cols-[minmax(0,1fr)_200px]">
          <div class="space-y-4">
            <div>
              <label for="af-name" class="field-label">Nama Produk *</label>
              <input id="af-name" type="text" class="field" maxlength="80" value="${esc(d.name)}" data-autofocus>
              <p class="field-error hidden" data-error-for="af-name"></p>
            </div>
            <div>
              <label for="af-category" class="field-label">Kategori *</label>
              <select id="af-category" class="field">
                ${CATEGORIES.map((c) => `<option value="${esc(c)}" ${c === d.category ? 'selected' : ''}>${esc(c)}</option>`).join('')}
              </select>
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label for="af-price" class="field-label">Harga (Rp) *</label>
                <input id="af-price" type="number" min="0" step="1000" inputmode="numeric" class="field" value="${esc(d.price)}">
                <p class="field-error hidden" data-error-for="af-price"></p>
              </div>
              <div>
                <label for="af-stock" class="field-label">Stok *</label>
                <input id="af-stock" type="number" min="0" step="1" inputmode="numeric" class="field" value="${esc(d.stock)}">
                <p class="field-error hidden" data-error-for="af-stock"></p>
              </div>
            </div>
            <div>
              <label for="af-desc" class="field-label">Deskripsi</label>
              <textarea id="af-desc" rows="3" class="field" maxlength="400">${esc(d.description)}</textarea>
            </div>
            <div>
              <label for="af-specs" class="field-label">Spesifikasi Ringkas (opsional)</label>
              <textarea id="af-specs" rows="3" class="field font-mono text-xs" placeholder="Material: Keramik&#10;Kapasitas: 500 ml&#10;Finishing: Matte">${esc(specsToText(d.specs))}</textarea>
              <p class="mt-1 text-[11px] text-muted">Format <span class="font-mono">Label: Nilai</span> per baris, maksimal 4 baris.</p>
            </div>
            <div>
              <label for="af-image" class="field-label">URL Gambar</label>
              <input id="af-image" type="url" class="field" placeholder="https://… (kosongkan untuk gambar otomatis)" value="${esc(d.image)}">
              <p class="field-error hidden" data-error-for="af-image"></p>
            </div>
          </div>
          <div>
            <p class="field-label">Pratinjau</p>
            <div class="overflow-hidden rounded-2xl border border-line bg-surface">
              <img id="af-preview" alt="Pratinjau gambar produk" class="aspect-square w-full object-cover">
            </div>
            <p class="mt-2 text-[11px] leading-relaxed text-muted">Gambar kosong atau gagal dimuat otomatis diganti ilustrasi fallback.</p>
          </div>
        </div>
        <div class="flex flex-col-reverse gap-2 border-t border-line bg-surface px-5 py-4 sm:flex-row sm:justify-end sm:px-7">
          <button type="button" data-action="close-layer" class="btn-outline">Batal</button>
          <button type="submit" class="btn-dark"><i data-lucide="check" class="h-4 w-4"></i> ${p ? 'Simpan Perubahan' : 'Tambah Produk'}</button>
        </div>
      </form>`;
    updateAdminPreview();
    icons();
    openLayer('admin-product-modal');
  }

  function updateAdminPreview() {
    const img = $('#af-preview');
    if (!img) return;
    const name = $('#af-name').value.trim() || 'Produk Baru';
    const cat = $('#af-category').value;
    const url = $('#af-image').value.trim();
    img.dataset.name = name;
    img.dataset.cat = cat;
    img.dataset.theme = 'light';
    img.onerror = () => imgFallback(img);
    img.src = url || placeholderSVG(name, cat, 'light');
  }

  function saveAdminForm() {
    const name = $('#af-name').value.trim();
    const category = $('#af-category').value;
    const priceRaw = $('#af-price').value.trim();
    const stockRaw = $('#af-stock').value.trim();
    const price = Number(priceRaw);
    const stock = Number(stockRaw);
    const image = $('#af-image').value.trim();

    const errors = {
      'af-name': name.length < 3 ? 'Nama produk minimal 3 karakter.' : '',
      'af-price': priceRaw === '' || !Number.isFinite(price) ? 'Harga wajib diisi.' : (price < 0 ? 'Harga tidak boleh negatif.' : ''),
      'af-stock': stockRaw === '' || !Number.isFinite(stock) ? 'Stok wajib diisi.' : (stock < 0 ? 'Stok tidak boleh negatif.' : (!Number.isInteger(stock) ? 'Stok harus bilangan bulat.' : '')),
      'af-image': image && !/^(https?:\/\/|data:image\/|\/)/i.test(image) ? 'URL harus diawali http://, https://, atau /.' : ''
    };
    Object.entries(errors).forEach(([id, msg]) => setFieldError(id, msg));
    if (Object.values(errors).some(Boolean)) { toast('Periksa kembali isian form produk.', 'error'); return; }

    const data = normalizeProduct({
      id: state.admin.editingId || 'rs-' + Date.now().toString(36),
      name, category, price, stock,
      description: $('#af-desc').value.trim(),
      image,
      specs: parseSpecs($('#af-specs').value)
    });

    const editing = !!state.admin.editingId;
    if (editing) {
      const idx = state.products.findIndex((p) => p.id === data.id);
      if (idx === -1) { toast('Produk sudah tidak ada.', 'error'); closeLayer('admin-product-modal'); return; }
      state.products[idx] = data;
    } else {
      state.products.unshift(data);
    }
    saveProducts();
    syncCart(true);
    closeLayer('admin-product-modal');
    renderAll();
    renderAdmin();
    toast(editing ? `Produk "${data.name}" diperbarui.` : `Produk "${data.name}" ditambahkan.`);
  }

  async function deleteProduct(id) {
    const p = findProduct(id);
    if (!p) return;
    const ok = await confirmDialog({
      title: 'Hapus produk ini?',
      message: `"${p.name}" akan dihapus permanen dari katalog (localStorage) dan dikeluarkan dari keranjang.`,
      okLabel: 'Ya, Hapus'
    });
    if (!ok) return;
    state.products = state.products.filter((x) => x.id !== id);
    saveProducts();
    syncCart(false);
    renderAll();
    renderAdmin();
    toast(`Produk "${p.name}" dihapus.`, 'info');
  }

  async function resetDemoData() {
    const ok = await confirmDialog({
      title: 'Reset seluruh data demo?',
      message: `Produk akan dikembalikan ke ${SEED_PRODUCTS.length} data awal, riwayat pesanan dan keranjang akan dikosongkan.`,
      okLabel: 'Ya, Reset'
    });
    if (!ok) return;
    state.products = clone(SEED_PRODUCTS).map(normalizeProduct);
    state.orders = [];
    state.cart = [];
    saveProducts(); saveOrders(); saveCart();
    store.set(KEYS.seedVersion, SEED_VERSION);
    state.featuredIndex = 0;
    renderAll();
    renderAdmin();
    toast('Data demo berhasil direset.');
  }

  /* ---------------- Render global ---------------- */
  function renderAll() {
    renderHeroSpotlight();
    renderHomePreview();
    renderMarketBanner();
    renderCatalog();
    renderFeatured();
    renderFooterCard();
    renderCart();
    icons();
  }

  /* ---------------- Event handling ---------------- */
  function handleAction(el, event) {
    const action = el.dataset.action;
    const id = el.dataset.id;
    switch (action) {
      case 'home':
        closeAllLayers();
        if (state.view !== baseView()) showView(baseView());
        else window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      case 'search': goSection('katalog', true); break;
      case 'collection': goSection('katalog'); break;
      case 'scroll': goSection(el.dataset.target); break;
      case 'sort-menu': event.stopPropagation(); toggleSortDropdown(); break;
      case 'sort-pick':
        state.filter.sort = el.dataset.sort || 'default';
        toggleSortDropdown(false);
        renderCatalog();
        break;
      case 'profile-menu': event.stopPropagation(); toggleSortDropdown(false); toggleProfileDropdown(); break;
      case 'open-login': openAuthModal('login'); break;
      case 'open-register': openAuthModal('register'); break;
      case 'admin':
        toggleProfileDropdown(false);
        closeAllLayers();
        if (adminSession.active() || userSession.get()) showView('admin');
        else openAuthModal('login');
        break;
      case 'cart': renderCart(); openLayer('cart-drawer'); break;
      case 'checkout': goCheckout(); break;
      case 'close-layer': { const layer = el.closest('.layer'); if (layer) closeLayer(layer.id); break; }
      case 'open-product': openProduct(id); break;
      case 'add': event.stopPropagation(); addToCart(id, 1); break;
      case 'filter-cat':
        state.filter.cat = el.dataset.cat;
        renderCatalog();
        if (IS_MARKET) {
          const kat = $('#katalog');
          if (kat && window.scrollY < kat.offsetTop - 220) kat.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        break;
      case 'apply-preset':
        state.filter.cat = el.dataset.cat || 'Semua';
        state.filter.sort = el.dataset.sort || 'default';
        { const sortEl = $('#sort-select'); if (sortEl) sortEl.value = state.filter.sort; }
        renderCatalog();
        goSection('katalog');
        break;
      case 'banner-prev': state.bannerIndex -= 1; renderMarketBanner(); icons(); startBannerAutoSlide(); break;
      case 'banner-next': state.bannerIndex += 1; renderMarketBanner(); icons(); startBannerAutoSlide(); break;
      case 'reset-filter': resetFilter(); break;
      case 'featured-tab': state.featuredIndex = Number(el.dataset.index) || 0; renderFeatured(); break;
      case 'featured-prev': shiftFeatured(-1); break;
      case 'featured-next': shiftFeatured(1); break;
      case 'cart-inc': changeCartQty(id, 1); break;
      case 'cart-dec': changeCartQty(id, -1); break;
      case 'cart-remove': removeFromCart(id); break;
      case 'cart-clear':
        confirmDialog({
          title: 'Kosongkan keranjang?',
          message: 'Semua produk di dalam keranjang akan dihapus.',
          okLabel: 'Ya, Hapus Semua'
        }).then((ok) => {
          if (!ok) return;
          state.cart = [];
          saveCart();
          refreshCartUI(false);
          toast('Keranjang berhasil dikosongkan.', 'info');
        });
        break;
      case 'modal-inc': {
        const p = findProduct(state.modal.productId);
        if (!p) break;
        const remaining = p.stock - cartQty(p.id);
        if (state.modal.qty >= remaining) toast('Batas stok tercapai.', 'error');
        else { state.modal.qty += 1; renderProductModal(); }
        break;
      }
      case 'modal-dec': state.modal.qty = Math.max(1, state.modal.qty - 1); renderProductModal(); break;
      case 'modal-add': if (addToCart(state.modal.productId, state.modal.qty)) { state.modal.qty = 1; renderProductModal(); } break;
      case 'back-shop':
        state.checkout.lastOrder = null;
        if (IS_MARKET) { showView('market'); goSection('katalog'); }
        else window.location.href = marketUrl();
        break;
      case 'print': window.print(); break;
      case 'admin-demo-login': {
        toggleProfileDropdown(false);
        const u = $('#al-username'); const pw = $('#al-password');
        if (u) u.value = ADMIN.username;
        if (pw) pw.value = ADMIN.password;
        adminLogin(ADMIN.username, ADMIN.password);
        break;
      }
      case 'auth-tab':
        state.admin.authTab = el.dataset.tab || 'login';
        if ($('#auth-modal') && $('#auth-modal').classList.contains('is-open')) renderAuthModal();
        else renderAdmin();
        break;
      case 'user-logout': performLogout(false); break;
      case 'admin-logout': performLogout(true); break;
      case 'admin-tab': state.admin.tab = el.dataset.tab; renderAdmin(); break;
      case 'admin-add': openAdminForm(null); break;
      case 'admin-edit': openAdminForm(id); break;
      case 'admin-delete': deleteProduct(id); break;
      case 'admin-reset': resetDemoData(); break;
      case 'confirm-ok':
        if (confirmResolver) { const r = confirmResolver; confirmResolver = null; closeLayer('confirm-modal'); r(true); }
        else closeLayer('confirm-modal');
        break;
      case 'confirm-cancel': closeLayer('confirm-modal'); break;
      default: break;
    }
  }

  function bindEvents() {
    document.addEventListener('click', (e) => {
      if (!e.target.closest('#profile-dropdown') && !e.target.closest('[data-action="profile-menu"]')) {
        toggleProfileDropdown(false);
      }
      if (!e.target.closest('#sort-dropdown') && !e.target.closest('[data-action="sort-menu"]')) {
        toggleSortDropdown(false);
      }
      const el = e.target.closest('[data-action]');
      if (!el || el.disabled) return;
      handleAction(el, e);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        toggleProfileDropdown(false);
        toggleSortDropdown(false);
        const order = ['confirm-modal', 'admin-product-modal', 'auth-modal', 'product-modal', 'cart-drawer'];
        const open = order.find((id) => { const el = document.getElementById(id); return el && el.classList.contains('is-open'); });
        if (open) closeLayer(open);
        return;
      }
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.product-card')) {
        e.preventDefault();
        openProduct(e.target.dataset.id);
      }
    });

    const onSearch = (e) => {
      state.filter.q = e.target.value;
      ['#search-input', '#market-search-input', '#market-search-mobile'].forEach((s) => {
        const el = $(s); if (el && el !== e.target) el.value = e.target.value;
      });
      renderCatalog();
    };
    ['#search-input', '#market-search-input', '#market-search-mobile'].forEach((s) => {
      const el = $(s);
      if (el) el.addEventListener('input', onSearch);
    });
    const sortEl = $('#sort-select');
    if (sortEl) sortEl.addEventListener('change', (e) => { state.filter.sort = e.target.value; renderCatalog(); });

    document.addEventListener('change', (e) => {
      if (e.target.name === 'courier') { state.checkout.courier = e.target.value; setFieldError('co-courier', ''); renderCheckoutSummary(); }
      if (e.target.name === 'payment') { state.checkout.payment = e.target.value; setFieldError('co-payment', ''); }
      if (e.target.id === 'af-category') updateAdminPreview();
    });

    document.addEventListener('input', (e) => {
      const id = e.target.id;
      if (id === 'af-image' || id === 'af-name') updateAdminPreview();
      if (id && e.target.classList.contains('is-invalid')) setFieldError(id, '');
    });

    document.addEventListener('submit', (e) => {
      const form = e.target;
      if (form.id === 'checkout-form') { e.preventDefault(); submitCheckout(); }
      if (form.id === 'admin-login-form') {
        e.preventDefault();
        adminLogin($('#al-username').value.trim(), $('#al-password').value);
      }
      if (form.id === 'user-register-form') {
        e.preventDefault();
        registerUser($('#rg-name').value.trim(), $('#rg-email').value.trim(), $('#rg-password').value);
      }
      if (form.id === 'admin-product-form') { e.preventDefault(); saveAdminForm(); }
    });

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { updateNav(); ticking = false; });
    }, { passive: true });
    window.addEventListener('resize', updateNav);

    // Tombol Back HP menutup modal/drawer yang sedang terbuka
    window.addEventListener('popstate', () => {
      const order = ['confirm-modal', 'admin-product-modal', 'auth-modal', 'product-modal', 'cart-drawer'];
      const open = order.find((id) => { const el = document.getElementById(id); return el && el.classList.contains('is-open'); });
      if (open) {
        if (pushedLayerCount > 0) pushedLayerCount -= 1;
        closeLayer(open, true);
      }
    });

    // Sinkron antar tab browser (termasuk modal detail, keranjang per akun & ringkasan checkout)
    window.addEventListener('storage', (e) => {
      if (!e.key) return;
      const isCartKey = e.key === cartKey() || e.key.startsWith(`${KEYS.cart}_`);
      if (![KEYS.products, KEYS.orders, KEYS.seedVersion].includes(e.key) && !isCartKey) return;
      loadState();
      renderAll();
      if (state.modal.productId && $('#product-modal') && $('#product-modal').classList.contains('is-open')) {
        renderProductModal();
      }
      if (state.view === 'checkout' && !state.checkout.lastOrder) renderCheckout();
      if (state.view === 'admin') renderAdmin();
    });
  }

  /* ---------------- Editorial scroll reveal & parallax ---------------- */
  function initScrollAnimations() {
    if (IS_MARKET) return;
    const progressEl = $('#scroll-progress');
    const heroImg = $('#hero-image');
    const heroSection = $('#beranda');
    const reveals = $$('.reveal');

    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('is-visible'));
    } else {
      const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.22, rootMargin: '0px 0px -48px 0px' });

      reveals.forEach((el) => observer.observe(el));

      // Pastikan elemen hero langsung tampil mulus saat pertama dibuka
      setTimeout(() => {
        if (!heroSection) return;
        $$('.reveal', heroSection).forEach((el) => el.classList.add('is-visible'));
      }, 120);
    }

    let rafPending = false;
    const onScroll = () => {
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(() => {
        const y = window.scrollY || 0;
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        if (progressEl) {
          progressEl.style.transform = `scaleX(${Math.min(1, Math.max(0, y / max))})`;
        }
        if (!prefersReduced && heroImg && heroSection && state.view === 'home') {
          const h = heroSection.offsetHeight || window.innerHeight;
          if (y <= h * 1.2) {
            heroImg.style.transform = `translate3d(0, ${(y * 0.22).toFixed(1)}px, 0) scale(1.06)`;
          }
        }
        rafPending = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------------- Init ---------------- */
  function init() {
    const hero = $('#hero-image');
    if (hero) hero.src = SITE_ASSETS.hero;
    const guarantee = $('#guarantee-image');
    if (guarantee) guarantee.src = SITE_ASSETS.guarantee;

    loadState();
    bindEvents();
    renderAll();
    updateNav();
    initScrollAnimations();

    // Auto-buka detail produk bila datang dari link /toko?produk=...
    if (IS_MARKET) {
      const bannerEl = $('#market-banner');
      if (bannerEl) {
        bannerEl.addEventListener('mouseenter', () => { bannerPaused = true; });
        bannerEl.addEventListener('mouseleave', () => { bannerPaused = false; });
      }
      startBannerAutoSlide();
      const params = new URLSearchParams(window.location.search);
      const pid = params.get('produk');
      if (pid && findProduct(pid)) openProduct(pid);
    }
  }

  window.RuangSeduh = { imgFallback };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
