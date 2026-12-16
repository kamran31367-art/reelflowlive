/* Loads the advertising script only after consent when the site owner
   enables a provider in src/_data/ads.json. Nothing loads while disabled. */
(function () {
  var config = window.CT_ADS || {};
  if (!config.enabled || !config.scriptSrc) return;

  var path = window.location.pathname;
  var excluded = config.excludePages || [];
  var skip = excluded.some(function (prefix) {
    return prefix && path.indexOf(prefix) === 0;
  });
  if (skip) return;

  function inject() {
    if (document.querySelector('script[data-ad-provider]')) return;
    var script = document.createElement('script');
    script.src = config.scriptSrc;
    script.async = true;
    script.setAttribute('data-ad-provider', config.provider || 'ads');
    Object.keys(config.attrs || {}).forEach(function (key) {
      script.setAttribute('data-' + key, config.attrs[key]);
    });
    document.head.appendChild(script);

    /* Keep ad banners in document flow instead of sticky overlay */
    function neutralize(el) {
      if (!el || el.nodeType !== 1) return;
      var isAd = /monetag|nap5k/i.test((el.id || '') + ' ' + (el.className || '')) ||
        (el.tagName === 'IFRAME' && /monetag|nap5k/i.test(el.src || ''));
      if (!isAd) return;
      el.style.setProperty('position', 'static', 'important');
      el.style.setProperty('top', 'auto', 'important');
      el.style.setProperty('right', 'auto', 'important');
      el.style.setProperty('bottom', 'auto', 'important');
      el.style.setProperty('left', 'auto', 'important');
      el.style.setProperty('z-index', '1', 'important');
      el.style.setProperty('margin', '16px auto', 'important');
    }
    var observer = new MutationObserver(function (mutations) {
      mutations.forEach(function (m) {
        m.addedNodes.forEach(function (n) { neutralize(n); if (n.querySelectorAll) n.querySelectorAll('*').forEach(neutralize); });
      });
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
  }

  if (config.requireConsent !== false) {
    if (window.CT && window.CT.consent) window.CT.consent.whenReady(inject);
    return;
  }
  inject();
})();
