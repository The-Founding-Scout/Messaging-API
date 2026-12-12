import * as userService from "../services/user.js";
export async function getProfileData(req, res, next) {
    try {
        const userId = req.user.id;
        const userData = await userService.getProfileData(userId);
        return res.status(200).json(userData);
    }
    catch (error) {
        next(error);
    }
}
export async function updateProfile(req, res, next) {
    try {
        const userId = req.user.id;
        const updatedUser = await userService.updateProfile(userId, req.body);
        return res.status(200).json(updatedUser);
    }
    catch (error) {
        return next(error);
    }
}
export async function deleteProfile(req, res, next) {
    const userId = req.user.id;
    try {
        await userService.deleteAccount(userId);
        return res.status(204).send();
    }
    catch (error) {
        return next(error);
    }
}
//# sourceMappingURL=user.js.map