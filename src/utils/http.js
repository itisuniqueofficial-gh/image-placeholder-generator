export const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'geolocation=(), microphone=(), camera=()',
  'Cross-Origin-Resource-Policy': 'cross-origin',
};

export const DOCS_CSP = [
  "default-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "img-src 'self' data: https:",
  "style-src 'self' 'unsafe-inline'",
  "script-src 'self' 'unsafe-inline'",
  "connect-src 'self' https:",
  "font-src 'self' data:",
  "object-src 'none'",
].join('; ');

export const SVG_CSP = "default-src 'none'; frame-ancestors 'none'";

function baseHeaders(extra = {}, csp) {
  const h = { ...SECURITY_HEADERS, ...extra };
  if (csp) h['Content-Security-Policy'] = csp;
  return h;
}

export function htmlResponse(body, { status = 200, cacheControl, headers = {} } = {}) {
  const h = baseHeaders({ 'Content-Type': 'text/html; charset=utf-8', ...headers }, DOCS_CSP);
  if (cacheControl) h['Cache-Control'] = cacheControl;
  return new Response(body, { status, headers: h });
}

export function svgResponse(body, { status = 200, cacheControl, etag, headers = {} } = {}) {
  const h = baseHeaders({ 'Content-Type': 'image/svg+xml; charset=utf-8', 'Vary': 'Accept-Encoding', ...headers }, SVG_CSP);
  if (cacheControl) h['Cache-Control'] = cacheControl;
  if (etag) h['ETag'] = etag;
  return new Response(body, { status, headers: h });
}

export function textResponse(body, { status = 200, contentType = 'text/plain; charset=utf-8', cacheControl, headers = {}, csp } = {}) {
  const h = baseHeaders({ 'Content-Type': contentType, ...headers }, csp);
  if (cacheControl) h['Cache-Control'] = cacheControl;
  return new Response(body, { status, headers: h });
}

export function jsonResponse(data, { status = 200, cacheControl, headers = {} } = {}) {
  return textResponse(JSON.stringify(data, null, 2), {
    status,
    contentType: 'application/json; charset=utf-8',
    cacheControl,
    headers,
  });
}

export function xmlResponse(body, { status = 200, cacheControl, headers = {} } = {}) {
  return textResponse(body, { status, contentType: 'application/xml; charset=utf-8', cacheControl, headers });
}

export function notModified({ etag, cacheControl, headers = {} } = {}) {
  const h = baseHeaders({ Vary: 'Accept-Encoding', ...headers });
  if (etag) h['ETag'] = etag;
  if (cacheControl) h['Cache-Control'] = cacheControl;
  return new Response(null, { status: 304, headers: h });
}

export function redirectResponse(location, status = 301, { cacheControl } = {}) {
  const h = baseHeaders({ Location: location });
  h['Cache-Control'] = cacheControl || (status === 301 || status === 308 ? 'public, max-age=86400' : 'no-store');
  return new Response(null, { status, headers: h });
}

export function methodNotAllowed(allow = ['GET', 'HEAD']) {
  return textResponse('Method Not Allowed', { status: 405, headers: { Allow: allow.join(', ') }, cacheControl: 'no-store' });
}

export function badRequest(message) {
  return textResponse(message, { status: 400, cacheControl: 'no-store' });
}

export function notFound(message = 'Not Found') {
  return textResponse(message, { status: 404, cacheControl: 'no-store' });
}

export function optionsResponse(allow = ['GET', 'HEAD', 'OPTIONS']) {
  return new Response(null, {
    status: 204,
    headers: baseHeaders({
      Allow: allow.join(', '),
      'Access-Control-Allow-Methods': allow.join(', '),
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Max-Age': '86400',
    }),
  });
}

export function withHead(request, response) {
  if (request.method !== 'HEAD') return response;
  return new Response(null, { status: response.status, headers: response.headers });
}
