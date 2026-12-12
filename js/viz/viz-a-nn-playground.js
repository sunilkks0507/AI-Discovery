(globalThis.AI = globalThis.AI || {}); AI.viz = AI.viz || {};
(function () {
'use strict';
var H = {};
H.reduced = function () { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); };
H.mk = function (p, tag, cls, html) {
  var e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  if (p) p.appendChild(e);
  return e;
};
H.clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
H.fmt = function (v, d) { return (Math.abs(v) < 0.005 && d > 0 ? 0 : v).toFixed(d == null ? 2 : d); };
H.rng = function (seed) { // mulberry32
  var a = seed >>> 0;
  return function () { a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
};
H.gauss = function (r) { var u = 0, v = 0; while (!u) u = r(); while (!v) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
var tmp = null;
H.rgb = function (c) { // any CSS color -> [r,g,b]
  if (!tmp) { tmp = document.createElement('canvas'); tmp.width = tmp.height = 1; }
  var g = tmp.getContext('2d', { willReadFrequently: true });
  g.clearRect(0, 0, 1, 1); g.fillStyle = '#000'; g.fillStyle = c; g.fillRect(0, 0, 1, 1);
  var d = g.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2]];
};
H.CSS = [
'§root{position:relative;font:14px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--fg,#e8ecf8);background:var(--bg-2,#151a2b);border:1px solid var(--line,#2a3150);border-radius:14px;padding:14px;width:100%;box-sizing:border-box;overflow:hidden}',
'§root *{box-sizing:border-box}',
'§bar{display:flex;flex-wrap:wrap;gap:8px 10px;align-items:center;margin:0 0 10px}',
'§bar .sp{flex:1 1 auto}',
'§grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px 22px;margin:12px 0 4px}',
'§lbl{display:flex;flex-direction:column;gap:3px;font-size:12px;color:var(--muted,#9aa3c2);min-width:0}',
'§lbl .t{display:flex;justify-content:space-between;gap:8px}',
'§lbl b{color:var(--fg,#e8ecf8);font-weight:600;font-variant-numeric:tabular-nums}',
'§lbl input[type=range]{width:100%;margin:0;accent-color:var(--accent,#7c9cff);height:22px}',
'§btn,§sel{font:inherit;font-size:13px;color:var(--fg,#e8ecf8);background:transparent;border:1px solid var(--line,#2a3150);border-radius:999px;padding:6px 14px;cursor:pointer;line-height:1.2;transition:border-color .15s,background .15s}',
'§sel{border-radius:10px;padding:6px 10px;background:var(--bg,#0d1020)}',
'§btn:hover,§sel:hover{border-color:var(--accent,#7c9cff)}',
'§btn:focus-visible,§sel:focus-visible,§lbl input:focus-visible,§cell:focus-visible{outline:2px solid var(--accent,#7c9cff);outline-offset:2px}',
'§btn[aria-pressed=true]{background:var(--accent,#7c9cff);color:var(--bg,#0d1020);border-color:var(--accent,#7c9cff);font-weight:600}',
'§btn.sm{padding:2px 9px;font-size:13px}',
'§btn:disabled{opacity:.45;cursor:default}',
'§cv{display:block;width:100%;border-radius:10px;background:var(--bg,#0d1020);border:1px solid var(--line,#2a3150);touch-action:none}',
'§what{margin:12px 0 0;font-size:13px;color:var(--muted,#9aa3c2);border-left:3px solid var(--accent,#7c9cff);padding:2px 0 2px 10px}',
'§what b{color:var(--fg,#e8ecf8);font-weight:600}',
'§read{margin:10px 0 0;font-size:14px;min-height:3em;color:var(--fg,#e8ecf8)}',
'§read em{font-style:normal;color:var(--accent2,#ffb86b);font-weight:600}',
'§tag{display:inline-block;font-size:12px;color:var(--muted,#9aa3c2);margin-right:4px}',
'§dot{border:1px solid rgba(255,255,255,.5);display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:5px;vertical-align:baseline}',
'@media (prefers-reduced-motion:reduce){§root *{transition:none!important;animation:none!important}}'
].join('\n');

H.start = function (el, key, css, ctx) {
  el.innerHTML = '';
  var P = 'v-' + key + '-';
  var st = document.createElement('style');
  st.textContent = (H.CSS + '\n' + (css || '')).replace(/§/g, '.' + P);
  el.appendChild(st);
  var root = H.mk(el, 'div', P + 'root');
  var S = { root: root, P: P, ctx: ctx || {}, cvs: [], raf: 0, dead: false, vis: true, timers: [] };
  var defs = { bg: '#0d1020', fg: '#e8ecf8', muted: '#9aa3c2', accent: '#7c9cff', accent2: '#ffb86b', good: '#5fd3a0', bad: '#ff6b8a', grid: '#232a45', line: '#2a3150' };
  var vars = { bg: '--bg', fg: '--fg', muted: '--muted', accent: '--accent', accent2: '--accent-2', good: '--good', bad: '--bad', grid: '--grid', line: '--line' };
  S.colors = function () {
    var cs = getComputedStyle(root), o = {}, cc = S.ctx.colors || {};
    for (var k in defs) {
      var v = cs.getPropertyValue(vars[k]).trim();
      if (!v && k === 'accent2') v = cs.getPropertyValue('--accent2').trim();
      o[k] = v || cc[k] || defs[k];
    }
    return o;
  };
  S.bar = function (parent) { return H.mk(parent || root, 'div', P + 'bar'); };
  S.btn = function (parent, text, fn, toggle) {
    var b = H.mk(parent, 'button', P + 'btn', text); b.type = 'button';
    if (toggle) b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', function () { fn(b); });
    return b;
  };
  S.slider = function (parent, name, min, max, step, val, fn, fmt) {
    var l = H.mk(parent, 'label', P + 'lbl');
    var t = H.mk(l, 'span', 't'); var n = H.mk(t, 'span', null, name); var b = H.mk(t, 'b');
    var inp = H.mk(l, 'input'); inp.type = 'range'; inp.min = min; inp.max = max; inp.step = step; inp.value = val;
    var o = { wrap: l, input: inp, name: n };
    o.show = function () { b.textContent = fmt ? fmt(+inp.value) : inp.value; };
    o.set = function (v) { inp.value = v; o.show(); };
    o.get = function () { return +inp.value; };
    inp.addEventListener('input', function () { o.show(); fn(+inp.value); });
    o.show(); return o;
  };
  S.select = function (parent, label, opts, val, fn) {
    var s = H.mk(parent, 'select', P + 'sel'); s.setAttribute('aria-label', label);
    opts.forEach(function (o) { var op = H.mk(s, 'option', null, o[1]); op.value = o[0]; });
    s.value = val; s.addEventListener('change', function () { fn(s.value); }); return s;
  };
  S.what = function (text) {
    var d = H.mk(root, 'div', P + 'what'); d.innerHTML = '<b>What you’re seeing:</b> ';
    d.appendChild(document.createTextNode(text)); return d;
  };
  S.cv = function (parent, hf, draw, label) {
    var o = { c: H.mk(parent, 'canvas', P + 'cv'), w: 0, h: 0 };
    if (label) { o.c.setAttribute('role', 'img'); o.c.setAttribute('aria-label', label); }
    o.g = o.c.getContext('2d');
    o.fit = function () {
      var w = o.c.clientWidth || parent.clientWidth || 300; if (w < 40) w = 300;
      var h = Math.round(hf(w)), d = window.devicePixelRatio || 1;
      o.w = w; o.h = h; o.c.style.height = h + 'px';
      o.c.width = Math.round(w * d); o.c.height = Math.round(h * d);
      o.g.setTransform(d, 0, 0, d, 0, 0); o.draw();
    };
    o.draw = function () { if (o.w) draw(o, S.colors()); };
    o.pos = function (e) { var r = o.c.getBoundingClientRect(); return { x: (e.clientX - r.left) * (o.w / r.width), y: (e.clientY - r.top) * (o.h / r.height) }; };
    S.cvs.push(o); o.fit(); return o;
  };
  S.redraw = function () { S.cvs.forEach(function (o) { o.draw(); }); };
  S.run = function (fn) {
    var last = 0;
    function f(t) {
      if (S.dead) return;
      var dt = last ? Math.min(t - last, 100) : 16; last = t;
      if (S.vis) fn(dt, t);
      S.raf = requestAnimationFrame(f);
    }
    S.raf = requestAnimationFrame(f);
  };
  S.later = function (fn, ms) { var id = setTimeout(function () { if (!S.dead) fn(); }, ms); S.timers.push(id); return id; };
  var ro = null, io = null;
  if (window.ResizeObserver) {
    var lw = 0;
    ro = new ResizeObserver(function () {
      var w = root.clientWidth; if (w === lw) return; lw = w;
      S.cvs.forEach(function (o) { o.fit(); }); if (S.onresize) S.onresize();
    });
    ro.observe(root);
  }
  if (window.IntersectionObserver) { io = new IntersectionObserver(function (es) { S.vis = es[es.length - 1].isIntersecting; if (S.vis) S.redraw(); }); io.observe(root); }
  S.destroy = function () {
    S.dead = true; cancelAnimationFrame(S.raf); if (ro) ro.disconnect(); if (io) io.disconnect();
    S.timers.forEach(clearTimeout); if (S.ondestroy) S.ondestroy();
  };
  return S;
};
H.text = function (g, s, x, y, col, size, align, weight) {
  g.fillStyle = col; g.font = (weight || 400) + ' ' + (size || 12) + 'px system-ui,-apple-system,"Segoe UI",sans-serif';
  g.textAlign = align || 'left'; g.textBaseline = 'middle'; g.fillText(s, x, y);
};

var CSS = '§cols{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:12px;align-items:start}@media (max-width:640px){§cols{grid-template-columns:1fr}}§chips{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;font-size:12px;color:var(--muted,#9aa3c2)}§chip{display:inline-flex;align-items:center;gap:4px;border:1px solid var(--line,#2a3150);border-radius:999px;padding:2px 6px}§chip b{color:var(--fg,#e8ecf8);min-width:1.2em;text-align:center}§stats{font-size:13px;color:var(--muted,#9aa3c2);margin-top:6px;font-variant-numeric:tabular-nums}§stats b{color:var(--fg,#e8ecf8)}';
AI.viz['nn-playground'] = {
  title: 'A tiny neural network, training live',
  caption: 'Pick a pattern, shape the network, and press play: the coloured background is what the network believes, learned in real time in your browser.',
  height: 620,
  mount: function (el, ctx) {
    var S = H.start(el, 'nn-playground', CSS, ctx);
    var dsName = 'circle', noise = 0.08, hid = [4, 4], act = 'tanh', lr = 0.03, playing = false;
    var train = [], test = [], net = null, hist = [], steps = 0, frame = 0, heat = null;
    var bar = S.bar(), dsb = {};
    [['circle', 'Circle'], ['xor', 'XOR'], ['spiral', 'Spiral'], ['gaussian', 'Gaussian']].forEach(function (d) {
      dsb[d[0]] = S.btn(bar, d[1], function () { dsName = d[0]; if (d[0] === 'spiral' && hid.length < 3) hid = [8, 6, 4]; newData(); }, true);
    });
    H.mk(bar, 'span', 'sp');
    var bPlay = S.btn(bar, 'Play', function () { playing = !playing; sync(); }, true);
    S.btn(bar, 'Step ×10', function () { playing = false; trainSteps(10); sample(); sync(); S.redraw(); });
    S.btn(bar, 'Reset', function () { newData(); });
    var bar2 = S.bar();
    S.select(bar2, 'Activation function', [['tanh', 'tanh'], ['relu', 'ReLU'], ['sigmoid', 'sigmoid']], act, function (v) { act = v; build(); });
    var chips = H.mk(bar2, 'div', S.P + 'chips');
    var grid = H.mk(S.root, 'div', S.P + 'grid');
    var slr = S.slider(grid, 'Learning rate', -3, -0.7, 0.05, Math.log10(lr), function (v) { lr = Math.pow(10, v); if (net) net.lr = lr; }, function (v) { return Math.pow(10, v).toFixed(3); });
    var sno = S.slider(grid, 'Noise in the data', 0, 0.3, 0.01, noise, function (v) { noise = v; newData(true); }, function (v) { return v.toFixed(2); });
    var cols = H.mk(S.root, 'div', S.P + 'cols');
    var left = H.mk(cols, 'div'), right = H.mk(cols, 'div');
    var cvH = S.cv(left, function (w) { return Math.min(w, 400); }, drawHeat, 'Decision boundary heatmap with data points');
    var cvN = S.cv(right, function () { return 120; }, drawNet, 'Diagram of the network');
    var cvL = S.cv(right, function () { return 150; }, drawLoss, 'Loss curve');
    var stats = H.mk(right, 'div', S.P + 'stats');
    S.what('Each dot is a training example (blue = class 0, orange = class 1). The background is the network’s current guess everywhere. Below it, the loss curve should fall as it learns; if the test loss (dashed) stays much higher than the training loss, it is memorising. Try: circle with 1 hidden neuron, then 4. Spiral needs more layers and patience.');

    function gen(name, n, r) {
      var out = [], i, nz = noise;
      function pt(x, y, c) { out.push({ x: x + H.gauss(r) * nz * 0.6, y: y + H.gauss(r) * nz * 0.6, c: c }); }
      for (i = 0; i < n; i++) {
        var c = i % 2, a, rad;
        if (name === 'circle') { a = r() * 6.2832; rad = c ? 0.65 + r() * 0.3 : r() * 0.42; pt(rad * Math.cos(a), rad * Math.sin(a), c); }
        else if (name === 'xor') { var x = (r() * 2 - 1) * 0.9, y = (r() * 2 - 1) * 0.9; x += x > 0 ? 0.08 : -0.08; y += y > 0 ? 0.08 : -0.08; pt(x, y, x * y > 0 ? 1 : 0); }
        else if (name === 'spiral') { var k = Math.floor(i / 2) / (n / 2); rad = 0.08 + k * 0.85; a = k * 3.2 * Math.PI + c * Math.PI; pt(rad * Math.sin(a), rad * Math.cos(a), c); }
        else { var s = c ? 0.42 : -0.42; out.push({ x: s + H.gauss(r) * (0.17 + nz * 0.8), y: s + H.gauss(r) * (0.17 + nz * 0.8), c: c }); }
      }
      return out;
    }
    function newData(keepNet) {
      var r = H.rng(Math.floor(Math.random() * 1e9));
      train = gen(dsName, 200, r); test = gen(dsName, 100, r);
      if (!keepNet || !net) build(); else { hist = []; sample(); }
      sync(); S.redraw();
    }
    // --- network ---
    var AF = {
      tanh: [Math.tanh, function (a) { return 1 - a * a; }],
      relu: [function (z) { return z > 0 ? z : 0; }, function (a) { return a > 0 ? 1 : 0; }],
      sigmoid: [function (z) { return 1 / (1 + Math.exp(-z)); }, function (a) { return a * (1 - a); }]
    };
    function Net() {
      var s = [2].concat(hid, [1]), r = H.rng(Math.floor(Math.random() * 1e9)), l, i;
      this.s = s; this.W = []; this.b = []; this.mW = []; this.vW = []; this.mb = []; this.vb = []; this.t = 0; this.lr = lr;
      for (l = 0; l < s.length - 1; l++) {
        var n = s[l] * s[l + 1], sc = Math.sqrt((act === 'relu' ? 2 : 1) / s[l]);
        this.W.push(new Float64Array(n)); this.mW.push(new Float64Array(n)); this.vW.push(new Float64Array(n));
        for (i = 0; i < n; i++) this.W[l][i] = H.gauss(r) * sc;
        this.b.push(new Float64Array(s[l + 1]).fill(act === 'relu' ? 0.05 : 0)); this.mb.push(new Float64Array(s[l + 1])); this.vb.push(new Float64Array(s[l + 1]));
      }
      this.a = s.map(function (n) { return new Float64Array(n); }); this.d = s.map(function (n) { return new Float64Array(n); });
    }
    Net.prototype.fwd = function (x, y) {
      var a = this.a, s = this.s, f = AF[act][0], L = s.length - 1, l, j, i;
      a[0][0] = x; a[0][1] = y;
      for (l = 0; l < L; l++) {
        var W = this.W[l], n = s[l], pa = a[l], na = a[l + 1];
        for (j = 0; j < s[l + 1]; j++) {
          var z = this.b[l][j]; for (i = 0; i < n; i++) z += W[j * n + i] * pa[i];
          na[j] = l === L - 1 ? 1 / (1 + Math.exp(-z)) : f(z);
        }
      }
      return a[L][0];
    };
    Net.prototype.stepBatch = function (batch) {
      var s = this.s, L = s.length - 1, df = AF[act][1], gW = [], gb = [], l, j, i, k;
      for (l = 0; l < L; l++) { gW.push(new Float64Array(this.W[l].length)); gb.push(new Float64Array(s[l + 1])); }
      for (k = 0; k < batch.length; k++) {
        var p = batch[k], out = this.fwd(p.x, p.y), a = this.a, d = this.d;
        d[L][0] = out - p.c;
        for (l = L - 1; l >= 0; l--) {
          var n = s[l], W = this.W[l];
          for (i = 0; i < n; i++) d[l][i] = 0;
          for (j = 0; j < s[l + 1]; j++) {
            var dj = d[l + 1][j]; gb[l][j] += dj;
            for (i = 0; i < n; i++) { gW[l][j * n + i] += dj * a[l][i]; d[l][i] += dj * W[j * n + i]; }
          }
          if (l > 0) for (i = 0; i < n; i++) d[l][i] *= df(a[l][i]);
        }
      }
      this.t++; var B1 = 0.9, B2 = 0.999, t = this.t, c1 = 1 - Math.pow(B1, t), c2 = 1 - Math.pow(B2, t), N = batch.length;
      for (l = 0; l < L; l++) {
        var upd = function (P, G, M, V, lrr) { for (var q = 0; q < P.length; q++) { var g = G[q] / N; M[q] = B1 * M[q] + (1 - B1) * g; V[q] = B2 * V[q] + (1 - B2) * g * g; P[q] -= lrr * (M[q] / c1) / (Math.sqrt(V[q] / c2) + 1e-8); } };
        upd(this.W[l], gW[l], this.mW[l], this.vW[l], this.lr); upd(this.b[l], gb[l], this.mb[l], this.vb[l], this.lr);
      }
    };
    function evalSet(set) {
      var loss = 0, ok = 0;
      for (var i = 0; i < set.length; i++) { var p = net.fwd(set[i].x, set[i].y); loss -= set[i].c ? Math.log(Math.max(p, 1e-9)) : Math.log(Math.max(1 - p, 1e-9)); if ((p > 0.5) === !!set[i].c) ok++; }
      return { loss: loss / set.length, acc: ok / set.length };
    }
    function sample() {
      var a = evalSet(train), b = evalSet(test);
      hist.push([steps, a.loss, b.loss, b.acc]); if (hist.length > 500) hist = hist.filter(function (_, i) { return i % 2 === 0; });
    }
    function trainSteps(n) {
      for (var i = 0; i < n; i++) {
        var batch = []; for (var k = 0; k < 20; k++) batch.push(train[Math.floor(Math.random() * train.length)]);
        net.stepBatch(batch); steps++;
      }
    }
    function build() { net = new Net(); hist = []; steps = 0; heat = null; sample(); renderChips(); S.redraw(); }
    function renderChips() {
      chips.innerHTML = '';
      var c = H.mk(chips, 'span', S.P + 'chip', 'Hidden layers: <b>' + hid.length + '</b>');
      var m = S.btn(c, '−', function () { if (hid.length) { hid.pop(); build(); } }); m.className += ' sm'; m.setAttribute('aria-label', 'Remove a hidden layer');
      var p = S.btn(c, '+', function () { if (hid.length < 4) { hid.push(4); build(); } }); p.className += ' sm'; p.setAttribute('aria-label', 'Add a hidden layer');
      hid.forEach(function (n, i) {
        var d = H.mk(chips, 'span', S.P + 'chip', 'L' + (i + 1) + ' neurons <b>' + n + '</b>');
        var a = S.btn(d, '−', function () { if (hid[i] > 1) { hid[i]--; build(); } }); a.className += ' sm'; a.setAttribute('aria-label', 'Fewer neurons in layer ' + (i + 1));
        var b = S.btn(d, '+', function () { if (hid[i] < 8) { hid[i]++; build(); } }); b.className += ' sm'; b.setAttribute('aria-label', 'More neurons in layer ' + (i + 1));
      });
    }
    function sync() {
      Object.keys(dsb).forEach(function (k) { dsb[k].setAttribute('aria-pressed', k === dsName); });
      bPlay.setAttribute('aria-pressed', playing); bPlay.textContent = playing ? 'Pause' : 'Play';
      var h = hist[hist.length - 1];
      if (h) stats.innerHTML = 'Step <b>' + steps + '</b> · train loss <b>' + h[1].toFixed(3) + '</b> · test loss <b>' + h[2].toFixed(3) + '</b> · test accuracy <b>' + Math.round(h[3] * 100) + '%</b>';
    }
    var R = 1.15;
    function drawHeat(o, C) {
      var g = o.g, w = o.w, h = o.h;
      g.clearRect(0, 0, w, h);
      if (!net) return;
      var N = 44, off = heat && heat.N === N ? heat.c : document.createElement('canvas'); off.width = off.height = N;
      var og = off.getContext('2d'), im = og.createImageData(N, N), c0 = H.rgb(C.accent), c1 = H.rgb(C.accent2), bg = H.rgb(C.bg);
      for (var j = 0; j < N; j++) for (var i = 0; i < N; i++) {
        var p = net.fwd(((i + .5) / N * 2 - 1) * R, (1 - (j + .5) / N * 2) * R), q = (j * N + i) * 4, k = Math.abs(p - .5) * 2, m = 0.28 + 0.5 * k, col = p > .5 ? c1 : c0;
        for (var c = 0; c < 3; c++) im.data[q + c] = bg[c] + (col[c] - bg[c]) * m; im.data[q + 3] = 255;
      }
      og.putImageData(im, 0, 0); heat = { c: off, N: N };
      g.imageSmoothingEnabled = true; g.drawImage(off, 0, 0, w, h);
      function px(x) { return (x / R + 1) / 2 * w; } function py(y) { return (1 - y / R) / 2 * h; }
      test.forEach(function (p) { g.beginPath(); g.arc(px(p.x), py(p.y), 2.6, 0, 7); g.strokeStyle = p.c ? C.accent2 : C.accent; g.lineWidth = 1.2; g.globalAlpha = 0.9; g.stroke(); });
      g.globalAlpha = 1;
      train.forEach(function (p) { g.beginPath(); g.arc(px(p.x), py(p.y), 3.6, 0, 7); g.fillStyle = p.c ? C.accent2 : C.accent; g.fill(); g.strokeStyle = C.bg; g.lineWidth = 1; g.stroke(); });
      H.text(g, 'dots = training data, rings = unseen test data', 8, h - 9, C.fg, 11, 'left');
    }
    function drawNet(o, C) {
      var g = o.g, w = o.w, h = o.h; g.clearRect(0, 0, w, h); if (!net) return;
      var s = net.s, L = s.length, mx = Math.max.apply(null, s), pos = [], l, i, j;
      for (l = 0; l < L; l++) { pos[l] = []; for (i = 0; i < s[l]; i++) pos[l].push([26 + l * (w - 52) / (L - 1), h / 2 + (i - (s[l] - 1) / 2) * Math.min(26, (h - 24) / mx)]); }
      for (l = 0; l < L - 1; l++) for (j = 0; j < s[l + 1]; j++) for (i = 0; i < s[l]; i++) {
        var wv = net.W[l][j * s[l] + i]; g.strokeStyle = wv > 0 ? C.accent : C.bad; g.globalAlpha = H.clamp(Math.abs(wv) / 2, 0.06, 0.85); g.lineWidth = H.clamp(Math.abs(wv) * 1.5, 0.4, 4);
        g.beginPath(); g.moveTo(pos[l][i][0], pos[l][i][1]); g.lineTo(pos[l + 1][j][0], pos[l + 1][j][1]); g.stroke();
      }
      g.globalAlpha = 1;
      for (l = 0; l < L; l++) for (i = 0; i < s[l]; i++) { g.beginPath(); g.arc(pos[l][i][0], pos[l][i][1], 6, 0, 7); g.fillStyle = C.bg; g.fill(); g.strokeStyle = C.fg; g.lineWidth = 1.5; g.stroke(); }
      H.text(g, 'x, y', 26, 10, C.muted, 10, 'center'); H.text(g, 'answer', w - 26, 10, C.muted, 10, 'center');
    }
    function drawLoss(o, C) {
      var g = o.g, w = o.w, h = o.h; g.clearRect(0, 0, w, h);
      var px = 36, py = 14, pw = w - px - 10, ph = h - py - 22;
      g.strokeStyle = C.grid; g.lineWidth = 1; g.strokeRect(px, py, pw, ph);
      H.text(g, 'loss', 4, h - 8, C.muted, 10, 'left'); H.text(g, 'training steps →', px + pw, h - 8, C.muted, 10, 'right');
      if (hist.length < 2) return;
      var mxS = hist[hist.length - 1][0] || 1, mxL = 0.8; hist.forEach(function (q) { mxL = Math.max(mxL, Math.min(q[1], 1.5), Math.min(q[2], 1.5)); });
      H.text(g, mxL.toFixed(1), px - 4, py + 4, C.muted, 10, 'right'); H.text(g, '0', px - 4, py + ph, C.muted, 10, 'right');
      [[1, C.accent, []], [2, C.accent2, [5, 4]]].forEach(function (d) {
        g.strokeStyle = d[1]; g.lineWidth = 2; g.setLineDash(d[2]); g.beginPath();
        hist.forEach(function (q, i) { var x = px + q[0] / mxS * pw, y = py + ph - Math.min(q[d[0]], mxL) / mxL * ph; i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke(); g.setLineDash([]);
      });
      H.text(g, 'train', px + 8, py + 10, C.accent, 11, 'left', 600); H.text(g, 'test', px + 52, py + 10, C.accent2, 11, 'left', 600);
    }
    S.run(function () {
      if (!playing) return;
      trainSteps(6); frame++;
      if (frame % 2 === 0) { sample(); sync(); }
      if (frame % 2 === 0) S.redraw();
    });
    playing = !H.reduced();
    newData();
    return { destroy: S.destroy };
  }
};

})();
