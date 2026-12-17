# Answer brief — planning pages that earn the answer

Use this for "content brief", "outline for…", "what should this page say",
"blog brief", "service page brief", or "improve this page". A brief is the plan
a writer works from. It must be specific enough that two different writers
would produce the same page — and honest enough that nothing in it is
borrowed from competitors or made up.

**Last reviewed: 2026-12-17.**

---

## Step 1 — Load the brand

Read `seo-geo.md` (Rule 0). Pull: audience and their questions, canonical
facts, differentiators, forbidden claims, voice, key pages. You need these to
decide what this brand can credibly say.

---

## Step 2 — Understand the question

Decide the mode first:

- **New page** — a topic or question was given with no URL.
- **Improve existing** — a URL was given. Fetch it. Keep what works; propose
  targeted changes. Don't recommend a rewrite when a few edits win.

Then research the question itself (use web search when available; if not, say
the research step is unverified and proceed on the page's own terms):

1. **Intent:** informational, commercial, transactional or navigational.
2. **What the results look like:** the top 5–8 pages, their *type* (guide,
   listicle, comparison, product page, tool, forum thread, video). Skip
   non-competitor results when judging format: forums, marketplaces, Wikipedia,
   video, government sites, directories. Note the dominant format — that's what
   the page should be or deliberately beat.
3. **What people also ask:** People Also Ask questions, related searches,
   autocomplete-style variants, and whether an AI Overview appears and what
   sources it shows. Save the exact questions — they become headings.
4. **What the page must answer** to satisfy the question completely.

Record what you read in the evidence ledger: query, date, domains, page types,
and whether the research was live or not available.

---

## Step 3 — Find the opening (information gain)

A brief is only worth writing if the page will add something the current
results don't. State, in concrete terms, what that is. Draw it from the brand's
real assets:

- first-hand data or experience the brand holds (numbers from its own work, tests, customers)
- a worked example, template, calculator, checklist or comparison only this brand can make
- a clearer explanation, a better structure, or a more honest verdict than the top results give
- updated facts where the ranking pages are stale

If none exists, write that plainly: *"No unique advantage identified yet — options are: add X data, or don't publish this page."* Do not pad.

Then list the gaps in the current results: **topic gaps** (sub-questions nobody
answers), **depth gaps** (mentioned but not explained), **proof gaps** (claims
with no evidence), **freshness gaps** (outdated facts).

**Credibility rule:** every section you propose must be something this brand
can credibly deliver — it sells the thing, tested it, or has direct experience
with it. If the answer is no, cut it. Do not copy a competitor's outline if
the brand cannot back it up.

**Hub pages:** when briefing a "types of", category or overview page, include
every real category or product the brand actually has as its own section with
an internal link. Never invent categories, never drop existing ones.

---

## Step 4 — Build the answer-first outline

For each section:

- Heading written as the question (or clear statement) a reader would recognize.
- **Answer block** drafted in 2–4 sentences (roughly 40–90 words) that answers
  the heading directly and makes sense on its own. This is the part an answer
  engine can quote; the writer expands below it. Keep it natural prose — no
  keyword stuffing, no repeated heading fragments.
- **Proof needed:** the specific evidence, example, number, screenshot or
  source this section requires. If the brand must supply it, say so. Never
  fill this with a plausible figure: numbers either exist in the source
  material, are counted from it (steps, services, locations, dates), or are
  marked `TO CONFIRM`.
- **Entities and terms** to mention naturally — no counts or density rule.
- **Internal links** to relevant existing pages (and only pages that exist or
  are marked NEW).
- **Length cue:** a word range as coverage guidance, never a quota.

Put the pages a reader would most want first. Background, history and
edge cases come after the answer.

---

## Step 5 — Meta and structure

- **Title tag:** 50–60 characters, primary phrase near the front, brand at the end, natural and accurate. Avoid clickbait the page can't pay off.
- **Meta description:** 130–155 characters, active voice, concrete benefit or specific, no quotes, no keyword stuffing. It's a pitch, not a ranking factor.
- **URL slug:** short, lowercase, hyphenated, the main term, no dates or stop words.
- **H1:** one, matching the page's promise, can differ in wording from the title tag.
- **Visible FAQ:** 3–5 real follow-up questions answered directly at the end if they don't belong in the body. Plain text is the point — FAQ rich results are retired, and no schema is needed for it to be useful.
- **Schema plan:** which types the finished page should carry (see `structured-data.md`) — `Article` for posts, `Product`+`Offer` for products, `Service` for services, `QAPage` only for genuine multi-user Q&A, `BreadcrumbList`.
- **Author requirement:** who should be credited and what credentials make them right for this topic.

Check the character counts before you write them down. If the brief says
"50–60 chars", count the draft you put in the brief.

---

## Step 6 — Output

Save to `seo-geo-reports/YYYY-MM-DD-brief-<slug>.md`.

```
# Content brief — <target question> — <YYYY-MM-DD>

Mode: New page / Improve existing (<URL>)
Target questions (1 primary, 2–4 secondary):
Intent: …
Format the results reward: … (observed on: <date>, <how>; or "not verified — no search tool")

## Audience and job
Who this is for and what they need to leave with.

## What the current results are like
- Top results read: <domains, page types, one line each>
- Gaps: …

## Information gain (required)
This page will add: …

## Outline
### H1: …
**Answer block:** "<draft, 2–4 sentences>"
- Proof needed: …
- Links: …
- Cue: ~N words

### H2: <question>
**Answer block:** "…"
- Proof needed: …
- Links: …

(for Improve mode: mark each section KEEP / STRENGTHEN / ADD / MOVE, with reason)

## Facts and entities to include (from seo-geo.md)
- … (use only canonical values)

## E-E-A-T requirements
- Author: … Bio: … Dates: publish + updated.
- Sources to cite: primary docs, studies, official pages.

## FAQ (visible on page)
1. Q — answer in 1–3 sentences

## Meta
- Title tag (50–60 chars): "…"
- Meta description (130–155 chars): "…"
- Slug: …
- Schema: …

## Do not say
- Claims that cannot be made: … (from the profile's forbidden claims)

## TO CONFIRM
- Facts, data or access the brand must supply before writing.
```

Show the outline and the information-gain line in chat. Offer to draft the
page or a section next.

**Write back to `seo-geo.md`:** add any new target questions to section 7
(with `NEW` as the owning page and status `planned`), and if the brief plans a
new page add an action row to section 13 (status `pending`).

---

## Rules that never bend

1. Every fact in the brief is either from the profile, from the observed
   results with a source, or marked `TO CONFIRM`. No invented statistics,
   quotes, awards, or competitor claims. Any quote requested must come from a
   named, attributable source; otherwise ask for one under Proof needed.
2. Don't name frameworks, tools or researchers in the brief itself. It reads
   as plain advice for a writer. Sub-questions already listed for the target
   question (from `question-set.md` or `seo-geo.md` §7) are the first H2
   candidates.
3. Only pages a brand can honestly own; only sections it can credibly fill.
4. The brief is not an essay about SEO. It is the page, planned.
5. If search research was not possible, say so in the brief rather than
   describing a SERP you did not see.

---

## Self-check before delivering

- [ ] Mode (new / improve) is stated; an existing URL was fetched before advising.
- [ ] Information gain is concrete, or the brief says none was found and gives options.
- [ ] Every section has a heading, an answer block, proof needed, and links marked existing or NEW.
- [ ] Every fact matches `seo-geo.md` canonical values; unknown facts are under TO CONFIRM.
- [ ] Title tag and meta description counts are actually within range.
- [ ] Format claim is labelled observed (with date) or "not verified".
- [ ] New target questions / actions written back to `seo-geo.md`; change line shown.
