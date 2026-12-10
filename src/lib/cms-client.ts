type ApiEnvelope<T> = { success: boolean; data: T };

export const CMS_ASSET_URL = (process.env.NEXT_PUBLIC_BASE_URL ?? 'https://cms.upsense.co.id').replace(/\/+$/, '');
export const CMS_URL = (process.env.BASE_URL ?? CMS_ASSET_URL).replace(/\/+$/, '');

export function cmsAsset(value: string) {
  return value.startsWith('http') ? value : `${CMS_ASSET_URL}/${value.replace(/^\/+/, '')}`;
}

class CmsHttpError extends Error {
  constructor(path: string, readonly status: number) {
    super(`CMS ${path} -> HTTP ${status}`);
  }
}

async function request<T>(path: string, timeout: number): Promise<T | null> {
  const response = await fetch(`${CMS_URL}${path}`, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(timeout),
  });
  if (response.status === 404) return null;
  if (!response.ok) {
    await response.body?.cancel();
    throw new CmsHttpError(path, response.status);
  }
  const payload = await response.json() as ApiEnvelope<T>;
  return typeof payload.success === 'boolean' ? (payload.success ? payload.data : null) : payload as T;
}

export async function cmsGet<T>(path: string, { retry = false } = {}): Promise<T | null> {
  if (!retry) return request<T>(path, 8000);

  try {
    return await request<T>(path, 5000);
  } catch (error) {
    const transient = error instanceof CmsHttpError
      ? error.status === 408 || error.status >= 500
      : error instanceof TypeError || (error instanceof Error && error.name === 'TimeoutError');
    if (!transient) throw error;
    // Reject on a second failure so the data cache can retain its last successful response.
    return request<T>(path, 8000);
  }
}
