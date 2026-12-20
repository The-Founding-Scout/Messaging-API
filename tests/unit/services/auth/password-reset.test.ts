import { beforeEach, describe, expect, it, vi } from "vitest";
import mongoose from "mongoose";

import * as userRepository from "@/repositories/user.js";
import * as refreshTokenRepository from "@/repositories/refresh-token.js";
import * as passwordResetTokenRepository from "@/repositories/password-reset-token.js";
import * as resetUtils from "@/utils/password-reset.js";
import * as pwd from "@/utils/password.js";
import * as email from "@/utils/email.js";

import {
  forgotPassword,
  verifyResetCode,
  resetPassword,
} from "@/services/auth.js";

vi.mock("@/repositories/user.js", () => ({
  findById: vi.fn(),
  findByEmail: vi.fn(),
  findByEmailWithPasswordHash: vi.fn(),
  updatePasswordHash: vi.fn(),
}));

vi.mock("@/repositories/refresh-token.js", () => ({
  deleteByUserId: vi.fn(),
}));

vi.mock("@/repositories/password-reset-token.js", () => ({
  create: vi.fn(),
  findByUserId: vi.fn(),
  findByResetTokenHash: vi.fn(),
  claimResendCooldown: vi.fn(),
  incrementAttemptsIfValid: vi.fn(),
  consumeCode: vi.fn(),
  deleteByUserId: vi.fn(),
  deleteByUserIdAndCodeHash: vi.fn(),
  restoreIfCurrentCodeHash: vi.fn(),
}));

vi.mock("@/utils/password-reset.js", () => ({
  generateResetCode: vi.fn(),
  hashResetCode: vi.fn(),
  generateResetToken: vi.fn(),
  hashResetToken: vi.fn(),
}));

vi.mock("@/utils/password.js", () => ({
  hashPassword: vi.fn(),
}));

vi.mock("@/utils/email.js", () => ({
  sendPasswordResetCode: vi.fn(),
}));

describe("Password reset", () => {
  const userId = "691234567890123456789012";

  const mockUser = {
    id: userId,
    email: "test@example.com",
    passwordHash: "hashed-password",
  };

  let session: {
    withTransaction: ReturnType<typeof vi.fn>;
    endSession: ReturnType<typeof vi.fn>;
  };

  beforeEach(() => {
    vi.resetAllMocks();

    session = {
      withTransaction: vi.fn(async (callback: () => Promise<void>) => {
        await callback();
      }),
      endSession: vi.fn().mockResolvedValue(undefined),
    };

    vi.spyOn(mongoose, "startSession")
      .mockResolvedValue(session as never);

    vi.mocked(userRepository.findByEmailWithPasswordHash)
      .mockResolvedValue(mockUser as never);

    vi.mocked(userRepository.findByEmail)
      .mockResolvedValue(mockUser as never);

    vi.mocked(resetUtils.generateResetCode)
      .mockReturnValue("123456");

    vi.mocked(resetUtils.hashResetCode)
      .mockReturnValue("hashed-code");

    vi.mocked(resetUtils.generateResetToken)
      .mockReturnValue("raw-reset-token");

    vi.mocked(resetUtils.hashResetToken)
      .mockReturnValue("hashed-reset-token");

    vi.mocked(pwd.hashPassword)
      .mockResolvedValue("new-hashed-password");

    vi.mocked(passwordResetTokenRepository.claimResendCooldown)
      .mockResolvedValue(null as never);

    vi.mocked(passwordResetTokenRepository.create)
      .mockResolvedValue({} as never);

    vi.mocked(email.sendPasswordResetCode)
      .mockResolvedValue(undefined);
  });

  describe("forgotPassword()", () => {
    it("should generate and email a reset code", async () => {
      await forgotPassword("test@example.com");

      expect(userRepository.findByEmailWithPasswordHash)
        .toHaveBeenCalledWith("test@example.com");

      expect(resetUtils.generateResetCode)
        .toHaveBeenCalled();

      expect(resetUtils.hashResetCode)
        .toHaveBeenCalledWith("123456");

      expect(passwordResetTokenRepository.create)
        .toHaveBeenCalledWith(
          expect.objectContaining({
            userId,
            codeHash: "hashed-code",
            resetTokenHash: null,
            attempts: 0,
            expiresAt: expect.any(Date),
            lastSentAt: expect.any(Date),
          }),
        );

      expect(email.sendPasswordResetCode)
        .toHaveBeenCalledWith("test@example.com", "123456");
    });

    it("should not send a code if the user does not exist", async () => {
      vi.mocked(userRepository.findByEmailWithPasswordHash)
        .mockResolvedValue(null);

      await forgotPassword("unknown@example.com");

      expect(passwordResetTokenRepository.create)
        .not.toHaveBeenCalled();

      expect(email.sendPasswordResetCode)
        .not.toHaveBeenCalled();
    });

    it("should not send a code to a Google-only account", async () => {
      vi.mocked(userRepository.findByEmailWithPasswordHash)
        .mockResolvedValue({
          ...mockUser,
          passwordHash: null,
        } as never);

      await forgotPassword("test@example.com");

      expect(passwordResetTokenRepository.create)
        .not.toHaveBeenCalled();

      expect(email.sendPasswordResetCode)
        .not.toHaveBeenCalled();
    });

    it("should respect the resend cooldown", async () => {
      vi.mocked(passwordResetTokenRepository.create)
        .mockRejectedValue({ code: 11000 });

      await forgotPassword("test@example.com");

      expect(email.sendPasswordResetCode)
        .not.toHaveBeenCalled();
    });

    it("should restore the previous reset record if email sending fails", async () => {
      const previousReset = {
        codeHash: "previous-code-hash",
        resetTokenHash: null,
        expiresAt: new Date(),
        lastSentAt: new Date(),
        attempts: 2,
      };

      vi.mocked(passwordResetTokenRepository.claimResendCooldown)
        .mockResolvedValue(previousReset as never);

      vi.mocked(email.sendPasswordResetCode)
        .mockRejectedValue(new Error("Email service unavailable"));

      await expect(
        forgotPassword("test@example.com"),
      ).rejects.toThrow("Email service unavailable");

      expect(passwordResetTokenRepository.restoreIfCurrentCodeHash)
        .toHaveBeenCalledWith(
          userId,
          "hashed-code",
          previousReset,
        );
    });
  });

  describe("verifyResetCode()", () => {
    it("should return undefined if the user does not exist", async () => {
      vi.mocked(userRepository.findByEmail)
        .mockResolvedValue(null);

      const result = await verifyResetCode(
        "unknown@example.com",
        "123456",
      );

      expect(result).toBeUndefined();

      expect(passwordResetTokenRepository.findByUserId)
        .not.toHaveBeenCalled();
    });

    it("should reject an incorrect code and increment attempts", async () => {
      vi.mocked(passwordResetTokenRepository.findByUserId)
        .mockResolvedValue({
          codeHash: "correct-hash",
          expiresAt: new Date(Date.now() + 60_000),
          attempts: 0,
        } as never);

      vi.mocked(resetUtils.hashResetCode)
        .mockReturnValue("wrong-hash");

      vi.mocked(passwordResetTokenRepository.incrementAttemptsIfValid)
        .mockResolvedValue({ attempts: 1 } as never);

      const result = await verifyResetCode(
        "test@example.com",
        "000000",
      );

      expect(result).toBeUndefined();

      expect(passwordResetTokenRepository.incrementAttemptsIfValid)
        .toHaveBeenCalledWith(
          userId,
          "correct-hash",
          expect.any(Date),
        );
    });

    it("should reject an expired code and delete its record", async () => {
      vi.mocked(passwordResetTokenRepository.findByUserId)
        .mockResolvedValue({
          codeHash: "expired-hash",
          expiresAt: new Date(Date.now() - 60_000),
          attempts: 0,
        } as never);

      const result = await verifyResetCode(
        "test@example.com",
        "123456",
      );

      expect(result).toBeUndefined();

      expect(passwordResetTokenRepository.deleteByUserIdAndCodeHash)
        .toHaveBeenCalledWith(userId, "expired-hash");
    });

    it("should consume a valid code and return a reset token", async () => {
      vi.mocked(passwordResetTokenRepository.findByUserId)
        .mockResolvedValue({
          codeHash: "hashed-code",
          expiresAt: new Date(Date.now() + 60_000),
          attempts: 0,
        } as never);

      vi.mocked(passwordResetTokenRepository.consumeCode)
        .mockResolvedValue({} as never);

      const result = await verifyResetCode(
        "TEST@EXAMPLE.COM",
        "123456",
      );

      expect(userRepository.findByEmail)
        .toHaveBeenCalledWith("test@example.com");

      expect(resetUtils.hashResetCode)
        .toHaveBeenCalledWith("123456");

      expect(resetUtils.generateResetToken)
        .toHaveBeenCalled();

      expect(resetUtils.hashResetToken)
        .toHaveBeenCalledWith("raw-reset-token");

      expect(passwordResetTokenRepository.consumeCode)
        .toHaveBeenCalledWith(
          userId,
          "hashed-code",
          "hashed-reset-token",
          expect.any(Date),
          expect.any(Date),
        );

      expect(result).toBe("raw-reset-token");
    });
  });

  describe("resetPassword()", () => {
    const resetRecord = {
      userId,
      expiresAt: new Date(Date.now() + 60_000),
    };

    beforeEach(() => {
      vi.mocked(passwordResetTokenRepository.findByResetTokenHash)
        .mockResolvedValue(resetRecord as never);

      vi.mocked(userRepository.findById)
        .mockResolvedValue(mockUser as never);

      vi.mocked(userRepository.updatePasswordHash)
        .mockResolvedValue(mockUser as never);

      vi.mocked(passwordResetTokenRepository.deleteByUserId)
        .mockResolvedValue({ deletedCount: 1 } as never);

      vi.mocked(refreshTokenRepository.deleteByUserId)
        .mockResolvedValue({ deletedCount: 1 } as never);
    });

    it("should reset the password and revoke all refresh tokens", async () => {
      await resetPassword("raw-reset-token", "NewPassword123!");

      expect(resetUtils.hashResetToken)
        .toHaveBeenCalledWith("raw-reset-token");

      expect(passwordResetTokenRepository.findByResetTokenHash)
        .toHaveBeenCalledWith("hashed-reset-token", session);

      expect(userRepository.updatePasswordHash)
        .toHaveBeenCalledWith(
          userId,
          "new-hashed-password",
          session,
        );

      expect(passwordResetTokenRepository.deleteByUserId)
        .toHaveBeenCalledWith(userId, session);

      expect(refreshTokenRepository.deleteByUserId)
        .toHaveBeenCalledWith(userId, session);

      expect(session.withTransaction).toHaveBeenCalled();
      expect(session.endSession).toHaveBeenCalled();
    });

    it("should reject an invalid reset token", async () => {
      vi.mocked(passwordResetTokenRepository.findByResetTokenHash)
        .mockResolvedValue(null);

      await expect(
        resetPassword("invalid-token", "NewPassword123!"),
      ).rejects.toThrow("Invalid or expired reset token.");

      expect(userRepository.updatePasswordHash)
        .not.toHaveBeenCalled();

      expect(refreshTokenRepository.deleteByUserId)
        .not.toHaveBeenCalled();
    });

    it("should reject an expired reset token", async () => {
      vi.mocked(passwordResetTokenRepository.findByResetTokenHash)
        .mockResolvedValue({
          ...resetRecord,
          expiresAt: new Date(Date.now() - 60_000),
        } as never);

      await expect(
        resetPassword("expired-token", "NewPassword123!"),
      ).rejects.toThrow("Invalid or expired reset token.");

      expect(userRepository.updatePasswordHash)
        .not.toHaveBeenCalled();
    });

    it("should reject a reset token referencing a nonexistent user", async () => {
      vi.mocked(userRepository.findById)
        .mockResolvedValue(null);

      await expect(
        resetPassword("raw-reset-token", "NewPassword123!"),
      ).rejects.toThrow("Invalid or expired reset token.");

      expect(userRepository.updatePasswordHash)
        .not.toHaveBeenCalled();

      expect(refreshTokenRepository.deleteByUserId)
        .not.toHaveBeenCalled();
    });
  });
});