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

var CSS = '§cv{height:auto}';
AI.viz['neuron'] = {
  title: 'Meet one artificial neuron',
  caption: 'Drag the sliders: the neuron multiplies each input by a weight, adds a bias, then squashes the total with an activation function.',
  height: 560,
  mount: function (el, ctx) {
    var S = H.start(el, 'neuron', CSS, ctx);
    var names = ['Dark clouds', 'Rain forecast', 'Long walk'];
    var DX = [0.8, 0.6, 0.2], DW = [1.2, 1.8, 0.6], DB = -1.5;
    var X = DX.slice(), W = DW.slice(), B = DB, act = 'sigmoid';
    var F = {
      sigmoid: function (z) { return 1 / (1 + Math.exp(-z)); },
      tanh: function (z) { return Math.tanh(z); },
      relu: function (z) { return Math.max(0, z); },
      step: function (z) { return z > 0 ? 1 : 0; }
    };
    var LBL = { sigmoid: 'Sigmoid', tanh: 'Tanh', relu: 'ReLU', step: 'Step' };
    var RNG = { sigmoid: [0, 1], tanh: [-1, 1], relu: [0, 4], step: [0, 1] };
    var sg = function (v) { return (v > 0 ? '+' : '') + v.toFixed(2); };
    var bar = S.bar();
    H.mk(bar, 'span', S.P + 'tag', 'Activation:');
    var abtn = {};
    Object.keys(F).forEach(function (k) {
      abtn[k] = S.btn(bar, LBL[k], function () { act = k; sync(); }, true);
    });
    H.mk(bar, 'span', 'sp');
    S.btn(bar, 'Reset', function () { X = DX.slice(); W = DW.slice(); B = DB; act = 'sigmoid'; sl.forEach(function (s) { s.s.set(s.get()); }); sync(); });
    var cv = S.cv(S.root, function (w) { return w >= 560 ? 280 : 400; }, draw, 'Diagram of a neuron with three weighted inputs and an activation curve');
    var grid = H.mk(S.root, 'div', S.P + 'grid');
    var sl = [];
    function add(name, min, max, step, get, set, f) {
      var s = S.slider(grid, name, min, max, step, get(), function (v) { set(v); sync(); }, f);
      sl.push({ s: s, get: get }); return s;
    }
    for (var i = 0; i < 3; i++) (function (i) {
      add(names[i] + ' (input)', 0, 1, 0.01, function () { return X[i]; }, function (v) { X[i] = v; }, function (v) { return v.toFixed(2); });
      add(names[i] + ' weight', -2, 2, 0.05, function () { return W[i]; }, function (v) { W[i] = v; }, sg);
    })(i);
    add('Bias (how easily it says yes)', -3, 3, 0.05, function () { return B; }, function (v) { B = v; }, sg);
    var read = H.mk(S.root, 'div', S.P + 'read');
    S.what('Each input is multiplied by its weight (thick blue line = positive, pink = negative). The neuron adds everything up with the bias to get z, and the curve turns z into its output. Question it answers: "Should I take an umbrella?"');

    function calc() {
      var z = B, c = [];
      for (var i = 0; i < 3; i++) { c[i] = X[i] * W[i]; z += c[i]; }
      return { z: z, c: c, y: F[act](z) };
    }
    function unit(r) { return act === 'tanh' ? (r.y + 1) / 2 : act === 'relu' ? Math.min(r.y / 2, 1) : r.y; }
    function sync() {
      Object.keys(abtn).forEach(function (k) { abtn[k].setAttribute('aria-pressed', k === act); });
      var r = calc(), u = unit(r), big = 0;
      for (var i = 1; i < 3; i++) if (Math.abs(r.c[i]) > Math.abs(r.c[big])) big = i;
      var lean;
      if (act === 'relu') lean = r.y > 1 ? 'strongly active — shouting "take it!"' : r.y > 0 ? 'only mildly active' : 'completely silent (ReLU blocks negatives)';
      else if (act === 'step') lean = r.y ? 'it fires: <em>yes, take the umbrella</em>' : 'it stays silent: <em>no umbrella</em>';
      else lean = u > 0.65 ? '<em>fairly confident yes</em>' : u < 0.35 ? '<em>fairly confident no</em>' : '<em>undecided</em>';
      read.innerHTML = 'Biggest push: <b>' + names[big] + '</b> contributes ' + sg(r.c[big]) + '. Sum + bias gives z = <b>' + r.z.toFixed(2) + '</b>; ' + LBL[act] + ' turns that into <b>' + r.y.toFixed(2) + '</b> — ' + lean + '.';
      S.redraw();
    }
    function draw(o, C) {
      var g = o.g, w = o.w, h = o.h, wide = w >= 560;
      g.clearRect(0, 0, w, h);
      var nw = wide ? w * 0.58 : w, nh = wide ? h : 230;
      var r = calc(), u = unit(r);
      var ix = 96, nx = nw * 0.62, ny = nh / 2, ys = [nh * 0.2, nh * 0.5, nh * 0.8];
      var ac = H.rgb(C.accent), bd = H.rgb(C.bad);
      for (var i = 0; i < 3; i++) {
        var pos = W[i] >= 0, col = pos ? C.accent : C.bad;
        g.strokeStyle = col; g.globalAlpha = 0.35 + 0.65 * Math.min(1, Math.abs(W[i]) / 2);
        g.lineWidth = 1 + Math.abs(W[i]) * 3; g.beginPath(); g.moveTo(ix + 15, ys[i]); g.lineTo(nx - 32, ny); g.stroke(); g.globalAlpha = 1;
        var t = 0.38, lx = ix + 15 + (nx - 32 - ix - 15) * t, ly = ys[i] + (ny - ys[i]) * t;
        g.fillStyle = C.bg; g.fillRect(lx - 17, ly - 9, 34, 17);
        H.text(g, sg(W[i]), lx, ly, col, 11, 'center', 600);
        g.beginPath(); g.arc(ix, ys[i], 15, 0, 7); g.fillStyle = 'rgba(' + ac.join(',') + ',' + (0.12 + 0.75 * X[i]) + ')'; g.fill();
        g.strokeStyle = C.accent; g.lineWidth = 1.5; g.stroke();
        H.text(g, X[i].toFixed(1), ix, ys[i], C.fg, 11, 'center', 600);
        H.text(g, names[i], ix - 22, ys[i], C.muted, 11, 'right');
      }
      // bias
      H.text(g, 'bias ' + sg(B), nx, ny + 52, B >= 0 ? C.accent : C.bad, 11, 'center', 600);
      // neuron
      var gr = g.createRadialGradient(nx, ny, 4, nx, ny, 34);
      gr.addColorStop(0, 'rgba(' + H.rgb(C.accent2).join(',') + ',' + (0.15 + 0.85 * u) + ')'); gr.addColorStop(1, 'rgba(' + H.rgb(C.accent2).join(',') + ',' + (0.05 + 0.45 * u) + ')');
      g.beginPath(); g.arc(nx, ny, 30, 0, 7); g.fillStyle = gr; g.fill(); g.strokeStyle = C.accent2; g.lineWidth = 2; g.stroke();
      H.text(g, 'Σ', nx, ny - 6, C.fg, 18, 'center', 600);
      H.text(g, 'z=' + r.z.toFixed(1), nx, ny + 12, C.fg, 11, 'center');
      g.strokeStyle = C.muted; g.lineWidth = 2; g.beginPath(); g.moveTo(nx + 32, ny); g.lineTo(nx + 62, ny); g.stroke();
      g.beginPath(); g.moveTo(nx + 62, ny - 5); g.lineTo(nx + 70, ny); g.lineTo(nx + 62, ny + 5); g.fillStyle = C.muted; g.fill();
      H.text(g, r.y.toFixed(2), Math.min(nx + 76, nw - 30), ny - 8, C.accent2, 18, 'left', 700);
      H.text(g, 'output', Math.min(nx + 76, nw - 30), ny + 12, C.muted, 11, 'left');
      // plot
      var px, py, pw, ph;
      if (wide) { px = nw + 36; py = 34; pw = w - px - 20; ph = h - 78; } else { px = 36; py = nh + 30; pw = w - 56; ph = h - nh - 70; }
      var rg = RNG[act], zr = 4;
      function X_(z) { return px + (z + zr) / (2 * zr) * pw; }
      function Y_(y) { return py + ph - (y - rg[0]) / (rg[1] - rg[0]) * ph; }
      g.strokeStyle = C.grid; g.lineWidth = 1; g.strokeRect(px, py, pw, ph);
      g.beginPath(); g.moveTo(X_(0), py); g.lineTo(X_(0), py + ph); if (rg[0] < 0) { g.moveTo(px, Y_(0)); g.lineTo(px + pw, Y_(0)); } g.stroke();
      H.text(g, LBL[act] + ' activation', px, py - 14, C.fg, 12, 'left', 600);
      H.text(g, 'z (sum + bias) →', px + pw, py + ph + 14, C.muted, 11, 'right');
      H.text(g, '-4', px, py + ph + 14, C.muted, 10, 'left'); H.text(g, '4', px + pw, py + ph + 14, C.muted, 10, 'right');
      g.save(); g.beginPath(); g.rect(px, py, pw, ph); g.clip();
      g.strokeStyle = C.accent; g.lineWidth = 2.5; g.beginPath();
      for (var k = 0; k <= 160; k++) {
        var z = -zr + 2 * zr * k / 160, y = F[act](z);
        if (act === 'step' && k > 0) { var zp = -zr + 2 * zr * (k - 1) / 160; if ((zp > 0) !== (z > 0)) { g.lineTo(X_(0), Y_(0)); g.moveTo(X_(0), Y_(1)); } }
        k ? g.lineTo(X_(z), Y_(y)) : g.moveTo(X_(z), Y_(y));
      }
      g.stroke();
      var zz = H.clamp(r.z, -zr, zr);
      g.setLineDash([4, 4]); g.strokeStyle = C.accent2; g.lineWidth = 1; g.beginPath();
      g.moveTo(X_(zz), py + ph); g.lineTo(X_(zz), Y_(r.y)); g.lineTo(px, Y_(r.y)); g.stroke(); g.setLineDash([]);
      g.beginPath(); g.arc(X_(zz), Y_(r.y), 6, 0, 7); g.fillStyle = C.accent2; g.fill();
      g.restore();
    }
    sync();
    return { destroy: S.destroy };
  }
};

})();
