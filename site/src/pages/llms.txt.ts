import type { APIRoute } from "astro";
import { site, playbooks, playbookFamilies, faqs, limits } from "@/data/site";
import { abs } from "@/lib/url";

export const GET: APIRoute = () => {
  const lines: string[] = [];
  lines.push(`# ${site.name}`);
  lines.push("");
  lines.push(`> ${site.longDescription}`);
  lines.push("");
  lines.push(`Version ${site.version}, reviewed ${site.lastReviewedLabel}. License: ${site.license}. Author: ${site.author.name} (${site.repo}).`);
  lines.push("");
  lines.push("## Pages");
  lines.push("");
  lines.push(`- [Overview](${abs("")}): what the skill is, how the loop works, the Answer Readiness Score and honest limits.`);
  lines.push(`- [Install and update](${abs("install/")}): install, use, update, uninstall and troubleshoot with npx skills, the Claude Code plugin or a manual copy.`);
  lines.push(`- [Playbooks](${abs("playbooks/")}): the 13 reference files, when to use each and what it returns.`);
  lines.push("");
  lines.push("## Five disciplines");
  lines.push("");
  lines.push("Sage works across SEO (found), AEO (answered), GEO (cited), AIO (AI Optimization, remembered right) and SXO (Search Experience Optimization, converted). They work as one chain: skip one and the chain breaks.");
  lines.push("");
  lines.push("## Quick install");
  lines.push("");
  lines.push("```");
  lines.push(`npx skills add ${site.repoSlug}`);
  lines.push(`claude plugin marketplace add ${site.repoSlug}`);
  lines.push("claude plugin install sage@sage");
  lines.push("```");
  lines.push("");
  lines.push("Requires an agent that can read and write files and fetch web pages. No scripts, API keys, accounts or configuration files.");
  lines.push("");
  lines.push("## The 13 playbooks");
  lines.push("");
  for (const family of playbookFamilies) {
    lines.push(`### ${family.name}`);
    lines.push("");
    for (const p of playbooks.filter((item) => item.family === family.name)) {
      lines.push(`- [${p.title}](${abs(`playbooks/#${p.slug}`)}): ${p.when} Output: ${p.output}`);
    }
    lines.push("");
  }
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
  lines.push("## Plain files");
  lines.push("");
  lines.push(`- [Full text for assistants](${abs("llms-full.txt")})`);
  lines.push(`- [Sitemap](${abs("sitemap.xml")})`);
  lines.push(`- [Source repository](${site.repo})`);
  lines.push("");
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
