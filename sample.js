/******************************
 * Utility & Cart Management  *
 ******************************/
const qs = (s, root = document) => root.querySelector(s);
const qsa = (s, root = document) => Array.from(root.querySelectorAll(s));
const formatPrice = (text) => {
    const n = Number(String(text).replace(/[^0-9.-]+/g, "")) || 0;
    return { raw: n, pretty: '₱ ' + n.toLocaleString('en-PH', { minimumFractionDigits: 2 }) };
};

const CART_KEY = 'ascend_cart_v1';

function readCart() {
    try { return JSON.parse(localStorage.getItem(CART_KEY) || '[]'); } catch (e) { return []; }
}
function writeCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    renderCartCount();
    renderCartSidebar();
}

function addToCart(item) {
    const cart = readCart();
    const idx = cart.findIndex(i => i.id === item.id);
    if (idx > -1) cart[idx].qty = (cart[idx].qty || 1) + (item.qty || 1);
    else cart.push({ ...item, qty: item.qty || 1 });
    writeCart(cart);
    showNotification();
}

function removeFromCart(id) {
    let cart = readCart().filter(i => i.id !== id);
    writeCart(cart);
}

function updateQty(id, qty) {
    let cart = readCart().map(i => i.id === id ? { ...i, qty: Math.max(1, qty) } : i);
    writeCart(cart);
}

function clearCart() {
    localStorage.removeItem(CART_KEY);
    renderCartCount();
    renderCartSidebar();
}

/******************************
 * Notification                *
 ******************************/
const notif = qs('#cart-notification');
let notifTimer = null;
function showNotification() {
    notif.classList.add('show');
    clearTimeout(notifTimer);
    notifTimer = setTimeout(() => notif.classList.remove('show'), 1500);
}

const cartBtn = qs('#cart-btn');
const cartSidebar = qs('#cart-sidebar');
const closeCartBtn = qs('#close-cart');

cartBtn.addEventListener('click', () => {
    cartSidebar.classList.add('open');
    renderCartSidebar();
});
closeCartBtn.addEventListener('click', () => {
    cartSidebar.classList.remove('open');
});

function renderCartCount() {
    const countEl = qs('#cart-count');
    const cart = readCart();
    const totalQty = cart.reduce((s, i) => s + (i.qty || 0), 0);
    countEl.textContent = totalQty;
    countEl.style.display = totalQty ? 'inline-block' : 'none';
}

function renderCartSidebar() {
    const itemsContainer = qs('#cart-items');
    const cart = readCart();
    if (!cart.length) {
        itemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
        qs('#cart-subtotal').textContent = '₱ 0.00';
        return;
    }
    itemsContainer.innerHTML = cart.map(item => `
      <div class="cart-row">
        <img class="cart-thumb" src="${item.img}" alt="${item.title}" />
        <div class="cart-info">
          <div class="cart-title">${item.title}</div>
          <div class="cart-price">₱ ${item.price.toLocaleString('en-PH', { minimumFractionDigits: 2 })}</div>
          <div class="cart-controls">
            <button class="qty-decrease" data-id="${item.id}">-</button>
            <input class="qty-input" data-id="${item.id}" type="number" min="1" value="${item.qty}" />
            <button class="qty-increase" data-id="${item.id}">+</button>
            <button class="remove-item" data-id="${item.id}">Remove</button>
          </div>
        </div>
      </div>`).join('');
}

// Modal opening (triggered by clicking product cards)
function openProductModalFromCard(card) {
  const img = card.querySelector('.product-thumb')?.src || '';
  const title = card.querySelector('.product-title')?.textContent || '';
  const cat = card.querySelector('.category')?.textContent || '';
  const priceText = card.querySelector('.new-price')?.textContent || '';
  const formatted = formatPrice(priceText);

  qs('#modal-image').src = img;
  qs('#modal-title').textContent = title;
  qs('#modal-category').textContent = cat;
  qs('#modal-price').textContent = formatted.pretty;
  qs('#modal-desc').textContent = card.dataset.desc || 'Lightweight running shoe with responsive cushioning.';
  qs('#modal-qty').value = 1;
  qs('#product-modal').classList.add('open');
  qs('#product-modal').setAttribute('aria-hidden', 'false');

  qs('#modal-add').onclick = () => {
    addToCart({
      id: card.dataset.id || title,
      title,
      price: formatted.raw,
      img,
      qty: parseInt(qs('#modal-qty').value)
    });
  };
}

// Close modal
qs('#close-modal').addEventListener('click', () => {
  qs('#product-modal').classList.remove('open');
  qs('#product-modal').setAttribute('aria-hidden', 'true');
});

// Return button
const returnBtn = document.getElementById('modal-return');
if (returnBtn) {
  returnBtn.addEventListener('click', () => {
    const modal = document.getElementById('product-modal');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  });
}
