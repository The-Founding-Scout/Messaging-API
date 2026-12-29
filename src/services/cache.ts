
import { isRedisReady } from "@/config/redis.js";
import redisClient from "@/config/redis.js";
import logger from "@/utils/logger.js";

export async function get<T>(key: string): Promise<T | null> {
  if (!isRedisReady()) {
    return null;
  }

  try {
    const value = await redisClient.get(key);

    return value ? JSON.parse(value) as T : null;
  } catch (error) {
    logger.error({ err: error, key }, "Failed to retrieve cache entry.");
    return null;
  }
}

export async function set(
  key: string,
  value: unknown,
  ttl?: number
): Promise<void> {
  if (!isRedisReady()) {
    return;
  }

  try {
    const serializedValue = JSON.stringify(value);

    if (serializedValue === undefined) {
      throw new TypeError("Cache value cannot be serialized.");
    }

    if (ttl !== undefined) {
      await redisClient.set(key, serializedValue, { EX: ttl });
      return;
    }

    await redisClient.set(key, serializedValue);
  } catch (error) {
    logger.error({ err: error, key }, "Failed to store cache entry.");
  }
}

export async function del(key: string): Promise<void> {
  if (!isRedisReady()) {
    return;
  }

  try {
    await redisClient.del(key);
  } catch (error) {
    logger.error({ err: error, key }, "Failed to delete cache entry.");
  }
}

export async function exists(key: string): Promise<boolean> {
  if (!isRedisReady()) {
    return false;
  }

  try {
    return (await redisClient.exists(key)) === 1;
  } catch (error) {
    logger.error({ err: error, key }, "Failed to check cache entry.");
    return false;
  }
}
