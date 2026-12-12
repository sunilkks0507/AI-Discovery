/* Core: global AI store + helpers. Data files push into AI.<collection>. */
(function (g) {
  const AI = (g.AI = g.AI || {});
  ['timeline','eras','people','concepts','papers','capabilities','models','orgs','society','glossary','resources','futures'].forEach(k => (AI[k] = AI[k] || []));
  AI.viz = AI.viz || {};
  AI.idx = {};
  AI.finalize = function () {
    ['eras','people','concepts','papers','capabilities','models','orgs','society','futures','resources','timeline'].forEach(k => {
      const m = (AI.idx[k] = {});
      AI[k] = AI[k].filter((x, i, a) => x && (!x.id || a.findIndex(y => y.id === x.id) === i)); // de-dupe by id
      AI[k].forEach(x => { if (x.id) m[x.id] = x; });
    });
    AI.eras.sort((a, b) => a.start - b.start);
    AI.timeline.sort((a, b) => (a.date || String(a.year)).localeCompare(b.date || String(b.year)) || a.year - b.year);
    AI.eraIndex = Object.fromEntries(AI.eras.map((e, i) => [e.id, i]));
  };
  AI.get = (col, id) => (AI.idx[col] || {})[id];
  /* Reverse links: which timeline events / papers mention a person or concept */
  AI.backlinks = function (kind, id) {
    const f = x => (x[kind] || []).includes(id);
    return {
      timeline: AI.timeline.filter(f),
      papers: AI.papers.filter(f),
      models: AI.models.filter(f),
      concepts: kind === 'people' ? AI.concepts.filter(f) : [],
      people: kind === 'concepts' ? AI.people.filter(f) : [],
      capabilities: kind === 'concepts' ? AI.capabilities.filter(c => (c.enabledBy || []).includes(id)) : [],
    };
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
if (typeof module !== 'undefined') module.exports = globalThis.AI;
