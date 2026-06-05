import { createCacheEntry } from "@/shared/redis/redis.cacheFactory.js";
import type { IOperatingHours } from "./operatingHours.model.js";

// ================= KEYS & TTLS =================

const OPERATING_HOURS_KEYS = {
  byRestaurant: (restaurantId: string) =>
    `operating-hours:restaurant:${restaurantId}`,
};

const OPERATING_HOURS_TTL = 60 * 60; // 1 hour

// ================= CACHE ENTRIES =================

export const operatingHoursByRestaurantCache = (restaurantId: string) =>
  createCacheEntry<IOperatingHours[]>(
    OPERATING_HOURS_KEYS.byRestaurant(restaurantId),
    OPERATING_HOURS_TTL,
  );
