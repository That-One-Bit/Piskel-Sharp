(function () {
  var ns = $.namespace('pskl.data.debug');
  ns.scripts = [
    { title : "Switch Locale", script : function () { 
        let locale = window.prompt("What language would you like to switch to?"); 
        pskl.utils.LocaleUtils.switchLocale(locale); 
    } },
    { title : "Switch Theme", script : function () { 
        let theme = window.prompt("What theme would you like to switch to?"); 
        pskl.utils.ThemeUtils.switchTheme(theme); 
    } }
  ];
})();