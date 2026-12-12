#!/usr/bin/env node
/* Loads every data file, checks required fields, duplicate ids, cross-references and URLs shape. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const sandbox = { console }; sandbox.globalThis = sandbox; vm.createContext(sandbox);
let bad = 0; const err = m => { bad++; console.log('ERR  ' + m); }; const warn = m => console.log('warn ' + m);
vm.runInContext(fs.readFileSync(path.join(root, 'js/core.js'), 'utf8').replace(/\}\)\(typeof globalThis[\s\S]*$/, '})(globalThis);'), sandbox);
for (const f of fs.readdirSync(path.join(root, 'data')).filter(f => f.endsWith('.js') && !f.startsWith('_')).sort()) {
  try { vm.runInContext(fs.readFileSync(path.join(root, 'data', f), 'utf8'), sandbox, { filename: f }); } catch (e) { err(`${f}: ${e.message}`); }
}
const AI = sandbox.AI; AI.finalize();
const req = { timeline: ['id','year','title','cat','era','summary','eli5','sources'], eras: ['id','name','start','end','tagline','color','story','sources'], people: ['id','name','role','era','known_for','bio','sources'], concepts: ['id','name','group','level','eli5','analogy','explain','sources'], papers: ['id','title','authors','year','url','summary'], capabilities: ['id','name','domain','year','before','after','sources'], models: ['id','name','org','year','type','note'], orgs: ['id','name','type','founded','story','sources'], society: ['id','title','summary','sources'], futures: ['id','title','summary','views'], glossary: ['term','def'], resources: ['id','title','url','level','desc'] };
const seen = {};
for (const [col, fields] of Object.entries(req)) {
  const ids = new Set();
  (AI[col] || []).forEach((x, i) => {
    const k = x.id || x.term || i; fields.forEach(f => { if (x[f] == null || x[f] === '' || (Array.isArray(x[f]) && !x[f].length)) err(`${col}[${k}] missing ${f}`); });
    if (x.id) { if (ids.has(x.id)) err(`${col}: duplicate id ${x.id}`); ids.add(x.id); }
    const urls = [...(x.sources || []), ...(x.learnMore || [])].map(s => s.u).concat(x.url ? [x.url] : []);
    urls.forEach(u => { if (!/^https?:\/\/[^\s]+\.[^\s]+/.test(u || '')) err(`${col}[${k}] bad url ${u}`); });
    (x.sources || []).forEach(s => { if (!s.t || !s.u) err(`${col}[${k}] malformed source`); });
  });
  console.log(`${col.padEnd(13)} ${String((AI[col] || []).length).padStart(4)}`);
}
const eraIds = new Set(AI.eras.map(e => e.id));
const chk = (col, field, target, arr = true) => (AI[col] || []).forEach(x => { [].concat(x[field] || []).forEach(r => { if (!AI.idx[target][r]) warn(`${col}[${x.id}].${field} -> unknown ${target} "${r}"`); }); });
['timeline', 'concepts', 'people', 'models', 'papers', 'society'].forEach(c => { chk(c, 'people', 'people'); chk(c, 'concepts', 'concepts'); });
chk('concepts', 'related', 'concepts'); chk('capabilities', 'enabledBy', 'concepts'); chk('orgs', 'key_people', 'people');
['timeline', 'concepts', 'people'].forEach(c => AI[c].forEach(x => { if (x.era && !eraIds.has(x.era)) err(`${c}[${x.id}] unknown era ${x.era}`); }));
AI.concepts.forEach(c => { if (c.viz && !AI.viz[c.viz] && fs.existsSync(path.join(root, 'js/viz'))) warn(`concept ${c.id} viz "${c.viz}" has no implementation yet`); });
console.log(bad ? `\n${bad} ERRORS` : '\nOK (warnings are cross-reference notes)');
process.exit(bad ? 1 : 0);
