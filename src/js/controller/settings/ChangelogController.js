(function () {
  var ns = $.namespace('pskl.controller.settings');

  ns.ChangelogController = function (piskelController) {
    this.piskelController = piskelController;
  };

  pskl.utils.inherit(ns.ChangelogController, pskl.controller.settings.AbstractSettingController);

  ns.ChangelogController.prototype.init = function() {
	  this.addEventListener('.changelog-sharp-button', 'click', this.viewSharpChangelogController_);
    this.addEventListener('.changelog-button', 'click', this.viewOriginalChangelog_);
    this.addEventListener('.future-plans-button', 'click', this.viewFuturePlans_);
    this.addEventListener('.credits-button', 'click', this.viewCredits_);
  };

  ns.ChangelogController.prototype.destroy = function () {
	  console.log('ChangelogController closed successfully!');
    this.superclass.destroy.call(this);
  };

  ns.ChangelogController.prototype.closeDrawer = function () {
	  $.publish(Events.CLOSE_SETTINGS_DRAWER);
  };

   ns.ChangelogController.prototype.viewSharpChangelogController_ = function (evt) {
    $.publish(Events.DIALOG_SHOW, {
      dialogId : 'changelog-sharp'
    });

    this.closeDrawer();
  };

  ns.ChangelogController.prototype.viewOriginalChangelog_ = function (evt) {
    $.publish(Events.DIALOG_SHOW, {
      dialogId : 'changelog-original'
    });

    this.closeDrawer();
  };

  ns.ChangelogController.prototype.viewFuturePlans_ = function (evt) {
    $.publish(Events.DIALOG_SHOW, {
      dialogId : 'future-plans'
    });

    this.closeDrawer();
  };

  ns.ChangelogController.prototype.viewCredits_ = function (evt) {
    $.publish(Events.DIALOG_SHOW, {
      dialogId : 'credits'
    });

    this.closeDrawer();
  };
})();