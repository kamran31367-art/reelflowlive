(function () {
  'use strict';

  function isTyping(target) {
    if (!target) return false;
    var tag = target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
    if (target.isContentEditable) return true;
    return false;
  }

  function runButtons() {
    return Array.prototype.slice.call(document.querySelectorAll('[id$="Run"], [data-run]'));
  }

  function runButtonFor(scope) {
    var root = scope || document;
    return root.querySelector('[id$="Run"]') ||
      root.querySelector('[data-run]') ||
      root.querySelector('#generateBtn') ||
      root.querySelector('#preserveBtn');
  }

  /* Accessible keyboard shortcuts dialog. */
  function openShortcuts() {
    var existing = document.getElementById('shortcutsDialog');
    if (existing) { existing.focus(); return; }
    var lastFocus = document.activeElement;
    var wrap = document.createElement('div');
    wrap.id = 'shortcutsDialog';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-labelledby', 'shortcutsTitle');
    wrap.setAttribute('tabindex', '-1');
    wrap.style.cssText = 'position:fixed;inset:0;z-index:110;background:rgba(15,23,42,.45);display:flex;align-items:flex-start;justify-content:center;padding:8vh 16px';
    var box = document.createElement('div');
    box.style.cssText = 'background:#fff;border-radius:14px;width:min(460px,100%);padding:20px;box-shadow:0 24px 60px rgba(15,23,42,.25)';
    box.innerHTML =
      '<h2 id="shortcutsTitle" style="margin:0 0 12px;font-size:18px">Keyboard shortcuts</h2>' +
      '<ul style="margin:0 0 16px;padding-left:18px;line-height:1.9;font-size:14px">' +
      '<li><b>Enter</b> &mdash; run the current tool</li>' +
      '<li><b>Ctrl / &#8984; + Enter</b> &mdash; run from a text box</li>' +
      '<li><b>Ctrl / &#8984; + K</b> &mdash; search tools</li>' +
      '<li><b>?</b> &mdash; open this list</li>' +
      '<li><b>Esc</b> &mdash; close this list</li>' +
      '</ul>' +
      '<button type="button" class="btn btn-primary" id="shortcutsClose">Close</button>';
    wrap.appendChild(box);
    document.body.appendChild(wrap);
    var closeBtn = document.getElementById('shortcutsClose');
    function close() {
      wrap.remove();
      document.removeEventListener('keydown', onKey);
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    }
    function onKey(e) {
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key === 'Tab') {
        var f = Array.prototype.slice.call(wrap.querySelectorAll('a[href], button, [tabindex]:not([tabindex="-1"])')).filter(function (el) { return !el.disabled && el.offsetParent !== null; });
        if (!f.length) { e.preventDefault(); return; }
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }
    document.addEventListener('keydown', onKey);
    wrap.addEventListener('click', function (e) { if (e.target === wrap) close(); });
    if (closeBtn) { closeBtn.addEventListener('click', close); closeBtn.focus(); }
  }

  function init() {
    // Hint on run buttons
    runButtons().forEach(function (btn) {
      if (!btn.title) btn.title = 'Run (Enter)';
      btn.setAttribute('aria-keyshortcuts', 'Enter');
    });

    // Enter-to-run inside tool workspaces; Ctrl/Cmd+Enter from text boxes.
    document.addEventListener('keydown', function (e) {
      if (e.key === '?' && !e.metaKey && !e.ctrlKey && !e.altKey && !isTyping(e.target)) {
        e.preventDefault();
        openShortcuts();
        return;
      }
      if (e.key !== 'Enter') return;
      if (e.metaKey || e.ctrlKey || e.altKey) {
        // Ctrl/Cmd+Enter is allowed inside text areas.
        var wsKey = e.target && e.target.closest ? e.target.closest('.workspace') : null;
        if (!wsKey) return;
        var runKey = runButtonFor(wsKey);
        if (!runKey) return;
        e.preventDefault();
        runKey.click();
        return;
      }
      var target = e.target;
      if (!target || !target.closest) return;
      if (target.tagName === 'TEXTAREA') return;
      if (target.isContentEditable) return;
      var ws = target.closest('.workspace');
      if (!ws) return;
      var runBtn = runButtonFor(ws);
      if (!runBtn) return;
      e.preventDefault();
      runBtn.click();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 0); });
  else setTimeout(init, 0);
})();
