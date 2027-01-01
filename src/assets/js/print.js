(function () {
  'use strict';
  function init() {
    var actions = document.querySelector('.split-actions');
    if (!actions || document.getElementById('toolPrint')) return;
    var btn = document.createElement('button');
    btn.id = 'toolPrint';
    btn.type = 'button';
    btn.className = 'btn btn-ghost';
    btn.textContent = 'Print';
    btn.addEventListener('click', function () { window.print(); });
    actions.appendChild(btn);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 0); });
  else setTimeout(init, 0);
})();
