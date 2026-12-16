
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { Request, Response, NextFunction } from "express";

import * as blockService from "@/services/block.js";
import * as blockController from "@/controllers/block.js";

vi.mock("@/services/block.js", () => ({
  blockUser: vi.fn(),
  unblockUser: vi.fn(),
  getAllBlockedUsers: vi.fn(),
}));

// -----------------------------------------------------------------------------
// Test data
// -----------------------------------------------------------------------------

const userId = "691234567890123456789012";
const blockedUserId = "691234567890123456789013";

const mockBlock = {
  _id: "691234567890123456789014",
  blockerId: userId,
  blockedUserId,
};

const mockBlockedUsers = [mockBlock];

// -----------------------------------------------------------------------------
// Mock Express objects
// -----------------------------------------------------------------------------

const mockRequest = {
  user: { id: userId },
  params: { id: blockedUserId },
} as unknown as Request;

const mockJson = vi.fn();

const mockResponse = {
  status: vi.fn().mockReturnValue({
    json: mockJson,
  }),
} as unknown as Response;

const mockNext = vi.fn() as NextFunction;

// -----------------------------------------------------------------------------
// Shared setup
// -----------------------------------------------------------------------------

beforeEach(() => {
  vi.resetAllMocks();

  vi.mocked(mockResponse.status).mockReturnValue({
    json: mockJson,
  } as unknown as Response);
});

// =============================================================================
// blockUser()
// =============================================================================

describe("blockUser()", () => {
  it("should block a user successfully", async () => {
    vi.mocked(blockService.blockUser).mockResolvedValue(
      mockBlock as never,
    );

    await blockController.blockUser(
      mockRequest,
      mockResponse,
      mockNext,
    );

    expect(blockService.blockUser).toHaveBeenCalledWith(
      userId,
      blockedUserId,
    );

    expect(mockResponse.status).toHaveBeenCalledWith(201);
    expect(mockJson).toHaveBeenCalledWith(mockBlock);
    expect(mockNext).not.toHaveBeenCalled();
  });

  it("should forward errors to the error handler", async () => {
    const error = new Error("Database error");

    vi.mocked(blockService.blockUser).mockRejectedValue(error);

    await blockController.blockUser(
      mockRequest,
      mockResponse,
      mockNext,
    );

    expect(mockNext).toHaveBeenCalledWith(error);
  });
});

// =============================================================================
// unblockUser()
// =============================================================================

describe("unblockUser()", () => {
  it("should unblock a user successfully", async () => {
    vi.mocked(blockService.unblockUser).mockResolvedValue(
      mockBlock as never,
    );

    await blockController.unblockUser(
      mockRequest,
      mockResponse,
      mockNext,
    );

    expect(blockService.unblockUser).toHaveBeenCalledWith(
      userId,
      blockedUserId,
    );

    expect(mockResponse.status).toHaveBeenCalledWith(200);
    expect(mockJson).toHaveBeenCalledWith(mockBlock);
    expect(mockNext).not.toHaveBeenCalled();
  });

  it("should forward errors to the error handler", async () => {
    const error = new Error("Database error");

    vi.mocked(blockService.unblockUser).mockRejectedValue(error);

    await blockController.unblockUser(
      mockRequest,
      mockResponse,
      mockNext,
    );

    expect(mockNext).toHaveBeenCalledWith(error);
  });
});

// =============================================================================
// getAllBlockedUsers()
// =============================================================================

describe("getAllBlockedUsers()", () => {
  it("should return all blocked users successfully", async () => {
    vi.mocked(blockService.getAllBlockedUsers).mockResolvedValue(
      mockBlockedUsers as never,
    );

    await blockController.getAllBlockedUsers(
      mockRequest,
      mockResponse,
      mockNext,
    );

    expect(blockService.getAllBlockedUsers).toHaveBeenCalledWith(
      userId,
    );

    expect(mockResponse.status).toHaveBeenCalledWith(200);
    expect(mockJson).toHaveBeenCalledWith(mockBlockedUsers);
    expect(mockNext).not.toHaveBeenCalled();
  });

  it("should forward errors to the error handler", async () => {
    const error = new Error("Database error");

    vi.mocked(blockService.getAllBlockedUsers).mockRejectedValue(error);

    await blockController.getAllBlockedUsers(
      mockRequest,
      mockResponse,
      mockNext,
    );

    expect(mockNext).toHaveBeenCalledWith(error);
  });
});
