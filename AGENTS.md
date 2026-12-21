# Agent instructions for this repository

## Read memory.md first, always

Before exploring the codebase, reading multiple source files, or making changes:

1. Read `memory.md` at the repository root. It is the single source of truth for what this project is, what has changed, which decisions were made and what is still open.
2. Read `PHASE.md` for the current done and remaining checklist.
3. Only open other files when `memory.md` points you to them or when a task needs code you have not yet inspected.

## Update memory.md after every change

Every time you change anything in this repository, append a dated entry to `memory.md` under **Change log** describing:

- what changed (files, behaviour, data, content);
- why it changed;
- any decision or constraint a future session must not undo.

Also update the **Current state** and **Open work** sections when they shift, and tick items in `PHASE.md`. A change is not finished until `memory.md` reflects it.

## Project in one paragraph

Sage (formerly AI Optimization Ledger) is a plain-Markdown Agent Skill for SEO, AEO, GEO, AIO and SXO with a persistent brand profile in `seo-geo.md`. The skill lives in `skills/sage/` (no scripts, no API keys). The website is an Astro 7 + React islands static build in `site/` that outputs to `docs/`, deployed to Cloudflare Workers at `https://brand-sage-skills.chethankumar-ulavi-00075.workers.dev/` and mirrored on GitHub Pages at `https://chethankumar443.github.io/` through the `Chethankumar443/Chethankumar443.github.io` repository. Author: Chethan Kumar Jagadish Ulavi. License: MIT.

## Rules that must not be broken

- Skill version is in `skills/sage/SKILL.md` frontmatter (`metadata.version`) and mirrored in `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`, `site/src/data/site.ts` and `README.md`.
- `SKILL.md` description must stay within 1024 characters and keep every trigger, including AIO, SXO and AI optimization.
- Plugin and install commands always use the repository URL `https://github.com/Chethankumar443/Brand-Sage-Skills`, never the profile URL. Profile URL is attribution only.
- Site base path is `/` (configured in `site/astro.config.mjs`). Every internal link uses `href()`/`abs()` from `site/src/lib/url.ts` or `import.meta.env.BASE_URL`.
- The canonical website URL is the Cloudflare Workers URL `https://brand-sage-skills.chethankumar-ulavi-00075.workers.dev/`; GitHub Pages (`https://chethankumar443.github.io/`) is a mirror.
- The site follows the Hallmark design system. After CSS or page changes run `node "C:/Users/cheth/.agents/skills/hallmark/scripts/sloplint.mjs" src --scope app --stage page` inside `site/` and keep it clean (0 FAIL, 0 REFLEX, 0 WARN).
- Do not edit files with PowerShell `Get-Content`/`Set-Content` on non-ASCII Markdown or CSS; it double-encodes UTF-8. Use the edit tools or Node scripts reading and writing `utf8`.
- Do not commit `.hallmark/` or `Brand-building-skills/`.
- Keep the clean-room rule: no third-party author names, old project names, plugin environment variables or prior product names anywhere in the skill, site, docs or this repository's public files.

## Build and checks

```bash
cd site
npm run build          # writes ../docs
node "C:/Users/cheth/.agents/skills/hallmark/scripts/sloplint.mjs" src --scope app --stage page
```

Commit the built `docs/` together with the source changes. Pushing to `Brand-Sage-Skills` `main` auto-deploys `docs/` to the Cloudflare Workers project `brand-sage-skills`, so the canonical site at `https://brand-sage-skills.chethankumar-ulavi-00075.workers.dev/` updates. The root `Chethankumar443/Chethankumar443.github.io` repository serves the GitHub Pages mirror from its `main` branch root; after building, run `npm run deploy:pages` inside `site/` to sync `docs/` there and let GitHub Pages redeploy.
