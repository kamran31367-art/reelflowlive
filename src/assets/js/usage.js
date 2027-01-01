(function () {
  'use strict';
  var USAGE_KEY = 'rfl_usage';
  var MAX = 8;

  function readUsage() {
    try { return JSON.parse(localStorage.getItem(USAGE_KEY) || '{}') || {}; }
    catch (e) { return {}; }
  }
  function writeUsage(obj) {
    try { localStorage.setItem(USAGE_KEY, JSON.stringify(obj)); } catch (e) { /* ignore */ }
  }
  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }

  // Record a run on tool pages.
  function recordUsage() {
    var ws = document.querySelector('.workspace');
    if (!ws) return;
    var runBtn = document.querySelector('[id$="Run"]');
    if (!runBtn) return;
    runBtn.addEventListener('click', function () {
      var url = location.pathname;
      var obj = readUsage();
      obj[url] = (obj[url] || 0) + 1;
      writeUsage(obj);
    }, true);
  }

  function renderSection(items) {
    if (!items || !items.length) return null;
    var sec = document.createElement('section');
    sec.className = 'section wrap';
    sec.style.paddingTop = '0';
    sec.setAttribute('data-usage-section', 'most');
    var head = document.createElement('div');
    head.className = 'section-head';
    head.innerHTML = '<h2>Most used</h2>';
    sec.appendChild(head);
    var grid = document.createElement('div');
    grid.className = 'tool-grid';
    items.forEach(function (item) {
      var card = document.createElement('div');
      card.className = 'tool-card';
      var a = document.createElement('a');
      a.href = item.url;
      a.style.textDecoration = 'none';
      a.style.color = 'inherit';
      a.innerHTML = '<h3>' + esc(item.name) + '</h3><p class="muted" style="font-size:12px;margin:4px 0 0">' + item.count + ' runs</p>';
      card.appendChild(a);
      grid.appendChild(card);
    });
    sec.appendChild(grid);
    return sec;
  }

  // Need tool names; build from tools.json? We only have urls + counts locally.
  // Resolve names from the home page tool cards by matching href.
  function nameForUrl(url) {
    var a = document.querySelector('.tool-card[href="' + url + '"] h3, a.tool-card[href="' + url + '"] h3');
    if (a) return a.textContent.trim();
    return url.replace(/\/+$/, '').split('/').pop();
  }

  function renderHome() {
    var toolsSection = document.getElementById('tools');
    if (!toolsSection) return;
    document.querySelectorAll('[data-usage-section]').forEach(function (n) { n.remove(); });
    var obj = readUsage();
    var entries = Object.keys(obj).map(function (url) {
      return { url: url, name: nameForUrl(url), count: obj[url] };
    }).sort(function (a, b) { return b.count - a.count; }).slice(0, MAX);
    if (!entries.length || entries[0].count < 1) return;
    var sec = renderSection(entries);
    if (sec) toolsSection.parentNode.insertBefore(sec, toolsSection);
  }

  function init() {
    recordUsage();
    renderHome();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 0); });
  else setTimeout(init, 0);
})();
