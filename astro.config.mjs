// @ts-check
import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Used for canonical, og:image and the sitemap; edited in the admin panel under Profile.
const { site } = JSON.parse(readFileSync(new URL('./src/data/content.json', import.meta.url), 'utf8'));
const SITE = process.env.SITE_URL ?? site.url;

export default defineConfig({
  site: SITE,
  output: 'static',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
