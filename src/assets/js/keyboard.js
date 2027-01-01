(function () {
  'use strict';
  function runButtons() {
    return Array.prototype.slice.call(document.querySelectorAll('[id$="Run"]'));
  }
  function init() {
    // Hint on run buttons
    runButtons().forEach(function (btn) {
      if (!btn.title) btn.title = 'Run (Enter)';
      btn.setAttribute('aria-keyshortcuts', 'Enter');
    });
    // Enter-to-run inside tool workspaces
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      var target = e.target;
      if (!target || !target.closest) return;
      if (target.tagName === 'TEXTAREA') return;
      if (target.isContentEditable) return;
      var ws = target.closest('.workspace');
      if (!ws) return;
      var runBtn = ws.querySelector('[id$="Run"]') || document.querySelector('[id$="Run"]');
      if (!runBtn) return;
      e.preventDefault();
      runBtn.click();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 0); });
  else setTimeout(init, 0);
})();
