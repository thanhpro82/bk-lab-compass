export const STORAGE_PREFIX = "hlf_cache_v1:";

export const CACHE_TTL_MS = {
  labs: 10 * 60 * 1000,
  lab: 10 * 60 * 1000,
  questions: 60 * 1000,
} as const;

export const CACHE_KEYS = {
  labs: "labs",
  lab: (slug: string) => `lab:${slug}`,
  questions: (labSlug: string) => `questions:${labSlug}`,
} as const;

export type CacheEntry<T> = {
  data: T;
  cachedAt: number;
  expiresAt: number;
};

export type CacheReadResult<T> = {
  data: T;
  cachedAt: number;
  expiresAt: number;
  isStale: boolean;
  source: "memory" | "storage";
};

export type FetchWithCacheOptions<T> = {
  ttlMs: number;
  force?: boolean;
  allowStale?: boolean;
  onRevalidate?: (data: T, cachedAt: number) => void;
};

export type FetchWithCacheResult<T> = {
  data: T;
  cachedAt: number;
  isFromCache: boolean;
  isStale: boolean;
};

const memoryCache = new Map<string, CacheEntry<unknown>>();
const inFlightRequests = new Map<string, Promise<CacheEntry<unknown>>>();

function getStorage(): Storage | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function toStorageKey(key: string): string {
  return `${STORAGE_PREFIX}${key}`;
}

function isValidEntry<T>(value: unknown): value is CacheEntry<T> {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;
  return (
    "data" in candidate &&
    typeof candidate.cachedAt === "number" &&
    typeof candidate.expiresAt === "number"
  );
}

function readFromStorage<T>(key: string): CacheEntry<T> | null {
  const storage = getStorage();
  if (!storage) return null;
  try {
    const raw = storage.getItem(toStorageKey(key));
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!isValidEntry<T>(parsed)) {
      storage.removeItem(toStorageKey(key));
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function writeToStorage<T>(key: string, entry: CacheEntry<T>): void {
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.setItem(toStorageKey(key), JSON.stringify(entry));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

function removeFromStorage(key: string): void {
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.removeItem(toStorageKey(key));
  } catch {
    // Ignore storage access errors
  }
}

export function getCached<T>(
  key: string,
  options?: { allowStale?: boolean },
): CacheReadResult<T> | null {
  const now = Date.now();
  const allowStale = options?.allowStale ?? false;

  const memEntry = memoryCache.get(key) as CacheEntry<T> | undefined;
  if (memEntry) {
    const isStale = now >= memEntry.expiresAt;
    if (!isStale || allowStale) {
      return {
        data: memEntry.data,
        cachedAt: memEntry.cachedAt,
        expiresAt: memEntry.expiresAt,
        isStale,
        source: "memory",
      };
    }
    return null;
  }

  const storageEntry = readFromStorage<T>(key);
  if (!storageEntry) {
    return null;
  }

  memoryCache.set(key, storageEntry as CacheEntry<unknown>);
  const isStale = now >= storageEntry.expiresAt;
  if (!isStale || allowStale) {
    return {
      data: storageEntry.data,
      cachedAt: storageEntry.cachedAt,
      expiresAt: storageEntry.expiresAt,
      isStale,
      source: "storage",
    };
  }

  return null;
}

export function setCached<T>(key: string, data: T, ttlMs: number): CacheEntry<T> {
  const now = Date.now();
  const entry: CacheEntry<T> = {
    data,
    cachedAt: now,
    expiresAt: now + ttlMs,
  };
  memoryCache.set(key, entry as CacheEntry<unknown>);
  writeToStorage(key, entry);
  return entry;
}

export function invalidateCache(key: string): void {
  memoryCache.delete(key);
  removeFromStorage(key);
}

export function invalidateCachePrefix(prefix: string): void {
  for (const key of Array.from(memoryCache.keys())) {
    if (key.startsWith(prefix)) {
      memoryCache.delete(key);
    }
  }

  const storage = getStorage();
  if (!storage) return;

  try {
    const fullPrefix = toStorageKey(prefix);
    const keysToRemove: string[] = [];
    for (let i = 0; i < storage.length; i += 1) {
      const storageKey = storage.key(i);
      if (storageKey && storageKey.startsWith(fullPrefix)) {
        keysToRemove.push(storageKey);
      }
    }
    for (const storageKey of keysToRemove) {
      storage.removeItem(storageKey);
    }
  } catch {
    // Ignore storage enumeration errors
  }
}

export function clearClientCache(): void {
  memoryCache.clear();
  inFlightRequests.clear();
  invalidateCachePrefix("");
}

function runDeduplicatedFetch<T>(
  key: string,
  fetcher: () => Promise<T>,
  ttlMs: number,
): Promise<CacheEntry<T>> {
  const existing = inFlightRequests.get(key) as Promise<CacheEntry<T>> | undefined;
  if (existing) {
    return existing;
  }

  const request = fetcher()
    .then((data) => setCached(key, data, ttlMs))
    .finally(() => {
      inFlightRequests.delete(key);
    });

  inFlightRequests.set(key, request as Promise<CacheEntry<unknown>>);
  return request;
}

export async function fetchWithCache<T>(
  key: string,
  fetcher: () => Promise<T>,
  options: FetchWithCacheOptions<T>,
): Promise<FetchWithCacheResult<T>> {
  const { ttlMs, force = false, allowStale = true, onRevalidate } = options;

  if (!force) {
    const hit = getCached<T>(key, { allowStale: true });
    if (hit && !hit.isStale) {
      return {
        data: hit.data,
        cachedAt: hit.cachedAt,
        isFromCache: true,
        isStale: false,
      };
    }

    if (hit && hit.isStale && allowStale) {
      void runDeduplicatedFetch(key, fetcher, ttlMs)
        .then((fresh) => {
          onRevalidate?.(fresh.data, fresh.cachedAt);
        })
        .catch(() => {
          // Keep serving cached data silently on background revalidation error
        });

      return {
        data: hit.data,
        cachedAt: hit.cachedAt,
        isFromCache: true,
        isStale: true,
      };
    }
  }

  const fresh = await runDeduplicatedFetch(key, fetcher, ttlMs);
  return {
    data: fresh.data,
    cachedAt: fresh.cachedAt,
    isFromCache: false,
    isStale: false,
  };
}
