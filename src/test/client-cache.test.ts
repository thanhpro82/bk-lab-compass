import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  CACHE_KEYS,
  clearClientCache,
  fetchWithCache,
  getCached,
  invalidateCache,
  invalidateCachePrefix,
  setCached,
  STORAGE_PREFIX,
} from "@/lib/client-cache";

describe("client-cache two-tier memory + localStorage layer", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-13T10:00:00.000Z"));
    clearClientCache();
  });

  afterEach(() => {
    clearClientCache();
    vi.useRealTimers();
  });

  it("returns immediate memory hit and persists under hlf_cache_v1: in localStorage", () => {
    setCached(CACHE_KEYS.labs, { count: 36 }, 60_000);

    const hit = getCached<{ count: number }>(CACHE_KEYS.labs);
    expect(hit).not.toBeNull();
    expect(hit?.source).toBe("memory");
    expect(hit?.isStale).toBe(false);
    expect(hit?.data).toEqual({ count: 36 });

    const rawStored = window.localStorage.getItem(`${STORAGE_PREFIX}${CACHE_KEYS.labs}`);
    expect(rawStored).not.toBeNull();
    expect(JSON.parse(rawStored!).data).toEqual({ count: 36 });
  });

  it("hydrates from localStorage when memory cache does not have the key", () => {
    const key = CACHE_KEYS.lab("bk-ai");
    const now = Date.now();
    window.localStorage.setItem(
      `${STORAGE_PREFIX}${key}`,
      JSON.stringify({
        data: { slug: "bk-ai" },
        cachedAt: now,
        expiresAt: now + 60_000,
      }),
    );

    const firstRead = getCached<{ slug: string }>(key);
    expect(firstRead?.source).toBe("storage");
    expect(firstRead?.data).toEqual({ slug: "bk-ai" });

    // Second read should now come directly from hydrated memory cache
    const secondRead = getCached<{ slug: string }>(key);
    expect(secondRead?.source).toBe("memory");
    expect(secondRead?.data).toEqual({ slug: "bk-ai" });
  });

  it("enforces TTL expiry and supports stale-while-revalidate", async () => {
    const key = CACHE_KEYS.questions("bk-ai");
    setCached(key, ["q1"], 1_000);

    vi.advanceTimersByTime(1_500);

    expect(getCached(key)).toBeNull();

    const stale = getCached<string[]>(key, { allowStale: true });
    expect(stale?.isStale).toBe(true);
    expect(stale?.data).toEqual(["q1"]);

    const onRevalidate = vi.fn();
    const fetcher = vi.fn().mockResolvedValue(["q1", "q2"]);

    const result = await fetchWithCache(key, fetcher, {
      ttlMs: 60_000,
      onRevalidate,
    });

    // Returns stale cached value immediately
    expect(result.isFromCache).toBe(true);
    expect(result.isStale).toBe(true);
    expect(result.data).toEqual(["q1"]);

    // Flush microtasks for background revalidation (.then -> .finally -> .then)
    for (let i = 0; i < 5; i += 1) {
      await Promise.resolve();
    }

    expect(fetcher).toHaveBeenCalledTimes(1);
    expect(onRevalidate).toHaveBeenCalledWith(["q1", "q2"], expect.any(Number));
    expect(getCached<string[]>(key)?.data).toEqual(["q1", "q2"]);
  });

  it("deduplicates concurrent in-flight requests for the same key", async () => {
    let resolveFetch!: (value: string[]) => void;
    const fetcher = vi.fn(
      () =>
        new Promise<string[]>((resolve) => {
          resolveFetch = resolve;
        }),
    );

    const p1 = fetchWithCache(CACHE_KEYS.labs, fetcher, { ttlMs: 60_000 });
    const p2 = fetchWithCache(CACHE_KEYS.labs, fetcher, { ttlMs: 60_000 });

    expect(fetcher).toHaveBeenCalledTimes(1);

    resolveFetch(["bk-ai", "sensor-lab"]);
    const [r1, r2] = await Promise.all([p1, p2]);

    expect(r1.data).toEqual(["bk-ai", "sensor-lab"]);
    expect(r2.data).toEqual(["bk-ai", "sensor-lab"]);
    expect(r1.isFromCache).toBe(false);
    expect(r2.isFromCache).toBe(false);
  });

  it("invalidates single keys, prefixes, and full cache across memory and localStorage", () => {
    setCached(CACHE_KEYS.labs, ["all"], 60_000);
    setCached(CACHE_KEYS.lab("bk-ai"), { slug: "bk-ai" }, 60_000);
    setCached(CACHE_KEYS.lab("sensor-lab"), { slug: "sensor-lab" }, 60_000);
    setCached(CACHE_KEYS.questions("bk-ai"), ["q1"], 60_000);

    invalidateCache(CACHE_KEYS.questions("bk-ai"));
    expect(getCached(CACHE_KEYS.questions("bk-ai"))).toBeNull();
    expect(
      window.localStorage.getItem(`${STORAGE_PREFIX}${CACHE_KEYS.questions("bk-ai")}`),
    ).toBeNull();

    invalidateCachePrefix("lab:");
    expect(getCached(CACHE_KEYS.lab("bk-ai"))).toBeNull();
    expect(getCached(CACHE_KEYS.lab("sensor-lab"))).toBeNull();
    expect(getCached(CACHE_KEYS.labs)).not.toBeNull();

    clearClientCache();
    expect(getCached(CACHE_KEYS.labs)).toBeNull();
    expect(window.localStorage.getItem(`${STORAGE_PREFIX}${CACHE_KEYS.labs}`)).toBeNull();
  });
});
