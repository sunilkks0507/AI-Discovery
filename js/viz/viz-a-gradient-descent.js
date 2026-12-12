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

AI.viz['gradient-descent'] = {
  title: 'Roll the ball downhill',
  caption: 'Pick a starting spot, then change the learning rate: too small crawls, just right glides into the valley, too big overshoots and bounces out.',
  height: 560,
  mount: function (el, ctx) {
    var S = H.start(el, 'gradient-descent', '', ctx);
    var mode = '1d', lr = 0.25, mom = 0, running = false, steps = 0, acc = 0, state = 'idle', flips = 0, lastD = 0, diverged = false, settled = false;
    var X0 = 2.6, p = { x: 2.6, y: 0, vx: 0, vy: 0 }, path = [];
    var f1 = function (x) { return 0.08 * x * x * x * x - 0.5 * x * x + 0.25 * x; };
    var d1 = function (x) { return 0.32 * x * x * x - x + 0.25; };
    var f2 = function (x, y) { return 0.12 * x * x + 0.9 * y * y + 0.35 * Math.sin(1.8 * x) * Math.sin(1.8 * y); };
    var g2 = function (x, y) { return [0.24 * x + 0.63 * Math.cos(1.8 * x) * Math.sin(1.8 * y), 1.8 * y + 0.63 * Math.sin(1.8 * x) * Math.cos(1.8 * y)]; };
    var P2 = { x: -3.2, y: 1.7 };
    var bar = S.bar();
    var b1 = S.btn(bar, '1D slope', function () { setMode('1d'); }, true);
    var b2 = S.btn(bar, '2D landscape', function () { setMode('2d'); }, true);
    H.mk(bar, 'span', 'sp');
    var bRun = S.btn(bar, 'Run', function () { running = !running; if (running && (settled || diverged)) restart(); sync(); }, true);
    S.btn(bar, 'Step', function () { running = false; doStep(); sync(); S.redraw(); });
    S.btn(bar, 'Reset', function () { lr = 0.25; mom = 0; slr.set(lr); smo.set(mom); restart(); running = !H.reduced(); sync(); });
    var cv = S.cv(S.root, function (w) { return H.clamp(w * 0.5, 240, 340); }, draw, 'Loss landscape with a ball rolling downhill');
    var grid = H.mk(S.root, 'div', S.P + 'grid');
    var slr = S.slider(grid, 'Learning rate (step size)', 0.01, 1.1, 0.01, lr, function (v) { lr = v; status(); }, function (v) { return v.toFixed(2); });
    var smo = S.slider(grid, 'Momentum (optional)', 0, 0.95, 0.05, mom, function (v) { mom = v; }, function (v) { return v.toFixed(2); });
    var read = H.mk(S.root, 'div', S.P + 'read');
    S.what('The curve (or the contour map in 2D) is the loss: how wrong the model is. The ball takes a step opposite to the slope each tick, and the learning rate sets how big that step is. Click the picture to drop the ball somewhere new. Momentum lets it keep rolling like a heavy ball.');
    var heat = null;

    function setMode(m) { mode = m; running = !H.reduced(); restart(); sync(); }
    function sync() {
      b1.setAttribute('aria-pressed', mode === '1d'); b2.setAttribute('aria-pressed', mode === '2d');
      bRun.setAttribute('aria-pressed', running); bRun.textContent = running ? 'Pause' : 'Run';
    }
    function restart() {
      steps = 0; flips = 0; lastD = 0; diverged = false; settled = false; acc = 0;
      if (mode === '1d') { p.x = X0; p.y = 0; } else { p.x = P2.x; p.y = P2.y; }
      p.vx = p.vy = 0; path = [{ x: p.x, y: p.y }]; status(); S.redraw();
    }
    function loss() { return mode === '1d' ? f1(p.x) : f2(p.x, p.y); }
    function doStep() {
      if (diverged || settled) return;
      var gx, gy = 0;
      if (mode === '1d') gx = d1(p.x); else { var g = g2(p.x, p.y); gx = g[0]; gy = g[1]; }
      p.vx = mom * p.vx - lr * gx; p.vy = mom * p.vy - lr * gy;
      if (mode === '1d') { var s = Math.sign(p.vx); if (lastD && s && s !== lastD) flips++; else if (s === lastD) flips = Math.max(0, flips - 0.5); lastD = s || lastD; }
      p.x += p.vx; p.y += p.vy; steps++;
      path.push({ x: p.x, y: p.y }); if (path.length > 400) path.shift();
      var lim = mode === '1d' ? 6 : 8;
      if (!isFinite(p.x) || !isFinite(p.y) || Math.abs(p.x) > lim || Math.abs(p.y) > lim) diverged = true;
      else if (Math.hypot(p.vx, p.vy) < 2e-4 && Math.hypot(gx, gy) < 2e-3) settled = true;
      else if (steps > 1500) settled = true;
      if (diverged || settled) running = false;
      status();
    }
    function status() {
      var t, L = loss();
      if (diverged) t = '<em>Overshoot!</em> Each step jumps clean over the valley and lands higher than before, so the loss explodes. The learning rate is too big.';
      else if (settled) t = '<em>Settled</em> after ' + steps + ' steps at loss ' + L.toFixed(2) + (mode === '1d' ? (p.x < 0 ? ' — the deepest valley (global minimum).' : ' — a shallower valley (local minimum). Drop the ball on the left to find the deeper one.') : '.');
      else if (steps === 0) t = 'Press <b>Run</b> or <b>Step</b>. Loss at start: ' + L.toFixed(2) + '.';
      else if (mode === '1d' && flips >= 3) t = 'Bouncing back and forth across the valley — the learning rate is on the high side' + (mom ? ' (or momentum is overshooting)' : '') + '. Loss ' + L.toFixed(2) + '.';
      else if (lr < 0.06 && !mom) t = '<em>Too small:</em> heading the right way but crawling — ' + steps + ' steps so far, loss ' + L.toFixed(2) + '.';
      else t = 'Rolling downhill. Step ' + steps + ', loss <b>' + L.toFixed(2) + '</b>, learning rate ' + lr.toFixed(2) + '.';
      read.innerHTML = t;
    }
    function ranges() { return mode === '1d' ? { x0: -3.6, x1: 3.6, y0: -2, y1: 8.5 } : { x0: -4, x1: 4, y0: -2.5, y1: 2.5 }; }
    function draw(o, C) {
      var g = o.g, w = o.w, h = o.h, R = ranges();
      g.clearRect(0, 0, w, h);
      var pad = 12;
      function X(x) { return pad + (x - R.x0) / (R.x1 - R.x0) * (w - 2 * pad); }
      function Y(y) { return mode === '1d' ? h - 20 - (y - R.y0) / (R.y1 - R.y0) * (h - 40) : pad + (R.y1 - y) / (R.y1 - R.y0) * (h - 2 * pad); }
      var clip = function (v, a, b) { return H.clamp(v, a, b); };
      if (mode === '1d') {
        g.strokeStyle = C.grid; g.lineWidth = 1; g.beginPath(); g.moveTo(pad, Y(0)); g.lineTo(w - pad, Y(0)); g.stroke();
        g.beginPath(); g.moveTo(X(-3.6), h); var k;
        for (k = 0; k <= 200; k++) { var x = R.x0 + (R.x1 - R.x0) * k / 200; g.lineTo(X(x), Y(f1(x))); }
        g.lineTo(X(3.6), h); g.closePath(); var gr = g.createLinearGradient(0, 0, 0, h);
        gr.addColorStop(0, 'rgba(' + H.rgb(C.accent).join(',') + ',0.05)'); gr.addColorStop(1, 'rgba(' + H.rgb(C.accent).join(',') + ',0.22)'); g.fillStyle = gr; g.fill();
        g.strokeStyle = C.accent; g.lineWidth = 2.5; g.beginPath();
        for (k = 0; k <= 200; k++) { var x2 = R.x0 + (R.x1 - R.x0) * k / 200; k ? g.lineTo(X(x2), Y(f1(x2))) : g.moveTo(X(x2), Y(f1(x2))); } g.stroke();
        H.text(g, 'loss', 14, 14, C.muted, 11, 'left'); H.text(g, 'model setting →', w - 14, h - 8, C.muted, 11, 'right');
        for (k = 0; k < path.length; k++) { var q = path[k]; if (Math.abs(q.x) > 3.6) continue; g.beginPath(); g.arc(X(q.x), Y(f1(q.x)), 2.5, 0, 7); g.fillStyle = C.accent2; g.globalAlpha = 0.25 + 0.5 * k / path.length; g.fill(); }
        g.globalAlpha = 1;
        var bx = clip(p.x, -3.55, 3.55), by = diverged ? Y(f1(bx)) : Y(f1(bx));
        g.beginPath(); g.arc(X(bx), by - 8, 9, 0, 7); g.fillStyle = diverged ? C.bad : C.accent2; g.fill(); g.strokeStyle = C.bg; g.lineWidth = 2; g.stroke();
        if (diverged) H.text(g, '→ flew off the chart', w / 2, 30, C.bad, 13, 'center', 600);
        // slope arrow
        if (!diverged) { var sl = d1(p.x); H.text(g, 'slope ' + sl.toFixed(2), X(bx), by - 28, C.muted, 11, 'center'); }
      } else {
        if (!heat || heat.w !== w || heat.h !== h || heat.col !== C.accent + C.bg) {
          var ow = 360, oh = Math.round(360 * (h - 2 * pad) / (w - 2 * pad)), off = document.createElement('canvas'); off.width = ow; off.height = oh;
          var og = off.getContext('2d'), im = og.createImageData(ow, oh), a = H.rgb(C.accent), bg = H.rgb(C.bg);
          for (var j = 0; j < oh; j++) for (var i = 0; i < ow; i++) {
            var xx = R.x0 + (i + .5) / ow * (R.x1 - R.x0), yy = R.y1 - (j + .5) / oh * (R.y1 - R.y0), v = f2(xx, yy);
            var t = clip((v + 0.4) / 6, 0, 1), gg = g2(xx, yy), gm = Math.hypot(gg[0], gg[1]) * 1.4 * (8 / ow) + 1e-6, band = H.clamp(1.1 - Math.abs(((v * 1.4) % 1 + 1) % 1 - 0.5) / gm, 0, 1) * 0.3, m = 0.1 + 0.55 * Math.sqrt(t) + band, q = (j * ow + i) * 4;
            for (var c = 0; c < 3; c++) im.data[q + c] = bg[c] + (a[c] - bg[c]) * clip(m, 0, 1);
            im.data[q + 3] = 255;
          }
          og.putImageData(im, 0, 0); heat = { img: off, w: w, h: h, col: C.accent + C.bg };
        }
        g.imageSmoothingEnabled = true; g.drawImage(heat.img, pad, pad, w - 2 * pad, h - 2 * pad);
        g.strokeStyle = C.accent2; g.lineWidth = 2; g.beginPath();
        path.forEach(function (q, i) { var qx = clip(q.x, R.x0, R.x1), qy = clip(q.y, R.y0, R.y1); i ? g.lineTo(X(qx), Y(qy)) : g.moveTo(X(qx), Y(qy)); }); g.stroke();
        var bx2 = clip(p.x, R.x0, R.x1), by2 = clip(p.y, R.y0, R.y1);
        g.beginPath(); g.arc(X(bx2), Y(by2), 8, 0, 7); g.fillStyle = diverged ? C.bad : C.accent2; g.fill(); g.strokeStyle = C.fg; g.lineWidth = 2; g.stroke();
        H.text(g, 'darker = lower loss; bright rings are contour lines', 18, h - 8, C.muted, 11, 'left');
      }
    }
    cv.c.addEventListener('pointerdown', function (e) {
      var q = cv.pos(e), R = ranges(), pad = 12;
      var x = R.x0 + (q.x - pad) / (cv.w - 2 * pad) * (R.x1 - R.x0);
      x = H.clamp(x, R.x0 + 0.05, R.x1 - 0.05);
      if (mode === '1d') X0 = x; else { P2.x = x; P2.y = H.clamp(R.y1 - (q.y - pad) / (cv.h - 2 * pad) * (R.y1 - R.y0), R.y0 + 0.05, R.y1 - 0.05); }
      running = !H.reduced(); restart(); sync();
    });
    var tick = 0;
    S.run(function (dt) {
      if (!running) return;
      tick += dt;
      if (tick > 70) { tick = 0; doStep(); sync(); S.redraw(); }
    });
    running = !H.reduced(); sync(); restart();
    return { destroy: S.destroy };
  }
};

})();
