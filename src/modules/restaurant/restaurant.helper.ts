import { findRestaurantById } from "./restaurant.dao.js";
import { restaurantByIdCache } from "./restaurant.cache.js";

export const findRestaurantByIdOrCached = async (restaurantId: string) => {
  const cache = restaurantByIdCache(restaurantId);

  const cached = await cache.get();
  if (cached) return cached;

  const restaurant = await findRestaurantById(restaurantId);
  if (restaurant) await cache.set(restaurant);

  return restaurant;
};
