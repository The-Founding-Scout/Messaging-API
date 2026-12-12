import {} from "mongoose";
import RefreshToken from "../models/RefreshToken.js";
export function deleteByUserId(userId, session) {
    return RefreshToken.deleteMany({ userId }, session ? { session } : {});
}
export function create(data) {
    return RefreshToken.create(data);
}
export function revokeActiveToken(oldTokenHash, userId) {
    return RefreshToken.findOneAndUpdate({
        tokenHash: oldTokenHash,
        userId: userId,
        revokedAt: null,
        expiresAt: { $gt: new Date() }
    }, { $set: { revokedAt: new Date() } }, { returnDocument: "before" });
}
export function deleteByTokenHash(tokenHash) {
    return RefreshToken.deleteOne({
        tokenHash,
        expiresAt: { $gt: new Date() }
    });
}
//# sourceMappingURL=refresh-token.js.map