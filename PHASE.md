# Sage: phase plan and to-do list

Last updated: 2026-12-17. Read `memory.md` first for context and decisions.

## Phase 1: Skill rename and five disciplines (done)

- [x] Rename skill folder `skills/ai-optimization-ledger/` to `skills/sage/`.
- [x] Rename skill id to `sage`, version to 2.2.0, keep description at or under 1024 characters.
- [x] Rewrite description to add AIO (AI Optimization) and SXO (Search Experience Optimization) while keeping every old trigger.
- [x] Add `skills/sage/references/five-disciplines.md` covering SEO, AEO, GEO, AIO and SXO as one chain.
- [x] Wire five disciplines into `SKILL.md` intro and routing table.
- [x] Add 2.2.0 entry to `references/policy-refresh.md` changelog.
- [x] Rename plugin manifests in `.claude-plugin/` and `.agents/plugins/` to `sage`, version 2.2.0, and set repository URLs to `https://github.com/Chethankumar443/sage`.
- [x] Repair UTF-8 encoding damage in skill files and JSON manifests.
- [x] Update skill-owned brand docs in `brand/` from the old name and three disciplines to Sage and five disciplines.
- [x] Confirm the skill description character count is at or under 1024 after any further edit (1021 characters).

## Phase 2: Website rebuild and rebrand (done)

- [x] Astro 7.5.2 + React 19 + Tailwind 4 static site in `site/`, output to `docs/`.
- [x] Hallmark design direction "The Ledger": porcelain celadon paper, bottle green, brass, margin red; Newsreader, Hanken Grotesk, DM Mono.
- [x] Token system and component CSS in `site/src/styles/global.css`.
- [x] Pages: home (`index.astro`), install and update (`install.astro`), playbooks (`playbooks.astro`), 404 (`404.astro`).
- [x] Interactive islands: `InstallTabs.tsx`, `ReadinessCheck.tsx`, `CopyButton.tsx`, `ui/slider.tsx`.
- [x] Intro cover with skip, reduced-motion and sessionStorage handling.
- [x] Home: five disciplines section with SEO, AEO, GEO, AIO and SXO chain.
- [x] Rebrand all site copy, metadata, schema and JSON-LD to Sage.
- [x] Set site base to `/sage` and all URLs to `https://chethankumar443.github.io/sage/`.
- [x] Generated favicon.svg, favicon.ico, apple-touch-icon.png, icon-192.png, icon-512.png, og-image.png, site.webmanifest, robots.txt, `.nojekyll` in `site/public/`.
- [x] Generated endpoints `llms.txt`, `llms-full.txt`, `sitemap.xml`.
- [x] Hallmark sloplint clean (0 FAIL, 0 REFLEX, 0 WARN).
- [x] `npm run build` succeeds and writes `docs/`.
- [x] Visual QA in a real browser at 1280x800, 1440x900, 1920x1080 and 375/390px mobile.
- [x] Keyboard QA: intro skip and Escape, InstallTabs arrows/Home/End, Readiness sliders and reset, copy buttons.
- [x] Verify raw HTML contains all content with JS disabled, JSON-LD parses, every internal link starts with `/sage/`, and built pages include meta, canonical and OG tags.
- [x] Verify `docs/` includes `.nojekyll`, `_astro/`, `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt`, favicons, `og-image.png`, `site.webmanifest`, `404.html`.
- [x] Confirm `InstallTabs` default commands and `site.ts` data match the new repository slug everywhere.
- [x] Fix mobile overflow on the install page: long inline commands now wrap below 40rem and the host table sits in a focusable scroll region.
- [x] Confirm no horizontal overflow on home, install or playbooks at 375/390px, 1280, 1440 and 1920.

## Phase 3: Repository rename (done)

- [x] Rename GitHub repository `Chethankumar443/ai-optimization-ledger` to `sage` through GitHub API with stored credentials.
- [x] Update local git remote to `https://github.com/Chethankumar443/sage.git`.
- [x] Verify GitHub Pages URL `https://chethankumar443.github.io/sage/` serves the new build after push.
- [x] Verify old links/sitemap/canonical point to `/sage/` and no `/ai-optimization-ledger/` remains in built output except unavoidable historical text.

## Phase 4: README and repo assets (mostly done)

- [x] Create SVG wordmark `assets/readme-logo.svg` and centered README header.
- [x] Create SVG banner `assets/readme-banner.svg`.
- [x] Create looping terminal demo GIF `assets/readme-demo.gif` (there is no `/brag` command installed in this environment; GIF is the embedded demo).
- [x] Rewrite README with prompt-first workflow, onboarding questions, `seo-geo.md` field tables, five disciplines, install/use/update/uninstall for all three routes, host paths, troubleshooting, playbooks and repo tree.
- [x] State the repository URL explicitly and note that profile URL is attribution only.
- [x] Produce a 30-second 16:9 MP4 version of the demo with HyperFrames (`assets/sage-demo.mp4`, silent 1920x1080, 30fps) plus poster `assets/sage-demo-poster.png`; embed it in README.

## Phase 5: Project memory and contributor instructions (done)

- [x] Create `memory.md` with project overview, architecture, decisions, change log and open work.
- [x] Create `AGENTS.md` requiring future agents to read `memory.md` first and update it after every change.
- [x] Create `CLAUDE.md` with the same standing rule.
- [x] Create this `PHASE.md` tracking done and remaining work.
- [x] Add `.hallmark/` to `.gitignore`.

## Phase 6: Publish and verify (done)

- [x] Review `git status`, ensure `.hallmark/` and `Brand-building-skills/` are not staged.
- [x] Commit all source, docs, assets, memory and phase files (commit `b051217`).
- [x] Push to `main` after repo rename.
- [x] Wait for Pages deployment, then verify live URLs: `/`, `/install/`, `/playbooks/`, `/404.html`, `_astro/*`, `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt`, favicon files, `og-image.png`, `site.webmanifest`.
- [x] Check live HTML has JSON-LD with `/sage/` URLs and no mixed old base paths.
- [x] Tag and publish release v2.2.0 (tag pushed, release published) and confirm plugin marketplace manifests point to the repository root.

## Phase 7: Post-launch follow-up (optional, remaining)

- [x] Run a real visual QA screenshot pass and fix any spacing or typography issues (headless Chrome CDP pass, mobile overflow fixed).
- [ ] Test `npx skills add Chethankumar443/sage` and `claude plugin marketplace add Chethankumar443/sage` when a clean environment is available.
- [x] Add an MP4 demo to the README (HyperFrames 16:9 render, poster, linked embed).
- [ ] Re-run the five-discipline policy refresh when `last_reviewed` is more than 90 days old.

## Phase 8: v2.3.0 five-discipline policy refresh (done, publish pending)

- [x] Expand `skills/sage/references/policy-refresh.md` to all five disciplines (SEO, AEO, GEO, AIO, SXO) with separate volatile-facts tables, per-discipline primary-source watchlists, procedure and report template.
- [x] Run a live primary-source refresh on 2026-12-17 and record Changed / Unchanged / Could not verify results.
- [x] Add per-discipline platform-fact hooks to `five-disciplines.md`, update `SKILL.md` routing row and description (1022 characters), template §15 and `seo-geo-file.md` write-back row.
- [x] Bump version to 2.3.0 across skill frontmatter, plugin/marketplace manifests, site package files, `site/src/data/site.ts`, `site/scripts/generate-assets.mjs`, `README.md` and `brand/brand-context.md`.
- [x] Regenerate `og-image.png` and `assets/readme-banner.svg`; rebuild `docs/`; run Hallmark sloplint (clean).
- [x] Update site and README copy to the five-discipline refresh prompt and embed the MP4 demo.
- [ ] Commit, push, tag and publish release v2.3.0; verify the live site shows v2.3.0.
