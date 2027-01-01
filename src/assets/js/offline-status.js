(function () {
  'use strict';
  function init() {
    var banner = document.createElement('div');
    banner.id = 'offlineBanner';
    banner.setAttribute('role', 'status');
    banner.setAttribute('aria-live', 'polite');
    banner.textContent = 'You are offline. Cached tools still work on this device.';
    banner.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:200;background:#1e293b;color:#fff;text-align:center;padding:8px 12px;font-size:13px;display:none;';
    document.body.appendChild(banner);

    var offline = !navigator.onLine;
    function update() {
      banner.style.display = offline ? 'block' : 'none';
      document.body.style.paddingTop = offline ? (banner.offsetHeight + 'px') : '';
    }
    window.addEventListener('online', function () { offline = false; update(); });
    window.addEventListener('offline', function () { offline = true; update(); });
    update();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 0); });
  else setTimeout(init, 0);
})();
