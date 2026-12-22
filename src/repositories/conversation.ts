import { type ClientSession } from "mongoose";
import Conversation from "@/models/Conversation.js";

export function findDirectConversation(userAId: string, userBId: string, session: ClientSession) {
  const directKey = [userAId, userBId].sort().join(":");

  return Conversation.findOne({
    type: "direct",
    directKey,
  }).session(session);
}

export async function createDirectConversation(userAId: string, userBId: string, session: ClientSession) {
  const directKey = [userAId, userBId].sort().join(":");

  const conversations = await Conversation.create(
    [{
      type: "direct",
      directKey,
      createdBy: userAId,
    }],
    { session }
  );

  const conversation = conversations[0];

  if (!conversation) {
    throw new Error("Failed to create direct conversation");
  }

  return conversation;
}

export function findById(conversationId: string) {
  return Conversation.findById(conversationId);
}

export function findAllByIds(conversationIds: string[]) {
  return Conversation.find({
    _id: { $in: conversationIds },
  }).sort({ updatedAt: -1 });
}