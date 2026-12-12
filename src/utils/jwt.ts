import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import { randomUUID } from "node:crypto";

import { JWT_SECRET, REFRESH_TOKEN_SECRET } from "@/config/env.js";
import AppError from "@/utils/app-error.js";


export function generateAccessToken(userId: string): string {
  return jwt.sign(
    { sub: userId, jti: randomUUID() },
    JWT_SECRET,
    { expiresIn: "20m", algorithm: "HS256" }
  );
}

export function generateRefreshToken(userId: string): string {
  return jwt.sign(
    { sub: userId, jti: randomUUID() },
    REFRESH_TOKEN_SECRET,
    { expiresIn: "20d", algorithm: "HS256" }
  );
}

export function verifyRefreshToken(token: string): string {
  let payload;

  try {
    payload = jwt.verify(token, REFRESH_TOKEN_SECRET, { algorithms: ["HS256"] });
  } catch {
    throw new AppError("Invalid or expired refresh token", 401);
  }

  if(typeof payload === "string" || typeof payload.sub !== "string" || !mongoose.isValidObjectId(payload.sub)) {
    throw new AppError("Invalid refresh token", 401);
  }

  return payload.sub;
}