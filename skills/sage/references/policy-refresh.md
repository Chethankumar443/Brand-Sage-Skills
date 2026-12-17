# Policy refresh — keeping GEO rules current

AI search is young and its rules change. This file records the facts the
skill relies on, where each came from, and how to refresh them without
rewriting the whole skill.

**Last reviewed: 2026-12-17** (the date in `SKILL.md` frontmatter must match).

---

## When to run a refresh

Run this procedure when any of these is true:

1. The user asks to "refresh GEO rules", "update the playbook", "is this still
   current?", or "what changed in AI search?".
2. `last_reviewed` in `SKILL.md` frontmatter is more than 90 days before today
   and the task depends on crawler, schema, Search Console or platform facts.
3. A finding depends on a row in the volatile-facts table and the row is more
   than 90 days old.
4. You are about to state a fact as current and do not see it in the table.

If there is no web access, say so plainly: *"Not refreshed — no web access;
rules last reviewed on 2026-12-17."* Do not guess at changes.

---

## Volatile facts (as of 2026-12-17)

Treat every row as "believed true on this date", not eternal truth.

### Google Search and AI features

| Fact | As of | Primary source |
|---|---|---|
| Google's guidance: optimizing for generative AI search is "still SEO"; it explicitly says to ignore `llms.txt`, that no special chunking, rewriting or schema is required, and not to chase inauthentic mentions | 2026-12 | AI optimization guide — `https://developers.google.com/search/docs/fundamentals/ai-optimization-guide` |
| Search Console **Search generative AI** control (Settings → Search generative AI; `include` / `exclude` / `inherit`) rolled out worldwide; affects AI Overviews, AI Mode and generative features in Discover; `exclude` takes 1–2 days; not a ranking signal; does not affect training | 2026-12 | Search Console blog and help pages on the Search generative AI control (August 2026) |
| Search Console **Generative AI performance report**: clicks, impressions, CTR for AI Overviews and AI Mode for all properties; 1 Dec 2026 update added AI query groups with impression share and platform properties (YouTube, Instagram, TikTok, X) | 2026-12 | Search Central blog, "Deeper insights into your Search generative AI and property group performance in Search Console" (1 Dec 2026) |
| `Google-Extended` governs Gemini / Vertex training and non-Search grounding; it does not control Search inclusion, AI Overviews or AI Mode | 2026-12 | Google crawlers overview + AI optimization guide |
| `nosnippet`, `max-snippet`, `data-nosnippet` limit use in AI Overviews and AI Mode; `noindex` removes the page from Search and its AI features; paywall structured data lets Google index a preview | 2026-12 | Google AI optimization guide + crawlers overview |
| Google intends to support a shared machine-readable training-preference signal, `user-agent: __usage_ai-training`, in early 2027 | 2026-12 | Google crawlers overview (2026) |
| Google points site owners to agentic-experience guidance (`web.dev/articles/ai-agent-site-ux`) and the Universal Commerce Protocol (`ucp.dev`) for agentic experiences | 2026-12 | AI optimization guide |
| User-triggered Google fetchers (`Google-Agent`, `Google-GeminiNotebook`, `Google Messages`) cannot be blocked with robots.txt in general | 2026-12 | Google crawlers overview |

### Crawlers and controls by platform

| Fact | As of | Primary source |
|---|---|---|
| OpenAI: `OAI-SearchBot` (search answers; opting out removes the site from search answers; ~24h to apply; IPs at `openai.com/searchbot.json`), `ChatGPT-User` (user-triggered; robots.txt may not apply), `GPTBot` (training), `OAI-AdsBot` (ad landing-page validation only; `openai.com/adsbot.json`) | 2026-12 | OpenAI bots documentation |
| Anthropic: `ClaudeBot` (training), `Claude-User` (user-initiated browsing; blocking may reduce visibility in user-directed web search), `Claude-SearchBot` (search index and relevance); all honour robots.txt including `Crawl-delay`; since 30 Oct 2026 Anthropic also recognises the machine-readable no-AI-training preference signal (IETF aipref), but explicit `ClaudeBot` rules take priority | 2026-12 | Anthropic crawler support article (updated 4 Nov 2026) |
| Perplexity: `PerplexityBot` (search, honours robots.txt, up to 24h to apply, IPs at `perplexity.ai/perplexitybot.json`); `Perplexity-User` (user-triggered, generally ignores robots.txt, IPs at `perplexity.ai/perplexity-user.json`) | 2026-12 | Perplexity crawler documentation |
| Apple: `Applebot` serves Siri, Spotlight and Safari search and also supplies grounding context for Apple Intelligence answers from broad world knowledge; `nosnippet` opts out of AI answers; `isAccessibleForFree: false` excludes paywalled content from AI grounding; `Applebot-Extended` is a training opt-out label, not a crawler; Applebot follows Googlebot rules when robots.txt names Googlebot but not Applebot; no Crawl-delay | 2026-12 | Apple support article 119829 (updated 4 Sept 2026) |

### Structured data

| Fact | As of | Primary source |
|---|---|---|
| FAQPage: Google stopped showing FAQ rich results for all sites on 7 May 2026; Rich Results Test support dropped June 2026; Search Console API support removed August 2026. Still valid markup, no rich result | 2026-12 | Google FAQPage structured-data doc + Search updates |
| Deprecated for rich results: HowTo (2023), SpecialAnnouncement, CourseInfo, EstimatedSalary, LearningVideo, VehicleListing (2025), Practice Problem (doc removed January 2026), ClaimReview rich results (2025; Fact Check Explorer still uses it) | 2026-12 | Google Search updates + Search Gallery |
| Live Search Gallery types: Article, Breadcrumb, Carousel, Course list, Dataset, Discussion forum, Education Q&A, Employer aggregate rating, Event, Image metadata, Job posting, Local business, Math solver, Movie, Organization, Product, Profile page, Q&A, Recipe, Review snippet, Software app, Speakable, Subscription/paywalled content, Vacation rental, Video | 2026-12 | Search Gallery — `https://developers.google.com/search/docs/appearance/structured-data/search-gallery` |

Third-party statistics about AI citations (quote rates, position bias, mention
correlations) are **not** facts to bake in. If a report cites one, name the
study and its date, and prefer primary sources.

---

## Primary-source watchlist

Refresh in this order. Fetch the page; do not rely on search snippets.

1. Google Search updates / changelog: `https://developers.google.com/search/updates`
2. Google AI optimization guide: `https://developers.google.com/search/docs/fundamentals/ai-optimization-guide`
3. Google crawlers overview: `https://developers.google.com/search/docs/crawling-indexing/overview-google-crawlers`
4. Google Search Central blog (Search Console and AI features): `https://developers.google.com/search/blog`
5. Search Gallery and the FAQPage / review-snippet docs: `https://developers.google.com/search/docs/appearance/structured-data/search-gallery`
6. OpenAI bots: `https://platform.openai.com/docs/bots` and the two JSON files on `openai.com`
7. Anthropic crawler article: `https://support.anthropic.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler`
8. Perplexity crawler docs (the two JSON files on `perplexity.ai`)
9. Apple crawler article: `https://support.apple.com/en-us/119829`
10. Bing crawlers: `https://www.bing.com/webmasters/help/which-crawlers-does-bing-use-8c184ec0` · IndexNow: `https://www.indexnow.org/`
11. Schema.org releases: `https://schema.org/docs/releases.html`
12. Agent Skills spec (frontmatter rules): `https://agentskills.io/specification`

What to look for on each page: new or renamed user-agent tokens; new
robots.txt or preference signals; new Search Console controls or reports; new
or retired structured-data types; changed statements about AI features,
snippets or paywalls; new agentic-experience guidance.

---

## Refresh procedure

1. **State the baseline.** List the table rows above you intend to check, with
   today's date.
2. **Fetch the sources** you can reach. For each, record: URL, date, what it
   says now, whether it differs from the table.
3. **Classify each check:** Changed / Unchanged / Could not verify (with reason).
4. **Update the skill files** for every "Changed" item:
   - the affected reference file(s): `ai-access.md`, `structured-data.md`,
     `visibility-audit.md`, `answer-content.md`, `question-set.md`,
     `keyword-research.md`, `change-guard.md`,
     `experiments-and-attribution.md`, `assets/seo-geo.template.md`;
   - this file's volatile-facts table (fact, `as of` date, source);
   - `Last reviewed: YYYY-MM-DD` in `SKILL.md` frontmatter and in every touched
     reference;
   - the changelog below.
5. **Never delete a fact** without recording what replaced it. If a control was
   removed or renamed, keep a one-line note ("`X` retired YYYY-MM; use `Y`").
6. **Report to the user:**

```
## GEO rules refresh — <YYYY-MM-DD>

| Area | Previous | Now | Source | Status |
|---|---|---|---|---|
| e.g. FAQPage | rich results | no rich results; Rich Results Test dropped | developers.google.com/... | Changed (2026-05-07) |

Updated files: …
Not verified: … (reason)
last_reviewed: <YYYY-MM-DD>
```

7. **Write back** to `seo-geo.md` section 9 if a crawler or control fact that
   affects the brand's access policy changed, and add a note to section 10 /
   section 15 (next rules review +90 days).

---

## Changelog

| Version | Date | Change |
|---|---|---|
| 2.2.0 | 2026-12-17 | Renamed the project to **Sage** (skill id `sage`, folder `skills/sage/`, plugin `sage`). Added `references/five-disciplines.md` and wired it into `SKILL.md`: the skill now works across **SEO** (found), **AEO** (answered), **GEO** (cited), **AIO** (AI Optimization, remembered right) and **SXO** (Search Experience Optimization, converted) as one chain. Description triggers now cover AIO, SXO and AI optimization. |
| 2.1.1 | 2026-12-17 | Restored the full trigger and capability coverage in the `SKILL.md` description (robots.txt, llms.txt, rendering, Search Console AI controls, structured data, JSON-LD, E-E-A-T, content brief, prompt set, what keywords should we target, redesign/replatform, answer-first content briefs) inside the Agent Skills spec's 1,024-character limit; keyword lists in both plugin manifests expanded (llms-txt, keyword-research, answer-engine-optimization, generative-engine-optimization, agent-skills). |
| 2.1.0 | 2026-12-17 | Renamed the skill and repository to **AI Optimization Ledger** (id `ai-optimization-ledger`; author and owner Chethan Kumar Jagadish Ulavi; MIT); renamed again to **Sage** in 2.2.0. The clean-room v2 structure and dated 2026 facts were introduced here. Added three playbooks: `question-set.md` (frozen buyer question set with stable IDs, intent mix, CSV), `change-guard.md` (no-JS migration/redesign baseline, redirect map, post-launch parity, robots diff) and `experiments-and-attribution.md` (pre-registered tests, test/control readout, attribution ladder). Audits now include a blind-answer test and a changes-since-last-check table; probes record `k/n` runs and keep named / recommended / own-domain-cited separate. Added `keyword-research.md` (free-source keyword map, intent types, 0–125 heuristic, no invented volume; also covers repo/listing discovery). Added schema parity (field-by-field JSON-LD vs visible page), crawler-log verification (Verified / Failed verification / Unverifiable, tokens that never appear in logs), content shape check (editorial heuristic, not an AI detector), source-or-counted numbers, three-tier quote rule, and profile template `schema_version: 3` (§16 experiments log, §7 keyword clusters). |
| 2.0.0 | 2026-12-17 | First v2 structure (author: Chethan Kumar Jagadish Ulavi). Added the evidence ledger, pre-delivery quality gate, scoring worksheet, worked example and this refresh protocol. Updated 2026 facts: Search Console Search generative AI control and Generative AI performance report (incl. Dec 2026 query groups and impression share), FAQPage retirement details, Practice Problem doc removal, `OAI-AdsBot`, Anthropic aipref signal (Oct 2026), Applebot as Apple Intelligence grounding source (Sept 2026), Google's planned `__usage_ai-training` signal (2027), agent-readiness pointers. Reconciled answer guidance with Google's "no chunking requirement". |
| 1.0.0 | 2026-12-16 | First clean-room release. |
