# STRICT addendum (wave 2) — read after PROTOCOL.md
A previous pass was too shallow: agents checked ~10% of entries and declared the rest "looked fine". That is NOT acceptable.
Rules for this pass:
1. Your slice file lists `file<TAB>id` lines. EVERY listed id must get at least one WebSearch aimed at its key facts (batch 4-6 independent searches per turn). Do not stop until every id is processed. "Matches my memory" is NOT verification.
2. Mark `checked: "2026-12"` on an entry ONLY after a search result confirmed its main claims (date, names, attribution, title/authors/venue, numbers). Fix errors found. If a search is inconclusive, soften/remove the unverifiable specific and set `confidence: "medium"` (no `checked`).
3. Sources: for each entry confirm at least one source URL appeared in search results; otherwise replace it with a search-confirmed URL or add `unverified: true` to that source object.
4. Make edits with the Edit tool using small unique old_strings (other agents edit neighbouring entries in the same files concurrently). After your last edit, run `node --check` on each file you touched.
5. Log all corrections/removals in `factcheck/<slice-name>.md` (table | id | field | was | now | evidence URL |), plus a short list of ids you could not verify.
6. Final report (<=60 words): processed N of N; checked K; corrected C; removed R; unverifiable U.
