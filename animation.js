function changeColor(color) {
  // Add a check here in case 'ascend-logo' isn't on every page
  const logo = document.getElementById('ascend-logo');
  if (logo) {
    logo.style.color = color;
  }
}

// --- Login/Register Toggle Logic ---
const container = document.getElementById('container');
const toggleBtn = document.getElementById('toggleBtn');
const togglePanel = document.getElementById('togglePanel');

// ONLY run this code if all the toggle elements exist
if (container && toggleBtn && togglePanel) {
  // Toggle panel functionality
  toggleBtn.addEventListener('click', () => {
    container.classList.toggle('active');

    // --- MODIFIED TEXT ANIMATION ---
    const h2 = togglePanel.querySelector('h2');
    const p = togglePanel.querySelector('p');

    // Fade and slide text UP
    h2.style.opacity = 0;
    p.style.opacity = 0;
    h2.style.transform = 'translateY(-30px)';
    p.style.transform = 'translateY(-30px)';

    setTimeout(() => {
      // Change text content
      if (container.classList.contains('active')) {
        h2.textContent = 'Welcome Back!';
        p.textContent = 'Already have an account?';
        toggleBtn.textContent = 'Login';
      } else {
        h2.textContent = 'Hello, Welcome!';
        p.textContent = 'Don’t have an account?';
        toggleBtn.textContent = 'Register';
      }

      // Prepare to fade in (from below)
      h2.style.transform = 'translateY(30px)';
      p.style.transform = 'translateY(30px)';

      requestAnimationFrame(() => {
        // Fade and slide in (to center)
        h2.style.opacity = 1;
        p.style.opacity = 1;
        h2.style.transform = 'translateY(0)';
        p.style.transform = 'translateY(0)';
      });

    }, 200); // <-- UPDATED TIMEOUT (was 300)
  });
}

// --- Scroll to Top Button Logic ---
const scrollTopBtn = document.getElementById('scrollTopBtn');

// Check if the button actually exists on the page before adding listeners
if (scrollTopBtn) {

  // --- 1. Show/Hide button on scroll ---
  window.addEventListener('scroll', () => {
    // Show button if scrolled more than 300px, otherwise hide it
    if (window.scrollY > 300) {
      // These classes are defined in the <style> block in the HTML
      scrollTopBtn.classList.remove('opacity-0', 'invisible');
      scrollTopBtn.classList.add('opacity-100', 'visible');
    } else {
      scrollTopBtn.classList.remove('opacity-100', 'visible');
      scrollTopBtn.classList.add('opacity-0', 'invisible');
    }
  });

  // --- 2. Smooth scroll to top on click ---
  scrollTopBtn.addEventListener('click', (e) => {
    // Prevent the default link behavior (jumping to #)
    e.preventDefault();

    // Use the modern, smooth scrolling API
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}