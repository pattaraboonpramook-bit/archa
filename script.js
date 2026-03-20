const products = [
  { id: 1, name: "Fresh Milk (1L)", emoji: "🥛", category: "food", price: 1.99 },
  { id: 2, name: "Whole Wheat Bread", emoji: "🍞", category: "food", price: 2.49 },
  { id: 3, name: "Eggs (12 pack)", emoji: "🥚", category: "food", price: 3.29 },
  { id: 4, name: "Bananas (bunch)", emoji: "🍌", category: "food", price: 1.19 },
  { id: 5, name: "Orange Juice", emoji: "🍊", category: "food", price: 2.89 },
  { id: 6, name: "Rice (2kg)", emoji: "🍚", category: "food", price: 4.49 },
  { id: 7, name: "Dish Soap", emoji: "🧴", category: "household", price: 2.19 },
  { id: 8, name: "Laundry Detergent", emoji: "🧺", category: "household", price: 6.99 },
  { id: 9, name: "Toilet Paper (8 rolls)", emoji: "🧻", category: "household", price: 5.49 },
  { id: 10, name: "Trash Bags (30 pack)", emoji: "🗑️", category: "household", price: 3.79 },
  { id: 11, name: "All-Purpose Cleaner", emoji: "🪣", category: "household", price: 3.29 },
  { id: 12, name: "Shampoo", emoji: "🧴", category: "personal", price: 4.99 },
  { id: 13, name: "Toothpaste", emoji: "🪥", category: "personal", price: 2.49 },
  { id: 14, name: "Hand Soap", emoji: "🧼", category: "personal", price: 1.99 },
  { id: 15, name: "Deodorant", emoji: "🌿", category: "personal", price: 3.49 },
  { id: 16, name: "Razor Pack", emoji: "🪒", category: "personal", price: 5.99 },
  { id: 17, name: "Vitamins C (60 tabs)", emoji: "💊", category: "health", price: 7.99 },
  { id: 18, name: "Pain Reliever", emoji: "💉", category: "health", price: 4.49 },
  { id: 19, name: "Hand Sanitizer", emoji: "🤲", category: "health", price: 2.99 },
  { id: 20, name: "Face Mask (10 pack)", emoji: "😷", category: "health", price: 3.99 },
  { id: 21, name: "Baby Diapers (40 pack)", emoji: "🍼", category: "baby", price: 14.99 },
  { id: 22, name: "Baby Wipes (80 pack)", emoji: "🧸", category: "baby", price: 4.99 },
  { id: 23, name: "Baby Lotion", emoji: "🌸", category: "baby", price: 5.49 },
];

let cart = [];
let currentFilter = "all";

function renderProducts(filter = "all") {
  const grid = document.getElementById("products-grid");
  const filtered = filter === "all" ? products : products.filter(p => p.category === filter);

  grid.innerHTML = filtered.map(p => `
    <div class="product-card">
      <div class="product-img">${p.emoji}</div>
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-category">${p.category}</div>
        <div class="product-price">$${p.price.toFixed(2)}</div>
        <button class="add-btn" onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    </div>
  `).join("");
}

function filterProducts(category) {
  currentFilter = category;
  renderProducts(category);
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
}

function removeFromCart(id) {
  const existing = cart.find(c => c.id === id);
  if (existing && existing.qty > 1) {
    existing.qty -= 1;
  } else {
    cart = cart.filter(c => c.id !== id);
  }
  updateCartUI();
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, c) => sum + c.qty, 0);
  const totalPrice = cart.reduce((sum, c) => sum + c.price * c.qty, 0);

  document.getElementById("cart-count").textContent = totalItems;
  document.getElementById("cart-total").textContent = totalPrice.toFixed(2);

  const cartItemsEl = document.getElementById("cart-items");
  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
    return;
  }

  cartItemsEl.innerHTML = cart.map(c => `
    <div class="cart-item">
      <div>
        <div class="cart-item-name">${c.emoji} ${c.name}</div>
        <div class="cart-item-controls">
          <button onclick="removeFromCart(${c.id})">−</button>
          <span>${c.qty}</span>
          <button onclick="addToCart(${c.id})">+</button>
        </div>
      </div>
      <div class="cart-item-price">$${(c.price * c.qty).toFixed(2)}</div>
    </div>
  `).join("");
}

function toggleCart() {
  document.getElementById("cart-sidebar").classList.toggle("open");
  document.getElementById("cart-overlay").classList.toggle("open");
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  alert(`Order placed! Total: $${cart.reduce((s, c) => s + c.price * c.qty, 0).toFixed(2)}\n\nThank you for shopping at Archa!`);
  cart = [];
  updateCartUI();
  toggleCart();
}

// Init
renderProducts();
