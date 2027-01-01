(function () {
  'use strict';
  var STACK_KEY_PREFIX = 'rfl_undo_';
  var MAX = 10;

  function collectValues(ws) {
    var vals = {};
    ws.querySelectorAll('input, select, textarea').forEach(function (el) {
      if (!el.id || el.type === 'file') return;
      if (el.type === 'checkbox') vals[el.id] = el.checked;
      else vals[el.id] = el.value;
    });
    return vals;
  }
  function applyValues(ws, vals) {
    Object.keys(vals).forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      if (el.type === 'checkbox') el.checked = !!vals[id];
      else el.value = vals[id];
    });
  }

  function init() {
    var ws = document.querySelector('.workspace');
    if (!ws) return;
    var runBtn = document.querySelector('[id$="Run"]');
    if (!runBtn) return;
    var actions = document.querySelector('.split-actions');
    if (!actions) return;

    var slug = location.pathname;
    var key = STACK_KEY_PREFIX + slug;
    var stack = [];
    var skipSave = false;
    try { stack = JSON.parse(sessionStorage.getItem(key) || '[]') || []; } catch (e) { stack = []; }

    // Undo button
    if (document.getElementById('toolUndo')) return;
    var btn = document.createElement('button');
    btn.id = 'toolUndo';
    btn.type = 'button';
    btn.className = 'btn btn-ghost';
    btn.textContent = 'Undo';
    function updateState() { btn.disabled = stack.length <= 1; btn.style.opacity = stack.length <= 1 ? '0.5' : '1'; }
    updateState();

    // Save snapshot before each run (capture phase)
    runBtn.addEventListener('click', function () {
      if (skipSave) { skipSave = false; return; }
      var snap = collectValues(ws);
      stack.push(snap);
      if (stack.length > MAX) stack.shift();
      try { sessionStorage.setItem(key, JSON.stringify(stack)); } catch (e) { /* ignore */ }
      updateState();
    }, true);

    btn.addEventListener('click', function () {
      if (!stack.length) return;
      // pop the current (just saved by last run) and restore previous
      stack.pop();
      if (!stack.length) { try { sessionStorage.setItem(key, JSON.stringify(stack)); } catch (e) {} updateState(); return; }
      var prev = stack[stack.length - 1];
      applyValues(ws, prev);
      try { sessionStorage.setItem(key, JSON.stringify(stack)); } catch (e) { /* ignore */ }
      updateState();
      // recompute (skip saving a snapshot for this run)
      skipSave = true;
      setTimeout(function () { runBtn.click(); }, 30);
    });

    actions.appendChild(btn);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 0); });
  else setTimeout(init, 0);
})();
