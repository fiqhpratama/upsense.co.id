import assert from 'node:assert/strict';
import { readdir } from 'node:fs/promises';

const origin = process.argv[2] ?? 'http://localhost:3000';
const directories = await readdir(new URL('../src/app/services/', import.meta.url), { withFileTypes: true });
const slugs = directories.filter(entry => entry.isDirectory()).map(entry => entry.name);
assert.equal(slugs.length, 12);

await Promise.all(slugs.map(async slug => {
  const path = `/services/${slug}/`;
  const response = await fetch(new URL(path, origin), { signal: AbortSignal.timeout(30_000) });
  assert.equal(response.status, 200, path);
  const html = await response.text();
  for (const id of ['service-detail-title', 'service-overview', 'service-capabilities', 'service-contact']) {
    assert.ok(html.includes(`id="${id}"`), `${path} must render ${id}`);
  }
  assert.match(html, /href="\/contact\/"[^>]*>/);
  assert.match(html, /href="\/services\/"[^>]*>[^<]*<svg[^]*?Kembali ke Layanan/);
  const schema = [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)]
    .map(([, text]) => JSON.parse(text)).find(item => item['@type'] === 'Service');
  assert.ok(schema?.name && schema.description && schema.image, path);
  assert.equal(new URL(schema.url).pathname, path);
  assert.equal(schema.aggregateRating ?? schema.review, undefined, path);
  const asset = await fetch(new URL(new URL(schema.image).pathname, origin), { method: 'HEAD' });
  assert.equal(asset.headers.get('content-type'), 'image/webp', path);
}));

console.log(`Verified layout, links, images, and factual Service JSON-LD on ${slugs.length} detail routes.`);
