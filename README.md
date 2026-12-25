<p align="center">
  <img src="assets/readme-header.svg" alt="Sage — Brand Sage Skill (Search, Answer, Generate, Engine)" width="100%" />
</p>

<p align="center">
  <strong>Get your product found, trusted, and ranked.</strong><br>
  A free, MIT-licensed Agent Skill for SEO, AEO, GEO, AIO, and SXO backed by one living brand profile (<code>seo-geo.md</code>).
</p>

<p align="center">
  <a href="https://brand-sage-skills.chethankumar-ulavi-00075.workers.dev/"><img alt="Live Website" src="https://img.shields.io/badge/Website-Sage-123b2c?style=flat-square"></a>
  <a href="https://github.com/Chethankumar443/Brand-Sage-Skills/releases"><img alt="Version" src="https://img.shields.io/badge/Version-2.3.0-1d5942?style=flat-square"></a>
  <a href="https://skills.sh/chethankumar443/brand-sage-skills"><img alt="skills.sh" src="https://skills.sh/b/chethankumar443/brand-sage-skills"></a>
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-123b2c?style=flat-square"></a>
  <img alt="Runtime: Plain Markdown" src="https://img.shields.io/badge/Runtime-Plain%20Markdown-1a1917?style=flat-square">
  <img alt="API Keys: None" src="https://img.shields.io/badge/API%20Keys-None-1a1917?style=flat-square">
</p>

<p align="center">
  <a href="https://brand-sage-skills.chethankumar-ulavi-00075.workers.dev/">Website</a> ·
  <a href="https://brand-sage-skills.chethankumar-ulavi-00075.workers.dev/install/">Install Guide</a> ·
  <a href="https://brand-sage-skills.chethankumar-ulavi-00075.workers.dev/playbooks/">13 Playbooks</a> ·
  <a href="#use">Use</a> ·
  <a href="https://brand-sage-skills.chethankumar-ulavi-00075.workers.dev/install/#update">Update &amp; Uninstall</a> ·
  <a href="#faq">FAQ</a>
</p>

<p align="center">
  <strong>Install with one command</strong><br>
  <code>npx skills add Chethankumar443/Brand-Sage-Skills</code><br>
  <sub>Add <code>--global</code> to install for every project. Listed on <a href="https://skills.sh/chethankumar443/brand-sage-skills">skills.sh</a>.</sub>
</p>

<p align="center">
Author: **Chethan Kumar Jagadish Ulavi** ([@Chethankumar443](https://github.com/Chethankumar443)) · Repository: **https://github.com/Chethankumar443/Brand-Sage-Skills** · License: **MIT** · Version: **2.3.0**
</p>

<p align="center">
> **Repository URL:** Every install, plugin, and marketplace command uses `https://github.com/Chethankumar443/Brand-Sage-Skills`, not the profile URL.
</p>
---

## Quick Start

Sage is a plain-Markdown [Agent Skill](https://agentskills.io/). You drop your brand documents into a project folder, ask your AI agent to set up your profile, and Sage maintains `seo-geo.md` as your single source of truth. Every audit, rewrite, schema check, and experiment reads that file first and writes back what changed.

### 1. Drop your existing brand docs in the folder

| What to include | Examples | Used for |
|---|---|---|
| Site copy | Home, about, pricing, product pages | One-liner, offers, audience, key pages |
| Brand & strategy docs | Brand book, positioning memo, pitch deck | Positioning, tone, claims to avoid |
| Founder & company notes | About drafts, timelines, transcripts | Canonical facts (names, year, HQ) |
| Customer language | Reviews, FAQs, sales notes | Real buyer questions |
| Machine files | `robots.txt`, `sitemap.xml`, schema exports | Current crawler access & structured data |

If you have no written docs yet, Sage runs a short interview or reads from a live URL.

### 2. Ask your agent to build `seo-geo.md`

```text
Set up my brand profile from the documents in this folder.
```

You can also invoke `/sage` directly (or `/sage:sage` with the Claude Code plugin).

### 3. Answer only real gaps

Sage reads your files first, then asks at most six short questions in one batch for anything missing. Reply `skip` to any item to mark it `TO CONFIRM`—Sage never invents facts.

### 4. Run audits and fixes

```text
Audit example.com for SEO, AEO, GEO, AIO and SXO. Which link is weakest?
```

Sage fetches live pages using your agent's own tools, labels every observation (**Verified**, **Directional**, or **Not measured**), cites an evidence ID for every finding, saves a report under `seo-geo-reports/YYYY-MM-DD-<task>.md`, and updates `seo-geo.md`.

---

## What **S · A · G · E** Means

**Sage** stands for **Search, Answer, GEO Engine**—one skill covering five connected disciplines:

| Discipline | Full Name | What It Does | Signal |
|---|---|---|---|
| **SEO** | Search Engine Optimization | Gets your pages indexed and ranked in classic search | Organic rankings on Google and Bing |
| **AEO** | Answer Engine Optimization | Shapes direct answers for answer boxes and voice assistants | Featured snippets & People Also Ask |
| **GEO** | Generative Engine Optimization | Earns citations in ChatGPT, Perplexity, Gemini, Copilot, Claude, and AI Overviews | Brand mentions & domain citations (`k/n`) |
| **AIO** | AI Optimization | Keeps entity facts, schema, and profiles consistent across the web | Accurate, non-contradictory brand facts |
| **SXO** | Search Experience Optimization | Turns search clicks into signups, enquiries, and customers | Clear UX, fast loads, conversion lift |

Full mapping: [`skills/sage/references/five-disciplines.md`](skills/sage/references/five-disciplines.md).

---

## Install

Full guide: **[brand-sage-skills.chethankumar-ulavi-00075.workers.dev/install/](https://brand-sage-skills.chethankumar-ulavi-00075.workers.dev/install/)**

| Route | Best for | Requirement |
|---|---|---|
| **A. `npx skills`** | Any Agent Skills host (Antigravity, OpenCode, Codex, Cursor, Claude Code) | Node.js 22.20+ |
| **B. Claude Code plugin** | Managed plugin installs & updates in Claude Code | Claude Code |
| **C. Manual copy** | Offline or locked-down environments | Git or ZIP download |

### Route A: `npx skills`

```bash
# Install in the current project
npx skills add Chethankumar443/Brand-Sage-Skills

# Or install globally across projects
npx skills add Chethankumar443/Brand-Sage-Skills --global

# Or target specific agents non-interactively
npx skills add Chethankumar443/Brand-Sage-Skills --agent claude-code opencode --yes
```

### Route B: Claude Code plugin

```bash
claude plugin marketplace add Chethankumar443/Brand-Sage-Skills
claude plugin install sage@sage
```

### Route C: Manual copy

```bash
git clone https://github.com/Chethankumar443/Brand-Sage-Skills.git
mkdir -p .agents/skills && cp -R Brand-Sage-Skills/skills/sage .agents/skills/
```

<details>
<summary>Where each host looks for skills</summary>

| Host | Project Path | Global Path |
|---|---|---|
| Antigravity | `.agents/skills/sage/` | `~/.gemini/config/skills/sage/` or `~/.agents/skills/sage/` |
| OpenCode | `.opencode/skills/sage/` (also reads `.agents/skills/`) | `~/.config/opencode/skills/sage/` or `~/.agents/skills/sage/` |
| Claude Code | `.claude/skills/sage/` | `~/.claude/skills/sage/` |
| Codex, Cursor & others | `.agents/skills/sage/` | `~/.agents/skills/sage/` |

</details>

---

## Use

Ask in plain language—Sage reads `seo-geo.md` first and writes back last:

| Goal | Example Prompt |
|---|---|
| Build brand memory | `Set up my brand profile from the documents in this folder.` |
| Full visibility audit | `Audit example.com for AI search visibility.` |
| Check AI crawler access | `Are ChatGPT and Perplexity allowed in my robots.txt?` |
| Fix structured data | `Validate the schema on my pricing page and fix it.` |
| Rewrite for AI citations | `Rewrite this page so AI answers can quote it.` |
| Keyword & question sets | `Find the keywords we should target and map them to pages.` |
| Migration safety check | `We are moving to a new domain next month. What must not break?` |
| Update brand facts | `Update seo-geo.md: we changed our pricing.` |

---

## The 13 Playbooks

Browse interactively at **[brand-sage-skills.chethankumar-ulavi-00075.workers.dev/playbooks/](https://brand-sage-skills.chethankumar-ulavi-00075.workers.dev/playbooks/)**:

1. `onboarding.md` — Brand onboarding
2. `seo-geo-file.md` — Living profile rules & write-back
3. `visibility-audit.md` — Answer Readiness Score & evidence ledger
4. `ai-access.md` — Robots, rendering, Search Console AI controls
5. `structured-data.md` — JSON-LD inventory & parity check
6. `answer-content.md` — Quotable, answer-first content rewrites
7. `answer-brief.md` — Answer-first page briefs
8. `keyword-research.md` — Topic clusters (0–125 heuristic)
9. `question-set.md` — Frozen buyer question tracking (`k/n`)
10. `change-guard.md` — Domain & template migration guardrails
11. `experiments-and-attribution.md` — Pre-registered tests & attribution
12. `policy-refresh.md` — Dated platform rules across all five disciplines
13. `worked-example.md` — Complete audit format reference

---

## Repository Layout

```text
Brand-Sage-Skills/
├── skills/sage/                     Installable plain-Markdown skill
│   ├── SKILL.md                     Rules, routing, evidence ledger, quality gate
│   ├── references/                  13 playbooks + five-disciplines.md
│   └── assets/seo-geo.template.md   Starter brand profile template
├── .claude-plugin/                  Claude Code plugin & marketplace manifests
├── .agents/plugins/                 Local plugin listing
├── site/                            Astro + React website source
├── docs/                            Built static site (Cloudflare Workers; mirrored on GitHub Pages)
├── assets/                          README SVG header & brand assets
├── brand/                           Brand foundations (voice, story, positioning)
└── LICENSE                          MIT License
```

---

## FAQ

**Is Sage free?**
Yes—100% free under the MIT license with no accounts, subscriptions, or API keys.

**Does it guarantee rankings or AI citations?**
No. It fixes what you control (crawler access, clarity, structured data, entity consistency, page experience) and reports honestly what could not be measured.

**What is `seo-geo.md`?**
A plain-Markdown file in your project root holding your brand's canonical facts, positioning, buyer questions, findings, actions, and recheck schedule.

---

## License

MIT © 2026 Chethan Kumar Jagadish Ulavi. See [LICENSE](LICENSE).
