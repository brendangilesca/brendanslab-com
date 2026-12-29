import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import remarkSoftBreaks from './src/utils/remark-soft-breaks.mjs';

export default defineConfig({
  site: 'https://brendanslab.com',
  integrations: [mdx(), sitemap()],
  markdown: {
    remarkPlugins: [remarkSoftBreaks],
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
