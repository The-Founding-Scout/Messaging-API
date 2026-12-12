import { type ClientSession } from "mongoose";
export declare function create(senderId: string, receiverId: string): Promise<import("mongoose").Document<unknown, {}, import("../models/FriendRequest.js").IFriendRequest, {}, import("mongoose").DefaultSchemaOptions> & import("../models/FriendRequest.js").IFriendRequest & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}>;
export declare function findPendingRequest(senderId: string, receiverId: string): Promise<(import("mongoose").Document<unknown, {}, import("../models/FriendRequest.js").IFriendRequest, {}, import("mongoose").DefaultSchemaOptions> & import("../models/FriendRequest.js").IFriendRequest & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}) | null>;
export declare function findById(requestId: string): Promise<(import("mongoose").Document<unknown, {}, import("../models/FriendRequest.js").IFriendRequest, {}, import("mongoose").DefaultSchemaOptions> & import("../models/FriendRequest.js").IFriendRequest & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}) | null>;
export declare function findAllReceived(userId: string): Promise<(import("mongoose").Document<unknown, {}, import("../models/FriendRequest.js").IFriendRequest, {}, import("mongoose").DefaultSchemaOptions> & import("../models/FriendRequest.js").IFriendRequest & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
})[]>;
export declare function findAllSent(userId: string): Promise<(import("mongoose").Document<unknown, {}, import("../models/FriendRequest.js").IFriendRequest, {}, import("mongoose").DefaultSchemaOptions> & import("../models/FriendRequest.js").IFriendRequest & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
})[]>;
export declare function updateStatus(requestId: string, status: "accepted" | "rejected"): Promise<(import("mongoose").Document<unknown, {}, import("../models/FriendRequest.js").IFriendRequest, {}, import("mongoose").DefaultSchemaOptions> & import("../models/FriendRequest.js").IFriendRequest & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}) | null>;
export declare function deleteById(requestId: string): Promise<(import("mongoose").Document<unknown, {}, import("../models/FriendRequest.js").IFriendRequest, {}, import("mongoose").DefaultSchemaOptions> & import("../models/FriendRequest.js").IFriendRequest & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}) | null>;
export declare function acceptPendingRequest(requestId: string, receiverId: string, session?: ClientSession): Promise<(import("mongoose").Document<unknown, {}, import("../models/FriendRequest.js").IFriendRequest, {}, import("mongoose").DefaultSchemaOptions> & import("../models/FriendRequest.js").IFriendRequest & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}) | null>;
export declare function rejectPendingRequest(requestId: string, receiverId: string): Promise<(import("mongoose").Document<unknown, {}, import("../models/FriendRequest.js").IFriendRequest, {}, import("mongoose").DefaultSchemaOptions> & import("../models/FriendRequest.js").IFriendRequest & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}) | null>;
export declare function deletePendingRequest(requestId: string, senderId: string): Promise<(import("mongoose").Document<unknown, {}, import("../models/FriendRequest.js").IFriendRequest, {}, import("mongoose").DefaultSchemaOptions> & import("../models/FriendRequest.js").IFriendRequest & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}) | null>;
export declare function deleteAllByUserId(userId: string, session?: ClientSession): import("mongoose").Query<import("mongodb").DeleteResult, import("mongoose").Document<unknown, {}, import("../models/FriendRequest.js").IFriendRequest, {}, import("mongoose").DefaultSchemaOptions> & import("../models/FriendRequest.js").IFriendRequest & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, {}, import("../models/FriendRequest.js").IFriendRequest & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "deleteMany", {}, import("../models/FriendRequest.js").IFriendRequest & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
//# sourceMappingURL=friend-request.d.ts.map