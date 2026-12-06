// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.thedigitalincomeedit.com',
  // Canonical URL form is no trailing slash (decided Sep 2026). Without this,
  // the sitemap emits /learn/foo/ while the layouts emit /learn/foo as the
  // canonical. Google reads that contradiction as a duplicate and drops the
  // page — it cost us all 26 /learn/ articles.
  trailingSlash: 'never',
  // Course pages are noindex,nofollow (CourseLayout). A noindex URL listed in
  // the sitemap is a contradictory signal to every crawler that reads both —
  // including Pinterest's. Filter them out. The waitlist page canonicals to
  // /shop/weekend-ecosystem, so it doesn't belong in the sitemap either.
  // Match on the path, not on a slash-terminated substring: with
  // trailingSlash 'never' the course index is /weekend-ecosystem with no
  // slash, and a '/weekend-ecosystem/' test lets it through. This one
  // condition covers the index, the modules and the waitlist, and leaves
  // /shop/weekend-ecosystem alone.
  integrations: [sitemap({
    // The While-You-Sleep Storefront™ buyer website is private (studio-<key>): never in the sitemap.
    // The Faceless Team™ buyer website is private too (team-<key>).
    filter: (page) => {
      const p = new URL(page).pathname;
      const noindexUtilityPages = ['/brand-reference', '/header-options', '/ig'];

      return !p.startsWith('/weekend-ecosystem')
        && !noindexUtilityPages.some((prefix) => p === prefix || p.startsWith(`${prefix}/`))
        && !p.includes('/while-you-sleep-storefront/studio-')
        && !p.includes('/while-you-sleep-storefront/jodie-inbox-')
        && !p.startsWith('/shop/the-faceless-team');
    },
  })],
  redirects: {
    '/shop/plr-vault': '/shop',
    '/shop/pretty-and-paid-plr-vault': '/shop',
    '/go/pretty-and-paid-plr-vault': '/shop',
    '/learn/stuck-four-steps-earlier': '/learn/digital-products-guide',
  },
});
