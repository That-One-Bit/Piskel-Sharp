(() => {
  const ns = $.namespace('pskl.utils');

  /** Turns a locale entry into a string for those that use function parameters and dynamic values */
  const resolveEntry = (entry, params = {}) => {
    const value = typeof entry === 'function' ? entry(params) : entry;
    return typeof value === 'string' ? value : undefined;
  };

  const warnMissingLocale = (locale) => console.warn(`Locale ${locale} does not exist.`);
  const warnMissingKey = (locale, key) => console.warn(`Locale key ${key} does not exist in locale ${locale}.`);

  /** A class of helpers for i18n-related features and testing */
  ns.LocaleUtils = {
    resolveEntry,

    /**
     * Updates the current locale values on the page
     * {window.piskel_locale and window.i18n}
     *
     * Also publishes a LOCALE_CHANGED event for others to
     * subscribe to.
     */
    switchLocale(locale) {
      if (!this.localeExists(locale)) {
        warnMissingLocale(locale);
        return;
      }

      window.piskel_locale = locale;
      window.i18n = window.piskel_locales[locale];

      // TODO:!IMPORTANT Create a new method rather than reinitializing the controller (leaking event listeners)
      this.toolController = new pskl.controller.ToolController(window.i18n);
      this.toolController.init();
      pskl.app.framesListController.switchLocale_(window.i18n);

      pskl.app.initTooltips_();
      pskl.UserSettings.set("USER_LOCALE", locale);

      $.publish(Events.LOCALE_CHANGED, [window.i18n]);
    },

    // WIP: Add locale checks (!Does it exist? Is it full? Does it contain extra keys?)

    /**
     * Updates every [data-i18n] (text) and [data-i18n-value] (input value)
     * element inside root, using the keys they declare. Entries may be
     * plain strings or functions.
     */
    applyTo(root, i18n, src) {
      if (!root || !i18n) {
        return;
      }

      const apply = (selector, attribute, property) => {
        root.querySelectorAll(selector).forEach((element) => {
          const key = element.getAttribute(attribute);
          const text = resolveEntry(i18n[key]);

          if (text === undefined) {
            console.warn('Missing i18n key:', key, 'from:', src);
            return;
          }

          element[property] = text;
        });
      };

      apply('[data-i18n]', 'data-i18n', 'textContent');
      apply('[data-i18n-value]', 'data-i18n-value', 'value');
      apply('[data-i18n-placeholder]', 'data-i18n-placeholder', 'placeholder');
      apply('[data-i18n-title]', 'data-i18n-title', 'data-original-title');
      apply('[data-i18n-title]', 'data-i18n-title', 'title');
    },

    localeExists(locale) {
      return Object.hasOwn(pskl.Locales, locale);
    },

    /* This checks if the locale key provided exists in the locale itself */
    localeKeyExists(locale, key) {
      if (!this.localeExists(locale)) {
        warnMissingLocale(locale);
        return false;
      }

      const entries = window.piskel_locales[locale];
      return Boolean(entries) && Object.hasOwn(entries, key);
    },

    /* This checks if the locale key provided returns a string value for the locale */
    localeKeyReturnsString(locale, key) {
      if (!this.localeKeyExists(locale, key)) {
        if (this.localeExists(locale)) {
          warnMissingKey(locale, key);
        }
        return false;
      }

      return resolveEntry(window.piskel_locales[locale][key]) !== undefined;
    },

    getValue(locale, key) {
      if (!this.localeKeyExists(locale, key)) {
        if (this.localeExists(locale)) {
          warnMissingKey(locale, key);
        }
        return undefined;
      }

      return window.piskel_locales[locale][key];
    },

    /* Returns the first key whose resolved value equals `value` (values are not unique). */
    getKey(locale, value) {
      if (!this.localeExists(locale)) {
        return undefined;
      }

      return Object.entries(window.piskel_locales[locale])
        .find(([, entry]) => resolveEntry(entry) === value)?.[0];
    }
  };
})();