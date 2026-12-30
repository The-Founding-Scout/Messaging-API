import { beforeEach, describe, expect, it, vi } from "vitest";

const { redisMock, isRedisReadyMock, loggerMock } = vi.hoisted(() => ({
  redisMock: {
    get: vi.fn(),
    set: vi.fn(),
    del: vi.fn(),
    exists: vi.fn(),
  },
  isRedisReadyMock: vi.fn(),
  loggerMock: {
    error: vi.fn(),
  },
}));

vi.mock("@/config/redis.js", () => ({
  default: redisMock,
  isRedisReady: isRedisReadyMock,
}));

vi.mock("@/utils/logger.js", () => ({
  default: loggerMock,
}));

import * as cache from "@/services/cache.js";

describe("Cache service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    isRedisReadyMock.mockReturnValue(true);
  });

  describe("get", () => {
    const key = "test:key";

    it("should return parsed cached data", async () => {
      const value = { username: "scout", active: true };

      redisMock.get.mockResolvedValue(JSON.stringify(value));

      const result = await cache.get<typeof value>(key);

      expect(result).toEqual(value);
      expect(redisMock.get).toHaveBeenCalledWith(key);
    });

    it("should return null when the key does not exist", async () => {
      redisMock.get.mockResolvedValue(null);

      const result = await cache.get(key);

      expect(result).toBeNull();
    });

    it("should return null when Redis is not ready", async () => {
      isRedisReadyMock.mockReturnValue(false);

      const result = await cache.get(key);

      expect(result).toBeNull();
      expect(redisMock.get).not.toHaveBeenCalled();
    });

    it("should return null and log an error when Redis fails", async () => {
      const error = new Error("Redis connection failed");

      redisMock.get.mockRejectedValue(error);

      const result = await cache.get(key);

      expect(result).toBeNull();
      expect(loggerMock.error).toHaveBeenCalledWith(
        { err: error, key },
        "Failed to retrieve cache entry.",
      );
    });

    it("should return null and log an error when cached data is invalid JSON", async () => {
      redisMock.get.mockResolvedValue("{invalid-json");

      const result = await cache.get(key);

      expect(result).toBeNull();
      expect(loggerMock.error).toHaveBeenCalledWith(
        expect.objectContaining({ key }),
        "Failed to retrieve cache entry.",
      );
    });
  });

  describe("set", () => {
    const key = "test:key";

    it("should store serialized data", async () => {
      const value = { username: "scout", active: true };

      redisMock.set.mockResolvedValue("OK");

      await cache.set(key, value);

      expect(redisMock.set).toHaveBeenCalledWith(
        key,
        JSON.stringify(value),
      );
    });

    it("should store data with a TTL", async () => {
      const value = { username: "scout" };
      const ttl = 60;

      redisMock.set.mockResolvedValue("OK");

      await cache.set(key, value, ttl);

      expect(redisMock.set).toHaveBeenCalledWith(
        key,
        JSON.stringify(value),
        { EX: ttl },
      );
    });

    it("should do nothing when Redis is not ready", async () => {
      isRedisReadyMock.mockReturnValue(false);

      await cache.set(key, { username: "scout" });

      expect(redisMock.set).not.toHaveBeenCalled();
    });

    it("should log an error when the value cannot be serialized", async () => {
      await cache.set(key, undefined);

      expect(redisMock.set).not.toHaveBeenCalled();
      expect(loggerMock.error).toHaveBeenCalledWith(
        {
          err: expect.any(TypeError),
          key,
        },
        "Failed to store cache entry.",
      );
    });

    it("should log an error when Redis fails", async () => {
      const error = new Error("Redis connection failed");

      redisMock.set.mockRejectedValue(error);

      await cache.set(key, { username: "scout" });

      expect(loggerMock.error).toHaveBeenCalledWith(
        { err: error, key },
        "Failed to store cache entry.",
      );
    });
  });

  describe("del", () => {
    const key = "test:key";

    it("should delete a cache entry", async () => {
      redisMock.del.mockResolvedValue(1);

      await cache.del(key);

      expect(redisMock.del).toHaveBeenCalledWith(key);
    });

    it("should do nothing when Redis is not ready", async () => {
      isRedisReadyMock.mockReturnValue(false);

      await cache.del(key);

      expect(redisMock.del).not.toHaveBeenCalled();
    });

    it("should log an error when Redis fails", async () => {
      const error = new Error("Redis connection failed");

      redisMock.del.mockRejectedValue(error);

      await cache.del(key);

      expect(loggerMock.error).toHaveBeenCalledWith(
        { err: error, key },
        "Failed to delete cache entry.",
      );
    });
  });

  describe("exists", () => {
    const key = "test:key";

    it("should return true when the key exists", async () => {
      redisMock.exists.mockResolvedValue(1);

      const result = await cache.exists(key);

      expect(result).toBe(true);
      expect(redisMock.exists).toHaveBeenCalledWith(key);
    });

    it("should return false when the key does not exist", async () => {
      redisMock.exists.mockResolvedValue(0);

      const result = await cache.exists(key);

      expect(result).toBe(false);
    });

    it("should return false when Redis is not ready", async () => {
      isRedisReadyMock.mockReturnValue(false);

      const result = await cache.exists(key);

      expect(result).toBe(false);
      expect(redisMock.exists).not.toHaveBeenCalled();
    });

    it("should return false and log an error when Redis fails", async () => {
      const error = new Error("Redis connection failed");

      redisMock.exists.mockRejectedValue(error);

      const result = await cache.exists(key);

      expect(result).toBe(false);
      expect(loggerMock.error).toHaveBeenCalledWith(
        { err: error, key },
        "Failed to check cache entry.",
      );
    });
  });
});
