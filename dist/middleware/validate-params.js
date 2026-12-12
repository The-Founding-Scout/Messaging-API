import { z } from "zod";
export default function validateParams(schema) {
    return (req, res, next) => {
        const result = schema.safeParse(req.params);
        if (!result.success) {
            return res.status(400).json({
                message: "Validation failed",
                errors: result.error.issues,
            });
        }
        next();
    };
}
//# sourceMappingURL=validate-params.js.map