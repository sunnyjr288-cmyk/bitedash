const restaurants = {
  "green-bowl": {
    name: "The Green Bowl",
    category: "Healthy Salads · Açaí Bowls",
    rating: "4.8",
    time: "25–35 min",
    address: "Lekki Phase 1, Lagos, Nigeria",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Fresh salad bowl with vegetables, grains, and greens",
    deliveryFee: 199,
    menu: [
      { id: "featured", name: "Harvest Green Bowl", description: "Avocado, seasonal greens, grains, and lemon tahini.", price: 1299, image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=320&h=240&q=80", imageAlt: "Harvest bowl with fresh greens, avocado, and grains" },
      { id: "acai", name: "Berry Açaí Bowl", description: "Açaí, berries, banana, and house-made granola.", price: 1099, image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=320&h=240&q=80", imageAlt: "Colorful fruit and berry bowl" },
      { id: "salad", name: "Roasted Veggie Salad", description: "Roasted vegetables, crisp greens, and herb dressing.", price: 1199, image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=320&h=240&q=80", imageAlt: "Fresh salad with assorted vegetables" }
    ]
  },
  "casa-mia": {
    name: "Casa Mia",
    category: "Italian Pizza · Italian Pasta",
    rating: "4.7",
    time: "20–30 min",
    address: "Wuse 2, Abuja, Federal Capital Territory, Nigeria",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Freshly baked pizza topped with tomato and basil",
    deliveryFee: 0,
    menu: [
      { id: "featured", name: "Margherita Pizza", description: "Tomato, mozzarella, basil, and olive oil.", price: 1499, image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=320&h=240&q=80", imageAlt: "Margherita pizza topped with basil" },
      { id: "pepperoni", name: "Pepperoni Pizza", description: "Wood-fired crust, mozzarella, and classic pepperoni.", price: 1699, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=320&h=240&q=80", imageAlt: "Pepperoni pizza with melted cheese" },
      { id: "pasta", name: "Penne Arrabbiata", description: "Penne pasta with a spicy tomato and basil sauce.", price: 1399, image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=320&h=240&q=80", imageAlt: "Penne pasta with tomato sauce and herbs" }
    ]
  },
  "stack-shack": {
    name: "Stack Shack",
    category: "Burgers · Fries · Shakes",
    rating: "4.9",
    time: "15–25 min",
    address: "GRA, Port Harcourt, Rivers State, Nigeria",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Juicy cheeseburger with lettuce and tomato",
    deliveryFee: 99,
    menu: [
      { id: "featured", name: "Stack Shack Burger", description: "Grilled patty, lettuce, tomato, and house sauce.", price: 1399, image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=320&h=240&q=80", imageAlt: "Cheeseburger with lettuce and tomato" },
      { id: "fries", name: "Seasoned Fries", description: "Crispy fries tossed with the house seasoning.", price: 499, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=320&h=240&q=80", imageAlt: "Golden crispy french fries" },
      { id: "shake", name: "Vanilla Milkshake", description: "A thick vanilla shake made to order.", price: 599, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=320&h=240&q=80", imageAlt: "Vanilla milkshake topped with cream" }
    ]
  },
  sandies: {
    name: "Sandies",
    category: "Halal Subs · Sandwiches · Wraps",
    rating: "4.8",
    time: "25–35 min",
    address: "Bodija Estate, Ibadan, Oyo State, Nigeria",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Freshly made sandwiches with greens and fillings",
    deliveryFee: 199,
    menu: [
      { id: "featured", name: "Chicken Salad Sub", description: "Halal chicken, crisp lettuce, tomato, and house dressing.", price: 1199, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=320&h=240&q=80", imageAlt: "Chicken sandwich with fresh lettuce and tomato" },
      { id: "wrap", name: "Falafel Garden Wrap", description: "Falafel, greens, cucumber, and tahini in a warm wrap.", price: 999, image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=320&h=240&q=80", imageAlt: "Falafel and vegetable wrap" },
      { id: "club", name: "Turkey Club Sandwich", description: "Turkey, lettuce, tomato, and toasted artisan bread.", price: 1099, image: "https://images.unsplash.com/photo-1521390188846-e2a3a97453a0?auto=format&fit=crop&w=320&h=240&q=80", imageAlt: "Layered turkey club sandwich" }
    ]
  },
  "song-pad-thai": {
    name: "Mr. Song's Pad Thai",
    category: "Thai · Noodles · Asian Dishes",
    rating: "5.0",
    time: "20–30 min",
    address: "GRA, Benin City, Edo State, Nigeria",
    image: "https://images.unsplash.com/photo-1637806930600-37fa8892069d?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Pad Thai noodles with fresh toppings",
    deliveryFee: 0,
    menu: [
      { id: "featured", name: "Classic Pad Thai", description: "Rice noodles, egg, bean sprouts, and crushed peanuts.", price: 1499, image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=320&h=240&q=80", imageAlt: "Stir-fried noodles with fresh toppings" },
      { id: "curry", name: "Green Curry", description: "Coconut green curry with vegetables and jasmine rice.", price: 1599, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=320&h=240&q=80", imageAlt: "Green curry served with rice" },
      { id: "dumplings", name: "Vegetable Dumplings", description: "Steamed dumplings served with ginger soy sauce.", price: 899, image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=320&h=240&q=80", imageAlt: "Steamed dumplings served with dipping sauce" }
    ]
  },
  "sweet-corner": {
    name: "The Sweet Corner",
    category: "Desserts · Pastries · Ice Cream",
    rating: "4.6",
    time: "15–25 min",
    address: "Old GRA, Kano, Kano State, Nigeria",
    image: "https://images.unsplash.com/photo-1629385701021-fcd568a743e8?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Ice cream cone topped with colorful sprinkles",
    deliveryFee: 99,
    menu: [
      { id: "featured", name: "Strawberry Shortcake", description: "Vanilla sponge, whipped cream, and fresh strawberries.", price: 799, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=320&h=240&q=80", imageAlt: "Strawberry-topped layer cake" },
      { id: "brownie", name: "Chocolate Brownie", description: "A rich chocolate brownie baked in-house.", price: 499, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=320&h=240&q=80", imageAlt: "Rich chocolate brownie pieces" },
      { id: "sundae", name: "Vanilla Ice Cream Sundae", description: "Vanilla ice cream with chocolate sauce and sprinkles.", price: 599, image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=320&h=240&q=80", imageAlt: "Vanilla ice cream sundae with toppings" }
    ]
  }
};

const cart = [];
let selectedCategory = "All";
let lastOrder = null;
const cartButton = document.getElementById("cartButton");
const cartPanel = document.getElementById("cartPanel");
const closeCart = document.getElementById("closeCart");
const overlay = document.getElementById("overlay");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartSubtotal = document.getElementById("cartSubtotal");
const checkoutButton = document.getElementById("checkoutButton");
const cards = [...document.querySelectorAll(".restaurant-card")];
const searchEmpty = document.getElementById("searchEmpty");
const homePage = document.getElementById("homePage");
const menuPage = document.getElementById("menuPage");
const checkoutPage = document.getElementById("checkoutPage");
const deliveryPage = document.getElementById("deliveryPage");
const PAYSTACK_PUBLIC_KEY = "pk_test_e64b7940de46df21d96e2be9f646d7a882bd034e";

cards.forEach((card) => {
  const restaurant = restaurants[card.dataset.id];
  const image = document.createElement("img");
  image.className = "restaurant-photo";
  image.src = restaurant.image;
  image.alt = restaurant.imageAlt;
  image.loading = "lazy";
  image.decoding = "async";
  card.querySelector(".card-image").prepend(image);
});

/* ===== Naira pricing ===== */
const USD_NGN_RATE = 1384;

function toNaira(usd) {
  return Math.round(Number(usd) * USD_NGN_RATE);
}

function formatNaira(usd) {
  return "₦" + toNaira(usd).toLocaleString("en-NG");
}

function formatPrice(cents) {
  return formatNaira(cents / 100);
}

// Safety net: turns dollar prices in existing or later-added page content into naira.
(function convertDollarsToNaira() {
  const dollarPattern = /\$\s?(\d+(?:,\d{3})*(?:\.\d{1,2})?)/g;

  function convertNode(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (node.nodeValue.includes("$")) {
        node.nodeValue = node.nodeValue.replace(dollarPattern, (_, amount) =>
          formatNaira(amount.replace(/,/g, ""))
        );
      }
    } else if (
      node.nodeType === Node.ELEMENT_NODE &&
      !["SCRIPT", "STYLE", "TEXTAREA", "INPUT"].includes(node.tagName)
    ) {
      node.childNodes.forEach(convertNode);
    }
  }

  convertNode(document.body);
  new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.type === "characterData") convertNode(mutation.target);
      mutation.addedNodes.forEach(convertNode);
    });
  }).observe(document.body, { childList: true, characterData: true, subtree: true });
})();

function getMenuItem(restaurantId, itemId) {
  const restaurant = restaurants[restaurantId];
  return restaurant && restaurant.menu.find((item) => item.id === itemId);
}

function getSubtotal() {
  return cart.reduce((total, entry) => {
    const item = getMenuItem(entry.restaurantId, entry.itemId);
    return total + (item ? item.price * entry.quantity : 0);
  }, 0);
}

function renderCart() {
  const count = cart.reduce((total, entry) => total + entry.quantity, 0);
  cartCount.textContent = count;
  cartSubtotal.textContent = formatPrice(getSubtotal());
  checkoutButton.disabled = cart.length === 0;

  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
    return;
  }

  cartItems.innerHTML = cart.map((entry, index) => {
    const item = getMenuItem(entry.restaurantId, entry.itemId);
    return `<div class="cart-item">
      <div><strong>${item.name}</strong><small>${entry.quantity} × ${formatPrice(item.price)}</small></div>
      <button type="button" data-remove="${index}" aria-label="Remove ${item.name}">×</button>
    </div>`;
  }).join("");
}

function openCart() {
  cartPanel.classList.add("open");
  cartPanel.setAttribute("aria-hidden", "false");
  overlay.classList.add("open");
}

function closeCartPanel() {
  cartPanel.classList.remove("open");
  cartPanel.setAttribute("aria-hidden", "true");
  overlay.classList.remove("open");
}

function addToCart(restaurantId, itemId) {
  const restaurant = restaurants[restaurantId];
  const item = getMenuItem(restaurantId, itemId);
  if (!restaurant || !item) return;

  if (cart.length && cart[0].restaurantId !== restaurantId) {
    const currentRestaurant = restaurants[cart[0].restaurantId];
    const replaceCart = window.confirm(`Your cart has items from ${currentRestaurant.name}. Start a new order from ${restaurant.name}?`);
    if (!replaceCart) return;
    cart.length = 0;
  }

  const existingItem = cart.find((entry) => entry.restaurantId === restaurantId && entry.itemId === itemId);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ restaurantId, itemId, quantity: 1 });
  }

  renderCart();
  openCart();
}

function renderMenu(restaurantId) {
  const restaurant = restaurants[restaurantId];
  if (!restaurant) {
    menuPage.innerHTML = '<section class="content page-content"><p class="eyebrow">Menu unavailable</p><h1>We could not find that restaurant.</h1><a class="primary-button link-button" href="#home">Back to restaurants</a></section>';
    return;
  }

  const mapQuery = encodeURIComponent(`${restaurant.name}, ${restaurant.address}`);
  menuPage.innerHTML = `
    <section class="content page-content">
      <a class="back-link" href="#home">← All restaurants</a>
      <header class="menu-hero">
        <div class="menu-copy">
          <p class="eyebrow">${restaurant.category}</p>
          <h1>${restaurant.name}</h1>
          <p class="menu-meta">★ ${restaurant.rating}<span>·</span>${restaurant.time} delivery</p>
        </div>
        <img class="menu-photo" src="${restaurant.image}" alt="${restaurant.imageAlt}" decoding="async">
      </header>
      <section class="address-card">
        <div><p class="eyebrow">Restaurant location</p><strong>${restaurant.address}</strong><p>Demo location area; confirm the exact address with the restaurant.</p></div>
        <a class="secondary-button" href="https://www.google.com/maps/search/?api=1&query=${mapQuery}" target="_blank" rel="noopener noreferrer">Open in Google Maps ↗</a>
      </section>
      <div class="section-heading menu-heading"><div><p class="eyebrow">Fresh from the kitchen</p><h2>Menu</h2></div></div>
      <div class="menu-list">
        ${restaurant.menu.map((item) => `<article class="menu-item">
          <div class="menu-item-details"><img class="menu-item-photo" src="${item.image}" alt="${item.imageAlt}" loading="lazy" decoding="async"><div><h3>${item.name}</h3><p>${item.description}</p></div></div>
          <div class="menu-item-action"><strong>${formatPrice(item.price)}</strong><button class="add-button" type="button" data-restaurant="${restaurantId}" data-item="${item.id}">Add</button></div>
        </article>`).join("")}
      </div>
    </section>`;
}

function loadPaystack() {
  if (window.PaystackPop) return Promise.resolve();

  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://js.paystack.co/v1/inline.js";
    script.onload = () => {
      if (window.PaystackPop) resolve();
      else reject(new Error("Paystack could not be loaded. Please try again."));
    };
    script.onerror = () => reject(new Error("Paystack could not be loaded. Check your connection and try again."));
    document.head.append(script);
  });
}

function showPaymentMessage(message) {
  const paymentMessage = document.getElementById("paymentMessage");
  if (!paymentMessage) return;
  paymentMessage.textContent = message;
  paymentMessage.hidden = !message;
}

function completeOrder(formData, payment, paymentReference = "") {
  lastOrder = {
    id: `BD-${Date.now().toString().slice(-6)}`,
    restaurantId: cart[0].restaurantId,
    address: formData.get("address").trim(),
    phone: formData.get("phone").trim(),
    payment,
    paymentReference
  };
  cart.length = 0;
  renderCart();
  window.location.hash = "delivery";
}

function renderCheckout() {
  if (!cart.length) {
    checkoutPage.innerHTML = '<section class="content page-content"><p class="eyebrow">Checkout</p><h1>Your cart is empty</h1><p>Add something delicious before checking out.</p><a class="primary-button link-button" href="#home">Browse restaurants</a></section>';
    return;
  }

  const restaurant = restaurants[cart[0].restaurantId];
  const deliveryFee = restaurant.deliveryFee;
  checkoutPage.innerHTML = `
    <section class="content page-content">
      <a class="back-link" href="#restaurant/${cart[0].restaurantId}">← Back to ${restaurant.name}</a>
      <header class="page-heading"><p class="eyebrow">Almost there</p><h1>Checkout</h1><p>Delivery from ${restaurant.name}</p></header>
      <div class="checkout-layout">
        <form id="checkoutForm" class="checkout-form">
          <section class="form-section">
            <h2>Delivery details</h2>
            <label for="deliveryAddress">Delivery address</label>
            <input id="deliveryAddress" name="address" type="text" autocomplete="street-address" placeholder="Street address, city, ZIP" required>
            <label for="deliveryPhone">Contact phone</label>
            <input id="deliveryPhone" name="phone" type="tel" autocomplete="tel" placeholder="Phone number" required>
          </section>
          <section class="payment-section" aria-labelledby="payTitle">
            <p class="eyebrow">Payment</p>
            <h2 id="payTitle">Choose how to pay</h2>
            <div class="pay-options">
              <label class="pay-card payment-choice">
                <input type="radio" name="payment" value="paystack" checked required>
                <span>
                  <strong>Pay with card</strong>
                  <small>Secure card checkout powered by Paystack.</small>
                </span>
              </label>
              <label class="pay-card payment-choice">
                <input type="radio" name="payment" value="cod">
                <span>
                  <strong>Pay on delivery</strong>
                  <small>Pay the rider with cash or POS when your order arrives.</small>
                </span>
              </label>
            </div>
          </section>
          <label for="customerEmail">Email for your payment receipt</label>
          <input id="customerEmail" name="email" type="email" autocomplete="email" required>
          <p class="demo-notice">Paystack is currently configured with a test key; test transactions only.</p>
          <p class="payment-message" id="paymentMessage" role="status" hidden></p>
          <button class="primary-button checkout-submit" type="submit">Pay with Paystack · ${formatPrice(getSubtotal() + deliveryFee)}</button>
        </form>
        <aside class="order-summary">
          <h2>Your order</h2>
          <p class="summary-restaurant">${restaurant.name}</p>
          ${cart.map((entry) => {
            const item = getMenuItem(entry.restaurantId, entry.itemId);
            return `<div class="summary-line"><span>${entry.quantity} × ${item.name}</span><strong>${formatPrice(item.price * entry.quantity)}</strong></div>`;
          }).join("")}
          <div class="summary-line"><span>Delivery</span><strong>${deliveryFee ? formatPrice(deliveryFee) : "Free"}</strong></div>
          <div class="summary-line summary-total"><span>Total</span><strong>${formatPrice(getSubtotal() + deliveryFee)}</strong></div>
        </aside>
      </div>
    </section>`;
}

function renderDelivery() {
  if (!lastOrder) {
    deliveryPage.innerHTML = '<section class="content page-content"><p class="eyebrow">Delivery</p><h1>No active order</h1><p>Place an order to see its delivery details here.</p><a class="primary-button link-button" href="#home">Browse restaurants</a></section>';
    return;
  }

  const restaurant = restaurants[lastOrder.restaurantId];
  const paymentText = lastOrder.payment === "paystack"
    ? `Paystack payment completed${lastOrder.paymentReference ? ` · Ref: ${lastOrder.paymentReference}` : ""}`
    : "Payment due on delivery";
  const mapQuery = encodeURIComponent(lastOrder.address);
  deliveryPage.innerHTML = `
    <section class="content page-content">
      <header class="delivery-success"><span class="success-mark">✓</span><p class="eyebrow">Order ${lastOrder.id}</p><h1>Your order is on its way</h1><p>${restaurant.name} is preparing your food.</p></header>
      <div class="delivery-layout">
        <section class="delivery-progress">
          <h2>Delivery progress</h2>
          <ol class="timeline">
            <li class="complete"><span>✓</span><div><strong>Order confirmed</strong><small>Your order has been received.</small></div></li>
            <li class="current"><span>2</span><div><strong>Preparing your order</strong><small>The restaurant is getting it ready.</small></div></li>
            <li><span>3</span><div><strong>On the way</strong><small>Your courier will head to you next.</small></div></li>
            <li><span>4</span><div><strong>Delivered</strong><small>Enjoy your meal!</small></div></li>
          </ol>
          <p class="demo-notice">Delivery updates are a demo; live courier tracking is not enabled.</p>
        </section>
        <aside class="delivery-details">
          <h2>Delivery details</h2>
          <p><strong>Address</strong><br>${lastOrder.address}</p>
          <a class="secondary-button" href="https://www.google.com/maps/search/?api=1&query=${mapQuery}" target="_blank" rel="noopener noreferrer">View address on Google Maps ↗</a>
          <p><strong>Contact</strong><br>${lastOrder.phone}</p>
          <p><strong>Payment</strong><br>${paymentText}</p>
          <button class="primary-button" type="button" id="newOrderButton">Start a new order</button>
        </aside>
      </div>
    </section>`;
}

function renderRoute() {
  const route = window.location.hash.slice(1) || "home";
  const isMenuRoute = route.startsWith("restaurant/");
  homePage.hidden = route !== "home";
  menuPage.hidden = !isMenuRoute;
  checkoutPage.hidden = route !== "checkout";
  deliveryPage.hidden = route !== "delivery";

  if (isMenuRoute) renderMenu(route.slice("restaurant/".length));
  if (route === "checkout") renderCheckout();
  if (route === "delivery") renderDelivery();
  window.scrollTo(0, 0);
}

cartButton.addEventListener("click", openCart);
closeCart.addEventListener("click", closeCartPanel);
overlay.addEventListener("click", closeCartPanel);
checkoutButton.addEventListener("click", () => {
  closeCartPanel();
  window.location.hash = "checkout";
});
cartItems.addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-remove]");
  if (!removeButton) return;
  cart.splice(Number(removeButton.dataset.remove), 1);
  renderCart();
});

document.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-restaurant][data-item]");
  if (addButton) {
    addToCart(addButton.dataset.restaurant, addButton.dataset.item);
    return;
  }

  if (event.target.closest("#newOrderButton")) {
    lastOrder = null;
    window.location.hash = "home";
  }
});

document.addEventListener("submit", (event) => {
  if (event.target.id !== "checkoutForm") return;
  event.preventDefault();
  if (!cart.length || !event.target.reportValidity()) return;

  const formData = new FormData(event.target);
  const payment = formData.get("payment");
  if (payment === "cod") {
    completeOrder(formData, "cod");
    return;
  }

  const submitButton = event.target.querySelector(".checkout-submit");
  const totalNaira = toNaira((getSubtotal() + restaurants[cart[0].restaurantId].deliveryFee) / 100);
  submitButton.disabled = true;
  showPaymentMessage("");

  loadPaystack().then(() => {
    const handler = window.PaystackPop.setup({
      key: PAYSTACK_PUBLIC_KEY,
      email: formData.get("email").trim(),
      amount: totalNaira * 100,
      currency: "NGN",
      ref: `BD-${Date.now()}-${Math.floor(Math.random() * 1000000)}`,
      callback: (response) => completeOrder(formData, "paystack", response.reference),
      onClose: () => {
        submitButton.disabled = false;
        showPaymentMessage("Payment was cancelled. Your cart is still here.");
      }
    });
    handler.openIframe();
  }).catch((error) => {
    submitButton.disabled = false;
    showPaymentMessage(error.message);
  });
});

document.querySelectorAll(".category").forEach((category) => {
  category.addEventListener("click", () => {
    document.querySelectorAll(".category").forEach((item) => item.classList.remove("active"));
    category.classList.add("active");
    selectedCategory = category.dataset.category;
    applyRestaurantFilters();
  });
});

function applyRestaurantFilters() {
  const query = normalizeSearchText(document.getElementById("searchInput").value);
  const searchTerms = query ? query.split(" ") : [];
  let visibleCards = 0;

  cards.forEach((card) => {
    const matchesCategory = selectedCategory === "All" || card.dataset.category === selectedCategory;
    const searchableText = normalizeSearchText(`${card.dataset.name} ${card.dataset.category} ${card.textContent}`);
    const matchesSearch = searchTerms.every((term) => searchableText.includes(term));
    const isVisible = matchesCategory && matchesSearch;
    card.classList.toggle("hidden", !isVisible);
    if (isVisible) visibleCards += 1;
  });

  searchEmpty.hidden = visibleCards > 0;
}

function normalizeSearchText(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const slideshowPhotos = [
  {
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1200&q=85",
    alt: "Colorful salad with avocado, egg, radish, and leafy greens"
  },
  { image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1200&q=85", alt: "Fresh pizza topped with basil and mozzarella" },
  { image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=85", alt: "Juicy burger with fresh toppings" },
  { image: "https://images.unsplash.com/photo-1521390188846-e2a3a97453a0?auto=format&fit=crop&w=1200&q=85", alt: "Freshly made sandwich with greens and fillings" },
  { image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1200&q=85", alt: "Noodle dish with fresh toppings" },
  { image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=85", alt: "Layered cake topped with fresh berries" }
];
const foodSlideshow = document.getElementById("foodSlideshow");
const slideCounter = document.getElementById("slideCounter");
const foodSlides = slideshowPhotos.map((photo, index) => {
  const slide = document.createElement("figure");
  slide.className = `food-slide${index === 0 ? " active" : ""}`;
  slide.setAttribute("aria-hidden", String(index !== 0));

  const image = document.createElement("img");
  image.src = photo.image;
  image.alt = photo.alt;
  image.loading = index === 0 ? "eager" : "lazy";
  image.decoding = "async";
  if (index === 0) image.fetchPriority = "high";

  slide.append(image);
  foodSlideshow.append(slide);
  return slide;
});
let slideshowIndex = 0;
let slideshowTimer = null;

function updateSlideshowControls() {
  slideCounter.textContent = `${slideshowIndex + 1} / ${foodSlides.length}`;
}

function showNextSlide() {
  foodSlides[slideshowIndex].classList.remove("active");
  foodSlides[slideshowIndex].setAttribute("aria-hidden", "true");
  slideshowIndex = (slideshowIndex + 1) % foodSlides.length;
  foodSlides[slideshowIndex].classList.add("active");
  foodSlides[slideshowIndex].setAttribute("aria-hidden", "false");
  updateSlideshowControls();
}

function startSlideshow() {
  if (slideshowTimer) return;
  slideshowTimer = window.setInterval(showNextSlide, 4500);
  updateSlideshowControls();
}

updateSlideshowControls();
window.setTimeout(startSlideshow, 3500);

document.getElementById("searchButton").addEventListener("click", applyRestaurantFilters);
const searchInput = document.getElementById("searchInput");
searchInput.addEventListener("input", applyRestaurantFilters);
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") applyRestaurantFilters();
});
window.addEventListener("hashchange", renderRoute);
renderCart();
renderRoute();

/* ===== Design polish ===== */
(function polish() {
  const nav = document.querySelector(".nav");
  const onScroll = () => nav && nav.classList.toggle("scrolled", window.scrollY > 12);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const targets = document.querySelectorAll(".restaurant-card, .category, .section-heading");
  targets.forEach((el, i) => {
    el.classList.add("reveal");
    el.style.setProperty("--delay", `${(i % 6) * 70}ms`);
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    targets.forEach((el) => observer.observe(el));
  } else {
    targets.forEach((el) => el.classList.add("in"));
  }
})();

