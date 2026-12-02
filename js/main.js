/**
 * main.js — Tab switching logic
 * Cybersecurity Fundamentals Dashboard
 */

(function () {
  'use strict';

  const tabs = document.querySelectorAll('.nav-tab');
  const panels = document.querySelectorAll('.section-panel');

  function activateTab(targetId) {
    // Update tab buttons
    tabs.forEach(function (tab) {
      const isTarget = tab.dataset.target === targetId;
      tab.classList.toggle('active', isTarget);
      tab.setAttribute('aria-selected', isTarget ? 'true' : 'false');
    });

    // Update section panels
    panels.forEach(function (panel) {
      panel.classList.toggle('active', panel.id === targetId);
    });
  }

  // Attach click listeners
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      activateTab(tab.dataset.target);
    });
  });

  // Support keyboard navigation (←/→ arrow keys on tab bar)
  tabs.forEach(function (tab, index) {
    tab.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const dir = e.key === 'ArrowRight' ? 1 : -1;
        const next = tabs[(index + dir + tabs.length) % tabs.length];
        next.focus();
        activateTab(next.dataset.target);
      }
    });
  });

})();
