import { createHmac, createHash, randomBytes, randomInt } from "node:crypto";
import { RESET_CODE_SECRET } from "@/config/env.js";

export function generateResetCode() {
  return randomInt(100000, 1000000).toString();
}

export function hashResetCode(code: string) {
  return createHmac("sha256", RESET_CODE_SECRET)
    .update(code)
    .digest("hex");
}

export function generateResetToken() {
  return randomBytes(32).toString("hex");
}

export function hashResetToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}