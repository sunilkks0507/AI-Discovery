#!/usr/bin/env node
/* Lists unchecked entries per data file, chunked, for fact-check agents.  usage: node tools/slices.js <outdir> [chunkSize] [collections,comma] */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..'), out = process.argv[2], N = +process.argv[3] || 25, only = (process.argv[4] || '').split(',').filter(Boolean);
fs.mkdirSync(out, { recursive: true });
const items = [];
for (const f of fs.readdirSync(path.join(root, 'data')).filter(f => f.endsWith('.js') && !f.startsWith('factcheck')).sort()) {
  const col = f.split('-')[0]; if (only.length && !only.includes(col)) continue;
  const sb = { }; sb.globalThis = sb; vm.createContext(sb);
  vm.runInContext(fs.readFileSync(path.join(root, 'js/core.js'), 'utf8').replace(/\}\)\(typeof globalThis[\s\S]*$/, '})(globalThis);'), sb);
  vm.runInContext(fs.readFileSync(path.join(root, 'data', f), 'utf8'), sb);
  for (const k of Object.keys(sb.AI)) if (Array.isArray(sb.AI[k])) sb.AI[k].forEach(x => { if (x && (x.id || x.term) && !x.checked) items.push({ file: 'data/' + f, col: k, id: x.id || x.term }); });
}
let n = 0; for (let i = 0; i < items.length; i += N) { const ch = items.slice(i, i + N); const fn = path.join(out, `slice_${String(n++).padStart(2, '0')}_${ch[0].col}.txt`); fs.writeFileSync(fn, ch.map(c => `${c.file}\t${c.id}`).join('\n') + '\n'); }
console.log(items.length + ' unchecked entries -> ' + n + ' slices in ' + out);
