(function () {
  'use strict';
  function init() {
    var params = new URLSearchParams(location.search);
    if (params.get('embed') === '1' || params.get('embed') === 'true') {
      document.body.classList.add('embed-mode');
    }

    var actions = document.querySelector('.split-actions');
    window.CT.injectButton(actions, 'toolEmbed', 'Embed', function () {
      var url = location.origin + location.pathname + '?embed=1';
      var code = '<iframe src="' + url + '" width="100%" height="600" style="border:0;border-radius:12px" loading="lazy" title="ReelFlow tool"></iframe>';
      if (window.CT && window.CT.copy) {
        Promise.resolve(window.CT.copy(code)).then(function (ok) {
          if (window.CT.toast) window.CT.toast(ok === false ? 'Copy was blocked by the browser.' : 'Embed code copied.', ok === false ? 'error' : '');
        }).catch(function () { window.prompt('Copy this embed code:', code); });
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(function () { if (window.CT && window.CT.toast) window.CT.toast('Embed code copied.'); });
      } else {
        window.prompt('Copy this embed code:', code);
      }
    });
  }
  window.CT.ready(init);
})();
