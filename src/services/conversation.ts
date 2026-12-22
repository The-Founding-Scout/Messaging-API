import * as conversationRepository from "@/repositories/conversation.js";
import * as conversationMemberRepository from "@/repositories/conversation-member.js";

import AppError from "@/utils/app-error.js";


export async function getAllConversations(userId: string) {
  const memberships = await conversationMemberRepository.findAllByUserId(userId);

  const visibleMemberships = memberships.filter(
    (membership) => !membership.hiddenAt
  );

  const conversationIds = visibleMemberships.map(
    (membership) => membership.conversationId.toString()
  );

  if (conversationIds.length === 0) {
    return [];
  }

  const conversations = await conversationRepository.findAllByIds(conversationIds);

  const members =
    await conversationMemberRepository.findAllByConversationIds(conversationIds);

  return conversations.map((conversation) => ({
    ...conversation.toObject(),
    members: members.filter(
      (member) => member.conversationId.toString() === conversation._id.toString()
    ),
  }));
}


export async function getConversationById(userId: string, conversationId: string) {
  const membership =
    await conversationMemberRepository.findByConversationAndUser(
      conversationId,
      userId
    );

  if (!membership) {
    throw new AppError("Conversation not found", 404);
  }

  const conversation = await conversationRepository.findById(conversationId);

  if (!conversation) {
    throw new AppError("Conversation not found", 404);
  }

  if (membership.hiddenAt) {
    await conversationMemberRepository.unhideForUser(
      conversationId,
      userId
    );
  }

  const members =
    await conversationMemberRepository.findAllByConversationIds([
      conversationId,
    ]);

  return {
    ...conversation.toObject(),
    members,
  };
}


export async function hideConversation(userId: string, conversationId: string) {
  const membership =
    await conversationMemberRepository.findByConversationAndUser(
      conversationId,
      userId
    );

  if (!membership) {
    throw new AppError("Conversation not found", 404);
  }

  const updatedMembership =
    await conversationMemberRepository.hideForUser(
      conversationId,
      userId
    );

  if (!updatedMembership) {
    throw new AppError("Conversation not found", 404);
  }

  return updatedMembership;
}