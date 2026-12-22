import { type ClientSession } from "mongoose";
import ConversationMember from "@/models/ConversationMember.js";

export async function createMany(conversationId: string, userIds: string[], session?: ClientSession) {
  const members = userIds.map((userId) => ({
    conversationId,
    userId,
    role: "member" as const,
  }));

  return ConversationMember.insertMany(
    members,
    { ...(session && { session }) }
  );
}

export function findByConversationAndUser(conversationId: string, userId: string) {
  return ConversationMember.findOne({
    conversationId,
    userId,
  });
}

export function findAllByUserId(userId: string) {
  return ConversationMember.find({ userId });
}

export function hideForUser(conversationId: string, userId: string) {
  return ConversationMember.findOneAndUpdate(
    {
      conversationId,
      userId,
    },
    {
      hiddenAt: new Date(),
    },
    {
      returnDocument: "after",
    }
  );
}

export function unhideForUser(conversationId: string, userId: string) {
  return ConversationMember.findOneAndUpdate(
    {
      conversationId,
      userId,
    },
    {
      hiddenAt: null,
    },
    {
      returnDocument: "after",
    }
  );
}

export function findAllByConversationIds(conversationIds: string[]) {
  return ConversationMember.find({
    conversationId: { $in: conversationIds },
  }).populate("userId", "username displayName avatar");
}