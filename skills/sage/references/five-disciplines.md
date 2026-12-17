# The five disciplines: SEO, AEO, GEO, AIO, SXO

These five sound alike and are often sold as one thing. They are five
different jobs, aimed at five different moments in a buyer's path. Sage checks
all five in one chain:

**Found → answered → cited → remembered → converted.**

Skip one link and the chain breaks. Read this file whenever a request spans
"SEO", "AEO", "GEO", "AIO", "SXO", "AI optimization", "AI visibility" or
"search experience", or when the user is confused about which one they need.

## The short definitions

| Discipline | Full name | Job it does | Signal it leaves | Typical timeline |
|---|---|---|---|---|
| **SEO** | Search Engine Optimization | Gets the page found and ranked in classic search: keywords, crawlability, a fast, healthy site. | A ranked result on Google and Bing. | Slow: months, not days. It is the foundation. |
| **AEO** | Answer Engine Optimization | Makes the brand the answer: featured snippets, People Also Ask, answer boxes and voice assistants. | A short, direct paragraph lifted into the answer box. | Medium: days to weeks once the page is indexed. |
| **GEO** | Generative Engine Optimization | Gets the brand cited when ChatGPT, Perplexity, Gemini, Copilot, Claude or Google AI Overviews write the answer. | A citation or mention inside a generated answer. | Medium: weeks, tracked with a fixed question set and `k/n` runs. |
| **AIO** | AI Optimization | Makes sure AI systems remember the brand correctly: same name, same facts, same entity everywhere. | Consistent entity facts across the site, schema, profiles and third-party sources. | Ongoing: fact drift is continuous, so recheck on a schedule. |
| **SXO** | Search Experience Optimization | Turns the click into a customer: a fast, mobile-friendly page with one clear next action. | Completed task, signup, enquiry or purchase. | Fast to move, measurable from the first week. |

## How each one is checked in Sage

Every check below follows the evidence rules in `SKILL.md`: observations are
numbered E1, E2, E3 and labelled Verified, Directional or Not measured. No
finding is reported without an evidence ID.

### SEO: found

- Crawlability and indexability: robots.txt, meta robots, canonicals, status
  codes, sitemap validity. Playbook: `references/ai-access.md` and the Access
  dimension of `references/visibility-audit.md`.
- Keyword and intent fit: query-to-page mapping from free sources, with no
  invented search volume. Playbook: `references/keyword-research.md`.
- Page health: readable server HTML, headings in a sensible order, descriptive
  titles and internal links that point to the pages that should rank.
- Timeline honesty: tell the user SEO is slow and is the foundation the other
  four disciplines build on. Never promise a ranking date.
- Platform facts: keep the SEO table in `references/policy-refresh.md`
  current (Search Essentials, crawl/index basics, spam policies, sitemaps,
  mobile-first indexing, Bing guidelines and IndexNow).

### AEO: answered

- Direct answer in the opening lines, in a short self-contained paragraph
  that reads well without the rest of the page.
- Question-shaped headings that match how people actually ask.
- Useful lists and tables where the answer is a list of steps or a comparison.
- Playbooks: `references/answer-content.md`, `references/answer-brief.md` and
  the Answer fit dimension of `references/visibility-audit.md`.
- Blind-answer test from the visibility audit: can the page answer a buyer
  question on its own? If not, it cannot be the answer.
- Platform facts: keep the AEO table in `references/policy-refresh.md`
  current (featured snippets, snippet controls, visual elements, live and
  retired rich-result types).

### GEO: cited

- Real facts, named sources and specific numbers, not marketing adjectives.
- Clear headings and self-contained passages that quote cleanly out of context.
- Presence on trusted sites and forums: third-party mentions that corroborate
  the brand's own claims.
- Playbooks: `references/visibility-audit.md` (Answer Presence Probe with
  `k/n` runs and a labelled web-search proxy), `references/question-set.md`
  for a frozen question set and `references/experiments-and-attribution.md`
  to test whether a change moved citations.
- Platform facts: keep the GEO table in `references/policy-refresh.md`
  current (Google AI features and controls, per-platform crawlers, snippets,
  grounding behavior).

### AIO: remembered right

- Entity consistency: the same brand name, aliases, description, prices,
  locations and key facts on the site, in schema and on every external profile
  that the site links to or claims.
- Schema.org JSON-LD that matches the visible page field by field.
- Canonical facts in `seo-geo.md` as the single source to compare against;
  conflicts are reported as findings with dates, never quietly resolved.
- Playbooks: `references/structured-data.md`, `references/seo-geo-file.md` and
  the Entity dimension of `references/visibility-audit.md`.
- Platform facts: keep the AIO table in `references/policy-refresh.md`
  current (Organization and ProfilePage markup, Schema.org releases,
  generative-AI usage controls, entity-clarity guidance).

### SXO: converted

- One clear primary action per page, obvious above the fold on mobile, with
  supporting CTAs that do not compete.
- Speed and stability signals that are visible in the HTML the user can check:
  render-blocking weight, image dimensions, font loading, layout stability
  risks. Measure; do not guess a Core Web Vitals score without a real tool.
- Mobile legibility: tap-target sizes, line length, contrast and form friction.
- Trust at the point of action: price clarity, guarantees, contact route and
  privacy note next to the button.
- Playbook: the page-experience pass inside `references/answer-content.md`
  and `references/answer-brief.md`; report SXO findings with evidence IDs and
  mark speed that could not be measured as Not measured.
- Platform facts: keep the SXO table in `references/policy-refresh.md`
  current (Core Web Vitals metrics and thresholds, page-experience questions,
  interstitial guidance).

## The chain in one page

A page that ranks (SEO) but never answers the question loses the answer box
(AEO). A page that is the answer but is not cited by models loses the
generative surface (GEO). A brand that is cited but inconsistent about its
name, facts or prices gets remembered wrong (AIO). A visitor who lands but
cannot find one clear next step never converts (SXO).

When a user asks "which one do I need?", check the chain in order and fix the
earliest broken link first. Do not sell a later link while an earlier one is
broken: citations cannot be built on a page crawlers cannot read, and
conversion cannot be built on a page no one finds.

## How to report across all five

Use the same evidence ledger and quality gate as every other Sage task. In the
summary table, list each discipline with its status:

| Discipline | Status | Evidence | Main gap | Fix |
|---|---|---|---|---|
| SEO | Strong / Gaps / Critical / Not measured | E1, E2 | ... | ... |
| AEO | ... | ... | ... | ... |
| GEO | ... | ... | ... | ... |
| AIO | ... | ... | ... | ... |
| SXO | ... | ... | ... | ... |

Buyer-language prompts that route here:

- "Confused about SEO, AEO, GEO, AIO and SXO. What do I need?"
- "Check my site for SEO, AEO and GEO together."
- "Make sure AI remembers my brand facts correctly." (AIO)
- "Why does my traffic not convert?" (SXO)
- "Get me cited in ChatGPT and Perplexity." (GEO)

## Out of scope

Paid ads, link buying, local listing management, e-commerce feeds, hreflang
and deep technical SEO unrelated to being found, answered, cited, remembered
or converted stay out of scope, as `SKILL.md` says. For SXO, deep conversion
rate optimization experiments that need analytics access are out of scope
unless the host agent can actually read the data; say so and check what can
be verified from the page itself.
