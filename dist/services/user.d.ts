import type { UserUpdates } from "../repositories/user.js";
export declare function getProfileData(userId: string): Promise<{
    id: string;
    username: string;
    email: string;
    displayName: string;
    avatar: string | null | undefined;
}>;
export declare function updateProfile(userId: string, updates: UserUpdates): Promise<{
    id: string;
    username: string;
    email: string;
    displayName: string;
    avatar: string | null | undefined;
}>;
export declare function deleteAccount(userId: string): Promise<void>;
//# sourceMappingURL=user.d.ts.map