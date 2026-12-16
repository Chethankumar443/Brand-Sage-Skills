# Structured data — describing the brand and its pages in JSON-LD

Structured data does two jobs here: it helps search engines show rich results,
and it helps answer engines resolve **who the brand is** with less ambiguity.
It is not a citation cheat code. Google's guidance explicitly says not to
over-invest in structured data for AI features, and treats it as one input to
understanding a page. Do it because it is accurate and consistent, not because
it is supposed to "make AI quote you".

**Last reviewed: 2026-12-17.** Google changes supported types and deprecates
them without much ceremony. Re-check the type lists against Google's
structured-data documentation (or run `references/policy-refresh.md`) before
recommending a type as supported.

---

## Step 1 — Detect what's there

Read the **raw HTML** of each page and find:

- `<script type="application/ld+json">` blocks (preferred format, Google's stated preference)
- Microdata attributes (`itemscope`, `itemprop`) and RDFa (`typeof`, `property`) — note them, but recommend JSON-LD as primary
- Which entities each block declares: Organization, WebSite, WebPage, Person, Article, Product, Service, BreadcrumbList, QAPage, FAQPage, etc.

Parse each JSON-LD block (or say if one is invalid JSON). Build a map: **entity
→ @type → properties → source page** and record each block in the evidence
ledger (page URL, block number, types found).

Notes:
- JSON-LD injected only by JavaScript may be processed late or not at all by
  non-rendering fetchers; for prices, availability and other time-sensitive
  facts, it belongs in the server HTML. If the only JSON-LD you find is in JS
  bundles, that's a finding.
- On bot-protected sites, a plain fetch may see a challenge page instead of the
  real markup. Only if you have evidence of that, report "not visible to
  non-crawler fetches — unverified", and suggest the Rich Results Test as the
  live check. A normal 200 page without JSON-LD is simply missing JSON-LD.
- If the host can run code, parse each block with a real JSON parser before
  reading it; if not, check syntax by hand (quotes, commas, brackets).

---

## Step 2 — Validate

Check every block for:

| Check | Fails when |
|---|---|
| JSON syntax | trailing commas, unquoted keys, script tags inside the block |
| `@context` | missing on the root object (note: a `@graph` wrapper carries one context for all its nodes; entries inside it don't repeat it) |
| `@type` | missing on an entity node, or a type that doesn't exist on Schema.org |
| Required properties | absent for the declared type according to Google's rich-result docs |
| Truth | content does not match what a visitor sees, or marks up text that is hidden |
| Placeholders | `[Business Name]`, `Lorem ipsum`, `example.com` left in live output |
| URLs | relative instead of absolute; broken profile links; old domain |
| Dates | not ISO 8601 (`YYYY-MM-DD`) |
| Deprecated types | present and no longer supported (see Step 3) |
| Self-serving reviews | `Review`/`AggregateRating` about the organization on its own site |
| Consistency | the same real-world thing given different names, URLs or facts across blocks |

For each failure, write: page, block, property, what's wrong, the corrected
value, and the evidence ID.

**Validation worksheet (fill before writing the report):**

| Page | Block | Type | JSON parses | Context/type OK | Required props | Matches visible page | Placeholders | Status | Evidence |
|---|---|---|---|---|---|---|---|---|---|
| | | | | | | | | Pass / Fix / Deprecated | |

---

## Step 3 — Type status (what to recommend)

**Active — recommend freely when true to the page:**
`Organization`, `LocalBusiness`, `SoftwareApplication`, `WebApplication`,
`Product`, `ProductGroup`, `Offer`, `Service`, `Article`, `BlogPosting`,
`NewsArticle`, `BreadcrumbList`, `WebSite`, `WebPage`, `Person`, `ProfilePage`,
`ContactPage`, `VideoObject`, `ImageObject`, `Event`, `JobPosting`, `Course`,
`DiscussionForumPosting`, `QAPage`, `Speakable`, `Subscription/paywalled
content` (`isAccessibleForFree` + `hasPart`), and the live Search Gallery
types below. `Review` and `AggregateRating` only under the rules below.

Live Search Gallery types as of 2026-12: Article, Breadcrumb, Carousel
(Recipe, Course, Restaurant, Movie), Course list, Dataset, Discussion forum,
Education Q&A, Employer aggregate rating, Event, Image metadata, Job posting,
Local business, Math solver, Movie, Organization, Product, Profile page, Q&A,
Recipe, Review snippet, Software app, Speakable, Subscription and paywalled
content, Vacation rental, Video.

**No Google rich result — keep only if useful:**
`FAQPage`. Google stopped showing FAQ rich results for all sites on 7 May 2026;
dropped the FAQ search appearance and report, removed Rich Results Test
support in June 2026, and removed Search Console API support in August 2026. It
does no harm as an accurate description, but it earns no SERP feature, so don't
sell it as a win and don't rip it out in a panic. For real user-to-user Q&A
pages use `QAPage`. Write FAQs as visible page content because it helps readers
and answer extraction — not because of the markup.

**Deprecated — never recommend for rich results (as of 2026-12):**
- `HowTo` (how-to rich results retired 2023)
- `SpecialAnnouncement` (retired 2025)
- `CourseInfo`, `EstimatedSalary`, `LearningVideo` (retired 2025)
- `VehicleListing` (rich results retired 2025)
- `Practice Problem` (deprecated late 2025; documentation removed January 2026)
- `ClaimReview` for Search rich results (no Search rich result since 2025; still used by Google's Fact Check Explorer, so fact-checking publishers may keep it)

If you find a deprecated type, flag it with its retirement date and suggest the
current alternative or plain removal.

**Still valid — do not flag:** `Book Actions`, `Dataset` (used by Dataset
Search, not Search rich results), `Education Q&A`, `DiscussionForumPosting`.

**Review and rating rules:**
- Ratings must come from real users about things they actually used. Never
  generate fake reviews or hide an incentive.
- Self-serving reviews: a business reviewing itself on its own site with
  Organization/LocalBusiness markup is ineligible for star features. Don't
  recommend it.
- Some markets regulate reviews in certain sectors (healthcare is the common
  example). If the brand operates in one, flag existing rating markup for the
  client's compliance review instead of generating more. This is not legal advice.
- The restriction is about the rating, not the wrapper type: `aggregateRating`
  or `review` on `CreativeWorkSeries`, `Product`, `Service`, `CreativeWork` and
  similar is still a rating of the business.

---

## Step 4 — Generate (only verified facts)

Generation rules:

1. **Pick types from the page's real purpose**, not from a wish list. An
   article gets `Article`; a product page gets `Product` + `Offer`; the homepage
   hub gets `Organization` + `WebSite`; the author page gets `Person`.
2. **One connected graph per site.** Give the organization, website and
   author stable `@id` values (e.g. `https://example.com/#organization`) and
   reference them by `@id` everywhere else. That is what ties pages to one entity.
3. **Verified facts only.** Take every value from the brand profile's canonical
   facts or from the page itself. If a required value is unknown, omit that
   property and list the gap under `TO CONFIRM` in your notes. No placeholder
   text inside live JSON-LD.
4. **Match the visible page.** Mark up only content a visitor can see.
5. **Server-render it.** Put the JSON-LD in the page's HTML, not only through a tag manager.
6. **Validate** the final output against the checks in Step 2 before presenting it.
7. **Keep the canonical name and URL identical** to the profile and to `sameAs` targets.

### Templates (replace every angle-bracket value or drop the property)

**Organization + WebSite (homepage — one `<script>` block, `@graph`)**

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://example.com/#organization",
      "name": "Example Labs",
      "legalName": "Example Labs, Inc.",
      "url": "https://example.com/",
      "logo": "https://example.com/logo.png",
      "description": "One sentence on what the company is and does.",
      "foundingDate": "2019",
      "sameAs": [
        "https://www.linkedin.com/company/example-labs",
        "https://github.com/example-labs",
        "https://www.youtube.com/@example-labs"
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "customer support",
        "email": "support@example.com",
        "url": "https://example.com/contact"
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://example.com/#website",
      "url": "https://example.com/",
      "name": "Example Labs",
      "publisher": { "@id": "https://example.com/#organization" }
    }
  ]
}
```

**Person (author page or about page)**

```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://example.com/about/jane-doe#person",
  "name": "Jane Doe",
  "jobTitle": "Head of Analytics",
  "url": "https://example.com/about/jane-doe",
  "image": "https://example.com/authors/jane-doe.jpg",
  "description": "One sentence on her expertise and experience.",
  "worksFor": { "@id": "https://example.com/#organization" },
  "sameAs": ["https://www.linkedin.com/in/jane-doe"]
}
```

**Article / BlogPosting (article pages)**

```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "The exact visible headline",
  "description": "One-sentence summary of the article.",
  "datePublished": "2026-11-04",
  "dateModified": "2026-12-10",
  "author": {
    "@type": "Person",
    "@id": "https://example.com/about/jane-doe#person",
    "name": "Jane Doe",
    "url": "https://example.com/about/jane-doe"
  },
  "publisher": { "@id": "https://example.com/#organization" },
  "image": "https://example.com/images/featured.jpg",
  "mainEntityOfPage": "https://example.com/blog/article-slug"
}
```

**Product + Offer (product pages)**

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Exact product name",
  "description": "What the product is, in the page's words.",
  "image": ["https://example.com/products/item.jpg"],
  "brand": { "@type": "Brand", "name": "Example Labs" },
  "sku": "EX-1042",
  "offers": {
    "@type": "Offer",
    "url": "https://example.com/products/item",
    "priceCurrency": "USD",
    "price": "49.00",
    "availability": "https://schema.org/InStock"
  }
}
```

Use `aggregateRating` only if real reviews exist and the rules above allow it.

**QAPage (a page where users ask and the community answers) vs FAQPage**

```json
{
  "@context": "https://schema.org",
  "@type": "QAPage",
  "mainEntity": {
    "@type": "Question",
    "name": "The question as asked",
    "answerCount": 1,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "The accepted answer text.",
      "dateCreated": "2026-10-02",
      "author": { "@type": "Person", "name": "Answerer name" }
    }
  }
}
```

**BreadcrumbList** — one `ListItem` per step with `position`, `name`, and an
absolute `item` URL. Keep it aligned with the visible breadcrumb trail.

**Service** — `Service` with `name`, `description`, `provider` referencing the
organization `@id`, and `areaServed` / `serviceType` where true.

---

## Step 5 — Schema parity check (markup vs the visible page)

Markup that parses can still describe a different page than the one a visitor
sees. For every block on each in-scope page, compare the property values against
the visible page **field by field**, using the exact strings. This is a
findings list, not a score.

| Field | Compare against visible page |
|---|---|
| `name`, `legalName`, `alternateName` | the brand name and any variant in the page's own text / footer |
| `headline`, `description` | the visible headline and the visible summary |
| `author`, `founder`, `publisher` | the byline or about text, same spelling and role |
| `datePublished`, `dateModified` | the visible publish / updated dates (not a hidden timestamp only) |
| `price`, `priceCurrency`, `availability`, `sku` | the visible price, currency, stock state and product code |
| `address`, `telephone`, `openingHours` | the visible contact block / footer |
| `sameAs`, `url`, `logo` | links that resolve, point to the right profile or page, and match the page's identity |
| `aggregateRating`, `reviewCount` | a rating and count a visitor can see, under the review rules in Step 3 |
| `jobTitle`, `worksFor`, `alumniOf` (Person) | the visible bio |

Record each mismatch as a finding: page, block, property, value in JSON-LD vs
value on the page, and severity.

- **Critical or High** — the markup contradicts the page on a material fact
  (price, availability, rating, author, dates), or marks up content a visitor
  cannot see. A search engine may ignore or distrust the block; fix the markup
  or the page, whichever is wrong.
- **Medium** — the value is absent from the visible page (for example a
  description only in JSON-LD), or a `sameAs` URL resolves to a different
  profile.
- **Low** — wording differs without changing meaning (for example an
  abbreviation in JSON-LD and the full name on the page).

A property that is true and visible but phrased differently is not a failure;
flag it only when a reader could not find it on the page or the meaning
changes. If the conflict is between the page and `seo-geo.md`, report the
conflict — do not silently pick one.

---

## Output

Write `seo-geo-reports/YYYY-MM-DD-schema.md` (or include in the audit report):

```
## Schema inventory
| Page | Type(s) found | Format | Status | Issues |
|---|---|---|---|---|

## Validation results
- **<page> — <type>**: <issue> → <fix> (evidence: E_)

## Schema parity (JSON-LD vs visible page)
| Page | Block / type | Property | JSON-LD value | Visible page value | Verdict | Evidence |
|---|---|---|---|---|---|---|

## Deprecated or risky types
- …

## Missing opportunities
- **<page>** should carry <type> because … (facts needed: …)

## Ready JSON-LD
<validated blocks, verified facts only>

## TO CONFIRM (not included in the JSON-LD yet)
- <fact needed> for <property> on <page>
```

Update `seo-geo.md`: add schema actions to section 13, any newly confirmed
entity facts to section 4, findings to section 12.

**Official sources:**
- Search Gallery / supported types: `https://developers.google.com/search/docs/appearance/structured-data/search-gallery`
- Structured data general policies: `https://developers.google.com/search/docs/appearance/structured-data/sd-policies`
- FAQPage change: Google Search Central FAQ structured data page and the May 2026 Search updates
- Review snippet rules: `https://developers.google.com/search/docs/appearance/structured-data/review-snippet`
- Rich Results Test: `https://search.google.com/test/rich-results`
- Schema.org vocabulary: `https://schema.org/`

---

## Self-check before delivering

- [ ] Every generated value comes from `seo-geo.md` canonical facts or the visible page; unknown values are omitted and listed under TO CONFIRM.
- [ ] Output JSON parses (or was checked token by token) and contains no angle brackets, `example.com` (unless the brand is example.com) or placeholder words.
- [ ] Every `@id` reference points to a node defined in the graph or on the same page.
- [ ] No deprecated type is recommended as a rich-result win; FAQPage is described as no-rich-result.
- [ ] Review/rating markup conforms to the self-serving and authenticity rules.
- [ ] Parity was checked field by field against visible text; contradictions are rated, and no parity score is invented.
- [ ] Every finding names page, block, property, corrected value and evidence ID.
