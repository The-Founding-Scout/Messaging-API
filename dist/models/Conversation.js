import mongoose, { Schema } from "mongoose";
const conversationSchema = new Schema({
    type: {
        type: String,
        enum: ["direct", "group"],
        required: true
    },
    participants: [{
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true
        }],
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
    }
}, { timestamps: true });
const Conversation = mongoose.model("Conversation", conversationSchema);
export default Conversation;
//# sourceMappingURL=Conversation.js.map