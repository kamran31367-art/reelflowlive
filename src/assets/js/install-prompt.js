(function () {
  'use strict';
  var deferredPrompt = null;

  function init() {
    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      deferredPrompt = e;
      showBanner();
    });

    window.addEventListener('appinstalled', function () {
      deferredPrompt = null;
      hideBanner();
    });
  }

  function showBanner() {
    if (document.getElementById('installBanner')) return;
    var banner = document.createElement('div');
    banner.id = 'installBanner';
    banner.setAttribute('role', 'status');
    banner.setAttribute('aria-live', 'polite');
    banner.style.cssText = 'position:fixed;bottom:16px;left:50%;transform:translateX(-50%);z-index:200;background:#1e293b;color:#fff;padding:12px 16px;border-radius:10px;display:flex;gap:12px;align-items:center;font-size:13px;box-shadow:0 8px 24px rgba(0,0,0,.25);';

    var text = document.createElement('span');
    text.textContent = 'Install ReelFlow Toolkit for offline use?';
    banner.appendChild(text);

    var installBtn = document.createElement('button');
    installBtn.type = 'button';
    installBtn.textContent = 'Install';
    installBtn.style.cssText = 'background:#2563eb;color:#fff;border:none;padding:6px 12px;border-radius:6px;cursor:pointer;font-size:13px;';
    installBtn.addEventListener('click', function () {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(function () {
        deferredPrompt = null;
        hideBanner();
      }).catch(function () {
        deferredPrompt = null;
        hideBanner();
      });
    });
    banner.appendChild(installBtn);

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.textContent = '×';
    closeBtn.setAttribute('aria-label', 'Dismiss');
    closeBtn.style.cssText = 'background:transparent;color:#fff;border:none;font-size:18px;cursor:pointer;padding:0 4px;';
    closeBtn.addEventListener('click', hideBanner);
    banner.appendChild(closeBtn);

    document.body.appendChild(banner);
  }

  function hideBanner() {
    var b = document.getElementById('installBanner');
    if (b) b.remove();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 0); });
  else setTimeout(init, 0);
})();
