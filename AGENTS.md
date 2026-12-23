# AGENTS.md

Guidelines for working in this repository.

## Project

Image Placeholder Generator is a Cloudflare Workers (JS ES modules) service that generates SVG placeholder images and serves a small SEO-friendly documentation site.

## Principles

- Correctness and security before features.
- Keep it dependency-light (native Web APIs preferred).
- Validate all untrusted input (path/query).
- Escape by context (URL, HTML, SVG/XML) using purpose-specific helpers.
- Keep image responses deterministic; cache keys must include every output-affecting parameter.
- Do not create redirect loops, open redirects, or redirect valid image parameter variations to the same image.
- Keep canonical/robots/sitemap behavior aligned with actual indexable HTML pages.
- Do not commit secrets.

## Commands

```bash
npm run check
npm test
npm run dev
```

## When changing API behavior

- Update validation + cache key + docs + tests together.
- Preserve backward-compatible routes where practical.
