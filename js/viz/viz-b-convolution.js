(globalThis.AI = globalThis.AI || {}); AI.viz = AI.viz || {};
AI.viz['convolution'] = {
  title: "Slide a tiny filter over a picture",
  caption: "Hover any pixel, or press Step/Play, to watch a 3×3 kernel multiply-and-add its way across the image and build a feature map.",
  height: 520,
  mount(el, ctx) {
    const P = 'v-conv-';
    const N = 10, M = N - 2;
    const PRESETS = {
      'Smiley': ["...####...", "..#....#..", ".#......#.", "#..#..#..#", "#........#", "#.#....#.#", "#.#....#.#", ".#..##..#.", "..#....#..", "...####..."],
      'Letter A': ["....##....", "...####...", "..##..##..", "..##..##..", ".##....##.", ".########.", ".########.", "##......##", "##......##", "##......##"],
      'Box & bar': ["..........", ".######...", ".######..#", ".######..#", ".######..#", ".######..#", ".######..#", "..........", "####......", "####......"],
      'Soft ramp': ["....++++##", "...++++###", "..++++####", "..+++#####", ".++++#####", ".++++#####", "..+++#####", "...++++###", "....++++##", ".....+++##"]
    };
    const KERNELS = {
      'Edge detect': [[-1, -1, -1], [-1, 8, -1], [-1, -1, -1]],
      'Blur': [[1 / 9, 1 / 9, 1 / 9], [1 / 9, 1 / 9, 1 / 9], [1 / 9, 1 / 9, 1 / 9]],
      'Sharpen': [[0, -1, 0], [-1, 5, -1], [0, -1, 0]],
      'Vertical edges': [[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]],
      'Horizontal edges': [[-1, -2, -1], [0, 0, 0], [1, 2, 1]],
      'Custom': [[0, 0, 0], [0, 1, 0], [0, 0, 0]]
    };
    let img = [], kern = [], pos = 0, rev = 0, hov = null, timer = null, draw = false, kname = 'Edge detect', pname = 'Smiley';
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

    const st = document.createElement('style');
    st.textContent = `
.${P}root{font:14px/1.4 system-ui,sans-serif;color:var(--fg);display:flex;flex-direction:column;gap:10px}
.${P}row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.${P}root button,.${P}root select{background:var(--bg-2,rgba(128,128,128,.12));color:var(--fg);border:1px solid var(--line,rgba(128,128,128,.35));border-radius:8px;padding:5px 11px;font:inherit;cursor:pointer}
.${P}root button:hover,.${P}root select:hover{border-color:var(--accent)}
.${P}root button:focus-visible,.${P}root select:focus-visible,.${P}root input:focus-visible,.${P}root canvas:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.${P}root button.on{background:var(--accent);color:var(--bg,#000);border-color:var(--accent)}
.${P}panels{display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start;justify-content:center}
.${P}col{display:flex;flex-direction:column;align-items:center;gap:4px}
.${P}col b{font-size:12px;color:var(--muted);font-weight:600;letter-spacing:.04em;text-transform:uppercase}
.${P}root canvas{border-radius:6px;border:1px solid var(--line,rgba(128,128,128,.35));touch-action:none;cursor:crosshair}
.${P}k{display:grid;grid-template-columns:repeat(3,58px);gap:4px}
.${P}k input{width:58px;box-sizing:border-box;text-align:center;background:var(--bg-2,rgba(128,128,128,.12));color:var(--fg);border:1px solid var(--line,rgba(128,128,128,.35));border-radius:6px;padding:6px 2px;font:13px ui-monospace,monospace}
.${P}calc{display:grid;grid-template-columns:repeat(3,auto);gap:3px 8px;font:12px ui-monospace,monospace;color:var(--muted)}
.${P}calc span{padding:2px 5px;border-radius:4px;background:var(--bg-2,rgba(128,128,128,.1));text-align:center;white-space:nowrap}
.${P}sum{font:600 14px ui-monospace,monospace;color:var(--fg);margin-top:4px}
.${P}see{font-size:13px;color:var(--muted);border-left:3px solid var(--accent);padding:2px 10px}
.${P}see b{color:var(--fg)}
.${P}root label{display:inline-flex;align-items:center;gap:5px;color:var(--muted)}`;
    el.appendChild(st);
    const root = document.createElement('div'); root.className = P + 'root'; el.appendChild(root);
    root.innerHTML = `
<div class="${P}row">
 <label>Image <select class="${P}psel" aria-label="Image preset"></select></label>
 <label>Kernel <select class="${P}ksel" aria-label="Kernel preset"></select></label>
 <label><input type="checkbox" class="${P}draw"> Draw (click pixels)</label>
</div>
<div class="${P}row">
 <button class="${P}prev" aria-label="Previous position">◀ Back</button>
 <button class="${P}step" aria-label="Next position">Step ▶</button>
 <button class="${P}play">▶ Play</button>
 <button class="${P}all">Show all</button>
 <button class="${P}reset">Reset</button>
</div>
<div class="${P}panels">
 <div class="${P}col"><b>Input image</b><canvas class="${P}cin" tabindex="0" aria-label="Input image pixel grid"></canvas></div>
 <div class="${P}col"><b>Kernel (editable)</b><div class="${P}k"></div><div class="${P}calc" aria-live="polite"></div><div class="${P}sum"></div></div>
 <div class="${P}col"><b>Output feature map</b><canvas class="${P}cout" tabindex="0" aria-label="Output feature map"></canvas></div>
</div>
<div class="${P}see"><b>What you're seeing:</b> <span class="${P}msg"></span></div>`;
    const $ = s => root.querySelector('.' + P + s);
    const cin = $('cin'), cout = $('cout'), kbox = $('k'), calc = $('calc'), sumEl = $('sum'), msg = $('msg');
    const psel = $('psel'), ksel = $('ksel');
    Object.keys(PRESETS).forEach(n => psel.add(new Option(n)));
    Object.keys(KERNELS).forEach(n => ksel.add(new Option(n)));
    const kin = [];
    for (let i = 0; i < 9; i++) {
      const inp = document.createElement('input'); inp.type = 'number'; inp.step = 'any';
      inp.setAttribute('aria-label', `Kernel row ${Math.floor(i / 3) + 1} column ${i % 3 + 1}`);
      inp.addEventListener('input', () => {
        const v = parseFloat(inp.value); kern[Math.floor(i / 3)][i % 3] = isNaN(v) ? 0 : v;
        kname = 'Custom'; ksel.value = 'Custom'; draw_(); info();
      });
      kbox.appendChild(inp); kin.push(inp);
    }
    function fmt(v) { return Math.abs(v) < 1e-9 ? '0' : (Math.round(v * 100) / 100).toString(); }
    function setKernel(n) {
      kname = n; ksel.value = n;
      kern = KERNELS[n].map(r => r.slice());
      kin.forEach((inp, i) => inp.value = fmt(kern[Math.floor(i / 3)][i % 3]));
    }
    function setImage(n) {
      pname = n; psel.value = n;
      img = PRESETS[n].map(r => [...r].map(c => c === '#' ? 1 : c === '+' ? 0.5 : 0));
    }
    function conv(r, c) {
      let s = 0;
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) s += img[r + i][c + j] * kern[i][j];
      return s;
    }
    function outAll() { const o = []; for (let r = 0; r < M; r++) { o.push([]); for (let c = 0; c < M; c++) o[r].push(conv(r, c)); } return o; }
    function V(n, f) { return getComputedStyle(el).getPropertyValue(n).trim() || f; }
    function size(cv, cells) {
      const w = el.clientWidth || 600;
      const cell = Math.max(14, Math.min(34, Math.floor((w - 60) / (cells * 2 + 8))));
      const px = cell * cells, d = devicePixelRatio || 1;
      cv.style.width = px + 'px'; cv.style.height = px + 'px';
      if (cv.width !== px * d) { cv.width = px * d; cv.height = px * d; }
      return { cell, d };
    }
    function cur() { return hov != null ? hov : pos; }
    function draw_() {
      const fg = V('--fg', '#ddd'), acc = V('--accent', '#6cf'), acc2 = V('--accent2', '#f96'), line = V('--line', '#444');
      const o = outAll();
      let mx = 0.001; o.forEach(r => r.forEach(v => mx = Math.max(mx, Math.abs(v))));
      // input
      let { cell, d } = size(cin, N);
      let g = cin.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, cell * N, cell * N);
      g.font = `${Math.floor(cell * .36)}px ui-monospace,monospace`; g.textAlign = 'center'; g.textBaseline = 'middle';
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const v = img[r][c], L = Math.round(v * 235 + 12);
        g.fillStyle = `rgb(${L},${L},${L})`; g.fillRect(c * cell, r * cell, cell, cell);
        g.strokeStyle = line; g.globalAlpha = .4; g.strokeRect(c * cell + .5, r * cell + .5, cell, cell); g.globalAlpha = 1;
        if (cell >= 22) { g.fillStyle = v > .55 ? '#111' : '#bbb'; g.fillText(v === 0 ? '0' : v === 1 ? '1' : '.5', c * cell + cell / 2, r * cell + cell / 2); }
      }
      const p = cur(), pr = Math.floor(p / M), pc = p % M;
      g.strokeStyle = acc; g.lineWidth = 3; g.strokeRect(pc * cell + 1.5, pr * cell + 1.5, cell * 3 - 3, cell * 3 - 3); g.lineWidth = 1;
      // output
      ({ cell, d } = size(cout, M));
      g = cout.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, cell * M, cell * M);
      g.font = `${Math.floor(cell * .32)}px ui-monospace,monospace`; g.textAlign = 'center'; g.textBaseline = 'middle';
      for (let r = 0; r < M; r++) for (let c = 0; c < M; c++) {
        const idx = r * M + c, shown = idx < rev;
        const x = c * cell, y = r * cell;
        g.fillStyle = V('--bg-2', '#222'); g.fillRect(x, y, cell, cell);
        if (shown) {
          const v = o[r][c], a = Math.min(1, Math.abs(v) / mx);
          g.globalAlpha = .15 + .85 * a; g.fillStyle = v >= 0 ? acc : acc2; g.fillRect(x, y, cell, cell); g.globalAlpha = 1;
          if (cell >= 24) { g.fillStyle = fg; g.fillText(fmt(v), x + cell / 2, y + cell / 2); }
        }
        g.strokeStyle = line; g.globalAlpha = .4; g.strokeRect(x + .5, y + .5, cell, cell); g.globalAlpha = 1;
      }
      g.strokeStyle = fg; g.lineWidth = 2.5; g.strokeRect(pc * cell + 1.5, pr * cell + 1.5, cell - 3, cell - 3); g.lineWidth = 1;
    }
    function info() {
      const p = cur(), r = Math.floor(p / M), c = p % M;
      let h = '', s = 0;
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
        const a = img[r + i][c + j], k = kern[i][j]; s += a * k;
        h += `<span>${fmt(a)} × ${fmt(k)}</span>`;
      }
      calc.innerHTML = h;
      sumEl.textContent = `Σ = ${fmt(s)}  → output[${r},${c}]`;
      msg.textContent = `the 3×3 window at row ${r}, column ${c} (outlined) is multiplied cell-by-cell with the kernel and summed. Teal cells are positive responses, orange negative. "${kname}" ${kname === 'Edge detect' || kname.includes('edges') ? 'lights up where brightness changes' : kname === 'Blur' ? 'averages neighbours, smoothing the image' : kname === 'Sharpen' ? 'boosts each pixel against its neighbours' : 'uses your numbers'}. A CNN learns such kernels itself.`;
    }
    function refresh() { draw_(); info(); }
    function stop() { clearInterval(timer); timer = null; $('play').textContent = '▶ Play'; }
    function go(n) { pos = (n + M * M) % (M * M); rev = Math.max(rev, pos + 1); hov = null; refresh(); }
    function play() {
      if (timer) { stop(); return; }
      if (pos >= M * M - 1) { pos = 0; rev = 0; }
      $('play').textContent = '❚❚ Pause';
      timer = setInterval(() => { if (pos >= M * M - 1) { stop(); return; } go(pos + 1); }, 160);
    }
    function cellAt(cv, e, cells) {
      const b = cv.getBoundingClientRect(), cs = b.width / cells;
      return { r: Math.max(0, Math.min(cells - 1, Math.floor((e.clientY - b.top) / cs))), c: Math.max(0, Math.min(cells - 1, Math.floor((e.clientX - b.left) / cs))) };
    }
    cin.addEventListener('pointermove', e => {
      const { r, c } = cellAt(cin, e, N);
      if (draw) { if (e.buttons) paint(r, c, e); return; }
      hov = Math.min(M - 1, Math.max(0, r - 1)) * M + Math.min(M - 1, Math.max(0, c - 1)); rev = Math.max(rev, hov + 1); refresh();
    });
    function paint(r, c) { const t = drawVal; if (img[r][c] !== t) { img[r][c] = t; refresh(); } }
    let drawVal = 1;
    cin.addEventListener('pointerdown', e => {
      if (!draw) return;
      const { r, c } = cellAt(cin, e, N); drawVal = img[r][c] > 0 ? 0 : 1; paint(r, c);
    });
    cin.addEventListener('pointerleave', () => { hov = null; refresh(); });
    cout.addEventListener('pointermove', e => {
      const { r, c } = cellAt(cout, e, M); hov = r * M + c; rev = Math.max(rev, hov + 1); refresh();
    });
    cout.addEventListener('pointerleave', () => { hov = null; refresh(); });
    [cin, cout].forEach(cv => cv.addEventListener('keydown', e => {
      const k = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: M, ArrowUp: -M }[e.key];
      if (k) { e.preventDefault(); go(pos + k); }
    }));
    $('step').onclick = () => { stop(); go(pos + 1); };
    $('prev').onclick = () => { stop(); go(pos - 1); };
    $('play').onclick = play;
    $('all').onclick = () => { stop(); rev = M * M; refresh(); };
    $('draw').onchange = e => { draw = e.target.checked; cin.style.cursor = draw ? 'pointer' : 'crosshair'; };
    psel.onchange = () => { setImage(psel.value); refresh(); };
    ksel.onchange = () => { setKernel(ksel.value); refresh(); };
    function reset() { stop(); setImage('Smiley'); setKernel('Edge detect'); pos = 0; rev = 1; hov = null; draw = false; $('draw').checked = false; refresh(); }
    $('reset').onclick = reset;
    reset();
    if (!reduce) { /* gentle intro: reveal a few cells */ rev = 1; }
    const ro = new ResizeObserver(refresh); ro.observe(el);
    return { destroy() { stop(); ro.disconnect(); root.remove(); st.remove(); } };
  }
};
