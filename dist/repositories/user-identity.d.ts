import { type ClientSession } from "mongoose";
export type UserIdentityData = {
    userId: string;
    provider: "google";
    providerUserId: string;
};
export declare function deleteByUserId(userId: string, session?: ClientSession): import("mongoose").Query<import("mongodb").DeleteResult, import("mongoose").Document<unknown, {}, {
    userId: import("mongoose").Types.ObjectId;
    provider: "google" | "apple" | "microsoft";
    providerUserId: string;
}, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<{
    userId: import("mongoose").Types.ObjectId;
    provider: "google" | "apple" | "microsoft";
    providerUserId: string;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {}, {
    userId: import("mongoose").Types.ObjectId;
    provider: "google" | "apple" | "microsoft";
    providerUserId: string;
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
    provider: "google" | "apple" | "microsoft";
    providerUserId: string;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: import("mongoose").Types.ObjectId;
}>>;
export declare function findByProviderAndProviderUserId(provider: "google", providerUserId: string): import("mongoose").Query<(import("mongoose").Document<unknown, {}, {
    userId: import("mongoose").Types.ObjectId;
    provider: "google" | "apple" | "microsoft";
    providerUserId: string;
}, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<{
    userId: import("mongoose").Types.ObjectId;
    provider: "google" | "apple" | "microsoft";
    providerUserId: string;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>) | null, import("mongoose").Document<unknown, {}, {
    userId: import("mongoose").Types.ObjectId;
    provider: "google" | "apple" | "microsoft";
    providerUserId: string;
}, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<{
    userId: import("mongoose").Types.ObjectId;
    provider: "google" | "apple" | "microsoft";
    providerUserId: string;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {}, {
    userId: import("mongoose").Types.ObjectId;
    provider: "google" | "apple" | "microsoft";
    providerUserId: string;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: import("mongoose").Types.ObjectId;
}>, "findOne", {
    id: string;
}, {
    userId: import("mongoose").Types.ObjectId;
    provider: "google" | "apple" | "microsoft";
    providerUserId: string;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: import("mongoose").Types.ObjectId;
}>>;
export declare function create(identityData: UserIdentityData): Promise<import("mongoose").Document<unknown, {}, {
    userId: import("mongoose").Types.ObjectId;
    provider: "google" | "apple" | "microsoft";
    providerUserId: string;
}, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<{
    userId: import("mongoose").Types.ObjectId;
    provider: "google" | "apple" | "microsoft";
    providerUserId: string;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>>;
//# sourceMappingURL=user-identity.d.ts.map