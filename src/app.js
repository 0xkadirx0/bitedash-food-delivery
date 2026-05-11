const store = window.BiteDashStore;

const searchInput = document.querySelector("#search");
const cuisineFilter = document.querySelector("#cuisine-filter");
const sortFilter = document.querySelector("#sort-filter");
const restaurantGrid = document.querySelector("#restaurant-grid");
const resultCount = document.querySelector("#result-count");
const menuTitle = document.querySelector("#menu-title");
const restaurantMeta = document.querySelector("#restaurant-meta");
const menuGrid = document.querySelector("#menu-grid");
const cartItems = document.querySelector("#cart-items");
const totalsBox = document.querySelector("#totals");
const cartCount = document.querySelector("#cart-count");
const promoInput = document.querySelector("#promo-code");
const formMessage = document.querySelector("#form-message");
const trackingSummary = document.querySelector("#tracking-summary");
const trackingSteps = document.querySelector("#tracking-steps");

const stateKey = "bitedash-state-v1";
let selectedRestaurantId = store.restaurants[0].id;
let cart = loadCart();

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" };
    return map[character];
  });
}

function formatMoney(value) {
  return `$${store.money(value).toFixed(2)}`;
}

function loadCart() {
  try {
    const parsed = JSON.parse(localStorage.getItem(stateKey) || "{}");
    if (!parsed || !Array.isArray(parsed.items)) throw new Error("Invalid saved cart.");
    return parsed;
  } catch {
    return { restaurantId: "", promoCode: "", items: [] };
  }
}

function saveCart() {
  localStorage.setItem(stateKey, JSON.stringify(cart));
}

function getFilteredRestaurants() {
  const query = searchInput.value.trim().toLowerCase();
  const cuisine = cuisineFilter.value;
  const sort = sortFilter.value;

  const filtered = store.restaurants.filter((restaurant) => {
    const text = [restaurant.name, restaurant.cuisine, restaurant.tags.join(" "), restaurant.menu.map((item) => item.name).join(" ")]
      .join(" ")
      .toLowerCase();
    const matchesQuery = !query || text.includes(query);
    const matchesCuisine = cuisine === "all" || restaurant.cuisine === cuisine;
    return matchesQuery && matchesCuisine;
  });

  return filtered.sort((a, b) => {
    if (sort === "rating") return b.rating - a.rating;
    if (sort === "delivery") return a.deliveryMinutes - b.deliveryMinutes;
    if (sort === "price") return a.deliveryFee - b.deliveryFee;
    return b.rating * 10 - b.deliveryMinutes / 10 - (a.rating * 10 - a.deliveryMinutes / 10);
  });
}

function renderCuisineOptions() {
  const cuisines = [...new Set(store.restaurants.map((restaurant) => restaurant.cuisine))];
  cuisineFilter.innerHTML = '<option value="all">All cuisines</option>' + cuisines
    .map((cuisine) => `<option value="${escapeHtml(cuisine)}">${escapeHtml(cuisine)}</option>`)
    .join("");
}

function renderRestaurants() {
  const restaurants = getFilteredRestaurants();
  resultCount.textContent = `${restaurants.length} restaurants`;
  restaurantGrid.innerHTML = restaurants.map((restaurant) => {
    const selected = restaurant.id === selectedRestaurantId ? " selected" : "";
    return `<article class="restaurant-card${selected}" style="--accent:${restaurant.color}">
      <div class="food-art" aria-hidden="true"><span></span><span></span><span></span></div>
      <div>
        <h3>${escapeHtml(restaurant.name)}</h3>
        <p>${escapeHtml(restaurant.cuisine)} · ${restaurant.distance.toFixed(1)} mi · ${restaurant.deliveryMinutes} min</p>
      </div>
      <div class="offer-badge">${escapeHtml(restaurant.offer)}</div>
      <div class="card-meta">
        <strong>${restaurant.rating.toFixed(1)} rating</strong>
        <span>${restaurant.reviewCount.toLocaleString()} reviews</span>
      </div>
      <div class="card-meta">
        <span>${formatMoney(restaurant.deliveryFee)} delivery</span>
        <span>Min ${formatMoney(restaurant.minOrder)}</span>
      </div>
      <button type="button" data-restaurant="${restaurant.id}">View Menu</button>
    </article>`;
  }).join("");
}

function renderMenu() {
  const restaurant = store.findRestaurant(selectedRestaurantId);
  if (!restaurant) return;

  menuTitle.textContent = restaurant.name;
  restaurantMeta.textContent = `${restaurant.cuisine} · ${restaurant.distance.toFixed(1)} mi · ${restaurant.deliveryMinutes} min · ${restaurant.rating.toFixed(1)} rating`;
  menuGrid.innerHTML = restaurant.menu.map((item) => `<article class="menu-card">
    <div>
      <h3>${escapeHtml(item.name)}</h3>
      <p>${escapeHtml(item.description)}</p>
      <span>${item.calories} cal${item.spicy ? " · spicy" : ""}</span>
    </div>
    <div class="menu-action">
      <strong>${formatMoney(item.price)}</strong>
      <button type="button" data-add="${restaurant.id}:${item.id}">Add</button>
    </div>
  </article>`).join("");
}

function renderCart() {
  const totals = store.calculateTotals(cart);
  const count = totals.lines.reduce((sum, line) => sum + line.quantity, 0);
  cartCount.textContent = String(count);
  promoInput.value = cart.promoCode || "";

  cartItems.innerHTML = totals.lines.length
    ? totals.lines.map((line) => `<article class="cart-line">
      <div>
        <strong>${escapeHtml(line.name)}</strong>
        <span>${formatMoney(line.price)} each</span>
      </div>
      <div class="quantity-control">
        <button type="button" data-qty="${line.itemId}:-1" aria-label="Decrease ${escapeHtml(line.name)}">−</button>
        <span>${line.quantity}</span>
        <button type="button" data-qty="${line.itemId}:1" aria-label="Increase ${escapeHtml(line.name)}">+</button>
      </div>
      <button class="remove-button" type="button" data-remove="${line.itemId}">Remove</button>
    </article>`).join("")
    : '<p class="empty-state">Your cart is empty. Add a meal to begin checkout.</p>';

  totalsBox.innerHTML = `
    <div><span>Subtotal</span><strong>${formatMoney(totals.subtotal)}</strong></div>
    <div><span>Delivery</span><strong>${formatMoney(totals.deliveryFee)}</strong></div>
    <div><span>Service</span><strong>${formatMoney(totals.serviceFee)}</strong></div>
    <div><span>Tax</span><strong>${formatMoney(totals.tax)}</strong></div>
    <div><span>Discount</span><strong>-${formatMoney(totals.discount)}</strong></div>
    <div class="total-row"><span>Total</span><strong>${formatMoney(totals.total)}</strong></div>
    ${totals.promoMessage ? `<p>${escapeHtml(totals.promoMessage)}</p>` : ""}
  `;
}

function renderAll() {
  renderRestaurants();
  renderMenu();
  renderCart();
}

restaurantGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-restaurant]");
  if (!button) return;
  selectedRestaurantId = button.dataset.restaurant;
  renderAll();
  document.querySelector("#menu-title").scrollIntoView({ behavior: "smooth", block: "start" });
});

menuGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  const [restaurantId, itemId] = button.dataset.add.split(":");
  formMessage.textContent = "";

  try {
    cart = store.addItem(cart, restaurantId, itemId, 1);
    saveCart();
    renderAll();
  } catch (error) {
    formMessage.textContent = error.message;
  }
});

cartItems.addEventListener("click", (event) => {
  const quantityButton = event.target.closest("[data-qty]");
  const removeButton = event.target.closest("[data-remove]");

  if (quantityButton) {
    const [itemId, delta] = quantityButton.dataset.qty.split(":");
    const line = cart.items.find((cartItem) => cartItem.itemId === itemId);
    cart = store.updateQuantity(cart, itemId, (line?.quantity || 0) + Number(delta));
  }

  if (removeButton) {
    cart = store.removeItem(cart, removeButton.dataset.remove);
  }

  saveCart();
  renderAll();
});

document.querySelector("#apply-promo").addEventListener("click", () => {
  cart = { ...cart, promoCode: promoInput.value.trim().toUpperCase() };
  saveCart();
  renderCart();
});

document.querySelector("#clear-cart").addEventListener("click", () => {
  cart = { restaurantId: "", promoCode: "", items: [] };
  saveCart();
  formMessage.textContent = "";
  renderCart();
});

document.querySelector("#cart-shortcut").addEventListener("click", () => {
  document.querySelector("#cart").scrollIntoView({ behavior: "smooth", block: "start" });
});

document.querySelector("#checkout-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const result = store.createOrder(cart, {
    name: document.querySelector("#customer-name").value,
    phone: document.querySelector("#customer-phone").value,
    address: document.querySelector("#customer-address").value,
    paymentMethod: document.querySelector("#payment-method").value
  });

  if (!result.ok) {
    formMessage.textContent = result.errors[0];
    return;
  }

  formMessage.textContent = `Order ${result.order.id} placed successfully.`;
  trackingSummary.textContent = `${result.order.id}: ${result.order.status}. Estimated arrival in ${result.order.eta} minutes.`;
  trackingSteps.querySelectorAll("li").forEach((step, index) => {
    step.classList.toggle("active", index < 2);
  });
  cart = { restaurantId: "", promoCode: "", items: [] };
  saveCart();
  renderCart();
});

[searchInput, cuisineFilter, sortFilter].forEach((input) => {
  input.addEventListener("input", renderRestaurants);
});

function loadDemo() {
  if (new URLSearchParams(window.location.search).get("demo") !== "1") return;
  selectedRestaurantId = "urban-grill";
  cart = store.addItem({ restaurantId: "", promoCode: "", items: [] }, "urban-grill", "smash-burger", 2);
  cart = store.addItem(cart, "urban-grill", "loaded-fries", 1);
  cart = { ...cart, promoCode: "SAVE10" };
  document.querySelector("#customer-name").value = "Abdul Student";
  document.querySelector("#customer-phone").value = "5551234567";
  document.querySelector("#customer-address").value = "Campus Dorm Building A, Room 204";
  saveCart();
}

renderCuisineOptions();
loadDemo();
renderAll();
