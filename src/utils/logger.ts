
import pino from "pino";
import { NODE_ENV } from "@/config/env.js";

const isDevelopment = NODE_ENV === "development";
const isTest = NODE_ENV === "test";

const logger = pino({
  level: isTest ? "silent" : isDevelopment ? "debug" : "info",

  redact: {
    paths: [
      "password",
      "passwordHash",
      "accessToken",
      "refreshToken",
      "token",
      "apiKey",
      "authorization",
      "headers.authorization",
      "headers.x-api-key",
      "ciphertext",
    ],
    censor: "[REDACTED]",
  },

  ...(isDevelopment && {
    transport: {
      target: "pino-pretty",
      options: {
        colorize: true,
        translateTime: "SYS:standard",
        ignore: "pid,hostname",
      },
    },
  }),
});

export default logger;