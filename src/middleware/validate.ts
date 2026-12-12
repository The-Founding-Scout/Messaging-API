import { z } from "zod";
import type { Request, Response, NextFunction } from "express";

export default function validate(schema: z.ZodType) {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        message: "Validation failed",
        errors: result.error.issues.map(({ path, code, message }) => ({
          path,
          code,
          message,
        })),
      });
    }

    req.body = result.data;
    next();
  };
}
