(globalThis.AI = globalThis.AI || {}); AI.viz = AI.viz || {};
(function () {
  var DOCS = [
    { t: 'Eiffel Tower', x: 'The Eiffel Tower is an iron lattice tower in Paris. It was completed in 1889 for the World\'s Fair. It is about 330 metres tall including antennas.' },
    { t: 'Photosynthesis', x: 'Photosynthesis is how plants turn sunlight, water and carbon dioxide into sugar and oxygen. It happens mostly in the leaves, inside chloroplasts.' },
    { t: 'The Moon', x: 'The Moon orbits the Earth at an average distance of about 384,000 kilometres. Its gravity causes the ocean tides on Earth.' },
    { t: 'Python language', x: 'Python is a programming language created by Guido van Rossum and first released in 1991. It is popular for data science and teaching beginners.' },
    { t: 'Honeybees', x: 'Honeybees live in colonies led by one queen. Worker bees collect nectar from flowers and make honey. They share food locations by dancing.' },
    { t: 'Transformers', x: 'The transformer is a neural network design introduced in 2017. It uses attention to let every word in a sentence look at every other word. Modern language models are built on it.' },
    { t: 'Espresso', x: 'Espresso is coffee made by forcing hot water through finely ground beans under pressure. It makes a small, strong drink with a layer of crema on top.' },
    { t: 'Great Barrier Reef', x: 'The Great Barrier Reef is the largest coral reef system in the world. It lies off the coast of Queensland, Australia, and is home to thousands of species of fish.' }
  ];
  var STOP = 'a an the is are was were of in on at to for and or it its by with as from that this how what who when where which why do does about into be can your you i me my'.split(' ');
  function toks(s) { return (s.toLowerCase().match(/[a-z0-9]+/g) || []).filter(function (w) { return STOP.indexOf(w) < 0; }).map(function (w) { return w.length > 3 && w.slice(-1) === 's' ? w.slice(0, -1) : w; }); }
  var DT = DOCS.map(function (d) { return toks(d.t + ' ' + d.x); });
  var DF = {}; DT.forEach(function (ts) { var seen = {}; ts.forEach(function (w) { if (!seen[w]) { seen[w] = 1; DF[w] = (DF[w] || 0) + 1; } }); });
  function idf(w) { return Math.log((1 + DOCS.length) / (1 + (DF[w] || 0))) + 1; }
  function vec(ts) { var v = {}; ts.forEach(function (w) { v[w] = (v[w] || 0) + 1; }); Object.keys(v).forEach(function (w) { v[w] *= idf(w); }); return v; }
  function cos(a, b) { var d = 0, na = 0, nb = 0, k; for (k in a) { na += a[k] * a[k]; if (b[k]) d += a[k] * b[k]; } for (k in b) nb += b[k] * b[k]; return na && nb ? d / Math.sqrt(na * nb) : 0; }
  var DV = DT.map(vec);
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var CSS = '.v-rag-root{font:14px/1.45 system-ui,sans-serif;color:var(--fg,#e6e9f2);display:flex;flex-direction:column;gap:10px}' +
    '.v-rag-row{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center}' +
    '.v-rag-row input[type=text]{flex:1;min-width:200px;background:var(--bg-2,#171c2b);color:var(--fg,#e6e9f2);border:1px solid var(--line,#2a3144);border-radius:8px;padding:7px 10px;font:inherit}' +
    '.v-rag-row input[type=text]:focus-visible{outline:2px solid var(--accent,#7aa2ff)}' +
    '.v-rag-row label{font-size:13px;color:var(--muted,#8b93a7)}.v-rag-row input[type=range]{accent-color:var(--accent,#7aa2ff);width:90px}' +
    '.v-rag-btn{background:var(--bg-2,#171c2b);color:var(--fg,#e6e9f2);border:1px solid var(--line,#2a3144);border-radius:8px;padding:5px 11px;cursor:pointer;font:inherit}' +
    '.v-rag-btn:hover{border-color:var(--accent,#7aa2ff)}.v-rag-btn:focus-visible{outline:2px solid var(--accent,#7aa2ff)}.v-rag-btn.pri{background:var(--accent,#7aa2ff);color:#0b1020;border-color:transparent;font-weight:600}' +
    '.v-rag-st{border:1px solid var(--line,#2a3144);border-radius:12px;padding:8px 10px;background:var(--bg-2,#171c2b);opacity:.4;transition:opacity .4s,border-color .4s}' +
    '.v-rag-st.on{opacity:1}.v-rag-st.now{border-color:var(--accent,#7aa2ff)}' +
    '.v-rag-st h4{margin:0 0 6px;font-size:13px;color:var(--accent,#7aa2ff)}' +
    '.v-rag-chip{display:inline-block;margin:2px;padding:1px 7px;border-radius:10px;background:var(--line,#2a3144);font-size:12px}' +
    '.v-rag-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px}' +
    '.v-rag-card{border:1px solid var(--line,#2a3144);border-radius:8px;padding:6px 8px;font-size:12px;color:var(--muted,#8b93a7)}' +
    '.v-rag-card.top{border-color:var(--good,#5fd39a);color:var(--fg,#e6e9f2)}.v-rag-card b{color:var(--fg,#e6e9f2)}' +
    '.v-rag-bar{height:6px;border-radius:3px;background:var(--line,#2a3144);margin:4px 0;overflow:hidden}.v-rag-bar i{display:block;height:100%;background:var(--accent,#7aa2ff)}' +
    '.v-rag-card.top .v-rag-bar i{background:var(--good,#5fd39a)}' +
    '.v-rag-pr{font:12px/1.5 ui-monospace,Menlo,monospace;white-space:pre-wrap;color:var(--muted,#8b93a7)}' +
    '.v-rag-note{font-size:13px;color:var(--muted,#8b93a7)}.v-rag-note b{color:var(--fg,#e6e9f2)}' +
    '.v-rag-toy{font-size:12px;color:var(--muted,#8b93a7);border-left:3px solid var(--accent2,#c792ea);padding-left:8px}';

  AI.viz['rag'] = {
    title: "Look it up, then answer",
    caption: "Change the question and watch which documents get retrieved and pasted into the prompt.",
    height: 700,
    mount: function (el, ctx) {
      var st = document.createElement('style'); st.textContent = CSS; el.appendChild(st);
      var root = document.createElement('div'); root.className = 'v-rag-root'; el.appendChild(root);
      var presets = ['When was the Eiffel Tower built?', 'How do plants make sugar from sunlight?', 'Who created Python?', 'How far away is the Moon?'];
      root.innerHTML =
        '<div class="v-rag-row"><label for="v-rag-q">Question</label><input id="v-rag-q" class="v-rag-q" type="text" value="' + esc(presets[0]) + '" maxlength="120"><button class="v-rag-btn pri v-rag-run">Run pipeline</button><button class="v-rag-btn v-rag-reset">Reset</button></div>' +
        '<div class="v-rag-row">' + presets.map(function (p, i) { return '<button class="v-rag-btn v-rag-pre" data-i="' + i + '">' + esc(p) + '</button>'; }).join('') + '<label>Docs to use <input class="v-rag-k" type="range" min="1" max="3" value="2"> <b class="v-rag-kv">2</b></label></div>' +
        '<div class="v-rag-st" data-s="0"><h4>1. Question &rarr; embed (turn words into weighted numbers)</h4><div class="v-rag-s0"></div></div>' +
        '<div class="v-rag-st" data-s="1"><h4>2. Search the document store (similarity = cosine of TF-IDF vectors)</h4><div class="v-rag-s1 v-rag-cards"></div></div>' +
        '<div class="v-rag-st" data-s="2"><h4>3. Stuff the top documents into the prompt</h4><div class="v-rag-s2 v-rag-pr"></div></div>' +
        '<div class="v-rag-st" data-s="3"><h4>4. The model answers using that context</h4><div class="v-rag-s3"></div></div>' +
        '<div class="v-rag-note"><b>What you\'re seeing:</b> the question is turned into a word-weight vector, compared with every card in a tiny library, and the best matches are pasted above the question as context. Rare shared words count more (that is the IDF part). Try your own question, or ask about something not in the library.</div>' +
        '<div class="v-rag-toy">Toy version. Real RAG systems use learned embeddings that match meaning, not just shared words, plus vector databases with millions of chunks. The "answer" here is the best-matching sentence copied from the retrieved text; a real language model would write its own reply.</div>';
      var q = function (s) { return root.querySelector(s); }, timers = [], reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      function clear() { timers.forEach(clearTimeout); timers = []; }

      function compute() {
        var qs = q('.v-rag-q').value, qt = toks(qs), qv = vec(qt), k = +q('.v-rag-k').value;
        var sc = DOCS.map(function (d, i) { return { i: i, s: cos(qv, DV[i]) }; }).sort(function (a, b) { return b.s - a.s; });
        var top = sc.filter(function (r, j) { return j < k && r.s > 0.05; });
        return { qs: qs, qt: qt, qv: qv, sc: sc, top: top };
      }
      function fill(r) {
        var keys = Object.keys(r.qv).sort(function (a, b) { return r.qv[b] - r.qv[a]; });
        q('.v-rag-s0').innerHTML = keys.length ? keys.map(function (w) { return '<span class="v-rag-chip">' + esc(w) + ' <b>' + r.qv[w].toFixed(1) + '</b></span>'; }).join('') : '<span class="v-rag-note">No usable words yet. Type a question.</span>';
        var maxs = Math.max(0.0001, r.sc[0].s), topIds = r.top.map(function (t) { return t.i; });
        q('.v-rag-s1').innerHTML = r.sc.map(function (x) { return '<div class="v-rag-card' + (topIds.indexOf(x.i) >= 0 ? ' top' : '') + '"><b>' + esc(DOCS[x.i].t) + '</b> &nbsp;score ' + x.s.toFixed(2) + '<div class="v-rag-bar"><i style="width:' + Math.round(x.s / maxs * (x.s > 0 ? 100 : 0)) + '%"></i></div>' + esc(DOCS[x.i].x.slice(0, 70)) + '...</div>'; }).join('');
        var ctxs = r.top.map(function (t, j) { return '[Doc ' + (j + 1) + ': ' + DOCS[t.i].t + '] ' + DOCS[t.i].x; }).join('\n');
        q('.v-rag-s2').textContent = 'Use ONLY the context below to answer.\n\nContext:\n' + (ctxs || '(nothing relevant found)') + '\n\nQuestion: ' + r.qs + '\nAnswer:';
        var ans;
        if (!r.top.length) ans = '<b>I could not find anything about that in my documents.</b> (A good RAG system says so instead of guessing.)';
        else {
          var best = null, bs = -1;
          r.top.forEach(function (t, j) { DOCS[t.i].x.split(/(?<=\.)\s+/).forEach(function (sen) { var sv = vec(toks(sen)), s = cos(r.qv, sv); if (s > bs) { bs = s; best = [sen, j + 1]; } }); });
          ans = '<b>' + esc(best[0]) + '</b> <span class="v-rag-note">(from Doc ' + best[1] + ')</span>';
        }
        q('.v-rag-s3').innerHTML = ans;
      }
      function run(animate) {
        clear(); var r = compute(), sts = root.querySelectorAll('.v-rag-st'); fill(r);
        sts.forEach(function (s) { s.classList.remove('on', 'now'); });
        sts.forEach(function (s, i) {
          var go = function () { s.classList.add('on'); sts.forEach(function (o) { o.classList.remove('now'); }); s.classList.add('now'); if (i === 3) timers.push(setTimeout(function () { s.classList.remove('now'); }, 900)); };
          if (!animate || reduce) go(); else timers.push(setTimeout(go, i * 900));
        });
      }
      var debounce;
      q('.v-rag-q').addEventListener('input', function () { clearTimeout(debounce); debounce = setTimeout(function () { run(false); }, 250); });
      q('.v-rag-q').addEventListener('keydown', function (e) { if (e.key === 'Enter') run(true); });
      q('.v-rag-run').addEventListener('click', function () { run(true); });
      q('.v-rag-k').addEventListener('input', function () { q('.v-rag-kv').textContent = this.value; run(false); });
      root.querySelectorAll('.v-rag-pre').forEach(function (b) { b.addEventListener('click', function () { q('.v-rag-q').value = presets[+b.getAttribute('data-i')]; run(true); }); });
      q('.v-rag-reset').addEventListener('click', function () { q('.v-rag-q').value = presets[0]; q('.v-rag-k').value = 2; q('.v-rag-kv').textContent = '2'; run(true); });
      run(!reduce);
      return { destroy: function () { clear(); clearTimeout(debounce); } };
    }
  };
})();
