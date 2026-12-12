(globalThis.AI = globalThis.AI || {}); AI.viz = AI.viz || {};
AI.viz['attention'] = {
  title: "Which words does a word look at?",
  caption: "Click a word to see where it 'pays attention'. Below, step through the actual query-key-softmax-value arithmetic on a tiny made-up example.",
  height: 800,
  mount(el, ctx) {
    const P = 'v-attn-';
    // Each sentence: tokens + hand-designed logits {from: [[to, logit], ...]}. Softmax turns them into weights.
    const SENT = [
      { name: 'Pronoun: tired', t: ['The', 'animal', "didn't", 'cross', 'the', 'street', 'because', 'it', 'was', 'too', 'tired'],
        L: { 7: [[1, 4], [5, 1.4], [10, 1.2], [8, 0.8]], 10: [[1, 2.6], [7, 1.8], [9, 1.8], [8, 1.3]], 1: [[0, 2], [3, 1.2], [2, 1.2]], 3: [[1, 2.2], [5, 2.2], [2, 1.6]], 5: [[4, 2.4], [3, 1.8]], 2: [[1, 2], [3, 1.6]], 6: [[3, 1.4], [7, 1.4], [10, 0.8]], 8: [[7, 2.2], [9, 1.4]], 9: [[10, 2], [8, 1.2]] },
        note: '"it" mostly looks back at "animal": animals get tired, streets do not.' },
      { name: 'Pronoun: wide', t: ['The', 'animal', "didn't", 'cross', 'the', 'street', 'because', 'it', 'was', 'too', 'wide'],
        L: { 7: [[5, 4], [1, 1.4], [10, 1.2], [8, 0.8]], 10: [[5, 2.6], [7, 1.8], [9, 1.8], [8, 1.3]], 1: [[0, 2], [3, 1.2], [2, 1.2]], 3: [[1, 2.2], [5, 2.2], [2, 1.6]], 5: [[4, 2.4], [3, 1.8], [10, 1.2]], 2: [[1, 2], [3, 1.6]], 6: [[3, 1.4], [7, 1.4], [10, 0.8]], 8: [[7, 2.2], [9, 1.4]], 9: [[10, 2], [8, 1.2]] },
        note: 'Change one word ("tired" to "wide") and "it" now points at "street" instead.' },
      { name: 'Word sense: bank', t: ['The', 'bank', 'by', 'the', 'river', 'was', 'muddy'],
        L: { 1: [[4, 3.4], [2, 1.6], [6, 1.6], [0, 1.2]], 6: [[1, 2.6], [4, 2.2], [5, 1.6]], 4: [[3, 2.2], [2, 2], [1, 1.8]], 2: [[1, 1.8], [4, 1.8]], 5: [[1, 2], [6, 1.4]], 0: [[1, 1.6]], 3: [[4, 1.6]] },
        note: '"bank" borrows meaning from "river" and "muddy": a riverbank, not a money bank.' },
      { name: 'Reference: glass', t: ['She', 'poured', 'water', 'into', 'the', 'glass', 'until', 'it', 'was', 'full'],
        L: { 7: [[5, 3.6], [2, 2], [9, 1.2]], 9: [[5, 2.4], [7, 1.8], [8, 1.6], [2, 1.2]], 1: [[0, 2.4], [2, 2.4]], 2: [[1, 2.4], [5, 1.2]], 5: [[4, 2.2], [3, 1.8], [2, 1.2]], 3: [[1, 1.4], [5, 1.4]], 6: [[1, 1.2], [7, 1.2]], 8: [[7, 2.2], [9, 1.2]] },
        note: '"it" points at the glass (the thing that gets full), with a smaller nod to "water".' },
      { name: 'Simple: cat', t: ['The', 'cat', 'sat', 'on', 'the', 'mat'],
        L: { 2: [[1, 3.2], [3, 1.6], [5, 1.2]], 5: [[4, 2.6], [3, 2.2], [2, 1.4]], 1: [[0, 2.6], [2, 1.6]], 3: [[2, 2.2], [5, 1.8]], 4: [[5, 2], [3, 1.2]], 0: [[1, 2]] },
        note: 'The verb "sat" attends to its subject "cat"; "mat" attends to "on" and "the".' }
    ];
    // Toy QKV numbers (made up). d_k = 2.
    const TOY = [
      { w: 'The', q: [0.2, 0.1], k: [0.1, 0.3], v: [0.1, 0.0] },
      { w: 'cat', q: [0.5, 1.0], k: [1.2, 0.4], v: [1.0, 0.2] },
      { w: 'drank', q: [1.5, 0.5], k: [0.3, 0.9], v: [0.2, 1.0] },
      { w: 'milk', q: [0.3, 1.2], k: [1.0, 1.3], v: [0.9, 0.8] }
    ];
    let si = 0, sel = 7, tq = 2, ts = 0;
    const st = document.createElement('style');
    st.textContent = `
.${P}root{font:14px/1.4 system-ui,sans-serif;color:var(--fg);display:flex;flex-direction:column;gap:12px}
.${P}row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.${P}root button,.${P}root select{background:var(--bg-2,rgba(128,128,128,.12));color:var(--fg);border:1px solid var(--line,rgba(128,128,128,.35));border-radius:8px;padding:5px 11px;font:inherit;cursor:pointer}
.${P}root button:hover,.${P}root select:hover{border-color:var(--accent)}
.${P}root button:focus-visible,.${P}root select:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.${P}root button.on{background:var(--accent);color:var(--bg,#000);border-color:var(--accent);font-weight:600}
.${P}tag{font-size:12px;color:var(--accent2);border:1px dashed var(--accent2);border-radius:6px;padding:3px 8px;display:inline-block}
.${P}stage{position:relative;padding-top:92px}
.${P}svg{position:absolute;left:0;top:0;width:100%;height:92px;overflow:visible;pointer-events:none}
.${P}words{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
.${P}w{font-size:15px;padding:6px 10px}
.${P}hm{border-collapse:separate;border-spacing:2px;font-size:11px;margin:0 auto}
.${P}hm th{font-weight:500;color:var(--muted);padding:0 2px}
.${P}hm th.col{writing-mode:vertical-rl;transform:rotate(180deg);height:62px;text-align:left}
.${P}hm th.row{text-align:right;padding-right:6px;cursor:pointer}
.${P}hm th.sel{color:var(--accent);font-weight:700}
.${P}hm td{width:30px;height:24px;text-align:center;border-radius:4px;cursor:pointer;color:var(--fg);font-size:10px}
.${P}hm td.sel{outline:1.5px solid var(--accent)}
.${P}box{background:var(--bg-2,rgba(128,128,128,.1));border:1px solid var(--line,rgba(128,128,128,.3));border-radius:10px;padding:10px 12px}
.${P}box h4{margin:0 0 6px;font-size:13px;letter-spacing:.03em;text-transform:uppercase;color:var(--muted)}
.${P}tbl{border-collapse:collapse;font:12px ui-monospace,monospace;width:100%}
.${P}tbl td,.${P}tbl th{padding:3px 8px;text-align:left;border-bottom:1px solid var(--line,rgba(128,128,128,.25))}
.${P}tbl tr.me td{color:var(--accent);font-weight:700}
.${P}bar{display:inline-block;height:9px;background:var(--accent);border-radius:3px;vertical-align:middle}
.${P}see{font-size:13px;color:var(--muted);border-left:3px solid var(--accent);padding:2px 10px}
.${P}see b{color:var(--fg)}`;
    el.appendChild(st);
    const root = document.createElement('div'); root.className = P + 'root'; el.appendChild(root);
    root.innerHTML = `
<div class="${P}row"><span class="${P}tag">Illustrative simulation: weights are hand-designed, not output of a real model</span></div>
<div class="${P}row"><label>Sentence <select class="${P}ssel" aria-label="Example sentence"></select></label><button class="${P}reset">Reset</button></div>
<div class="${P}stage"><svg class="${P}svg" aria-hidden="true"></svg><div class="${P}words" role="group" aria-label="Words: click one to see its attention"></div></div>
<div class="${P}see"><b>What you're seeing:</b> <span class="${P}msg"></span></div>
<div class="${P}box"><h4>Attention heatmap (row = the word looking, column = the word looked at; each row sums to 1)</h4><div style="overflow-x:auto"><table class="${P}hm"></table></div></div>
<div class="${P}box"><h4>Under the hood: one attention step, toy numbers</h4>
 <div class="${P}row" style="margin-bottom:6px"><span class="${P}tag">Made-up 2-number vectors, real arithmetic</span><span>Query word:</span><span class="${P}qbtns"></span></div>
 <div class="${P}row" style="margin-bottom:6px"><button class="${P}sb">◀ Back</button><button class="${P}sn">Next step ▶</button><span class="${P}sl" style="color:var(--muted)"></span></div>
 <div class="${P}tbox"></div></div>`;
    const $ = s => root.querySelector('.' + P + s);
    const ssel = $('ssel'), words = $('words'), svg = $('svg'), hm = $('hm'), msg = $('msg'), tbox = $('tbox'), qb = $('qbtns');
    SENT.forEach((s, i) => ssel.add(new Option(s.name, i)));
    function weights(s) {
      const n = s.t.length;
      return s.t.map((_, i) => {
        const lg = new Array(n).fill(0);
        lg[i] = 1.0; if (i > 0) lg[i - 1] += 0.5; if (i < n - 1) lg[i + 1] += 0.3;
        (s.L[i] || []).forEach(([j, v]) => lg[j] += v);
        const m = Math.max(...lg), e = lg.map(x => Math.exp(x - m)), z = e.reduce((a, b) => a + b, 0);
        return e.map(x => x / z);
      });
    }
    let W;
    function V(n, f) { return getComputedStyle(el).getPropertyValue(n).trim() || f; }
    function draw() {
      const s = SENT[si], n = s.t.length;
      words.innerHTML = '';
      s.t.forEach((w, i) => {
        const b = document.createElement('button'); b.className = P + 'w' + (i === sel ? ' on' : ''); b.textContent = w;
        b.setAttribute('aria-pressed', i === sel); b.onclick = () => { sel = i; draw(); };
        words.appendChild(b);
      });
      // heatmap
      let h = '<tr><th></th>' + s.t.map((w, j) => `<th class="col">${w}</th>`).join('') + '</tr>';
      const acc = V('--accent', '#5ad1c0');
      W.forEach((row, i) => {
        h += `<tr><th class="row ${i === sel ? 'sel' : ''}" data-i="${i}">${s.t[i]}</th>` + row.map((x, j) =>
          `<td data-i="${i}" class="${i === sel ? 'sel' : ''}" style="background:color-mix(in srgb, ${acc} ${Math.round(x * 100)}%, transparent)" title="${s.t[i]} → ${s.t[j]}: ${x.toFixed(2)}">${x >= 0.1 ? x.toFixed(2).slice(1) : ''}</td>`).join('') + '</tr>';
      });
      hm.innerHTML = h;
      hm.querySelectorAll('[data-i]').forEach(c => c.onclick = () => { sel = +c.dataset.i; draw(); });
      msg.textContent = s.note + ` Selected: "${s.t[sel]}". Arc thickness = weight.`;
      requestAnimationFrame(arcs);
    }
    function arcs() {
      const bs = words.children, sb = svg.getBoundingClientRect(), n = bs.length;
      if (!n || !sb.width) return;
      const ctr = [...bs].map(b => { const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2 - sb.left, y: r.top - sb.top }; });
      const w = W[sel], acc = V('--accent', '#5ad1c0'), a2 = V('--accent2', '#ff9a62');
      let out = '';
      for (let j = 0; j < n; j++) {
        if (j === sel) continue;
        const p = w[j]; if (p < 0.03) continue;
        const a = ctr[sel], b = ctr[j], y0 = Math.max(a.y, b.y) + 0, dx = Math.abs(b.x - a.x), lift = Math.min(86, 18 + dx * 0.28);
        out += `<path d="M${a.x},${a.y - 2} C${a.x},${a.y - lift} ${b.x},${b.y - lift} ${b.x},${b.y - 2}" fill="none" stroke="${acc}" stroke-width="${(1 + p * 9).toFixed(1)}" stroke-linecap="round" opacity="${(0.25 + p * 0.75).toFixed(2)}"/>`;
        if (p > 0.08) out += `<text x="${(a.x + b.x) / 2}" y="${Math.max(10, a.y - lift * 0.75 - 4)}" text-anchor="middle" font-size="11" fill="${a2}">${p.toFixed(2)}</text>`;
      }
      svg.innerHTML = out;
    }
    // toy steps
    const dot = (a, b) => a[0] * b[0] + a[1] * b[1], f2 = x => x.toFixed(2);
    function toy() {
      qb.innerHTML = '';
      TOY.forEach((t, i) => { const b = document.createElement('button'); b.textContent = t.w; b.className = i === tq ? 'on' : ''; b.onclick = () => { tq = i; toy(); }; qb.appendChild(b); });
      const q = TOY[tq].q, sc = TOY.map(t => dot(q, t.k)), sd = sc.map(x => x / Math.SQRT2);
      const m = Math.max(...sd), e = sd.map(x => Math.exp(x - m)), z = e.reduce((a, b) => a + b, 0), a = e.map(x => x / z);
      const out = [0, 1].map(d => TOY.reduce((s, t, i) => s + a[i] * t.v[d], 0));
      const L = ['1. Each word makes a query (q), key (k) and value (v) vector', '2. Dot product: how well does q match each key?', '3. Scale by √2 (d_k = 2), then softmax into weights summing to 1', '4. Blend the value vectors using those weights'];
      $('sl').textContent = L[ts];
      let h = `<table class="${P}tbl"><tr><th>word</th><th>key k</th>`;
      if (ts >= 1) h += '<th>q · k</th>'; if (ts >= 2) h += '<th>÷√2</th><th>softmax weight</th>'; if (ts >= 3) h += '<th>weight × v</th>';
      h += '</tr>';
      TOY.forEach((t, i) => {
        h += `<tr class="${i === tq ? 'me' : ''}"><td>${t.w}</td><td>(${t.k[0]}, ${t.k[1]})</td>`;
        if (ts >= 1) h += `<td>${f2(sc[i])}</td>`;
        if (ts >= 2) h += `<td>${f2(sd[i])}</td><td>${f2(a[i])} <span class="${P}bar" style="width:${Math.round(a[i] * 90)}px"></span></td>`;
        if (ts >= 3) h += `<td>(${f2(a[i] * t.v[0])}, ${f2(a[i] * t.v[1])}) from v=(${t.v[0]}, ${t.v[1]})</td>`;
        h += '</tr>';
      });
      h += '</table>';
      h += `<div style="margin-top:8px;font:13px ui-monospace,monospace">query q for "${TOY[tq].w}" = (${q[0]}, ${q[1]})` + (ts >= 3 ? `<br><b style="color:var(--accent)">output for "${TOY[tq].w}" = Σ weight × v = (${f2(out[0])}, ${f2(out[1])})</b>` : '') + '</div>';
      tbox.innerHTML = h;
    }
    ssel.onchange = () => { si = +ssel.value; sel = Math.min(sel, SENT[si].t.length - 1); const s = SENT[si]; sel = s.t.indexOf('it') >= 0 ? s.t.indexOf('it') : s.t.indexOf('bank') >= 0 ? s.t.indexOf('bank') : 2; W = weights(s); draw(); };
    $('sn').onclick = () => { ts = Math.min(3, ts + 1); toy(); };
    $('sb').onclick = () => { ts = Math.max(0, ts - 1); toy(); };
    $('reset').onclick = () => { si = 0; sel = 7; tq = 2; ts = 0; ssel.value = 0; W = weights(SENT[0]); draw(); toy(); };
    W = weights(SENT[0]); draw(); toy();
    const ro = new ResizeObserver(() => arcs()); ro.observe(el);
    return { destroy() { ro.disconnect(); root.remove(); st.remove(); } };
  }
};
