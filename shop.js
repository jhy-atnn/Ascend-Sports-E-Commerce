/******************************
 * Utility & Cart Management  *
 ******************************/
const qs = (s, root = document) => root.querySelector(s);
const qsa = (s, root = document) => Array.from(root.querySelectorAll(s));
const formatPrice = (text) => {
    // Accepts "₱ 9,990.00" or similar; normalizes to number and returns formatted string
    const n = Number(String(text).replace(/[^0-9.-]+/g, "")) || 0;
    return { raw: n, pretty: '₱ ' + n.toLocaleString('en-PH', { minimumFractionDigits: 2 }) };
};

/******************************
 * UI: Search functionality    *
 ******************************/
const searchInput = qs('#site-search');
const clearSearchBtn = qs('#clear-search');
if (searchInput) {
    searchInput.addEventListener('input', () => {
        const q = searchInput.value.trim().toLowerCase();
        qsa('.product-card').forEach(card => {
            const title = card.querySelector('.product-title')?.textContent.toLowerCase() || '';
            const cat = card.querySelector('.category')?.textContent.toLowerCase() || '';
            if (!q || title.includes(q) || cat.includes(q)) {
                card.style.display = '';
            } else {
                card.style.display = 'none';
            }
        });
    });
}
if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
        searchInput.value = '';
        searchInput.dispatchEvent(new Event('input'));
    });
}

/******************************
 * UI: Hover & Product click  *
 ******************************/
// open modal when clicking image or title
function openProductModalFromCard(card) {
    // Check if the modal exists on this page
    const modal = qs('#product-modal');
    if (!modal) return; // Do nothing if modal HTML is not found

    const img = card.querySelector('.product-thumb')?.src || '';
    const title = card.querySelector('.product-title')?.textContent || '';
    const cat = card.querySelector('.category')?.textContent || '';
    const priceText = card.querySelector('.new-price')?.textContent || '';
    const formatted = formatPrice(priceText);

    qs('#modal-image').src = img;
    qs('#modal-title').textContent = title;
    qs('#modal-category').textContent = cat;
    qs('#modal-price').textContent = formatted.pretty;
    qs('#modal-desc').textContent = (card.dataset.desc) ? card.dataset.desc : 'Lightweight running shoe with responsive cushioning.';
    qs('#modal-qty').value = 1;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');

    // set add button action
    qs('#modal-add').onclick = () => {
        addToCart({
            id: card.dataset.id || title,
            title,
            price: formatted.raw,
            img,
            qty: parseInt(qs('#modal-qty').value) || 1
        });
        // Also call the cart notification
        if (typeof showNotification === "function") {
            showNotification('cart');
        }
    };
}

qsa('.product-card').forEach(card => {
    // click image/title opens modal
    // ✅ MODIFICATION: Use .product-thumb or .card-img-top for home.html compatibility
    const clickable = card.querySelector('.product-thumb') || card.querySelector('.card-img-top') || card.querySelector('.product-title');
    if (clickable) {
        clickable.style.cursor = 'pointer';
        clickable.addEventListener('click', () => openProductModalFromCard(card));
    }

    // --- Add to Cart button ---
    // ✅ MODIFICATION: Check if button exists before adding listener
    const atc = card.querySelector('.add-to-cart');
    if (atc) {
        atc.addEventListener('click', (e) => {
            e.stopPropagation();

            const productId = card.dataset.id;
            // Check for global PRODUCTS object
            if (typeof window.PRODUCTS === 'undefined') {
                console.error("PRODUCTS data is not loaded.");
                return;
            }

            const product = window.PRODUCTS[productId];

            if (!product || !product.stock) {
                alert("Sorry, this product's details are unavailable.");
                return;
            }

            // Find the first available size
            let firstAvailableSize = null;
            const definedSizes = ["US 7", "US 7.5", "US 8", "US 8.5", "US 9"];
            for (const size of definedSizes) {
                if (product.stock[size] > 0) {
                    firstAvailableSize = size;
                    break;
                }
            }

            if (!firstAvailableSize) {
                alert(`Sorry, all sizes for "${product.name}" are out of stock. Please click the item to see details.`);
                return;
            }

            const availableStock = product.stock[firstAvailableSize];
            const cart = readCart(); // readCart() is from cart.js
            const itemInCart = cart.find(i => i.id === `${productId}::${firstAvailableSize}`);
            const qtyInCart = itemInCart ? itemInCart.qty : 0;

            if ((qtyInCart + 1) > availableStock) { // We are only adding 1
                alert(`Sorry, you can't add more of "${product.name}" (Size: ${firstAvailableSize}). We only have ${availableStock} in stock, and you already have ${qtyInCart} in your cart.`);
                return;
            }

            const title = card.querySelector('.product-title')?.textContent || 'Item';
            const priceText = card.querySelector('.new-price, .price')?.textContent || '₱0';
            const { raw } = formatPrice(priceText);
            const img = card.querySelector('.product-thumb, .card-img-top')?.src || '';

            const item = {
                id: `${productId}::${firstAvailableSize}`,
                title: title,
                price: raw,
                img: img,
                qty: 1,
                size: firstAvailableSize
            };

            addToCart(item); // addToCart is from cart.js
            showNotification('cart'); // This will now call the function from notifications.js
        });
    } // ✅ END if(atc)

    // --- Add to Favourites button ---
    // ✅ MODIFICATION: Check if button exists before adding listener
    const atf = card.querySelector('.add-to-fav');
    if (atf) {
        atf.addEventListener('click', (e) => {
            e.stopPropagation(); // Don't open the modal

            const productId = card.dataset.id;
            const title = card.querySelector('.product-title')?.textContent || 'Item';
            const priceText = card.querySelector('.new-price, .price')?.textContent || '₱0';
            const { raw } = formatPrice(priceText);
            const img = card.querySelector('.product-thumb, .card-img-top')?.src || '';

            const item = {
                id: productId,
                title: title,
                price: raw,
                img: img
            };

            addToFavourites(item); // from favourites.js

            const nowActive = atf.classList.toggle('active');
            if (nowActive) {
                showNotification('fav'); // This will now call the function from notifications.js
            }
        });
    } // ✅ END if(atf)
});

/******************************
 * Cart sidebar rendering      *
 ******************************/
const cartBtn = qs('#cart-btn');
const cartSidebar = qs('#cart-sidebar');
const closeCartBtn = qs('#close-cart');

if (cartBtn) {
    cartBtn.addEventListener('click', () => {
        if (cartSidebar) { // ✅ Check if sidebar exists
            cartSidebar.classList.add('open');
            cartSidebar.setAttribute('aria-hidden', 'false');
            renderCartSidebar();
        }
    });
}
if (closeCartBtn) {
    closeCartBtn.addEventListener('click', () => {
        if (cartSidebar) { // ✅ Check if sidebar exists
            cartSidebar.classList.remove('open');
            cartSidebar.setAttribute('aria-hidden', 'true');
        }
    });
}

// Note: renderCartCount and renderCartSidebar are called from cart.js on load
// We just need to wire up the buttons that might exist on other pages

const clearCartBtn = qs('#clear-cart');
if (clearCartBtn) {
    clearCartBtn.addEventListener('click', () => {
        if (confirm('Clear cart?')) clearCart();
    });
}

/******************************
 * Favourites sidebar rendering *
 ******************************/
const favBtn = qs('#fav-btn');
const favSidebar = qs('#fav-sidebar');
const closeFavBtn = qs('#close-fav');

if (favBtn) {
    favBtn.addEventListener('click', () => {
        if (favSidebar) { // ✅ Check if sidebar exists
            favSidebar.classList.add('open');
            favSidebar.setAttribute('aria-hidden', 'false');
            renderFavSidebar(); // from favourites.js
        }
    });
}
if (closeFavBtn) {
    closeFavBtn.addEventListener('click', () => {
        if (favSidebar) { // ✅ Check if sidebar exists
            favSidebar.classList.remove('open');
            favSidebar.setAttribute('aria-hidden', 'true');
        }
    });
}
// Wire up clear favourites button
const clearFavBtn = qs('#clear-fav');
if (clearFavBtn) {
    clearFavBtn.addEventListener('click', () => {
        clearFavourites(); // from favourites.js
    });
}


/******************************
 * Other UI (Stars, Header)   *
 ******************************/

// ✅ MODIFICATION: Wrapped star rating code in a check
const stars = qsa('.star');
const ratingText = qs('.rating-text');
let rating = 0;

// Only run star rating code if the elements actually exist on the page
if (stars.length > 0 && ratingText) {
    stars.forEach((star, index) => {
        star.addEventListener('mouseover', () => {
            stars.forEach((s, i) => {
                s.classList.toggle('hover', i <= index);
            });
        });

        star.addEventListener('mouseout', () => {
            stars.forEach((s, i) => {
                s.classList.remove('hover');
            });
        });

        star.addEventListener('click', () => {
            rating = index + 1;
            stars.forEach((s, i) => {
                s.classList.toggle('active', i < rating);
            });
            ratingText.textContent = `You rated this Website ${rating} out of 5`;
        });
    });
} // ✅ END of check


/**
 * header & go top btn active on page scroll
 */

// ✅ MODIFICATION: Changed selector to work on ALL pages
const header = document.querySelector("header"); // Selects the <header> tag
const goTopBtn = document.querySelector("[data-go-top]"); // This is fine if it's null

window.addEventListener("scroll", function () {
    if (window.scrollY >= 80) {
        if (header) header.classList.add("scrolled"); // Use "scrolled" class from your CSS
        if (goTopBtn) goTopBtn.classList.add("active");
    } else {
        if (header) header.classList.remove("scrolled");
        if (goTopBtn) goTopBtn.classList.remove("active");
    }
});


// Accessibility: close modal or cart with escape
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        const modal = qs('#product-modal');
        if (modal) {
            modal.classList.remove('open');
            modal.setAttribute('aria-hidden', 'true');
        }

        if (cartSidebar) {
            cartSidebar.classList.remove('open');
            cartSidebar.setAttribute('aria-hidden', 'true');
        }

        if (favSidebar) {
            favSidebar.classList.remove('open');
            favSidebar.setAttribute('aria-hidden', 'true');
        }
    }
});

// Close modal
const modalClose = qs('#modal-close');
if (modalClose) {
    modalClose.addEventListener('click', () => {
        const modal = qs('#product-modal');
        if (modal) { // ✅ Check if modal exists
            modal.classList.remove('open');
            modal.setAttribute('aria-hidden', 'true');
        }
    });
}