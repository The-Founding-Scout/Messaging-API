import Message from "@/models/Message.js";

type MessageCursor = {
  createdAt: Date;
  id: string;
};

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

export function findAllByConversationId(
  conversationId: string,
  cursor: MessageCursor | undefined,
  limit: number
) {
  return Message.find({
    conversationId,
    ...(cursor && {
      $or: [
        { createdAt: { $lt: cursor.createdAt } },
        {
          createdAt: cursor.createdAt,
          _id: { $lt: cursor.id },
        },
      ],
    }),
  })
    .sort({ createdAt: -1, _id: -1 })
    .limit(limit);
}