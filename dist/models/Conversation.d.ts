import mongoose from "mongoose";
declare const Conversation: mongoose.Model<{
    type: "direct" | "group";
    participants: mongoose.Types.ObjectId[];
    createdBy: mongoose.Types.ObjectId;
    name?: string | null;
    avatar?: string | null;
} & mongoose.DefaultTimestampProps, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    type: "direct" | "group";
    participants: mongoose.Types.ObjectId[];
    createdBy: mongoose.Types.ObjectId;
    name?: string | null;
    avatar?: string | null;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    type: "direct" | "group";
    participants: mongoose.Types.ObjectId[];
    createdBy: mongoose.Types.ObjectId;
    name?: string | null;
    avatar?: string | null;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    type: "direct" | "group";
    participants: mongoose.Types.ObjectId[];
    createdBy: mongoose.Types.ObjectId;
    name?: string | null;
    avatar?: string | null;
} & mongoose.DefaultTimestampProps, mongoose.Document<unknown, {}, {
    type: "direct" | "group";
    participants: mongoose.Types.ObjectId[];
    createdBy: mongoose.Types.ObjectId;
    name?: string | null;
    avatar?: string | null;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, Omit<mongoose.DefaultSchemaOptions, "timestamps"> & {
    timestamps: true;
}> & Omit<{
    type: "direct" | "group";
    participants: mongoose.Types.ObjectId[];
    createdBy: mongoose.Types.ObjectId;
    name?: string | null;
    avatar?: string | null;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    type: "direct" | "group";
    participants: mongoose.Types.ObjectId[];
    createdBy: mongoose.Types.ObjectId;
    name?: string | null;
    avatar?: string | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    type: "direct" | "group";
    participants: mongoose.Types.ObjectId[];
    createdBy: mongoose.Types.ObjectId;
    name?: string | null;
    avatar?: string | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: mongoose.Types.ObjectId;
}>>;
export default Conversation;
//# sourceMappingURL=Conversation.d.ts.map