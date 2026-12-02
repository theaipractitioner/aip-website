// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';
import tailwindcss from '@tailwindcss/vite';

// lastmod only from real dates: a post's own publish date (or its updatedDate
// when it has one). Every other page is left without a lastmod rather than
// stamped with the build date, which would claim a change that did not happen.
const lastmod = new Map();
for (const file of readdirSync('./src/content/blog')) {
  const text = readFileSync(`./src/content/blog/${file}`, 'utf8');
  const date = (key) => text.match(new RegExp(`^${key}:\\s*['"]?([0-9-]{10})`, 'm'))?.[1];
  const best = date('updatedDate') ?? date('publishDate');
  if (best) lastmod.set(`https://theaipractitioner.ai/blog/${file.replace(/\.md$/, '')}/`, best);
}

// https://astro.build/config
export default defineConfig({
  // Canonical URLs and the sitemap both depend on this being set.
  site: 'https://theaipractitioner.ai',

  // Cloudflare Pages serves /about/ and redirects /about to it, so every
  // internal link carries the slash.
  trailingSlash: 'always',

  integrations: [
    // /blog joined the sitemap on 2026-08-29 with the week 34 posts, and
    // /book on 2026-09-01 when it started booking against cal.eu. Every
    // route is now listed, so there is no filter left to apply.
    sitemap({
      serialize(item) {
        const date = lastmod.get(item.url);
        return date ? { ...item, lastmod: date } : item;
      },
    }),
  ],

  vite: {
    plugins: [tailwindcss()]
  }
});