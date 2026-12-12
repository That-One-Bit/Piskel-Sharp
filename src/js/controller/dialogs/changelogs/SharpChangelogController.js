(function () {
  var ns = $.namespace('pskl.controller.dialogs.changelogs');

  ns.SharpChangelogController = function () {};
  pskl.utils.inherit(ns.SharpChangelogController, pskl.controller.dialogs.AbstractDialogController);

  ns.SharpChangelogController.prototype.init = function () {
    this.superclass.init.call(this);

    var template = pskl.utils.Template.get('changelog-entry-template'); // Will likely change
    var html = pskl.data.changelog.sharp.map(function (entry) {
      var notes = entry.notes.map(function (n) {
        return '<li>' + pskl.utils.Template.sanitize(n) + '</li>';
      }).join('');
      return pskl.utils.Template.replace(template, {
        version : entry.version,
        date : entry.date,
        '!notes!' : notes   // pre-sanitized above, skips double-escaping
      });
    }).join('');

    document.querySelector('.changelog-entries').innerHTML = html;
  };
})();