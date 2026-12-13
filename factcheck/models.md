# Fact-check log: models (data/models-a.js, -b.js, -c.js)

Scope: 104 entries. All were read and sanity-checked against general knowledge. A limited set were web-searched and marked `checked: "2026-12"`; the rest are NOT marked checked (no per-entry search).

## Corrections

| id | field | was | now | evidence |
|---|---|---|---|---|
| samuel-checkers | note | "beat a strong amateur on TV in 1956 demos and later years" | "demonstrated publicly in the 1950s and in 1962 beat Robert Nealey ... in a publicised match"; confidence flag removed | https://en.wikipedia.org/wiki/Arthur_Samuel_(computer_scientist) (1956 TV claim not found; 1962 Nealey match and 1959 "machine learning" confirmed) |

## Verified (searched) and marked checked
- claude-4 (Opus 4.5 released 24 Nov 2025): https://anthropic.com/news/claude-opus-4-5
- gemini-3 (announced 18 Nov 2025): https://www.techcrunch.com/2025/11/18/google-launches-gemini-3-with-new-coding-app-and-record-benchmark-scores/
- kimi-k2 (about 1T total / 32B active, July 2025, open weights): https://simonwillison.net/2025/Jul/11/kimi-k2/
- gpt-oss (20B/120B, 5 Aug 2025; 120b is 117B total): https://openai.com/index/introducing-gpt-oss/
- grok-3-4 (Grok 3 Feb 2025, Grok 4 10 Jul 2025): https://www.axios.com/2025/07/10/grok4-grok-xai-elon-musk
- qwen3 (235B-A22B, Apr 2025, Apache 2.0): https://qwenlm.github.io/blog/qwen3/
- llama-4 (Scout/Maverick, Apr 2025): https://llm-stats.com/models/compare/llama-4-maverick-vs-qwen3-235b-a22b

## Not individually searched
All other entries (including parameter counts such as GPT-3 175B, PaLM 540B, Gopher 280B, MT-NLG 530B, Falcon, Mistral/Mixtral, Grok-1 314B, DeepSeek-V3/R1 671B) appeared consistent with well-known public figures but were not web-verified in this pass, so they carry no `checked` field. No entries were found to be fabricated. AlphaFold 3 is flagged open=false (code and weights are restricted to academic access) and was left as is.
