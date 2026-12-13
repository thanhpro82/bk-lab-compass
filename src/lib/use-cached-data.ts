"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  CACHE_KEYS,
  CACHE_TTL_MS,
  fetchWithCache,
  getCached,
  setCached,
} from "./client-cache";
import type {
  AnonymousQuestionRecord,
  Lab,
  LabCatalogData,
  QuestionAnswer,
} from "./labs";

export type CachedCatalogPayload = {
  labs: Lab[];
  process: LabCatalogData["process"];
  generalFaqs: QuestionAnswer[];
  site?: LabCatalogData["site"];
  hero?: LabCatalogData["hero"];
  categories?: LabCatalogData["categories"];
  questionSuggestions?: LabCatalogData["questionSuggestions"];
  fetchedAt?: string;
};

export type UseCachedDataResult<T> = {
  data: T;
  isRefreshing: boolean;
  isFromCache: boolean;
  cachedAt: number | null;
  refresh: () => Promise<void>;
  mutateLocal: (updater: T | ((prev: T) => T)) => void;
};

function useCachedResource<T>(
  cacheKey: string,
  ttlMs: number,
  initialData: T,
  fetcher: () => Promise<T>,
  options?: { hasInitialData?: boolean },
): UseCachedDataResult<T> {
  const hasInitialData = options?.hasInitialData ?? true;
  const fetcherRef = useRef(fetcher);
  fetcherRef.current = fetcher;
  const initialDataRef = useRef(initialData);
  initialDataRef.current = initialData;

  const [data, setData] = useState<T>(initialData);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isFromCache, setIsFromCache] = useState(false);
  const [cachedAt, setCachedAt] = useState<number | null>(null);

  useEffect(() => {
    let active = true;

    const existing = getCached<T>(cacheKey, { allowStale: true });

    if (existing && !existing.isStale) {
      setData(existing.data);
      setCachedAt(existing.cachedAt);
      setIsFromCache(true);
      return () => {
        active = false;
      };
    }

    if (existing && existing.isStale) {
      setData(existing.data);
      setCachedAt(existing.cachedAt);
      setIsFromCache(true);
      setIsRefreshing(true);

      void fetchWithCache(cacheKey, () => fetcherRef.current(), {
        ttlMs,
        force: true,
      })
        .then((fresh) => {
          if (!active) return;
          setData(fresh.data);
          setCachedAt(fresh.cachedAt);
          setIsFromCache(false);
        })
        .catch(() => {
          // Keep stale cached data if background refresh fails
        })
        .finally(() => {
          if (active) setIsRefreshing(false);
        });

      return () => {
        active = false;
      };
    }

    if (hasInitialData) {
      const currentInitial = initialDataRef.current;
      const hydrated = setCached(cacheKey, currentInitial, ttlMs);
      setData(currentInitial);
      setCachedAt(hydrated.cachedAt);
      setIsFromCache(false);
      return () => {
        active = false;
      };
    }

    setIsRefreshing(true);
    void fetchWithCache(cacheKey, () => fetcherRef.current(), { ttlMs })
      .then((result) => {
        if (!active) return;
        setData(result.data);
        setCachedAt(result.cachedAt);
        setIsFromCache(result.isFromCache);
      })
      .catch(() => {
        // Keep initial fallback if request fails
      })
      .finally(() => {
        if (active) setIsRefreshing(false);
      });

    return () => {
      active = false;
    };
  }, [cacheKey, ttlMs, hasInitialData]);

  const refresh = useCallback(async () => {
    setIsRefreshing(true);
    try {
      const fresh = await fetchWithCache(cacheKey, () => fetcherRef.current(), {
        ttlMs,
        force: true,
      });
      setData(fresh.data);
      setCachedAt(fresh.cachedAt);
      setIsFromCache(false);
    } finally {
      setIsRefreshing(false);
    }
  }, [cacheKey, ttlMs]);

  const mutateLocal = useCallback(
    (updater: T | ((prev: T) => T)) => {
      setData((prev) => {
        const next =
          typeof updater === "function" ? (updater as (current: T) => T)(prev) : updater;
        const stored = setCached(cacheKey, next, ttlMs);
        setCachedAt(stored.cachedAt);
        setIsFromCache(true);
        return next;
      });
    },
    [cacheKey, ttlMs],
  );

  return {
    data,
    isRefreshing,
    isFromCache,
    cachedAt,
    refresh,
    mutateLocal,
  };
}

export function useCachedCatalog(
  initialData: CachedCatalogPayload,
): UseCachedDataResult<CachedCatalogPayload> {
  const fetcher = useCallback(async (): Promise<CachedCatalogPayload> => {
    const response = await fetch("/api/labs", { cache: "no-store" });
    const payload = (await response.json()) as {
      ok?: boolean;
      labs?: Lab[];
      process?: LabCatalogData["process"];
      generalFaqs?: QuestionAnswer[];
      site?: LabCatalogData["site"];
      hero?: LabCatalogData["hero"];
      categories?: LabCatalogData["categories"];
      questionSuggestions?: LabCatalogData["questionSuggestions"];
      fetchedAt?: string;
      error?: string;
    };

    if (!response.ok || !payload.ok || !Array.isArray(payload.labs)) {
      throw new Error(payload.error ?? "Không thể cập nhật danh bạ phòng lab.");
    }

    return {
      labs: payload.labs,
      process: payload.process ?? initialData.process,
      generalFaqs: payload.generalFaqs ?? initialData.generalFaqs,
      site: payload.site ?? initialData.site,
      hero: payload.hero ?? initialData.hero,
      categories: payload.categories ?? initialData.categories,
      questionSuggestions: payload.questionSuggestions ?? initialData.questionSuggestions,
      fetchedAt: payload.fetchedAt,
    };
  }, [initialData]);

  return useCachedResource(CACHE_KEYS.labs, CACHE_TTL_MS.labs, initialData, fetcher, {
    hasInitialData: initialData.labs.length > 0,
  });
}

export function useCachedLab(slug: string, initialLab: Lab): UseCachedDataResult<Lab> {
  const fetcher = useCallback(async (): Promise<Lab> => {
    const response = await fetch(`/api/labs/${encodeURIComponent(slug)}`, {
      cache: "no-store",
    });
    const payload = (await response.json()) as {
      ok?: boolean;
      lab?: Lab;
      error?: string;
    };

    if (!response.ok || !payload.ok || !payload.lab) {
      throw new Error(payload.error ?? "Không thể cập nhật hồ sơ phòng lab.");
    }

    return payload.lab;
  }, [slug]);

  return useCachedResource(CACHE_KEYS.lab(slug), CACHE_TTL_MS.lab, initialLab, fetcher, {
    hasInitialData: Boolean(initialLab?.slug),
  });
}

export function useCachedQuestions(
  labSlug: string,
  initialQuestions: AnonymousQuestionRecord[],
): UseCachedDataResult<AnonymousQuestionRecord[]> {
  const fetcher = useCallback(async (): Promise<AnonymousQuestionRecord[]> => {
    const response = await fetch(
      `/api/questions?labSlug=${encodeURIComponent(labSlug)}`,
      { cache: "no-store" },
    );
    const payload = (await response.json()) as {
      ok?: boolean;
      questions?: AnonymousQuestionRecord[];
      error?: string;
    };

    if (!response.ok || !payload.ok || !Array.isArray(payload.questions)) {
      throw new Error(payload.error ?? "Không thể cập nhật danh sách câu hỏi.");
    }

    return payload.questions;
  }, [labSlug]);

  return useCachedResource(
    CACHE_KEYS.questions(labSlug),
    CACHE_TTL_MS.questions,
    initialQuestions,
    fetcher,
    { hasInitialData: true },
  );
}
