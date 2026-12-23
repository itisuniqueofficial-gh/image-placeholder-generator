import { SITE } from '../../config/site.js';
import { escapeHtml } from '../../utils/escape.js';
import { layout } from '../layout.js';
import { GUIDES } from './content.js';

export function renderGuidesIndex() {
  const canonical = `${SITE.origin}/guides`;
  const items = GUIDES.map((g) => `
    <article class="card">
      <h3><a href="/guides/${escapeHtml(g.slug)}">${escapeHtml(g.title)}</a></h3>
      <p>${escapeHtml(g.description)}</p>
    </article>`).join('\n');

  const body = `
  <section class="section">
    <div class="container">
      <p class="breadcrumbs"><a href="/">Home</a> / Guides</p>
      <p class="eyebrow">Guides</p>
      <h1>Image placeholder guides</h1>
      <p class="lead" style="max-width:760px;color:var(--text-muted)">Practical guides for using placeholder images in HTML, CSS, JavaScript, React, Next.js, and responsive layouts.</p>
      <div class="grid-2 mt-24">${items}</div>
    </div>
  </section>`;

  return layout({
    title: 'Guides – Image Placeholder Generator',
    description: 'Practical guides for using image placeholders in HTML, CSS, JavaScript, React, Next.js, and responsive web design.',
    canonical,
    path: '/guides',
    body,
    structuredData: [
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE.origin + '/' }, { '@type': 'ListItem', position: 2, name: 'Guides', item: canonical }] },
    ],
  });
}

export function renderGuide(slug) {
  const guide = GUIDES.find((g) => g.slug === slug);
  if (!guide) return null;
  const canonical = `${SITE.origin}/guides/${guide.slug}`;

  const sections = guide.sections.map((s) => {
    const code = s.code ? `<pre><code>${escapeHtml(s.code)}</code></pre>` : '';
    return `<h2>${escapeHtml(s.heading)}</h2>\n<p>${s.body}</p>\n${code}`;
  }).join('\n');

  const body = `
  <section class="section">
    <div class="container prose">
      <p class="breadcrumbs"><a href="/">Home</a> / <a href="/guides">Guides</a> / ${escapeHtml(guide.title)}</p>
      <p class="eyebrow">Guide</p>
      <h1>${escapeHtml(guide.title)}</h1>
      <p class="lead">${escapeHtml(guide.intro)}</p>
      ${sections}
      <h2>Try it with the generator</h2>
      <p>Use the <a href="/">interactive generator</a> to create a custom placeholder URL, then copy the HTML, Markdown, or SVG output.</p>
    </div>
  </section>`;

  return layout({
    title: `${guide.title} – Image Placeholder Generator`,
    description: guide.description,
    canonical,
    path: `/guides/${guide.slug}`,
    body,
    structuredData: [
      { '@context': 'https://schema.org', '@type': 'Article', headline: guide.title, description: guide.description, url: canonical, author: { '@type': 'Organization', name: SITE.org }, publisher: { '@type': 'Organization', name: SITE.org } },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.origin + '/' },
        { '@type': 'ListItem', position: 2, name: 'Guides', item: SITE.origin + '/guides' },
        { '@type': 'ListItem', position: 3, name: guide.title, item: canonical },
      ] },
    ],
  });
}

export function getGuideSlugs() {
  return GUIDES.map((g) => g.slug);
}
