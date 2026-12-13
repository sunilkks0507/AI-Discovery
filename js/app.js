/* The Story of AI — app shell: router + page renderers. Vanilla JS, no deps. */
(function () {
  'use strict';
  const AI = window.AI;
  AI.finalize();
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const main = $('#main');
  const CAT = { theory: '#a78bfa', hardware: '#f59e0b', algorithm: '#22d3ee', model: '#34d399', product: '#f472b6', policy: '#60a5fa', safety: '#f87171', winter: '#94a3b8', milestone: '#fbbf24', science: '#2dd4bf' };
  const CATN = { theory: 'Theory', hardware: 'Hardware', algorithm: 'Algorithm', model: 'Model', product: 'Product', policy: 'Policy', safety: 'Safety', winter: 'Winter', milestone: 'Milestone', science: 'Science' };
  const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  const eraOf = id => AI.get('eras', id);
  const eraColor = id => (eraOf(id) || {}).color || '#7c5cff';
  const link = (col, id, label) => `<a class="chip" href="#/${col}/${esc(id)}">${esc(label)}</a>`;
  const personChip = id => { const p = AI.get('people', id); return p ? link('person', id, p.name) : ''; };
  const conceptChip = id => { const c = AI.get('concepts', id); return c ? link('concept', id, c.name) : ''; };
  const chipsOf = (ids, fn) => { const h = (ids || []).map(fn).filter(Boolean).join(''); return h ? `<div class="chips">${h}</div>` : ''; };
  const KIND = { paper: 'Paper', book: 'Book', article: 'Article', official: 'Official', wiki: 'Wikipedia', video: 'Video', course: 'Course', data: 'Data', museum: 'Museum', interview: 'Interview' };
  const srcList = (src, title = 'Sources') => !src || !src.length ? '' : `<div class="box sources"><h4>${esc(title)}</h4><ul>${src.map(s => `<li><span class="k">${esc(KIND[s.k] || s.k || 'link')}</span><a href="${esc(s.u)}" target="_blank" rel="noopener noreferrer">${esc(s.t)}</a>${s.unverified ? ' <span class="k" title="This link could not be confirmed">unverified link</span>' : ''}</li>`).join('')}</ul></div>`;
  const p = t => (Array.isArray(t) ? t : [t]).filter(Boolean).map(x => `<p>${esc(x)}</p>`).join('');
  const callout = (cls, title, text) => text ? `<div class="callout ${cls}"><b class="t">${title}</b>${esc(text)}</div>` : '';
  const fc = x => x && x.checked ? `<span class="chip ok" title="Key claims verified against web sources (${esc(x.checked)})">✓ fact-checked</span>` : (x && x.confidence === 'medium' ? '<span class="chip warnc" title="Some details could not be fully verified">~ partly verified</span>' : '');
  const yr = n => (n < 0 ? Math.abs(n) + ' BCE' : String(n));
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

  /* ------------------------------------------------------------ nav */
  const NAV = [['story', 'Story'], ['timeline', 'Timeline'], ['concepts', 'Concepts'], ['people', 'People'], ['papers', 'Papers'], ['capabilities', 'Capabilities'], ['models', 'Models'], ['society', 'Society'], ['futures', 'Frontiers'], ['learn', 'Learn more'], ['factcheck', 'Fact-check'], ['about', 'About & sources']];
  $('#nav').innerHTML = NAV.map(([k, l]) => `<a href="#/${k}" data-k="${k}">${l}</a>`).join('');
  $('#menuBtn').onclick = () => { const o = $('#nav').classList.toggle('open'); $('#menuBtn').setAttribute('aria-expanded', o); };
  $('#themeBtn').onclick = () => { const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = t; store.set('ai-theme', t); try { localStorage.setItem('ai-theme', t); } catch (e) {} route(true); };
  const total = AI.timeline.length + AI.people.length + AI.concepts.length + AI.papers.length;

  $('#foot').innerHTML = `<p><b>The Story of AI</b> — an open, educational project. Every page cites its sources and points to trusted places to learn more.</p>
  <p>Content was drafted and organised by AI agents and is provided for education; verify important facts with the linked primary sources. Found an error? Open an issue on the repository.</p>
  <p>${AI.timeline.length} events · ${AI.concepts.length} concepts · ${AI.people.length} people · ${AI.papers.length} papers · ${AI.models.length} models · ${AI.glossary.length} glossary terms</p>`;

  /* --------------------------------------------------------- viz mount */
  let activeViz = [];
  function mountViz(key, host) {
    const v = AI.viz[key];
    if (!v) return false;
    const cs = getComputedStyle(document.documentElement);
    const g = n => cs.getPropertyValue(n).trim();
    const ctx = { isDark: document.documentElement.dataset.theme !== 'light', colors: { bg: g('--bg'), fg: g('--fg'), muted: g('--muted'), accent: g('--accent'), accent2: g('--accent-2'), good: g('--good'), bad: g('--bad'), grid: g('--line') }, onResize: cb => { const ro = new ResizeObserver(() => cb()); ro.observe(host); activeViz.push({ destroy: () => ro.disconnect() }); } };
    host.innerHTML = `<div class="viz"><div class="viz-h"><b>${esc(v.title || key)}</b><span>${esc(v.caption || '')}</span></div><div class="viz-body" style="min-height:${v.height || 300}px"></div></div>`;
    try { const r = v.mount($('.viz-body', host), ctx); if (r) activeViz.push(r); } catch (e) { console.error('viz', key, e); $('.viz-body', host).innerHTML = '<p class="empty">This visual failed to load.</p>'; }
    return true;
  }
  const vizHost = key => AI.viz[key] ? `<div data-viz="${esc(key)}"></div>` : '';
  function cleanup() { activeViz.forEach(v => { try { v.destroy && v.destroy(); } catch (e) {} }); activeViz = []; if (heroStop) { heroStop(); heroStop = null; } }
  let heroStop = null;

  /* ----------------------------------------------------------- pages */
  const pages = {};
  function pageHead(title, sub, color) { return `<div class="page-h" style="--c:${color || 'var(--accent)'}"><div class="wrap"><h1>${title}</h1>${sub ? `<p class="lead">${sub}</p>` : ''}</div></div>`; }

  /* HOME */
  const PATH = ['what-is-ai', 'machine-learning', 'neural-network', 'gradient-descent', 'backpropagation', 'cnn', 'word-embeddings', 'self-attention', 'transformer', 'language-model', 'rlhf', 'reasoning-models', 'agents-tool-use'];
  pages.home = () => {
    const eras = AI.eras, span = 1;
    const path = PATH.map(id => AI.get('concepts', id)).filter(Boolean);
    const big = AI.timeline.filter(e => e.impact === 3);
    return `<section class="hero"><canvas id="heroCv" aria-hidden="true"></canvas><div class="wrap"><div class="in">
      <span class="kicker">An illustrated, source-cited journey</span>
      <h1>The Story of <span class="grad">Artificial Intelligence</span></h1>
      <p class="lead">From ancient myths of thinking machines to systems that write, see, reason and act — every idea explained simply, every claim traced to a source, every concept brought to life with interactive visuals.</p>
      <div class="cta"><a class="btn primary" href="#/story">Begin the story →</a><a class="btn" href="#/timeline">Explore the timeline</a><a class="btn" href="#/concepts">Learn the concepts</a><button class="btn" id="randBtn">🎲 Surprise me</button></div>
    </div></div></section>
    <div class="wrap">
      <div class="stats">${[['Events', AI.timeline.length], ['Concepts', AI.concepts.length], ['People', AI.people.length], ['Papers & books', AI.papers.length], ['Capabilities', AI.capabilities.length], ['Models', AI.models.length], ['Interactive visuals', Object.keys(AI.viz).length], ['Entries fact-checked', Math.round(100 * ['timeline','people','concepts','papers','capabilities','models'].reduce((n, c) => n + AI[c].filter(x => x.checked).length, 0) / Math.max(1, ['timeline','people','concepts','papers','capabilities','models'].reduce((n, c) => n + AI[c].length, 0))) + '%']].map(([l, n]) => `<div class="stat"><b>${n}</b><span>${l}</span></div>`).join('')}</div>
      <section class="block"><div class="sec-h"><div><h2>Eleven eras, one story</h2><p>Click an era to read how it unfolded — what was tried, what failed, and what changed everything.</p></div></div>
      <div class="ribbon">${eras.map(e => `<a href="#/era/${e.id}" style="--c:${e.color};--w:${Math.max(Math.min(e.end - e.start, 40), 6)}" title="${esc(e.tagline)}"><b>${esc(e.name)}</b><span>${yr(e.start)}–${e.end}</span></a>`).join('')}</div></section>
      ${AI.viz['timeline-race'] ? `<section class="block"><div class="sec-h"><div><h2>How fast did it accelerate?</h2><p>Drag through time and watch the compute used to train landmark systems explode.</p></div></div>${vizHost('timeline-race')}</section>` : ''}
      ${path.length ? `<section class="block"><div class="sec-h"><div><h2>Start here: a learning path</h2><p>Follow these ${path.length} concepts in order to go from "what is AI?" to modern AI agents. Your progress is saved on this device.</p></div><a class="btn sm" href="#/concepts">All concepts →</a></div>
      <div class="path">${path.map((c, i) => `<a href="#/concept/${c.id}"><span class="n">${i + 1}</span><b>${esc(c.name)}</b><br><small>${esc((c.eli5 || '').slice(0, 90))}${(c.eli5 || '').length > 90 ? '…' : ''}</small></a>`).join('')}</div></section>` : ''}
      <section class="block"><div class="sec-h"><div><h2>Milestones that changed the world</h2><p>The biggest turning points, in order.</p></div><a class="btn sm" href="#/timeline">Full timeline →</a></div>
      <div class="grid">${big.slice(0, 12).map(evCard).join('')}</div></section>
      <section class="block"><div class="sec-h"><div><h2>Explore by theme</h2></div></div><div class="grid">
        ${[['people', 'People', 'The researchers, dreamers and builders', AI.people.length], ['papers', 'Papers & books', 'The landmark writings, with links', AI.papers.length], ['capabilities', 'Capabilities unlocked', 'What AI became able to do, and when', AI.capabilities.length], ['models', 'Landmark models', 'From Logic Theorist to today', AI.models.length], ['labs', 'Labs & organisations', 'Where the work happened', AI.orgs.length], ['society', 'AI & society', 'Risks, ethics, law, economy', AI.society.length], ['futures', 'Open questions', 'Where the debates are', AI.futures.length], ['glossary', 'Glossary', 'Plain-English definitions', AI.glossary.length]].map(([h, t, d, n]) => `<a class="card" href="#/${h}"><h3>${t}</h3><p>${d}</p><div class="meta">${n} entries</div></a>`).join('')}</div></section>
    </div>`;
  };
  pages.home.after = () => {
    $$('[data-viz]').forEach(h => mountViz(h.dataset.viz, h));
    const r = $('#randBtn'); if (r) r.onclick = () => { const all = [...AI.concepts.map(c => '#/concept/' + c.id), ...AI.people.map(c => '#/person/' + c.id), ...AI.capabilities.map(c => '#/capabilities')]; location.hash = all[Math.floor(Math.random() * all.length)]; };
    heroStop = heroAnim($('#heroCv'));
  };
  function evCard(e) {
    return `<a class="card" href="#/timeline/${e.id}" style="border-left:4px solid ${CAT[e.cat] || 'var(--accent)'}"><div class="meta"><b>${yr(e.year)}</b><span class="chip dot" style="--c:${CAT[e.cat]}">${CATN[e.cat] || e.cat}</span></div><h3>${esc(e.title)}</h3><p>${esc(e.eli5 || e.summary)}</p></a>`;
  }
  function heroAnim(cv) {
    if (!cv) return null;
    const x = cv.getContext('2d'), rm = matchMedia('(prefers-reduced-motion: reduce)').matches; let W, H, pts = [], raf, run = true;
    const cs = getComputedStyle(document.documentElement), a = cs.getPropertyValue('--accent').trim() || '#7c5cff', b = cs.getPropertyValue('--accent-2').trim() || '#22d3ee';
    function size() { const d = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); const n = Math.round(W * H / 14000); pts = Array.from({ length: Math.min(n, 90) }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3, r: 1.5 + Math.random() * 2 })); }
    function frame() {
      x.clearRect(0, 0, W, H);
      for (let i = 0; i < pts.length; i++) {
        const q = pts[i]; if (!rm) { q.x += q.vx; q.y += q.vy; if (q.x < 0 || q.x > W) q.vx *= -1; if (q.y < 0 || q.y > H) q.vy *= -1; }
        for (let j = i + 1; j < pts.length; j++) { const o = pts[j], d = Math.hypot(q.x - o.x, q.y - o.y); if (d < 140) { x.globalAlpha = (1 - d / 140) * .35; x.strokeStyle = a; x.beginPath(); x.moveTo(q.x, q.y); x.lineTo(o.x, o.y); x.stroke(); } }
        x.globalAlpha = .9; x.fillStyle = i % 3 ? a : b; x.beginPath(); x.arc(q.x, q.y, q.r, 0, 7); x.fill();
      }
      if (run && !rm) raf = requestAnimationFrame(frame);
    }
    size(); frame(); const ro = new ResizeObserver(() => { size(); if (rm) frame(); }); ro.observe(cv);
    return () => { run = false; cancelAnimationFrame(raf); ro.disconnect(); };
  }

  /* STORY / ERAS */
  pages.story = () => `${pageHead('The Story', 'Eleven eras, from mechanical dreams to reasoning machines. Read them in order, like chapters.')}
    <div class="wrap"><div class="grid wide">${AI.eras.map((e, i) => `<a class="card" href="#/era/${e.id}" style="border-top:4px solid ${e.color}"><div class="meta"><b>Chapter ${i + 1}</b><span>${yr(e.start)}–${e.end}</span><span class="chip">${esc(e.mood || '')}</span></div><h3>${esc(e.name)}</h3><p>${esc(e.tagline)}</p><p><b>What changed:</b> ${esc(e.whatChanged || '')}</p></a>`).join('')}</div></div>`;
  pages.era = id => {
    const e = AI.get('eras', id); if (!e) return notFound();
    const i = AI.eraIndex[id], prev = AI.eras[i - 1], next = AI.eras[i + 1];
    const evs = AI.timeline.filter(t => t.era === id), ppl = AI.people.filter(x => x.era === id), con = AI.concepts.filter(x => x.era === id);
    return `<div class="page-h" style="--c:${e.color}"><div class="wrap"><div class="crumbs"><a href="#/story">Story</a> › Chapter ${i + 1}</div><span class="kicker" style="color:${e.color}">${yr(e.start)}–${e.end} · ${esc(e.mood || '')}</span><h1>${esc(e.name)}</h1><p class="lead">${esc(e.tagline)}</p></div></div>
    <div class="wrap"><div class="cols"><article class="prose">${p(e.story)}${callout('eli', 'What changed', e.whatChanged)}${e.keyIdeas && e.keyIdeas.length ? `<h3>Key ideas of the era</h3><ul>${e.keyIdeas.map(k => `<li>${esc(k)}</li>`).join('')}</ul>` : ''}
      <h3>Events in this era</h3>${evs.length ? `<div class="grid">${evs.filter(x => x.impact >= 2).slice(0, 12).map(evCard).join('')}</div><p style="margin-top:1rem"><a class="btn sm" href="#/timeline?era=${id}">All ${evs.length} events →</a></p>` : '<p class="empty">No events yet.</p>'}
      <div style="display:flex;justify-content:space-between;gap:1rem;margin-top:2rem">${prev ? `<a class="btn" href="#/era/${prev.id}">← ${esc(prev.name)}</a>` : '<span></span>'}${next ? `<a class="btn primary" href="#/era/${next.id}">${esc(next.name)} →</a>` : ''}</div></article>
      <aside class="aside">${ppl.length ? `<div class="box"><h4>People of the era</h4>${chipsOf(ppl.map(x => x.id), personChip)}</div>` : ''}${con.length ? `<div class="box"><h4>Concepts that rose</h4>${chipsOf(con.map(x => x.id), conceptChip)}</div>` : ''}${srcList(e.sources, 'Read more')}</aside></div></div>`;
  };

  /* TIMELINE */
  pages.timeline = (arg, q) => {
    const opts = q || {};
    const eras = AI.eras;
    return `${pageHead('Timeline', 'Every milestone in order. Click any event to open the details, the plain-English version and the sources.')}
    <div class="wrap"><div class="toolbar"><input type="search" id="tlq" placeholder="Filter events…" value="${esc(opts.q || '')}" aria-label="Filter events">
      <select id="tlEra" aria-label="Era"><option value="">All eras</option>${eras.map(e => `<option value="${e.id}" ${opts.era === e.id ? 'selected' : ''}>${esc(e.name)}</option>`).join('')}</select>
      <select id="tlCat" aria-label="Category"><option value="">All types</option>${Object.keys(CATN).map(c => `<option value="${c}">${CATN[c]}</option>`).join('')}</select>
      <label class="pill"><input type="checkbox" id="tlBig" style="display:none"> ★ Major only</label><span class="count" id="tlCount"></span></div>
      <div id="tlOut"></div></div>`;
  };
  pages.timeline.after = (arg) => {
    const out = $('#tlOut'), q = $('#tlq'), era = $('#tlEra'), cat = $('#tlCat'), big = $('#tlBig');
    big.parentElement.onclick = e => { if (e.target === big) return; };
    big.onchange = () => big.parentElement.classList.toggle('on', big.checked);
    function render() {
      const t = norm(q.value);
      const list = AI.timeline.filter(e => (!era.value || e.era === era.value) && (!cat.value || e.cat === cat.value) && (!big.checked || e.impact >= 3) && (!t || norm(e.title + ' ' + e.summary + ' ' + (e.people || []).join(' ')).includes(t)));
      $('#tlCount').textContent = list.length + ' events';
      if (!list.length) { out.innerHTML = '<div class="empty">Nothing matches those filters.</div>'; return; }
      let h = '<div class="tl">', lastEra = null, lastYear = null;
      list.forEach(e => {
        if (e.era !== lastEra) { const E = eraOf(e.era); if (E) h += `</div><div class="era-sep" style="--c:${E.color}"><h2><a href="#/era/${E.id}" style="color:inherit">${esc(E.name)}</a> <small style="color:var(--muted);font-weight:400">${yr(E.start)}–${E.end}</small></h2><p>${esc(E.tagline)}</p></div><div class="tl">`; lastEra = e.era; }
        if (e.year !== lastYear) { h += `<div class="tl-year" style="--c:${eraColor(e.era)}"><b>${yr(e.year)}</b></div>`; lastYear = e.year; }
        h += `<article class="ev" id="ev-${e.id}" style="--c:${CAT[e.cat] || 'var(--accent)'}" tabindex="0" role="button" aria-expanded="false"><h3>${e.impact >= 3 ? '<span class="star" title="Major milestone">★</span>' : ''}${esc(e.title)} <span class="chip dot" style="--c:${CAT[e.cat]}">${CATN[e.cat] || e.cat}</span> ${fc(e)}</h3><p class="sum">${esc(e.eli5 || e.summary)}</p>
          <div class="more">${e.eli5 ? `<p>${esc(e.summary)}</p>` : ''}${e.date ? `<p class="meta"><b>Date:</b> ${esc(e.date)}</p>` : ''}${chipsOf(e.people, personChip)}${chipsOf(e.concepts, conceptChip)}${srcList(e.sources)}</div></article>`;
      });
      out.innerHTML = h + '</div>';
      $$('.ev', out).forEach(el => { const tg = () => { const o = el.classList.toggle('open'); el.setAttribute('aria-expanded', o); }; el.onclick = ev => { if (ev.target.closest('a')) return; tg(); }; el.onkeydown = ev => { if ((ev.key === 'Enter' || ev.key === ' ') && ev.target === el) { ev.preventDefault(); tg(); } }; });
      if (arg) { const el = $('#ev-' + CSS.escape(arg)); if (el) { el.classList.add('open'); setTimeout(() => el.scrollIntoView({ block: 'center' }), 50); arg = null; } }
    }
    [q, era, cat, big].forEach(x => x.addEventListener('input', render)); render();
  };

  /* CONCEPTS */
  pages.concepts = (_, qs) => {
    const groups = [...new Set(AI.concepts.map(c => c.group || 'Other'))];
    const done = store.get('ai-read', {});
    const nd = AI.concepts.filter(c => done[c.id]).length;
    return `${pageHead('Concepts', 'The ideas behind AI, explained from scratch. Pick any card — each has an everyday analogy, step-by-step explanation and (often) an interactive visual.')}
    <div class="wrap"><div class="toolbar"><input type="search" id="cq" placeholder="Search concepts…" aria-label="Search concepts"><select id="cg"><option value="">All topics</option>${groups.map(g => `<option>${esc(g)}</option>`).join('')}</select><select id="cl"><option value="">All levels</option><option value="1">Level 1 · Beginner</option><option value="2">Level 2 · Intermediate</option><option value="3">Level 3 · Advanced</option></select><label class="pill"><input type="checkbox" id="cv" style="display:none">▶ With visual</label><span class="count" id="cc">${nd}/${AI.concepts.length} read</span></div><div id="cout"></div></div>`;
  };
  pages.concepts.after = () => {
    const q = $('#cq'), g = $('#cg'), l = $('#cl'), v = $('#cv'), out = $('#cout'), done = store.get('ai-read', {});
    v.onchange = () => { v.parentElement.classList.toggle('on', v.checked); render(); };
    function render() {
      const t = norm(q.value), list = AI.concepts.filter(c => (!g.value || c.group === g.value) && (!l.value || String(c.level) === l.value) && (!v.checked || (c.viz && AI.viz[c.viz])) && (!t || norm(c.name + ' ' + c.eli5).includes(t)));
      const by = {}; list.forEach(c => (by[c.group || 'Other'] = by[c.group || 'Other'] || []).push(c));
      out.innerHTML = Object.keys(by).map(k => `<section class="block" style="padding-top:1rem"><h2>${esc(k)}</h2><div class="grid">${by[k].map(c => `<a class="card ${done[c.id] ? 'done' : ''}" href="#/concept/${c.id}"><div class="meta"><span class="lvl l${c.level || 1}">L${c.level || 1}</span>${c.year ? `<span>${yr(c.year)}</span>` : ''}${c.viz && AI.viz[c.viz] ? '<span class="chip">▶ visual</span>' : ''}</div><h3>${esc(c.name)}</h3><p>${esc(c.eli5)}</p></a>`).join('')}</div></section>`).join('') || '<div class="empty">No concepts match.</div>';
    }
    [q, g, l].forEach(x => x.addEventListener('input', render)); render();
  };
  pages.concept = id => {
    const c = AI.get('concepts', id); if (!c) return notFound();
    const E = eraOf(c.era), bl = AI.backlinks('concepts', id);
    const done = store.get('ai-read', {});
    const i = AI.concepts.findIndex(x => x.id === id), prev = AI.concepts[i - 1], next = AI.concepts[i + 1];
    return `<div class="page-h" style="--c:${E ? E.color : 'var(--accent)'}"><div class="wrap"><div class="crumbs"><a href="#/concepts">Concepts</a> › ${esc(c.group || '')}</div><h1>${esc(c.name)}</h1><div class="chips"><span class="lvl l${c.level || 1}">Level ${c.level || 1}</span>${c.year ? `<span class="chip">${yr(c.year)}</span>` : ''}${E ? `<a class="chip dot" style="--c:${E.color}" href="#/era/${E.id}">${esc(E.name)}</a>` : ''}${fc(c)}</div></div></div>
    <div class="wrap"><div class="cols"><article class="prose">
      ${callout('eli', 'In one breath (ELI5)', c.eli5)}${callout('analogy', 'Think of it like…', c.analogy)}
      ${c.viz && AI.viz[c.viz] ? `<div data-viz="${esc(c.viz)}"></div>` : ''}
      ${p(c.explain)}
      ${c.steps && c.steps.length ? `<h3>How it works</h3><ol class="steps">${c.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>` : ''}
      ${c.whyItMatters ? `<h3>Why it matters</h3><p>${esc(c.whyItMatters)}</p>` : ''}
      ${c.limits ? callout('warn', 'Limits & honest caveats', c.limits) : ''}
      ${c.misconceptions && c.misconceptions.length ? `<h3>Common myths</h3><ul>${c.misconceptions.map(m => `<li>${esc(m)}</li>`).join('')}</ul>` : ''}
      <p><button class="btn" id="markRead">${done[id] ? '✓ Marked as read' : 'Mark as read'}</button></p>
      <div style="display:flex;justify-content:space-between;gap:1rem;margin-top:1.5rem;flex-wrap:wrap">${prev ? `<a class="btn" href="#/concept/${prev.id}">← ${esc(prev.name)}</a>` : '<span></span>'}${next ? `<a class="btn" href="#/concept/${next.id}">${esc(next.name)} →</a>` : ''}</div></article>
      <aside class="aside">
        ${c.related && c.related.filter(r => AI.get('concepts', r)).length ? `<div class="box"><h4>Related concepts</h4>${chipsOf(c.related, conceptChip)}</div>` : ''}
        ${(() => { const ids = [...new Set([...(c.people || []), ...bl.people.map(x => x.id)])]; return ids.length ? `<div class="box"><h4>People</h4>${chipsOf(ids, personChip)}</div>` : ''; })()}
        ${bl.capabilities.length ? `<div class="box"><h4>Capabilities this unlocked</h4><ul>${bl.capabilities.slice(0, 6).map(x => `<li>${esc(x.name)} <small>(${x.year})</small></li>`).join('')}</ul></div>` : ''}
        ${bl.timeline.length ? `<div class="box"><h4>In the timeline</h4><ul>${bl.timeline.slice(0, 8).map(x => `<li><a href="#/timeline/${x.id}">${yr(x.year)} — ${esc(x.title)}</a></li>`).join('')}</ul></div>` : ''}
        ${bl.papers.length ? `<div class="box"><h4>Key papers</h4><ul>${bl.papers.slice(0, 6).map(x => `<li><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.title)}</a> <small>(${x.year})</small></li>`).join('')}</ul></div>` : ''}
        ${srcList(c.sources)}${srcList(c.learnMore, 'Learn more (trusted)')}
      </aside></div></div>`;
  };
  pages.concept.after = id => {
    $$('[data-viz]').forEach(h => mountViz(h.dataset.viz, h));
    const b = $('#markRead'); if (b) b.onclick = () => { const d = store.get('ai-read', {}); d[id] = !d[id]; store.set('ai-read', d); b.textContent = d[id] ? '✓ Marked as read' : 'Mark as read'; };
  };

  /* PEOPLE */
  pages.people = () => `${pageHead('People', 'The dreamers, mathematicians, engineers and critics who built AI — and the debates about who deserves credit.')}
    <div class="wrap"><div class="toolbar"><input type="search" id="pq" placeholder="Search people…" aria-label="Search people"><select id="pe"><option value="">All eras</option>${AI.eras.map(e => `<option value="${e.id}">${esc(e.name)}</option>`).join('')}</select><select id="ps"><option value="born">Sort: birth year</option><option value="name">Sort: name</option></select><span class="count" id="pc"></span></div><div class="grid" id="pout"></div></div>`;
  pages.people.after = () => {
    const q = $('#pq'), e = $('#pe'), s = $('#ps'), out = $('#pout');
    function render() {
      const t = norm(q.value); let l = AI.people.filter(x => (!e.value || x.era === e.value) && (!t || norm(x.name + ' ' + x.known_for + ' ' + (x.orgs || []).join(' ')).includes(t)));
      l = l.slice().sort((a, b) => s.value === 'name' ? a.name.localeCompare(b.name) : (a.born || 0) - (b.born || 0));
      $('#pc').textContent = l.length + ' people';
      out.innerHTML = l.map(x => `<a class="card" href="#/person/${x.id}" style="border-top:3px solid ${eraColor(x.era)}"><h3>${esc(x.name)}</h3><div class="meta">${x.born != null ? yr(x.born) + '–' + (x.died || '') : ''} · ${esc(x.nationality || '')}</div><p><b>${esc(x.role || '')}</b></p><p>${esc(x.known_for || '')}</p></a>`).join('') || '<div class="empty">No matches.</div>';
    }
    [q, e, s].forEach(x => x.addEventListener('input', render)); render();
  };
  pages.person = id => {
    const x = AI.get('people', id); if (!x) return notFound();
    const bl = AI.backlinks('people', id), E = eraOf(x.era);
    return `<div class="page-h" style="--c:${eraColor(x.era)}"><div class="wrap"><div class="crumbs"><a href="#/people">People</a></div><h1>${esc(x.name)}</h1><p class="lead">${esc(x.role || '')}</p><div class="chips"><span class="chip">${x.born != null ? yr(x.born) : '?'}${x.died ? '–' + x.died : ' – present'}</span>${x.nationality ? `<span class="chip">${esc(x.nationality)}</span>` : ''}${E ? `<a class="chip dot" style="--c:${E.color}" href="#/era/${E.id}">${esc(E.name)}</a>` : ''}${(x.orgs || []).map(o => `<span class="chip">${esc(o)}</span>`).join('')}${fc(x)}</div></div></div>
    <div class="wrap"><div class="cols"><article class="prose">${callout('eli', 'Known for', x.known_for)}${p(x.bio)}
      ${x.contributions && x.contributions.length ? `<h3>Key contributions</h3><ul>${x.contributions.map(c => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}
      ${x.awards && x.awards.length ? `<h3>Recognition</h3><ul>${x.awards.map(c => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}${x.funFact ? callout('analogy', 'Fun fact', x.funFact) : ''}</article>
      <aside class="aside">${chipsOf(x.concepts, conceptChip) ? `<div class="box"><h4>Concepts</h4>${chipsOf(x.concepts, conceptChip)}</div>` : ''}
      ${bl.timeline.length ? `<div class="box"><h4>In the timeline</h4><ul>${bl.timeline.slice(0, 10).map(t => `<li><a href="#/timeline/${t.id}">${yr(t.year)} — ${esc(t.title)}</a></li>`).join('')}</ul></div>` : ''}
      ${bl.papers.length ? `<div class="box"><h4>Papers</h4><ul>${bl.papers.slice(0, 8).map(t => `<li><a href="${esc(t.url)}" target="_blank" rel="noopener noreferrer">${esc(t.title)}</a> <small>(${t.year})</small></li>`).join('')}</ul></div>` : ''}${srcList(x.sources)}</aside></div></div>`;
  };

  /* PAPERS */
  const PCAT = ['foundational', 'vision', 'language', 'rl', 'generative', 'systems', 'safety', 'science', 'book', 'report'];
  pages.papers = () => `${pageHead('Papers, books & reports', 'The landmark writings of AI. Links go to the original (arXiv, publisher, or reference page).')}
    <div class="wrap"><div class="toolbar"><input type="search" id="aq" placeholder="Search papers…" aria-label="Search papers"><select id="ac"><option value="">All kinds</option>${PCAT.map(c => `<option>${c}</option>`).join('')}</select><span class="count" id="ac2"></span></div><div class="grid wide" id="aout"></div></div>`;
  pages.papers.after = () => {
    const q = $('#aq'), c = $('#ac'), out = $('#aout');
    function render() {
      const t = norm(q.value), l = AI.papers.filter(x => (!c.value || x.cat === c.value) && (!t || norm(x.title + ' ' + x.authors + ' ' + x.summary).includes(t))).sort((a, b) => a.year - b.year);
      $('#ac2').textContent = l.length + ' items';
      out.innerHTML = l.map(x => `<div class="card"><div class="meta"><b>${x.year}</b><span class="chip">${esc(x.cat || '')}</span><span>${esc(x.venue || '')}</span>${fc(x)}</div><h3><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.title)}</a></h3><div class="meta">${esc(x.authors)}</div><p>${esc(x.eli5 || x.summary)}</p><p><b>Why it mattered:</b> ${esc(x.impact || '')}</p>${chipsOf(x.concepts, conceptChip)}${chipsOf(x.people, personChip)}</div>`).join('') || '<div class="empty">No matches.</div>';
    }
    [q, c].forEach(x => x.addEventListener('input', render)); render();
  };

  /* CAPABILITIES */
  pages.capabilities = () => `${pageHead('Capabilities unlocked', 'What AI could not do — and then could. Each card shows the before and after, what made it possible, and the honest limits.')}
    <div class="wrap"><div class="toolbar"><select id="kd"><option value="">All domains</option>${[...new Set(AI.capabilities.map(c => c.domain))].sort().map(d => `<option>${esc(d)}</option>`).join('')}</select><span class="count" id="kc"></span></div><div class="grid wide" id="kout"></div></div>`;
  pages.capabilities.after = () => {
    const d = $('#kd'), out = $('#kout');
    function render() {
      const l = AI.capabilities.filter(c => !d.value || c.domain === d.value).sort((a, b) => a.year - b.year);
      $('#kc').textContent = l.length + ' capabilities';
      out.innerHTML = l.map(c => `<div class="card"><div class="meta"><b>${c.year}</b><span class="chip">${esc(c.domain)}</span></div><h3>${esc(c.name)}</h3><div class="ba"><div class="b"><i>Before</i>${esc(c.before)}</div><div class="a"><i>After</i>${esc(c.after)}</div></div>
        ${c.examples && c.examples.length ? `<p><b>Examples:</b> ${c.examples.map(esc).join(' · ')}</p>` : ''}${c.limits && c.limits.length ? `<p><b>Limits:</b> ${c.limits.map(esc).join('; ')}</p>` : ''}${chipsOf(c.enabledBy, conceptChip)}
        ${c.sources && c.sources.length ? `<div class="meta">${c.sources.map(s => `<a href="${esc(s.u)}" target="_blank" rel="noopener noreferrer">${esc(s.t)}</a>`).join(' · ')}</div>` : ''}</div>`).join('') || '<div class="empty">Nothing here.</div>';
    }
    d.addEventListener('input', render); render();
  };

  /* MODELS */
  pages.models = () => `${pageHead('Landmark models & systems', 'From 1950s programs to today\'s frontier models.')}
    <div class="wrap"><div class="toolbar"><input type="search" id="mq" placeholder="Search models…" aria-label="Search models"><select id="mt"><option value="">All types</option>${[...new Set(AI.models.map(m => m.type))].sort().map(t => `<option>${esc(t)}</option>`).join('')}</select><span class="count" id="mc"></span></div><div id="mout"></div></div>`;
  pages.models.after = () => {
    const q = $('#mq'), tp = $('#mt'), out = $('#mout');
    function render() {
      const t = norm(q.value), l = AI.models.filter(m => (!tp.value || m.type === tp.value) && (!t || norm(m.name + ' ' + m.org + ' ' + m.note).includes(t))).sort((a, b) => a.year - b.year);
      $('#mc').textContent = l.length + ' systems';
      const by = {}; l.forEach(m => (by[m.year] = by[m.year] || []).push(m));
      out.innerHTML = Object.keys(by).map(y => `<h2 style="margin-top:1.6rem">${y}</h2><div class="grid">${by[y].map(m => `<div class="card"><div class="meta"><span class="chip">${esc(m.type)}</span>${m.open === true ? '<span class="chip">open weights</span>' : ''}${m.params ? `<span class="chip">${esc(m.params)} params</span>` : ''}${fc(m)}</div><h3>${esc(m.name)}</h3><div class="meta">${esc(m.org || '')}</div><p>${esc(m.note)}</p>${chipsOf(m.concepts, conceptChip)}${(m.sources || []).length ? `<div class="meta">${m.sources.map(s => `<a href="${esc(s.u)}" target="_blank" rel="noopener noreferrer">${esc(s.t)}</a>`).join(' · ')}</div>` : ''}</div>`).join('')}</div>`).join('') || '<div class="empty">No matches.</div>';
    }
    [q, tp].forEach(x => x.addEventListener('input', render)); render();
  };

  /* LABS */
  pages.labs = () => `${pageHead('Labs & organisations', 'Where the work happened: universities, labs, companies, nonprofits and governments.')}
    <div class="wrap"><div class="toolbar"><select id="ot"><option value="">All types</option>${[...new Set(AI.orgs.map(o => o.type))].sort().map(t => `<option>${esc(t)}</option>`).join('')}</select></div><div class="grid wide" id="oout"></div></div>`;
  pages.labs.after = () => {
    const t = $('#ot'), out = $('#oout');
    function render() {
      out.innerHTML = AI.orgs.filter(o => !t.value || o.type === t.value).sort((a, b) => a.founded - b.founded).map(o => `<div class="card"><div class="meta"><span class="chip">${esc(o.type)}</span><span>Founded ${esc(o.founded)}</span><span>${esc(o.hq || '')}</span></div><h3>${esc(o.name)}</h3><p><b>${esc(o.known_for || '')}</b></p><p>${esc(o.story)}</p>${chipsOf(o.key_people, personChip)}${o.milestones && o.milestones.length ? `<ul style="margin:.2rem 0;padding-left:1.1rem;font-size:.88rem;color:var(--muted)">${o.milestones.map(m => `<li>${esc(m)}</li>`).join('')}</ul>` : ''}${(o.sources || []).length ? `<div class="meta">${o.sources.map(s => `<a href="${esc(s.u)}" target="_blank" rel="noopener noreferrer">${esc(s.t)}</a>`).join(' · ')}</div>` : ''}</div>`).join('') || '<div class="empty">None.</div>';
    }
    t.addEventListener('input', render); render();
  };

  /* SOCIETY & FUTURES (shared accordion style) */
  const topicCards = (list, extra) => list.map(s => `<article class="card"><div class="meta"><span class="chip">${esc(s.kind || '')}</span></div><h3>${esc(s.title)}</h3><p><b>Simply put:</b> ${esc(s.eli5 || '')}</p><p>${esc(s.summary)}</p>${extra(s)}${chipsOf(s.concepts, conceptChip)}${chipsOf(s.people, personChip)}${srcList(s.sources)}</article>`).join('');
  pages.society = () => `${pageHead('AI & society', 'Risks, rights, jobs, law, culture and the environment — with multiple perspectives, not a single verdict.')}<div class="wrap"><div class="grid wide">${topicCards(AI.society, s => `${s.points && s.points.length ? `<ul>${s.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}${s.timeline && s.timeline.length ? `<ul style="color:var(--muted);font-size:.88rem">${s.timeline.map(t => `<li><b>${esc(t.year)}</b> — ${esc(t.text)}</li>`).join('')}</ul>` : ''}`) || '<div class="empty">Coming soon.</div>'}</div></div>`;
  pages.futures = () => `${pageHead('Frontiers & open questions', 'Where experts genuinely disagree. We lay out the competing views and what to watch — not predictions presented as facts.')}<div class="wrap"><div class="grid wide">${topicCards(AI.futures, s => `${(s.views || []).map(v => `<div class="callout"><b class="t">${esc(v.who)}</b>${esc(v.claim)}</div>`).join('')}${s.whatToWatch && s.whatToWatch.length ? `<p><b>What to watch:</b></p><ul>${s.whatToWatch.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}`) || '<div class="empty">Coming soon.</div>'}</div></div>`;

  /* LEARN + GLOSSARY */
  pages.learn = () => `${pageHead('Learn more — trusted resources', 'Courses, books, videos and reference sites chosen for quality. Start at level 1 and move up.')}
    <div class="wrap"><div class="toolbar"><input type="search" id="rq" placeholder="Search resources…" aria-label="Search resources"><select id="rl"><option value="">All levels</option><option value="1">Level 1 · Beginner</option><option value="2">Level 2 · Intermediate</option><option value="3">Level 3 · Advanced</option></select><select id="rk"><option value="">All kinds</option>${[...new Set(AI.resources.map(r => r.kind))].sort().map(k => `<option>${esc(k)}</option>`).join('')}</select><label class="pill"><input type="checkbox" id="rf" style="display:none">Free only</label><a class="btn sm" href="#/glossary">Glossary →</a><span class="count" id="rc"></span></div><div class="grid wide" id="rout"></div></div>`;
  pages.learn.after = () => {
    const q = $('#rq'), l = $('#rl'), k = $('#rk'), f = $('#rf'), out = $('#rout');
    f.onchange = () => { f.parentElement.classList.toggle('on', f.checked); render(); };
    function render() {
      const t = norm(q.value), r = AI.resources.filter(x => (!l.value || String(x.level) === l.value) && (!k.value || x.kind === k.value) && (!f.checked || x.free) && (!t || norm(x.title + ' ' + x.by + ' ' + x.desc + ' ' + (x.topics || []).join(' ')).includes(t))).sort((a, b) => a.level - b.level);
      $('#rc').textContent = r.length + ' resources';
      out.innerHTML = r.map(x => `<a class="card" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer"><div class="meta"><span class="lvl l${x.level}">L${x.level}</span><span class="chip">${esc(x.kind)}</span>${x.free ? '<span class="chip">free</span>' : ''}</div><h3>${esc(x.title)} ↗</h3><div class="meta">${esc(x.by || '')}</div><p>${esc(x.desc)}</p></a>`).join('') || '<div class="empty">No matches.</div>';
    }
    [q, l, k].forEach(x => x.addEventListener('input', render)); render();
  };
  pages.glossary = () => {
    const l = AI.glossary.slice().sort((a, b) => a.term.localeCompare(b.term)); const ls = [...new Set(l.map(x => x.term[0].toUpperCase()))];
    return `${pageHead('Glossary', 'Plain-English definitions of ' + l.length + ' AI terms.')}<div class="wrap"><div class="toolbar"><input type="search" id="gq" placeholder="Search terms…" aria-label="Search glossary"><span class="count" id="gc"></span></div><div class="azbar">${ls.map(a => `<a href="#/glossary" data-l="${a}">${a}</a>`).join('')}</div><dl class="gloss" id="gout"></dl></div>`;
  };
  pages.glossary.after = () => {
    const q = $('#gq'), out = $('#gout'); const l = AI.glossary.slice().sort((a, b) => a.term.localeCompare(b.term));
    function render() {
      const t = norm(q.value), r = l.filter(x => !t || norm(x.term + ' ' + (x.also || '') + ' ' + x.def).includes(t)); $('#gc').textContent = r.length + ' terms';
      let last = ''; out.innerHTML = r.map(x => { const L = x.term[0].toUpperCase(); const h = L !== last ? `<h2 id="g-${L}" style="margin-top:1.5rem;color:var(--accent-2)">${L}</h2>` : ''; last = L; return `${h}<dt>${esc(x.term)}${x.also ? ` <small style="color:var(--muted);font-weight:400">(${esc(x.also)})</small>` : ''}</dt><dd>${esc(x.def)} ${chipsOf(x.see, conceptChip)}</dd>`; }).join('');
    }
    $$('.azbar a').forEach(a => a.onclick = e => { e.preventDefault(); q.value = ''; render(); const el = $('#g-' + a.dataset.l); if (el) el.scrollIntoView({ behavior: 'smooth' }); });
    q.addEventListener('input', render); render();
  };


  /* FACT-CHECK */
  pages.factcheck = () => {
    const cols = ['timeline', 'people', 'concepts', 'papers', 'capabilities', 'models', 'orgs', 'society'];
    const rows = cols.map(c => { const t = AI[c].length, k = AI[c].filter(x => x.checked).length; return `<tr><td>${c}</td><td>${k}</td><td>${t}</td><td>${t ? Math.round(100 * k / t) : 0}%</td></tr>`; }).join('');
    const logs = AI.factcheck || {};
    const md = t => { const lines = String(t).split('\n'); let h = '', tbl = false; lines.forEach(l => { if (/^\|/.test(l)) { if (/^\|\s*-/.test(l)) return; const cells = l.replace(/^\||\|\s*$/g, '').split('|').map(c => c.trim()); h += (tbl ? '' : '<table class="t">') + '<tr>' + cells.map(c => (tbl ? '<td>' : '<td>') + esc(c).replace(/(https?:\/\/[^\s<)]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">link</a>') + '</td>').join('') + '</tr>'; tbl = true; } else { if (tbl) { h += '</table>'; tbl = false; } if (/^#+\s/.test(l)) h += `<h4 style="margin:1rem 0 .3rem">${esc(l.replace(/^#+\s/, ''))}</h4>`; else if (l.trim()) h += `<p style="margin:.2rem 0;font-size:.9rem">${esc(l)}</p>`; } }); return h + (tbl ? '</table>' : ''); };
    return `${pageHead('Fact-check log', 'This site was first drafted from model memory without web access. A second pass of AI fact-checkers then searched the live web to verify and correct entries. Every correction is logged here — transparency over polish.')}
    <div class="wrap"><div class="prose"><h2>Coverage</h2><p>Entries marked <span class="chip ok">✓ fact-checked</span> had their key claims (dates, names, attributions, numbers, links) confirmed against web search results; <span class="chip warnc">~ partly verified</span> entries still contain details we could not confirm. Unmarked entries have <b>not</b> been checked yet. This is automated checking, not peer review — always consult the primary sources.</p>
    <table class="t"><tr><th>Collection</th><th>Checked</th><th>Total</th><th>%</th></tr>${rows}</table>
    <h2 style="margin-top:2rem">Corrections made</h2>${Object.keys(logs).length ? Object.keys(logs).sort().map(k => `<details class="box"><summary><b>${esc(k)}</b></summary>${md(logs[k])}</details>`).join('') : '<p class="empty">Logs will appear here.</p>'}</div></div>`;
  };

  /* ABOUT */
  pages.about = () => `${pageHead('About, method & sources')}<div class="wrap"><div class="prose">
    <h2>What this is</h2><p>An open, visual, beginner-friendly encyclopedia of artificial intelligence — its history, breakthroughs, people, papers and capabilities — built as an offline-capable web app (PWA). Install it from your browser menu to use it without internet.</p>
    <h2>How it was made</h2><p>The project was produced by a team of AI agents coordinated by a lead agent: separate agents researched and wrote the timeline, era narratives, concepts, biographies, paper catalogue, capabilities, models, organisations, societal topics, glossary and resource lists, and built the interactive visuals. A final pass validated structure and cross-references automatically.</p>
    <h2>How to trust it (and how not to)</h2><ul><li><b>Every entry lists sources.</b> Prefer the primary source (paper, official page) over any summary here.</li><li><b>Fact-checking:</b> after the first draft, AI fact-checkers verified entries against live web search and logged every correction — see the <a href="#/factcheck">Fact-check log</a>. Verified entries carry a ✓ badge; entries without it are unchecked. Links marked <i>unverified</i> could not be confirmed; if any link has moved, search the title.</li><li><b>Interactive visuals are teaching toys.</b> They are real, tiny simulations, but numbers (e.g. attention weights, embeddings, scaling curves) are illustrative, not outputs of production models.</li><li><b>Recent events (2025–2026)</b> change fast. The authoring agents had no live web access, so 2025 entries rest on training knowledge (many marked medium confidence) and 2026 is thinly covered. Treat the latest items as a snapshot and check the cited pages.</li><li><b>Credit in AI is contested.</b> Where historians disagree, entries say so.</li></ul>
    <h2>Beyond this site: trusted places to keep learning</h2><ul>
    <li><a href="https://aiindex.stanford.edu/" target="_blank" rel="noopener noreferrer">Stanford AI Index</a> — annual data-driven state of AI.</li>
    <li><a href="https://ourworldindata.org/artificial-intelligence" target="_blank" rel="noopener noreferrer">Our World in Data — AI</a> — charts with sources.</li>
    <li><a href="https://epoch.ai/" target="_blank" rel="noopener noreferrer">Epoch AI</a> — trends in compute, data and models.</li>
    <li><a href="https://www.computerhistory.org/" target="_blank" rel="noopener noreferrer">Computer History Museum</a> — history & archives.</li>
    <li><a href="https://arxiv.org/" target="_blank" rel="noopener noreferrer">arXiv</a> — open access to research papers.</li>
    <li><a href="https://www.3blue1brown.com/topics/neural-networks" target="_blank" rel="noopener noreferrer">3Blue1Brown — Neural networks</a> and <a href="https://karpathy.ai/zero-to-hero.html" target="_blank" rel="noopener noreferrer">Karpathy — Zero to Hero</a>.</li></ul>
    <p><a class="btn" href="#/learn">See all ${AI.resources.length} curated resources →</a></p>
    <h2>Contribute</h2><p>Spot a mistake or missing milestone? Content lives in plain JavaScript data files in the <code>data/</code> folder — edit, validate with <code>node tools/validate.js</code>, and open a pull request.</p>
    <h2>Keyboard</h2><p><kbd>/</kbd> search · <kbd>Esc</kbd> close · Enter/Space expands timeline cards.</p></div></div>`;

  function notFound() { return `<div class="wrap"><div class="empty"><h2>Not found</h2><p><a class="btn" href="#/">Back home</a></p></div></div>`; }

  /* ---------------------------------------------------------- router */
  function parse() {
    const h = location.hash.replace(/^#\/?/, ''); const [path, qs] = h.split('?'); const seg = path.split('/').filter(Boolean);
    const q = {}; (qs || '').split('&').forEach(kv => { if (!kv) return; const [k, v] = kv.split('='); q[k] = decodeURIComponent(v || ''); });
    return { seg, q };
  }
  function route(keep) {
    cleanup();
    const { seg, q } = parse(); const r = seg[0] || 'home', id = seg[1];
    let html, pg = pages[r], after;
    if (r === 'concept') { pg = pages.concept; }
    else if (r === 'person') { pg = pages.person; }
    else if (r === 'era') { pg = pages.era; }
    if (!pg) { html = notFound(); } else { html = pg(id, q); after = pg.after; }
    main.innerHTML = html;
    $$('#nav a').forEach(a => a.classList.toggle('on', a.dataset.k === r || (r === 'concept' && a.dataset.k === 'concepts') || (r === 'person' && a.dataset.k === 'people') || (r === 'era' && a.dataset.k === 'story')));
    $('#nav').classList.remove('open');
    document.title = (r === 'home' ? '' : (pageTitle(r, id) + ' · ')) + 'The Story of AI';
    if (after) after(id, q);
    if (keep !== true) { window.scrollTo(0, 0); }
    updateProgress();
  }
  function pageTitle(r, id) { const m = { concept: ['concepts', 'name'], person: ['people', 'name'], era: ['eras', 'name'] }[r]; if (m) { const o = AI.get(m[0], id); return o ? o[m[1]] : r; } return r[0].toUpperCase() + r.slice(1); }
  function updateProgress() { const d = store.get('ai-read', {}); const n = AI.concepts.filter(c => d[c.id]).length; const bar = $('#readProgress i'); if (bar) bar.style.width = (AI.concepts.length ? 100 * n / AI.concepts.length : 0) + '%'; }
  window.addEventListener('hashchange', () => route());

  /* ---------------------------------------------------------- search */
  const modal = $('#searchModal'), si = $('#searchInput'), sr = $('#searchResults'); let sel = 0, hits = [];
  function index() {
    const a = [];
    AI.concepts.forEach(x => a.push({ ty: 'Concept', t: x.name, s: x.eli5, h: '#/concept/' + x.id, k: norm(x.name + ' ' + x.eli5) }));
    AI.people.forEach(x => a.push({ ty: 'Person', t: x.name, s: x.known_for, h: '#/person/' + x.id, k: norm(x.name + ' ' + x.known_for) }));
    AI.timeline.forEach(x => a.push({ ty: 'Event ' + x.year, t: x.title, s: x.eli5 || x.summary, h: '#/timeline/' + x.id, k: norm(x.title + ' ' + x.summary) }));
    AI.papers.forEach(x => a.push({ ty: 'Paper ' + x.year, t: x.title, s: x.authors, h: '#/papers?q=' + encodeURIComponent(x.title), k: norm(x.title + ' ' + x.authors) }));
    AI.glossary.forEach(x => a.push({ ty: 'Term', t: x.term, s: x.def, h: '#/glossary?q=' + encodeURIComponent(x.term), k: norm(x.term + ' ' + (x.also || '')) }));
    AI.eras.forEach(x => a.push({ ty: 'Era', t: x.name, s: x.tagline, h: '#/era/' + x.id, k: norm(x.name + ' ' + x.tagline) }));
    AI.capabilities.forEach(x => a.push({ ty: 'Capability', t: x.name, s: x.after, h: '#/capabilities', k: norm(x.name) }));
    AI.models.forEach(x => a.push({ ty: 'Model', t: x.name, s: x.org + ' · ' + x.year, h: '#/models', k: norm(x.name + ' ' + x.org) }));
    AI.orgs.forEach(x => a.push({ ty: 'Lab', t: x.name, s: x.known_for, h: '#/labs', k: norm(x.name) }));
    return a;
  }
  let IDX = null;
  function openSearch() { IDX = IDX || index(); modal.hidden = false; si.value = ''; si.focus(); doSearch(); }
  function closeSearch() { modal.hidden = true; }
  function doSearch() {
    const t = norm(si.value).trim(); const w = t.split(/\s+/).filter(Boolean);
    hits = !w.length ? IDX.filter(x => ['Concept', 'Era'].includes(x.ty)).slice(0, 12) : IDX.map(x => { let sc = 0; if (w.every(z => x.k.includes(z))) { sc = 1; if (norm(x.t).startsWith(w[0])) sc += 3; if (norm(x.t).includes(t)) sc += 2; } return [sc, x]; }).filter(a => a[0]).sort((a, b) => b[0] - a[0]).slice(0, 30).map(a => a[1]);
    sel = 0; paint();
  }
  function paint() { sr.innerHTML = hits.map((x, i) => `<a class="sr ${i === sel ? 'sel' : ''}" href="${esc(x.h)}" role="option"><span class="ty">${esc(x.ty)}</span><span><b>${esc(x.t)}</b><br><small>${esc((x.s || '').slice(0, 110))}</small></span></a>`).join('') || '<p class="empty">No results.</p>'; const s = $('.sel', sr); if (s) s.scrollIntoView({ block: 'nearest' }); }
  si.addEventListener('input', doSearch);
  si.addEventListener('keydown', e => { if (e.key === 'ArrowDown') { sel = Math.min(sel + 1, hits.length - 1); paint(); e.preventDefault(); } else if (e.key === 'ArrowUp') { sel = Math.max(sel - 1, 0); paint(); e.preventDefault(); } else if (e.key === 'Enter' && hits[sel]) { location.hash = hits[sel].h; closeSearch(); } });
  sr.addEventListener('click', () => closeSearch());
  modal.addEventListener('click', e => { if (e.target === modal) closeSearch(); });
  $('#searchBtn').onclick = openSearch;
  addEventListener('keydown', e => { if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); } else if (e.key === 'Escape') closeSearch(); });

  // support ?q= for papers/glossary pre-filter from search
  const origPapers = pages.papers.after; pages.papers.after = (id, q) => { origPapers(); if (q && q.q) { $('#aq').value = q.q; $('#aq').dispatchEvent(new Event('input')); } };
  const origGl = pages.glossary.after; pages.glossary.after = (id, q) => { origGl(); if (q && q.q) { $('#gq').value = q.q; $('#gq').dispatchEvent(new Event('input')); } };
  const origTl = pages.timeline.after; pages.timeline.after = (id, q) => { origTl(id); };

  window.addEventListener('error', e => console.warn('AI app error', e.message));
  route();
})();
