import mongoose, { Schema } from "mongoose";

const messageSchema = new Schema({
  senderId: {
    type: Schema.Types.ObjectId,
    required: true,
    ref: "User"
  },
  conversationId: {
    type: Schema.Types.ObjectId,
    required: true,
    ref: "Conversation"
  },
  ciphertext: {
    type: String,
    required: true
  }
}, { timestamps: true });

messageSchema.index({
  conversationId: 1,
  createdAt: 1,
  _id: 1,
});

const Message = mongoose.model("Message", messageSchema);
export default Message;