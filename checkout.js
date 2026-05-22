// checkout.js

document.addEventListener("DOMContentLoaded", () => {
  const cartKey = "ascend_cart_v1";
  const cart = JSON.parse(localStorage.getItem(cartKey)) || [];

  const checkoutContainer = document.getElementById("checkout-items");
  const subtotalElem = document.getElementById("subtotal");
  const totalElem = document.getElementById("total");
  const shippingElem = document.getElementById("shipping");
  const orderDataInput = document.getElementById("order_data");
  const thankyouModal = document.getElementById("thankyou-modal");

  if (cart.length === 0) {
    checkoutContainer.innerHTML = `<p class="text-muted">Your cart is empty.</p>`;
    subtotalElem.textContent = "₱0.00";
    totalElem.textContent = "₱0.00";
    return;
  }

  let subtotal = 0;
  checkoutContainer.innerHTML = "";

  cart.forEach(item => {
    const itemTotal = item.price * item.qty;
    subtotal += itemTotal;

    const div = document.createElement("div");
    div.classList.add("order-item");
    div.innerHTML = `
      <img src="${item.img}" alt="${item.title}">
      <div class="item-details">
        <h6>${item.title}</h6>
        ${item.size ? `<small>Size: ${item.size}</small><br>` : ""}
        <small>Qty: ${item.qty}</small>
      </div>
      <div class="price">₱${itemTotal.toLocaleString()}</div>
    `;
    checkoutContainer.appendChild(div);
  });

  const shipping = 50;
  const total = subtotal + shipping;

  subtotalElem.textContent = `₱${subtotal.toLocaleString()}`;
  shippingElem.textContent = `₱${shipping.toLocaleString()}`;
  totalElem.textContent = `₱${total.toLocaleString()}`;

  // Encode order data
  orderDataInput.value = encodeURIComponent(JSON.stringify(cart));
// Handle form submission
  const form = document.getElementById("checkout-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Get the selected payment method from the dropdown
    const paymentMethod = document.getElementById("payment-method").value;

    if (paymentMethod === "gcash" || paymentMethod === "card") {
      // REDIRECT: Go to the details page for online payments
      window.location.href = `carddeets.html?method=${paymentMethod}`;
    } else {
      // COD: Process immediately with existing logic
      const params = new URLSearchParams(new FormData(form)).toString();
      fetch(`/process_payment?${params}`)
        .then(res => res.json())
        .then(() => {
          localStorage.removeItem(cartKey);
          showThankYouModal();
        })
        .catch(() => {
          // fallback in case backend unavailable
          localStorage.removeItem(cartKey);
          showThankYouModal();
        });
    }
  });

  // Show Thank You modal (For COD users)
  function showThankYouModal() {
    if (thankyouModal) {
      thankyouModal.classList.add("show");
      thankyouModal.addEventListener("click", () => {
        window.location.href = "shop.html";
      });
    }
  }
});