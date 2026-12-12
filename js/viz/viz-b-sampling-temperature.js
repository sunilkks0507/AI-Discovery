(globalThis.AI = globalThis.AI || {}); AI.viz = AI.viz || {};
AI.viz['sampling-temperature'] = {
  title: "Turning the temperature dial",
  caption: "A language model scores every possible next word. Temperature, top-k and top-p reshape those scores before one word is drawn at random.",
  height: 640,
  mount(el, ctx) {
    const P = 'v-samp-';
    const PROMPTS = [
      { p: 'The cat sat on the', t: [['mat', 3.0], ['floor', 2.4], ['couch', 2.3], ['sofa', 1.9], ['chair', 1.6], ['bed', 1.5], ['roof', 1.0], ['windowsill', 0.9], ['table', 0.8], ['lap', 0.7], ['moon', -0.4], ['banana', -2.0]] },
      { p: 'The capital of France is', t: [['Paris', 7.0], ['a', 2.6], ['the', 2.4], ['located', 1.8], ['Lyon', 1.6], ['known', 1.4], ['not', 1.0], ['beautiful', 0.8], ['Berlin', 0.2], ['cheese', -1.5]] },
      { p: 'Once upon a', t: [['time', 7.5], ['midnight', 2.2], ['hill', 1.6], ['dream', 1.5], ['journey', 1.2], ['mattress', 0.6], ['day', 1.0], ['spreadsheet', -1.0]] }
    ];
    let pi = 0, T = 1, K = 99, TP = 1, counts = {}, total = 0, recent = [], last = null;
    const st = document.createElement('style');
    st.textContent = `
.${P}root{font:14px/1.4 system-ui,sans-serif;color:var(--fg);display:flex;flex-direction:column;gap:10px}
.${P}row{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center}
.${P}root button,.${P}root select{background:var(--bg-2,rgba(128,128,128,.12));color:var(--fg);border:1px solid var(--line,rgba(128,128,128,.35));border-radius:8px;padding:5px 11px;font:inherit;cursor:pointer}
.${P}root button:hover,.${P}root select:hover{border-color:var(--accent)}
.${P}root button:focus-visible,.${P}root select:focus-visible,.${P}root input:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.${P}tag{font-size:12px;color:var(--accent2);border:1px dashed var(--accent2);border-radius:6px;padding:3px 8px}
.${P}sl{display:flex;flex-direction:column;gap:2px;min-width:170px;flex:1}
.${P}sl label{color:var(--muted);font-size:13px}.${P}sl b{color:var(--fg)}
.${P}sl input{accent-color:var(--accent);width:100%}
.${P}prompt{font:600 18px Georgia,serif}
.${P}prompt span{color:var(--accent);border-bottom:2px dotted var(--accent)}
.${P}bars{display:flex;flex-direction:column;gap:3px}
.${P}b{display:grid;grid-template-columns:100px 1fr 96px;gap:8px;align-items:center;font-size:13px}
.${P}b .n{text-align:right;font-family:ui-monospace,monospace}
.${P}b.off .n{color:var(--muted);text-decoration:line-through}
.${P}track{position:relative;height:18px;background:var(--bg-2,rgba(128,128,128,.1));border-radius:4px;overflow:hidden}
.${P}ghost,.${P}fill,.${P}emp{position:absolute;left:0}
.${P}ghost{top:0;height:100%;background:var(--muted);opacity:.28}
.${P}fill{top:0;height:100%;background:var(--accent);border-radius:0 4px 4px 0;transition:width .25s}
.${P}emp{bottom:0;height:5px;background:var(--accent2)}
.${P}b .v{white-space:nowrap;font-family:ui-monospace,monospace;color:var(--muted)}
.${P}hist{font-size:12px;color:var(--muted)}
.${P}hist i{display:inline-block;width:10px;height:5px;vertical-align:middle;margin:0 3px 0 8px}
.${P}rec{display:flex;flex-wrap:wrap;gap:4px;min-height:24px}
.${P}rec span{background:var(--bg-2,rgba(128,128,128,.14));border:1px solid var(--line,rgba(128,128,128,.3));border-radius:12px;padding:1px 9px;font-size:13px}
.${P}rec span.last{border-color:var(--accent);color:var(--accent)}
.${P}see{font-size:13px;color:var(--muted);border-left:3px solid var(--accent);padding:2px 10px}
.${P}see b{color:var(--fg)}`;
    el.appendChild(st);
    const root = document.createElement('div'); root.className = P + 'root'; el.appendChild(root);
    root.innerHTML = `
<div class="${P}row"><span class="${P}tag">Illustrative scores: invented numbers for a made-up model, not real model output</span></div>
<div class="${P}row"><label>Prompt <select class="${P}psel" aria-label="Prompt"></select></label><span class="${P}prompt"></span></div>
<div class="${P}row">
 <div class="${P}sl"><label for="${P}t">Temperature: <b class="${P}tv"></b></label><input id="${P}t" class="${P}t" type="range" min="0.05" max="2.5" step="0.05"></div>
 <div class="${P}sl"><label for="${P}k">Top-k (keep best k words): <b class="${P}kv"></b></label><input id="${P}k" class="${P}k" type="range" min="1" max="12" step="1"></div>
 <div class="${P}sl"><label for="${P}p">Top-p (keep smallest set summing to p): <b class="${P}pv"></b></label><input id="${P}p" class="${P}p" type="range" min="0.05" max="1" step="0.05"></div>
</div>
<div class="${P}bars" role="list"></div>
<div class="${P}hist"><i style="background:var(--muted);opacity:.4"></i>before top-k/top-p<i style="background:var(--accent)"></i>probability used for sampling<i style="background:var(--accent2)"></i>share of your samples</div>
<div class="${P}row"><button class="${P}s1">Sample 1</button><button class="${P}s100">Sample 1000</button><button class="${P}clr">Clear samples</button><button class="${P}reset">Reset</button><span class="${P}ent" style="color:var(--muted)"></span></div>
<div class="${P}rec" aria-live="polite"></div>
<div class="${P}see"><b>What you're seeing:</b> <span class="${P}msg"></span></div>`;
    const $ = s => root.querySelector('.' + P + s);
    const psel = $('psel'), bars = $('bars'), msg = $('msg'), rec = $('rec');
    PROMPTS.forEach((x, i) => psel.add(new Option(x.p + ' …', i)));
    function compute() {
      const toks = PROMPTS[pi].t.map(([w, l]) => ({ w, l })).sort((a, b) => b.l - a.l);
      const m = toks[0].l / T; let z = 0;
      toks.forEach(t => { t.e = Math.exp(t.l / T - m); z += t.e; });
      toks.forEach(t => t.p0 = t.e / z);
      let cum = 0; toks.forEach((t, i) => {
        t.keep = i < K && (cum < TP - 1e-9 || i === 0); cum += t.p0;
      });
      const zk = toks.reduce((s, t) => s + (t.keep ? t.p0 : 0), 0);
      toks.forEach(t => t.p = t.keep ? t.p0 / zk : 0);
      return toks;
    }
    let toks;
    function render() {
      toks = compute();
      $('prompt').innerHTML = PROMPTS[pi].p + ' <span>' + (last || '___') + '</span>';
      $('tv').textContent = T.toFixed(2) + (T < 0.3 ? ' (nearly deterministic)' : T > 1.5 ? ' (adventurous)' : T === 1 ? ' (as scored)' : '');
      const n = toks.length; $('k').max = n; if (K > n) K = n;
      $('kv').textContent = K >= n ? 'off' : K; $('pv').textContent = TP >= 1 ? 'off' : TP.toFixed(2);
      $('t').value = T; $('k').value = K; $('p').value = TP;
      const mx = Math.max(...toks.map(t => t.p0), 0.01);
      bars.innerHTML = toks.map(t => {
        const e = total ? (counts[t.w] || 0) / total : 0;
        return `<div class="${P}b ${t.keep ? '' : 'off'}" role="listitem"><span class="n">${t.w}</span><div class="${P}track"><div class="${P}ghost" style="width:${t.p0 / mx * 100}%"></div><div class="${P}fill" style="width:${t.p / mx * 100}%"></div>${total ? `<div class="${P}emp" style="width:${e / mx * 100}%"></div>` : ''}</div><span class="v">${(t.p * 100).toFixed(1)}%${total ? ` · ${(e * 100).toFixed(0)}%` : ''}</span></div>`;
      }).join('');
      const H = -toks.reduce((s, t) => s + (t.p > 0 ? t.p * Math.log2(t.p) : 0), 0);
      $('ent').textContent = `entropy ${H.toFixed(2)} bits · ${toks.filter(t => t.keep).length} candidate${toks.filter(t => t.keep).length > 1 ? 's' : ''}` + (total ? ` · ${total} samples` : '');
      rec.innerHTML = recent.map((w, i) => `<span class="${i === recent.length - 1 ? 'last' : ''}">${w}</span>`).join('');
      msg.textContent = `bars show the chance of each next word. Low temperature sharpens the peak (almost always "${toks[0].w}"); high temperature flattens it so odd words appear. Top-k and top-p cross out the unlikely tail (grey ghost bars), then the rest is renormalised. Draw samples to see real frequencies (orange) match the bars.`;
    }
    function draw1() { let r = Math.random(), acc = 0; for (const t of toks) { acc += t.p; if (r < acc && t.p > 0) return t.w; } return toks.find(t => t.keep).w; }
    function sample(n) {
      for (let i = 0; i < n; i++) { const w = draw1(); counts[w] = (counts[w] || 0) + 1; total++; last = w; if (n === 1 || i > n - 11) recent.push(w); }
      recent = recent.slice(-12); render();
    }
    function clear() { counts = {}; total = 0; recent = []; last = null; }
    psel.onchange = () => { pi = +psel.value; clear(); render(); };
    $('t').oninput = e => { T = +e.target.value; clear(); render(); };
    $('k').oninput = e => { K = +e.target.value; clear(); render(); };
    $('p').oninput = e => { TP = +e.target.value; clear(); render(); };
    $('s1').onclick = () => sample(1);
    $('s100').onclick = () => sample(1000);
    $('clr').onclick = () => { clear(); render(); };
    $('reset').onclick = () => { pi = 0; psel.value = 0; T = 1; K = 99; TP = 1; clear(); render(); };
    render();
    return { destroy() { root.remove(); st.remove(); } };
  }
};
