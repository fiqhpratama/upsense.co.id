import assert from 'node:assert/strict';

const origin = process.argv[2] ?? 'http://localhost:3000';
const response = await fetch(new URL('/services/', origin), { signal: AbortSignal.timeout(30_000) });
assert.equal(response.status, 200);

const page = await response.text();
assert.equal((page.match(/role="tab"/g) ?? []).length, 7);
assert.match(page, /href="#jelajahi-layanan"/);
assert.match(page, /href="\/contact\/"/);
assert.match(page, /href="\/services\/core-hris-mobile-attendance\/"/);
assert.match(page, /"@type":"Service"/);
assert.doesNotMatch(page, /"aggregateRating"/);
assert.match(page, /srcSet="\/services\/hero-640\.webp 640w, \/services\/hero-1200\.webp 1200w"/i);
assert.match(page, /"image":"https:\/\/upsense\.co\.id\/services\/hero-1200\.webp"/);
for (const width of [640, 1200]) {
  const image = await fetch(new URL(`/services/hero-${width}.webp`, origin), { method: 'HEAD' });
  assert.equal(image.status, 200);
  assert.equal(image.headers.get('content-type'), 'image/webp');
}
console.log('Services route, seven choices, links and Service structured data passed.');
