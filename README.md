# The Story of AI

An illustrated, interactive, source-cited history of artificial intelligence — from ancient automata to reasoning agents — explained simply, with hands-on visuals. A static, offline-capable PWA: no build step, no dependencies.

**Contents:** ~290 timeline events · 11 era narratives · 100+ concepts (each with an ELI5, an analogy and trusted "learn more" links) · 130+ people · 200+ landmark papers/books/reports · 50 capabilities unlocked · 100+ landmark models · labs · society & ethics topics · open questions · 360-term glossary · 119 curated learning resources · 20 interactive visuals (neural-net playground, attention, gradient descent, diffusion, RL, tokenizer, …).

## Run locally
```bash
node tools/build.js          # regenerates js/files.js and the service-worker cache list
python3 -m http.server 8000  # then open http://localhost:8000
```
## Deploy
GitHub Pages: Settings → Pages → Source: *GitHub Actions*; the workflow in `.github/workflows/pages.yml` publishes on push to `main`.

## Structure
- `data/*.js` — all content, plain JS registering into `window.AI.<collection>` (schemas in `SPEC.md`)
- `js/viz/*.js` — interactive visuals (`AI.viz[key] = {title, caption, mount(el, ctx)}`)
- `js/app.js` — router + page renderers; `css/style.css`; `sw.js` + `manifest.webmanifest` (PWA)
- `tools/validate.js` — checks required fields, duplicate ids, URL shape, cross-references

## Contributing / accuracy
Content was drafted by a team of AI agents and has **not been fact-checked line by line**; URLs were written from memory and not fetched. Every entry cites sources — verify against them, and please open issues/PRs with corrections. Run `node tools/validate.js` before submitting.
