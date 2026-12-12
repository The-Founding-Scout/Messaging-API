import type { Request, Response, NextFunction } from "express";
import { timingSafeEqual } from "node:crypto";

import { API_KEY } from "@/config/env.js";


export default function verifyApiKey(req: Request, res: Response, next: NextFunction) {
  const apiKey = req.header("x-api-key");

  if (
    !apiKey ||
    Buffer.byteLength(apiKey) !== Buffer.byteLength(API_KEY) ||
    !timingSafeEqual(Buffer.from(apiKey), Buffer.from(API_KEY))
  ) {
    res.status(401).json({
      message: "Invalid or missing API key",
    });
    return;
  }

  next();
}