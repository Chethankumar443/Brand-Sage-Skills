# Worked example — a finished visibility audit

**Fictional brand.** Read this only for the shape of a finished deliverable:
how evidence IDs are cited, how the score adds up, how findings are written.
Never copy its facts or numbers into a real report.

Scenario: the user asks "audit acme-payroll.example for AI search visibility".
`seo-geo.md` exists. Six pages were in scope; one returned 403. Web search was
available; Search Console access was not.

---

```markdown
# Visibility audit — Acme Payroll — 2026-12-17

Scope: 5 of 6 pages fetched (home, pricing, product, about, blog/post-1); /careers returned 403
Method: raw HTML fetch + robots.txt + sitemap.xml + web-search proxy; Search Console not available
Answer Readiness Score: 53/85  (readiness heuristic, not a predicted citation rate; Presence excluded — see below)

| Dimension | Score | One-line basis |
|---|---|---|
| Access | 12/20 | Indexable and server-rendered (E1), but robots.txt disallows OAI-SearchBot and Claude-SearchBot (E2) and the blog post is 140 words raw vs 1,900 rendered (E5) |
| Answer fit | 17/25 | Pricing and about answer up front (E6, E7); 4 of 5 pages open with background before the answer (E6–E9) |
| Evidence | 11/20 | Real author byline on 1 of 2 articles (E9); no dates on product or pricing pages (E6, E8); one stat with no source (E9) |
| Entity | 13/20 | Organization JSON-LD valid (E10), but founder name differs from the profile's canonical facts and two sameAs URLs redirect (E10, E11) |
| Presence | not measured | Probe ran, but Presence is reported separately in the probe table — see below |

Readiness band: weak (50–69) on the measurable points.

## Top 3 moves
1. Allow `OAI-SearchBot` and `Claude-SearchBot` in robots.txt, and check the Search Console Search generative AI control. (Critical, under 1 hour)
2. Server-render the blog article body so non-Google crawlers can read it. (High)
3. Add the answer in the first two sentences under each H2 on the four pages that open with background, and fix the founder name in the Organization schema. (High)

## Findings

### Critical
- **OAI-SearchBot and Claude-SearchBot blocked** — where: https://acme-payroll.example/robots.txt — why it matters: ChatGPT search answers and Claude search cannot cite the site while the rule stands — fix: remove both `Disallow: /` groups or change to `Allow: /`; allow up to 24h for OpenAI — verify: re-fetch robots.txt and test the groups — evidence: E2

### High
- **Blog article content is client-rendered** — where: /blog/post-1 — why it matters: non-Google answer crawlers fetch raw HTML and see 140 words that do not contain the answer — fix: server-render or statically generate the article body — verify: raw fetch contains the full article text — evidence: E5
- **No direct answer under headings** — where: /, /product, /pricing, /about — why it matters: the opening paragraph is background, so no passage can be quoted as the answer — fix: move the answer sentence directly under each H2; rewrite opening paragraphs shown in the `seo-geo-reports/2026-12-17-rewrites.md` — verify: first two sentences under each H2 answer the heading — evidence: E6–E9
- **Founder name conflicts with canonical facts** — where: Organization JSON-LD on / — why it matters: conflicting names split the entity picture — fix: set `founder.name` to the canonical value from `seo-geo.md` §4 — verify: JSON-LD re-parsed and matches the about page — evidence: E10, E11

### Medium
- **Two sameAs URLs redirect** — where: Organization JSON-LD on / — why it matters: dead profile links weaken the entity graph — fix: replace with the final canonical profile URLs — verify: each URL returns 200 — evidence: E10
- **Unverified statistic** — where: /blog/post-1, second section ("73% of payroll errors…") — why it matters: an unsourced number undermines trust and can be flagged as inaccurate — fix: add the primary source or remove the number — verify: the sentence has a link to the source — evidence: E9

### Low
- **Missing publish date on /product** — add a visible last-updated date once content is reviewed — evidence: E8

## Blind-answer test
| Question (ID) | Answerable from the page alone? | What the page says / what is missing |
|---|---|---|
| BR01 — Is Acme Payroll a good fit for a 12-person café? | Partly | Pricing lists plans and the about page names the founder (E6, E7); no page says who the product is not for |
| PAY01 — Which payroll tools work for restaurants? | Partly | The homepage mentions restaurants in one line; no page sets out restaurant requirements (E6–E9) |
| PAY03 — Is there a payroll plan under $50 a month? | Yes | Pricing page shows each plan's monthly price and what it includes (E6) |

## Answer Presence Probe (web-search proxy)
| Query ID | Query | Type | Named? | Recommended? | Own domain cited? | Sources seen | Factual errors | Runs |
|---|---|---|---|---|---|---|---|---|
| BR01 | Acme Payroll review | Brand validation | yes | no | no | g2.com, capterra.com, reddit.com | None observed | 3/3 |
| PAY01 | best payroll software for restaurants | Vendor selection | no | no | no | gusto.com, squareup.com, toasttab.com | None observed | 3/3 |
| PAY02 | payroll software for restaurants with tipped staff | Vendor selection | no | no | no | 7shifts.com, gusto.com | None observed | 3/3 |
| PAY03 | Gusto vs Square Payroll for a small restaurant | Comparison | no | no | no | gusto.com, squareup.com, nerdwallet.com | None observed | 3/3 |
| PAY04 | payroll software under $50 a month for a 12-person café | Specific need | no | no | no | gusto.com, homebase.com | None observed | 3/3 |
| PAY05 | how do restaurants report tips and payroll taxes | Educational | no | no | no | 7shifts.com, toasttab.com, irs.gov | None observed | 3/3 |

Visibility rung reached: named on the brand-validation query; absent from the buying questions.
Method: web-search proxy (web-search tool, web search on). AI answers and results vary by model, mode, session, location and time; this is a six-question, three-run snapshot, not a fixed score.
Factual errors to correct: none observed.
Recheck: 2027-01-16, same question IDs and wording.

## Search Console generative AI
Not measured — no Search Console access. Ask the owner for the Search generative AI control state and a Generative AI performance export (last 3 months).

## Off-site entity matrix
| Platform | URL | Links to our domain? | Name matches? | Facts consistent? | Notes |
|---|---|---|---|---|---|
| LinkedIn | linkedin.com/company/acme-payroll | yes | yes | yes | checked 2026-12-17 (E12) |
| G2 | g2.com/products/acme-payroll | yes | yes | pricing differs | lists old $29 plan; profile says $39 (E13) |

## Evidence ledger
| ID | Type | Observation | Source | Date |
|---|---|---|---|---|
| E1 | Verified | 5/5 fetched pages return 200; canonical self-referencing; no noindex | raw HTML | 2026-12-17 |
| E2 | Verified | robots.txt has "User-agent: OAI-SearchBot / Disallow: /" and the same for Claude-SearchBot | /robots.txt | 2026-12-17 |
| E3 | Verified | /careers returns 403 to a plain fetch | /careers | 2026-12-17 |
| E4 | Verified | sitemap.xml valid, 38 URLs, all 200 except /careers | /sitemap.xml | 2026-12-17 |
| E5 | Verified | /blog/post-1 raw HTML contains 140 words; user's screenshot shows 1,900 | fetch + screenshot | 2026-12-17 |
| E6–E9 | Verified | pages open with background; author byline only on /blog/post-1; no dates on /product or /pricing; unsourced "73%" | page text | 2026-12-17 |
| E10 | Verified | Organization JSON-LD valid JSON; founder.name = "J. Smith"; two sameAs return 301 | / raw HTML | 2026-12-17 |
| E11 | Verified | about page says founder is "Jane Smith" | /about | 2026-12-17 |
| E12 | Verified | LinkedIn links to canonical site, name matches | linkedin.com/… | 2026-12-17 |
| E13 | Verified | G2 lists a $29 plan not in the profile | g2.com/… | 2026-12-17 |
| E14 | Directional | 6 probe questions × 3 runs, web-search proxy; brand named on 3/3 runs of the brand-validation question only | web search | 2026-12-17 |
| E15 | Verified | Blind-answer test read from visible page text only; 2 of 3 questions only partly answerable | page text | 2026-12-17 |

## What was not measured
- Presence score (probe is directional only; three runs reduce luck but do not remove it).
- Search Console Generative AI report and control state (no access).
- WAF behaviour for AI bots (needs server logs; /careers 403 suggests a challenge — check).

## Recheck date
2027-01-16 (probe, same question IDs and wording) · full audit 2027-03-17
```

Write-back shown to the user: `Updated seo-geo.md: audit results (53/85), 7 findings, blind-answer test, probe log (6 questions × 3 runs), access policy, recheck dates.`

---

## Why this example passes the quality gate

- Every finding and every score point cites an evidence ID that exists above.
- Unmeasured dimensions are excluded from the denominator and named.
- The probe uses the frozen question IDs, records `k/n` runs, keeps named / recommended / own-domain-cited separate, and is labelled a proxy with a disclaimer and a recheck date.
- The blind-answer test answers only from the page text and names what is missing.
- Every fix names the page, the exact change and how to verify it.
- No invented brand facts: conflicts are reported, not resolved by guessing.
