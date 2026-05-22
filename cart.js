/******************************
 * CART MANAGEMENT LOGIC
 ******************************/

const CART_KEY = 'ascend_cart_v1';

function readCart() {
    try { return JSON.parse(localStorage.getItem(CART_KEY) || '[]'); }
    catch { return []; }
}
function writeCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    renderCartCount();
    renderCartSidebar();
}

function addToCart(item) {
    const cart = readCart();
    const idx = cart.findIndex(i => i.id === item.id);
    if (idx > -1) {
        cart[idx].qty = (cart[idx].qty || 1) + (item.qty || 1);
    } else {
        cart.push({ ...item, qty: item.qty || 1 });
    }
    writeCart(cart);
    // Notification is now called by the button click event
}

function removeFromCart(id) {
    writeCart(readCart().filter(i => i.id !== id));
}

function updateQty(id, qty) {
    const cart = readCart().map(i => i.id === id ? { ...i, qty: Math.max(1, qty) } : i);
    writeCart(cart);
}

function clearCart() {
    localStorage.removeItem(CART_KEY);
    renderCartCount();
    renderCartSidebar();
}

/******************************
 * CART UI (Render functions)
 ******************************/

function renderCartCount() {
    const el = document.getElementById('cart-count');
    const cart = readCart();
    const total = cart.reduce((sum, i) => sum + (i.qty || 0), 0);
    if (el) {
        el.textContent = total;
        el.style.display = total ? 'inline-block' : 'none';
    }
}

function renderCartSidebar() {
    const container = document.getElementById('cart-items');
    if (!container) return;
    const cart = readCart();
    container.innerHTML = '';

    if (!cart.length) {
        container.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
        const subtotalEl = document.getElementById('cart-subtotal');
        if (subtotalEl) subtotalEl.textContent = '₱ 0.00';
        return;
    }

    cart.forEach(item => {
        const row = document.createElement('div');
        row.className = 'cart-row';
        row.innerHTML = `
      <img class="cart-thumb" src="${item.img}" alt="${item.title}" />
      <div class="cart-info">
        <div class="cart-title">${item.title}</div>
        ${item.size ? `<div class="cart-size small text-muted">Size: ${item.size}</div>` : ''}
        <div class="cart-price">₱ ${Number(item.price).toLocaleString('en-PH', { minimumFractionDigits: 2 })}</div>
        <div class="cart-controls">
          <button class="qty-decrease" data-id="${item.id}">-</button>
          <input class="qty-input" data-id="${item.id}" type="number" min="1" value="${item.qty}" />
          <button class="qty-increase" data-id="${item.id}">+</button>
          <button class="remove-item" data-id="${item.id}">Remove</button>
        </div>
      </div>
    `;
        container.appendChild(row);
    });

    // Attach events
    document.querySelectorAll('.qty-decrease').forEach(btn =>
        btn.addEventListener('click', () => updateQty(btn.dataset.id, readCart().find(i => i.id === btn.dataset.id).qty - 1))
    );
    document.querySelectorAll('.qty-increase').forEach(btn =>
        btn.addEventListener('click', () => updateQty(btn.dataset.id, readCart().find(i => i.id === btn.dataset.id).qty + 1))
    );
    document.querySelectorAll('.qty-input').forEach(input =>
        input.addEventListener('change', () => updateQty(input.dataset.id, parseInt(input.value) || 1))
    );
    document.querySelectorAll('.remove-item').forEach(btn =>
        btn.addEventListener('click', () => removeFromCart(btn.dataset.id))
    );

    const subtotal = cart.reduce((sum, i) => sum + (i.price * i.qty), 0);
    const subtotalEl = document.getElementById('cart-subtotal');
    if(subtotalEl) {
      subtotalEl.textContent = '₱ ' + subtotal.toLocaleString('en-PH', { minimumFractionDigits: 2 });
    }
}

/******************************
 * ADD-TO-CART BUTTON (PRODUCT PAGE)
 ******************************/
const addBtn = document.getElementById("add-to-cart");
if (addBtn) {
  addBtn.addEventListener("click", () => {
    const qtyInput = document.getElementById("qty");
    const requestedQty = parseInt(qtyInput?.value) || 1;
    const size = (typeof window._getSelectedSize === "function") ? window._getSelectedSize() : null;
    const productId = new URLSearchParams(window.location.search).get("id");
    const product = (window.PRODUCTS || {})[productId];

    // 🛑 stop if no size
    if (!size) {
      alert("Please select a size before adding to bag.");
      return;
    }

    // 🛑 stop if product not found (safety)
    if (!product) {
      alert("Product not found.");
      return;
    }

    // --- ✅ NEW STOCK CHECK ---
    if (!product.stock || typeof product.stock[size] === 'undefined') {
        alert("Sorry, this item's stock information is missing.");
        return;
    }

    const availableStock = product.stock[size];
    const cart = readCart();
    const itemInCart = cart.find(i => i.id === `${productId}::${size}`);
    const qtyInCart = itemInCart ? itemInCart.qty : 0;

    if (availableStock <= 0) {
        alert(`Sorry, "${product.name}" (Size: ${size}) is out of stock.`);
        return;
    }

    if ((qtyInCart + requestedQty) > availableStock) {
        alert(`Sorry, you can't add that many. We only have ${availableStock} in stock, and you already have ${qtyInCart} in your cart.`);
        return;
    }
    // --- ✅ END NEW STOCK CHECK ---

    const item = {
      id: `${productId}::${size}`,
      title: product.name,
      price: product.price,
      img: product.images[0],
      qty: requestedQty, // Use the requested quantity
      size
    };

    // ✅ finally add safely
    addToCart(item);
    
    // Call the global notification function
    if (typeof showNotification === "function") {
      showNotification('cart');
    }

    if (typeof renderCartCount === "function") renderCartCount();
  });
}

// ============================
// PROCEED TO CHECKOUT
// ============================

function goToCheckout() {
  const cart = readCart();
  if (cart.length > 0) {
    window.location.href = 'checkout.html';
  } else {
    alert("Your cart is empty.");
  }
}

// Make sure cart count renders on load
renderCartCount();
renderCartSidebar();

// --- ✅ MODIFICATION ---
// All modal-related JS was removed from this file.
// It is now correctly handled *only* in shop.js
// --- ✅ END MODIFICATION ---