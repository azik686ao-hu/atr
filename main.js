/**
 * ==========================================================================
 * MIFsoat — FAQAT ENG YAXSHISIDAN
 * Core Horology Boutique Engine (main.js)
 * Architecture: Master Watch DB -> State Persistence -> Currency Converter ->
 *               Global Search -> Cart/Wishlist/Compare -> Modals & Checkout ->
 *               Home / Catalog (soat.html) / Promo (aksiya.html) Modules
 * ==========================================================================
 */

'use strict';

/* ==================== 1. MASTER HOROLOGY PRODUCT DATABASE ==================== */
const MIF_WATCHES = [
  {
    id: 'watch-101',
    name: 'Rolex Submariner Date Oystersteel',
    brand: 'rolex',
    brandLabel: 'Rolex',
    origin: 'swiss',
    movement: 'automatic',
    movementLabel: 'Avtomatik (Calibre 3235)',
    size: '41mm',
    color: 'black',
    colorLabel: 'Obsidian Black Dial',
    price: 11850,
    oldPrice: null,
    rating: 5.0,
    reviews: 32,
    badge: 'SWISS FLAGMAN',
    sapphire: true,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=700&q=85',
    specs: {
      case: '41 mm • 904L Oystersteel zanglamaydigan po\'lat',
      calibre: 'Rolex Perpetual Calibre 3235 (70 soat quvvat)',
      glass: 'Tirnalmas Sapphire Crystal + Cyclops linza',
      water: '300 metr / 1000 fut (Triplock himoya)',
      warranty: '24 oy MIFsoat & 5 yil Xalqaro Rolex Kafolat'
    }
  },
  {
    id: 'watch-102',
    name: 'Omega Speedmaster Moonwatch',
    brand: 'omega',
    brandLabel: 'Omega',
    origin: 'swiss',
    movement: 'chronograph',
    movementLabel: 'Xronograf (Calibre 3861)',
    size: '42mm',
    color: 'black',
    colorLabel: 'Matte Step Black Dial',
    price: 6890,
    oldPrice: 7350,
    rating: 4.9,
    reviews: 27,
    badge: 'MOONWATCH',
    sapphire: true,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=700&q=85',
    specs: {
      case: '42 mm • 316L Po\'lat + Anodlangan taximetr bezeli',
      calibre: 'Co-Axial Master Chronometer Calibre 3861',
      glass: 'Ikki tomonlama Sapphire Crystal (Sapphire Sandwich)',
      water: '50 metr / 167 fut',
      warranty: '24 oy MIFsoat & METAS Master Chronometer Sertifikat'
    }
  },
  {
    id: 'watch-103',
    name: 'Tissot PRX Powermatic 80 Black',
    brand: 'tissot',
    brandLabel: 'Tissot',
    origin: 'swiss',
    movement: 'automatic',
    movementLabel: 'Avtomatik (Powermatic 80)',
    size: '40mm',
    color: 'black',
    colorLabel: 'Embossed Waffle Black',
    price: 745,
    oldPrice: null,
    rating: 4.9,
    reviews: 54,
    badge: 'POWERMATIC 80',
    sapphire: true,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=700&q=85',
    specs: {
      case: '40 mm • Integratsiyalashgan 316L Po\'lat korpus',
      calibre: 'Swiss Automatic Powermatic 80 (Nivachron spiral)',
      glass: 'Antireflektiv qoplamali Sapphire Crystal',
      water: '100 metr / 330 fut',
      warranty: '24 oy Rasmiy MIFsoat & Tissot Kafolat'
    }
  },
  {
    id: 'watch-104',
    name: 'Seiko Presage Automatic White',
    brand: 'seiko',
    brandLabel: 'Seiko',
    origin: 'japan',
    movement: 'automatic',
    movementLabel: 'Avtomatik (Calibre 4R35)',
    size: '40mm',
    color: 'white',
    colorLabel: 'Pure Sunburst White',
    price: 460,
    oldPrice: 520,
    rating: 4.8,
    reviews: 41,
    badge: 'JAPAN MADE',
    sapphire: false,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=700&q=85',
    specs: {
      case: '40.5 mm • Po\'lat korpus + Tabiiy qora charm tasma',
      calibre: 'Seiko In-House Automatic 4R35 (41 soat quvvat)',
      glass: 'Box-Shaped Hardlex Kristall shisha',
      water: '50 metr / 5 bar',
      warranty: '24 oy Rasmiy MIFsoat Kafolat'
    }
  },
  {
    id: 'watch-105',
    name: 'Cartier Santos de Cartier Steel',
    brand: 'cartier',
    brandLabel: 'Cartier',
    origin: 'swiss',
    movement: 'automatic',
    movementLabel: 'Avtomatik (Calibre 1847 MC)',
    size: '38mm',
    color: 'white',
    colorLabel: 'Silvered Opaline Roman',
    price: 7450,
    oldPrice: null,
    rating: 5.0,
    reviews: 18,
    badge: 'ICONIC LUXURY',
    sapphire: true,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=700&q=85',
    specs: {
      case: '35.1 × 41.9 mm • QuickSwitch po\'lat + charm tasma',
      calibre: 'Cartier Manufacture Calibre 1847 MC',
      glass: 'Sapphire Crystal + Ko\'k shpinel toj',
      water: '100 metr / 10 bar',
      warranty: '24 oy MIFsoat & Cartier Care'
    }
  },
  {
    id: 'watch-106',
    name: 'G-Shock GM-B2100BD Full Metal',
    brand: 'casio',
    brandLabel: 'Casio G-Shock',
    origin: 'japan',
    movement: 'quartz',
    movementLabel: 'Tough Solar / Bluetooth',
    size: '42mm',
    color: 'black',
    colorLabel: 'Black Ion-Plated Steel',
    price: 580,
    oldPrice: 660,
    rating: 4.9,
    reviews: 63,
    badge: 'TOUGH SOLAR',
    sapphire: false,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=700&q=85',
    specs: {
      case: '44.4 mm • Zarbaga chidamli Full Metal Black po\'lat',
      calibre: 'Casio Tough Solar + Smartphone Link Bluetooth',
      glass: 'Mineral Kristall + Neobrite yoritish',
      water: '200 metr / 20 bar (Professional Diver)',
      warranty: '24 oy Rasmiy MIFsoat Kafolat'
    }
  },
  {
    id: 'watch-107',
    name: 'Patek Philippe Nautilus Steel',
    brand: 'patek',
    brandLabel: 'Patek Philippe',
    origin: 'swiss',
    movement: 'automatic',
    movementLabel: 'Avtomatik (Calibre 26-330 S C)',
    size: '40mm',
    color: 'graphite',
    colorLabel: 'Horizontal Embossed Anthracite',
    price: 34900,
    oldPrice: null,
    rating: 5.0,
    reviews: 9,
    badge: 'HAUTE HORLOGERIE',
    sapphire: true,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&w=700&q=85',
    specs: {
      case: '40 mm • 8.3 mm o\'ta yupqa qo\'lda sayqallangan po\'lat',
      calibre: 'Calibre 26-330 S C (21K Oltin rotor)',
      glass: 'Sapphire Crystal old va orqa qopqoq',
      water: '120 metr / 12 bar',
      warranty: '24 oy MIFsoat VIP & Patek Philippe Seal'
    }
  },
  {
    id: 'watch-108',
    name: 'TAG Heuer Carrera Chronograph',
    brand: 'tagheuer',
    brandLabel: 'TAG Heuer',
    origin: 'swiss',
    movement: 'chronograph',
    movementLabel: 'Xronograf (Calibre Heuer 02)',
    size: '42mm',
    color: 'black',
    colorLabel: 'Black Sunray Brushed',
    price: 5450,
    oldPrice: 5900,
    rating: 4.8,
    reviews: 21,
    badge: 'HEUER 02',
    sapphire: true,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=700&q=85',
    specs: {
      case: '42 mm • Sayqallangan po\'lat + Alligator charm tasma',
      calibre: 'In-House Calibre Heuer 02 (80 soat quvvat)',
      glass: 'Ikki tomonlama antireflektiv Sapphire Crystal',
      water: '100 metr / 10 bar',
      warranty: '24 oy Rasmiy MIFsoat Kafolat'
    }
  },
  {
    id: 'watch-109',
    name: 'Rolex Cosmograph Daytona Panda',
    brand: 'rolex',
    brandLabel: 'Rolex',
    origin: 'swiss',
    movement: 'chronograph',
    movementLabel: 'Xronograf (Calibre 4131)',
    size: '40mm',
    color: 'white',
    colorLabel: 'White Lacquer & Black Rings',
    price: 28500,
    oldPrice: null,
    rating: 5.0,
    reviews: 14,
    badge: 'PANDA DIAL',
    sapphire: true,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?auto=format&fit=crop&w=700&q=85',
    specs: {
      case: '40 mm • Oystersteel + Qora Cerachrom bezeli',
      calibre: 'Rolex Manufacture Calibre 4131 (72 soat quvvat)',
      glass: 'Tirnalmas Sapphire Crystal',
      water: '100 metr / 330 fut',
      warranty: '24 oy MIFsoat & 5 yil Xalqaro Rolex Kafolat'
    }
  },
  {
    id: 'watch-110',
    name: 'Omega Seamaster Aqua Terra 150M',
    brand: 'omega',
    brandLabel: 'Omega',
    origin: 'swiss',
    movement: 'automatic',
    movementLabel: 'Avtomatik (Calibre 8900)',
    size: '41mm',
    color: 'silver',
    colorLabel: 'Silvery Teak Pattern Dial',
    price: 6150,
    oldPrice: null,
    rating: 4.9,
    reviews: 25,
    badge: 'CO-AXIAL 8900',
    sapphire: true,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?auto=format&fit=crop&w=700&q=85',
    specs: {
      case: '41 mm • Simmetrik 316L Po\'lat korpus va bilaguzuk',
      calibre: 'Omega Co-Axial Master Chronometer 8900',
      glass: 'Gumbazsimon Sapphire Crystal (15,000 Gauss)',
      water: '150 metr / 500 fut',
      warranty: '24 oy MIFsoat & 5 yil Omega Kafolat'
    }
  },
  {
    id: 'watch-111',
    name: 'Tissot Gentleman Titanium',
    brand: 'tissot',
    brandLabel: 'Tissot',
    origin: 'swiss',
    movement: 'quartz',
    movementLabel: 'Shveytsariya Kvarsi (EOL)',
    size: '40mm',
    color: 'silver',
    colorLabel: 'Brushed Titanium Silver',
    price: 495,
    oldPrice: 550,
    rating: 4.8,
    reviews: 38,
    badge: 'ULTRA-LIGHT TITANIUM',
    sapphire: true,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1533139502658-0198f920d8e8?auto=format&fit=crop&w=700&q=85',
    specs: {
      case: '40 mm • Gipoallergen sof Titan korpus va bilaguzuk',
      calibre: 'Swiss Quartz ETA F06.115 (Batareya indikatori)',
      glass: 'Tirnalmas Sapphire Crystal',
      water: '100 metr / 330 fut',
      warranty: '24 oy Rasmiy MIFsoat Kafolat'
    }
  },
  {
    id: 'watch-112',
    name: 'Grand Seiko Heritage Spring Drive',
    brand: 'seiko',
    brandLabel: 'Grand Seiko',
    origin: 'japan',
    movement: 'automatic',
    movementLabel: 'Spring Drive (Calibre 9R65)',
    size: '41mm',
    color: 'white',
    colorLabel: 'Snowflake Textured White',
    price: 6300,
    oldPrice: null,
    rating: 5.0,
    reviews: 16,
    badge: 'SPRING DRIVE',
    sapphire: true,
    inStock: true,
    image: 'https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&w=700&q=85',
    specs: {
      case: '41 mm • High-Intensity Titanium + Zaratsu sayqal',
      calibre: 'Grand Seiko Spring Drive 9R65 (±1 sek/kun aniqlik)',
      glass: 'Dual-Curved Sapphire Crystal',
      water: '100 metr / 10 bar',
      warranty: '24 oy MIFsoat & Grand Seiko Xalqaro Kafolat'
    }
  }
];

/* ==================== 2. GLOBAL APPLICATION STATE ==================== */
const UZS_EXCHANGE_RATE = 12850; // 1 USD = 12,850 UZS

const AppState = {
  currency: localStorage.getItem('mifsoat_currency') || 'USD',
  cart: JSON.parse(localStorage.getItem('mifsoat_cart')) || [],
  wishlist: JSON.parse(localStorage.getItem('mifsoat_wishlist')) || [],
  compare: JSON.parse(localStorage.getItem('mifsoat_compare')) || [],
  promoCode: localStorage.getItem('mifsoat_promo') || '',
  currentSlide: 0,
  slideTimer: null
};

function saveAppState() {
  localStorage.setItem('mifsoat_currency', AppState.currency);
  localStorage.setItem('mifsoat_cart', JSON.stringify(AppState.cart));
  localStorage.setItem('mifsoat_wishlist', JSON.stringify(AppState.wishlist));
  localStorage.setItem('mifsoat_compare', JSON.stringify(AppState.compare));
  localStorage.setItem('mifsoat_promo', AppState.promoCode);
}

/* ==================== 3. CURRENCY & NOTIFICATION UTILITIES ==================== */
function formatMoney(usdAmount) {
  const value = Number(usdAmount) || 0;
  if (AppState.currency === 'UZS') {
    const uzs = Math.round(value * UZS_EXCHANGE_RATE);
    return uzs.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + " so'm";
  }
  return '$' + value.toLocaleString('en-US');
}

function updateAllDisplayedPrices() {
  document.querySelectorAll('[data-usd]').forEach((el) => {
    const usdVal = parseFloat(el.getAttribute('data-usd'));
    if (!isNaN(usdVal)) {
      el.textContent = formatMoney(usdVal);
    }
  });

  document.querySelectorAll('.currency-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.currency === AppState.currency);
  });

  renderCartDrawer();
  renderWishlistDrawer();
  if (typeof window.updateTradeInCalculation === 'function') window.updateTradeInCalculation();
  if (typeof window.updateInstallmentCalculation === 'function') window.updateInstallmentCalculation();
}

function showToast(message, icon = 'bx-check-circle') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="bx ${icon}"></i><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.25s ease';
    setTimeout(() => toast.remove(), 260);
  }, 3200);
}

function getWatchById(id) {
  return MIF_WATCHES.find((w) => w.id === id);
}

/* ==================== 4. HEADER, NAVIGATION & GLOBAL SEARCH ==================== */
function initHeaderAndSearch() {
  const header = document.getElementById('mainHeader');
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const navMenu = document.getElementById('navMenu');

  window.addEventListener('scroll', () => {
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 20);
    }
  });

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
    });
  }

  // Currency Toggle (USD / UZS)
  document.querySelectorAll('.currency-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      AppState.currency = btn.dataset.currency;
      saveAppState();
      updateAllDisplayedPrices();
      showToast(`Valyuta ${AppState.currency} rejimiga o'tkazildi`, 'bx-dollar-circle');
    });
  });

  // Search Overlay
  const searchOverlay = document.getElementById('searchOverlay');
  const openSearchBtn = document.getElementById('openSearchBtn');
  const closeSearchBtn = document.getElementById('closeSearchBtn');
  const searchInput = document.getElementById('globalSearchInput');
  const clearSearchBtn = document.getElementById('clearSearchInput');
  const resultsContainer = document.getElementById('liveSearchResults');

  function openSearch() {
    if (!searchOverlay) return;
    searchOverlay.classList.add('open');
    document.body.classList.add('no-scroll');
    setTimeout(() => searchInput && searchInput.focus(), 100);
    renderLiveSearchResults('');
  }

  function closeSearch() {
    if (!searchOverlay) return;
    searchOverlay.classList.remove('open');
    document.body.classList.remove('no-scroll');
  }

  if (openSearchBtn) openSearchBtn.addEventListener('click', openSearch);
  if (closeSearchBtn) closeSearchBtn.addEventListener('click', closeSearch);

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearch();
    }
    if (e.key === 'Escape') {
      closeSearch();
      closeAllDrawersAndModals();
    }
  });

  if (clearSearchBtn && searchInput) {
    clearSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      searchInput.focus();
      renderLiveSearchResults('');
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      renderLiveSearchResults(e.target.value.trim());
    });
  }

  document.querySelectorAll('.tag-chip[data-search]').forEach((chip) => {
    chip.addEventListener('click', () => {
      if (searchInput) {
        searchInput.value = chip.dataset.search;
        renderLiveSearchResults(chip.dataset.search);
      }
    });
  });

  function renderLiveSearchResults(query) {
    if (!resultsContainer) return;
    const q = query.toLowerCase();
    const matched = q
      ? MIF_WATCHES.filter(
          (w) =>
            w.name.toLowerCase().includes(q) ||
            w.brandLabel.toLowerCase().includes(q) ||
            w.movementLabel.toLowerCase().includes(q) ||
            w.size.toLowerCase().includes(q) ||
            w.colorLabel.toLowerCase().includes(q)
        )
      : MIF_WATCHES.slice(0, 4);

    if (matched.length === 0) {
      resultsContainer.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 36px; border: 1px dashed #d4d4d8; border-radius: 12px;">
          <p style="font-weight: 700; margin-bottom: 6px;">"${query}" bo'yicha qo'l soati topilmadi</p>
          <span style="font-size: 0.85rem; color: #71717a;">Rolex, Omega, Tissot, Seiko yoki G-Shock so'zlarini kiriting.</span>
        </div>
      `;
      return;
    }

    resultsContainer.innerHTML = matched
      .map(
        (watch) => `
        <div class="product-card">
          <a href="soat.html?product=${watch.id}" class="product-card__media" style="height: 175px;">
            <img src="${watch.image}" alt="${watch.name}" />
          </a>
          <div class="product-card__body" style="padding: 14px;">
            <div class="product-card__meta"><span>${watch.brandLabel}</span><span>•</span><span>${watch.size}</span></div>
            <h4 class="product-card__title" style="font-size: 0.95rem;">
              <a href="soat.html?product=${watch.id}">${watch.name}</a>
            </h4>
            <div class="product-card__footer" style="padding-top: 10px;">
              <span class="current-price" style="font-size: 1.05rem;">${formatMoney(watch.price)}</span>
              <button type="button" class="btn btn--dark btn--sm add-to-cart-btn" data-id="${watch.id}">
                Savatga
              </button>
            </div>
          </div>
        </div>
      `
      )
      .join('');
  }
}

/* ==================== 5. CART, WISHLIST & COMPARE ENGINE ==================== */
function addToCart(watchId, qty = 1) {
  const watch = getWatchById(watchId);
  if (!watch) return;

  const existing = AppState.cart.find((item) => item.id === watchId);
  if (existing) {
    existing.qty += qty;
  } else {
    AppState.cart.push({ id: watchId, qty });
  }

  saveAppState();
  updateBadges();
  renderCartDrawer();
  showToast(`"${watch.name}" savatchaga qo'shildi`, 'bx-shopping-bag');
}

function updateCartQty(watchId, delta) {
  const idx = AppState.cart.findIndex((item) => item.id === watchId);
  if (idx === -1) return;

  AppState.cart[idx].qty += delta;
  if (AppState.cart[idx].qty <= 0) {
    AppState.cart.splice(idx, 1);
  }

  saveAppState();
  updateBadges();
  renderCartDrawer();
}

function removeFromCart(watchId) {
  AppState.cart = AppState.cart.filter((item) => item.id !== watchId);
  saveAppState();
  updateBadges();
  renderCartDrawer();
}

function toggleWishlist(watchId) {
  const watch = getWatchById(watchId);
  if (!watch) return;

  const exists = AppState.wishlist.includes(watchId);
  if (exists) {
    AppState.wishlist = AppState.wishlist.filter((id) => id !== watchId);
    showToast(`"${watch.name}" sevimlilardan olib tashlandi`, 'bx-heart');
  } else {
    AppState.wishlist.push(watchId);
    showToast(`"${watch.name}" sevimlilarga saqlandi`, 'bxs-heart');
  }

  saveAppState();
  updateBadges();
  syncCardActionStates();
  renderWishlistDrawer();
}

function toggleCompare(watchId) {
  const watch = getWatchById(watchId);
  if (!watch) return;

  const exists = AppState.compare.includes(watchId);
  if (exists) {
    AppState.compare = AppState.compare.filter((id) => id !== watchId);
    showToast(`"${watch.name}" taqqoslashdan chiqarildi`, 'bx-git-compare');
  } else {
    if (AppState.compare.length >= 3) {
      AppState.compare.shift();
    }
    AppState.compare.push(watchId);
    showToast(`"${watch.name}" taqqoslashga qo'shildi (${AppState.compare.length}/3)`, 'bx-git-compare');
  }

  saveAppState();
  updateBadges();
  syncCardActionStates();
}

function updateBadges() {
  const totalCartItems = AppState.cart.reduce((sum, item) => sum + item.qty, 0);

  const cartBadge = document.getElementById('cartCount');
  const drawerCartBadge = document.getElementById('drawerCartCount');
  const wishBadge = document.getElementById('wishlistCount');
  const drawerWishBadge = document.getElementById('drawerWishlistCount');
  const compareBadge = document.getElementById('compareCount');

  if (cartBadge) cartBadge.textContent = totalCartItems;
  if (drawerCartBadge) drawerCartBadge.textContent = totalCartItems;
  if (wishBadge) wishBadge.textContent = AppState.wishlist.length;
  if (drawerWishBadge) drawerWishBadge.textContent = AppState.wishlist.length;
  if (compareBadge) compareBadge.textContent = AppState.compare.length;
}

function syncCardActionStates() {
  document.querySelectorAll('.wishlist-toggle').forEach((btn) => {
    const active = AppState.wishlist.includes(btn.dataset.id);
    btn.classList.toggle('active', active);
    const icon = btn.querySelector('i');
    if (icon) icon.className = active ? 'bx bxs-heart' : 'bx bx-heart';
  });

  document.querySelectorAll('.compare-toggle').forEach((btn) => {
    const active = AppState.compare.includes(btn.dataset.id);
    btn.classList.toggle('active', active);
  });
}

function renderCartDrawer() {
  const container = document.getElementById('cartItemsContainer');
  const totalEl = document.getElementById('cartTotalPrice');
  const footer = document.getElementById('cartDrawerFooter');
  if (!container) return;

  if (AppState.cart.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 60px 16px;">
        <i class="bx bx-time-five" style="font-size: 3.2rem; color: #a1a1aa; margin-bottom: 12px;"></i>
        <h4 style="margin-bottom: 6px;">Savatchangiz hozircha bo'sh</h4>
        <p style="font-size: 0.86rem; color: #71717a; margin-bottom: 22px;">Kolleksiyadan o'zingizga mos original qo'l soatini tanlang.</p>
        <a href="soat.html" class="btn btn--dark btn--sm">Soatlarni ko'rish</a>
      </div>
    `;
    if (footer) footer.classList.add('hidden');
    return;
  }

  if (footer) footer.classList.remove('hidden');
  let subtotalUsd = 0;

  container.innerHTML = AppState.cart
    .map((item) => {
      const watch = getWatchById(item.id);
      if (!watch) return '';
      subtotalUsd += watch.price * item.qty;

      return `
        <div class="cart-item">
          <img src="${watch.image}" alt="${watch.name}" class="cart-item__img" />
          <div class="cart-item__info">
            <h4 class="cart-item__title">${watch.name}</h4>
            <div class="cart-item__price">${formatMoney(watch.price)} × ${item.qty}</div>
            <div class="cart-item__controls">
              <div class="qty-stepper">
                <button type="button" class="cart-qty-dec" data-id="${watch.id}">−</button>
                <span>${item.qty}</span>
                <button type="button" class="cart-qty-inc" data-id="${watch.id}">+</button>
              </div>
              <button type="button" class="remove-item-btn cart-remove-btn" data-id="${watch.id}">O'chirish</button>
            </div>
          </div>
        </div>
      `;
    })
    .join('');

  if (totalEl) {
    totalEl.textContent = formatMoney(subtotalUsd);
  }
}

function renderWishlistDrawer() {
  const container = document.getElementById('wishlistItemsContainer');
  if (!container) return;

  if (AppState.wishlist.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 60px 16px;">
        <i class="bx bx-heart" style="font-size: 3.2rem; color: #a1a1aa; margin-bottom: 12px;"></i>
        <h4 style="margin-bottom: 6px;">Sevimlilar ro'yxati bo'sh</h4>
        <p style="font-size: 0.86rem; color: #71717a;">Yoqtirgan qo'l soatlaringizni yurakcha tugmasi orqali saqlab qo'ying.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = AppState.wishlist
    .map((id) => {
      const watch = getWatchById(id);
      if (!watch) return '';
      return `
        <div class="cart-item">
          <img src="${watch.image}" alt="${watch.name}" class="cart-item__img" />
          <div class="cart-item__info">
            <h4 class="cart-item__title">${watch.name}</h4>
            <div class="cart-item__price">${formatMoney(watch.price)}</div>
            <div class="cart-item__controls">
              <button type="button" class="btn btn--dark btn--sm add-to-cart-btn" data-id="${watch.id}">Savatga</button>
              <button type="button" class="remove-item-btn wishlist-toggle" data-id="${watch.id}">O'chirish</button>
            </div>
          </div>
        </div>
      `;
    })
    .join('');
}

/* ==================== 6. QUICK VIEW, COMPARE & EXPRESS CHECKOUT ==================== */
function openQuickView(watchId) {
  const watch = getWatchById(watchId);
  const modal = document.getElementById('quickViewModal');
  const content = document.getElementById('quickViewContent');
  if (!watch || !modal || !content) return;

  content.innerHTML = `
    <div class="qv-grid">
      <div>
        <img src="${watch.image}" alt="${watch.name}" class="qv-grid__img" />
      </div>
      <div>
        <span class="badge badge--black" style="margin-bottom: 10px;">${watch.badge}</span>
        <h2 style="font-size: 1.55rem; margin-bottom: 6px;">${watch.name}</h2>
        <div style="display: flex; align-items: center; gap: 8px; font-size: 0.86rem; color: #71717a; margin-bottom: 14px;">
          <span><i class="bx bxs-star" style="color: #0a0a0a;"></i> ${watch.rating} (${watch.reviews} sharh)</span>
          <span>•</span>
          <span>100% Original Sertifikatli ✓</span>
        </div>
        <div style="margin-bottom: 16px;">
          <span class="current-price current-price--lg">${formatMoney(watch.price)}</span>
          ${watch.oldPrice ? `<span class="old-price" style="margin-left: 8px;">${formatMoney(watch.oldPrice)}</span>` : ''}
        </div>
        <ul class="qv-specs">
          <li><span>Korpus:</span><strong>${watch.specs.case}</strong></li>
          <li><span>Kalibr:</span><strong>${watch.specs.calibre}</strong></li>
          <li><span>Shisha:</span><strong>${watch.specs.glass}</strong></li>
          <li><span>Suv himoyasi:</span><strong>${watch.specs.water}</strong></li>
          <li><span>Kafolat:</span><strong>${watch.specs.warranty}</strong></li>
        </ul>
        <div style="display: flex; gap: 10px;">
          <button type="button" class="btn btn--dark" style="flex: 1;" onclick="addToCart('${watch.id}'); closeAllDrawersAndModals();">
            <i class="bx bx-shopping-bag"></i> Savatchaga qo'shish
          </button>
          <button type="button" class="btn btn--outline" onclick="toggleWishlist('${watch.id}')">
            <i class="bx bx-heart"></i>
          </button>
        </div>
      </div>
    </div>
  `;

  modal.classList.add('open');
  document.body.classList.add('no-scroll');
}

function openCompareModal() {
  const modal = document.getElementById('compareModal');
  const content = document.getElementById('compareContent');
  if (!modal || !content) return;

  if (AppState.compare.length === 0) {
    content.innerHTML = `
      <div style="text-align: center; padding: 52px 16px;">
        <i class="bx bx-git-compare" style="font-size: 3rem; color: #a1a1aa; margin-bottom: 12px;"></i>
        <h4>Taqqoslash uchun qo'l soatlari tanlanmagan</h4>
        <p style="font-size: 0.88rem; color: #71717a; margin-top: 6px;">Soat kartochkasidagi taqqoslash belgisini bosib 3 tagacha modelni solishtiring.</p>
      </div>
    `;
  } else {
    const items = AppState.compare.map(getWatchById).filter(Boolean);
    content.innerHTML = `
      <div style="overflow-x: auto;">
        <table class="compare-table">
          <thead>
            <tr>
              <th>Xususiyat</th>
              ${items
                .map(
                  (w) => `
                <td>
                  <img src="${w.image}" alt="${w.name}" style="width: 115px; height: 115px; border-radius: 8px; margin-bottom: 10px;" />
                  <strong style="display: block; font-size: 0.96rem;">${w.name}</strong>
                  <span style="font-weight: 800; display: block; margin-block: 6px;">${formatMoney(w.price)}</span>
                  <button type="button" class="btn btn--dark btn--sm add-to-cart-btn" data-id="${w.id}">Savatga</button>
                </td>
              `
                )
                .join('')}
            </tr>
          </thead>
          <tbody>
            <tr><th>Brend</th>${items.map((w) => `<td>${w.brandLabel}</td>`).join('')}</tr>
            <tr><th>Mexanizm</th>${items.map((w) => `<td>${w.movementLabel}</td>`).join('')}</tr>
            <tr><th>Korpus</th>${items.map((w) => `<td>${w.specs.case}</td>`).join('')}</tr>
            <tr><th>Kalibr</th>${items.map((w) => `<td>${w.specs.calibre}</td>`).join('')}</tr>
            <tr><th>Shisha</th>${items.map((w) => `<td>${w.specs.glass}</td>`).join('')}</tr>
            <tr><th>Suv himoyasi</th>${items.map((w) => `<td>${w.specs.water}</td>`).join('')}</tr>
            <tr><th>Kafolat</th>${items.map((w) => `<td>${w.specs.warranty}</td>`).join('')}</tr>
          </tbody>
        </table>
      </div>
    `;
  }

  modal.classList.add('open');
  document.body.classList.add('no-scroll');
}

function openCheckoutModal() {
  const modal = document.getElementById('quickViewModal');
  const content = document.getElementById('quickViewContent');
  if (!modal || !content) return;

  const subtotal = AppState.cart.reduce((sum, item) => {
    const w = getWatchById(item.id);
    return sum + (w ? w.price * item.qty : 0);
  }, 0);

  closeAllDrawersAndModals();

  content.innerHTML = `
    <div style="max-width: 520px; margin: 0 auto;">
      <span class="badge badge--black" style="margin-bottom: 10px;">MIFSOAT CONCIERGE CHECKOUT</span>
      <h2 style="font-size: 1.6rem; margin-bottom: 8px;">Buyurtmani rasmiylashtirish</h2>
      <p style="font-size: 0.88rem; color: #71717a; margin-bottom: 22px;">
        Jami to'lov summasi: <strong style="color: #0a0a0a;">${formatMoney(subtotal)}</strong> (Sug'urtalangan bepul yetkazish va bilaguzuk moslash kiritilgan)
      </p>
      <form id="mifWatchCheckoutForm">
        <div class="form-group">
          <label style="color: #0a0a0a;">Ism va familiyangiz *</label>
          <input type="text" class="form-control" style="background: #fff; color: #0a0a0a; border-color: #d4d4d8;" placeholder="Masalan: Azamat Odiljonov" required />
        </div>
        <div class="form-group">
          <label style="color: #0a0a0a;">Telefon raqamingiz *</label>
          <input type="tel" class="form-control" style="background: #fff; color: #0a0a0a; border-color: #d4d4d8;" placeholder="+998 (90) 123-45-67" required />
        </div>
        <div class="form-group">
          <label style="color: #0a0a0a;">Yetkazib berish manzili yoki Butikdan olib ketish</label>
          <input type="text" class="form-control" style="background: #fff; color: #0a0a0a; border-color: #d4d4d8;" placeholder="Toshkent sh., tuman, ko'cha yoki Amir Temur 108 butik" required />
        </div>
        <div class="form-group">
          <label style="color: #0a0a0a;">Promokod (ixtiyoriy)</label>
          <input type="text" id="checkoutPromoInput" class="form-control" style="background: #fff; color: #0a0a0a; border-color: #d4d4d8;" value="${AppState.promoCode}" placeholder="MIFSOAT26" />
        </div>
        <button type="submit" class="btn btn--dark btn--block btn--lg">
          Buyurtmani tasdiqlash <i class="bx bx-check"></i>
        </button>
      </form>
    </div>
  `;

  modal.classList.add('open');
  document.body.classList.add('no-scroll');

  const form = document.getElementById('mifWatchCheckoutForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      AppState.cart = [];
      saveAppState();
      updateBadges();
      renderCartDrawer();
      closeAllDrawersAndModals();
      showToast('Buyurtmangiz qabul qilindi! Soatsoz konsultantimiz 5 daqiqada bog\'lanadi.', 'bx-check-double');
    });
  }
}

function closeAllDrawersAndModals() {
  document.querySelectorAll('.drawer.open, .modal.open').forEach((el) => el.classList.remove('open'));
  document.body.classList.remove('no-scroll');
}

function initDrawersAndModals() {
  const cartDrawer = document.getElementById('cartDrawer');
  const wishlistDrawer = document.getElementById('wishlistDrawer');

  const openCartBtn = document.getElementById('openCartBtn');
  const openWishlistBtn = document.getElementById('openWishlistBtn');
  const openCompareBtn = document.getElementById('openCompareBtn');
  const openAuthBtn = document.getElementById('openAuthBtn');
  const checkoutBtn = document.getElementById('checkoutBtn');

  if (openCartBtn && cartDrawer) {
    openCartBtn.addEventListener('click', () => {
      renderCartDrawer();
      cartDrawer.classList.add('open');
      document.body.classList.add('no-scroll');
    });
  }

  if (openWishlistBtn && wishlistDrawer) {
    openWishlistBtn.addEventListener('click', () => {
      renderWishlistDrawer();
      wishlistDrawer.classList.add('open');
      document.body.classList.add('no-scroll');
    });
  }

  if (openCompareBtn) {
    openCompareBtn.addEventListener('click', openCompareModal);
  }

  if (openAuthBtn) {
    openAuthBtn.addEventListener('click', () => {
      showToast('MIFsoat Collectors Club: Shaxsiy kabinet SMS-kod orqali faollashadi', 'bx-user-check');
    });
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', openCheckoutModal);
  }

  // Global Delegated Listener for Watch Cards & Drawers
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-drawer]') || e.target.closest('[data-close-modal]')) {
      closeAllDrawersAndModals();
      return;
    }

    const addCartBtn = e.target.closest('.add-to-cart-btn');
    if (addCartBtn) {
      addToCart(addCartBtn.dataset.id);
      return;
    }

    const wishBtn = e.target.closest('.wishlist-toggle');
    if (wishBtn) {
      toggleWishlist(wishBtn.dataset.id);
      return;
    }

    const compareBtn = e.target.closest('.compare-toggle');
    if (compareBtn) {
      toggleCompare(compareBtn.dataset.id);
      return;
    }

    const qvBtn = e.target.closest('.quick-view-btn');
    if (qvBtn) {
      openQuickView(qvBtn.dataset.id);
      return;
    }

    const decBtn = e.target.closest('.cart-qty-dec');
    if (decBtn) {
      updateCartQty(decBtn.dataset.id, -1);
      return;
    }

    const incBtn = e.target.closest('.cart-qty-inc');
    if (incBtn) {
      updateCartQty(incBtn.dataset.id, 1);
      return;
    }

    const remBtn = e.target.closest('.cart-remove-btn');
    if (remBtn) {
      removeFromCart(remBtn.dataset.id);
    }
  });
}

/* ==================== 7. HOME PAGE: HERO SLIDER, TABS & TRADE-IN ==================== */
function initHomePageFeatures() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  const prevBtn = document.getElementById('prevSlideBtn');
  const nextBtn = document.getElementById('nextSlideBtn');

  function goToSlide(index) {
    if (slides.length === 0) return;
    AppState.currentSlide = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === AppState.currentSlide));
    dots.forEach((d, i) => d.classList.toggle('active', i === AppState.currentSlide));
  }

  if (slides.length > 0) {
    if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(AppState.currentSlide - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(AppState.currentSlide + 1));
    dots.forEach((dot) => {
      dot.addEventListener('click', () => goToSlide(Number(dot.dataset.target)));
    });

    AppState.slideTimer = setInterval(() => goToSlide(AppState.currentSlide + 1), 6500);
  }

  // Home Featured Filter Tabs
  const homeTabs = document.querySelectorAll('#homeProductTabs .filter-tab');
  const homeCards = document.querySelectorAll('#homeProductsGrid .product-card');

  homeTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      homeTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.dataset.filter;

      homeCards.forEach((card) => {
        const match =
          filter === 'all' || card.dataset.origin === filter || card.dataset.movement === filter;
        card.style.display = match ? 'flex' : 'none';
      });
    });
  });

  // Watch Trade-In Calculator
  const tradeOld = document.getElementById('tradeOldModel');
  const tradeCond = document.getElementById('tradeCondition');
  const tradeTarget = document.getElementById('tradeTargetModel');
  const tradeForm = document.getElementById('tradeInCalculator');

  window.updateTradeInCalculation = function () {
    if (!tradeOld || !tradeCond || !tradeTarget) return;
    const baseOld = parseFloat(tradeOld.value);
    const mult = parseFloat(tradeCond.value);
    const targetPrice = parseFloat(tradeTarget.value);

    const estimatedOld = Math.round(baseOld * mult);
    const diff = Math.max(0, targetPrice - estimatedOld);

    const oldPriceEl = document.getElementById('estimatedOldPrice');
    const diffEl = document.getElementById('estimatedPayDiff');
    if (oldPriceEl) oldPriceEl.textContent = formatMoney(estimatedOld);
    if (diffEl) diffEl.textContent = formatMoney(diff);
  };

  if (tradeOld && tradeCond && tradeTarget) {
    [tradeOld, tradeCond, tradeTarget].forEach((el) =>
      el.addEventListener('change', window.updateTradeInCalculation)
    );
    window.updateTradeInCalculation();
  }

  if (tradeForm) {
    tradeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Soat Trade-In so\'rovingiz qabul qilindi! Ustaxona mutaxassisi bog\'lanadi.', 'bx-transfer');
    });
  }

  // Collectors Club Newsletter
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('newsletterEmail');
      if (emailInput) emailInput.value = '';
      showToast('MIFsoat Collectors Club a\'zoligi tasdiqlandi! $50 vaucher yuborildi.', 'bx-envelope');
    });
  }
}

/* ==================== 8. CATALOG PAGE (SOAT.HTML): FILTERS & SORTING ==================== */
function initCatalogPageFeatures() {
  const catalogGrid = document.getElementById('catalogProductsGrid');
  if (!catalogGrid) return;

  const searchInput = document.getElementById('catalogSearchInput');
  const brandCheckboxes = document.querySelectorAll('#brandFilterGroup input[type="checkbox"]');
  const movementCheckboxes = document.querySelectorAll('#movementFilterGroup input[type="checkbox"]');
  const brandPills = document.querySelectorAll('#quickBrandBar .brand-pill');
  const minPriceInput = document.getElementById('minPriceInput');
  const maxPriceInput = document.getElementById('maxPriceInput');
  const priceSlider = document.getElementById('priceRangeSlider');
  const sizeChips = document.querySelectorAll('#sizeFilterGroup .storage-chip');
  const colorSwatches = document.querySelectorAll('#colorFilterGroup .color-swatch');
  const discountCheckbox = document.getElementById('filterDiscountOnly');
  const sapphireCheckbox = document.getElementById('filterSapphireOnly');
  const sortSelect = document.getElementById('catalogSortSelect');
  const resultCountEl = document.getElementById('catalogResultCount');
  const emptyState = document.getElementById('emptyCatalogState');

  let selectedSize = null;
  let selectedColor = null;

  // Handle URL Query Parameters (?brand=rolex, ?movement=automatic, ?product=watch-101)
  const params = new URLSearchParams(window.location.search);
  const urlBrand = params.get('brand');
  const urlMovement = params.get('movement');
  const urlProduct = params.get('product');

  if (urlBrand) {
    brandCheckboxes.forEach((cb) => {
      cb.checked = cb.value === urlBrand;
    });
    brandPills.forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.brandPill === urlBrand);
    });
  }

  if (urlMovement) {
    movementCheckboxes.forEach((cb) => {
      cb.checked = cb.value === urlMovement;
    });
  }

  if (urlProduct) {
    setTimeout(() => openQuickView(urlProduct), 250);
  }

  function applyCatalogFilters() {
    const query = (searchInput ? searchInput.value : '').toLowerCase().trim();
    const checkedBrands = Array.from(brandCheckboxes)
      .filter((cb) => cb.checked)
      .map((cb) => cb.value);
    const checkedMovements = Array.from(movementCheckboxes)
      .filter((cb) => cb.checked)
      .map((cb) => cb.value);

    const minP = parseFloat(minPriceInput ? minPriceInput.value : 0) || 0;
    const maxP = parseFloat(maxPriceInput ? maxPriceInput.value : 50000) || 50000;
    const onlyDiscount = discountCheckbox ? discountCheckbox.checked : false;
    const onlySapphire = sapphireCheckbox ? sapphireCheckbox.checked : false;

    const cards = Array.from(catalogGrid.querySelectorAll('.product-card'));
    let visibleCount = 0;

    cards.forEach((card) => {
      const title = card.querySelector('.product-card__title').textContent.toLowerCase();
      const meta = card.querySelector('.product-card__meta').textContent.toLowerCase();
      const brand = card.dataset.brand;
      const movement = card.dataset.movement;
      const size = card.dataset.size;
      const color = card.dataset.color;
      const price = parseFloat(card.dataset.price) || 0;
      const isDiscount = card.dataset.discount === 'true';
      const isSapphire = card.dataset.sapphire === 'true';

      const matchesQuery = !query || title.includes(query) || meta.includes(query);
      const matchesBrand = checkedBrands.length === 0 || checkedBrands.includes(brand);
      const matchesMovement = checkedMovements.length === 0 || checkedMovements.includes(movement);
      const matchesPrice = price >= minP && price <= maxP;
      const matchesSize = !selectedSize || size === selectedSize;
      const matchesColor = !selectedColor || color === selectedColor;
      const matchesDiscount = !onlyDiscount || isDiscount;
      const matchesSapphire = !onlySapphire || isSapphire;

      const isVisible =
        matchesQuery &&
        matchesBrand &&
        matchesMovement &&
        matchesPrice &&
        matchesSize &&
        matchesColor &&
        matchesDiscount &&
        matchesSapphire;

      card.style.display = isVisible ? 'flex' : 'none';
      if (isVisible) visibleCount++;
    });

    if (resultCountEl) resultCountEl.textContent = visibleCount;
    if (emptyState) emptyState.classList.toggle('hidden', visibleCount > 0);
  }

  if (searchInput) searchInput.addEventListener('input', applyCatalogFilters);
  brandCheckboxes.forEach((cb) => cb.addEventListener('change', applyCatalogFilters));
  movementCheckboxes.forEach((cb) => cb.addEventListener('change', applyCatalogFilters));

  brandPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      brandPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      const val = pill.dataset.brandPill;
      brandCheckboxes.forEach((cb) => {
        cb.checked = val !== 'all' && cb.value === val;
      });
      applyCatalogFilters();
    });
  });

  if (priceSlider && maxPriceInput) {
    priceSlider.addEventListener('input', () => {
      maxPriceInput.value = priceSlider.value;
      applyCatalogFilters();
    });
  }

  if (minPriceInput) minPriceInput.addEventListener('input', applyCatalogFilters);
  if (maxPriceInput) maxPriceInput.addEventListener('input', applyCatalogFilters);

  document.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (minPriceInput) minPriceInput.value = btn.dataset.min;
      if (maxPriceInput) maxPriceInput.value = btn.dataset.max;
      if (priceSlider) priceSlider.value = btn.dataset.max;
      applyCatalogFilters();
    });
  });

  sizeChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const val = chip.dataset.size;
      selectedSize = selectedSize === val ? null : val;
      sizeChips.forEach((c) => c.classList.toggle('active', c.dataset.size === selectedSize));
      applyCatalogFilters();
    });
  });

  colorSwatches.forEach((swatch) => {
    swatch.addEventListener('click', () => {
      const val = swatch.dataset.color;
      selectedColor = selectedColor === val ? null : val;
      colorSwatches.forEach((s) => s.classList.toggle('active', s.dataset.color === selectedColor));
      applyCatalogFilters();
    });
  });

  if (discountCheckbox) discountCheckbox.addEventListener('change', applyCatalogFilters);
  if (sapphireCheckbox) sapphireCheckbox.addEventListener('change', applyCatalogFilters);

  // Sorting
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      const mode = sortSelect.value;
      const cards = Array.from(catalogGrid.querySelectorAll('.product-card'));
      cards.sort((a, b) => {
        const pA = parseFloat(a.dataset.price);
        const pB = parseFloat(b.dataset.price);
        const rA = parseFloat(a.dataset.rating);
        const rB = parseFloat(b.dataset.rating);
        if (mode === 'price-asc') return pA - pB;
        if (mode === 'price-desc') return pB - pA;
        if (mode === 'rating') return rB - rA;
        return 0;
      });
      cards.forEach((c) => catalogGrid.appendChild(c));
    });
  }

  // Grid / List View Switcher
  document.querySelectorAll('.view-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.view-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      catalogGrid.classList.toggle('list-view', btn.dataset.view === 'list');
    });
  });

  // Mobile Filter Drawer
  const sidebar = document.getElementById('catalogSidebar');
  const openFilterBtn = document.getElementById('openFilterDrawerBtn');
  const closeFilterBtn = document.getElementById('closeFilterDrawerBtn');

  if (openFilterBtn && sidebar) {
    openFilterBtn.addEventListener('click', () => sidebar.classList.add('open'));
  }
  if (closeFilterBtn && sidebar) {
    closeFilterBtn.addEventListener('click', () => sidebar.classList.remove('open'));
  }

  // Reset Filters
  function resetAllFilters() {
    if (searchInput) searchInput.value = '';
    brandCheckboxes.forEach((cb) => (cb.checked = false));
    movementCheckboxes.forEach((cb) => (cb.checked = false));
    brandPills.forEach((p, i) => p.classList.toggle('active', i === 0));
    if (minPriceInput) minPriceInput.value = 0;
    if (maxPriceInput) maxPriceInput.value = 40000;
    if (priceSlider) priceSlider.value = 40000;
    selectedSize = null;
    selectedColor = null;
    sizeChips.forEach((c) => c.classList.remove('active'));
    colorSwatches.forEach((s) => s.classList.remove('active'));
    if (discountCheckbox) discountCheckbox.checked = false;
    if (sapphireCheckbox) sapphireCheckbox.checked = false;
    applyCatalogFilters();
  }

  const resetBtn1 = document.getElementById('resetFiltersBtn');
  const resetBtn2 = document.getElementById('resetEmptyFiltersBtn');
  if (resetBtn1) resetBtn1.addEventListener('click', resetAllFilters);
  if (resetBtn2) resetBtn2.addEventListener('click', resetAllFilters);

  applyCatalogFilters();
}

/* ==================== 9. PROMO PAGE (AKSIYA.HTML): COUNTDOWN & INSTALLMENTS ==================== */
function initPromoPageFeatures() {
  const daysEl = document.getElementById('cdDays');
  const hoursEl = document.getElementById('cdHours');
  const minsEl = document.getElementById('cdMinutes');
  const secsEl = document.getElementById('cdSeconds');

  if (daysEl && hoursEl && minsEl && secsEl) {
    let remainingSeconds = 3 * 86400 + 14 * 3600 + 45 * 60 + 59;

    setInterval(() => {
      if (remainingSeconds <= 0) return;
      remainingSeconds--;

      const d = Math.floor(remainingSeconds / 86400);
      const h = Math.floor((remainingSeconds % 86400) / 3600);
      const m = Math.floor((remainingSeconds % 3600) / 60);
      const s = remainingSeconds % 60;

      daysEl.textContent = String(d).padStart(2, '0');
      hoursEl.textContent = String(h).padStart(2, '0');
      minsEl.textContent = String(m).padStart(2, '0');
      secsEl.textContent = String(s).padStart(2, '0');
    }, 1000);
  }

  // Copy Promo Code Vouchers
  document.querySelectorAll('.copy-promo-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const code = btn.dataset.code;
      AppState.promoCode = code;
      saveAppState();
      if (navigator.clipboard) {
        navigator.clipboard.writeText(code).catch(() => {});
      }
      showToast(`Promokod "${code}" nusxalandi va buyurtmaga biriktirildi!`, 'bx-copy-alt');
    });
  });

  // Collector Duo Bundles
  document.querySelectorAll('.add-bundle-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.bundle === 'classic-duo') {
        addToCart('watch-103', 1);
        addToCart('watch-104', 1);
      } else if (btn.dataset.bundle === 'sport-master-set') {
        addToCart('watch-102', 1);
        addToCart('watch-106', 1);
      }
    });
  });

  // 0% Watch Installment Calculator
  const modelSelect = document.getElementById('instModelSelect');
  const downSlider = document.getElementById('instDownPayment');
  const monthBtns = document.querySelectorAll('#instMonthsGroup .month-btn');
  const applyInstBtn = document.getElementById('applyInstallmentBtn');
  let selectedMonths = 6;

  window.updateInstallmentCalculation = function () {
    if (!modelSelect || !downSlider) return;
    const price = parseFloat(modelSelect.value);
    const downPercent = parseFloat(downSlider.value);
    const downUsd = Math.round((price * downPercent) / 100);
    const remaining = price - downUsd;
    const monthlyUsd = Math.round(remaining / selectedMonths);

    const downLabel = document.getElementById('instDownPaymentVal');
    const monthlyRes = document.getElementById('monthlyPaymentResult');
    const downRes = document.getElementById('downPaymentResult');

    if (downLabel) downLabel.textContent = `${formatMoney(downUsd)} (${downPercent}%)`;
    if (monthlyRes) monthlyRes.textContent = `${formatMoney(monthlyUsd)} / oy`;
    if (downRes) downRes.textContent = formatMoney(downUsd);
  };

  if (modelSelect && downSlider) {
    modelSelect.addEventListener('change', window.updateInstallmentCalculation);
    downSlider.addEventListener('input', window.updateInstallmentCalculation);
    monthBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        monthBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        selectedMonths = Number(btn.dataset.months);
        window.updateInstallmentCalculation();
      });
    });
    window.updateInstallmentCalculation();
  }

  if (applyInstBtn) {
    applyInstBtn.addEventListener('click', () => {
      showToast('Muddatli to\'lov arizasi qabul qilindi! Menejerimiz 3 daqiqada aloqaga chiqadi.', 'bx-calendar-check');
    });
  }

  // FAQ Accordion
  document.querySelectorAll('.faq-item').forEach((item) => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', () => {
        const isOpen = item.classList.contains('active');
        document.querySelectorAll('.faq-item').forEach((i) => i.classList.remove('active'));
        if (!isOpen) item.classList.add('active');
      });
    }
  });
}

/* ==================== 10. APPLICATION BOOTSTRAP ==================== */
document.addEventListener('DOMContentLoaded', () => {
  initHeaderAndSearch();
  initDrawersAndModals();
  initHomePageFeatures();
  initCatalogPageFeatures();
  initPromoPageFeatures();

  updateBadges();
  syncCardActionStates();
  updateAllDisplayedPrices();
});