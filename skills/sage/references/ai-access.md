# AI access — can answer engines reach, read and use the brand's pages?

Access is the floor everything else stands on. A perfect page that a crawler
cannot fetch, or that exists only after JavaScript runs, is invisible to most
answer engines. Run these checks whenever the task mentions crawlers,
`robots.txt`, indexing, rendering, `llms.txt`, "is AI blocked?", Search Console
AI settings, or as part of the visibility audit.

**Last reviewed: 2026-12-17.** Crawler names and controls change; re-check the
official docs named at the bottom (or run `references/policy-refresh.md`)
before treating any row as current.

---

## 1. Indexability basics

For each key page, from the raw HTML and response headers:

- Status is 200 (not a soft 404, not a redirect chain).
- No `<meta name="robots" content="noindex">` and no `X-Robots-Tag: noindex` on pages meant to be found.
- Canonical is self-referencing (or points deliberately to the true version), absolute, and identical in server HTML and rendered HTML.
- Page is not excluded by a robots.txt rule.
- Page is listed in the XML sitemap (and the sitemap is valid, returns 200, contains only indexable URLs).

---

## 2. robots.txt and the AI crawlers

Fetch `/robots.txt`. A 5xx response or a timeout is treated by compliant crawlers
as **disallow everything**; a 404 or other 4xx means all allowed. Parse the
groups and test each user-agent below against the rules. Allow up to 24 hours
for a robots.txt change to take effect (OpenAI and Perplexity both document up
to 24 hours).

**Do not treat "AI crawlers" as one thing.** Each bot does a different job, and
blocking the wrong one costs citations while doing nothing for training opt-out.

| User-agent | Who runs it | What it controls | Honours robots.txt? |
|---|---|---|---|
| `Googlebot` | Google Search | Being indexed and eligible to appear in Search, including the AI Overviews and AI Mode surfaces built on the Google index | yes |
| `Bingbot` | Bing | Bing index — the data behind Copilot answers | yes |
| `OAI-SearchBot` | OpenAI | Eligibility to be cited in ChatGPT search answers. Opting out removes the site from search answers; a site that is allowed may still appear as a navigational link | yes (allow ~24h to apply) |
| `ChatGPT-User` | OpenAI | Pages fetched when a user asks ChatGPT to open something; not used for search | robots.txt may not apply — user-triggered |
| `OAI-AdsBot` | OpenAI | Validates ad landing pages only (not search, not training) | yes |
| `GPTBot` | OpenAI | OpenAI model training | yes |
| `Claude-SearchBot` | Anthropic | Claude's search index and citation eligibility | yes |
| `Claude-User` | Anthropic | User-initiated browsing on the user's behalf; disabling may reduce visibility in user-directed web search | yes |
| `ClaudeBot` | Anthropic | Anthropic model training | yes |
| `PerplexityBot` | Perplexity | Perplexity's search index and answers | yes (allow ~24h to apply) |
| `Perplexity-User` | Perplexity | User-triggered fetch of a page a user asked for | generally ignores robots.txt |
| `Google-Extended` | Google | Gemini / Vertex training and grounding outside Search. Does **not** control Search inclusion, AI Overviews or AI Mode | yes (as a preference token) |
| `Applebot` | Apple | Siri, Spotlight and Safari search, **and** grounding context for Apple Intelligence answers drawn from the open web | yes (no Crawl-delay) |
| `Applebot-Extended` | Apple | Opt-out label for Apple Intelligence foundation-model training. Not a crawler itself | yes (as a label) |
| `CCBot` | Common Crawl | Open crawl corpus used by many model builders | yes |
| `Bytespider`, `cohere-ai` | ByteDance, Cohere | Their AI products and training | yes |
| `Google-Agent`, `Google-GeminiNotebook`, `Google Messages` | Google | User-triggered agent fetches | no — not blockable via robots.txt in general |
| `Google-CloudVertexBot` | Google | Crawls a site at the owner's own request | yes |

**Platform notes (as of 2026-12-17)**

- **OpenAI** publishes its crawler IP ranges as JSON:
  `https://openai.com/searchbot.json` and `https://openai.com/adsbot.json`.
- **Anthropic** says all three Claude bots honour robots.txt including
  `Crawl-delay`. Since 30 Oct 2026 it also reads the machine-readable
  "no AI training" preference signal from the IETF aipref work; explicit
  `ClaudeBot` rules in robots.txt take priority over that signal.
- **Perplexity** publishes IP ranges at `https://www.perplexity.ai/perplexitybot.json`
  and `https://www.perplexity.ai/perplexity-user.json`, and advises WAF owners
  to allow both by user-agent and IP.
- **Apple (4 Sept 2026)** uses `Applebot` both for search and as grounding
  context for Apple Intelligence answers from broad world knowledge.
  `nosnippet` opts a page out of Apple's AI answers; `isAccessibleForFree: false`
  keeps paywalled content out of Apple Intelligence grounding. If a robots.txt
  names Googlebot but not Applebot, Applebot follows the Googlebot rules.
  Applebot has no Crawl-delay support.
- **Google** says it intends to support a shared machine-readable training
  preference signal, `user-agent: __usage_ai-training`, in early 2027. Do not
  write it into client robots.txt as if it already worked; list it under "watch".

**Rules for reading the file**

- A crawler with no matching group falls back to `User-agent: *`.
- Match the specific product before the wildcard. "`User-agent: * / Disallow: /`"
  blocks everything unless a named group says otherwise.
- Don't guess: if a user-agent is not mentioned anywhere, say "allowed by
  wildcard" or "allowed (no rule)".

**What to recommend**

- **Allow the search/citation bots** you want citing you: `Googlebot`, `Bingbot`,
  `OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`, `Applebot`. Blocking them
  means you cannot be cited there. Only Googlebot matters for AI Overviews and
  AI Mode.
- **Training bots are a business decision.** `GPTBot`, `ClaudeBot`,
  `Google-Extended`, `CCBot`, `Applebot-Extended` have no bearing on whether
  ChatGPT Search or Google shows you. Say that plainly and let the owner choose.
  Never tell a user to block training bots "for SEO" or to allow them "to rank".
- **User-triggered fetchers** ignore robots.txt (or may). To manage them use rate
  limits, WAF rules or server-side controls, not robots.txt.
- Keep to the capability wording: a blocked `GPTBot` is not evidence that ChatGPT
  Search can't cite the page; a blocked `Google-Extended` is not evidence that
  Google Search can't show it.

Minimal example of a permissive policy for search visibility:

```
# robots.txt — allow search and answer engines to find and cite the site
User-agent: *
Allow: /

# Explicitly welcome AI search crawlers (citation eligibility)
User-agent: OAI-SearchBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Applebot
Allow: /

# Training crawlers: keep the lines below only if you want to OPT OUT of training
# User-agent: GPTBot
# Disallow: /
# User-agent: ClaudeBot
# Disallow: /
# User-agent: Google-Extended
# Disallow: /
# User-agent: CCBot
# Disallow: /
```

---

## 3. Page-level and Search Console controls that affect AI surfaces

- `noindex` removes the page from Search entirely — including from the AI
  features built on it.
- `nosnippet`, `max-snippet:0`, or `data-nosnippet` stop content being shown as
  a snippet and limit what can be used in AI Overviews and AI Mode. On Apple,
  `nosnippet` opts out of AI answers.
- **Paywalls:** Subscription and paywalled content structured data
  (`isAccessibleForFree: false` plus `hasPart` with `cssSelector`) combined with
  `data-nosnippet` or `max-snippet` lets Google index the page and use the
  preview portion without exposing the paywalled body. Apple's documentation
  names `isAccessibleForFree: false` as the way to keep paywalled content out of
  Apple Intelligence grounding.
- **Search Console "Search generative AI" control** (rolled out worldwide
  31 Aug 2026; Settings → Search generative AI): `include`, `exclude` or
  `inherit`. It decides whether a site's content is eligible for AI Overviews,
  AI Mode and generative features in Discover. `exclude` takes 1–2 days to
  apply. It is not a ranking signal and does not affect model training. If a
  site is "missing from AI Overviews", check this setting before blaming content.
- **Search Console "Generative AI performance report"** (all properties since
  31 Aug 2026; expanded 1 Dec 2026): clicks, impressions and CTR for AI
  Overviews and AI Mode; AI query groups with impression share; slices by
  page, country, device, date. The report is missing when impressions are too
  low or the property is excluded.
- `Google-Extended` only governs Gemini/Vertex training and non-Search
  grounding — it is separate from both of the above.

---

## 4. Rendering — can AI crawlers see the content without JavaScript?

Most non-Google crawlers fetch raw HTML and do not execute JavaScript. Googlebot
renders, but its index and AI features are still healthiest when what matters
is in the first response.

**Check:** compare the raw HTML (what a curl-style fetch returns) with what a
browser renders. Look for:

- Primary copy, headings, links and JSON-LD in the raw HTML — not an empty `<div id="root">`.
- Word count in raw HTML far below the visible page → content is client-rendered. Flag as **High** (or Critical if the whole page is empty without JS).
- Canonical, `meta robots`, and title present in raw HTML and matching the rendered values. If JS changes them, Google may act on either version.
- Structured data for time-sensitive things (Product/Offer, prices, availability) in the initial HTML — JS-injected product markup is processed less reliably.
- Error pages: a non-200 page is not rendered, so anything JS would add there is invisible.

**Recommendation ladder:** server-side rendering or static generation for
public content → content hydrated into HTML at request time → dynamic rendering
only as a documented workaround, treated as technical debt → client-side
rendering only for logged-in areas. If the host's tools can only fetch raw HTML,
say rendered comparison was not possible and ask for the site's stack or a
rendered export.

---

## 5. Fetching health (WAF, challenges, rate limits)

- Plain fetches of key pages returning 403, 429, 503 or a bot-challenge page suggest firewalls, bot managers or rate limits that may also block AI crawlers.
- You cannot prove which bots a WAF lets through from outside (spoofing a user-agent proves nothing). State what you observed with your fetch, and tell the owner to check WAF/CDN logs filtered by the bot names in the table above, or the CDN's verified-bot rules. Recommend allowing verified search/answer bots by user-agent and published IP ranges.
- Server-side rendering also matters for agentic browsers that read the page, not only indexers.

## 5b. Agent readiness (2026)

Google's AI optimization guide points site owners to guidance on agentic
experiences (`https://web.dev/articles/ai-agent-site-ux`) and to emerging
agentic-commerce protocols such as Universal Commerce Protocol
(`https://ucp.dev/latest/`). For an access review, check only the basics that
are observable:

- Key content, prices, availability and contact details are in the raw HTML.
- Forms and key flows can be completed without JavaScript-only steps.
- Important actions have plain links and clear labels a machine can follow.
- No hidden or obfuscated terms that only human browsers would ever see.

Report what you observed; do not claim to have tested agent checkouts you did
not run.

---

## 6. llms.txt — the honest position

`/llms.txt` is a community proposal for a Markdown index of a site. Google's
documentation states that Google Search ignores `llms.txt` and similar AI text
files — they neither help nor hurt Google visibility. No major AI search
system has confirmed using it, studies of AI-cited domains find almost none
have one, and server-log audits report a negligible share of AI-bot requests
for it.

Where it does make sense: developer-documentation sites and AI coding
assistants that look for per-product docs. For other businesses it is
zero-cost optionality for non-Google tools.

**How to report it:** presence (present/absent), well-formed or not, and the
one-line note: *ignored by Google Search; no confirmed consumer among major AI
search systems; optional*. Never score it, never call it a ranking or citation
lever. If the user wants one anyway, generate a short valid file and label it
optional:

```
# Brand Name
> One sentence on what the brand is and who it serves.

## Core pages
- [Product](https://example.com/product): one-line description
- [Pricing](https://example.com/pricing): one-line description

## Key facts
- Founded: YYYY
- What it does: one sentence
```

---

## 7. Bing and IndexNow (for Copilot)

Copilot answers draw on the Bing index. Practical steps: verify the site in
Bing Webmaster Tools, submit the sitemap, and optionally use the IndexNow
protocol to notify Bing (and other participating engines) when URLs change.
Google does not use IndexNow. Keep this brief in reports; it is a supporting
surface, not the main event.

---

## 7b. Crawler hits in server logs — did they actually come?

A robots.txt check shows what a bot is *allowed* to do. Only the server or CDN
access log shows what actually arrived. Use this when the owner can share a log
excerpt (Apache/Nginx access log, CDN log export) for the key pages.

**Crawling is not citation.** A verified hit proves a bot fetched a URL. It does
not prove the page was indexed, quoted, shown or recommended. Say so in the
report.

**Never merge bot groups in the analysis.** Report search/citation crawlers,
user-triggered fetchers and training crawlers in separate rows, even when their
hit counts look alike. A bot with zero hits is "no hits in this excerpt", not
"blocked" and not "not indexed".

Classify every hit that claims to be a bot:

| Status | Test | How to count it |
|---|---|---|
| **Verified** | Source IP is inside the operator's published IP ranges, or the hostname forward-confirms to the operator's domain when the operator publishes reverse DNS | Count as that bot |
| **Failed verification** | User-agent claims the bot but the IP or hostname does not match | Likely spoofed. Do not count as the bot; note it as a WAF/log hygiene item |
| **Unverifiable** | No published range exists, or the log lacks the full IP/hostname | Record the raw hit count and say it could not be confirmed |

Where to check the IP:

- **OpenAI** — `https://openai.com/searchbot.json` (OAI-SearchBot) and
  `https://openai.com/adsbot.json` (OAI-AdsBot). Verify by IP range membership.
- **Perplexity** — `https://www.perplexity.ai/perplexitybot.json` and
  `https://www.perplexity.ai/perplexity-user.json`.
- **Google** — Google publishes its crawler IP ranges in its crawler
  documentation; Googlebot hit data also appears in Search Console crawl stats.
- **Anthropic, Apple** — check the current crawler documentation for any
  published verification method before calling a hit verified.
- **Meta** — no comparable JSON list; confirm the source network with an
  IP-to-ASN lookup rather than the user-agent alone.
- **ByteDance (Bytespider)** — the user-agent is widely spoofed; treat hits as
  unverifiable unless the owner has another source.

**Tokens that never appear in logs:** `Google-Extended` and
`Applebot-Extended` are robots.txt preference tokens, not crawlers. No request
will ever carry them, so an absent hit means nothing. Judge them from the
robots.txt file only.

Caveats to state: a CDN or reverse proxy may log the proxy's IP; a sampled log
shows only that sample; and a spoofed user-agent proves nothing in either
direction. If logs are unavailable, write "not checked — no log access" and
fall back to robots.txt plus the WAF question.

---

## Output: the access section of a report

| Check | Observed | Verdict | Fix | Evidence |
|---|---|---|---|---|
| Indexable | e.g. `noindex` absent on 6/6 pages | Pass | — | E1 |
| Googlebot / Bingbot | allowed | Pass | — | E2 |
| OAI-SearchBot | `Disallow: /` in its group | **Fail — Critical** | Remove the rule; allow `/` | E2 |
| PerplexityBot | allowed by wildcard | Pass | — | E2 |
| Claude-SearchBot | not mentioned | Pass (wildcard allows) | — | E2 |
| Applebot | allowed by wildcard | Pass | — | E2 |
| Training bots | GPTBot, CCBot blocked in group | Info (owner choice) | — | E2 |
| Raw-HTML content | 120 words raw vs 1,800 rendered | **Fail — High** | Server-render the article body | E3 |
| robots.txt status | 200 | Pass | — | E2 |
| Sitemap | valid, 42 URLs | Pass | — | E4 |
| Search generative AI control | `exclude` (user screenshot, 2026-12-17) | **Fail — High** | Set to include or inherit; wait 1–2 days | E5 |
| llms.txt | absent | Optional | Not a ranking factor; add only for non-Google optionality | E6 |
| Fetch health | 200 on all key pages | Pass | — | E1 |
| Agent readiness | price and CTA present in raw HTML | Pass | — | E3 |
| Crawler log hits (if log shared) | OAI-SearchBot: 14 verified, 2 failed verification · Google-Extended: n/a (not a crawler) | Pass / Fix / Not checked | … | E7 |

For log hits, report the excerpt window (dates, pages, line count) and list the
three verification statuses per bot group. Crawling is not citation — keep
that sentence next to the table.

Close with **what you could not verify** (e.g. WAF bot allowances need log
access; Search Console data without access) and the recheck date (+30 days).
Write findings into `seo-geo.md` section 9 (Access policy) with the
observation date.

**Official sources to cite and re-read:**
- Google crawlers overview: `https://developers.google.com/search/docs/crawling-indexing/overview-google-crawlers`
- Google AI optimization guide: `https://developers.google.com/search/docs/fundamentals/ai-optimization-guide`
- Google generative AI controls in Search Console: Search Central blog, "Deeper insights into your Search generative AI and property group performance in Search Console" (1 Dec 2026) and the Search Console Help pages for the Search generative AI control and Generative AI performance report
- Google JavaScript SEO: `https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics`
- Google agentic site guidance: `https://web.dev/articles/ai-agent-site-ux` · UCP: `https://ucp.dev/latest/`
- OpenAI bots: `https://platform.openai.com/docs/bots` · `https://openai.com/searchbot.json` · `https://openai.com/adsbot.json`
- Anthropic crawler support article: `https://support.anthropic.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler`
- Perplexity crawler docs: `https://www.perplexity.ai/perplexitybot.json` · `https://www.perplexity.ai/perplexity-user.json`
- Apple: `https://support.apple.com/en-us/119829`

---

## Self-check before delivering

- [ ] Every crawler claim comes from the actual robots.txt content you fetched (quoted), or is marked "not checked".
- [ ] Search and citation bots are judged separately from training bots; no "block training to rank" advice.
- [ ] Search Console "Search generative AI" state and "Generative AI performance report" are reported if access was available, else listed as not measured.
- [ ] `llms.txt` is reported as optional and never scored.
- [ ] If logs were shared: each bot group is reported separately, hits are marked Verified / Failed verification / Unverifiable, and the report says crawling is not citation. Otherwise "not checked — no log access".
- [ ] `Google-Extended` / `Applebot-Extended` are judged from robots.txt only, never from log hits.
- [ ] Rendering comparison says how it was done, or says it could not be done.
- [ ] Every recommendation includes the exact directive or code change and how to verify it.
