// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// Canonical site: https://brand-sage-skills.chethankumar-ulavi-00075.workers.dev/
// `astro build` writes the static site straight into ../docs.
// docs/ is deployed to Cloudflare Workers and mirrored to GitHub Pages.
export default defineConfig({
  site: 'https://brand-sage-skills.chethankumar-ulavi-00075.workers.dev',
  base: '/',
  trailingSlash: 'always',
  outDir: '../docs',
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
