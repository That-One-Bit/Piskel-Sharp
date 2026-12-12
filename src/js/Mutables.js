(function () {
  var ns = $.namespace('pskl');

  // Originally separated from the 'Constants' module, becoming Mutables and Immutables
  ns.Mutables = {
    /*
    * Fake semi-transparent color used to highlight transparent
    * strokes and rectangles:
    */
    SELECTION_TRANSPARENT_COLOR: 'rgba(218, 170, 103, 0.48)',

    /*
    * When a tool is hovering the drawing canvas, we highlight the eventual
    * pixel target with this color:
    */
    TOOL_HIGHLIGHT_COLOR_LIGHT: 'rgba(255, 255, 255, 0.2)',
    TOOL_HIGHLIGHT_COLOR_DARK: 'rgba(0, 0, 0, 0.2)',

    ZOOMED_OUT_BACKGROUND_COLOR : '#070707',

    refThemeColors : function () {
      var value = getComputedStyle(document.body).getPropertyValue('--zoomed-out-bg').trim();
      if (value) {
        this.ZOOMED_OUT_BACKGROUND_COLOR = value;
      }
    }

  }
})();
