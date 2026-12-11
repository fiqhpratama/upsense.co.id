import assert from 'node:assert/strict';

const [origin = 'http://localhost:3000', slug] = process.argv.slice(2);
assert.ok(slug, 'Pass the CMS slug to check.');
const path = `/blog/${encodeURIComponent(slug)}/`;
const response = await fetch(new URL(path, origin), { signal: AbortSignal.timeout(30_000) });
assert.equal(response.status, 200);
const html = await response.text();
const schema = [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)]
  .map(([, json]) => JSON.parse(json))
  .find(item => item['@type'] === 'BlogPosting');
assert.equal(new URL(schema?.url).pathname, path);
assert.match(html, /<h1 id="article-title"/);
assert.match(html, /<aside aria-labelledby="article-services"/);
assert.match(html, /<\/svg> Kembali<\/a>/);
assert.match(html, /href="\/contact\/"[^>]*>Hubungi UPSENSE/);
const illustration = await fetch(new URL('/insights/service-directory.webp', origin), { method: 'HEAD' });
assert.equal(illustration.headers.get('content-type'), 'image/webp');
const missing = await fetch(new URL('/blog/check-blog-detail-missing/', origin), { signal: AbortSignal.timeout(30_000) });
assert.equal(missing.status, 404);
console.log('Blog detail, canonical schema, navigation, illustration and unknown slug passed.');
