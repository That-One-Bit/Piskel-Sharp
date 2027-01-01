/**
 * @require Immutables
 * @require Mutables
 * @require Events
 */
(function () {
  var ns = $.namespace('pskl');
  /**
   * Main application controller
   */
  ns.app = {

    init: function () {
      
      /**
        * Piskel Sharp supports Internalization (i18n) by providing translations of its UI elements.
        * The original system was first curated and provided by Code.org's Piskel contributors, and
        * further expanded for ease of development in Piskel Sharp. More information is found below.
        *
        * The available strings are in `src/js/Locales.js` file, with each list having every item needed at time.
        * For example: `en_US` where `en` is English and `US` is United States
        * 
        * Note that `en_US` should contain all available strings because this is the locale other
        * languages will fallback to if a translation from English doesn't exist.
        * If the content doesn't exist in 'en_US', it might be in the template itself if
        * the English content is still found.
        *
        * The strings that will be used depend on the window.piskel_locale. window.piskel_locale is the 4 letter locale
        * code defined by users of the Piskel Sharp library so they can optionally load non-English strings
        * into the Piskel UI. For example, "en_US" or "es_MX" are valid options.
        *
        * window.piskel_locales contains all strings available, then we will use window.piskel_locale to select the language
        * we want strings to be in. All of this is happening here: var i18n = window.piskel_locales[window.piskel_locale];
        * In the case that window.piskel_locale is undefined, we set the strings to English by default
        *
        * Example Usage tools/drawing/SimplePen.js:
        * `this.helpText = i18n.simplePenDrawingTool()`
        * Now when the user hovers over the Pen tool, they will see the translation based on the locale
        * The i18n object is passed in the Controllers that have text to translate. For example ToolController takes in the
        * i18n object so that it can be used in all the Tools like Stroke and Pen Tool
        * 
        * This system has been further improved for Piskel Sharp by introducing testing methods found in
        * `pskl.utils.LocaleUtils` (`src/js/utils/LocaleUtils`)
        * These methods include:
        *   - A switchLocale(locale) method used to switch the current window's piskel_locale value and update
        *   - An applyTo(root, i18n, src) method to update the content for the specified root element
        *     with the i18n key found on the element's template. An optional `src` parameter is used
        *     to specify where the method was called from for easier debugging when testing.
        *   - A getValue(locale, key) method to get the value of a specified key for a certain language OTF
        *   - A getKey(locale, value) method to get keys that contain the specified value in the language.
        *     This will provide multiple for smaller value queries.
        *   - A localeExists(locale) method to check if the specified locale actually exists.
        *   - A localeKeyExists(locale, key) method to check if the specified key exists in the specified locale.
        *   - A localeKeyReturnsString(locale, key) method to check if the specified key returns a string for the specified locale.
        *     Mainly built for older versions of Piskel Sharp, but still a good check.
        * 
        * While the internalization for Piskel Sharp isn't complete, it is always being worked on and improved.
        * The following is what sets the system in motion from a user standpoint.
      */

      if (window.piskel_locale === undefined) {
        window.piskel_locale = pskl.UserSettings.get(pskl.UserSettings.USER_LOCALE);
      }

      let i18n = window.piskel_locales[window.piskel_locale];
      console.log("UserSettings Locale: ", pskl.UserSettings.get(pskl.UserSettings.USER_LOCALE));

      /**
        * Piskel Sharp supports theming via CSS properties.
        * 
        * Every theme is available in `src/css/themes.css` as different classes.
        * The name of the theme is appended to both the document.html and document.body elements.
        * 
        * To switch themes, use `pskl.utils.ThemeUtils.switchTheme($themename)` or
        * the built-in selection in the settings drawer.
        * 
        * The default theme is 'Piskel-Sharp', for the classic gold theme.
        * 'Original-Piskel' and 'Piskel-Ruby' are also available.
        * 
        * TODO:!IMPORTANT Revise this section as done above and work on ThemeUtils module.
      */

      if (window.piskel_theme === undefined) {
        window.piskel_theme = pskl.UserSettings.get(pskl.UserSettings.USER_THEME);
      }

      console.log("UserSettings Theme: ", pskl.UserSettings.get("USER_THEME"));
      pskl.utils.ThemeUtils.switchTheme(piskel_theme);

      /**
       * When started from APP Engine, appEngineToken_ (Boolean) should be set on window.pskl
       */
      this.isAppEngineVersion = !!pskl.appEngineToken_;

      // This id is used to keep track of sessions in the BackupService.
      this.sessionId = pskl.utils.Uuid.generate();

      this.shortcutService = new pskl.service.keyboard.ShortcutService();
      this.shortcutService.init();

      this.inputService = new pskl.service.keyboard.InputService();
      this.inputService.init();

      var size = pskl.UserSettings.get(pskl.UserSettings.DEFAULT_SIZE);
      var fps = pskl.Immutables.DEFAULT.FPS;
      var descriptor = new pskl.model.piskel.Descriptor('New Piskel', 'A blank slate, made when loading piskel sharp.');
      var piskel = new pskl.model.Piskel(size.width, size.height, fps, descriptor);

      var layer = new pskl.model.Layer('Layer 1');
      var frame = new pskl.model.Frame(size.width, size.height);

      layer.addFrame(frame);
      piskel.addLayer(layer);

      this.corePiskelController = new pskl.controller.piskel.PiskelController(piskel);
      this.corePiskelController.init();

      this.piskelController = new pskl.controller.piskel.PublicPiskelController(this.corePiskelController);
      this.piskelController.init();

      this.paletteImportService = new pskl.service.palette.PaletteImportService();
      this.paletteImportService.init();

      this.paletteService = new pskl.service.palette.PaletteService();
      this.paletteService.addDynamicPalette(new pskl.service.palette.CurrentColorsPalette());

      this.selectedColorsService = new pskl.service.SelectedColorsService();
      this.selectedColorsService.init();

      this.mouseStateService = new pskl.service.MouseStateService();
      this.mouseStateService.init();

      this.paletteController = new pskl.controller.PaletteController();
      this.paletteController.init();

      this.currentColorsService = new pskl.service.CurrentColorsService(this.piskelController);
      this.currentColorsService.init();

      this.palettesListController = new pskl.controller.PalettesListController(this.currentColorsService);
      this.palettesListController.init();

      this.cursorCoordinatesController = new pskl.controller.CursorCoordinatesController(this.piskelController);
      this.cursorCoordinatesController.init();

      this.drawingController = new pskl.controller.DrawingController(
        this.piskelController,
        document.querySelector('#drawing-canvas-container'));
      this.drawingController.init();

      this.previewController = new pskl.controller.preview.PreviewController(
        this.piskelController,
        document.querySelector('#animated-preview-canvas-container'), i18n);
      this.previewController.init();

      this.minimapController = new pskl.controller.MinimapController(
        this.piskelController,
        this.previewController,
        this.drawingController,
        document.querySelector('.minimap-container'));
      this.minimapController.init();

      this.framesListController = new pskl.controller.FramesListController(
        this.piskelController,
        document.querySelector('#preview-list-wrapper'), i18n);
      this.framesListController.init(i18n);

      this.layersListController = new pskl.controller.LayersListController(this.piskelController);
      this.layersListController.init();

      this.settingsController = new pskl.controller.settings.SettingsController(this.piskelController, i18n);
      this.settingsController.init(i18n);

      this.dialogsController = new pskl.controller.dialogs.DialogsController(this.piskelController);
      this.dialogsController.init();

      this.toolController = new pskl.controller.ToolController(i18n);
      this.toolController.init();

      this.selectionManager = new pskl.selection.SelectionManager(this.piskelController);
      this.selectionManager.init();

      this.historyService = new pskl.service.HistoryService(this.piskelController);
      this.historyService.init();

      this.notificationController = new pskl.controller.NotificationController();
      this.notificationController.init();

      this.transformationsController = new pskl.controller.TransformationsController(i18n);
      this.transformationsController.init();

      this.progressBarController = new pskl.controller.ProgressBarController();
      this.progressBarController.init();

      this.canvasBackgroundController = new pskl.controller.CanvasBackgroundController();
      this.canvasBackgroundController.init();

      this.indexedDbStorageService = new pskl.service.storage.IndexedDbStorageService(this.piskelController);
      this.indexedDbStorageService.init();

      this.localStorageService = new pskl.service.storage.LocalStorageService(this.piskelController);
      this.localStorageService.init();

      this.fileDownloadStorageService = new pskl.service.storage.FileDownloadStorageService(this.piskelController);
      this.fileDownloadStorageService.init();

      this.desktopStorageService = new pskl.service.storage.DesktopStorageService(this.piskelController);
      this.desktopStorageService.init();

      this.galleryStorageService = new pskl.service.storage.GalleryStorageService(this.piskelController);
      this.galleryStorageService.init();

      this.storageService = new pskl.service.storage.StorageService(this.piskelController);
      this.storageService.init();

      this.importService = new pskl.service.ImportService(this.piskelController);
      this.importService.init();

      this.imageUploadService = new pskl.service.ImageUploadService();
      this.imageUploadService.init();

      this.savedStatusService = new pskl.service.SavedStatusService(
        this.piskelController,
        this.historyService);
      this.savedStatusService.init();

      this.backupService = new pskl.service.BackupService(this.piskelController);
      this.backupService.init();

      this.beforeUnloadService = new pskl.service.BeforeUnloadService(this.piskelController);
      this.beforeUnloadService.init();

      this.headerController = new pskl.controller.HeaderController(
        this.piskelController,
        this.savedStatusService);
      this.headerController.init();

      this.penSizeService = new pskl.service.pensize.PenSizeService();
      this.penSizeService.init();

      this.penSizeController = new pskl.controller.PenSizeController();
      this.penSizeController.init();

      this.fileDropperService = new pskl.service.FileDropperService(this.piskelController);
      this.fileDropperService.init();

      this.userWarningController = new pskl.controller.UserWarningController(this.piskelController);
      this.userWarningController.init();

      this.performanceReportService = new pskl.service.performance.PerformanceReportService(
        this.piskelController,
        this.currentColorsService);
      this.performanceReportService.init();

      this.clipboardService = new pskl.service.ClipboardService(this.piskelController);
      this.clipboardService.init();

      this.drawingLoop = new pskl.rendering.DrawingLoop();
      this.drawingLoop.addCallback(this.render, this);
      this.drawingLoop.start();

      this.initTooltips_();

      $.subscribe(Events.EXTERNAL_PISKEL_READY, function() {
        const externalPiskel = window._externalPiskel;
        if (!externalPiskel) {
          console.error('No external piskel found');
          return;
        }
        pskl.utils.serialization.Deserializer.deserialize(externalPiskel, function (piskel) {
          pskl.app.piskelController.setPiskel(piskel);
        });
      });

      if (pskl.devtools) {
        pskl.devtools.init();
      }

      if (pskl.utils.Environment.detectNodeWebkit() && pskl.utils.UserAgent.isMac) {
        var gui = require('nw.gui');
        var mb = new gui.Menu({type : 'menubar'});
        mb.createMacBuiltin('Piskel');
        gui.Window.get().menu = mb;
      }

      if (!pskl.utils.Environment.isIntegrationTest() && pskl.utils.UserAgent.isUnsupported()) {
        $.publish(Events.DIALOG_SHOW, {
          dialogId : 'unsupported-browser'
        });
      }

      if (pskl.utils.Environment.isDebug()) {
        pskl.app.shortcutService.registerShortcut(pskl.service.keyboard.Shortcuts.DEBUG.RELOAD_STYLES,
          window.reloadStyles);
      }
    },

    getPiskelInitData_ : function () {
      return pskl.appEnginePiskelData_;
    },

    isLoggedIn : function () {
      var piskelData = this.getPiskelInitData_();
      return piskelData && piskelData.isLoggedIn;
    },

    initTooltips_ : function () {
      $('body').tooltip({
        selector: '[rel=tooltip]'
      });
    },

    render : function (delta) {
      this.drawingController.render(delta);
      this.previewController.render(delta);
      this.framesListController.render(delta);
    },

    getFirstFrameAsPng : function () {
      var frame = pskl.utils.LayerUtils.mergeFrameAt(this.piskelController.getLayers(), 0);
      var canvas;
      if (frame instanceof pskl.model.frame.RenderedFrame) {
        canvas = pskl.utils.CanvasUtils.createFromImage(frame.getRenderedFrame());
      } else {
        canvas = pskl.utils.FrameUtils.toImage(frame);
      }
      return canvas.toDataURL('image/png');
    },

    getFramesheetAsPng : function () {
      var renderer = new pskl.rendering.PiskelRenderer(this.piskelController);
      var framesheetCanvas = renderer.renderAsCanvas();
      return framesheetCanvas.toDataURL('image/png');
    }
  };
})();
