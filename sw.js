/* Service worker: offline-first. PRECACHE + VERSION are rewritten by tools/build.js */
const VERSION = '3f9cc709a9';
const PRECACHE = ["./","index.html","manifest.webmanifest","css/style.css","js/core.js","js/app.js","js/files.js","icons/icon.svg","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","data/capabilities-a.js","data/capabilities-b.js","data/concepts-1-a.js","data/concepts-1-b.js","data/concepts-2-a.js","data/eras-all.js","data/futures-all.js","data/glossary-a.js","data/glossary-b.js","data/glossary-c.js","data/models-a.js","data/models-b.js","data/models-c.js","data/orgs-a.js","data/orgs-b.js","data/papers-early-a.js","data/papers-early-b.js","data/papers-modern-a.js","data/papers-modern-b.js","data/papers-modern-c.js","data/people-modern-a.js","data/people-modern-b.js","data/people-modern-c.js","data/people-pioneers-a.js","data/people-pioneers-b.js","data/resources-a.js","data/resources-b.js","data/timeline-2000-2011.js","data/timeline-2012-2016.js","data/timeline-2017-2021.js","js/viz/viz-b-attention.js","js/viz/viz-b-convolution.js","js/viz/viz-b-tokenizer.js","js/viz/viz-c-diffusion.js","js/viz/viz-c-rl-gridworld.js","js/viz/viz-c-scaling-laws.js"];
const CACHE = 'ai-discovery-' + VERSION;
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ai-discovery-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(hit => hit || fetch(r).then(res => {
    if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); }
    return res;
  }).catch(() => caches.match('./'))));
});
