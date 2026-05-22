/******************************
 * NOTIFICATION LOGIC         *
 ******************************/
'use strict';

// Get BOTH notification elements
const cartNotif = document.querySelector('#cart-notification');
const favNotif = document.querySelector('#fav-notification');

// Timers must be in this file with the function
let cartNotifTimer = null;
let favNotifTimer = null;

/**
 * Shows a pop-up notification for 'cart' or 'fav'
 * @param {'cart' | 'fav'} type - The type of notification to show.
 */
function showNotification(type) {
  let notifElement;
  let timer;

  if (type === 'cart') {
    notifElement = cartNotif;
    clearTimeout(cartNotifTimer);
  } else if (type === 'fav') {
    notifElement = favNotif;
    clearTimeout(favNotifTimer);
  } else {
    return; // Do nothing if type is unknown
  }

  if (!notifElement) return; // safety check

  notifElement.classList.add('show');
  
  // Set a new timer
  const newTimer = setTimeout(() => {
    notifElement.classList.remove('show');
  }, 1500);

  // Store the timer
  if (type === 'cart') {
    cartNotifTimer = newTimer;
  } else if (type === 'fav') {
    favNotifTimer = newTimer;
  }
}