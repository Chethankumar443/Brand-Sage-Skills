# Policy refresh — keeping SEO, AEO, GEO, AIO and SXO rules current

All five disciplines depend on platform rules that change: search engines rewrite
guidelines, assistants add or rename crawlers, rich results are retired, schema
vocabularies move and Core Web Vitals thresholds evolve. This file records the
facts the skill relies on, where each came from, and how to refresh them
without rewriting the whole skill.

**Last reviewed: 2026-12-17** (the date in `SKILL.md` frontmatter must match).

---

## When to run a refresh

Run this procedure when any of these is true:

1. The user asks to "refresh the rules", "refresh SEO / AEO / GEO / AIO / SXO
   rules", "update the playbook", "is this still current?", or "what changed in
   search or AI search?".
2. `last_reviewed` in `SKILL.md` frontmatter is more than 90 days before today
   and the task depends on crawler, schema, Search Console, page-experience or
   platform facts.
3. A finding depends on a row in any volatile-facts table below and the row is
   more than 90 days old.
4. You are about to state a fact as current and do not see it in the tables.

If there is no web access, say so plainly: *"Not refreshed — no web access;
rules last reviewed on 2026-12-17."* Do not guess at changes.

---

## Volatile facts (as of 2026-12-17)

Treat every row as "believed true on this date", not eternal truth. Refresh by
discipline; a fact that spans two disciplines is listed once under its primary
one and cross-referenced.

### SEO — found

| Fact | As of | Primary source |
|---|---|---|
| Google Search Essentials: technical requirements, spam policies and key best practices make a page eligible; no payment is needed to appear; meeting them still does not guarantee crawling, indexing or serving | 2026-12 | Search Essentials — `https://developers.google.com/search/docs/essentials` |
| Google's guidance for generative AI search is "still SEO": ignore `llms.txt`, no special chunking, rewriting or schema is required, and do not chase inauthentic mentions | 2026-12 | AI optimization guide — `https://developers.google.com/search/docs/fundamentals/ai-optimization-guide` |
| `robots.txt` manages crawl traffic, not indexing. A page disallowed in `robots.txt` can still be indexed if linked elsewhere; use `noindex` or password protection to keep a page out of results | 2026-12 | Robots.txt introduction — `https://developers.google.com/search/docs/crawling-indexing/robots/intro` |
| Sitemaps help discovery and freshness (W3C Datetime `lastmod`); they do not guarantee crawling or indexing; a small site (about 500 pages or fewer) that is comprehensively linked internally may not need one | 2026-12 | Sitemaps overview — `https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview`; Dec 7 2026 Search updates |
| Mobile-first indexing: Google indexes and ranks from the mobile version crawled with the smartphone agent. Responsive design is recommended; a separate mobile version is not strictly required | 2026-12 | Mobile-first indexing — `https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing` |
| Helpful-content guidance: people-first, original information, reporting, research or analysis, substantive coverage, clear sourcing and honest self-assessment against the published questions | 2026-12 | Creating helpful content — `https://developers.google.com/search/docs/fundamentals/creating-helpful-content` |
| Google spam policies cover manipulative practices (including scaled content abuse, site reputation abuse, expired domain abuse, cloaking and link spam) and explicitly include attempts to manipulate generative AI responses; violations can cause demotion or manual actions | 2026-12 | Spam policies — `https://developers.google.com/search/docs/essentials/spam-policies`; Nov 23 2026 back-button-hijacking FAQ |
| Bing Webmaster Guidelines (updated 2026-02-26): SEO fundamentals still apply to Bing, Copilot and grounding API results; use IndexNow for added, updated and removed URLs; sitemaps should list canonical URLs with freshness signals; `noarchive` prevents Copilot use, `nocache` limits Copilot to URL/title/snippet, and `data-nosnippet`/`nosnippet` may limit captions and citation quality; structured data must match visible content | 2026-02 | Bing Webmaster Guidelines — `https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a` |
| IndexNow: participating engines share submitted URLs in a timely manner; notify on added, updated and removed URLs; streaming submissions are preferred over batches | 2026-12 | IndexNow documentation — `https://www.indexnow.org/documentation` and `https://www.indexnow.org/searchengines` |

### AEO — answered

| Fact | As of | Primary source |
|---|---|---|
| Featured snippets are shaped from page content and can also appear in a related-questions group (People Also Ask). Site owners can opt out of all snippets with `nosnippet` or of featured snippets only | 2026-12 | Featured snippets — `https://developers.google.com/search/docs/appearance/featured-snippets` |
| Snippets come primarily from page content; Google may use the meta description when it describes the page better; controls are `nosnippet`, `max-snippet:*` and `data-nosnippet`. There is no fixed meta-description limit; snippets are truncated to fit the device | 2026-12 | Control your snippets — `https://developers.google.com/search/docs/appearance/snippet` |
| Visual Elements gallery documents the common Google result elements and which can be optimized; exact appearance varies by device, country and query and is never guaranteed | 2026-12 | Visual Elements gallery — `https://developers.google.com/search/docs/appearance/visual-elements-gallery` |
| FAQPage: Google stopped showing FAQ rich results for all sites on 7 May 2026; Rich Results Test support dropped June 2026; Search Console API support removed August 2026. The markup is still valid but yields no rich result | 2026-12 | FAQPage doc — `https://developers.google.com/search/docs/appearance/structured-data/faqpage`; Search updates |
| Deprecated for rich results: HowTo (2023), SpecialAnnouncement, CourseInfo, EstimatedSalary, LearningVideo, VehicleListing (2025), Practice Problem (doc removed January 2026), ClaimReview rich results (2025; Fact Check Explorer still uses it) | 2026-12 | Google Search updates + Search Gallery |
| Live Search Gallery structured-data types: Article, Breadcrumb, Carousel, Course list, Dataset, Discussion forum, Education Q&A, Employer aggregate rating, Event, Image metadata, Job posting, Local business, Math solver, Movie, Organization, Product, Profile page, Q&A, Recipe, Review snippet, Software app, Speakable, Subscription/paywalled content, Vacation rental, Video | 2026-12 | Search Gallery — `https://developers.google.com/search/docs/appearance/structured-data/search-gallery` |
| UGC Fresh Data Program (11 Dec 2026 update): dedicated public creator profile pages are optional for forum and Q&A platforms (unique creator attribution remains required); peer-to-peer Q&A discussions are included; `QAPage` with `upvoteCount` and `answerCount` is a supported example | 2026-12 | Search updates + UGC Fresh Data Program — `https://developers.google.com/search/docs/appearance/ugc-fresh-data-program` |

### GEO — cited

| Fact | As of | Primary source |
|---|---|---|
| Google's guidance: optimizing for generative AI Search is "still SEO". It says to ignore `llms.txt`, that no special chunking, rewriting or schema is required, and not to chase inauthentic mentions | 2026-12 | AI optimization guide — `https://developers.google.com/search/docs/fundamentals/ai-optimization-guide` |
| Search Console **Search generative AI** control (Settings → Search generative AI; `include` / `exclude` / `inherit`) is rolled out worldwide; it affects AI Overviews, AI Mode and generative features in Discover; `exclude` takes 1–2 days; it is not a ranking signal and does not affect training | 2026-12 | Search Console blog and help pages on the Search generative AI control (August 2026) |
| Search Console **Generative AI performance report**: clicks, impressions and CTR for AI Overviews and AI Mode for all properties. The 1 Dec 2026 update added AI query groups with impression share and platform properties (YouTube, Instagram, TikTok, X). On 2 Dec 2026 the old "AI features and your website" page was removed and redirects to the AI optimization guide; the guide now includes traffic-identification guidance including the `googsrc=ai-uk` parameter for UK generative-AI clicks | 2026-12 | Search updates; Search Central blog, "Deeper insights into your Search generative AI and property group performance in Search Console" (1 Dec 2026) |
| `Google-Extended` governs Gemini / Vertex training and non-Search grounding; it does not control Search inclusion, AI Overviews or AI Mode | 2026-12 | Google crawlers overview + AI optimization guide — `https://developers.google.com/search/docs/crawling-indexing/overview-google-crawlers` |
| `nosnippet`, `max-snippet` and `data-nosnippet` limit use in AI Overviews and AI Mode; `noindex` removes the page from Search and its AI features; paywall structured data lets Google index a preview | 2026-12 | AI optimization guide + crawlers overview |
| Google intends to support a shared machine-readable training-preference signal, `user-agent: __usage_ai-training`, in early 2027 | 2026-12 | Google crawlers overview (2026) |
| Google points site owners to agentic-experience guidance (`web.dev/articles/ai-agent-site-ux`) and the Universal Commerce Protocol (`ucp.dev`) for agentic experiences | 2026-12 | AI optimization guide |
| User-triggered Google fetchers (`Google-Agent`, `Google-GeminiNotebook`, `Google Messages`) generally cannot be blocked with `robots.txt` | 2026-12 | Google crawlers overview |
| OpenAI: `OAI-SearchBot` (search answers; opting out removes the site from search answers; ~24h to apply; IPs at `openai.com/searchbot.json`), `ChatGPT-User` (user-triggered; robots.txt may not apply), `GPTBot` (training), `OAI-AdsBot` (ad landing-page validation only; `openai.com/adsbot.json`) | 2026-12 | OpenAI bots documentation — `https://platform.openai.com/docs/bots` |
| Anthropic: `ClaudeBot` (training), `Claude-User` (user-initiated browsing; blocking may reduce visibility in user-directed web search), `Claude-SearchBot` (search index and relevance); all honour `robots.txt`, including `Crawl-delay`; since 30 Oct 2026 Anthropic also recognises the machine-readable no-AI-training preference signal (IETF aipref), but explicit `ClaudeBot` rules take priority | 2026-12 | Anthropic crawler support article (updated 4 Nov 2026) — `https://support.anthropic.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler` |
| Perplexity: `PerplexityBot` (search; honours `robots.txt`; up to 24h to apply; IPs at `perplexity.ai/perplexitybot.json`); `Perplexity-User` (user-triggered, generally ignores `robots.txt`, IPs at `perplexity.ai/perplexity-user.json`); neither is used for training foundation models | 2026-12 | Perplexity crawler documentation — `https://docs.perplexity.ai/docs/resources/perplexity-crawlers` |
| Apple: `Applebot` serves Siri, Spotlight and Safari search and also supplies grounding context for Apple Intelligence answers from broad world knowledge; `nosnippet` opts out of AI answers; `isAccessibleForFree: false` excludes paywalled content from AI grounding; `Applebot-Extended` is a training opt-out label, not a crawler; Applebot follows Googlebot rules when `robots.txt` names Googlebot but not Applebot; no `Crawl-delay` | 2026-12 | Apple support article 119829 (updated 2026) — `https://support.apple.com/en-us/119829` |
| Bing and Copilot grounding: SEO fundamentals still apply; content that cannot be reliably rendered may not be indexed or selected for grounding; `noarchive` prevents Copilot use, `nocache` limits Copilot to URL/title/snippet, `data-nosnippet`/`nosnippet` may limit captions and citation quality; structured data may support clearer grounding but does not guarantee visibility | 2026-02 | Bing Webmaster Guidelines (updated 2026-02-26) |

### AIO — remembered right

| Fact | As of | Primary source |
|---|---|---|
| `Organization` structured data on the home page helps Google understand administrative details and disambiguate the organization. Some properties are used behind the scenes (such as `iso6523` and `naics`); others influence visual elements such as the logo and knowledge panel. There are no required properties; add as many relevant ones as possible | 2026-12 | Organization structured data — `https://developers.google.com/search/docs/appearance/structured-data/organization` |
| `ProfilePage` markup is for sites where creators (people or organizations) share first-hand perspectives; it helps Google understand creators and show better content in Discussions and Forums. Other types such as `Article` and `Recipe` can link to `ProfilePage` through their author | 2026-12 | Profile page structured data — `https://developers.google.com/search/docs/appearance/structured-data/profile-page` |
| Schema.org latest published release is 30.1 (2026-09-16): EU Digital Product Passport vocabulary, common eCommerce product data and miscellaneous cleanup. The current version is always at `schema.org/version/latest` | 2026-09 | Schema.org releases — `https://schema.org/docs/releases.html` |
| Google's generative-AI controls: making content available to Googlebot may make it usable by Search (including generative AI features) and by non-Search products and generative AI services subject to controls. Without controls, crawled content may be used for AI model training and for grounding; `Google-Extended` controls Gemini / Vertex training and non-Search grounding | 2026-12 | Control how your content is used for generative AI — `https://developers.google.com/search/docs/fundamentals/gen-ai-controls` |
| Entity clarity signals on Bing: define people, organizations, products and locations consistently; keep each URL focused on one primary topic; place key facts early; keep facts accurate and dates fresh | 2026-02 | Bing Webmaster Guidelines (updated 2026-02-26) |

### SXO — converted

| Fact | As of | Primary source |
|---|---|---|
| Core Web Vitals thresholds: LCP ≤ 2.5 seconds (loading), INP ≤ 200 milliseconds (interactivity), CLS ≤ 0.1 (visual stability); assess at the 75th percentile of page loads, segmented by mobile and desktop; a page passes when all three meet the target at the 75th percentile | 2026-12 | Web Vitals — `https://web.dev/articles/vitals` (reviewed Oct 2024) |
| Stable Core Web Vitals: LCP, CLS and INP. INP became stable in 2024 and replaced FID. Stable metrics change no more than once a year. Lighthouse cannot measure INP in the lab; use Total Blocking Time as a proxy and field data for the real user view | 2026-12 | Web Vitals; INP — `https://web.dev/articles/inp` (updated Sep 2025) |
| Page experience questions: good Core Web Vitals, served securely, displays well on mobile, avoids excessive distracting ads, avoids intrusive interstitials, and makes the main content easy to distinguish | 2026-12 | Understanding page experience — `https://developers.google.com/search/docs/appearance/page-experience` |
| Intrusive interstitials and dialogs obstruct content and can hurt search performance and understanding; show dialogs without interrupting access to the content, including app-install prompts | 2026-12 | Avoid intrusive interstitials and dialogs — `https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials` |

### Cross-discipline

Third-party statistics about AI citations (quote rates, position bias, mention
correlations) are **not** facts to bake in. If a report cites one, name the
study and its date, and prefer primary sources.

---

## Primary-source watchlist

Refresh in this order. Fetch the page; do not rely on search snippets. Some
sources need a rendering browser or a retry when a page is a JavaScript shell.

1. Google Search updates / changelog (covers every discipline): `https://developers.google.com/search/updates`
2. SEO: Search Essentials (`.../docs/essentials`), helpful content
   (`.../docs/fundamentals/creating-helpful-content`), spam policies
   (`.../docs/essentials/spam-policies`), robots.txt introduction
   (`.../docs/crawling-indexing/robots/intro`), sitemaps overview
   (`.../docs/crawling-indexing/sitemaps/overview`), mobile-first indexing
   (`.../docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing`),
   Bing Webmaster Guidelines
   (`https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a`),
   IndexNow (`https://www.indexnow.org/documentation`)
3. AEO: featured snippets (`.../docs/appearance/featured-snippets`), snippet
   controls (`.../docs/appearance/snippet`), visual elements gallery
   (`.../docs/appearance/visual-elements-gallery`), Search Gallery
   (`.../docs/appearance/structured-data/search-gallery`), FAQPage doc
   (`.../docs/appearance/structured-data/faqpage`), UGC Fresh Data Program
   (`.../docs/appearance/ugc-fresh-data-program`)
4. GEO: Google AI optimization guide
   (`.../docs/fundamentals/ai-optimization-guide`), generative-AI controls
   (`.../docs/fundamentals/gen-ai-controls`), Google crawlers overview
   (`.../docs/crawling-indexing/overview-google-crawlers`), Search Central blog
   (`https://developers.google.com/search/blog`), OpenAI bots
   (`https://platform.openai.com/docs/bots`), Anthropic crawler article,
   Perplexity crawler documentation
   (`https://docs.perplexity.ai/docs/resources/perplexity-crawlers`), Apple
   crawler article (`https://support.apple.com/en-us/119829`), Bing guidelines
5. AIO: Organization structured data
   (`.../docs/appearance/structured-data/organization`), ProfilePage
   structured data (`.../docs/appearance/structured-data/profile-page`),
   Schema.org releases (`https://schema.org/docs/releases.html`),
   generative-AI controls
6. SXO: Web Vitals (`https://web.dev/articles/vitals`), INP
   (`https://web.dev/articles/inp`), page experience
   (`.../docs/appearance/page-experience`), intrusive interstitials
   (`.../docs/appearance/avoid-intrusive-interstitials`)
7. Agent Skills spec (frontmatter rules): `https://agentskills.io/specification`

What to look for on each page: new or renamed user-agent tokens; new
`robots.txt` or preference signals; new Search Console controls or reports;
new or retired structured-data types; changed statements about AI features,
snippets, paywalls or grounding; changed Core Web Vitals thresholds, metrics
or lifecycle status; new agentic-experience or indexing guidance; changed Bing
grounding or IndexNow guidance.

---

## Refresh procedure

1. **State the baseline.** List the rows by discipline you intend to check,
   with today's date.
2. **Fetch the sources** you can reach. For each, record: URL, date, what it
   says now, whether it differs from the table.
3. **Classify each check:** Changed / Unchanged / Could not verify (with
   reason).
4. **Update the skill files** for every "Changed" item:
   - the affected reference file(s): `five-disciplines.md`, `ai-access.md`,
     `structured-data.md`, `visibility-audit.md`, `answer-content.md`,
     `answer-brief.md`, `keyword-research.md`, `change-guard.md`,
     `experiments-and-attribution.md`, `assets/seo-geo.template.md`;
   - the matching volatile-facts table above (fact, `as of` date, source);
   - `Last reviewed: YYYY-MM-DD` in `SKILL.md` frontmatter and in every
     touched reference;
   - the changelog below.
5. **Never delete a fact** without recording what replaced it. If a control
   was removed or renamed, keep a one-line note ("`X` retired YYYY-MM; use
   `Y`").
6. **Report to the user:**

```
## Policy refresh — <YYYY-MM-DD>

| Discipline | Area | Previous | Now | Source | Status |
|---|---|---|---|---|---|
| SEO / AEO / GEO / AIO / SXO | e.g. FAQPage | rich results | no rich results; Rich Results Test dropped | developers.google.com/... | Changed (2026-05-07) |

Unchanged: …
Updated files: …
Not verified: … (reason)
last_reviewed: <YYYY-MM-DD>
```

7. **Write back** to `seo-geo.md` section 9 if a crawler or control fact that
   affects the brand's access policy changed; update section 10 / section 15
   (next rules review +90 days).

---

## Refresh record — 2026-12-17 (v2.3.0)

This release expanded the refresh from GEO-only to all five disciplines and ran
a live refresh against the primary sources above.

| Discipline | Checked | Result | Status |
|---|---|---|---|
| SEO | Search Essentials, helpful content, spam policies, robots.txt, sitemaps, mobile-first indexing | Statements match the new SEO table; Dec 2026 Search updates add only guidance clarifications (explicit video files, UGC program, sitemap date formats) | Unchanged |
| SEO | Bing Webmaster Guidelines (rendered page) | Guidelines updated 2026-02-26 with Copilot/grounding rules, IndexNow, `noarchive`/`nocache` and snippet behavior | Changed (added) |
| SEO | IndexNow documentation and participating search engines | Submission and sharing protocol confirmed | Unchanged |
| AEO | Featured snippets, snippet controls, Visual Elements gallery, Search Gallery | Live types and controls match the table; FAQPage retirement detail confirmed | Unchanged |
| AEO | UGC Fresh Data Program + Search updates (11 Dec 2026) | Creator profile pages optional for forums/Q&A, unique creator attribution still required, peer-to-peer Q&A and `QAPage` counts included | Changed (added) |
| GEO | AI optimization guide, crawlers overview, generative-AI controls, Google Search updates (1–2 Dec 2026) | Still SEO; `llms.txt` ignored; no chunking requirement; AI features page removed 2 Dec and redirects to the AI optimization guide; `googsrc=ai-uk` parameter documented | Changed (clarified) |
| GEO | Search Console Search generative AI control and Generative AI performance report | Worldwide rollout, AI query groups and platform properties as recorded | Unchanged |
| GEO | OpenAI bots, Perplexity crawlers, Applebot article, Anthropic crawler article | Tokens, robots.txt behavior, IP endpoints and the 30 Oct 2026 IETF aipref signal confirmed | Unchanged |
| AIO | Organization and ProfilePage structured-data docs | Organization properties and disambiguation, ProfilePage creator markup and author links confirmed | Unchanged |
| AIO | Schema.org releases | Latest published release is 30.1 (2026-09-16) | Changed (added) |
| SXO | Web Vitals, INP, page experience, intrusive interstitials | LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 at 75th percentile; INP stable; page-experience questions and interstitial guidance confirmed | Unchanged |
| All | Google Search updates | December 2026 entries reviewed | Unchanged |
| SEO/AIO | `https://developers.google.com/search/docs/security/understanding-https` | Returned 404; page-experience doc covers the secure-serving question instead | Could not verify (URL moved/absent) |

All listed primary sources loaded after rendering; the `understanding-https`
URL above is the only item that could not be verified as an active page.

---

## Changelog

| Version | Date | Change |
|---|---|---|
| 2.3.0 | 2026-12-17 | Expanded `policy-refresh.md` from GEO-only to all five disciplines with separate volatile-facts tables for SEO, AEO, GEO, AIO and SXO; added per-discipline primary-source watchlists, refreshed the procedure and report template, and recorded the 2026-12-17 live refresh (Bing guidelines and UGC Fresh Data Program added, Schema.org 30.1 noted, GEO clarifications confirmed). |
| 2.2.0 | 2026-12-17 | Renamed the project to **Sage** (skill id `sage`, folder `skills/sage/`, plugin `sage`). Added `references/five-disciplines.md` and wired it into `SKILL.md`: the skill now works across **SEO** (found), **AEO** (answered), **GEO** (cited), **AIO** (AI Optimization, remembered right) and **SXO** (Search Experience Optimization, converted) as one chain. Description triggers now cover AIO, SXO and AI optimization. |
| 2.1.1 | 2026-12-17 | Restored the full trigger and capability coverage in the `SKILL.md` description (robots.txt, llms.txt, rendering, Search Console AI controls, structured data, JSON-LD, E-E-A-T, content brief, prompt set, what keywords should we target, redesign/replatform, answer-first content briefs) inside the Agent Skills spec's 1,024-character limit; keyword lists in both plugin manifests expanded (llms-txt, keyword-research, answer-engine-optimization, generative-engine-optimization, agent-skills). |
| 2.1.0 | 2026-12-17 | Renamed the skill and repository to **AI Optimization Ledger** (id `ai-optimization-ledger`; author and owner Chethan Kumar Jagadish Ulavi; MIT); renamed again to **Sage** in 2.2.0. The clean-room v2 structure and dated 2026 facts were introduced here. Added three playbooks: `question-set.md` (frozen buyer question set with stable IDs, intent mix, CSV), `change-guard.md` (no-JS migration/redesign baseline, redirect map, post-launch parity, robots diff) and `experiments-and-attribution.md` (pre-registered tests, test/control readout, attribution ladder). Audits now include a blind-answer test and a changes-since-last-check table; probes record `k/n` runs and keep named / recommended / own-domain-cited separate. Added `keyword-research.md` (free-source keyword map, intent types, 0–125 heuristic, no invented volume; also covers repo/listing discovery). Added schema parity (field-by-field JSON-LD vs visible page), crawler-log verification (Verified / Failed verification / Unverifiable, tokens that never appear in logs), content shape check (editorial heuristic, not an AI detector), source-or-counted numbers, three-tier quote rule, and profile template `schema_version: 3` (§16 experiments log, §7 keyword clusters). |
| 2.0.0 | 2026-12-17 | First v2 structure (author: Chethan Kumar Jagadish Ulavi). Added the evidence ledger, pre-delivery quality gate, scoring worksheet, worked example and this refresh protocol. Updated 2026 facts: Search Console Search generative AI control and Generative AI performance report (incl. Dec 2026 query groups and impression share), FAQPage retirement details, Practice Problem doc removal, `OAI-AdsBot`, Anthropic aipref signal (Oct 2026), Applebot as Apple Intelligence grounding source (Sept 2026), Google's planned `__usage_ai-training` signal (2027), agent-readiness pointers. Reconciled answer guidance with Google's "no chunking requirement". |
| 1.0.0 | 2026-12-16 | First clean-room release. |
