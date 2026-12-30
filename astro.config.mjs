// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://sahdacantik.github.io',
  base: '/portfolio_sahda',
  integrations: [react(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
    // Pre-bundled at startup so the dev server never serves a stale copy to the React components.
    optimizeDeps: { include: ['motion/react'] },
  },
});
