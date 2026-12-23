import { SITE } from '../config/site.js';
import { escapeHtml } from '../utils/escape.js';
import { layout } from './layout.js';

export function renderDocs(origin = SITE.origin) {
  const canonical = `${SITE.origin}/docs`;
  const body = `
  <section class="section">
    <div class="container prose">
      <p class="breadcrumbs"><a href="/">Home</a> / Docs</p>
      <p class="eyebrow">Documentation</p>
      <h1>Developer documentation</h1>
      <p class="lead">The Image Placeholder Generator creates SVG placeholder images from a URL. Use it in HTML, CSS, Markdown, design prototypes, or any app that can load an image.</p>

      <h2>Base URL</h2>
      <pre><code>${escapeHtml(SITE.origin)}</code></pre>

      <h2>Quick examples</h2>
      <pre><code>${escapeHtml(origin)}/600x400
${escapeHtml(origin)}/1200x630?text=Blog+Cover&bg=0f172a&fg=ffffff
${escapeHtml(origin)}/api/v1/generate?w=800&h=450&text=Hello&font=mono</code></pre>

      <h2>Endpoints</h2>
      <div class="endpoint-list mt-16">
        <div class="endpoint"><span class="method">GET</span><div><div class="path">/{width}x{height}</div><p class="desc">Generate an SVG placeholder by dimensions.</p></div></div>
        <div class="endpoint"><span class="method">GET</span><div><div class="path">/{size}</div><p class="desc">Square shorthand. <code>/512</code> is the same as <code>/512x512</code>.</p></div></div>
        <div class="endpoint"><span class="method">GET</span><div><div class="path">/img?w={w}&amp;h={h}</div><p class="desc">Query-based generation endpoint.</p></div></div>
        <div class="endpoint"><span class="method">GET</span><div><div class="path">/svg?w={w}&amp;h={h}</div><p class="desc">Alias for <code>/img</code>.</p></div></div>
        <div class="endpoint"><span class="method">GET</span><div><div class="path">/api/v1/generate?w={w}&amp;h={h}</div><p class="desc">Versioned API endpoint for generation.</p></div></div>
        <div class="endpoint"><span class="method">GET</span><div><div class="path">/health</div><p class="desc">Health check (JSON).</p></div></div>
      </div>

      <h2>Parameters</h2>
      <div class="table-wrap mt-16">
        <table>
          <thead><tr><th>Parameter</th><th>Type</th><th>Default</th><th>Description</th></tr></thead>
          <tbody>
            <tr><td><code>w</code></td><td>integer</td><td>600 (query endpoints)</td><td>Width in pixels (1–4000).</td></tr>
            <tr><td><code>h</code></td><td>integer</td><td>400 (query endpoints)</td><td>Height in pixels (1–4000).</td></tr>
            <tr><td><code>text</code></td><td>string</td><td><code>{w} × {h}</code></td><td>Custom text. Max 200 characters. Wrapped and scaled to fit.</td></tr>
            <tr><td><code>bg</code></td><td>hex</td><td><code>E5E7EB</code></td><td>Background color (3/4/6/8 hex digits, <code>#</code> optional).</td></tr>
            <tr><td><code>fg</code></td><td>hex</td><td>auto</td><td>Text color. Auto-selected for contrast when omitted.</td></tr>
            <tr><td><code>font</code></td><td>enum</td><td><code>sans</code></td><td><code>sans</code>, <code>serif</code>, <code>mono</code>.</td></tr>
            <tr><td><code>weight</code></td><td>number/string</td><td><code>600</code></td><td>100–900 or <code>normal</code>/<code>bold</code>.</td></tr>
            <tr><td><code>fs</code></td><td>number</td><td>auto</td><td>Font size in px (6–500). Auto-fit when omitted.</td></tr>
            <tr><td><code>lines</code></td><td>integer</td><td>auto</td><td>Max text lines (1–20).</td></tr>
            <tr><td><code>align</code></td><td>enum</td><td><code>center</code></td><td><code>left</code>, <code>center</code>, <code>right</code>.</td></tr>
            <tr><td><code>pattern</code></td><td>enum</td><td>none</td><td><code>dots</code>, <code>grid</code>, <code>diagonal</code>, <code>cross</code>, <code>checker</code>.</td></tr>
            <tr><td><code>radius</code></td><td>integer</td><td><code>0</code></td><td>Corner radius in px.</td></tr>
            <tr><td><code>transparent</code></td><td>boolean</td><td><code>false</code></td><td>Transparent background when <code>1</code>/<code>true</code>.</td></tr>
            <tr><td><code>format</code></td><td>enum</td><td><code>svg</code></td><td>Output format. Currently <code>svg</code>.</td></tr>
            <tr><td><code>nocache</code></td><td>boolean</td><td><code>false</code></td><td>Disable immutable caching for debugging.</td></tr>
          </tbody>
        </table>
      </div>

      <h2>URL encoding notes</h2>
      <ul>
        <li>Use standard URL encoding for query values (spaces as <code>%20</code> or <code>+</code>).</li>
        <li>Hex colors can be passed as <code>bg=eeeeee</code> or <code>bg=%23eeeeee</code>.</li>
        <li>Unicode text is supported (UTF-8 percent-encoded in URLs).</li>
        <li>Malformed percent-encoding returns <code>400 Bad Request</code>.</li>
        <li>Parameters are parsed with native URLSearchParams; duplicate keys use the last value.</li>
      </ul>

      <h2>Caching and conditional requests</h2>
      <p>Image responses are deterministic. For the same normalized parameters, the service returns the same SVG and ETag.</p>
      <ul>
        <li><code>Cache-Control: public, max-age=31536000, immutable</code> (default for images)</li>
        <li><code>ETag</code> is included on image responses.</li>
        <li>Send <code>If-None-Match</code> to receive <code>304 Not Modified</code> when content matches.</li>
        <li>Use <code>nocache=1</code> only for debugging.</li>
      </ul>

      <h2>Error handling</h2>
      <div class="table-wrap mt-16">
        <table>
          <thead><tr><th>Status</th><th>Meaning</th></tr></thead>
          <tbody>
            <tr><td><code>200</code></td><td>Success (SVG, HTML, JSON, or text depending on route).</td></tr>
            <tr><td><code>304</code></td><td>Not modified (ETag matched).</td></tr>
            <tr><td><code>400</code></td><td>Invalid parameter, malformed URL encoding, or invalid value.</td></tr>
            <tr><td><code>404</code></td><td>Unknown route.</td></tr>
            <tr><td><code>405</code></td><td>Method not allowed (use GET/HEAD).</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Canonical/redirect behavior</h2>
      <ul>
        <li>The canonical site origin is <code>${escapeHtml(SITE.origin)}</code>.</li>
        <li>Trailing slashes on known routes redirect to the canonical path (301).</li>
        <li>Legacy aliases (e.g. <code>/api</code>, <code>/generate</code>) redirect to canonical docs/API routes.</li>
        <li>Valid image URLs are not redirected based on image parameters.</li>
        <li>Redirects are same-origin only; open redirects are not allowed.</li>
      </ul>
    </div>
  </section>`;

  return layout({
    title: 'Developer Docs – Image Placeholder Generator API',
    description: 'Documentation for the Image Placeholder Generator API: endpoints, URL parameters, encoding, caching, errors, and integration examples.',
    canonical,
    path: '/docs',
    body,
    structuredData: [
      { '@context': 'https://schema.org', '@type': 'TechArticle', headline: 'Image Placeholder Generator API Documentation', url: canonical, author: { '@type': 'Organization', name: SITE.org } },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE.origin + '/' }, { '@type': 'ListItem', position: 2, name: 'Docs', item: canonical }] },
    ],
  });
}
