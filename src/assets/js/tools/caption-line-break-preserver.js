(function () {
  'use strict';

  var CT = window.CT || {};

  var CHARS = {
    'zero-width': '\u200B',
    'zero-width-nonjoiner': '\u200C',
    'word-joiner': '\u2060',
    'hair-space': '\u200A',
    'thin-space': '\u2009',
    'dot': '.',
    'middle-dot': '\u00B7'
  };

  function charFor(key) {
    return CHARS[key] || CHARS['zero-width'];
  }

  function preserve(text, key, trimTrailing) {
    var lines = String(text || '').split('\n');
    var kept = 0;
    var out = lines.map(function (line) {
      if (trimTrailing) line = line.replace(/[ \t]+$/, '');
      if (line.trim() === '') {
        kept += 1;
        return charFor(key);
      }
      return line;
    });
    return { text: out.join('\n'), kept: kept };
  }

  function init() {
    var input = document.getElementById('captionInput');
    var select = document.getElementById('charSelect');
    var trim = document.getElementById('trimTrailing');
    var runBtn = document.getElementById('preserveBtn');
    var clearBtn = document.getElementById('clearBtn');
    var copyBtn = document.getElementById('copyBtn');
    var output = document.getElementById('outputText');
    var status = document.getElementById('statusText');

    function run() {
      if (!input) return;
      var res = preserve(input.value, select ? select.value : 'zero-width', !!(trim && trim.checked));
      if (output) output.value = res.text;
      if (status) status.textContent = res.kept + ' blank line' + (res.kept === 1 ? '' : 's') + ' preserved';
      if (copyBtn) copyBtn.disabled = !res.text.trim();
    }

    if (runBtn) runBtn.addEventListener('click', run);
    if (input) input.addEventListener('input', run);
    if (select) select.addEventListener('change', run);
    if (trim) trim.addEventListener('change', run);
    if (clearBtn) clearBtn.addEventListener('click', function () {
      if (input) input.value = '';
      if (output) output.value = '';
      if (status) status.textContent = '0 blank lines preserved';
      if (copyBtn) copyBtn.disabled = true;
    });
    /* Prefill from a chained handoff. */
    try {
      var ph = new URLSearchParams(location.search).get('text');
      if (ph && input) { input.value = ph; run(); }
    } catch (e) { /* ignore */ }

    var actionsRow = preserveBtn && preserveBtn.parentElement;
    if (actionsRow) {
      var hb = document.createElement('button');
      hb.type = 'button';
      hb.className = 'btn btn-ghost btn-sm';
      hb.textContent = 'Send to Hashtags';
      hb.addEventListener('click', function () {
        var text = output ? output.value : '';
        if (!text.trim()) { if (CT.toast) CT.toast('Preserve a caption first.', 'error'); return; }
        location.href = CT.handoffUrl('hashtag-generator', text);
      });
      actionsRow.appendChild(hb);
    }

    if (copyBtn) copyBtn.addEventListener('click', function () {
      var text = output ? output.value : '';
      if (!text) return;
      if (CT.copy) {
        Promise.resolve(CT.copy(text)).then(function (ok) {
          if (CT.toast) CT.toast(ok === false ? 'Copy was blocked.' : 'Copied preserved caption.', ok === false ? 'error' : '');
        });
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(function () { if (CT.toast) CT.toast('Copied preserved caption.'); });
      }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 0); });
  else setTimeout(init, 0);
})();