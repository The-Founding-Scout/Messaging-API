import * as friendRequestService from "../services/friend-request.js";
export async function sendFriendRequest(req, res, next) {
    try {
        const userId = req.user.id;
        const { receiverId } = req.body;
        const friendRequest = await friendRequestService.sendFriendRequest(userId, receiverId);
        res.status(201).json({
            message: "Friend request sent successfully",
            data: friendRequest,
        });
    }
    catch (error) {
        next(error);
    }
}
export async function getAllSentFriendRequests(req, res, next) {
    try {
        const userId = req.user.id;
        const friendRequests = await friendRequestService.getAllSentFriendRequests(userId);
        res.status(200).json({
            data: friendRequests,
        });
    }
    catch (error) {
        next(error);
    }
}
export async function getAllReceivedFriendRequests(req, res, next) {
    try {
        const userId = req.user.id;
        const friendRequests = await friendRequestService.getAllReceivedFriendRequests(userId);
        res.status(200).json({
            data: friendRequests,
        });
    }
    catch (error) {
        next(error);
    }
}
export async function acceptFriendRequest(req, res, next) {
    try {
        const userId = req.user.id;
        const { requestId } = req.params;
        const friendRequest = await friendRequestService.acceptFriendRequest(userId, requestId);
        res.status(200).json({
            message: "Friend request accepted successfully",
            data: friendRequest,
        });
    }
    catch (error) {
        next(error);
    }
}
export async function rejectFriendRequest(req, res, next) {
    try {
        const userId = req.user.id;
        const { requestId } = req.params;
        const friendRequest = await friendRequestService.rejectFriendRequest(userId, requestId);
        res.status(200).json({
            message: "Friend request rejected successfully",
            data: friendRequest,
        });
    }
    catch (error) {
        next(error);
    }
}
export async function deleteFriendRequest(req, res, next) {
    try {
        const userId = req.user.id;
        const { requestId } = req.params;
        const friendRequest = await friendRequestService.deleteFriendRequest(userId, requestId);
        res.status(200).json({
            message: "Friend request cancelled successfully",
            data: friendRequest,
        });
    }
    catch (error) {
        next(error);
    }
}
//# sourceMappingURL=friend-request.js.map