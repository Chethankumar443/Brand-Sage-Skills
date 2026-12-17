# The `seo-geo.md` file — structure and upkeep

`seo-geo.md` is the brand's memory. Every Sage task reads it first and
writes back to it at the end. This file explains what goes in it, how to change
it safely, and how to keep it sharp.

**Location:** project root (`./seo-geo.md`). If a root file doesn't exist but
`.agents/seo-geo.md` does, use that and keep using it. One brand per project.

**Template:** `assets/seo-geo.template.md` in this skill. Copy its structure
exactly — section headings are how the skill finds things.

---

## Why it exists

Without a profile, the agent starts every session blind: it re-asks the brand's
name, guesses the audience, invents competitors, forgets last month's findings.
With it, the agent already knows the canonical facts, the banned claims, the
target questions, what was fixed in the last audit, and when the next check is
due. The profile is the difference between a tool and a teammate.

---

## The sections and what belongs in them

| Section | Holds | Update when |
|---|---|---|
| Header | `brand`, `schema_version`, `created`, `last_updated`, `updated_by` | Every change |
| 1. Brand snapshot | Canonical name, legal name, aliases, category, one-liner, offers, model, stage, site, key pages, locations, founded | A fact changes or a new fact is confirmed |
| 2. Audience | Who buys, their problems, their questions, their words | Discovery changes |
| 3. Positioning | Statement, differentiators, competitors, how we differ, forbidden claims | Positioning changes or a competitor appears |
| 4. Canonical facts | One row per fact machines could get wrong — value, source, verified date, notes | Any fact is confirmed or corrected |
| 5. Voice & style | Personality, tone, preferred and banned terms, spelling rules | Brand voice changes |
| 6. Profiles | `sameAs`-style table of every owned/external platform, checked dates | A profile is found, changed, or checked |
| 7. Target questions (frozen question set) | Buyer questions with stable IDs, typed Vendor selection / Comparison / Specific need / Educational / Brand validation, mapped to owning page; plus keyword clusters with priority and owning page | After onboarding, question-set or keyword work, audits, probes |
| 8. Competitors | Name, URL, where they beat us, checked date | Every audit |
| 9. Access policy | What crawlers, controls and rendering were observed to allow, with date | After every access check or migration |
| 10. Visibility history | One row per substantive check, append-only | After every audit/probe/migration |
| 11. Answer Presence Probe log | Probe rows (`Named?`, `Recommended?`, `Own domain cited?`, sources, errors, `k/n` runs) + method + recheck date | After every probe |
| 12. Findings | Open and closed issues with dimension, severity, target, status | Every finding; when resolved |
| 13. Actions taken | Append-only record of changes and recommendations with verification | Every change |
| 14. Open questions | Unconfirmed items (`TO CONFIRM`) | When asked; when answered |
| 15. Recheck schedule | What is due when | Every run that sets a date |
| 16. Experiments & attribution log | One row per experiment: hypothesis, test/control pages, primary metric, dates, outcome, notes | When an experiment is planned, started or read out |

Template version: `schema_version: 3` (adds question IDs, ladder columns in
§11, and §16). A profile created from the older template still works: keep
using its sections and add §16 when the first experiment is logged.

---

## Rules for writing to it

1. **Date everything.** ISO dates (`YYYY-MM-DD`). Every fact carries where it
   came from (document name, URL, or "user said") and the date it was checked.
2. **Append, don't overwrite history.** History, probe log and actions are
   append-only. To fix a wrong entry, add a correcting row; don't delete the old one.
3. **One value per fact.** If two documents disagree (say, two founding years),
   don't pick silently. Put the conflict in **Open questions**, mark the fact
   `TO CONFIRM`, and ask the user.
4. **Observed beats assumed.** If the site contradicts the profile (different
   tagline, new pricing), record what you observed, flag the conflict, let the
   user decide which is canonical.
5. **No secrets.** Never store API keys, passwords, private customer data or
   anything that shouldn't sit in a repo. Note that a credential exists, not the value.
6. **Statuses are fixed words:** findings are `open`, `in progress`, `fixed —
   awaiting verification`, `verified` or `wontfix`. Actions have `pending` or
   `verified YYYY-MM-DD`.
7. **Keep it lean.** If the file grows past roughly 250 lines, compress closed
   findings and old history into one-line rows. Never drop the canonical facts,
   the current findings, or the recheck dates.
8. **Update the header** (`last_updated`, `updated_by`) on every write.
9. **Read before edit; verify after edit.** Open the current file, change only
   the sections that need it, then re-read them to confirm the tables are still
   valid Markdown (pipes escaped, rows have the same column count).
10. **Tell the user.** End the write with one line: `Updated seo-geo.md: <what changed>.`

If a write fails or you have no file-write tool, show the exact patch in chat
(section name + rows to add) and say the file was not written.

---

## What goes back in after each kind of task

| Task | Write back |
|---|---|
| Onboarding | Everything; at least sections 1–9 and 14–15 |
| Visibility audit | Visibility history row; findings (12); access policy (9); profile check results (6); recheck dates (15) |
| Answer Presence Probe | Probe log rows (11) + method + recheck date (15) + findings for factual errors (12) |
| Access check | Access policy (9); findings (12); recheck date (15) |
| Content rewrite | Actions (13) with target pages; findings status change (12) |
| Schema work | Actions (13); entity facts confirmed during schema work → canonical facts (4) |
| Brief | Target questions (7) if new ones are found; action row (13) if a page is planned |
| Question set | Question table with IDs (7); probe schedule (15); open questions for missing service lines or market (14) |
| Keyword research | Keyword clusters table (7); actions for High-priority pages (13); new questions with IDs if any (7); gaps (14) |
| Migration / redesign guard | Key pages (1) if URLs changed; access policy (9); visibility history (10); findings (12); actions (13); recheck dates (15) |
| Experiment / attribution | Experiment log row (16); actions (13) if rolled out; next measurement date (15) |
| Policy refresh | Access policy (9) if crawler/control facts changed; canonical facts (4) if entity or schema facts changed; recheck schedule (15); note in history (10) |
| User shares new info | The relevant section + header; remove the answered item from 14 |

---

## Answer Presence Probe rows

The probe is a directional check, not a measurement of the model's mind. Record
what happened verbatim:

```
| 2026-12-17 | PAY01 | best payroll software for restaurants | Vendor selection | no | no | no | gusto.com, squareup.com, toasttab.com | None observed | 3/3 |
```

- `Named?` = the brand or person appeared in the answer or top results you saw.
- `Recommended?` = the brand was put forward as a choice on the shortlist, not
  merely listed alongside others. Mention is not recommendation.
- `Own domain cited?` = the brand's own canonical domain was linked or cited
  (not just a third-party profile).
- `Sources seen` = the domains the search results actually returned for that query.
- `Factual errors` = any wrong fact about the brand, verbatim, or "None observed".
- `Runs` = how many times the query was run and how many showed the result
  (`k/n`, e.g. `3/3`). One run is a single observation, not a rate.

The three "yes/no" columns are the visibility ladder: **cited** (a page is
linked) → **named** (the brand appears in the text) → **recommended** (the
brand is on the buyer's shortlist). Report which rung the brand reached; never
collapse them into one tick.

Label the method honestly:
- **Web-search proxy** — queries run through a web-search tool. Say so.
- **Live assistant data** — only if a real assistant-scraper or browser tool returned live answers. Say which.

Always record the 30-day recheck date and show the non-determinism note to the
user: answers vary by model, mode, session, location and time; a handful of
runs is directional evidence, not a fixed score.

---

## Sharing and privacy

The profile lives in the user's repo and may be committed or shared. It must
therefore contain nothing sensitive. If the user wants to keep competitor
research out of version control, suggest adding a private copy or a `.gitignore`
entry for `seo-geo-reports/` — but keep `seo-geo.md` itself committed so the
whole team's agents share the same memory.
