(function () {
  'use strict';
  var root = typeof window !== 'undefined' ? window : globalThis;
  var CONFIG_IDS = ['mathConfig', 'physicsConfig', 'chemistryConfig', 'utilityConfig'];
  var RUN_IDS = { mathConfig: 'mathRun', physicsConfig: 'physicsRun', chemistryConfig: 'chemistryRun', utilityConfig: 'utilityRun' };

  function getConfig() {
    for (var i = 0; i < CONFIG_IDS.length; i++) {
      var el = document.getElementById(CONFIG_IDS[i]);
      if (el) {
        try { return { id: CONFIG_IDS[i], config: JSON.parse(el.textContent) }; } catch (e) { return null; }
      }
    }
    return null;
  }


  function applyParams(config) {
    var params = new URLSearchParams(location.search);
    var changed = false;
    (config.fields || []).forEach(function (field) {
      if (!params.has(field.id)) return;
      var element = document.getElementById(field.id);
      if (!element) return;
      var v = params.get(field.id);
      if (field.type === 'checkbox') element.checked = v === '1' || v === 'true';
      else element.value = v;
      changed = true;
    });
    return changed;
  }

  function buildShareUrl(config) {
    var params = new URLSearchParams();
    (config.fields || []).forEach(function (field) {
      if (field.type === 'file') return;
      var element = document.getElementById(field.id);
      if (!element) return;
      var v = (field.type === 'checkbox') ? (element.checked ? '1' : '0') : element.value;
      if (v !== '' && v != null) params.set(field.id, v);
    });
    var qs = params.toString();
    return location.origin + location.pathname + (qs ? '?' + qs : '');
  }

  function injectShareButton(config, runId) {
    // Add a Share button to the result action row if not already present.
    if (document.getElementById('toolShare')) return;
    var rows = document.querySelectorAll('.split-actions');
    var targetRow = null;
    for (var i = 0; i < rows.length; i++) {
      if (rows[i].querySelector('#' + runId) || rows[i].querySelector('button[id$="Download"]')) { targetRow = rows[i]; }
    }
    if (!targetRow && rows.length) targetRow = rows[rows.length - 1];
    if (!targetRow) return;
    var btn = document.createElement('button');
    btn.id = 'toolShare';
    btn.type = 'button';
    btn.className = 'btn btn-ghost';
    btn.textContent = 'Share';
    btn.addEventListener('click', function () {
      var url = buildShareUrl(config);
      var copied = false;
      if (root.CT && root.CT.copy) {
        Promise.resolve(root.CT.copy(url)).then(function (ok) {
          if (ok === false) { window.prompt('Copy this link:', url); }
          else if (root.CT.toast) root.CT.toast('Share link copied.');
        }).catch(function () { window.prompt('Copy this link:', url); });
        copied = true;
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () { if (root.CT && root.CT.toast) root.CT.toast('Share link copied.'); }, function () { window.prompt('Copy this link:', url); });
        copied = true;
      }
      if (!copied) window.prompt('Copy this link:', url);
      // Also update the address bar without reloading.
      try { history.replaceState(null, '', url); } catch (e) { /* ignore */ }
    });
    targetRow.appendChild(btn);
  }

  function init() {
    var found = getConfig();
    if (!found) return;
    var config = found.config;
    var runId = RUN_IDS[found.id];
    // Apply URL params first.
    var changed = applyParams(config);
    // Inject Share button.
    injectShareButton(config, runId);
    // Run only when URL params were applied.
    if (changed) {
      var runButton = document.getElementById(runId);
      if (runButton) setTimeout(function () { runButton.click(); }, 50);
    }
    // Keep the address bar in sync with inputs on every Run.
    var runButton2 = document.getElementById(runId);
    if (runButton2) {
      runButton2.addEventListener('click', function () {
        setTimeout(function () {
          try {
            var u = buildShareUrl(config);
            history.replaceState(null, '', u);
          } catch (e) { /* ignore */ }
        }, 50);
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 0); });
  else setTimeout(init, 0);
})();
