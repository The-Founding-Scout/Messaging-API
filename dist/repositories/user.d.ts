import { type ClientSession } from "mongoose";
export type UserUpdates = {
    username?: string;
    displayName?: string;
    avatar?: string | null;
};
export type UserCreationData = {
    username: string;
    email: string;
    passwordHash?: string;
    displayName: string;
    avatar?: string | null;
};
export declare function findById(userId: string): import("mongoose").Query<(import("mongoose").Document<unknown, {}, {
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
} & import("mongoose").DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
} & import("mongoose").DefaultTimestampProps & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>) | null, import("mongoose").Document<unknown, {}, {
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
} & import("mongoose").DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
} & import("mongoose").DefaultTimestampProps & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {}, {
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: import("mongoose").Types.ObjectId;
}>, "findOne", {
    id: string;
}, {
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: import("mongoose").Types.ObjectId;
}>>;
export declare function findByUsername(username: string): import("mongoose").Query<(import("mongoose").Document<unknown, {}, {
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
} & import("mongoose").DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
} & import("mongoose").DefaultTimestampProps & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>) | null, import("mongoose").Document<unknown, {}, {
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
} & import("mongoose").DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
} & import("mongoose").DefaultTimestampProps & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {}, {
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: import("mongoose").Types.ObjectId;
}>, "findOne", {
    id: string;
}, {
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: import("mongoose").Types.ObjectId;
}>>;
export declare function updateById(userId: string, updates: UserUpdates): import("mongoose").Query<(import("mongoose").Document<unknown, {}, {
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
} & import("mongoose").DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
} & import("mongoose").DefaultTimestampProps & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>) | null, import("mongoose").Document<unknown, {}, {
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
} & import("mongoose").DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
} & import("mongoose").DefaultTimestampProps & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {}, {
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: import("mongoose").Types.ObjectId;
}>, "findOneAndUpdate", {
    id: string;
}, {
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: import("mongoose").Types.ObjectId;
}>>;
export declare function deleteById(userId: string, session?: ClientSession): import("mongoose").Query<(import("mongoose").Document<unknown, {}, {
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
} & import("mongoose").DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
} & import("mongoose").DefaultTimestampProps & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>) | null, import("mongoose").Document<unknown, {}, {
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
} & import("mongoose").DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
} & import("mongoose").DefaultTimestampProps & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {}, {
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: import("mongoose").Types.ObjectId;
}>, "findOneAndDelete", {
    id: string;
}, {
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: import("mongoose").Types.ObjectId;
}>>;
export declare function existsByEmailOrUsername(email: string, username: string): import("mongoose").Query<{
    _id: import("mongodb").ObjectId;
} | null, import("mongoose").Document<unknown, {}, {
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
} & import("mongoose").DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
} & import("mongoose").DefaultTimestampProps & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {}, {
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: import("mongoose").Types.ObjectId;
}>, "findOne", {
    id: string;
}, {
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: import("mongoose").Types.ObjectId;
}>>;
export declare function findByLoginIdentifier(identifier: string): import("mongoose").Query<(import("mongoose").Document<unknown, {}, {
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
} & import("mongoose").DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
} & import("mongoose").DefaultTimestampProps & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>) | null, import("mongoose").Document<unknown, {}, {
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
} & import("mongoose").DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
} & import("mongoose").DefaultTimestampProps & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {}, {
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: import("mongoose").Types.ObjectId;
}>, "findOne", {
    id: string;
}, {
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: import("mongoose").Types.ObjectId;
}>>;
export declare function findByEmail(email: string): import("mongoose").Query<(import("mongoose").Document<unknown, {}, {
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
} & import("mongoose").DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
} & import("mongoose").DefaultTimestampProps & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>) | null, import("mongoose").Document<unknown, {}, {
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
} & import("mongoose").DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
} & import("mongoose").DefaultTimestampProps & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {}, {
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: import("mongoose").Types.ObjectId;
}>, "findOne", {
    id: string;
}, {
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
} & Required<{
    _id: import("mongoose").Types.ObjectId;
}>>;
export declare function create(user: UserCreationData): Promise<import("mongoose").Document<unknown, {}, {
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
} & import("mongoose").DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    username: string;
    email: string;
    displayName: string;
    passwordHash?: string | null;
    avatar?: string | null;
} & import("mongoose").DefaultTimestampProps & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>>;
//# sourceMappingURL=user.d.ts.map