import type { APIRoute } from "astro";
import { site } from "@/data/site";
import { abs } from "@/lib/url";

export const GET: APIRoute = () => {
  const urls = [
    { loc: abs(""), priority: "1.0", changefreq: "monthly" },
    { loc: abs("install/"), priority: "0.9", changefreq: "monthly" },
    { loc: abs("playbooks/"), priority: "0.8", changefreq: "monthly" },
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${site.lastReviewed}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>
`;
  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
