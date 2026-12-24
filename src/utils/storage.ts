export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

function getDefaultStorage(): StorageLike | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    return window.localStorage;
  } catch {
    return null;
  }
}

/**
 * Safely reads and validates a string array from storage, protecting against
 * missing storage (SSR/privacy mode), corrupted JSON, and oversized arrays.
 */
export function safeReadStringList(
  key: string,
  fallback: string[],
  maxItems = 200,
  storage: StorageLike | null = getDefaultStorage()
): string[] {
  if (!storage) return fallback;
  try {
    const raw = storage.getItem(key);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return fallback;
    return parsed
      .filter((item): item is string => typeof item === 'string' && item.length > 0)
      .slice(0, maxItems);
  } catch {
    return fallback;
  }
}

/**
 * Safely reads a string value constrained to an optional allow-list.
 */
export function safeReadString<T extends string>(
  key: string,
  fallback: T,
  allowed?: readonly T[],
  storage: StorageLike | null = getDefaultStorage()
): T {
  if (!storage) return fallback;
  try {
    const raw = storage.getItem(key);
    if (!raw) return fallback;
    if (allowed && !allowed.includes(raw as T)) return fallback;
    return raw as T;
  } catch {
    return fallback;
  }
}

/**
 * Safely writes a serialized value to storage, silently ignoring quota or
 * sandboxed iframe security errors.
 */
export function safeWriteStorage(
  key: string,
  value: string,
  storage: StorageLike | null = getDefaultStorage()
): boolean {
  if (!storage) return false;
  try {
    storage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}
