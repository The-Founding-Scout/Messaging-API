import type { Request, Response, NextFunction } from "express";
import { timingSafeEqual } from "node:crypto";

import {
  API_KEY_GENERAL,
  API_KEY_WEB,
  API_KEY_MOBILE,
} from "@/config/env.js";

type ClientType = "general" | "web" | "mobile";

function matchesApiKey(provided: string, expected: string): boolean {
  const providedBuffer = Buffer.from(provided);
  const expectedBuffer = Buffer.from(expected);

  return (
    providedBuffer.length === expectedBuffer.length &&
    timingSafeEqual(providedBuffer, expectedBuffer)
  );
}

export default function verifyApiKey(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const apiKey = req.header("x-api-key");

  if (!apiKey) {
    res.status(401).json({
      message: "Invalid or missing API key",
    });
    return;
  }

  const matchesGeneral = matchesApiKey(apiKey, API_KEY_GENERAL);
  const matchesWeb = matchesApiKey(apiKey, API_KEY_WEB);
  const matchesMobile = matchesApiKey(apiKey, API_KEY_MOBILE);

  let clientType: ClientType | undefined;

  if (matchesGeneral) {
    clientType = "general";
  } else if (matchesWeb) {
    clientType = "web";
  } else if (matchesMobile) {
    clientType = "mobile";
  }

  if (!clientType) {
    res.status(401).json({
      message: "Invalid or missing API key",
    });
    return;
  }

  req.clientType = clientType;

  next();
}
