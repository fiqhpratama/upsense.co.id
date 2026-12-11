import assert from 'node:assert/strict';

const origin = process.argv[2] ?? 'http://localhost:3000';
const response = await fetch(new URL('/contact/', origin), { signal: AbortSignal.timeout(30_000) });
assert.equal(response.status, 200);

const html = await response.text();
assert.match(html, /id="contact-page-title"[^>]*>Mari Bangun/);
assert.match(html, /<form[^>]+aria-labelledby="consultation-title"/);
assert.match(html, /<input(?=[^>]+type="email")(?=[^>]+required)/);
assert.match(html, /<textarea(?=[^>]+name="brief")(?=[^>]+required)/);
assert.match(html, /https:\/\/api\.whatsapp\.com\/send\?phone=6285217000041/);
assert.match(html, /https:\/\/www\.google\.com\/maps\/search\/\?api=1&amp;query=The\+Kensington\+Office\+Tower/);
assert.match(html, /<iframe[^>]+src="https:\/\/www\.google\.com\/maps\/embed\?pb=[^"]+The%20Kensington%20Office%20Tower/);
assert.match(html, /"postalCode":"14240"/);
assert.doesNotMatch(html, /Wisma SMR|14350/);
console.log('Contact route, form requirements, and sales and office destinations passed.');
