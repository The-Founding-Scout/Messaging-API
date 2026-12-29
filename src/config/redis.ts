import { createClient } from "redis";

import { REDIS_URL } from "./env.js";
import logger from "@/utils/logger.js";

const redisClient = createClient({
  url: REDIS_URL,
  socket: {
    reconnectStrategy(retries) {
      const delay = Math.min(retries * 500, 5000);

      logger.warn(
        { retries, delay },
        "Redis connection lost. Retrying..."
      );

      return delay;
    },
  },
});

redisClient.on("error", (error) => {
  logger.error({ err: error }, "Redis client error.");
});

redisClient.on("connect", () => {
  logger.info("Redis connection established.");
});

redisClient.on("ready", () => {
  logger.info("Redis client ready.");
});

redisClient.on("reconnecting", () => {
  logger.warn("Redis client reconnecting.");
});

redisClient.on("end", () => {
  logger.warn("Redis connection closed.");
});

export function isRedisReady(): boolean {
  return redisClient.isReady;
}

export async function connectRedis(timeoutMs = 5000): Promise<void> {
  if (redisClient.isOpen) {
    return;
  }

  let timeout: NodeJS.Timeout | undefined;

  try {
    await Promise.race([
      redisClient.connect(),
      new Promise<never>((_, reject) => {
        timeout = setTimeout(() => {
          reject(new Error("Redis connection timed out."));
        }, timeoutMs);
      }),
    ]);
  } finally {
    if (timeout) {
      clearTimeout(timeout);
    }
  }
}

export async function disconnectRedis(): Promise<void> {
  if (!redisClient.isOpen) {
    return;
  }

  await redisClient.close();
}

export default redisClient;