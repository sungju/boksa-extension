// Writes the Firefox package from the same source files the Chrome package uses.
// Only the manifest differs, so it is derived here rather than kept as a second
// copy that would drift from the first.
//
// Run: npm run package:firefox
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');

const root = path.join(__dirname, '..');
const out = path.join(root, 'dist', 'firefox');
const FILES = ['background.js', 'color.js', 'copy.js', 'options.html', 'options.js',
  'README.md', 'PRIVACY.md', 'LICENSE', 'icons', '_locales'];

// The ID is permanent once the add-on is signed: changing it later makes
// Firefox treat the result as a different add-on and drop its saved options.
const GECKO_ID = 'boksa@sungju.github.io';
// 140 is the ESR line and the first release that reads data_collection_permissions;
// it also has commands.openShortcutSettings (137) and ClipboardItem (127).
const MIN_FIREFOX = '140.0';

function firefoxManifest(manifest) {
  const result = {...manifest};
  // Firefox runs MV3 background code as an event page, not a service worker.
  result.background = {scripts: [manifest.background.service_worker]};
  delete result.minimum_chrome_version;
  result.browser_specific_settings = {
    gecko: {
      id: GECKO_ID,
      strict_min_version: MIN_FIREFOX,
      // Boksa sends nothing anywhere; AMO requires that to be declared.
      data_collection_permissions: {required: ['none']}
    },
    // Firefox for Android reads data_collection_permissions only from 142.
    gecko_android: {strict_min_version: '142.0'}
  };
  return result;
}

const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'), 'utf8'));
fs.rmSync(out, {recursive: true, force: true});
fs.mkdirSync(out, {recursive: true});
for (const file of FILES) fs.cpSync(path.join(root, file), path.join(out, file), {recursive: true});
fs.writeFileSync(path.join(out, 'manifest.json'), JSON.stringify(firefoxManifest(manifest), null, 2) + '\n');

// AMO and about:debugging both want manifest.json at the archive root.
const zip = path.join(root, `boksa-firefox-${manifest.version}.zip`);
fs.rmSync(zip, {force: true});
execFileSync('zip', ['-qrX', zip, '.'], {cwd: out});
console.log(`built ${path.relative(root, zip)} (unpacked copy in ${path.relative(root, out)})`);
