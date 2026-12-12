import { type ClientSession } from "mongoose";
import UserIdentity from "@/models/UserIdentity.js";

export type UserIdentityData = {
  userId: string,
  provider: "google",
  providerUserId: string
}

export function deleteByUserId(userId: string, session?: ClientSession) {
  return UserIdentity.deleteMany(
    { userId },
    session ? { session } : {}
  );
}

export function findByProviderAndProviderUserId(
  provider: "google",
  providerUserId: string,
  session?: ClientSession
) {
  const query = UserIdentity.findOne({ provider, providerUserId });
  return session ? query.session(session) : query;
}

export async function create(identityData: UserIdentityData, session?: ClientSession) {
  if (!session) return UserIdentity.create(identityData);

  const [createdIdentity] = await UserIdentity.create([identityData], { session });
  return createdIdentity;
}