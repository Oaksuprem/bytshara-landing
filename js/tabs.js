/**
 * tabs.js
 * Use-case tab switcher.
 * Reads `data-panel` from each `.uc-tab` button and toggles
 * the matching `#panel-<name>` element visible.
 * Also updates aria-selected for accessibility.
 */

(function () {
  'use strict';

  var tabs   = document.querySelectorAll('.uc-tab');
  var panels = document.querySelectorAll('.uc-panel');

  if (!tabs.length || !panels.length) return;

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var target = tab.dataset.panel;

      // Deactivate all tabs and panels
      tabs.forEach(function (t) {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      panels.forEach(function (p) {
        p.classList.remove('active');
      });

      // Activate the clicked tab and its panel
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      var panel = document.getElementById('panel-' + target);
      if (panel) panel.classList.add('active');
    });
  });

}());
