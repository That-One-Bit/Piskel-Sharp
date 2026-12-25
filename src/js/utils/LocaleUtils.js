(function () {
  var ns = $.namespace('pskl.utils');

  /** A class of helpers for i18n-related features and testing */
  ns.LocaleUtils = {
    /**
     * Updates the current locale values on the page
     * {window.piskel_locale and window.i18n}
     * 
     * Also publishes a LOCALE_CHANGED event for others to
     * subscribe to.
     */
    switchLocale : function switchLocale(localeCode) {
      window.piskel_locale = localeCode;
      window.i18n = window.piskel_locales[localeCode];

      if (!this.localeExists(localeCode)) { return; }

      this.toolController = new pskl.controller.ToolController(i18n);

      this.toolController.init();
      pskl.app.framesListController.switchLocale_(i18n);
      
      pskl.app.initTooltips_();

      $.publish(Events.LOCALE_CHANGED, [i18n]);
    },

    // TODO: Add locale checks (Does it exist? Is it full? Does it contain extra keys?)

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
    },

    localeExists : function localeExists(locale) {
      return pskl.Immutables.locales.includes(locale);
    }
  };
})();