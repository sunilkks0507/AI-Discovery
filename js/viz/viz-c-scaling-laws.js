(globalThis.AI = globalThis.AI || {}); AI.viz = AI.viz || {};
(function () {
  // Schematic form L(N,D) = E + A/N^a + B/D^b, with constants of the same size as the
  // published Chinchilla fit (Hoffmann et al. 2022). Illustrative, NOT a prediction for any real model.
  var A0 = 406.4, B0 = 410.7, A_EXP = 0.34, B_EXP = 0.28, E0 = 1.69;
  var MODES = { N: { name: 'Parameters', lo: 6, hi: 12, unit: 'parameters N', def: 9 }, D: { name: 'Training data', lo: 8, hi: 13, unit: 'training tokens D', def: 10.5 }, C: { name: 'Compute', lo: 15, hi: 26, unit: 'training compute C (FLOP)', def: 21 } };

  var CSS = '.v-scaling-laws-root{font:14px/1.45 system-ui,sans-serif;color:var(--fg,#e6e9f2);display:flex;flex-direction:column;gap:10px}' +
    '.v-scaling-laws-row{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center}' +
    '.v-scaling-laws-row label{font-size:13px;color:var(--muted,#8b93a7)}' +
    '.v-scaling-laws-row input[type=range]{accent-color:var(--accent,#7aa2ff);width:150px;max-width:100%}' +
    '.v-scaling-laws-btn{background:var(--bg-2,#171c2b);color:var(--fg,#e6e9f2);border:1px solid var(--line,#2a3144);border-radius:8px;padding:5px 11px;cursor:pointer;font:inherit}' +
    '.v-scaling-laws-btn:hover{border-color:var(--accent,#7aa2ff)}.v-scaling-laws-btn:focus-visible{outline:2px solid var(--accent,#7aa2ff)}' +
    '.v-scaling-laws-btn[aria-pressed=true]{background:var(--accent,#7aa2ff);color:#0b1020;border-color:transparent;font-weight:600}' +
    '.v-scaling-laws-cv{width:100%;display:block;border-radius:10px;border:1px solid var(--line,#2a3144)}' +
    '.v-scaling-laws-h{font-weight:600;font-size:13px;margin-top:4px}' +
    '.v-scaling-laws-stat{font-size:13px;color:var(--muted,#8b93a7)}.v-scaling-laws-stat b{color:var(--fg,#e6e9f2)}' +
    '.v-scaling-laws-toy{font-size:12px;color:var(--muted,#8b93a7);border-left:3px solid var(--accent2,#c792ea);padding-left:8px}';

  function L(N, D, E, a, b, ka, kb) { return E + ka / Math.pow(N, a) + kb / Math.pow(D, b); }

  AI.viz['scaling-laws'] = {
    title: "Bigger models, predictable gains",
    caption: "On log-log axes, loss falls along a straight line as you add parameters, data or compute; then see how to split a fixed budget.",
    height: 780,
    mount: function (el, ctx) {
      var st = document.createElement('style'); st.textContent = CSS; el.appendChild(st);
      var root = document.createElement('div'); root.className = 'v-scaling-laws-root'; el.appendChild(root);
      root.innerHTML =
        '<div class="v-scaling-laws-h">1. The power law: loss vs. scale (log-log)</div>' +
        '<div class="v-scaling-laws-row" role="group" aria-label="What to scale">' +
        Object.keys(MODES).map(function (k, i) { return '<button class="v-scaling-laws-btn v-scaling-laws-mode" data-m="' + k + '" aria-pressed="' + (i === 0) + '">' + MODES[k].name + '</button>'; }).join('') + '</div>' +
        '<canvas class="v-scaling-laws-cv v-scaling-laws-c1" role="img" aria-label="Log-log chart of loss versus scale"></canvas>' +
        '<div class="v-scaling-laws-row">' +
        '<label>Position <input class="v-scaling-laws-pos" type="range" min="0" max="100" value="50"></label>' +
        '<label>Exponent <input class="v-scaling-laws-exp" type="range" min="10" max="60" value="34"> <b class="v-scaling-laws-expv"></b></label>' +
        '<label>Irreducible floor <input class="v-scaling-laws-floor" type="range" min="0" max="250" value="169"> <b class="v-scaling-laws-floorv"></b></label></div>' +
        '<div class="v-scaling-laws-stat v-scaling-laws-s1"></div>' +
        '<div class="v-scaling-laws-h">2. Spend a fixed budget: model size vs. data (compute-optimal)</div>' +
        '<canvas class="v-scaling-laws-cv v-scaling-laws-c2" role="img" aria-label="Loss versus split of compute budget"></canvas>' +
        '<div class="v-scaling-laws-row">' +
        '<label>Budget (log10 FLOP) <input class="v-scaling-laws-bud" type="range" min="190" max="260" value="235"> <b class="v-scaling-laws-budv"></b></label>' +
        '<label>Split: bigger model &larr; &rarr; more data <input class="v-scaling-laws-split" type="range" min="0" max="100" value="80"></label>' +
        '<button class="v-scaling-laws-btn v-scaling-laws-opt">Jump to optimum</button>' +
        '<button class="v-scaling-laws-btn v-scaling-laws-reset">Reset</button></div>' +
        '<div class="v-scaling-laws-stat v-scaling-laws-s2"></div>' +
        '<div class="v-scaling-laws-stat"><b>What you\'re seeing:</b> chart 1 shows a "power law": the dashed straight line is the reducible part of the loss (the part more scale can remove); the solid curve adds a floor of irreducible loss, so it bends flat. Chart 2 fixes the compute budget (using the rule of thumb C &asymp; 6 x N x D) and asks how to split it: too big a model with too little data is wasteful, and so is the reverse.</div>' +
        '<div class="v-scaling-laws-toy">Schematic, not data. The curves come from a formula, L = E + A/N<sup>a</sup> + B/D<sup>b</sup>, with constants of the same size as the published Chinchilla paper (Hoffmann et al., 2022). Real laws differ by model family, dataset and loss; do not read exact numbers off this chart. (The often-quoted rule of about 20 tokens per parameter comes from the paper\'s own analysis; this simple formula gives a different ratio.)</div>';
      var q = function (s) { return root.querySelector(s); };
      var c1 = q('.v-scaling-laws-c1'), c2 = q('.v-scaling-laws-c2'), g1 = c1.getContext('2d'), g2 = c2.getContext('2d');
      var mode = 'N', W = 600, H1 = 300, H2 = 250;

      function pal() { var cs = getComputedStyle(el), v = function (n, d) { return cs.getPropertyValue(n).trim() || d; }; return { fg: v('--fg', '#e6e9f2'), muted: v('--muted', '#8b93a7'), accent: v('--accent', '#7aa2ff'), accent2: v('--accent2', '#c792ea'), good: v('--good', '#5fd39a'), bad: v('--bad', '#ff7a7a'), line: v('--line', '#2a3144'), bg2: v('--bg-2', '#171c2b') }; }
      function params() {
        var E = +q('.v-scaling-laws-floor').value / 100, ex = +q('.v-scaling-laws-exp').value / 100;
        var a = mode === 'D' ? A_EXP : ex, b = mode === 'D' ? ex : B_EXP;
        // keep the line anchored at a reference point when the exponent changes
        var ka = A0 * Math.pow(1e9, a - A_EXP), kb = B0 * Math.pow(Math.pow(10, 10.5), b - B_EXP);
        return { E: E, a: a, b: b, ka: ka, kb: kb };
      }
      function red(x, p) { // reducible loss at log10 scale x, for current mode
        if (mode === 'N') return p.ka / Math.pow(10, x * p.a);
        if (mode === 'D') return p.kb / Math.pow(10, x * p.b);
        return optAt(x, p).l - p.E;
      }
      function optAt(logC, p) { // numeric compute-optimal split at budget logC
        var best = { l: 1e9, n: 0 }, lo = 6, hi = logC - Math.log10(6) - 6, n, N, D, l;
        for (n = lo; n <= hi; n += 0.02) { N = Math.pow(10, n); D = Math.pow(10, logC) / (6 * N); l = L(N, D, p.E, A_EXP, B_EXP, A0, B0); if (l < best.l) best = { l: l, n: n }; }
        return best;
      }
      function setup(cv, h) { var w = Math.max(260, el.clientWidth - 2), dpr = window.devicePixelRatio || 1; cv.style.width = w + 'px'; cv.style.height = h + 'px'; cv.width = w * dpr; cv.height = h * dpr; var g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); return w; }

      function draw1() {
        var P = pal(), p = params(), m = MODES[mode], g = g1, w = W, h = H1, L0 = 52, R0 = 14, T0 = 16, B0_ = 42, i;
        g.clearRect(0, 0, w, h); g.fillStyle = P.bg2; g.fillRect(0, 0, w, h);
        var yl = Math.log10(0.02), yh = Math.log10(9);
        var X = function (x) { return L0 + (x - m.lo) / (m.hi - m.lo) * (w - L0 - R0); }, Y = function (v) { return T0 + (yh - Math.log10(Math.max(v, 1e-3))) / (yh - yl) * (h - T0 - B0_); };
        g.font = '11px system-ui'; g.textBaseline = 'middle';
        for (i = Math.ceil(m.lo); i <= m.hi; i++) { g.strokeStyle = P.line; g.beginPath(); g.moveTo(X(i), T0); g.lineTo(X(i), h - B0_); g.stroke(); g.fillStyle = P.muted; g.textAlign = 'center'; g.fillText('1e' + i, X(i), h - B0_ + 12); }
        [0.03, 0.1, 0.3, 1, 3, 9].forEach(function (v) { g.strokeStyle = P.line; g.beginPath(); g.moveTo(L0, Y(v)); g.lineTo(w - R0, Y(v)); g.stroke(); g.fillStyle = P.muted; g.textAlign = 'right'; g.fillText(String(v), L0 - 6, Y(v)); });
        g.fillStyle = P.fg; g.textAlign = 'center'; g.fillText(m.unit + '  (log scale)', (L0 + w - R0) / 2, h - 8);
        g.save(); g.translate(12, (T0 + h - B0_) / 2); g.rotate(-Math.PI / 2); g.fillText('loss (log scale)', 0, 0); g.restore();
        // floor
        g.setLineDash([2, 4]); g.strokeStyle = P.bad; g.beginPath(); g.moveTo(L0, Y(p.E)); g.lineTo(w - R0, Y(p.E)); g.stroke(); g.setLineDash([]);
        if (p.E > 0.03) { g.fillStyle = P.bad; g.textAlign = 'left'; g.fillText('irreducible floor E', L0 + 6, Y(p.E) - 8); }
        // reducible (straight) and total
        var step = (m.hi - m.lo) / 120, x;
        g.setLineDash([6, 4]); g.strokeStyle = P.accent; g.lineWidth = 2; g.beginPath();
        for (x = m.lo, i = 0; x <= m.hi + 1e-9; x += step, i++) { var rv = red(x, p); if (i) g.lineTo(X(x), Y(rv)); else g.moveTo(X(x), Y(rv)); } g.stroke(); g.setLineDash([]);
        g.strokeStyle = P.accent2; g.beginPath();
        for (x = m.lo, i = 0; x <= m.hi + 1e-9; x += step, i++) { var tv = red(x, p) + p.E; if (i) g.lineTo(X(x), Y(tv)); else g.moveTo(X(x), Y(tv)); } g.stroke(); g.lineWidth = 1;
        // legend
        g.textAlign = 'left'; g.fillStyle = P.accent; g.fillText('- - reducible loss (straight line = power law)', w - 280 > L0 ? w - 280 : L0 + 6, T0 + 8); g.fillStyle = P.accent2; g.fillText('— total loss = reducible + floor (illustrative)', w - 280 > L0 ? w - 280 : L0 + 6, T0 + 24);
        // marker
        var mx = m.lo + (+q('.v-scaling-laws-pos').value / 100) * (m.hi - m.lo), mr = red(mx, p);
        g.strokeStyle = P.fg; g.globalAlpha = 0.5; g.beginPath(); g.moveTo(X(mx), T0); g.lineTo(X(mx), h - B0_); g.stroke(); g.globalAlpha = 1;
        g.fillStyle = P.accent; g.beginPath(); g.arc(X(mx), Y(mr), 5, 0, 7); g.fill(); g.fillStyle = P.accent2; g.beginPath(); g.arc(X(mx), Y(mr + p.E), 5, 0, 7); g.fill();
        // slope
        var s = (Math.log10(red(mx + 0.5, p)) - Math.log10(red(mx - 0.5, p) )) / 1;
        var sl = -s;
        q('.v-scaling-laws-s1').innerHTML = '<b>' + m.name.toLowerCase() + ' = 10^' + mx.toFixed(1) + '</b> &rarr; reducible loss <b>' + mr.toFixed(3) + '</b>, total loss <b>' + (mr + p.E).toFixed(3) + '</b>. Slope on the log-log chart: <b>-' + sl.toFixed(2) + '</b>, so 10&times; more makes reducible loss ' + (Math.pow(10, sl)).toFixed(1) + '&times; smaller.' + (mode === 'C' ? ' (Compute line is the best split of each budget, so its slope is derived, not set.)' : '');
      }

      function draw2() {
        var P = pal(), p = params(), g = g2, w = W, h = H2, L0 = 52, R0 = 14, T0 = 14, B0_ = 40, i;
        var logC = +q('.v-scaling-laws-bud').value / 10; q('.v-scaling-laws-budv').textContent = '10^' + logC.toFixed(1);
        var lo = 6, hi = logC - Math.log10(6) - 6, ls = [], mn = 1e9, mxl = 0, n;
        for (n = lo; n <= hi + 1e-9; n += (hi - lo) / 160) { var N = Math.pow(10, n), D = Math.pow(10, logC) / (6 * N), l = L(N, D, p.E, A_EXP, B_EXP, A0, B0); ls.push([n, l]); mn = Math.min(mn, l); mxl = Math.max(mxl, l); }
        mxl = Math.min(mxl, mn + 1.6);
        var opt = optAt(logC, p);
        var X = function (v) { return L0 + (v - lo) / (hi - lo) * (w - L0 - R0); }, Y = function (v) { return T0 + (mxl - Math.min(v, mxl)) / (mxl - mn + 1e-9) * (h - T0 - B0_); };
        g.clearRect(0, 0, w, h); g.fillStyle = P.bg2; g.fillRect(0, 0, w, h); g.font = '11px system-ui'; g.textBaseline = 'middle';
        for (i = Math.ceil(lo); i <= hi; i++) { g.strokeStyle = P.line; g.beginPath(); g.moveTo(X(i), T0); g.lineTo(X(i), h - B0_); g.stroke(); g.fillStyle = P.muted; g.textAlign = 'center'; g.fillText('1e' + i, X(i), h - B0_ + 12); }
        g.fillStyle = P.fg; g.textAlign = 'center'; g.fillText('model size N (parameters, log scale)  →  data D = C / 6N shrinks as N grows', (L0 + w - R0) / 2, h - 8);
        g.save(); g.translate(12, (T0 + h - B0_) / 2); g.rotate(-Math.PI / 2); g.fillText('loss', 0, 0); g.restore();
        g.fillStyle = P.muted; g.textAlign = 'right'; g.fillText(mn.toFixed(2), L0 - 6, Y(mn)); g.fillText(mxl.toFixed(2), L0 - 6, Y(mxl));
        g.strokeStyle = P.accent2; g.lineWidth = 2; g.beginPath(); ls.forEach(function (pt, k) { if (k) g.lineTo(X(pt[0]), Y(pt[1])); else g.moveTo(X(pt[0]), Y(pt[1])); }); g.stroke(); g.lineWidth = 1;
        g.fillStyle = P.good; g.beginPath(); g.arc(X(opt.n), Y(opt.l), 6, 0, 7); g.fill(); g.textAlign = 'left'; g.fillText('compute-optimal', X(opt.n) + 9, Y(opt.l) - 10);
        // user split: slider 0..100 spans log N range
        var un = lo + (hi - lo) * (1 - (+q('.v-scaling-laws-split').value) / 100); // right = more data = smaller model
        var uN = Math.pow(10, un), uD = Math.pow(10, logC) / (6 * uN), ul = L(uN, uD, p.E, A_EXP, B_EXP, A0, B0);
        g.fillStyle = P.fg; g.beginPath(); g.arc(X(un), Y(ul), 6, 0, 7); g.fill(); g.textAlign = X(un) > w - 120 ? 'right' : 'left'; g.fillText('your split', X(un) + (X(un) > w - 120 ? -9 : 9), Y(ul) - 12 - (Math.abs(un - opt.n) < 0.8 ? 12 : 0));
        var oN = Math.pow(10, opt.n), oD = Math.pow(10, logC) / (6 * oN), fmt = function (v) { var e = Math.floor(Math.log10(v)); return (v / Math.pow(10, e)).toFixed(1) + 'e' + e; };
        q('.v-scaling-laws-s2').innerHTML = '<b>Your split:</b> N = ' + fmt(uN) + ' params, D = ' + fmt(uD) + ' tokens (' + (uD / uN).toFixed(0) + ' tokens per parameter), loss ' + ul.toFixed(3) + '. <b>Optimum:</b> N = ' + fmt(oN) + ', D = ' + fmt(oD) + ' (' + (oD / oN).toFixed(0) + ' tokens per parameter), loss ' + opt.l.toFixed(3) + '. Gap: ' + (ul - opt.l).toFixed(3) + '.';
        draw2.opt = un;
      }

      function labels() { var p = params(); q('.v-scaling-laws-expv').textContent = (mode === 'C' ? '(derived)' : (mode === 'N' ? p.a : p.b).toFixed(2)); q('.v-scaling-laws-floorv').textContent = p.E.toFixed(2); q('.v-scaling-laws-exp').disabled = mode === 'C'; q('.v-scaling-laws-exp').style.opacity = mode === 'C' ? 0.4 : 1; }
      function sync() { labels(); draw1(); draw2(); }
      function layout() { W = setup(c1, H1); setup(c2, H2); sync(); }
      function setExp() { q('.v-scaling-laws-exp').value = Math.round((mode === 'D' ? B_EXP : A_EXP) * 100); }
      root.querySelectorAll('.v-scaling-laws-mode').forEach(function (b) { b.addEventListener('click', function () { mode = b.getAttribute('data-m'); root.querySelectorAll('.v-scaling-laws-mode').forEach(function (o) { o.setAttribute('aria-pressed', o === b); }); setExp(); q('.v-scaling-laws-pos').value = 50; sync(); }); });
      root.querySelectorAll('input[type=range]').forEach(function (i) { i.addEventListener('input', sync); });
      q('.v-scaling-laws-opt').addEventListener('click', function () { var p = params(), logC = +q('.v-scaling-laws-bud').value / 10, hi = logC - Math.log10(6) - 6, o = optAt(logC, p); q('.v-scaling-laws-split').value = Math.round(100 * (1 - (o.n - 6) / (hi - 6))); sync(); });
      q('.v-scaling-laws-reset').addEventListener('click', function () { mode = 'N'; root.querySelectorAll('.v-scaling-laws-mode').forEach(function (o, k) { o.setAttribute('aria-pressed', k === 0); }); q('.v-scaling-laws-pos').value = 50; q('.v-scaling-laws-exp').value = 34; q('.v-scaling-laws-floor').value = 169; q('.v-scaling-laws-bud').value = 235; q('.v-scaling-laws-split').value = 80; sync(); });
      layout();
      if (ctx && ctx.onResize) ctx.onResize(layout);
      var ro = window.ResizeObserver ? new ResizeObserver(layout) : null; if (ro) ro.observe(el);
      return { destroy: function () { if (ro) ro.disconnect(); } };
    }
  };
})();
