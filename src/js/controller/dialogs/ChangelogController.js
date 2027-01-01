(function () {
  var ns = $.namespace('pskl.controller.dialogs');

  ns.ChangelogController = function () {};
  pskl.utils.inherit(ns.ChangelogController, pskl.controller.dialogs.AbstractDialogController);

  ns.ChangelogController.prototype.init = function (initArgs) {
    this.superclass.init.call(this);

    var changelogs = {
      'changelog-sharp': {
          title: 'Piskel Sharp Changelog',
          entries: pskl.data.changelog.sharp
      },

      'changelog-original': {
          title: 'Piskel Changelog',
          entries: pskl.data.changelog.original
      }
    };

    var config = changelogs[initArgs.dialogId];

    if (!config) {
        console.error('Unknown changelog configuration:', initArgs.dialogId);
        return;
    }

    var template = pskl.utils.Template.get('changelog-entry-template'); // Will likely change
    var html = config.entries.map(function (entry) {
      var notes = entry.notes.map(function (n) {
        return '<li>' + pskl.utils.Template.sanitize(n) + '</li>';
      }).join('');
      return pskl.utils.Template.replace(template, {
        title : config.title,
        version : entry.version,
        date : entry.date,
        '!notes!' : notes   // Pre-sanitized above, skips double-escaping
      });
    }).join('');

    document.querySelector('.changelog-entries').innerHTML = '<h1>Sorry, no Changelog data yet...</h1>'; // Change to $html for 0.3.0 stable
  };
})();