import { Types } from "mongoose";
import type { Request } from "express";

import AppError from "@/utils/app-error.js";

export default function getParam(req: Request, name: string): string {
  const value = req.params[name];

  if (typeof value !== "string" || !Types.ObjectId.isValid(value)) {
    throw new AppError("Invalid route parameter", 400);
  }

  return value;
}