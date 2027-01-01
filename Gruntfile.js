const { exec, spawn } = require('child_process');
const path = require('path');

module.exports = function(grunt) {

  // Update this variable if you don't want or can't serve on localhost
  var hostname = 'localhost';

  var PORT = {
    PROD : 9001,
    DEV : 9901,
    TEST : 9991
  };

  // create a version based on the build timestamp
  var { format } = require('date-fns');
  var version = `-${format(new Date(), "yyyy-MM-dd-HH-mm")}`;
  var releaseVersion = require('./package.json').version;

  /**
   * Helper to prefix all strings in provided array with the provided path
   */
  var prefixPaths = function (paths, prefix) {
    return paths.map(function (path) {
      return prefix + path;
    });
  };

  // get the list of scripts paths to include
  var scriptPaths = require('./src/piskel-script-list.js').scripts;
  var piskelScripts = prefixPaths(scriptPaths, "src/");

  // get the list of styles paths to include
  var stylePaths = require('./src/piskel-style-list.js').styles;
  var piskelStyles = prefixPaths(stylePaths, "src/");

  var getConnectConfig = function (base, port, host, open, livereload = false) {
    return {
      options: {
        port: port,
        hostname : host,
        base: base,
        open: open,
        livereload: livereload,
      }
    };
  };

  // load all grunt tasks
  require('load-grunt-tasks')(grunt);
  // load our custom tasks
  grunt.loadTasks('tasks');

  grunt.initConfig({
    clean: {
      all: ['dest', 'src/img/icons.png', 'src/css/icons.css'],
      prod: ['dest/prod', 'dest/tmp'],
      desktop: ['dest/desktop', 'dest/tmp'],
      windows: ['dest/desktop/windows64', 'dest/tmp'],
      windows_ia32: ['dest/desktop/windows32', 'dest/tmp'],
      linux: ['dest/desktop/linux64', 'dest/tmp'],
      macOS_intel: ['dest/desktop/macOS_INTEL', 'dest/tmp'],
      macOS_arm: ['dest/desktop/macOS_ARM', 'dest/tmp'],
      dev: ['dest/dev', 'dest/tmp']
    },

    /**
     * STYLE CHECKS
     */

    leadingIndent : {
      options: {
        indentation : "spaces"
      },
      css : ['src/css/**/*.css']
    },

    eslint: {
      files: [
        // Includes
        'src/js/**/*.js',
        // Exludes
        // TODO: remove this (for now we still get warnings from the lib folder)
        '!src/js/**/lib/**/*.js'
      ],
      options: {
        fix: grunt.option('fix') // this will get params from the flags
      }
    },

    /**
     * SERVERS, BROWSER LAUNCHERS
     */

    connect: {
      prod: getConnectConfig(['dest/prod', 'test'], PORT.PROD, hostname, true),
      test: getConnectConfig(['dest/dev', 'tests/e2e/data'], PORT.TEST, hostname, true),
      dev: getConnectConfig(['dest/dev', 'test'], PORT.DEV, hostname, 'http://' + hostname + ':' + PORT.DEV + '/?debug&test=true', true),
      playwright: getConnectConfig(
        ['dest/dev', 'tests/e2e/data'],
        PORT.TEST,
        hostname,
        'http://' + hostname + ':' + PORT.TEST + '/?debug&integration-test',
        true
      ),
    },
    
    watch: {
      prod: {
        files: ['src/**/*.*'],
        tasks: ['build'],
        options: {
          spawn: false
        }
      },
      dev: {
        files: ['src/**/*.*'],
        tasks: ['build-dev'],
        options: {
          spawn: false,
          host: hostname,
          livereload: true,
        }
      }
    },

    /**
     * BUILD STEPS
     */

    sprite:{
      all : {
        src: 'src/img/icons/**/*.png',
        retinaSrcFilter: 'src/img/icons/**/*@2x.png',
        dest: 'src/img/icons.png',
        retinaDest: 'src/img/icons@2x.png',
        destCss: 'src/css/icons.css'
      }
    },

    concat : {
      js : {
        options : {
          separator : ';'
        },
        src : [piskelScripts, 'dest/tmp/i18n/locales/*.js'],
        dest : 'dest/prod/js/piskel-packaged' + version + '.js'
      },
      css : {
        src : piskelStyles,
        dest : 'dest/prod/css/piskel-style-packaged' + version + '.css'
      }
    },

    uglify : {
      options : {
        mangle : true
      },
      js : {
        files : {
          'dest/tmp/js/piskel-packaged-min.js' : ['dest/prod/js/piskel-packaged' + version + '.js']
        }
      }
    },

    includereplace: {
      all: {
        src: 'src/index.html',
        dest: 'dest/tmp/index.html',
        options : {
          globals : {
            'version' : version,
            'releaseVersion' : releaseVersion
          }
        }
      }
    },

    replace: {
      // main-partial.html is used when embedded in piskelapp.com
      mainPartial: {
        options: {
          patterns: [{
              match: /^(.|[\r\n])*<!--body-main-start-->/,
              replacement: "{% raw %}",
              description : "Remove everything before body-main-start comment"
            },{
              match: /<!--body-main-end-->(.|[\r\n])*$/,
              replacement: "{% endraw %}",
              description : "Remove everything after body-main-end comment"
            },{
              match: /([\r\n])  /g,
              replacement: "$1",
              description : "Decrease indentation by one"
            }
          ]
        },
        files: [
          // src/index.html should already have been moved by the includereplace task
          {src: ['dest/tmp/index.html'], dest: 'dest/prod/piskelapp-partials/main-partial.html'}
        ]
      },

      // Removed replace:css because of 0.3.0 changes (obsolete
    },

    copy: {
      prod: {
        files: [
          // dest/js/piskel-packaged-min.js should have been created by the uglify task
          {src: ['dest/tmp/js/piskel-packaged-min.js'], dest: 'dest/prod/js/piskel-packaged-min' + version + '.js'},
          {src: ['dest/tmp/index.html'], dest: 'dest/prod/index.html'},
          {src: ['src/logo.png'], dest: 'dest/prod/logo.png'},
          {src: ['src/js/lib/gif/gif.ie.worker.js'], dest: 'dest/prod/js/lib/gif/gif.ie.worker.js'},
          {expand: true, src: ['img/**'], cwd: 'src/', dest: 'dest/prod/', filter: 'isFile'},
          {expand: true, src: ['css/fonts/**'], cwd: 'src/', dest: 'dest/prod/', filter: 'isFile'}
        ]
      },
      dev: {
        files: [
          // in dev copy everything to dest/dev
          {src: ['dest/tmp/index.html'], dest: 'dest/dev/index.html'},
          {src: ['src/piskel-script-list.js'], dest: 'dest/dev/piskel-script-list.js'},
          {src: ['src/piskel-style-list.js'], dest: 'dest/dev/piskel-style-list.js'},
          {expand: true, src: ['js/**'], cwd: 'src/', dest: 'dest/dev/', filter: 'isFile'},
          {expand: true, src: ['css/**'], cwd: 'src/', dest: 'dest/dev/', filter: 'isFile'},
          {expand: true, src: ['img/**'], cwd: 'src/', dest: 'dest/dev/', filter: 'isFile'},
        ]
      }
    },

    /**
     * UNIT TESTS
     */

    karma: {
      unit: {
        configFile: 'karma.conf.js',
        singleRun: true
      }
    },

    /**
     * DESKTOP BUILDS
     */

    nwjs: {
      options: {
        version: "0.121.0",
        manifestUrl: "https://nwjs.io/versions.json",
        downloadUrl: "https://dl.nwjs.io",
        flavor: 'sdk',
      },

      win_x64 : {
        options: {
          mode: "build",
          flavor: "normal",
          platform: "win",
          arch: "x64",
          cacheDir: './node_modules/nw',
          outDir: './dest/desktop/windows64/',
          managedManifest: './package.nw.json',
          manifestUrl: 'https://nwjs.io/versions.json', 
          app: {
            icon: './src/img/favicon.ico'
          }
        },
        src: ['./dest/prod/**/*', "./package.json", "!./dest/desktop/windows64/"]
      },

      win_ia32 : {
        options: {
          mode: "build",
          flavor: "normal",
          platform: "win",
          arch: "ia32",
          cacheDir: './node_modules/nw',
          outDir: './dest/desktop/windows32/',
          managedManifest: './package.nw.json',
          manifestUrl: 'https://nwjs.io/versions.json',
          app: {
            icon: './src/img/favicon.ico'
          }
        },
        src: ['./dest/prod/**/*', "./package.json", "!./dest/desktop/windows32/"]
      },

      linux_x64 : {
        options: {
          mode: "build",
          flavor: "sdk",
          platform: "linux",
          arch: "x64",
          cacheDir: './node_modules/nw',
          outDir: './dest/desktop/linux64/',
          managedManifest: './package.nw.json',
        },
        src: ['./dest/prod/**/*', "./package.json", "!./dest/desktop/linux64/"]
      },

      osx_x64 : {
        options: {
          mode: "build",
          flavor: "normal",
          platform: "osx",
          arch: "x64",
          cacheDir: './node_modules/nw',
          outDir: './dest/desktop/macOS_INTEL/',
          managedManifest: './package.nw.json',
          app: {
            icon: './piskel.icns',
            LSApplicationCategoryType: "public.app-category.graphics-design",
            NSHumanReadableCopyright: "© 2026 That-One-Bit — Piskel-Sharp",
            CFBundleIdentifier: "com.that-one-bit.piskelsharp",
            CFBundleName: "Piskel Sharp: Beta",
            CFBundleDisplayName: "Piskel Sharp: Beta",
            CFBundleVersion: "2"
          }
        },
        src: ['./dest/prod/**/*', "./package.json", "!./dest/desktop/macOS_INTEL/"]
      },

      osx_arm : {
        options: {
          mode: "build",
          flavor: "normal",
          platform: "osx",
          arch: "arm64",
          cacheDir: './node_modules/nw',
          outDir: './dest/desktop/macOS_ARM/',
          managedManifest: './package.nw.json',
          app: {
            icon: './piskel.icns',
            LSApplicationCategoryType: "public.app-category.graphics-design",
            NSHumanReadableCopyright: "© 2026 That-One-Bit — Piskel-Sharp",
            CFBundleIdentifier: "com.that-one-bit.piskelsharp",
            CFBundleName: "Piskel Sharp: Beta",
            CFBundleDisplayName: "Piskel Sharp: Beta",
            CFBundleVersion: "2"
          }
        },
        src: ['./dest/prod/**/*', "./package.json", "!./dest/desktop/macOS_ARM/"]
      }
    }
  });

  // TEST TASKS
  // Run linting
  grunt.registerTask('lint', ['eslint', 'leadingIndent:css']);
  // Browser integration and drawing tests are maintained in Playwright.
  grunt.registerTask('integration-test', function () {
  const done = this.async();

  const child = spawn(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['run', 'e2e'], {
    stdio: 'inherit',
    shell: true
  });

  child.on('error', function (error) {
    grunt.log.error(error);
    done(false);
  });

  child.on('close', function (code) {
    done(code === 0);
  });
});
  grunt.registerTask('test-nolint', ['karma', 'integration-test']);
  grunt.registerTask('test', ['lint', 'test-nolint']);

  // Used by optional precommit hook
  grunt.registerTask('precommit', ['test']);

  // BUILD TASKS
  grunt.registerTask('build-index.html', ['includereplace']);
  grunt.registerTask('merge-statics', ['concat:js', 'concat:css', 'uglify']);
  grunt.registerTask('build',  ['clean:prod', 'sprite', 'merge-statics', 'build-index.html', 'replace:mainPartial', 'copy:prod']);
  grunt.registerTask('build-dev',  ['clean:dev', 'sprite', 'build-index.html', 'copy:dev']);
  grunt.registerTask('desktop', ['clean:desktop', 'default', 'nwjs:osx_x64', 'nwjs:osx_arm', 'nwjs:win_x64', 'nwjs:win_ia32', 'nwjs:linux_x64']);
  grunt.registerTask('desktop-win-x64', ['clean:windows', 'default', 'nwjs:win_x64']);
  grunt.registerTask('desktop-win-ia32', ['clean:windows_ia32', 'default', 'nwjs:win_ia32']);
  grunt.registerTask('desktop-linux-x64', ['clean:linux', 'default', 'nwjs:linux_x64']);
  grunt.registerTask('desktop-osx-x64', ['clean:macOS_intel', 'default', 'nwjs:osx_x64']);
  grunt.registerTask('desktop-osx-arm', ['clean:macOS_arm', 'default', 'nwjs:osx_arm']);

  // SERVER TASKS
  // Start webserver and watch for changes
  grunt.registerTask('serve', ['build', 'connect:prod', 'watch:prod']);
  grunt.registerTask('serve-test', ['build', 'connect:test', 'watch:prod']);
  // Start webserver on src folder, in debug mode
  grunt.registerTask('play', ['build-dev', 'connect:dev', 'watch:dev']);
  // Playwright tests specifically
  grunt.registerTask('serve-playwright', ['build-dev', 'connect:playwright', 'watch:dev']);

  // ALIASES, kept for backward compatibility
  grunt.registerTask('serve-debug', ['play']);
  grunt.registerTask('serve-dev', ['play']);
  grunt.registerTask('test-travis', ['test']);
  grunt.registerTask('test-local', ['test']);

  // Default task
  grunt.registerTask('default', ['build']);
};
