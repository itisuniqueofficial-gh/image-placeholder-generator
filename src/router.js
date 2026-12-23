import { SITE } from './config/site.js';
import { parseDimensionPath, parseSquarePath } from './core/validate.js';
import { generateFaviconSvg } from './core/svg.js';
import { handleGenerate } from './api/generate.js';
import { renderHome } from './pages/home.js';
import { renderDocs } from './pages/docs.js';
import { renderApiPage } from './pages/api-page.js';
import { renderExamples } from './pages/examples.js';
import { renderPresets } from './pages/presets.js';
import { renderGuidesIndex, renderGuide } from './pages/guides/index.js';
import { renderSitemapXml, renderRobotsTxt } from './pages/sitemap.js';
import { parseQuery, normalizePathname, safeRedirect } from './utils/url.js';
import {
  htmlResponse, textResponse, jsonResponse, xmlResponse, svgResponse,
  methodNotAllowed, notFound, badRequest, optionsResponse, withHead, redirectResponse,
} from './utils/http.js';
import { docsCacheControl, noStore } from './utils/cache.js';

const HTML_ROUTES = new Map([
  ['/', 'home'],
  ['/docs', 'docs'],
  ['/api', 'api'],
  ['/examples', 'examples'],
  ['/presets', 'presets'],
  ['/guides', 'guides'],
]);

function isGetHead(method) { return method === 'GET' || method === 'HEAD'; }

function isImagePath(pathname) {
  if (pathname === '/img' || pathname === '/svg' || pathname === '/api/v1/generate') return true;
  if (parseDimensionPath(pathname)) return true;
  // square shorthand only for pure numeric segment to avoid catching unknown routes
  if (parseSquarePath(pathname)) return true;
  return false;
}

function cacheHeadersForHtml() {
  return docsCacheControl();
}

export async function handleRequest(request) {
  const url = new URL(request.url);

  // Enforce HTTPS for canonical production host only (safe, no loop on localhost/workers.dev previews).
  if (url.hostname === SITE.domain && url.protocol === 'http:') {
    const httpsUrl = new URL(url.toString());
    httpsUrl.protocol = 'https:';
    return redirectResponse(httpsUrl.toString(), 301);
  }

  const method = request.method.toUpperCase();
  const originalPath = url.pathname;
  const pathname = normalizePathname(originalPath);

  // Redirect trailing slash / duplicate slashes for known routes only (same-origin, preserve query).
  if (pathname !== originalPath) {
    const known = HTML_ROUTES.has(pathname) || pathname === '/health' || pathname === '/api/v1/health' || pathname === '/robots.txt' || pathname === '/sitemap.xml' || pathname === '/favicon.ico' || isImagePath(pathname) || pathname === '/generate';
    if (known) {
      const r = safeRedirect(url, pathname, { preserveSearch: true, status: 301 });
      if (r) return redirectResponse(r.url, 301);
    }
  }

  // Legacy/alias redirects (safe, same-origin, no param loss where meaningful).
  if (pathname === '/generate' || pathname === '/image' || pathname === '/placeholder') {
    const r = safeRedirect(url, '/api/v1/generate', { preserveSearch: true, status: 301 });
    if (r) return redirectResponse(r.url, 301);
  }
  if (pathname === '/api/v1') {
    const r = safeRedirect(url, '/api', { preserveSearch: false, status: 301 });
    if (r) return redirectResponse(r.url, 301);
  }

  if (method === 'OPTIONS') {
    if (isImagePath(pathname)) return optionsResponse(['GET', 'HEAD', 'OPTIONS']);
    return methodNotAllowed(['GET', 'HEAD']);
  }

  // Static/HTML routes
  if (pathname === '/') {
    if (!isGetHead(method)) return methodNotAllowed();
    return withHead(request, htmlResponse(renderHome(url.origin), { cacheControl: cacheHeadersForHtml() }));
  }
  if (pathname === '/docs') {
    if (!isGetHead(method)) return methodNotAllowed();
    return withHead(request, htmlResponse(renderDocs(url.origin), { cacheControl: cacheHeadersForHtml() }));
  }
  if (pathname === '/api') {
    if (!isGetHead(method)) return methodNotAllowed();
    return withHead(request, htmlResponse(renderApiPage(url.origin), { cacheControl: cacheHeadersForHtml() }));
  }
  if (pathname === '/examples') {
    if (!isGetHead(method)) return methodNotAllowed();
    return withHead(request, htmlResponse(renderExamples(url.origin), { cacheControl: cacheHeadersForHtml() }));
  }
  if (pathname === '/presets') {
    if (!isGetHead(method)) return methodNotAllowed();
    return withHead(request, htmlResponse(renderPresets(url.origin), { cacheControl: cacheHeadersForHtml() }));
  }
  if (pathname === '/guides') {
    if (!isGetHead(method)) return methodNotAllowed();
    return withHead(request, htmlResponse(renderGuidesIndex(), { cacheControl: cacheHeadersForHtml() }));
  }
  if (pathname.startsWith('/guides/')) {
    if (!isGetHead(method)) return methodNotAllowed();
    const slug = pathname.slice('/guides/'.length);
    const html = renderGuide(slug);
    if (!html) return notFound('Guide not found.');
    return withHead(request, htmlResponse(html, { cacheControl: cacheHeadersForHtml() }));
  }

  // Sitemap / robots
  if (pathname === '/sitemap.xml') {
    if (!isGetHead(method)) return methodNotAllowed();
    return withHead(request, xmlResponse(renderSitemapXml(), { cacheControl: cacheHeadersForHtml() }));
  }
  if (pathname === '/robots.txt') {
    if (!isGetHead(method)) return methodNotAllowed();
    return withHead(request, textResponse(renderRobotsTxt(), { cacheControl: cacheHeadersForHtml() }));
  }

  // Health
  if (pathname === '/health' || pathname === '/api/v1/health') {
    if (!isGetHead(method)) return methodNotAllowed();
    return withHead(request, jsonResponse({
      status: 'ok',
      service: 'image-placeholder-generator',
      version: 'v1',
      timestamp: new Date().toISOString(),
    }, { cacheControl: noStore() }));
  }

  // Favicon
  if (pathname === '/favicon.ico') {
    if (!isGetHead(method)) return methodNotAllowed();
    return withHead(request, svgResponse(generateFaviconSvg(), { cacheControl: cacheHeadersForHtml(), headers: { 'X-Robots-Tag': 'noindex' } }));
  }

  // Parse query for image routes (and generally for safety)
  const q = parseQuery(url);
  if (!q.ok) {
    if (!isGetHead(method)) return methodNotAllowed();
    return badRequest(q.error);
  }
  const params = q.value;

  // Image generation endpoints
  if (pathname === '/img' || pathname === '/svg' || pathname === '/api/v1/generate') {
    if (!isGetHead(method)) return methodNotAllowed();
    const merged = { ...params };
    if (merged.w === undefined && merged.width === undefined) merged.w = String(600);
    if (merged.h === undefined && merged.height === undefined) merged.h = String(400);
    return handleGenerate(request, merged, url.origin);
  }

  const dim = parseDimensionPath(pathname) || parseSquarePath(pathname);
  if (dim) {
    // Avoid treating /robots.txt-like paths etc (already handled). Only numeric/sizexsize reach here.
    if (!isGetHead(method)) return methodNotAllowed();
    const merged = { ...params, w: dim.w, h: dim.h };
    return handleGenerate(request, merged, url.origin);
  }

  if (!isGetHead(method)) return methodNotAllowed();
  return notFound('Not Found. See /docs for API documentation.');
}
