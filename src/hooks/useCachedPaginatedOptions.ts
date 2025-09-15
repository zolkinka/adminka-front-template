import { useCallback, useEffect, useState } from 'react';
import type { SelectOptionType } from 'crm-ui';

/**
 * Универсальный хук для загрузки, пагинации и кэширования опций селекта.
 * Использование:
 * const { options, loading, reload } = useCachedPaginatedOptions({
 *   cacheKey: `roles:${projectUuid}`,
 *   enabled: !!projectUuid,
 *   fetchPage: (offset, limit) => rolesFindAll(...).then(r => ({ items: r.data, hasMore: r.hasMore })),
 *   mapItem: r => ({ label: r.name, value: r.uuid })
 * });
 */
export interface UseCachedPaginatedOptionsParams<T> {
  /** Ключ для глобального кэша. Если не указан — кэш отключён */
  cacheKey?: string;
  /** Включить автозагрузку */
  enabled?: boolean;
  /** Размер страницы (по умолчанию 100) */
  limit?: number;
  /** Функция загрузки одной страницы */
  fetchPage: (offset: number, limit: number) => Promise<{ items: T[]; hasMore: boolean }>; 
  /** Маппинг элемента в SelectOption */
  mapItem: (item: T) => SelectOptionType;
  /** TTL кэша мс (по умолчанию бесконечно) */
  ttlMs?: number;
}

interface CacheEntry { options: SelectOptionType[]; timestamp: number; }
const GLOBAL_CACHE = new Map<string, CacheEntry>();

export interface UseCachedPaginatedOptionsResult {
  options: SelectOptionType[];
  loading: boolean;
  reload: () => void;
  /** Принудительно очистить кэш по cacheKey */
  invalidate: () => void;
}

export function useCachedPaginatedOptions<T>(params: UseCachedPaginatedOptionsParams<T>): UseCachedPaginatedOptionsResult {
  const { cacheKey, enabled = true, limit = 100, fetchPage, mapItem, ttlMs } = params;
  const [options, setOptions] = useState<SelectOptionType[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshTick, setRefreshTick] = useState(0);

  const isCacheValid = useCallback(() => {
    if (!cacheKey) return false;
    const entry = GLOBAL_CACHE.get(cacheKey);
    if (!entry) return false;
    if (!ttlMs) return true;
    return Date.now() - entry.timestamp < ttlMs;
  }, [cacheKey, ttlMs]);

  const load = useCallback(async () => {
    if (!enabled) return;
    if (loading) return;

    // Кэш
    if (cacheKey && isCacheValid()) {
      const entry = GLOBAL_CACHE.get(cacheKey);
      if (entry) {
        setOptions(entry.options);
        return;
      }
    }

    setLoading(true);
    try {
      let offset = 0;
      const aggregated: SelectOptionType[] = [];
      while (true) {
        const { items, hasMore } = await fetchPage(offset, limit);
        for (const it of items) {
          aggregated.push(mapItem(it));
        }
        if (!hasMore) break;
        offset += limit;
      }
      setOptions(aggregated);
      if (cacheKey) {
        GLOBAL_CACHE.set(cacheKey, { options: aggregated, timestamp: Date.now() });
      }
    } finally {
      setLoading(false);
    }
  }, [enabled, loading, cacheKey, isCacheValid, fetchPage, limit, mapItem]);

  const reload = useCallback(() => {
    if (cacheKey) GLOBAL_CACHE.delete(cacheKey);
    setRefreshTick(t => t + 1);
  }, [cacheKey]);

  const invalidate = useCallback(() => {
    if (cacheKey) GLOBAL_CACHE.delete(cacheKey);
  }, [cacheKey]);

  useEffect(() => { load(); }, [load, refreshTick]);

  return { options, loading, reload, invalidate };
}