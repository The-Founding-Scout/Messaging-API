import { type ClientSession } from "mongoose";
export declare function create(user1Id: string, user2Id: string, session?: ClientSession): Promise<import("mongoose").Document<unknown, {}, import("../models/Friendship.js").IFriendship, {}, import("mongoose").DefaultSchemaOptions> & import("../models/Friendship.js").IFriendship & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}>;
export declare function existsBetween(userId: string, otherUserId: string): Promise<{
    _id: import("mongodb").ObjectId;
} | null>;
export declare function findAllByUserId(userId: string): Promise<(import("mongoose").Document<unknown, {}, import("../models/Friendship.js").IFriendship, {}, import("mongoose").DefaultSchemaOptions> & import("../models/Friendship.js").IFriendship & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
})[]>;
export declare function remove(userId: string, friendId: string): Promise<(import("mongoose").Document<unknown, {}, import("../models/Friendship.js").IFriendship, {}, import("mongoose").DefaultSchemaOptions> & import("../models/Friendship.js").IFriendship & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}) | null>;
export declare function deleteAllByUserId(userId: string, session?: ClientSession): import("mongoose").Query<import("mongodb").DeleteResult, import("mongoose").Document<unknown, {}, import("../models/Friendship.js").IFriendship, {}, import("mongoose").DefaultSchemaOptions> & import("../models/Friendship.js").IFriendship & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, {}, import("../models/Friendship.js").IFriendship & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "deleteMany", {}, import("../models/Friendship.js").IFriendship & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
//# sourceMappingURL=friendship.d.ts.map