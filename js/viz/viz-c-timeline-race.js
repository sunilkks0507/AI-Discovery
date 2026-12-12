(globalThis.AI = globalThis.AI || {}); AI.viz = AI.viz || {};
(function () {
  // [name, year (fractional), log10 training compute in FLOP]. ROUGH orders of magnitude, in the spirit of Epoch AI's published
  // estimates; many are uncertain by a factor of several. Do not quote individual values.
  var PTS = [
    ['Perceptron', 1958, 6.0], ['LeNet-5', 1998, 12.4], ['AlexNet', 2012, 17.7], ['VGG16', 2014, 19.1], ['ResNet-152', 2015.9, 19.1],
    ['AlphaGo Lee', 2016.2, 21.3], ['AlphaGo Zero', 2017.8, 23.5], ['Transformer', 2017.5, 18.9], ['GPT-1', 2018.4, 19.2], ['BERT-Large', 2018.8, 20.5],
    ['GPT-2', 2019.1, 21.2], ['AlphaStar', 2019.8, 23.0], ['GPT-3', 2020.4, 23.5], ['AlphaFold 2', 2021.5, 21.7], ['Gopher', 2021.9, 23.8],
    ['Chinchilla', 2022.2, 23.8], ['PaLM', 2022.3, 24.4], ['LLaMA-65B', 2023.1, 23.7], ['GPT-4', 2023.2, 25.3], ['Gemini Ultra', 2023.9, 25.7],
    ['DeepSeek-V3', 2024.95, 24.5], ['Llama 3.1 405B', 2024.55, 25.6], ['Grok 3', 2025.1, 26.7]
  ];
  var Y0 = 1950, Y1 = 2026, LO = 4, HI = 28;
  var CSS = '.v-timeline-race-root{font:14px/1.45 system-ui,sans-serif;color:var(--fg,#e6e9f2);display:flex;flex-direction:column;gap:10px}' +
    '.v-timeline-race-row{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center}' +
    '.v-timeline-race-row input[type=range]{flex:1;min-width:180px;accent-color:var(--accent,#7aa2ff)}' +
    '.v-timeline-race-btn{background:var(--bg-2,#171c2b);color:var(--fg,#e6e9f2);border:1px solid var(--line,#2a3144);border-radius:8px;padding:5px 11px;cursor:pointer;font:inherit}' +
    '.v-timeline-race-btn:hover{border-color:var(--accent,#7aa2ff)}.v-timeline-race-btn:focus-visible{outline:2px solid var(--accent,#7aa2ff)}.v-timeline-race-btn.pri{background:var(--accent,#7aa2ff);color:#0b1020;border-color:transparent;font-weight:600}' +
    '.v-timeline-race-cv{width:100%;display:block;border-radius:12px;border:1px solid var(--line,#2a3144)}' +
    '.v-timeline-race-stat{font-size:13px;color:var(--muted,#8b93a7)}.v-timeline-race-stat b{color:var(--fg,#e6e9f2)}' +
    '.v-timeline-race-toy{font-size:12px;color:var(--muted,#8b93a7);border-left:3px solid var(--accent2,#c792ea);padding-left:8px}';

  function fmt(l) { var e = Math.floor(l); return (Math.pow(10, l - e)).toFixed(0) === '10' ? '1e' + (e + 1) : Math.pow(10, l - e).toFixed(1) + 'e' + e; }

  AI.viz['timeline-race'] = {
    title: "AI's appetite for compute, 1950 to 2026",
    caption: "Drag the year (or press Play) and watch landmark systems appear as the compute used to train them explodes.",
    height: 520,
    mount: function (el, ctx) {
      var st = document.createElement('style'); st.textContent = CSS; el.appendChild(st);
      var root = document.createElement('div'); root.className = 'v-timeline-race-root'; el.appendChild(root);
      root.innerHTML =
        '<canvas class="v-timeline-race-cv" role="img" aria-label="Log-scale chart of training compute of landmark AI systems by year"></canvas>' +
        '<div class="v-timeline-race-row"><button class="v-timeline-race-btn pri v-timeline-race-play">Play</button><label for="v-timeline-race-y">Year</label><input id="v-timeline-race-y" class="v-timeline-race-y" type="range" min="' + Y0 + '" max="' + Y1 + '" step="0.1" value="' + Y0 + '"><b class="v-timeline-race-yv">1950</b><button class="v-timeline-race-btn v-timeline-race-reset">Reset</button></div>' +
        '<div class="v-timeline-race-stat v-timeline-race-info"></div>' +
        '<div class="v-timeline-race-stat"><b>What you\'re seeing:</b> each dot is a landmark system, placed by when it appeared and roughly how many arithmetic operations (FLOP) went into training it. The vertical axis is logarithmic: every gridline is 10 times more than the one below it, so a straight climb means exponential growth. Note the year axis is stretched after 2010 so recent systems are readable. The dotted line is a guide, about 4 to 5 times more compute per year for frontier systems since around 2010.</div>' +
        '<div class="v-timeline-race-toy">Approximate, order-of-magnitude values, in the spirit of Epoch AI\'s published trends (source: Epoch AI, epoch.ai). Individual numbers are estimates, often uncertain by several times, and some recent ones are unconfirmed; trust the overall shape, not any single dot.</div>';
      var q = function (s) { return root.querySelector(s); }, cv = q('.v-timeline-race-cv'), g = cv.getContext('2d');
      var yr = Y0, W = 600, H = 380, raf = 0, last = 0, playing = false, reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      function pal() { var cs = getComputedStyle(el), v = function (n, d) { return cs.getPropertyValue(n).trim() || d; }; return { fg: v('--fg', '#e6e9f2'), muted: v('--muted', '#8b93a7'), accent: v('--accent', '#7aa2ff'), accent2: v('--accent2', '#c792ea'), good: v('--good', '#5fd39a'), line: v('--line', '#2a3144'), bg2: v('--bg-2', '#171c2b') }; }
      function layout() { W = Math.max(280, el.clientWidth - 2); H = W < 480 ? 360 : 420; var dpr = window.devicePixelRatio || 1; cv.style.width = W + 'px'; cv.style.height = H + 'px'; cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); draw(); }

      function draw() {
        var P = pal(), L = 46, R = 12, T = 12, B = 30, i;
        var pw = W - L - R, X = function (y) { return y < 2010 ? L + (y - Y0) / 60 * 0.28 * pw : L + 0.28 * pw + (y - 2010) / 16 * 0.72 * pw; }, Y = function (l) { return T + (HI - l) / (HI - LO) * (H - T - B); };
        g.clearRect(0, 0, W, H); g.fillStyle = P.bg2; g.fillRect(0, 0, W, H); g.font = '11px system-ui'; g.textBaseline = 'middle';
        for (i = LO; i <= HI; i += 4) { g.strokeStyle = P.line; g.beginPath(); g.moveTo(L, Y(i)); g.lineTo(W - R, Y(i)); g.stroke(); g.fillStyle = P.muted; g.textAlign = 'right'; g.fillText('1e' + i, L - 5, Y(i)); }
        [1950, 1970, 1990, 2010, 2015, 2020].forEach(function (i) { g.strokeStyle = P.line; g.beginPath(); g.moveTo(X(i), T); g.lineTo(X(i), H - B); g.stroke(); g.fillStyle = P.muted; g.textAlign = 'center'; g.fillText(String(i), X(i), H - B + 12); });
        g.fillStyle = P.muted; g.fillText('2026', X(2026) - 8, H - B + 12); g.save(); g.translate(11, (T + H - B) / 2); g.rotate(-Math.PI / 2); g.textAlign = 'center'; g.fillText('training compute (FLOP, log scale)', 0, 0); g.restore();
        // guide trend line
        var tl = function (y) { return 17.7 + (y - 2012) * Math.log10(4.5); };
        g.setLineDash([3, 5]); g.strokeStyle = P.accent2; g.globalAlpha = 0.8; g.beginPath(); var y0 = 2010, y1 = Math.min(yr, 2026);
        if (yr > 2010) { g.moveTo(X(y0), Y(tl(y0))); g.lineTo(X(y1), Y(Math.min(tl(y1), HI))); g.stroke(); } g.setLineDash([]); g.globalAlpha = 1;
        // points
        var shown = PTS.filter(function (p) { return p[1] <= yr; }), placed = [];
        shown.slice().sort(function (a, b) { return b[2] - a[2]; }).forEach(function () { });
        shown.forEach(function (p) {
          var age = yr - p[1], r = 4 + (age < 1 ? (1 - age) * 3 : 0), x = X(p[1]), y = Y(p[2]);
          g.fillStyle = age < 1 ? P.good : P.accent; g.globalAlpha = age < 1 ? 1 : 0.9; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.globalAlpha = 1;
        });
        g.font = '11px system-ui'; g.textBaseline = 'middle';
        shown.slice().sort(function (a, b) { return b[1] - a[1]; }).forEach(function (p) {
          var x = X(p[1]), y = Y(p[2]), w = g.measureText(p[0]).width, cands = [[8, 0, 'l'], [-8, 0, 'r'], [8, -13, 'l'], [-8, -13, 'r'], [8, 13, 'l'], [-8, 13, 'r'], [8, -26, 'l'], [8, 26, 'l']], ok = false, c, k;
          for (k = 0; k < cands.length && !ok; k++) {
            c = cands[k]; var rx = c[2] === 'l' ? x + c[0] : x + c[0] - w, ry = y + c[1] - 6;
            if (rx < L || rx + w > W - 2) continue;
            var bad = placed.some(function (b) { return rx < b[0] + b[2] + 2 && rx + w + 2 > b[0] && ry < b[1] + 12 && ry + 12 > b[1]; });
            if (!bad) { ok = true; placed.push([rx, ry, w]); g.fillStyle = yr - p[1] < 1 ? P.good : P.fg; g.textAlign = 'left'; g.fillText(p[0], rx, ry + 6); }
          }
        });
        // cursor
        g.strokeStyle = P.fg; g.globalAlpha = 0.5; g.beginPath(); g.moveTo(X(yr), T); g.lineTo(X(yr), H - B); g.stroke(); g.globalAlpha = 1;
        var latest = shown.length ? shown.slice().sort(function (a, b) { return b[1] - a[1]; })[0] : null, alex = 17.7;
        q('.v-timeline-race-yv').textContent = Math.floor(yr);
        var info = '<b>' + Math.floor(yr) + '</b>: ' + shown.length + ' of ' + PTS.length + ' landmark systems shown.';
        if (latest) { info += ' Latest: <b>' + latest[0] + '</b>, roughly ' + fmt(latest[2]) + ' FLOP'; if (latest[2] > alex + 0.5) info += ' (about ' + fmt(latest[2] - alex) + '&times; AlexNet)'; info += '.'; }
        q('.v-timeline-race-info').innerHTML = info;
      }
      function loop(ts) { raf = requestAnimationFrame(loop); var dt = Math.min(0.1, (ts - last) / 1000); last = ts; if (playing) { yr += dt * 4; if (yr >= Y1) { yr = Y1; stop(); } q('.v-timeline-race-y').value = yr; draw(); } }
      function stop() { playing = false; q('.v-timeline-race-play').textContent = 'Play'; }
      q('.v-timeline-race-play').addEventListener('click', function () { if (playing) { stop(); return; } if (yr >= Y1) yr = Y0; if (reduce) { yr = Y1; q('.v-timeline-race-y').value = yr; draw(); return; } playing = true; this.textContent = 'Pause'; });
      q('.v-timeline-race-y').addEventListener('input', function () { stop(); yr = +this.value; draw(); });
      q('.v-timeline-race-reset').addEventListener('click', function () { stop(); yr = Y0; q('.v-timeline-race-y').value = yr; draw(); });
      layout(); if (ctx && ctx.onResize) ctx.onResize(layout);
      var ro = window.ResizeObserver ? new ResizeObserver(layout) : null; if (ro) ro.observe(el);
      raf = requestAnimationFrame(loop);
      return { destroy: function () { cancelAnimationFrame(raf); if (ro) ro.disconnect(); } };
    }
  };
})();
