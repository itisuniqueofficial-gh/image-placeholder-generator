import { parseImageOptions } from '../core/validate.js';
import { generateSvg } from '../core/svg.js';
import { buildCacheKey, makeEtag, isNotModified, imageCacheControl } from '../utils/cache.js';
import { svgResponse, notModified, badRequest } from '../utils/http.js';

export async function handleGenerate(request, rawParams, origin) {
  const parsed = parseImageOptions(rawParams);
  if (!parsed.ok) return badRequest(parsed.error);
  const options = parsed.value;
  const cacheControl = imageCacheControl(options);
  const etagSeedKey = buildCacheKey(origin, options); // canonical identity

  const canUseCache = !options.nocache && typeof caches !== 'undefined' && caches.default;
  if (canUseCache) {
    const cache = caches.default;
    const cacheReq = new Request(etagSeedKey, { method: 'GET' });
    const cached = await cache.match(cacheReq);
    if (cached) {
      const cachedEtag = cached.headers.get('ETag');
      if (cachedEtag && isNotModified(request, cachedEtag)) {
        return notModified({ etag: cachedEtag, cacheControl });
      }
      if (request.method === 'HEAD') return new Response(null, { status: 200, headers: cached.headers });
      return cached;
    }
  }

  const svg = generateSvg(options);
  const etag = await makeEtag(svg);
  if (isNotModified(request, etag)) return notModified({ etag, cacheControl });

  const response = svgResponse(svg, {
    cacheControl,
    etag,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'X-Content-Type-Options': 'nosniff',
    },
  });

  if (canUseCache) {
    try {
      const cache = caches.default;
      const cacheReq = new Request(etagSeedKey, { method: 'GET' });
      await cache.put(cacheReq, new Response(svg, { status: 200, headers: response.headers }));
    } catch {
      // cache failure should not break response
    }
  }

  if (request.method === 'HEAD') return new Response(null, { status: 200, headers: response.headers });
  return response;
}
