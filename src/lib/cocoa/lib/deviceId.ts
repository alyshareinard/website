import { isUuid, uuid } from './uuid';

const KEY = 'choco.deviceId';

let cached: string | null = null;

/**
 * Anonymous per-browser client id (the web equivalent of the iOS Keychain id).
 * Sent as `X-Client-Id` and stored as `user_id` on uploaded ratings.
 */
export function getDeviceId(): string {
  if (cached) return cached;
  try {
    const existing = localStorage.getItem(KEY);
    if (existing && isUuid(existing)) return (cached = existing);
  } catch {
    /* storage unavailable (private mode etc.) – fall through to an in-memory id */
  }
  const fresh = uuid().toUpperCase();
  try {
    localStorage.setItem(KEY, fresh);
  } catch {
    /* ignore */
  }
  return (cached = fresh);
}

/** Replace the id with a previously-used one (to migrate data between browsers/devices). */
export function replaceDeviceId(next: string): boolean {
  const value = next.trim();
  if (!isUuid(value)) return false;
  try {
    localStorage.setItem(KEY, value.toUpperCase());
  } catch {
    return false;
  }
  cached = value.toUpperCase();
  return true;
}
