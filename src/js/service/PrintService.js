(function () {
  var ns = $.namespace('pskl.service');

  ns.PrintService = function (piskelController) {
    this.piskelController = piskelController;
  };

  ns.PrintService.prototype.init = function () {
    window.addEventListener('beforeprint', this._onPrint.bind(this), true);
  };

  ns.PrintService.prototype._onPrint = function (event) {
    $.publish(Events.PRINT_CANVAS, event);
  };
})();
