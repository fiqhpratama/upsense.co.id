import assert from 'node:assert/strict';

const origin = process.argv[2] ?? 'http://localhost:3000';
const response = await fetch(new URL('/portfolio/', origin), { signal: AbortSignal.timeout(30_000) });
assert.equal(response.status, 200);

const html = await response.text();
assert.match(html, /href="#portofolio"/);
assert.match(html, /id="portofolio"/);
assert.match(html, /href="\/portfolio\/bill-of-materials-manufaktur\/"/);
assert.equal(new Set([...html.matchAll(/href="(\/portfolio\/[a-z0-9-]+\/)"/g)].map(([, href]) => href)).size, 8);
assert.equal((html.match(/>BACAAN TERKAIT</g) ?? []).length, 2);
assert.doesNotMatch(html, /"aggregateRating"/);
console.log('Portfolio route, eight projects, two related articles and hero anchor passed.');
