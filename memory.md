# Project memory: Sage

Read this file first. It is the working memory of the repository: what the project is, how it is built, what was decided, what changed, and what is still open. Update it after every change.

## Identity

- **Name:** Sage (short for Search, Answer, GEO Engine; also described as the SEO, AEO, GEO, AIO and SXO Agent Skill).
- **Former name:** AI Optimization Ledger (renamed 2026-12-17 everywhere in the project; historical references in brand notes may describe the rename).
- **Tagline:** Be the answer. Keep the record.
- **Author and owner:** Chethan Kumar Jagadish Ulavi (GitHub Chethankumar443, email chethan.ulavi.00075@gmail.com).
- **License:** MIT, copyright 2026 Chethan Kumar Jagadish Ulavi.
- **Skill version:** 2.3.0, last reviewed 2026-12-17.
- **Skill id and folder:** `sage`, `skills/sage/`.
- **Repository:** https://github.com/Chethankumar443/sage (renamed from `ai-optimization-ledger`).
- **Website:** https://chethankumar443.github.io/sage/ (GitHub Pages project site, base `/sage`, served from `docs/`).
- **Profile URL:** https://github.com/Chethankumar443 (attribution only; never used in install or plugin commands).

## What the product is

Sage is a plain-Markdown Agent Skill for five disciplines that work as one chain:

- **SEO** (Search Engine Optimization): found.
- **AEO** (Answer Engine Optimization): answered.
- **GEO** (Generative Engine Optimization): cited.
- **AIO** (AI Optimization): remembered right.
- **SXO** (Search Experience Optimization): converted.

It keeps persistent brand memory in `seo-geo.md` at the user's project root, works from documents, asks only for real gaps, uses the host agent's own tools, labels evidence (Verified, Directional, Not measured), ties every finding and score point to an evidence ID, uses one Answer Readiness Score (readiness heuristic, never predicted citations), refuses manipulation, and writes changes back. No runtime scripts, no API keys, no accounts.

Hosts: Antigravity, OpenCode, Claude Code, Codex, Cursor and other Agent Skills hosts. Three install routes: `npx skills` (Node 22.20+), Claude Code plugin marketplace, manual copy.

## Repository map

- `skills/sage/SKILL.md`: hub, rules, routing, evidence ledger, quality gate.
- `skills/sage/references/`: 13 playbooks plus `five-disciplines.md`.
- `skills/sage/assets/seo-geo.template.md`: profile template, schema_version 3, 16 sections.
- `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`: Claude Code plugin and marketplace manifests, plugin name `sage`, version 2.3.0.
- `.agents/plugins/marketplace.json`: local plugin listing.
- `site/`: Astro 7.5.2 + React 19.3.1 + Tailwind 4.3.5 source. `npm run build` outputs `../docs`.
- `site/src/data/site.ts`: single source for facts, playbooks, disciplines, host paths, FAQ, install commands, version.
- `site/src/lib/url.ts`: `href()` and `abs()` helpers using `import.meta.env.BASE_URL` (`/sage/`).
- `site/src/lib/schema.ts`: JSON-LD graph (Person, WebSite, SoftwareApplication, WebPage, FAQPage, HowTo, ItemList, BreadcrumbList).
- `site/src/styles/global.css`: Hallmark stamp header plus full token system and component CSS.
- `site/src/pages/`: `index.astro`, `install.astro`, `playbooks.astro`, `404.astro`, `llms.txt.ts`, `llms-full.txt.ts`, `sitemap.xml.ts`.
- `site/public/`: favicons, icons, `og-image.png`, `site.webmanifest`, `robots.txt`, `.nojekyll` (copied to `docs/` on build).
- `site/scripts/generate-assets.mjs`: regenerates favicons, icons, OG image, manifest, robots, README SVG art and demo GIF.
- `docs/`: built static site committed and served by GitHub Pages.
- `assets/`: README wordmark, banner, poster PNG, terminal demo GIF and 30-second 16:9 MP4 demo (`sage-demo.mp4`).
- `brand/`: brand foundations (context, guidelines, positioning, story, voice, rebrand brief).
- `README.md`: full docs, prompt-first workflow, install/use/update/uninstall, FAQ.
- `PHASE.md`: done and remaining checklist.
- `AGENTS.md`, `CLAUDE.md`: agent instructions; read `memory.md` first and update it after every change.

## Design decisions (website)

- Direction: "The Ledger", custom Hallmark theme, posture light / roman-serif / chromatic-green.
- Palette tokens in `global.css` `:root`: paper `#f2f4ec`, paper-raised, paper-deep, ink `#1d1c1a`, ink-soft, ink-faint, green `#123b2c`, green-deep, green-mid, green-soft, mint, brass `#c19a55`, brass-soft, red `#b03a2a`, line tokens. No colour literals outside `:root`.
- Type: Newsreader Variable (display), Hanken Grotesk Variable (body), DM Mono (code and figures only).
- No tracked-caps eyebrows, no middle-dot meta strings, no arrow-suffixed links. Margin notes are italic display in red (brass-soft on dark).
- All prose `max-width` between 45ch and 75ch. Controls min-height 44 to 48px, nowrap, with `:active` and `:disabled`; focus-visible outline 2px var(--focus). Top-level `html, body { overflow-x: clip }`; `html.intro-active { overflow: hidden }`.
- Intro cover: first visit per session, respects reduced motion and hashes; `.intro:not(.is-playing)` selectors for hidden states; keyframes animate stroke-dashoffset, opacity, transform only; skip button; 7s fallback.
- Sticky header; docs TOC and playbooks rail sticky at 5.5rem with `align-items: start`.
- Five disciplines section on home uses `.chain` grid (5 columns, 2 at <=68rem, 1 at <=40rem).
- Plates used: hero ledger sheet with stamp, facts strip, loop, capability ledger (9 items now), readiness worksheet with React slider, playbook preview, FAQ details, limits dark band, install CTA with tabs, author note, dark footer colophon.

## Build and hardening facts

- Astro config: `site: 'https://chethankumar443.github.io'`, `base: '/sage'`, `trailingSlash: 'always'`, `outDir: '../docs'`.
- Fonts are self-hosted via Fontsource; Newsreader and Hanken Latin woff2 preloaded.
- `sloplint` command (run in `site/`): `node "C:/Users/cheth/.agents/skills/hallmark/scripts/sloplint.mjs" src --scope app --stage page`. Last result: clean (0 FAIL, 0 REFLEX, 0 WARN).
- `sloplint` render mode needs puppeteer-core (not installed); use headless Chrome for screenshots.
- PowerShell `Get-Content`/`Set-Content` corrupts UTF-8 non-ASCII in this environment (double-encoding and BOM). Use edit tools or Node `fs` with `utf8`. Keep JSON files BOM-free.
- Clean-room: no third-party author names, old project names, plugin environment variables or prior product names anywhere in the skill, site, docs or public repository files. `Brand-building-skills/` is excluded from git and publishing; `.hallmark/` and `site/.astro/` are ignored too.

## Current state

- Skill v2.3.0: `policy-refresh.md` covers all five disciplines (SEO, AEO, GEO, AIO, SXO) with separate volatile-facts tables, primary-source watchlists, a five-discipline refresh procedure/report template and a live 2026-12-17 refresh record (Changed / Unchanged / Could not verify). `five-disciplines.md` links each discipline to its platform facts; routing, template, `seo-geo-file.md` write-back row and site/README copy point to the five-discipline refresh.
- Version 2.3.0 is mirrored in `skills/sage/SKILL.md` (`metadata.version`, description 1022 characters, `last_reviewed: 2026-12-17`), `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`, `site/package.json`, `site/package-lock.json`, `site/src/data/site.ts`, `site/scripts/generate-assets.mjs`, `README.md` and `brand/brand-context.md`.
- Site builds cleanly into `docs/`; regenerated `og-image.png` and `assets/readme-banner.svg` carry v2.3.0. Hallmark sloplint is clean (0 FAIL, 0 REFLEX, 0 WARN).
- README embeds the new 30-second 16:9 silent HyperFrames demo (`assets/sage-demo.mp4`, poster `assets/sage-demo-poster.png`) above the terminal GIF.
- v2.2.0 remains published at https://github.com/Chethankumar443/sage/releases/tag/v2.2.0; v2.3.0 commit, push, tag and release are the remaining publish steps.

## Open work

- Commit v2.3.0 source, built `docs/`, demo assets and project memory; push to `main`.
- Tag and publish the v2.3.0 GitHub release; verify live GitHub Pages version 2.3.0 and five-discipline refresh copy.
- Re-run the five-discipline policy refresh when `last_reviewed` is more than 90 days old.
- Optionally test `npx skills add Chethankumar443/sage` and `claude plugin marketplace add Chethankumar443/sage` in a clean environment.

## Change log

### 2026-12-17: v2.3.0 five-discipline policy refresh and MP4 demo

- Expanded `skills/sage/references/policy-refresh.md` from GEO-only to all five disciplines: separate volatile-facts tables for SEO, AEO, GEO, AIO and SXO; per-discipline primary-source watchlists; refresh procedure, report template and write-back updated; 2.3.0 changelog row added.
- Ran a live primary-source refresh on 2026-12-17 and recorded it in `policy-refresh.md`: Bing Webmaster Guidelines (updated 2026-02-26 with Copilot/grounding rules, IndexNow, `noarchive`/`nocache`, snippets), Google UGC Fresh Data Program update (11 Dec 2026) and Schema.org 30.1 (2026-09-16) added; GEO clarifications confirmed; one URL (`developers.google.com/search/docs/security/understanding-https`) recorded as Could not verify (404).
- Added per-discipline platform-fact hooks to `skills/sage/references/five-disciplines.md`; updated `skills/sage/SKILL.md` routing row and description (1022 characters), `skills/sage/assets/seo-geo.template.md` §15 row, and the policy-refresh write-back row in `skills/sage/references/seo-geo-file.md`.
- Bumped version to 2.3.0 across skill frontmatter, plugin/marketplace manifests, site package files, `site/src/data/site.ts`, `site/scripts/generate-assets.mjs`, `README.md` and `brand/brand-context.md`; updated site and README copy to the five-discipline refresh prompt. JSON manifests verified BOM-free.
- Built the 30-second 16:9 silent HyperFrames demo (brand intro, profile creation, five-discipline audit with evidence ledger, write-back, outro) with local fonts and a paused GSAP timeline; rendered via `hyperframes render` to `assets/sage-demo.mp4`, with poster `assets/sage-demo-poster.png` and README embed. Demo project lives outside the repo in the temporary workspace (not committed).
- Regenerated `site/public/og-image.png`, `docs/og-image.png` and `assets/readme-banner.svg` for v2.3.0; rebuilt `docs/`; sloplint clean.

### 2026-12-17: Published v2.2.0 and verified live site

- Committed the full rebrand and site rebuild as `b051217` ("Release v2.2.0: rebrand to Sage, five disciplines, rebuilt site and docs") and pushed to `main`.
- Tagged `v2.2.0` and published the GitHub release at https://github.com/Chethankumar443/sage/releases/tag/v2.2.0.
- Verified all live GitHub Pages routes and assets under https://chethankumar443.github.io/sage/ return 200, canonical/JSON-LD URLs use `/sage/`, and no old base slug appears in live output.
- Stopped the local preview server after QA.

### 2026-12-17: Renamed GitHub repository to sage

- Renamed Chethankumar443/ai-optimization-ledger to Chethankumar443/sage with the GitHub API (PATCH 200, public repo) and pointed origin at https://github.com/Chethankumar443/sage.git.

### 2026-12-17: Brand docs, browser QA and mobile overflow fix

- Updated `brand/brand-context.md`, `brand/brand-guidelines.md`, `brand/brand-positioning.md`, `brand/brand-story.md` and `brand/brand-voice.md` from AI Optimization Ledger and three disciplines to Sage and the five-discipline chain (SEO, AEO, GEO, AIO, SXO); `brand/rebrand-brief.md` keeps the v2.1.0 history with a v2.2.0 rename note.
- Corrected the historical 2.1.0 row in `skills/sage/references/policy-refresh.md` and added the five-disciplines note to `skills/sage/assets/seo-geo.template.md`.
- Added `.hallmark/` and `.astro/` to `.gitignore`; removed explicit clean-room third-party names from `AGENTS.md` and `memory.md`.
- Browser QA via Chrome DevTools Protocol found horizontal overflow on the install page at 375/390px from a long `.code-inline` command. Fixed by wrapping inline code below 40rem (`overflow-wrap: anywhere`) and made the host table scroll region focusable (`role="region"`, `tabindex="0"`); added a matching narrow-screen CSS block in `site/src/styles/global.css`. Re-verified zero overflow on all pages at 375/390px, 1280, 1440 and 1920.
- Verified interactions: intro Escape skip and reduced-motion skip, mobile menu, InstallTabs click and arrow keys, readiness example (71/100) and reset, copy button real click, no-JS rendering, JSON-LD parsing and internal links, and built `docs/` asset inventory.

### 2026-12-17: Renamed project to Sage and added five disciplines

- Renamed `skills/ai-optimization-ledger/` to `skills/sage/`; skill `name: sage`, `metadata.version: 2.2.0`.
- Rewrote `SKILL.md` description (1021 characters) to include AIO, SXO and AI optimization while keeping existing triggers.
- Added `skills/sage/references/five-disciplines.md` and linked it from `SKILL.md` intro and routing table.
- Updated `references/policy-refresh.md` with a 2.2.0 changelog row.
- Renamed plugin and marketplace manifests to `sage`, version 2.2.0, repository URL `https://github.com/Chethankumar443/sage`, added AIO/SXO keywords.
- Restored UTF-8 in skill files corrupted by PowerShell edits and stripped BOMs from JSON manifests.
- Updated the whole Astro site to Sage and the new base `/sage/`, version 2.2.0, new repository URLs, and five-discipline copy.
- Added a five-disciplines section on the home page, new data export and CSS; removed two soft shadows flagged by sloplint; repaired CSS mojibake.
- Added 404 page, `llms.txt`, `llms-full.txt`, `sitemap.xml` updates, generated favicons, icons, `og-image.png`, `site.webmanifest`, `robots.txt`, `.nojekyll`.
- Generated README assets (`assets/readme-logo.svg`, `assets/readme-banner.svg`, `assets/readme-demo.gif`) and rewrote README with prompt-first workflow and full route docs.
- Added `AGENTS.md`, `CLAUDE.md`, `PHASE.md`, `memory.md`.

### Earlier: Site rebuild started

- Scaffolded Astro 7 site with "The Ledger" Hallmark direction, token system, pages and islands.
- Added SEO/AEO/GEO basics: canonical, meta, OG/Twitter tags, JSON-LD graph, sitemap, llms files.
- Removed unused broken shadcn files; kept Radix slider primitive for readiness check.
