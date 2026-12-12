import mongoose from "mongoose";
declare const UserIdentity: mongoose.Model<{
    userId: mongoose.Types.ObjectId;
    provider: "google" | "apple" | "microsoft";
    providerUserId: string;
}, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    userId: mongoose.Types.ObjectId;
    provider: "google" | "apple" | "microsoft";
    providerUserId: string;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    userId: mongoose.Types.ObjectId;
    provider: "google" | "apple" | "microsoft";
    providerUserId: string;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    userId: mongoose.Types.ObjectId;
    provider: "google" | "apple" | "microsoft";
    providerUserId: string;
}, mongoose.Document<unknown, {}, {
    userId: mongoose.Types.ObjectId;
    provider: "google" | "apple" | "microsoft";
    providerUserId: string;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    userId: mongoose.Types.ObjectId;
    provider: "google" | "apple" | "microsoft";
    providerUserId: string;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    userId: mongoose.Types.ObjectId;
    provider: "google" | "apple" | "microsoft";
    providerUserId: string;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    userId: mongoose.Types.ObjectId;
    provider: "google" | "apple" | "microsoft";
    providerUserId: string;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: mongoose.Types.ObjectId;
}>>;
export default UserIdentity;
//# sourceMappingURL=UserIdentity.d.ts.map