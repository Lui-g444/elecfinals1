// LouNoré product list
const products = [
  { id: 1, name: "Glow Serum", price: 499, category: "skincare", image: "images/glow-serum.jpg" },
  { id: 2, name: "Velvet Lipstick", price: 299, category: "makeup", image: "images/velvet-lipstick.jpg" },
  { id: 3, name: "Hydrating Mist", price: 399, category: "skincare", image: "images/hydrating-mist.jpg" },
  { id: 4, name: "Silk Foundation", price: 599, category: "makeup", image: "images/silk-foundation.jpg" },
  { id: 5, name: "Hair Elixir", price: 349, category: "haircare", image: "images/hair-elixir.jpg" },
  { id: 6, name: "Fragrance Bloom", price: 799, category: "fragrances", image: "images/fragrance-bloom.jpg" },
  { id: 7, name: "Beauty Tools Set", price: 999, category: "tools", image: "images/tools-set.jpg" },
  { id: 8, name: "Glow Bundle", price: 1299, category: "bundles", image: "images/glow-bundle.jpg" }
];

let cart = [];
let filteredProducts = [...products];
let currentCategory = "all";
let currentSort = "default";

// ✅ Load cart from localStorage correctly
const storedCart = localStorage.getItem("cart");
cart = storedCart ? JSON.parse(storedCart) : [];



// Category filter
function filterCategory(category) {
  currentCategory = category;
  applyFilters();
}

// Sort filter
function sortProducts(sortType) {
  currentSort = sortType;
  applyFilters();
}

// Apply filters and sort
function applyFilters() {
  filteredProducts = currentCategory === "all"
    ? [...products]
    : products.filter(p => p.category === currentCategory);

  if (currentSort === "price-asc") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (currentSort === "price-desc") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (currentSort === "name-asc") {
    filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
  } else if (currentSort === "name-desc") {
    filteredProducts.sort((a, b) => b.name.localeCompare(a.name));
  }

  renderProducts();
}

// Render Shop products
function renderProducts() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;
  grid.innerHTML = "";
  filteredProducts.forEach(product => {
    const card = document.createElement("div");
    card.className = "bg-white shadow rounded p-4 text-center";
    card.innerHTML = `
      <img src="${product.image}" class="w-full h-40 object-cover rounded" />
      <h3 class="mt-2 font-bold">${product.name}</h3>
      <p class="text-pink-500 font-semibold">₱${product.price}</p>
      <button class="mt-2 bg-pink-500 text-white px-4 py-2 rounded" onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    grid.appendChild(card);
  });
}

// Render Best Sellers
function renderBestSellers() {
  const grid = document.getElementById("best-sellers-grid");
  if (!grid) return;
  grid.innerHTML = "";

  const popularity = JSON.parse(localStorage.getItem("popularity")) || {};
  const sorted = [...products]
    .filter(p => popularity[p.id])
    .sort((a, b) => (popularity[b.id] || 0) - (popularity[a.id] || 0))
    .slice(0, 6);

  sorted.forEach(product => {
    const card = document.createElement("div");
    card.className = "bg-white shadow rounded p-4 text-center";
    card.innerHTML = `
      <img src="${product.image}" class="w-full h-40 object-cover rounded" />
      <h3 class="mt-2 font-bold">${product.name}</h3>
      <p class="text-pink-500 font-semibold">₱${product.price}</p>
      <button class="mt-2 bg-pink-500 text-white px-4 py-2 rounded" onclick="addToCart(${product.id})">Add to Cart</button>
    `;
    grid.appendChild(card);
  });
}

// Add to cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  document.getElementById("cart-count").textContent = cart.length;

  const popularity = JSON.parse(localStorage.getItem("popularity")) || {};
  popularity[id] = (popularity[id] || 0) + 1;
  localStorage.setItem("popularity", JSON.stringify(popularity));
}

// Place order
function placeOrder() {
  const storedCart = localStorage.getItem("cart");
  const currentCart = storedCart ? JSON.parse(storedCart) : [];

  console.log("Cart at checkout:", currentCart);

  if (!Array.isArray(currentCart) || currentCart.length === 0) {
    alert("Your cart is empty.");
    return;
  }

  // Track popularity
  const popularity = JSON.parse(localStorage.getItem("popularity")) || {};
  currentCart.forEach(product => {
    popularity[product.id] = (popularity[product.id] || 0) + 2;
  });
  localStorage.setItem("popularity", JSON.stringify(popularity));

  // Save order history
  const history = JSON.parse(localStorage.getItem("orderHistory")) || [];
  history.push({ items: currentCart, date: new Date().toISOString() });
  localStorage.setItem("orderHistory", JSON.stringify(history));

  // 🧾 Show order summary
const orderItemsEl = document.getElementById("order-items");
const orderTotalEl = document.getElementById("order-total");

if (orderItemsEl && orderTotalEl) {
  orderItemsEl.innerHTML = "";
  let total = 0;
  currentCart.forEach(item => {
    total += item.price;
    const li = document.createElement("li");
    li.textContent = `${item.name} – ₱${item.price}`;
    orderItemsEl.appendChild(li);
  });
  orderTotalEl.textContent = total;
}

  // Clear cart
  localStorage.setItem("cart", JSON.stringify([]));
  const countEl = document.getElementById("cart-count");
  if (countEl) countEl.textContent = "0";

  // ✅ Show confirmation with animation
  const confirmation = document.getElementById("confirmation");
  if (confirmation) {
    confirmation.classList.remove("hidden");
    setTimeout(() => confirmation.classList.add("opacity-100"), 50);
  }

  // Hide cart content
  document.getElementById("cart-items").classList.add("hidden");
  document.getElementById("cart-total").parentElement.classList.add("hidden");
  document.getElementById("gcash-pay").classList.add("hidden");

  renderCart();
}
// Show/hide sections
function showSection(id) {
  document.querySelectorAll(".section").forEach(sec => sec.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
  if (id === "cart") renderCart();
}

// Load cart
function loadCart() {
  const stored = localStorage.getItem("cart");
  cart = stored ? JSON.parse(stored) : [];
  renderCart();
}

// Render cart
function renderCart() {
  const cartItems = document.getElementById("cart-items");
  if (!cartItems) return;
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    const div = document.createElement("div");
    div.innerHTML = `
      ${item.name} - ₱${item.price}
      <button class="ml-2 text-sm text-pink-600 underline" onclick="removeFromCart(${index})">Remove</button>
    `;
    cartItems.appendChild(div);
  });

  document.getElementById("cart-total").textContent = total;

  const payBtn = document.getElementById("gcash-pay");
  if (payBtn) payBtn.onclick = () => payWithGCash(total);
}

// Remove from cart
function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  document.getElementById("cart-count").textContent = cart.length;
  renderCart();
}

// GCash payment
function payWithGCash(total) {
  fetch('http://localhost:4242/create-payment', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ amount: total })
  })
    .then(res => res.json())
    .then(data => {
      if (data.redirect_url) {
        window.location.href = data.redirect_url;
      } else {
        alert("Payment failed. Please try again.");
      }
    })
    .catch(err => {
      console.error("Error:", err);
      alert("Something went wrong.");
    });
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  const storedCart = localStorage.getItem("cart");
  cart = storedCart ? JSON.parse(storedCart) : [];

  const countEl = document.getElementById("cart-count");
  if (countEl) countEl.textContent = cart.length;

  renderBestSellers();
  applyFilters();

  if (window.location.pathname.includes("cart.html")) {
    renderCart();
  }
});