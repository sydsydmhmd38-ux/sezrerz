/**
 * File: script.js
 * Description: JavaScript for sezerz static page. Handles gallery lightbox interactivity.
 */

/**
 * Initializes gallery lightbox behavior.
 * - Opens modal when a gallery item is clicked.
 * - Closes modal on backdrop click, close button, or Escape key.
 */
(function(){
  'use strict';

  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const items = document.querySelectorAll('.grid-item');
  const closeActions = document.querySelectorAll('[data-action="close"]');

  /**
   * Open lightbox with given image src.
   * @param {string} src - Image URL to show.
   */
  function openLightbox(src){
    lbImg.src = src;
    lb.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
  }

  /**
   * Close the lightbox and clear image.
   */
  function closeLightbox(){
    lb.setAttribute('aria-hidden','true');
    lbImg.src = '';
    document.body.style.overflow = '';
  }

  // Attach click handlers to gallery items
  items.forEach(btn => {
    btn.addEventListener('click', () => {
      const src = btn.getAttribute('data-src') || btn.querySelector('img')?.src;
      if(src) openLightbox(src);
    });
  });

  // Close buttons and backdrop
  closeActions.forEach(el => el.addEventListener('click', closeLightbox));

  // Close on Escape key
  window.addEventListener('keydown', (e) => {
    if(e.key === 'Escape') closeLightbox();
  });

  // Accessibility: trap focus inside lightbox when open (simple approach)
  document.addEventListener('focus', function(e){
    if(lb.getAttribute('aria-hidden') === 'false' && !lb.contains(e.target)){
      e.stopPropagation();
      lb.querySelector('.lightbox-close')?.focus();
    }
  }, true);
})();