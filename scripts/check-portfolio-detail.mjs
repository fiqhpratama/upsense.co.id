import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';

const origin = process.argv[2] ?? 'http://localhost:3000';
const content = new URL('../content/portfolio/', import.meta.url);
const files = (await readdir(content)).filter(file => file.endsWith('.md'));
assert.ok(files.length > 1);

await Promise.all(files.map(async file => {
  const markdown = await readFile(new URL(file, content), 'utf8');
  const slug = markdown.match(/^slug: "([^"]+)"$/m)?.[1];
  assert.ok(slug, file);
  const path = `/portfolio/${slug}/`;
  const response = await fetch(new URL(path, origin), { signal: AbortSignal.timeout(30_000) });
  assert.equal(response.status, 200, path);
  const html = await response.text();
  assert.match(html, /id="portfolio-detail-title"/, path);
  assert.match(html, /id="portfolio-story"/, path);
  assert.match(html, /id="portfolio-capabilities"/, path);
  assert.match(html, /Kembali ke Portofolio/, path);

  const image = html.match(/src="(\/portfolio\/portfolio-preview-\d+\.webp)"/)?.[1];
  assert.ok(image, path);
  assert.equal((await fetch(new URL(image, origin))).status, 200, image);
  if (slug === 'bill-of-materials-manufaktur') {
    assert.equal(image, '/portfolio/portfolio-preview-1.webp');
    assert.match(html, /TOSTEM Bill of Materials &amp; Supply Chain Management/);
    assert.match(html, /Zero Waste &amp; Yield Rates/);
  }
  if (slug === 'sistem-anggaran-pengeluaran') {
    assert.match(html, /Kategori pengeluaran/);
    assert.match(html, /Vehicle Running Cost/);
    assert.match(html, /href="\/portfolio\/tunggal-idaman-abdi-inventory-inbound\//);
  }
}));

const missing = await fetch(new URL('/portfolio/check-missing-project/', origin));
assert.equal(missing.status, 404);
console.log(`${files.length} portfolio details, their project images, and unknown slug handling passed.`);
