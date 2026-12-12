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

var CSS = '§cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px}';
AI.viz['overfitting'] = {
  title: 'Underfit, just right, overfit',
  caption: 'Slide the polynomial degree: a wiggly curve can hit every training dot, but it fails on fresh data. Watch train error keep falling while test error turns back up.',
  height: 600,
  mount: function (el, ctx) {
    var S = H.start(el, 'overfitting', CSS, ctx);
    var truth = function (x) { return Math.sin(2 * Math.PI * x); };
    var deg = 3, n = 14, sd = 0.3, seed = 11, tr = [], te = [], errs = [], coefCache = null, MAXD = 15;
    var bar = S.bar();
    H.mk(bar, 'span', 'sp');
    S.btn(bar, 'New random sample', function () { seed = Math.floor(Math.random() * 1e6); gen(); });
    S.btn(bar, 'Reset', function () { deg = 3; n = 14; sd = 0.3; seed = 11; sdeg.set(deg); sn.set(n); ssd.set(sd); gen(); });
    var cols = H.mk(S.root, 'div', S.P + 'cols');
    var cvF = S.cv(cols, function (w) { return H.clamp(w * 0.75, 220, 320); }, drawFit, 'Polynomial fit through noisy data points');
    var cvE = S.cv(cols, function (w) { return H.clamp(w * 0.75, 220, 320); }, drawErr, 'Train and test error against polynomial degree');
    var grid = H.mk(S.root, 'div', S.P + 'grid');
    var sdeg = S.slider(grid, 'Polynomial degree (curve flexibility)', 0, MAXD, 1, deg, function (v) { deg = v; update(); }, function (v) { return v; });
    var sn = S.slider(grid, 'Number of training dots', 8, 30, 1, n, function (v) { n = v; gen(); }, function (v) { return v; });
    var ssd = S.slider(grid, 'Noise in the data', 0.1, 0.6, 0.01, sd, function (v) { sd = v; gen(); }, function (v) { return v.toFixed(2); });
    var read = H.mk(S.root, 'div', S.P + 'read');
    S.what('Dots are training data (truth = a smooth wave plus random noise). The solid curve is the model’s fit; the dashed line is the real wave. Hollow rings are fresh test data the model never saw. On the right, the lowest point of the orange test curve is the sweet spot.');
    function gen() {
      var r = H.rng(seed), i; tr = []; te = [];
      for (i = 0; i < n; i++) { var x = (i + 0.2 + r() * 0.6) / n; tr.push([x, truth(x) + H.gauss(r) * sd]); }
      for (i = 0; i < 200; i++) { var xt = (i + 0.5) / 200; te.push([xt, truth(xt) + H.gauss(r) * sd]); }
      errs = []; coefCache = {};
      for (var d = 0; d <= MAXD; d++) { var c = fit(d); coefCache[d] = c; errs.push([mse(c, tr), mse(c, te)]); }
      update();
    }
    function cheb(x, d) { var t = 2 * x - 1, o = [1, t]; for (var k = 2; k <= d; k++) o[k] = 2 * t * o[k - 1] - o[k - 2]; return o.slice(0, d + 1); }
    function evalP(c, x) { var b = cheb(x, c.length - 1), s = 0; for (var i = 0; i < c.length; i++) s += c[i] * b[i]; return s; }
    function mse(c, set) { var s = 0; set.forEach(function (p) { var e = evalP(c, p[0]) - p[1]; s += e * e; }); return s / set.length; }
    function fit(d) {
      var m = d + 1, A = [], b = [], i, j, k;
      for (i = 0; i < m; i++) { A.push(new Array(m).fill(0)); b.push(0); }
      tr.forEach(function (p) { var f = cheb(p[0], d); for (i = 0; i < m; i++) { b[i] += f[i] * p[1]; for (j = 0; j < m; j++) A[i][j] += f[i] * f[j]; } });
      for (i = 0; i < m; i++) A[i][i] += 1e-9;
      for (i = 0; i < m; i++) {
        var pv = i; for (k = i + 1; k < m; k++) if (Math.abs(A[k][i]) > Math.abs(A[pv][i])) pv = k;
        var tA = A[i]; A[i] = A[pv]; A[pv] = tA; var tb = b[i]; b[i] = b[pv]; b[pv] = tb;
        for (k = i + 1; k < m; k++) { var f2 = A[k][i] / A[i][i]; for (j = i; j < m; j++) A[k][j] -= f2 * A[i][j]; b[k] -= f2 * b[i]; }
      }
      var x = new Array(m);
      for (i = m - 1; i >= 0; i--) { var s = b[i]; for (j = i + 1; j < m; j++) s -= A[i][j] * x[j]; x[i] = s / A[i][i]; }
      return x;
    }
    function best() { var bi = 0; errs.forEach(function (e, i) { if (e[1] < errs[bi][1]) bi = i; }); return bi; }
    function update() {
      var e = errs[deg], b = best(), v;
      if (deg < b - 1) v = '<em>Underfitting</em> — too simple to follow the wave, so both errors are high.';
      else if (deg > b + 1 && e[1] > 1.4 * errs[b][1]) v = '<em>Overfitting</em> — it is memorising the noise: train error is tiny but test error is much worse.';
      else v = '<em>About right</em> — flexible enough for the wave, not enough to chase the noise.';
      read.innerHTML = 'Degree <b>' + deg + '</b>: train error <b>' + fmtE(e[0]) + '</b>, test error <b>' + fmtE(e[1]) + '</b> (lowest test error is at degree ' + b + '). ' + v;
      S.redraw();
    }
    function fmtE(v) { return v < 0.01 ? v.toExponential(1) : v.toFixed(2); }
    function drawFit(o, C) {
      var g = o.g, w = o.w, h = o.h, px = 8, py = 14, pw = w - 16, ph = h - 28, YR = 1.9;
      g.clearRect(0, 0, w, h); if (!coefCache) return;
      var X = function (x) { return px + x * pw; }, Y = function (y) { return py + ph / 2 - y / YR * ph / 2; };
      g.strokeStyle = C.grid; g.lineWidth = 1; g.beginPath(); g.moveTo(px, Y(0)); g.lineTo(px + pw, Y(0)); g.stroke();
      g.setLineDash([5, 5]); g.strokeStyle = C.muted; g.beginPath();
      for (var k = 0; k <= 100; k++) { var x = k / 100; k ? g.lineTo(X(x), Y(truth(x))) : g.moveTo(X(x), Y(truth(x))); } g.stroke(); g.setLineDash([]);
      te.forEach(function (p, i) { if (i % 5) return; g.beginPath(); g.arc(X(p[0]), Y(p[1]), 3, 0, 7); g.strokeStyle = C.accent; g.globalAlpha = 0.55; g.lineWidth = 1.2; g.stroke(); });
      g.globalAlpha = 1;
      g.save(); g.beginPath(); g.rect(0, 0, w, h); g.clip(); g.strokeStyle = C.accent2; g.lineWidth = 2.5; g.beginPath();
      var c = coefCache[deg];
      for (k = 0; k <= 240; k++) { var xx = k / 240, yy = H.clamp(evalP(c, xx), -4, 4); k ? g.lineTo(X(xx), Y(yy)) : g.moveTo(X(xx), Y(yy)); } g.stroke(); g.restore();
      tr.forEach(function (p) { g.beginPath(); g.arc(X(p[0]), Y(p[1]), 4.5, 0, 7); g.fillStyle = C.fg; g.fill(); g.strokeStyle = C.bg; g.lineWidth = 1.5; g.stroke(); });
      H.text(g, 'orange = model fit · dashed = true wave · white = train · rings = test', 8, 8, C.muted, 10.5, 'left');
    }
    function drawErr(o, C) {
      var g = o.g, w = o.w, h = o.h, px = 40, py = 22, pw = w - px - 12, ph = h - py - 30;
      g.clearRect(0, 0, w, h); if (!errs.length) return;
      var lo = -3, hi = 1.5;
      var X = function (d) { return px + d / MAXD * pw; }, Y = function (v) { return py + ph - (H.clamp(Math.log10(Math.max(v, 1e-12)), lo, hi) - lo) / (hi - lo) * ph; };
      g.strokeStyle = C.grid; g.lineWidth = 1; g.strokeRect(px, py, pw, ph);
      for (var e = lo; e <= hi; e++) { if (e !== lo && e !== hi) { g.beginPath(); g.moveTo(px, Y(Math.pow(10, e))); g.lineTo(px + pw, Y(Math.pow(10, e))); g.stroke(); } H.text(g, '1e' + e, px - 4, Y(Math.pow(10, e)), C.muted, 10, 'right'); }
      H.text(g, 'error (log scale)', px, 10, C.fg, 11, 'left', 600);
      H.text(g, 'degree → (more flexible)', px + pw, h - 8, C.muted, 10.5, 'right');
      for (var d = 0; d <= MAXD; d += 3) H.text(g, d, X(d), py + ph + 12, C.muted, 10, 'center');
      [[0, C.accent, 'train'], [1, C.accent2, 'test']].forEach(function (s) {
        g.strokeStyle = s[1]; g.lineWidth = 2.5; g.beginPath();
        errs.forEach(function (q, i) { i ? g.lineTo(X(i), Y(q[s[0]])) : g.moveTo(X(i), Y(q[s[0]])); }); g.stroke();
        g.beginPath(); g.arc(X(deg), Y(errs[deg][s[0]]), 5.5, 0, 7); g.fillStyle = s[1]; g.fill(); g.strokeStyle = C.bg; g.lineWidth = 1.5; g.stroke();
      });
      var b = best(); g.setLineDash([3, 4]); g.strokeStyle = C.good; g.lineWidth = 1; g.beginPath(); g.moveTo(X(b), py); g.lineTo(X(b), py + ph); g.stroke(); g.setLineDash([]);
      H.text(g, 'sweet spot', X(b), py + 8, C.good, 10.5, b > MAXD / 2 ? 'right' : 'left');
      H.text(g, 'train', px + pw - 6, py + ph - 24, C.accent, 11, 'right', 600); H.text(g, 'test', px + pw - 6, py + ph - 10, C.accent2, 11, 'right', 600);
    }
    gen();
    return { destroy: S.destroy };
  }
};

})();
