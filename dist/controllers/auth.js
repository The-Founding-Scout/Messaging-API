import * as authService from "../services/auth.js";
export async function register(req, res, next) {
    try {
        const result = await authService.registerUser(req.body.email, req.body.username, req.body.password, req.body.displayName);
        return res.status(201).json(result);
    }
    catch (error) {
        next(error);
    }
    ;
}
export async function login(req, res, next) {
    try {
        const result = await authService.loginUser(req.body.identifier, req.body.password);
        return res.status(200).json(result);
    }
    catch (error) {
        next(error);
    }
}
export async function googleLogin(req, res, next) {
    try {
        const { idToken } = req.body;
        const result = await authService.googleLogin(idToken);
        res.status(200).json(result);
    }
    catch (error) {
        next(error);
    }
}
export async function refresh(req, res, next) {
    try {
        const result = await authService.refreshUser(req.body.refreshToken);
        return res.status(200).json(result);
    }
    catch (error) {
        next(error);
    }
}
export async function logout(req, res, next) {
    try {
        await authService.logoutUser(req.body.refreshToken);
        return res.status(200).json({
            message: "Logged out successfully"
        });
    }
    catch (error) {
        next(error);
    }
}
//# sourceMappingURL=auth.js.map