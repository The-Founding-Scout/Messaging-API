import { type ClientSession } from "mongoose";
import RefreshToken from "@/models/RefreshToken.js";

export type RefreshTokenCreationData = {
  userId: string,
  tokenHash: string,
  expiresAt: Date
}

export function deleteByUserId(userId: string, session?: ClientSession) {
  return RefreshToken.deleteMany(
    { userId },
    session ? { session } : {}
  );
}

export function create(data: RefreshTokenCreationData, session?: ClientSession) {
  return new RefreshToken(data).save(session ? { session } : {});
}


export function revokeActiveToken(oldTokenHash: string, userId: string, session?: ClientSession) {
  const now = new Date();

  return RefreshToken.findOneAndUpdate(
    {
      tokenHash: oldTokenHash,
      userId,
      revokedAt: null,
      expiresAt: { $gt: now },
    },
    { $set: { revokedAt: now } },
    {
      returnDocument: "before",
      ...(session ? { session } : {}),
    }
  );
}


export function deleteByTokenHash(tokenHash: string) {
  return RefreshToken.deleteOne({
    tokenHash,
    expiresAt: { $gt: new Date() }
  });
}