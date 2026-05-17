// ========== DATA (Real Product Unsplash Images & FontAwesome icons) ==========
const products = [
  // Smartphones
  { 
    id: 1, 
    name: 'Google Pixel 9 Pro Fold', 
    desc: 'Advanced folding design, 8-inch Super Actua Flex, Gemini Advanced AI integration.', 
    price: '15 490 MAD', 
    oldPrice: '16 990 MAD',
    img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=400&q=80',
    icon: 'fas fa-mobile-screen-button', 
    category: 'smartphone', 
    badge: 'new' 
  },
  { 
    id: 2, 
    name: 'Google Pixel 9 Pro', 
    desc: 'Google Tensor G4, pro camera system with 5x telephoto zoom, Gemini AI.', 
    price: '11 490 MAD', 
    oldPrice: '12 990 MAD',
    img: 'https://images.unsplash.com/photo-1616348436168-de43ad0db179?auto=format&fit=crop&w=400&q=80',
    icon: 'fas fa-mobile-screen-button', 
    category: 'smartphone', 
    badge: 'new' 
  },
  { 
    id: 3, 
    name: 'Google Pixel 9', 
    desc: 'Excellent photos, elegant design, Google AI features, incredible battery life.', 
    price: '8 490 MAD', 
    oldPrice: '9 490 MAD',
    img: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=400&q=80',
    icon: 'fas fa-mobile-screen-button', 
    category: 'smartphone', 
    badge: 'new' 
  },
  { 
    id: 4, 
    name: 'iPhone 15 Pro Max', 
    desc: 'Aerospace-grade titanium design, A17 Pro chip, customizable Action button.', 
    price: '12 999 MAD', 
    oldPrice: '13 999 MAD',
    img: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=400&q=80',
    icon: 'fas fa-mobile-screen-button', 
    category: 'smartphone', 
    badge: 'hot' 
  },
  { 
    id: 5, 
    name: 'Samsung Galaxy S24 Ultra', 
    desc: 'Built-in S Pen, 200MP visual mastery, massive performance capacity with Snapdragon 8 Gen 3.', 
    price: '10 890 MAD', 
    oldPrice: '12 490 MAD',
    img: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=400&q=80',
    icon: 'fas fa-mobile-screen-button', 
    category: 'smartphone', 
    badge: 'hot' 
  },

  // Cases (Phone Pouches / Pochitat)
  { 
    id: 7, 
    name: 'Pixel Silicone Case for 9 Pro', 
    desc: 'Stylish custom silicone case protecting your device against drops and micro-scratches.', 
    price: '390 MAD', 
    oldPrice: '599 MAD',
    img: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=400&q=80',
    icon: 'fas fa-shield-halved', 
    category: 'case', 
    badge: 'hot' 
  },
  { 
    id: 12, 
    name: 'Spigen Tough Armor S24 Ultra', 
    desc: 'Rugged kickstand hybrid case providing absolute shock absorption and premium drop protection.', 
    price: '249 MAD', 
    oldPrice: '349 MAD',
    img: 'https://images.unsplash.com/photo-1625766763788-95dcce9bf5ac?auto=format&fit=crop&w=400&q=80',
    icon: 'fas fa-shield-halved', 
    category: 'case', 
    badge: 'soldout' 
  },
  { 
    id: 16, 
    name: 'Pitaka MagEZ Case iPhone 15 Pro', 
    desc: 'Minimalist carbon fiber texture MagSafe case with excellent tactile feel.', 
    price: '690 MAD', 
    oldPrice: '850 MAD',
    img: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=400&q=80',
    icon: 'fas fa-shield-halved', 
    category: 'case', 
    badge: 'new' 
  },
  { 
    id: 101, 
    name: 'iPhone 17 Pro MagSafe Case', 
    desc: 'Next-generation carbon fiber & frosted titanium hybrid armor with integrated neo-magnetic arrays.', 
    price: '790 MAD', 
    oldPrice: '990 MAD',
    img: 'iphone17_case.png', 
    icon: 'fas fa-shield-halved', 
    category: 'case', 
    badge: 'new' 
  },

  // Headphones (Les Casques)
  { 
    id: 25, 
    name: 'Sony WH-1000XM5 ANC', 
    desc: 'Industry-leading active noise canceling headphones, premium custom ambient sound settings.', 
    price: '3 490 MAD', 
    oldPrice: '3 990 MAD',
    img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=400&q=80',
    icon: 'fas fa-headphones', 
    category: 'headphone', 
    badge: 'hot' 
  },
  { 
    id: 26, 
    name: 'Apple AirPods Max', 
    desc: 'Apple-designed dynamic driver provides high-fidelity audio. Active Noise Cancellation.', 
    price: '5 990 MAD', 
    oldPrice: '6 490 MAD',
    img: 'https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?auto=format&fit=crop&w=400&q=80',
    icon: 'fas fa-headphones', 
    category: 'headphone', 
    badge: 'new' 
  },
  { 
    id: 27, 
    name: 'JBL Tune 520BT Wireless', 
    desc: 'Grab & Go bluetooth headphones featuring legendary JBL Pure Bass sound projection.', 
    price: '549 MAD', 
    oldPrice: '649 MAD',
    img: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=400&q=80',
    icon: 'fas fa-headphones', 
    category: 'headphone', 
    badge: 'hot' 
  },

  // Speakers (Lbafat dyal music)
  { 
    id: 28, 
    name: 'JBL Flip 6 Waterproof', 
    desc: 'Loud, powerful sound, IP67 waterproof and dustproof speaker with 12 hours playback time.', 
    price: '1 290 MAD', 
    oldPrice: '1 490 MAD',
    img: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=400&q=80',
    icon: 'fas fa-volume-high', 
    category: 'speaker', 
    badge: 'hot' 
  },
  { 
    id: 29, 
    name: 'Marshall Emberton II', 
    desc: 'Rich, clear and loud multi-directional Marshall signature sound and legendary styling.', 
    price: '1 990 MAD', 
    oldPrice: '2 290 MAD',
    img: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=400&q=80',
    icon: 'fas fa-volume-high', 
    category: 'speaker', 
    badge: 'new' 
  },
  { 
    id: 30, 
    name: 'Sony SRS-XB100 Compact', 
    desc: 'Lightweight extra bass portable wireless speaker featuring durable strap layout.', 
    price: '599 MAD', 
    oldPrice: '699 MAD',
    img: 'https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=400&q=80',
    icon: 'fas fa-volume-high', 
    category: 'speaker', 
    badge: 'hot' 
  },

  // Chargers & Power Products
  { 
    id: 11, 
    name: 'Anker GaN 65W Rapid Charger', 
    desc: 'Dual USB-C ports with intelligent power allocation technology and compact size.', 
    price: '349 MAD', 
    oldPrice: '449 MAD',
    img: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=400&q=80',
    icon: 'fas fa-plug', 
    category: 'charger', 
    badge: 'hot' 
  },
  { 
    id: 17, 
    name: 'Apple MagSafe Charger 15W', 
    desc: 'Official magnetic fast charger ensuring perfect alignment and direct safety protocol.', 
    price: '490 MAD', 
    oldPrice: '599 MAD',
    img: 'magsafe_charger.png', 
    icon: 'fas fa-bolt', 
    category: 'charger', 
    badge: 'new' 
  },
  { 
    id: 22, 
    name: 'Anker PowerCore 20K Power Bank', 
    desc: 'Ultra high capacity external battery with PowerIQ fast charging protocols.', 
    price: '499 MAD', 
    oldPrice: '599 MAD',
    img: 'powerbank.png', 
    icon: 'fas fa-battery-full', 
    category: 'charger', 
    badge: 'hot' 
  },
  { 
    id: 19, 
    name: 'Anker PowerLine USB-C to USB-C', 
    desc: 'Double-braided durable nylon cable supporting up to 100W Power Delivery.', 
    price: '149 MAD', 
    oldPrice: '199 MAD',
    img: 'usb_cable.png', 
    icon: 'fas fa-network-wired', 
    category: 'charger', 
    badge: 'hot' 
  },
  { 
    id: 24, 
    name: 'Shargeek Storm 2 100W Power Bank', 
    desc: 'Cyberpunk transparent shell external battery with smart IPS color screen.', 
    price: '2 190 MAD', 
    oldPrice: '2 490 MAD',
    img: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=400&q=80',
    icon: 'fas fa-battery-full', 
    category: 'charger', 
    badge: 'hot' 
  },

  // Watches
  { 
    id: 13, 
    name: 'Google Pixel Watch 3', 
    desc: 'Advanced activity tracking, deep heart rate sensor metrics, premium style.', 
    price: '3 990 MAD', 
    oldPrice: '4 490 MAD',
    img: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=400&q=80',
    icon: 'fas fa-clock', 
    category: 'watch', 
    badge: 'new' 
  },
  { 
    id: 14, 
    name: 'Apple Watch Series 9 GPS', 
    desc: 'Double tap gesture interaction, brilliant brightness display, healthy sleep metrics.', 
    price: '4 290 MAD', 
    oldPrice: '',
    img: 'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?auto=format&fit=crop&w=400&q=80',
    icon: 'fas fa-clock', 
    category: 'watch', 
    badge: 'new' 
  },
  { 
    id: 15, 
    name: 'Samsung Watch 6 Classic', 
    desc: 'Rotating bezel interface, body composition analysis, high-definition screen.', 
    price: '2 890 MAD', 
    oldPrice: '3 290 MAD',
    img: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=400&q=80',
    icon: 'fas fa-clock', 
    category: 'watch', 
    badge: 'hot' 
  },
];

let cart = JSON.parse(localStorage.getItem('clutch_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('clutch_wishlist') || '[]');
let compareList = JSON.parse(localStorage.getItem('clutch_compare') || '[]');

// ========== RENDER PRODUCTS (Mockup Style with real images & star ratings!) ==========
function renderProducts(data, gridId) {
  const grid = document.getElementById(gridId);
  if (!grid) return;
  grid.innerHTML = data.map(p => {
    const isWished = wishlist.includes(p.id) ? 'active' : '';
    const isCompared = compareList.includes(p.id) ? 'active' : '';
    
    // Exact badge design matching mockup (SOLD OUT outline, HOT solid red circle)
    let badgeHtml = '';
    if (p.badge === 'hot') {
      badgeHtml = `<span class="p-badge hot">HOT</span>`;
    } else if (p.badge === 'soldout') {
      badgeHtml = `<span class="p-badge sold-out">SOLD OUT</span>`;
    } else if (p.badge === 'new') {
      badgeHtml = `<span class="p-badge new">NEW</span>`;
    }

    // Dynamic brand subtitle formatting
    const categoryNames = {
      smartphone: 'Smartphone',
      case: 'Protective Case',
      headphone: 'Wireless Headphones',
      speaker: 'Bluetooth Speaker',
      charger: 'Charger / Power',
      watch: 'Smart Watch'
    };
    const brandSub = categoryNames[p.category] || 'Accessory';
    
    return `
      <div class="product-card fade-in" data-category="${p.category}">
        ${badgeHtml}
        <div class="product-img-wrapper">
          <img src="${p.img}" alt="${p.name}" class="product-img" loading="lazy">
        </div>
        <div class="product-info-wrapper">
          <div class="product-name">${p.name}</div>
          <div class="product-brand-sub">${brandSub}</div>
          
          <!-- Gold Star Ratings from the mockup -->
          <div class="product-rating-stars">
            <i class="fas fa-star text-gold"></i>
            <i class="fas fa-star text-gold"></i>
            <i class="fas fa-star text-gold"></i>
            <i class="fas fa-star text-gold"></i>
            <i class="fas fa-star text-gold"></i>
          </div>

          <div class="product-desc">${p.desc}</div>
          <div class="product-price-box">
            <span class="price-current">${p.price}</span>
            ${p.oldPrice ? `<span class="price-old">${p.oldPrice}</span>` : ''}
          </div>
          <div class="product-actions-row">
            <button class="btn btn-order" onclick="addToCart(${p.id})">
              <i class="fas fa-shopping-bag"></i> Order
            </button>
            <button class="card-icon-btn ${isCompared}" onclick="toggleCompare(this, ${p.id})" title="Compare Product">
              <i class="fas fa-chart-bar"></i>
            </button>
            <button class="card-icon-btn ${isWished}" onclick="toggleWishlist(this, ${p.id})" title="Add to Wishlist">
              <i class="fas fa-heart"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
  observeFadeIns();
}

function updateDynamicCategoryCounts() {
  const categories = ['smartphone', 'case', 'headphone', 'speaker', 'charger', 'watch'];
  categories.forEach(cat => {
    const count = products.filter(p => p.category === cat).length;
    const element = document.getElementById(`count-${cat}`);
    if (element) {
      element.textContent = `${count} product${count !== 1 ? 's' : ''}`;
    }
  });
}

function renderAll() {
  renderProducts(products.filter(p => p.category === 'smartphone'), 'smartphonesGrid');
  renderProducts(products.filter(p => p.category === 'case'), 'casesGrid');
  renderProducts(products.filter(p => p.category === 'headphone'), 'headphonesGrid');
  renderProducts(products.filter(p => p.category === 'speaker'), 'speakersGrid');
  renderProducts(products.filter(p => p.category === 'charger'), 'chargersGrid');
  renderProducts(products.filter(p => p.category === 'watch'), 'watchesGrid');
  updateDynamicCategoryCounts();
}
renderAll();

// ========== CATEGORIES FILTER ==========
document.querySelectorAll('.cat-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    
    const sections = ['smartphones', 'cases', 'headphones', 'speakers', 'chargers', 'watches'];
    
    if (filter === 'all') {
      renderAll();
      sections.forEach(id => {
        const sec = document.getElementById(id);
        if (sec) sec.style.display = '';
      });
    } else {
      sections.forEach(id => {
        const sec = document.getElementById(id);
        if (sec) sec.style.display = 'none';
      });
      
      const sectionMap = { 
        smartphone: 'smartphones', 
        case: 'cases', 
        headphone: 'headphones', 
        speaker: 'speakers', 
        charger: 'chargers', 
        watch: 'watches' 
      };
      
      const targetId = sectionMap[filter];
      const sec = document.getElementById(targetId);
      if (sec) {
        sec.style.display = '';
        const gridId = targetId + 'Grid';
        renderProducts(products.filter(p => p.category === filter), gridId);
      }
    }
  });
});

// Category Click helper for the circular category navigation row
window.filterCategory = function(filterName) {
  const btn = document.querySelector(`.cat-btn[data-filter="${filterName}"]`);
  if (btn) {
    btn.click();
    btn.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
};

// ========== COMPARE FUNCTION ==========
function toggleCompare(btn, id) {
  const idx = compareList.indexOf(id);
  if (idx > -1) {
    compareList.splice(idx, 1);
    btn.classList.remove('active');
    showToast('Removed from comparison list.');
  } else {
    compareList.push(id);
    btn.classList.add('active');
    showToast('Added to comparison list!');
  }
  localStorage.setItem('clutch_compare', JSON.stringify(compareList));
  updateBadgeCounts();
}

// ========== WISHLIST FUNCTION ==========
function toggleWishlist(btn, id) {
  const idx = wishlist.indexOf(id);
  if (idx > -1) {
    wishlist.splice(idx, 1);
    btn.classList.remove('active');
    showToast('Removed from wishlist.');
  } else {
    wishlist.push(id);
    btn.classList.add('active');
    showToast('Added to wishlist! ❤️');
  }
  localStorage.setItem('clutch_wishlist', JSON.stringify(wishlist));
  updateBadgeCounts();
}

function updateBadgeCounts() {
  document.getElementById('wishlistCount').textContent = wishlist.length;
  document.getElementById('compareCount').textContent = compareList.length;
}
updateBadgeCounts();

// ========== CART ==========
function addToCart(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  cart.push(p);
  localStorage.setItem('clutch_cart', JSON.stringify(cart));
  updateCartCount();
  showToast(`🛒 ${p.name} added to shopping bag!`);
}

// Global scope export for HTML repair cards
window.addToCart = addToCart;

function updateCartCount() {
  document.getElementById('cartCount').textContent = cart.length;
}

function renderCart() {
  const container = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  if (!cart.length) {
    container.innerHTML = '<p class="empty-cart">Your shopping bag is empty.</p>';
    footer.style.display = 'none';
    return;
  }
  container.innerHTML = cart.map((p, i) => `
    <div class="cart-item">
      <div class="cart-item-img-wrapper"><img src="${p.img}" class="cart-item-img" alt="${p.name}"></div>
      <div class="cart-item-info">
        <div class="cart-item-name">${p.name}</div>
        <div class="cart-item-price">${p.price}</div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${i})"><i class="fas fa-trash"></i></button>
    </div>
  `).join('');
  footer.style.display = 'flex';
  const total = cart.reduce((sum, p) => {
    const n = parseInt(p.price.replace(/[^0-9]/g, ''));
    return sum + (isNaN(n) ? 0 : n);
  }, 0);
  document.getElementById('cartTotal').textContent = total.toLocaleString() + ' MAD';

  // Dynamic WhatsApp Checkout link containing all items
  const itemsText = cart.map((p, i) => `${i+1}. ${p.name} (${p.price})`).join('%0A');
  const checkoutUrl = `https://wa.me/212600000000?text=Hello Clutch Store! I want to order the following items from my shopping bag:%0A%0A${itemsText}%0A%0ATotal amount: ${total.toLocaleString()} MAD`;
  document.getElementById('checkoutWaBtn').href = checkoutUrl;
}

function removeFromCart(i) {
  cart.splice(i, 1);
  localStorage.setItem('clutch_cart', JSON.stringify(cart));
  updateCartCount();
  renderCart();
}

const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const cartClose = document.getElementById('cartClose');
const cartOverlay = document.getElementById('cartOverlay');

cartBtn.addEventListener('click', () => { renderCart(); cartModal.classList.add('open'); });
cartClose.addEventListener('click', () => cartModal.classList.remove('open'));
cartOverlay.addEventListener('click', () => cartModal.classList.remove('open'));
updateCartCount();

// ========== SEARCH ==========
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');

searchInput.addEventListener('input', () => {
  const q = searchInput.value.trim().toLowerCase();
  if (!q) { searchResults.classList.remove('show'); return; }
  const found = products.filter(p => p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q));
  if (!found.length) {
    searchResults.innerHTML = '<div class="search-item"><span>No results found</span></div>';
  } else {
    searchResults.innerHTML = found.map(p => `
      <div class="search-item" onclick="scrollToProduct(${p.id})">
        <img src="${p.img}" alt="${p.name}" style="width:34px; height:34px; object-fit:cover; border-radius:4px;">
        <div><span>${p.name}</span><br><small>${p.price}</small></div>
      </div>
    `).join('');
  }
  searchResults.classList.add('show');
});

function scrollToProduct(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const sectionMap = { 
    smartphone: 'smartphones', 
    case: 'cases', 
    charger: 'chargers', 
    cable: 'cables', 
    powerbank: 'powerbanks', 
    watch: 'watches' 
  };
  const sec = document.getElementById(sectionMap[p.category]);
  if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
  searchResults.classList.remove('show');
  searchInput.value = '';
}

document.addEventListener('click', e => {
  if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
    searchResults.classList.remove('show');
  }
});

// ========== NAVBAR SCROLL ==========
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ========== HAMBURGER MENU ==========
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  if (navLinks.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px,5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
}));

// ========== DARK MODE TOGGLE ==========
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
let isDark = localStorage.getItem('clutch_theme') === 'dark';

function applyTheme() {
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  themeIcon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
}
applyTheme();

themeToggle.addEventListener('click', () => {
  isDark = !isDark;
  localStorage.setItem('clutch_theme', isDark ? 'dark' : 'light');
  applyTheme();
});

// ========== LUXURY INTERACTIVE SLIDER ENGINE ==========
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.slider-dots .dot');
const prevBtn = document.getElementById('sliderPrevBtn');
const nextBtn = document.getElementById('sliderNextBtn');
let slideInterval;

function showSlide(index) {
  if (index >= slides.length) {
    currentSlide = 0;
  } else if (index < 0) {
    currentSlide = slides.length - 1;
  } else {
    currentSlide = index;
  }
  
  slides.forEach(s => s.classList.remove('active'));
  dots.forEach(d => d.classList.remove('active'));
  
  if (slides[currentSlide]) slides[currentSlide].classList.add('active');
  if (dots[currentSlide]) dots[currentSlide].classList.add('active');
}

function nextSlide() {
  showSlide(currentSlide + 1);
}

function prevSlide() {
  showSlide(currentSlide - 1);
}

function startSlideShow() {
  stopSlideShow();
  slideInterval = setInterval(nextSlide, 6000);
}

function stopSlideShow() {
  if (slideInterval) {
    clearInterval(slideInterval);
  }
}

if (prevBtn) {
  prevBtn.addEventListener('click', () => {
    prevSlide();
    startSlideShow();
  });
}

if (nextBtn) {
  nextBtn.addEventListener('click', () => {
    nextSlide();
    startSlideShow();
  });
}

dots.forEach((dot, idx) => {
  dot.addEventListener('click', () => {
    showSlide(idx);
    startSlideShow();
  });
});

const heroSection = document.getElementById('home');
if (heroSection) {
  heroSection.addEventListener('mouseenter', stopSlideShow);
  heroSection.addEventListener('mouseleave', startSlideShow);
}

startSlideShow();

// Global WhatsApp single-product order function
function orderProductViaWhatsApp(name, price) {
  const url = `https://wa.me/212600000000?text=Hello Clutch Store! I am interested in purchasing the featured: *${name}* listed at *${price}*. Please let me know how to proceed with the payment and shipping.`;
  window.open(url, '_blank');
}
window.orderProductViaWhatsApp = orderProductViaWhatsApp;

// ========== NEWSLETTER FORM ==========
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', e => {
    e.preventDefault();
    const success = document.getElementById('newsletterSuccess');
    if (success) success.style.display = 'block';
    e.target.reset();
    setTimeout(() => { if (success) success.style.display = 'none'; }, 4000);
  });
}

// ========== FAQ ACCORDION ==========
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// ========== CONTACT FORM ==========
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const success = document.getElementById('formSuccess');
  success.style.display = 'block';
  e.target.reset();
  setTimeout(() => { success.style.display = 'none'; }, 4000);
});

// ========== TOAST ==========
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// ========== INTERSECTION OBSERVER (FADE IN) ==========
function observeFadeIns() {
  const els = document.querySelectorAll('.fade-in:not(.visible)');
  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => observer.observe(el));
}

// Observe static elements on load
document.querySelectorAll('.why-card, .repair-card, .gallery-item, .testimonial-card, .faq-item, .video-card').forEach(el => {
  el.classList.add('fade-in');
});
observeFadeIns();

// ========== SMOOTH SECTION REVEALS ==========
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'none';
    }
  });
}, { threshold: 0.05 });

document.querySelectorAll('section').forEach(sec => {
  sec.style.opacity = '0';
  sec.style.transform = 'translateY(20px)';
  sec.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  sectionObserver.observe(sec);
});

// ========== DYNAMIC SCROLL PROGRESS BAR & NAVBAR SCROLL ELEMENT ==========
window.addEventListener('scroll', () => {
  const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (winScroll / height) * 100;
  const progressBar = document.getElementById('scrollProgress');
  if (progressBar) {
    progressBar.style.width = scrolled + '%';
  }
  
  const nav = document.getElementById('navbar');
  if (nav) {
    if (winScroll > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }
});
