import assert from 'node:assert/strict';

const origin = process.argv[2] ?? 'http://localhost:3000';
const response = await fetch(new URL('/blog/', origin), { signal: AbortSignal.timeout(30_000) });
assert.equal(response.status, 200);

const page = await response.text();
assert.match(page, /Jelajahi Semua Insight/);
assert.match(page, /Wawasan untuk/);
assert.equal((page.match(/aria-pressed="/g) ?? []).length, 5);
assert.match(page, /Cari artikel atau topik/);
if (process.argv.includes('--cms-unavailable')) {
  assert.match(page, /Artikel sementara tidak dapat dimuat/);
}
console.log('Insights returned HTTP 200 with the article section.');

const slug = process.argv.slice(3).find((arg) => !arg.startsWith('--'));
if (slug) {
  const path = `/blog/${encodeURIComponent(slug)}/`;
  assert.ok(page.includes(`href="${path}"`), 'Insights lists the requested CMS article');
  const article = await fetch(new URL(path, origin), { signal: AbortSignal.timeout(30_000) });
  assert.equal(article.status, 200);
  assert.match(await article.text(), /"@type":"BlogPosting"/);
  const missing = await fetch(new URL('/blog/check-insights-missing-article/', origin), { signal: AbortSignal.timeout(30_000) });
  assert.equal(missing.status, 404);
  console.log(`Insights article ${path} returned HTTP 200 and missing article returned HTTP 404.`);
}
