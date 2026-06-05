import { getCache, setCache, deleteCache, hasCache } from "./redis.cache.js";

// ================= BASE INTERFACE =================

export interface CacheEntry<T> {
  get: () => Promise<T | null>;
  set: (data: T) => Promise<void>;
  invalidate: () => Promise<void>;
  exists: () => Promise<boolean>;
}

// ================= BUILDER =================

export class CacheEntryBuilder<TData, TEntry extends CacheEntry<TData>> {
  get: TEntry["get"];
  set: TEntry["set"];
  invalidate: TEntry["invalidate"];
  exists: TEntry["exists"];

  private readonly _entry: TEntry;

  constructor(entry: TEntry) {
    this._entry = entry;

    Object.assign(this, entry);

    this.get = entry.get;
    this.set = entry.set;
    this.invalidate = entry.invalidate;
    this.exists = entry.exists;
  }

  customize<TCustom extends Record<string, unknown>>(
    customizations: TCustom,
  ): CacheEntryBuilder<TData, TEntry & TCustom> {
    const merged = { ...this._entry, ...customizations } as TEntry & TCustom;
    return new CacheEntryBuilder<TData, TEntry & TCustom>(merged);
  }

  build(): TEntry {
    return this._entry;
  }
}

// ================= FACTORY =================

export const createCacheEntry = <T>(
  key: string,
  ttl: number,
): CacheEntryBuilder<T, CacheEntry<T>> => {
  const entry: CacheEntry<T> = {
    get: () => getCache<T>(key),
    set: (data: T) => setCache(key, data, ttl),
    invalidate: () => deleteCache(key),
    exists: () => hasCache(key),
  };

  return new CacheEntryBuilder<T, CacheEntry<T>>(entry);
};
