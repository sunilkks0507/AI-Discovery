(globalThis.AI = globalThis.AI || {}); AI.viz = AI.viz || {};
AI.viz['markov-text'] = {
  title: "A baby language model",
  caption: "Count which word follows which, then pick the next word by those odds. Raise the order to remember more words and watch it turn from nonsense into plagiarism.",
  height: 700,
  mount(el, ctx) {
    const P = 'v-mkv-';
    const TEXTS = {
      'The sea': "The old sailor walked to the sea every morning. The sea was calm and the sky was clear. The sailor looked at the sea and the sea looked back at the sailor. Every morning the boat waited by the shore, and every morning the sailor checked the ropes. The wind was cold and the water was dark. The sailor loved the sea but the sea did not love the sailor. One morning the sky was grey and the wind was strong. The sailor pushed the boat into the water and the boat rode the waves. The sea was loud and the sky was wide. The sailor sang an old song and the wind carried the song across the water.",
      'Soup recipe': "To make soup, first chop the onions and the carrots. Heat a pot and add the onions. Stir the onions until the onions are soft. Add the carrots and add the water. Let the soup simmer for twenty minutes. Taste the soup and add some salt. If the soup is too thin, let the soup simmer for ten more minutes. If the soup is too salty, add more water. Serve the soup hot with bread. Good soup needs time, and good bread needs time too.",
      'Rocket launch': "The rocket stood on the launch pad in the early light. Engineers checked the rocket and the engineers checked the radio. The countdown began and the crowd grew quiet. When the countdown reached zero the rocket rose into the sky. The rocket climbed through the clouds and the clouds fell away. Soon the sky turned black and the stars appeared. The crew looked at the Earth and the Earth looked small and blue. The crew was quiet because the view was beautiful. After many days the crew turned the rocket toward home.",
      'My own text': ''
    };
    let src = 'The sea', order = 1, model = null, out = [], ctxw = [], cands = [], pickIdx = -1, timer = null, deadEnds = 0;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const st = document.createElement('style');
    st.textContent = `
.${P}root{font:14px/1.4 system-ui,sans-serif;color:var(--fg);display:flex;flex-direction:column;gap:10px}
.${P}row{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center}
.${P}root button,.${P}root select{background:var(--bg-2,rgba(128,128,128,.12));color:var(--fg);border:1px solid var(--line,rgba(128,128,128,.35));border-radius:8px;padding:5px 11px;font:inherit;cursor:pointer}
.${P}root button:hover,.${P}root select:hover{border-color:var(--accent)}
.${P}root button:focus-visible,.${P}root select:focus-visible,.${P}root input:focus-visible,.${P}root textarea:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.${P}root textarea{width:100%;box-sizing:border-box;min-height:70px;background:var(--bg-2,rgba(128,128,128,.12));color:var(--fg);border:1px solid var(--line,rgba(128,128,128,.35));border-radius:8px;padding:8px;font:13px system-ui,sans-serif;resize:vertical}
.${P}root input[type=range]{accent-color:var(--accent)}
.${P}tag{font-size:12px;color:var(--accent2);border:1px dashed var(--accent2);border-radius:6px;padding:3px 8px}
.${P}out{border:1px solid var(--line,rgba(128,128,128,.3));background:var(--bg-2,rgba(128,128,128,.08));border-radius:10px;padding:12px;min-height:80px;font:17px/1.55 Georgia,serif}
.${P}out .ctx{color:var(--accent);border-bottom:2px solid var(--accent)}
.${P}out .new{background:var(--accent);color:var(--bg,#000);border-radius:4px;padding:0 3px}
.${P}panel{border:1px solid var(--line,rgba(128,128,128,.3));border-radius:10px;padding:10px 12px}
.${P}panel h4{margin:0 0 6px;font-size:13px;text-transform:uppercase;letter-spacing:.03em;color:var(--muted);font-weight:600}
.${P}cand{display:grid;grid-template-columns:120px 1fr 90px;gap:8px;align-items:center;font-size:13px;padding:1px 4px;border-radius:5px}
.${P}cand.pick{background:color-mix(in srgb,var(--accent) 22%,transparent);outline:1px solid var(--accent)}
.${P}cand .n{font-family:ui-monospace,monospace;text-align:right}
.${P}cand .t{height:12px;background:var(--bg-2,rgba(128,128,128,.12));border-radius:3px}
.${P}cand .t i{display:block;height:100%;background:var(--accent);border-radius:3px}
.${P}cand .v{font-family:ui-monospace,monospace;color:var(--muted);white-space:nowrap}
.${P}stats{font-size:13px;color:var(--muted)}.${P}stats b{color:var(--fg)}
.${P}see{font-size:13px;color:var(--muted);border-left:3px solid var(--accent);padding:2px 10px}
.${P}see b{color:var(--fg)}`;
    el.appendChild(st);
    const root = document.createElement('div'); root.className = P + 'root'; el.appendChild(root);
    root.innerHTML = `
<div class="${P}row"><span class="${P}tag">Toy model: a word-level n-gram chain with no neural network, learning only from the short text below</span></div>
<div class="${P}row"><label>Source <select class="${P}ssel" aria-label="Source text"></select></label>
 <label for="${P}ord">Order (words remembered): <b class="${P}ov"></b></label><input id="${P}ord" class="${P}ord" type="range" min="1" max="3" step="1" value="1">
 <button class="${P}reset">Reset</button></div>
<textarea class="${P}ta" aria-label="Your own text" placeholder="Paste or type some text here (at least ~40 words works best)" hidden></textarea>
<div class="${P}stats"></div>
<div class="${P}out" aria-live="polite"></div>
<div class="${P}row"><button class="${P}step">Pick next word</button><button class="${P}auto">▶ Auto</button><button class="${P}ten">+25 words</button><button class="${P}new">New start</button></div>
<div class="${P}panel"><h4>Odds for the next word, given the last <span class="${P}on"></span> word(s) <span class="${P}ctxl" style="color:var(--accent);text-transform:none"></span></h4><div class="${P}cands"></div></div>
<div class="${P}see"><b>What you're seeing:</b> <span class="${P}msg"></span></div>`;
    const $ = s => root.querySelector('.' + P + s);
    const ssel = $('ssel'), ta = $('ta'), outEl = $('out'), cEl = $('cands'), msg = $('msg'), stats = $('stats');
    Object.keys(TEXTS).forEach(n => ssel.add(new Option(n)));
    function words() { const t = src === 'My own text' ? ta.value : TEXTS[src]; return (t.match(/\S+/g) || []); }
    function build() {
      const w = words(), m = new Map();
      for (let i = 0; i + order < w.length; i++) {
        const k = w.slice(i, i + order).join(' '); if (!m.has(k)) m.set(k, new Map());
        const nx = w[i + order]; m.get(k).set(nx, (m.get(nx) || 0) + 0); const mm = m.get(k); mm.set(nx, (mm.get(nx) || 0) + 1);
      }
      const starts = []; for (let i = 0; i + order < w.length; i++) if (/^[A-Z]/.test(w[i]) && (i === 0 || /[.!?]$/.test(w[i - 1]))) starts.push(i);
      model = { w, m, starts: starts.length ? starts : (w.length > order ? [0] : []) };
    }
    function start() {
      clearInterval(timer); timer = null; $('auto').textContent = '▶ Auto';
      out = []; pickIdx = -1; deadEnds = 0;
      if (!model.starts.length) { ctxw = []; cands = []; return; }
      const i = model.starts[Math.floor(Math.random() * model.starts.length)];
      out = model.w.slice(i, i + order); ctxw = out.slice();
      setCands();
    }
    function setCands() {
      const mm = model.m.get(ctxw.join(' ')); cands = [];
      if (mm) { const tot = [...mm.values()].reduce((a, b) => a + b, 0); cands = [...mm].map(([w, c]) => ({ w, c, p: c / tot })).sort((a, b) => b.c - a.c); }
    }
    function step() {
      if (!cands.length) { if (!model.starts.length) return; deadEnds++; const i = model.starts[Math.floor(Math.random() * model.starts.length)]; out.push('⏎'); out.push(...model.w.slice(i, i + order)); ctxw = out.slice(-order); setCands(); pickIdx = -1; render(true); return; }
      let r = Math.random(), a = 0; pickIdx = cands.length - 1;
      for (let i = 0; i < cands.length; i++) { a += cands[i].p; if (r < a) { pickIdx = i; break; } }
      const chosen = cands[pickIdx].w; const shown = cands, idx = pickIdx;
      out.push(chosen); ctxw = out.slice(-order); render(true, shown, idx); setCands();
      if (out.length > 260) out = out.slice(-200);
    }
    function render(grew, prevC, prevIdx) {
      $('ov').textContent = order; $('on').textContent = order;
      const brs = [...model.m.values()].map(x => x.size), n = brs.length || 1;
      const det = brs.filter(b => b === 1).length;
      stats.innerHTML = `<b>${model.w.length}</b> words read · <b>${n}</b> distinct contexts · <b>${(brs.reduce((a, b) => a + b, 0) / n).toFixed(2)}</b> average choices per context · <b>${Math.round(det / n * 100)}%</b> of contexts have only one possible next word`;
      const ctxN = Math.min(order, out.length), last = out.length - ctxN;
      outEl.innerHTML = out.length ? out.map((w, i) => `<span class="${grew && i === out.length - 1 ? 'new' : i >= last ? 'ctx' : ''}">${w.replace(/</g, '&lt;')}</span>`).join(' ') : '<span style="color:var(--muted)">Need more source text.</span>';
      $('ctxl').textContent = '“' + ctxw.join(' ') + '”';
      const showC = prevC || cands, hi = prevC ? prevIdx : -1;
      cEl.innerHTML = showC.length ? showC.slice(0, 10).map((c, i) => `<div class="${P}cand ${i === hi ? 'pick' : ''}"><span class="n">${c.w.replace(/</g, '&lt;')}</span><span class="t"><i style="width:${c.p * 100}%"></i></span><span class="v">${c.c}× · ${(c.p * 100).toFixed(0)}%</span></div>`).join('') + (showC.length > 10 ? `<div style="color:var(--muted);font-size:12px">…and ${showC.length - 10} more</div>` : '') : '<div style="color:var(--muted)">Dead end: this context only appeared at the very end of the text. The next pick restarts at a new sentence.</div>';
      if (prevC) cEl.insertAdjacentHTML('afterbegin', '<div style="font-size:12px;color:var(--muted);margin-bottom:3px">(odds used for the word just added)</div>');
      const lim = order === 1 ? 'Order 1 only remembers the last word, so sentences wander and lose the thread.' : order === 2 ? 'Order 2 stays locally sensible but still drifts off-topic.' : 'Order 3 often has only one choice, so it mostly copies the source word for word.';
      msg.textContent = `the underlined words are the context; the highlighted word was just drawn using the counts in the table. ${lim} Real language models replace this lookup table with a neural network that can generalise to contexts it never saw, and look at thousands of words.`;
    }
    function rebuild() { build(); start(); render(); }
    ssel.onchange = () => { src = ssel.value; ta.hidden = src !== 'My own text'; if (!ta.hidden && !ta.value) ta.value = 'the quick brown fox jumps over the lazy dog and the lazy dog watches the quick brown fox run over the hill while the quick brown fox laughs at the lazy dog and the dog sleeps.'; rebuild(); };
    ta.oninput = rebuild;
    $('ord').oninput = e => { order = +e.target.value; rebuild(); };
    $('step').onclick = step;
    $('ten').onclick = () => { for (let i = 0; i < 25; i++) step(); };
    $('new').onclick = () => { start(); render(); };
    $('auto').onclick = () => {
      if (timer) { clearInterval(timer); timer = null; $('auto').textContent = '▶ Auto'; return; }
      $('auto').textContent = '❚❚ Pause'; timer = setInterval(step, reduce ? 900 : 450);
    };
    $('reset').onclick = () => { src = 'The sea'; order = 1; ssel.value = src; $('ord').value = 1; ta.hidden = true; rebuild(); };
    rebuild();
    return { destroy() { clearInterval(timer); root.remove(); st.remove(); } };
  }
};
