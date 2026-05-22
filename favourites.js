const FAVOURITES_KEY = 'ascend_favourites_v1';

function readFavourites() {
    try { return JSON.parse(localStorage.getItem(FAVOURITES_KEY) || '[]'); }
    catch { return []; }
}

function writeFavourites(favs) {
    localStorage.setItem(FAVOURITES_KEY, JSON.stringify(favs));
    renderFavCount(); // Update counter
    renderFavSidebar(); // Update sidebar
}

function addToFavourites(item) {
    const favs = readFavourites();
    const idx = favs.findIndex(i => i.id === item.id);
    
    if (idx > -1) {
        // Item is already a favourite, let's remove it
        removeFromFavourites(item.id);
        // You could also just do nothing, but toggling feels more natural
        // alert("Removed from favourites.");
    } else {
        // Add new item
        favs.push(item);
        showFavNotification('Added to favourites!');
    }
    
    writeFavourites(favs);
}

function removeFromFavourites(id) {
    let favs = readFavourites();
    favs = favs.filter(i => i.id !== id);
    writeFavourites(favs);
}

function clearFavourites() {
    if (confirm('Clear all favourites?')) {
        localStorage.removeItem(FAVOURITES_KEY);
        renderFavCount();
        renderFavSidebar();
    }
}

/******************************
 * FAVOURITES UI & NOTIFICATION
 ******************************/
function showFavNotification(message) {
    const notif = document.getElementById('fav-notification');
    if (!notif) return;
    notif.textContent = message;
    notif.classList.add('show');
    clearTimeout(window._favNotifTimer);
    window._favNotifTimer = setTimeout(() => notif.classList.remove('show'), 1500);
}

function renderFavCount() {
    const el = document.getElementById('fav-count');
    const favs = readFavourites();
    const total = favs.length;
    if (el) {
        el.textContent = total;
        el.style.display = total ? 'inline-block' : 'none';
    }
}

function renderFavSidebar() {
    const container = document.getElementById('fav-items');
    if (!container) return; // Not on this page
    
    const favs = readFavourites();
    container.innerHTML = '';

    if (!favs.length) {
        container.innerHTML = '<p class="empty-cart">Your favourites list is empty.</p>';
        return;
    }

    favs.forEach(item => {
        const row = document.createElement('div');
        row.className = 'cart-row'; // We can reuse the cart's row style
        row.innerHTML = `
      <img class="cart-thumb" src="${item.img}" alt="${item.title}" />
      <div class="cart-info">
        <div class="cart-title">${item.title}</div>
        <div class="cart-price">₱ ${Number(item.price).toLocaleString('en-PH', { minimumFractionDigits: 2 })}</div>
        <div class="cart-controls">
          <button class="remove-fav-item" data-id="${item.id}">Remove</button>
        </div>
      </div>
    `;
        container.appendChild(row);
    });

    // Attach events
    document.querySelectorAll('.remove-fav-item').forEach(btn =>
        btn.addEventListener('click', () => removeFromFavourites(btn.dataset.id))
    );
}

// Make sure count renders on load
document.addEventListener('DOMContentLoaded', () => {
    renderFavCount();
});