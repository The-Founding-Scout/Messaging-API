import { z } from "zod";
import type { Request, Response, NextFunction } from "express";
export default function validateParams(schema: z.ZodType): (req: Request, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
//# sourceMappingURL=validate-params.d.ts.map