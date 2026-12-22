
import { type ClientSession } from "mongoose";
import PasswordResetToken from "@/models/PasswordResetToken.js";

export type PasswordResetTokenCreationData = {
  userId: string;
  codeHash: string;
  expiresAt: Date;
  lastSentAt: Date;
};

export function create(data: PasswordResetTokenCreationData, session?: ClientSession) {
  return new PasswordResetToken(data).save(
    session ? { session } : {},
  );
}

export function findByUserId(userId: string, session?: ClientSession) {
  return PasswordResetToken.findOne(
    { userId },
    null,
    session ? { session } : {},
  );
}

export function findByCodeHash(codeHash: string, session?: ClientSession) {
  return PasswordResetToken.findOne(
    { codeHash },
    null,
    session ? { session } : {},
  );
}

export function findByResetTokenHash(resetTokenHash: string, session?: ClientSession) {
  return PasswordResetToken.findOne(
    { resetTokenHash },
    null,
    session ? { session } : {},
  );
}

export function updateByUserId(
  userId: string,
  data: Omit<
    Partial<PasswordResetTokenCreationData>,
    "codeHash"
  > & {
    codeHash?: string | null | undefined;
    resetTokenHash?: string | null | undefined;
    attempts?: number;
  },
  session?: ClientSession,
) {
  return PasswordResetToken.findOneAndUpdate(
    { userId },
    { $set: data },
    {
      returnDocument: "after",
      ...(session ? { session } : {}),
    },
  );
}

export function deleteByUserId(userId: string, session?: ClientSession) {
  return PasswordResetToken.deleteOne(
    { userId },
    session ? { session } : {},
  );
}


export function incrementAttemptsIfValid(userId: string, codeHash: string, now: Date) {
  return PasswordResetToken.findOneAndUpdate(
    {
      userId,
      codeHash,
      expiresAt: { $gt: now },
      attempts: { $lt: 5 },
    },
    { $inc: { attempts: 1 } },
    { returnDocument: "after" },
  );
}

export function consumeCode(userId: string, codeHash: string, resetTokenHash: string, now: Date, expiresAt: Date) {
  return PasswordResetToken.findOneAndUpdate(
    {
      userId,
      codeHash,
      expiresAt: { $gt: now },
      attempts: { $lt: 5 },
    },
    {
      $set: {
        codeHash: null,
        resetTokenHash,
        expiresAt,
      },
    },
    { returnDocument: "after" },
  );
}

export function deleteByUserIdAndCodeHash(userId: string, codeHash: string) {
  return PasswordResetToken.deleteOne({
    userId,
    codeHash,
  });
}


export function claimResendCooldown(
  userId: string,
  data: {
    codeHash: string;
    resetTokenHash: null;
    expiresAt: Date;
    lastSentAt: Date;
    attempts: number;
  },
  cooldownBefore: Date,
) {
  return PasswordResetToken.findOneAndUpdate(
    {
      userId,
      lastSentAt: { $lte: cooldownBefore },
    },
    { $set: data },
    { returnDocument: "before" },
  );
}

export function createIfNotExists(data: PasswordResetTokenCreationData) {
  return PasswordResetToken.findOneAndUpdate(
    { userId: data.userId },
    { $setOnInsert: data },
    { upsert: true, returnDocument: "after" },
  );
}

export function restoreIfCurrentCodeHash(
  userId: string,
  codeHash: string,
  data: {
    codeHash: string | null;
    resetTokenHash: string | null;
    expiresAt: Date;
    lastSentAt: Date;
    attempts: number;
  },
) {
  return PasswordResetToken.findOneAndUpdate(
    { userId, codeHash },
    { $set: data },
    { returnDocument: "after" },
  );
}