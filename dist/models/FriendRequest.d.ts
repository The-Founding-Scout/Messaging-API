import { Types } from "mongoose";
export interface IFriendRequest {
    senderId: Types.ObjectId;
    receiverId: Types.ObjectId;
    status: "pending" | "accepted" | "rejected";
}
declare const FriendRequest: import("mongoose").Model<IFriendRequest, {}, {}, {}, import("mongoose").Document<unknown, {}, IFriendRequest, {}, import("mongoose").DefaultSchemaOptions> & IFriendRequest & {
    _id: Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, IFriendRequest & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
export default FriendRequest;
//# sourceMappingURL=FriendRequest.d.ts.map