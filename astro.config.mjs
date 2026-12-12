// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const shouldIncludeInSitemap = (page) => {
  const pathname = new URL(page).pathname.replace(/\/$/, '') || '/';

  if (pathname === '/books' || pathname === '/papers' || pathname === '/podcast') return false;
  if (pathname === '/career' || pathname.startsWith('/career/')) return false;
  if (pathname === '/research') return false;
  // Preserve this withdrawn case as a directly accessible draft, outside discovery.
  if (pathname === '/work/designing-decision-systems-under-uncertainty') return false;
  // Keep the directly accessible Audible draft out of discovery during review.
  if (pathname.startsWith('/research/field-studies')) return false;
  if (pathname.startsWith('/research/papers')) return false;

  return true;
};

// https://astro.build/config
export default defineConfig({
  site: 'https://amidthenoise.com',
  integrations: [sitemap({ filter: shouldIncludeInSitemap })],
});
