const fs = require('node:fs/promises');
const path = require('node:path');
const pjson = require('../package.json');

const PISKEL_PATH = path.resolve(__dirname, '..');
const MULTI_BIT_PATH = path.resolve(__dirname, '../../Multi-Bit-Catalogue'); 

async function publishToMultiBit() {
  try {
    console.log(`Starting deployment for Piskel Sharp v${pjson.version}...`);

    const srcProd = path.resolve(PISKEL_PATH, 'dest/prod');
    const destWebBuild = path.resolve(MULTI_BIT_PATH, 'tools/piskel-sharp');

    console.log('Cleaning up previous build files...');
    await fs.rm(destWebBuild, { recursive: true, force: true });
    console.log('Done');

    console.log('Copying prod assets to tools/piskel-sharp/...');
    await fs.cp(srcProd, destWebBuild, { recursive: true });
    console.log('Done');

    const versionFilePath = path.resolve(destWebBuild, 'VERSION');
    await fs.writeFile(versionFilePath, pjson.version);
    console.log(`Version file created tracking version: ${pjson.version}`);

    console.log('Finished.');

  } catch (error) {
    console.error('Action failed with error:', error);
  }
}

publishToMultiBit();