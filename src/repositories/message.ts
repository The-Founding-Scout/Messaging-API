import Message from "@/models/Message.js";

export function create(senderId: string, conversationId: string, ciphertext: string) {
  return Message.create({
    senderId,
    conversationId,
    ciphertext,
  });
}

export function findById(messageId: string) {
  return Message.findById(messageId);
}

export function findAllByConversationId(conversationId: string, limit: number) {
  return Message.find({ conversationId })
    .sort({ createdAt: 1, _id: 1 })
    .limit(limit);
}