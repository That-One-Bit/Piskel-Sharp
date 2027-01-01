(function () {
  var ns = $.namespace('pskl.utils');

  ns.ThemeUtils = {
    /**
     * Updates the page's (therefore, the editor's) theme
     * {window.piskel_theme}
     * 
     * Also publishes a THEME_CHANGED event for other methods to
     * subscribe to.
     */
    switchTheme : function switchTheme(theme) {
      if (!this.themeExists(theme)) { return; }
      [document.documentElement, document.body].forEach(function (element) {
        element.classList.remove.apply(element.classList, pskl.Immutables.themes);
        element.classList.add(theme);
      });

      pskl.Mutables.refThemeColors();
      pskl.UserSettings.set("USER_THEME", theme);
      $.publish(Events.THEME_CHANGED);
    },

    themeExists : function themeExists(theme) {
      return pskl.Immutables.themes.includes(theme);
    }
  }
})();