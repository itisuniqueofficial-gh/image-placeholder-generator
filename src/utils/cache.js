import { LIMITS } from '../config/limits.js';

const encoder = new TextEncoder();

export function buildCacheKey(origin, options) {
  const url = new URL('/_cache/image.svg', origin);
  url.searchParams.set('w', String(options.width));
  url.searchParams.set('h', String(options.height));
  url.searchParams.set('bg', options.bg);
  url.searchParams.set('fg', options.fg);
  url.searchParams.set('text', options.text);
  url.searchParams.set('font', options.font);
  url.searchParams.set('weight', String(options.weight));
  url.searchParams.set('fs', String(options.fontSize));
  url.searchParams.set('lines', options.lines == null ? '' : String(options.lines));
  url.searchParams.set('pattern', options.pattern || '');
  url.searchParams.set('radius', String(options.radius || 0));
  url.searchParams.set('transparent', options.transparent ? '1' : '0');
  url.searchParams.set('align', options.align || 'center');
  url.searchParams.set('format', options.format || 'svg');
  return url.toString();
}

export async function makeEtag(body) {
  const data = typeof body === 'string' ? encoder.encode(body) : body;
  const hash = await crypto.subtle.digest('SHA-256', data);
  const bytes = new Uint8Array(hash);
  let hex = '';
  for (let i = 0; i < 16; i++) hex += bytes[i].toString(16).padStart(2, '0');
  return `"${hex}"`;
}

export function isNotModified(request, etag) {
  const header = request.headers.get('If-None-Match');
  if (!header) return false;
  if (header.trim() === '*') return true;
  const tags = header.split(',').map((t) => t.trim());
  for (const tag of tags) {
    if (tag === etag) return true;
    if (tag.startsWith('W/') && tag.slice(2) === etag) return true;
  }
  return false;
}

export function imageCacheControl(options) {
  if (options.nocache) return 'no-store, no-cache, must-revalidate, max-age=0';
  return `public, max-age=${LIMITS.CACHE_MAX_AGE}, s-maxage=${LIMITS.CACHE_MAX_AGE}, immutable`;
}

export function docsCacheControl() {
  return `public, max-age=${LIMITS.DOCS_MAX_AGE}, s-maxage=${LIMITS.DOCS_MAX_AGE}, stale-while-revalidate=86400`;
}

export function noStore() {
  return 'no-store, no-cache, must-revalidate, max-age=0';
}
