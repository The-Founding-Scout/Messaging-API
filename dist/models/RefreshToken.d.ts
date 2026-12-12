import mongoose from "mongoose";
declare const RefreshToken: mongoose.Model<{
    userId: mongoose.Types.ObjectId;
    tokenHash: string;
    expiresAt: NativeDate;
    revokedAt?: NativeDate | null;
}, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    userId: mongoose.Types.ObjectId;
    tokenHash: string;
    expiresAt: NativeDate;
    revokedAt?: NativeDate | null;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    userId: mongoose.Types.ObjectId;
    tokenHash: string;
    expiresAt: NativeDate;
    revokedAt?: NativeDate | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, {
    userId: mongoose.Types.ObjectId;
    tokenHash: string;
    expiresAt: NativeDate;
    revokedAt?: NativeDate | null;
}, mongoose.Document<unknown, {}, {
    userId: mongoose.Types.ObjectId;
    tokenHash: string;
    expiresAt: NativeDate;
    revokedAt?: NativeDate | null;
}, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<{
    userId: mongoose.Types.ObjectId;
    tokenHash: string;
    expiresAt: NativeDate;
    revokedAt?: NativeDate | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    userId: mongoose.Types.ObjectId;
    tokenHash: string;
    expiresAt: NativeDate;
    revokedAt?: NativeDate | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    userId: mongoose.Types.ObjectId;
    tokenHash: string;
    expiresAt: NativeDate;
    revokedAt?: NativeDate | null;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: mongoose.Types.ObjectId;
}>>;
export default RefreshToken;
//# sourceMappingURL=RefreshToken.d.ts.map