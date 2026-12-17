# Site change guard — keeping visibility through a migration, redesign or replatform

Use this when the user says they are moving domains, changing URLs, switching
CMS or platform, redesigning templates, or recovering after a launch went
wrong ("we relaunched and traffic dropped", "will the migration lose our AI
citations?"). Also run the baseline stage before any launch that changes URLs
or templates.

A migration is where brands quietly lose the pages that search and answer
engines cite: an old URL redirects to the homepage, a new template drops the
structured data, the new front end renders text only with JavaScript, a
staging `noindex` or `robots.txt` block ships to production. This playbook
checks those failures in order and returns one prioritized list.

Everything is measured from a plain (no-JavaScript) fetch, not a browser tab.
Each finding names the URL, the check and the evidence (status codes, redirect
chain, old and new values). Do not promise that following the list keeps
citations; it removes known causes of loss.

**Last reviewed: 2026-12-17.**

---

## Step 0 — Load and scope

Read `seo-geo.md`: key pages (§1), profiles (§6), access policy (§9),
visibility history (§10), findings (§12), actions (§13). Create the working
file `seo-geo-reports/YYYY-MM-DD-migration-baseline.md`.

Ask for or assemble the URL sources below. If the user has none, use the key
pages in §1 plus the main navigation found on the current site.

| Source | Examples | Priority |
|---|---|---|
| URLs known to get **AI citations** | an AI-visibility tracker export, Bing Webmaster Tools AI performance report, or the brand's own probe answers | **P1** |
| URLs with **organic traffic** | Search Console or analytics top-pages export, sitemap | **P2** |
| Other URLs that must survive | campaign links, partner links, printed material, backlinks | **P3** |
| The **redirect map** (old → new) | spreadsheet or CSV | required for stages 2–3 |
| The **current `robots.txt`** saved before launch | file or archive copy | required for stage 4 |
| **Stage**: before launch or after launch | — | decides which stages run |

If the map does not exist yet, build a draft from the URL list before launch.

---

## Stage 1 — Baseline (before launch)

For every URL, P1 first, fetch the **raw HTML with JavaScript disabled** and
record one row per URL:

| Field | Record |
|---|---|
| Old URL | exact URL |
| Status and final URL | status code, redirect hops |
| Title | `<title>` text |
| H1 | text and count |
| Canonical | URL in `<link rel="canonical">` |
| Robots meta / `X-Robots-Tag` | `noindex`, `nosnippet`, `max-snippet` if present |
| JSON-LD types | types found, and whether they parse |
| Raw-HTML words | visible text words in the server response |
| Main-content words | words in `<main>`/`<article>` if present, else visible text without nav, header, footer, aside |

Save the table in the migration baseline report. Fix baseline problems first:
a P1 URL that already returns an error or `noindex` will confuse every later
comparison — log it as an existing finding.

---

## Stage 2 — Redirect map review

Check every row of the map:

- [ ] Old URL returns a **single permanent redirect** (301 or 308) to the most
      relevant new page — not to the homepage, and not many old URLs to one
      page. Google says redirecting many URLs to the homepage can be treated
      as a soft 404.
- [ ] No chains longer than necessary. Google's wording is "ideally no more
      than 3 and fewer than 5" hops; flag anything over 1 hop and treat 5+ as
      a blocker. Keep redirects in place for at least 1 year.
- [ ] No temporary redirects (302, 303, 307) on permanent moves.
- [ ] Every P1 and P2 URL appears in the map. A missing row is a blocker for
      P1, a fix-soon item otherwise.
- [ ] No URL maps to a target that is `noindex`, `nosnippet`, behind auth or
      returning 4xx/5xx.
- [ ] New URLs are in the new sitemap and canonicals point to the new URLs
      (not the old domain).
- [ ] Staging-only blocks (`noindex`, `robots.txt` disallow, password walls)
      are listed for removal before launch.

Before launch on staging, "not redirecting yet" is a note, not a blocker; after
launch it is.

---

## Stage 3 — Post-launch parity

For each baseline URL, follow redirects to where it lands today and compare
against the baseline row:

| Check | Launch blocker | Fix soon | Check |
|---|---|---|---|
| Old URL ends 4xx/5xx, or does not redirect after launch | ✔ | | |
| Chain of 5+ hops, or redirect to the homepage | ✔ | | |
| Target `noindex` or adds `nosnippet` | ✔ | | |
| Old URL missing from the map | ✔ for P1 | otherwise | |
| Chain of 2–4 hops, temporary redirect, or lands somewhere other than the map says | | ✔ (blocker for P1) | |
| Target title unrelated to the old page, or target canonical points elsewhere / more than one canonical | | ✔ (blocker for P1) | |
| Main-content words down more than 30%, or almost no text without JavaScript (under 50 words after a >30% drop) | ✔ if near-empty | ✔ otherwise | |
| JSON-LD types lost, or JSON-LD no longer parses | | ✔ | |
| H1 missing, or `nofollow` added | | ✔ | |
| Title or H1 changed | | | ✔ |
| Meta refresh present | | | ✔ |

The 30% word-drop and title-similarity cut-offs are working defaults of this
skill, not platform rules. Judge a "changed title" by whether the new title
still describes the same page, not by a string score alone.

---

## Stage 4 — `robots.txt` and crawler access, old vs new

Fetch the new `robots.txt` and compare against the saved old one. Parse groups
per RFC 9309: groups naming the same crawler are combined, a specific group
overrides `*`, the longest matching rule wins, allow wins a tie, `*` and `$`
wildcards apply; a 4xx means allow all and a 5xx or unreachable file means
disallow all.

| Token | What it does | If newly blocked |
|---|---|---|
| `Googlebot` | Google Search index — the basis for AI Overviews and AI Mode | Launch blocker |
| `Bingbot` | Bing index, which feeds Copilot | Launch blocker |
| `OAI-SearchBot` | Eligibility to appear in ChatGPT search answers | Launch blocker |
| `Claude-SearchBot` | Claude search index and citation eligibility | Launch blocker |
| `PerplexityBot` | Perplexity search and answers | Launch blocker |
| `Applebot` | Siri/Spotlight/Safari search and Apple Intelligence grounding | Launch blocker |
| `ChatGPT-User`, `Claude-User`, `Perplexity-User` | User-triggered fetches | Fix soon |
| `GPTBot`, `ClaudeBot`, `Google-Extended`, `CCBot`, `Applebot-Extended` | Training or grounding preference — the owner's choice | Check: confirm it was deliberate |

`Google-Extended` and `Applebot-Extended` are robots.txt tokens, not crawlers.
If a staging `Disallow: /` exists under `User-agent: *` in the new file, that
is a launch blocker for every crawler without its own group. Also confirm the
access policy in `seo-geo.md` §9 is refreshed with the new observations.

For a redesign that keeps URLs, only Stage 3 (parity) and Stage 4 are needed.

---

## Step 5 — One prioritized list

Order all findings into one list, P1 URLs first within each tier:

1. **Launch blockers** — fix before launch or immediately: dead old URLs, lost
   redirects, homepage-only redirects, accidentally noindexed targets, newly
   blocked search/answer crawlers, JS-only pages that lost their text, broken
   JSON-LD on P1 pages.
2. **Fix soon** — redirect chains, temporary redirects, reworded titles on P1
   pages, missing H1, lost schema, >30% content drop.
3. **Check** — title or H1 changes that still describe the page, training
   crawler changes, other differences.

Each item: **what** → **URL** → **evidence** (old value vs new value, status,
chain) → **exact fix** → **how to verify** → **evidence ID**.

Also give the recommended actions, with their reasons:

- Use 301/308 permanently and map each old URL to its closest new page.
- Remove migration-only `noindex` and robots blocks; update canonicals.
- Keep pages indexable and snippet-eligible: Google requires that for AI
  Overviews and AI Mode.
- Keep important text in server HTML.
- Submit the new sitemap in Search Console and Bing Webmaster Tools; use
  Bing's IndexNow for changed URLs if available.
- After launch, re-run the same question set (`references/question-set.md`) on
  the same engines and dates, and compare like with like. A drop in AI
  citations can lag; don't declare victory or failure in week one.

---

## Output contract

```
# Migration / redesign guard — <brand> — <YYYY-MM-DD>
Stage: before launch / after launch / redesign (same URLs)
URLs checked: <n> (P1 <n>, P2 <n>, P3 <n>)   Method: raw HTML fetch, no JS

## Launch blockers
- **<finding>** — URL: … — evidence: old … vs new … — fix: … — verify: … — E_

## Fix soon
## Check

## Parity table (baseline vs now)
| Old URL | New URL | Status / hops | Title | H1 | Canonical | Robots | JSON-LD types | Main words | Verdict |
|---|---|---|---|---|---|---|---|---|---|

## Robots diff (search and answer crawlers)
| Token | Old | New | Verdict |
|---|---|---|---|

## Evidence ledger
## What was not checked
- (e.g. no rendered comparison; no Search Console export; redirects tested only from one location)

## Recheck date
<YYYY-MM-DD: 7 days after launch, then +30 days>
```

---

## Step 6 — Write back to `seo-geo.md`

- §1 key pages: update URLs if they changed.
- §9 access policy: record the new robots.txt observations with date.
- §10 visibility history: add a row (`Migration baseline` / `Post-launch check`).
- §12 findings: add blockers and fix-soon items with severity.
- §13 actions: add the migration steps with verification.
- §15 recheck schedule: post-launch check in 7 days, parity recheck in 30.
- Header: `last_updated`, `updated_by: site change guard`.

Close with: `Updated seo-geo.md: migration <stage> results, <n> findings, access policy, recheck dates.`

---

## Limits to state when relevant

- Plain fetches from one machine do not execute JavaScript, do not use the
  crawler's IP and do not see geo-specific or logged-in behaviour. A page that
  looks fine in a browser can fail here.
- Redirect tests from one location can miss regional routing.
- This guard does not check hreflang, internal links, images, page speed or
  orphan pages, and it does not read Search Console directly.
- It does not tell you whether citations dropped. Re-run the question set after
  launch and compare like with like.
