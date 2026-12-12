import Friendship from "../models/Friendship.js";
import {} from "mongoose";
export async function create(user1Id, user2Id, session) {
    const [firstId, secondId] = [user1Id, user2Id].sort();
    const friendship = new Friendship({
        user1Id: firstId,
        user2Id: secondId,
    });
    return session
        ? friendship.save({ session })
        : friendship.save();
}
export async function existsBetween(userId, otherUserId) {
    return Friendship.exists({
        $or: [
            { user1Id: userId, user2Id: otherUserId },
            { user1Id: otherUserId, user2Id: userId },
        ],
    });
}
export async function findAllByUserId(userId) {
    return Friendship.find({
        $or: [
            { user1Id: userId },
            { user2Id: userId },
        ],
    })
        .populate("user1Id", "username displayName avatar")
        .populate("user2Id", "username displayName avatar");
}
export async function remove(userId, friendId) {
    return Friendship.findOneAndDelete({
        $or: [
            { user1Id: userId, user2Id: friendId },
            { user1Id: friendId, user2Id: userId },
        ],
    });
}
export function deleteAllByUserId(userId, session) {
    return Friendship.deleteMany({
        $or: [
            { user1Id: userId },
            { user2Id: userId },
        ],
    }, session ? { session } : {});
}
//# sourceMappingURL=friendship.js.map