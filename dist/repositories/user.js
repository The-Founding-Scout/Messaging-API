import {} from "mongoose";
import User from "../models/User.js";
export function findById(userId) {
    return User.findById(userId);
}
export function findByUsername(username) {
    return User.findOne({ username });
}
export function updateById(userId, updates) {
    return User.findByIdAndUpdate(userId, { $set: updates }, {
        returnDocument: "after",
        runValidators: true
    });
}
export function deleteById(userId, session) {
    return User.findByIdAndDelete(userId, session ? { session } : {});
}
export function existsByEmailOrUsername(email, username) {
    return User.exists({
        $or: [
            { email },
            { username }
        ]
    });
}
export function findByLoginIdentifier(identifier) {
    return User.findOne({
        $or: [
            { email: identifier },
            { username: identifier }
        ]
    }).select("+passwordHash");
}
export function findByEmail(email) {
    return User.findOne({ email });
}
export function create(user) {
    return User.create(user);
}
//# sourceMappingURL=user.js.map