import {} from "mongoose";
import UserIdentity from "../models/UserIdentity.js";
export function deleteByUserId(userId, session) {
    return UserIdentity.deleteMany({ userId }, session ? { session } : {});
}
export function findByProviderAndProviderUserId(provider, providerUserId) {
    return UserIdentity.findOne({ provider, providerUserId });
}
export function create(identityData) {
    return UserIdentity.create(identityData);
}
//# sourceMappingURL=user-identity.js.map