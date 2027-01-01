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

  function getHandoffText() {
    try {
      return new URLSearchParams(location.search).get('text') || '';
    } catch (e) {
      return '';
    }
  }
  CT.getHandoffText = getHandoffText;
  CT.readHandoff = getHandoffText;

  function handoffUrl(slug, text) {
    return '/' + slug + '/?text=' + encodeURIComponent(text || '');
  }
  CT.handoffUrl = handoffUrl;

  function handoffUrlParams(slug, params) {
    var qs = new URLSearchParams(params || {}).toString();
    return '/' + slug + '/' + (qs ? '?' + qs : '');
  }
  CT.handoffUrlParams = handoffUrlParams;

  function makeHandoffButton(slug, name, getText) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-ghost btn-sm';
    btn.textContent = 'Send to ' + name;
    btn.addEventListener('click', function () {
      var text = (typeof getText === 'function') ? getText() : '';
      if (!text) {
        if (CT.toast) CT.toast('Nothing to send yet.', 'error');
        return;
      }
      location.href = handoffUrl(slug, text);
    });
    return btn;
  }
  CT.makeHandoffButton = makeHandoffButton;
  CT.createHandoffButton = makeHandoffButton;

  function addHandoff(container, slug, name, getText) {
    if (!container) return null;
    var btn = makeHandoffButton(slug, name, getText);
    container.appendChild(btn);
    return btn;
  }
  CT.addHandoff = addHandoff;
})();
