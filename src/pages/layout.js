import { SITE } from '../config/site.js';
import { escapeHtml } from '../utils/escape.js';

export function layout({
  title,
  description,
  canonical,
  path = '/',
  body,
  ogImage,
  structuredData = [],
  noindex = false,
}) {
  const fullTitle = title.includes(SITE.name) ? title : `${title} | ${SITE.name}`;
  const og = ogImage || `${SITE.origin}/1200x630?text=${encodeURIComponent(SITE.name)}&bg=2563EB&fg=FFFFFF&font=sans&weight=700`;
  const robots = noindex ? 'noindex,nofollow' : 'index,follow,max-image-preview:large';
  const ld = structuredData.map((obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`).join('\n  ');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(fullTitle)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="robots" content="${robots}">
  <link rel="canonical" href="${escapeHtml(canonical)}">
  <link rel="icon" href="/favicon.ico" type="image/svg+xml">
  <meta name="theme-color" content="#2563EB">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${escapeHtml(SITE.name)}">
  <meta property="og:title" content="${escapeHtml(fullTitle)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${escapeHtml(canonical)}">
  <meta property="og:image" content="${escapeHtml(og)}">
  <meta property="og:image:alt" content="${escapeHtml(SITE.name)} preview">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(fullTitle)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${escapeHtml(og)}">
  <style>${BASE_CSS}</style>
  ${ld}
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="/" aria-label="${escapeHtml(SITE.name)} home">
        <svg class="brand-icon" viewBox="0 0 64 64" fill="none" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#3B82F6"/><stop offset="100%" stop-color="#1D4ED8"/></linearGradient></defs><rect x="2" y="2" width="60" height="60" rx="14" fill="url(#lg)"/><rect x="14" y="18" width="36" height="28" rx="4" stroke="#fff" stroke-width="2.5"/><circle cx="24" cy="27" r="3" fill="#fff"/><path d="M18 41 L28 31 L34 36 L39 29 L46 41 Z" fill="#fff"/></svg>
        <span>${escapeHtml(SITE.shortName)}</span>
      </a>
      <nav class="nav" aria-label="Primary">
        <a href="/"${path === '/' ? ' aria-current="page"' : ''}>Generator</a>
        <a href="/docs"${path === '/docs' ? ' aria-current="page"' : ''}>Docs</a>
        <a href="/api"${path === '/api' ? ' aria-current="page"' : ''}>API</a>
        <a href="/examples"${path === '/examples' ? ' aria-current="page"' : ''}>Examples</a>
        <a href="/presets"${path === '/presets' ? ' aria-current="page"' : ''}>Presets</a>
        <a href="/guides"${path.startsWith('/guides') ? ' aria-current="page"' : ''}>Guides</a>
        <a href="${escapeHtml(SITE.github)}" rel="noopener noreferrer">GitHub</a>
      </nav>
    </div>
  </header>
  <main id="main">${body}</main>
  <footer class="site-footer">
    <div class="container footer-inner">
      <div>
        <div class="footer-brand">${escapeHtml(SITE.name)}</div>
        <p class="footer-muted">Free, open-source SVG placeholder image generator for developers.</p>
        <p class="footer-muted">© ${new Date().getUTCFullYear()} ${escapeHtml(SITE.org)} · MIT License</p>
      </div>
      <div class="footer-links" aria-label="Footer links">
        <a href="/docs">Docs</a>
        <a href="/api">API</a>
        <a href="/examples">Examples</a>
        <a href="/guides">Guides</a>
        <a href="/sitemap.xml">Sitemap</a>
        <a href="/robots.txt">Robots</a>
        <a href="${escapeHtml(SITE.github)}" rel="noopener noreferrer">GitHub</a>
      </div>
    </div>
  </footer>
</body>
</html>`;
}

const BASE_CSS = `:root{--bg:#fff;--muted:#f7f8fa;--code:#f3f4f6;--text:#1a1f2b;--text-muted:#5c6573;--border:#e5e7eb;--accent:#2563eb;--accent-hover:#1d4ed8;--max:1160px;--radius:10px;--sans:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;--mono:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace}
*,*::before,*::after{box-sizing:border-box}html{scroll-behavior:smooth}@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{transition:none!important;animation:none!important}}
body{margin:0;font-family:var(--sans);font-size:16px;line-height:1.6;color:var(--text);background:var(--bg);-webkit-font-smoothing:antialiased}
a{color:var(--accent);text-decoration:none}a:hover{text-decoration:underline}
code,pre,kbd{font-family:var(--mono);font-size:.9em}pre{margin:0;padding:16px;background:var(--code);border:1px solid var(--border);border-radius:8px;overflow-x:auto;line-height:1.6}code{background:#f0f2f5;padding:2px 6px;border-radius:4px}pre code{background:transparent;padding:0}
.skip-link{position:absolute;left:-9999px;top:auto}.skip-link:focus{position:fixed;left:16px;top:16px;padding:10px 16px;background:var(--accent);color:#fff;border-radius:6px;z-index:1000}
.container{max-width:var(--max);margin:0 auto;padding:0 24px}
.site-header{border-bottom:1px solid var(--border);background:#fff;position:sticky;top:0;z-index:50}
.header-inner{display:flex;align-items:center;justify-content:space-between;gap:20px;min-height:64px;padding:10px 0;flex-wrap:wrap}
.brand{display:inline-flex;align-items:center;gap:10px;font-weight:700;font-size:1.05rem;color:var(--text)}.brand:hover{text-decoration:none;color:var(--accent)}.brand-icon{width:32px;height:32px}
.nav{display:flex;gap:6px 18px;flex-wrap:wrap}.nav a{color:var(--text-muted);font-size:.92rem;font-weight:500;padding:6px 0}.nav a:hover,.nav a[aria-current="page"]{color:var(--text);text-decoration:none}
.hero{padding:56px 0 36px;border-bottom:1px solid var(--border);background:linear-gradient(180deg,#fbfcfe 0%,#fff 100%)}
.eyebrow{display:inline-block;font-size:.8rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--accent);margin-bottom:12px}
.hero h1{margin:0 0 14px;font-size:clamp(2rem,4.5vw,3.2rem);line-height:1.12;letter-spacing:-.02em;max-width:860px}
.lead{margin:0 0 24px;font-size:1.1rem;color:var(--text-muted);max-width:760px}
.hero-actions{display:flex;gap:12px;flex-wrap:wrap;margin-bottom:18px}
.btn{display:inline-flex;align-items:center;gap:8px;padding:11px 20px;font-size:.92rem;font-weight:600;font-family:var(--sans);border-radius:8px;border:1px solid transparent;cursor:pointer;text-decoration:none}
.btn:hover{text-decoration:none}.btn-primary{background:var(--accent);color:#fff}.btn-primary:hover{background:var(--accent-hover)}.btn-secondary{background:#fff;color:var(--text);border-color:var(--border)}.btn-secondary:hover{background:var(--muted)}.btn-sm{padding:7px 12px;font-size:.82rem}
.section{padding:52px 0;border-bottom:1px solid var(--border)}.section-muted{background:var(--muted)}
.section-header{margin-bottom:26px;max-width:760px}.section-header h2{margin:0 0 10px;font-size:1.75rem;line-height:1.2}.section-header p{margin:0;color:var(--text-muted)}
.grid-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}.grid-3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
.card{background:#fff;border:1px solid var(--border);border-radius:var(--radius);padding:22px}.card h3{margin:0 0 8px;font-size:1.02rem}.card p{margin:0;color:var(--text-muted);font-size:.94rem}
.table-wrap{overflow-x:auto;border:1px solid var(--border);border-radius:var(--radius);background:#fff}
table{width:100%;border-collapse:collapse;font-size:.9rem;min-width:640px}th,td{text-align:left;padding:12px 14px;vertical-align:top;border-bottom:1px solid var(--border)}th{background:#fafbfc;font-size:.78rem;text-transform:uppercase;letter-spacing:.04em;color:var(--text-muted)}tr:last-child td{border-bottom:none}
.endpoint-list{display:flex;flex-direction:column;gap:12px}.endpoint{display:flex;gap:16px;align-items:flex-start;padding:16px 18px;background:#fff;border:1px solid var(--border);border-radius:8px}
.method{display:inline-block;font-family:var(--mono);font-size:.78rem;font-weight:700;padding:4px 8px;border-radius:4px;background:#ecfdf5;color:#166534;min-width:44px;text-align:center}
.path{font-family:var(--mono);font-size:.9rem;word-break:break-all}.desc{margin:4px 0 0;color:var(--text-muted);font-size:.88rem}
.playground{display:grid;grid-template-columns:minmax(0,420px) minmax(0,1fr);gap:24px;align-items:start}
.panel{background:#fff;border:1px solid var(--border);border-radius:var(--radius);padding:22px}
.form-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.field{display:flex;flex-direction:column;gap:6px}.field-full{grid-column:1/-1}
.field label{font-size:.82rem;font-weight:600}.hint{font-size:.76rem;color:var(--text-muted)}
.field input[type="text"],.field input[type="number"],.field select{width:100%;padding:10px 12px;font-size:.9rem;font-family:var(--sans);color:var(--text);background:#fff;border:1px solid #d1d5db;border-radius:6px;min-height:42px}
.field input[type="color"]{width:100%;height:42px;padding:4px;border:1px solid #d1d5db;border-radius:6px;background:#fff}
.field input:focus,.field select:focus{outline:2px solid #bfdbfe;outline-offset:1px;border-color:var(--accent)}
.color-row{display:grid;grid-template-columns:52px minmax(0,1fr);gap:8px}
.actions{display:flex;gap:10px;margin-top:18px;flex-wrap:wrap}
.preview-sticky{position:sticky;top:84px}.preview-frame{display:flex;align-items:center;justify-content:center;min-height:260px;padding:24px;background-color:#f8f9fb;background-image:linear-gradient(45deg,#eef0f3 25%,transparent 25%),linear-gradient(-45deg,#eef0f3 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#eef0f3 75%),linear-gradient(-45deg,transparent 75%,#eef0f3 75%);background-size:20px 20px;background-position:0 0,0 10px,10px -10px,-10px 0;border:1px solid var(--border);border-radius:8px;overflow:auto}
.preview-frame img{display:block;max-width:100%;height:auto;box-shadow:0 2px 10px rgba(0,0,0,.08)}
.url-row{display:flex;gap:8px;margin-top:8px}.url-row input{flex:1;min-width:0;padding:10px 12px;font-size:.82rem;font-family:var(--mono);background:var(--code);border:1px solid var(--border);border-radius:6px}
.copy-status{display:block;min-height:1.2em;margin-top:6px;font-size:.78rem;color:#166534}
.example-block{margin-bottom:20px}.example-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:8px;flex-wrap:wrap}.example-head h3{margin:0;font-size:.95rem}
.breadcrumbs{font-size:.85rem;color:var(--text-muted);margin-bottom:14px}.breadcrumbs a{color:var(--text-muted)}
.prose{max-width:860px}.prose p,.prose li{color:#374151}.prose h2{margin-top:30px;margin-bottom:10px;font-size:1.4rem}.prose h3{margin-top:22px;margin-bottom:8px;font-size:1.1rem}.prose ul{padding-left:20px}
.site-footer{padding:32px 0;border-top:1px solid var(--border);background:#fff}.footer-inner{display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap;align-items:flex-start}
.footer-brand{font-weight:700;margin-bottom:4px}.footer-muted{color:var(--text-muted);font-size:.88rem;margin:0 0 4px}.footer-links{display:flex;gap:14px 16px;flex-wrap:wrap}.footer-links a{color:var(--text-muted);font-size:.88rem}
.muted{color:var(--text-muted)}.mt-16{margin-top:16px}.mt-24{margin-top:24px}
@media(max-width:980px){.playground{grid-template-columns:1fr}.preview-sticky{position:static}.grid-3{grid-template-columns:1fr}}
@media(max-width:720px){.grid-2{grid-template-columns:1fr}.form-grid{grid-template-columns:1fr}.field-full{grid-column:span 1}.hero{padding:42px 0 30px}.section{padding:42px 0}.endpoint{flex-direction:column;gap:8px}.url-row{flex-direction:column}.url-row .btn{width:100%;justify-content:center}.header-inner{align-items:flex-start}}
`; 
