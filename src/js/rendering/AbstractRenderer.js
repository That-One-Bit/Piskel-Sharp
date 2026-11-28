(function () {
  var ns = $.namespace('pskl.rendering');

  ns.AbstractRenderer = function () {};

  ns.AbstractRenderer.prototype.clear = pskl.Immutables.ABSTRACT_FUNCTION;
  ns.AbstractRenderer.prototype.render = pskl.Immutables.ABSTRACT_FUNCTION;

  ns.AbstractRenderer.prototype.getCoordinates = pskl.Immutables.ABSTRACT_FUNCTION;

  ns.AbstractRenderer.prototype.setGridWidth = pskl.Immutables.ABSTRACT_FUNCTION;
  ns.AbstractRenderer.prototype.getGridWidth =  pskl.Immutables.ABSTRACT_FUNCTION;

  ns.AbstractRenderer.prototype.setZoom = pskl.Immutables.ABSTRACT_FUNCTION;
  ns.AbstractRenderer.prototype.getZoom = pskl.Immutables.ABSTRACT_FUNCTION;

  ns.AbstractRenderer.prototype.setOffset = pskl.Immutables.ABSTRACT_FUNCTION;
  ns.AbstractRenderer.prototype.getOffset = pskl.Immutables.ABSTRACT_FUNCTION;

  ns.AbstractRenderer.prototype.setDisplaySize = pskl.Immutables.ABSTRACT_FUNCTION;
  ns.AbstractRenderer.prototype.getDisplaySize = pskl.Immutables.ABSTRACT_FUNCTION;
})();
