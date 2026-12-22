import mongoose, { Schema } from "mongoose";

type ConversationRole = "superadmin" | "admin" | "member";

const conversationMemberSchema = new Schema({
  conversationId: {
    type: Schema.Types.ObjectId,
    ref: "Conversation",
    required: true
  },
  userId: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  role: {
    type: String,
    enum: ["superadmin", "admin", "member"] satisfies ConversationRole[],
    default: "member",
    required: true
  },
  joinedAt: {
    type: Date,
    default: Date.now
  },
  hiddenAt: {
    type: Date,
    default: null
  }
});

conversationMemberSchema.index(
  { conversationId: 1, userId: 1 },
  { unique: true }
);

const ConversationMember = mongoose.model("ConversationMember", conversationMemberSchema);
export default ConversationMember;