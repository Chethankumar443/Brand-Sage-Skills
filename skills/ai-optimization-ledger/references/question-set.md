# Buyer question set — the fixed measuring stick

Use this when the user wants to track whether AI assistants and answer engines
name or cite the brand: "which prompts should we track", "turn our keywords into
AI questions", "set up monitoring", "measure our AI visibility", "how do we
know if things improved?". Output: a frozen set of real buyer questions with
stable IDs that can be run again on any engine and compared over time.

The set measures. It does not estimate how often anyone asks these questions —
no AI assistant publishes prompt volume, and search volume is a different
quantity. Say that plainly if the user asks for "AI search volume".

**Last reviewed: 2026-12-17.** Method adapted from the publicly documented AI
Visibility Census approach (CC BY 4.0), rewritten for this skill.

---

## Step 1 — Load the brand and gather what is missing

Read `seo-geo.md` (Rule 0). From it take: offers or service lines, primary
audience, market and location, real questions buyers ask, customer language,
and the current §7 target questions.

Ask only for what the set genuinely needs and the profile does not answer:

| Input | Why it matters |
|---|---|
| Service lines or product categories | One question set per line; do not mix them |
| Market: country, region, city, or global | Questions are local unless the brand sells nationally or online only |
| The buyer and rough size/type | A homeowner, a founder, an HR lead — the wording differs |
| Real constraints buyers mention | Budget, deadline, team size, compliance — pull from sales notes or reviews |
| Language and terms of the market | Use "solicitor" or "lawyer", "accountant" or "CPA" as buyers there do |
| Optional: keywords from Search Console or a keyword tool | Useful for choosing topics, not for wording questions |

Never invent a service line or a market. If an input is unknown, mark the
affected questions `TO CONFIRM`.

---

## Step 2 — Write the buying decision first

One sentence per service line:

> A [buyer] in [market] is choosing a [type of provider] to [job to be done].

Every question must help that person make that decision. Drop any question
that does not. Save the sentence in the report and, if useful, in §2 of
`seo-geo.md`.

---

## Step 3 — Write 10–15 questions per service line across four intents

Write full questions as a buyer would type them into an assistant: natural,
specific, one situation per question. For a set of 12, use this default mix:

| Intent | Share in 12 | Shape | Example pattern |
|---|---|---|---|
| **Vendor selection** | 6 | Asking who to choose | "Which [providers] in [place] are good for [situation]?" / "Can you recommend a [provider] in [place] for [job]?" |
| **Comparison** | 2 | Weighing two ways | "Should a [buyer] use a large [provider] or a local one for [job]?" / "How do [provider type A] and [provider type B] compare for [need]?" |
| **Specific need** | 2 | A narrow job with one real constraint | "Who can help a [buyer] in [place] with [task] before [deadline / under budget]?" |
| **Educational** | 2 | Learning how the category works | "How do I choose a [provider]?" / "How much does [service] cost in [place]?" |

Keep educational questions in the set. They show which sources engines cite
for the topic even when no business is named. Vendor-selection questions are
where a firm is most likely to be named; educational ones rarely name firms at
all, so do not judge the whole programme on them.

**Rules for every question in the main set**

1. **No brand names.** "Is [brand] any good?" measures something different.
   Keep brand-named questions in a separate, clearly labelled **Brand
   validation** set.
2. **One constraint at most** per question. Stacking budget, size, sector and
   deadline makes the question unrealistic and hard to compare.
3. **Not leading.** Do not write a question only this brand could answer, or
   one that contains the answer.
4. **No duplicates in disguise.** If two questions would get the same answer,
   keep one.
5. **The market's own words and spelling.**
6. **Plain length.** Most questions are 8–25 words. Longer is fine when a real
   buyer would give that much context.

---

## Step 4 — List the sub-questions (content gaps)

For each vendor-selection question, list 3–5 smaller questions a buyer (and
therefore an assistant) needs answered first: typical cost, required
qualifications, who specialises in it, what past clients say, how long it
takes, what could go wrong.

These are not tracked. They are page and content opportunities — each one is
something a page on the site should answer plainly. Hand them to
`references/answer-brief.md`.

---

## Step 5 — Check the set before handing it over

Ask of every question:

- Would a real buyer in this market type roughly these words?
- Does it help make the decision from Step 2?
- Is it free of brand names (main set)?
- Is the intent label right?
- Is it clearly different from every other question?
- Is the location or market stated where it changes the answer?

Then check the whole set: the intent mix is close to the default, every
service line is covered, and the set is small enough to run on every engine,
more than once, on each check date. For one business, 10–15 questions per
service line is enough. Repetition beats size.

---

## Step 6 — Freeze it, then output

Give every question a stable ID: a short service code plus a number (for
example `ACC01`, `ACC02`). Once results exist, an ID never changes. Retired
questions keep their ID and are marked `retired`; never renumber.

Deliver three things:

1. **The question table**

   | ID | Service line | Intent | Question |
   |---|---|---|---|
   | ACC01 | Small-business accounting | Vendor selection | Which accounting firms in Dublin work with small software teams? |

2. **The same set as CSV** — columns `id,service,intent,question`.

3. **How to run it** — every question, every engine being tracked, **at least
   three runs per question per check date**, on fixed dates, logged out where
   possible, with the same interface mode and web-search setting each time.
   Record for every answer:
   - the businesses **named** and in what order;
   - whether the brand is merely mentioned or actually **recommended** (on the
     shortlist);
   - the pages **cited** (URLs).

   Mention and citation are separate measures: a brand can be named while a
   competitor's page is cited, and a page can be cited while a competitor is
   named. An assistant may answer from memory without searching at all — record
   "no sources shown" as a fact, not a failure.

Label the method honestly: answers you collect yourself in the assistant's
interface are **live assistant data**; queries run through a web-search tool
are a **web-search proxy**. Never mix the two in one comparison.

---

## Step 7 — Store and schedule

- Write the main set to `seo-geo.md` §7 with columns: ID, question, type,
  priority, owning page, current status. Type values: `Vendor selection`,
  `Comparison`, `Specific need`, `Educational`. Put brand-named questions in
  the same table with type `Brand validation`, or in a clearly separate block.
- Record the set's creation date and first run in §11 (Answer Presence Probe
  log) and set the next probe date (+30 days) in §15.
- Each run goes into `seo-geo.md` §11 with `k/n` repeats (for example `3/3`).
  If you changed the question wording you changed the measuring stick — add a
  new row, keep the old ID, and say so in notes.
- If a question keeps getting no brand mention because the brand does not
  offer what it asks, that is a finding, not a tracking problem: mark the
  question `retired` with the reason, or fix the offer. Do not quietly drop it.

---

## Output contract

```
# Buyer question set — <brand> — <YYYY-MM-DD>

Buying decision: A <buyer> in <market> is choosing a <provider> to <job>.
Service lines covered: <n>
Questions: <n> (+ <n> brand validation)

| ID | Service line | Intent | Question | Sub-questions / gap to fill |
|---|---|---|---|---|

## How to run
Engines: … · Runs per question per date: 3 · Dates: …
Method label: live assistant data / web-search proxy
What to record: named (order) · recommended? · pages cited · factual errors

## Retired or TO CONFIRM
- …

Updated seo-geo.md: question set (<n> questions) added to §7; probe schedule set.
```

---

## Limits to state when relevant

- No AI assistant publishes question volume. The set is a sample of buyer
  questions, not a weighting by demand.
- Answers vary by model, mode, account, location and date. Three runs reduce
  luck; they do not remove it. Report counts as `k/n`, never as a percentage
  without `n`.
- A larger programme needs a tracker or manual log; this skill structures the
  set and the record, it does not collect answers by itself.
- It builds the measuring stick. It does not promise the brand will be named.

## Self-check before delivering

- [ ] One buying-decision sentence per service line.
- [ ] 10–15 questions per line; intent mix close to default.
- [ ] Main set has no brand names; brand-named questions are separate and labelled `Brand validation`.
- [ ] One constraint per question; no duplicates in disguise; market spelling used.
- [ ] Every question has a stable ID; CSV matches the table.
- [ ] Run instructions include ≥3 runs per question per date and separate mention from citation.
- [ ] Set written to `seo-geo.md` §7 and the change line shown.
