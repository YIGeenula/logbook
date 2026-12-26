import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  site: 'https://logbook-phi-eight.vercel.app',
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
    sitemap({ filter: (page) => !page.includes('/tags/') }),
    mdx(),
  ],
  markdown: {
    shikiConfig: {
      theme: 'dracula',
    },
  },
});
