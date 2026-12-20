import { beforeEach, describe, expect, it, vi } from "vitest";

import type { Request, Response, NextFunction } from "express";

import * as authService from "@/services/auth.js";
import * as authController from "@/controllers/auth.js";

vi.mock("@/services/auth.js", () => ({
  forgotPassword: vi.fn(),
  verifyResetCode: vi.fn(),
  resetPassword: vi.fn(),
}));

// -----------------------------------------------------------------------------
// Test data
// -----------------------------------------------------------------------------

const email = "user@example.com";
const code = "123456";
const resetToken = "mock-reset-token";
const newPassword = "NewPassword123!";

// -----------------------------------------------------------------------------
// Mock Express objects
// -----------------------------------------------------------------------------

const mockRequest = {
  body: {
    email,
    code,
    resetToken,
    newPassword,
  },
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
// forgotPassword()
// =============================================================================

describe("forgotPassword()", () => {
  it("should send a password reset code successfully", async () => {
    vi.mocked(authService.forgotPassword).mockResolvedValue(undefined);

    await authController.forgotPassword(
      mockRequest,
      mockResponse,
      mockNext,
    );

    expect(authService.forgotPassword).toHaveBeenCalledWith(email);

    expect(mockResponse.status).toHaveBeenCalledWith(200);
    expect(mockJson).toHaveBeenCalledWith({
      message: "If an account exists, a reset code has been sent.",
    });
    expect(mockNext).not.toHaveBeenCalled();
  });

  it("should forward errors to the error handler", async () => {
    const error = new Error("Email service error");

    vi.mocked(authService.forgotPassword).mockRejectedValue(error);

    await authController.forgotPassword(
      mockRequest,
      mockResponse,
      mockNext,
    );

    expect(mockNext).toHaveBeenCalledWith(error);
  });
});

// =============================================================================
// verifyResetCode()
// =============================================================================

describe("verifyResetCode()", () => {
  it("should verify the reset code successfully", async () => {
    vi.mocked(authService.verifyResetCode).mockResolvedValue(resetToken);

    await authController.verifyResetCode(
      mockRequest,
      mockResponse,
      mockNext,
    );

    expect(authService.verifyResetCode).toHaveBeenCalledWith(
      email,
      code,
    );

    expect(mockResponse.status).toHaveBeenCalledWith(200);
    expect(mockJson).toHaveBeenCalledWith({ resetToken });
    expect(mockNext).not.toHaveBeenCalled();
  });

  it("should forward errors to the error handler", async () => {
    const error = new Error("Invalid reset code");

    vi.mocked(authService.verifyResetCode).mockRejectedValue(error);

    await authController.verifyResetCode(
      mockRequest,
      mockResponse,
      mockNext,
    );

    expect(mockNext).toHaveBeenCalledWith(error);
  });
});

// =============================================================================
// resetPassword()
// =============================================================================

describe("resetPassword()", () => {
  it("should reset the password successfully", async () => {
    vi.mocked(authService.resetPassword).mockResolvedValue(undefined);

    await authController.resetPassword(
      mockRequest,
      mockResponse,
      mockNext,
    );

    expect(authService.resetPassword).toHaveBeenCalledWith(
      resetToken,
      newPassword,
    );

    expect(mockResponse.status).toHaveBeenCalledWith(200);
    expect(mockJson).toHaveBeenCalledWith({
      message: "Password reset successfully.",
    });
    expect(mockNext).not.toHaveBeenCalled();
  });

  it("should forward errors to the error handler", async () => {
    const error = new Error("Invalid or expired reset token.");

    vi.mocked(authService.resetPassword).mockRejectedValue(error);

    await authController.resetPassword(
      mockRequest,
      mockResponse,
      mockNext,
    );

    expect(mockNext).toHaveBeenCalledWith(error);
  });
});