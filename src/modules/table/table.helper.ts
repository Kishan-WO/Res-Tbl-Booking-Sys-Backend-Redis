import { findTableById, findTablesByRestaurantId } from "./table.dao.js";
import { tableByIdCache, tablesByRestaurantCache } from "./table.cache.js";

// ================= FIND TABLE BY ID =================

export const findTableByIdOrCache = async (tableId: string) => {
  const cache = tableByIdCache(tableId);

  const cached = await cache.get();
  if (cached) return cached;

  const table = await findTableById(tableId);
  if (table) await cache.set(table);

  return table;
};

// ================= FIND TABLES BY RESTAURANT =================

export const findTablesByRestaurantIdOrCache = async (restaurantId: string) => {
  const cache = tablesByRestaurantCache(restaurantId);

  const cached = await cache.get();
  if (cached) return cached;

  const tables = await findTablesByRestaurantId(restaurantId);
  await cache.set(tables);

  return tables;
};
