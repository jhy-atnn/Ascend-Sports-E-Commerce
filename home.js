// elements
const colorPicker = document.getElementById('shoe-color');
const colorText = document.getElementById('favorite-color');
const shoeBody = document.getElementById('shoe-body');

// safe hex normalizer and validator
function normalizeHex(hex) {
  if (!hex) return null;
  hex = hex.trim();
  if (hex[0] === '#') hex = hex.slice(1);
  if (hex.length === 3) hex = hex.split('').map(ch => ch + ch).join('');
  if (!/^[0-9A-Fa-f]{6}$/.test(hex)) return null;
  return '#' + hex.toUpperCase();
}

// darken or lighten a hex color by percent (-1 to 1). negative -> lighter
function shadeHex(hex, percent) {
  hex = normalizeHex(hex);
  if (!hex) return hex;
  const num = parseInt(hex.slice(1), 16);
  let r = (num >> 16) & 0xFF;
  let g = (num >> 8) & 0xFF;
  let b = num & 0xFF;
  const factor = 1 + percent;
  r = Math.min(255, Math.max(0, Math.round(r * factor)));
  g = Math.min(255, Math.max(0, Math.round(g * factor)));
  b = Math.min(255, Math.max(0, Math.round(b * factor)));
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase();
}

// choose contrast friendly text or keep this for future use
function getContrastColor(hex) {
  hex = normalizeHex(hex);
  if (!hex) return '#000';
  const num = parseInt(hex.slice(1), 16);
  const r = (num >> 16) & 0xFF;
  const g = (num >> 8) & 0xFF;
  const b = num & 0xFF;
  // standard luminance formula
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return lum > 180 ? '#000000' : '#FFFFFF';
}

// initialize UI values
if (colorPicker && colorText) {
  // ensure picker starts black if not set
  if (!colorPicker.value) colorPicker.value = '#000000';
  colorText.value = colorPicker.value;
}

// apply color to shoe parts
function applyColor(hex) {
  const h = normalizeHex(hex);
  if (!h) return;
  colorText.value = h;

  // This one line changes all the lines to your chosen color
  if (shoeBody) shoeBody.setAttribute('stroke', h);
}

// listen to color picker
if (colorPicker) {
  colorPicker.addEventListener('input', (e) => {
    const c = e.target.value;
    applyColor(c);
  });
}

// optional: manual hex input
if (colorText) {
  colorText.addEventListener('input', (e) => {
    const v = e.target.value;
    const n = normalizeHex(v);
    if (n) {
      if (colorPicker) colorPicker.value = n;
      applyColor(n);
    }
  });
}

// initial apply
if (colorPicker) applyColor(colorPicker.value || '#000000');

// --- This code is for the grip slider ---
const grip = document.getElementById('grip-level');
const gripValue = document.getElementById('grip-value');

// Check if both elements exist before adding the listener
if (grip && gripValue) {
  grip.addEventListener('input', () => {
    gripValue.textContent = grip.value;
  });
}

document.addEventListener("DOMContentLoaded", function () {

  // Select the main section we want to observe
  const sectionToObserve = document.querySelector('.about-us-section');

  if (!sectionToObserve) {
    return; // Exit if the section isn't found
  }

  // Set up the options for the observer
  const options = {
    root: null, // Observes intersections relative to the viewport
    threshold: 0.2, // Triggers when 20% of the element is visible
    rootMargin: '0px'
  };

  // Create the Intersection Observer
  const observer = new IntersectionObserver(function (entries, observer) {
    entries.forEach(entry => {
      // When the element is intersecting (scrolled into view)
      if (entry.isIntersecting) {
        // Add the 'is-visible' class to trigger the CSS animation
        entry.target.classList.add('is-visible');

        // Stop observing this element so the animation doesn't re-run
        observer.unobserve(entry.target);
      }
    });
  }, options);

  // Tell the observer to watch the section
  observer.observe(sectionToObserve);
});

/* ===================================================================
   NEW GLOBAL SCROLL ANIMATION SCRIPT
   This will find ALL elements with the .fade-in-section class
   and add the .is-visible class when they scroll into view.
   This will animate the new sections I added.
  ===================================================================
*/
document.addEventListener("DOMContentLoaded", function () {

  // Select all elements you want to fade in
  const sectionsToFade = document.querySelectorAll('.fade-in-section');

  if (sectionsToFade.length === 0) {
    return; // No sections to observe
  }

  const options = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1 // Triggers when 10% of the element is visible
  };

  const observer = new IntersectionObserver(function (entries, observer) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, options);

  // Observe each fade-in section
  sectionsToFade.forEach(section => {
    observer.observe(section);
  });
});

/* ===================================================================
   SCROLL PROGRESS BAR SCRIPT
   Calculates scroll percentage and updates the bar width.
  ===================================================================
*/
window.addEventListener('scroll', function () {
  // Get the scroll progress bar element
  const progressBar = document.getElementById('scroll-progress-bar');
  if (!progressBar) return; // Exit if the element doesn't exist

  // Calculate the scroll percentage
  const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight || document.body.scrollHeight;
  const clientHeight = document.documentElement.clientHeight || window.innerHeight;

  // Ensure we don't divide by zero if content is shorter than viewport
  const totalScrollable = scrollHeight - clientHeight;
  if (totalScrollable <= 0) {
    progressBar.style.width = '0%';
    return;
  }

  const scrollPercent = (scrollTop / totalScrollable) * 100;

  // Update the width of the progress bar
  progressBar.style.width = scrollPercent + '%';
});