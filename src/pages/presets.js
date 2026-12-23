import { SITE } from '../config/site.js';
import { PRESETS } from '../config/limits.js';
import { escapeHtml } from '../utils/escape.js';
import { layout } from './layout.js';

export function renderPresets(origin = SITE.origin) {
  const canonical = `${SITE.origin}/presets`;
  const rows = PRESETS.map((p) => {
    const url = `${origin}/${p.w}x${p.h}?text=${encodeURIComponent(p.text)}`;
    return `<tr>
      <td><strong>${escapeHtml(p.label)}</strong></td>
      <td><code>${p.w}×${p.h}</code></td>
      <td><code>${escapeHtml(url)}</code></td>
      <td><a href="${escapeHtml(url)}" target="_blank" rel="noopener">Open</a></td>
    </tr>`;
  }).join('\n');

  const body = `
  <section class="section">
    <div class="container">
      <p class="breadcrumbs"><a href="/">Home</a> / Presets</p>
      <p class="eyebrow">Presets</p>
      <h1>Common image placeholder sizes</h1>
      <p class="lead" style="max-width:760px;color:var(--text-muted)">Ready-to-use sizes for common design and development scenarios. Click “Open” to view the generated SVG, or copy the URL into your project.</p>

      <div class="table-wrap mt-24">
        <table>
          <thead><tr><th>Use case</th><th>Size</th><th>URL</th><th>Preview</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>

      <div class="prose mt-24">
        <h2>Custom sizes</h2>
        <p>You are not limited to presets. Any size from 1×1 to 4000×4000 is supported. You can also use the square shorthand: <code>/512</code>.</p>
        <p>For dynamic layouts, generate URLs in code with the <a href="/api">API</a>.</p>
      </div>
    </div>
  </section>`;

  return layout({
    title: 'Placeholder Image Size Presets – Image Placeholder Generator',
    description: 'Common placeholder image sizes for avatars, thumbnails, blog images, social previews, products, banners, heroes, and video thumbnails.',
    canonical,
    path: '/presets',
    body,
    structuredData: [
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE.origin + '/' }, { '@type': 'ListItem', position: 2, name: 'Presets', item: canonical }] },
    ],
  });
}
