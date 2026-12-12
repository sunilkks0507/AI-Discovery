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

var CSS = '§cols{display:grid;grid-template-columns:auto minmax(0,1fr);gap:16px;align-items:start}@media (max-width:560px){§cols{grid-template-columns:1fr}}' +
'§board{display:grid;grid-template-columns:repeat(3,78px);grid-template-rows:repeat(3,78px);gap:6px;margin:0 auto}' +
'§cell{position:relative;font:700 38px/1 system-ui,sans-serif;border-radius:12px;border:1px solid var(--line,#2a3150);background:var(--bg,#0d1020);color:var(--fg,#e8ecf8);cursor:pointer;padding:0}' +
'§cell:hover:not(:disabled){border-color:var(--accent,#7c9cff)}§cell:disabled{cursor:default}' +
'§cell.win{background:rgba(95,211,160,.22);border-color:var(--good,#5fd3a0)}§cell.x{color:var(--accent,#7c9cff)}§cell.o{color:var(--accent2,#ffb86b)}' +
'§sc{position:absolute;right:5px;bottom:3px;font:600 11px/1 system-ui,sans-serif;border-radius:6px;padding:2px 4px;background:rgba(0,0,0,.35)}' +
'§stat{font-size:13px;color:var(--muted,#9aa3c2);display:grid;gap:6px}§stat b{color:var(--fg,#e8ecf8);font-variant-numeric:tabular-nums}' +
'§bars{display:grid;gap:4px}§barrow{display:grid;grid-template-columns:7.5em 1fr 5.5em;gap:8px;align-items:center;font-size:12px}§track{height:10px;border-radius:5px;background:var(--bg,#0d1020);border:1px solid var(--line,#2a3150);overflow:hidden}§fill{height:100%;border-radius:5px}' +
'§tree{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}§kid{display:flex;flex-direction:column;align-items:center;gap:3px;font-size:11px;color:var(--muted,#9aa3c2);padding:5px;border-radius:8px;border:1px solid var(--line,#2a3150)}§kid.pick{border-color:var(--accent2,#ffb86b);background:rgba(255,184,107,.1)}' +
'§mini{display:grid;grid-template-columns:repeat(3,14px);gap:1px}§mini i{width:14px;height:14px;font:700 10px/14px system-ui;text-align:center;font-style:normal;background:var(--bg,#0d1020);border-radius:2px}';
AI.viz['minimax'] = {
  title: 'Play tic-tac-toe against minimax',
  caption: 'You are X. The AI looks at every possible future of the game and picks the move with the best guaranteed outcome. Can you beat it?',
  height: 560,
  mount: function (el, ctx) {
    var S = H.start(el, 'minimax', CSS, ctx);
    var LN = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
    var bd, over, winLine, aiFirst = false, useAB = true, showSc = false, tally = { w: 0, d: 0, l: 0 }, last = null, busy = false;
    var bar = S.bar();
    S.btn(bar, 'New game', function () { newGame(); });
    var bSc = S.btn(bar, 'Show move scores', function () { showSc = !showSc; sync(); render(); }, true);
    var bAB = S.btn(bar, 'Alpha-beta pruning', function () { useAB = !useAB; sync(); showStats(); }, true);
    var bFirst = S.btn(bar, 'AI moves first', function () { aiFirst = !aiFirst; newGame(); }, true);
    H.mk(bar, 'span', 'sp');
    S.btn(bar, 'Reset', function () { tally = { w: 0, d: 0, l: 0 }; aiFirst = false; showSc = false; useAB = true; newGame(); });
    var cols = H.mk(S.root, 'div', S.P + 'cols');
    var boardEl = H.mk(cols, 'div', S.P + 'board'); boardEl.setAttribute('role', 'group'); boardEl.setAttribute('aria-label', 'Tic-tac-toe board');
    var right = H.mk(cols, 'div', S.P + 'stat');
    var stat = H.mk(right, 'div'); var bars = H.mk(right, 'div', S.P + 'bars'); var tree = H.mk(right, 'div');
    var read = H.mk(S.root, 'div', S.P + 'read');
    S.what('Scores show how a move ends if both sides then play perfectly: +1 win, 0 draw, −1 loss for the player who makes it. The AI tries every continuation (the "game tree") and, with alpha-beta pruning, skips branches that can’t change its decision — same answer, far fewer positions checked.');
    var cells = [];
    for (var i = 0; i < 9; i++) (function (i) {
      var c = H.mk(boardEl, 'button', S.P + 'cell'); c.type = 'button';
      c.addEventListener('click', function () { humanMove(i); }); cells.push(c);
    })(i);

    function winner(b) { for (var i = 0; i < 8; i++) { var l = LN[i]; if (b[l[0]] && b[l[0]] === b[l[1]] && b[l[0]] === b[l[2]]) return l; } return null; }
    var cnt = 0;
    function nega(b, p, a, be, ab) { // value for player p to move: +1 win, 0 draw, -1 loss
      cnt++;
      if (winner(b)) return -1;
      var best = -2, any = false;
      for (var i = 0; i < 9; i++) if (!b[i]) {
        any = true; b[i] = p; var v = -nega(b, 3 - p, -be, -a, ab); b[i] = 0;
        if (v > best) best = v;
        if (ab) { if (v > a) a = v; if (a >= be) break; }
      }
      return any ? best : 0;
    }
    function analyse(b, p, ab) { // per-move: exact score and nodes searched (under chosen mode)
      var res = [], alpha = -2, total = 0;
      for (var i = 0; i < 9; i++) if (!b[i]) {
        b[i] = p; cnt = 0; var exact = winner(b) ? 1 : -nega(b, 3 - p, -1, 1, true); b[i] = 0;
        res.push({ i: i, score: exact });
      }
      cnt = 0;
      for (var k = 0; k < res.length; k++) {
        b[res[k].i] = p; var before = cnt;
        var v = winner(b) ? (cnt++, 1) : -nega(b, 3 - p, -2, -alpha, ab);
        b[res[k].i] = p ? 0 : 0; res[k].nodes = cnt - before;
        if (ab && v > alpha) alpha = v; if (!ab && v > alpha) alpha = v;
      }
      return res;
    }
    function empties(b) { return b.filter(function (v) { return !v; }).length; }
    function newGame() {
      bd = [0, 0, 0, 0, 0, 0, 0, 0, 0]; over = false; winLine = null; last = null; busy = false;
      if (aiFirst) aiMove(); else { sync(); render(); showStats(); say('Your move — you are X.'); }
    }
    function sync() { bSc.setAttribute('aria-pressed', showSc); bAB.setAttribute('aria-pressed', useAB); bFirst.setAttribute('aria-pressed', aiFirst); }
    function say(t) { read.innerHTML = t; }
    function humanMove(i) {
      if (over || busy || bd[i]) return;
      bd[i] = 1; checkEnd(); render();
      if (!over) { busy = true; render(); S.later(aiMove, 450); } showStats();
    }
    function aiMove() {
      busy = false;
      var pos = bd.slice(), t0 = performance.now();
      var a = analyse(pos, 2, useAB), tAB = performance.now() - t0;
      var b2 = pos.slice(); cnt = 0; nega(b2, 2, -2, 2, true); var nAB = cnt;
      cnt = 0; var tt = performance.now(); nega(pos.slice(), 2, -2, 2, false); var nPl = cnt, tPl = performance.now() - tt;
      var bestS = Math.max.apply(null, a.map(function (m) { return m.score; }));
      var cands = a.filter(function (m) { return m.score === bestS; }), pick = cands[Math.floor(Math.random() * cands.length)];
      last = { pos: pos, moves: a, pick: pick.i, nAB: nAB, nPl: nPl, ms: Math.max(tAB, 0), who: 'AI' };
      bd[pick.i] = 2; checkEnd(); render(); showStats();
    }
    function checkEnd() {
      var w = winner(bd);
      if (w) { over = true; winLine = w; var human = bd[w[0]] === 1; human ? tally.w++ : tally.l++; say(human ? '<em>You won!</em> (That should be impossible against perfect play — check the score toggle!)' : '<em>The AI wins.</em> It spotted a trap you couldn’t escape. Press New game to try again.'); }
      else if (!empties(bd)) { over = true; tally.d++; say('<em>Draw.</em> That is the best anyone can do against minimax — a perfect opponent can only be tied, never beaten.'); }
      else if (last && last.who === 'AI') say('The AI chose its move. Your turn — you are X.');
    }
    function render() {
      var sc = null;
      if (showSc && !over && !busy) { sc = {}; analyse(bd.slice(), 1, true).forEach(function (m) { sc[m.i] = m.score; }); }
      for (var i = 0; i < 9; i++) {
        var c = cells[i], v = bd[i], inWin = winLine && winLine.indexOf(i) >= 0;
        c.className = S.P + 'cell' + (v === 1 ? ' x' : v === 2 ? ' o' : '') + (inWin ? ' win' : '');
        c.textContent = v === 1 ? 'X' : v === 2 ? 'O' : '';
        c.disabled = !!v || over || busy;
        c.setAttribute('aria-label', 'Row ' + (Math.floor(i / 3) + 1) + ', column ' + (i % 3 + 1) + ': ' + (v === 1 ? 'X' : v === 2 ? 'O' : 'empty'));
        if (sc && sc[i] != null) {
          var s = sc[i], b = H.mk(c, 'span', S.P + 'sc', (s > 0 ? '+1' : s < 0 ? '−1' : '0')); b.style.color = s > 0 ? 'var(--good,#5fd3a0)' : s < 0 ? 'var(--bad,#ff6b8a)' : 'var(--muted,#9aa3c2)';
        }
      }
    }
    function mini(pos, mv) {
      var d = H.mk(null, 'div', S.P + 'mini');
      for (var i = 0; i < 9; i++) { var q = H.mk(d, 'i', null, pos[i] === 1 ? 'X' : pos[i] === 2 ? 'O' : (i === mv ? 'O' : '')); q.style.color = pos[i] === 1 ? 'var(--accent,#7c9cff)' : 'var(--accent2,#ffb86b)'; if (i === mv) q.style.background = 'rgba(255,184,107,.3)'; }
      return d;
    }
    function showStats() {
      var n = tally.w + tally.d + tally.l;
      stat.innerHTML = 'Record vs the AI — you: <b>' + tally.w + '</b> wins · <b>' + tally.d + '</b> draws · <b>' + tally.l + '</b> losses';
      bars.innerHTML = ''; tree.innerHTML = '';
      if (!last) { stat.innerHTML += '<br>The AI’s thinking will appear here after it moves.'; return; }
      var shown = useAB ? last.nAB : last.nPl, other = useAB ? last.nPl : last.nAB, mx = Math.max(last.nAB, last.nPl);
      stat.innerHTML += '<br>On its last move the AI examined <b>' + shown.toLocaleString() + '</b> positions ' + (useAB ? 'with' : 'without') + ' alpha-beta pruning (' + other.toLocaleString() + ' ' + (useAB ? 'without' : 'with') + '). ' + (last.nPl > last.nAB ? 'Pruning skipped ' + Math.round(100 * (1 - last.nAB / last.nPl)) + '% of the work.' : '');
      [['Plain minimax', last.nPl, 'var(--bad,#ff6b8a)'], ['Alpha-beta', last.nAB, 'var(--good,#5fd3a0)']].forEach(function (r) {
        var row = H.mk(bars, 'div', S.P + 'barrow', '<span>' + r[0] + '</span><div class="' + S.P + 'track"><div class="' + S.P + 'fill" style="width:' + Math.max(1.5, 100 * r[1] / mx) + '%;background:' + r[2] + '"></div></div><b>' + r[1].toLocaleString() + '</b>');
      });
      H.mk(tree, 'div', null, 'Game tree for the AI’s last move (its options, outcome for the AI if both play perfectly, positions searched below each):').style.cssText = 'font-size:12px;margin-top:6px';
      var t = H.mk(tree, 'div', S.P + 'tree');
      last.moves.forEach(function (m) {
        var k = H.mk(t, 'div', S.P + 'kid' + (m.i === last.pick ? ' pick' : ''));
        k.appendChild(mini(last.pos, m.i));
        var s = m.score; H.mk(k, 'b', null, (s > 0 ? '+1 win' : s < 0 ? '−1 loss' : '0 draw')).style.color = s > 0 ? 'var(--good,#5fd3a0)' : s < 0 ? 'var(--bad,#ff6b8a)' : 'var(--muted,#9aa3c2)';
        H.mk(k, 'span', null, m.nodes.toLocaleString() + ' nodes');
      });
    }
    sync(); newGame();
    return { destroy: S.destroy };
  }
};

})();
