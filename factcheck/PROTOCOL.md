# Fact-check protocol (read fully)

Context: every file in `data/` was drafted from model memory with NO web access. Your job is to verify it against the live web and FIX it. Network: direct fetching of arxiv.org / wikipedia.org / doi.org is blocked, but the **WebSearch tool works** (load it with ToolSearch `select:WebSearch` if not loaded) and returns titles, URLs and factual summaries. Use `mode: "standard"`. Batch several independent searches in one turn. Be efficient: one well-aimed search per claim cluster, not per word.

## What to verify, per entry (highest risk first)
- Dates & years, who did what (attribution), names/spellings, titles, venues, organisations, numbers (params, scores, counts), "first"/"only"/"largest" claims, birth/death years, awards, role/affiliation claims (as of what date).
- For papers: exact title, authors, year, venue, and that the arXiv id / DOI / URL really belongs to that paper (a search that returns the same URL alongside the title/authors confirms it).
- For sources/learnMore/resources URLs: a URL counts as VERIFIED only if it appeared in a search result (or you searched the exact title/site and the same URL came back). For `sources` entries you cannot confirm, either replace the URL with a search-confirmed URL for the same material, or set `unverified: true` on that source object. Never invent a URL.
- Concept explanations: check technical correctness and any dated/attributed claims inside them (e.g. "invented in 1986 by ...").

## How to fix
- Edit the data file in place with the Edit tool (unique `old_string`; keep style/format; keep ids unchanged; keep files valid JS: run `node --check <file>` after editing). Minimal edits: correct the wrong fact, do not rewrite prose style.
- If a claim cannot be verified after a reasonable search and is specific (a date, number, quote, award, role): remove it or soften it ("c.", "around") and set `confidence: "medium"` on the entry. Delete fabricated entries outright (and tell the master in your report so references can be cleaned).
- When all key claims of an entry are confirmed (corrected or already right), add the field `checked: "2026-12"` to that entry. Do not add it if material claims remain unverified.
- Log EVERY correction/removal in `factcheck/<your-slice>.md` as a markdown table: `| id | field | was | now | evidence (URL from search) |`. Also list entries you could not verify. This log is published on the site, so keep it factual and short.
- Do not touch files outside your slice (other agents are editing in parallel). Do not use git.

## Efficiency & honesty
- Prioritise: first pass all entries for obvious dated/attributed claims; spend extra effort on 2023-2026 items and on anything that looks surprising. If you run short of budget, say which entries were NOT reached rather than marking them checked.
- Never mark `checked` on an entry you did not actually search.
- Final report (<=80 words): entries examined, corrected, removed, left unverified, and any cross-file issues (ids to remove/rename).
