(function () {
  'use strict';
  function init() {
    var actions = document.querySelector('.split-actions');
    window.CT.injectButton(actions, 'toolPrint', 'Print', function () { window.print(); });
  }
  window.CT.ready(init);
})();
