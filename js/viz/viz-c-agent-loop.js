(globalThis.AI = globalThis.AI || {}); AI.viz = AI.viz || {};
(function () {
  var TOOLS = ['search', 'calculator', 'code', 'files'];
  var TASKS = [
    { name: 'Tip calculator', goal: 'Split a $64.50 dinner bill with an 18% tip between 3 people.',
      its: [
        { think: 'I need the total with tip first. Arithmetic is better done by a calculator than guessed.', tool: 'calculator', input: '64.50 * 1.18', obs: '76.11' },
        { think: 'Now divide that total among 3 people.', tool: 'calculator', input: '76.11 / 3', obs: '25.37' }],
      done: 'Each person pays about $25.37 (total $76.11 including the tip).' },
    { name: 'Who wrote it?', goal: 'Who wrote Pride and Prejudice, and how many years ago was it published?',
      its: [
        { think: 'This is a factual lookup. I should search rather than rely on memory alone.', tool: 'search', input: 'Pride and Prejudice author publication year', obs: 'Pride and Prejudice, by Jane Austen, was published in 1813.' },
        { think: 'I have the year. The question asks how many years ago; I will compute against 2026.', tool: 'calculator', input: '2026 - 1813', obs: '213' }],
      done: 'Jane Austen wrote it, published in 1813: about 213 years ago.' },
    { name: 'Find the TODOs', goal: 'Count the TODO comments in my project and name the file with the most.',
      its: [
        { think: 'First I need to know what files exist in the project.', tool: 'files', input: 'list ./project', obs: 'app.py, utils.py, README.md' },
        { think: 'Searching text across files is easiest with a short script.', tool: 'code', input: "grep -c TODO app.py utils.py", obs: 'app.py: 5\nutils.py: 2' },
        { think: 'I have counts for both files, so I can total them.', tool: 'calculator', input: '5 + 2', obs: '7' }],
      done: 'There are 7 TODOs; app.py has the most (5). (Illustrative project.)' }
  ];
  var ERR = { search: 'Error: search service timed out.', calculator: 'Error: could not parse expression.', code: 'Error: command failed (exit code 1).', files: 'Error: permission denied / path not found.' };
  var NODES = [['goal', 'Goal', 60, 40], ['think', 'Think', 200, 40], ['choose', 'Choose tool', 340, 40], ['act', 'Act', 340, 140], ['observe', 'Observe', 200, 140], ['done', 'Done', 60, 140]];
  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }

  var CSS = '.v-agent-loop-root{font:14px/1.45 system-ui,sans-serif;color:var(--fg,#e6e9f2);display:flex;flex-direction:column;gap:10px}' +
    '.v-agent-loop-row{display:flex;flex-wrap:wrap;gap:8px 10px;align-items:center}' +
    '.v-agent-loop-btn{background:var(--bg-2,#171c2b);color:var(--fg,#e6e9f2);border:1px solid var(--line,#2a3144);border-radius:8px;padding:5px 11px;cursor:pointer;font:inherit}' +
    '.v-agent-loop-btn:hover{border-color:var(--accent,#7aa2ff)}.v-agent-loop-btn:focus-visible{outline:2px solid var(--accent,#7aa2ff)}' +
    '.v-agent-loop-btn[aria-pressed=true]{background:var(--accent,#7aa2ff);color:#0b1020;border-color:transparent;font-weight:600}' +
    '.v-agent-loop-btn.err[aria-pressed=true]{background:var(--bad,#ff7a7a)}.v-agent-loop-btn:disabled{opacity:.45;cursor:default}' +
    '.v-agent-loop-svg{width:100%;height:auto;background:var(--bg-2,#171c2b);border:1px solid var(--line,#2a3144);border-radius:12px}' +
    '.v-agent-loop-log{background:var(--bg-2,#171c2b);border:1px solid var(--line,#2a3144);border-radius:12px;padding:8px 10px;min-height:150px;max-height:230px;overflow:auto;font-size:13px}' +
    '.v-agent-loop-ev{margin:4px 0;padding-left:8px;border-left:3px solid var(--line,#2a3144)}.v-agent-loop-ev code{font:12px ui-monospace,Menlo,monospace;white-space:pre-wrap}' +
    '.v-agent-loop-ev small{color:var(--muted,#8b93a7);text-transform:uppercase;letter-spacing:.05em;font-size:10.5px;display:block}' +
    '.v-agent-loop-ev.think{border-color:var(--accent2,#c792ea)}.v-agent-loop-ev.choose,.v-agent-loop-ev.act{border-color:var(--accent,#7aa2ff)}.v-agent-loop-ev.observe{border-color:var(--good,#5fd39a)}.v-agent-loop-ev.bad{border-color:var(--bad,#ff7a7a)}.v-agent-loop-ev.done{border-color:var(--good,#5fd39a);font-weight:600}' +
    '.v-agent-loop-wrong{font-size:12.5px;color:var(--muted,#8b93a7)}.v-agent-loop-wrong b{color:var(--fg,#e6e9f2)}.v-agent-loop-wrong .hl{color:var(--bad,#ff7a7a);font-weight:600}' +
    '.v-agent-loop-note{font-size:13px;color:var(--muted,#8b93a7)}.v-agent-loop-note b{color:var(--fg,#e6e9f2)}' +
    '.v-agent-loop-toy{font-size:12px;color:var(--muted,#8b93a7);border-left:3px solid var(--accent2,#c792ea);padding-left:8px}';

  AI.viz['agent-loop'] = {
    title: "The agent loop: think, act, observe, repeat",
    caption: "Pick a task and step through how an AI agent works toward a goal with tools, then break a tool to see recovery.",
    height: 680,
    mount: function (el, ctx) {
      var st = document.createElement('style'); st.textContent = CSS; el.appendChild(st);
      var root = document.createElement('div'); root.className = 'v-agent-loop-root'; el.appendChild(root);
      root.innerHTML =
        '<div class="v-agent-loop-row" role="group" aria-label="Task">' + TASKS.map(function (t, i) { return '<button class="v-agent-loop-btn v-agent-loop-task" data-i="' + i + '" aria-pressed="' + (i === 0) + '">' + t.name + '</button>'; }).join('') + '</div>' +
        '<div class="v-agent-loop-note v-agent-loop-goal"></div>' +
        '<svg class="v-agent-loop-svg" viewBox="0 0 560 200" role="img" aria-label="Agent loop diagram"></svg>' +
        '<div class="v-agent-loop-row"><button class="v-agent-loop-btn v-agent-loop-step">Step</button><button class="v-agent-loop-btn v-agent-loop-auto">Autoplay</button>' +
        '<button class="v-agent-loop-btn err v-agent-loop-inj" aria-pressed="false">Inject an error</button><button class="v-agent-loop-btn v-agent-loop-reset">Reset</button><span class="v-agent-loop-note v-agent-loop-meta"></span></div>' +
        '<div class="v-agent-loop-log" aria-live="polite"></div>' +
        '<div class="v-agent-loop-wrong"><b>Where agents go wrong:</b> <span data-k="tool">picking the wrong tool</span> &middot; <span data-k="input">a badly formed input</span> &middot; <span data-k="fail" >a tool that fails</span> &middot; <span data-k="halluc">trusting a wrong observation</span> &middot; <span data-k="loop">looping forever (so there is a step budget)</span></div>' +
        '<div class="v-agent-loop-note"><b>What you\'re seeing:</b> the agent keeps cycling through Think, Choose tool, Act, Observe until it decides the goal is met. Press Inject an error to make the next tool call fail, then see it read the error and try again.</div>' +
        '<div class="v-agent-loop-toy">Illustrative: scripted traces written to look like a typical agent run, not output from a live model. Real agents are less tidy.</div>';
      var q = function (s) { return root.querySelector(s); }, svg = q('.v-agent-loop-svg'), log = q('.v-agent-loop-log');
      var task = 0, ev, pos, active, tool, inject, timer = null, errMode, budgetUsed, reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

      function reset() { stopAuto(); ev = [{ k: 'goal', t: 'Goal: ' + TASKS[task].goal }]; pos = 'goal'; active = 'goal'; tool = null; inject = false; errMode = null; budgetUsed = 0; q('.v-agent-loop-inj').setAttribute('aria-pressed', 'false'); q('.v-agent-loop-step').disabled = false; q('.v-agent-loop-goal').innerHTML = '<b>Task:</b> ' + esc(TASKS[task].goal); iter = 0; sub = 0; rec = false; render(); }
      function stopAuto() { if (timer) { clearInterval(timer); timer = null; q('.v-agent-loop-auto').textContent = 'Autoplay'; } }
      var iter = 0, sub = 0, rec = false, failed = false;
      // sub-steps: 0 think, 1 choose, 2 act, 3 observe
      function add(k, t, cls) { ev.push({ k: k, t: t, cls: cls }); active = k; }
      function step() {
        var T = TASKS[task];
        if (iter >= T.its.length) {
          if (active === 'done') return;
          add('done', 'Done: ' + T.done); q('.v-agent-loop-step').disabled = true; stopAuto(); render(); return;
        }
        var it = T.its[iter];
        if (sub === 0) { add('think', rec ? 'That tool call failed. I will read the error and try the same step again, more carefully. Goal: ' + it.think : it.think); sub = 1; }
        else if (sub === 1) { add('choose', 'Use the ' + it.tool + ' tool.'); tool = it.tool; sub = 2; }
        else if (sub === 2) { add('act', 'Call ' + it.tool + '("' + it.input + '")'); sub = 3; }
        else {
          budgetUsed++;
          if (inject && !rec) { inject = false; q('.v-agent-loop-inj').setAttribute('aria-pressed', 'false'); add('observe', ERR[it.tool], 'bad'); errMode = it.tool; rec = true; sub = 0; }
          else { add('observe', it.obs); rec = false; errMode = null; sub = 0; iter++; }
        }
        render();
      }
      function render() {
        var h = '<defs><marker id="v-agent-loop-ar" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="var(--muted,#8b93a7)"/></marker></defs>';
        var P = {}; NODES.forEach(function (n) { P[n[0]] = n; });
        [['goal', 'think'], ['think', 'choose'], ['choose', 'act'], ['act', 'observe'], ['observe', 'think'], ['observe', 'done']].forEach(function (e, i) {
          var a = P[e[0]], b = P[e[1]], dx = b[2] - a[2], dy = b[3] - a[3], len = Math.hypot(dx, dy) || 1, o = 36;
          var dashed = e[1] === 'done';
          h += '<line x1="' + (a[2] + dx / len * (a[2] === b[2] ? 20 : o)) + '" y1="' + (a[3] + dy / len * (a[2] === b[2] ? 20 : 16)) + '" x2="' + (b[2] - dx / len * (a[2] === b[2] ? 20 : o + 6)) + '" y2="' + (b[3] - dy / len * (a[2] === b[2] ? 28 : 16)) + '" stroke="var(--muted,#8b93a7)" stroke-width="1.5" ' + (dashed ? 'stroke-dasharray="4 4" ' : '') + 'marker-end="url(#v-agent-loop-ar)"/>';
        });
        h += '<text x="130" y="100" font-size="11" fill="var(--muted,#8b93a7)" text-anchor="middle">repeat until goal met</text>';
        NODES.forEach(function (n) {
          var on = active === n[0], bad = on && n[0] === 'observe' && errMode;
          h += '<rect x="' + (n[2] - 42) + '" y="' + (n[3] - 18) + '" width="84" height="36" rx="10" fill="' + (on ? (bad ? 'var(--bad,#ff7a7a)' : 'var(--accent,#7aa2ff)') : 'var(--bg,#0f1420)') + '" stroke="' + (on ? 'none' : 'var(--line,#2a3144)') + '" stroke-width="1.5"/><text x="' + n[2] + '" y="' + (n[3] + 5) + '" text-anchor="middle" font-size="13" font-weight="600" fill="' + (on ? '#0b1020' : 'var(--fg,#e6e9f2)') + '">' + n[1] + '</text>';
        });
        TOOLS.forEach(function (t, i) { var on = tool === t && (active === 'choose' || active === 'act'), x = 420 + (i % 2) * 62, y = 100 + Math.floor(i / 2) * 44;
          h += '<rect x="' + x + '" y="' + y + '" width="56" height="34" rx="8" fill="' + (on ? 'var(--accent2,#c792ea)' : 'var(--bg,#0f1420)') + '" stroke="var(--line,#2a3144)"/><text x="' + (x + 28) + '" y="' + (y + 21) + '" text-anchor="middle" font-size="11" fill="' + (on ? '#0b1020' : 'var(--fg,#e6e9f2)') + '">' + t + '</text>'; });
        h += '<text x="420" y="92" font-size="11" fill="var(--muted,#8b93a7)">tools available</text>';
        svg.innerHTML = h;
        log.innerHTML = ev.map(function (e) { return '<div class="v-agent-loop-ev ' + e.k + (e.cls ? ' ' + e.cls : '') + '"><small>' + e.k + (e.cls ? ' (failed)' : '') + '</small><code>' + esc(e.t) + '</code></div>'; }).join('');
        log.scrollTop = log.scrollHeight;
        q('.v-agent-loop-meta').textContent = 'Tool calls used: ' + budgetUsed + ' / budget 8';
        root.querySelectorAll('[data-k]').forEach(function (s) { s.className = (s.getAttribute('data-k') === 'fail' && errMode) ? 'hl' : ''; });
      }
      root.querySelectorAll('.v-agent-loop-task').forEach(function (b) { b.addEventListener('click', function () { task = +b.getAttribute('data-i'); root.querySelectorAll('.v-agent-loop-task').forEach(function (o) { o.setAttribute('aria-pressed', o === b); }); reset(); }); });
      q('.v-agent-loop-step').addEventListener('click', function () { stopAuto(); step(); });
      q('.v-agent-loop-reset').addEventListener('click', reset);
      q('.v-agent-loop-inj').addEventListener('click', function () { inject = !inject; this.setAttribute('aria-pressed', inject); });
      q('.v-agent-loop-auto').addEventListener('click', function () { if (timer) { stopAuto(); return; } q('.v-agent-loop-auto').textContent = 'Pause'; timer = setInterval(step, reduce ? 1600 : 1100); });
      reset();
      return { destroy: stopAuto };
    }
  };
})();
