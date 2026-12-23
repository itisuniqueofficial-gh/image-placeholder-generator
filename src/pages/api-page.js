import { SITE } from '../config/site.js';
import { escapeHtml } from '../utils/escape.js';
import { layout } from './layout.js';

export function renderApiPage(origin = SITE.origin) {
  const canonical = `${SITE.origin}/api`;
  const body = `
  <section class="section">
    <div class="container prose">
      <p class="breadcrumbs"><a href="/">Home</a> / API</p>
      <p class="eyebrow">API</p>
      <h1>Image Placeholder API</h1>
      <p class="lead">A simple, stable URL API for generating SVG placeholder images. No authentication required for public image generation.</p>

      <h2>Generate by dimensions</h2>
      <pre><code>GET ${escapeHtml(origin)}/800x450
GET ${escapeHtml(origin)}/800x450?text=Hello&amp;bg=2563eb&amp;fg=ffffff</code></pre>

      <h2>Generate by query</h2>
      <pre><code>GET ${escapeHtml(origin)}/api/v1/generate?w=800&amp;h=450&amp;text=Hello
GET ${escapeHtml(origin)}/img?w=800&amp;h=450&amp;text=Hello
GET ${escapeHtml(origin)}/svg?w=800&amp;h=450&amp;text=Hello</code></pre>

      <h2>Health check</h2>
      <pre><code>GET ${escapeHtml(origin)}/health
GET ${escapeHtml(origin)}/api/v1/health</code></pre>

      <h2>Response format</h2>
      <ul>
        <li>Image endpoints return <code>image/svg+xml; charset=utf-8</code>.</li>
        <li>Successful image responses include <code>ETag</code>, <code>Cache-Control</code>, and <code>304</code> support.</li>
        <li>Invalid inputs return <code>400</code> with a plain-text message.</li>
        <li>Unsupported methods return <code>405</code>.</li>
      </ul>

      <h2>Recommended integration pattern</h2>
      <p>Build URLs with native URL APIs in your language/runtime. Do not manually concatenate untrusted user input into query strings.</p>
      <pre><code>const url = new URL("${escapeHtml(origin)}/api/v1/generate");
url.searchParams.set("w", "1200");
url.searchParams.set("h", "630");
url.searchParams.set("text", "My Dynamic Title");
url.searchParams.set("bg", "0f172a");
url.searchParams.set("fg", "ffffff");</code></pre>

      <p>See full parameter details in the <a href="/docs">documentation</a> and real-world usage in <a href="/examples">examples</a>.</p>
    </div>
  </section>`;

  return layout({
    title: 'API – Image Placeholder Generator',
    description: 'Simple URL API for generating SVG placeholder images. Endpoints, response behavior, and integration guidance.',
    canonical,
    path: '/api',
    body,
    structuredData: [
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE.origin + '/' }, { '@type': 'ListItem', position: 2, name: 'API', item: canonical }] },
    ],
  });
}
