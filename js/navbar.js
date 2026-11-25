/**
 * navbar.js
 * Handles two navbar behaviours:
 *   1. Scroll shadow — adds `.scrolled` class when page scrolls past 10px
 *   2. Mobile hamburger — toggles the mobile menu open/closed
 */

(function () {
  'use strict';

  const navbar     = document.getElementById('navbar');
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  if (!navbar || !hamburger || !mobileMenu) return;

  // ── Scroll shadow ──────────────────────────────────────
  window.addEventListener('scroll', function () {
    navbar.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });

  // ── Hamburger toggle ───────────────────────────────────
  hamburger.addEventListener('click', function () {
    var isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  // ── Close menu on any link click ───────────────────────
  mobileMenu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

}());
