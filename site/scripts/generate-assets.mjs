import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import pngToIco from "png-to-ico";

const root = path.resolve(import.meta.dirname, "..");
const publicDir = path.join(root, "public");
const assetsDir = path.resolve(root, "..", "assets");
fs.mkdirSync(publicDir, { recursive: true });
fs.mkdirSync(assetsDir, { recursive: true });

const LOGO_PATH =
  "M1000 550L1000 750A50 50 0 0 1 950 800A50 50 0 0 1 900 750L900 650A50 50 0 0 0 850 600L750 600A50 50 0 0 0 700 650A50 50 0 0 0 750 700A50 50 0 0 1 800 750A50 50 0 0 1 750 800A50 50 0 0 1 700 750A50 50 0 0 0 650 700A50 50 0 0 0 600 750L600 850A50 50 0 0 0 650 900L750 900A50 50 0 0 1 800 950A50 50 0 0 1 750 1000L550 1000A50 50 0 0 1 500 950L500 750A50 50 0 0 1 550 700A50 50 0 0 0 600 650A50 50 0 0 1 650 600A50 50 0 0 0 700 550A50 50 0 0 1 750 500L950 500A50 50 0 0 1 1000 550Z";
const VIEWBOX = "450 450 600 600";
const PAPER = "#f2f4ec";
const PAPER_DEEP = "#e7ebdf";
const GREEN = "#123b2c";
const GREEN_DEEP = "#0c2a1f";
const INK = "#1d1c1a";
const INK_SOFT = "#4d4a43";
const BRASS = "#c19a55";
const BRASS_SOFT = "#e0c48d";
const MINT = "#cfe0d2";
const RED = "#b03a2a";

/* ---------- favicon.svg ---------- */
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VIEWBOX}" width="64" height="64">
  <rect x="460" y="460" width="580" height="580" rx="120" fill="${GREEN}"/>
  <path d="${LOGO_PATH}" fill="${PAPER}"/>
</svg>
`;
fs.writeFileSync(path.join(publicDir, "favicon.svg"), faviconSvg, "utf8");

const iconSvg = (size) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VIEWBOX}" width="${size}" height="${size}">
  <rect x="450" y="450" width="600" height="600" fill="${GREEN}"/>
  <path d="${LOGO_PATH}" fill="${PAPER}"/>
</svg>`;

async function png(svg, size) {
  return sharp(Buffer.from(svg)).resize(size, size).png().toBuffer();
}

const icon192 = await png(iconSvg(192), 192);
const icon512 = await png(iconSvg(512), 512);
const apple180 = await png(iconSvg(180), 180);
fs.writeFileSync(path.join(publicDir, "icon-192.png"), icon192);
fs.writeFileSync(path.join(publicDir, "icon-512.png"), icon512);
fs.writeFileSync(path.join(publicDir, "apple-touch-icon.png"), apple180);

const icoSizes = await Promise.all([16, 32, 48].map((s) => png(iconSvg(s), s)));
const ico = await pngToIco(icoSizes);
fs.writeFileSync(path.join(publicDir, "favicon.ico"), ico);

/* ---------- og-image.png (1200 x 630) ---------- */
const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${PAPER}"/>
  <rect x="0" y="0" width="1200" height="14" fill="${GREEN}"/>
  <g transform="translate(72 78)">
    <rect x="0" y="0" width="104" height="104" rx="22" fill="${GREEN}"/>
    <g transform="translate(-80.5 -80.5) scale(0.256)">
      <path d="${LOGO_PATH}" fill="${PAPER}"/>
    </g>
  </g>
  <text x="200" y="140" font-family="Georgia, 'Times New Roman', serif" font-size="58" fill="${INK}">Sage</text>
  <text x="202" y="176" font-family="Arial, Helvetica, sans-serif" font-size="18" letter-spacing="2.6" fill="${GREEN}">SEO · AEO · GEO · AIO · SXO</text>
  <text x="72" y="292" font-family="Georgia, 'Times New Roman', serif" font-size="68" fill="${INK}">Be the answer.</text>
  <text x="72" y="364" font-family="Georgia, 'Times New Roman', serif" font-size="68" fill="${GREEN}">Keep the record.</text>
  <line x1="72" y1="418" x2="1128" y2="418" stroke="${GREEN}" stroke-opacity="0.22" stroke-width="1.5"/>
  <text x="72" y="470" font-family="Arial, Helvetica, sans-serif" font-size="24" fill="${INK_SOFT}">A free, MIT-licensed Agent Skill with one living brand profile,</text>
  <text x="72" y="504" font-family="Arial, Helvetica, sans-serif" font-size="24" fill="${INK_SOFT}">seo-geo.md, and an honest record of what was checked.</text>
  <g font-family="Arial, Helvetica, sans-serif" font-size="17" fill="${GREEN}">
    <text x="72" y="568">Found</text>
    <text x="150" y="568" fill="${BRASS}">/</text>
    <text x="172" y="568">Answered</text>
    <text x="280" y="568" fill="${BRASS}">/</text>
    <text x="302" y="568">Cited</text>
    <text x="362" y="568" fill="${BRASS}">/</text>
    <text x="384" y="568">Remembered</text>
    <text x="510" y="568" fill="${BRASS}">/</text>
    <text x="532" y="568">Converted</text>
  </g>
  <text x="1128" y="568" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="17" fill="${INK_SOFT}">brand-sage-skills.chethankumar-ulavi-00075.workers.dev</text>
  <circle cx="1116" cy="116" r="78" fill="none" stroke="${BRASS}" stroke-width="2"/>
  <circle cx="1116" cy="116" r="66" fill="none" stroke="${BRASS}" stroke-width="1"/>
  <text x="1116" y="112" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="25" fill="${GREEN}">v2.3.0</text>
  <text x="1116" y="138" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="13" letter-spacing="1.6" fill="${GREEN}">REVIEWED 2026</text>
</svg>`;
await sharp(Buffer.from(ogSvg)).png().toFile(path.join(publicDir, "og-image.png"));

/* ---------- site.webmanifest ---------- */
const manifest = {
  name: "Sage: Be the answer. Keep the record.",
  short_name: "Sage",
  description:
    "Free, MIT-licensed Agent Skill for SEO, AEO, GEO, AIO and SXO with a persistent brand profile in seo-geo.md.",
  start_url: "/",
  scope: "/",
  display: "standalone",
  background_color: PAPER,
  theme_color: GREEN,
  icons: [
    { src: "icon-192.png", sizes: "192x192", type: "image/png" },
    { src: "icon-512.png", sizes: "512x512", type: "image/png" },
  ],
};
fs.writeFileSync(path.join(publicDir, "site.webmanifest"), JSON.stringify(manifest, null, 2) + "\n", "utf8");

/* ---------- robots.txt ---------- */
fs.writeFileSync(
  path.join(publicDir, "robots.txt"),
  `# Sage: https://brand-sage-skills.chethankumar-ulavi-00075.workers.dev/
User-agent: *
Allow: /

Sitemap: https://brand-sage-skills.chethankumar-ulavi-00075.workers.dev/sitemap.xml
# Plain text for assistants: https://brand-sage-skills.chethankumar-ulavi-00075.workers.dev/llms.txt
`,
  "utf8"
);

/* ---------- .nojekyll ---------- */
fs.writeFileSync(path.join(publicDir, ".nojekyll"), "", "utf8");

/* ---------- README wordmark, banner and demo frames ---------- */
const readmeLogo = `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="220" viewBox="0 0 720 220" role="img" aria-label="Sage, a free SEO, AEO, GEO, AIO and SXO Agent Skill">
  <g transform="translate(108 28)">
    <rect x="0" y="0" width="108" height="108" rx="24" fill="${GREEN}"/>
    <g transform="translate(-83.6 -83.6) scale(0.266)">
      <path d="${LOGO_PATH}" fill="${PAPER}"/>
    </g>
  </g>
  <text x="240" y="106" font-family="Georgia, 'Times New Roman', serif" font-size="88" fill="${INK}">Sage</text>
  <text x="360" y="164" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="25" fill="${INK_SOFT}">Be the answer. <tspan fill="${GREEN}">Keep the record.</tspan></text>
  <text x="360" y="202" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="13" letter-spacing="3" fill="${GREEN}">SEO · AEO · GEO · AIO · SXO</text>
</svg>
`;
fs.writeFileSync(path.join(assetsDir, "readme-logo.svg"), readmeLogo, "utf8");

const readmeBanner = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="420" viewBox="0 0 1280 420" role="img" aria-label="Sage: found, answered, cited, remembered, converted">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${GREEN_DEEP}"/>
      <stop offset="1" stop-color="${GREEN}"/>
    </linearGradient>
  </defs>
  <rect width="1280" height="420" rx="26" fill="url(#bg)"/>
  <g opacity="0.12" stroke="${PAPER}" stroke-width="1">
    <path d="M0 70H1280M0 140H1280M0 210H1280M0 280H1280M0 350H1280"/>
  </g>
  <g transform="translate(68 62)">
    <rect x="0" y="0" width="122" height="122" rx="28" fill="${PAPER}"/>
    <g transform="translate(-94.5 -94.5) scale(0.3)">
      <path d="${LOGO_PATH}" fill="${GREEN}"/>
    </g>
  </g>
  <text x="222" y="118" font-family="Georgia, 'Times New Roman', serif" font-size="64" fill="${PAPER}">Sage</text>
  <text x="224" y="160" font-family="Arial, Helvetica, sans-serif" font-size="17" letter-spacing="3" fill="${BRASS_SOFT}">SEO · AEO · GEO · AIO · SXO</text>
  <text x="68" y="272" font-family="Georgia, 'Times New Roman', serif" font-size="49" fill="${PAPER}">Be the answer. <tspan fill="${BRASS_SOFT}">Keep the record.</tspan></text>
  <text x="70" y="316" font-family="Arial, Helvetica, sans-serif" font-size="20" fill="${MINT}">A free, MIT-licensed Agent Skill. One living brand profile: seo-geo.md.</text>
  <g transform="translate(68 356)" font-family="Arial, Helvetica, sans-serif" font-size="16">
    <rect x="0" y="-22" width="112" height="38" rx="19" fill="${BRASS}"/>
    <text x="56" y="3" text-anchor="middle" fill="${GREEN_DEEP}">Found</text>
    <rect x="126" y="-22" width="146" height="38" rx="19" fill="none" stroke="${MINT}" stroke-opacity="0.5"/>
    <text x="199" y="3" text-anchor="middle" fill="${MINT}">Answered</text>
    <rect x="286" y="-22" width="112" height="38" rx="19" fill="none" stroke="${MINT}" stroke-opacity="0.5"/>
    <text x="342" y="3" text-anchor="middle" fill="${MINT}">Cited</text>
    <rect x="412" y="-22" width="196" height="38" rx="19" fill="none" stroke="${MINT}" stroke-opacity="0.5"/>
    <text x="510" y="3" text-anchor="middle" fill="${MINT}">Remembered</text>
    <rect x="622" y="-22" width="158" height="38" rx="19" fill="none" stroke="${MINT}" stroke-opacity="0.5"/>
    <text x="701" y="3" text-anchor="middle" fill="${MINT}">Converted</text>
  </g>
  <g transform="translate(1038 62)" fill="none" stroke="${BRASS}" opacity="0.85">
    <circle cx="96" cy="96" r="92" stroke-width="2.4"/>
    <circle cx="96" cy="96" r="80" stroke-width="1"/>
    <text x="96" y="89" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="29" fill="${BRASS_SOFT}" stroke="none">Sage</text>
    <text x="96" y="116" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="12" letter-spacing="2" fill="${BRASS_SOFT}" stroke="none">v2.3.0 · 2026</text>
  </g>
</svg>
`;
fs.writeFileSync(path.join(assetsDir, "readme-banner.svg"), readmeBanner, "utf8");

/* ---------- README demo GIF (terminal replay, 960 x 540) ---------- */
// Frames are rendered with sharp from SVG and encoded with gifenc.
const { default: gifenc } = await import("gifenc");
const { GIFEncoder, quantize, applyPalette } = gifenc;

const W = 960;
const H = 540;
const steps = [
  { user: "Set up my brand profile from the documents in this folder.", lines: [] },
  {
    user: "Set up my brand profile from the documents in this folder.",
    lines: ["Reading 6 brand documents in this repo...", "Found: positioning, pricing, founder notes, 3 case studies."],
  },
  {
    user: "Set up my brand profile from the documents in this folder.",
    lines: [
      "Reading 6 brand documents in this repo...",
      "Found: positioning, pricing, founder notes, 3 case studies.",
      "Writing seo-geo.md: 16 sections, 11 canonical facts.",
      "3 gaps need you: primary URL, top 2 competitors, brand spelling.",
    ],
  },
  {
    user: "Audit example.com for SEO, AEO, GEO, AIO and SXO.",
    lines: [
      "Loaded seo-geo.md (rule zero).",
      "Checking raw HTML, robots.txt, JSON-LD and answer fit...",
      "Evidence ledger: E1..E14. Every finding cites an ID.",
      "Answer Readiness Score: 71/100 (out of 85 measured).",
      "Weakest link: SXO. One clear next action, trust beside it.",
      "Updated seo-geo.md: history, findings, actions, recheck +30d.",
    ],
  },
];

function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function terminalSvg(step) {
  const lines = step.lines;
  const lineEls = lines
    .map((l, i) => {
      const isAsk = i === lines.length - 1 && step.lines.length >= 4;
      const fill = isAsk ? BRASS_SOFT : l.startsWith("Found:") || l.startsWith("Loaded") || l.startsWith("Updated") ? MINT : "#e9ede4";
      const bold = isAsk || l.startsWith("Answer Readiness") ? 'font-weight="bold"' : "";
      return `<text x="46" y="${260 + i * 38}" font-family="Consolas, 'Courier New', monospace" font-size="20" fill="${fill}" ${bold}>${esc(l)}</text>`;
    })
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${PAPER}"/>
  <rect x="42" y="34" width="${W - 84}" height="${H - 72}" rx="18" fill="${GREEN_DEEP}"/>
  <rect x="42" y="34" width="${W - 84}" height="46" rx="18" fill="#183c30"/>
  <circle cx="76" cy="57" r="6" fill="${RED}"/>
  <circle cx="98" cy="57" r="6" fill="${BRASS}"/>
  <circle cx="120" cy="57" r="6" fill="#7fa88d"/>
  <text x="${W / 2}" y="63" text-anchor="middle" font-family="Consolas, 'Courier New', monospace" font-size="16" fill="${MINT}">sage · your-project</text>
  <text x="46" y="128" font-family="Consolas, 'Courier New', monospace" font-size="19" fill="${BRASS_SOFT}">you</text>
  <text x="98" y="128" font-family="Consolas, 'Courier New', monospace" font-size="20" fill="${PAPER}">${esc(step.user)}</text>
  <text x="46" y="182" font-family="Consolas, 'Courier New', monospace" font-size="19" fill="${BRASS_SOFT}">sage</text>
  <text x="98" y="182" font-family="Consolas, 'Courier New', monospace" font-size="20" fill="${lines.length ? MINT : "#5f8272"}">${lines.length ? "Working from seo-geo.md and live pages." : "Ready."}</text>
  ${lines.length ? `<line x1="46" y1="204" x2="${W - 46}" y2="204" stroke="${MINT}" stroke-opacity="0.18"/>` : ""}
  ${lineEls}
  <text x="${W / 2}" y="${H - 16}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="13" fill="${INK_SOFT}">Sage · a free Agent Skill for SEO, AEO, GEO, AIO and SXO</text>
</svg>`;
}

const gif = GIFEncoder();
for (const [index, step] of steps.entries()) {
  const rgba = await sharp(Buffer.from(terminalSvg(step))).ensureAlpha().raw().toBuffer();
  const palette = quantize(rgba, 256);
  const indexed = applyPalette(rgba, palette);
  gif.writeFrame(indexed, W, H, { palette, delay: index === steps.length - 1 ? 2600 : 1900 });
}
gif.finish();
fs.writeFileSync(path.join(assetsDir, "readme-demo.gif"), gif.bytes());

console.log("Generated public assets and README assets.");
