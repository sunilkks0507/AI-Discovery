/* Service worker: offline-first. PRECACHE + VERSION are rewritten by tools/build.js */
const VERSION = '451f21fe4c';
const PRECACHE = ["./","index.html","manifest.webmanifest","css/style.css","js/core.js","js/app.js","js/files.js","icons/icon.svg","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","data/capabilities-a.js","data/capabilities-b.js","data/concepts-1-a.js","data/concepts-1-b.js","data/concepts-1-c.js","data/concepts-1-d.js","data/concepts-1-e.js","data/concepts-2-a.js","data/concepts-2-b.js","data/concepts-2-c.js","data/concepts-2-d.js","data/concepts-2-e.js","data/eras-all.js","data/factcheck-logs.js","data/futures-all.js","data/glossary-a.js","data/glossary-b.js","data/glossary-c.js","data/models-a.js","data/models-b.js","data/models-c.js","data/orgs-a.js","data/orgs-b.js","data/papers-early-a.js","data/papers-early-b.js","data/papers-modern-a.js","data/papers-modern-b.js","data/papers-modern-c.js","data/people-extra-a1.js","data/people-extra-a2.js","data/people-extra-b1.js","data/people-extra-b2.js","data/people-extra-c1.js","data/people-extra-c2.js","data/people-modern-a.js","data/people-modern-b.js","data/people-modern-c.js","data/people-pioneers-a.js","data/people-pioneers-b.js","data/people-pioneers-c.js","data/people-pioneers-d.js","data/resources-a.js","data/resources-b.js","data/society-a.js","data/society-b.js","data/timeline-0-prehistory-1955.js","data/timeline-1956-1979.js","data/timeline-1980-1999.js","data/timeline-2000-2011.js","data/timeline-2012-2016.js","data/timeline-2017-2021.js","data/timeline-2022-2023.js","data/timeline-2024-2026.js","js/viz/viz-a-gradient-descent.js","js/viz/viz-a-kmeans.js","js/viz/viz-a-minimax.js","js/viz/viz-a-neuron.js","js/viz/viz-a-nn-playground.js","js/viz/viz-a-overfitting.js","js/viz/viz-a-perceptron.js","js/viz/viz-b-attention.js","js/viz/viz-b-convolution.js","js/viz/viz-b-embeddings.js","js/viz/viz-b-markov-text.js","js/viz/viz-b-sampling-temperature.js","js/viz/viz-b-tokenizer.js","js/viz/viz-c-agent-loop.js","js/viz/viz-c-backprop.js","js/viz/viz-c-diffusion.js","js/viz/viz-c-rag.js","js/viz/viz-c-rl-gridworld.js","js/viz/viz-c-scaling-laws.js","js/viz/viz-c-timeline-race.js"];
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
