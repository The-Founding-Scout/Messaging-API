import { randomUUID } from "node:crypto";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import {
  connectRedis,
  disconnectRedis,
  isRedisReady,
} from "@/config/redis.js";

import * as cache from "@/services/cache.js";

const testPrefix = `test:cache:${randomUUID()}`;
const testKeys = new Set<string>();

function createKey(name: string): string {
  const key = `${testPrefix}:${name}`;

  testKeys.add(key);

  return key;
}

describe("Cache integration", () => {
  beforeAll(async () => {
    await connectRedis();

    expect(isRedisReady()).toBe(true);
  });

  afterAll(async () => {
    // Clean up only keys created by this test suite.
    for (const key of testKeys) {
      await cache.del(key);
    }

    await disconnectRedis();
  });

  describe("set() and get()", () => {
    it("should store and retrieve a string", async () => {
      const key = createKey("string");

      await cache.set(key, "Hello Redis");

      const result = await cache.get<string>(key);

      expect(result).toBe("Hello Redis");
    });

    it("should store and retrieve an object", async () => {
      const key = createKey("object");

      const value = {
        username: "test-user",
        displayName: "Test User",
      };

      await cache.set(key, value);

      const result = await cache.get<typeof value>(key);

      expect(result).toEqual(value);
    });

    it("should store and retrieve an array", async () => {
      const key = createKey("array");

      const value = ["user-1", "user-2", "user-3"];

      await cache.set(key, value);

      const result = await cache.get<string[]>(key);

      expect(result).toEqual(value);
    });

    it("should return null for a missing key", async () => {
      const key = createKey("missing");

      const result = await cache.get(key);

      expect(result).toBeNull();
    });

    it("should overwrite an existing value", async () => {
      const key = createKey("overwrite");

      await cache.set(key, "first value");
      await cache.set(key, "second value");

      const result = await cache.get<string>(key);

      expect(result).toBe("second value");
    });
  });

  describe("TTL", () => {
    it("should expire a cached value after its TTL", async () => {
      const key = createKey("expiration");

      await cache.set(key, "temporary value", 1);

      expect(await cache.get<string>(key)).toBe("temporary value");

      // Allow the one-second TTL to expire.
      await new Promise((resolve) => setTimeout(resolve, 1500));

      expect(await cache.get(key)).toBeNull();
    });
  });

  describe("del()", () => {
    it("should delete an existing cache entry", async () => {
      const key = createKey("delete");

      await cache.set(key, "value");

      expect(await cache.get<string>(key)).toBe("value");

      await cache.del(key);

      expect(await cache.get(key)).toBeNull();
    });
  });

  describe("exists()", () => {
    it("should return true when a key exists", async () => {
      const key = createKey("exists");

      await cache.set(key, "value");

      expect(await cache.exists(key)).toBe(true);
    });

    it("should return false when a key does not exist", async () => {
      const key = createKey("not-exists");

      expect(await cache.exists(key)).toBe(false);
    });
  });
});
