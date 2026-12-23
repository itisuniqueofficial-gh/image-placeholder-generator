import test from 'node:test';
import assert from 'node:assert/strict';
import { req, reqText, h } from './helpers.js';

test('home page returns HTML with generator and canonical', async () => {
  const { res, body } = await reqText('/');
  assert.equal(res.status, 200);
  assert.match(h(res, 'content-type') || '', /text\/html/);
  assert.ok(body.includes('Image Placeholder Generator'));
  assert.ok(body.includes('id="gen-form"'));
  assert.ok(body.includes('rel="canonical" href="https://img.itisuniqueofficial.com/"'));
  assert.ok(body.includes('application/ld+json'));
});

test('docs page has canonical and content', async () => {
  const { res, body } = await reqText('/docs');
  assert.equal(res.status, 200);
  assert.ok(body.includes('Developer documentation'));
  assert.ok(body.includes('https://img.itisuniqueofficial.com/docs'));
});

test('examples, presets, api, guides pages render', async () => {
  for (const path of ['/examples', '/presets', '/api', '/guides']) {
    const { res, body } = await reqText(path);
    assert.equal(res.status, 200, path);
    assert.match(h(res, 'content-type') || '', /text\/html/, path);
    assert.ok(body.includes('https://img.itisuniqueofficial.com' + path), path);
  }
});

test('guide detail page renders and has breadcrumb schema', async () => {
  const { res, body } = await reqText('/guides/html-image-placeholder');
  assert.equal(res.status, 200);
  assert.ok(body.includes('How to Use an Image Placeholder in HTML'));
  assert.ok(body.includes('BreadcrumbList'));
});

test('sitemap contains canonical HTML pages only', async () => {
  const { res, body } = await reqText('/sitemap.xml');
  assert.equal(res.status, 200);
  assert.match(h(res, 'content-type') || '', /xml/);
  assert.ok(body.includes('<loc>https://img.itisuniqueofficial.com/</loc>'));
  assert.ok(body.includes('/guides/html-image-placeholder'));
  assert.ok(!body.includes('/api/v1/generate'));
  assert.ok(!body.includes('/health'));
});

test('robots allows crawling and references sitemap', async () => {
  const { res, body } = await reqText('/robots.txt');
  assert.equal(res.status, 200);
  assert.ok(body.includes('Allow: /'));
  assert.ok(body.includes('Sitemap: https://img.itisuniqueofficial.com/sitemap.xml'));
  assert.ok(body.includes('Disallow: /health'));
  assert.ok(!body.includes('Disallow: /\n')); // sanity
});

test('health endpoints return ok', async () => {
  for (const path of ['/health', '/api/v1/health']) {
    const { res, body } = await reqText(path);
    assert.equal(res.status, 200);
    const data = JSON.parse(body);
    assert.equal(data.status, 'ok');
  }
});

test('favicon returns svg', async () => {
  const { res, body } = await reqText('/favicon.ico');
  assert.equal(res.status, 200);
  assert.match(h(res, 'content-type') || '', /image\/svg\+xml/);
  assert.ok(body.includes('<svg'));
});
