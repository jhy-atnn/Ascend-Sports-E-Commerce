document.addEventListener("DOMContentLoaded", () => {
    // Get the payment method from the URL (e.g., carddeets.html?method=gcash)
    const urlParams = new URLSearchParams(window.location.search);
    const method = urlParams.get('method');

    const gcashForm = document.getElementById('gcash-form');
    const cardForm = document.getElementById('card-form');
    const title = document.getElementById('payment-title');

    if (method === 'gcash') {
        gcashForm.classList.remove('d-none');
        title.innerText = "GCash Payment";
    } else if (method === 'card') {
        cardForm.classList.remove('d-none');
        title.innerText = "Credit / Debit Card";
    } else {
        // Fallback if accessed directly
        window.location.href = "checkout.html";
    }

    // Handle final submission
    const forms = [document.getElementById('form-gcash'), document.getElementById('form-card')];
    forms.forEach(form => {
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                // In a real Flask app, you'd send a POST request here.
                // For now, we clear the cart and show success.
                localStorage.removeItem("ascend_cart_v1");
                alert("Payment Successful! Redirecting to confirmation...");
                window.location.href = "shop.html";
            });
        }
    });
});