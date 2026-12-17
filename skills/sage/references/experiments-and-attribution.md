# Experiments and attribution — did the change work, and did it matter?

Use this when the user asks "did that fix work?", "how do we test whether X
helps in AI search?", "how do we measure ROI from AI?", "where is AI traffic
coming from?", or wants to try a change and know whether it caused anything.
Two parts:

- **Part A — Experiment:** a small, honest test on real pages, decided before
  the data arrives.
- **Part B — Attribution:** what can and cannot be said about business results
  from AI answers.

**The core problem:** most AI-search advice rests on one page looked at once
before and after a change. That cannot separate the change from a model update,
a search ranking shift, a season, or three other edits made the same week.
This playbook does not make results certain; it stops you from overclaiming.

**Last reviewed: 2026-12-17.** Experiment method adapted from the publicly
documented AI Visibility Census approach (CC BY 4.0), rewritten for this skill.

---

# Part A — Experiment

## Step 1 — Write one hypothesis and tag where it came from

One sentence:

> Changing [X] on [pages] will [increase / decrease] [metric] because [reason].

Tag the idea's evidence:

| Tag | Meaning |
|---|---|
| `Tested` | Result of a controlled test on this site or a published experiment with a stated method |
| `Study` | A published study, with population and method stated |
| `Platform doc` | Stated by the search engine or assistant operator |
| `Vendor claim` | A tool vendor or practitioner reported it |
| `Untested` | Reasoning or folklore |

Most ideas are `Vendor claim` or `Untested` — that is exactly why they need a
test. A tag is not a guarantee: a `Study` from another industry, engine or
year may not hold on these pages.

**One change only.** Rewriting the intro, adding schema and adding an FAQ in
the same week is three experiments. Pick the one that matters most, or run
them on separate page groups on different dates.

## Step 2 — Choose test and control pages

- **Test pages** receive the change. **Control pages** receive no edit at all
  for the duration.
- Match controls as closely as possible: same template, same section, similar
  age, traffic and current visibility.
- If several pages qualify, assign them to test or control by coin flip rather
  than giving the "best" pages the change.
- If no comparable pages exist, say in the plan that the result will be a
  **before-and-after observation**, not a controlled test — and label the
  outcome accordingly. Small sites with 2–3 pages often land here.

## Step 3 — Pick one primary metric, its source, and the dates

Choose **one primary metric** now. Everything else is secondary and cannot
change the verdict. The chain runs from fastest to slowest to respond:

| Rung | Metric | Honest source |
|---|---|---|
| 1 | Crawled | Server or CDN logs — verified crawler hits only (`references/ai-access.md` §8) |
| 2 | Indexed | Search Console page indexing / URL inspection; Bing Webmaster Tools |
| 3 | Ranked | Search Console or a rank tracker for named queries |
| 4 | AI named | Answers that name the brand, out of answers collected |
| 5 | AI cited | Answers that cite the test page, out of answers collected |
| 6 | Qualified business outcome | Enquiries or sales with a recorded "how did you hear about us" answer |

For AI metrics (rungs 4–5), use a frozen question set
(`references/question-set.md`), the same engines, the same interface mode and
the same web-search setting on every date. Run every question several times
per engine per date — at least 3 — and count `k/n`.

Set the dates before starting: at least two baseline dates before the change,
then follow-up dates far enough out for the metric to move (crawling and
indexing respond in days to weeks; citations and rankings can take longer).
Name them.

## Step 4 — Set decision rules, then pre-register the plan

Write these down before any result exists:

- **Minimum effect worth acting on.** Example: "+10 percentage points in the
  AI-named rate on test pages relative to control pages". If a real effect
  would be smaller than that, the change is not worth rolling out anyway.
- **Outcome rules.** Pick exactly one at readout:
  - **Worked** — meets the pre-registered rule.
  - **No detectable effect** — the data rules out an effect as large as the
    minimum worth acting on.
  - **Inconclusive** — the data cannot tell. This is not "no effect", and it is
    the honest result for many small-site experiments.
  - **Made it worse** — meets the rule in the wrong direction.
- **Known confounders** and how each will be watched (a product launch, a
  model or search update mid-window, seasonality, a planned sale).

Date-stamp the plan and put it where it cannot be quietly edited: a commit, a
shared document with version history, or an email to someone outside the
work. A plan written after seeing the numbers is not a pre-registration.

## Step 5 — Make the change and keep a change log

- Make the change on the registered date.
- Log **every edit to the site** during the window, not only the test change:
  date, URL, what changed, who, whether it is reversible, notes.
- If a control page is edited by accident, log it and report it as a deviation.
  Do not hide it.

## Step 6 — Measure and read out honestly

Measure on the registered dates, the registered way.

For a "k of n" metric, lay out the four cells and compute the simple difference:

```
Test:    before a/n = __%   after b/n = __%   change (after − before) = __ points
Control: before c/n = __%   after d/n = __%   change (after − before) = __ points

Difference between changes (test change − control change) = __ points
```

Read it like this:

- The test-page change alone is not the effect. The **difference between the
  changes** is the basic estimate.
- With small `n`, these numbers are noisy. Rule of thumb: a change built on
  fewer than about 30 observations per cell (for example 10 questions × 3
  runs) can move by several points from luck alone. When the gap between
  test and control is smaller than that noise, the honest label is
  **inconclusive** — not "worked".
- Do not compute confidence intervals by hand or invent star ratings. If the
  host can run code, a standard Wilson score interval for each rate and a
  bootstrap over the four cells is enough; otherwise state the counts, show
  the arithmetic, and label inconclusive when unclear.
- Apply the pre-registered rule. Report null, negative and inconclusive
  results as prominently as wins. A null result that stops wasted work is a
  successful experiment.

## Step 7 — Readout and write-back

Readout file: `seo-geo-reports/YYYY-MM-DD-experiment-<slug>.md`.

```
# Experiment readout — <short name> — <YYYY-MM-DD>

Hypothesis: Changing X on <pages> will <increase/decrease> <metric> because <reason>.
Idea evidence tag: Tested / Study / Platform doc / Vendor claim / Untested
Design: test pages <n> (<list or reference>) · control pages <n> (<list or reference>)
Primary metric: … (source: …)
Dates: baseline <dates> · change <date> · follow-ups <dates>
Pre-registration: <where it is stored, dated>

| Cell | Before | After | Change |
|---|---|---|---|
| Test | a/n = __% | b/n = __% | __ pts |
| Control | c/n = __% | d/n = __% | __ pts |

Difference between changes: __ pts
Pre-registered minimum effect: __ pts
Deviations / confounders observed: …

## Outcome: Worked / No detectable effect / Inconclusive / Made it worse
Why: …
What it applies to: these pages, these engines, this window.
Next step: roll out / extend the test / stop / repeat with more runs.
```

Write back to `seo-geo.md`:

- §16 Experiments & attribution log: one row per experiment — ID, one-line
  hypothesis, test and control pages, primary metric, key dates, outcome,
  link to the readout.
- §13 Actions: if the change is rolled out, add the action with verification.
- §15 Recheck schedule: next measurement date if the experiment continues.

---

# Part B — Attribution: what AI answers actually did for the business

When a user asks "what return are we getting from AI?", be strict about the
difference between exposure and outcome.

## The ladder of evidence

| Rung | What you can observe | What it does not prove |
|---|---|---|
| 1. AI answer names or cites you | Probe results with `k/n`; a tracker's mentions/citations | That anyone clicked or bought |
| 2. AI-referred visits | Referrer domains for assistants; "direct" traffic with assistant user agents; landing pages | That the visit was qualified |
| 3. Branded and direct lift | Search Console branded queries; direct sessions; the **Generative AI performance report** (clicks, impressions, CTR for AI Overviews and AI Mode, with date range) | That AI caused the lift — campaigns and season also move these |
| 4. Pipeline | Enquiries, trials, calls or sales with a recorded source | Which specific answer led to it |
| 5. Controlled evidence | An experiment (Part A) where test and control pages differ | Generalisation beyond those pages, engines and window |

## What to ask the user to put in place

- A "How did you hear about us?" field on forms and a question in sales calls,
  with "AI assistant / ChatGPT / Perplexity / Google AI" as options — and space
  to type the tool.
- A source column in the CRM or spreadsheet, filled at first contact.
- Analytics segments for referrers from assistant domains and for branded
  search.
- The Search Console Generative AI performance report: record the date range
  and the numbers before and after a change. Low CTR there is normal — the
  answer satisfies the query; judge it alongside conversions, not alone.

## How to write an attribution finding

Use this shape, and stop at the rung the evidence supports:

- **Observed (Verified):** "AI named Acme in 7 of 12 restaurant-payroll
  answers on 2026-12-17 (`k/n` recorded in §11)." Or: "Search Console
  Generative AI report: 412 impressions, 9 clicks, 2.2% CTR for Oct–Dec 2026."
- **Not measured:** "No enquiry source data — cannot connect AI exposure to
  pipeline."
- **What would move it up a rung:** "Add 'how did you hear about us?' to the
  demo form and tag assistant referrers in analytics for 30 days."

Never turn a citation count, a CTR or a traffic increase into a revenue
number. State which rung you reached and what is missing to reach the next.

---

## Limits to state when relevant

- Non-determinism: answers differ by model, mode, account, location and time;
  small `n` is directional.
- Attribution is correlational unless a controlled design is in place, and even
  then it applies only to the tested pages and window.
- The skill structures the experiment and the record; it does not fetch Search
  Console, run an AI tracker, or prove a tactic works in general.
- AI features may answer without a click, so referral traffic understates
  influence — and influence is not revenue.

## Self-check before delivering

- [ ] Hypothesis is one sentence, one change, tagged with idea evidence.
- [ ] Test and control pages described; weaker designs labelled honestly.
- [ ] One primary metric, its source, `k/n` counts, and pre-registered dates.
- [ ] Outcome is exactly one of the four labels, with the pre-registered rule applied.
- [ ] Null and inconclusive results reported, not buried.
- [ ] Attribution claims stop at the rung the evidence supports; no revenue numbers invented.
- [ ] §16 updated and the change line shown.
