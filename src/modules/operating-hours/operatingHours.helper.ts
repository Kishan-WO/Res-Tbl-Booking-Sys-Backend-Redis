import { findOperatingHoursByRestaurantId } from "./operatingHours.dao.js";
import { operatingHoursByRestaurantCache } from "./operatingHours.cache.js";

export const findOperatingHoursByRestaurantIdOrCache = async (
  restaurantId: string,
) => {
  const cache = operatingHoursByRestaurantCache(restaurantId);

  const cached = await cache.get();
  if (cached) return cached;

  const operatingHours = await findOperatingHoursByRestaurantId(restaurantId);
  await cache.set(operatingHours);

  return operatingHours;
};
