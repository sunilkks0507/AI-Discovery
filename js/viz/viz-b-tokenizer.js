(globalThis.AI = globalThis.AI || {}); AI.viz = AI.viz || {};
AI.viz['tokenizer'] = {
  title: "How text becomes tokens",
  caption: "Type anything. A tiny byte-pair-encoding (BPE) tokenizer, trained live on a small built-in corpus, chops it into pieces. Drag the merge slider to watch the vocabulary grow.",
  height: 560,
  mount(el, ctx) {
    const P = 'v-tok-';
    const CORPUS = `the cat sat on the mat. the cats were sitting on the warm mats. a dog was running in the park and the dogs were playing there.
she played the piano while he was playing chess. they played, they play, and they will play again. running, jumping, walking and talking are fun.
the model reads text as tokens, and each token is a small piece of a word. a tokenizer splits the text into tokens and turns every token into a number.
tokens can be whole words like the and cat, or pieces like ing and er and ed. common words stay whole, but rare words are cut into smaller pieces.
learning is the process of finding patterns. the learner learned a lot, and the teacher taught the learners. we are learning together.
i think the tokenizer is interesting. it is not magic, it is counting. count the pairs, merge the most common pair, and repeat.
the weather is nice today and the children are playing outside. the rain stopped, the sun is shining, and the birds are singing.
unhappy, unlikely, unable, undo, redo, replay, rewrite, rebuild. happy, happier, happiest, happily. the walker walked and the talker talked.
a computer can read a book, but first the text must be turned into numbers. numbers are what the network can work with.`;
    const PRE = / ?[A-Za-z]+| ?\d| ?[^\sA-Za-z\d]+|\s+/gu;
    const SP = '▁';
    // ---- train BPE ----
    const counts = new Map();
    (CORPUS.match(PRE) || []).forEach(p => { if (/^\s+$/.test(p)) return; const k = p.startsWith(' ') ? SP + p.slice(1) : SP + p; counts.set(k, (counts.get(k) || 0) + 1); });
    let seqs = [...counts].map(([w, c]) => ({ s: Array.from(w), c }));
    const chars = new Set(); seqs.forEach(x => x.s.forEach(ch => chars.add(ch)));
    const merges = []; // {a,b,ab,count}
    for (let it = 0; it < 120; it++) {
      const pc = new Map();
      seqs.forEach(x => { for (let i = 0; i < x.s.length - 1; i++) { const k = x.s[i] + '\u0001' + x.s[i + 1]; pc.set(k, (pc.get(k) || 0) + x.c); } });
      let best = null, bc = 1;
      pc.forEach((c, k) => { if (c > bc) { bc = c; best = k; } });
      if (!best) break;
      const [a, b] = best.split('\u0001'); merges.push({ a, b, ab: a + b, count: bc });
      seqs.forEach(x => { const o = []; for (let i = 0; i < x.s.length; i++) { if (i < x.s.length - 1 && x.s[i] === a && x.s[i + 1] === b) { o.push(a + b); i++; } else o.push(x.s[i]); } x.s = o; });
    }
    // vocab ids: 0-255 bytes, then chars, then merges
    const id = new Map();
    for (let i = 0; i < 256; i++) id.set('<0x' + i.toString(16).toUpperCase().padStart(2, '0') + '>', i);
    [...chars].sort().forEach(ch => id.set(ch, id.size));
    merges.forEach(m => { if (!id.has(m.ab)) id.set(m.ab, id.size); });
    const rank = new Map(); merges.forEach((m, i) => rank.set(m.a + '\u0001' + m.b, i));
    const enc = new TextEncoder();
    function encode(text, K) {
      const out = [];
      (text.match(PRE) || []).forEach(p => {
        const w = p.startsWith(' ') ? SP + p.slice(1) : (/^\s+$/.test(p) ? p.replace(/ /g, SP) : SP + p);
        // whitespace-only pieces: characters directly
        let syms = [];
        Array.from(w).forEach(ch => { if (chars.has(ch)) syms.push(ch); else Array.from(enc.encode(ch)).forEach(b => syms.push('<0x' + b.toString(16).toUpperCase().padStart(2, '0') + '>')); });
        for (;;) {
          let bi = -1, br = K;
          for (let i = 0; i < syms.length - 1; i++) { const r = rank.get(syms[i] + '\u0001' + syms[i + 1]); if (r !== undefined && r < br) { br = r; bi = i; } }
          if (bi < 0) break;
          syms.splice(bi, 2, syms[bi] + syms[bi + 1]);
        }
        syms.forEach(s => out.push(s));
      });
      return out;
    }
    // ---- UI ----
    const DEF = "Unbelievable! The cats were playing 2025 times 🙂";
    const EX = { 'Sentence': DEF, 'Rare word': 'antidisestablishmentarianism', 'Numbers': 'Pi is 3.14159265', 'Emoji': '🎉🐱🚀', 'Other script': 'こんにちは世界', 'Typos': 'teh cat sta on the mta' };
    let K = merges.length;
    const st = document.createElement('style');
    st.textContent = `
.${P}root{font:14px/1.4 system-ui,sans-serif;color:var(--fg);display:flex;flex-direction:column;gap:10px}
.${P}row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.${P}root button{background:var(--bg-2,rgba(128,128,128,.12));color:var(--fg);border:1px solid var(--line,rgba(128,128,128,.35));border-radius:8px;padding:5px 11px;font:inherit;cursor:pointer}
.${P}root button:hover{border-color:var(--accent)}
.${P}root button:focus-visible,.${P}root textarea:focus-visible,.${P}root input:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.${P}tag{font-size:12px;color:var(--accent2);border:1px dashed var(--accent2);border-radius:6px;padding:3px 8px}
.${P}root textarea{width:100%;box-sizing:border-box;min-height:56px;resize:vertical;background:var(--bg-2,rgba(128,128,128,.12));color:var(--fg);border:1px solid var(--line,rgba(128,128,128,.35));border-radius:8px;padding:8px 10px;font:15px system-ui,sans-serif}
.${P}chips{display:flex;flex-wrap:wrap;gap:5px;padding:10px;border:1px solid var(--line,rgba(128,128,128,.3));border-radius:10px;background:var(--bg-2,rgba(128,128,128,.07));min-height:60px}
.${P}chip{display:flex;flex-direction:column;align-items:center;border-radius:6px;padding:2px 7px 1px;border:1px solid;font:15px ui-monospace,monospace;white-space:pre}
.${P}chip i{font:normal 10px ui-monospace,monospace;color:var(--muted)}
.${P}chip.b{border-style:dashed}
.${P}stats{display:flex;flex-wrap:wrap;gap:16px;font-size:13px;color:var(--muted)}
.${P}stats b{color:var(--fg);font-size:16px}
.${P}ml{font:13px ui-monospace,monospace;color:var(--muted);min-height:20px}
.${P}ml b{color:var(--accent)}
.${P}see{font-size:13px;color:var(--muted);border-left:3px solid var(--accent);padding:2px 10px}
.${P}see b{color:var(--fg)}
.${P}root input[type=range]{flex:1;min-width:140px;accent-color:var(--accent)}`;
    el.appendChild(st);
    const root = document.createElement('div'); root.className = P + 'root'; el.appendChild(root);
    root.innerHTML = `
<div class="${P}row"><span class="${P}tag">Toy BPE: ${merges.length} merges learned from a ~1 KB corpus. Real tokenizers learn 30,000 to 200,000+ from huge corpora.</span></div>
<textarea class="${P}in" aria-label="Text to tokenize" spellcheck="false"></textarea>
<div class="${P}row ${P}ex"></div>
<div class="${P}chips" aria-live="polite"></div>
<div class="${P}stats"></div>
<div class="${P}row"><button class="${P}b1" aria-label="Fewer merges">◀ unmerge</button><label for="${P}rng" style="color:var(--muted)">Merges applied: <b class="${P}kv" style="color:var(--fg)"></b></label><input id="${P}rng" class="${P}rng" type="range" min="0" max="${merges.length}" value="${K}"><button class="${P}b2" aria-label="More merges">merge ▶</button><button class="${P}reset">Reset</button></div>
<div class="${P}ml"></div>
<div class="${P}see"><b>What you're seeing:</b> <span class="${P}msg"></span></div>`;
    const $ = s => root.querySelector('.' + P + s);
    const inp = $('in'), chips = $('chips'), stats = $('stats'), rng = $('rng'), ml = $('ml'), msg = $('msg');
    Object.keys(EX).forEach(n => { const b = document.createElement('button'); b.textContent = n; b.onclick = () => { inp.value = EX[n]; render(); }; $('ex').appendChild(b); });
    const vis = s => s.replace(new RegExp(SP, 'g'), '·').replace(/\n/g, '↵');
    function render() {
      const text = inp.value, toks = encode(text, K);
      chips.innerHTML = '';
      toks.forEach((t, i) => {
        const h = (i * 137.5) % 360, c = document.createElement('span'), isB = /^<0x/.test(t);
        c.className = P + 'chip' + (isB ? ' b' : '');
        c.style.background = `hsl(${h} 60% 55% / .22)`; c.style.borderColor = `hsl(${h} 65% 55% / .8)`;
        c.title = isB ? 'byte fallback: this character is not in the vocabulary, so it is spelled as raw UTF-8 bytes' : 'token id ' + id.get(t);
        c.innerHTML = '<span></span><i></i>'; c.firstChild.textContent = vis(t); c.lastChild.textContent = id.get(t);
        chips.appendChild(c);
      });
      const nc = Array.from(text).length;
      stats.innerHTML = `<span><b>${nc}</b> characters</span><span><b>${toks.length}</b> tokens</span><span><b>${toks.length ? (nc / toks.length).toFixed(2) : '0'}</b> chars per token</span><span>vocab size <b>${id.size - 256 + 256 - (256 - 0) + 256}</b></span>`;
      const vsz = 256 + chars.size + K; stats.lastChild.innerHTML = `vocab size <b>${vsz}</b>`;
      $('kv').textContent = K + ' / ' + merges.length;
      rng.value = K;
      const m = merges[K - 1];
      ml.innerHTML = K === 0 ? 'No merges yet: every character is its own token.' : `Merge #${K}: <b>${vis(m.a)}</b> + <b>${vis(m.b)}</b> → <b>${vis(m.ab)}</b> (pair seen ${m.count}× in the corpus)`;
      const nb = toks.filter(t => /^<0x/.test(t)).length;
      msg.textContent = `each coloured chip is one token with its ID underneath (· marks a leading space). ` + (nb ? `Dashed chips are raw bytes: characters this toy never saw (emoji, other scripts) fall back to 1 to 4 byte-tokens each. ` : '') + `Frequent pieces from the corpus merge into single tokens; rare words shatter into many. Models only ever see these numbers, never letters.`;
    }
    inp.oninput = render;
    rng.oninput = () => { K = +rng.value; render(); };
    $('b1').onclick = () => { K = Math.max(0, K - 1); render(); };
    $('b2').onclick = () => { K = Math.min(merges.length, K + 1); render(); };
    $('reset').onclick = () => { inp.value = DEF; K = merges.length; render(); };
    inp.value = DEF; render();
    return { destroy() { root.remove(); st.remove(); } };
  }
};
