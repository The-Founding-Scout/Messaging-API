import mongoose from "mongoose";
export declare function sendFriendRequest(userId: string, receiverId: string): Promise<mongoose.Document<unknown, {}, import("../models/FriendRequest.js").IFriendRequest, {}, mongoose.DefaultSchemaOptions> & import("../models/FriendRequest.js").IFriendRequest & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}>;
export declare function getAllReceivedFriendRequests(userId: string): Promise<(mongoose.Document<unknown, {}, import("../models/FriendRequest.js").IFriendRequest, {}, mongoose.DefaultSchemaOptions> & import("../models/FriendRequest.js").IFriendRequest & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
})[]>;
export declare function getAllSentFriendRequests(userId: string): Promise<(mongoose.Document<unknown, {}, import("../models/FriendRequest.js").IFriendRequest, {}, mongoose.DefaultSchemaOptions> & import("../models/FriendRequest.js").IFriendRequest & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
})[]>;
export declare function acceptFriendRequest(userId: string, requestId: string): Promise<mongoose.Document<unknown, {}, import("../models/FriendRequest.js").IFriendRequest, {}, mongoose.DefaultSchemaOptions> & import("../models/FriendRequest.js").IFriendRequest & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}>;
export declare function rejectFriendRequest(userId: string, requestId: string): Promise<mongoose.Document<unknown, {}, import("../models/FriendRequest.js").IFriendRequest, {}, mongoose.DefaultSchemaOptions> & import("../models/FriendRequest.js").IFriendRequest & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}>;
export declare function deleteFriendRequest(userId: string, requestId: string): Promise<mongoose.Document<unknown, {}, import("../models/FriendRequest.js").IFriendRequest, {}, mongoose.DefaultSchemaOptions> & import("../models/FriendRequest.js").IFriendRequest & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}>;
//# sourceMappingURL=friend-request.d.ts.map