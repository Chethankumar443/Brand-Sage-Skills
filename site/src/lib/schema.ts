import {
  playbooks,
  site,
  faqs,
  installFaqs,
  type Faq,
} from "@/data/site";
import { abs } from "@/lib/url";

type Json = Record<string, unknown>;

const AUTHOR_ID = `${site.home}#author`;
const WEBSITE_ID = `${site.home}#website`;
const SOFTWARE_ID = `${site.home}#software`;
const OG_IMAGE = abs("og-image.png");

function person(): Json {
  return {
    "@type": "Person",
    "@id": AUTHOR_ID,
    name: site.author.name,
    url: site.author.github,
    sameAs: [site.author.github],
    email: `mailto:${site.author.email}`,
  };
}

function website(): Json {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: site.home,
    name: site.name,
    alternateName: site.skillId,
    description: site.longDescription,
    inLanguage: "en",
    publisher: { "@id": AUTHOR_ID },
  };
}

function software(): Json {
  return {
    "@type": "SoftwareApplication",
    "@id": SOFTWARE_ID,
    name: site.name,
    alternateName: site.skillId,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "SEO, AEO, GEO, AIO and SXO Agent Skill",
    operatingSystem:
      "Any Agent Skills host: Claude Code, Codex, Cursor, OpenCode, Antigravity",
    description: site.longDescription,
    url: site.home,
    downloadUrl: site.repo,
    codeRepository: site.repo,
    softwareVersion: site.version,
    datePublished: site.lastReviewed,
    dateModified: site.lastReviewed,
    license: site.licenseUrl,
    isAccessibleForFree: true,
    encodingFormat: "text/markdown",
    softwareRequirements:
      "An agent that can read and write files and fetch web pages. No scripts, API keys or accounts are required.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    author: { "@id": AUTHOR_ID },
    publisher: { "@id": AUTHOR_ID },
    keywords:
      "AEO, GEO, SEO, Answer Engine Optimization, Generative Engine Optimization, AI search visibility, AI Overviews, ChatGPT visibility, Agent Skills, Claude Code skill, Codex skill, brand profile, seo-geo.md",
  };
}

function faqPage(items: Faq[], url: string, name: string): Json {
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    url: `${url}#faq`,
    name,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

function breadcrumb(pageUrl: string, pageName: string): Json {
  return {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Overview",
        item: site.home,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: pageName,
        item: pageUrl,
      },
    ],
  };
}

export type PageKey = "home" | "install" | "playbooks" | "notFound";

export function buildGraph(options: {
  page: PageKey;
  title: string;
  description: string;
  path?: string; // e.g. "" | "install/" | "playbooks/"
  noindex?: boolean;
}): Json {
  const { page, title, description, path = "", noindex = false } = options;
  const pageUrl = abs(path);
  const graph: Json[] = [website(), software(), person()];

  const pageNode: Json = {
    "@type": page === "playbooks" ? "CollectionPage" : "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: title,
    description,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": SOFTWARE_ID },
    author: { "@id": AUTHOR_ID },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: OG_IMAGE,
      width: 1200,
      height: 630,
    },
    datePublished: site.lastReviewed,
    dateModified: site.lastReviewed,
  };

  if (noindex) {
    pageNode.isPartOf = { "@id": WEBSITE_ID };
  }

  if (page === "install" || page === "playbooks") {
    pageNode.breadcrumb = { "@id": `${pageUrl}#breadcrumb` };
    graph.push(breadcrumb(pageUrl, page === "install" ? "Install & update" : "Playbooks"));
  }

  if (page === "playbooks") {
    pageNode.mainEntity = {
      "@type": "ItemList",
      "@id": `${pageUrl}#playbook-list`,
      numberOfItems: playbooks.length,
      itemListOrder: "https://schema.org/ItemListOrderAscending",
      itemListElement: playbooks.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${pageUrl}#${p.slug}`,
        item: {
          "@type": "CreativeWork",
          "@id": `${pageUrl}#${p.slug}`,
          name: p.title,
          alternateName: `references/${p.file}`,
          description: `${p.when} Output: ${p.output}`,
          isPartOf: { "@id": `${SOFTWARE_ID}` },
          creator: { "@id": AUTHOR_ID },
          url: `${pageUrl}#${p.slug}`,
        },
      })),
    };
  }

  graph.push(pageNode);

  if (page === "home") {
    graph.push(faqPage(faqs, site.home, "Frequently asked questions about Sage"));
  }

  if (page === "install") {
    graph.push(
      faqPage(installFaqs, pageUrl, "Install and update questions"),
      {
        "@type": "HowTo",
        "@id": `${pageUrl}#howto`,
        name: "How to install Sage",
        description:
          "Install the free, MIT-licensed Sage Agent Skill for SEO, AEO, GEO, AIO and SXO with npx skills, the Claude Code plugin marketplace, or a manual copy.",
        totalTime: "PT1M",
        tool: [{ "@id": SOFTWARE_ID }],
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Open your project folder",
            text: "Open a terminal in the project whose brand documents your agent should read. The skill and your seo-geo.md profile live with that project.",
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Install the skill",
            text: "Run npx skills add Chethankumar443/Brand-Sage-Skills for any Agent Skills host, or add and install the Claude Code plugin from the marketplace. You can also copy the skill folder by hand.",
            url: `${pageUrl}#skills-cli`,
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "Pick your agents",
            text: "When the skills CLI asks which agents to link, select the hosts you use, such as Claude Code, Codex, Cursor, OpenCode or Antigravity. Add --global to install for every project.",
          },
          {
            "@type": "HowToStep",
            position: 4,
            name: "Ask for your brand profile",
            text: "Start a new agent session and ask: Set up my brand profile from the documents in this folder. The skill reads your documents, asks only for real gaps, and writes seo-geo.md.",
          },
        ],
      },
    );
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
