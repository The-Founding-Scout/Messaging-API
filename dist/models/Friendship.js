import { Schema, model, Types } from "mongoose";
const friendshipSchema = new Schema({
    user1Id: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    user2Id: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
}, { timestamps: true });
friendshipSchema.index({ user1Id: 1, user2Id: 1 }, { unique: true });
const Friendship = model("Friendship", friendshipSchema);
export default Friendship;
//# sourceMappingURL=Friendship.js.map