# Keyword research — finding the terms worth being the answer to

Use this when the user asks "what keywords should we target", "find keywords
for this page", "what do people search for", "keyword research", "which terms
will bring buyers", or "how do we get found for X". Output: a prioritized
keyword map (clusters, intent, owning pages) built from free sources, with no
invented volume or difficulty figures.

Works for a website, and also for a listing that is supposed to be found by
search — a GitHub repo, a package registry page, a skill directory or a
marketplace entry. For a listing, the "pages" are the listing's name,
description, topics/tags, README and docs site, and the "search results" are
the directory's own search plus the open web.

**What this is not:** no free source publishes reliable search volume for AI
assistants, and Google/Bing do not publish exact volume at all. A keyword map
is a map of topics and language — not a demand forecast. If the user has a
paid tool's numbers, record the tool, date and figure as `tool estimate`; never
make one up.

**Last reviewed: 2026-12-17.**

---

## Step 1 — Load the brand and set the goal

Read `seo-geo.md` (Rule 0). Pull: what the brand sells, who buys, their
problems and words, category terms, locations, competitors, forbidden claims,
and the current §7 question set.

Ask only if the profile does not answer:

| Input | Why it matters |
|---|---|
| Goal of the keyword work | New page, rewrite, tracking, a product listing, or a whole content plan |
| Market and language | Words differ by country and trade (see `question-set.md`) |
| Products or pages in scope | One cluster per page; don't mix unrelated offers |
| One or more competitors the user names | Only for seeing which topics they own, never for copying text |

If the task is a listing (repo, skill directory, store), also note how
discovery happens there: which search box, which categories, which tags, and
what a searcher is looking for when they type into it.

---

## Step 2 — Build the seed list

Start with what the brand already is. Seeds come from the profile, not from a
keyword tool:

- **What it sells** — product names, service names, categories, alternatives
  ("X vs Y", "X alternative", "X for Z").
- **The job the buyer has** — the problem they type before they know the
  product name ("how to stop payroll errors", "why is my site not in ChatGPT").
- **The buyer's own words** — phrases from sales notes, reviews, support
  tickets, forum threads, onboarding questions. Quote them; don't polish them
  into marketing phrasing.
- **Category and entity terms** — the names machines use to understand the
  field; definitions, standards, tools, qualifications, regulations.
- **Constraints buyers state** — price, budget, size, location, deadline,
  "free", "open source", "no API key", "self-hosted".
- **Brand terms** — the brand's own name, misspellings and product names.
  Keep them in a separate group: they are for owning your name, not for
  finding new buyers.

Aim for 30–80 seeds before expanding. If the profile is too thin to seed from,
say so and ask for the missing inputs rather than inventing them.

---

## Step 3 — Expand using free, checkable sources

Use the host's own tools (web search, page fetch) and the user's free accounts.
For each source, record what you actually saw and the date.

| Source | What it gives | How to read it |
|---|---|---|
| Google, Bing and YouTube autocomplete | What real searchers type; long-tail variants | Type a seed and record the suggestions; add a letter (`seed a`, `seed b`) only if you need more. Suggestions are a sample, not a ranking |
| People Also Ask and related searches | The sub-questions search engines see around the topic | Pull from a live results page; never write a PAA you did not see |
| Search Console **Performance** report (free, site owners only) | The queries the site already appears for, with impressions, clicks, position, date range | Filter to last 3 months; mark queries with impressions but few clicks as opportunities; note the export date |
| Search Console **Generative AI performance** report | AI query groups and impression share for AI Overviews and AI Mode | Use as topic signal; it does not show exact query volume |
| Bing Webmaster Tools **Keyword Research** (free) | Bing's keyword suggestions, country/language, its own volume and difficulty estimates | Allowed only if labelled `tool estimate (Bing Webmaster Tools, date)`; never treat as a promise |
| Google Trends | Direction, seasonality and regional interest | Read it as a relative index (0–100), not a number of searches |
| Reddit, forums, review sites, support threads | The buyer's exact language and the objections they raise | Quote the phrases; check the date of the thread |
| Competitor pages and sitemaps | Topic areas others cover and the headings they use | Use for coverage and gaps only; never copy wording |
| Wikipedia, glossaries, standards bodies | Entity terms, synonyms and the words people use to learn the field | Good for educational and definition questions |
| For repos, packages, skills, apps: GitHub search and topics, npm / PyPI search, the directory's own categories and popular tags | The terms a search actually matches on in that listing | Run the directory's own search for your candidate terms and record what comes back in the top results |

**Reading a result page honestly:** note the *type* of what ranks — product
pages, guides, comparison tables, forum threads, directories, official docs,
videos. If a term returns mostly forum threads or thin listicles, strong pages
can win it. If it returns only official documentation or large brands, a small
new page is unlikely to lead. Write down what you saw; don't score from memory.

**No search access?** Say the expansion and competition checks were not
verified. You can still map the seeds the user gave and mark priority
`TO VERIFY`.

---

## Step 4 — Classify intent and question type

Tag every candidate on two axes so the map connects to the rest of the skill:

**Question type** (same four as `question-set.md`, so keywords and AI probes
share one vocabulary):

| Type | The searcher is… | Typical wording |
|---|---|---|
| **Vendor selection** | Choosing who to buy from | "best …", "… providers in [place]", "who can help with …" |
| **Comparison** | Weighing two or more options | "X vs Y", "X alternatives", "large vs small …" |
| **Specific need** | Describing a narrow job with a constraint | "… for [audience] under [budget]", "… without [constraint]", "… for [platform]" |
| **Educational** | Learning how something works | "how to …", "what is …", "why does …", "how much does … cost" |
| **Brand validation** (separate) | Checking a known name | "[brand]", "[brand] review", "[brand] pricing" |

**Funnel stage:** learn (awareness) → compare (consideration) → choose (decision).

A term that cannot be mapped to a type is either too vague or belongs to a
different audience. Say so rather than keeping it.

---

## Step 5 — Score honestly (no invented volume)

Score each candidate 0–5 on three factors, with a one-line reason in the
evidence column:

| Factor | 0 | 5 |
|---|---|---|
| **Relevance** | Off-topic, or a product the brand does not have | Directly describes what the brand sells and to whom |
| **Intent fit** | Searcher wants something else (a job, a definition, a free template) | Searcher is one step from a decision the brand can serve |
| **Winnability** | Results are all authoritative or giant sites, and the brand has no page or authority for it | Results include weak, generic or forum pages the brand can genuinely beat with a clear page and proof |

**Priority score = Relevance × Intent fit × Winnability** (0–125). Label it a
heuristic. Bands:

- **High** — 80 and above: plan or fix the page now.
- **Medium** — 40 to 79: queue it, or strengthen an existing page for it.
- **Low** — under 40: keep in the map, don't build a page for it yet.

If any factor is 0, the keyword is excluded regardless of the others.

Rules:
- **Never write a search volume or difficulty number you did not get from a
  named source with a date.** "High / medium / low" bands are fine. A number
  without a source is a fabrication.
- **Volume is not priority.** A modest term a buyer types with all the intent
  behind it beats a huge term the brand cannot win or convert.
- **Judge winnability from what ranks today** (a fetch or web search you
  actually did), not from how competitive the field "feels".

---

## Step 6 — Cluster, check for overlap, map to pages

- **One cluster = one page.** Group keywords that want the same answer. If two
  keywords would need different pages to satisfy the searcher, split them.
- Pick a **primary keyword** per cluster and up to 4–6 supporting terms
  (variations are covered on the same page, naturally, not as a list).
- **Check overlap:** if two clusters would be answered by the same page, merge
  them. If a new keyword belongs to an existing page in `seo-geo.md` §1, map
  it there instead of proposing a duplicate.
- **Map to question IDs:** every High or Medium cluster maps to an existing
  question ID from `seo-geo.md` §7, or is flagged as a new question to add
  with `question-set.md`.
- **Brand validation terms** are mapped to the pages that should own them
  (homepage, pricing, about, review-style pages) and kept out of the buying
  clusters.

For a listing (repo, skill page, package):
- The name and one-line description should contain the category words people
  search for, in plain words, without a string of comma-stuffed tags.
- Topics/tags are the directory's search index: pick the 10–20 a real searcher
  or category browser uses, mixing broad terms ("seo", "geo", "aeo",
  "ai-search") with specific ones ("answer-engine-optimization",
  "agent-skills", "claude-code", "opencode").
- The README's first screen must state what it is, who it is for, that it is
  free/open, and how to install it — those are the facts a reader or an answer
  engine needs to summarize or cite it.
- Keep claims verifiable: stars, benchmarks and comparisons only if checked on
  the day and dated.

---

## Step 7 — Output and write-back

Output contract:

```
# Keyword map — <brand or project> — <YYYY-MM-DD>

Goal: … · Market: … · Language: …
Sources used: <each source + date> · Volume data: none / <tool, date>
Scoring: Relevance × Intent fit × Winnability (heuristic, 0–125)

## Prioritized keywords
| Keyword | Cluster | Type | Funnel | Priority | Score | R×I×W | Evidence (what ranks today) | Owning page | Question ID |
|---|---|---|---|---|---|---|---|---|---|

## Clusters → pages
- **<cluster>** — primary: … — supporting: … — page: <URL or NEW> — action: keep / strengthen / create
- **<cluster>** — …

## Excluded
- <keyword> — reason (off-topic / product not sold / unwinnable / duplicates cluster X)

## Not verified
- <what could not be checked and why>

Updated seo-geo.md: keyword map (<n> clusters, <n> keywords) added; §7 updated.
```

Write back to `seo-geo.md`:

- **§7** — add or refresh the **Keyword clusters** table (see the template),
  and add any newly discovered buyer questions to the question set with new
  stable IDs.
- **§13 Actions** — for every High cluster with a page to create or fix, add an
  action row with target page and verification.
- **§14 Open questions** — anything needed from the user to score properly
  (a page not yet written, an unconfirmed offer, a market not confirmed).
- Header: `last_updated`, `updated_by: keyword research`.

Close with one line: `Updated seo-geo.md: keyword clusters (<n>), <n> High-priority terms, actions added.`

---

## Limits to state when relevant

- Free sources are samples. Autocomplete, PAA and Trends vary by location,
  language, account and date.
- Search volume, if the user has it, comes from a third-party estimate. It is
  not a count of people and it says nothing about AI assistant usage.
- No source publishes how often a question is asked of ChatGPT, Perplexity or
  Gemini. Question-set questions are buyer-language sampling, not demand data.
- The map is a planning aid, not a guarantee of rankings or citations.
  Recheck it when the offer, the market or the search results change.

## Self-check before delivering

- [ ] Seeds came from `seo-geo.md` and the user's own words, not a generic category list.
- [ ] Each candidate is tagged with a question type and funnel stage; brand terms are separate.
- [ ] No search volume or difficulty number appears without a named source and date.
- [ ] Priority uses the published 0–125 heuristic with reasons, not invented precision.
- [ ] Every High/Medium cluster maps to one page (existing or marked NEW) and to a question ID or a new-question note.
- [ ] Output includes Excluded and Not verified.
- [ ] Keyword clusters table written to `seo-geo.md` §7; actions added; change line shown.
