import type { Request, Response, NextFunction } from "express";
type FriendRequestParams = {
    requestId: string;
};
export declare function sendFriendRequest(req: Request, res: Response, next: NextFunction): Promise<void>;
export declare function getAllSentFriendRequests(req: Request, res: Response, next: NextFunction): Promise<void>;
export declare function getAllReceivedFriendRequests(req: Request, res: Response, next: NextFunction): Promise<void>;
export declare function acceptFriendRequest(req: Request<FriendRequestParams>, res: Response, next: NextFunction): Promise<void>;
export declare function rejectFriendRequest(req: Request<FriendRequestParams>, res: Response, next: NextFunction): Promise<void>;
export declare function deleteFriendRequest(req: Request<FriendRequestParams>, res: Response, next: NextFunction): Promise<void>;
export {};
//# sourceMappingURL=friend-request.d.ts.map