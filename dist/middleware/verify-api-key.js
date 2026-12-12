import { API_KEY } from "../config/env.js";
export default function verifyApiKey(req, res, next) {
    const apiKey = req.header("x-api-key");
    if (!apiKey || apiKey !== API_KEY) {
        res.status(401).json({
            message: "Invalid or missing API key",
        });
        return;
    }
    next();
}
//# sourceMappingURL=verify-api-key.js.map