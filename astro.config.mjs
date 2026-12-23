import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://altecusa.com',
  // Static output for Cloudflare Workers assets.
  // Add @astrojs/cloudflare later if SSR is needed for Halo integrations.
  output: 'static',
});
