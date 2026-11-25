/**
 * utils.js
 * Small utility functions shared across modules.
 * Currently handles dynamic copyright year injection.
 * Add other shared helpers here rather than duplicating
 * them across individual module files.
 */

(function () {
  'use strict';

  // ── Dynamic copyright year ─────────────────────────────
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

}());
