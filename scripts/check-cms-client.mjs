import assert from 'node:assert/strict';
import { test } from 'node:test';

process.env.BASE_URL = 'https://cms.test/';
process.env.NEXT_PUBLIC_BASE_URL = 'https://assets.test';
const { cmsGet, cmsAsset } = await import('../src/lib/cms-client.ts');
const endpoint = '/api/blog-posts';

test('Insights retries a timeout against the server origin', async ({ mock }) => {
  const fetch = mock.method(globalThis, 'fetch', async () => Response.json({ success: true, data: [] }));
  fetch.mock.mockImplementationOnce(async () => { throw new DOMException('Timed out', 'TimeoutError'); });

  assert.deepEqual(await cmsGet(endpoint, { retry: true }), []);
  assert.equal(fetch.mock.callCount(), 2);
  assert.equal(fetch.mock.calls[1].arguments[0], 'https://cms.test/api/blog-posts');
  assert.equal(cmsAsset('/image.jpg'), 'https://assets.test/image.jpg');
});

test('Insights stops after two upstream failures', async ({ mock }) => {
  const fetch = mock.method(globalThis, 'fetch', async () => new Response(null, { status: 522 }));
  await assert.rejects(cmsGet(endpoint, { retry: true }), /HTTP 522/);
  assert.equal(fetch.mock.callCount(), 2);
});

test('Insights does not retry a missing article', async ({ mock }) => {
  const fetch = mock.method(globalThis, 'fetch', async () => new Response(null, { status: 404 }));
  assert.equal(await cmsGet(`${endpoint}/missing`, { retry: true }), null);
  assert.equal(fetch.mock.callCount(), 1);
});
