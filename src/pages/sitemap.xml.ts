import type { APIRoute } from 'astro';
import { site } from '../config/site';
import { servicePages } from '../data/services';

const staticPaths = [
  '/',
  '/about-us',
  '/contact',
  '/support',
  '/support/help-desk',
  '/blog',
  '/it-services',
];

export const GET: APIRoute = () => {
  const urls = [...staticPaths, ...servicePages.map((page) => `/it-services/${page.slug}`)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((path) => `  <url><loc>${site.url}${path}</loc></url>`).join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
