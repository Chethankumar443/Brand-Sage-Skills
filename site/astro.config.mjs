// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages user site: https://chethankumar443.github.io/
// `astro build` writes the static site straight into ../docs.
// The root Pages repo deploys that build from GitHub Actions.
export default defineConfig({
  site: 'https://chethankumar443.github.io',
  base: '/',
  trailingSlash: 'always',
  outDir: '../docs',
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
