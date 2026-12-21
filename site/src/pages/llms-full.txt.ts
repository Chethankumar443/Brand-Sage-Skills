import type { APIRoute } from "astro";
import {
  site,
  playbooks,
  playbookFamilies,
  capabilities,
  faqs,
  installFaqs,
  limits,
  readinessDimensions,
  hostPaths,
  usagePrompts,
  factsStrip,
  fiveDisciplines,
} from "@/data/site";
import { abs } from "@/lib/url";

export const GET: APIRoute = () => {
  const lines: string[] = [];
  lines.push(`# ${site.name}`);
  lines.push(`Be the answer. Keep the record.`);
  lines.push("");
  lines.push(`URL: ${abs("")}`);
  lines.push(`Repository: ${site.repo}`);
  lines.push(`Author: ${site.author.name} (${site.author.github}, ${site.author.email})`);
  lines.push(`License: ${site.license}, copyright 2026 ${site.author.name}`);
  lines.push(`Version: ${site.version}, last reviewed ${site.lastReviewedLabel}`);
  lines.push("");
  lines.push("## Summary");
  lines.push("");
  lines.push(site.longDescription);
  lines.push("");
  lines.push(site.shortDescription);
  lines.push("");
  lines.push("## At a glance");
  lines.push("");
  for (const fact of factsStrip) lines.push(`- ${fact.label}: ${fact.value}. ${fact.note}`);
  lines.push("");
  lines.push("## How the loop works");
  lines.push("");
  lines.push("1. Learn your brand once. The agent reads your site copy, notes and product pages, asks only for real gaps, and writes seo-geo.md in the project root. Unknowns stay marked TO CONFIRM.");
  lines.push("2. Act from what it knows. Every later request reads the profile first, follows a matching playbook, fetches live pages with the host agent's own tools, and ties every finding to an evidence ID.");
  lines.push("3. Write back what changed. History, findings, actions and a recheck date are added to seo-geo.md at the end of each task.");
  lines.push("");
  lines.push("## Five disciplines");
  lines.push("");
  lines.push("SEO, AEO, GEO, AIO and SXO sound alike and are sold as one thing. They are five different jobs, and they work as one chain: found, answered, cited, remembered, converted. Skip one and the chain breaks.");
  lines.push("");
  for (const d of fiveDisciplines) lines.push(`- ${d.name} (${d.full}), ${d.verb.toLowerCase()}: ${d.job} Signal: ${d.signal} Timeline: ${d.timeline}`);
  lines.push("");
  lines.push("## Capabilities");
  lines.push("");
  for (const cap of capabilities) lines.push(`- ${cap.title} (${cap.files}): ${cap.body}`);
  lines.push("");
  lines.push("## Answer Readiness Score");
  lines.push("");
  lines.push("Five dimensions, 100 points, a readiness heuristic and never a predicted citation rate. Only measured dimensions earn points; if Presence was not probed, the score is reported out of the points that remain.");
  lines.push("");
  for (const dim of readinessDimensions) lines.push(`- ${dim.name} (${dim.max} points): ${dim.hint}`);
  lines.push("");
  lines.push("## The 13 playbooks");
  lines.push("");
  for (const family of playbookFamilies) {
    lines.push(`### ${family.name}`);
    lines.push("");
    lines.push(family.note);
    lines.push("");
    for (const p of playbooks.filter((item) => item.family === family.name)) {
      lines.push(`#### ${p.title}`);
      lines.push("");
      lines.push(`Reference: skills/sage/references/${p.file}`);
      lines.push("");
      lines.push(`Use it when: ${p.when}`);
      lines.push(`What you get: ${p.output}`);
      lines.push(`Example prompt: ${p.prompt}`);
      lines.push("");
    }
  }
  lines.push("## Install, use, update and uninstall");
  lines.push("");
  lines.push("There are three routes. Use one route per agent.");
  lines.push("");
  lines.push("### Route A: npx skills (any Agent Skills host)");
  lines.push("");
  lines.push("Requires Node.js 22.20 or newer for the skills CLI.");
  lines.push("");
  lines.push("```");
  lines.push(`npx skills add ${site.repoSlug}`);
  lines.push(`npx skills add ${site.repoSlug} --global`);
  lines.push(`npx skills add ${site.repoSlug} --agent claude-code opencode --yes`);
  lines.push("npx skills list");
  lines.push("npx skills update");
  lines.push("npx skills remove sage --yes");
  lines.push("```");
  lines.push("");
  lines.push("### Route B: Claude Code plugin");
  lines.push("");
  lines.push("```");
  lines.push(`claude plugin marketplace add ${site.repoSlug}`);
  lines.push("/plugin marketplace add " + site.repoSlug);
  lines.push("claude plugin install sage@sage");
  lines.push("/plugin install sage@sage");
  lines.push("claude plugin list");
  lines.push("claude plugin update sage@sage");
  lines.push("claude plugin uninstall sage@sage");
  lines.push("claude plugin marketplace update sage");
  lines.push("```");
  lines.push("");
  lines.push("The plugin skill is namespaced as /sage:sage. One-step install (Claude Code v2.1.292 or later): claude plugin install sage --marketplace " + site.repoSlug + ". Third-party marketplaces do not auto-update unless enabled under /plugin.");
  lines.push("");
  lines.push("### Route C: manual copy");
  lines.push("");
  lines.push(`Clone ${site.repo}.git, then copy skills/sage/ into your agent's skills directory. A copy in .agents/skills/sage/ works for Antigravity, OpenCode, Codex, Cursor and most Agent Skills hosts; Claude Code reads .claude/skills/sage/. Update by replacing the folder; remove by deleting it.`);
  lines.push("");
  lines.push("### Host paths");
  lines.push("");
  for (const row of hostPaths) lines.push(`- ${row.host}: project ${row.project}; global ${row.global}`);
  lines.push("");
  lines.push("### Everyday prompts");
  lines.push("");
  for (const item of usagePrompts) lines.push(`- ${item.job}: "${item.prompt}"`);
  lines.push("");
  lines.push("## Honest limits");
  lines.push("");
  for (const limit of limits) lines.push(`- ${limit}`);
  lines.push("");
  lines.push("## Frequently asked questions");
  lines.push("");
  for (const faq of faqs) {
    lines.push(`### ${faq.question}`);
    lines.push("");
    lines.push(faq.answer);
    lines.push("");
  }
  lines.push("## Install and update questions");
  lines.push("");
  for (const faq of installFaqs) {
    lines.push(`### ${faq.question}`);
    lines.push("");
    lines.push(faq.answer);
    lines.push("");
  }
  lines.push("## Source repository layout");
  lines.push("");
  lines.push("- skills/sage/SKILL.md: hub with rules, routing and quality gate");
  lines.push("- skills/sage/references/: 13 playbooks");
  lines.push("- skills/sage/assets/seo-geo.template.md: starter template");
  lines.push("- site/: Astro source for the website");
  lines.push("- docs/: built static site deployed to Cloudflare Workers");
  lines.push("- .claude-plugin/: Claude Code plugin and marketplace manifests");
  lines.push("- README.md: full documentation and FAQ");
  lines.push("- LICENSE: MIT");
  lines.push("");
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
