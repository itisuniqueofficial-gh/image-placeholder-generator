import { SITE } from '../config/site.js';
import { escapeHtml } from '../utils/escape.js';
import { layout } from './layout.js';

export function renderExamples(origin = SITE.origin) {
  const canonical = `${SITE.origin}/examples`;
  const ex = (p) => `${origin}${p}`;
  const body = `
  <section class="section">
    <div class="container prose">
      <p class="breadcrumbs"><a href="/">Home</a> / Examples</p>
      <p class="eyebrow">Examples</p>
      <h1>Integration examples</h1>
      <p class="lead">Use the Image Placeholder Generator in plain HTML, CSS, JavaScript, and common frameworks. The image URL is just a normal image source.</p>

      <h2>HTML</h2>
      <pre><code>&lt;img src="${escapeHtml(ex('/800x450?text=Hero+Image&bg=e2e8f0&fg=334155'))}" alt="Hero image placeholder" width="800" height="450" loading="lazy"&gt;</code></pre>

      <h2>Responsive HTML (srcset)</h2>
      <pre><code>&lt;img
  src="${escapeHtml(ex('/800x450?text=Responsive'))}"
  srcset="${escapeHtml(ex('/400x225?text=Responsive'))} 400w, ${escapeHtml(ex('/800x450?text=Responsive'))} 800w, ${escapeHtml(ex('/1200x675?text=Responsive'))} 1200w"
  sizes="(max-width: 800px) 100vw, 800px"
  alt="Responsive placeholder image example"
  width="800" height="450" loading="lazy"&gt;</code></pre>

      <h2>CSS background</h2>
      <pre><code>.banner {
  background-image: url("${escapeHtml(ex('/1600x500?text=Banner&bg=1e293b&fg=ffffff&pattern=grid'))}");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}</code></pre>

      <h2>JavaScript</h2>
      <pre><code>const url = new URL("${escapeHtml(origin)}/api/v1/generate");
url.searchParams.set("w", "600");
url.searchParams.set("h", "400");
url.searchParams.set("text", "Dynamic Placeholder");
url.searchParams.set("bg", "2563eb");
url.searchParams.set("fg", "ffffff");

document.getElementById("preview").src = url.toString();</code></pre>

      <h2>React</h2>
      <pre><code>export function PlaceholderCard() {
  const src = "${escapeHtml(ex('/600x400?text=React+Component&bg=f1f5f9&fg=0f172a'))}";
  return &lt;img src={src} alt="React placeholder example" width={600} height={400} loading="lazy" /&gt;;
}</code></pre>

      <h2>Next.js</h2>
      <pre><code>// next.config.js: allow the image host if using next/image
// images: { remotePatterns: [{ protocol: 'https', hostname: 'img.itisuniqueofficial.com' }] }

import Image from "next/image";

export default function Page() {
  return (
    &lt;Image
      src="${escapeHtml(ex('/1200x630?text=Next.js+OG&bg=111827&fg=ffffff'))}"
      alt="Next.js placeholder example"
      width={1200}
      height={630}
    /&gt;
  );
}</code></pre>

      <h2>Vue</h2>
      <pre><code>&lt;template&gt;
  &lt;img :src="src" alt="Vue placeholder example" width="800" height="450" loading="lazy" /&gt;
&lt;/template&gt;

&lt;script setup&gt;
const src = "${escapeHtml(ex('/800x450?text=Vue+App&bg=ecfeff&fg=155e75'))}";
&lt;/script&gt;</code></pre>

      <h2>Markdown</h2>
      <pre><code>![Placeholder image](${escapeHtml(ex('/800x400?text=Markdown'))})</code></pre>

      <h2>Social preview / Open Graph</h2>
      <pre><code>&lt;meta property="og:image" content="${escapeHtml(ex('/1200x630?text=My+Page+Title&bg=2563eb&fg=ffffff&weight=700'))}"&gt;</code></pre>

      <h2>Tips</h2>
      <ul>
        <li>Set explicit <code>width</code> and <code>height</code> attributes to reduce layout shift.</li>
        <li>Use descriptive <code>alt</code> text that matches your page context.</li>
        <li>Keep placeholder text short and readable.</li>
        <li>Use the versioned API (<code>/api/v1/generate</code>) for application integrations.</li>
      </ul>
    </div>
  </section>`;

  return layout({
    title: 'Examples – Image Placeholder Generator',
    description: 'Practical examples for using the Image Placeholder Generator in HTML, CSS, JavaScript, React, Next.js, Vue, and Markdown.',
    canonical,
    path: '/examples',
    body,
    structuredData: [
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE.origin + '/' }, { '@type': 'ListItem', position: 2, name: 'Examples', item: canonical }] },
    ],
  });
}
