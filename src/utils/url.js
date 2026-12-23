/**
 * Safe URL parsing/building helpers (native URL/URLSearchParams only).
 */

const MAX_QUERY_LENGTH = 4096;
const MAX_PARAM_NAME = 64;
const MAX_PARAM_VALUE = 512;

export function hasMalformedPercentEncoding(value) {
  if (typeof value !== 'string') return false;
  for (let i = 0; i < value.length; i++) {
    if (value[i] === '%') {
      const a = value[i + 1];
      const b = value[i + 2];
      if (!a || !b || !/[0-9a-fA-F]/.test(a) || !/[0-9a-fA-F]/.test(b)) return true;
      i += 2;
    }
  }
  return false;
}

export function parseQuery(url) {
  const out = Object.create(null);
  const raw = url.search.startsWith('?') ? url.search.slice(1) : url.search;
  if (!raw) return { ok: true, value: out };
  if (hasMalformedPercentEncoding(raw)) return { ok: false, error: 'Malformed percent-encoding in query string.' };
  if (raw.length > MAX_QUERY_LENGTH) return { ok: false, error: 'Query string is too long.' };

  const sp = new URLSearchParams(raw);
  for (const [key, value] of sp.entries()) {
    if (key.length > MAX_PARAM_NAME) return { ok: false, error: 'Query parameter name is too long.' };
    if (value.length > MAX_PARAM_VALUE) return { ok: false, error: `Query parameter "${key}" is too long.` };
    out[key] = value; // last value wins (deterministic)
  }
  return { ok: true, value: out };
}

export function normalizePathname(pathname) {
  let p = pathname.replace(/\/{2,}/g, '/');
  if (p.length > 1 && p.endsWith('/')) p = p.slice(0, -1);
  return p || '/';
}

export function isSameOrigin(url, origin) {
  return url.origin === origin;
}

export function safeRedirect(requestUrl, targetPath, { preserveSearch = true, status = 301 } = {}) {
  if (typeof targetPath !== 'string' || !targetPath.startsWith('/') || targetPath.startsWith('//')) return null;
  const target = new URL(targetPath, requestUrl.origin);
  if (target.origin !== requestUrl.origin) return null;
  if (preserveSearch && requestUrl.search) {
    const existing = new URLSearchParams(requestUrl.search);
    for (const [k, v] of existing.entries()) {
      if (!target.searchParams.has(k)) target.searchParams.set(k, v);
    }
  }
  return { url: target.toString(), status };
}

export function buildImageUrl(origin, options) {
  const url = new URL(`/${options.width}x${options.height}`, origin);
  const p = url.searchParams;
  if (options.text && options.text !== `${options.width} × ${options.height}`) p.set('text', options.text);
  if (options.bg && options.bg !== '#E5E7EB') p.set('bg', options.bg.replace('#', ''));
  if (options._explicitFg && options.fg) p.set('fg', options.fg.replace('#', ''));
  if (options.font && options.font !== 'sans') p.set('font', options.font);
  if (options.weight && options.weight !== 600) p.set('weight', String(options.weight));
  if (options._explicitFontSize && options.fontSize) p.set('fs', String(options.fontSize));
  if (options.lines) p.set('lines', String(options.lines));
  if (options.pattern) p.set('pattern', options.pattern);
  if (options.radius) p.set('radius', String(options.radius));
  if (options.transparent) p.set('transparent', '1');
  if (options.align && options.align !== 'center') p.set('align', options.align);
  if (options.format && options.format !== 'svg') p.set('format', options.format);
  return url.toString();
}
