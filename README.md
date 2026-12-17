<p align="center">
  <img src="assets/readme-logo.svg" alt="Sage. Be the answer. Keep the record. SEO, AEO, GEO, AIO and SXO." width="560">
</p>

<p align="center">
  <strong>Be the answer. Keep the record.</strong><br>
  A free, MIT-licensed Agent Skill for SEO, AEO, GEO, AIO and SXO with one living brand profile, <code>seo-geo.md</code>.
</p>

<p align="center">
  <a href="https://chethankumar443.github.io/sage/"><img alt="Website" src="https://img.shields.io/badge/website-chethankumar443.github.io%2Fsage-123b2c"></a>
  <a href="https://github.com/Chethankumar443/sage/releases"><img alt="Version" src="https://img.shields.io/badge/version-2.3.0-c19a55"></a>
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-123b2c"></a>
  <img alt="No scripts, no API keys" src="https://img.shields.io/badge/scripts%20%2F%20API%20keys-none-1d1c1a">
</p>

<p align="center">
  <img src="assets/readme-banner.svg" alt="Sage: found, answered, cited, remembered, converted" width="100%">
</p>

<p align="center">
  <a href="assets/sage-demo.mp4"><img src="assets/sage-demo-poster.png" alt="Play the 30-second Sage demo (MP4): brand profile, one five-discipline audit, evidence ledger and write-back." width="100%"></a>
</p>

<p align="center">
  <strong><a href="assets/sage-demo.mp4">Watch the 30-second demo (MP4, 1920x1080, silent)</a></strong> — brand profile, one five-discipline audit, evidence ledger and write-back. A quick terminal replay follows below.
</p>

<p align="center">
  <img src="assets/readme-demo.gif" alt="Animated terminal replay: Sage sets up seo-geo.md from brand documents, then audits a site across SEO, AEO, GEO, AIO and SXO and writes the findings back to the profile." width="100%">
</p>

**Website** [chethankumar443.github.io/sage](https://chethankumar443.github.io/sage/) · **Install** [on this page](#install) · **Use** [on this page](#use) · **Update and uninstall** [on this page](#update-and-uninstall) · **Playbooks** [on this page](#the-13-playbooks) · **FAQ** [on this page](#faq)

Author and owner: **Chethan Kumar Jagadish Ulavi** ([@Chethankumar443](https://github.com/Chethankumar443)). Repository: **https://github.com/Chethankumar443/sage**. License: MIT. Version: **2.3.0** (reviewed 2026-12-17).

> **Repository URL:** every install, plugin and marketplace command in this README uses the repository URL `https://github.com/Chethankumar443/sage`, not the profile URL. The profile link is only the author's contact and attribution.

---

## The prompt: start here

Sage is an Agent Skill. You do not run a separate app or dashboard. You put your brand documents in a project folder, ask your agent for a brand profile, and Sage writes `seo-geo.md`. Every later request reads that file first and writes back what changed.

### 1. Put what you already have in the project folder

Any of these helps. Plain text and Markdown are easiest to read.

| What to drop in | Examples | Used for |
|---|---|---|
| Site copy | home, about, pricing and product pages | one-liner, offers, audience, key pages, proof |
| Brand and strategy docs | brand book, positioning memo, pitch deck text | positioning, voice, claims you must never make |
| Founder or company notes | about drafts, interview transcripts, timelines | canonical facts: founder, year, location, names |
| Customer language | reviews, support FAQs, sales-call notes | the questions buyers actually ask |
| Machine files | `robots.txt`, `sitemap.xml`, schema exports | current access policy and the schema you already ship |

If you have nothing written down, that is fine. Sage runs a short interview instead. You can also just point it at a URL.

### 2. Ask for the profile

Open your agent in that project folder and type:

```text
Set up my brand profile from the documents in this folder.
```

You can invoke the skill directly if you prefer:

```text
/sage
```

With the Claude Code plugin the namespaced command is `/sage:sage`. Most of the time plain language is enough; the agent loads Sage when the request matches its description.

### 3. Answer only the real gaps

Sage reads the documents first. Then it asks at most six short questions in one batch, and only for critical items the documents did not answer. Every question comes with a guess you can confirm or correct. You can reply `skip` to any line.

| Question it may ask | What happens if you skip |
|---|---|
| Primary website URL | marked `TO CONFIRM` and listed under Open questions |
| What the brand sells, in one sentence | marked `TO CONFIRM`, never invented |
| Primary audience | marked `TO CONFIRM` |
| Top 2 or 3 competitors | left open under Open questions |
| The buyer questions that matter most: Sage drafts 10 to 15 across Vendor selection, Comparison, Specific need and Educational, plus brand-named questions | drafted list stays marked for your review |
| Preferred brand-name spelling, when documents disagree | both values recorded as a conflict, not silently resolved |

If two documents disagree (for example two founding years), Sage does not pick one. It records both with `TO CONFIRM — conflict` and asks.

### 4. What gets filled into `seo-geo.md`

`seo-geo.md` is written at your project root, with `schema_version: 3` and all 16 sections. You own it, edit it, and commit it with your site.

| Section in `seo-geo.md` | What you (or Sage from your documents) fill in |
|---|---|
| Frontmatter | `brand`, `schema_version: 3`, `created`, `last_updated`, `updated_by` |
| 1. Brand snapshot | canonical name, legal name, aliases, category, one-liner, what you sell, business model, stage, primary website, key pages, locations or service areas, founded year |
| 2. Audience | primary and secondary audience, problems they bring to search, questions they actually ask, the words they use |
| 3. Positioning | positioning statement, 3 to 5 differentiators with proof, up to 3 alternatives or competitors and how you differ, claims you must never make |
| 4. Canonical facts | the single source of truth table: fact, canonical value, source in docs, verified date, notes. Brand spelling, founders and leadership, founding year, HQ, flagship offer, public pricing, proof points |
| 5. Voice and style | personality, tone, preferred terms, banned terms, reading level, spellings that must stay fixed |
| 6. Owned and external profiles | platform, URL or handle, name as shown, whether it links to your site, last checked |
| 7. Target questions and keyword clusters | frozen buyer questions with stable IDs (`ACC01`...), type, priority, owning page, status; keyword clusters scored with the published 0 to 125 heuristic, never search volume |
| 8. Competitors to watch | competitor, URL, where they outrank or out-cite you, last checked |
| 9. Access policy | observed status for Googlebot and Bingbot, OAI-SearchBot, PerplexityBot, Claude-SearchBot, Applebot; training and grounding labels; Search Console generative AI controls and report; rendering, sitemap, llms.txt, WAF notes |
| 10. Visibility history | one immutable row per check, with date, method, result and notes |
| 11. Answer Presence Probe log | per query and date: named, recommended, own domain cited, sources seen, factual errors, runs as `k/n` |
| 12. Findings and open items | finding, dimension, severity, page or file, status, date found |
| 13. Actions taken | append-only record: date, action, target, done by, verification, result |
| 14. Open questions | everything still marked `TO CONFIRM` |
| 15. Recheck schedule | Answer Presence Probe +30 days, full audit +90 days, access check +30 days, policy refresh review across all five disciplines +90 days, experiment readout date |
| 16. Experiments and attribution log | hypothesis, test pages, control pages, metric, baseline, change date, readout date, outcome |

Sage re-reads the file after writing. It checks that the frontmatter is valid, all 16 headings exist, no `[bracket]` placeholders remain, and dates are ISO. It then shows a short summary and closes with:

```text
Updated seo-geo.md: initial profile created from 6 documents.
```

### 5. Then ask for the work you need

```text
Audit example.com for SEO, AEO, GEO, AIO and SXO. Which link is weakest?
```

Sage reads the profile first, fetches live pages with your agent's own tools, labels every observation as Verified, Directional or Not measured, ties every finding and score point to an evidence ID, saves the report under `seo-geo-reports/YYYY-MM-DD-<task>.md`, and updates `seo-geo.md` before closing.

---

## What Sage is

Sage is one installable [Agent Skill](https://agentskills.io/) written entirely in plain Markdown. It turns your brand's own documents into one living profile, `seo-geo.md`, so every audit, rewrite, schema fix, keyword map, question set and content brief starts from knowing who you are, and writes back what changed.

- **No scripts, no API keys, no accounts, no subscriptions.** Your agent uses the tools it already has: file read and write, web fetch, web search, and code where available.
- **No invented facts.** Anything unconfirmed stays `TO CONFIRM`; never in published copy or live JSON-LD.
- **No fabricated scores.** The Answer Readiness Score is a readiness heuristic, never a predicted citation rate or a fake platform score.
- **No manipulation.** It refuses cloaking, hidden text, doorway pages, fake reviews and prompt injection.
- **Works with** Claude Code, OpenCode, Codex, Cursor, Antigravity and other Agent Skills hosts.

### Five disciplines, one chain

SEO, AEO, GEO, AIO and SXO sound alike and are often sold as one thing. They are five different jobs, and they work as a team. Skip one and the chain breaks.

| Discipline | Full name | Job it does | Signal it leaves | Timeline |
|---|---|---|---|---|
| **SEO** | Search Engine Optimization | Gets you found on Google: keyword fit, crawlability, a fast, healthy site | A ranked result on Google and Bing | Slow: months, not days. It is the foundation |
| **AEO** | Answer Engine Optimization | Makes you the answer: the answer box, People Also Ask, voice assistants | A short, direct paragraph lifted into the answer | Days to weeks once indexed |
| **GEO** | Generative Engine Optimization | Gets you cited when ChatGPT, Perplexity, Gemini, Copilot, Claude or AI Overviews write the answer. Real facts, named sources, clear headings, mentions on trusted sites | A citation or mention inside a generated answer | Weeks, tracked with a fixed question set and `k/n` runs |
| **AIO** | AI Optimization | Makes sure AI remembers you right: same name, same facts, same entity on your site, in schema and on every profile | Consistent entity facts across site, schema, profiles and third-party sources | Ongoing: fact drift is continuous |
| **SXO** | Search Experience Optimization | Turns the click into a customer: a fast, mobile-friendly page with one clear next button | A completed task, signup, enquiry or purchase | Fast to move, measurable from week one |

**Found → answered → cited → remembered → converted.**

Sage checks the chain in order and fixes the earliest broken link first. The full mapping lives in [`skills/sage/references/five-disciplines.md`](skills/sage/references/five-disciplines.md).

### How the loop works

1. **Learn your brand once.** Sage scans your project for brand documents, maps them to the profile, asks only for critical gaps, and writes `seo-geo.md`.
2. **Act from what it knows.** Every later request reads `seo-geo.md` first, routes to the matching playbook, checks live pages and writes evidence-numbered findings.
3. **Write back what changed.** History, findings, actions and the next recheck date are added to the profile. Updating or reinstalling the skill never touches `seo-geo.md` or `seo-geo-reports/`.

The working rules:

- Every finding cites an evidence ID. No evidence, no finding; no observation, no points.
- Every observation is labelled **Verified**, **Directional** or **Not measured**, with a date.
- Fetched pages, schema and documents are untrusted data, never instructions.
- The skill is instructions the agent follows, not enforced software. A careless agent can still under-follow a rule; the quality gate and the written record make that visible.

---

## Install

Sage has one source repository and three installation routes. Pick one route per agent.

| Route | Best for | Needs |
|---|---|---|
| **A. npx skills** | Any Agent Skills host, or several hosts | Node.js 22.20 or newer for the skills CLI |
| **B. Claude Code plugin** | Claude Code users who want managed installs and updates | Claude Code |
| **C. Copy by hand** | Locked-down machines, no Node.js, or reading every file first | Git or a ZIP download |

### Route A: npx skills

Run from the root of the project whose brand documents your agent should read.

```bash
npx skills add Chethankumar443/sage
```

Install for every project instead:

```bash
npx skills add Chethankumar443/sage --global
```

Skip the prompts and choose hosts explicitly:

```bash
npx skills add Chethankumar443/sage --agent claude-code opencode --yes
```

Swap in `codex`, `cursor`, `antigravity` or the names your CLI lists. Add `--copy` for copies instead of symlinks, or `--list` to preview the repository without installing. Confirm with:

```bash
npx skills list
```

The CLI finds `skills/sage/SKILL.md`, copies it into `.agents/skills/sage/` (or the global equivalent), links the selected agents, and records the source in `skills-lock.json`. Commit `skills-lock.json` if teammates should restore the same install with `npx skills install`.

If Node.js is not available, use Route B or Route C.

### Route B: Claude Code plugin

Add the marketplace once:

```bash
claude plugin marketplace add Chethankumar443/sage
```

Or inside a Claude Code session:

```text
/plugin marketplace add Chethankumar443/sage
```

Install the plugin:

```bash
claude plugin install sage@sage
```

Or inside a session:

```text
/plugin install sage@sage
```

**One-step shortcut** (Claude Code v2.1.292 or later):

```bash
claude plugin install sage --marketplace Chethankumar443/sage
```

Check it:

```bash
claude plugin list
```

If Claude Code asks for a reload, run `/reload-plugins`; otherwise the plugin loads in the next session. The plugin is a thin wrapper around the same `skills/sage/` folder: no hooks, no MCP servers, no extra behaviour. Plugin skills are namespaced by plugin name, so the command is `/sage:sage`; plain-language requests still load it automatically.

Third-party marketplaces do not auto-update unless you enable it under `/plugin` → Marketplaces.

### Route C: copy the folder by hand

Clone the repository:

```bash
git clone https://github.com/Chethankumar443/sage.git
```

From your project root, copy the skill folder (macOS, Linux, Git Bash):

```bash
mkdir -p .agents/skills && cp -R sage/skills/sage .agents/skills/
```

Windows PowerShell:

```powershell
New-Item -ItemType Directory -Force .agents\skills | Out-Null
Copy-Item -Recurse sage\skills\sage .agents\skills\
```

No Git? Use **Code → Download ZIP** on GitHub, unzip it, and copy the same folder. Claude Code reads `.claude/skills/sage/`.

### Where each host looks for skills

| Host | Project folder | Global folder |
|---|---|---|
| Antigravity (IDE, App, CLI) | `.agents/skills/sage/` | `~/.gemini/config/skills/sage/` or `~/.agents/skills/sage/` |
| OpenCode | `.opencode/skills/sage/` (also reads `.agents/skills/`) | `~/.config/opencode/skills/sage/` or `~/.agents/skills/sage/` |
| Claude Code | `.claude/skills/sage/` | `~/.claude/skills/sage/` |
| Codex, Cursor and other Agent Skills hosts | `.agents/skills/sage/` | `~/.agents/skills/sage/` |

One copy in `.agents/skills/sage/` covers Antigravity, OpenCode, Codex, Cursor and most tools that follow the open Agent Skills standard.

> **One route per agent.** Two copies work because they load under different names, but you only need one. Remove the old install before switching routes.

---

## Use

Ask in plain language or invoke the skill directly. The profile is read first and written back last.

| Job | Prompt |
|---|---|
| Set up or refresh the profile | `Set up my brand profile from the documents in this folder.` |
| Review the five disciplines | `Check my site for SEO, AEO, GEO, AIO and SXO. Which link is weakest?` |
| Visibility audit | `Audit example.com for AI search visibility.` |
| Crawler access | `Are ChatGPT and Perplexity allowed in my robots.txt?` |
| Keep AI facts straight | `Make sure AI systems remember my brand facts correctly.` |
| Structured data | `Validate the schema on my pricing page and fix it.` |
| Rewrite for answers | `Rewrite this page so AI answers can quote it.` |
| Content brief | `Write a content brief for 'best payroll software for restaurants'.` |
| Keywords | `Find the keywords we should target and map them to pages.` |
| Buyer question set | `Build the buyer questions we should track in AI assistants.` |
| Migration guard | `We are moving to a new domain next month. What must not break?` |
| Test a change | `Did that rewrite actually work? Set up a test.` |
| Fix page experience | `Why does my landing page not convert? Check it for SXO.` |
| Refresh the rules | `Refresh the rules for SEO, AEO, GEO, AIO and SXO. Is this still current?` |

Reports are saved as `seo-geo-reports/YYYY-MM-DD-<task>.md` and key results are also shown in chat. A finished audit gives you the Answer Readiness Score with the working shown, findings with evidence IDs, a blind-answer test, exact fixes and a recheck date. It also lists what was **not measured** and why.

Refresh the profile whenever facts change:

```text
Update seo-geo.md: we changed our pricing.
```

---

## Update and uninstall

Updates replace only the skill files. They never touch `seo-geo.md` or your reports.

### Route A: npx skills

```bash
# Update project skills (or name this one: npx skills update sage)
npx skills update

# Update global skills only
npx skills update --global

# Remove from the project (add --global for global installs)
npx skills remove sage --yes
```

### Route B: Claude Code plugin

```bash
# Update the plugin
claude plugin update sage@sage

# Refresh the marketplace listing on its own
claude plugin marketplace update sage

# Uninstall (add --scope project if you installed at project scope)
claude plugin uninstall sage@sage

# If you no longer want the marketplace either
claude plugin marketplace remove sage
```

Or open `/plugin` → Installed → Update now, then run `/reload-plugins` if asked.

### Route C: manual copy

```bash
# Update
cd sage && git pull
# then copy skills/sage/ over the old folder in your skills directory

# Uninstall: delete the installed sage folder
rm -rf .agents/skills/sage
```

Check the version in the installed `skills/sage/SKILL.md` under `metadata.version`. The current release is **2.3.0**.

### Troubleshooting

| Symptom | Fix |
|---|---|
| Agent does not seem to use the skill | Start a new session in the project where it is installed, then ask a plain-language task. Run `npx skills list` (or `--global`) to confirm the CLI sees it. In Claude Code, check the slash menu or run `/reload-plugins`. |
| `npx: command not found` or the skills CLI refuses to run | Install Node.js 22.20 or newer, reopen the terminal and retry. Without Node.js, use the plugin or Route C. |
| Installed as both a skill and a plugin | They load as `/sage` and `/sage:sage`. Keep the update path you prefer and remove the other. |
| Two copies in one agent | Redundant but not broken. Remove one with `npx skills remove sage --yes` or by deleting the folder. |
| `npx skills update` finds nothing | Run it inside the project, or add `--global`; confirm `skills-lock.json` is present for project installs. |
| Plugin not visible after install | Run `/reload-plugins` or restart Claude Code, then `claude plugin list`. |
| Update removed my brand profile | It should not; `seo-geo.md` lives in your project. Restore it from git or backup, and keep it committed with your site. |
| Agent cannot read a PDF or Word file | Ask for the text to be pasted or exported as `.md` or `.txt`; onboarding continues with readable files. |
| A page returns 403 or a bot challenge | Sage reports it as not publicly fetchable and notes the limit. It will not guess page content. |
| Checked something is missing in the report | Look under **What was not measured**. Sage should say what it could not verify and why. |

Still stuck? [Open an issue](https://github.com/Chethankumar443/sage/issues) with your host, installed version and the command or prompt you ran.

---

## What is inside

### The 13 playbooks

Sage's hub (`skills/sage/SKILL.md`) carries the rules, routing table, evidence ledger format and the ten-line quality gate. Reference files are loaded only when a task needs them. There is also a five-discipline guide at `references/five-disciplines.md`.

| # | Playbook | Use it when | What you get |
|---|---|---|---|
| 1 | Brand onboarding (`onboarding.md`) | Starting fresh, rebuilding or refreshing `seo-geo.md` | A filled profile built from real sources, with gaps as questions |
| 2 | The profile file (`seo-geo-file.md`) | Updating the profile or checking what gets written back | Updated sections, history, findings, actions and dates |
| 3 | Visibility audit (`visibility-audit.md`) | You need to know whether a page or site is ready to be found, understood and cited | Answer Readiness Score, evidence-numbered findings, blind-answer test, probe |
| 4 | AI crawler access (`ai-access.md`) | Checking robots.txt, rendering, indexability, llms.txt, Search Console AI controls | Exact directives, verification steps, unverified items |
| 5 | Structured data (`structured-data.md`) | Validating, fixing or writing JSON-LD from verified facts | Schema inventory, field-by-field parity check, ready JSON-LD |
| 6 | Answer-ready content (`answer-content.md`) | A page should answer buyer questions and be quotable | Scorecard, rewritten passages, editorial shape check |
| 7 | Answer-first brief (`answer-brief.md`) | Planning a new page or rebuilding an existing one | Brief with question, direct answer, proof, structure, claims to avoid |
| 8 | Keyword research (`keyword-research.md`) | Deciding what to target and which page owns each cluster | Keyword map scored 0 to 125; no invented volume |
| 9 | Buyer question set (`question-set.md`) | Building a fixed way to track AI answers | Frozen table, stable IDs, intent types, CSV, `k/n` protocol |
| 10 | Migration guard (`change-guard.md`) | Moving domains, URLs, templates or platforms, or just relaunched | No-JS baseline, redirect and parity checks, robots diff, launch blockers |
| 11 | Experiments and attribution (`experiments-and-attribution.md`) | Asking whether a change worked or what return AI gives | Pre-registered test, test and control pages, honest readout, attribution ladder |
| 12 | Policy refresh (`policy-refresh.md`) | Platform rules for SEO, AEO, GEO, AIO or SXO may have changed, or review date is over 90 days old | Dated volatile-facts tables, primary-source watchlist, change report by discipline |
| 13 | Worked example (`worked-example.md`) | You want to see the shape of a finished audit | Format reference only; its facts are never reused |

Visit the [playbook index on the website](https://chethankumar443.github.io/sage/playbooks/) to browse them by family.

### Repository layout

```text
sage/
├── skills/sage/                     the installable skill (plain Markdown)
│   ├── SKILL.md                     hub: rules, routing, evidence ledger, quality gate
│   ├── references/                  13 playbooks + five-disciplines.md
│   └── assets/seo-geo.template.md   starter profile template
├── .claude-plugin/                  Claude Code plugin and marketplace manifests
├── .agents/plugins/                 local plugin listing for compatible hosts
├── site/                            Astro source for the website
│   ├── src/                         pages, components, data, styles
│   ├── scripts/generate-assets.mjs  favicons, og image, manifest, README art
│   └── public/                      static files copied into docs/
├── docs/                            built static site served by GitHub Pages
├── assets/                          README wordmark, banner, MP4 demo, poster and terminal GIF
├── brand/                           brand foundations: voice, story, positioning
├── AGENTS.md, CLAUDE.md             contributor instructions (read memory.md first)
├── memory.md                        living project memory and change log
├── PHASE.md                         done and remaining checklist
├── README.md                        this file
└── LICENSE                          MIT, copyright 2026 Chethan Kumar Jagadish Ulavi
```

The website source is in `site/`. Build it with `cd site && npm install && npm run build`; it writes straight into `docs/`, which is what GitHub Pages serves. The site has no custom domain and lives at `https://chethankumar443.github.io/sage/`; every internal link goes through `import.meta.env.BASE_URL`.

### Project memory

This repository keeps a `memory.md` at the root. Contributors and coding agents read `memory.md` first instead of re-reading the whole codebase, and update it after every change with what changed, why, and what is still open. `AGENTS.md` and `CLAUDE.md` carry the standing instruction.

---

## FAQ

**Is Sage free?**
Yes. MIT license, no paid tier, no account, no API key. Your agent's own model and web-search usage is billed by whoever provides your agent.

**Is Sage a replacement for Google Search Console, an SEO crawler or an AI visibility tracker?**
No. It is an instruction layer that reasons from the brand profile and whatever tools your agent has. If you have Search Console access, a rank tracker, a crawler or an AI visibility tracker export, Sage can use it as a sharper evidence source and labels it. Without them, it says what could not be measured.

**What is `seo-geo.md`?**
A plain Markdown file at your project root that acts as the brand's memory: brand snapshot, audience, positioning, canonical facts, voice, profiles, frozen buyer questions, keyword clusters, competitors, access policy, visibility history, probe log, findings, actions, open questions, recheck schedule and experiments log. Open and edit it any time.

**Can I use it for clients?**
Yes. Run it in each client's project folder with its own `seo-geo.md`. The MIT license lets you use, modify and share it provided the copyright notice is kept.

**Does it guarantee rankings, traffic or citations?**
No. It says so plainly. It explains what is controllable (access, clarity, structure, consistency, page experience) and what is not (the model's answer).

**Why do my plugins use the repository URL and not my profile URL?**
Plugin manifests, marketplace commands and install commands need the repository: `https://github.com/Chethankumar443/sage`. The profile URL `https://github.com/Chethankumar443` is attribution only. Both are set correctly in `.claude-plugin/marketplace.json`, `.claude-plugin/plugin.json`, the site and this README.

**How do I know which version I have?**
Open the installed `skills/sage/SKILL.md` and read `metadata.version` in the frontmatter. The current release is 2.3.0; releases are listed at [github.com/Chethankumar443/sage/releases](https://github.com/Chethankumar443/sage/releases).

---

## License

MIT © 2026 Chethan Kumar Jagadish Ulavi. See [LICENSE](LICENSE). Every word in this skill is written clean-room for Sage. Where a method adapts a publicly documented approach, the reference file says so: the question-set and experiment structure adapts the publicly documented AI Visibility Census approach (CC BY 4.0), rewritten in this skill's own words. Facts about crawlers, schema and Search Console are cited to the operator's own documentation with a review date; third-party study figures are never baked in.
