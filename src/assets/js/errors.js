(function () {
  'use strict';

  var MAX_REPORTS = 10;
  var DEDUPE_WINDOW_MS = 60000;
  var STORAGE_KEY = 'reelflow:error-reports';
  var ENDPOINT_META = 'error-report-endpoint';

  var seen = new Map();
  var count = 0;
  function getEndpoint() {
    try {
      var meta = document.querySelector('meta[name="' + ENDPOINT_META + '"]');
      if (meta && meta.content && meta.content.trim()) return meta.content.trim();
    } catch (e) { /* ignore */ }
    if (window.ERROR_REPORT_ENDPOINT) return String(window.ERROR_REPORT_ENDPOINT).trim();
    return '';
  }

  function now() { return Date.now(); }

  function scrub(value) {
    if (value === null || value === undefined) return null;
    if (typeof value === 'string') {
      // Strip query/hash and keep pathname only for URLs.
      try {
        if (value.indexOf('http') === 0 || value.indexOf('/') === 0) {
          var u = new URL(value, location.origin);
          return u.pathname;
        }
      } catch (e) { /* fall through */ }
      return value.slice(0, 300);
    }
    if (typeof value === 'number' || typeof value === 'boolean') return value;
    return null;
  }

  function report(payload) {
    try {
      var key = (payload.kind || '') + '|' + (payload.message || '') + '|' + (payload.source || '');
      var t = now();
      var last = seen.get(key);
      if (last && (t - last) < DEDUPE_WINDOW_MS) return;
      seen.set(key, t);
      if (count >= MAX_REPORTS) return;
      count += 1;

      var body = {
        kind: payload.kind || 'error',
        message: String(payload.message || '').slice(0, 300),
        source: scrub(payload.source),
        line: payload.line || null,
        col: payload.col || null,
        stack: payload.stack ? String(payload.stack).slice(0, 1500) : null,
        page: location.pathname,
        tool: (document.body && document.body.dataset && document.body.dataset.tool) || null,
        v: (document.documentElement && document.documentElement.dataset && document.documentElement.dataset.version) || null,
        ts: new Date().toISOString()
      };

      // Local fallback so data is never lost and can be inspected/exported.
      try {
        var stored = [];
        try { stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch (e) { stored = []; }
        stored.push(body);
        if (stored.length > 50) stored = stored.slice(-50);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
      } catch (e) { /* storage may be unavailable */ }

      var endpoint = getEndpoint();
      if (endpoint) {
        try {
          var blob = new Blob([JSON.stringify(body)], { type: 'application/json' });
          if (navigator.sendBeacon) {
            navigator.sendBeacon(endpoint, blob);
          } else {
            fetch(endpoint, { method: 'POST', body: blob, keepalive: true, headers: { 'Content-Type': 'application/json' } }).catch(function () {});
          }
        } catch (e) { /* reporting must never throw */ }
      }
    } catch (e) { /* reporting must never throw */ }
  }

  // Capture uncaught exceptions.
  window.addEventListener('error', function (ev) {
    try {
      var target = ev.target;
      if (target && target !== window && (target.src || target.href)) {
        report({ kind: 'resource', message: target.tagName, source: target.src || target.href });
        return;
      }
      report({
        kind: 'js',
        message: ev.message,
        source: ev.filename,
        line: ev.lineno,
        col: ev.colno,
        stack: ev.error && ev.error.stack
      });
    } catch (e) { /* ignore */ }
  }, true);

  // Capture unhandled promise rejections.
  window.addEventListener('unhandledrejection', function (ev) {
    try {
      var reason = ev.reason;
      var message = (reason && reason.message) ? reason.message : String(reason);
      report({
        kind: 'rejection',
        message: message,
        stack: reason && reason.stack
      });
    } catch (e) { /* ignore */ }
  });

  // Expose helpers for manual inspection/export.
  window.__errorReport = {
    list: function () {
      try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch (e) { return []; }
    },
    clear: function () {
      try { localStorage.removeItem(STORAGE_KEY); } catch (e) { /* ignore */ }
    },
    download: function () {
      try {
        var data = JSON.stringify(this.list(), null, 2);
        var blob = new Blob([data], { type: 'application/json' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'reelflow-errors.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      } catch (e) { /* ignore */ }
    }
  };
})();