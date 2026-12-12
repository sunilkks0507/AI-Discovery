(globalThis.AI = globalThis.AI || {}); AI.viz = AI.viz || {};
(function () {
  var W = 64, H = 48, T = 24, N = W * H * 3;

  function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function gauss(r) { var u = 0, v = 0; while (u === 0) u = r(); v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  // cumulative signal fraction alpha-bar(t), cosine schedule. ab(0)=1, ab(T)~0
  function ab(t) { var f = function (s) { return Math.pow(Math.cos((s / T + 0.008) / 1.008 * Math.PI / 2), 2); }; return t >= T ? 0.0004 : f(t) / f(0); }

  function drawScene() {
    var c = document.createElement('canvas'); c.width = W; c.height = H; var g = c.getContext('2d');
    var sky = g.createLinearGradient(0, 0, 0, H * 0.7); sky.addColorStop(0, '#5b8def'); sky.addColorStop(1, '#ffd9a0');
    g.fillStyle = sky; g.fillRect(0, 0, W, H);
    // sun with smiley face
    g.fillStyle = '#ffe14d'; g.beginPath(); g.arc(46, 12, 7, 0, 7); g.fill();
    g.fillStyle = '#7a4a00'; g.fillRect(43, 10, 2, 2); g.fillRect(48, 10, 2, 2);
    g.fillRect(43, 14, 1, 1); g.fillRect(44, 15, 4, 1); g.fillRect(49, 14, 1, 1);
    // mountains
    g.fillStyle = '#4a5a7a'; g.beginPath(); g.moveTo(0, 36); g.lineTo(14, 14); g.lineTo(30, 36); g.fill();
    g.fillStyle = '#3a4866'; g.beginPath(); g.moveTo(18, 38); g.lineTo(36, 18); g.lineTo(58, 38); g.fill();
    g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(14, 14); g.lineTo(10, 21); g.lineTo(14, 19); g.lineTo(18, 21); g.fill();
    g.beginPath(); g.moveTo(36, 18); g.lineTo(32, 25); g.lineTo(36, 23); g.lineTo(40, 25); g.fill();
    // grass + tree
    g.fillStyle = '#4caf6a'; g.fillRect(0, 34, W, H - 34);
    g.fillStyle = '#3a8f55'; g.fillRect(0, 42, W, 6);
    g.fillStyle = '#6b4226'; g.fillRect(8, 36, 2, 6);
    g.fillStyle = '#2f7a46'; g.beginPath(); g.arc(9, 34, 5, 0, 7); g.fill();
    var d = g.getImageData(0, 0, W, H).data, x = new Float32Array(N), i, j = 0;
    for (i = 0; i < W * H; i++) { x[j++] = d[i * 4] / 255 * 2 - 1; x[j++] = d[i * 4 + 1] / 255 * 2 - 1; x[j++] = d[i * 4 + 2] / 255 * 2 - 1; }
    return x;
  }

  function blur(x) {
    var o = new Float32Array(N), px, py, c, dx, dy, s, n, xx, yy;
    for (py = 0; py < H; py++) for (px = 0; px < W; px++) for (c = 0; c < 3; c++) {
      s = 0; n = 0;
      for (dy = -1; dy <= 1; dy++) for (dx = -1; dx <= 1; dx++) { xx = px + dx; yy = py + dy; if (xx >= 0 && xx < W && yy >= 0 && yy < H) { s += x[(yy * W + xx) * 3 + c]; n++; } }
      o[(py * W + px) * 3 + c] = s / n;
    }
    return o;
  }

  var CSS = '.v-diffusion-root{font:14px/1.45 system-ui,sans-serif;color:var(--fg,#e6e9f2);display:flex;flex-direction:column;gap:10px}' +
    '.v-diffusion-imgs{display:grid;grid-template-columns:1fr 1fr;gap:12px}' +
    '.v-diffusion-box{background:var(--bg-2,#171c2b);border:1px solid var(--line,#2a3144);border-radius:12px;padding:8px;text-align:center}' +
    '.v-diffusion-box canvas{width:100%;height:auto;image-rendering:pixelated;border-radius:6px;display:block;aspect-ratio:4/3}' +
    '.v-diffusion-lab{font-size:12px;color:var(--muted,#8b93a7);margin-top:4px}' +
    '.v-diffusion-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center}' +
    '.v-diffusion-row input[type=range]{flex:1;min-width:140px;accent-color:var(--accent,#7aa2ff)}' +
    '.v-diffusion-btn{background:var(--bg-2,#171c2b);color:var(--fg,#e6e9f2);border:1px solid var(--line,#2a3144);border-radius:8px;padding:6px 12px;cursor:pointer;font:inherit}' +
    '.v-diffusion-btn:hover{border-color:var(--accent,#7aa2ff)}.v-diffusion-btn:focus-visible{outline:2px solid var(--accent,#7aa2ff)}' +
    '.v-diffusion-btn.pri{background:var(--accent,#7aa2ff);color:#0b1020;border-color:transparent;font-weight:600}' +
    '.v-diffusion-bar{height:8px;border-radius:4px;background:var(--line,#2a3144);overflow:hidden;display:flex}' +
    '.v-diffusion-bar i{display:block;height:100%}' +
    '.v-diffusion-note{font-size:13px;color:var(--muted,#8b93a7)}.v-diffusion-note b{color:var(--fg,#e6e9f2)}' +
    '.v-diffusion-toy{font-size:12px;color:var(--muted,#8b93a7);border-left:3px solid var(--accent2,#c792ea);padding-left:8px}';

  AI.viz['diffusion'] = {
    title: "From picture to static, and back again",
    caption: "Drag the slider to bury a picture in noise, then press Denoise to watch it being rebuilt one small step at a time.",
    height: 520,
    mount: function (el, ctx) {
      var st = document.createElement('style'); st.textContent = CSS; el.appendChild(st);
      var root = document.createElement('div'); root.className = 'v-diffusion-root'; el.appendChild(root);
      root.innerHTML =
        '<div class="v-diffusion-imgs">' +
        '<div class="v-diffusion-box"><canvas width="' + W + '" height="' + H + '" class="v-diffusion-cx" aria-label="Current noisy image"></canvas><div class="v-diffusion-lab">Image at noise step t</div></div>' +
        '<div class="v-diffusion-box"><canvas width="' + W + '" height="' + H + '" class="v-diffusion-cg" aria-label="Model guess of clean image"></canvas><div class="v-diffusion-lab">The denoiser\'s current guess of the clean picture</div></div></div>' +
        '<div class="v-diffusion-bar" aria-hidden="true"><i class="v-diffusion-bs" style="background:var(--good,#5fd39a)"></i><i class="v-diffusion-bn" style="background:var(--bad,#ff7a7a)"></i></div>' +
        '<div class="v-diffusion-row"><label for="v-diffusion-t">Noise step t</label><input id="v-diffusion-t" class="v-diffusion-t" type="range" min="0" max="' + T + '" value="0" step="1"><b class="v-diffusion-tv">0 / ' + T + '</b></div>' +
        '<div class="v-diffusion-row"><button class="v-diffusion-btn pri v-diffusion-go">Denoise</button><button class="v-diffusion-btn v-diffusion-add">Add noise (forward)</button><button class="v-diffusion-btn v-diffusion-reset">Reset</button></div>' +
        '<div class="v-diffusion-note v-diffusion-desc"></div>' +
        '<div class="v-diffusion-note"><b>What you\'re seeing:</b> going right on the slider mixes in more random static (the "forward process"). Denoise runs the "reverse process": at each step the model guesses the clean picture, then removes a little noise toward that guess.</div>' +
        '<div class="v-diffusion-toy">Toy model. A real diffusion model is a huge neural network trained on millions of images to guess the noise. Here the "denoiser" is a hand-made stand-in that has memorised this one 64x48 picture, so you can see the steps clearly.</div>';
      var q = function (s) { return root.querySelector(s); };
      var cx = q('.v-diffusion-cx'), cg = q('.v-diffusion-cg'), slider = q('.v-diffusion-t');
      var gx = cx.getContext('2d'), gg = cg.getContext('2d');
      var clean = drawScene(), eps = new Float32Array(N), r = rng(7), i;
      for (i = 0; i < N; i++) eps[i] = gauss(r);
      var cur = new Float32Array(clean), guess = new Float32Array(clean), t = 0, timer = null, reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

      function paint(g, arr) {
        var im = g.createImageData(W, H), d = im.data, p, c;
        for (p = 0; p < W * H; p++) { for (c = 0; c < 3; c++) { var v = (arr[p * 3 + c] + 1) / 2; d[p * 4 + c] = Math.max(0, Math.min(255, v * 255)); } d[p * 4 + 3] = 255; }
        g.putImageData(im, 0, 0);
      }
      function forward(tt) {
        var a = ab(tt), s = Math.sqrt(a), n = Math.sqrt(1 - a), x = new Float32Array(N);
        for (var k = 0; k < N; k++) x[k] = s * clean[k] + n * eps[k];
        return x;
      }
      function desc(extra) {
        var a = ab(t), sig = Math.round(a * 100), noi = 100 - sig, msg;
        if (t === 0) msg = 'Clean picture: no noise yet.';
        else if (t < T * 0.35) msg = 'Light noise: you can still see the scene, like a grainy photo.';
        else if (t < T * 0.8) msg = 'Heavy noise: only blurry blobs of the scene survive.';
        else msg = 'Almost pure static: nearly nothing of the picture is left.';
        q('.v-diffusion-desc').innerHTML = '<b>t = ' + t + ' of ' + T + '</b> &middot; about ' + sig + '% picture and ' + noi + '% noise. ' + msg + (extra ? ' ' + extra : '');
        q('.v-diffusion-bs').style.width = sig + '%'; q('.v-diffusion-bn').style.width = noi + '%';
        q('.v-diffusion-tv').textContent = t + ' / ' + T; slider.value = t;
      }
      function show(extra) { paint(gx, cur); paint(gg, guess); desc(extra); }
      function stop() { if (timer) { clearTimeout(timer); timer = null; } q('.v-diffusion-go').textContent = 'Denoise'; }

      function stepReverse() {
        // one DDIM-style step t -> t-1 using a toy denoiser
        var a = ab(t), ap = ab(t - 1), bl = blur(cur), k, sa = Math.sqrt(a), sn = Math.sqrt(1 - a);
        for (k = 0; k < N; k++) {
          var x0 = Math.max(-1, Math.min(1, 0.12 * bl[k] + 0.88 * clean[k]));
          guess[k] = x0;
          var e = (cur[k] - sa * x0) / sn;
          cur[k] = Math.sqrt(ap) * x0 + Math.sqrt(1 - ap) * e;
        }
        t--;
      }
      function tick() {
        if (t <= 0) { stop(); show('Done: the picture has been rebuilt from static.'); return; }
        stepReverse(); show('Step: guess the clean image, remove a little noise.');
        timer = setTimeout(tick, reduce ? 120 : 260);
      }
      slider.addEventListener('input', function () { stop(); t = +slider.value; cur = forward(t); guess = t ? blur(cur) : new Float32Array(clean); show(); });
      q('.v-diffusion-add').addEventListener('click', function () { stop(); t = Math.min(T, t + 3); cur = forward(t); guess = blur(cur); show(); });
      q('.v-diffusion-go').addEventListener('click', function () {
        if (timer) { stop(); return; }
        if (t === 0) { t = T; cur = forward(T); }
        q('.v-diffusion-go').textContent = 'Pause'; tick();
      });
      q('.v-diffusion-reset').addEventListener('click', function () { stop(); t = 0; cur = new Float32Array(clean); guess = new Float32Array(clean); show(); });
      show();
      return { destroy: function () { stop(); } };
    }
  };
})();
