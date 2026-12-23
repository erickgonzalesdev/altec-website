import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://altecusa.com',
  // For Cloudflare Pages static deployment
  // Add @astrojs/cloudflare adapter later if SSR needed for Halo integrations
  output: 'static',
});
