# AI Optimization Ledger

**Be the answer. Keep the record.**

**Free, open-source AEO, GEO and SEO Agent Skill with persistent brand memory.** AI Optimization Ledger turns your brand's own documents into one living profile, `seo-geo.md`, so every audit, rewrite, schema fix, keyword map, question set and content brief starts from knowing who you are — and writes back what changed.

No scripts. No API keys. No subscriptions. Just Markdown, run by the agent you already use.

[Website](https://chethankumar443.github.io/ai-optimization-ledger/) · [Install](#install) · [Use](#use) · [Playbooks](#playbooks) · [FAQ](#faq) · [License](#license)

Author and owner: **Chethan Kumar Jagadish Ulavi** ([@Chethankumar443](https://github.com/Chethankumar443)). License: MIT. Version: 2.1.1 (last reviewed 2026-12-17).

## What is AI Optimization Ledger?

It is an installable [Agent Skill](https://agentskills.io/) for brand visibility in search and AI answers: SEO fundamentals plus **AEO** (Answer Engine Optimization) and **GEO** (Generative Engine Optimization). Drop your documents (site copy, brand notes, product pages, past audits) in a project folder, ask your agent to set up your brand profile, and the skill reads what is there, asks only for real gaps, and writes `seo-geo.md` at the project root. Every later task reads that file first, follows a matching playbook, uses the agent's own tools to check real pages, and updates the profile at the end.

Works with Claude Code, Codex, Cursor, OpenCode, Antigravity and other Agent Skills hosts.

| | |
|---|---|
| **What it is** | One Agent Skill (plain Markdown) for AEO + GEO + SEO, with a persistent brand profile |
| **Price** | Free. MIT license. No account, no API key, no subscription |
| **Requires** | An agent that can read/write files and fetch web pages |
| **Memory file** | `seo-geo.md` in your project root — visible and editable |
| **Version** | 2.1.1 (2026-12-17) |

## What it does

1. **Learns your brand once.** Onboarding reads your documents, fills real gaps with a few questions, and writes `seo-geo.md`: audience, positioning, canonical facts, voice, profiles, frozen buyer question set, keyword clusters, competitors, findings and history.
2. **Audits visibility honestly.** The visibility audit checks raw HTML, indexability, robots.txt, rendering, answer fit, evidence, entity markup and presence. Every finding and every score point cites an evidence ID; unmeasured dimensions are marked "not measured". A **blind-answer test** shows whether a page can answer buyer questions on its own.
3. **Fixes access, schema and content.** Parses robots.txt for search, answer and training crawlers separately; checks Search Console AI controls, rendering and server-log crawler hits; validates JSON-LD against the visible page field by field; rewrites content answer-first with a content-shape check; writes answer-first content briefs.
4. **Finds keywords and tracks questions.** A free-source keyword research playbook builds prioritized topic clusters without inventing search volume. A frozen question set with stable IDs and `k/n` repeats measures whether assistants name, cite or recommend the brand.
5. **Guards changes and tests them.** A migration/redesign guard checks baseline, redirects, parity and robots before and after launch. An experiment playbook pre-registers one change with test and control pages and reports "worked", "no detectable effect", "inconclusive" or "made it worse".
6. **Writes back.** Every run updates `seo-geo.md`: history, findings, actions, recheck dates. The next session starts smarter.

## Why it is different

- **One brand memory, always first.** `seo-geo.md` is read before any task and updated after it.
- **Evidence before findings.** Every finding and score point cites an evidence ID; Verified, Directional and Not measured are kept apart.
- **No fabricated platform scores.** No fake "ChatGPT: 68/100". Without a real measurement tool, presence is reported as a labelled web-search proxy with counts (`k/n`).
- **One readiness score.** The Answer Readiness Score is a readiness heuristic, never a predicted citation rate.
- **Dated, source-backed rules.** 2026 facts on crawlers, schema and Search Console cite operator documentation, with a refresh protocol and review date.
- **Zero dependencies.** Markdown only. No scripts, keys, vendor lock-in or telemetry.

## Install

### Option A: `npx skills` (recommended for every host)

Works with Claude Code, OpenCode, Codex, Cursor and other hosts that support the open `skills` CLI.

```bash
# install into the current project
npx skills add Chethankumar443/ai-optimization-ledger

# or install globally for all your projects
npx skills add Chethankumar443/ai-optimization-ledger --global
```

The CLI finds the skill at `skills/ai-optimization-ledger/SKILL.md`, copies it into the right folder for the host(s) you pick, and can update it later with `npx skills update`.

### Option B: Claude Code plugin marketplace

Use this if you work in Claude Code and want managed install and updates. The plugin is a thin wrapper around the same `skills/ai-optimization-ledger/` folder.

```bash
claude plugin marketplace add Chethankumar443/ai-optimization-ledger
claude plugin install ai-optimization-ledger@ai-optimization-ledger
```

You can also do it inside a session with `/plugin marketplace add Chethankumar443/ai-optimization-ledger`, then `/plugin install ai-optimization-ledger@ai-optimization-ledger`.

### Option C: copy the folder by hand

Copy `skills/ai-optimization-ledger/` into your agent's skills directory.

| Agent | Project folder | Global folder |
|---|---|---|
| Antigravity (IDE / App / CLI) | `.agents/skills/ai-optimization-ledger/` | `~/.gemini/config/skills/ai-optimization-ledger/` or `~/.agents/skills/ai-optimization-ledger/` |
| OpenCode | `.opencode/skills/ai-optimization-ledger/` (also reads `.agents/skills/`) | `~/.config/opencode/skills/ai-optimization-ledger/` or `~/.agents/skills/ai-optimization-ledger/` |
| Claude Code | `.claude/skills/ai-optimization-ledger/` | `~/.claude/skills/ai-optimization-ledger/` |
| Codex, Cursor, other Agent Skills hosts | `.agents/skills/ai-optimization-ledger/` | `~/.agents/skills/ai-optimization-ledger/` |

One copy in `.agents/skills/ai-optimization-ledger/` works for Antigravity, OpenCode, Codex and most tools that follow the open Agent Skills standard.

### Which should I use?

- **Any host, or more than one host:** `npx skills add` (Option A). It is the simplest, standard path.
- **Claude Code only:** either works. The plugin (Option B) adds versioned updates and `/plugin` management.
- **No Node.js installed, or a locked-down machine:** copy the folder (Option C).

## Use

Ask in plain language, or invoke the skill directly (in Claude Code as a plugin: `/ai-optimization-ledger`):

- "Set up my brand profile from the documents in this folder."
- "Audit example.com for AI search visibility."
- "Are ChatGPT and Perplexity allowed in my robots.txt?"
- "Validate the schema on my pricing page and fix it."
- "Rewrite this page so AI answers can quote it."
- "Write a content brief for 'best payroll software for restaurants'."
- "Find the keywords we should target and map them to pages."
- "Build the buyer questions we should track in AI assistants."
- "We are moving to a new domain next month. What must not break?"
- "Did that rewrite actually work? Set up a test."
- "Update seo-geo.md: we changed our pricing."
- "Refresh the GEO rules. Is this still current?"

## Playbooks

| Reference | Use it for | Output |
|---|---|---|
| `onboarding.md` | Build or rebuild `seo-geo.md` from brand documents | Brand profile from real sources, gaps listed as questions |
| `seo-geo-file.md` | The profile's schema and write-back rules | Updated profile sections and header |
| `visibility-audit.md` | Site or page audit | Answer Readiness Score, findings, blind-answer test, answer probe |
| `ai-access.md` | Crawlers, robots.txt, rendering, Search Console AI controls, server logs, llms.txt | Access findings, exact directives, verification steps |
| `structured-data.md` | JSON-LD validation, parity check, generation | Schema report with ready JSON-LD from verified facts only |
| `answer-content.md` | Content scoring, rewriting, shape check, draft cleanup | Scorecard and before/after passages |
| `answer-brief.md` | New page or improve existing | Answer-first content brief |
| `keyword-research.md` | Ranking keywords and topic clusters from free sources | Prioritized keyword map (0–125 heuristic), no invented volume |
| `question-set.md` | AI-visibility tracking | Frozen question table with stable IDs, CSV, how to run |
| `change-guard.md` | Migration, redesign or replatform | No-JS baseline, redirect/parity/robots checks, launch blockers |
| `experiments-and-attribution.md` | Test a change; attribute results | Pre-registered experiment readout, attribution ladder |
| `policy-refresh.md` | Keep GEO rules current | Dated volatile-facts table, source watchlist, refresh report |
| `worked-example.md` | See the shape of a finished audit | Format reference only |

## FAQ

### Is AI Optimization Ledger free?

Yes. It is free and open source under the MIT license. There is no paid tier, no account and no API key. Your agent's own model and web-search usage is billed by whoever provides your agent.

### What is the difference between SEO, AEO and GEO?

SEO (Search Engine Optimization) is about being found and ranked in classic search results. AEO (Answer Engine Optimization) is about being the direct answer to a question — in featured snippets, local results and AI assistants. GEO (Generative Engine Optimization) is about being included, cited and recommended in AI-generated answers such as Google AI Overviews, AI Mode, ChatGPT, Perplexity, Claude and Copilot. They share most of their foundation, so this skill treats them as one discipline.

### Which AI agents does it work with?

Any host that follows the open Agent Skills format, including Claude Code, Codex, Cursor, OpenCode and Antigravity. It is plain Markdown with no runtime dependency.

### Does it need API keys or paid SEO tools?

No. The core workflow uses only the host agent's tools: reading and writing files, fetching pages, web search and running code. If your host already has Search Console access, a browser tool or paid keyword data, the skill may use it as a sharper evidence source and says so.

### Can it guarantee AI citations or rankings?

No, and it will not pretend to. It fixes what is controllable (crawler access, clear answer structure, evidence, entity consistency, tracking) and says plainly what is not (what any model answers). It refuses cloaking, hidden text, fake reviews and prompt injection aimed at models.

### How does it measure AI visibility?

It builds a frozen set of buyer questions with stable IDs and intent types (vendor selection, comparison, specific need, educational, plus separate brand-validation questions), runs them on each engine at least three times per check date, and logs counts (`k/n`) for three separate things: named, own domain cited, recommended. Without a real assistant tool it uses a labelled web-search proxy and never fabricates a platform score.

### Does adding llms.txt help AI search visibility?

Google's documentation says Google Search ignores `llms.txt` and similar AI text files: they neither help nor hurt Google visibility. No major AI search system has confirmed using it. The skill reports `llms.txt` as optional and never scores it; it can generate a short valid one if you want the optionality for non-Google tools.

### How is it different from paid AI-visibility trackers or other GEO skills?

Trackers show a dashboard of mentions; they tell you the score, not what to change. AI Optimization Ledger keeps a persistent brand file, explains the evidence behind each finding, gives exact fixes, and measures changes honestly. If you use a tracker, its export can be added as a data source.

### What is seo-geo.md?

A plain Markdown file at your project root that acts as the brand's memory: brand snapshot, audience, positioning, canonical facts, voice, profiles, frozen buyer question set, keyword clusters, competitors, access policy, visibility history, probe log, findings, actions, open questions, recheck schedule and experiments log. You can open and edit it at any time.

## What's in the repo

```
.
├── skills/ai-optimization-ledger/
│   ├── SKILL.md                      hub: rules, routing, workflow
│   ├── references/
│   │   ├── onboarding.md             build seo-geo.md from brand documents
│   │   ├── seo-geo-file.md           the profile's schema and update rules
│   │   ├── visibility-audit.md       audit playbook + Answer Readiness Score + probe
│   │   ├── ai-access.md              crawlers, robots.txt, rendering, logs, llms.txt
│   │   ├── answer-content.md         content scoring, shape check, rewriting
│   │   ├── structured-data.md        JSON-LD validation, parity check, generation
│   │   ├── answer-brief.md           answer-first content brief
│   │   ├── keyword-research.md       free-source keyword map and clusters
│   │   ├── question-set.md           frozen buyer question set with stable IDs
│   │   ├── change-guard.md           migration / redesign / relaunch guard
│   │   ├── experiments-and-attribution.md  pre-registered tests + attribution ladder
│   │   ├── policy-refresh.md         primary-source watchlist and refresh protocol
│   │   └── worked-example.md         a finished audit, for format only
│   └── assets/
│       └── seo-geo.template.md       starter template for seo-geo.md
├── docs/                             GitHub Pages overview site (static HTML)
├── .claude-plugin/                   Claude Code plugin + marketplace manifests
├── .agents/plugins/                  local plugin listing for compatible hosts
├── brand/                            brand foundations (voice, story, positioning)
├── LICENSE                           MIT (c) 2026 Chethan Kumar Jagadish Ulavi
└── README.md
```

`Brand-building-skills/` is reference material used while writing the brand foundations. It is not part of the skill and is excluded from this repository.

## Method notes

Every word in this skill is written clean-room for AI Optimization Ledger. Where a method adapts a publicly documented approach, the reference file says so: the question-set and experiment structure adapts the publicly documented AI Visibility Census approach (CC BY 4.0), rewritten in this skill's own words. Facts about crawlers, schema and Search Console are cited to the operator's own documentation with a review date; third-party study figures are never baked in.

## Honest limits

- It is a skill: instructions the agent follows, not enforced software.
- It reports what it actually checked. Proxies are labelled as proxies, and anything unmeasurable is listed under "Not measured".
- It does not execute JavaScript or collect AI answers by itself; it says what was checked and from which source.
- It does not estimate how often buyers ask an AI a question; no assistant publishes that volume. Keyword priority uses a published heuristic, not invented search volume.
- It cannot force any AI system to recommend you, and it will not pretend to.
- It refuses manipulation: cloaking, hidden text, fake reviews, prompt injection aimed at models.

## License

MIT. See [LICENSE](LICENSE). (c) 2026 Chethan Kumar Jagadish Ulavi.
