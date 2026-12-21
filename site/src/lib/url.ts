// Canonical production site lives at the Cloudflare Workers host root.
// Astro exposes that base as import.meta.env.BASE_URL; every internal link
// and every absolute URL on the site is built through these two helpers.
const rawBase = import.meta.env.BASE_URL || "/";
const BASE = rawBase.endsWith("/") ? rawBase : `${rawBase}/`;

export const SITE_ORIGIN = "https://brand-sage-skills.chethankumar-ulavi-00075.workers.dev";

export function href(path = ""): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  return `${BASE}${path.replace(/^\/+/, "")}`;
}

export function abs(path = ""): string {
  if (/^https?:/.test(path)) return path;
  return new URL(href(path), `${SITE_ORIGIN}${BASE}`).href;
}

export { BASE };
