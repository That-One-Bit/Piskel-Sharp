(function () {
  var ns = $.namespace('pskl.controller.settings');

  var settings = {
    'changelog' : {
      template : 'templates/settings/changelog.html',
      controller : ns.ChangelogController
    },
    'user' : {
      template : 'templates/settings/preferences.html',
      controller : ns.PreferencesController
    },
    'resize' : {
      template : 'templates/settings/resize.html',
      controller : ns.resize.ResizeController
    },
    'export' : {
      template : 'templates/settings/export.html',
      controller : ns.exportimage.ExportController
    },
    'import' : {
      template : 'templates/settings/import.html',
      controller : ns.ImportController
    },
    'localstorage' : {
      template : 'templates/settings/localstorage.html',
      controller : ns.LocalStorageController
    },
    'save' : {
      template : 'templates/settings/save.html',
      controller : ns.SaveController
    }
  };

  var SEL_SETTING_CLS = 'has-expanded-drawer';
  var EXP_DRAWER_CLS = 'expanded';

  var TOOLTIP_KEYS = {
    changelog : ['changelogSetting', 'changelogSettingDescriptorDescription'],
    user      : ['preferencesSetting'],
    resize    : ['resizeSetting', 'resizeSettingDescriptorResizeTheDrawingArea'],
    save      : ['saveSetting', 'saveSettingDescriptorSaveToGallerySaveLocallyExportAsFile'],
    export    : ['exportSetting', 'exportSettingDescriptorExportAsImageSpriteSheetOrGif'],
    import    : ['importSetting', 'importSettingDescriptorImportAsExistingImageGifOrPiskelFile']
  };

  // Bootstrap's tooltip moves `title` to `data-original-title` on first hover
  // Writes to the one it uses
  function setTooltipText(element, html) {
    var attr = element.hasAttribute('data-original-title') ? 'data-original-title' : 'title';
    element.setAttribute(attr, html);
  }

  ns.SettingsController = function (piskelController, i18n) {
    this.i18n = i18n;
    this.piskelController = piskelController;
    this.closeDrawerShortcut = pskl.service.keyboard.Shortcuts.MISC.CLOSE_POPUP;
    this.settingsContainer = document.querySelector('[data-pskl-controller=settings]');
    this.drawerContainer = document.getElementById('drawer-container');
    this.isExpanded = false;
    this.currentSetting = null;
  };

  /**
   * @public
   */
  ns.SettingsController.prototype.init = function() {
    pskl.utils.Event.addEventListener(this.settingsContainer, 'click', this.onSettingsContainerClick_, this);
    pskl.utils.Event.addEventListener(document.body, 'click', this.onBodyClick_, this);

    $.subscribe(Events.CLOSE_SETTINGS_DRAWER, this.closeDrawer_.bind(this));
    $.subscribe(Events.LOCALE_CHANGED, this.onLocaleChanged_.bind(this));

    this.updateTooltips_(this.i18n);
  };

  ns.SettingsController.prototype.onLocaleChanged_ = function (evt, i18n) {
    this.i18n = i18n;
    this.updateTooltips_(i18n);
    pskl.utils.LocaleUtils.applyTo(this.drawerContainer, i18n, "SettingsController");
  };

  ns.SettingsController.prototype.updateTooltips_ = function (i18n) {
    Object.keys(TOOLTIP_KEYS).forEach(function (setting) {
      var icon = document.querySelector('[data-setting="' + setting + '"]');
      if (!icon) {
        return;
      }

      var keys = TOOLTIP_KEYS[setting];
      var html = '<span class="highlight">' + i18n[keys[0]]() + '</span><br/>';
      if (keys[1]) {
        html += i18n[keys[1]]();
      }

      setTooltipText(icon, html);
    });
  };

  ns.SettingsController.prototype.onSettingsContainerClick_ = function (evt) {
    var setting = pskl.utils.Dom.getData(evt.target, 'setting');
    if (!setting) {
      return;
    }

    if (this.currentSetting != setting) {
      this.loadSetting_(setting);
    } else {
      this.closeDrawer_();
    }

    evt.stopPropagation();
    evt.preventDefault();
  };

  ns.SettingsController.prototype.onBodyClick_ = function (evt) {
    var target = evt.target;

    var isInDrawerContainer = pskl.utils.Dom.isParent(target, this.drawerContainer);
    var isInSettingsIcon = target.dataset.setting;
    var isInSettingsContainer = isInDrawerContainer || isInSettingsIcon;

    if (this.isExpanded && !isInSettingsContainer) {
      this.closeDrawer_();
    }
  };

  ns.SettingsController.prototype.loadSetting_ = function (setting) {
    this.drawerContainer.innerHTML = pskl.utils.Template.get(settings[setting].template);

    // when switching settings controller, destroy previously loaded controller
    this.destroyCurrentController_();

    this.currentSetting = setting;
    this.currentController = new settings[setting].controller(this.piskelController, this.i18n);
    this.currentController.init();

    pskl.utils.LocaleUtils.applyTo(this.drawerContainer, this.i18n, "SettingsController");

    pskl.app.shortcutService.registerShortcut(this.closeDrawerShortcut, this.closeDrawer_.bind(this));

    pskl.utils.Dom.removeClass(SEL_SETTING_CLS);
    var selectedSettingButton = document.querySelector('[data-setting=' + setting + ']');
    if (selectedSettingButton) {
      selectedSettingButton.classList.add(SEL_SETTING_CLS);
    }
    this.settingsContainer.classList.add(EXP_DRAWER_CLS);

    this.isExpanded = true;
  };

  ns.SettingsController.prototype.closeDrawer_ = function () {
    pskl.utils.Dom.removeClass(SEL_SETTING_CLS);
    this.settingsContainer.classList.remove(EXP_DRAWER_CLS);

    this.isExpanded = false;
    this.currentSetting = null;
    document.activeElement.blur();

    this.destroyCurrentController_();
  };

  ns.SettingsController.prototype.destroyCurrentController_ = function () {
    if (this.currentController) {
      pskl.app.shortcutService.unregisterShortcut(this.closeDrawerShortcut);
      if (this.currentController.destroy) {
        this.currentController.destroy();
        this.currentController = null;
      }
    }
  };
})();
