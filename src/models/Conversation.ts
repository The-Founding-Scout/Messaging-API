import mongoose, { Schema } from "mongoose";

type ConversationType = "direct" | "group";

const conversationSchema = new Schema({
  type: {
    type: String,
    enum: ["direct", "group"] satisfies ConversationType[],
    required: true
  },
  directKey: {
    type: String,
    default: null
  },
  name: {
    type: String,
    trim: true,
    default: null
  },
  avatar: {
    type: String,
    default: null
  },
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  hiddenAt: {
    type: Date,
    default: null
  }
}, { timestamps: true });

conversationSchema.index(
  { directKey: 1 },
  {
    unique: true,
    partialFilterExpression: {
      type: "direct",
      directKey: { $type: "string" }
    }
  }
);

const Conversation = mongoose.model("Conversation", conversationSchema);
export default Conversation;