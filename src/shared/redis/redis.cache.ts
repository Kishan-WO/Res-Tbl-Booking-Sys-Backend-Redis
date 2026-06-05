import logger from "@/config/logger.config.js";
import redis from "@/config/redis.config.js";

export const getCache = async <T>(key: string): Promise<T | null> => {
  try {
    const data = await redis.get(key);
    if (!data) return null;
    return JSON.parse(data) as T;
  } catch (error) {
    logger.error(`Redis GET error for key "${key}":`, error);
    return null;
  }
};

export const setCache = async (
  key: string,
  value: unknown,
  ttlInSeconds: number,
): Promise<void> => {
  try {
    const stringValue = JSON.stringify(value);
    await redis.set(key, stringValue, {
      EX: ttlInSeconds,
    });
  } catch (error) {
    logger.error(`Redis SET error for key "${key}":`, error);
  }
};

export const deleteCache = async (key: string): Promise<void> => {
  try {
    await redis.del(key);
  } catch (error) {
    logger.error(`Redis DEL error for key "${key}":`, error);
  }
};

export const hasCache = async (key: string): Promise<boolean> => {
  try {
    const count = await redis.exists(key);
    return count > 0;
  } catch (error) {
    logger.error(`Redis EXISTS error for key "${key}":`, error);
    return false;
  }
};

export const deleteCachePattern = async (pattern: string): Promise<void> => {
  try {
    let cursor = "0";
    do {
      const reply = await redis.scan(cursor, {
        MATCH: pattern,
        COUNT: 100,
      });

      cursor = reply.cursor;
      const keys = reply.keys;

      if (keys.length > 0) {
        await redis.del(keys);
      }
    } while (cursor !== "0");
  } catch (error) {
    logger.error(`Redis SCAN/DEL error for pattern "${pattern}":`, error);
  }
};
