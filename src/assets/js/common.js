/* ReelFlow Toolkit - shared UI helpers */
(function () {
  'use strict';
  var root = typeof window !== 'undefined' ? window : globalThis;
  var CT = (root.CT = root.CT || {});

  function ready(init) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 0); });
    } else {
      setTimeout(init, 0);
    }
  }
  CT.ready = ready;
  CT.onReady = ready;
  CT.whenReady = ready;

  function findActionRow(runId) {
    var rows = document.querySelectorAll('.split-actions');
    if (!rows.length) return null;
    if (runId) {
      var target = null;
      for (var i = 0; i < rows.length; i++) {
        if (rows[i].querySelector('#' + runId) || rows[i].querySelector('button[id$="Download"]')) {
          target = rows[i];
        }
      }
      if (target) return target;
      return rows[rows.length - 1];
    }
    return rows[0];
  }
  CT.findActionRow = findActionRow;

  function injectButton(container, id, text, onClick, className) {
    if (!container) return null;
    if (document.getElementById(id)) return null;
    var btn = document.createElement('button');
    btn.id = id;
    btn.type = 'button';
    btn.className = className || 'btn btn-ghost';
    if (text != null) btn.textContent = text;
    if (typeof onClick === 'function') btn.addEventListener('click', onClick);
    container.appendChild(btn);
    return btn;
  }
  CT.injectButton = injectButton;
  CT.injectToolButton = injectButton;
  CT.createButton = injectButton;
})();
