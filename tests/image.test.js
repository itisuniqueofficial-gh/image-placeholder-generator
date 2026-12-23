import test from 'node:test';
import assert from 'node:assert/strict';
import { req, reqText, h } from './helpers.js';

test('dimension path generates SVG', async () => {
  const { res, body } = await reqText('/800x450');
  assert.equal(res.status, 200);
  assert.match(h(res, 'content-type') || '', /image\/svg\+xml/);
  assert.ok(body.includes('width="800"'));
  assert.ok(body.includes('height="450"'));
  assert.ok(body.includes('800 × 450'));
});

test('square shorthand works', async () => {
  const { body } = await reqText('/512');
  assert.ok(body.includes('width="512" height="512"'));
});

test('query endpoint /img works', async () => {
  const { res, body } = await reqText('/img?w=300&h=200&text=Hello');
  assert.equal(res.status, 200);
  assert.ok(body.includes('Hello'));
});

test('/api/v1/generate works', async () => {
  const { res, body } = await reqText('/api/v1/generate?w=640&h=480&text=API');
  assert.equal(res.status, 200);
  assert.ok(body.includes('API'));
});

test('custom colors, font, weight, radius, align, pattern, transparent', async () => {
  const { body } = await reqText('/400x200?bg=0f172a&fg=ffffff&font=mono&weight=700&radius=16&align=left&pattern=grid&text=Test');
  assert.ok(body.includes('#0F172A'));
  assert.ok(body.includes('#FFFFFF'));
  assert.ok(body.includes('monospace'));
  assert.ok(body.includes('font-weight="700"'));
  assert.ok(body.includes('rx="16"'));
  assert.ok(body.includes('text-anchor="start"'));
  assert.ok(body.includes('<pattern'));

  const t = await reqText('/200x100?transparent=1');
  assert.ok(t.body.includes('fill="none"'));
});

test('auto contrast selects readable foreground', async () => {
  const dark = await reqText('/100x100?bg=000000');
  assert.ok(dark.body.includes('#F9FAFB'));
  const light = await reqText('/100x100?bg=ffffff');
  assert.ok(light.body.includes('#1F2937'));
});

test('unicode and special chars are escaped/safe', async () => {
  const { body } = await reqText('/300x100?text=%E0%A4%A8%E0%A4%AE%E0%A4%B8%E0%A5%8D%E0%A4%A4%E0%A5%87');
  assert.ok(body.includes('नमस्ते'));
  const xss = await reqText('/300x100?text=%3Cscript%3Ealert(1)%3C%2Fscript%3E');
  assert.ok(!xss.body.includes('<script>alert'));
  assert.ok(xss.body.includes('&lt;script&gt;'));
});

test('invalid inputs return 400', async () => {
  for (const path of ['/0x100', '/99999x1', '/100x100?bg=nope', '/100x100?font=papyrus', '/100x100?lines=99']) {
    const { res } = await reqText(path);
    assert.equal(res.status, 400, path);
  }
});

test('ETag and 304 work', async () => {
  const first = await req('/600x400?text=Cache&bg=eeeeee&fg=111111');
  const etag = h(first, 'etag');
  assert.ok(etag);
  assert.match(h(first, 'cache-control') || '', /immutable/);
  const second = await req('/600x400?text=Cache&bg=eeeeee&fg=111111', { headers: { 'If-None-Match': etag } });
  assert.equal(second.status, 304);
});

test('HEAD works for image and html', async () => {
  const img = await req('/300x200', { method: 'HEAD' });
  assert.equal(img.status, 200);
  assert.match(h(img, 'content-type') || '', /image\/svg\+xml/);
  assert.equal(await img.text(), '');
  const page = await req('/docs', { method: 'HEAD' });
  assert.equal(page.status, 200);
  assert.match(h(page, 'content-type') || '', /text\/html/);
});

test('method not allowed and 404', async () => {
  const post = await req('/300x200', { method: 'POST' });
  assert.equal(post.status, 405);
  const missing = await req('/nope-route');
  assert.equal(missing.status, 404);
});

test('redirect normalization is safe', async () => {
  const trail = await req('/docs/', { redirect: 'manual' });
  assert.equal(trail.status, 301);
  assert.equal(h(trail, 'location'), 'https://img.itisuniqueofficial.com/docs');
  const legacy = await req('/generate?w=100&h=100', { redirect: 'manual' });
  assert.equal(legacy.status, 301);
  assert.ok((h(legacy, 'location') || '').includes('/api/v1/generate?w=100&h=100'));
});

test('malformed percent-encoding returns 400', async () => {
  const { res } = await reqText('/300x200?text=%E0%A4%A');
  assert.equal(res.status, 400);
});
