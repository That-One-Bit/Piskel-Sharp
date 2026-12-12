(function () {
  var ns = $.namespace('pskl.utils');

  ns.i18n = {
    /**
     * Updates every [data-i18n] (text) and [data-i18n-value] (input value)
     * element inside root, using the keys they declare.
     */
    applyTo : function (root, i18n, src) {
      if (!root) {
        return;
      }
      Array.prototype.forEach.call(root.querySelectorAll('[data-i18n]'), function (element) {
        var fn = i18n[element.getAttribute('data-i18n')];
        if (typeof fn === 'function') {
          element.textContent = fn();
        } else {
          console.warn('Missing i18n key:', element.getAttribute('data-i18n'), ' from:', src);
        }
      });
      Array.prototype.forEach.call(root.querySelectorAll('[data-i18n-value]'), function (element) {
        var fn = i18n[element.getAttribute('data-i18n-value')];
        if (typeof fn === 'function') {
          element.value = fn();
        }
      });
    }
  };
})();