// Single source of truth for every fact, link and list rendered on the site,
// in the JSON-LD, in sitemap.xml, llms.txt and llms-full.txt.
// Update the version/lastReviewed here when the skill ships a new release.

export const site = {
  name: "Sage",
  skillId: "sage",
  tagline: "Get your product found, trusted, and ranked.",
  origin: "https://brand-sage-skills.chethankumar-ulavi-00075.workers.dev",
  base: "/",
  home: "https://brand-sage-skills.chethankumar-ulavi-00075.workers.dev/",
  repo: "https://github.com/Chethankumar443/Brand-Sage-Skills",
  repoSlug: "Chethankumar443/Brand-Sage-Skills",
  releases: "https://github.com/Chethankumar443/Brand-Sage-Skills/releases",
  licenseUrl: "https://github.com/Chethankumar443/Brand-Sage-Skills/blob/main/LICENSE",
  version: "2.3.0",
  lastReviewed: "2026-12-17",
  lastReviewedLabel: "17 Dec 2026",
  license: "MIT",
  price: "Free, MIT licensed",
  author: {
    name: "Chethan Kumar Jagadish Ulavi",
    handle: "Chethankumar443",
    handleAt: "@Chethankumar443",
    github: "https://github.com/Chethankumar443",
    email: "chethankumar.ulavi.00075@gmail.com",
  },
  shortDescription:
    "Free, open-source Agent Skill that helps your product get found, trusted, and ranked across search and AI, backed by a living brand profile in seo-geo.md.",
  longDescription:
    "Sage is a free, MIT-licensed Agent Skill for SEO (Search Engine Optimization), AEO (Answer Engine Optimization), GEO (Generative Engine Optimization), AIO (AI Optimization) and SXO (Search Experience Optimization). It turns a brand's own documents into one living Markdown profile, seo-geo.md, then audits visibility, AI crawler access, schema and content, checks entity consistency and page experience, builds keyword maps and frozen buyer question sets, guards migrations, runs honest experiments and writes back what changed using the host agent's own tools.",
  meta: {
    home: {
      title: "Sage: Get your product found, trusted, and ranked",
      description:
        "A free, open-source Agent Skill for SEO, AEO, GEO, AIO and SXO. Teach your AI assistant your brand once in seo-geo.md, then fix what keeps your product from ranking.",
    },
    install: {
      title: "Install and update: Sage",
      description:
        "Install Sage with npx skills, the Claude Code plugin marketplace, or a manual copy. Commands for install, use, update and removal on every Agent Skills host.",
    },
    playbooks: {
      title: "The 13 playbooks: Sage",
      description:
        "Browse the 13 playbooks inside Sage: onboarding, visibility audit, AI crawler access, structured data, keywords, migrations and more.",
    },
    notFound: {
      title: "Page not found: Sage",
      description: "That page is not in the ledger. Return to the overview, install guide or playbook index.",
    },
  },
} as const;

export type PlaybookFamily =
  | "Set the foundation"
  | "Audit and fix"
  | "Find and track demand"
  | "Change and measure"
  | "Keep it current";

export interface Playbook {
  slug: string;
  file: string;
  title: string;
  family: PlaybookFamily;
  when: string;
  output: string;
  prompt: string;
  featured?: boolean;
}

export const playbooks: Playbook[] = [
  {
    slug: "onboarding",
    file: "onboarding.md",
    title: "Brand onboarding",
    family: "Set the foundation",
    when: "You are starting fresh, rebuilding, or refreshing seo-geo.md from the documents you already have.",
    output: "A filled seo-geo.md built from real sources, with any real gaps listed as questions.",
    prompt: "Set up my brand profile from the documents in this folder.",
    featured: true,
  },
  {
    slug: "seo-geo-file",
    file: "seo-geo-file.md",
    title: "The profile file",
    family: "Set the foundation",
    when: "You need to update the profile, check its schema, or know exactly what gets written back after a task.",
    output: "Updated profile sections, history, findings, actions and recheck dates.",
    prompt: "Update seo-geo.md: we changed our pricing.",
  },
  {
    slug: "visibility-audit",
    file: "visibility-audit.md",
    title: "Visibility audit",
    family: "Audit and fix",
    when: "You want to know whether a page or a whole site is ready to be found, understood and cited in search and AI answers.",
    output: "The Answer Readiness Score, findings with evidence IDs, a blind-answer test and an answer probe.",
    prompt: "Audit example.com for AI search visibility.",
    featured: true,
  },
  {
    slug: "ai-access",
    file: "ai-access.md",
    title: "AI crawler access",
    family: "Audit and fix",
    when: "You need to know whether search and answer-engine crawlers can fetch and read your pages, and what your Search Console controls say.",
    output: "Exact robots.txt directives, rendering checks, verification steps and an honest list of what could not be checked.",
    prompt: "Are ChatGPT and Perplexity allowed in my robots.txt?",
    featured: true,
  },
  {
    slug: "structured-data",
    file: "structured-data.md",
    title: "Structured data",
    family: "Audit and fix",
    when: "You want your JSON-LD validated, fixed or written from verified brand facts, with no placeholders.",
    output: "A schema inventory, a field-by-field parity check against the visible page, and ready-to-ship JSON-LD.",
    prompt: "Validate the schema on my pricing page and fix it.",
    featured: true,
  },
  {
    slug: "answer-content",
    file: "answer-content.md",
    title: "Answer-ready content",
    family: "Audit and fix",
    when: "A page needs to answer real buyer questions clearly, in a shape an answer engine can quote.",
    output: "A content scorecard, rewritten before-and-after passages and an editorial content-shape check.",
    prompt: "Rewrite this page so AI answers can quote it.",
  },
  {
    slug: "answer-brief",
    file: "answer-brief.md",
    title: "Answer-first brief",
    family: "Audit and fix",
    when: "You are planning a new page, or rebuilding an existing one, and want the answer and proof settled before drafting.",
    output: "A content brief with the question, direct answer, proof needed, structure and claims to avoid.",
    prompt: "Write a content brief for 'best payroll software for restaurants'.",
  },
  {
    slug: "keyword-research",
    file: "keyword-research.md",
    title: "Keyword research",
    family: "Find and track demand",
    when: "You need to decide what to target, which topics matter, and which page should own each cluster.",
    output: "A prioritized keyword map scored with a published 0 to 125 heuristic and mapped to pages. No invented search volume.",
    prompt: "Find the keywords we should target and map them to pages.",
    featured: true,
  },
  {
    slug: "question-set",
    file: "question-set.md",
    title: "Buyer question set",
    family: "Find and track demand",
    when: "You want a fixed, repeatable way to track whether assistants name, cite or recommend your brand.",
    output: "A frozen question table with stable IDs, intent types, a CSV export and a protocol for k/n repeats.",
    prompt: "Build the buyer questions we should track in AI assistants.",
  },
  {
    slug: "change-guard",
    file: "change-guard.md",
    title: "Migration guard",
    family: "Change and measure",
    when: "You are changing domains, URLs, templates or platforms, or you have just relaunched and need to know nothing broke.",
    output: "A no-JS baseline, redirect and parity checks, a robots diff and one prioritized list of launch blockers.",
    prompt: "We are moving to a new domain next month. What must not break?",
    featured: true,
  },
  {
    slug: "experiments-and-attribution",
    file: "experiments-and-attribution.md",
    title: "Experiments and attribution",
    family: "Change and measure",
    when: "You changed something and want to know whether it actually worked, or what return you are getting from AI.",
    output: "A pre-registered test with test and control pages, an honest readout and an attribution ladder.",
    prompt: "Did that rewrite actually work? Set up a test.",
  },
  {
    slug: "policy-refresh",
    file: "policy-refresh.md",
    title: "Policy refresh",
    family: "Keep it current",
    when: "Platform rules for SEO, AEO, GEO, AIO or SXO may have changed, or the skill's last review date is more than 90 days old.",
    output: "Dated volatile-facts tables for all five disciplines, a primary-source watchlist and a change report with sources.",
    prompt: "Refresh the rules for SEO, AEO, GEO, AIO and SXO. Is this still current?",
  },
  {
    slug: "worked-example",
    file: "worked-example.md",
    title: "Worked example",
    family: "Keep it current",
    when: "You want to see the shape of a finished audit before running your own.",
    output: "A format reference only. Its facts are never reused for another brand.",
    prompt: "Show me what a finished audit looks like.",
  },
];

export const playbookFamilies: { name: PlaybookFamily; note: string }[] = [
  { name: "Set the foundation", note: "The brand profile and the rules for keeping it true." },
  { name: "Audit and fix", note: "Find what is blocking answers, then fix access, schema and content." },
  { name: "Find and track demand", note: "Map the topics worth owning and freeze the questions worth watching." },
  { name: "Change and measure", note: "Protect what already works, and test changes so results mean something." },
  { name: "Keep it current", note: "Refresh dated platform facts and see the shape of a finished audit." },
];

export interface Capability {
  title: string;
  body: string;
  files: string;
}

export const capabilities: Capability[] = [
  {
    title: "Five disciplines",
    body: "Works across SEO (found), AEO (answered), GEO (cited), AIO (remembered right) and SXO (converted). Checks the chain in order and fixes the earliest broken link first.",
    files: "five-disciplines.md",
  },
  {
    title: "Brand onboarding",
    body: "Reads your site copy, notes and product pages, asks only for real gaps, and writes seo-geo.md. Unknowns stay marked TO CONFIRM rather than guessed.",
    files: "onboarding.md",
  },
  {
    title: "Visibility audit",
    body: "Checks raw HTML, indexability, rendering, answer fit, evidence, entity markup and presence. Every finding and every score point cites an evidence ID; unmeasured dimensions say so.",
    files: "visibility-audit.md",
  },
  {
    title: "AI access",
    body: "Reads robots.txt for search, answer and training crawlers separately, then checks rendering, Search Console AI controls, llms.txt and server-log hits where they are available.",
    files: "ai-access.md",
  },
  {
    title: "Structured data",
    body: "Validates JSON-LD field by field against the visible page, and writes schema only from facts the brand can stand behind.",
    files: "structured-data.md",
  },
  {
    title: "Answer content",
    body: "Scores pages, rewrites them answer-first, runs a content-shape check and plans new pages with answer-first briefs.",
    files: "answer-content.md, answer-brief.md",
  },
  {
    title: "Keywords and questions",
    body: "Builds topic clusters from free sources without inventing search volume, and freezes a buyer question set with stable IDs for k/n tracking.",
    files: "keyword-research.md, question-set.md",
  },
  {
    title: "Change and experiments",
    body: "Guards redirects, parity and robots through a migration or relaunch, and pre-registers one change with test and control pages so the result can be read honestly.",
    files: "change-guard.md, experiments-and-attribution.md",
  },
  {
    title: "Policy refresh",
    body: "Keeps crawler, schema, Search Console, structured-data and page-experience facts dated across all five disciplines and tied to operator documentation, so advice does not outlive the rules it came from.",
    files: "policy-refresh.md",
  },
];

export interface Faq {
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  {
    question: "Is Sage free?",
    answer:
      "Yes. It is free and open source under the MIT license. There is no paid tier, no account and no API key. Your agent's own model and web-search usage is billed by whoever provides your agent.",
  },
  {
    question: "What is the difference between SEO, AEO and GEO?",
    answer:
      "SEO (Search Engine Optimization) is about being found and ranked in classic search results. AEO (Answer Engine Optimization) is about being the direct answer to a question, in featured snippets, local results and AI assistants. GEO (Generative Engine Optimization) is about being included, cited and recommended in AI-generated answers such as Google AI Overviews, AI Mode, ChatGPT, Perplexity, Claude and Copilot. They share most of their foundation, so this skill treats them as one discipline.",
  },
  {
    question: "Which AI agents does it work with?",
    answer:
      "Any host that follows the open Agent Skills format, including Claude Code, Codex, Cursor, OpenCode and Antigravity. It is plain Markdown with no runtime dependency, so it needs nothing beyond an agent that can read and write files and fetch web pages.",
  },
  {
    question: "Does it need API keys or paid SEO tools?",
    answer:
      "No. The core workflow uses only the host agent's tools: reading and writing files, fetching pages, web search and running code. If your host already has Search Console access, a browser tool or paid keyword data, the skill may use it as a sharper evidence source and says so. Third-party numbers are recorded with the tool name and date.",
  },
  {
    question: "Can it guarantee AI citations or rankings?",
    answer:
      "No, and it will not pretend to. It fixes what is controllable (crawler access, clear answer structure, evidence, entity consistency, tracking) and says plainly what is not (what any model answers). It refuses cloaking, hidden text, fake reviews and prompt injection aimed at models.",
  },
  {
    question: "How does it measure AI visibility?",
    answer:
      "It builds a frozen set of buyer questions with stable IDs and intent types (vendor selection, comparison, specific need, educational, plus separate brand-validation questions). Questions run on each engine at least three times per check date and are logged as counts (k/n) for three separate things: whether the brand is named, whether its own domain is cited, and whether it is recommended. Without a real assistant tool it uses a clearly labelled web-search proxy and never fabricates a platform score.",
  },
  {
    question: "Does adding llms.txt help AI search visibility?",
    answer:
      "Google's documentation says Google Search ignores llms.txt and similar AI text files: they neither help nor hurt Google visibility. No major AI search system has confirmed using it. The skill reports llms.txt as optional and never scores it. It can still generate a short valid one if you want the optionality for non-Google tools.",
  },
  {
    question: "How is it different from paid AI-visibility trackers or other GEO skills?",
    answer:
      "Trackers show a dashboard of mentions; they tell you the score, not what to change. Sage keeps a persistent brand file, explains the evidence behind each finding, gives exact fixes and measures changes honestly. If you use a tracker, its export can be added as a data source.",
  },
  {
    question: "What is seo-geo.md?",
    answer:
      "A plain Markdown file at your project root that acts as the brand's memory: brand snapshot, audience, positioning, canonical facts, voice, profiles, frozen buyer question set, keyword clusters, competitors, access policy, visibility history, probe log, findings, actions, open questions, recheck schedule and experiments log. You can open and edit it at any time.",
  },
  {
    question: "Can I use it for my clients or my own website?",
    answer:
      "Yes. Run it in each client's project folder with its own seo-geo.md. The MIT license lets you use, modify and share it, provided the copyright notice is kept.",
  },
];

export const limits: string[] = [
  "It is a skill: instructions the agent follows, not enforced software.",
  "It reports what it actually checked. Proxies are labelled as proxies, and anything unmeasurable is listed under not measured.",
  "It does not execute JavaScript or collect AI answers by itself; it says what was checked and from which source.",
  "It does not estimate how often buyers ask an AI a question; no assistant publishes that volume. Keyword priority uses a published heuristic, not invented search volume.",
  "It cannot force any AI system to recommend you, and it will not pretend to.",
  "It refuses manipulation: cloaking, hidden text, fake reviews and prompt injection aimed at models.",
];

export const factsStrip = [
  { value: "13", label: "field playbooks", note: "Loaded only when a task needs them." },
  { value: "1", label: "memory file", note: "seo-geo.md, in your project root." },
  { value: "0", label: "scripts or keys", note: "Plain Markdown, run by your agent." },
  { value: "MIT", label: "free and open", note: "Use it, modify it, share it." },
];

/* — The five disciplines: SEO, AEO, GEO, AIO, SXO — */

export interface Discipline {
  key: "seo" | "aeo" | "geo" | "aio" | "sxo";
  name: string;
  full: string;
  verb: string;
  job: string;
  signal: string;
  timeline: string;
}

export const fiveDisciplines: Discipline[] = [
  {
    key: "seo",
    name: "SEO",
    full: "Search Engine Optimization",
    verb: "Found",
    job: "Gets the page found and ranked on Google and Bing: keyword fit, crawlability and a fast, healthy site.",
    signal: "A ranked result on Google and Bing.",
    timeline: "Slow: months, not days. It is the foundation.",
  },
  {
    key: "aeo",
    name: "AEO",
    full: "Answer Engine Optimization",
    verb: "Answered",
    job: "Makes the brand the answer: the answer box, People Also Ask and voice assistants. Answer each question in a short, direct paragraph.",
    signal: "A short, direct answer lifted into the answer box.",
    timeline: "Days to weeks once the page is indexed.",
  },
  {
    key: "geo",
    name: "GEO",
    full: "Generative Engine Optimization",
    verb: "Cited",
    job: "Gets the brand cited when ChatGPT, Perplexity, Gemini, Copilot, Claude or AI Overviews write the answer. Real facts, sources, clear headings, mentions on trusted sites.",
    signal: "A citation or mention inside a generated answer.",
    timeline: "Weeks, tracked with a fixed question set and k/n runs.",
  },
  {
    key: "aio",
    name: "AIO",
    full: "AI Optimization",
    verb: "Remembered",
    job: "Makes sure AI systems remember the brand right: same name, same facts, same entity everywhere, on the site, in schema and on every profile.",
    signal: "Consistent entity facts across site, schema, profiles and third-party sources.",
    timeline: "Ongoing: fact drift is continuous, so recheck on a schedule.",
  },
  {
    key: "sxo",
    name: "SXO",
    full: "Search Experience Optimization",
    verb: "Converted",
    job: "Turns the click into a customer: a fast, mobile-friendly page with one clear next action, legible type and trust at the point of action.",
    signal: "A completed task, signup, enquiry or purchase.",
    timeline: "Fast to move, measurable from the first week.",
  },
];

/* — Answer Readiness Score worksheet (lives in references/visibility-audit.md) — */

export interface ReadinessDimension {
  key: "access" | "answerFit" | "evidence" | "entity" | "presence";
  name: string;
  max: number;
  hint: string;
}

export const readinessDimensions: ReadinessDimension[] = [
  {
    key: "access",
    name: "Access",
    max: 20,
    hint: "Indexable and canonical-clean, search and answer-engine crawlers allowed, content and JSON-LD in server HTML, healthy 200s and a valid sitemap.",
  },
  {
    key: "answerFit",
    name: "Answer fit",
    max: 25,
    hint: "Direct answer in the opening lines, question-shaped headings, self-contained passages, useful lists and tables, intent match, scannable paragraphs.",
  },
  {
    key: "evidence",
    name: "Evidence",
    max: 20,
    hint: "First-hand proof, visible author identity and expertise, claims tied to credible sources, honest dates and trust surfaces.",
  },
  {
    key: "entity",
    name: "Entity",
    max: 20,
    hint: "Valid core schema, complete and live sameAs links, names that agree across profiles, canonical facts that match, a clear description on site.",
  },
  {
    key: "presence",
    name: "Presence",
    max: 15,
    hint: "Brand-validation and buyer questions surface or recommend the brand, the domain is cited, and third-party sources carry it. Marked not measured unless a probe actually ran.",
  },
];

export const readinessSample: Record<ReadinessDimension["key"], number> = {
  access: 17,
  answerFit: 19,
  evidence: 14,
  entity: 13,
  presence: 8,
};

/* — Install routes — */

export interface CommandLine {
  label?: string;
  command: string;
  note?: string;
}

export const quickInstall = [
  {
    id: "npx",
    label: "npx skills",
    kicker: "Any Agent Skills host",
    lines: [
      { label: "Install in this project", command: "npx skills add Chethankumar443/Brand-Sage-Skills" },
      { label: "Or install for every project", command: "npx skills add Chethankumar443/Brand-Sage-Skills --global" },
    ],
    note: "Works with Claude Code, Codex, Cursor, OpenCode, Antigravity and other hosts. Needs Node.js 22.20 or newer for the skills CLI.",
  },
  {
    id: "plugin",
    label: "Claude Code plugin",
    kicker: "Managed installs and updates",
    lines: [
      { label: "Add the marketplace once", command: "claude plugin marketplace add Chethankumar443/Brand-Sage-Skills" },
      { label: "Then install the plugin", command: "claude plugin install sage@sage" },
    ],
    note: "Inside a Claude Code session you can run the same steps as /plugin marketplace add and /plugin install. The plugin wraps the same skill folder.",
  },
  {
    id: "manual",
    label: "Copy by hand",
    kicker: "No Node.js required",
    lines: [
      { label: "Copy this folder into your project", command: "skills/sage/  →  .agents/skills/sage/" },
      { label: "Claude Code projects use", command: ".claude/skills/sage/" },
    ],
    note: "One copy in .agents/skills/ works for Antigravity, OpenCode, Codex and most Agent Skills hosts. Update by replacing the folder.",
  },
];

export const hostPaths = [
  {
    host: "Antigravity (IDE, App, CLI)",
    project: ".agents/skills/sage/",
    global: "~/.gemini/config/skills/sage/ or ~/.agents/skills/sage/",
  },
  {
    host: "OpenCode",
    project: ".opencode/skills/sage/ (also reads .agents/skills/)",
    global: "~/.config/opencode/skills/sage/ or ~/.agents/skills/sage/",
  },
  {
    host: "Claude Code",
    project: ".claude/skills/sage/",
    global: "~/.claude/skills/sage/",
  },
  {
    host: "Codex, Cursor and other Agent Skills hosts",
    project: ".agents/skills/sage/",
    global: "~/.agents/skills/sage/",
  },
];

export const usagePrompts = [
  { job: "Set up or refresh the profile", prompt: "Set up my brand profile from the documents in this folder." },
  { job: "Review the five disciplines", prompt: "Check my site for SEO, AEO, GEO, AIO and SXO. Which link is weakest?" },
  { job: "Keep AI facts straight", prompt: "Make sure AI systems remember my brand facts correctly." },
  { job: "Fix the page experience", prompt: "Why does my landing page not convert? Check it for SXO." },
  { job: "Audit visibility", prompt: "Audit example.com for AI search visibility." },
  { job: "Check crawler access", prompt: "Are ChatGPT and Perplexity allowed in my robots.txt?" },
  { job: "Fix structured data", prompt: "Validate the schema on my pricing page and fix it." },
  { job: "Rewrite for answers", prompt: "Rewrite this page so AI answers can quote it." },
  { job: "Plan a page", prompt: "Write a content brief for 'best payroll software for restaurants'." },
  { job: "Map keywords", prompt: "Find the keywords we should target and map them to pages." },
  { job: "Track buyer questions", prompt: "Build the buyer questions we should track in AI assistants." },
  { job: "Guard a migration", prompt: "We are moving to a new domain next month. What must not break?" },
  { job: "Test a change", prompt: "Did that rewrite actually work? Set up a test." },
  { job: "Refresh the rules", prompt: "Refresh the rules for SEO, AEO, GEO, AIO and SXO. Is this still current?" },
];

export const installFaqs: Faq[] = [
  {
    question: "The skill is installed, but my agent doesn't seem to use it. What now?",
    answer:
      "Start a new session in the project where you installed it, then ask a task in plain language, for example: Set up my brand profile from the documents in this folder. In Claude Code you can also check the skill appears in the slash menu, or run /reload-plugins after installing the plugin. Run npx skills list (or npx skills list --global) to confirm the CLI can see it.",
  },
  {
    question: "npx: command not found, or the skills CLI refuses to run.",
    answer:
      "The skills CLI needs Node.js 22.20 or newer, which ships with npm and npx. Install a current Node.js release, reopen your terminal, and retry. If you cannot install Node.js, use the manual copy route or the Claude Code plugin instead.",
  },
  {
    question: "I installed it twice: as a skill and as the Claude Code plugin. Is that a problem?",
    answer:
      "They load under different names, so nothing breaks, but you only need one. A standalone skill is invoked as /sage; the plugin skill is namespaced as /sage:sage. Keep whichever update path you prefer and remove the other.",
  },
  {
    question: "What is the slash command for the Claude Code plugin?",
    answer:
      "Plugin skills are namespaced by plugin name, so the command is /sage:sage. You rarely need to type it: describe the task in plain language and Claude loads the skill when it matches. With a standalone skill installed through npx skills or a manual copy, the command is /sage.",
  },
  {
    question: "Will updating or reinstalling erase my brand profile?",
    answer:
      "No. seo-geo.md lives in your project root, and reports live in seo-geo-reports/. Updates replace only the skill files. Back up the profile like any other project file; it is plain Markdown.",
  },
  {
    question: "How do I know which version I have?",
    answer:
      "Open the installed SKILL.md and read metadata.version in its frontmatter, or run npx skills list to see the installed skill. The latest release is listed on GitHub. This site documents version 2.3.0, reviewed 17 Dec 2026.",
  },
  {
    question: "Can I install it in more than one agent on the same machine?",
    answer:
      "Yes. npx skills add links the same copy into each agent you select, and one manual copy in .agents/skills/sage/ is read by Antigravity, OpenCode, Codex and most Agent Skills hosts. For Claude Code, the CLI can link its own .claude/skills/ entry to the same files.",
  },
];

export const repoTree = [
  { path: "skills/sage/SKILL.md", note: "hub: rules, routing and quality gate" },
  { path: "skills/sage/references/", note: "13 playbooks and the five-disciplines guide" },
  { path: "skills/sage/assets/seo-geo.template.md", note: "starter template for the brand profile" },
  { path: "site/", note: "Astro source for this website" },
  { path: "docs/", note: "built static site, deployed to Cloudflare Workers" },
  { path: ".claude-plugin/", note: "Claude Code plugin and marketplace manifests" },
  { path: ".agents/plugins/", note: "local plugin listing for compatible hosts" },
  { path: "brand/", note: "brand foundations: voice, story, positioning" },
  { path: "README.md", note: "full documentation, workflow and FAQ" },
  { path: "memory.md", note: "project memory: what changed, decisions and open work" },
  { path: "LICENSE", note: "MIT, © 2026 Chethan Kumar Jagadish Ulavi" },
];
