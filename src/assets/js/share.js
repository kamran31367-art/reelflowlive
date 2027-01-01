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
    var touched = [];
    (config.fields || []).forEach(function (field) {
      if (!params.has(field.id)) return;
      var element = document.getElementById(field.id);
      if (!element) return;
      var v = params.get(field.id);
      if (field.type === 'checkbox') element.checked = v === '1' || v === 'true';
      else element.value = v;
      changed = true;
      touched.push(element);
    });
    touched.forEach(function (element) {
      try { element.dispatchEvent(new Event('input', { bubbles: true })); } catch (e) { /* ignore */ }
      try { element.dispatchEvent(new Event('change', { bubbles: true })); } catch (e) { /* ignore */ }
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
    var targetRow = root.CT.findActionRow(runId);
    if (!targetRow) return;
    root.CT.injectButton(targetRow, 'toolShare', 'Share', function () {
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
  }

  function discoverFields() {
    var fields = [];
    var nodes = document.querySelectorAll('input[id], textarea[id], select[id]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.type === 'file' || el.type === 'hidden' || el.type === 'button' || el.type === 'submit') continue;
      if (!el.id) continue;
      fields.push({ id: el.id, type: (el.type === 'checkbox') ? 'checkbox' : (el.tagName.toLowerCase() === 'select' ? 'select' : 'text') });
    }
    return fields;
  }

  function runButtonFor() {
    var candidates = ['generateBtn', 'preserveBtn', 'utilityRun', 'mathRun', 'physicsRun', 'chemistryRun'];
    for (var i = 0; i < candidates.length; i++) {
      var b = document.getElementById(candidates[i]);
      if (b) return b;
    }
    var primary = document.querySelector('button.btn-primary');
    return primary;
  }

  function initCustom() {
    if (!document.querySelector('.workspace')) return;
    var fields = discoverFields();
    if (!fields.length) return;
    var config = { fields: fields };
    var changed = applyParams(config);
    injectShareButton(config, null);
    if (changed) {
      var rb = runButtonFor();
      if (rb) setTimeout(function () { rb.click(); }, 50);
    }
    // keep address bar in sync on input
    var sync = function () {
      setTimeout(function () {
        try { history.replaceState(null, '', buildShareUrl(config)); } catch (e) { /* ignore */ }
      }, 50);
    };
    fields.forEach(function (f) {
      var el = document.getElementById(f.id);
      if (el) el.addEventListener('change', sync);
      if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA')) el.addEventListener('input', sync);
    });
    var rb2 = runButtonFor();
    if (rb2) rb2.addEventListener('click', function () { setTimeout(function () { try { history.replaceState(null, '', buildShareUrl(config)); } catch (e) {} }, 50); });
  }

  function init() {
    var found = getConfig();
    if (!found) { initCustom(); return; }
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

  root.CT.ready(init);
})();
