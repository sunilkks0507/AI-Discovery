(globalThis.AI = globalThis.AI || {}); AI.viz = AI.viz || {};
(function () {
  var COLS = 8, ROWS = 6, ACT = [[0, -1], [1, 0], [0, 1], [-1, 0]], ARROW = ['↑', '→', '↓', '←'];
  var ALPHA = 0.5, GAMMA = 0.95, MAXSTEPS = 80;

  var CSS = '.v-rl-gridworld-root{font:14px/1.45 system-ui,sans-serif;color:var(--fg,#e6e9f2);display:flex;flex-direction:column;gap:10px}' +
    '.v-rl-gridworld-row{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center}' +
    '.v-rl-gridworld-row label{font-size:13px;color:var(--muted,#8b93a7)}' +
    '.v-rl-gridworld-row input[type=range]{accent-color:var(--accent,#7aa2ff);width:130px}' +
    '.v-rl-gridworld-btn{background:var(--bg-2,#171c2b);color:var(--fg,#e6e9f2);border:1px solid var(--line,#2a3144);border-radius:8px;padding:5px 11px;cursor:pointer;font:inherit}' +
    '.v-rl-gridworld-btn:hover{border-color:var(--accent,#7aa2ff)}.v-rl-gridworld-btn:focus-visible{outline:2px solid var(--accent,#7aa2ff)}' +
    '.v-rl-gridworld-btn[aria-pressed=true]{background:var(--accent,#7aa2ff);color:#0b1020;border-color:transparent;font-weight:600}' +
    '.v-rl-gridworld-cv{width:100%;display:block;border-radius:10px;border:1px solid var(--line,#2a3144);touch-action:none;cursor:crosshair}' +
    '.v-rl-gridworld-stat{font-size:13px;color:var(--muted,#8b93a7)}.v-rl-gridworld-stat b{color:var(--fg,#e6e9f2)}' +
    '.v-rl-gridworld-note{font-size:13px;color:var(--muted,#8b93a7)}.v-rl-gridworld-note b{color:var(--fg,#e6e9f2)}';

  function defaultMap() {
    var m = []; for (var y = 0; y < ROWS; y++) { m.push([]); for (var x = 0; x < COLS; x++) m[y].push('.'); }
    m[1][3] = '#'; m[2][3] = '#'; m[3][3] = '#'; m[4][5] = '#'; m[3][5] = '#';
    m[0][5] = 'P'; m[4][2] = 'P'; m[2][6] = 'P';
    m[0][7] = 'G'; return m;
  }

  AI.viz['rl-gridworld'] = {
    title: "A robot learns by trial and error",
    caption: "Paint walls, pits and a goal, then watch real Q-learning discover a path from reward alone.",
    height: 640,
    mount: function (el, ctx) {
      var st = document.createElement('style'); st.textContent = CSS; el.appendChild(st);
      var root = document.createElement('div'); root.className = 'v-rl-gridworld-root'; el.appendChild(root);
      var tools = [['#', 'Wall'], ['P', 'Pit'], ['G', 'Goal'], ['S', 'Start'], ['.', 'Erase']];
      root.innerHTML =
        '<div class="v-rl-gridworld-row" role="group" aria-label="Edit tool"><span class="v-rl-gridworld-stat">Paint:</span>' +
        tools.map(function (t, i) { return '<button class="v-rl-gridworld-btn v-rl-gridworld-tool" data-t="' + t[0] + '" aria-pressed="' + (i === 0) + '">' + t[1] + '</button>'; }).join('') + '</div>' +
        '<canvas class="v-rl-gridworld-cv v-rl-gridworld-grid" role="img" aria-label="Grid world with learned Q-values"></canvas>' +
        '<div class="v-rl-gridworld-row">' +
        '<button class="v-rl-gridworld-btn v-rl-gridworld-play" aria-pressed="false">Pause</button>' +
        '<button class="v-rl-gridworld-btn v-rl-gridworld-forget">Forget learning</button>' +
        '<button class="v-rl-gridworld-btn v-rl-gridworld-reset">Reset</button>' +
        '<label>Speed <input class="v-rl-gridworld-speed" type="range" min="0" max="100" value="45"></label>' +
        '<label>Explore (epsilon) <input class="v-rl-gridworld-eps" type="range" min="0" max="100" value="20"> <b class="v-rl-gridworld-epsv">0.20</b></label></div>' +
        '<div class="v-rl-gridworld-stat v-rl-gridworld-info"></div>' +
        '<canvas class="v-rl-gridworld-cv v-rl-gridworld-chart" style="cursor:default" role="img" aria-label="Reward per episode chart"></canvas>' +
        '<div class="v-rl-gridworld-note"><b>What you\'re seeing:</b> each cell is tinted by the best Q-value there (how good the agent thinks it is to be there); arrows show the best action so far. Reward: goal +10, pit -10, every step -0.1. With epsilon = 0.20 the agent explores 20% of the time at random, otherwise it exploits what it knows. The chart shows total reward per episode.</div>';
      var q = function (s) { return root.querySelector(s); };
      var cv = q('.v-rl-gridworld-grid'), ch = q('.v-rl-gridworld-chart'), g = cv.getContext('2d'), gc = ch.getContext('2d');
      var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      var map, start, Q, ax, ay, ep, epReward, steps, hist, tool = '#', playing = !reduce, raf = 0, last = 0, acc = 0, hover = null, size = { w: 600, cw: 60, h: 360 }, dragging = false;

      function pal() { var cs = getComputedStyle(el), v = function (n, d) { return cs.getPropertyValue(n).trim() || d; }; return { fg: v('--fg', '#e6e9f2'), muted: v('--muted', '#8b93a7'), accent: v('--accent', '#7aa2ff'), good: v('--good', '#5fd39a'), bad: v('--bad', '#ff7a7a'), line: v('--line', '#2a3144'), bg2: v('--bg-2', '#171c2b') }; }
      function findStart() { for (var y = 0; y < ROWS; y++) for (var x = 0; x < COLS; x++) if (map[y][x] === 'S') return [x, y]; return null; }
      function resetQ() { Q = []; for (var i = 0; i < COLS * ROWS; i++) Q.push([0, 0, 0, 0]); hist = []; ep = 0; epReward = 0; steps = 0; toStart(); }
      function toStart() { ax = start[0]; ay = start[1]; epReward = 0; steps = 0; }
      function loadDefault() { map = defaultMap(); map[5][0] = 'S'; start = findStart(); resetQ(); }
      function setStart() { var s = findStart(); if (!s) { map[5][0] = map[5][0] === '#' ? '#' : 'S'; s = findStart() || [0, 0]; } start = s; }
      function eps() { return +q('.v-rl-gridworld-eps').value / 100; }

      function step() {
        var s = ay * COLS + ax, a, e = eps();
        if (Math.random() < e) a = Math.floor(Math.random() * 4);
        else { var b = -1e9, c = []; for (var i = 0; i < 4; i++) { if (Q[s][i] > b + 1e-9) { b = Q[s][i]; c = [i]; } else if (Math.abs(Q[s][i] - b) <= 1e-9) c.push(i); } a = c[Math.floor(Math.random() * c.length)]; }
        var nx = ax + ACT[a][0], ny = ay + ACT[a][1];
        if (nx < 0 || ny < 0 || nx >= COLS || ny >= ROWS || map[ny][nx] === '#') { nx = ax; ny = ay; }
        var cell = map[ny][nx], r = -0.1, done = false;
        if (cell === 'G') { r = 10; done = true; } else if (cell === 'P') { r = -10; done = true; }
        var s2 = ny * COLS + nx, mx = done ? 0 : Math.max.apply(null, Q[s2]);
        Q[s][a] += ALPHA * (r + GAMMA * mx - Q[s][a]);
        epReward += r; steps++; ax = nx; ay = ny;
        if (done || steps >= MAXSTEPS) { hist.push(epReward); if (hist.length > 400) hist.shift(); ep++; toStart(); }
      }

      function layout() {
        var w = Math.max(240, el.clientWidth - 2), dpr = window.devicePixelRatio || 1, cw = Math.floor(w / COLS), h = cw * ROWS;
        size = { w: cw * COLS, cw: cw, h: h };
        cv.style.width = size.w + 'px'; cv.style.height = h + 'px'; cv.width = size.w * dpr; cv.height = h * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
        var chh = 110; ch.style.width = size.w + 'px'; ch.style.height = chh + 'px'; ch.width = size.w * dpr; ch.height = chh * dpr; gc.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      function draw() {
        var P = pal(), cw = size.cw, x, y, i;
        g.clearRect(0, 0, size.w, size.h);
        var mxq = 1; for (i = 0; i < Q.length; i++) mxq = Math.max(mxq, Math.abs(Math.max.apply(null, Q[i])));
        for (y = 0; y < ROWS; y++) for (x = 0; x < COLS; x++) {
          var c = map[y][x], px = x * cw, py = y * cw, qv = Math.max.apply(null, Q[y * COLS + x]);
          g.fillStyle = P.bg2; g.fillRect(px, py, cw, cw);
          if (c === '.' || c === 'S') {
            var k = Math.min(1, Math.abs(qv) / mxq);
            g.globalAlpha = 0.15 + 0.7 * k; g.fillStyle = qv >= 0 ? P.good : P.bad; if (k > 0.001) g.fillRect(px, py, cw, cw); g.globalAlpha = 1;
          }
          g.strokeStyle = P.line; g.strokeRect(px + 0.5, py + 0.5, cw - 1, cw - 1);
          g.textAlign = 'center'; g.textBaseline = 'middle';
          if (c === '#') { g.fillStyle = P.muted; g.fillRect(px + 2, py + 2, cw - 4, cw - 4); }
          else if (c === 'P') { g.fillStyle = P.bad; g.fillRect(px + 3, py + 3, cw - 6, cw - 6); g.fillStyle = '#fff'; g.font = 'bold ' + cw * 0.34 + 'px system-ui'; g.fillText('-10', px + cw / 2, py + cw / 2); }
          else if (c === 'G') { g.fillStyle = P.good; g.fillRect(px + 3, py + 3, cw - 6, cw - 6); g.fillStyle = '#06210f'; g.font = 'bold ' + cw * 0.34 + 'px system-ui'; g.fillText('+10', px + cw / 2, py + cw / 2); }
          else {
            var qs = Q[y * COLS + x], bi = 0; for (i = 1; i < 4; i++) if (qs[i] > qs[bi]) bi = i;
            if (qs[bi] !== 0 || qs.some(function (v) { return v !== 0; })) { g.fillStyle = P.fg; g.font = cw * 0.42 + 'px system-ui'; g.globalAlpha = 0.85; g.fillText(ARROW[bi], px + cw / 2, py + cw / 2 + 1); g.globalAlpha = 1; }
            if (c === 'S') { g.fillStyle = P.accent; g.font = 'bold ' + cw * 0.18 + 'px system-ui'; g.textAlign = 'left'; g.fillText('START', px + 4, py + cw * 0.14); }
          }
        }
        if (hover) { g.strokeStyle = P.accent; g.lineWidth = 2; g.strokeRect(hover[0] * cw + 1, hover[1] * cw + 1, cw - 2, cw - 2); g.lineWidth = 1; }
        // agent
        g.fillStyle = P.accent; g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(ax * cw + cw / 2, ay * cw + cw / 2, cw * 0.2, 0, 7); g.fill(); g.stroke(); g.lineWidth = 1;
        // chart
        var cwid = size.w, chh = 110, pad = 28; gc.clearRect(0, 0, cwid, chh);
        gc.fillStyle = P.bg2; gc.fillRect(0, 0, cwid, chh);
        gc.fillStyle = P.muted; gc.font = '11px system-ui'; gc.textAlign = 'left'; gc.textBaseline = 'alphabetic'; gc.fillText('episode reward (dots) and 20-episode average (line)', 8, 13);
        var lo = -12, hi = 12, ypos = function (v) { return 20 + (hi - v) / (hi - lo) * (chh - 28); };
        gc.strokeStyle = P.line; gc.beginPath(); gc.moveTo(pad, ypos(0)); gc.lineTo(cwid - 6, ypos(0)); gc.stroke();
        gc.textAlign = 'right'; gc.fillText('0', pad - 4, ypos(0) + 4); gc.fillText('+10', pad - 4, ypos(10) + 4); gc.fillText('-10', pad - 4, ypos(-10) + 4);
        var n = hist.length, xp = function (j) { return pad + (n <= 1 ? 0 : j / (n - 1)) * (cwid - pad - 10); };
        gc.fillStyle = P.muted; for (i = 0; i < n; i++) { gc.globalAlpha = 0.35; gc.fillRect(xp(i) - 1, ypos(Math.max(lo, Math.min(hi, hist[i]))) - 1, 2, 2); } gc.globalAlpha = 1;
        if (n > 2) { gc.strokeStyle = P.accent; gc.lineWidth = 2; gc.beginPath(); for (i = 0; i < n; i++) { var s0 = Math.max(0, i - 19), sum = 0; for (var j = s0; j <= i; j++) sum += hist[j]; var yy = ypos(Math.max(lo, Math.min(hi, sum / (i - s0 + 1)))); if (i) gc.lineTo(xp(i), yy); else gc.moveTo(xp(i), yy); } gc.stroke(); gc.lineWidth = 1; }
        var avg = n ? hist.slice(-20).reduce(function (a, b) { return a + b; }, 0) / Math.min(20, n) : 0;
        var info = '<b>Episodes:</b> ' + ep + ' &nbsp; <b>avg reward (last 20):</b> ' + avg.toFixed(1);
        if (hover && map[hover[1]][hover[0]] !== '#') { var qh = Q[hover[1] * COLS + hover[0]]; info += ' &nbsp;|&nbsp; <b>Q at cell</b> ' + ARROW.map(function (a, i) { return a + ' ' + qh[i].toFixed(2); }).join('  '); }
        q('.v-rl-gridworld-info').innerHTML = info;
      }

      function loop(ts) {
        raf = requestAnimationFrame(loop);
        var dt = Math.min(0.1, (ts - last) / 1000); last = ts;
        if (playing) { var sp = +q('.v-rl-gridworld-speed').value, rate = Math.round(Math.pow(10, sp / 100 * 3.2) * 0.6); acc += rate * dt; var n = Math.floor(acc); acc -= n; if (n > 600) n = 600; while (n-- > 0) step(); }
        draw();
      }
      function cellAt(e) { var r = cv.getBoundingClientRect(), x = Math.floor((e.clientX - r.left) / size.cw), y = Math.floor((e.clientY - r.top) / size.cw); return x >= 0 && y >= 0 && x < COLS && y < ROWS ? [x, y] : null; }
      function paint(c) {
        if (!c) return;
        var cur = map[c[1]][c[0]];
        if (tool === 'S') { if (cur === '#') return; for (var y = 0; y < ROWS; y++) for (var x = 0; x < COLS; x++) if (map[y][x] === 'S') map[y][x] = '.'; map[c[1]][c[0]] = 'S'; }
        else { if (cur === tool) return; if (cur === 'S') return; map[c[1]][c[0]] = tool; }
        start = findStart(); if (!start) { map[5][0] = 'S'; start = [0, 0]; if (map[5][0] === 'S') start = [0, 5]; }
        // edits change the world: restart learning so Q stays honest
        var h = hist; resetQ(); hist = h;
      }
      cv.addEventListener('pointerdown', function (e) { dragging = true; cv.setPointerCapture && cv.setPointerCapture(e.pointerId); paint(cellAt(e)); });
      cv.addEventListener('pointermove', function (e) { hover = cellAt(e); if (dragging && tool !== 'S') paint(hover); });
      cv.addEventListener('pointerup', function () { dragging = false; });
      cv.addEventListener('pointerleave', function () { hover = null; });
      root.querySelectorAll('.v-rl-gridworld-tool').forEach(function (b) { b.addEventListener('click', function () { tool = b.getAttribute('data-t'); root.querySelectorAll('.v-rl-gridworld-tool').forEach(function (o) { o.setAttribute('aria-pressed', o === b); }); }); });
      q('.v-rl-gridworld-play').addEventListener('click', function () { playing = !playing; this.textContent = playing ? 'Pause' : 'Play'; });
      q('.v-rl-gridworld-forget').addEventListener('click', function () { resetQ(); });
      q('.v-rl-gridworld-reset').addEventListener('click', function () { loadDefault(); q('.v-rl-gridworld-eps').value = 20; q('.v-rl-gridworld-speed').value = 45; q('.v-rl-gridworld-epsv').textContent = '0.20'; });
      q('.v-rl-gridworld-eps').addEventListener('input', function () { q('.v-rl-gridworld-epsv').textContent = eps().toFixed(2); });
      if (reduce) q('.v-rl-gridworld-play').textContent = 'Play';
      loadDefault(); layout();
      if (ctx && ctx.onResize) ctx.onResize(layout);
      var ro = window.ResizeObserver ? new ResizeObserver(layout) : null; if (ro) ro.observe(el);
      raf = requestAnimationFrame(loop);
      return { destroy: function () { cancelAnimationFrame(raf); if (ro) ro.disconnect(); } };
    }
  };
})();
