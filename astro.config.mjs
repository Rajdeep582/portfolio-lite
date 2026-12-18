// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * Production URL. Set SITE_URL when deploying (Phase 7), e.g. in Vercel → Settings → Environment Variables,
 * or locally: SITE_URL=https://your-domain npm run build
 */
const site = process.env.SITE_URL ?? 'https://rajdeep-biswas.vercel.app';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'auto' },
  prefetch: false,
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
});
