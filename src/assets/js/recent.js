(function () {
  'use strict';
  var RECENT_KEY = 'rfl_recent';
  var FAV_KEY = 'rfl_favorites';
  var MAX_RECENT = 8;

  function readList(key) {
    try { return JSON.parse(localStorage.getItem(key) || '[]') || []; }
    catch (e) { return []; }
  }
  function writeList(key, list) {
    try { localStorage.setItem(key, JSON.stringify(list)); } catch (e) { /* ignore */ }
  }

  function slugFromUrl(url) { return url.replace(/\/+$/, '').split('/').pop() || url; }
  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }

  // Record a recently viewed tool (called on tool pages).
  function recordRecent() {
    var ws = document.querySelector('.workspace');
    if (!ws) return;
    var h1 = document.querySelector('h1');
    var name = h1 ? h1.textContent.trim() : (document.title || '').replace(/\s*[-–].*$/, '').trim();
    var url = location.pathname;
    if (!name) return;
    var list = readList(RECENT_KEY);
    list = list.filter(function (x) { return x.url !== url; });
    list.unshift({ slug: slugFromUrl(url), url: url, name: name });
    if (list.length > MAX_RECENT) list = list.slice(0, MAX_RECENT);
    writeList(RECENT_KEY, list);
  }

  function isFav(url) {
    return readList(FAV_KEY).some(function (x) { return x.url === url; });
  }
  function toggleFav(url, name) {
    var list = readList(FAV_KEY);
    var idx = list.findIndex(function (x) { return x.url === url; });
    if (idx >= 0) list.splice(idx, 1);
    else list.unshift({ slug: slugFromUrl(url), url: url, name: name });
    writeList(FAV_KEY, list);
    return idx < 0;
  }

  // Inject a favorite toggle into tool pages.
  function injectFavTool() {
    var ws = document.querySelector('.workspace');
    if (!ws) return;
    var actions = document.querySelector('.split-actions');
    if (!actions) return;
    if (document.getElementById('toolFav')) return;
    var h1 = document.querySelector('h1');
    var name = h1 ? h1.textContent.trim() : (document.title || '').replace(/\s*[-–].*$/, '').trim();
    var url = location.pathname;
    var btn = window.CT.injectButton(actions, 'toolFav', '☆ Favorite', null);
    if (!btn) return;
    function render() { btn.textContent = isFav(url) ? '★ Favorited' : '☆ Favorite'; }
    render();
    btn.addEventListener('click', function () {
      toggleFav(url, name);
      render();
      if (window.CT && window.CT.toast) window.CT.toast(isFav(url) ? 'Added to favorites.' : 'Removed from favorites.');
    });
  }


  function renderSection(title, items, removable) {
    if (!items || !items.length) return null;
    var sec = document.createElement('section');
    sec.className = 'section wrap';
    sec.style.paddingTop = '0';
    var head = document.createElement('div');
    head.className = 'section-head';
    head.innerHTML = '<h2>' + title + '</h2>';
    sec.appendChild(head);
    var grid = document.createElement('div');
    grid.className = 'tool-grid';
    items.forEach(function (item) {
      var card = document.createElement('div');
      card.className = 'tool-card';
      card.style.position = 'relative';
      var a = document.createElement('a');
      a.href = item.url;
      a.style.textDecoration = 'none';
      a.style.color = 'inherit';
      a.innerHTML = '<h3>' + esc(item.name || item.slug) + '</h3>';
      card.appendChild(a);
      if (removable) {
        var rm = document.createElement('button');
        rm.type = 'button';
        rm.className = 'btn btn-ghost';
        rm.style.position = 'absolute';
        rm.style.top = '8px';
        rm.style.right = '8px';
        rm.style.padding = '2px 8px';
        rm.style.fontSize = '12px';
        rm.textContent = '×';
        rm.setAttribute('aria-label', 'Remove');
        rm.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          var list = readList(FAV_KEY).filter(function (x) { return x.url !== item.url; });
          writeList(FAV_KEY, list);
          renderHome();
        });
        card.appendChild(rm);
      }
      grid.appendChild(card);
    });
    sec.appendChild(grid);
    return sec;
  }

  function renderQuickBar(favs, recents) {
    var favUrls = {};
    favs.forEach(function (f) { favUrls[f.url] = true; });
    var items = favs.map(function (f) { return { url: f.url, name: f.name || f.slug, fav: true }; });
    recents.forEach(function (r) {
      if (!favUrls[r.url]) items.push({ url: r.url, name: r.name || r.slug, fav: false });
    });
    if (!items.length) return null;
    var sec = document.createElement('section');
    sec.className = 'section wrap quick-access';
    sec.style.paddingTop = '0';
    var head = document.createElement('div');
    head.className = 'section-head';
    head.innerHTML = '<h2>Quick access</h2>';
    sec.appendChild(head);
    var bar = document.createElement('div');
    bar.className = 'quick-bar';
    bar.setAttribute('role', 'list');
    items.forEach(function (item) {
      var a = document.createElement('a');
      a.className = 'quick-chip';
      a.href = item.url;
      a.setAttribute('role', 'listitem');
      a.innerHTML = '<span aria-hidden="true">' + (item.fav ? '★' : '↻') + '</span>' + esc(item.name);
      bar.appendChild(a);
    });
    sec.appendChild(bar);
    return sec;
  }

  function renderHome() {
    var toolsSection = document.getElementById('tools');
    if (!toolsSection) return;
    // remove previous injected sections
    document.querySelectorAll('[data-recent-section]').forEach(function (n) { n.remove(); });
    var favs = readList(FAV_KEY);
    var recents = readList(RECENT_KEY);
    var quick = renderQuickBar(favs, recents);
    var favSec = renderSection('Favorites', favs, true);
    var recSec = renderSection('Recently used', recents, false);
    if (favSec) favSec.className += ' recent-full';
    if (recSec) recSec.className += ' recent-full';
    if (quick) { quick.setAttribute('data-recent-section', 'quick'); toolsSection.parentNode.insertBefore(quick, toolsSection); }
    if (favSec) { favSec.setAttribute('data-recent-section', 'fav'); toolsSection.parentNode.insertBefore(favSec, toolsSection); }
    if (recSec) { recSec.setAttribute('data-recent-section', 'recent'); toolsSection.parentNode.insertBefore(recSec, toolsSection); }
  }

  function init() {
    recordRecent();
    injectFavTool();
    renderHome();
  }

  window.CT.ready(init);
})();
