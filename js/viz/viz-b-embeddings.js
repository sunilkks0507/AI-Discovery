(globalThis.AI = globalThis.AI || {}); AI.viz = AI.viz || {};
AI.viz['embeddings'] = {
  title: "A map of meaning",
  caption: "Words with similar meanings sit close together. Hover or click a word to see its neighbours, then try word arithmetic like king − man + woman.",
  height: 700,
  mount(el, ctx) {
    const P = 'v-emb-';
    const G = {
      animals: [210, [['cat', .10, .14], ['dog', .17, .20], ['horse', .07, .27], ['lion', .20, .09], ['tiger', .27, .13], ['fish', .05, .08], ['bird', .22, .29], ['mouse', .13, .32]]],
      people: [280, [['man', .60, .32], ['woman', .60, .46], ['king', .78, .32], ['queen', .78, .46], ['prince', .90, .32], ['princess', .90, .46], ['boy', .60, .17], ['girl', .60, .08]]],
      places: [150, [['France', .30, .60], ['Italy', .30, .70], ['Japan', .30, .80], ['Germany', .30, .90], ['Paris', .46, .60], ['Rome', .46, .70], ['Tokyo', .46, .80], ['Berlin', .46, .90]]],
      food: [30, [['apple', .07, .58], ['banana', .14, .53], ['bread', .08, .69], ['cheese', .19, .64], ['pizza', .15, .76], ['rice', .06, .82], ['soup', .20, .87], ['cake', .12, .93]]],
      verbs: [330, [['run', .37, .10], ['walk', .44, .16], ['jump', .36, .22], ['think', .50, .10], ['sleep', .40, .33], ['eat', .47, .28], ['drink', .53, .34]]],
      feelings: [50, [['happy', .62, .60], ['joyful', .70, .58], ['calm', .78, .64], ['sad', .62, .70], ['angry', .72, .72], ['afraid', .82, .72]]],
      vehicles: [100, [['car', .60, .84], ['bus', .68, .80], ['train', .76, .86], ['plane', .80, .76], ['boat', .70, .94], ['bike', .58, .94]]],
      tech: [180, [['laptop', .90, .56], ['computer', .95, .62], ['phone', .94, .72], ['software', .88, .86], ['robot', .93, .80], ['AI', .87, .66], ['algorithm', .97, .91], ['data', .97, .98]]]
    };
    // fix a few overlaps by small nudges
    const pts = [];
    Object.keys(G).forEach(g => G[g][1].forEach(([w, x, y]) => pts.push({ w, x, y, g, hue: G[g][0] })));
    const byW = {}; pts.forEach((p, i) => { p.i = i; byW[p.w] = p; });
    const ANA = [['king', 'man', 'woman'], ['Paris', 'France', 'Italy'], ['Tokyo', 'Japan', 'Germany'], ['prince', 'man', 'woman'], ['cat', 'dog', 'horse']];
    let hover = null, pin = null, ana = ANA[0], showAna = true;
    const st = document.createElement('style');
    st.textContent = `
.${P}root{font:14px/1.4 system-ui,sans-serif;color:var(--fg);display:flex;flex-direction:column;gap:10px}
.${P}row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.${P}root button,.${P}root select{background:var(--bg-2,rgba(128,128,128,.12));color:var(--fg);border:1px solid var(--line,rgba(128,128,128,.35));border-radius:8px;padding:5px 11px;font:inherit;cursor:pointer}
.${P}root button:hover,.${P}root select:hover{border-color:var(--accent)}
.${P}root button:focus-visible,.${P}root select:focus-visible,.${P}root canvas:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.${P}tag{font-size:12px;color:var(--accent2);border:1px dashed var(--accent2);border-radius:6px;padding:3px 8px}
.${P}root canvas{width:100%;border:1px solid var(--line,rgba(128,128,128,.35));border-radius:10px;background:var(--bg-2,rgba(128,128,128,.07));touch-action:manipulation;cursor:pointer}
.${P}info{font:13px ui-monospace,monospace;color:var(--muted);min-height:36px}
.${P}info b{color:var(--accent)}
.${P}see{font-size:13px;color:var(--muted);border-left:3px solid var(--accent);padding:2px 10px}
.${P}see b{color:var(--fg)}`;
    el.appendChild(st);
    const root = document.createElement('div'); root.className = P + 'root'; el.appendChild(root);
    root.innerHTML = `
<div class="${P}row"><span class="${P}tag">Hand-built illustration: coordinates are invented, not from a trained model. Real embeddings have hundreds of dimensions.</span></div>
<canvas class="${P}cv" tabindex="0" role="img" aria-label="2D map of 60 words grouped by meaning. Use arrow keys to move between words."></canvas>
<div class="${P}info" aria-live="polite"></div>
<div class="${P}row"><b>Word arithmetic:</b>
 <select class="${P}sa" aria-label="Word A"></select> − <select class="${P}sb" aria-label="Word B"></select> + <select class="${P}sc" aria-label="Word C"></select>
 <select class="${P}pre" aria-label="Analogy presets"></select><label><input type="checkbox" class="${P}tog" checked> show</label><button class="${P}reset">Reset</button></div>
<div class="${P}see"><b>What you're seeing:</b> <span class="${P}msg"></span></div>`;
    const $ = s => root.querySelector('.' + P + s);
    const cv = $('cv'), info = $('info'), sa = $('sa'), sb = $('sb'), sc = $('sc'), pre = $('pre'), msg = $('msg');
    const names = pts.map(p => p.w).sort((a, b) => a.localeCompare(b));
    [sa, sb, sc].forEach(s => names.forEach(n => s.add(new Option(n))));
    ANA.forEach((a, i) => pre.add(new Option(`${a[0]} − ${a[1]} + ${a[2]}`, i)));
    const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
    const near = (p, k, excl) => pts.filter(q => q !== p && !(excl && excl.includes(q))).map(q => ({ q, d: dist(p, q) })).sort((a, b) => a.d - b.d).slice(0, k);
    function V(n, f) { return getComputedStyle(el).getPropertyValue(n).trim() || f; }
    let W = 700, H = 440, d = 1;
    function size() {
      W = Math.max(300, el.clientWidth - 2); H = Math.round(Math.max(360, Math.min(520, W * .6))); d = devicePixelRatio || 1;
      cv.style.height = H + 'px'; cv.width = W * d; cv.height = H * d;
    }
    const X = p => 24 + p.x * (W - 48), Y = p => 22 + p.y * (H - 44);
    function arrow(g, x1, y1, x2, y2, col, w, dash) {
      g.strokeStyle = col; g.fillStyle = col; g.lineWidth = w; g.setLineDash(dash || []);
      g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.setLineDash([]);
      const a = Math.atan2(y2 - y1, x2 - x1), s = 9;
      g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - s * Math.cos(a - .4), y2 - s * Math.sin(a - .4)); g.lineTo(x2 - s * Math.cos(a + .4), y2 - s * Math.sin(a + .4)); g.closePath(); g.fill();
    }
    function draw() {
      const g = cv.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H);
      const fg = V('--fg', '#ddd'), acc = V('--accent', '#5ad'), acc2 = V('--accent2', '#f96'), mut = V('--muted', '#999');
      const focus = pin || hover, nb = focus ? near(focus, 5) : [], nbs = new Set(nb.map(n => n.q));
      g.font = '12px system-ui,sans-serif'; g.textBaseline = 'middle';
      if (focus) { g.strokeStyle = acc; g.lineWidth = 1; g.globalAlpha = .5; nb.forEach(n => { g.beginPath(); g.moveTo(X(focus), Y(focus)); g.lineTo(X(n.q), Y(n.q)); g.stroke(); }); g.globalAlpha = 1; }
      pts.forEach(p => {
        const on = p === focus, isN = nbs.has(p), dim = focus && !on && !isN;
        g.globalAlpha = dim ? .35 : 1;
        g.fillStyle = `hsl(${p.hue} 65% 60%)`; g.beginPath(); g.arc(X(p), Y(p), on ? 7 : 4.5, 0, 7); g.fill();
        g.fillStyle = on ? acc : fg; g.font = (on || isN ? '600 ' : '') + '12px system-ui,sans-serif';
        g.textAlign = X(p) > W - 70 ? 'right' : 'left'; g.fillText(p.w, X(p) + (g.textAlign === 'left' ? 8 : -8), Y(p));
      });
      g.globalAlpha = 1;
      if (showAna) {
        const [A, B, C] = ana.map(n => byW[n]);
        const rx = A.x - B.x + C.x, ry = A.y - B.y + C.y, R = { x: rx, y: ry };
        const best = near(R, 1, [A, B, C])[0];
        // vector B->C, copied at A->result
        arrow(g, X(B), Y(B), X(C), Y(C), acc2, 2, [5, 4]);
        arrow(g, X(A), Y(A), X({ x: rx }), Y({ y: ry }), acc, 2.5);
        g.strokeStyle = acc; g.lineWidth = 2; g.beginPath(); g.arc(X({ x: rx }), Y({ y: ry }), 11, 0, 7); g.stroke();
        [A, B, C].forEach(p => { g.strokeStyle = acc2; g.lineWidth = 2; g.beginPath(); g.arc(X(p), Y(p), 9, 0, 7); g.stroke(); });
      }
    }
    function analogyText() {
      const [A, B, C] = ana.map(n => byW[n]), rx = A.x - B.x + C.x, ry = A.y - B.y + C.y;
      const best = near({ x: rx, y: ry }, 1, [A, B, C])[0];
      return { rx, ry, best, text: `${A.w} (${A.x.toFixed(2)}, ${A.y.toFixed(2)}) − ${B.w} (${B.x.toFixed(2)}, ${B.y.toFixed(2)}) + ${C.w} (${C.x.toFixed(2)}, ${C.y.toFixed(2)}) = (${rx.toFixed(2)}, ${ry.toFixed(2)}) → nearest word: <b>${best.q.w}</b> (distance ${best.d.toFixed(2)})` };
    }
    function update() {
      draw();
      const f = pin || hover, a = analogyText();
      let h = '';
      if (f) h += `<b>${f.w}</b> (${f.g}) nearest: ` + near(f, 5).map(n => `${n.q.w} ${n.d.toFixed(2)}`).join(', ') + '<br>';
      else h += 'Hover or click a word to see its 5 nearest neighbours.<br>';
      info.innerHTML = h + (showAna ? a.text : '');
      msg.textContent = `each dot is a word placed so that similar meanings are close. Colours are topic groups. The solid arrow copies the shift "${ana[1]} → ${ana[2]}" (dashed) onto "${ana[0]}"; where it lands is the nearest word. Direction in the space can encode ideas like gender or capital-of.`;
    }
    function pick(e) {
      const b = cv.getBoundingClientRect(), mx = e.clientX - b.left, my = e.clientY - b.top;
      let best = null, bd = 22; pts.forEach(p => { const dd = Math.hypot(X(p) - mx, Y(p) - my); if (dd < bd) { bd = dd; best = p; } }); return best;
    }
    cv.addEventListener('pointermove', e => { const p = pick(e); if (p !== hover) { hover = p; update(); } });
    cv.addEventListener('pointerleave', () => { hover = null; update(); });
    cv.addEventListener('click', e => { const p = pick(e); pin = p === pin ? null : p; update(); });
    cv.addEventListener('keydown', e => {
      const dir = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!dir) return;
      e.preventDefault(); const f = pin || hover || pts[0];
      const c = pts.filter(q => q !== f && (q.x - f.x) * dir[0] + (q.y - f.y) * dir[1] > 0.005).sort((a, b) => dist(f, a) - dist(f, b))[0];
      pin = c || f; update();
    });
    function setAna(a) { ana = a; sa.value = a[0]; sb.value = a[1]; sc.value = a[2]; update(); }
    [sa, sb, sc].forEach(s => s.onchange = () => setAna([sa.value, sb.value, sc.value]));
    pre.onchange = () => setAna(ANA[+pre.value]);
    $('tog').onchange = e => { showAna = e.target.checked; update(); };
    $('reset').onclick = () => { hover = pin = null; showAna = true; $('tog').checked = true; pre.value = 0; setAna(ANA[0]); };
    size(); setAna(ANA[0]);
    const ro = new ResizeObserver(() => { size(); update(); }); ro.observe(el);
    return { destroy() { ro.disconnect(); root.remove(); st.remove(); } };
  }
};
