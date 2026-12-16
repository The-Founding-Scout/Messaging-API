import type { Request } from "express";
import AppError from "@/utils/app-error.js";

export default function getAuthenticatedUserId(req: Request): string {
  if (!req.user) {
    throw new AppError("Authentication required", 401);
  }

  return req.user.id;
}