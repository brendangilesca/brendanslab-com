import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import remarkSoftBreaks from './src/utils/remark-soft-breaks.mjs';

export default defineConfig({
  // Staged on GitHub Pages until brendanslab.com DNS is pointed.
  // When ready to switch to custom domain:
  //   1. Change `site` to 'https://brendanslab.com'
  //   2. Remove `base`
  //   3. Add `public/CNAME` containing `brendanslab.com`
  site: 'https://brendangilesca.github.io',
  base: '/brendanslab-com',
  integrations: [mdx(), sitemap()],
  markdown: {
    remarkPlugins: [remarkSoftBreaks],
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
