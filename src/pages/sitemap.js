import { SITE } from '../config/site.js';
import { getGuideSlugs } from './guides/index.js';

function isoDate(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

export function renderSitemapXml() {
  const lastmod = isoDate();
  const staticPaths = [
    '/',
    '/docs',
    '/api',
    '/examples',
    '/presets',
    '/guides',
  ];
  const guidePaths = getGuideSlugs().map((s) => `/guides/${s}`);
  const urls = [...staticPaths, ...guidePaths].map((path) => {
    const loc = new URL(path, SITE.origin).toString();
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${path === '/' ? 'weekly' : 'monthly'}</changefreq>\n    <priority>${path === '/' ? '1.0' : '0.8'}</priority>\n  </url>`;
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
}

export function renderRobotsTxt() {
  return `User-agent: *
Allow: /

# Utility endpoints (not useful as search landing pages)
Disallow: /health
Disallow: /api/v1/health

Sitemap: ${SITE.origin}/sitemap.xml
`;
}
