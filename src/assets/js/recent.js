(function () {
  'use strict';
  var root = typeof window !== 'undefined' ? window : globalThis;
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
    if (document.getElementById('toolFav')) return;
    var actions = document.querySelector('.split-actions');
    if (!actions) return;
    var h1 = document.querySelector('h1');
    var name = h1 ? h1.textContent.trim() : (document.title || '').replace(/\s*[-–].*$/, '').trim();
    var url = location.pathname;
    var btn = document.createElement('button');
    btn.id = 'toolFav';
    btn.type = 'button';
    btn.className = 'btn btn-ghost';
    function render() { btn.textContent = isFav(url) ? '★ Favorited' : '☆ Favorite'; }
    render();
    btn.addEventListener('click', function () {
      toggleFav(url, name);
      render();
      if (root.CT && root.CT.toast) root.CT.toast(isFav(url) ? 'Added to favorites.' : 'Removed from favorites.');
    });
    actions.appendChild(btn);
  }

  function makeLink(item) {
    var a = document.createElement('a');
    a.className = 'tool-card';
    a.href = item.url;
    a.innerHTML = '<h3>' + (item.name || item.slug) + '</h3>';
    return a;
  }

  function renderSection(container, title, items, removable) {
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
      a.innerHTML = '<h3>' + (item.name || item.slug) + '</h3>';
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

  function renderHome() {
    var toolsSection = document.getElementById('tools');
    if (!toolsSection) return;
    // remove previous injected sections
    document.querySelectorAll('[data-recent-section]').forEach(function (n) { n.remove(); });
    var favs = readList(FAV_KEY);
    var recents = readList(RECENT_KEY);
    var favSec = renderSection(null, 'Favorites', favs, true);
    var recSec = renderSection(null, 'Recently used', recents, false);
    if (favSec) { favSec.setAttribute('data-recent-section', 'fav'); toolsSection.parentNode.insertBefore(favSec, toolsSection); }
    if (recSec) { recSec.setAttribute('data-recent-section', 'recent'); toolsSection.parentNode.insertBefore(recSec, toolsSection); }
  }

  // Add favorite star to home page tool cards.
  function injectCardFavs() {
    var grid = document.getElementById('toolGrid');
    if (!grid) return;
    var cards = grid.querySelectorAll('.tool-card');
    cards.forEach(function (card) {
      if (card.querySelector('.card-fav')) return;
      var link = card.getAttribute('href');
      var nameEl = card.querySelector('h3');
      var name = nameEl ? nameEl.textContent.trim() : '';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'card-fav';
      btn.style.position = 'absolute';
      btn.style.top = '8px';
      btn.style.right = '8px';
      btn.style.background = 'transparent';
      btn.style.border = 'none';
      btn.style.cursor = 'pointer';
      btn.style.fontSize = '18px';
      btn.style.lineHeight = '1';
      btn.style.padding = '4px';
      function render() { btn.textContent = isFav(link) ? '★' : '☆'; btn.setAttribute('aria-label', isFav(link) ? 'Remove from favorites' : 'Add to favorites'); }
      render();
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        toggleFav(link, name);
        render();
        renderHome();
      });
      card.style.position = 'relative';
      card.appendChild(btn);
    });
  }

  function init() {
    recordRecent();
    injectFavTool();
    renderHome();
    injectCardFavs();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 0); });
  else setTimeout(init, 0);
})();
