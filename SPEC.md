# AI Discovery — Data & Visual Contract (read fully before writing anything)

Project: "The Story of AI" — a grand, visual, beginner-friendly encyclopedia of AI from antiquity/1940s to 2026.
Stack: static site, vanilla JS, NO build step, NO npm deps, NO network fetches at runtime (everything offline-capable as a PWA).
Audience: curious people with zero background. Explain like a smart friend: simple words, analogies, then depth. Every claim traceable to a source.

## Golden rules
1. **Accuracy over volume.** Never invent facts, quotes, dates, URLs, paper titles, or numbers. If unsure of a date write it as approximate ("c. 1958") and lower `confidence`. If you do not know something, leave it out.
2. **Cite sources everywhere.** Every item has `sources: [...]` (>=1, ideally 2-3, mixing a primary source + an explainer). 
3. **URLs**: only use URLs you are highly confident are real and stable: arXiv abs pages (`https://arxiv.org/abs/NNNN.NNNNN` — only IDs you are sure of), DOIs, Wikipedia articles (`https://en.wikipedia.org/wiki/Exact_Title`), official lab/org sites & blog posts you're sure of, university pages, ACM/IEEE/Nature/Science landing pages, Stanford AI Index, Our World in Data, Distill.pub, 3Blue1Brown, Computer History Museum, Britannica, Internet Archive. If unsure of a deep link, link the Wikipedia article or the org's stable homepage instead. Use WebSearch (if you have it) to double-check anything recent (2024-2026) or uncertain. Network egress is restricted, so you cannot verify links by fetching; be conservative.
4. **No copyrighted text.** Write everything in your own words. Short quotes (<15 words) only if 100% certain of wording and attribution; otherwise paraphrase.
5. **Simple first.** Every concept/event gets an `eli5` (one or two plain sentences a 12-year-old gets). Avoid unexplained jargon; if you must use a term, it should exist in glossary or concepts.
6. **Neutral, balanced tone.** Credit multiple contributors (AI history is full of disputed credit; say so when relevant). Note limits/criticisms, not just hype.
7. **Today is Dec 2026.** Your reliable knowledge may end earlier. For anything 2025-2026 you are not sure about, use WebSearch if available, or set `confidence:"medium"`/omit. Never fabricate model names/versions/benchmarks.
8. Files are plain JS (no modules/import). Use ONLY the registration pattern below. Keep each file under ~35 KB (split into `-a`, `-b`, `-c` parts when needed). Escape quotes correctly; ALWAYS validate with `node --check data/yourfile.js` and with `node tools/validate.js` (once it exists) before finishing.
9. Do NOT edit files you do not own. Do NOT touch git (the master commits). Only create/modify the files listed in your assignment.

## Registration pattern
Each data file starts with nothing special; the global `AI` object is created by `js/core.js` before data loads, but for node validation also support absent AI:
```js
(globalThis.AI = globalThis.AI || {}); AI.timeline = AI.timeline || [];
AI.timeline.push(
  { /* item */ },
  { /* item */ }
);
```
Collections: `timeline, eras, people, concepts, papers, capabilities, models, orgs, society, glossary, resources, futures`.
Filenames: `data/<collection>-<anything>.js` (e.g. `data/timeline-1950s.js`). The master generates the loader manifest by scanning `data/`.

## Common types
`Source = { t: "Title shown", u: "https://...", k: "paper|book|article|official|wiki|video|course|data|museum|interview" }`
`id` = kebab-case ASCII, unique within collection. People ids: `firstname-lastname` (e.g. `geoffrey-hinton`, `alan-turing`, `fei-fei-li`, `yann-lecun`; for single names/initials: `john-mccarthy`). Strip accents/punctuation.
`confidence`: "high" (default, omit) | "medium" (some details uncertain).
Years are integers. Dates `date: "1956-07"` or `"1997-05-11"` optional ISO-ish.

## Eras (canonical ids — everyone uses these in `era` fields)
- `prehistory` Myths & mechanical dreams (antiquity–1942): logic, automata, Babbage/Lovelace, Boole, Turing machine, cybernetics roots
- `birth` The Birth of AI (1943–1955→1956): McCulloch–Pitts, Turing, Shannon, Dartmouth workshop
- `golden` Golden Years & Symbolic AI (1956–1974): Logic Theorist, ELIZA, perceptron, Shakey
- `winter1` First AI Winter (1974–1980): Lighthill, perceptron limits, funding cuts
- `expert` Expert Systems Boom (1980–1987): XCON, Japan 5th gen, Lisp machines, backprop revival
- `winter2` Second Winter & Quiet Revolution (1987–1999): statistical ML, SVMs, Deep Blue, LeNet, LSTM
- `ml` Machine Learning Era (2000–2011): web-scale data, Netflix prize, Watson, GPUs begin
- `deep` Deep Learning Revolution (2012–2016): AlexNet, word2vec, GANs, AlphaGo, ResNet
- `transformer` Transformers & Foundation Models (2017–2021): Attention Is All You Need, BERT, GPT-2/3, AlphaFold2, scaling laws
- `generative` The Generative Boom (2022–2023): Stable Diffusion, ChatGPT, GPT-4, Claude, Llama, regulation starts
- `agentic` Reasoning & Agents (2024–2026): reasoning models, tool use/MCP, agents, multimodal, open-weights, AI in science & coding

## Schemas

### timeline (data/timeline-*.js) — AI.timeline
`{ id, year, date?, title, cat, era, summary, eli5, people:[personIds], concepts:[conceptIds], impact: 1|2|3, sources:[Source], confidence? }`
- `cat`: "theory" | "hardware" | "algorithm" | "model" | "product" | "policy" | "safety" | "winter" | "milestone" | "science"
- `summary`: 2-4 sentences, concrete (who/what/where/why it mattered). `impact` 3 = world-changing milestone (limit ~15% of items).
- Aim for the density asked in your assignment. Chronological, concrete, no filler.

### eras (data/eras-*.js) — AI.eras
`{ id (from list above), name, start, end, tagline, color (hex), story:[paragraph strings, 4-6 paragraphs, vivid narrative storytelling], whatChanged: "one sentence", keyIdeas:[strings], mood: "one phrase (e.g. 'Wild optimism')", sources:[Source] }`

### people (data/people-*.js) — AI.people
`{ id, name, born, died? (omit if living), nationality, role: "short title", orgs:[strings], era (primary era id), known_for: "one line", bio: "3-5 sentences, neutral", contributions:[strings 3-5], concepts:[conceptIds], awards?:[strings], funFact?: "verified, light", sources:[Source] }`
No photos (we don't ship images). Include women and non-Western contributors where historically accurate.

### concepts (data/concepts-*.js) — AI.concepts
`{ id, name, group, level: 1|2|3 (1 beginner, 3 advanced), era (era where it became important), year?: when invented/popularized, eli5, analogy: "an everyday analogy (2-3 sentences)", explain:[2-5 paragraphs, plain language, building up], steps?:["How it works in N short steps"], whyItMatters, limits?:"honest limitations", misconceptions?:["Myth: ... Reality: ..."], viz?: "vizKey" (only if one exists in the viz list), related:[conceptIds], people:[personIds], sources:[Source], learnMore:[Source] (trusted deep-dive links: textbooks, 3Blue1Brown, Distill, Karpathy, official docs) }`
- `group`: "Foundations" | "Learning" | "Neural Nets" | "Language" | "Vision & Media" | "Reasoning & Agents" | "Training & Efficiency" | "Safety & Society" | "Hardware & Data"

### papers (data/papers-*.js) — AI.papers
`{ id, title (exact), authors:"First Author et al." or full list if <=4, year, venue, url, summary: "2-3 sentences what it did", eli5, impact: "why it mattered (1-2 sentences)", cat:"foundational|vision|language|rl|generative|systems|safety|science|book|report", people:[personIds], concepts:[conceptIds], sources?:[Source] (secondary explainers) }`
Include landmark books/essays/reports too (cat "book"/"report"), e.g. Turing 1950, Dartmouth proposal, Minsky–Papert Perceptrons, Lighthill Report, Russell & Norvig, Stanford AI Index, etc. Only exact, real, well-known titles.

### capabilities (data/capabilities-*.js) — AI.capabilities
`{ id, name, domain: "Vision|Language|Games|Speech & Audio|Science|Code|Reasoning|Robotics|Creativity|Agents|Medicine|Everyday", year, before: "what was impossible/clumsy before", after: "what became possible", enabledBy:[conceptIds], examples:[strings, real named systems/products], limits:[strings], people?:[], sources:[Source] }`

### models (data/models-*.js) — AI.models  (landmark systems/model families, 1950→2026)
`{ id, name, org, year, type: "program|network|llm|vision|image-gen|rl|multimodal|reasoning|science|robotics|speech", note: "2 sentences", params?: "e.g. '175B' only if well-known", open?: true|false (open weights), concepts:[], sources:[Source] }`

### orgs (data/orgs-*.js) — AI.orgs
`{ id, name, type: "lab|company|university|nonprofit|government|community", founded, hq, known_for, story: "3-4 sentences", key_people:[personIds], milestones:[strings with years], sources:[Source] }`

### society (data/society-*.js) — AI.society  (ethics, safety, law, economy, culture, risks, debates)
`{ id, title, kind: "risk|debate|policy|economics|culture|safety-research|law|environment", era?, summary, eli5, points:[balanced bullet strings, incl. critiques & counter-views], timeline?:[{year, text}], people:[], concepts:[], sources:[Source] }`

### glossary (data/glossary-*.js) — AI.glossary
`{ term, def: "1-2 plain sentences", also?: "synonyms/abbr", see?:[conceptIds] }`  (target 250+ terms, alphabetical not required)

### resources (data/resources-*.js) — AI.resources  (trusted places to learn more)
`{ id, title, by, kind: "course|book|video|article|tool|lab-blog|podcast|dataset|newsletter|reference|community", level: 1|2|3, free: true|false, url, desc: "1-2 sentences why it's good", topics:[strings] }`
Only reputable, verified-known resources (e.g., Andrew Ng's ML Specialization, fast.ai, Karpathy's "Neural Networks: Zero to Hero", 3Blue1Brown, Distill, Stanford CS229/CS231n/CS224n, Hugging Face courses, Russell & Norvig, Goodfellow et al. Deep Learning book, Our World in Data, AI Index...).

### futures (data/futures-*.js) — AI.futures  (open questions & frontiers)
`{ id, title, kind: "open-question|frontier|forecast-debate", summary, eli5, views:[{who:"school of thought", claim}], whatToWatch:[strings], sources:[Source] }`  — present competing views fairly; no predictions stated as facts.

## Concept ids that MUST exist (used for cross-links; use exactly these ids)
Part 1 (foundations → deep learning): what-is-ai, turing-test, symbolic-ai, expert-systems, search-heuristics, game-playing-minimax, knowledge-representation, machine-learning, supervised-learning, unsupervised-learning, reinforcement-learning, perceptron, artificial-neuron, neural-network, backpropagation, gradient-descent, loss-function, overfitting, regularization, bias-variance, decision-trees, svm, bayesian-reasoning, probabilistic-models, hidden-markov-models, k-means-clustering, dimensionality-reduction, feature-engineering, ensemble-methods, cnn, convolution, recurrent-networks, lstm, deep-learning, gpu-computing, big-data-datasets, word-embeddings, autoencoders, gans, evaluation-benchmarks, optimizers-adam, batch-normalization, dropout, transfer-learning, activation-functions, universal-approximation
Part 2 (modern): sequence-to-sequence, attention-mechanism, self-attention, transformer, tokenization, pretraining, language-model, bert, gpt, scaling-laws, emergent-abilities, in-context-learning, prompt-engineering, chain-of-thought, instruction-tuning, rlhf, constitutional-ai, dpo, fine-tuning, lora-peft, quantization, distillation, mixture-of-experts, inference-kv-cache, flash-attention, long-context, rag, vector-databases, embeddings-semantic, agents-tool-use, function-calling, mcp-model-context-protocol, computer-use, reasoning-models, test-time-compute, multimodal-models, vision-transformers, clip, diffusion-models, text-to-image, text-to-video, speech-recognition-synthesis, alphago-mcts, deep-rl, world-models, hallucination, alignment, interpretability, red-teaming, synthetic-data, open-weights, agi-asi, ai-coding-assistants, robotics-embodied-ai, ai-for-science, state-space-models, ai-chips-tpus, data-centers-energy, ai-regulation, ai-evaluation-agents
(You may add more concept ids of your own inside your own file if valuable; others won't reference them.)

## Visuals (interactive, in-browser, no libs)
Each viz file registers functions: 
```js
(globalThis.AI = globalThis.AI || {}); AI.viz = AI.viz || {};
AI.viz['gradient-descent'] = {
  title: "Roll the ball downhill",
  caption: "One-sentence what to do / look at.",
  height: 360,                 // px suggested
  mount(el, ctx) { /* build DOM/canvas inside el; return optional {destroy(){...}} */ }
};
```
- `ctx` = `{ colors: {bg, fg, muted, accent, accent2, good, bad, grid}, isDark: boolean, onResize(cb) }`. Use CSS variables where possible: `var(--accent)`, `var(--fg)`, `var(--bg-2)`, `var(--muted)`, `var(--line)`. For canvas, read `getComputedStyle(el).getPropertyValue('--accent')` (ctx.colors does this at mount).
- Must be: self-contained, responsive (width = el.clientWidth, use ResizeObserver; devicePixelRatio aware), touch + mouse, keyboard-accessible controls (real `<button>`, `<input type=range>` with labels), 60fps with requestAnimationFrame that is cancelled in destroy(), `prefers-reduced-motion` respected (no autoplay loops if reduced).
- Always include a small **"What you're seeing"** text line inside the viz and a visible Reset button. Educational clarity > flash. Show the *intuition* (tiny honest simulations, real math where cheap — e.g. actually run gradient descent, actually train a tiny network in JS).
- Style via your own scoped classes prefixed `v-<key>-` and inline `<style>` appended once inside el. Don't depend on page CSS except the variables above.
- Test headlessly: Chromium + Playwright are preinstalled (`require('playwright')`). Write a small test page harness in the scratchpad that loads `js/core.js` stub + your file and mounts each viz, asserting no console errors and taking a screenshot (look at it!). 

Viz keys (canonical; concepts reference them via `viz`):
Set A: `neuron`, `perceptron`, `gradient-descent`, `nn-playground`, `overfitting`, `kmeans`, `minimax`
Set B: `convolution`, `attention`, `tokenizer`, `embeddings`, `sampling-temperature`, `markov-text`
Set C: `diffusion`, `rl-gridworld`, `scaling-laws`, `backprop`, `rag`, `agent-loop`, `timeline-race`
Concept → viz map: artificial-neuron→neuron, perceptron→perceptron, gradient-descent→gradient-descent, neural-network→nn-playground, overfitting→overfitting, k-means-clustering→kmeans, game-playing-minimax→minimax, convolution→convolution, self-attention→attention, tokenization→tokenizer, word-embeddings & embeddings-semantic→embeddings, language-model→markov-text, sampling in LLMs→sampling-temperature (attach to `gpt`), diffusion-models→diffusion, reinforcement-learning→rl-gridworld, scaling-laws→scaling-laws, backpropagation→backprop, rag→rag, agents-tool-use→agent-loop, (timeline-race is used on home/timeline page: compute/milestones racing animation).
