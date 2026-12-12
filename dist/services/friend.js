import * as friendshipRepository from "../repositories/friendship.js";
import AppError from "../utils/app-error.js";
export async function getAllFriends(userId) {
    const friendships = await friendshipRepository.findAllByUserId(userId);
    return friendships.map((friendship) => {
        const user1 = friendship.user1Id;
        const user2 = friendship.user2Id;
        return user1._id.toString() === userId ? user2 : user1;
    });
}
export async function removeFriend(userId, friendId) {
    const friendship = await friendshipRepository.remove(userId, friendId);
    if (!friendship) {
        throw new AppError("Friendship not found", 404);
    }
}
//# sourceMappingURL=friend.js.map