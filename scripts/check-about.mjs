import assert from 'node:assert/strict';

const origin = process.argv[2] ?? 'http://localhost:3000';
const response = await fetch(new URL('/about/', origin), { signal: AbortSignal.timeout(30_000) });
assert.equal(response.status, 200);

const html = await response.text();
assert.match(html, /Mitra transformasi digital bagi bisnis di Jakarta/);
assert.equal((html.match(/<h3 lang="en"/g) ?? []).length, 8);
assert.match(html, /srcSet="\/about\/team-640\.webp 640w, \/about\/team-1200\.webp 1200w"/i);
assert.match(html, /https:\/\/api\.whatsapp\.com\/send\?phone=6285217000041/);
console.log('About route, eight company values, responsive photo, and contact link passed.');
