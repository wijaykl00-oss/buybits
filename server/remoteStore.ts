/**
 * Remote persistent KV store adapter for serverless deployments (Vercel KV / Upstash Redis REST).
 * Falls back cleanly to local atomic disk persistence when no remote KV environment variables are configured.
 */

export type StorageMode = 'REMOTE_KV' | 'LOCAL_DISK' | 'EPHEMERAL_TMP';

const REMOTE_DB_KEY = process.env.BUYBITS_DB_KEY?.trim() || 'buybits:db:v1';

export function getRemoteKvConfig(): { url: string; token: string } | null {
  const url =
    process.env.KV_REST_API_URL?.trim() ||
    process.env.UPSTASH_REDIS_REST_URL?.trim() ||
    '';
  const token =
    process.env.KV_REST_API_TOKEN?.trim() ||
    process.env.UPSTASH_REDIS_REST_TOKEN?.trim() ||
    '';

  if (!url || !token) return null;
  return { url: url.replace(/\/+$/, ''), token };
}

export function isRemoteKvEnabled(): boolean {
  return Boolean(getRemoteKvConfig());
}

export async function loadRemoteDbState<T>(): Promise<T | null> {
  const cfg = getRemoteKvConfig();
  if (!cfg) return null;

  try {
    const res = await fetch(`${cfg.url}/get/${encodeURIComponent(REMOTE_DB_KEY)}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${cfg.token}`,
      },
      cache: 'no-store',
    });

    if (!res.ok) {
      console.error(`[RemoteStore] Failed to load remote DB state (HTTP ${res.status})`);
      return null;
    }

    const body = (await res.json()) as { result?: string | T | null };
    if (body?.result == null) {
      return null;
    }

    if (typeof body.result === 'string') {
      return JSON.parse(body.result) as T;
    }
    return body.result as T;
  } catch (err) {
    console.error('[RemoteStore] Network error loading remote DB state:', err);
    return null;
  }
}

export async function saveRemoteDbState<T>(state: T): Promise<boolean> {
  const cfg = getRemoteKvConfig();
  if (!cfg) return false;

  try {
    const serialized = JSON.stringify(state);
    const cmdRes = await fetch(cfg.url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${cfg.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(['SET', REMOTE_DB_KEY, serialized]),
    });

    if (!cmdRes.ok) {
      console.error(`[RemoteStore] Failed to save remote DB state (HTTP ${cmdRes.status})`);
      return false;
    }

    return true;
  } catch (err) {
    console.error('[RemoteStore] Network error saving remote DB state:', err);
    return false;
  }
}
