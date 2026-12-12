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

AI.viz['kmeans'] = {
  title: 'K-means: finding groups on its own',
  caption: 'Choose how many groups (k), then step through the two-move dance: assign every dot to its nearest centre, then move each centre to the middle of its dots.',
  height: 520,
  mount: function (el, ctx) {
    var S = H.start(el, 'kmeans', '', ctx);
    var PAL = ['#7c9cff', '#ffb86b', '#5fd3a0', '#ff6b8a', '#c792ea', '#f2e86d', '#4fd1e8', '#ff9f7a'];
    var k = 3, pts = [], cent = [], asg = null, phase = 'assign', iter = 0, conv = false, run = false, acc = 0, trails = [];
    var bar = S.bar();
    var bStep = S.btn(bar, 'Step: assign', function () { run = false; step(); sync(); });
    var bRun = S.btn(bar, 'Run', function () { run = !run; if (conv) { initC(); } sync(); }, true);
    S.btn(bar, 'New centres', function () { initC(); sync(); });
    S.btn(bar, 'New dots', function () { newPts(); initC(); sync(); });
    H.mk(bar, 'span', 'sp');
    S.btn(bar, 'Reset', function () { k = 3; sk.set(3); newPts(); initC(); sync(); });
    var cv = S.cv(S.root, function (w) { return H.clamp(w * 0.6, 260, 400); }, draw, 'Scatter plot of dots grouped into k clusters with moving centres');
    var grid = H.mk(S.root, 'div', S.P + 'grid');
    var sk = S.slider(grid, 'Number of groups (k)', 1, 8, 1, k, function (v) { k = v; initC(); sync(); }, function (v) { return v; });
    var read = H.mk(S.root, 'div', S.P + 'read');
    S.what('Dots are data with no labels. Big ringed circles are the k centres. Colours show which centre each dot currently belongs to. The computer never sees the "true" groups; it only repeats assign → move until nothing changes. Click the plot to add dots.');
    var rnd = H.rng(5);

    function newPts() {
      pts = []; var nb = 3 + Math.floor(Math.random() * 2), r = H.rng(Math.floor(Math.random() * 1e9));
      for (var b = 0; b < nb; b++) {
        var cx = 0.15 + r() * 0.7, cy = 0.2 + r() * 0.6, s = 0.05 + r() * 0.04;
        for (var i = 0; i < 40; i++) pts.push({ x: H.clamp(cx + H.gauss(r) * s, 0.02, 0.98), y: H.clamp(cy + H.gauss(r) * s * 1.2, 0.02, 0.98) });
      }
    }
    function initC() {
      var idx = [], c = 0; cent = []; trails = [];
      while (cent.length < Math.min(k, pts.length) && c++ < 999) { var i = Math.floor(Math.random() * pts.length); if (idx.indexOf(i) < 0) { idx.push(i); cent.push({ x: pts[i].x, y: pts[i].y, dx: pts[i].x, dy: pts[i].y }); trails.push([[pts[i].x, pts[i].y]]); } }
      asg = null; phase = 'assign'; iter = 0; conv = false; status();
    }
    function step() {
      if (conv) return;
      if (phase === 'assign') {
        var na = pts.map(function (p) { var bi = 0, bd = 1e9; cent.forEach(function (c, i) { var d = (p.x - c.x) * (p.x - c.x) + (p.y - c.y) * (p.y - c.y); if (d < bd) { bd = d; bi = i; } }); return bi; });
        var same = asg && na.every(function (v, i) { return v === asg[i]; });
        asg = na;
        if (same) { conv = true; run = false; } else phase = 'update';
      } else {
        cent.forEach(function (c, i) {
          var sx = 0, sy = 0, n = 0; pts.forEach(function (p, j) { if (asg[j] === i) { sx += p.x; sy += p.y; n++; } });
          if (n) { c.x = sx / n; c.y = sy / n; } trails[i].push([c.x, c.y]);
        });
        phase = 'assign'; iter++;
      }
      status();
    }
    function inertia() { var s = 0; if (!asg) return 0; pts.forEach(function (p, j) { var c = cent[asg[j]]; s += (p.x - c.x) * (p.x - c.x) + (p.y - c.y) * (p.y - c.y); }); return s; }
    function status() {
      var t;
      if (conv) t = '<em>Converged</em> after ' + iter + ' rounds: re-assigning the dots changed nothing, so the centres are final. Total squared distance to centres: <b>' + inertia().toFixed(2) + '</b>. Try <b>New centres</b> — a different start can give different groups.';
      else if (!asg) t = 'Round 0: ' + cent.length + ' centres were dropped on random dots. Press <b>Step</b> to assign every dot to its nearest centre.';
      else if (phase === 'update') t = 'Round ' + (iter + 1) + ' — dots now coloured by nearest centre (total squared distance <b>' + inertia().toFixed(2) + '</b>). Next: move each centre to the average of its dots.';
      else t = 'Round ' + iter + ' done — centres moved to the middle of their groups. Next: re-assign the dots.';
      read.innerHTML = t;
    }
    function sync() {
      bRun.setAttribute('aria-pressed', run); bRun.textContent = run ? 'Pause' : 'Run';
      bStep.textContent = conv ? 'Converged' : phase === 'assign' ? 'Step: assign' : 'Step: move centres'; bStep.disabled = conv;
      S.redraw();
    }
    function draw(o, C) {
      var g = o.g, w = o.w, h = o.h; g.clearRect(0, 0, w, h);
      var X = function (x) { return 12 + x * (w - 24); }, Y = function (y) { return 12 + y * (h - 24); };
      g.strokeStyle = C.grid; g.lineWidth = 1; for (var i = 1; i < 6; i++) { g.beginPath(); g.moveTo(X(i / 6), 0); g.lineTo(X(i / 6), h); g.moveTo(0, Y(i / 6)); g.lineTo(w, Y(i / 6)); g.stroke(); }
      if (asg) { g.lineWidth = 1; g.globalAlpha = 0.18; pts.forEach(function (p, j) { var c = cent[asg[j]]; g.strokeStyle = PAL[asg[j] % 8]; g.beginPath(); g.moveTo(X(p.x), Y(p.y)); g.lineTo(X(c.dx), Y(c.dy)); g.stroke(); }); g.globalAlpha = 1; }
      trails.forEach(function (t, i) { if (t.length < 2) return; g.strokeStyle = PAL[i % 8]; g.lineWidth = 2; g.globalAlpha = 0.6; g.setLineDash([3, 3]); g.beginPath(); t.forEach(function (q, j) { j ? g.lineTo(X(q[0]), Y(q[1])) : g.moveTo(X(q[0]), Y(q[1])); }); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; });
      pts.forEach(function (p, j) { g.beginPath(); g.arc(X(p.x), Y(p.y), 4, 0, 7); g.fillStyle = asg ? PAL[asg[j] % 8] : C.muted; g.fill(); });
      cent.forEach(function (c, i) {
        g.beginPath(); g.arc(X(c.dx), Y(c.dy), 11, 0, 7); g.fillStyle = PAL[i % 8]; g.fill(); g.lineWidth = 3; g.strokeStyle = C.fg; g.stroke();
        g.beginPath(); g.arc(X(c.dx), Y(c.dy), 11, 0, 7); g.lineWidth = 1; g.strokeStyle = C.bg; g.stroke();
      });
    }
    cv.c.addEventListener('pointerdown', function (e) {
      var q = cv.pos(e); pts.push({ x: H.clamp((q.x - 12) / (cv.w - 24), 0, 1), y: H.clamp((q.y - 12) / (cv.h - 24), 0, 1) });
      if (asg) { asg = null; phase = 'assign'; conv = false; } status(); sync();
    });
    S.run(function (dt) {
      var moving = false;
      cent.forEach(function (c) { var a = 1 - Math.exp(-dt / 110); if (Math.abs(c.x - c.dx) > 1e-4 || Math.abs(c.y - c.dy) > 1e-4) { c.dx += (c.x - c.dx) * a; c.dy += (c.y - c.dy) * a; moving = true; } else { c.dx = c.x; c.dy = c.y; } });
      if (moving) S.redraw();
      if (run && !conv) { acc += dt; if (acc > 750) { acc = 0; step(); sync(); } }
    });
    newPts(); initC(); sync();
    return { destroy: S.destroy };
  }
};

})();
