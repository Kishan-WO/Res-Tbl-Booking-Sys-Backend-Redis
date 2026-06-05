import { createCacheEntry } from "@/shared/redis/redis.cacheFactory.js";
import { deleteCache } from "@/shared/redis/redis.cache.js";
import type { IRestaurant } from "./restaurant.model.js";

// ================= KEYS & TTLS =================

export const RESTAURANT_KEYS = {
  byId: (restaurantId: string) => `restaurant:id:${restaurantId}`,
};

const RESTAURANT_TTL = 30 * 60; // 30 minutes

// ================= CACHE ENTRIES =================

export const restaurantByIdCache = (restaurantId: string) =>
  createCacheEntry<IRestaurant>(
    RESTAURANT_KEYS.byId(restaurantId),
    RESTAURANT_TTL,
  );

// ================= CASCADE INVALIDATION =================

export const invalidateRestaurantCascade = async (
  restaurantId: string,
  tableIds: string[],
): Promise<void> => {
  await Promise.all([
    // restaurant itself
    deleteCache(`restaurant:id:${restaurantId}`),

    // all tables list for this restaurant
    deleteCache(`table:restaurant:${restaurantId}`),

    // each individual table
    ...tableIds.map((id) => deleteCache(`table:id:${id}`)),

    // operating hours
    deleteCache(`operating-hours:restaurant:${restaurantId}`),
  ]);
};
