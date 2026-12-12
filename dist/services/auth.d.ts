export declare function registerUser(email: string, username: string, password: string, displayName: string): Promise<{
    user: {
        id: string;
        username: string;
        email: string;
        displayName: string;
    };
}>;
export declare function loginUser(identifier: string, password: string): Promise<{
    accessToken: string;
    refreshToken: string;
    user: {
        id: string;
        username: string;
        email: string;
        displayName: string;
    };
}>;
export declare function googleLogin(idToken: string): Promise<{
    accessToken: string;
    refreshToken: string;
    user: {
        id: string;
        username: string;
        email: string;
        displayName: string;
        avatar: string | null | undefined;
    };
}>;
export declare function refreshUser(refreshToken: string): Promise<{
    accessToken: string;
    refreshToken: string;
}>;
export declare function logoutUser(refreshToken: string): Promise<void>;
//# sourceMappingURL=auth.d.ts.map