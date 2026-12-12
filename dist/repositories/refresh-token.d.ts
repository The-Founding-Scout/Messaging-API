import { type ClientSession } from "mongoose";
export type RefreshTokenCreationData = {
    userId: string;
    tokenHash: string;
    expiresAt: Date;
};
export declare function deleteByUserId(userId: string, session?: ClientSession): import("mongoose").Query<import("mongodb").DeleteResult, import("mongoose").Document<unknown, {}, {
    userId: import("mongoose").Types.ObjectId;
    tokenHash: string;
    expiresAt: NativeDate;
    revokedAt?: NativeDate | null;
}, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<{
    userId: import("mongoose").Types.ObjectId;
    tokenHash: string;
    expiresAt: NativeDate;
    revokedAt?: NativeDate | null;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {}, {
    userId: import("mongoose").Types.ObjectId;
    tokenHash: string;
    expiresAt: NativeDate;
    revokedAt?: NativeDate | null;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: import("mongoose").Types.ObjectId;
}>, "deleteMany", {
    id: string;
}, {
    userId: import("mongoose").Types.ObjectId;
    tokenHash: string;
    expiresAt: NativeDate;
    revokedAt?: NativeDate | null;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: import("mongoose").Types.ObjectId;
}>>;
export declare function create(data: RefreshTokenCreationData): Promise<import("mongoose").Document<unknown, {}, {
    userId: import("mongoose").Types.ObjectId;
    tokenHash: string;
    expiresAt: NativeDate;
    revokedAt?: NativeDate | null;
}, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<{
    userId: import("mongoose").Types.ObjectId;
    tokenHash: string;
    expiresAt: NativeDate;
    revokedAt?: NativeDate | null;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>>;
export declare function revokeActiveToken(oldTokenHash: string, userId: string): import("mongoose").Query<(import("mongoose").Document<unknown, {}, {
    userId: import("mongoose").Types.ObjectId;
    tokenHash: string;
    expiresAt: NativeDate;
    revokedAt?: NativeDate | null;
}, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<{
    userId: import("mongoose").Types.ObjectId;
    tokenHash: string;
    expiresAt: NativeDate;
    revokedAt?: NativeDate | null;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>) | null, import("mongoose").Document<unknown, {}, {
    userId: import("mongoose").Types.ObjectId;
    tokenHash: string;
    expiresAt: NativeDate;
    revokedAt?: NativeDate | null;
}, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<{
    userId: import("mongoose").Types.ObjectId;
    tokenHash: string;
    expiresAt: NativeDate;
    revokedAt?: NativeDate | null;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {}, {
    userId: import("mongoose").Types.ObjectId;
    tokenHash: string;
    expiresAt: NativeDate;
    revokedAt?: NativeDate | null;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: import("mongoose").Types.ObjectId;
}>, "findOneAndUpdate", {
    id: string;
}, {
    userId: import("mongoose").Types.ObjectId;
    tokenHash: string;
    expiresAt: NativeDate;
    revokedAt?: NativeDate | null;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: import("mongoose").Types.ObjectId;
}>>;
export declare function deleteByTokenHash(tokenHash: string): import("mongoose").Query<import("mongodb").DeleteResult, import("mongoose").Document<unknown, {}, {
    userId: import("mongoose").Types.ObjectId;
    tokenHash: string;
    expiresAt: NativeDate;
    revokedAt?: NativeDate | null;
}, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<{
    userId: import("mongoose").Types.ObjectId;
    tokenHash: string;
    expiresAt: NativeDate;
    revokedAt?: NativeDate | null;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {}, {
    userId: import("mongoose").Types.ObjectId;
    tokenHash: string;
    expiresAt: NativeDate;
    revokedAt?: NativeDate | null;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: import("mongoose").Types.ObjectId;
}>, "deleteOne", {
    id: string;
}, {
    userId: import("mongoose").Types.ObjectId;
    tokenHash: string;
    expiresAt: NativeDate;
    revokedAt?: NativeDate | null;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: import("mongoose").Types.ObjectId;
}>>;
//# sourceMappingURL=refresh-token.d.ts.map