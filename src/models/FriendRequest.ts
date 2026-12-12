import { Schema, model, Types } from "mongoose";

export interface IFriendRequest {
  senderId: Types.ObjectId;
  receiverId: Types.ObjectId;
  pairKey: string;
  status: "pending" | "accepted" | "rejected";
}

const friendRequestSchema = new Schema<IFriendRequest>(
  {
    senderId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    receiverId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    pairKey: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "accepted", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true }
);

friendRequestSchema.index(
  { pairKey: 1, status: 1 },
  {
    unique: true,
    partialFilterExpression: {
      status: "pending",
      pairKey: { $type: "string" },
    },
  }
);

friendRequestSchema.index({ senderId: 1, createdAt: -1 });
friendRequestSchema.index({ receiverId: 1, createdAt: -1 });

const FriendRequest = model<IFriendRequest>(
  "FriendRequest",
  friendRequestSchema
);

export default FriendRequest;
