import {} from "mongoose";
import FriendRequest from "../models/FriendRequest.js";
export async function create(senderId, receiverId) {
    return FriendRequest.create({ senderId, receiverId });
}
export async function findPendingRequest(senderId, receiverId) {
    return FriendRequest.findOne({
        senderId,
        receiverId,
        status: "pending",
    });
}
export async function findById(requestId) {
    return FriendRequest.findById(requestId);
}
export async function findAllReceived(userId) {
    return FriendRequest.find({ receiverId: userId }).sort({ createdAt: -1 });
}
export async function findAllSent(userId) {
    return FriendRequest.find({ senderId: userId }).sort({ createdAt: -1 });
}
export async function updateStatus(requestId, status) {
    return FriendRequest.findByIdAndUpdate(requestId, { status }, { returnDocument: "after", runValidators: true });
}
export async function deleteById(requestId) {
    return FriendRequest.findByIdAndDelete(requestId);
}
export async function acceptPendingRequest(requestId, receiverId, session) {
    return FriendRequest.findOneAndUpdate({
        _id: requestId,
        receiverId,
        status: "pending",
    }, { status: "accepted" }, {
        returnDocument: "after",
        runValidators: true,
        ...(session ? { session } : {}),
    });
}
export async function rejectPendingRequest(requestId, receiverId) {
    return FriendRequest.findOneAndUpdate({
        _id: requestId,
        receiverId,
        status: "pending",
    }, { status: "rejected" }, {
        returnDocument: "after",
        runValidators: true,
    });
}
export async function deletePendingRequest(requestId, senderId) {
    return FriendRequest.findOneAndDelete({
        _id: requestId,
        senderId,
        status: "pending",
    });
}
export function deleteAllByUserId(userId, session) {
    return FriendRequest.deleteMany({
        $or: [
            { senderId: userId },
            { receiverId: userId },
        ],
    }, session ? { session } : {});
}
//# sourceMappingURL=friend-request.js.map