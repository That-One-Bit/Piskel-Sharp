(function () {
  var ns = $.namespace('pskl.controller.preview');

  var POPUP_TITLE = 'Piskel - preview';

  ns.PopupPreviewController = function (piskelController) {
    this.piskelController = piskelController;
    this.popup = null;
    this.popupWindow = null;
    this.renderer = null;
    this.renderFlag = false;
  };

  ns.PopupPreviewController.prototype.init = function () {
    pskl.utils.Event.addEventListener(window, 'unload', this.onMainWindowUnload_, this);
  };

  ns.PopupPreviewController.prototype.isOpen = function () {
    return !!this.popup;
  };

  ns.PopupPreviewController.prototype.open = function () {
    if (!this.isOpen()) {
      if (pskl.utils.Environment.detectNodeWebkit()) {
        this.openNwPopup_();
      } else {
        this.popup = window.open('about:blank', '', 'width=320,height=320');
        window.setTimeout(this.onPopupLoaded.bind(this), 500);
      }
    } else {
      this.popup.focus();
    }
  };

  // In NW.js, open the preview as a proper NW window instead of a DOM
  // window.open popup. On Windows, closing a DOM popup also closed the
  // main window; an nw.Window has its own close/closed lifecycle,
  // independent from the main window.
  ns.PopupPreviewController.prototype.openNwPopup_ = function () {
    var gui = require('nw.gui');
    gui.Window.open('about:blank', {
      title: POPUP_TITLE,
      width: 320,
      height: 320,
      focus: true
    }, function (popupWindow) {
      this.popupWindow = popupWindow;
      this.popup = popupWindow.window;
      // A 'close' listener prevents the native close, so force the popup
      // window itself closed. The main window is not involved here.
      popupWindow.on('close', function () {
        popupWindow.close(true);
      });
      popupWindow.on('closed', this.onPopupClosed_.bind(this));
      popupWindow.on('loaded', this.onPopupLoaded.bind(this));
    }.bind(this));
  };

  ns.PopupPreviewController.prototype.onPopupLoaded = function () {
    if (!this.popup || this.popup.closed) {
      return;
    }
    this.popup.document.title = POPUP_TITLE;
    this.popup.document.body.innerHTML = pskl.utils.Template.get('popup-preview-partial');
    pskl.utils.Event.addEventListener(this.popup, 'resize', this.onWindowResize_, this);
    pskl.utils.Event.addEventListener(this.popup, 'unload', this.onPopupClosed_, this);
    var container = this.popup.document.querySelector('.preview-container');
    this.renderer = new pskl.rendering.frame.BackgroundImageFrameRenderer(container);
    this.updateZoom_();
    this.renderFlag = true;
  };

  ns.PopupPreviewController.prototype.render = function (frame) {
    if (this.isOpen() && this.renderer) {
      this.renderer.render(frame);
      this.renderFlag = false;
    }
  };

  ns.PopupPreviewController.prototype.onWindowResize_ = function (frame) {
    this.updateZoom_();
    this.renderFlag = true;
  };

  ns.PopupPreviewController.prototype.updateZoom_ = function () {
    var documentElement = this.popup.document.documentElement;
    var wZoom = documentElement.clientWidth / this.piskelController.getWidth();
    var hZoom = documentElement.clientHeight / this.piskelController.getHeight();
    var zoom = Math.min(wZoom, hZoom);

    this.renderer.setZoom(zoom);

    var height = this.piskelController.getHeight() * zoom;
    var width = this.piskelController.getWidth() * zoom;

    var container = this.popup.document.querySelector('.preview-container');
    container.style.height = height + 'px';
    container.style.width = width + 'px';

    var horizontalMargin = (documentElement.clientHeight - height) / 2;
    container.style.marginTop = horizontalMargin + 'px';
    container.style.marginBottom = horizontalMargin + 'px';

    var verticalMargin = (documentElement.clientWidth - width) / 2;
    container.style.marginLeft = verticalMargin + 'px';
    container.style.marginRight = verticalMargin + 'px';
  };

  ns.PopupPreviewController.prototype.onPopupClosed_ = function () {
    this.popup = null;
    this.popupWindow = null;
    this.renderer = null;
    this.renderFlag = false;
  };

  ns.PopupPreviewController.prototype.onMainWindowUnload_ = function () {
    if (this.popupWindow) {
      this.popupWindow.close(true);
    } else if (this.isOpen()) {
      this.popup.close();
    }
  };
})();
