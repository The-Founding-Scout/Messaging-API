import { Types } from "mongoose";
export interface IFriendship {
    user1Id: Types.ObjectId;
    user2Id: Types.ObjectId;
}
declare const Friendship: import("mongoose").Model<IFriendship, {}, {}, {}, import("mongoose").Document<unknown, {}, IFriendship, {}, import("mongoose").DefaultSchemaOptions> & IFriendship & {
    _id: Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, IFriendship & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
export default Friendship;
//# sourceMappingURL=Friendship.d.ts.map