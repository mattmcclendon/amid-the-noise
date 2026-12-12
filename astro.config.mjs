// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fg from 'fast-glob';
import matter from 'gray-matter';
import { readFileSync } from 'node:fs';

// Build the exclusion set from the same Markdown frontmatter used by the site.
// Drafts, unlisted pieces, and scheduled publications must not be suggested
// for crawling before they become part of the public collection.
const nonIndexablePages = new Set();
const now = Date.now();
for (const file of fg.sync('src/pages/**/*.{md,mdx}', { onlyFiles: true })) {
  const metadata = matter(readFileSync(file, 'utf8')).data;
  const scheduled = metadata.pubDate ?? metadata.date;
  const isFuture = scheduled && new Date(scheduled).getTime() > now;
  if (!metadata.draft && !metadata.unlisted && !isFuture) continue;

  const route = '/' + file
    .replace(/^src\/pages\//, '')
    .replace(/\.(md|mdx)$/, '')
    .replace(/\/index$/, '');
  nonIndexablePages.add(route.replace(/\/$/, '') || '/');
}

const shouldIncludeInSitemap = (page) => {
  const pathname = new URL(page).pathname.replace(/\/$/, '') || '/';

  if (nonIndexablePages.has(pathname)) return false;
  if (pathname === '/books' || pathname === '/papers' || pathname === '/podcast') return false;
  if (pathname === '/career' || pathname.startsWith('/career/')) return false;
  if (pathname === '/research') return false;
  if (pathname.startsWith('/research/field-studies')) return false;
  if (pathname.startsWith('/research/papers')) return false;
  return true;
};

export default defineConfig({
  site: 'https://amidthenoise.com',
  integrations: [sitemap({ filter: shouldIncludeInSitemap })],
});
