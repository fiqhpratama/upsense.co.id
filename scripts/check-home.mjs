import assert from 'node:assert/strict';

const origin = process.argv[2] ?? 'http://localhost:3000';
const response = await fetch(new URL('/', origin), { signal: AbortSignal.timeout(30_000) });
assert.equal(response.status, 200);

const page = await response.text();
assert.match(page, /<h1[^>]*>Software untuk/);
assert.match(page, /href="#services"/);
assert.match(page, /<section id="services"/);
assert.match(page, /href="\/contact\/"/);
assert.equal((page.match(/<a\b[^>]*href="\/portfolio\/"[^>]*>Studi Kasus<\/a>/g) ?? []).length, 2);
assert.match(page, /href="\/post\/software-bill-of-material-aluminium-industry\/"/);
assert.match(page, /Pelajari Layanan/);
assert.match(page, /Baca Studi Kasus/);
assert.match(page, /srcSet="\/home\/upsense-hero-640\.webp 640w, \/home\/upsense-hero-1200\.webp 1200w"/i);

const images = await Promise.all(
  ['upsense-hero-640.webp', 'upsense-hero-1200.webp', 'dms.jpg', 'budget.jpg', 'factory.jpg'].map((file) =>
    fetch(new URL(`/home/${file}`, origin), { method: 'HEAD' })
  )
);
assert.ok(images.every((image) => image.ok && image.headers.get('content-type')?.startsWith('image/')));
console.log('Homepage route, navigation targets, and featured images passed.');
