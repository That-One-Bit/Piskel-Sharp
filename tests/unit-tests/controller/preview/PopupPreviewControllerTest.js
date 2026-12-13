
describe("PopupPreviewController test suite", function() {
  var createController = function () {
    var fakePiskelController = {
      getWidth: function () { return 32; },
      getHeight: function () { return 32; }
    };
    return new pskl.controller.preview.PopupPreviewController(fakePiskelController);
  };

  it("clears popup state when the popup is closed", function() {
    var controller = createController();
    controller.popup = {};
    controller.popupWindow = {};
    controller.renderer = {};
    controller.renderFlag = true;

    controller.onPopupClosed_();

    expect(controller.popup).toBeNull();
    expect(controller.popupWindow).toBeNull();
    expect(controller.renderer).toBeNull();
    expect(controller.renderFlag).toBe(false);
    expect(controller.isOpen()).toBe(false);
  });

  it("force closes the NW popup window on main window unload", function() {
    var controller = createController();
    controller.popup = { close: jasmine.createSpy("domPopupClose") };
    controller.popupWindow = { close: jasmine.createSpy("nwWindowClose") };

    controller.onMainWindowUnload_();

    expect(controller.popupWindow.close).toHaveBeenCalledWith(true);
    expect(controller.popup.close).not.toHaveBeenCalled();
  });

  it("falls back to closing the DOM popup on main window unload", function() {
    var controller = createController();
    controller.popup = { close: jasmine.createSpy("domPopupClose") };

    controller.onMainWindowUnload_();

    expect(controller.popup.close).toHaveBeenCalled();
  });

  it("does nothing on popup loaded when the popup is already closed", function() {
    var controller = createController();
    controller.popup = null;

    expect(function () {
      controller.onPopupLoaded();
    }).not.toThrow();

    controller.popup = { closed: true };

    expect(function () {
      controller.onPopupLoaded();
    }).not.toThrow();
  });

  it("opens a DOM popup outside NW.js", function() {
    spyOn(pskl.utils.Environment, "detectNodeWebkit").and.returnValue(false);
    var fakePopup = { closed: false, focus: jasmine.createSpy("focus") };
    spyOn(window, "open").and.returnValue(fakePopup);
    spyOn(window, "setTimeout");
    var controller = createController();

    controller.open();

    expect(window.open).toHaveBeenCalledWith("about:blank", "", "width=320,height=320");
    expect(controller.popup).toBe(fakePopup);
    expect(controller.popupWindow).toBeNull();
  });

  it("focuses the popup instead of opening a new one when already open", function() {
    var fakePopup = { closed: false, focus: jasmine.createSpy("focus") };
    spyOn(window, "open");
    var controller = createController();
    controller.popup = fakePopup;

    controller.open();

    expect(fakePopup.focus).toHaveBeenCalled();
    expect(window.open).not.toHaveBeenCalled();
  });

  it("opens a dedicated NW window in NW.js and only closes that window", function() {
    spyOn(pskl.utils.Environment, "detectNodeWebkit").and.returnValue(true);
    var handlers = {};
    var fakeDomPopup = { closed: false };
    var fakePopupWindow = {
      window: fakeDomPopup,
      close: jasmine.createSpy("nwWindowClose"),
      on: function (eventName, handler) {
        handlers[eventName] = handler;
      }
    };
    var fakeGui = {
      Window: {
        open: jasmine.createSpy("nwWindowOpen").and.callFake(function (url, options, callback) {
          callback(fakePopupWindow);
        })
      }
    };
    window.require = function () { return fakeGui; };

    try {
      var controller = createController();
      controller.open();

      expect(fakeGui.Window.open).toHaveBeenCalledWith("about:blank", jasmine.objectContaining({
        width: 320,
        height: 320
      }), jasmine.any(Function));
      expect(controller.popupWindow).toBe(fakePopupWindow);
      expect(controller.popup).toBe(fakeDomPopup);

      handlers.close();
      expect(fakePopupWindow.close).toHaveBeenCalledWith(true);

      handlers.closed();
      expect(controller.popup).toBeNull();
      expect(controller.popupWindow).toBeNull();
      expect(controller.isOpen()).toBe(false);
    } finally {
      delete window.require;
    }
  });
});
