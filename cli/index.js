#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const minimist = require('minimist');
const { chromium } = require('playwright');
const exporter = require('./export-png');

// Parse command args
let args = minimist(process.argv.slice(2), {
  default: {
    crop: false,
    dataUri: false,
    debug: false,
    scale: 1
  },
});

if (args.debug) console.log(args);

// Ensure a path for the src file was passed
if (!args._ || (args._ && !args._.length)) {
  console.error('Path to a .piskel file is required');

  return;
}

const src = args._[0];

// Ensure the src file exists
if (!fs.existsSync(src)) {
  console.error('No such file: ' + src);

  return;
}

// Read src piskel file
const piskelFile = JSON.parse(fs.readFileSync(src, 'utf-8'));

const dest = args.dest || path.basename(src, '.piskel');

console.log('Piskel CLI is exporting...');

// Get path to Piskel's app js bundle
let piskelAppJsDir = path.resolve(__dirname +'/../dest/prod/js/');
let minJsFiles = fs.readdirSync(piskelAppJsDir).filter(filename => filename.indexOf('min') > -1);
let piskelAppJsFileName = minJsFiles[0];
let piskelAppJsPath = (piskelAppJsFileName) ? path.join(piskelAppJsDir, piskelAppJsFileName) : '';

if (!fs.existsSync(piskelAppJsPath)) {
  console.error(`Piskel's application JS file not found in: ${piskelAppJsDir}. Run prod build and try again.`);

  return;
}

// Prepare options for the browser-based PNG exporter.
const options = {
  dest: dest,
  zoom: args.scale,
  crop: !!args.crop,
  rows: args.rows,
  columns: args.columns,
  frame: args.frame,
  dataUri: !!args.dataUri,
  debug: args.debug,
  piskelAppJsPath: piskelAppJsPath,
  scaledWidth: args.scaledWidth,
  scaledHeight: args.scaledHeight
};

async function runExport() {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage();
    page.on('console', (message) => console.log(message.text()));
    page.on('pageerror', (error) => console.error(error));
    await page.setContent('<!doctype html><html><head><style>html,body{margin:0;padding:0;}</style></head><body></body></html>');
    await page.addScriptTag({ path: piskelAppJsPath });

    const result = await page.evaluate(async ({ piskelFile, options, exportFunction }) => {
      return new Promise((resolve, reject) => {
        try {
          pskl.utils.serialization.Deserializer.deserialize(piskelFile, (piskel) => {
            try {
              const exportPage = (0, eval)('(' + exportFunction + ')');
              resolve(exportPage(window, options, piskel));
            } catch (error) {
              reject(error);
            }
          });
        } catch (error) {
          reject(error);
        }
      });
    }, {
      piskelFile: piskelFile,
      options: options,
      exportFunction: exporter.onPageEvaluate.toString()
    });

    await exporter.onPageExit(page, options, result);
  } finally {
    await browser.close();
  }
}

runExport().catch((error) => {
  console.error('Piskel CLI export failed:', error);
  process.exitCode = 1;
});
