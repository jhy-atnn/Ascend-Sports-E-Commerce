/************** PRODUCT DISPLAY ONLY **************/
const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

// Read the product from the global window.PRODUCTS object (defined in products-data.js)
const product = window.PRODUCTS ? window.PRODUCTS[productId] : null;

if (product) {
  // Display product details
  document.getElementById("product-title").textContent = product.name;
  document.getElementById("product-category").textContent = product.category;
  document.getElementById("product-price").textContent = "₱ " + product.price.toLocaleString('en-PH', { minimumFractionDigits: 2 });
  document.getElementById("product-desc").textContent = product.desc;
  document.getElementById("product-image").src = product.images[0];

  // Load thumbnails
  const thumbs = document.querySelector(".product-thumbs");
  thumbs.innerHTML = product.images
    .map((img, i) => `<img src="${img}" class="thumb ${i === 0 ? 'active' : ''}" alt="${product.name}">`)
    .join("");

  document.querySelectorAll(".thumb").forEach(thumb => {
    thumb.addEventListener("click", () => {
      document.querySelectorAll(".thumb").forEach(t => t.classList.remove("active"));
      thumb.classList.add("active");
      document.getElementById("product-image").src = thumb.src;
    });
  });

  // --- ✅ Disable out-of-stock sizes ---
  if (product.stock) {
    document.querySelectorAll('.size-btn').forEach(btn => {
      const size = btn.textContent;
      const stockLevel = product.stock[size];
      
      // Check if stock is 0 or undefined
      if (stockLevel === 0 || typeof stockLevel === 'undefined') {
        btn.disabled = true;
        btn.style.textDecoration = 'line-through';
        btn.classList.add('btn-outline-danger');
        btn.classList.remove('btn-outline-secondary');
      }
    });
  }
  // --- ✅ END ---

  // Accordion info
  const accordion = document.getElementById("productDetails");
  if (accordion) {
      accordion.innerHTML = `
        <div class="accordion-item">
          <h2 class="accordion-header" id="headingDetails-${productId}">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse"
              data-bs-target="#collapseDetails-${productId}" aria-expanded="false" aria-controls="collapseDetails-${productId}">
              View Product Details
            </button>
          </h2>
          <div id="collapseDetails-${productId}" class="accordion-collapse collapse" aria-labelledby="headingDetails-${productId}">
            <div class="accordion-body">${product.details}</div>
          </div>
        </div>
        <div class="accordion-item">
          <h2 class="accordion-header" id="headingShipping-${productId}">
            <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse"
              data-bs-target="#collapseShipping-${productId}" aria-expanded="false" aria-controls="collapseShipping-${productId}">
              Free Delivery and Returns
            </button>
          </h2>
          <div id="collapseShipping-${productId}" class="accordion-collapse collapse" aria-labelledby="headingShipping-${productId}">
            <div class="accordion-body">${product.shipping}</div>
          </div>
        </div>
      `;
  }

  // ============================
  // PRODUCT PAGE: SIZE SELECTION
  // ============================
  
  let selectedSize = null;
  // Get the new stock display element
  const stockDisplay = document.getElementById('stock-display');

  // Find all size buttons and add click listeners
  document.querySelectorAll('.size-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      // Don't do anything if the button is disabled (out of stock)
      if (btn.disabled) return; 

      // Remove 'active' state from all other non-disabled buttons
      document.querySelectorAll('.size-btn').forEach(b => {
        if (!b.disabled) { 
          b.classList.remove('btn-dark'); 
          b.classList.add('btn-outline-secondary');
        }
      });

      // Add 'active' state to the clicked button
      btn.classList.add('btn-dark');
      btn.classList.remove('btn-outline-secondary');
      
      // Store the selected size
      selectedSize = btn.textContent;

      // --- ✅ NEW LOGIC TO UPDATE STOCK TEXT ---
      const stockLevel = product.stock[selectedSize];

      if (stockDisplay) { // Check if stockDisplay element exists
          if (typeof stockLevel === 'undefined') {
              stockDisplay.textContent = "Stock information unavailable.";
              stockDisplay.className = 'small text-muted mt-2'; // Reset to default
          } else if (stockLevel > 10) {
              stockDisplay.textContent = "In Stock";
              stockDisplay.className = 'small text-success mt-2 fw-bold'; // Green
          } else if (stockLevel > 0) {
              stockDisplay.textContent = `Only ${stockLevel} left!`;
              stockDisplay.className = 'small text-warning mt-2 fw-bold'; // Orange/Yellow
          } else {
              stockDisplay.textContent = "Please select a size to see stock.";
              stockDisplay.className = 'small text-muted mt-2';
          }
      }
      // --- ✅ END NEW LOGIC ---

    });
  });

  // This function must also be inside the `if (product)` block
  window._getSelectedSize = function() {
    return selectedSize;
  }

  // --- ✅ FAVOURITE BUTTON CLICK (MODIFIED) ---
  const favButton = document.getElementById('favourite');
  if (favButton) {
    favButton.addEventListener('click', () => {
      const item = {
        id: productId,
        title: product.name,
        price: product.price,
        img: product.images[0]
      };
      
      addToFavourites(item); // from favourites.js
      
      // Toggle visual feedback
      const nowActive = favButton.classList.toggle('active');
      
      // --- ✅ MODIFICATION ---
      // Only show notification when adding (not removing)
      if (nowActive && typeof showNotification === "function") {
        showNotification('fav');
      }
      // --- ✅ END MODIFICATION ---
    });
  }

} else {
  // If product is not found
  const productDetail = document.querySelector(".product-detail");
  if (productDetail) {
      productDetail.innerHTML = `
        <div class="text-center py-5">
          <h3>Product not found</h3>
          <a href="shop.html" class="btn btn-dark mt-3">Return to Shop</a>
        </div>`;
  }
}