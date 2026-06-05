import { createCacheEntry } from "@/shared/redis/redis.cacheFactory.js";
import type { ITable } from "./table.model.js";

// ================= KEYS & TTLS =================

export const TABLE_KEYS = {
  byId: (tableId: string) => `table:id:${tableId}`,
  byRestaurant: (restaurantId: string) => `table:restaurant:${restaurantId}`,
};

const TABLE_TTLS = {
  BY_ID: 30 * 60, // 30 min
  BY_RESTAURANT: 15 * 60, // 15 min
};

// ================= CACHE ENTRIES =================

export const tableByIdCache = (tableId: string) =>
  createCacheEntry<ITable>(TABLE_KEYS.byId(tableId), TABLE_TTLS.BY_ID);

export const tablesByRestaurantCache = (restaurantId: string) =>
  createCacheEntry<ITable[]>(
    TABLE_KEYS.byRestaurant(restaurantId),
    TABLE_TTLS.BY_RESTAURANT,
  );
