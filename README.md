# Image Placeholder Generator

Free, open-source, high-performance **Image Placeholder Generator** and SVG API for developers.

- Live service (canonical): https://img.itisuniqueofficial.com/
- GitHub: https://github.com/itisuniqueofficial-gh/image-placeholder-generator

Generate custom placeholder images by URL for HTML, CSS, JavaScript, React, Next.js, and design workflows. Built with Cloudflare Workers and native Web APIs.

## Features

- Dynamic SVG placeholder generation (dimensions, text, colors, fonts, patterns, radius, alignment, transparency)
- Simple URL API: `/{width}x{height}` and `/api/v1/generate`
- Useful presets (avatar, blog, social/OG, product, hero, thumbnail, etc.)
- Deterministic caching with ETag + `304 Not Modified`
- Safe URL parsing/encoding, strict validation, SVG/XML escaping
- SEO-friendly docs site (canonical URLs, sitemap, robots, structured data, guides)
- No runtime dependencies

## Quick start

```bash
npm install
npm run dev
```

Open the local URL printed by Wrangler.

## API usage

### Dimension URL

```text
https://img.itisuniqueofficial.com/800x450
https://img.itisuniqueofficial.com/800x450?text=Hello+World&bg=0f172a&fg=ffffff
```

### Query / versioned API

```text
https://img.itisuniqueofficial.com/api/v1/generate?w=1200&h=630&text=Blog+Cover&bg=2563eb&fg=ffffff
https://img.itisuniqueofficial.com/img?w=300&h=200&text=Custom
```

### Parameters

| Param | Description | Default |
|---|---|---|
| `w`, `h` | Width/height in px (1-4000) | `600x400` (query endpoints) |
| `text` | Text label (max 200 chars) | `{w} × {h}` |
| `bg` | Background hex (`#` optional, 3/4/6/8 digits) | `E5E7EB` |
| `fg` | Foreground hex (auto-contrast if omitted) | auto |
| `font` | `sans`, `serif`, `mono` | `sans` |
| `weight` | 100-900 / normal / bold | `600` |
| `fs` | Font size px (6-500) | auto-fit |
| `lines` | Max lines (1-20) | auto |
| `align` | `left`, `center`, `right` | `center` |
| `pattern` | `dots`, `grid`, `diagonal`, `cross`, `checker` | none |
| `radius` | Corner radius px | `0` |
| `transparent` | `1/true` for transparent background | `false` |
| `nocache` | `1/true` disables immutable caching | `false` |

### Examples

HTML:

```html
<img src="https://img.itisuniqueofficial.com/800x450?text=Hero+Image" alt="Hero image placeholder" width="800" height="450" loading="lazy">
```

CSS:

```css
.banner {
  background-image: url("https://img.itisuniqueofficial.com/1600x500?text=Banner&bg=1e293b&fg=ffffff");
  background-size: cover;
}
```

JS (safe URL building):

```js
const url = new URL('https://img.itisuniqueofficial.com/api/v1/generate');
url.searchParams.set('w', '1200');
url.searchParams.set('h', '630');
url.searchParams.set('text', 'Dynamic Placeholder');
```

## URL behavior & redirects

- Canonical origin: `https://img.itisuniqueofficial.com`
- Trailing slash/duplicate-slash normalization for known routes uses same-origin `301` redirects.
- Legacy aliases (`/generate`, `/image`, `/placeholder`) redirect to `/api/v1/generate` (301) and preserve query.
- Valid image-generation parameter URLs are not canonicalized to a different image URL.
- Malformed percent-encoding returns `400`.

## SEO & crawling

- Indexable HTML pages: `/`, `/docs`, `/api`, `/examples`, `/presets`, `/guides`, `/guides/*`
- `sitemap.xml` includes only canonical indexable HTML pages.
- `robots.txt` allows crawling and blocks utility endpoints (`/api/v1/generate`, `/img`, `/svg`, `/health`).
- Image responses return `image/svg+xml` and are publicly accessible (no auth, no accidental HTML).

## Development

```bash
npm run check   # syntax checks
npm test        # node:test suite
npm run dev     # local worker
npm run deploy  # deploy (requires Cloudflare auth)
```

## Cloudflare deployment (img.itisuniqueofficial.com)

> Do not deploy or change DNS without authorization.

1. Install deps and authenticate:
   ```bash
   npm install
   npx wrangler login
   ```
2. Deploy:
   ```bash
   npm run deploy
   ```
3. In Cloudflare Dashboard: Workers & Pages → `image-placeholder-generator` → **Settings → Domains & Routes** → Add Custom Domain → `img.itisuniqueofficial.com`.
4. Cloudflare will create/verify the required DNS record on the `itisuniqueofficial.com` zone (proxied). Ensure HTTPS is enabled.
5. Verify:
   ```bash
   curl -I https://img.itisuniqueofficial.com/health
   curl -I "https://img.itisuniqueofficial.com/600x400?text=Hello"
   ```

The app also treats the configured canonical origin as `https://img.itisuniqueofficial.com` for generated links/sitemap/canonicals.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

MIT — see [LICENSE](./LICENSE).
