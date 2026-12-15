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

const Message = mongoose.model("Message", messageSchema);
export default Message;