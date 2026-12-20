import { type ClientSession } from "mongoose";
import User from "@/models/User.js";

export type UserUpdates = {
  username?: string;
  displayName?: string;
  avatar?: string | null;
};

export type UserCreationData = {
  username: string;
  email: string;
  passwordHash?: string;
  displayName: string;
  avatar?: string | null;
};

export function findById(userId: string, session?: ClientSession) {
  const query = User.findById(userId);
  return session ? query.session(session) : query;
}

export function findByEmail(email: string, session?: ClientSession) {
  const query = User.findOne({ email });
  return session ? query.session(session) : query;
}

export function findByUsername(username: string) {
  return User.findOne({ username });
}

export function updateById(userId: string, updates: UserUpdates) {
  return User.findByIdAndUpdate(
    userId,
    { $set: updates },
    {
      returnDocument: "after",
      runValidators: true
    }
  );
}

export function deleteById(userId: string, session?: ClientSession) {
  return User.findByIdAndDelete(
    userId,
    session ? { session } : {}
  );
}

export function existsByEmailOrUsername(email: string, username: string) {
  return User.exists({
    $or: [
      { email },
      { username }
    ]
  });

}

export function findByEmailWithPasswordHash(email: string, session?: ClientSession) {
  const query = User.findOne({ email }).select("+passwordHash");
  return session ? query.session(session) : query;
}

export function findByLoginIdentifier(identifier: string) {
  return User.findOne({
    $or: [
      { email: identifier },
      { username: identifier }
    ]
  }).select("+passwordHash");
}

export async function create(user: UserCreationData, session?: ClientSession) {
  if (!session) return User.create(user);

  const [createdUser] = await User.create([user], { session });
  return createdUser;
}

export function updatePasswordHash(userId: string, passwordHash: string, session?: ClientSession) {
  return User.findByIdAndUpdate(
    userId,
    { $set: { passwordHash } },
    {
      returnDocument: "after",
      ...(session ? { session } : {}),
    },
  );
}