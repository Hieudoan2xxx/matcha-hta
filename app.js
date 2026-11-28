/**
 * MATSU MATCHA - INTERACTIVE ENGINE
 * Performance: Event delegation, passive listeners, 60fps canvas particles, Zero lag
 */

// ==========================================
// 1. PRODUCT CATALOG DATA
// ==========================================
const PRODUCTS = [
  {
    id: 1,
    name: "Ceremonial Uji Master Grade A+",
    category: "ceremonial",
    origin: "Uji, Kyoto • Vụ Xuân Thu Hoạch Thủ Công",
    price: 490000,
    originalPrice: 580000,
    rating: 5.0,
    reviews: 142,
    badge: "Bán chạy nhất",
    badgeType: "gold",
    weight: "Hũ nhôm hút chân không 30g",
    image: "https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?auto=format&fit=crop&w=700&q=80",
    description: "Dòng matcha nghi lễ thượng hạng đạt chuẩn trà đạo cổ truyền. Bột xanh ngọc bích rực rỡ, vị umami ngậy béo tinh khiết, thơm ngát mùi cốm non mùa thu hoạch, hoàn toàn không đắng gắt.",
    tasteNotes: ["Cốm non Uji", "Umami béo dịu", "Hậu vị ngọt sâu"]
  },
  {
    id: 2,
    name: "Matsu Daily Barista Latte Blend",
    category: "daily",
    origin: "Shizuoka & Uji • Dành Cho Quán & Gia Đình",
    price: 220000,
    originalPrice: 260000,
    rating: 4.8,
    reviews: 285,
    badge: "Ưa chuộng",
    badgeType: "default",
    weight: "Túi zip tráng bạc 100g",
    image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=700&q=80",
    description: "Công thức phối trộn cân bằng lý tưởng giữa vị chát thanh nhẹ và hương thơm nồng nàn. Giữ màu xanh biếc bắt mắt khi hòa quyện với sữa tươi thanh trùng hoặc sữa yến mạch.",
    tasteNotes: ["Đậm đà vị trà", "Thơm ngát cỏ ngọt", "Lên màu cực đẹp"]
  },
  {
    id: 3,
    name: "Imperial Organic Single Origin (Limited)",
    category: "ceremonial",
    origin: "Wazuka, Kyoto • 100% JAS Hữu Cơ",
    price: 690000,
    originalPrice: 820000,
    rating: 5.0,
    reviews: 89,
    badge: "Giới hạn vụ 1",
    badgeType: "gold",
    weight: "Hộp thiếc cao cấp 40g",
    image: "https://images.unsplash.com/photo-1582793988951-9aed5509eb97?auto=format&fit=crop&w=700&q=80",
    description: "Phiên bản giới hạn thu hoạch từ đồi trà hữu cơ hơn 150 năm tuổi tại Wazuka. Được che phủ râm 30 ngày bằng rơm truyền thống, tạo nên nồng độ L-theanine cao kỷ lục.",
    tasteNotes: ["Hương hạt phỉ nướng", "Umami cực đỉnh", "Hậu ngọt 15 phút"]
  },
  {
    id: 4,
    name: "Chổi Đánh Trà Chasen Tre Trúc 100 Nan",
    category: "tools",
    origin: "Takayama, Nara • Thủ Công 100%",
    price: 185000,
    originalPrice: 220000,
    rating: 4.9,
    reviews: 310,
    badge: "Nghệ nhân",
    badgeType: "default",
    weight: "100 nan uốn nhiệt tinh xảo",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=700&q=80",
    description: "Được chẻ thủ công từ một gióng tre già tự nhiên phơi khô 3 năm. Đầu nan cong mềm dẻo giúp đánh bọt mịn như nhung chỉ trong vòng 20 giây mà không làm xước bát.",
    tasteNotes: ["Tre già tự nhiên", "Dễ vệ sinh", "Độ bền 2-3 năm"]
  },
  {
    id: 5,
    name: "Bát Trà Đạo Chawan Men Rạn Tro Thạch Anh",
    category: "tools",
    origin: "Lò gốm Mino, Gifu Nhật Bản",
    price: 320000,
    originalPrice: 380000,
    rating: 4.9,
    reviews: 95,
    badge: "Thủ công",
    badgeType: "default",
    weight: "Dung tích 450ml • Nặng 380g",
    image: "https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&w=700&q=80",
    description: "Bát Chawan vuốt tay theo phong cách Wabi-Sabi tôn vinh vẻ đẹp tự nhiên mộc mạc. Lòng bát rộng giúp thao tác lắc chasen thoải mái, giữ nhiệt nước ổn định.",
    tasteNotes: ["Giữ nhiệt tuyệt hảo", "Men tro cổ điển", "Cầm đầm tay"]
  },
  {
    id: 6,
    name: "Set Dụng Cụ Trà Đạo 4 Món Hoàng Gia",
    category: "tools",
    origin: "Nhập khẩu nguyên bộ Nhật Bản",
    price: 650000,
    originalPrice: 790000,
    rating: 5.0,
    reviews: 178,
    badge: "Tiết kiệm 20%",
    badgeType: "gold",
    weight: "Bao gồm Chasen, Chawan, Chashaku, Đế sứ",
    image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=700&q=80",
    description: "Bộ quà tặng hoàn chỉnh cho người mới bắt đầu hành trình trà đạo. Gồm 1 Bát Chawan men ngọc, 1 Chổi Chasen 100 nan, 1 Muỗng tre Chashaku và 1 Đế giữ form chổi bằng sứ.",
    tasteNotes: ["Đầy đủ phụ kiện", "Hộp quà sang trọng", "Sách hướng dẫn"]
  },
  {
    id: 7,
    name: "Mochi Matcha Tươi Phô Mai Béo (Hộp 6 bánh)",
    category: "dessert",
    origin: "Bếp Bánh Thủ Công Matsu",
    price: 150000,
    originalPrice: 180000,
    rating: 4.9,
    reviews: 420,
    badge: "Tươi mới",
    badgeType: "default",
    weight: "Hộp 6 bánh bọc màng khí",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=80",
    description: "Vỏ bánh mochi dẻo mềm từ gạo nếp cái hoa vàng Nhật Bản phủ bột matcha đậm đà. Nhân kem phô mai mascarpone béo ngậy tan chảy khi cắn từng miếng.",
    tasteNotes: ["Vỏ mềm dẻo", "Phô mai tan chảy", "Độ ngọt vừa vặn"]
  },
  {
    id: 8,
    name: "Hộp Quà Tặng Trà Đạo Kyoto Zen Giftbox",
    category: "dessert",
    origin: "Thiết Kế Độc Quyền Matsu 2026",
    price: 1150000,
    originalPrice: 1350000,
    rating: 5.0,
    reviews: 64,
    badge: "Quà tặng VIP",
    badgeType: "gold",
    weight: "Set trà + Dụng cụ + Bánh mochi + Hộp gỗ",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=700&q=80",
    description: "Tuyệt phẩm quà biếu dành cho đối tác và người thân sành điệu. Đóng gói trong hộp gỗ paulownia khắc hoa văn lá trà cổ điển, thắt nơ lụa Furoshiki truyền thống.",
    tasteNotes: ["Hộp gỗ cao cấp", "Khăn lụa Furoshiki", "Đầy đủ thiệp chúc"]
  }
];

// ==========================================
// 2. APP STATE
// ==========================================
const state = {
  cart: JSON.parse(localStorage.getItem('matsu_cart') || '[]'),
  wishlist: JSON.parse(localStorage.getItem('matsu_wishlist') || '[]'),
  category: 'all',
  searchQuery: '',
  sortBy: 'popular',
  coupon: {
    code: '',
    discountPercent: 0,
    applied: false
  },
  freeShippingThreshold: 399000,
  flatShippingFee: 30000,
  audioPlaying: false
};

// Currency formatter
const formatCurrency = (num) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(num).replace('₫', '₫');
};

// ==========================================
// 3. INITIALIZATION & DOM CACHE
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  initNavbarScroll();
  initParticleCanvas();
  renderProducts();
  updateCartUI();
  updateWishlistUI();
  initCategoryFilters();
  initSearch();
  initSort();
  initBrewCalculator();
  initFaqAccordion();
  initMobileMenu();
  initSoundGenerator();
  initScrollReveal();
  init3DTilt();
});

// ==========================================
// 4. NAVBAR SCROLL EFFECT
// ==========================================
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });
}

// Mobile Menu
function initMobileMenu() {
  const btn = document.getElementById('mobileMenuBtn');
  const menu = document.getElementById('navMenu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    menu.classList.toggle('open');
  });

  menu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
    });
  });
}

// ==========================================
// 5. HIGH-PERFORMANCE 60FPS PARTICLE CANVAS
// ==========================================
function initParticleCanvas() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let animationId;
  let particles = [];

  function resize() {
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 3 + 1.5;
      this.speedX = Math.random() * 0.6 - 0.3;
      this.speedY = Math.random() * 0.5 + 0.2;
      this.opacity = Math.random() * 0.4 + 0.15;
      this.angle = Math.random() * Math.PI * 2;
      this.rotSpeed = Math.random() * 0.02 - 0.01;
      this.color = Math.random() > 0.5 ? '64, 136, 70' : '110, 163, 103';
    }
    update() {
      this.x += this.speedX + Math.sin(this.angle) * 0.3;
      this.y += this.speedY;
      this.angle += this.rotSpeed;

      if (this.y > canvas.height + 10 || this.x < -10 || this.x > canvas.width + 10) {
        this.reset();
        this.y = -10;
      }
    }
    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.angle);
      ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`;
      ctx.beginPath();
      ctx.ellipse(0, 0, this.size * 1.6, this.size, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // Create lightweight particle pool (28 particles is optimal for butter smooth 60fps)
  const particleCount = 28;
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();
    }
    animationId = requestAnimationFrame(loop);
  }

  // Auto pause when tab is hidden or element is scrolled off-screen
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(animationId);
    } else {
      animationId = requestAnimationFrame(loop);
    }
  });

  animationId = requestAnimationFrame(loop);
}

// ==========================================
// 6. PRODUCT RENDERING & FILTERING
// ==========================================
function renderProducts() {
  const grid = document.getElementById('productsGrid');
  const emptyState = document.getElementById('noProducts');
  if (!grid) return;

  // Filter
  let filtered = PRODUCTS.filter(p => {
    const matchCat = state.category === 'all' || p.category === state.category;
    const matchSearch = p.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
                        p.origin.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
                        p.description.toLowerCase().includes(state.searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  // Sort
  if (state.sortBy === 'price-asc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (state.sortBy === 'price-desc') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (state.sortBy === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  } else {
    // Default popular
    filtered.sort((a, b) => b.reviews - a.reviews);
  }

  if (filtered.length === 0) {
    grid.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  } else {
    emptyState.classList.add('hidden');
  }

  // Build HTML efficiently
  const html = filtered.map(p => {
    const isWish = state.wishlist.includes(p.id);
    return `
      <article class="product-card" data-id="${p.id}">
        <div class="card-media">
          <span class="card-badge-tag ${p.badgeType === 'gold' ? 'gold' : ''}">${p.badge}</span>
          <div class="card-quick-actions">
            <button class="quick-action-btn ${isWish ? 'wishlisted' : ''}" 
                    onclick="toggleWishlist(${p.id})" 
                    title="${isWish ? 'Bỏ thích' : 'Yêu thích'}" 
                    aria-label="Yêu thích">
              <i class="fa-${isWish ? 'solid' : 'regular'} fa-heart"></i>
            </button>
            <button class="quick-action-btn" 
                    onclick="openQuickView(${p.id})" 
                    title="Xem nhanh chi tiết" 
                    aria-label="Xem chi tiết">
              <i class="fa-regular fa-eye"></i>
            </button>
          </div>
          <img src="${p.image}" alt="${p.name}" class="product-image" loading="lazy">
        </div>

        <div class="card-details">
          <span class="card-origin">${p.origin}</span>
          <h3 class="product-title" onclick="openQuickView(${p.id})" style="cursor:pointer;" title="${p.name}">${p.name}</h3>
          
          <div class="product-rating">
            <i class="fa-solid fa-star"></i>
            <strong>${p.rating.toFixed(1)}</strong>
            <span class="rating-count">(${p.reviews} đánh giá)</span>
          </div>

          <div class="card-price-row">
            <span class="current-price">${formatCurrency(p.price)}</span>
            <span class="original-price">${formatCurrency(p.originalPrice)}</span>
          </div>

          <div class="card-actions-row">
            <button class="btn-add-cart" onclick="addToCart(${p.id}, 1, event)">
              <i class="fa-solid fa-cart-plus"></i>
              <span>Thêm Giỏ</span>
            </button>
            <button class="btn-buy-now" onclick="buyNow(${p.id}, event)">
              Đặt Ngay
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');

  grid.innerHTML = html;
}

function initCategoryFilters() {
  const container = document.getElementById('categoryFilters');
  if (!container) return;

  container.addEventListener('click', (e) => {
    const pill = e.target.closest('.filter-pill');
    if (!pill) return;

    container.querySelectorAll('.filter-pill').forEach(btn => btn.classList.remove('active'));
    pill.classList.add('active');

    state.category = pill.dataset.category;
    renderProducts();
  });
}

function initSearch() {
  const input = document.getElementById('searchInput');
  if (!input) return;

  let debounceTimer;
  input.addEventListener('input', (e) => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      state.searchQuery = e.target.value.trim();
      renderProducts();
    }, 200);
  });
}

function initSort() {
  const select = document.getElementById('sortSelect');
  if (!select) return;
  select.addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    renderProducts();
  });
}

function resetFilters() {
  state.category = 'all';
  state.searchQuery = '';
  const searchInput = document.getElementById('searchInput');
  if (searchInput) searchInput.value = '';

  const pills = document.querySelectorAll('#categoryFilters .filter-pill');
  pills.forEach((p, idx) => {
    if (idx === 0) p.classList.add('active');
    else p.classList.remove('active');
  });

  renderProducts();
}

// ==========================================
// 7. CART SYSTEM & LOCALSTORAGE
// ==========================================
function saveCart() {
  localStorage.setItem('matsu_cart', JSON.stringify(state.cart));
}

function addToCart(productId, quantity = 1, evt = null) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existingIndex = state.cart.findIndex(item => item.id === productId);
  if (existingIndex > -1) {
    state.cart[existingIndex].quantity += quantity;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      weight: product.weight,
      quantity: quantity
    });
  }

  saveCart();
  updateCartUI();

  // Luxury Parabolic Fly-to-Cart Animation
  if (evt && evt.currentTarget) {
    flyToCart(evt.currentTarget, product.image);
  } else {
    const cardImg = document.querySelector(`.product-card[data-id="${productId}"] .product-image`);
    if (cardImg) flyToCart(cardImg, product.image);
  }

  triggerJellyBounce();
  showToast(`Đã thêm "${product.name}" vào giỏ!`, 'success');
  playHapticChime();
}

function buyNow(productId, evt = null) {
  addToCart(productId, 1, evt);
  openCheckoutModal();
}

function changeQuantity(productId, delta) {
  const item = state.cart.find(i => i.id === productId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    removeFromCart(productId);
    return;
  }

  saveCart();
  updateCartUI();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(item => item.id !== productId);
  saveCart();
  updateCartUI();
  showToast('Đã xóa sản phẩm khỏi giỏ', 'info');
}

function clearCart() {
  if (state.cart.length === 0) return;
  state.cart = [];
  saveCart();
  updateCartUI();
  showToast('Đã dọn sạch giỏ hàng', 'info');
}

function updateCartUI() {
  const totalCount = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  // Update header badges
  const cartCountEl = document.getElementById('cartCount');
  const cartDrawerCountEl = document.getElementById('cartDrawerCount');
  const cartHeaderTotal = document.getElementById('cartHeaderTotal');
  if (cartCountEl) cartCountEl.textContent = totalCount;
  if (cartDrawerCountEl) cartDrawerCountEl.textContent = totalCount;
  if (cartHeaderTotal) cartHeaderTotal.textContent = formatCurrency(subtotal);

  // Free shipping progress bar
  const progressPercent = Math.min(100, Math.round((subtotal / state.freeShippingThreshold) * 100));
  const progressBar = document.getElementById('shippingProgressBar');
  const progressText = document.getElementById('shippingStatusText');
  if (progressBar) progressBar.style.width = `${progressPercent}%`;
  if (progressText) {
    if (subtotal === 0) {
      progressText.innerHTML = `Thêm <strong>${formatCurrency(state.freeShippingThreshold)}</strong> để được <strong>FREESHIP</strong>`;
    } else if (subtotal >= state.freeShippingThreshold) {
      progressText.innerHTML = `🎉 <strong>CHÚC MỪNG!</strong> Bạn đã được <strong>Miễn Phí Vận Chuyển</strong>`;
    } else {
      const remaining = state.freeShippingThreshold - subtotal;
      progressText.innerHTML = `Mua thêm <strong>${formatCurrency(remaining)}</strong> để được <strong>FREESHIP</strong>`;
    }
  }

  // Render items list inside drawer
  const list = document.getElementById('cartItemsList');
  if (list) {
    if (state.cart.length === 0) {
      list.innerHTML = `
        <div class="empty-cart-state">
          <div class="empty-cart-icon"><i class="fa-solid fa-basket-shopping"></i></div>
          <h4>Giỏ hàng của bạn đang trống</h4>
          <p style="color:var(--text-muted);font-size:0.88rem;margin:8px 0 20px;">Hãy chọn loại matcha hảo hạng cho ngày mới nhé!</p>
          <button class="btn btn-primary btn-sm" onclick="closeCart(); location.href='#products';">Mua sắm ngay</button>
        </div>
      `;
    } else {
      list.innerHTML = state.cart.map(item => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}" class="cart-item-img">
          <div class="cart-item-info">
            <h4>${item.name}</h4>
            <span class="cart-item-price">${formatCurrency(item.price)}</span>
            <div class="qty-control">
              <button class="qty-btn" onclick="changeQuantity(${item.id}, -1)">-</button>
              <span class="qty-num">${item.quantity}</span>
              <button class="qty-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
            </div>
          </div>
          <button class="btn-remove-item" onclick="removeFromCart(${item.id})" title="Xóa">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      `).join('');
    }
  }

  // Calculate discount & totals
  let discountAmount = 0;
  if (state.coupon.applied) {
    discountAmount = Math.round((subtotal * state.coupon.discountPercent) / 100);
  }

  const shippingFee = (subtotal >= state.freeShippingThreshold || subtotal === 0) ? 0 : state.flatShippingFee;
  const grandTotal = Math.max(0, subtotal - discountAmount + (subtotal === 0 ? 0 : shippingFee));

  // Update Drawer Summary
  const subtotalEl = document.getElementById('cartSubtotal');
  const discountLine = document.getElementById('discountLine');
  const discountEl = document.getElementById('cartDiscount');
  const shippingFeeText = document.getElementById('shippingFeeText');
  const grandTotalEl = document.getElementById('cartGrandTotal');
  const openCheckoutBtn = document.getElementById('openCheckoutBtn');

  if (subtotalEl) subtotalEl.textContent = formatCurrency(subtotal);
  if (grandTotalEl) grandTotalEl.textContent = formatCurrency(grandTotal);
  if (shippingFeeText) {
    shippingFeeText.textContent = (shippingFee === 0 && subtotal > 0) ? 'Miễn phí' : (subtotal === 0 ? '0₫' : formatCurrency(shippingFee));
  }

  if (state.coupon.applied && discountAmount > 0) {
    if (discountLine) discountLine.classList.remove('hidden');
    if (discountEl) discountEl.textContent = `-${formatCurrency(discountAmount)}`;
  } else {
    if (discountLine) discountLine.classList.add('hidden');
  }

  if (openCheckoutBtn) {
    openCheckoutBtn.disabled = state.cart.length === 0;
    openCheckoutBtn.style.opacity = state.cart.length === 0 ? '0.5' : '1';
    openCheckoutBtn.style.pointerEvents = state.cart.length === 0 ? 'none' : 'auto';
  }
}

// Cart Drawer open/close
const cartToggle = document.getElementById('cartToggle');
const cartDrawer = document.getElementById('cartDrawer');
const cartBackdrop = document.getElementById('cartBackdrop');
const closeCartBtn = document.getElementById('closeCartBtn');

function openCart() {
  if (cartDrawer && cartBackdrop) {
    cartDrawer.classList.add('open');
    cartBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeCart() {
  if (cartDrawer && cartBackdrop) {
    cartDrawer.classList.remove('open');
    cartBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  }
}

if (cartToggle) cartToggle.addEventListener('click', openCart);
if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
if (cartBackdrop) cartBackdrop.addEventListener('click', closeCart);

// ==========================================
// 8. COUPON SYSTEM
// ==========================================
function copyCoupon(code) {
  const input = document.getElementById('couponInput');
  if (input) input.value = code;
  applyCoupon();
  showToast(`Đã sao chép mã ${code}!`, 'success');
}

function applyCoupon() {
  const input = document.getElementById('couponInput');
  const msg = document.getElementById('couponMessage');
  if (!input || !msg) return;

  const code = input.value.trim().toUpperCase();
  if (!code) {
    msg.className = 'coupon-msg error';
    msg.textContent = 'Vui lòng nhập mã giảm giá!';
    msg.classList.remove('hidden');
    return;
  }

  if (code === 'MATCHA10') {
    state.coupon = { code: 'MATCHA10', discountPercent: 10, applied: true };
    msg.className = 'coupon-msg success';
    msg.textContent = '✓ Áp dụng mã MATCHA10 thành công: Giảm 10%!';
    msg.classList.remove('hidden');
    const appliedCodeText = document.getElementById('appliedCodeText');
    if (appliedCodeText) appliedCodeText.textContent = 'MATCHA10 (-10%)';
    showToast('Đã áp dụng giảm giá 10%!', 'success');
  } else if (code === 'FREESHIP') {
    state.coupon = { code: 'FREESHIP', discountPercent: 0, applied: true };
    state.flatShippingFee = 0;
    msg.className = 'coupon-msg success';
    msg.textContent = '✓ Áp dụng mã FREESHIP: Miễn phí giao hàng!';
    msg.classList.remove('hidden');
    showToast('Đã áp dụng miễn phí vận chuyển!', 'success');
  } else {
    msg.className = 'coupon-msg error';
    msg.textContent = 'Mã không hợp lệ hoặc đã hết hạn. Hãy dùng mã MATCHA10.';
    msg.classList.remove('hidden');
    state.coupon.applied = false;
  }

  updateCartUI();
}

// ==========================================
// 9. WISHLIST SYSTEM
// ==========================================
function toggleWishlist(productId) {
  const index = state.wishlist.indexOf(productId);
  if (index > -1) {
    state.wishlist.splice(index, 1);
    showToast('Đã bỏ khỏi danh sách yêu thích', 'info');
  } else {
    state.wishlist.push(productId);
    showToast('Đã lưu vào danh sách yêu thích ♥', 'success');
  }
  localStorage.setItem('matsu_wishlist', JSON.stringify(state.wishlist));
  updateWishlistUI();
  renderProducts();
}

function updateWishlistUI() {
  const countEl = document.getElementById('wishlistCount');
  if (countEl) countEl.textContent = state.wishlist.length;
}

// ==========================================
// 10. QUICK VIEW MODAL
// ==========================================
function openQuickView(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const modal = document.getElementById('quickViewModal');
  const backdrop = document.getElementById('quickViewBackdrop');
  const content = document.getElementById('quickViewContent');

  if (!modal || !content) return;

  content.innerHTML = `
    <div class="quick-view-grid">
      <div>
        <img src="${product.image}" alt="${product.name}" class="quick-view-img">
      </div>
      <div>
        <span class="card-origin">${product.origin}</span>
        <h2 style="font-family:'Playfair Display',serif;font-size:1.6rem;color:var(--primary-matcha);margin:8px 0 10px;">${product.name}</h2>
        
        <div class="product-rating" style="margin-bottom:14px;">
          <i class="fa-solid fa-star"></i>
          <strong>${product.rating.toFixed(1)}</strong>
          <span class="rating-count">(${product.reviews} khách hàng hài lòng)</span>
        </div>

        <div class="card-price-row" style="margin-bottom:16px;">
          <span class="current-price" style="font-size:1.6rem;">${formatCurrency(product.price)}</span>
          <span class="original-price">${formatCurrency(product.originalPrice)}</span>
        </div>

        <p style="color:var(--text-muted);font-size:0.95rem;line-height:1.6;margin-bottom:18px;">
          ${product.description}
        </p>

        <div style="background:var(--matcha-pastel);padding:14px;border-radius:12px;margin-bottom:20px;">
          <strong style="display:block;font-size:0.85rem;color:var(--primary-matcha);margin-bottom:6px;">
            <i class="fa-solid fa-leaf"></i> Nốt Hương Đặc Trưng:
          </strong>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${product.tasteNotes.map(t => `<span class="badge-mini" style="background:#fff;color:var(--primary-matcha);">${t}</span>`).join('')}
          </div>
        </div>

        <div style="font-size:0.85rem;color:var(--text-light);margin-bottom:24px;">
          <i class="fa-solid fa-box-archive"></i> Quy cách đóng gói: <strong>${product.weight}</strong>
        </div>

        <div style="display:flex;gap:12px;">
          <button class="btn btn-primary btn-block btn-glow" onclick="addToCart(${product.id}); closeQuickView();">
            <i class="fa-solid fa-cart-plus"></i> Thêm Vào Giỏ Hàng
          </button>
          <button class="btn btn-outline" onclick="buyNow(${product.id}); closeQuickView();">
            Mua Ngay
          </button>
        </div>
      </div>
    </div>
  `;

  modal.classList.add('open');
  backdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeQuickView() {
  const modal = document.getElementById('quickViewModal');
  const backdrop = document.getElementById('quickViewBackdrop');
  if (modal) modal.classList.remove('open');
  if (backdrop) backdrop.classList.remove('open');
  document.body.style.overflow = '';
}

// ==========================================
// 11. CHECKOUT MODAL & ORDER PLACEMENT
// ==========================================
function openCheckoutModal() {
  closeCart();
  if (state.cart.length === 0) {
    showToast('Giỏ hàng trống! Vui lòng chọn sản phẩm trước.', 'info');
    return;
  }

  const modal = document.getElementById('checkoutModal');
  const backdrop = document.getElementById('checkoutBackdrop');
  if (!modal || !backdrop) return;

  renderCheckoutSummary();
  modal.classList.add('open');
  backdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCheckoutModal() {
  const modal = document.getElementById('checkoutModal');
  const backdrop = document.getElementById('checkoutBackdrop');
  if (modal) modal.classList.remove('open');
  if (backdrop) backdrop.classList.remove('open');
  document.body.style.overflow = '';
}

function renderCheckoutSummary() {
  const container = document.getElementById('checkoutItemsPreview');
  const subtotalEl = document.getElementById('checkoutSubtotal');
  const discountRow = document.getElementById('checkoutDiscountRow');
  const discountVal = document.getElementById('checkoutDiscountVal');
  const shippingVal = document.getElementById('checkoutShippingVal');
  const finalTotalEl = document.getElementById('checkoutFinalTotal');
  const modalBtnTotal = document.getElementById('modalCheckoutTotal');

  if (!container) return;

  const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  let discount = 0;
  if (state.coupon.applied) {
    discount = Math.round((subtotal * state.coupon.discountPercent) / 100);
  }
  const shipping = (subtotal >= state.freeShippingThreshold) ? 0 : state.flatShippingFee;
  const grandTotal = Math.max(0, subtotal - discount + shipping);

  container.innerHTML = state.cart.map(item => `
    <div class="preview-item">
      <img src="${item.image}" alt="${item.name}" class="preview-thumb">
      <div class="preview-name">
        <div>${item.name}</div>
        <small style="color:var(--text-light);">SL: ${item.quantity}</small>
      </div>
      <div class="preview-price">${formatCurrency(item.price * item.quantity)}</div>
    </div>
  `).join('');

  if (subtotalEl) subtotalEl.textContent = formatCurrency(subtotal);
  if (shippingVal) shippingVal.textContent = shipping === 0 ? 'Miễn phí' : formatCurrency(shipping);
  if (finalTotalEl) finalTotalEl.textContent = formatCurrency(grandTotal);
  if (modalBtnTotal) modalBtnTotal.textContent = formatCurrency(grandTotal);

  if (discount > 0) {
    if (discountRow) discountRow.classList.remove('hidden');
    if (discountVal) discountVal.textContent = `-${formatCurrency(discount)} (${state.coupon.code})`;
  } else {
    if (discountRow) discountRow.classList.add('hidden');
  }
}

function submitOrder(e) {
  e.preventDefault();

  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const address = document.getElementById('custAddress').value.trim();
  const note = document.getElementById('custNote').value.trim();
  const payMethodInput = document.querySelector('input[name="paymentMethod"]:checked');
  const payMethod = payMethodInput ? payMethodInput.value : 'cod';

  const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  let discount = state.coupon.applied ? Math.round((subtotal * state.coupon.discountPercent) / 100) : 0;
  const shipping = (subtotal >= state.freeShippingThreshold) ? 0 : state.flatShippingFee;
  const grandTotal = Math.max(0, subtotal - discount + shipping);

  // Generate simulated order code
  const orderCode = 'MM-' + Math.floor(100000 + Math.random() * 900000);
  const orderDate = new Date().toLocaleString('vi-VN');

  // Render receipt
  const invoiceDetails = document.getElementById('invoiceDetails');
  if (invoiceDetails) {
    invoiceDetails.innerHTML = `
      <div class="invoice-row">
        <span>Mã Đơn Hàng:</span>
        <strong>${orderCode}</strong>
      </div>
      <div class="invoice-row">
        <span>Thời gian đặt:</span>
        <span>${orderDate}</span>
      </div>
      <div class="invoice-row">
        <span>Người nhận:</span>
        <span>${name} • ${phone}</span>
      </div>
      <div class="invoice-row">
        <span>Địa chỉ giao:</span>
        <span>${address}</span>
      </div>
      <div class="invoice-row">
        <span>Thanh toán:</span>
        <span>${payMethod === 'cod' ? 'Thanh toán khi nhận hàng (COD)' : 'Chuyển khoản VietQR / MoMo'}</span>
      </div>
      <hr style="margin:10px 0;border:none;border-top:1px dashed var(--border-light);">
      <div class="invoice-row">
        <span>Số món:</span>
        <span>${state.cart.reduce((s, i) => s + i.quantity, 0)} sản phẩm</span>
      </div>
      <div class="invoice-row">
        <strong style="color:var(--primary-matcha);">Tổng số tiền thanh toán:</strong>
        <strong style="font-size:1.15rem;color:var(--matcha-vibrant);">${formatCurrency(grandTotal)}</strong>
      </div>
      ${payMethod === 'qr' ? `
        <div style="margin-top:16px;padding:14px;background:#fff;border-radius:10px;text-align:center;">
          <p style="font-size:0.8rem;color:var(--text-muted);margin-bottom:8px;">Quét mã QR để chuyển khoản nhanh:</p>
          <img src="https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=MATSU_MATCHA_${orderCode}_${grandTotal}" alt="QR Thanh toán" style="margin:0 auto;border-radius:8px;">
          <p style="font-size:0.75rem;color:var(--text-light);margin-top:6px;">Nội dung CK: <strong>${orderCode}</strong></p>
        </div>
      ` : ''}
    `;
  }

  // Clear current cart
  state.cart = [];
  saveCart();
  updateCartUI();

  // Close checkout modal & show success modal
  closeCheckoutModal();

  const successModal = document.getElementById('successModal');
  const successBackdrop = document.getElementById('successBackdrop');
  if (successModal && successBackdrop) {
    successModal.classList.add('open');
    successBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  showToast('Đặt hàng thành công! Đội ngũ Matsu sẽ gọi xác nhận trong 5 phút.', 'success');
  playOrderSuccessChime();
  triggerConfetti();
}

function closeSuccessModal() {
  const successModal = document.getElementById('successModal');
  const successBackdrop = document.getElementById('successBackdrop');
  if (successModal) successModal.classList.remove('open');
  if (successBackdrop) successBackdrop.classList.remove('open');
  document.body.style.overflow = '';
}

// ==========================================
// 12. INTERACTIVE BREWING CALCULATOR
// ==========================================
function initBrewCalculator() {
  const modes = document.querySelectorAll('.brew-mode-tab');
  const cupsRange = document.getElementById('cupsRange');
  const cupsVal = document.getElementById('cupsVal');
  const powderVal = document.getElementById('powderVal');
  const tempVal = document.getElementById('tempVal');
  const waterVal = document.getElementById('waterVal');
  const whiskVal = document.getElementById('whiskVal');
  const stepsList = document.getElementById('brewStepsList');

  let currentMode = 'usucha';

  const RECIPES = {
    usucha: {
      powderPerCup: 2,
      waterPerCup: 70,
      temp: 80,
      whiskSec: 25,
      unitWater: 'ml nước ấm 80°C',
      steps: [
        'Rây bột: Rây bột matcha qua lưới lọc vào bát Chawan để tránh vón cục.',
        'Thêm nước: Rót 70ml nước ấm 80°C (nước sôi để nguội 3-5 phút).',
        'Đánh chasen: Cầm chổi Chasen lắc cổ tay hình chữ "W" thật nhanh và đều trong 25 giây cho đến khi nổi bọt kem xanh mịn màng.',
        'Thưởng thức: Nâng bát bằng 2 tay và cảm nhận hương cốm non umami thanh ngọt chuẩn trà đạo.'
      ]
    },
    koicha: {
      powderPerCup: 4,
      waterPerCup: 40,
      temp: 82,
      whiskSec: 35,
      unitWater: 'ml nước ấm (Trà đặc sánh)',
      steps: [
        'Lượng trà gấp đôi: Dùng 4g bột matcha Ceremonial hảo hạng rây mịn vào bát.',
        'Ít nước: Rót 40ml nước ấm 82°C (chỉ bằng phân nửa Usucha).',
        'Khuấy chậm không đánh bọt: Dùng chasen khuấy chậm rãi hình tròn theo chiều kim đồng hồ để tạo hỗn hợp sánh mượt như socola lỏng.',
        'Thưởng thức: Nhấp từng ngụm nhỏ để vị umami bùng nổ ngọt ngào trong vòm họng.'
      ]
    },
    latte: {
      powderPerCup: 3,
      waterPerCup: 150,
      temp: 75,
      whiskSec: 20,
      unitWater: 'ml sữa tươi thanh trùng + đá viên',
      steps: [
        'Hòa tan cốt trà: Dùng 3g bột matcha hòa với 40ml nước ấm 75°C, đánh tan bọt mịn.',
        'Chuẩn bị ly sữa: Đổ 150ml sữa tươi (hoặc sữa hạt/oat milk) cùng đá viên vào ly thủy tinh.',
        'Tạo tầng: Rót từ từ phần cốt matcha lên trên mặt sữa để tạo hiệu ứng phân tầng xanh - trắng bắt mắt.',
        'Khuấy đều và tận hưởng năng lượng sảng khoái mát lạnh suốt ngày dài!'
      ]
    }
  };

  function updateCalculator() {
    const cups = parseInt(cupsRange.value, 10);
    const recipe = RECIPES[currentMode];

    if (cupsVal) cupsVal.textContent = `${cups} ${cups > 1 ? 'Tách' : 'Tách'}`;
    if (powderVal) powderVal.textContent = `${cups * recipe.powderPerCup} g`;
    if (tempVal) tempVal.textContent = `${recipe.temp} °C`;
    if (waterVal) waterVal.textContent = `${cups * recipe.waterPerCup} ml`;
    if (whiskVal) whiskVal.textContent = `${recipe.whiskSec} giây`;

    if (stepsList) {
      stepsList.innerHTML = recipe.steps.map((st, i) => `
        <li><span class="step-num">${i + 1}</span> <div>${st}</div></li>
      `).join('');
    }
  }

  modes.forEach(tab => {
    tab.addEventListener('click', () => {
      modes.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentMode = tab.dataset.mode;
      updateCalculator();
    });
  });

  if (cupsRange) {
    cupsRange.addEventListener('input', updateCalculator);
  }

  updateCalculator();
}

// ==========================================
// 13. FAQ ACCORDION
// ==========================================
function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (!question) return;

    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      items.forEach(i => i.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

// ==========================================
// 14. TOAST NOTIFICATIONS
// ==========================================
function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <i class="fa-solid fa-${type === 'success' ? 'circle-check' : 'circle-info'}"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// ==========================================
// 15. NEWSLETTER FORM
// ==========================================
function handleNewsletter(e) {
  e.preventDefault();
  const form = document.getElementById('newsletterForm');
  if (!form) return;
  const input = form.querySelector('.newsletter-input');
  if (input && input.value) {
    showToast(`Cảm ơn bạn! E-Book và mã giảm giá 15% đã được gửi tới ${input.value}`, 'success');
    input.value = '';
  }
}

// ==========================================
// 16. SYNTHESIZED WEB AUDIO (Ambient Zen Sound)
// ==========================================
let audioCtx;
let ambientOsc;
let gainNode;

function initSoundGenerator() {
  const btn = document.getElementById('soundToggle');
  const icon = document.getElementById('soundIcon');
  if (!btn) return;

  btn.addEventListener('click', () => {
    if (!audioCtx) {
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AudioContext();
      } catch (e) {
        console.warn('Web Audio not supported');
        return;
      }
    }

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    if (!state.audioPlaying) {
      startZenBreeze();
      state.audioPlaying = true;
      btn.classList.add('active');
      if (icon) icon.className = 'fa-solid fa-volume-high';
      showToast('Đang phát âm thanh thiền trà thư giãn...', 'info');
    } else {
      stopZenBreeze();
      state.audioPlaying = false;
      btn.classList.remove('active');
      if (icon) icon.className = 'fa-solid fa-volume-xmark';
    }
  });
}

function startZenBreeze() {
  if (!audioCtx) return;

  // Gentle harmonic bell / flute tone
  ambientOsc = audioCtx.createOscillator();
  gainNode = audioCtx.createGain();

  ambientOsc.type = 'sine';
  ambientOsc.frequency.setValueAtTime(432, audioCtx.currentTime); // 432Hz Healing Frequency

  // Gentle LFO for wind soothing effect
  const lfo = audioCtx.createOscillator();
  const lfoGain = audioCtx.createGain();
  lfo.frequency.value = 0.2; // Slow breathing cycle
  lfoGain.gain.value = 8;
  lfo.connect(ambientOsc.frequency);
  lfo.start();

  gainNode.gain.setValueAtTime(0.001, audioCtx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.04, audioCtx.currentTime + 3);

  ambientOsc.connect(gainNode);
  gainNode.connect(audioCtx.destination);
  ambientOsc.start();
}

function stopZenBreeze() {
  if (gainNode && audioCtx) {
    gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1);
    setTimeout(() => {
      if (ambientOsc) {
        try { ambientOsc.stop(); } catch(e) {}
      }
    }, 1000);
  }
}

function playHapticChime() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1320, ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.12);
  } catch(e) {}
}

function playOrderSuccessChime() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.04, ctx.currentTime + idx * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.1 + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.1);
      osc.stop(ctx.currentTime + idx * 0.1 + 0.3);
    });
  } catch(e) {}
}

// ==========================================
// 17. LUXURY PARABOLIC FLY TO CART
// ==========================================
function flyToCart(startElement, imageUrl) {
  const cartIcon = document.getElementById('cartToggle');
  if (!startElement || !cartIcon) return;

  const startRect = startElement.getBoundingClientRect();
  const endRect = cartIcon.getBoundingClientRect();

  const flyImg = document.createElement('img');
  flyImg.src = imageUrl;
  flyImg.className = 'flying-cart-item';
  flyImg.style.left = `${startRect.left + startRect.width / 2 - 27}px`;
  flyImg.style.top = `${startRect.top + startRect.height / 2 - 27}px`;

  document.body.appendChild(flyImg);

  const deltaX = (endRect.left + endRect.width / 2) - (startRect.left + startRect.width / 2);
  const deltaY = (endRect.top + endRect.height / 2) - (startRect.top + startRect.height / 2);

  requestAnimationFrame(() => {
    flyImg.style.transform = `translate3d(${deltaX}px, ${deltaY}px, 0) scale(0.18) rotate(45deg)`;
    flyImg.style.opacity = '0.15';
  });

  setTimeout(() => {
    flyImg.remove();
  }, 750);
}

// Elastic Jelly Bounce on cart badges
function triggerJellyBounce() {
  const badge = document.getElementById('cartCount');
  if (!badge) return;
  badge.classList.remove('jelly');
  void badge.offsetWidth; // Force reflow
  badge.classList.add('jelly');
}

// ==========================================
// 18. INTERSECTION OBSERVER SCROLL REVEAL & STATS COUNTER
// ==========================================
function initScrollReveal() {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal-on-scroll').forEach(el => el.classList.add('is-revealed'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        // Animate counter if present
        if (entry.target.classList.contains('hero-content') || entry.target.querySelector('.stat-number')) {
          animateNumbers();
        }
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  const targets = document.querySelectorAll('.reveal-on-scroll, .section-header, .trust-item, .feature-card, .review-card, .brew-calculator-card, .faq-item');
  targets.forEach((el, index) => {
    el.classList.add('reveal-on-scroll');
    // subtle stagger transition delay
    el.style.transitionDelay = `${(index % 4) * 0.08}s`;
    observer.observe(el);
  });
}

let numbersAnimated = false;
function animateNumbers() {
  if (numbersAnimated) return;
  numbersAnimated = true;

  const statEls = document.querySelectorAll('.stat-number[data-count]');
  statEls.forEach(el => {
    const target = parseInt(el.getAttribute('data-count'), 10);
    const suffix = el.textContent.includes('%') ? '%' : (el.textContent.includes('x') ? 'x' : '');
    let current = 0;
    const duration = 1600;
    const stepTime = 25;
    const increment = Math.ceil(target / (duration / stepTime));

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = `${current}${suffix}`;
    }, stepTime);
  });
}

// ==========================================
// 19. 3D INTERACTIVE TILT EFFECT
// ==========================================
function init3DTilt() {
  const heroCard = document.getElementById('heroCard');
  if (!heroCard) return;

  heroCard.addEventListener('mousemove', (e) => {
    const rect = heroCard.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rotateX = -(y / rect.height) * 12;
    const rotateY = (x / rect.width) * 12;
    heroCard.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
  });

  heroCard.addEventListener('mouseleave', () => {
    heroCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  });
}

// ==========================================
// 20. GOLD & MATCHA LEAF CONFETTI CELEBRATION
// ==========================================
function triggerConfetti() {
  const canvas = document.getElementById('confettiCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = [
    '#c69c6d', // Bamboo Gold
    '#408846', // Fresh Matcha
    '#6ea367', // Jade Green
    '#e5a93b', // Imperial Gold
    '#ffffff'
  ];

  const pieces = [];
  const count = 90;

  for (let i = 0; i < count; i++) {
    pieces.push({
      x: canvas.width / 2 + (Math.random() * 200 - 100),
      y: canvas.height / 2 + (Math.random() * 100 - 50),
      size: Math.random() * 8 + 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 18,
      vy: Math.random() * -14 - 4,
      gravity: 0.38,
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 10,
      opacity: 1
    });
  }

  let animationFrame;
  function update() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = 0;

    pieces.forEach(p => {
      p.vy += p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotSpeed;
      p.vx *= 0.98;

      if (p.y > canvas.height * 0.7) {
        p.opacity -= 0.015;
      }

      if (p.opacity > 0) {
        alive++;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.opacity);
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 1.5);
        ctx.restore();
      }
    });

    if (alive > 0) {
      animationFrame = requestAnimationFrame(update);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      cancelAnimationFrame(animationFrame);
    }
  }

  update();
}

