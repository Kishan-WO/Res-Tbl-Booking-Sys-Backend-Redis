import redis from "@/config/redis.config.js";

/**
 * Core utility to acquire an atomic distributed lock.
 */
export const acquireGenericLock = async (
  key: string,
  value: string,
  ttlInSeconds: number,
): Promise<boolean> => {
  try {
    const result = await redis.set(key, value, {
      NX: true,
      EX: ttlInSeconds,
    });
    return result === "OK";
  } catch (error) {
    console.error(`Failed to acquire lock on key ${key}:`, error);
    return false;
  }
};

/**
 * Core utility to release a lock atomically using a Lua script.
 */
export const releaseGenericLock = async (
  key: string,
  lockValue: string,
): Promise<number> => {
  try {
    const luaScript = `
      if redis.call("get", KEYS[1]) == ARGV[1] then
        return redis.call("del", KEYS[1])
      else
        return 0
      end
    `;

    const result = await redis.eval(luaScript, {
      keys: [key],
      arguments: [lockValue],
    });

    return result as number;
  } catch (error) {
    console.error(`Failed to release lock on key ${key}:`, error);
    return 0;
  }
};
