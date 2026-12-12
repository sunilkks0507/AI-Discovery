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

AI.viz['perceptron'] = {
  title: 'Teach a perceptron to draw a line',
  caption: 'Click to drop dots of two colours, then press Step or Auto-train and watch the line get nudged until every dot is on the correct side.',
  height: 560,
  mount: function (el, ctx) {
    var S = H.start(el, 'perceptron', '', ctx);
    var pts = [], w = [0.3, -0.2], b = 0.1, lr = 0.15, idx = 0, updates = 0, focus = -1, focusT = 0;
    var cls = 0, auto = false, acc = 0, hidden = false, mlp = null, steps = 0, msg = '';
    var rnd = H.rng(7);
    var bar = S.bar();
    var bBlue = S.btn(bar, '<span class="' + S.P + 'dot" style="background:var(--accent,#7c9cff)"></span>Place blue', function () { cls = 0; sync(); }, true);
    var bOrg = S.btn(bar, '<span class="' + S.P + 'dot" style="background:var(--accent-2,#ffb86b)"></span>Place orange', function () { cls = 1; sync(); }, true);
    H.mk(bar, 'span', 'sp');
    S.btn(bar, 'Reset', function () { reset(); });
    var bar2 = S.bar();
    var bStep = S.btn(bar2, 'Step', function () { if (hidden) trainMlp(15); else step(); S.redraw(); status(); });
    var bAuto = S.btn(bar2, 'Auto-train', function () { auto = !auto; sync(); }, true);
    S.btn(bar2, 'Preset: separable', function () { preset('easy'); });
    S.btn(bar2, 'Preset: XOR', function () { preset('xor'); });
    S.btn(bar2, 'Clear dots', function () { pts = []; resetModel(); S.redraw(); status(); });
    var bHid = S.btn(bar2, 'Hint: add a hidden layer', function () { hidden = !hidden; if (hidden && !mlp) initMlp(); sync(); status(); S.redraw(); }, true);
    var cv = S.cv(S.root, function (W) { return H.clamp(W * 0.62, 260, 400); }, draw, 'Plane with blue and orange dots and the perceptron decision line');
    var read = H.mk(S.root, 'div', S.P + 'read');
    S.what('Each dot is one example; its colour is the right answer. The shaded halves are what the perceptron currently predicts. When a dot lands on the wrong side, it nudges the line (weights) toward that dot. Click a dot to remove it; shift-click (or right-click) places the other colour.');

    function sync() {
      bBlue.setAttribute('aria-pressed', cls === 0); bOrg.setAttribute('aria-pressed', cls === 1);
      bAuto.setAttribute('aria-pressed', auto); bHid.setAttribute('aria-pressed', hidden);
      bAuto.textContent = auto ? 'Pause' : 'Auto-train';
    }
    function jitter(cx, cy, s, c, n) { for (var i = 0; i < n; i++) pts.push({ x: H.clamp(cx + H.gauss(rnd) * s, -0.95, 0.95), y: H.clamp(cy + H.gauss(rnd) * s, -0.95, 0.95), c: c }); }
    function preset(k) {
      pts = [];
      if (k === 'easy') { jitter(-0.5, -0.35, 0.16, 0, 9); jitter(0.5, 0.4, 0.16, 1, 9); }
      else { jitter(-0.5, -0.5, 0.12, 0, 5); jitter(0.5, 0.5, 0.12, 0, 5); jitter(-0.5, 0.5, 0.12, 1, 5); jitter(0.5, -0.5, 0.12, 1, 5); }
      resetModel(); S.redraw(); status();
    }
    function resetModel() { w = [0.3, -0.2]; b = 0.1; idx = 0; updates = 0; focus = -1; steps = 0; initMlp(); }
    function reset() { auto = false; hidden = false; cls = 0; pts = []; preset('easy'); sync(); }
    function pred(p) { return w[0] * p.x + w[1] * p.y + b > 0 ? 1 : 0; }
    function mistakes() {
      var m = 0;
      for (var i = 0; i < pts.length; i++) if ((hidden ? +(mlpP(pts[i].x, pts[i].y) > 0.5) : pred(pts[i])) !== pts[i].c) m++;
      return m;
    }
    function step() {
      var n = pts.length; if (!n) return false;
      for (var k = 0; k < n; k++) {
        var i = (idx + k) % n, p = pts[i], e = p.c - pred(p);
        if (e) { w[0] += lr * e * p.x; w[1] += lr * e * p.y; b += lr * e; idx = i + 1; focus = i; focusT = 1; updates++; return true; }
      }
      focus = -1; return false;
    }
    // tiny hidden-layer network (2-6-1, tanh), real gradient descent
    var NH = 6;
    function initMlp() {
      var r = H.rng(3 + Math.floor(Math.random() * 1000));
      mlp = { W1: [], b1: [], W2: [], b2: 0 };
      for (var j = 0; j < NH; j++) { mlp.W1.push([H.gauss(r) * 0.9, H.gauss(r) * 0.9]); mlp.b1.push(H.gauss(r) * 0.3); mlp.W2.push(H.gauss(r) * 0.6); }
    }
    function mlpP(x, y) {
      var z = mlp.b2;
      for (var j = 0; j < NH; j++) z += mlp.W2[j] * Math.tanh(mlp.W1[j][0] * x + mlp.W1[j][1] * y + mlp.b1[j]);
      return 1 / (1 + Math.exp(-z));
    }
    function trainMlp(n) {
      if (!pts.length) return;
      var lrm = 0.6;
      for (var it = 0; it < n; it++) {
        var gW1 = [], gb1 = [], gW2 = [], gb2 = 0, j;
        for (j = 0; j < NH; j++) { gW1.push([0, 0]); gb1.push(0); gW2.push(0); }
        pts.forEach(function (p) {
          var h = [], z = mlp.b2, j;
          for (j = 0; j < NH; j++) { h[j] = Math.tanh(mlp.W1[j][0] * p.x + mlp.W1[j][1] * p.y + mlp.b1[j]); z += mlp.W2[j] * h[j]; }
          var d = 1 / (1 + Math.exp(-z)) - p.c; gb2 += d;
          for (j = 0; j < NH; j++) { gW2[j] += d * h[j]; var dh = d * mlp.W2[j] * (1 - h[j] * h[j]); gW1[j][0] += dh * p.x; gW1[j][1] += dh * p.y; gb1[j] += dh; }
        });
        var N = pts.length; mlp.b2 -= lrm * gb2 / N;
        for (j = 0; j < NH; j++) { mlp.W2[j] -= lrm * gW2[j] / N; mlp.W1[j][0] -= lrm * gW1[j][0] / N; mlp.W1[j][1] -= lrm * gW1[j][1] / N; mlp.b1[j] -= lrm * gb1[j] / N; }
      }
      steps += n;
    }
    function status() {
      var m = mistakes(), n = pts.length, t;
      if (!n) t = 'Click the plane to add some dots (or load a preset).';
      else if (hidden) t = 'Hidden layer ON: a small 2–6–1 network (' + steps + ' training steps) bends the boundary. Wrong dots: <b>' + m + '</b> of ' + n + '.' + (m === 0 ? ' <em>Solved — curved regions need more than one line.</em>' : '');
      else if (m === 0) t = '<em>Converged!</em> After ' + updates + ' nudges every dot is on the right side. Wrong dots: 0 of ' + n + '.';
      else {
        t = 'Nudges so far: ' + updates + '. Wrong dots: <b>' + m + '</b> of ' + n + '.';
        if (updates > 250) t += ' <em>Still not converging</em> — no single straight line can separate these dots (this is the XOR problem). Try the hidden-layer hint.';
      }
      read.innerHTML = t;
    }
    function draw(o, C) {
      var g = o.g, W = o.w, Hh = o.h;
      g.clearRect(0, 0, W, Hh);
      function px(x) { return (x + 1) / 2 * W; } function py(y) { return (1 - y) / 2 * Hh; }
      var c0 = H.rgb(C.accent), c1 = H.rgb(C.accent2);
      var R = 56, off = document.createElement('canvas'); off.width = off.height = R;
      var og = off.getContext('2d'), im = og.createImageData(R, R), nrm = Math.hypot(w[0], w[1]) || 1;
      for (var j = 0; j < R; j++) for (var i = 0; i < R; i++) {
        var x = (i + 0.5) / R * 2 - 1, y = 1 - (j + 0.5) / R * 2, p1, a;
        if (hidden) { p1 = mlpP(x, y); a = 0.12 + 0.34 * Math.abs(p1 - 0.5) * 2; }
        else { var s = (w[0] * x + w[1] * y + b) / nrm; p1 = s > 0 ? 1 : 0; a = 0.12 + 0.3 * Math.tanh(Math.abs(s) * 2.5); }
        var col = p1 > 0.5 ? c1 : c0, q = (j * R + i) * 4;
        im.data[q] = col[0]; im.data[q + 1] = col[1]; im.data[q + 2] = col[2]; im.data[q + 3] = a * 255;
      }
      og.putImageData(im, 0, 0);
      g.imageSmoothingEnabled = true; g.drawImage(off, 0, 0, W, Hh);
      g.strokeStyle = C.grid; g.lineWidth = 1; g.beginPath(); g.moveTo(W / 2, 0); g.lineTo(W / 2, Hh); g.moveTo(0, Hh / 2); g.lineTo(W, Hh / 2); g.stroke();
      if (!hidden) {
        var cx = -b * w[0] / (nrm * nrm), cy = -b * w[1] / (nrm * nrm), dx = -w[1] / nrm, dy = w[0] / nrm;
        g.strokeStyle = C.fg; g.lineWidth = 2.5; g.beginPath(); g.moveTo(px(cx - dx * 4), py(cy - dy * 4)); g.lineTo(px(cx + dx * 4), py(cy + dy * 4)); g.stroke();
      }
      pts.forEach(function (p, i) {
        var wrong = (hidden ? mlpP(p.x, p.y) > 0.5 : pred(p) === 1) !== (p.c === 1);
        g.beginPath(); g.arc(px(p.x), py(p.y), 6.5, 0, 7); g.fillStyle = p.c ? C.accent2 : C.accent; g.fill();
        g.lineWidth = wrong ? 2.5 : 1.5; g.strokeStyle = wrong ? C.bad : C.bg; g.stroke();
        if (i === focus && !hidden) { g.beginPath(); g.arc(px(p.x), py(p.y), 11 + (1 - focusT) * 8, 0, 7); g.strokeStyle = C.fg; g.lineWidth = 1.5; g.globalAlpha = Math.max(0.2, focusT); g.stroke(); g.globalAlpha = 1; }
      });
      if (!pts.length) H.text(g, 'Click anywhere to place dots', W / 2, Hh / 2, C.muted, 14, 'center');
      H.text(g, 'wrong dots are outlined in pink', 8, Hh - 10, C.muted, 11, 'left');
    }
    cv.c.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    cv.c.addEventListener('pointerdown', function (e) {
      e.preventDefault(); var q = cv.pos(e);
      for (var i = 0; i < pts.length; i++) if (Math.hypot((pts[i].x + 1) / 2 * cv.w - q.x, (1 - pts[i].y) / 2 * cv.h - q.y) < 11) { pts.splice(i, 1); focus = -1; S.redraw(); status(); return; }
      var c = (e.shiftKey || e.button === 2) ? 1 - cls : cls;
      pts.push({ x: q.x / cv.w * 2 - 1, y: 1 - q.y / cv.h * 2, c: c }); S.redraw(); status();
    });
    var acc2 = 0;
    S.run(function (dt) {
      if (focusT > 0) { focusT = Math.max(0, focusT - dt / 500); S.redraw(); }
      if (!auto) return;
      acc2 += dt;
      if (hidden) { trainMlp(8); S.redraw(); status(); return; }
      if (acc2 > 110) { acc2 = 0; var moved = step(); S.redraw(); status(); if (!moved) { auto = false; sync(); } }
    });
    reset();
    return { destroy: S.destroy };
  }
};

})();
