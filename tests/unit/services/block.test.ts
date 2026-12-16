
import { beforeEach, describe, expect, it, vi } from "vitest";

import * as blockRepository from "@/repositories/block.js";
import * as userRepository from "@/repositories/user.js";
import * as databaseError from "@/utils/database-error.js";

import {
  blockUser,
  unblockUser,
  getAllBlockedUsers,
} from "@/services/block.js";

// -----------------------------------------------------------------------------
// Mocks
// -----------------------------------------------------------------------------

vi.mock("@/repositories/block.js", () => ({
  create: vi.fn(),
  exists: vi.fn(),
  findAllByBlockerId: vi.fn(),
  remove: vi.fn(),
}));

vi.mock("@/repositories/user.js", () => ({
  findById: vi.fn(),
}));

vi.mock("@/utils/database-error.js", () => ({
  isDuplicateKeyError: vi.fn(
    (error: unknown) =>
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === 11000,
  ),
}));

// -----------------------------------------------------------------------------
// Test data
// -----------------------------------------------------------------------------

const blockerId = "691234567890123456789012";
const blockedUserId = "691234567890123456789013";

const mockUser = {
  _id: blockedUserId,
  username: "blocked-user",
};

const mockBlock = {
  _id: "691234567890123456789014",
  blockerId,
  blockedUserId,
};

const mockBlockedUsers = [
  {
    blockerId,
    blockedUserId: mockUser,
  },
];

// -----------------------------------------------------------------------------
// Shared setup
// -----------------------------------------------------------------------------

beforeEach(() => {
  vi.resetAllMocks();

  vi.mocked(userRepository.findById).mockResolvedValue(
    mockUser as never,
  );

  vi.mocked(blockRepository.exists).mockResolvedValue(
    null as never,
  );

  vi.mocked(blockRepository.create).mockResolvedValue(
    mockBlock as never,
  );

  vi.mocked(blockRepository.remove).mockResolvedValue(
    mockBlock as never,
  );

  vi.mocked(blockRepository.findAllByBlockerId).mockResolvedValue(
    mockBlockedUsers as never,
  );

  vi.mocked(databaseError.isDuplicateKeyError).mockImplementation(
    (error: unknown) =>
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      error.code === 11000,
  );
});

// =============================================================================
// blockUser()
// =============================================================================

describe("blockUser()", () => {
  it("should block a user successfully", async () => {
    const result = await blockUser(blockerId, blockedUserId);

    expect(userRepository.findById).toHaveBeenCalledWith(
      blockedUserId,
    );

    expect(blockRepository.exists).toHaveBeenCalledWith(
      blockerId,
      blockedUserId,
    );

    expect(blockRepository.create).toHaveBeenCalledWith(
      blockerId,
      blockedUserId,
    );

    expect(result).toEqual(mockBlock);
  });

  it("should reject blocking yourself", async () => {
    await expect(
      blockUser(blockerId, blockerId),
    ).rejects.toMatchObject({
      message: "You cannot block yourself",
      statusCode: 400,
    });

    expect(userRepository.findById).not.toHaveBeenCalled();
    expect(blockRepository.exists).not.toHaveBeenCalled();
    expect(blockRepository.create).not.toHaveBeenCalled();
  });

  it("should reject if the user does not exist", async () => {
    vi.mocked(userRepository.findById).mockResolvedValue(null);

    await expect(
      blockUser(blockerId, blockedUserId),
    ).rejects.toMatchObject({
      message: "User not found",
      statusCode: 404,
    });

    expect(blockRepository.exists).not.toHaveBeenCalled();
    expect(blockRepository.create).not.toHaveBeenCalled();
  });

  it("should reject if the user is already blocked", async () => {
    vi.mocked(blockRepository.exists).mockResolvedValue(
      mockBlock as never,
    );

    await expect(
      blockUser(blockerId, blockedUserId),
    ).rejects.toMatchObject({
      message: "You have already blocked this user",
      statusCode: 409,
    });

    expect(blockRepository.create).not.toHaveBeenCalled();
  });

  it("should reject concurrent duplicate block requests", async () => {
    const duplicateKeyError = { code: 11000 };

    vi.mocked(blockRepository.create).mockRejectedValue(
      duplicateKeyError,
    );

    await expect(
      blockUser(blockerId, blockedUserId),
    ).rejects.toMatchObject({
      message: "You have already blocked this user",
      statusCode: 409,
    });

    expect(databaseError.isDuplicateKeyError).toHaveBeenCalledWith(
      duplicateKeyError,
    );
  });

  it("should rethrow unexpected database errors", async () => {
    const databaseFailure = new Error("Database error");

    vi.mocked(blockRepository.create).mockRejectedValue(
      databaseFailure,
    );

    await expect(
      blockUser(blockerId, blockedUserId),
    ).rejects.toThrow("Database error");
  });
});

// =============================================================================
// unblockUser()
// =============================================================================

describe("unblockUser()", () => {
  it("should unblock a user successfully", async () => {
    const result = await unblockUser(blockerId, blockedUserId);

    expect(blockRepository.remove).toHaveBeenCalledWith(
      blockerId,
      blockedUserId,
    );

    expect(result).toEqual(mockBlock);
  });

  it("should reject if the block does not exist", async () => {
    vi.mocked(blockRepository.remove).mockResolvedValue(null);

    await expect(
      unblockUser(blockerId, blockedUserId),
    ).rejects.toMatchObject({
      message: "Block not found",
      statusCode: 404,
    });
  });
});

// =============================================================================
// getAllBlockedUsers()
// =============================================================================

describe("getAllBlockedUsers()", () => {
  it("should return all blocked users", async () => {
    const result = await getAllBlockedUsers(blockerId);

    expect(blockRepository.findAllByBlockerId).toHaveBeenCalledWith(
      blockerId,
    );

    expect(result).toEqual(mockBlockedUsers);
  });
});
