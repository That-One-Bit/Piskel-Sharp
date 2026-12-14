// Karma configuration
const process = require('process');

// Reuse Playwright's Chromium installation. Karma's Chrome launcher reads
// CHROME_BIN; NW.js is not required to run the browser-based unit tests.
process.env.CHROME_BIN = process.env.CHROME_BIN || require('playwright').chromium.executablePath();

module.exports = function (config) {

  var mapToSrcFolder = function (path) { return ['src', path].join('/'); };

  var piskelScripts = require('./src/piskel-script-list.js').scripts.map(mapToSrcFolder);
  piskelScripts.push('tests/unit-tests/testutils/**/*.js');
  piskelScripts.push('tests/unit-tests/**/*.js');

  config.set({

    // base path that will be used to resolve all patterns (eg. files, exclude)
    basePath: '',


    // frameworks to use
    // available frameworks: https://npmjs.org/browse/keyword/karma-adapter
    frameworks: ['jasmine'],


    // list of files / patterns to load in the browser
    files: piskelScripts.concat([
      './node_modules/promise-polyfill/dist/polyfill.min.js'
    ]),


    // list of files to exclude
    exclude: [],


    // preprocess matching files before serving them to the browser
    // available preprocessors: https://npmjs.org/browse/keyword/karma-preprocessor
    preprocessors: {
    },


    // test results reporter to use
    // possible values: 'dots', 'progress'
    // available reporters: https://npmjs.org/browse/keyword/karma-reporter
    reporters: ['progress'],


    // web server port
    port: 9876,


    // enable / disable colors in the output (reporters and logs)
    colors: true,


    // level of logging
    // possible values: config.LOG_DISABLE || config.LOG_ERROR || config.LOG_WARN || config.LOG_INFO || config.LOG_DEBUG
    logLevel: config.LOG_INFO,


    // enable / disable watching file and executing tests whenever any file changes
    autoWatch: true,


    // start these browsers
    // available browser launchers: https://npmjs.org/browse/keyword/karma-launcher
    browsers: ['ChromeHeadlessNoSandbox'],
    customLaunchers: {
      ChromeHeadlessNoSandbox: {
        base: 'ChromeHeadless',
        flags: ['--no-sandbox', '--disable-dev-shm-usage']
      }
    },

    plugins: [
      'karma-chrome-launcher',
      'karma-jasmine',
    ],

    // Continuous Integration mode
    // if true, Karma captures browsers, runs the tests and exits
    singleRun: true,
    browserNoActivityTimeout: 60000,
    captureTimeout: 60000
  });
};
