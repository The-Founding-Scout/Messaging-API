import { type ClientSession } from "mongoose";
import ConversationMember from "@/models/ConversationMember.js";

export async function createMany(conversationId: string, userIds: string[], session?: ClientSession) {
  const members = userIds.map((userId) => ({
    conversationId,
    userId,
    role: "member" as const,
  }));

  return ConversationMember.insertMany(members, { ...(session && { session }) }
  );
}