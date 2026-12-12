(globalThis.AI = globalThis.AI || {}); AI.viz = AI.viz || {};
(function () {
  var X = [0.6, 0.9], TARGET = 0.9, W0 = [0.15, 0.20, 0.25, 0.30, 0.40, 0.45];
  var sig = function (z) { return 1 / (1 + Math.exp(-z)); }, f = function (v, d) { return (v < 0 ? '' : '') + v.toFixed(d === undefined ? 3 : d); };

  var CSS = '.v-backprop-root{font:14px/1.45 system-ui,sans-serif;color:var(--fg,#e6e9f2);display:flex;flex-direction:column;gap:10px}' +
    '.v-backprop-row{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center}' +
    '.v-backprop-row label{font-size:13px;color:var(--muted,#8b93a7)}' +
    '.v-backprop-row input[type=range]{accent-color:var(--accent,#7aa2ff);width:130px}' +
    '.v-backprop-btn{background:var(--bg-2,#171c2b);color:var(--fg,#e6e9f2);border:1px solid var(--line,#2a3144);border-radius:8px;padding:6px 12px;cursor:pointer;font:inherit}' +
    '.v-backprop-btn:hover{border-color:var(--accent,#7aa2ff)}.v-backprop-btn:focus-visible{outline:2px solid var(--accent,#7aa2ff)}' +
    '.v-backprop-btn.pri{background:var(--accent,#7aa2ff);color:#0b1020;border-color:transparent;font-weight:600}' +
    '.v-backprop-svg{width:100%;height:auto;background:var(--bg-2,#171c2b);border:1px solid var(--line,#2a3144);border-radius:12px}' +
    '.v-backprop-panel{background:var(--bg-2,#171c2b);border:1px solid var(--line,#2a3144);border-radius:12px;padding:10px 12px;min-height:118px}' +
    '.v-backprop-panel h4{margin:0 0 4px;font-size:14px}.v-backprop-panel p{margin:2px 0;font-size:13px;color:var(--muted,#8b93a7)}' +
    '.v-backprop-panel code{display:block;font:12.5px/1.5 ui-monospace,Menlo,monospace;color:var(--fg,#e6e9f2);white-space:pre-wrap}' +
    '.v-backprop-note{font-size:13px;color:var(--muted,#8b93a7)}.v-backprop-note b{color:var(--fg,#e6e9f2)}';

  AI.viz['backprop'] = {
    title: "Learning from mistakes, one gradient at a time",
    caption: "Step through one full round of backpropagation on a tiny 2-2-1 network, with every number shown.",
    height: 620,
    mount: function (el, ctx) {
      var st = document.createElement('style'); st.textContent = CSS; el.appendChild(st);
      var root = document.createElement('div'); root.className = 'v-backprop-root'; el.appendChild(root);
      root.innerHTML =
        '<div class="v-backprop-row"><button class="v-backprop-btn pri v-backprop-next">Next step</button><button class="v-backprop-btn v-backprop-auto">Autoplay</button><button class="v-backprop-btn v-backprop-reset">Reset</button>' +
        '<label>Learning rate <input class="v-backprop-lr" type="range" min="1" max="30" value="10"> <b class="v-backprop-lrv">1.0</b></label><span class="v-backprop-note v-backprop-meta"></span></div>' +
        '<svg class="v-backprop-svg" viewBox="0 0 600 270" role="img" aria-label="A 2-2-1 neural network with numbers"></svg>' +
        '<div class="v-backprop-panel" aria-live="polite"></div>' +
        '<div class="v-backprop-note"><b>What you\'re seeing:</b> blue numbers are the forward pass (inputs flowing right), red numbers are gradients flowing back (how much each weight contributed to the error). Last step nudges every weight a little against its gradient, and the loss shrinks the next round. Sigmoid neurons, no biases, one training example (inputs 0.6 and 0.9, target 0.9), so all arithmetic fits on screen.</div>';
      var q = function (s) { return root.querySelector(s); }, svg = q('.v-backprop-svg'), panel = q('.v-backprop-panel');
      var w, step, round, losses, timer = null, reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      function lr() { return +q('.v-backprop-lr').value / 10; }

      function calc() {
        var c = {};
        c.z1 = w[0] * X[0] + w[1] * X[1]; c.z2 = w[2] * X[0] + w[3] * X[1]; c.a1 = sig(c.z1); c.a2 = sig(c.z2);
        c.zo = w[4] * c.a1 + w[5] * c.a2; c.y = sig(c.zo); c.loss = 0.5 * Math.pow(c.y - TARGET, 2);
        c.dy = c.y - TARGET; c.do_ = c.dy * c.y * (1 - c.y);
        c.g5 = c.do_ * c.a1; c.g6 = c.do_ * c.a2;
        c.dh1 = c.do_ * w[4] * c.a1 * (1 - c.a1); c.dh2 = c.do_ * w[5] * c.a2 * (1 - c.a2);
        c.g = [c.dh1 * X[0], c.dh1 * X[1], c.dh2 * X[0], c.dh2 * X[1], c.g5, c.g6];
        return c;
      }
      function reset() { stopAuto(); w = W0.slice(); step = 0; round = 1; losses = []; render(); }
      function stopAuto() { if (timer) { clearInterval(timer); timer = null; q('.v-backprop-auto').textContent = 'Autoplay'; } }

      var TXT = [
        function (c) { return ['Round ' + round + ': the starting point', 'Two inputs enter on the left. Each arrow has a weight (the numbers the network can change).', 'inputs: x1 = ' + X[0] + ', x2 = ' + X[1] + '    target = ' + TARGET]; },
        function (c) { return ['Forward 1: weighted sums into the hidden neurons', 'Multiply each input by its weight and add.', 'z_h1 = ' + f(w[0]) + '*' + X[0] + ' + ' + f(w[1]) + '*' + X[1] + ' = ' + f(c.z1) + '\nz_h2 = ' + f(w[2]) + '*' + X[0] + ' + ' + f(w[3]) + '*' + X[1] + ' = ' + f(c.z2)]; },
        function (c) { return ['Forward 2: squash with the sigmoid', 'The activation function turns each sum into a number between 0 and 1.', 'a_h1 = sigmoid(' + f(c.z1) + ') = ' + f(c.a1) + '\na_h2 = sigmoid(' + f(c.z2) + ') = ' + f(c.a2)]; },
        function (c) { return ['Forward 3: the output neuron', 'Same recipe once more, giving the network\'s prediction.', 'z_o = ' + f(w[4]) + '*' + f(c.a1) + ' + ' + f(w[5]) + '*' + f(c.a2) + ' = ' + f(c.zo) + '\ny = sigmoid(' + f(c.zo) + ') = ' + f(c.y)]; },
        function (c) { return ['Loss: how wrong was it?', 'Compare prediction to target. Half the squared difference is the loss we want to shrink.', 'loss = 0.5 * (y - target)^2 = 0.5 * (' + f(c.y) + ' - ' + TARGET + ')^2 = ' + f(c.loss, 4)]; },
        function (c) { return ['Backward 1: blame at the output', 'How much does the loss change if y changes, and then if the output sum z_o changes? (chain rule; sigmoid slope = y(1-y))', 'dL/dy = y - target = ' + f(c.dy) + '\ndelta_o = dL/dy * y(1-y) = ' + f(c.dy) + ' * ' + f(c.y * (1 - c.y)) + ' = ' + f(c.do_, 4)]; },
        function (c) { return ['Backward 2: gradients for the last two weights', 'A weight\'s gradient = blame at its destination x the value that came through it.', 'dL/dw5 = delta_o * a_h1 = ' + f(c.do_, 4) + ' * ' + f(c.a1) + ' = ' + f(c.g5, 4) + '\ndL/dw6 = delta_o * a_h2 = ' + f(c.do_, 4) + ' * ' + f(c.a2) + ' = ' + f(c.g6, 4)]; },
        function (c) { return ['Backward 3: pass the blame to the hidden neurons', 'The error flows back along the same arrows, scaled by each weight and the sigmoid slope.', 'delta_h1 = delta_o * w5 * a(1-a) = ' + f(c.do_, 4) + ' * ' + f(w[4]) + ' * ' + f(c.a1 * (1 - c.a1)) + ' = ' + f(c.dh1, 5) + '\ndelta_h2 = delta_o * w6 * a(1-a) = ' + f(c.do_, 4) + ' * ' + f(w[5]) + ' * ' + f(c.a2 * (1 - c.a2)) + ' = ' + f(c.dh2, 5)]; },
        function (c) { return ['Backward 4: gradients for the first four weights', 'Same rule: blame at the destination x the input that came through.', 'dL/dw1 = ' + f(c.g[0], 5) + '   dL/dw2 = ' + f(c.g[1], 5) + '\ndL/dw3 = ' + f(c.g[2], 5) + '   dL/dw4 = ' + f(c.g[3], 5)]; },
        function (c) { return ['Update: nudge every weight downhill', 'new weight = old weight - learning rate x gradient (gradient descent). Next round the loss should be smaller.', c.g.map(function (g, i) { return 'w' + (i + 1) + ': ' + f(w[i]) + ' - ' + lr().toFixed(1) + '*' + f(g, 4) + ' = ' + f(w[i] - lr() * g); }).join('\n')]; }
      ];

      function render() {
        var c = calc(), s = step, n = TXT.length;
        var P = { x: [[60, 85], [60, 185]], h: [[270, 85], [270, 185]], o: [450, 135] };
        var E = [[P.x[0], P.h[0], 0], [P.x[1], P.h[0], 1], [P.x[0], P.h[1], 2], [P.x[1], P.h[1], 3], [P.h[0], P.o, 4], [P.h[1], P.o, 5]];
        var gradStep = [8, 8, 8, 8, 6, 6];
        var h = '<defs><marker id="v-backprop-ar" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="var(--bad,#ff7a7a)"/></marker></defs>';
        E.forEach(function (e, i) {
          var a = e[0], b = e[1], mx = (a[0] + b[0]) / 2 + (i < 4 ? (i % 2 ? 22 : -22) * 0 : 0), my = (a[1] + b[1]) / 2, act = (s === 9) || (s === gradStep[i]) || (s === 1 && i < 4) || (s === 3 && i > 3);
          h += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="' + (act ? 'var(--accent,#7aa2ff)' : 'var(--line,#2a3144)') + '" stroke-width="' + (act ? 3 : 1.5) + '"/>';
          var tx = a[0] + (b[0] - a[0]) * (i < 4 ? 0.3 : 0.45) , ty = a[1] + (b[1] - a[1]) * (i < 4 ? 0.3 : 0.45);
          h += '<text x="' + tx + '" y="' + (ty - 5) + '" text-anchor="middle" font-size="12" fill="var(--accent,#7aa2ff)" style="paint-order:stroke" stroke="var(--bg-2,#171c2b)" stroke-width="4">w' + (i + 1) + '=' + f(w[i], 2) + '</text>';
          if (s >= gradStep[i] && s < 9 || s === 9) { if (s >= gradStep[i]) h += '<text x="' + tx + '" y="' + (ty + 12) + '" text-anchor="middle" font-size="11.5" fill="var(--bad,#ff7a7a)" style="paint-order:stroke" stroke="var(--bg-2,#171c2b)" stroke-width="4">∇ ' + f(c.g[i], 3) + '</text>'; }
        });
        function node(p, label, val, valcol, ring) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="26" fill="var(--bg,#0f1420)" stroke="' + (ring || 'var(--fg,#e6e9f2)') + '" stroke-width="2"/><text x="' + p[0] + '" y="' + (p[1] - 2) + '" text-anchor="middle" font-size="12" fill="var(--muted,#8b93a7)">' + label + '</text><text x="' + p[0] + '" y="' + (p[1] + 13) + '" text-anchor="middle" font-size="13" font-weight="600" fill="' + valcol + '">' + val + '</text>'; }
        var fw = 'var(--accent,#7aa2ff)';
        h += node(P.x[0], 'x1', X[0], fw) + node(P.x[1], 'x2', X[1], fw);
        h += node(P.h[0], 'h1', s >= 2 ? f(c.a1) : (s >= 1 ? 'z ' + f(c.z1, 2) : '?'), fw) + node(P.h[1], 'h2', s >= 2 ? f(c.a2) : (s >= 1 ? 'z ' + f(c.z2, 2) : '?'), fw);
        h += node(P.o, 'y', s >= 3 ? f(c.y) : '?', fw);
        h += '<text x="' + (P.o[0] + 34) + '" y="' + (P.o[1] - 6) + '" font-size="12" fill="var(--muted,#8b93a7)">target ' + TARGET + '</text>';
        if (s >= 4) h += '<text x="' + (P.o[0] + 34) + '" y="' + (P.o[1] + 12) + '" font-size="13" font-weight="600" fill="var(--good,#5fd39a)">loss ' + f(c.loss, 4) + '</text>';
        if (s >= 5) h += '<text x="' + P.o[0] + '" y="' + (P.o[1] + 46) + '" text-anchor="middle" font-size="12" fill="var(--bad,#ff7a7a)">δ ' + f(c.do_, 3) + '</text>';
        if (s >= 7) { h += '<text x="' + P.h[0][0] + '" y="' + (P.h[0][1] - 36) + '" text-anchor="middle" font-size="12" fill="var(--bad,#ff7a7a)">δ ' + f(c.dh1, 4) + '</text><text x="' + P.h[1][0] + '" y="' + (P.h[1][1] + 46) + '" text-anchor="middle" font-size="12" fill="var(--bad,#ff7a7a)">δ ' + f(c.dh2, 4) + '</text>'; }
        h += '<text x="10" y="260" font-size="11" fill="var(--muted,#8b93a7)">forward = blue &nbsp; gradient (∇) / delta (δ) = red</text>';
        svg.innerHTML = h.replace('&nbsp;', ' ');
        var t = TXT[s](c);
        panel.innerHTML = '<h4>Step ' + s + ' of ' + (n - 1) + ': ' + t[0] + '</h4><p>' + t[1] + '</p><code></code>';
        panel.querySelector('code').textContent = t[2];
        q('.v-backprop-lrv').textContent = lr().toFixed(1);
        q('.v-backprop-meta').textContent = 'Round ' + round + (losses.length ? ' | loss history: ' + losses.slice(-6).map(function (l) { return l.toFixed(4); }).join(' → ') : '');
      }
      function next() {
        var c = calc();
        if (step === 4 && (!losses.length || losses[losses.length - 1] !== c.loss || true)) losses.push(c.loss);
        if (step === 9) { for (var i = 0; i < 6; i++) w[i] -= lr() * c.g[i]; step = 0; round++; }
        else step++;
        render();
      }
      q('.v-backprop-next').addEventListener('click', function () { stopAuto(); next(); });
      q('.v-backprop-reset').addEventListener('click', reset);
      q('.v-backprop-lr').addEventListener('input', render);
      q('.v-backprop-auto').addEventListener('click', function () {
        if (timer) { stopAuto(); return; }
        q('.v-backprop-auto').textContent = 'Pause'; timer = setInterval(next, reduce ? 1800 : 1300);
      });
      reset();
      return { destroy: stopAuto };
    }
  };
})();
