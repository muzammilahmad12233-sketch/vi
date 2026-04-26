/* ===========================
   AL MAHRAN MEGA MART — SCRIPT
   =========================== */

// ---- DEFAULT DATA (can be overridden by admin) ----
const DEFAULT_DATA = {
  ticker: "🛒 Welcome to Al Mahran Mega Mart! &nbsp;&nbsp;|&nbsp;&nbsp; 🎉 Special discounts on Groceries this week! &nbsp;&nbsp;|&nbsp;&nbsp; 🥦 Fresh Vegetables arrive daily! &nbsp;&nbsp;|&nbsp;&nbsp; 📞 Order via WhatsApp for home delivery! &nbsp;&nbsp;|&nbsp;&nbsp; ❄️ Ice Cream Sale — Buy 2 Get 1 Free!",
  whatsappNumber: "923000000000",
  categories: [
    { id: "grocery", name: "Grocery", icon: "🛒" },
    { id: "vegetables", name: "Vegetables", icon: "🥦" },
    { id: "ice-cream", name: "Ice Cream", icon: "🍦" },
    { id: "cold-drinks", name: "Cold Drinks", icon: "🥤" },
    { id: "snacks", name: "Snacks", icon: "🍿" },
    { id: "dairy", name: "Dairy", icon: "🥛" },
    { id: "bakery", name: "Bakery", icon: "🍞" },
    { id: "household", name: "Household", icon: "🧹" },
  ],
  products: [
    {
      id: 1, name: "Premium Basmati Rice", category: "grocery",
      price: 850, description: "Long-grain premium basmati rice, aromatic and fluffy. Perfect for biryani and pulao. 5kg pack.",
      images: [
        "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&q=80",
        "https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?w=600&q=80",
      ]
    },
    {
      id: 2, name: "Fresh Tomatoes", category: "vegetables",
      price: 120, description: "Farm-fresh tomatoes, rich in flavor and nutrients. Ideal for curries, salads, and sauces.",
      images: [
        "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=600&q=80",
        "https://images.unsplash.com/photo-1548013146-72479768bada?w=600&q=80",
      ]
    },
    {
      id: 3, name: "Vanilla Ice Cream", category: "ice-cream",
      price: 350, description: "Creamy and delicious vanilla ice cream. 1 liter family pack. Smooth texture, rich flavor.",
      images: [
        "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=600&q=80",
        "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=600&q=80",
      ]
    },
    {
      id: 4, name: "Pepsi Cola 1.5L", category: "cold-drinks",
      price: 150, description: "Chilled Pepsi Cola 1.5 liter bottle. Perfect for parties and family gatherings.",
      images: [
        "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=600&q=80",
        "https://images.unsplash.com/photo-1596803244618-8d39e5a7b61b?w=600&q=80",
      ]
    },
    {
      id: 5, name: "Lays Chips Party Pack", category: "snacks",
      price: 200, description: "Crunchy Lays chips in assorted flavors. Party-size pack for snacking and sharing.",
      images: [
        "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=600&q=80",
        "https://images.unsplash.com/photo-1622543925917-763c34d1a86e?w=600&q=80",
      ]
    },
    {
      id: 6, name: "Full Cream Milk 1L", category: "dairy",
      price: 180, description: "Fresh full cream pasteurized milk. Rich in calcium and proteins. 1 liter tetra pack.",
      images: [
        "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600&q=80",
        "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&q=80",
      ]
    },
    {
      id: 7, name: "Fresh Bread Loaf", category: "bakery",
      price: 90, description: "Soft and fresh baked bread loaf. Baked daily. Perfect for sandwiches and toast.",
      images: [
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&q=80",
        "https://images.unsplash.com/photo-1598373182133-52452f7691ef?w=600&q=80",
      ]
    },
    {
      id: 8, name: "Surf Excel Detergent 3kg", category: "household",
      price: 650, description: "Powerful cleaning detergent for all types of fabrics. Removes tough stains. 3kg pack.",
      images: [
        "https://images.unsplash.com/photo-1585814382949-6eb0c1a8d5c3?w=600&q=80",
        "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=600&q=80",
      ]
    },
    {
      id: 9, name: "Green Chillies 250g", category: "vegetables",
      price: 60, description: "Fresh green chillies. Add the perfect heat to your curries and dishes. Handpicked daily.",
      images: [
        "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?w=600&q=80",
        "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=600&q=80",
      ]
    },
    {
      id: 10, name: "Strawberry Ice Cream", category: "ice-cream",
      price: 380, description: "Luscious strawberry ice cream with real fruit pieces. 1.5 liter family pack.",
      images: [
        "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=600&q=80",
        "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&q=80",
      ]
    },
    {
      id: 11, name: "Mountain Dew 1.5L", category: "cold-drinks",
      price: 150, description: "Refreshing Mountain Dew citrus flavored drink. 1.5 liter chilled bottle.",
      images: [
        "https://images.unsplash.com/photo-1612528443702-f6741f70a049?w=600&q=80",
        "https://images.unsplash.com/photo-1596803244897-99b3a1c43c11?w=600&q=80",
      ]
    },
    {
      id: 12, name: "Wheat Flour 10kg", category: "grocery",
      price: 1100, description: "Premium quality wheat flour. Ideal for roti, naan, and bakery items. 10kg bag.",
      images: [
        "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&q=80",
        "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&q=80",
      ]
    },
  ],
  news: [
    {
      id: 1, title: "New Arrivals This Week",
      thumbnail: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&q=80",
      videoUrl: ""
    },
    {
      id: 2, title: "Weekend Special Offers",
      thumbnail: "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=400&q=80",
      videoUrl: ""
    },
    {
      id: 3, title: "Fresh Vegetables Arrived",
      thumbnail: "https://images.unsplash.com/photo-1518977822534-7049a61ee0c2?w=400&q=80",
      videoUrl: ""
    },
  ]
};

// ---- STATE ----
let cart = JSON.parse(localStorage.getItem("almahran_cart") || "[]");
let data = loadData();

function loadData() {
  const saved = localStorage.getItem("almahran_data");
  return saved ? JSON.parse(saved) : DEFAULT_DATA;
}

function saveCart() {
  localStorage.setItem("almahran_cart", JSON.stringify(cart));
  updateCartUI();
}

// ---- INIT ----
document.addEventListener("DOMContentLoaded", () => {
  renderTicker();
  renderCategoryDropdown();
  renderFilterBar();
  renderProducts("all");
  renderCategories();
  renderNews();
  updateCartUI();
  initHeaderScroll();
  initMobileNav();
  initCartSidebar();
  initModals();
});

// ---- TICKER ----
function renderTicker() {
  const el = document.getElementById("tickerText");
  if (el) el.textContent = data.ticker;
}

// ---- HEADER SCROLL ----
function initHeaderScroll() {
  const header = document.getElementById("mainHeader");
  window.addEventListener("scroll", () => {
    header.style.boxShadow = window.scrollY > 20 ? "0 2px 24px rgba(0,0,0,0.3)" : "none";
  });
}

// ---- MOBILE NAV ----
function initMobileNav() {
  const hamburger = document.getElementById("hamburger");
  const nav = document.getElementById("mainNav");
  hamburger.addEventListener("click", () => {
    nav.classList.toggle("open");
    const spans = hamburger.querySelectorAll("span");
    spans[0].style.transform = nav.classList.contains("open") ? "rotate(45deg) translate(5px, 5px)" : "";
    spans[1].style.opacity = nav.classList.contains("open") ? "0" : "1";
    spans[2].style.transform = nav.classList.contains("open") ? "rotate(-45deg) translate(5px, -5px)" : "";
  });

  // Mobile dropdown
  const trigger = document.querySelector(".dropdown-trigger");
  const navDropdown = document.querySelector(".nav-dropdown");
  if (trigger) {
    trigger.addEventListener("click", (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        navDropdown.classList.toggle("open");
      }
    });
  }

  // Close nav on link click
  document.querySelectorAll(".nav-link:not(.dropdown-trigger)").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
    });
  });
}

// ---- CATEGORY DROPDOWN ----
function renderCategoryDropdown() {
  const menu = document.getElementById("categoryDropdown");
  if (!menu) return;
  menu.innerHTML = data.categories.map(cat => `
    <a href="#products" onclick="filterByCategory('${cat.id}')">
      <i>${cat.icon}</i> ${cat.name}
    </a>
  `).join("");
}

// ---- FILTER BAR ----
function renderFilterBar() {
  const bar = document.getElementById("filterBar");
  if (!bar) return;
  const existing = bar.querySelector('[data-cat="all"]');
  data.categories.forEach(cat => {
    const btn = document.createElement("button");
    btn.className = "filter-btn";
    btn.dataset.cat = cat.id;
    btn.textContent = `${cat.icon} ${cat.name}`;
    btn.addEventListener("click", () => filterByCategory(cat.id));
    bar.appendChild(btn);
  });
  existing.addEventListener("click", () => filterByCategory("all"));
}

function filterByCategory(catId) {
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.cat === catId);
  });
  renderProducts(catId);
  // Scroll to products
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}

// ---- PRODUCTS ----
function renderProducts(filter = "all") {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;
  const filtered = filter === "all" ? data.products : data.products.filter(p => p.category === filter);

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state"><p>No products in this category yet.</p></div>`;
    return;
  }

  grid.innerHTML = filtered.map(product => `
    <div class="product-card" data-id="${product.id}">
      <div class="product-img-wrap">
        <img src="${product.images[0]}" alt="${product.name}" loading="lazy"
          onerror="this.src='https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&q=80'"/>
        <div class="product-overlay">
          <button class="view-btn" onclick="openProductModal(${product.id}); event.stopPropagation();">View Details</button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-cat">${getCategoryName(product.category)}</div>
        <div class="product-name">${product.name}</div>
        <div class="product-bottom">
          <div class="product-price">Rs. ${product.price.toLocaleString()}</div>
          <div class="product-actions">
            <button class="add-cart-btn" title="Add to Cart" onclick="addToCart(${product.id}); event.stopPropagation();">
              <i class="fa fa-plus"></i>
            </button>
            <button class="whatsapp-btn" title="Order via WhatsApp" onclick="orderWhatsapp(${product.id}); event.stopPropagation();">
              <i class="fab fa-whatsapp"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  `).join("");

  // Click card to open modal
  grid.querySelectorAll(".product-card").forEach(card => {
    card.addEventListener("click", () => openProductModal(parseInt(card.dataset.id)));
  });
}

function getCategoryName(id) {
  const cat = data.categories.find(c => c.id === id);
  return cat ? cat.name : id;
}

// ---- CATEGORIES ----
function renderCategories() {
  const grid = document.getElementById("categoriesGrid");
  if (!grid) return;
  grid.innerHTML = data.categories.map(cat => {
    const count = data.products.filter(p => p.category === cat.id).length;
    return `
      <div class="category-card" onclick="filterByCategory('${cat.id}'); document.getElementById('products').scrollIntoView({behavior:'smooth'})">
        <span class="cat-icon">${cat.icon}</span>
        <div class="cat-name">${cat.name}</div>
        <div class="cat-count">${count} item${count !== 1 ? "s" : ""}</div>
      </div>
    `;
  }).join("");
}

// ---- NEWS ----
function renderNews() {
  const grid = document.getElementById("newsGrid");
  if (!grid) return;

  if (!data.news || data.news.length === 0) {
    grid.innerHTML = `<div class="empty-state"><p>No news videos yet. Check back soon!</p></div>`;
    return;
  }

  grid.innerHTML = data.news.map(item => `
    <div class="news-card" onclick="openVideoModal('${item.videoUrl}', '${item.thumbnail}')">
      <div class="news-thumb">
        <img src="${item.thumbnail}" alt="${item.title}" loading="lazy"
          onerror="this.src='https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&q=80'"/>
        <div class="news-play">
          <i class="fa fa-play-circle"></i>
        </div>
      </div>
      <div class="news-info">
        <div class="news-title">${item.title}</div>
      </div>
    </div>
  `).join("");
}

// ---- CART ----
function addToCart(productId) {
  const product = data.products.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(i => i.id === productId);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id: productId, qty: 1 });
  }
  saveCart();
  showToast(`✓ ${product.name} added to cart`);
}

function updateCartUI() {
  const countEl = document.getElementById("cartCount");
  const total = cart.reduce((s, i) => s + i.qty, 0);

  if (countEl) {
    countEl.textContent = total;
    countEl.style.display = total > 0 ? "flex" : "none";
  }

  renderCartItems();
  updateCartTotal();
}

function renderCartItems() {
  const container = document.getElementById("cartItems");
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
    return;
  }

  container.innerHTML = cart.map(item => {
    const product = data.products.find(p => p.id === item.id);
    if (!product) return "";
    return `
      <div class="cart-item">
        <img src="${product.images[0]}" alt="${product.name}"
          onerror="this.src='https://images.unsplash.com/photo-1542838132-92c53300491e?w=100&q=80'"/>
        <div class="cart-item-info">
          <div class="cart-item-name">${product.name}</div>
          <div class="cart-item-price">Rs. ${(product.price * item.qty).toLocaleString()}</div>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
            <span class="qty-val">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
          </div>
        </div>
        <button class="remove-item" onclick="removeFromCart(${item.id})" title="Remove">
          <i class="fa fa-trash"></i>
        </button>
      </div>
    `;
  }).join("");
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else saveCart();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
}

function updateCartTotal() {
  const totalEl = document.getElementById("cartTotal");
  if (!totalEl) return;
  const total = cart.reduce((sum, item) => {
    const product = data.products.find(p => p.id === item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
  totalEl.textContent = `Rs. ${total.toLocaleString()}`;
}

// ---- CART SIDEBAR ----
function initCartSidebar() {
  const btn = document.getElementById("cartBtn");
  const sidebar = document.getElementById("cartSidebar");
  const overlay = document.getElementById("cartOverlay");
  const closeBtn = document.getElementById("closeCart");
  const waBtn = document.getElementById("cartWhatsapp");

  btn.addEventListener("click", () => {
    sidebar.classList.add("active");
    overlay.classList.add("active");
  });

  const close = () => {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
  };

  closeBtn.addEventListener("click", close);
  overlay.addEventListener("click", close);

  waBtn.addEventListener("click", (e) => {
    e.preventDefault();
    sendCartToWhatsapp();
  });
}

function sendCartToWhatsapp() {
  if (cart.length === 0) { showToast("Your cart is empty!"); return; }
  let msg = "🛒 *Al Mahran Mega Mart Order*\n\n";
  let total = 0;
  cart.forEach(item => {
    const product = data.products.find(p => p.id === item.id);
    if (product) {
      const subtotal = product.price * item.qty;
      msg += `▪ ${product.name} × ${item.qty} = Rs. ${subtotal.toLocaleString()}\n`;
      total += subtotal;
    }
  });
  msg += `\n*Total: Rs. ${total.toLocaleString()}*`;
  const encoded = encodeURIComponent(msg);
  window.open(`https://wa.me/${data.whatsappNumber}?text=${encoded}`, "_blank");
}

function orderWhatsapp(productId) {
  const product = data.products.find(p => p.id === productId);
  if (!product) return;
  const msg = `Hi! I'd like to order:\n\n▪ *${product.name}*\nPrice: Rs. ${product.price.toLocaleString()}\n\nPlease confirm availability.`;
  window.open(`https://wa.me/${data.whatsappNumber}?text=${encodeURIComponent(msg)}`, "_blank");
}

// ---- PRODUCT MODAL ----
function initModals() {
  // Product modal
  document.getElementById("modalOverlay").addEventListener("click", (e) => {
    if (e.target === e.currentTarget) closeProductModal();
  });
  document.getElementById("modalClose").addEventListener("click", closeProductModal);

  // Video modal
  document.getElementById("videoOverlay").addEventListener("click", (e) => {
    if (e.target === e.currentTarget) closeVideoModal();
  });
  document.getElementById("videoClose").addEventListener("click", closeVideoModal);

  // ESC key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeProductModal(); closeVideoModal(); }
  });
}

function openProductModal(productId) {
  const product = data.products.find(p => p.id === productId);
  if (!product) return;

  const galleryEl = document.getElementById("modalGallery");
  const detailsEl = document.getElementById("modalDetails");

  // Gallery
  const mainImgId = "modalMainImg";
  galleryEl.innerHTML = `
    <img id="${mainImgId}" class="modal-main-img" src="${product.images[0]}" alt="${product.name}"/>
    <div class="modal-thumbs">
      ${product.images.map((img, i) => `
        <img class="modal-thumb ${i === 0 ? "active" : ""}" src="${img}" alt="View ${i + 1}"
          onclick="switchModalImage('${img}', this)"/>
      `).join("")}
    </div>
  `;

  // Zoom toggle
  document.getElementById(mainImgId).addEventListener("click", function () {
    this.classList.toggle("zoomed");
  });

  // Details
  detailsEl.innerHTML = `
    <div class="modal-cat">${getCategoryName(product.category)}</div>
    <div class="modal-name">${product.name}</div>
    <div class="modal-price">Rs. ${product.price.toLocaleString()}</div>
    <div class="modal-desc">${product.description}</div>
    <div class="modal-actions">
      <button class="btn-primary" onclick="addToCart(${product.id}); closeProductModal();">
        <i class="fa fa-cart-plus"></i> Add to Cart
      </button>
      <button class="whatsapp-full" onclick="orderWhatsapp(${product.id})">
        <i class="fab fa-whatsapp"></i> Order via WhatsApp
      </button>
    </div>
  `;

  document.getElementById("modalOverlay").classList.add("active");
  document.body.style.overflow = "hidden";
}

function switchModalImage(src, thumb) {
  const main = document.getElementById("modalMainImg");
  if (main) {
    main.src = src;
    main.classList.remove("zoomed");
  }
  document.querySelectorAll(".modal-thumb").forEach(t => t.classList.remove("active"));
  thumb.classList.add("active");
}

function closeProductModal() {
  document.getElementById("modalOverlay").classList.remove("active");
  document.body.style.overflow = "";
}

// ---- VIDEO MODAL ----
function openVideoModal(videoUrl, thumbnail) {
  const content = document.getElementById("videoContent");

  if (videoUrl && videoUrl.trim()) {
    // If it's a YouTube URL, embed it
    if (videoUrl.includes("youtube.com") || videoUrl.includes("youtu.be")) {
      let embedUrl = videoUrl.replace("watch?v=", "embed/").replace("youtu.be/", "youtube.com/embed/");
      content.innerHTML = `
        <div style="position:relative;padding-top:177.78%;background:#000">
          <iframe src="${embedUrl}" style="position:absolute;top:0;left:0;width:100%;height:100%"
            frameborder="0" allowfullscreen allow="autoplay"></iframe>
        </div>`;
    } else {
      content.innerHTML = `<video src="${videoUrl}" controls autoplay style="width:100%;max-height:80vh"></video>`;
    }
  } else {
    // Show thumbnail with "Coming Soon"
    content.innerHTML = `
      <div style="position:relative;aspect-ratio:9/16;background:#111">
        <img src="${thumbnail}" alt="News" style="width:100%;height:100%;object-fit:cover;opacity:0.5"/>
        <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;gap:12px">
          <i class="fa fa-video" style="font-size:2.5rem;opacity:0.6"></i>
          <p style="font-size:0.9rem;color:#aaa">Video coming soon</p>
        </div>
      </div>`;
  }

  document.getElementById("videoOverlay").classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeVideoModal() {
  document.getElementById("videoOverlay").classList.remove("active");
  document.getElementById("videoContent").innerHTML = "";
  document.body.style.overflow = "";
}

// ---- CONTACT FORM ----
function submitContact(e) {
  e.preventDefault();
  showToast("✓ Message sent! We'll contact you soon.");
  e.target.reset();
}

// ---- TOAST ----
function showToast(message) {
  let toast = document.getElementById("globalToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "globalToast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 2500);
}

// ---- ACTIVE NAV on SCROLL ----
const sections = ["home", "products", "categories", "news", "about", "contact"];
window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 120) current = id;
  });
  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) link.classList.add("active");
  });
});

// Reload on data change (from admin)
window.addEventListener("storage", (e) => {
  if (e.key === "almahran_data") {
    data = loadData();
    renderTicker();
    renderCategoryDropdown();
    renderFilterBar();
    renderProducts("all");
    renderCategories();
    renderNews();
  }
});
