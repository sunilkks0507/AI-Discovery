#!/usr/bin/env node
/* Generates js/files.js (data + viz file list) and the service-worker precache list/version. */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const root = path.join(__dirname, '..');
const ls = d => fs.existsSync(path.join(root, d)) ? fs.readdirSync(path.join(root, d)).filter(f => f.endsWith('.js') && !f.startsWith('_')).sort().map(f => `${d}/${f}`) : [];
const fcDir = path.join(root, 'factcheck'); const logs = {};
if (fs.existsSync(fcDir)) fs.readdirSync(fcDir).filter(f => f.endsWith('.md') && f !== 'PROTOCOL.md').forEach(f => (logs[f.replace(/\.md$/, '')] = fs.readFileSync(path.join(fcDir, f), 'utf8')));
fs.writeFileSync(path.join(root, 'data/factcheck-logs.js'), `(globalThis.AI = globalThis.AI || {}); AI.factcheck = ${JSON.stringify(logs)};\n`);
const data = ls('data'), viz = ls('js/viz');
fs.writeFileSync(path.join(root, 'js/files.js'), `window.AI_FILES=${JSON.stringify({ data, viz }, null, 1)};\n`);
const core = ['./', 'index.html', 'manifest.webmanifest', 'css/style.css', 'js/core.js', 'js/app.js', 'js/files.js', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png']
  .filter(f => f === './' || fs.existsSync(path.join(root, f)));
const files = [...core, ...data, ...viz];
let h = crypto.createHash('sha1');
files.forEach(f => { if (f !== './') h.update(fs.readFileSync(path.join(root, f))); });
const ver = h.digest('hex').slice(0, 10);
let sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
sw = sw.replace(/const VERSION = '.*?';/, `const VERSION = '${ver}';`).replace(/const PRECACHE = \[[\s\S]*?\];/, `const PRECACHE = ${JSON.stringify(files)};`);
fs.writeFileSync(path.join(root, 'sw.js'), sw);
console.log(`build: ${data.length} data files, ${viz.length} viz files, sw version ${ver}`);
