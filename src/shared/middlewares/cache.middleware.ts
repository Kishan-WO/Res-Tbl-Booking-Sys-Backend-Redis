import type { Request, Response, NextFunction } from "express";
import { getCache, setCache } from "@/shared/redis/redis.cache.js";
import logger from "@/config/logger.config.js";

export const cacheMiddleware = (ttlInSeconds: number = 60 * 5) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    if (req.method !== "GET") return next();

    const key = `route-cache:${req.method}:${req.originalUrl}`;

    const cached = await getCache<unknown>(key);

    if (cached) {
      logger.info(`Cache HIT: ${key}`);
      res.setHeader("X-Cache", "HIT");
      return res.json(cached);
    }

    logger.info(`Cache MISS: ${key}`);
    res.setHeader("X-Cache", "MISS");

    const originalJson = res.json.bind(res);

    res.json = (body: unknown) => {
      // only cache successful responses
      if (res.statusCode >= 200 && res.statusCode < 300) {
        setCache(key, body, ttlInSeconds).catch((err) =>
          logger.error(`Cache SET error for key "${key}":`, err),
        );
      }

      return originalJson(body);
    };

    next();
  };
};
