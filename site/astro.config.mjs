// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages project site: https://chethankumar443.github.io/Brand-Sage-Skills/
// `astro build` writes the static site straight into ../docs (committed, served by Pages).
export default defineConfig({
  site: 'https://chethankumar443.github.io',
  base: '/Brand-Sage-Skills',
  trailingSlash: 'always',
  outDir: '../docs',
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
